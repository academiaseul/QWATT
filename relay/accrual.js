/**
 * QWATT — the two-key relay's pure core (Instaward #2, decision D2 option B1)
 * ---------------------------------------------------------------------------
 * Every batch anchored on the run account becomes ONE accrue() on qwatt-issuance, in anchor order,
 * never skipped and never repeated:
 *
 *   accrue(site_id, n, cumulative_mwh, batch_hash, level)
 *
 *   site_id         sha256("QWATT/site/v1\0" + site), the convention of the contract's spike and statements
 *   n               the site's ACCRUAL counter (0, 1, 2…), not the batch seq: a batch the verifier
 *                   refused (V3-11) takes a batch seq that is never anchored, and the counter stays contiguous
 *   cumulative_mwh  the total the anchor wrote (qwatt.cumulative_mwh)
 *   batch_hash      the hash the anchor wrote (qwatt.anchor.sha256)
 *   level           the site's evidence level, from the public config (A0 simulated, A1, A2)
 *
 * The transaction's source is the relay account: a classic account whose only signers are the proposer's
 * and the verifier's keys (weight 1 each, thresholds 2/2/2, master 0). The contract calls
 * relay.require_auth() once; with the relay as the source that authorization is the ENVELOPE, so each
 * host signs the envelope with stellar-cli (anchor/signer.js), exactly as for the anchors. Node never
 * reads a secret.
 *
 * Which anchor is next is never taken from memory or from events. The contract keeps a hash chain over
 * every accrual of a site (accrual_digest). The relay replays that chain over the first next_seq anchors
 * of the run account: if it reproduces the contract's digest and total, the next anchor is
 * anchors[next_seq]; if it does not, the two disagree and the relay stops (relay.diverged), because any
 * guess would accrue the wrong batch forever: the contract has no undo.
 *
 * No network here: Horizon records and contract state come in as plain values.
 */

'use strict';

const crypto = require('crypto');
const S = require('@stellar/stellar-sdk');
const { ANCHOR_KEY, CUMULATIVE_KEY, MAX_WINDOW_S } = require('./constants');

const SITE_TAG = 'QWATT/site/v1\u0000';
const TAG_ACCRUE = Buffer.from('QWATT/issuance/v1/accrue\u0000', 'latin1');
/** Contract constants (qwatt-issuance src/lib.rs). */
const CLASS_SIMULATED = 0;
const LEVEL_A0 = 0;
const LEVEL_A2 = 2;

/** Raw bytes of an XDR opaque (SDK 17 wraps them: {value}; older SDKs return a Buffer). */
const bytesOf = (v) => Buffer.from(v && v.value !== undefined ? v.value : v);
const sha256 = (...parts) => crypto.createHash('sha256').update(Buffer.concat(parts)).digest();
const be = (v, bytes) => { const b = Buffer.alloc(bytes); let x = BigInt(v); for (let i = bytes - 1; i >= 0; i--) { b[i] = Number(x & 0xffn); x >>= 8n; } return b; };

/** The contract's 32-byte site id for a feed site name. */
function contractSiteId(site) {
  if (typeof site !== 'string' || !site) throw new Error('relay: site must be a non-empty string');
  return sha256(Buffer.from(SITE_TAG + site, 'utf8'));
}

/** sha256(TAG_ACCRUE ‖ prev ‖ site_id ‖ seq:u64be ‖ cumulative_mwh:u128be ‖ level:u32be ‖ batch_hash), as the contract. */
function accrualDigest(prev, siteId, seq, cumulativeMwh, level, batchHash) {
  return sha256(TAG_ACCRUE, prev, siteId, be(seq, 8), be(cumulativeMwh, 16), be(level, 4), batchHash);
}

/** Validate the relay part of the config. Returns cfg. */
function checkRelayConfig(cfg) {
  if (!cfg || !cfg.network_passphrase) throw new Error('relay config: network_passphrase is required');
  if (!S.StrKey.isValidEd25519PublicKey(cfg.anchor_account || '')) throw new Error('relay config: anchor_account is not a G… key');
  const r = cfg.relay;
  if (!r) throw new Error('relay config: "relay" is required');
  if (!S.StrKey.isValidContract(r.contract_id || '')) throw new Error('relay config: contract_id is not a C… contract address');
  if (!S.StrKey.isValidEd25519PublicKey(r.relay_account || '')) throw new Error('relay config: relay_account is not a G… key');
  if (r.relay_account === cfg.anchor_account) throw new Error('relay config: the relay account cannot be the anchor account');
  contractSiteId(r.site);
  if (!Number.isInteger(r.level) || r.level < LEVEL_A0 || r.level > LEVEL_A2) throw new Error('relay config: level must be 0, 1 or 2');
  if (!Number.isSafeInteger(r.max_fee) || r.max_fee < 100) throw new Error('relay config: max_fee (stroops, the most one accrual may cost the relay account) is required');
  const sg = r.signers || {};
  if (!S.StrKey.isValidEd25519PublicKey(sg.proposer || '') || !S.StrKey.isValidEd25519PublicKey(sg.verifier || '')) throw new Error('relay config: signers.proposer and signers.verifier must be G… keys');
  if (sg.proposer === sg.verifier) throw new Error('relay config: the proposer and verifier keys must differ');
  if ([sg.proposer, sg.verifier].includes(r.relay_account)) throw new Error('relay config: the relay account cannot be one of its own signers');
  return cfg;
}

const memoSeq = (memo) => { const m = /^QW#(0|[1-9][0-9]{0,15})$/.exec(memo || ''); return m ? Number(m[1]) : null; };

/**
 * The anchors of the run account, in order, from its Horizon transaction history (ascending).
 * An anchor is a successful transaction from the anchor account that sets both qwatt.* data entries.
 * Anything inconsistent throws: an alarm, never a silent pass.
 * @param {object[]} records  Horizon transaction records: {hash, successful, source_account, envelope_xdr}
 * Each anchor must carry valid signatures of two configured signers; stand-in anchors (proposer + third) count.
 * @returns {{seq:number, sha256:string, cumulative_mwh:bigint, tx_hash:string, signed_by:string[], stand_in:boolean}[]}
 */
/** Which configured roles signed a transaction (signatures checked against its hash, not just the hint). */
function signedRoles(tx, signers) {
  const hash = Buffer.from(tx.hash()), roles = [];
  for (const role of ['proposer', 'verifier', 'third']) {
    if (!signers[role]) continue;
    const kp = S.Keypair.fromPublicKey(signers[role]);
    if ((tx.signatures || []).some((g) => { try { return kp.verify(hash, bytesOf(g.signature)); } catch { return false; } })) roles.push(role);
  }
  return roles;
}

function anchorsFromHistory(records, cfg) {
  const sg = cfg.signers || {};
  if (!['proposer', 'verifier', 'third'].every((r) => S.StrKey.isValidEd25519PublicKey(sg[r] || ''))) throw new Error('relay config: signers.proposer, signers.verifier and signers.third (the anchor account keys) are required to read the anchors');
  const out = [], seen = new Set();
  for (const r of records) {
    if (!r || r.successful === false) continue;
    const tx = S.TransactionBuilder.fromXDR(r.envelope_xdr, cfg.network_passphrase);
    const inner = tx.innerTransaction || tx;
    const data = {};
    for (const op of inner.operations) if (op.type === 'manageData' && (op.name === ANCHOR_KEY || op.name === CUMULATIVE_KEY)) data[op.name] = op.value ? Buffer.from(op.value).toString('ascii') : null;
    if (!(ANCHOR_KEY in data) && !(CUMULATIVE_KEY in data)) continue;
    const where = `transaction ${String(r.hash).slice(0, 12)}…`;
    if (inner.source !== cfg.anchor_account) throw new Error(`${where} writes qwatt.* data but its source is not the anchor account`);
    if (!(ANCHOR_KEY in data) || !(CUMULATIVE_KEY in data)) throw new Error(`${where} sets only one of the two qwatt.* entries`);
    const sha = data[ANCHOR_KEY], cumS = data[CUMULATIVE_KEY];
    if (!/^[0-9a-f]{64}$/.test(sha || '')) throw new Error(`${where}: anchor value is not 64 lowercase hex`);
    if (!/^(0|[1-9][0-9]*)$/.test(cumS || '')) throw new Error(`${where}: cumulative is not a whole number`);
    const seq = memoSeq(inner.memo && inner.memo.type === 'text' ? Buffer.from(inner.memo.value).toString('utf8') : null);
    if (seq === null) throw new Error(`${where}: memo is not QW#<seq>`);
    const cum = BigInt(cumS), prev = out[out.length - 1];
    if (seen.has(sha)) throw new Error(`${where}: batch ${sha.slice(0, 12)}… anchored twice (repeated hash)`);
    if (prev && seq <= prev.seq) throw new Error(`${where}: batch seq ${seq} does not follow ${prev.seq}`);
    if (prev && cum < prev.cumulative_mwh) throw new Error(`${where}: cumulative decreases (${prev.cumulative_mwh} → ${cum})`);
    const roles = signedRoles(tx, sg);
    if (roles.length < 2) throw new Error(`${where}: not signed by two of the configured signers (found ${roles.join('+') || 'none'})`);
    seen.add(sha);
    // a stand-in anchor (proposer + third, freeze v3 V3-13d) is an anchor like any other: the relay's verifier judges it itself
    out.push({ seq, sha256: sha, cumulative_mwh: cum, tx_hash: r.hash, signed_by: roles, stand_in: !roles.includes('verifier') });
  }
  return out;
}

/**
 * Which anchor is next, judged against the contract's own record of the site.
 * @param {object} p
 * @param {object[]} p.anchors   anchorsFromHistory()
 * @param {object|null} p.site   contract site(site_id): {class, frozen, next_seq, cumulative_mwh, accrual_digest} (bigints, Buffer)
 * @returns {{status:'next'|'up_to_date'|'blocked'|'diverged', reason?:string, detail?:string, n?:bigint, anchor?:object}}
 */
function planNext({ anchors, site, cfg }) {
  const r = cfg.relay;
  if (!site) return { status: 'blocked', reason: 'relay.site_missing', detail: `site ${r.site} is not registered in the contract` };
  if (site.frozen) return { status: 'blocked', reason: 'relay.site_frozen', detail: `site ${r.site} is frozen by governance` };
  if ((r.level === LEVEL_A0) !== (Number(site.class) === CLASS_SIMULATED)) return { status: 'blocked', reason: 'relay.level_mismatch', detail: `level ${r.level} does not fit the site's class ${site.class}` };
  const n = BigInt(site.next_seq);
  if (n > BigInt(anchors.length)) return { status: 'diverged', reason: 'relay.diverged', detail: `the contract has ${n} accruals but the run account has only ${anchors.length} anchors` };
  const siteId = contractSiteId(r.site);
  let d = Buffer.alloc(32), cum = 0n;
  for (let i = 0; i < Number(n); i++) {
    d = accrualDigest(d, siteId, BigInt(i), anchors[i].cumulative_mwh, r.level, Buffer.from(anchors[i].sha256, 'hex'));
    cum = anchors[i].cumulative_mwh;
  }
  if (!d.equals(Buffer.from(site.accrual_digest))) return { status: 'diverged', reason: 'relay.diverged', detail: `the contract's accrual digest does not replay over the first ${n} anchors` };
  if (BigInt(site.cumulative_mwh) !== cum) return { status: 'diverged', reason: 'relay.diverged', detail: `the contract total ${site.cumulative_mwh} ≠ the last accrued anchor's ${cum}` };
  if (n === BigInt(anchors.length)) return { status: 'up_to_date', n };
  return { status: 'next', n, anchor: anchors[Number(n)] };
}

/** The accrue() arguments for accrual n of an anchor, as ScVals. */
function accrueArgs(cfg, n, anchor) {
  const r = cfg.relay;
  return [
    S.nativeToScVal(contractSiteId(r.site)),
    S.nativeToScVal(BigInt(n), { type: 'u64' }),
    S.nativeToScVal(BigInt(anchor.cumulative_mwh), { type: 'u128' }),
    S.nativeToScVal(Buffer.from(anchor.sha256, 'hex')),
    S.nativeToScVal(r.level, { type: 'u32' }),
  ];
}

/** The invokeHostFunction operation for accrual n of an anchor (no auth: the proposer simulates to fill it). */
function accrueOperation(cfg, n, anchor) {
  return S.Operation.invokeContractFunction({ contract: cfg.relay.contract_id, function: 'accrue', args: accrueArgs(cfg, n, anchor) });
}

const no = (reason, detail) => ({ match: false, reasons: [reason], hash: null, tx: null, detail });
const xdrEq = (a, b) => a.toXDR('base64') === b.toXDR('base64');

/**
 * Verifier side: does the pending accrual say exactly what the chain says, and nothing else?
 * Checked: envelope parses; timebounds live and ≤ 60 min (V3-11); source = relay account; exactly one
 * signature, the proposer's; one invokeContract of accrue on the configured contract with exactly the
 * expected arguments; every auth entry is the source account's, for that same call, with no
 * sub-invocations; total fee ≤ max_fee (the relay account pays). Footprint and resources come from
 * simulation and only cost fees, which the cap bounds.
 * @param {string} pendingXdr
 * @param {{n:bigint, anchor:object}} expected   planNext()
 * @returns {{match:boolean, reasons:string[], hash:string|null, tx:object|null, detail:string|null}}
 */
function matchAccrual(pendingXdr, expected, cfg, nowS = Math.floor(Date.now() / 1000)) {
  const r = cfg.relay;
  let tx;
  try { tx = new S.Transaction(pendingXdr, cfg.network_passphrase); } catch (e) { return no('relay.tx_mismatch', 'unparseable XDR: ' + e.message); }
  const tb = tx.timeBounds || {}, minT = Number(tb.minTime || 0), maxT = Number(tb.maxTime || 0);
  if (!maxT) return no('relay.tx_mismatch', 'no upper time bound');
  if (!(maxT > nowS)) return no('relay.expired', 'pending accrual expired: rebuild it');
  if (maxT - Math.max(minT, nowS) > MAX_WINDOW_S) return no('relay.tx_mismatch', 'timebounds wider than 60 minutes');
  if (tx.source !== r.relay_account) return no('relay.tx_mismatch', 'the source is not the relay account');
  const sigs = tx.signatures || [];
  const pk = S.Keypair.fromPublicKey(r.signers.proposer);
  if (!(sigs.length === 1 && bytesOf(sigs[0].hint).equals(Buffer.from(pk.signatureHint())) && pk.verify(Buffer.from(tx.hash()), bytesOf(sigs[0].signature)))) {
    return no('relay.tx_mismatch', `the pending envelope must carry exactly one signature, the proposer's (it carries ${sigs.length})`);
  }
  if (tx.operations.length !== 1 || tx.operations[0].type !== 'invokeHostFunction') return no('relay.tx_mismatch', 'not a single invokeHostFunction operation');
  const op = tx.operations[0];
  const fn = op.func;
  if (fn.type !== 'hostFunctionTypeInvokeContract') return no('relay.tx_mismatch', 'not a contract call');
  const call = fn.invokeContract;
  if (S.Address.fromScAddress(call.contractAddress).toString() !== r.contract_id) return no('relay.tx_mismatch', 'another contract');
  const fname = String(call.functionName);
  if (fname !== 'accrue') return no('relay.tx_mismatch', `function ${fname}, not accrue`);
  const want = accrueArgs(cfg, expected.n, expected.anchor), got = call.args;
  if (got.length !== want.length || !got.every((a, i) => xdrEq(a, want[i]))) return no('relay.args_mismatch', 'the arguments differ from the next anchor (site, accrual seq, total, batch hash or level)');
  const auth = op.auth || [];
  if (auth.length !== 1) return no('relay.tx_mismatch', `expected one authorization entry, the relay account's (found ${auth.length})`);
  const a0 = auth[0];
  if (a0.credentials.type !== 'sorobanCredentialsSourceAccount') return no('relay.tx_mismatch', 'an authorization by an address other than the source');
  const root = a0.rootInvocation;
  if (root.subInvocations.length) return no('relay.tx_mismatch', 'the authorization covers sub-invocations');
  const rf = root.function;
  if (rf.type !== 'sorobanAuthorizedFunctionTypeContractFn' || !xdrEq(rf.contractFn, call)) return no('relay.tx_mismatch', 'the authorization is for a different call');
  if (BigInt(tx.fee) > BigInt(r.max_fee)) return no('relay.fee_too_high', `fee ${tx.fee} above max_fee ${r.max_fee}`);
  return { match: true, reasons: [], hash: Buffer.from(tx.hash()).toString('hex'), tx, detail: null };
}

module.exports = {
  contractSiteId, accrualDigest, checkRelayConfig, anchorsFromHistory, planNext, accrueArgs, accrueOperation, matchAccrual,
  SITE_TAG, TAG_ACCRUE,
};
