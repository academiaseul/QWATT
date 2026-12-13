/**
 * Synthetic data sets for reconciliation v3 (tests and the page's demonstration)
 * ---------------------------------------------------------------------------
 * Builds, without any network, what a run would publish: an event archive made with archive/events.js
 * (the archiver's own format code), events encoded with the real @stellar/stellar-sdk XDR (relay/'s copy),
 * accrual digests from relay/accrual.js, anchors signed by test keys, and the Horizon answers the page
 * would read. Nothing here is from the network. The test keys come from public labels: they are never
 * funded and never used anywhere else; no secret is written. Like anchor/test-fixtures/, this folder holds
 * test data only: no service or operator tool loads it (the key policy, ops/keys-policy.test.js).
 *
 *   node ops/test-fixtures/reconcile-v3.js --write   writes the three demonstration sets to evidence/demo/reconcile-v3/
 *   node ops/test-fixtures/reconcile-v3.js --check   fails if the committed sets differ from what this file builds
 *
 * scenario(opts) → { config, files: { 'events/archive.json': text, … }, snapshot } ; opts.defects lists the
 * faults to plant (see DEFECTS), opts.waiting adds anchors not yet accrued. opts.siteId, opts.totals,
 * opts.accrualLedgers and opts.closes ({ after, ledger, start, end, statement? }) replace the default site,
 * accrual totals (mWh) and statement ranges: the `proof` set uses them to hold the proof page's example
 * statement (evidence/demo/comprobar/statement.json). opts.simulated makes the site a simulated one (no anchors):
 * each accrual's batch is a published qwatt-simulated-batch/v1 file, batches/<sha256>.json, and opts.batchEdit
 * (seq, doc) may change a file's contents before it is hashed (a file that says something else).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const S = require('../../relay/node_modules/@stellar/stellar-sdk');
const EV = require('../../archive/events.js');
const ACC = require('../../relay/accrual.js');

const PASSPHRASE = S.Networks.TESTNET;
const GENESIS = 1000, WINDOW = 720, T0 = Date.parse('2026-12-16T15:00:00Z'), LEDGER_S = 5;
const UNITS_PER_WH = 10n;
const TAG_CLOSE = Buffer.from('QWATT/issuance/v1/retire\0');
const OUT = path.join(__dirname, '..', '..', 'evidence', 'demo', 'reconcile-v3');

const sha = (...parts) => crypto.createHash('sha256').update(Buffer.concat(parts.map((p) => (typeof p === 'string' ? Buffer.from(p) : p)))).digest();
const be = (n, len) => { const b = Buffer.alloc(len); let x = BigInt(n); for (let i = len - 1; i >= 0; i--) { b[i] = Number(x & 255n); x >>= 8n; } return b; };
const key = (label) => S.Keypair.fromRawEd25519Seed(sha('QWATT reconcile v3 demo key (public label, never funded): ' + label));
const closedAt = (ledger) => new Date(T0 + (ledger - GENESIS) * LEDGER_S * 1000).toISOString().replace(/\.000Z$/, 'Z');
const toid = (ledger, tx, op) => ((BigInt(ledger) << 32n) | (BigInt(tx) << 12n) | BigInt(op)).toString().padStart(19, '0');

const X = {
  sym: (s) => S.xdr.ScVal.scvSymbol(s),
  bytes: (h) => S.xdr.ScVal.scvBytes(Buffer.from(h, 'hex')),
  str: (s) => S.xdr.ScVal.scvString(s),
  addr: (a) => new S.Address(a).toScVal(),
  u32: (n) => S.xdr.ScVal.scvU32(n),
  u64: (n) => S.nativeToScVal(BigInt(n), { type: 'u64' }),
  u128: (n) => S.nativeToScVal(BigInt(n), { type: 'u128' }),
  i128: (n) => S.nativeToScVal(BigInt(n), { type: 'i128' }),
  map: (o) => S.xdr.ScVal.scvMap(Object.keys(o).sort().map((k) => new S.xdr.ScMapEntry({ key: S.xdr.ScVal.scvSymbol(k), val: o[k] }))),
};
const b64 = (v) => v.toXDR('base64');

/** Faults a scenario can plant; each must turn the verdict BROKEN. */
const DEFECTS = {
  'stray-create': 'units of the simulated asset created outside any statement, and held by an account',
  'range-past-accrued': 'a statement range that ends past what was accrued before it',
  'accrual-anchor-mismatch': 'an accrual whose batch hash is not the one its anchor wrote',
  'digest-break': 'an accrual whose digest does not chain',
  'anchor-one-key': 'an anchor signed by the proposer alone (and a key nobody knows)',
  'asset-unlocked': 'an asset account that can still sign',
  'relay-one-key': 'a relay account that one key can move',
  'archive-gap': 'a declared gap in the archive',
};

function scenario(opts = {}) {
  const defects = new Set(opts.defects || []);
  for (const d of defects) if (!DEFECTS[d]) throw new Error('unknown defect ' + d);
  const contract = S.StrKey.encodeContract(sha('QWATT reconcile v3 demo contract'));
  const roles = { proposer: key('anchor proposer'), verifier: key('anchor verifier'), third: key('anchor third') };
  const relay = { account: key('relay account'), proposer: key('relay proposer'), verifier: key('relay verifier') };
  const assets = [{ class: 1, code: 'QWATT', kp: key('QWATT asset account') }, { class: 0, code: 'QWA0SIM', kp: key('QWA0SIM asset account') }]
    .map((a) => ({ ...a, account: a.kp.publicKey(), contract: new S.Asset(a.code, a.kp.publicKey()).contractId(PASSPHRASE) }));
  const sim = assets.find((a) => a.class === 0);
  const siteId = opts.siteId || ACC.contractSiteId('demo-site').toString('hex');
  const level = 0;
  const simulated = !!opts.simulated;

  /* events, in ledger order; each { ledger, tx, contract, topic: [ScVal], value: ScVal } */
  const events = [];
  let txn = 0;
  const tx = (ledger) => ({ ledger, tx: ++txn % 7 + 1, hash: sha('demo tx ' + txn).toString('hex') });
  const push = (t, contractId, topic, value) => events.push({ t, contract: contractId, topic, value });
  for (const a of assets) { const t = tx(GENESIS + 5); push(t, a.contract, [X.sym('set_admin'), X.addr(a.account), X.str(a.code + ':' + a.account)], X.addr(contract)); }

  const totals = opts.totals || [1234567n, 2500000n, 3999999n, 5100000n, 6000500n, 7777777n];
  const accrualLedgers = opts.accrualLedgers || [1100, 1400, 1800, 2100, 2600, 3000];
  const closes = (opts.closes || [{ after: 3, ledger: 2200, start: 0n, end: 3000n }, { after: 5, ledger: 3100, start: 3000n, end: 6000n }]).map((c) => ({ ...c }));
  if (defects.has('range-past-accrued')) closes[1].end = 7800n;
  const files = {};
  const batches = totals.map((cum, i) => {
    if (!simulated) return sha('demo batch ' + i).toString('hex');
    const doc = { format: 'qwatt-simulated-batch/v1', ...(opts.siteId ? { site_id: siteId } : { site: 'demo-site' }), data_class: 'simulated', seq: i, cumulative_mwh: String(cum),
      note: 'Demonstration: simulated input made by ops/test-fixtures/reconcile-v3.js. Not a measurement, not from the network.' };
    const text = JSON.stringify(opts.batchEdit ? opts.batchEdit(i, doc) || doc : doc) + '\n', h = sha(text).toString('hex');
    files['batches/' + h + '.json'] = text;
    return h;
  });
  let digest = Buffer.alloc(32), ci = 0;
  totals.forEach((cum, seq) => {
    const batch = defects.has('accrual-anchor-mismatch') && seq === 2 ? sha('another batch').toString('hex') : batches[seq];
    digest = ACC.accrualDigest(digest, Buffer.from(siteId, 'hex'), BigInt(seq), cum, level, Buffer.from(batch, 'hex'));
    const written = defects.has('digest-break') && seq === 4 ? sha('not the digest').toString('hex') : digest.toString('hex');
    push(tx(accrualLedgers[seq]), contract, [X.sym('accrued'), X.bytes(siteId)],
      X.map({ seq: X.u64(seq), cumulative_mwh: X.u128(cum), accrued_wh: X.u128(cum / 1000n), level: X.u32(level), batch_hash: X.bytes(batch), digest: X.bytes(written) }));
    while (ci < closes.length && closes[ci].after === seq) {
      const c = closes[ci++], t = tx(c.ledger), stmt = c.statement || sha('demo statement ' + ci).toString('hex');
      const units = (c.end - c.start) * UNITS_PER_WH;
      const commitment = sha(TAG_CLOSE, Buffer.from(siteId, 'hex'), be(0, 4), be(c.start, 16), be(c.end, 16), Buffer.from(stmt, 'hex')).toString('hex');
      push(t, sim.contract, [X.sym('mint'), X.addr(contract), X.str(sim.code + ':' + sim.account)], X.i128(units));
      push(t, sim.contract, [X.sym('burn'), X.addr(contract), X.str(sim.code + ':' + sim.account)], X.i128(units));
      push(t, contract, [X.sym('retired'), X.bytes(siteId), X.bytes(stmt)], X.map({ class: X.u32(0), start_wh: X.u128(c.start), end_wh: X.u128(c.end), commitment: X.bytes(commitment) }));
    }
  });
  if (defects.has('stray-create')) push(tx(2900), sim.contract, [X.sym('mint'), X.addr(key('someone').publicKey()), X.str(sim.code + ':' + sim.account)], X.i128(50000n));
  events.sort((a, b) => a.t.ledger - b.t.ledger);

  /* the archive, as the archiver writes it: fixed windows from genesis, a chained manifest */
  const header = EV.makeHeader({ network_passphrase: PASSPHRASE, genesis_ledger: GENESIS, window_ledgers: WINDOW,
    contracts: [{ name: 'qwatt-contract', id: contract }].concat(assets.map((a) => ({ name: a.code.toLowerCase() + '-asset', id: a.contract }))) });
  files['events/archive.json'] = JSON.stringify(header, null, 2) + '\n';   // as archive/archiver.js writes it
  const nWindows = 4;
  let prev = EV.ZERO, manifest = '';
  const byTx = {};
  const lines = events.map((e) => {
    const k = byTx[e.t.hash] = (byTx[e.t.hash] || 0) + 1;
    return { ledger: e.t.ledger, text: EV.eventLine({ id: toid(e.t.ledger, e.t.tx, 1) + '-' + String(k - 1).padStart(10, '0'), ledger: e.t.ledger, ledgerClosedAt: closedAt(e.t.ledger),
      txHash: e.t.hash, transactionIndex: e.t.tx, operationIndex: 0, contractId: e.contract, type: 'contract', topic: e.topic.map(b64), value: b64(e.value) }) };
  });
  for (let w = 0; w < nWindows; w++) {
    const from = GENESIS + w * WINDOW, to = from + WINDOW - 1;
    let line;
    if (defects.has('archive-gap') && w === 2) line = EV.manifestLine({ seq: w, gap: true, from_ledger: from, to_ledger: to, reason: 'the RPC no longer held these ledgers', prev });
    else {
      const rows = lines.filter((l) => l.ledger >= from && l.ledger <= to).map((l) => l.text + '\n').join('');
      files['events/' + EV.segmentRel(from, to)] = rows;   // an empty window is an empty file, as the archiver writes it
      line = EV.manifestLine({ seq: w, from_ledger: from, to_ledger: to, events: rows ? rows.split('\n').length - 1 : 0, sha256: EV.sha256(Buffer.from(rows)),
        end_ledger_hash: sha('demo ledger ' + to).toString('hex'), end_ledger_closed_at: closedAt(to), prev });
    }
    manifest += line + '\n';
    prev = EV.sha256(line);
  }
  files['events/manifest.jsonl'] = manifest;
  const head = GENESIS + nWindows * WINDOW - 1;

  /* anchors on Horizon: one per batch (plus waiting ones), proposer + verifier, anchor 2 by the stand-in pair */
  const nAnchors = simulated ? 0 : totals.length + (opts.waiting || 0);
  const anchors = [];
  for (let n = 0; n < nAnchors; n++) {
    const h = sha('demo anchor tx ' + n).toString('hex');
    const pair = defects.has('anchor-one-key') && n === 1 ? [roles.proposer, key('nobody')] : n === 2 ? [roles.proposer, roles.third] : [roles.proposer, roles.verifier];
    const ledger = n < totals.length ? accrualLedgers[n] - 40 : head - 100 + n;
    anchors.push({ tx_hash: h, ledger, created_at: closedAt(ledger), memo: 'QW#' + (n + 1),
      signatures: pair.map((kp) => Buffer.from(kp.sign(Buffer.from(h, 'hex'))).toString('base64')),
      sha256: n < totals.length ? batches[n] : sha('demo batch ' + n).toString('hex'), cumulative_mwh: Number(n < totals.length ? totals[n] : totals[totals.length - 1] + BigInt(n) * 1000n) });
  }
  const zero = '0.0000000';
  const signer = (k, w) => ({ weight: w, key: k, type: 'ed25519_public_key' });
  const snapshot = {
    note: 'Synthetic Horizon answers for the reconciliation v3 demonstration: not read from the network.',
    accounts: {
      [relay.account.publicKey()]: { id: relay.account.publicKey(), thresholds: { low_threshold: 2, med_threshold: 2, high_threshold: 2 },
        signers: defects.has('relay-one-key') ? [signer(relay.proposer.publicKey(), 2), signer(relay.verifier.publicKey(), 1), signer(relay.account.publicKey(), 0)]
          : [signer(relay.proposer.publicKey(), 1), signer(relay.verifier.publicKey(), 1), signer(relay.account.publicKey(), 0)] },
    },
    assets: {},
    anchors: simulated ? {} : { [key('anchor account').publicKey()]: anchors },
  };
  for (const a of assets) {
    const open = defects.has('asset-unlocked') && a.class === 1;
    snapshot.accounts[a.account] = { id: a.account, thresholds: { low_threshold: 0, med_threshold: 0, high_threshold: 0 }, signers: [signer(a.account, open ? 1 : 0)] };
    const held = defects.has('stray-create') && a.class === 0 ? '0.0050000' : zero;
    snapshot.assets[a.code + ':' + a.account] = { asset_type: 'credit_alphanum12', asset_code: a.code, asset_issuer: a.account,
      accounts: { authorized: defects.has('stray-create') && a.class === 0 ? 1 : 0, authorized_to_maintain_liabilities: 0, unauthorized: 0 },
      num_claimable_balances: 0, num_liquidity_pools: 0, num_contracts: 0,
      balances: { authorized: held, authorized_to_maintain_liabilities: zero, unauthorized: zero },
      claimable_balances_amount: zero, liquidity_pools_amount: zero, contracts_amount: zero };
  }
  const config = {
    format: 'qwatt-reconcile/v3-config', demo: true,
    note: 'Demonstration only: synthetic data made by ops/test-fixtures/reconcile-v3.js with test keys from public labels. Not from the network.',
    network_passphrase: PASSPHRASE, archive: 'events/', snapshot: 'horizon.json', now: closedAt(head + 360),
    contract, assets: assets.map((a) => ({ class: a.class, code: a.code, account: a.account, contract: a.contract })),
    relay: { account: relay.account.publicKey(), proposer: relay.proposer.publicKey(), verifier: relay.verifier.publicKey() },
    sites: [simulated ? { id: siteId, level, simulated: { batches: 'batches/' } }
      : { id: siteId, level, anchors: { account: key('anchor account').publicKey(), proposer: roles.proposer.publicKey(), verifier: roles.verifier.publicKey(), third: roles.third.publicKey() } }],
  };
  return { config, files, snapshot };
}

/** All of a scenario as files: config.json, horizon.json, events/… and (simulated) batches/… */
function asFiles(sc) {
  const out = { 'config.json': JSON.stringify(sc.config, null, 1) + '\n', 'horizon.json': JSON.stringify(sc.snapshot, null, 1) + '\n' };
  Object.assign(out, sc.files);
  return out;
}

/** The proof page's example statement, retired in a synthetic archive: its range [0, 412000) Wh is covered by
 *  accruals 0–2, and accrual 2 rests on the stand-in anchor (proposer + third). */
const PROOF_EXAMPLE = require('../../evidence/demo/comprobar/statement.json');
const DEMOS = {
  reconciled: { defects: [] },
  broken: { defects: ['stray-create'] },
  proof: {
    defects: [], siteId: PROOF_EXAMPLE.statement.site_id,
    totals: [120000400n, 255500000n, 412000999n, 498765432n], accrualLedgers: [1100, 1400, 1800, 2400],
    closes: [{ after: 2, ledger: 2000, start: BigInt(PROOF_EXAMPLE.statement.range.start_wh), end: BigInt(PROOF_EXAMPLE.statement.range.end_wh), statement: PROOF_EXAMPLE.statement_hash }],
  },
};

if (require.main === module) {
  const mode = process.argv[2];
  if (mode !== '--write' && mode !== '--check') { console.error('usage: node ops/test-fixtures/reconcile-v3.js --write | --check'); process.exit(2); }
  let stale = 0;
  for (const [name, o] of Object.entries(DEMOS)) {
    const files = asFiles(scenario(o)), dir = path.join(OUT, name);
    const want = new Set(Object.keys(files));
    if (mode === '--write') {
      fs.rmSync(dir, { recursive: true, force: true });
      for (const [rel, text] of Object.entries(files)) { fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true }); fs.writeFileSync(path.join(dir, rel), text); }
      console.log(`wrote ${path.relative(process.cwd(), dir)} (${want.size} files)`);
      continue;
    }
    const have = [];
    (function walk(d, rel) { if (!fs.existsSync(d)) return; for (const e of fs.readdirSync(d, { withFileTypes: true })) { const r = rel ? rel + '/' + e.name : e.name; if (e.isDirectory()) walk(path.join(d, e.name), r); else have.push(r); } })(dir, '');
    for (const rel of new Set([...want, ...have])) {
      const cur = fs.existsSync(path.join(dir, rel)) ? fs.readFileSync(path.join(dir, rel), 'utf8') : null;
      if (cur !== (files[rel] == null ? null : files[rel])) { stale++; console.error(`stale: ${name}/${rel}`); }
    }
  }
  if (mode === '--check') { if (stale) { console.error('run: node ops/test-fixtures/reconcile-v3.js --write'); process.exit(1); } console.log('reconcile-v3 demonstration sets: up to date'); }
}

module.exports = { scenario, asFiles, DEFECTS, DEMOS, PASSPHRASE, key };
