/**
 * QWATT relay — accrual core tests (offline, no network)
 * Run: node relay/accrual.test.js     (needs `npm install` inside relay/ for the Stellar SDK)
 *
 * The relay (Instaward #2, decision D2 option B1) turns every batch anchored on the run account into
 * one accrue() on qwatt-issuance, in anchor order, signed by the 2-of-2 relay account (proposer +
 * verifier keys). These tests pin the pure core: which anchors exist, which one is next, and whether
 * a pending accrual says exactly what the chain says.
 */

'use strict';

const crypto = require('crypto');
const S = require('@stellar/stellar-sdk');
const A = require('./accrual');

let passed = 0, failed = 0;
const tests = [];
function test(name, fn) { tests.push({ name, fn }); }
function assert(c, m) { if (!c) throw new Error(m || 'assertion failed'); }
const show = (v) => (typeof v === 'bigint' ? v + 'n' : JSON.stringify(v));
function eq(a, b, w) { if (a !== b) throw new Error(`${w}: expected ${show(b)}, got ${show(a)}`); }
function throws(fn, re, w) {
  try { fn(); } catch (e) { assert(re.test(e.message), `${w}: wrong error: ${e.message}`); return; }
  throw new Error(`${w}: did not throw`);
}

const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const PASS = S.Networks.TESTNET;
const NOW = Math.floor(Date.parse('2026-12-10T12:00:00Z') / 1000);

const anchorKp = S.Keypair.random();
const relayKp = S.Keypair.random();
const proposer = S.Keypair.random();
const verifier = S.Keypair.random();
const CONTRACT = S.StrKey.encodeContract(Buffer.alloc(32, 7));
const anchorSigners = { proposer: S.Keypair.random(), verifier: S.Keypair.random(), third: S.Keypair.random() };

const cfg = {
  network_passphrase: PASS,
  anchor_account: anchorKp.publicKey(),
  signers: { proposer: anchorSigners.proposer.publicKey(), verifier: anchorSigners.verifier.publicKey(), third: anchorSigners.third.publicKey() },
  relay: {
    contract_id: CONTRACT,
    relay_account: relayKp.publicKey(),
    site: 'bench-dc-01',
    level: 2,
    max_fee: 200000,
    signers: { proposer: proposer.publicKey(), verifier: verifier.publicKey() },
  },
};

/* ---------- Horizon transaction records (what the run account's history returns) ---------- */

let seqNo = 100n;
function anchorRecord(seq, sha256, cumulative, { successful = true, source = anchorKp.publicKey(), memo = `QW#${seq}`, extraOp = null, signedBy = ['proposer', 'verifier'] } = {}) {
  const acct = new S.Account(source, String(seqNo++));
  let b = new S.TransactionBuilder(acct, { fee: '2000', networkPassphrase: PASS, timebounds: { minTime: 0, maxTime: NOW + 3600 } })
    .addOperation(S.Operation.manageData({ name: 'qwatt.anchor.sha256', value: Buffer.from(sha256, 'ascii') }))
    .addOperation(S.Operation.manageData({ name: 'qwatt.cumulative_mwh', value: Buffer.from(String(cumulative), 'ascii') }));
  if (extraOp) b = b.addOperation(extraOp);
  const tx = b.addMemo(S.Memo.text(memo)).build();
  for (const r of signedBy) tx.sign(r === 'stranger' ? S.Keypair.random() : anchorSigners[r]);
  return { hash: Buffer.from(tx.hash()).toString('hex'), successful, source_account: source, envelope_xdr: tx.toEnvelope().toXDR('base64'), ledger: Number(seqNo) };
}
function setupRecord() {
  const tx = new S.TransactionBuilder(new S.Account(anchorKp.publicKey(), String(seqNo++)), { fee: '1000', networkPassphrase: PASS, timebounds: { minTime: 0, maxTime: 0 } })
    .addOperation(S.Operation.setOptions({ masterWeight: 0 })).build();
  return { hash: Buffer.from(tx.hash()).toString('hex'), successful: true, source_account: anchorKp.publicKey(), envelope_xdr: tx.toEnvelope().toXDR('base64'), ledger: Number(seqNo) };
}

const H = [0, 1, 2, 3, 4].map((i) => sha('batch ' + i));
// batch seqs 0,1,3,4: seq 2 was refused by the verifier (V3-11) and never anchored
const history = [setupRecord(), anchorRecord(0, H[0], 1000), anchorRecord(1, H[1], 2500), anchorRecord(3, H[3], 2500), anchorRecord(4, H[4], 9100)];

/* ---------- the anchor format, held equal to the frozen anchor/ package ---------- */

test('constants.js equals anchor/tx.js (read as text: the relay never loads the older SDK)', () => {
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'anchor', 'tx.js'), 'utf8');
  const C = require('./constants');
  eq(/const ANCHOR_KEY = '([^']+)'/.exec(src)[1], C.ANCHOR_KEY, 'ANCHOR_KEY');
  eq(/const CUMULATIVE_KEY = '([^']+)'/.exec(src)[1], C.CUMULATIVE_KEY, 'CUMULATIVE_KEY');
  eq(Number(/const MAX_WINDOW_S = ([0-9]+)/.exec(src)[1]), C.MAX_WINDOW_S, 'MAX_WINDOW_S');
});

/* ---------- site ids and the digest chain ---------- */

test('contractSiteId: sha256("QWATT/site/v1\\0" + site), the convention of the spike and the statements', () => {
  eq(A.contractSiteId('bench-dc-01').toString('hex'), sha('QWATT/site/v1\u0000bench-dc-01'), 'site id');
  throws(() => A.contractSiteId(''), /site/, 'empty site');
});

test('accrualDigest reproduces the contract: the local-network receipt of the spike (08 Dec 2026)', () => {
  const d = A.accrualDigest(Buffer.alloc(32), A.contractSiteId('bench-dc-01'), 0n, 412000999n, 2, Buffer.from(sha('batch 0'), 'hex'));
  eq(d.toString('hex'), 'c01f3c762f7ab35ca780be38fabde2710589d6f4f73ea967b9036bd65535ee0f', 'digest');
});

/* ---------- anchors from the run account's history ---------- */

test('anchorsFromHistory: only successful anchoring transactions, in order, with memo seq, hash and total', () => {
  const a = A.anchorsFromHistory(history, cfg);
  eq(a.length, 4, 'count');
  eq(a.map((x) => x.seq).join(','), '0,1,3,4', 'batch seqs (2 never anchored)');
  eq(a[2].sha256, H[3], 'hash');
  eq(a[3].cumulative_mwh, 9100n, 'cumulative is a BigInt');
  eq(a[0].tx_hash, history[1].hash, 'tx hash');
});

test('anchorsFromHistory: a failed transaction is not an anchor', () => {
  const a = A.anchorsFromHistory([...history, anchorRecord(5, sha('x'), 9999, { successful: false })], cfg);
  eq(a.length, 4, 'failed ignored');
});

test('anchorsFromHistory: records who signed each anchor; a stand-in anchor (proposer + third) is an anchor', () => {
  const a = A.anchorsFromHistory([...history, anchorRecord(5, sha('stand-in'), 9500, { signedBy: ['proposer', 'third'] })], cfg);
  eq(a.length, 5, 'stand-in counted');
  eq(a[0].signed_by.join('+'), 'proposer+verifier', 'normal anchor');
  eq(a[4].signed_by.join('+'), 'proposer+third', 'stand-in anchor');
  eq(a[4].stand_in, true, 'stand_in flag'); eq(a[0].stand_in, false, 'not a stand-in');
});

test('anchorsFromHistory: an anchor without two configured signatures throws (the signer set changed or the record is not ours)', () => {
  throws(() => A.anchorsFromHistory([...history, anchorRecord(5, sha('one'), 9500, { signedBy: ['proposer'] })], cfg), /two of the configured signers/, 'one signature');
  throws(() => A.anchorsFromHistory([...history, anchorRecord(5, sha('str'), 9500, { signedBy: ['proposer', 'stranger'] })], cfg), /two of the configured signers/, 'stranger');
  throws(() => A.anchorsFromHistory(history, { ...cfg, signers: undefined }), /signers/, 'config without signers');
});

test('anchorsFromHistory: refuses a decreasing total, a repeated hash, a bad memo and a foreign source', () => {
  throws(() => A.anchorsFromHistory([...history, anchorRecord(5, sha('y'), 9000)], cfg), /decreas/, 'decreasing');
  throws(() => A.anchorsFromHistory([...history, anchorRecord(5, H[1], 9200)], cfg), /twice|repeated/, 'repeated hash');
  throws(() => A.anchorsFromHistory([...history, anchorRecord(5, sha('z'), 9200, { memo: 'hello' })], cfg), /memo/, 'memo');
  throws(() => A.anchorsFromHistory([...history, anchorRecord(5, sha('w'), 9200, { source: relayKp.publicKey() })], cfg), /source/, 'source');
  throws(() => A.anchorsFromHistory([...history, anchorRecord(4, sha('v'), 9200)], cfg), /seq/, 'memo seq not increasing');
});

/* ---------- which anchor is next ---------- */

function siteAfter(n, { level = 2, frozen = false, tamper = false } = {}) {
  const anchors = A.anchorsFromHistory(history, cfg);
  let d = Buffer.alloc(32), cum = 0n;
  for (let i = 0; i < n; i++) {
    d = A.accrualDigest(d, A.contractSiteId('bench-dc-01'), BigInt(i), anchors[i].cumulative_mwh, level, Buffer.from(anchors[i].sha256, 'hex'));
    cum = anchors[i].cumulative_mwh;
  }
  if (tamper) d = Buffer.alloc(32, 1);
  return { class: 1, frozen, next_seq: BigInt(n), cumulative_mwh: cum, accrual_digest: d };
}

test('planNext: nothing accrued yet → the first anchor at accrual seq 0', () => {
  const p = A.planNext({ anchors: A.anchorsFromHistory(history, cfg), site: siteAfter(0), cfg });
  eq(p.status, 'next', 'status'); eq(p.n, 0n, 'n'); eq(p.anchor.seq, 0, 'batch seq');
});

test('planNext: the counter stays contiguous over a batch seq gap (batch 3 is accrual 2)', () => {
  const p = A.planNext({ anchors: A.anchorsFromHistory(history, cfg), site: siteAfter(2), cfg });
  eq(p.status, 'next', 'status'); eq(p.n, 2n, 'accrual seq'); eq(p.anchor.seq, 3, 'batch seq'); eq(p.anchor.sha256, H[3], 'hash');
});

test('planNext: all anchors accrued → up_to_date', () => {
  eq(A.planNext({ anchors: A.anchorsFromHistory(history, cfg), site: siteAfter(4), cfg }).status, 'up_to_date', 'status');
});

test('planNext: the contract digest does not replay over the anchors → diverged, never a guess', () => {
  const p = A.planNext({ anchors: A.anchorsFromHistory(history, cfg), site: siteAfter(2, { tamper: true }), cfg });
  eq(p.status, 'diverged', 'status'); assert(/digest/.test(p.detail), 'detail names the digest');
});

test('planNext: the contract is ahead of the chain → diverged', () => {
  const s = siteAfter(4); s.next_seq = 5n;
  eq(A.planNext({ anchors: A.anchorsFromHistory(history, cfg), site: s, cfg }).status, 'diverged', 'status');
});

test('planNext: the contract total disagrees with the last accrued anchor → diverged', () => {
  const s = siteAfter(2); s.cumulative_mwh = 2499n;
  eq(A.planNext({ anchors: A.anchorsFromHistory(history, cfg), site: s, cfg }).status, 'diverged', 'status');
});

test('planNext: site not registered, frozen, or level against its class → blocked with the reason', () => {
  const anchors = A.anchorsFromHistory(history, cfg);
  eq(A.planNext({ anchors, site: null, cfg }).reason, 'relay.site_missing', 'missing');
  eq(A.planNext({ anchors, site: siteAfter(1, { frozen: true }), cfg }).reason, 'relay.site_frozen', 'frozen');
  const sim = siteAfter(0); sim.class = 0;
  eq(A.planNext({ anchors, site: sim, cfg }).reason, 'relay.level_mismatch', 'level 2 on a simulated site');
});

test('v1, as relay.config.example.json: level 0 (A0) plans on a site of class simulated (QWA0SIM) and is blocked on a live one', () => {
  const ex = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'relay.config.example.json'), 'utf8'));
  eq(ex.relay.level, 0, 'the example level');
  assert(/class simulated \(QWA0SIM\)/.test(ex.relay.site), `the example says the site is class simulated (QWA0SIM): ${ex.relay.site}`);
  const v1 = { ...cfg, relay: { ...cfg.relay, level: ex.relay.level } };
  const anchors = A.anchorsFromHistory(history, v1);
  const sim = (n) => ({ ...siteAfter(n, { level: 0 }), class: 0 });
  const first = A.planNext({ anchors, site: sim(0), cfg: v1 });
  eq(first.status, 'next', 'level 0 on a simulated site'); eq(first.n, 0n, 'accrual seq 0');
  const third = A.planNext({ anchors, site: sim(2), cfg: v1 });
  eq(third.status, 'next', 'the digest replays at level 0'); eq(third.n, 2n, 'accrual seq'); eq(third.anchor.seq, 3, 'batch seq');
  eq(A.planNext({ anchors, site: sim(4), cfg: v1 }).status, 'up_to_date', 'all accrued');
  eq(A.planNext({ anchors, site: siteAfter(0), cfg: v1 }).reason, 'relay.level_mismatch', 'level 0 on a live site');
  eq(A.planNext({ anchors, site: sim(2), cfg }).reason, 'relay.level_mismatch', 'level 2 on the simulated site');
});

/* ---------- the pending accrual: built by the proposer, judged by the verifier ---------- */

function pendingAccrual({ n = 2n, anchor = null, source = relayKp.publicKey(), fee = '150000', minTime = NOW - 300, maxTime = NOW + 3300,
  signers = [proposer], auth = 'source', fn = 'accrue', contract = CONTRACT, args = null } = {}) {
  const anchors = A.anchorsFromHistory(history, cfg);
  const an = anchor || anchors[Number(n)];
  const argv = args || A.accrueArgs(cfg, n, an);
  const inv = new S.xdr.SorobanAuthorizedInvocation({
    function: S.xdr.SorobanAuthorizedFunction.sorobanAuthorizedFunctionTypeContractFn(new S.xdr.InvokeContractArgs({
      contractAddress: new S.Address(contract).toScAddress(), functionName: fn, args: argv })),
    subInvocations: [],
  });
  const authEntries = auth === 'source'
    ? [new S.xdr.SorobanAuthorizationEntry({ credentials: S.xdr.SorobanCredentials.sorobanCredentialsSourceAccount(), rootInvocation: inv })]
    : auth === 'none' ? [] : auth;
  const tx = new S.TransactionBuilder(new S.Account(source, '41'), { fee, networkPassphrase: PASS, timebounds: { minTime, maxTime } })
    .addOperation(S.Operation.invokeContractFunction({ contract, function: fn, args: argv, auth: authEntries }))
    .setSorobanData(new S.SorobanDataBuilder().setResourceFee(10106).build())
    .build();
  for (const k of signers) tx.sign(k);
  return tx.toEnvelope().toXDR('base64');
}
const expect2 = () => { const a = A.anchorsFromHistory(history, cfg); return { n: 2n, anchor: a[2] }; };

test('matchAccrual: the proposer\'s accrual for the next anchor matches', () => {
  const m = A.matchAccrual(pendingAccrual(), expect2(), cfg, NOW);
  assert(m.match, 'should match: ' + m.detail); eq(m.reasons.length, 0, 'no reasons'); assert(/^[0-9a-f]{64}$/.test(m.hash), 'hash');
});

test('matchAccrual: wrong batch hash, total, accrual seq or level → relay.args_mismatch', () => {
  const a = A.anchorsFromHistory(history, cfg);
  for (const [w, an, n] of [['hash', { ...a[2], sha256: H[2] }, 2n], ['total', { ...a[2], cumulative_mwh: 2600n }, 2n], ['seq', a[2], 3n]]) {
    const m = A.matchAccrual(pendingAccrual({ anchor: an, n }), expect2(), cfg, NOW);
    assert(!m.match, w + ' should not match'); eq(m.reasons[0], 'relay.args_mismatch', w);
  }
  const lvl = A.accrueArgs({ ...cfg, relay: { ...cfg.relay, level: 1 } }, 2n, a[2]);
  eq(A.matchAccrual(pendingAccrual({ args: lvl }), expect2(), cfg, NOW).reasons[0], 'relay.args_mismatch', 'level');
});

test('matchAccrual: another contract or function → relay.tx_mismatch', () => {
  eq(A.matchAccrual(pendingAccrual({ contract: S.StrKey.encodeContract(Buffer.alloc(32, 9)) }), expect2(), cfg, NOW).reasons[0], 'relay.tx_mismatch', 'contract');
  eq(A.matchAccrual(pendingAccrual({ fn: 'retire' }), expect2(), cfg, NOW).reasons[0], 'relay.tx_mismatch', 'function');
});

test('matchAccrual: source is not the relay account → relay.tx_mismatch', () => {
  eq(A.matchAccrual(pendingAccrual({ source: proposer.publicKey() }), expect2(), cfg, NOW).reasons[0], 'relay.tx_mismatch', 'source');
});

test('matchAccrual: exactly one signature, the proposer\'s', () => {
  for (const [w, s] of [['none', []], ['verifier', [verifier]], ['both', [proposer, verifier]], ['stranger', [S.Keypair.random()]]]) {
    const m = A.matchAccrual(pendingAccrual({ signers: s }), expect2(), cfg, NOW);
    assert(!m.match, w); eq(m.reasons[0], 'relay.tx_mismatch', w);
  }
});

test('matchAccrual: an address credential or a sub-invocation in the auth is refused (only the source account authorizes)', () => {
  const addrAuth = new S.xdr.SorobanAuthorizationEntry({
    credentials: S.xdr.SorobanCredentials.sorobanCredentialsAddress(new S.xdr.SorobanAddressCredentials({
      address: new S.Address(verifier.publicKey()).toScAddress(), nonce: 1n, signatureExpirationLedger: 99, signature: S.xdr.ScVal.scvVoid() })),
    rootInvocation: new S.xdr.SorobanAuthorizedInvocation({
      function: S.xdr.SorobanAuthorizedFunction.sorobanAuthorizedFunctionTypeContractFn(new S.xdr.InvokeContractArgs({
        contractAddress: new S.Address(CONTRACT).toScAddress(), functionName: 'accrue', args: A.accrueArgs(cfg, 2n, expect2().anchor) })),
      subInvocations: [] }),
  });
  eq(A.matchAccrual(pendingAccrual({ auth: [addrAuth] }), expect2(), cfg, NOW).reasons[0], 'relay.tx_mismatch', 'address credential');
  eq(A.matchAccrual(pendingAccrual({ auth: 'none' }), expect2(), cfg, NOW).reasons[0], 'relay.tx_mismatch', 'no auth entry');
});

test('matchAccrual: expired or wider than 60 minutes → relay.expired, so it is rebuilt and never sent stale', () => {
  eq(A.matchAccrual(pendingAccrual({ minTime: NOW - 4000, maxTime: NOW - 1 }), expect2(), cfg, NOW).reasons[0], 'relay.expired', 'expired');
  eq(A.matchAccrual(pendingAccrual({ minTime: NOW, maxTime: NOW + 7200 }), expect2(), cfg, NOW).reasons[0], 'relay.tx_mismatch', 'too wide');
  eq(A.matchAccrual(pendingAccrual({ minTime: 0, maxTime: 0 }), expect2(), cfg, NOW).reasons[0], 'relay.tx_mismatch', 'no upper bound');
});

// the fee passed to the builder is the inclusion fee; SDK 17 adds the resource fee (10,106 here) to make the total
test('matchAccrual: the relay pays the fee, so a fee above max_fee is refused → relay.fee_too_high', () => {
  eq(A.matchAccrual(pendingAccrual({ fee: String(200001 - 10106) }), expect2(), cfg, NOW).reasons[0], 'relay.fee_too_high', 'fee');
  assert(A.matchAccrual(pendingAccrual({ fee: String(200000 - 10106) }), expect2(), cfg, NOW).match, 'fee at the cap is fine');
});

test('matchAccrual: unparseable XDR → relay.tx_mismatch, never a throw', () => {
  eq(A.matchAccrual('not xdr', expect2(), cfg, NOW).reasons[0], 'relay.tx_mismatch', 'garbage');
});

test('checkRelayConfig: refuses a missing contract, relay account equal to the anchor account, equal keys, no fee cap', () => {
  throws(() => A.checkRelayConfig({ ...cfg, relay: { ...cfg.relay, contract_id: 'nope' } }), /contract_id/, 'contract');
  throws(() => A.checkRelayConfig({ ...cfg, relay: { ...cfg.relay, relay_account: cfg.anchor_account } }), /anchor account/, 'same account');
  throws(() => A.checkRelayConfig({ ...cfg, relay: { ...cfg.relay, signers: { proposer: proposer.publicKey(), verifier: proposer.publicKey() } } }), /differ/, 'same keys');
  throws(() => A.checkRelayConfig({ ...cfg, relay: { ...cfg.relay, max_fee: undefined } }), /max_fee/, 'fee cap');
  throws(() => A.checkRelayConfig({ ...cfg, relay: { ...cfg.relay, level: 3 } }), /level/, 'level');
});

(async () => {
  for (const t of tests) {
    try { await t.fn(); passed++; console.log('  ok   ' + t.name); } catch (e) { failed++; console.log('  FAIL ' + t.name + '\n       ' + e.message); }
  }
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
