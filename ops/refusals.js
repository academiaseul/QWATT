#!/usr/bin/env node
/**
 * QWATT · the twelve refusals: what the prototype contract must refuse, and for which reason.
 * ---------------------------------------------------------------------------
 *   node ops/refusals.js                              full run on a LOCAL standalone network (the default)
 *   node ops/refusals.js --simulate                   read-only: simulations against the published testnet contract
 *   node ops/refusals.js --check <refusals.json>      read-only: re-check a published result file
 *   node ops/refusals.js --plan                       list every transaction a testnet run would send
 *   node ops/refusals.js --network testnet --i-have-approval <commit>    the testnet run; needs the founders' approval
 *
 * Options: --rpc <url>, --out <dir> (refusals.json and refusals.md), --offline (with --check: no network),
 *          --wasm <file> (local only: the contract's Wasm; without it, it is read from testnet's ledger by its hash).
 * Setup: npm ci --prefix relay (the repository's Stellar SDK for protocol 30). Behind a proxy: NODE_USE_ENV_PROXY=1.
 *
 * Two deployments of the same Wasm:
 *   published   evidence/testnet/contract.json. Only an outsider's attempts, which change none of its state. In a
 *               local run a stand-in is built first, and this script then uses only its public record.
 *   throwaway   built by the run, with other asset codes. The attempts that need the relay's, the governance's, the
 *               issuer's or the responsible account's key run here, because the published ones are never used.
 *
 * Safety: every key is made in memory for one run and is never printed or written. Only the steps in PLAN
 * (ops/refusals-catalogue.js) can be sent on testnet, each once. Mainnet is always refused.
 * Exit codes: 0 all as expected, 1 something was not, 2 could not run or refused to.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');
const C = require('./refusals-catalogue.js');
let S;
try { S = require('../relay/node_modules/@stellar/stellar-sdk'); } catch (e) { console.error('The Stellar SDK is missing. Run: npm ci --prefix relay'); process.exit(2); }

const ROOT = path.join(__dirname, '..');
const NETWORKS = {
  local: { label: 'local standalone network', passphrase: 'Standalone Network ; February 2017', rpc: 'http://localhost:8000/rpc' },
  testnet: { label: 'Stellar testnet', passphrase: 'Test SDF Network ; September 2015', rpc: 'https://soroban-testnet.stellar.org', horizon: 'https://horizon-testnet.stellar.org', friendbot: 'https://friendbot.stellar.org' },
};
const MAINNET = 'Public Global Stellar Network ; September 2015';
const FEE = '10000';               // most a transaction may pay on top of its resources, in stroops
const START_BALANCE = '100';       // test lumens per throwaway account
const SEED = /S[A-Z2-7]{55}/;

const sha256 = (x) => crypto.createHash('sha256').update(x).digest();
const hex = (b) => Buffer.from(b).toString('hex');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const redact = (s) => String(s).replace(new RegExp(SEED.source, 'g'), '[secret removed]');
const firstLine = (s) => redact(String(s).split('\n')[0]).slice(0, 300);
const siteId = (label) => hex(sha256('QWATT/site/v1\u0000' + label));

/* ── values ── */
const addr = (a) => new S.Address(a).toScVal();
const b32 = (h) => S.nativeToScVal(Buffer.from(h, 'hex'), { type: 'bytes' });
const int = (type) => (n) => S.nativeToScVal(BigInt(n), { type });
const u128 = int('u128'), u64 = int('u64'), i128 = int('i128'), u32 = (n) => S.nativeToScVal(n, { type: 'u32' });
const call = (id, fn, ...a) => new S.Contract(id).call(fn, ...a);
const accrueOp = (id, site, seq, mwh, batch, level) => call(id, 'accrue', b32(site), u64(seq), u128(mwh), b32(batch), u32(level));
const retireOp = (id, site, start, end, statement) => call(id, 'retire', b32(site), u128(start), u128(end), b32(statement));
function plain(v) {
  if (typeof v === 'bigint') return v.toString();
  if (v instanceof Uint8Array) return hex(v);
  if (Array.isArray(v)) return v.map(plain);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, plain(x)]));
  return v;
}

/** "txFailed/opInner/payment/paymentUnderfunded": the result codes, outermost first. */
function resultPath(result) {
  const out = [];
  const walk = (v, depth) => {
    if (!v || typeof v !== 'object' || depth > 6) return;
    if (v.type) out.push(v.type);
    for (const [k, x] of Object.entries(v)) {
      if (k === 'type' || k === 'ext') continue;
      if (Array.isArray(x)) { if (x.length && x[0] && x[0].type) return walk(x[0], depth + 1); continue; }
      if (x && typeof x === 'object' && x.type) return walk(x, depth + 1);
    }
  };
  walk(result, 0);
  return out.join('/');
}

function findKey(v, key) {
  if (!v || typeof v !== 'object') return null;
  if (typeof v[key] === 'bigint') return v[key];
  for (const x of Object.values(v)) { const f = findKey(x, key); if (f != null) return f; }
  return null;
}

/** What a transaction asks for, read from its XDR: { type, source, contract, fn, args, asset, amount, destination, price }. */
function describe(xdr, passphrase) {
  const t = S.TransactionBuilder.fromXDR(xdr, passphrase), op = t.operations[0];
  const d = { type: op.type, source: op.source || t.source };
  if (op.type === 'invokeHostFunction' && op.func.type === 'hostFunctionTypeInvokeContract') {
    const i = op.func.invokeContract;
    d.contract = S.Address.fromScAddress(i.contractAddress).toString();
    d.fn = Buffer.from(i.functionName.bytes).toString('utf8');
    d.args = i.args.map((a) => plain(S.scValToNative(a)));
  }
  const asset = op.asset || op.selling;
  if (asset) { d.asset = asset.isNative() ? 'native' : `${asset.getCode()}:${asset.getIssuer()}`; d.amount = op.amount; if (op.destination) d.destination = op.destination; if (op.price) d.price = String(op.price); }
  return d;
}

/* ── the network ── */
class Net {
  /** allow: the steps that may be sent, or null for a read-only connection. */
  constructor({ name, rpc, allow = null, server, log = () => {}, keep = () => {} }) {
    this.name = name; this.cfg = NETWORKS[name]; this.passphrase = this.cfg.passphrase;
    this.rpcUrl = rpc || this.cfg.rpc;
    this.server = server || new S.rpc.Server(this.rpcUrl, { allowHttp: /^http:\/\/(localhost|127\.0\.0\.1)[:/]/.test(this.rpcUrl) });
    this.allow = allow; this.sent = []; this.accounts = new Map(); this.minLedger = 0; this.log = log;
    this.keep = keep;        // writes the record down: before each envelope is sent, and after its result
  }

  async open() {
    const n = await this.server.getNetwork();
    if (n.passphrase === MAINNET) throw new Refuse('this RPC is on mainnet: never');
    if (n.passphrase !== this.passphrase) throw new Refuse(`this RPC is not on the ${this.cfg.label} (it says "${n.passphrase}")`);
    this.protocol = n.protocolVersion;
    return this;
  }

  /* reads */
  draft(op, source) {
    return new S.TransactionBuilder(new S.Account(source || S.Keypair.random().publicKey(), '0'), { fee: FEE, networkPassphrase: this.passphrase })
      .addOperation(op).setTimeout(300).build();
  }
  /** Simulate at a ledger not older than our own last transaction (public RPCs sit behind a load balancer). */
  async simulate(tx) {
    for (let i = 0; ; i++) {
      const r = await this.server.simulateTransaction(tx);
      if (Number(r.latestLedger) >= this.minLedger) return r;
      if (i >= 30) throw new Error(`the RPC answers from ledger ${r.latestLedger}, behind ${this.minLedger}`);
      await sleep(1000);
    }
  }
  async view(id, fn, ...a) {
    const r = await this.simulate(this.draft(call(id, fn, ...a)));
    if (S.rpc.Api.isSimulationError(r)) throw new Error(`${fn}: ${firstLine(r.error)}`);
    return plain(S.scValToNative(r.result.retval));
  }
  async wasmHashOf(id) {
    const d = await this.server.getContractData(id, S.xdr.ScVal.scvLedgerKeyContractInstance());
    const x = d.val.contractData.val.instance.executable;
    return x.type === 'contractExecutableWasm' ? hex(x.wasmHash.value || x.wasmHash) : x.type;
  }
  async wasm(hash) {
    const w = Buffer.from(await this.server.getContractWasmByHash(Buffer.from(hash, 'hex')));
    if (hex(sha256(w)) !== hash) throw new Error(`the ledger returned a Wasm with sha256 ${hex(sha256(w))}, not ${hash}`);
    return w;
  }
  async keysOf(account) {
    const a = await this.server.getAccountEntry(account), t = a.thresholds.value;
    return { master: t[0], thresholds: [t[1], t[2], t[3]], signers: a.signers.map((s) => s.weight) };
  }
  async trust(account, asset) {
    try { return String(BigInt((await this.server.getTrustline(account, asset)).balance)); } catch (e) { return 'none'; }
  }

  /* writes */
  async account(kp) {
    const g = kp.publicKey();
    if (!this.accounts.has(g)) {
      let a;
      for (let i = 0; ; i++) { try { a = await this.server.getAccount(g); break; } catch (e) { if (i >= 20) throw e; await sleep(1000); } }
      this.accounts.set(g, a.sequenceNumber());
    }
    return new S.Account(g, this.accounts.get(g));
  }
  /** Signs, records the exact unsigned envelope and its hash, and only then sends. */
  async send(step, tx, signers = [], extra = {}) {
    if (!this.allow) throw new Refuse(`read-only: ${step} was not sent`);
    if (!this.allow.has(step)) throw new Refuse(`${step} is not in the plan: not sent`);
    if (this.sent.some((s) => s.step === step)) throw new Refuse(`${step} was already sent once: not sent again`);
    const rec = { step, hash: hex(tx.hash()), status: 'SENDING', sent_xdr: tx.toXDR() };
    for (const k of signers) tx.sign(k);
    if (this.name === 'local' && !C.PLAN.some((p) => p.step === step)) rec.local_only = true;
    this.sent.push(rec);
    this.keep();
    const r = await this.server.sendTransaction(tx);
    if (r.status === 'ERROR') Object.assign(rec, { status: 'REJECTED_AT_SUBMIT', result: resultPath(r.errorResult.result) });
    else if (r.status !== 'PENDING') throw new Error(`${step}: the RPC answered ${r.status}`);
    else {
      let t;
      for (let i = 0; i < 400; i++) { t = await this.server.getTransaction(rec.hash); if (t.status !== 'NOT_FOUND') break; await sleep(500); }
      if (t.status === 'NOT_FOUND') throw new Error(`${step}: ${rec.hash} is in no ledger yet`);
      Object.assign(rec, { status: t.status, ledger: t.ledger, result: resultPath(t.resultXdr.result), fee_stroops: Number(BigInt(t.resultXdr.feeCharged)) });
      this.minLedger = Math.max(this.minLedger, t.ledger);
      this.accounts.set(tx.source, tx.sequence);
      Object.defineProperty(rec, 'raw', { value: t, enumerable: false });
    }
    this.keep();
    this.log(`  ${step}: ${rec.status} ${rec.result} ${rec.hash}`);
    const { sent_xdr, ...seen } = rec, e = { ...seen, ...extra };        // the envelope stays in the list of transactions
    Object.defineProperty(e, 'raw', { value: rec.raw, enumerable: false });
    return e;
  }
  async classic(step, source, ops, signers = [source]) {
    const b = new S.TransactionBuilder(await this.account(source), { fee: FEE, networkPassphrase: this.passphrase });
    for (const op of ops) b.addOperation(op);
    const tx = b.setTimeout(180).build();
    return this.send(step, tx, signers, { tx_xdr: tx.toXDR() });
  }

  /**
   * One contract call. Simulated first without signatures; then with the authorization entries signed by `auth`
   * (address → key; an address that is not there stays unsigned), and the network checks them. Sent only if `step`.
   * force: send even though the signatures were refused, so that the refusal is in a ledger.
   */
  async invoke(op, { step, source, signers = [source], auth = {}, force = false }) {
    const seq = step ? await this.account(source) : null;
    const g = source && (source.publicKey ? source.publicKey() : source);
    const build = (o) => (step ? new S.TransactionBuilder(new S.Account(g, seq.sequenceNumber()), { fee: FEE, networkPassphrase: this.passphrase }).addOperation(o).setTimeout(180).build() : this.draft(o, g));
    const first = await this.simulate(build(op));
    if (S.rpc.Api.isSimulationError(first)) return { status: 'REFUSED_IN_SIMULATION', error: firstLine(first.error), simulated_at: Number(first.latestLedger), signatures: 'none asked', tx_xdr: build(op).toXDR() };
    const entries = [];
    let unsigned = 0;
    for (const e of (first.result && first.result.auth) || []) {
      const who = authAddress(e);
      if (!who) entries.push(e);
      else if (!auth[who]) { entries.push(e); unsigned++; }
      else entries.push(await S.authorizeEntry(e, auth[who], Number(first.latestLedger) + 100, this.passphrase));
    }
    const signed = S.Operation.invokeHostFunction({ func: build(op).operations[0].func, auth: entries });
    const second = await this.simulate(build(signed));
    const extra = { accepted_without_signature_check: true, unsigned_entries: unsigned, simulated_at: Number(second.latestLedger), tx_xdr: build(signed).toXDR() };
    let tx;
    if (S.rpc.Api.isSimulationError(second)) {
      if (!step || !force) return { status: 'REFUSED_IN_SIMULATION', error: firstLine(second.error), ...extra };
      extra.simulation_error = firstLine(second.error);
      /* the resources of the unsigned simulation, with room for checking the signatures */
      const d = first.transactionData.build(), fee = Number(BigInt(d.resourceFee)) * 2 + 1000000;
      const data = new S.SorobanDataBuilder(d).setResources(d.resources.instructions * 2 + 1000000, d.resources.diskReadBytes + 10000, d.resources.writeBytes + 10000).setResourceFee(fee).build();
      tx = new S.TransactionBuilder(new S.Account(g, seq.sequenceNumber()), { fee: String(fee + Number(FEE)), networkPassphrase: this.passphrase }).addOperation(signed).setSorobanData(data).setTimeout(180).build();
    } else {
      if (!step) return { status: 'ACCEPTED_IN_SIMULATION', ...extra };
      tx = S.rpc.assembleTransaction(build(signed), second).build();
    }
    return this.send(step, tx, signers, extra);
  }
}
class Refuse extends Error {}

function credentials(entry) {
  const c = entry.credentials;
  return c.type === 'sorobanCredentialsAddress' ? c.address : c.type === 'sorobanCredentialsAddressV2' ? c.addressV2 : null;
}
const authAddress = (e) => { const c = credentials(e); return c && S.Address.fromScAddress(c.address).toString(); };

async function must(promise, what) {
  const e = await promise;
  if (e.status !== 'SUCCESS') throw new Error(`${what || e.step} should have been accepted: ${e.status} ${e.result || e.error || ''} ${e.simulation_error || ''}`);
  return e;
}

/* ── a deployment: accounts, two assets, the contract, both issuers locked ── */
async function deploy(net, K, codes, p) {
  const pub = (n) => K[n].publicKey();
  const live = new S.Asset(codes.live, pub('issuerLive')), sim = new S.Asset(codes.sim, pub('issuerSim'));
  const id = { live: live.contractId(net.passphrase), sim: sim.contractId(net.passphrase) };
  const signer = (n) => S.Operation.setOptions({ signer: { ed25519PublicKey: pub(n), weight: 1 } });
  await must(net.classic(p + 'gov-setup', K.gov, [signer('g1'), signer('g2'), signer('g3'), S.Operation.setOptions({ masterWeight: 0, lowThreshold: 2, medThreshold: 2, highThreshold: 3 })]));
  await must(net.classic(p + 'relay-setup', K.relay, [signer('proposer'), signer('verifier'), S.Operation.setOptions({ masterWeight: 0, lowThreshold: 2, medThreshold: 2, highThreshold: 2 })]));
  await must(net.invoke(S.Operation.createStellarAssetContract({ asset: live }), { step: p + 'asset-live', source: K.deployer }), 'asset-live');
  await must(net.invoke(S.Operation.createStellarAssetContract({ asset: sim }), { step: p + 'asset-sim', source: K.deployer }), 'asset-sim');
  const made = await must(net.invoke(S.Operation.createCustomContract({
    address: new S.Address(pub('deployer')), wasmHash: Buffer.from(C.WASM_SHA256, 'hex'), salt: crypto.randomBytes(32),
    constructorArgs: [addr(pub('gov')), addr(pub('relay')), addr(id.live), addr(id.sim)],
  }), { step: p + 'contract', source: K.deployer }), 'contract');
  const contract = plain(S.scValToNative(made.raw.returnValue));
  await must(net.invoke(call(id.live, 'set_admin', addr(contract)), { step: p + 'admin-live', source: K.issuerLive }), 'admin-live');
  await must(net.invoke(call(id.sim, 'set_admin', addr(contract)), { step: p + 'admin-sim', source: K.issuerSim }), 'admin-sim');
  await must(net.classic(p + 'lock-live', K.issuerLive, [S.Operation.setOptions({ masterWeight: 0 })]));
  await must(net.classic(p + 'lock-sim', K.issuerSim, [S.Operation.setOptions({ masterWeight: 0 })]));
  return { contract, relay: pub('relay'), assets: { live: { code: codes.live, account: pub('issuerLive'), contract: id.live }, sim: { code: codes.sim, account: pub('issuerSim'), contract: id.sim } } };
}
const ROLES = ['issuerLive', 'issuerSim', 'gov', 'relay', 'responsible', 'outsider', 'second'];
function newKeys() { return Object.fromEntries(['deployer', ...ROLES, 'g1', 'g2', 'g3', 'proposer', 'verifier'].map((n) => [n, S.Keypair.random()])); }
async function openAccounts(net, K, step, roles = ROLES) {
  const bot = net.cfg.friendbot || net.rpcUrl.replace(/\/rpc\/?$/, '') + '/friendbot';
  const r = await fetch(`${bot}?addr=${K.deployer.publicKey()}`);
  if (!r.ok) throw new Error(`friendbot answered HTTP ${r.status}`);
  await must(net.classic(step, K.deployer, roles.map((n) => S.Operation.createAccount({ destination: K[n].publicKey(), startingBalance: START_BALANCE }))));
}
/** Source-account calls: governance and relay sign the whole transaction. */
const asGov = (net, K, step, op) => net.invoke(op, { step, source: K.gov, signers: [K.g1, K.g2] });
const asRelay = (net, K, step, op) => net.invoke(op, { step, source: K.relay, signers: [K.proposer, K.verifier] });

/* ── the published deployment, from its public record ── */
/* open_site is the published relay's own site (ops/deploy/instaward-2/README.md): it accrues every hour */
function publishedRecord() {
  const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'evidence', 'testnet', f), 'utf8'));
  const r = read('contract.json'), flow = read('flows/A/statement.json');
  const asset = (k) => { const a = r.assets.find((x) => x.class === k); return { code: a.code, account: a.account, contract: a.contract }; };
  if (r.wasm_sha256 !== C.WASM_SHA256) throw new Refuse('evidence/testnet/contract.json names another Wasm');
  return { contract: r.contract, relay: r.relay.account, assets: { live: asset(1), sim: asset(0) },
    open_site: siteId('relay-simulated'), stated_site: flow.retire.site_id, statement: flow.statement_hash };
}
async function verifyPublished(net, P) {
  const cfg = await net.view(P.contract, 'config');
  const want = { relay: P.relay, live_asset: P.assets.live.contract, sim_asset: P.assets.sim.contract };
  for (const [k, v] of Object.entries(want)) if (cfg[k] !== v) throw new Error(`the contract's ${k} is ${cfg[k]}, not ${v}`);
  for (const a of Object.values(P.assets)) if (new S.Asset(a.code, a.account).contractId(net.passphrase) !== a.contract) throw new Error(`${a.contract} is not the asset contract of ${a.code}`);
  const h = await net.wasmHashOf(P.contract);
  if (h !== C.WASM_SHA256) throw new Error(`the contract runs ${h}, not ${C.WASM_SHA256}`);
}
async function snapshotPublished(net, P) {
  const s = { open_site: await net.view(P.contract, 'site', b32(P.open_site)), stated_site: await net.view(P.contract, 'site', b32(P.stated_site)) };
  for (const k of ['live', 'sim']) s['contract_' + P.assets[k].code] = await net.view(P.assets[k].contract, 'balance', addr(P.contract));
  return s;
}
/** The published relay keeps accruing every hour, so those fields of its site may move forward; nothing else may. */
const RELAY_FIELDS = ['next_seq', 'cumulative_mwh', 'accrued_wh', 'accrual_digest'];
function publishedUnchanged(before, after) {
  const strip = (s) => ({ ...s, open_site: Object.fromEntries(Object.entries(s.open_site).filter(([k]) => !RELAY_FIELDS.includes(k))) });
  const moved = BigInt(after.open_site.next_seq) - BigInt(before.open_site.next_seq);
  const pass = JSON.stringify(strip(before)) === JSON.stringify(strip(after)) && moved >= 0n
    && (moved > 0n || JSON.stringify(before.open_site) === JSON.stringify(after.open_site));
  return { pass, detail: pass ? (moved ? `its own relay accrued ${moved} more in the meantime` : 'identical before and after') : 'before and after differ' };
}

const unused = (l) => hex(sha256('refusals: unused statement ' + l));
/** The outsider's attempts that need no transaction. `outsider` is a throwaway key; its account need not exist. */
async function simulatePublished(net, P, outsider) {
  const entries = {}, g = outsider.publicKey(), as = { source: g };
  entries['asset-transfer'] = await net.invoke(call(P.assets.live.contract, 'transfer', addr(P.contract), addr(g), i128(1)), as);
  for (let i = 0; i < 3; i++) {
    const s = await net.view(P.contract, 'site', b32(P.open_site));
    entries['accrue-outsider-published'] = await net.invoke(accrueOp(P.contract, P.open_site, s.next_seq, BigInt(s.cumulative_mwh) + 1000n, unused('batch'), Number(s.class) === 0 ? 0 : 2), { ...as, auth: { [P.relay]: outsider } });
    if (!/Error\(Contract, #8\)/.test(entries['accrue-outsider-published'].error || '')) break;     // the relay accrued in between: read again
  }
  const open = await net.view(P.contract, 'site', b32(P.open_site));
  entries['retire-outsider-published'] = await net.invoke(retireOp(P.contract, P.open_site, open.retired_wh, open.accrued_wh, unused('outsider')), { ...as, auth: { [open.responsible]: outsider } });
  entries['mint-outsider-published'] = await net.invoke(call(P.assets.live.contract, 'mint', addr(P.contract), i128(10)), { ...as, auth: {} });
  return entries;
}
async function simulateExtras(net, P) {
  const s = await net.view(P.contract, 'site', b32(P.open_site)), t = await net.view(P.contract, 'site', b32(P.stated_site));
  const other = unused('extra'), level = Number(s.class) === 0 ? 2 : 0;
  const R = BigInt(s.retired_wh), A = BigInt(s.accrued_wh);
  const ops = {
    'x-reused': retireOp(P.contract, P.open_site, R, A, P.statement),
    'x-level': accrueOp(P.contract, P.open_site, s.next_seq, s.cumulative_mwh, other, level),
    'x-stale': retireOp(P.contract, P.stated_site, 0, t.retired_wh, other),
    'x-gap': retireOp(P.contract, P.open_site, R + 1n, A, other),
    'x-over': retireOp(P.contract, P.open_site, R, A + 1000000n, other),
    'x-replay': accrueOp(P.contract, P.open_site, 0, s.cumulative_mwh, other, Number(s.class) === 0 ? 0 : 2),
  };
  const out = {};
  for (const a of C.EXTRAS) out[a.key] = await net.invoke(ops[a.key], {});
  return out;
}
async function lockedState(net, D) {
  return { relay: await net.keysOf(D.relay), issuer_live: await net.keysOf(D.assets.live.account), issuer_sim: await net.keysOf(D.assets.sim.account) };
}
const lockedOk = (s) => s.relay.master === 0 && s.relay.thresholds.join() === '2,2,2' && s.relay.signers.join() === '1,1'
  && [s.issuer_live, s.issuer_sim].every((i) => i.master === 0 && i.signers.length === 0);

/** The names in the Wasm must be the ones the catalogue uses. */
function checkErrorNames(wasm) {
  const names = Object.fromEntries(S.contract.Spec.fromWasm(wasm).errorCases().map((e) => [String(e.name), Number(e.value)]));
  for (const [n, v] of Object.entries(C.CONTRACT_ERRORS)) if (names[n] !== v) throw new Error(`in the Wasm, ${n} is ${names[n]}, not ${v}`);
}

/* ── local only: a stand-in for the published deployment ── */
const LOCAL_STEPS = ['wasm-upload', 'accounts', ...C.PLAN.slice(5, 14).map((p) => p.step), 'site-open', 'site-stated', 'accrue-open-0', 'accrue-open-1', 'accrue-stated-0', 'retire-stated-0'].map((s) => 'standin-' + s);
async function buildStandIn(net, wasm) {
  const K = newKeys(), p = 'standin-';
  await openAccounts(net, K, p + 'accounts');
  await must(net.invoke(S.Operation.uploadContractWasm({ wasm }), { step: p + 'wasm-upload', source: K.deployer }), 'wasm-upload');
  const D = await deploy(net, K, { live: C.PUBLISHED_CODES[0], sim: C.PUBLISHED_CODES[1] }, p);
  const open = siteId('refusals-standin-open'), stated = siteId('refusals-standin-stated'), who = K.responsible.publicKey(), st = hex(sha256('refusals: stand-in statement'));
  await must(asGov(net, K, p + 'site-open', call(D.contract, 'register_site', b32(open), addr(who), u32(0), u64(0))), 'site-open');
  await must(asGov(net, K, p + 'site-stated', call(D.contract, 'register_site', b32(stated), addr(who), u32(0), u64(0))), 'site-stated');
  await must(asRelay(net, K, p + 'accrue-open-0', accrueOp(D.contract, open, 0, 1500000, hex(sha256('standin 0')), 0)), 'accrue-open-0');
  await must(asRelay(net, K, p + 'accrue-open-1', accrueOp(D.contract, open, 1, 3285741, hex(sha256('standin 1')), 0)), 'accrue-open-1');
  await must(asRelay(net, K, p + 'accrue-stated-0', accrueOp(D.contract, stated, 0, 412000000, hex(sha256('standin 2')), 0)), 'accrue-stated-0');
  await must(net.invoke(retireOp(D.contract, stated, 0, 412000, st), { step: p + 'retire-stated-0', source: K.responsible }), 'retire-stated-0');
  return { ...D, open_site: open, stated_site: stated, statement: st };        // public values only: the keys end here
}

/* ── the calls on the throwaway deployment: the run makes them, and --check compares a result file with them ── */
const LIVE = siteId('refusals-live'), SIM = siteId('refusals-simulated'), FRZ = siteId('refusals-frozen');
const batch = (n) => hex(sha256('refusals: batch ' + n)), st = (n) => hex(sha256('refusals: statement ' + n));
const NEXT = 414000000;
const FIRST = [412000, 413000], AGAIN = [413500, 414000];      // [closed, accrued] Wh of the live site: at the attempts, and at the end of the run
function throwawayCalls(D) {
  const accrue = (site, seq, mwh, level) => accrueOp(D.contract, site, seq, mwh, batch(site.slice(0, 8) + seq), level);
  const retire = (site, a, b, s) => retireOp(D.contract, site, a, b, s);
  /* the calls the contract refuses by its own rules. start/end follow the site's state, so that the same
     refusals can be asked again after the controls. */
  const byRule = ([retired, accrued]) => ({
    'retire-reused': [retire(LIVE, retired, accrued, st('first')), 'responsible'],
    'accrue-simulated-on-live': [accrue(LIVE, 2, NEXT, 0), 'relay'],
    'range-overlap': [retire(LIVE, 100, 200, st('overlap')), 'responsible'],
    'range-stale': [retire(LIVE, 0, 412000, st('stale')), 'responsible'],
    'range-gap': [retire(LIVE, retired + 100, accrued, st('gap')), 'responsible'],
    'range-over': [retire(LIVE, retired, accrued + 1, st('over')), 'responsible'],
    'frozen-retire': [retire(FRZ, 0, 10000, st('frozen')), 'responsible'],
    'frozen-accrue': [accrue(FRZ, 1, 11000000, 2), 'relay'],
    'accrue-replay': [accrue(LIVE, 1, 413000000, 2), 'relay'],
  });
  const sent = (outsider) => ({
    'accrue-outsider': [accrue(LIVE, 2, NEXT, 2), 'outsider'],
    'accrue-one-key': [accrue(LIVE, 2, NEXT, 2), 'relay'],
    'retire-outsider': [retire(LIVE, 412000, 413000, st('outsider')), 'outsider'],
    'issuer-payment': [S.Operation.payment({ destination: outsider, asset: new S.Asset(D.assets.live.code, D.assets.live.account), amount: '1' }), 'issuerLive'],
    'issuer-mint': [call(D.assets.live.contract, 'mint', addr(outsider), i128(10)), 'outsider'],
  });
  return { accrue, retire, byRule, sent };
}

/* ── the full run ── */
async function fullRun(net, run, P, log) {
  const K = newKeys(), g = (n) => K[n].publicKey(), entries = run.entries;
  const control = (id, title, pass, detail) => { run.controls.push({ id, title, pass: !!pass, detail }); log(`${pass ? 'PASS' : 'FAIL'} ${id} ${title} (${detail})`); };
  const attempt = async (key, promise) => { const e = await promise; entries[key] = e; log(`${key}: ${C.judgeAttempt(C.ATTEMPTS.find((a) => a.key === key), e).verdict}`); return e; };

  /* 1. the published deployment, as an outsider */
  log('published deployment, as an outsider');
  const locked = await lockedState(net, P);
  control('P1', 'the published relay account needs both keys and both published issuers are locked', lockedOk(locked), 'read from their accounts');
  await openAccounts(net, K, 'accounts');
  const before = await snapshotPublished(net, P);
  const QWATT = new S.Asset(P.assets.live.code, P.assets.live.account);
  Object.assign(entries, await simulatePublished(net, P, K.outsider));
  const trust = (limit) => [S.Operation.changeTrust({ asset: QWATT, limit }), S.Operation.changeTrust({ asset: QWATT, limit, source: g('second') })];
  await must(net.classic('published-trustlines', K.outsider, trust(undefined), [K.outsider, K.second]));
  let held;
  try {
    await attempt('payment', net.classic('payment', K.outsider, [S.Operation.payment({ destination: g('second'), asset: QWATT, amount: '1' })]));
    await attempt('offer', net.classic('offer', K.outsider, [S.Operation.manageSellOffer({ selling: QWATT, buying: S.Asset.native(), amount: '1', price: '1' })]));
    held = [await net.trust(g('outsider'), QWATT), await net.trust(g('second'), QWATT)];
  } finally { await must(net.classic('published-trustlines-removed', K.outsider, trust('0'), [K.outsider, K.second])); }
  const after = await snapshotPublished(net, P), same = publishedUnchanged(before, after);
  run.state.published = { before, after, locked };
  control('P0', 'the attempts changed nothing in the published contract, and the outsiders held 0 QWATT', same.pass && held.join() === '0,0', `${same.detail}; held ${held.join(' and ')}`);

  /* 2. the throwaway deployment */
  log('throwaway deployment');
  if (Object.values(C.THROWAWAY_CODES).some((c) => C.PUBLISHED_CODES.includes(c))) throw new Refuse('the throwaway assets must have other codes');
  const D = await deploy(net, K, C.THROWAWAY_CODES, ''), id = D.contract;
  run.throwaway = { ...D, sites: {} };
  if (await net.wasmHashOf(id) !== C.WASM_SHA256) throw new Error('the throwaway contract does not run the published Wasm');
  run.throwaway.sites = { live: LIVE, simulated: SIM, frozen: FRZ };
  const register = (step, site, klass) => must(asGov(net, K, step, call(id, 'register_site', b32(site), addr(g('responsible')), u32(klass), u64(0))), step);
  await register('site-live', LIVE, 1); await register('site-sim', SIM, 0); await register('site-frozen', FRZ, 1);
  const { accrue, retire, byRule, sent } = throwawayCalls(D), sends = sent(g('outsider'));
  const freeze = (step, on) => asGov(net, K, step, call(id, 'set_frozen', b32(FRZ), S.nativeToScVal(on)));
  await must(asRelay(net, K, 'accrue-live-0', accrue(LIVE, 0, 412000999, 2)), 'accrue-live-0');
  await must(asRelay(net, K, 'accrue-live-1', accrue(LIVE, 1, 413000000, 2)), 'accrue-live-1');
  await must(asRelay(net, K, 'accrue-sim-0', accrue(SIM, 0, 5000000, 0)), 'accrue-sim-0');
  await must(asRelay(net, K, 'accrue-frozen-0', accrue(FRZ, 0, 10000000, 2)), 'accrue-frozen-0');
  await must(net.invoke(retire(LIVE, 0, 412000, st('first')), { step: 'retire-live-0', source: K.responsible }), 'retire-live-0');
  await must(freeze('freeze', true), 'freeze');
  const T1 = new S.Asset(D.assets.live.code, D.assets.live.account);
  await must(net.classic('throwaway-trustline', K.outsider, [S.Operation.changeTrust({ asset: T1 })]));
  const snapshot = async () => ({
    live: await net.view(id, 'site', b32(LIVE)), simulated: await net.view(id, 'site', b32(SIM)), frozen: await net.view(id, 'site', b32(FRZ)),
    contract_live: await net.view(D.assets.live.contract, 'balance', addr(id)), contract_sim: await net.view(D.assets.sim.contract, 'balance', addr(id)),
    outsider_live: await net.trust(g('outsider'), T1),
  });
  const s0 = await snapshot();

  for (const [key, [op, who]] of Object.entries(byRule(FIRST))) await attempt(key, net.invoke(op, { source: g(who) }));
  await attempt('accrue-outsider', net.invoke(sends['accrue-outsider'][0], { step: 'accrue-outsider', source: K.outsider, auth: { [g('relay')]: K.outsider }, force: true }));
  await attempt('accrue-one-key', net.invoke(sends['accrue-one-key'][0], { step: 'accrue-one-key', source: K.relay, signers: [K.proposer] }));
  await attempt('retire-outsider', net.invoke(sends['retire-outsider'][0], { step: 'retire-outsider', source: K.outsider, auth: { [g('responsible')]: K.outsider }, force: true }));
  await attempt('issuer-payment', net.classic('issuer-payment', K.issuerLive, [sends['issuer-payment'][0]]));
  await attempt('issuer-mint', net.invoke(sends['issuer-mint'][0], { step: 'issuer-mint', source: K.outsider, auth: { [id]: K.issuerLive }, force: true }));
  const s1 = await snapshot();

  /* observation: an offer to acquire units is not one of the refusals */
  const bid = await net.classic('bid', K.outsider, [S.Operation.manageBuyOffer({ selling: S.Asset.native(), buying: T1, buyAmount: '1', price: '1' })]);
  let cancelled = 'nothing to cancel';
  if (bid.status === 'SUCCESS') {
    const offerId = findKey(bid.raw.resultXdr.result, 'offerId');
    if (offerId == null) throw new Error('the bid was accepted but its number was not found, so it is still open');
    cancelled = (await net.classic('bid-cancelled', K.outsider, [S.Operation.manageBuyOffer({ selling: S.Asset.native(), buying: T1, buyAmount: '0', price: '1', offerId: String(offerId) })])).status;
  }
  run.observations.push({ key: 'bid', title: 'An offer to acquire units on the network\'s exchange', status: bid.status, hash: bid.hash, ledger: bid.ledger, cancelled,
    note: bid.status === 'SUCCESS' ? 'The network accepts it, because the issuers set no authorization flag. It cannot fill, since no account holds a unit. The run cancelled it.' : 'The network refused it.' });

  /* 3. controls: the same setup accepts the valid version of the calls */
  const eq = JSON.stringify(s0) === JSON.stringify(s1);
  control('C0', 'the refused attempts changed nothing: sites, contract balances, the outsider\'s balance', eq, eq ? 'identical before and after' : `before ${JSON.stringify(s0)} after ${JSON.stringify(s1)}`);
  const c1 = await asRelay(net, K, 'control-accrue', accrue(LIVE, 2, NEXT, 2));
  control('C1', 'the next accrual, signed with both relay keys, is accepted', c1.status === 'SUCCESS', c1.status);
  /* sent by the outsider with the responsible account's signature: the same form as RF10, with the right key */
  const c2 = await net.invoke(retire(LIVE, 412000, 413500, st('second')), { step: 'control-retire', source: K.outsider, auth: { [g('responsible')]: K.responsible } });
  control('C2', 'the next range, with a new statement and the responsible account\'s signature, is accepted', c2.status === 'SUCCESS', c2.status);
  const c3a = await freeze('control-unfreeze', false);
  const c3b = await net.invoke(retire(FRZ, 0, 5000, st('unfrozen')), { step: 'control-unfrozen-retire', source: K.responsible });
  control('C3', 'once governance unfreezes the site, it accepts a statement', c3a.status === 'SUCCESS' && c3b.status === 'SUCCESS', `${c3a.status}, ${c3b.status}`);
  await must(freeze('refreeze', true), 'refreeze');
  const s2 = await snapshot();
  control('C4', 'nothing is left outstanding: the contract and the outsider hold 0', [s2.contract_live, s2.contract_sim, s2.outsider_live].every((x) => x === '0'), `${s2.contract_live}, ${s2.contract_sim}, ${s2.outsider_live}`);
  run.state.throwaway = { before: s0, after: s1, end: s2 };

  /* 4. the same refusals against the final state: the calls that --check simulates again later */
  for (const [key, [op, who]] of Object.entries(byRule(AGAIN))) {
    const e = await net.invoke(op, { source: g(who) });
    if (C.judgeAttempt(C.ATTEMPTS.find((a) => a.key === key), e).verdict !== 'REFUSED_AS_EXPECTED') throw new Error(`${key}: refused for another reason at the end of the run: ${e.error || e.status}`);
    entries[key].recheck_xdr = e.tx_xdr;
  }
}

/* ── results ── */
function newRun(net, mode, P, wasm) {
  return { format: C.FORMAT, mode, status: 'incomplete', generated_at: new Date().toISOString(),
    network: { name: net.name, label: net.cfg.label, passphrase: net.passphrase, protocol: net.protocol },
    note: 'Prototype with simulated data. Public values only: the keys existed in memory during the run. tx_xdr is the unsigned transaction.',
    script_commit: git(['rev-parse', 'HEAD']) || null, script_modified: git(['status', '--porcelain', '--', ...SCRIPT_FILES]) !== '',
    wasm: { sha256: C.WASM_SHA256, bytes: wasm.length }, published: P, throwaway: null,
    entries: {}, controls: [], observations: [], state: {}, transactions: [] };
}
const SCRIPT_FILES = ['ops/refusals.js', 'ops/refusals-catalogue.js', 'relay/package.json', 'relay/package-lock.json', 'evidence/testnet/contract.json', 'evidence/testnet/flows'];
function git(a) { const r = spawnSync('git', a, { cwd: ROOT, encoding: 'utf8' }); return r.status === 0 ? r.stdout.trim() : null; }
function save(run, dir) {
  const json = JSON.stringify(run, null, 1) + '\n', md = C.markdown(run);
  if (SEED.test(json) || SEED.test(md)) throw new Refuse('a secret key would have been written: nothing was saved');
  fs.mkdirSync(dir, { recursive: true });
  /* whole files only: a run that is killed leaves the last complete record */
  for (const [name, body] of [['refusals.json', json], ['refusals.md', md]]) { const f = path.join(dir, name); fs.writeFileSync(f + '.part', body); fs.renameSync(f + '.part', f); }
  return path.join(dir, 'refusals.json');
}

/* ── re-check a result file, sending nothing ── */
/** Without network: the file is judged again from its raw outcomes, and each call must be the one the catalogue names. */
function checkOffline(run, text) {
  const out = [], add = (id, pass, detail) => out.push({ id, pass: !!pass, detail });
  add('no secret', !SEED.test(text), 'no string shaped like a secret key');
  add('format', run.format === C.FORMAT && run.mode === 'full' && run.status === 'complete', `${run.format}, ${run.mode}, ${run.status}`);
  const net = NETWORKS[(run.network || {}).name];
  add('network', net && run.network.passphrase === net.passphrase, (run.network || {}).passphrase);
  add('wasm', (run.wasm || {}).sha256 === C.WASM_SHA256, (run.wasm || {}).sha256);
  if (!net || !run.throwaway || !run.published) { add('deployments', false, 'missing'); return out; }
  const codes = [run.throwaway.assets.live.code, run.throwaway.assets.sim.code];
  add('throwaway asset codes', codes.join() === Object.values(C.THROWAWAY_CODES).join(), codes.join(', '));
  if (run.network.name === 'testnet') { const P = publishedRecord(); add('published deployment', P.contract === run.published.contract && JSON.stringify(P.assets) === JSON.stringify(run.published.assets), run.published.contract); }
  for (const a of C.ATTEMPTS) {
    const e = (run.entries || {})[a.key], j = C.judgeAttempt(a, e);
    let pass = j.verdict === 'REFUSED_AS_EXPECTED', detail = j.reason || j.verdict;
    if (pass) {
      for (const [x, at] of [[e.tx_xdr, FIRST], [e.recheck_xdr, AGAIN]].filter((p) => p[0])) {
        const why = wrongCall(a, x, run, net.passphrase, at);
        if (why) { pass = false; detail = why; }
      }
      if (!e.tx_xdr) { pass = false; detail = 'no transaction recorded'; }
      if (pass && a.stops !== 'simulation') { const why = notSent(e, (run.transactions || []).find((t) => t.step === a.key), net.passphrase); if (why) { pass = false; detail = why; } }
      if (a.on === 'throwaway' && a.stops === 'simulation' && !e.recheck_xdr) { pass = false; detail = 'no call recorded for a later check'; }
    }
    add(a.key, pass, detail);
  }
  add('controls', C.CONTROLS.every((i) => (run.controls || []).some((c) => c.id === i && c.pass === true)), C.CONTROLS.join(', '));
  const lock = ((run.state || {}).published || {}).locked;
  add('published lock', lock && lockedOk(lock), 'the relay and issuer accounts, as P1 read them');
  const wrong = (run.transactions || []).filter((t) => hashOf(t.sent_xdr, net.passphrase) !== t.hash).map((t) => t.step);
  add('envelopes', !wrong.length && (run.transactions || []).length > 0, wrong.length ? `the hash is not the recorded envelope's: ${wrong.join(', ')}` : 'each hash is the one of its recorded envelope');
  const sent = (run.transactions || []).filter((t) => !t.local_only).map((t) => t.step);
  add('plan', sent.join() === C.PLAN.map((p) => p.step).join(), `${sent.length} transactions sent, ${C.PLAN.length} planned`);
  return out;
}
const hashOf = (xdr, passphrase) => { try { return hex(S.TransactionBuilder.fromXDR(xdr, passphrase).hash()); } catch (e) { return null; } };
/** An attempt that was sent: its hash, its outcome and its call are the ones of the envelope in the list of transactions. */
function notSent(e, t, passphrase) {
  if (!t || !t.sent_xdr) return 'its envelope is not in the list of transactions';
  if (['hash', 'status', 'result', 'ledger'].some((k) => e[k] !== t[k])) return 'its outcome is not the one in the list of transactions';
  return JSON.stringify(describe(e.tx_xdr, passphrase)) === JSON.stringify(describe(t.sent_xdr, passphrase)) ? null : 'the envelope sent makes another call';
}
/** The arguments of the attempt, as the catalogue's run makes them. at: the live site's totals the call was made for. */
function wrongArguments(a, d, run, passphrase, at) {
  const asked = (op) => { const { source, ...x } = describe(new S.TransactionBuilder(new S.Account(d.source, '0'), { fee: FEE, networkPassphrase: passphrase }).addOperation(op).setTimeout(0).build().toXDR(), passphrase); return JSON.stringify(x); };
  const { source, ...got } = d, is = (op) => (JSON.stringify(got) === asked(op) ? null : `the ${a.call} call has other arguments`);
  if (a.on === 'throwaway') {
    const T = throwawayCalls(run.throwaway), s = run.state.throwaway.before.live, who = { responsible: s.responsible, relay: run.throwaway.relay, issuerLive: run.throwaway.assets.live.account };
    const [op, by] = { ...T.byRule(at), ...T.sent(describe(run.entries['accrue-outsider'].tx_xdr, passphrase).source) }[a.key];
    return who[by] && who[by] !== source ? `the call is made by ${source}, not by the ${by} account` : is(op);
  }
  const P = run.published, QWATT = new S.Asset(P.assets.live.code, P.assets.live.account), { before, after } = run.state.published;
  if (a.key === 'payment') return d.destination && d.destination !== source ? is(S.Operation.payment({ destination: d.destination, asset: QWATT, amount: '1' })) : 'it pays nobody else';
  if (a.key === 'offer') return is(S.Operation.manageSellOffer({ selling: QWATT, buying: S.Asset.native(), amount: '1', price: '1' }));
  if (a.key === 'asset-transfer') return is(call(P.assets.live.contract, 'transfer', addr(P.contract), addr(source), i128(1)));
  if (a.key === 'mint-outsider-published') return is(call(P.assets.live.contract, 'mint', addr(P.contract), i128(10)));
  /* the published relay may accrue during the run, so these two follow the site between the two readings */
  const b = before.open_site, z = after.open_site, within = (v, k, more = 0n) => BigInt(v) >= BigInt(b[k]) + more && BigInt(v) <= BigInt(z[k]) + more;
  if (a.key === 'accrue-outsider-published') return within(d.args[1], 'next_seq') && within(d.args[2], 'cumulative_mwh', 1000n) ? is(accrueOp(P.contract, P.open_site, d.args[1], d.args[2], unused('batch'), Number(b.class) === 0 ? 0 : 2)) : 'it is not the next accrual of the site';
  return within(d.args[2], 'accrued_wh') ? is(retireOp(P.contract, P.open_site, b.retired_wh, d.args[2], unused('outsider'))) : 'it is not the next range of the site';
}
function wrongCall(a, xdr, run, passphrase, at) {
  let d;
  try { d = describe(xdr, passphrase); } catch (e) { return 'its transaction does not decode'; }
  const D = run[a.on], on = a.call === 'accrue' || a.call === 'retire' ? D.contract : D.assets.live.contract;
  if ((d.fn || d.type) !== a.call) return `the transaction is ${d.fn || d.type}, not ${a.call}`;
  if (d.contract ? d.contract !== on : d.asset !== `${D.assets.live.code}:${D.assets.live.account}`) return `the transaction is about ${d.contract || d.asset}, not the ${a.on} deployment`;
  try { return wrongArguments(a, d, run, passphrase, at); } catch (e) { return 'its arguments could not be compared: ' + firstLine(e.message); }
}
/** Sign again, with a new throwaway key, the entries that were signed: the old signatures expired with their ledger. */
async function resign(net, xdr) {
  const op = S.TransactionBuilder.fromXDR(xdr, net.passphrase).operations[0], kp = S.Keypair.random(), auth = [];
  const until = Number((await net.server.getLatestLedger()).sequence) + 100;
  for (const e of op.auth || []) { const c = credentials(e); auth.push(c && c.signature.type !== 'scvVoid' ? await S.authorizeEntry(e, kp, until, net.passphrase) : e); }
  return S.Operation.invokeHostFunction({ func: op.func, auth });
}
async function checkOnline(net, run) {
  const out = [], add = (id, pass, detail) => out.push({ id, pass: !!pass, detail });
  const guard = async (id, fn) => { try { const [p, d] = await fn(); add(id, p, d); } catch (e) { add(id, false, firstLine(e.message)); } };
  for (const w of ['published', 'throwaway']) await guard(`${w} contract runs the published Wasm`, async () => { const h = await net.wasmHashOf(run[w].contract); return [h === C.WASM_SHA256, h]; });
  for (const w of ['published', 'throwaway']) await guard(`${w}: relay needs both keys, both issuers locked`, async () => { const s = await lockedState(net, run[w]); return [lockedOk(s), JSON.stringify(s)]; });
  for (const a of C.ATTEMPTS) {
    const e = run.entries[a.key];
    if (!e) { add(a.key, false, 'not in the file'); continue; }
    /* a ledger only says that a refused call trapped, so its reason is asked again too */
    if (a.stops === 'simulation' || (a.stops === 'ledger' && a.reason.kind === 'auth')) await guard(a.key + ': simulated again', async () => {
      const op = await resign(net, e.recheck_xdr || e.tx_xdr), r = await net.simulate(net.draft(op, describe(e.tx_xdr, net.passphrase).source));
      const now = S.rpc.Api.isSimulationError(r) ? { status: 'REFUSED_IN_SIMULATION', error: firstLine(r.error) } : { status: 'ACCEPTED_IN_SIMULATION' };
      const j = C.judgeAttempt({ ...a, stops: 'simulation' }, now);
      return [j.verdict === 'REFUSED_AS_EXPECTED', `${j.verdict}: ${j.reason || ''} at ledger ${r.latestLedger}`];
    });
    if (a.stops === 'ledger') await guard(a.key + ': read from the ledger', async () => {
      const t = await transaction(net, e.hash);
      if (!t) return [false, `${e.hash} was not found`];
      const same = describe(t.envelope, net.passphrase), rec = describe(e.tx_xdr, net.passphrase);
      const ok = !t.successful && t.ledger === e.ledger && t.result === e.result && JSON.stringify(same) === JSON.stringify(rec);
      return [ok, `ledger ${t.ledger}, ${t.result}`];
    });
    if (a.stops === 'submit') await guard(a.key + ': in no ledger', async () => { const t = await transaction(net, e.hash); return [!t || !t.successful, t ? `found in ledger ${t.ledger}` : 'the recorded envelope was not found, as expected']; });
  }
  return out;
}
/** From the RPC (about seven days), then from Horizon (testnet). */
async function transaction(net, hash) {
  const t = await net.server.getTransaction(hash);
  const b64 = (x) => (typeof x === 'string' ? x : x.toXDR('base64'));
  if (t.status !== 'NOT_FOUND') return { successful: t.status === 'SUCCESS', ledger: t.ledger, result: resultPath(t.resultXdr.result), envelope: b64(t.envelopeXdr) };
  if (!net.cfg.horizon) return null;
  const r = await fetch(`${net.cfg.horizon}/transactions/${hash}`);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`Horizon answered HTTP ${r.status}`);
  const h = await r.json();
  return { successful: h.successful, ledger: h.ledger, result: resultPath(S.xdr.TransactionResult.fromXDR(h.result_xdr, 'base64').result), envelope: h.envelope_xdr };
}

/* ── command line ── */
function parseArgs(argv) {
  const o = { mode: 'full', network: null, rpc: null, out: null, wasm: null, approval: null, check: null, offline: false };
  const value = (i, n) => { const v = argv[i + 1]; if (v == null || v.startsWith('--')) throw new Refuse(`${n} needs a value`); return v; };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--simulate') o.mode = 'simulate';
    else if (a === '--plan') o.mode = 'plan';
    else if (a === '--offline') o.offline = true;
    else if (a === '--check') { o.mode = 'check'; o.check = value(i++, a); }
    else if (a === '--i-have-approval') o.approval = value(i++, a);
    else if (['--network', '--rpc', '--out', '--wasm'].includes(a)) o[a.slice(2)] = value(i++, a);
    else throw new Refuse(`unknown option ${a}`);
  }
  if (o.network && !NETWORKS[o.network]) throw new Refuse(`--network is local or testnet, not ${o.network}. Mainnet is never allowed`);
  if (o.mode === 'simulate' && o.network === 'local') throw new Refuse('--simulate reads the published testnet contract');
  if (o.mode === 'simulate') o.network = 'testnet';
  if (o.mode === 'full') o.network = o.network || 'local';
  if (o.wasm && !(o.mode === 'full' && o.network === 'local')) throw new Refuse('--wasm is for a local run only');
  if (o.mode === 'full' && o.network === 'local' && o.rpc && !/^http:\/\/(localhost|127\.0\.0\.1)[:/]/.test(o.rpc)) throw new Refuse('a local run needs an RPC on localhost');
  if (o.mode === 'full' && o.network === 'testnet' && !/^[0-9a-f]{40}$/.test(o.approval || '')) throw new Refuse('a testnet run needs the founders\' written approval: --i-have-approval <the approved commit, 40 characters>. --plan lists what it sends');
  return o;
}
/** The approval names a commit: the script, its SDK version and the published record must still be the ones of that commit. */
function checkApproval(commit) {
  if (git(['cat-file', '-e', commit + '^{commit}']) === null) throw new Refuse(`commit ${commit} is not in this repository`);
  if (git(['diff', '--quiet', commit, '--', ...SCRIPT_FILES]) === null) throw new Refuse('the script is not the approved one: it differs from commit ' + commit);
}
function printPlan() {
  const n = C.planCounts();
  for (const [i, p] of C.PLAN.entries()) console.log(`${String(i + 1).padStart(2)}  ${p.on.padEnd(9)}  ${{ ok: 'accepted', fails: 'fails in a ledger', rejected: 'refused when sent' }[p.lands].padEnd(17)}  ${p.step}: ${p.what}`);
  console.log(`\n${n.sent} transactions: ${n.accepted} accepted, ${n.failed} failing in a ledger, ${n.rejected_at_submit} refused when sent. ${n.touching_published} of them involve the published QWATT asset; none changes the published contract.`);
  console.log(`Plus ${n.friendbot_requests} friendbot request. ${n.accounts} throwaway accounts.`);
}
function printChecks(list) { for (const c of list) console.log(`${c.pass ? 'PASS' : 'FAIL'}  ${c.id}  ${c.detail || ''}`); return list.every((c) => c.pass); }

async function main(argv) {
  const o = parseArgs(argv), log = (s) => console.log(redact(s));
  if (o.mode === 'plan') { printPlan(); return 0; }

  if (o.mode === 'check') {
    const text = fs.readFileSync(o.check, 'utf8'), run = JSON.parse(text);
    let ok = printChecks(checkOffline(run, text));
    if (o.offline) { console.log('\nOffline: the file agrees with itself. Whether the network agrees was not checked.'); return ok ? 0 : 1; }
    if (o.network && o.network !== run.network.name) throw new Refuse(`the file is from ${run.network.name}`);
    if (!NETWORKS[run.network.name]) throw new Refuse('the file names no network this script reads');
    const net = await new Net({ name: run.network.name, rpc: o.rpc }).open();
    console.log(`\nread from the ${net.cfg.label}, nothing sent`);
    ok = printChecks(await checkOnline(net, run)) && ok;
    console.log(ok ? '\nEverything agrees.' : '\nSomething does not agree: see FAIL.');
    return ok ? 0 : 1;
  }

  if (o.mode === 'simulate') {
    const net = await new Net({ name: 'testnet', rpc: o.rpc }).open(), P = publishedRecord(), wasm = await net.wasm(C.WASM_SHA256);
    checkErrorNames(wasm);
    await verifyPublished(net, P);
    const run = newRun(net, 'simulate', P, wasm), before = await snapshotPublished(net, P);
    run.entries = await simulatePublished(net, P, S.Keypair.random());
    run.extras = await simulateExtras(net, P);
    const same = publishedUnchanged(before, await snapshotPublished(net, P)), locked = await lockedState(net, P);
    run.state.locked = locked;
    run.controls.push({ id: 'P0', title: 'the published contract did not change', pass: same.pass, detail: same.detail },
      { id: 'P1', title: 'the relay account needs both keys and both issuers are locked', pass: lockedOk(locked), detail: 'read from their accounts' });
    run.status = 'complete';
    console.log(C.markdown(run));
    if (o.out) console.log(save(run, path.resolve(o.out)));
    const counted = C.ATTEMPTS.filter((a) => a.on === 'published' && a.stops === 'simulation');
    const good = counted.every((a) => C.judgeAttempt(a, run.entries[a.key]).verdict === 'REFUSED_AS_EXPECTED') && C.EXTRAS.every((a) => C.judgeAttempt(a, run.extras[a.key]).verdict === 'REFUSED_AS_EXPECTED');
    return good && run.controls.every((c) => c.pass) ? 0 : 1;
  }

  if (o.network === 'testnet') checkApproval(o.approval);
  const allow = new Set(C.PLAN.map((p) => p.step));
  if (o.network === 'local') LOCAL_STEPS.forEach((s) => allow.add(s));
  const net = await new Net({ name: o.network, rpc: o.rpc, allow, log }).open();
  let P;
  if (o.network === 'local') {
    let input;
    if (o.wasm) input = fs.readFileSync(o.wasm);
    else { log('reading the Wasm from testnet\'s ledger (read-only)'); input = await (await new Net({ name: 'testnet' }).open()).wasm(C.WASM_SHA256); }
    if (hex(sha256(input)) !== C.WASM_SHA256) throw new Refuse(`--wasm: sha256 ${hex(sha256(input))} is not the published one`);
    log('local stand-in for the published deployment');
    P = await buildStandIn(net, input);
  } else P = publishedRecord();
  const wasm = await net.wasm(C.WASM_SHA256);       // from this network's own ledger, checked against its hash
  checkErrorNames(wasm);
  await verifyPublished(net, P);
  const run = newRun(net, 'full', P, wasm), out = path.resolve(o.out || path.join(ROOT, 'ops-state', 'refusals-' + o.network));
  if (o.approval) run.approved_commit = o.approval;
  if (o.network === 'testnet' && fs.existsSync(path.join(out, 'refusals.json'))) throw new Refuse(`${out} already holds the record of a run: give another --out`);
  net.keep = () => { run.transactions = net.sent; save(run, out); };
  net.keep();                                        // an output folder that cannot be written stops here, before anything is sent
  try { await fullRun(net, run, P, log); run.status = 'complete'; } catch (e) { run.stopped_by = firstLine(e.message); }
  run.transactions = net.sent;
  const v = C.judge(run.entries);
  run.summary = { refused_as_expected: v.passed, total: v.total, controls_passed: run.controls.filter((c) => c.pass).length, controls: run.controls.length, transactions_sent: net.sent.filter((t) => !t.local_only).length };
  const file = save(run, out);
  const good = run.status === 'complete' && v.passed === v.total && run.controls.every((c) => c.pass);
  if (run.stopped_by) console.error('stopped: ' + run.stopped_by);
  console.log(`\n${v.passed}/${v.total} refused for the expected reason, controls ${run.summary.controls_passed}/${run.summary.controls}, ${run.summary.transactions_sent} planned transactions sent on the ${net.cfg.label}\n${file}`);
  return good ? 0 : 1;
}

module.exports = { Net, Refuse, NETWORKS, SEED, parseArgs, main, describe, resultPath, publishedRecord, publishedUnchanged, lockedOk, checkOffline, checkOnline, simulatePublished, save, redact, LOCAL_STEPS };
if (require.main === module) main(process.argv.slice(2)).then((c) => process.exit(c), (e) => { console.error((e instanceof Refuse ? 'refused: ' : 'could not run: ') + redact(e.message)); process.exit(2); });
