/**
 * QWATT event archive — the archiver (reads RPC getEvents; writes the layout of archive/events.js)
 * ---------------------------------------------------------------------------
 * Each tick: every whole window the RPC has closed since the last one is fetched (all pages), written
 * to segments/<from>-<to>.jsonl (temporary name, then renamed), and only then given its manifest line
 * (appended and flushed). A crash between the two leaves a segment with no line: the next tick writes
 * the same bytes again. A window older than the RPC's retention is never skipped: the archiver stops
 * (`archive.retention_lost`) until an operator declares the gap by hand (declareGap), which is then
 * public in the manifest. Reads public data only; no key of any kind.
 */

'use strict';

const fs = require('fs');
const path = require('path');
const EV = require('./events');

class RpcError extends Error {
  constructor(message, code) { super(message); this.code = code; }
}

/** JSON-RPC over fetch, with a few retries on network errors, 429 and 5xx. */
function makeRpc(url, { timeoutMs = 30000, tries = 3 } = {}) {
  if (!/^https?:\/\//.test(url || '')) throw new Error('rpc_url must be http(s)://');
  let n = 0;
  return async function rpc(method, params) {
    let last;
    for (let i = 0; i < tries; i++) {
      try {
        const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(timeoutMs),
          body: JSON.stringify({ jsonrpc: '2.0', id: ++n, method, ...(params ? { params } : {}) }) });
        if (r.status === 429 || r.status >= 500) { last = new RpcError(`${method}: HTTP ${r.status}`); }
        else if (!r.ok) throw new RpcError(`${method}: HTTP ${r.status}`);
        else {
          const body = await r.json();
          if (body.error) throw new RpcError(`${method}: ${body.error.message || 'error'}`, body.error.code);
          return body.result;
        }
      } catch (e) {
        if (e instanceof RpcError && e.code != null) throw e;   // the server answered with an error: no retry
        last = e;
      }
      await new Promise((res) => setTimeout(res, 1500 * (i + 1)));
    }
    throw last instanceof RpcError ? last : new RpcError(`${method}: ${last && last.message}`);
  };
}

const isoFromUnix = (s) => new Date(Number(s) * 1000).toISOString().replace('.000Z', 'Z');

function writeAtomic(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp-${process.pid}`;
  fs.writeFileSync(tmp, text);
  fs.renameSync(tmp, file);
}
function appendDurable(file, text) {
  const fd = fs.openSync(file, 'a');
  try { fs.writeSync(fd, text); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
}

class EventArchiver {
  /**
   * @param {{dir:string, header:object, rpc:(method:string, params?:object)=>Promise<object>, pageLimit?:number, maxWindowsPerTick?:number, now?:()=>number}} o
   */
  constructor({ dir, header, rpc, pageLimit = 1000, maxWindowsPerTick = 48, now }) {
    this.dir = dir;
    this.header = EV.makeHeader(header);
    this.rpc = rpc;
    this.pageLimit = pageLimit;
    this.maxWindowsPerTick = maxWindowsPerTick;
    this.now = now || (() => Date.now());
    this.ids = new Set(this.header.contracts.map((c) => c.id));
    this.status = { service: 'qwatt-event-archive', format: EV.FORMAT, contracts: this.header.contracts, genesis_ledger: this.header.genesis_ledger, window_ledgers: this.header.window_ledgers };
  }

  /** archive.json is written once; a directory made for other contracts or another genesis is refused. */
  init() {
    fs.mkdirSync(path.join(this.dir, 'segments'), { recursive: true });
    const f = path.join(this.dir, 'archive.json'), want = JSON.stringify(this.header, null, 2) + '\n';
    if (fs.existsSync(f)) {
      const have = fs.readFileSync(f, 'utf8');
      if (have !== want) throw new Error(`${f} was made for another network, contract set, genesis or window: refusing to mix archives`);
    } else writeAtomic(f, want);
    return this;
  }

  /** A manifest line cut short by a crash is dropped (its window is fetched again). */
  _manifest() {
    const f = path.join(this.dir, 'manifest.jsonl');
    if (fs.existsSync(f)) {
      const text = fs.readFileSync(f, 'utf8');
      const cut = text.lastIndexOf('\n') + 1;
      if (cut !== text.length) fs.truncateSync(f, cut);
    }
    const m = EV.readManifest(this.dir);
    const last = m.lines[m.lines.length - 1];
    return { count: m.lines.length, next: last ? last.to_ledger + 1 : this.header.genesis_ledger, prev: last ? EV.sha256(m.texts[m.texts.length - 1]) : EV.ZERO };
  }

  /** Every event of the archived contracts in ledgers [from, to], in id order (all pages). */
  async fetchWindow(from, to) {
    const filters = [{ contractIds: this.header.contracts.map((c) => c.id) }];
    const limit = this.pageLimit, byId = new Map();
    let dropped = 0;
    let res = await this.rpc('getEvents', { startLedger: from, endLedger: to + 1, filters, pagination: { limit } });
    if (Number(res.oldestLedger) > from) throw Object.assign(new Error(`ledger ${from} is older than the RPC's oldest ${res.oldestLedger}`), { reason: 'archive.retention_lost' });
    if (Number(res.latestLedger) < to) throw Object.assign(new Error(`the RPC is at ledger ${res.latestLedger}, before the window's end ${to}`), { reason: 'archive.not_closed' });
    for (let page = 0; ; page++) {
      const evs = res.events || [];
      let beyond = false;
      for (const e of evs) {
        const l = Number(e.ledger);
        if (l > to) { beyond = true; continue; }
        if (l < from) continue;
        if (!this.ids.has(e.contractId)) throw new Error(`getEvents returned an event of ${e.contractId}, which was not asked for`);
        if (e.inSuccessfulContractCall === false) { dropped++; continue; }   // older RPCs: events of a failed call
        byId.set(e.id, e);
      }
      if (evs.length < limit || beyond) break;
      if (!res.cursor) throw new Error('getEvents returned a full page without a cursor');
      if (page > 100000) throw new Error('getEvents paging did not end');
      res = await this.rpc('getEvents', { filters, pagination: { cursor: res.cursor, limit } });
    }
    const events = [...byId.values()].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    return { events, dropped };
  }

  async _endLedger(to) {
    const r = await this.rpc('getLedgers', { startLedger: to, pagination: { limit: 1 } });
    const l = r && r.ledgers && r.ledgers[0];
    if (!l || Number(l.sequence) !== to) throw new Error(`getLedgers did not return ledger ${to}`);
    if (!/^[0-9a-f]{64}$/.test(l.hash || '')) throw new Error(`ledger ${to}: hash is not 64 hex`);
    return { hash: l.hash, closed_at: isoFromUnix(l.ledgerCloseTime) };
  }

  async tick() {
    const result = await this._tick().catch((e) => ({ action: e.reason === 'archive.retention_lost' || e.reason === 'archive.wrong_network' ? 'blocked' : 'error', reason: e.reason || 'internal', detail: e.message }));
    const m = EV.readManifest(this.dir), last = m.lines[m.lines.length - 1];
    Object.assign(this.status, {
      last_tick: new Date(this.now()).toISOString(), last_result: result,
      windows: m.lines.length, gaps: m.lines.filter((l) => l.gap).length,
      archived_to_ledger: last ? last.to_ledger : null, archived_to_time: last && !last.gap ? last.end_ledger_closed_at : (this.status.archived_to_time || null),
    });
    writeAtomic(path.join(this.dir, 'status.json'), JSON.stringify(this.status, null, 2) + '\n');
    return result;
  }

  async _tick() {
    const W = this.header.window_ledgers;
    let { next, prev, count } = this._manifest();
    if (!this.networkChecked) {
      const n = await this.rpc('getNetwork');
      if (!n || n.passphrase !== this.header.network_passphrase) throw Object.assign(new Error(`the RPC serves ${JSON.stringify(n && n.passphrase)}, not ${this.header.network_passphrase}`), { reason: 'archive.wrong_network' });
      this.networkChecked = true;
    }
    const health = await this.rpc('getHealth');
    const latest = Number(health.latestLedger), oldest = Number(health.oldestLedger);
    const written = [];
    let dropped = 0;
    /* a window is fetched once the RPC is past its last ledger (endLedger is exclusive: to + 1 ≤ latest) */
    while (next + W - 1 < latest && written.length < this.maxWindowsPerTick) {
      if (next < oldest) throw Object.assign(new Error(`window ${next}–${next + W - 1} starts before the RPC's oldest ledger ${oldest}: those events are no longer served. Declare the gap by hand (--declare-gap) after trying another RPC.`), { reason: 'archive.retention_lost' });
      const from = next, to = next + W - 1;
      const w = await this.fetchWindow(from, to);
      const end = await this._endLedger(to);
      const body = w.events.map(EV.eventLine).join('\n') + (w.events.length ? '\n' : '');
      writeAtomic(path.join(this.dir, EV.segmentRel(from, to)), body);
      const line = EV.manifestLine({ seq: count, from_ledger: from, to_ledger: to, events: w.events.length, sha256: EV.sha256(body), end_ledger_hash: end.hash, end_ledger_closed_at: end.closed_at, prev });
      appendDurable(path.join(this.dir, 'manifest.jsonl'), line + '\n');
      prev = EV.sha256(line); count++; next = to + 1; dropped += w.dropped;
      written.push({ from, to, events: w.events.length });
    }
    const behind = latest - (next - 1);
    return { action: written.length ? 'archived' : 'up_to_date', windows: written, failed_call_events_dropped: dropped, rpc_latest_ledger: latest, rpc_oldest_ledger: oldest, behind_ledgers: behind };
  }

  /**
   * Operator only, after trying another RPC: the windows the RPC no longer serves become one public `gap`
   * line, so the archive can go on. Never called by tick().
   */
  async declareGap(reason) {
    if (typeof reason !== 'string' || reason.trim().length < 10) throw new Error('declare a gap with a reason of at least 10 characters (it is published)');
    const W = this.header.window_ledgers, g = this.header.genesis_ledger;
    const { next, prev, count } = this._manifest();
    const oldest = Number((await this.rpc('getHealth')).oldestLedger);
    if (!(next < oldest)) return { action: 'no_gap', detail: `the RPC still serves ledger ${next}` };
    const to = g + Math.ceil((oldest - g) / W) * W - 1;
    const line = EV.manifestLine({ seq: count, gap: true, from_ledger: next, to_ledger: to, reason: reason.trim(), prev });
    appendDurable(path.join(this.dir, 'manifest.jsonl'), line + '\n');
    return { action: 'gap_declared', from_ledger: next, to_ledger: to };
  }
}

module.exports = { EventArchiver, makeRpc, RpcError, isoFromUnix };
