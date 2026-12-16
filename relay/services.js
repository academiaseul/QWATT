/**
 * QWATT relay — the two services (decision B1): proposer and verifier, each on its own host
 * ---------------------------------------------------------------------------
 * The relay account is 2-of-2 (proposer key + verifier key). Each tick both sides plan from the
 * public chain on their own: the anchor account's history (Horizon) and the contract's site() (RPC).
 *
 * Proposer (qwatt-relay-proposer, anchor host): when planNext says `next`, build accrue(n), simulate it
 * (prepareTransaction), sign it with the proposer key and write it to <feed>/relay/pending/<n>.xdr.
 * ops/publish-feed.js publishes the feed, so the verifier reads exactly what the public reads.
 * A pending that is still good (it matches and its sequence is the account's next) is kept, not rebuilt.
 *
 * Verifier (qwatt-relay-verifier, verifier host): plans again on its own; reads relay/pending/<n>.xdr
 * from the PUBLIC feed at one commit; matchAccrual; only if everything agrees adds its signature and
 * submits. Its log, in <state> (published to qwatt-verifier-log/<run>/relay/):
 *   decisions.jsonl  every decision, appended once per envelope: 'signed' (written BEFORE the
 *                    submission), 'refused' (with the reasons), then the outcome of a submission;
 *   status.json      replaced whole each tick.
 * Nothing here holds a secret: signing is stellar-cli (relay/signer.js).
 */

'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const S = require('@stellar/stellar-sdk');
const A = require('./accrual');

const PENDING_DIR = path.join('relay', 'pending');
const PENDING_RE = /^(0|[1-9][0-9]{0,15})\.xdr$/;
const TX_WINDOW_S = 3000;   // 50 minutes
const KEEP_MARGIN_S = 600;     // a kept pending must stay valid at least 10 more minutes

const sha256hex = (s) => crypto.createHash('sha256').update(s).digest('hex');
const sleepMs = (ms) => new Promise((r) => setTimeout(r, ms));

function writeAtomic(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp-${process.pid}`;
  fs.writeFileSync(tmp, text);
  fs.renameSync(tmp, file);
}

/** The contract's site(site_id), in planNext's shape (null when the site is not registered). */
async function readSite(rpc, cfg) {
  const op = S.Operation.invokeContractFunction({ contract: cfg.relay.contract_id, function: 'site', args: [S.nativeToScVal(A.contractSiteId(cfg.relay.site))] });
  const acct = await rpc.getAccount(cfg.relay.relay_account);
  const tx = new S.TransactionBuilder(acct, { fee: S.BASE_FEE, networkPassphrase: cfg.network_passphrase }).addOperation(op).setTimeout(60).build();
  const sim = await rpc.simulateTransaction(tx);
  if (!sim || sim.error || !sim.result) throw new Error(`site() simulation failed${sim && sim.error ? ': ' + String(sim.error).split('\n')[0] : ''}`);
  const v = S.scValToNative(sim.result.retval);
  if (v == null) return null;
  return { class: v.class, frozen: !!v.frozen, next_seq: BigInt(v.next_seq), cumulative_mwh: BigInt(v.cumulative_mwh), accrual_digest: Buffer.from(v.accrual_digest) };
}

/** Both sides: the plan from the chain, never from the other side. */
async function plan({ cfg, rpc, history }) {
  const anchors = A.anchorsFromHistory(await history.all(), cfg);
  const site = await readSite(rpc, cfg);
  return { anchors: anchors.length, plan: A.planNext({ anchors, site, cfg }) };
}

const planView = (p) => ({ status: p.status, n: p.n != null ? String(p.n) : null, reason: p.reason || null, detail: p.detail || null,
  batch_seq: p.anchor ? p.anchor.seq : null, batch_sha256: p.anchor ? p.anchor.sha256 : null, cumulative_mwh: p.anchor ? String(p.anchor.cumulative_mwh) : null });

class RelayProposer {
  /**
   * @param {{cfg:object, rpc:object, history:{all:Function}, signer:{sign:Function}, feedDir:string, stateDir?:string, now?:()=>number}} o
   */
  constructor({ cfg, rpc, history, signer, feedDir, stateDir, now }) {
    Object.assign(this, { cfg: A.checkRelayConfig(cfg), rpc, history, signer, feedDir, stateDir: stateDir || null });
    this.now = now || (() => Math.floor(Date.now() / 1000));
    this.pendingDir = path.join(feedDir, PENDING_DIR);
    this.status = { service: 'qwatt-relay-proposer', relay_account: cfg.relay.relay_account, contract_id: cfg.relay.contract_id, site: cfg.relay.site, level: cfg.relay.level };
  }

  _pendings() { return fs.existsSync(this.pendingDir) ? fs.readdirSync(this.pendingDir).filter((f) => PENDING_RE.test(f)) : []; }
  _clear(keep) { const gone = []; for (const f of this._pendings()) if (f !== keep) { fs.unlinkSync(path.join(this.pendingDir, f)); gone.push(f); } return gone; }

  async tick() {
    const result = await this._tick().catch((e) => ({ action: 'error', reason: e.constructor && e.constructor.name === 'SignerError' ? 'signer' : 'internal', detail: e.message }));
    this.status.last_tick = new Date(this.now() * 1000).toISOString();
    this.status.last_result = result;
    if (this.stateDir) writeAtomic(path.join(this.stateDir, 'status.json'), JSON.stringify(this.status, null, 2) + '\n');
    return result;
  }

  async _tick() {
    const { cfg } = this, nowS = this.now();
    const { anchors, plan: p } = await plan(this);
    const view = { anchors, plan: planView(p) };
    if (p.status !== 'next') return { action: p.status === 'up_to_date' ? 'up_to_date' : 'blocked', ...view, removed: this._clear(null) };
    const name = `${p.n}.xdr`, file = path.join(this.pendingDir, name);
    const removed = this._clear(name);
    const acct = await this.rpc.getAccount(cfg.relay.relay_account);
    const nextSeq = (BigInt(acct.sequenceNumber()) + 1n).toString();
    if (fs.existsSync(file)) {
      const m = A.matchAccrual(fs.readFileSync(file, 'utf8').trim(), p, cfg, nowS + KEEP_MARGIN_S);
      if (m.match && m.tx.sequence === nextSeq) return { action: 'kept', ...view, tx_hash: m.hash, removed };
    }
    /* valid 50 minutes from the service clock (the verifier refuses windows over 60) */
    let tx = new S.TransactionBuilder(acct, { fee: S.BASE_FEE, networkPassphrase: cfg.network_passphrase, timebounds: { minTime: 0, maxTime: nowS + TX_WINDOW_S } })
      .addOperation(A.accrueOperation(cfg, p.n, p.anchor)).build();
    tx = await this.rpc.prepareTransaction(tx);
    if (BigInt(tx.fee) > BigInt(cfg.relay.max_fee)) {
      if (fs.existsSync(file)) fs.unlinkSync(file);
      return { action: 'blocked', ...view, reason: 'relay.fee_too_high', detail: `simulated fee ${tx.fee} above max_fee ${cfg.relay.max_fee}`, removed };
    }
    const signed = await this.signer.sign(tx);
    const xdr = signed.toEnvelope().toXDR('base64');
    const self = A.matchAccrual(xdr, p, cfg, nowS);   // never publish what the verifier would refuse
    if (!self.match) throw new Error(`self-check failed: ${self.reasons.join(', ')} (${self.detail})`);
    writeAtomic(file, xdr + '\n');
    return { action: 'proposed', ...view, tx_hash: self.hash, fee: tx.fee, sequence: tx.sequence, removed };
  }
}

class RelayVerifier {
  /**
   * @param {{cfg:object, rpc:object, history:{all:Function}, signer:{sign:Function}, reader:{snapshot:Function,get:Function},
   *          stateDir:string, now?:()=>number, sleep?:(ms:number)=>Promise<void>, pollTries?:number, pollMs?:number}} o
   */
  constructor({ cfg, rpc, history, signer, reader, stateDir, now, sleep, pollTries = 30, pollMs = 2000 }) {
    Object.assign(this, { cfg: A.checkRelayConfig(cfg), rpc, history, signer, reader, stateDir, pollTries, pollMs });
    this.now = now || (() => Math.floor(Date.now() / 1000));
    this.sleep = sleep || sleepMs;
    this.decisionsFile = path.join(stateDir, 'decisions.jsonl');
    fs.mkdirSync(stateDir, { recursive: true });
    this.seen = new Set();   // `${action}:${envelope_sha256}` already in the log
    if (fs.existsSync(this.decisionsFile)) {
      for (const l of fs.readFileSync(this.decisionsFile, 'utf8').split('\n')) {
        if (!l.trim()) continue;
        try { const d = JSON.parse(l); this.seen.add(`${d.action}:${d.envelope_sha256}`); } catch (e) { /* a torn last line is ignored */ }
      }
    }
    this.status = { service: 'qwatt-relay-verifier', relay_account: cfg.relay.relay_account, contract_id: cfg.relay.contract_id, site: cfg.relay.site, level: cfg.relay.level };
  }

  _decide(d) {
    const key = `${d.action}:${d.envelope_sha256}`;
    if (this.seen.has(key)) return false;
    fs.appendFileSync(this.decisionsFile, JSON.stringify({ at: new Date(this.now() * 1000).toISOString(), ...d }) + '\n');
    this.seen.add(key);
    return true;
  }

  async tick() {
    const result = await this._tick().catch((e) => ({
      action: 'error', reason: e.name === 'FeedUnavailable' || (e.constructor && e.constructor.name === 'FeedUnavailable') ? 'relay.feed_unavailable'
        : e.constructor && e.constructor.name === 'SignerError' ? 'signer' : 'internal', detail: e.message,
    }));
    this.status.last_tick = new Date(this.now() * 1000).toISOString();
    this.status.last_result = result;
    writeAtomic(path.join(this.stateDir, 'status.json'), JSON.stringify(this.status, null, 2) + '\n');
    return result;
  }

  async _tick() {
    const { cfg } = this, nowS = this.now();
    const { anchors, plan: p } = await plan(this);
    const view = { anchors, plan: planView(p) };
    if (p.status !== 'next') return { action: p.status === 'up_to_date' ? 'up_to_date' : 'blocked', ...view };
    const snap = await this.reader.snapshot();
    const rel = `relay/pending/${p.n}.xdr`;
    const text = await this.reader.get(rel);
    if (text == null) return { action: 'waiting', reason: 'relay.no_pending', ...view, feed_commit: snap.commit || null };
    const xdr = text.trim(), envelope_sha256 = sha256hex(xdr);
    const base = { n: String(p.n), batch_seq: p.anchor.seq, batch_sha256: p.anchor.sha256, envelope_sha256, feed_commit: snap.commit || null };
    const m = A.matchAccrual(xdr, p, cfg, nowS);
    if (!m.match) {
      if (m.reasons.includes('relay.expired')) return { action: 'waiting', reason: 'relay.expired', ...view, feed_commit: base.feed_commit };
      this._decide({ action: 'refused', ...base, reasons: m.reasons, detail: m.detail });
      return { action: 'refused', ...view, reasons: m.reasons, detail: m.detail };
    }
    const acct = await this.rpc.getAccount(cfg.relay.relay_account);
    const nextSeq = (BigInt(acct.sequenceNumber()) + 1n).toString();
    if (m.tx.sequence !== nextSeq) return { action: 'waiting', reason: 'relay.stale_sequence', detail: `pending sequence ${m.tx.sequence}, account next ${nextSeq}`, ...view };
    const signed = await this.signer.sign(m.tx);
    if (signed.signatures.length !== 2 || Buffer.from(signed.hash()).toString('hex') !== m.hash) throw new Error('the co-signed envelope is not the matched one with two signatures');
    this._decide({ action: 'signed', ...base, tx_hash: m.hash });   // before sending: the log never misses a signature
    const sent = await this.rpc.sendTransaction(signed);
    if (sent.status === 'ERROR') {
      const why = sent.errorResult && sent.errorResult.result ? sent.errorResult.result().switch().name : 'rejected';
      this._decide({ action: 'submit_rejected', ...base, tx_hash: m.hash, why });
      return { action: 'submit_rejected', ...view, tx_hash: m.hash, why };
    }
    for (let i = 0; i < this.pollTries; i++) {
      const t = await this.rpc.getTransaction(m.hash);
      if (t.status === 'SUCCESS' || t.status === 'FAILED') {
        const action = t.status === 'SUCCESS' ? 'landed' : 'failed';
        this._decide({ action, ...base, tx_hash: m.hash, ledger: t.ledger != null ? t.ledger : null });
        return { action, ...view, tx_hash: m.hash, ledger: t.ledger != null ? t.ledger : null };
      }
      await this.sleep(this.pollMs);
    }
    /* not seen yet: never resent blindly; the next tick plans from the chain again (a landed accrual moves n) */
    return { action: 'submitted_unconfirmed', ...view, tx_hash: m.hash, send_status: sent.status };
  }
}

/**
 * CLI loop shared by both services: --once for one tick; otherwise every --interval seconds. Exit 2 = config/key problem.
 * One JSON line per tick. A result blocked by the plan (relay.site_missing, relay.site_frozen, relay.level_mismatch,
 * relay.diverged) carries its reason and detail in r.plan, so the line takes them from there.
 */
async function runLoop(service, { once, intervalS, log = console.log }) {
  const p = (r) => r.plan || {};
  const line = (r) => log(JSON.stringify({ at: new Date().toISOString(), action: r.action, reason: r.reason || p(r).reason || null, n: r.plan ? r.plan.n : null, tx_hash: r.tx_hash || null, detail: r.detail || p(r).detail || null }));
  if (once) { const r = await service.tick(); line(r); return r; }
  for (;;) { line(await service.tick()); await sleepMs(intervalS * 1000); }
}

module.exports = { RelayProposer, RelayVerifier, readSite, plan, runLoop, writeAtomic, PENDING_DIR, KEEP_MARGIN_S, TX_WINDOW_S };
