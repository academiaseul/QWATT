#!/usr/bin/env node
/**
 * QWATT relay — end-to-end check of the accrual core on a LOCAL standalone network
 * ---------------------------------------------------------------------------
 *   node relay/relay-local.js --wasm <qwatt-soroban>/target/wasm32v1-none/release/qwatt_issuance.wasm [--rpc http://localhost:8000/rpc]
 *
 * Refuses to run unless the RPC reports the standalone passphrase. Every key is a throwaway in memory.
 * On a real stellar-core + RPC (stellar/quickstart --local) with qwatt-issuance after decision D2/B1:
 *
 *   1. a 2-of-3 anchor account writes four anchors (batch seqs 0, 1, 3, 4: seq 2 refused, never anchored;
 *      seq 4 by the stand-in, proposer + third);
 *   2. a relay account becomes 2-of-2 (proposer + verifier keys, thresholds 2/2/2, master 0);
 *   3. governance registers the site; then, until planNext says up_to_date:
 *        proposer: plan from the chain + contract, build accrue, simulate (prepareTransaction), sign the envelope;
 *        verifier: plan again on its own, matchAccrual, add its signature, submit;
 *   4. checks: every accrual lands; accrual seq 2 carries batch seq 3; the contract digest replays;
 *      the proposer's envelope alone is refused; a stale (already accrued) envelope is refused by the
 *      contract (SeqReplay) and judged relay.args_mismatch by the verifier; a fee above the cap is refused.
 */

'use strict';

const fs = require('fs');
const crypto = require('crypto');
const S = require('@stellar/stellar-sdk');
const A = require('./accrual');

const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const RPC = arg('--rpc', 'http://localhost:8000/rpc');
const WASM = arg('--wasm');
const PASS = 'Standalone Network ; February 2017';
const server = new S.rpc.Server(RPC, { allowHttp: RPC.startsWith('http://localhost') });
const sha = (s) => crypto.createHash('sha256').update(s).digest();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const check = (id, title, ok, detail = '') => { results.push({ id, ok }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${id}  ${title}${detail ? '  · ' + detail : ''}`); };

async function waitTx(hash) { for (let i = 0; i < 60; i++) { const t = await server.getTransaction(hash); if (t.status !== 'NOT_FOUND') return t; await sleep(500); } throw new Error('timeout'); }
async function submit(tx) {
  const s = await server.sendTransaction(tx);
  // DUPLICATE: this exact transaction was already submitted (it may have landed): never read as a new success
  if (s.status === 'DUPLICATE') return { ok: false, status: 'DUPLICATE', why: 'already submitted' };
  if (s.status === 'ERROR') return { ok: false, status: 'REJECTED_AT_SUBMIT', why: s.errorResult && s.errorResult.result ? s.errorResult.result.type : '' };
  const t = await waitTx(s.hash);
  return { ok: t.status === 'SUCCESS', status: t.status, hash: s.hash, ret: t.returnValue, envelope: t.envelopeXdr };
}
async function classic(kp, ops, signers, memo) {
  const acct = await server.getAccount(kp.publicKey());
  let b = new S.TransactionBuilder(acct, { fee: '1000', networkPassphrase: PASS }).setTimeout(60);
  for (const o of ops) b = b.addOperation(o);
  if (memo) b = b.addMemo(S.Memo.text(memo));
  const tx = b.build();
  for (const k of signers) tx.sign(k);
  const r = await submit(tx);
  return { ...r, record: { hash: r.hash, successful: r.ok, source_account: kp.publicKey(), envelope_xdr: tx.toEnvelope().toXDR('base64') } };
}
async function soroban(kp, op, signers) {
  const acct = await server.getAccount(kp.publicKey());
  let tx = new S.TransactionBuilder(acct, { fee: S.BASE_FEE, networkPassphrase: PASS }).addOperation(op).setTimeout(60).build();
  tx = await server.prepareTransaction(tx);
  for (const k of signers) tx.sign(k);
  return submit(tx);
}
const fund = async (kp) => { const r = await fetch(`${RPC.replace(/\/rpc$/, '')}/friendbot?addr=${kp.publicKey()}`); if (!r.ok) throw new Error('friendbot'); };

/** The contract's site(site_id), decoded into planNext's shape (null when unregistered). */
async function readSite(cfg, viewer) {
  const op = S.Operation.invokeContractFunction({ contract: cfg.relay.contract_id, function: 'site', args: [S.nativeToScVal(A.contractSiteId(cfg.relay.site))] });
  const tx = new S.TransactionBuilder(await server.getAccount(viewer), { fee: S.BASE_FEE, networkPassphrase: PASS }).addOperation(op).setTimeout(60).build();
  const sim = await server.simulateTransaction(tx);
  if (!sim.result) throw new Error('site() simulation failed');
  const v = S.scValToNative(sim.result.retval);
  if (v == null) return null;
  return { class: v.class, frozen: v.frozen, next_seq: BigInt(v.next_seq), cumulative_mwh: BigInt(v.cumulative_mwh), accrual_digest: Buffer.from(v.accrual_digest) };
}

/** Proposer: build, simulate and sign accrual n of an anchor with the relay account as source. */
async function propose(cfg, plan, proposerKp, { fee } = {}) {
  const acct = await server.getAccount(cfg.relay.relay_account);
  let tx = new S.TransactionBuilder(acct, { fee: S.BASE_FEE, networkPassphrase: PASS }).addOperation(A.accrueOperation(cfg, plan.n, plan.anchor)).setTimeout(3000).build();
  tx = await server.prepareTransaction(tx);
  if (fee) tx = S.TransactionBuilder.cloneFrom(tx, { fee: String(fee) }).build();  // force the total fee (to test the cap)
  tx.sign(proposerKp);
  return tx.toEnvelope().toXDR('base64');
}

async function main() {
  if (!WASM) { console.error('--wasm <path to qwatt_issuance.wasm> is required'); process.exit(2); }
  const net = await server.getNetwork();
  if (net.passphrase !== PASS) { console.error('refusing: not the local standalone network'); process.exit(2); }
  const wasm = fs.readFileSync(WASM);
  console.log(`local network, protocol ${net.protocolVersion}; wasm sha256 ${sha(wasm).toString('hex')}`);

  const K = Object.fromEntries(['deployer', 'gov', 'anchor', 'relay', 'proposer', 'verifier', 'third', 'issLive', 'issSim'].map((n) => [n, S.Keypair.random()]));
  for (const n of ['deployer', 'gov', 'anchor', 'relay']) await fund(K[n]);

  // 1. the anchor account as in Instaward #1: 2-of-3 (proposer, verifier, third), master 0. Four anchors:
  //    batch seq 2 refused (never anchored); batch seq 4 anchored by the stand-in (proposer + third)
  const as = await classic(K.anchor, [
    ...['proposer', 'verifier', 'third'].map((r) => S.Operation.setOptions({ signer: { ed25519PublicKey: K[r].publicKey(), weight: 1 } })),
    S.Operation.setOptions({ masterWeight: 0, lowThreshold: 2, medThreshold: 2, highThreshold: 2 }),
  ], [K.anchor]);
  if (!as.ok) throw new Error('anchor account setup failed');
  const H = [0, 1, 2, 3, 4].map((i) => sha('relay-local batch ' + i).toString('hex'));
  const records = [];
  for (const [seq, cum] of [[0, 1000], [1, 2500], [3, 2500], [4, 9100]]) {
    const r = await classic(K.anchor, [
      S.Operation.manageData({ name: 'qwatt.anchor.sha256', value: Buffer.from(H[seq], 'ascii') }),
      S.Operation.manageData({ name: 'qwatt.cumulative_mwh', value: Buffer.from(String(cum), 'ascii') }),
    ], seq === 4 ? [K.proposer, K.third] : [K.proposer, K.verifier], `QW#${seq}`);
    if (!r.ok) throw new Error('anchor ' + seq + ' failed');
    records.push(r.record);
  }

  // 2. relay account 2-of-2
  const rs = await classic(K.relay, [
    S.Operation.setOptions({ signer: { ed25519PublicKey: K.proposer.publicKey(), weight: 1 } }),
    S.Operation.setOptions({ signer: { ed25519PublicKey: K.verifier.publicKey(), weight: 1 } }),
    S.Operation.setOptions({ masterWeight: 0, lowThreshold: 2, medThreshold: 2, highThreshold: 2 }),
  ], [K.relay]);
  check('R0', 'relay account set up as 2-of-2', rs.ok, rs.status);

  // 3. contract with governance = gov, relay = relay account; site registered (live class, next_seq 0)
  const live = new S.Asset('QWATT', K.issLive.publicKey()), sim = new S.Asset('QWA0SIM', K.issSim.publicKey());
  for (const a of [live, sim]) await soroban(K.deployer, S.Operation.createStellarAssetContract({ asset: a }), [K.deployer]);
  await soroban(K.deployer, S.Operation.uploadContractWasm({ wasm }), [K.deployer]);
  const dep = await soroban(K.deployer, S.Operation.createCustomContract({
    address: new S.Address(K.deployer.publicKey()), wasmHash: sha(wasm), salt: crypto.randomBytes(32),
    constructorArgs: [new S.Address(K.gov.publicKey()).toScVal(), new S.Address(K.relay.publicKey()).toScVal(),
      new S.Address(live.contractId(PASS)).toScVal(), new S.Address(sim.contractId(PASS)).toScVal()],
  }), [K.deployer]);
  const CID = S.Address.fromScVal(dep.ret).toString();
  const cfg = A.checkRelayConfig({
    network_passphrase: PASS, anchor_account: K.anchor.publicKey(),
    signers: { proposer: K.proposer.publicKey(), verifier: K.verifier.publicKey(), third: K.third.publicKey() },
    relay: { contract_id: CID, relay_account: K.relay.publicKey(), site: 'relay-local-site', level: 2, max_fee: 100000,  // agreed with Jay, 8 Dec: about 18x the measured cost
      signers: { proposer: K.proposer.publicKey(), verifier: K.verifier.publicKey() } },
  });
  const reg = await soroban(K.gov, S.Operation.invokeContractFunction({ contract: CID, function: 'register_site', args: [
    S.nativeToScVal(A.contractSiteId(cfg.relay.site)), new S.Address(K.gov.publicKey()).toScVal(), S.nativeToScVal(1, { type: 'u32' }), S.nativeToScVal(0n, { type: 'u64' })] }), [K.gov]);
  check('R1', 'contract deployed with the relay account; site registered', reg.ok, CID);

  const anchors = A.anchorsFromHistory(records, cfg);
  check('R2', 'anchors read back from the run account: batch seqs 0,1,3,4, the last by the stand-in', anchors.map((a) => a.seq).join(',') === '0,1,3,4' && anchors[3].stand_in && !anchors[2].stand_in, anchors.map((a) => a.signed_by.join('+')).join(' · '));

  // R3: the proposer's envelope alone is refused by the network
  {
    const plan = A.planNext({ anchors, site: await readSite(cfg, K.deployer.publicKey()), cfg });
    const x = await propose(cfg, plan, K.proposer);
    const r = await submit(new S.Transaction(x, PASS));
    check('R3', 'accrual with the proposer\'s signature only refused', !r.ok, `${r.status} ${r.why || ''}`);
  }
  // R4: a fee above the cap is refused by the verifier before it signs
  {
    const plan = A.planNext({ anchors, site: await readSite(cfg, K.deployer.publicKey()), cfg });
    const x = await propose(cfg, plan, K.proposer, { fee: 100001 });
    const m = A.matchAccrual(x, plan, cfg);
    check('R4', 'verifier refuses a fee above max_fee', !m.match && m.reasons[0] === 'relay.fee_too_high', m.reasons.join(','));
  }

  // the relay loop: proposer plans + proposes; verifier plans on its own, matches, co-signs, submits
  let stale = null, accrued = 0;
  for (let guard = 0; guard < 10; guard++) {
    const pPlan = A.planNext({ anchors, site: await readSite(cfg, K.deployer.publicKey()), cfg });
    if (pPlan.status === 'up_to_date') break;
    if (pPlan.status !== 'next') { check('LOOP', 'proposer plan', false, `${pPlan.status} ${pPlan.detail}`); break; }
    const pending = await propose(cfg, pPlan, K.proposer);
    const vPlan = A.planNext({ anchors: A.anchorsFromHistory(records, cfg), site: await readSite(cfg, K.deployer.publicKey()), cfg });
    const m = A.matchAccrual(pending, vPlan, cfg);
    if (!m.match) { check('LOOP', `verifier match for accrual ${vPlan.n}`, false, `${m.reasons} ${m.detail}`); break; }
    m.tx.sign(K.verifier);
    const r = await submit(m.tx);
    check(`A${pPlan.n}`, `accrual ${pPlan.n} = batch seq ${pPlan.anchor.seq} (cumulative ${pPlan.anchor.cumulative_mwh})`, r.ok, r.status);
    if (!r.ok) break;
    accrued++;
    if (pPlan.n === 1n) stale = pending;  // the proposer's envelope for accrual 1, kept to replay it later
  }
  check('R5', 'four anchors → four accruals, then up_to_date', accrued === 4);

  const site = await readSite(cfg, K.deployer.publicKey());
  const final = A.planNext({ anchors, site, cfg });
  check('R6', 'the contract digest replays over the anchors (planNext: up_to_date)', final.status === 'up_to_date', `next_seq ${site.next_seq}, cumulative ${site.cumulative_mwh}`);
  check('R7', 'accrued_wh-relevant total = last anchor (9100 mWh)', site.cumulative_mwh === 9100n);

  // R8: a stale envelope (accrual 1, already landed) — the verifier refuses it (it no longer matches the plan)
  {
    const m = A.matchAccrual(stale, final.status === 'next' ? final : { n: site.next_seq, anchor: anchors[anchors.length - 1] }, cfg);
    check('R8', 'stale accrual (already accrued) refused by the verifier', !m.match, m.reasons.join(','));
  }
  // R9: the landed envelope resubmitted with the second signature. Same hash, so RPC may report the original
  // transaction's status: the only honest check is the contract's record, which must not move.
  {
    const t = new S.Transaction(stale, PASS); t.sign(K.verifier);
    const sent = await server.sendTransaction(t);
    await sleep(3000);
    const s2 = await readSite(cfg, K.deployer.publicKey());
    check('R9', 'the landed accrual resubmitted: no second accrual (site unchanged)', s2.next_seq === 4n && s2.cumulative_mwh === 9100n, `send status ${sent.status}`);
  }
  // R10: the same accrual rebuilt with a FRESH sequence number (no simulation), both keys: the contract refuses it (SeqReplay)
  {
    const old = new S.Transaction(stale, PASS);
    const t = new S.TransactionBuilder(await server.getAccount(cfg.relay.relay_account), { fee: old.fee, networkPassphrase: PASS })
      .addOperation(S.Operation.invokeHostFunction({ func: old.operations[0].func, auth: old.operations[0].auth }))
      .setSorobanData(old.toEnvelope().v1.tx.ext.sorobanData).setTimeout(60).build();
    t.sign(K.proposer); t.sign(K.verifier);
    const r = await submit(t);
    const s2 = await readSite(cfg, K.deployer.publicKey());
    check('R10', 'accrual 1 replayed with a fresh sequence and both keys: refused by the contract, site unchanged', !r.ok && s2.next_seq === 4n && s2.cumulative_mwh === 9100n, `${r.status} ${r.why || ''}`);
  }

  const fails = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - fails}/${results.length} PASS`);
  process.exit(fails ? 1 : 0);
}

main().catch((e) => { console.error('ERROR', e.message); process.exit(1); });
