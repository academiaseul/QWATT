#!/usr/bin/env node
/**
 * Reconciliation v3 end to end, on a LOCAL network: the real contract's events, the real archiver, real
 * Horizon answers and real published batch files, as the testnet run will have them.
 * ---------------------------------------------------------------------------
 * Run it after qwatt-soroban's scripts/rehearse-local.sh, on a quickstart started with Horizon
 * (scripts/local-network.sh with QUICKSTART_ENABLE=core,rpc,horizon). It reads public data only, and no key:
 *   1. the contract's config (a simulated `config` call: roles and the two asset contracts);
 *   2. Horizon: the relay account's two signers and the two assets' origin accounts;
 *   3. archives the contract's events with archive/event-archive.js --once, from the RPC's oldest ledger;
 *   4. copies the published batch files, writes a v3 config with every listed site as a simulated site,
 *      and reconciles it with ops/reconcile-v3.js;
 *   5. proves every statement on the sites, then removes one batch file and expects BROKEN on the
 *      simulated line alone (a check that the run is really read, not assumed).
 *
 *   node ops/reconcile-v3-local.js --contract C… --site <label> [--site <label> …] --batches <dir> --out <dir>
 *        [--rpc http://localhost:8000/rpc] [--horizon http://localhost:8000]
 *
 * Refuses unless the RPC is the local standalone network. Writes <out>/run/ (config, archive, batches) and
 * <out>/reconcile-v3-local.json. Exit 0 when every check holds, 1 when one does not, 2 when it cannot run.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');
const { pathToFileURL } = require('url');
const S = require('../relay/node_modules/@stellar/stellar-sdk');
const R3 = require('../assets/qwatt-reconcile3.js');

const LOCAL = 'Standalone Network ; February 2017';
const ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2);
const arg = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const all = (n) => args.flatMap((a, i) => (a === n ? [args[i + 1]] : []));
const siteId = (label) => crypto.createHash('sha256').update('QWATT/site/v1\u0000' + label, 'utf8').digest('hex');

async function rpcCall(url, method, params) {
  const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, ...(params ? { params } : {}) }) });
  const j = await r.json();
  if (j.error) throw new Error(`${method}: ${j.error.message}`);
  return j.result;
}
async function horizon(base, p) { const r = await fetch(base.replace(/\/+$/, '') + p); if (!r.ok) throw new Error(`Horizon ${p}: HTTP ${r.status}`); return r.json(); }
function node(script, argv) { return spawnSync(process.execPath, [path.join(ROOT, script), ...argv], { cwd: ROOT, encoding: 'utf8' }); }

async function main() {
  const contract = arg('--contract'), sites = all('--site'), batches = arg('--batches'), out = arg('--out');
  const rpcUrl = arg('--rpc', 'http://localhost:8000/rpc'), hz = arg('--horizon', 'http://localhost:8000');
  if (!/^C[A-Z2-7]{55}$/.test(contract || '') || !sites.length || !batches || !out) {
    console.error('usage: node ops/reconcile-v3-local.js --contract C… --site <label> [--site …] --batches <dir> --out <dir> [--rpc URL] [--horizon URL]');
    return 2;
  }
  const net = await rpcCall(rpcUrl, 'getNetwork');
  if (net.passphrase !== LOCAL) { console.error(`refusing: ${rpcUrl} is not the local standalone network`); return 2; }
  /* Horizon ingests a little behind the RPC: wait until it has the RPC's latest ledger (60 s at most) */
  const latest = Number((await rpcCall(rpcUrl, 'getLatestLedger')).sequence);
  for (let i = 0; ; i++) {
    const at = Number((await horizon(hz, '/')).history_latest_ledger);
    if (at >= latest) break;
    if (i >= 60) throw new Error(`Horizon is at ledger ${at}, behind the RPC's ${latest}`);
    await new Promise((r) => setTimeout(r, 1000));
  }

  /* 1. the contract's config, by simulation (a random source account; nothing is signed or sent) */
  const srv = new S.rpc.Server(rpcUrl, { allowHttp: true });
  const tx = new S.TransactionBuilder(new S.Account(S.Keypair.random().publicKey(), '0'), { fee: S.BASE_FEE, networkPassphrase: LOCAL })
    .addOperation(new S.Contract(contract).call('config')).setTimeout(60).build();
  const sim = await srv.simulateTransaction(tx);
  if (S.rpc.Api.isSimulationError(sim)) throw new Error('config(): ' + sim.error);
  const cc = S.scValToNative(sim.result.retval);

  /* 2. Horizon: the relay's two keys, the two assets' origin accounts */
  const relay = await horizon(hz, '/accounts/' + cc.relay);
  const keys = relay.signers.filter((g) => g.key !== cc.relay && g.weight > 0).map((g) => g.key).sort();
  if (keys.length !== 2) throw new Error(`the relay account has ${keys.length} signers of weight > 0, not 2`);
  const assets = [];
  for (const [klass, code, id] of [[1, 'QWATT', cc.live_asset], [0, 'QWA0SIM', cc.sim_asset]]) {
    const recs = (await horizon(hz, '/assets?asset_code=' + code + '&limit=200'))._embedded.records;
    const rec = recs.find((r) => r.contract_id === id);
    if (!rec) throw new Error(`Horizon lists no ${code} asset with contract ${id}`);
    assets.push({ class: klass, code, account: rec.asset_issuer, contract: id });
  }

  /* 3. the archive, from the RPC's oldest ledger */
  const run = path.resolve(out, 'run');
  fs.rmSync(run, { recursive: true, force: true });
  fs.mkdirSync(path.join(run, 'batches'), { recursive: true });
  /* the archiver takes only windows the RPC has closed: wait until the window holding today's last event is closed */
  const WINDOW = 8;
  for (let i = 0; Number((await rpcCall(rpcUrl, 'getLatestLedger')).sequence) < latest + 2 * WINDOW; i++) {
    if (i >= 120) throw new Error('the local network is not closing ledgers');
    await new Promise((r) => setTimeout(r, 1000));
  }
  const oldest = Number((await rpcCall(rpcUrl, 'getHealth')).oldestLedger);
  const arcCfg = path.join(path.resolve(out), 'event-archive.json');
  fs.writeFileSync(arcCfg, JSON.stringify({ network_passphrase: LOCAL, rpc_url: rpcUrl, genesis_ledger: Math.max(2, oldest + 1), window_ledgers: WINDOW,
    contracts: [{ name: 'qwatt-issuance', id: contract }, { name: 'qwatt-asset', id: cc.live_asset }, { name: 'qwa0sim-asset', id: cc.sim_asset }] }, null, 2) + '\n');
  /* one tick takes at most 48 windows: tick until the archive is within two windows of the RPC */
  for (let tick = 0; ; tick++) {
    const arc = node('archive/event-archive.js', ['--config', arcCfg, '--dir', path.join(run, 'events'), '--once']);
    const last = (arc.stdout || '').trim().split('\n').pop();
    if (arc.status !== 0) throw new Error('archiver: ' + ((arc.stderr || '').trim().split('\n').pop() || last));
    const st = JSON.parse(last);
    if (st.action !== 'archived') throw new Error('archiver: ' + last);
    if (st.behind_ledgers != null && st.behind_ledgers < 2 * WINDOW) break;
    if (tick >= 200) throw new Error('archiver: still behind after 200 ticks');
  }

  /* 4. batch files, config, reconcile */
  for (const f of fs.readdirSync(batches)) if (/^[0-9a-f]{64}\.json$/.test(f)) fs.copyFileSync(path.join(batches, f), path.join(run, 'batches', f));
  const config = { format: R3.FORMAT_CONFIG, note: 'Local end-to-end check (ops/reconcile-v3-local.js): a local standalone network, not testnet.',
    network_passphrase: LOCAL, archive: 'events/', horizon: hz, contract, assets,
    relay: { account: cc.relay, proposer: keys[0], verifier: keys[1] },
    sites: sites.map((label) => ({ id: siteId(label), level: 0, simulated: { batches: 'batches/' } })) };
  fs.writeFileSync(path.join(run, 'config.json'), JSON.stringify(config, null, 1) + '\n');
  const getText = async (u) => {
    if (u.startsWith('file:')) { try { return fs.readFileSync(new URL(u), 'utf8'); } catch (e) { if (e.code === 'ENOENT') return null; throw e; } }
    const r = await fetch(u); return r.status === 404 ? null : r.text();
  };
  const reconcile = () => R3.run(pathToFileURL(path.join(run, 'config.json')).href, { getText });
  const rep = await reconcile();

  /* 5. every statement proved; then one batch file removed must break the simulated line alone */
  const proofs = [];
  for (const s of rep.sites) for (const st of s.statements) {
    const p = R3.proveStatement(rep, { site_id: s.id, class: st.class, start_wh: st.start_wh, end_wh: st.end_wh, statement_hash: st.statement, commitment: st.commitment });
    proofs.push({ site_id: s.id, statement: st.statement, range: [String(st.start_wh), String(st.end_wh)], state: p.state, simulated: p.simulated, batches: p.batches.map((b) => ({ seq: String(b.seq), ok: b.sim_ok })) });
  }
  const first = rep.sites.flatMap((s) => s.accruals)[0];
  let negative = null;
  if (first && fs.existsSync(path.join(run, 'batches', first.batch_hash + '.json'))) {
    const f = path.join(run, 'batches', first.batch_hash + '.json'), keep = fs.readFileSync(f);
    fs.rmSync(f);
    const neg = await reconcile();
    fs.writeFileSync(f, keep);
    negative = { removed: first.batch_hash + '.json', verdict: neg.verdict, broken: neg.checks.filter((c) => c.state !== 'ok').map((c) => c.id) };
  }

  const checks = [
    ['L1', 'reconciliation v3 of the run: RECONCILED, twelve lines ok', rep.verdict === 'RECONCILED' && rep.checks.length === 12, rep.verdict + ' · ' + rep.checks.filter((c) => c.state !== 'ok').map((c) => c.id + ': ' + c.notes[0]).join('; ')],
    ['L2', 'every accrual on the listed sites matches its published batch file', rep.sites.every((s) => s.accruals.every((x) => x.sim_ok)) && rep.sites.some((s) => s.accruals.length),
      rep.sites.map((s) => `${s.id.slice(0, 12)}…: ${s.accruals.length} accruals, ${s.accrued_wh} Wh, ${s.statements.length} statements`).join('; ')],
    ['L3', 'every statement proves: its range comes from published simulated batches', proofs.length > 0 && proofs.every((p) => p.state === 'ok' && p.simulated), proofs.map((p) => p.statement.slice(0, 16) + '… ' + p.state).join('; ')],
    ['L4', 'the first accrual\'s batch file removed: BROKEN on the simulated line alone', !!negative && negative.verdict === 'BROKEN' && negative.broken.join() === 'simulated', negative ? `${negative.verdict}: ${negative.broken.join(', ')}` : 'no batch file'],
  ].map(([id, title, pass, detail]) => ({ id, result: pass ? 'PASS' : 'FAIL', title, detail }));
  const head = spawnSync('git', ['rev-parse', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).stdout.trim();
  const record = { format: 'qwatt-reconcile-v3-local/v1', network: 'local standalone (stellar/quickstart --local)', when: new Date().toISOString(), qwatt_commit: head || null,
    contract, sites: sites.map((l) => ({ label: l, id: siteId(l) })), archive: rep.archive, lines: rep.checks.map((c) => ({ id: c.id, state: c.state, notes: c.notes })),
    proofs, negative, checks, pass: checks.filter((c) => c.result === 'PASS').length, total: checks.length };
  fs.writeFileSync(path.join(path.resolve(out), 'reconcile-v3-local.json'), JSON.stringify(record, (k, v) => (typeof v === 'bigint' ? v.toString() : v), 1) + '\n');
  for (const c of checks) console.log(`${c.result} ${c.id}  ${c.title}  · ${c.detail}`);
  console.log(`${record.pass}/${record.total} → ${path.join(path.resolve(out), 'reconcile-v3-local.json')}`);
  return record.pass === record.total ? 0 : 1;
}
main().then((c) => process.exit(c), (e) => { console.error('could not run: ' + e.message); process.exit(2); });
