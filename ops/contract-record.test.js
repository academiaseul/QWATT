'use strict';
/**
 * The published QWATT contract (evidence/testnet/contract.json, format qwatt-contract/v1):
 *   - the committed file is valid, served, and "live" since the ceremony of 19 Dec 2026;
 *   - ops/contract-record.js builds it from the ceremony's public inputs and refuses anything short of every check PASS
 *     (C1–C5, with C4b and C4c for both issuers, as qwatt-soroban scripts/ceremony.mjs check reports them) on the
 *     address that follows from deployer and salt (reference values from qwatt-soroban scripts/ceremony.mjs);
 *   - assets/qwatt-contract.js reads and judges it the same way in the three pages that load it.
 * Keys here are derived from public labels: test keys, never used on a network. Run: node ops/contract-record.test.js
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const S = require('../relay/node_modules/@stellar/stellar-sdk');
const CT = require('../assets/qwatt-contract.js');
const REC = require('./contract-record.js');

const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const tests = [];
const t = (name, fn) => tests.push([name, fn]);
function eq(a, b, what) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error((what || 'value') + ': ' + JSON.stringify(a) + ' ≠ ' + JSON.stringify(b)); }
function throws(fn, re) { let e = null; try { fn(); } catch (x) { e = x; } if (!e) throw new Error('did not throw, expected ' + re); if (!re.test(e.message)) throw new Error('threw "' + e.message + '", expected ' + re); }
async function rejects(p, re) { let e = null; try { await p; } catch (x) { e = x; } if (!e) throw new Error('did not reject, expected ' + re); if (!re.test(e.message)) throw new Error('rejected "' + e.message + '", expected ' + re); }

const kp = (l) => S.Keypair.fromRawEd25519Seed(crypto.createHash('sha256').update('QWATT contract record test/' + l).digest()).publicKey();
const ceremony = {
  network: 'testnet', deployer: kp('deployer'), governance: kp('gov'), governance_signers: [kp('g1'), kp('g2'), kp('g3')],
  relay: kp('relay'), relay_signers: [kp('proposer'), kp('verifier')],
  live_asset: { code: 'QWATT', issuer: kp('live') }, sim_asset: { code: 'QWA0SIM', issuer: kp('sim') },
  wasm_sha256: '1138c96563ea66781fe65acc0c8306ae9b95ec25e3fae703db4c7515c50b7fee', salt: crypto.createHash('sha256').update('salt').digest('hex'),
};
/* computed by qwatt-soroban scripts/ceremony.mjs contractId() and the SDK's Asset.contractId on this config (13 Dec 2026) */
const WANT = { contract: 'CCOX5GHWYGBADFQMF6D24DEILWWX2FOACTQGLEWLLXOHO75X3IWHJRNM', live: 'CDFLZ7WHZWTEAZTQK2USLWJE2Q2SCEJGIJSVKEPJQGEYVH53QXHZCXBA', sim: 'CCBTQX5Q4M3732UGT3CMIMUH247HRW2ECGHJNRHRYCB77ECRUGW74AXW' };
const check = (over = {}) => ({ contract: WANT.contract, pass: true, checks: CT.CHECKS.map((id) => ({ id, title: id, result: 'PASS', detail: '' })), ...over });
const manifests = (over = {}) => Object.fromEntries(CT.STEPS.map((step, i) => [String(i + 1).padStart(2, '0') + '-' + step + '.json',
  JSON.stringify({ step, network: 'testnet', tx_hash: crypto.createHash('sha256').update(step).digest('hex'), ...(over[step] || {}) })]));
const live = () => REC.build({ ceremony, check: check(), steps: REC.readSteps(manifests()), deployed: '2026-12-16', reconcileConfig: '/evidence/testnet/reconcile-v3/config.json' });

t('the committed file is valid and live: the contract of the 19 Dec 2026 ceremony', () => {
  const f = JSON.parse(fs.readFileSync(path.join(ROOT, CT.PATH), 'utf8'));
  eq(CT.validate(f), [], 'problems'); eq(f.status, 'live', 'status');
  eq([f.contract, f.deployed], ['CDF2DG5BZPX2PNSJNVCAW7DZPFR6NV6WM5BKDUSY5Q5COGZBDIPDFTCF', '2026-12-19'], 'contract and date');
});
t('the committed file names the published v3 configuration, which is on this site', () => {
  const f = JSON.parse(fs.readFileSync(path.join(ROOT, CT.PATH), 'utf8'));
  eq(CT.configUrl({ state: 'live', record: f }), '/evidence/testnet/reconcile-v3/config.json', 'configUrl');
  eq(JSON.parse(fs.readFileSync(path.join(ROOT, f.reconcile_config), 'utf8')).contract, f.contract, 'the configuration is for this contract');
});
t('the three pages that read a contract load assets/qwatt-contract.js before their own script', () => {
  for (const [page, own] of [['comprobar.html', 'comprobar.js'], ['constancia.html', 'constancia.js'], ['reconcile.html', 'reconcile-v3.js']]) {
    const s = [...fs.readFileSync(path.join(ROOT, page), 'utf8').matchAll(/<script defer src="([^"]+)"/g)].map((m) => m[1]);
    const a = s.indexOf('/assets/qwatt-contract.js'), b = s.indexOf('/assets/pages/' + own);
    if (a < 0 || b < 0 || a > b) throw new Error(page);
  }
});
t('contract and asset addresses equal the ceremony script\'s', () => {
  const r = live();
  eq(r.contract, WANT.contract, 'contract');
  eq(r.assets.map((a) => [a['class'], a.code, a.contract]), [[1, 'QWATT', WANT.live], [0, 'QWA0SIM', WANT.sim]], 'assets');
  eq(CT.validate(r), [], 'the built record is valid');
  eq(r.ceremony.transactions.map((x) => x.step), CT.STEPS, 'ten steps in order');
  eq([r.relay.proposer, r.relay.verifier], ceremony.relay_signers, 'relay keys');
});
t('build refuses anything short of the testnet deployment with every check PASS (C1–C5, C4b and C4c)', () => {
  const steps = REC.readSteps(manifests());
  const b = (o) => () => REC.build({ ceremony, check: check(), steps, deployed: '2026-12-16', ...o });
  throws(b({ ceremony: { ...ceremony, network: 'local' } }), /testnet deployment only/);
  throws(b({ check: check({ pass: false }) }), /did not pass/);
  throws(b({ check: check({ contract: WANT.live }) }), /deployer and salt give/);
  throws(b({ ceremony: { ...ceremony, salt: '00'.repeat(32) } }), /deployer and salt give/);
  throws(b({ check: check({ checks: check().checks.filter((x) => x.id !== 'C5') }) }), /not PASS: C5/);
  throws(b({ check: check({ checks: check().checks.map((x) => (x.id === 'C4-live' ? { ...x, result: 'FAIL' } : x)) }) }), /not PASS: C4-live/);
  for (const id of ['C4b-live', 'C4c-live', 'C4b-sim', 'C4c-sim']) {
    throws(b({ check: check({ checks: check().checks.filter((x) => x.id !== id) }) }), new RegExp('not PASS: ' + id + '$'));
    throws(b({ check: check({ checks: check().checks.map((x) => (x.id === id ? { ...x, result: 'FAIL' } : x)) }) }), new RegExp('not PASS: ' + id + '$'));
  }
  throws(b({ deployed: '16 Dec' }), /deployed must be/);
  throws(b({ reconcileConfig: 'https://example.com/config.json' }), /reconcile_config/);
});
t('the ten manifests must all be there, in order, for testnet', () => {
  const m = manifests(); delete m['09-lock-live.json'];
  throws(() => REC.readSteps(m), /09-lock-live.json is missing/);
  throws(() => REC.readSteps(manifests({ 'admin-sim': { step: 'admin-live' } })), /is step admin-live, not admin-sim/);
  throws(() => REC.readSteps(manifests({ 'sac-sim': { network: 'local' } })), /for local, not testnet/);
  throws(() => REC.readSteps(manifests({ 'gov-setup': { tx_hash: 'x' } })), /no tx_hash/);
});
t('validate catches a changed record', () => {
  const r = live();
  const bad = (f, re) => { const p = CT.validate(f(JSON.parse(JSON.stringify(r)))).join('; '); if (!re.test(p)) throw new Error(re + ' not in: ' + p); };
  bad((x) => { x.contract = 'C123'; return x; }, /contract must be/);
  bad((x) => { x.network_passphrase = 'Public Global Stellar Network ; September 2015'; return x; }, /testnet/);
  bad((x) => { x.ceremony.transactions.reverse(); return x; }, /ten steps in order/);
  bad((x) => { x.governance.signers.pop(); return x; }, /three signers/);
  bad((x) => { x.assets[1]['class'] = 1; return x; }, /class 0/);
  bad((x) => { x.status = 'pending'; return x; }, /names no contract/);
  bad((x) => { x.status = 'done'; return x; }, /pending or live/);
  bad((x) => { x.ceremony.checks.pop(); return x; }, /C4c-sim must be PASS/);
  bad((x) => { x.ceremony.checks = x.ceremony.checks.filter((c) => c.id !== 'C5'); return x; }, /C5 must be PASS/);
  bad((x) => { x.ceremony.checks = x.ceremony.checks.filter((c) => c.id !== 'C4b-live'); return x; }, /C4b-live must be PASS/);
  bad((x) => { x.ceremony.checks[0].result = 'FAIL'; return x; }, /C1 must be PASS/);
});
t('judge: only the published contract is QWATT\'s', () => {
  const info = { state: 'live', record: live(), problems: [] };
  eq(CT.judge(info, WANT.contract), 'ok');
  eq(CT.judge(info, ' ' + WANT.contract + ' '), 'ok', 'spaces trimmed');
  eq(CT.judge(info, WANT.live), 'other', 'an asset contract is not the QWATT contract');
  eq(CT.judge(info, ''), 'missing');
  eq(CT.judge({ state: 'pending', record: {}, problems: [] }, WANT.contract), 'pending');
  eq(CT.judge({ state: 'unreadable', record: null, problems: ['x'] }, WANT.contract), 'unreadable');
  eq(CT.judge(null, WANT.contract), 'unreadable');
  eq(CT.configUrl(info), '/evidence/testnet/reconcile-v3/config.json');
  eq(CT.configUrl({ state: 'pending', record: {} }), null);
});

const asyncTests = [
  ['the checks are the ones qwatt-soroban ceremony.mjs check reports, in its order (compared when qwatt-soroban is beside QWATT; no network)', async () => {
    eq(CT.CHECKS, ['C1', 'C5', 'C2', 'C3-live', 'C4-live', 'C4b-live', 'C4c-live', 'C3-sim', 'C4-sim', 'C4b-sim', 'C4c-sim'], 'CHECKS');
    eq(live().ceremony.checks.map((x) => x.id), CT.CHECKS, 'the record lists them in that order');
    const file = path.join(ROOT, '..', 'qwatt-soroban', 'scripts', 'ceremony.mjs');
    if (!fs.existsSync(file)) { console.log('    (qwatt-soroban is not beside QWATT: the comparison with ceremony.mjs is skipped)'); return; }
    const C = await import(require('url').pathToFileURL(file).href);
    /* a stand-in RPC that only names its network: every check fails, and each is still reported, in order */
    const r = await C.check({ ...ceremony, home_domain: 'qwatt.org' }, { rpcServer: { getNetwork: async () => ({ passphrase: CT.TESTNET }) } });
    eq(r.checks.map((x) => x.id), CT.CHECKS, 'ceremony.mjs check ids');
    eq([r.contract, r.pass], [WANT.contract, false], 'the same contract; nothing passes with no chain');
    eq(C.STEPS, CT.STEPS, 'the ten steps');
  }],
  ['load: missing, not JSON, invalid, a failing read, the committed file and a built one', async () => {
    eq((await CT.load(async () => null)).state, 'unreadable', 'missing');
    eq((await CT.load(async () => '{')).state, 'unreadable', 'not JSON');
    eq((await CT.load(async () => JSON.stringify({ ...live(), contract: 'C1' }))).state, 'unreadable', 'invalid');
    eq((await CT.load(async () => { throw new Error('offline'); })).problems, ['offline'], 'read error');
    eq((await CT.load(async (u) => fs.readFileSync(path.join(ROOT, u), 'utf8'))).state, 'live', 'the committed file');
    const got = await CT.load(async (u) => (u === CT.PATH ? JSON.stringify(live()) : null));
    eq([got.state, got.record.contract], ['live', WANT.contract], 'live');
  }],
  ['verify on Horizon: every transaction landed and succeeded', async () => {
    const steps = REC.readSteps(manifests());
    const horizon = (bad) => async (u) => {
      const h = u.split('/').pop(), step = steps.find((s) => s.tx_hash === h).step;
      if (step === bad && bad === 'sac-live') return { status: 404, ok: false };
      return { status: 200, ok: true, json: async () => ({ successful: step !== bad }) };
    };
    await REC.verifyLanded(steps, horizon(null));
    await rejects(REC.verifyLanded(steps, horizon('sac-live')), /sac-live: not on testnet/);
    await rejects(REC.verifyLanded(steps, horizon('lock-sim')), /lock-sim: not successful/);
  }],
];

(async () => {
  console.log('the published QWATT contract (evidence/testnet/contract.json)');
  for (const [name, fn] of [...tests, ...asyncTests]) {
    try { await fn(); pass++; console.log('  ✓ ' + name); } catch (e) { fail++; console.log('  ✗ ' + name + ': ' + e.message); }
  }
  console.log('\ncontract-record: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
