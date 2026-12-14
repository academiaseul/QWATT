/**
 * QWATT relay — service tests (offline: a fake RPC that runs the contract's accrual rule, a fake Horizon,
 * in-memory keys or the fake stellar-cli; no network, no secret anywhere)
 * Run: node relay/services.test.js
 */

'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const S = require('@stellar/stellar-sdk');
const A = require('./accrual');
const { RelayProposer, RelayVerifier, KEEP_MARGIN_S, runLoop } = require('./services');
const SG = require('./signer');
const { makeHorizonHistory } = require('./history');

let passed = 0, failed = 0;
const tests = [];
const test = (name, fn) => tests.push({ name, fn });
function assert(c, m) { if (!c) throw new Error(m || 'assertion failed'); }
const show = (v) => (typeof v === 'bigint' ? v + 'n' : JSON.stringify(v));
function eq(a, b, w) { if (a !== b) throw new Error(`${w}: expected ${show(b)}, got ${show(a)}`); }

const PASS = S.Networks.TESTNET;
const T0 = Math.floor(Date.parse('2026-12-16T12:00:00Z') / 1000);
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const kp = (n) => S.Keypair.fromRawEd25519Seed(crypto.createHash('sha256').update('relay-services-test:' + n).digest());
const K = Object.fromEntries(['anchor', 'relay', 'proposer', 'verifier', 'third', 'outsider'].map((n) => [n, kp(n)]));
const CID = S.StrKey.encodeContract(crypto.createHash('sha256').update('qwatt-issuance-test').digest());

const CFG = {
  network_passphrase: PASS, anchor_account: K.anchor.publicKey(),
  signers: { proposer: K.proposer.publicKey(), verifier: K.verifier.publicKey(), third: K.third.publicKey() },
  relay: { contract_id: CID, relay_account: K.relay.publicKey(), site: 'cl-test-site', level: 2, max_fee: 100000,
    signers: { proposer: K.proposer.publicKey(), verifier: K.verifier.publicKey() } },
};

/** An anchor transaction as Horizon would list it (signed by two of the three anchor keys). */
function anchorRecord(seq, cum, signers = ['proposer', 'verifier']) {
  const tx = new S.TransactionBuilder(new S.Account(K.anchor.publicKey(), String(100 + seq)), { fee: '1000', networkPassphrase: PASS, timebounds: { minTime: 0, maxTime: 0 } })
    .addOperation(S.Operation.manageData({ name: 'qwatt.anchor.sha256', value: Buffer.from(sha('batch ' + seq), 'ascii') }))
    .addOperation(S.Operation.manageData({ name: 'qwatt.cumulative_mwh', value: Buffer.from(String(cum), 'ascii') }))
    .addMemo(S.Memo.text(`QW#${seq}`)).build();
  for (const r of signers) tx.sign(K[r]);
  return { hash: Buffer.from(tx.hash()).toString('hex'), successful: true, envelope_xdr: tx.toEnvelope().toXDR('base64'), paging_token: String(1000 + seq) };
}

/** Fake Horizon: pages of `limit` records after a cursor. */
function fakeHorizon(records) {
  const calls = [];
  const fetchJson = async (url) => {
    calls.push(url);
    const u = new URL(url), limit = Number(u.searchParams.get('limit')), cursor = u.searchParams.get('cursor');
    const start = cursor ? records.findIndex((r) => r.paging_token === cursor) + 1 : 0;
    return { _embedded: { records: records.slice(start, start + limit) } };
  };
  return { records, calls, history: makeHorizonHistory('https://horizon.test', K.anchor.publicKey(), { fetchJson, pageLimit: 2 }) };
}

/** Fake RPC: the relay account (2-of-2) and qwatt-issuance's accrue rule (seq replay, digest chain, level against class). */
function fakeRpc({ siteClass = 1, registered = true, resourceFee = 6000, cfg = CFG } = {}) {
  const st = {
    seq: 5000n, resourceFee, txs: new Map(), sent: [], ledger: 100, sendError: false,
    site: registered ? { class: siteClass, frozen: false, next_seq: 0n, cumulative_mwh: 0n, accrual_digest: Buffer.alloc(32) } : null,
  };
  const siteId = A.contractSiteId(cfg.relay.site);
  const siteVal = () => (st.site == null ? S.xdr.ScVal.scvVoid() : S.nativeToScVal({
    class: st.site.class, frozen: st.site.frozen, next_seq: st.site.next_seq, cumulative_mwh: st.site.cumulative_mwh, accrual_digest: st.site.accrual_digest,
  }, { type: { class: ['symbol', 'u32'], frozen: ['symbol'], next_seq: ['symbol', 'u64'], cumulative_mwh: ['symbol', 'u128'], accrual_digest: ['symbol'] } }));
  const call = (tx) => { const f = tx.operations[0].func; return typeof f.invokeContract === 'function' ? f.invokeContract() : f.invokeContract; };
  const fld = (o, k) => { const v = typeof o[k] === 'function' ? o[k]() : o[k]; return v && v.value !== undefined && !(v instanceof S.xdr.ScVal) ? v.value : v; };
  const rpc = {
    st,
    async getAccount(pub) { if (pub !== K.relay.publicKey()) throw new Error('unknown account'); return new S.Account(pub, st.seq.toString()); },
    async simulateTransaction(tx) {
      const c = call(tx);
      if (String(fld(c, 'functionName')) !== 'site') return { error: 'only site() is simulated here' };
      return { result: { retval: siteVal(), auth: [] } };
    },
    async prepareTransaction(tx) {
      const entry = new S.xdr.SorobanAuthorizationEntry({
        credentials: S.xdr.SorobanCredentials.sorobanCredentialsSourceAccount(),
        rootInvocation: new S.xdr.SorobanAuthorizedInvocation({ function: S.xdr.SorobanAuthorizedFunction.sorobanAuthorizedFunctionTypeContractFn(call(tx)), subInvocations: [] }),
      });
      const sim = { id: '1', latestLedger: st.ledger, events: [], _parsed: true, minResourceFee: String(st.resourceFee),
        transactionData: new S.SorobanDataBuilder().setResourceFee(st.resourceFee), result: { auth: [entry], retval: S.xdr.ScVal.scvVoid() }, cost: { cpuInsns: '0', memBytes: '0' } };
      return S.rpc.assembleTransaction(tx, sim).build();
    },
    async sendTransaction(tx) {
      const hash = Buffer.from(tx.hash()).toString('hex');
      st.sent.push(hash);
      if (st.sendError) return { status: 'ERROR', hash, errorResult: { result: () => ({ switch: () => ({ name: 'txBadAuth' }) }) } };
      const signedBy = (k) => tx.signatures.some((g) => Buffer.from(fld(g, 'hint')).equals(Buffer.from(k.signatureHint())) && k.verify(Buffer.from(tx.hash()), Buffer.from(fld(g, 'signature'))));
      if (!(signedBy(K.proposer) && signedBy(K.verifier))) return { status: 'ERROR', hash, errorResult: { result: () => ({ switch: () => ({ name: 'txBadAuth' }) }) } };
      if (BigInt(tx.sequence) !== st.seq + 1n) return { status: 'ERROR', hash, errorResult: { result: () => ({ switch: () => ({ name: 'txBadSeq' }) }) } };
      st.seq += 1n; st.ledger += 1;
      const a = fld(call(tx), 'args').map((v) => S.scValToNative(v));
      const [sid, n, cum, bh, level] = a;
      let ok = st.site && Buffer.from(sid).equals(siteId) && BigInt(n) === st.site.next_seq && BigInt(cum) >= st.site.cumulative_mwh && Number(level) === cfg.relay.level
        && Number(level) <= 2 && (Number(level) === 0) === (st.site.class === 0);   // the contract: A0 only on a simulated site, A1/A2 only on a live one
      if (ok) {
        st.site.accrual_digest = A.accrualDigest(st.site.accrual_digest, siteId, BigInt(n), BigInt(cum), Number(level), Buffer.from(bh));
        st.site.next_seq += 1n; st.site.cumulative_mwh = BigInt(cum);
      }
      st.txs.set(hash, { status: ok ? 'SUCCESS' : 'FAILED', ledger: st.ledger });
      return { status: 'PENDING', hash };
    },
    async getTransaction(hash) { return st.txs.get(hash) || { status: 'NOT_FOUND' }; },
  };
  return rpc;
}

/** The public feed as the verifier reads it: here, straight from the proposer's feed dir (publish-feed is tested on its own). */
function dirReader(feedDir, commit = 'c0ffee') {
  return { async snapshot() { return { base: 'file://' + feedDir, commit }; }, async get(rel) { const f = path.join(feedDir, rel); return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null; } };
}

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'qwatt-relay-'));
const ANCHORS = [anchorRecord(0, 1000), anchorRecord(1, 2500), anchorRecord(3, 2500), anchorRecord(4, 9100, ['proposer', 'third'])];

function world(o = {}) {
  const feedDir = tmp(), stateDir = tmp();
  const h = fakeHorizon(o.records || ANCHORS.slice());
  const cfg = o.cfg || CFG;
  const rpc = fakeRpc({ ...o, cfg });
  let now = T0;
  const clock = () => now;
  const proposer = new RelayProposer({ cfg, rpc, history: h.history, signer: o.proposerSigner || SG.keypairSigner(K.proposer), feedDir, now: clock });
  const verifier = new RelayVerifier({ cfg, rpc, history: h.history, signer: o.verifierSigner || SG.keypairSigner(K.verifier), reader: o.reader || dirReader(feedDir), stateDir, now: clock, sleep: async () => {}, pollTries: 3 });
  const decisions = () => (fs.existsSync(verifier.decisionsFile) ? fs.readFileSync(verifier.decisionsFile, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);
  return { feedDir, stateDir, h, rpc, proposer, verifier, decisions, advance: (s) => { now += s; }, pending: (n) => path.join(feedDir, 'relay', 'pending', `${n}.xdr`) };
}

// ---------------------------------------------------------------------------

test('S1  proposer writes accrual 0; verifier co-signs it; it lands and the contract moves to 1', async () => {
  const w = world();
  const p = await w.proposer.tick();
  eq(p.action, 'proposed', 'proposer'); eq(p.plan.n, '0', 'n');
  assert(fs.existsSync(w.pending(0)), 'pending/0.xdr written');
  const v = await w.verifier.tick();
  eq(v.action, 'landed', 'verifier');
  eq(w.rpc.st.site.next_seq, 1n, 'contract next_seq');
  const d = w.decisions();
  eq(d.map((x) => x.action).join(','), 'signed,landed', 'log');
  eq(d[0].feed_commit, 'c0ffee', 'feed commit logged');
  eq(d[0].batch_seq, 0, 'batch seq logged');
});

test('S2  four anchors (batch 2 never anchored, batch 4 by the stand-in) accrue in order; the digest replays; then up to date', async () => {
  const w = world();
  for (let i = 0; i < 4; i++) { eq((await w.proposer.tick()).action, 'proposed', 'propose ' + i); eq((await w.verifier.tick()).action, 'landed', 'land ' + i); }
  eq(w.rpc.st.site.next_seq, 4n, 'four accruals');
  eq(w.rpc.st.site.cumulative_mwh, 9100n, 'total');
  const p = await w.proposer.tick(), v = await w.verifier.tick();
  eq(p.action, 'up_to_date', 'proposer'); eq(v.action, 'up_to_date', 'verifier');
  eq(fs.readdirSync(path.join(w.feedDir, 'relay', 'pending')).length, 0, 'no pending left');
  eq(w.decisions().filter((d) => d.action === 'signed').map((d) => d.batch_seq).join(','), '0,1,3,4', 'accrual 2 carries batch 3');
});

test('S3  a pending that is still good is kept, not rebuilt; one that expires soon is rebuilt', async () => {
  const w = world();
  await w.proposer.tick();
  const before = fs.readFileSync(w.pending(0), 'utf8');
  const k = await w.proposer.tick();
  eq(k.action, 'kept', 'kept');
  eq(fs.readFileSync(w.pending(0), 'utf8'), before, 'same file');
  w.advance(3000 - KEEP_MARGIN_S + 1);
  eq((await w.proposer.tick()).action, 'proposed', 'rebuilt near expiry');
  assert(fs.readFileSync(w.pending(0), 'utf8') !== before, 'new envelope');
});

test('S4  no pending in the feed → waiting (nothing signed)', async () => {
  const w = world();
  const v = await w.verifier.tick();
  eq(v.action, 'waiting', 'action'); eq(v.reason, 'relay.no_pending', 'reason');
  eq(w.rpc.st.sent.length, 0, 'nothing sent'); eq(w.decisions().length, 0, 'nothing logged');
});

test('S5  a pending with the wrong total is refused, logged once over two ticks, never signed', async () => {
  const w = world();
  const plan = { n: 0n, anchor: { seq: 0, sha256: sha('batch 0'), cumulative_mwh: 999999n } };
  let tx = new S.TransactionBuilder(new S.Account(K.relay.publicKey(), '5000'), { fee: S.BASE_FEE, networkPassphrase: PASS, timebounds: { minTime: 0, maxTime: T0 + 3000 } }).addOperation(A.accrueOperation(CFG, plan.n, plan.anchor)).build();
  tx = await w.rpc.prepareTransaction(tx); tx.sign(K.proposer);
  fs.mkdirSync(path.dirname(w.pending(0)), { recursive: true }); fs.writeFileSync(w.pending(0), tx.toEnvelope().toXDR('base64') + '\n');
  eq((await w.verifier.tick()).action, 'refused', 'refused');
  eq((await w.verifier.tick()).action, 'refused', 'refused again');
  const d = w.decisions();
  eq(d.length, 1, 'logged once'); eq(d[0].reasons[0], 'relay.args_mismatch', 'reason');
  eq(w.rpc.st.sent.length, 0, 'nothing sent');
});

test('S6  a pending signed by another key is refused', async () => {
  const w = world({ proposerSigner: SG.keypairSigner(K.outsider) });
  const p = await w.proposer.tick();
  eq(p.action, 'error', 'proposer self-check stops it'); assert(/self-check/.test(p.detail), p.detail);
  // written by someone else straight into the feed:
  let tx = new S.TransactionBuilder(new S.Account(K.relay.publicKey(), '5000'), { fee: S.BASE_FEE, networkPassphrase: PASS, timebounds: { minTime: 0, maxTime: T0 + 3000 } }).addOperation(A.accrueOperation(CFG, 0n, { sha256: sha('batch 0'), cumulative_mwh: 1000n })).build();
  tx = await w.rpc.prepareTransaction(tx); tx.sign(K.outsider);
  fs.mkdirSync(path.dirname(w.pending(0)), { recursive: true }); fs.writeFileSync(w.pending(0), tx.toEnvelope().toXDR('base64'));
  const v = await w.verifier.tick();
  eq(v.action, 'refused', 'verifier'); eq(v.reasons[0], 'relay.tx_mismatch', 'reason');
});

test('S7  simulated fee above max_fee: the proposer blocks and writes nothing', async () => {
  const w = world({ resourceFee: 200000 });
  const p = await w.proposer.tick();
  eq(p.action, 'blocked', 'action'); eq(p.reason, 'relay.fee_too_high', 'reason');
  assert(!fs.existsSync(w.pending(0)), 'no pending');
});

test('S8  the relay account moved on (stale sequence): the verifier waits; the proposer rebuilds', async () => {
  const w = world();
  await w.proposer.tick();
  w.rpc.st.seq += 1n;   // another transaction used the sequence
  const v = await w.verifier.tick();
  eq(v.action, 'waiting', 'verifier'); eq(v.reason, 'relay.stale_sequence', 'reason');
  eq((await w.proposer.tick()).action, 'proposed', 'rebuilt');
  eq((await w.verifier.tick()).action, 'landed', 'then lands');
});

test('S9  an expired pending is a wait, not a refusal', async () => {
  const w = world();
  await w.proposer.tick();
  w.advance(3001);
  const v = await w.verifier.tick();
  eq(v.action, 'waiting', 'action'); eq(v.reason, 'relay.expired', 'reason'); eq(w.decisions().length, 0, 'not logged');
});

test('S10 the contract disagrees with the chain (diverged): both stop and the proposer clears its pendings', async () => {
  const w = world();
  await w.proposer.tick();
  w.rpc.st.site.next_seq = 1n; w.rpc.st.site.cumulative_mwh = 1000n;   // digest left at zero: does not replay
  const p = await w.proposer.tick(), v = await w.verifier.tick();
  eq(p.action, 'blocked', 'proposer'); eq(p.plan.reason, 'relay.diverged', 'reason');
  eq(v.action, 'blocked', 'verifier');
  assert(!fs.existsSync(w.pending(0)), 'pending removed');
});

test('S11 unregistered site, or a site class that does not fit the level: blocked', async () => {
  eq((await world({ registered: false }).proposer.tick()).plan.reason, 'relay.site_missing', 'missing');
  eq((await world({ siteClass: 0 }).verifier.tick()).plan.reason, 'relay.level_mismatch', 'class');
});

test('S12 submission rejected by the network is logged as such, after the signed line', async () => {
  const w = world();
  await w.proposer.tick();
  w.rpc.st.sendError = true;
  const v = await w.verifier.tick();
  eq(v.action, 'submit_rejected', 'action');
  eq(w.decisions().map((d) => d.action).join(','), 'signed,submit_rejected', 'log');
});

test('S13 the verifier log survives a restart: no duplicate lines', async () => {
  const w = world();
  await w.proposer.tick(); w.rpc.st.sendError = true; await w.verifier.tick();
  const again = new RelayVerifier({ cfg: CFG, rpc: w.rpc, history: w.h.history, signer: SG.keypairSigner(K.verifier), reader: dirReader(w.feedDir), stateDir: w.stateDir, now: () => T0, sleep: async () => {} });
  await again.tick();
  eq(w.decisions().length, 2, 'still two lines');
  assert(JSON.parse(fs.readFileSync(path.join(w.stateDir, 'status.json'), 'utf8')).last_result.action === 'submit_rejected', 'status written');
});

test('S14 Horizon history: paged, then only the new records', async () => {
  const h = fakeHorizon(ANCHORS.slice(0, 3));
  eq((await h.history.all()).length, 3, 'first read');
  const n1 = h.calls.length;
  h.records.push(ANCHORS[3]);
  eq((await h.history.all()).length, 4, 'second read');
  assert(h.calls.length - n1 === 1 && /cursor=1003/.test(h.calls[h.calls.length - 1]), 'second read starts after the last record: ' + h.calls.slice(n1));
});

// --- signer (stellar-cli through the fake; no secret anywhere) ---------------------------------------
const FAKE = path.join(__dirname, '..', 'anchor', 'test-fixtures', 'fake-stellar-cli.js');
const fakeKey = (id) => S.Keypair.fromRawEd25519Seed(crypto.createHash('sha256').update(`relay-salt:${id}`).digest());
process.env.FAKE_STELLAR_SALT = 'relay-salt';

test('S15 signer: the stellar-cli identity signs the relay tx; signerForRole checks the configured key', async () => {
  const cfg = JSON.parse(JSON.stringify(CFG));
  cfg.relay.signers.verifier = fakeKey('relay-verifier').publicKey();
  const ok = await SG.signerForRole({ args: ['--sign-with-key', 'relay-verifier', '--stellar-bin', FAKE], cfg, role: 'verifier', env: {} });
  assert(ok.signer, ok.error);
  const tx = new S.TransactionBuilder(new S.Account(K.relay.publicKey(), '1'), { fee: '100', networkPassphrase: PASS }).addOperation(A.accrueOperation(CFG, 0n, { sha256: sha('x'), cumulative_mwh: 1n })).setTimeout(60).build();
  tx.sign(K.proposer);
  const s = await ok.signer.sign(tx);
  eq(s.signatures.length, 2, 'two signatures');
  const wrong = await SG.signerForRole({ args: ['--sign-with-key', 'someone-else', '--stellar-bin', FAKE], cfg, role: 'verifier', env: {} });
  assert(/not the relay config's relay.signers.verifier/.test(wrong.error || ''), wrong.error);
  const env = await SG.signerForRole({ args: ['--sign-with-key', 'relay-verifier', '--stellar-bin', FAKE], cfg, role: 'verifier', env: { QWATT_RELAY_SECRET: 'x' } });
  assert(/secrets in the environment are refused/.test(env.error || ''), env.error);
  assert(/never a secret key/.test((() => { try { SG.cliSigner({ identity: S.Keypair.random().secret(), passphrase: PASS }); } catch (e) { return e.message; } return ''; })()), 'S… refused');
  assert(/testnet only/.test((() => { try { SG.cliSigner({ identity: 'x', passphrase: S.Networks.PUBLIC }); } catch (e) { return e.message; } return ''; })()), 'public refused');
});

test('S16 signer: a stellar-cli that signs another transaction or with another key is caught', async () => {
  for (const mode of ['tamper', 'wrongkey', 'strip']) {
    process.env.FAKE_STELLAR_MODE = mode;
    try {
      const sg = SG.signerFromArgs(['--sign-with-key', 'relay-proposer', '--stellar-bin', FAKE], PASS);
      const tx = new S.TransactionBuilder(new S.Account(K.relay.publicKey(), '1'), { fee: '100', networkPassphrase: PASS }).addOperation(S.Operation.bumpSequence({ bumpTo: '5' })).setTimeout(60).build();
      tx.sign(K.outsider);
      let err = null; try { await sg.sign(tx); } catch (e) { err = e; }
      assert(err instanceof SG.SignerError, `${mode}: not caught`);
    } finally { delete process.env.FAKE_STELLAR_MODE; }
  }
});

test('S17 end to end with both keys in stellar-cli (fake): proposer and verifier services through the CLI signer', async () => {
  const pk = fakeKey('relay-proposer'), vk = fakeKey('relay-verifier');
  const cfg = JSON.parse(JSON.stringify(CFG));
  cfg.relay.signers = { proposer: pk.publicKey(), verifier: vk.publicKey() };
  const sP = (await SG.signerForRole({ args: ['--sign-with-key', 'relay-proposer', '--stellar-bin', FAKE], cfg, role: 'proposer', env: {} })).signer;
  const sV = (await SG.signerForRole({ args: ['--sign-with-key', 'relay-verifier', '--stellar-bin', FAKE], cfg, role: 'verifier', env: {} })).signer;
  const feedDir = tmp(), stateDir = tmp(), h = fakeHorizon(ANCHORS.slice(0, 1)), rpc = fakeRpc();
  const saved = [K.proposer, K.verifier]; K.proposer = pk; K.verifier = vk;   // the fake network checks the relay account's two keys
  try {
    const P = new RelayProposer({ cfg, rpc, history: h.history, signer: sP, feedDir, now: () => T0 });
    const V = new RelayVerifier({ cfg, rpc, history: h.history, signer: sV, reader: dirReader(feedDir), stateDir, now: () => T0, sleep: async () => {} });
    eq((await P.tick()).action, 'proposed', 'proposed'); eq((await V.tick()).action, 'landed', 'landed');
  } finally { [K.proposer, K.verifier] = saved; }
});

test('S18 relay config: TESTNET by name is expanded; the public network is refused; URLs are required', async () => {
  const { loadRelayConfig } = require('./config');
  const f = path.join(tmp(), 'relay.json');
  const base = { ...JSON.parse(JSON.stringify(CFG)), network_passphrase: 'TESTNET', horizon_url: 'https://horizon-testnet.stellar.org', rpc_url: 'https://soroban-testnet.stellar.org' };
  fs.writeFileSync(f, JSON.stringify(base));
  eq(loadRelayConfig(f).network_passphrase, S.Networks.TESTNET, 'testnet');
  fs.writeFileSync(f, JSON.stringify({ ...base, network_passphrase: S.Networks.PUBLIC }));
  assert(/testnet only/.test((() => { try { loadRelayConfig(f); } catch (e) { return e.message; } return ''; })()), 'public refused');
  fs.writeFileSync(f, JSON.stringify({ ...base, rpc_url: '' }));
  assert(/rpc_url/.test((() => { try { loadRelayConfig(f); } catch (e) { return e.message; } return ''; })()), 'rpc_url required');
});

test('S19 v1 (relay.config.example.json): level 0 on the site registered as simulated accrues all four anchors in order; on a live site it is blocked', async () => {
  const v1 = { ...CFG, relay: { ...CFG.relay, level: 0 } };
  const w = world({ cfg: v1, siteClass: 0 });
  for (let i = 0; i < 4; i++) { eq((await w.proposer.tick()).action, 'proposed', 'propose ' + i); eq((await w.verifier.tick()).action, 'landed', 'land ' + i); }
  eq(w.rpc.st.site.next_seq, 4n, 'four accruals'); eq(w.rpc.st.site.cumulative_mwh, 9100n, 'total');
  eq((await w.proposer.tick()).action, 'up_to_date', 'the level 0 digest replays');
  eq(w.decisions().filter((d) => d.action === 'signed').map((d) => d.batch_seq).join(','), '0,1,3,4', 'in anchor order');
  const live = world({ cfg: v1, siteClass: 1 });
  eq((await live.proposer.tick()).plan.reason, 'relay.level_mismatch', 'proposer');
  eq((await live.verifier.tick()).plan.reason, 'relay.level_mismatch', 'verifier');
  eq(live.rpc.st.sent.length, 0, 'nothing sent');
});

test('S20 --once prints the plan\'s reason: an unregistered site logs relay.site_missing, a live site relay.level_mismatch; a tick\'s own reason is kept', async () => {
  const once = async (service) => { const lines = []; await runLoop(service, { once: true, log: (l) => lines.push(l) }); eq(lines.length, 1, 'one line'); return JSON.parse(lines[0]); };
  const missing = await once(world({ registered: false }).proposer);
  eq(missing.action, 'blocked', 'action'); eq(missing.reason, 'relay.site_missing', 'reason'); eq(missing.n, null, 'n');
  eq(missing.detail, 'site cl-test-site is not registered in the contract', 'detail');
  eq(missing.tx_hash, null, 'tx_hash');
  eq(Object.keys(missing).join(','), 'at,action,reason,n,tx_hash,detail', 'the fields of a line');
  const v1 = { ...CFG, relay: { ...CFG.relay, level: 0 } };
  const live = await once(world({ cfg: v1, siteClass: 1 }).verifier);
  eq(live.action, 'blocked', 'verifier action'); eq(live.reason, 'relay.level_mismatch', 'verifier reason'); assert(/level 0 does not fit/.test(live.detail), live.detail);
  eq((await once(world().verifier)).reason, 'relay.no_pending', 'a waiting tick keeps its own reason');
  const fee = await once(world({ resourceFee: 200000 }).proposer);
  eq(fee.reason, 'relay.fee_too_high', 'a blocked fee keeps its own reason'); assert(/above max_fee/.test(fee.detail), fee.detail);
});

(async () => {
  for (const t of tests) {
    try { await t.fn(); passed++; console.log('PASS  ' + t.name); } catch (e) { failed++; console.log('FAIL  ' + t.name + '\n      ' + (e.stack || e.message).split('\n').slice(0, 3).join('\n      ')); }
  }
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
