/**
 * QWATT event archive — format and continuity check (Instaward #2, Deliverable 3)
 * ---------------------------------------------------------------------------
 * Testnet RPC keeps contract events for about 7 days. From the ceremony on, every event of the QWATT
 * contracts (qwatt-issuance and the two asset contracts) is copied out, window by window, into files
 * anyone can re-check later without the network. Pure Node: no SDK, no key.
 *
 * Layout (a directory; published as qwatt-verifier-log/<run>/events/):
 *   archive.json                 written once: format, network, contracts, genesis ledger, window size
 *   segments/<from>-<to>.jsonl   one per ledger window [from, to], written once; one event per line,
 *                                canonical JSON, in event-id order (an empty file when the window had none)
 *   manifest.jsonl               grows by one line per window, in order: its ledgers, event count, the
 *                                file's SHA-256, the window's last ledger hash and close time, and `prev`,
 *                                the SHA-256 of the previous manifest line (a chain: no line can be
 *                                changed, dropped or reordered unnoticed). A window the RPC no longer
 *                                holds is never skipped silently: it is a `gap` line, declared by hand.
 * Windows are fixed (genesis + k·window), so two people archiving the same contracts get the same bytes.
 *
 * checkArchive() is the ledger-continuity check: the windows run from the genesis ledger with no hole and
 * no overlap, every file matches its hash, every event sits inside its window, ids strictly increase and
 * encode their own ledger, every event belongs to an archived contract, and the chain holds. Gaps are
 * counted; the SOW target is 0.
 */

'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const FORMAT = 'qwatt-events/v1';
const ZERO = '0'.repeat(64);
const CONTRACT_RE = /^C[A-Z2-7]{55}$/;
const HEX64 = /^[0-9a-f]{64}$/;
const B64 = /^[A-Za-z0-9+/]*={0,2}$/;
const ID_RE = /^(\d{19})-(\d{10})$/;
const SEGMENT_RE = /^segments\/(\d{1,10})-(\d{1,10})\.jsonl$/;
const ISO_Z = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;

const sha256 = (b) => crypto.createHash('sha256').update(b).digest('hex');
const segmentRel = (from, to) => `segments/${from}-${to}.jsonl`;

/** The archive header, checked (the fields that make the archive reproducible: no URL, no time). */
function makeHeader({ network_passphrase, contracts, genesis_ledger, window_ledgers = 720 }) {
  if (typeof network_passphrase !== 'string' || !network_passphrase.includes(';')) throw new Error('archive: network_passphrase must be a full Stellar network passphrase');
  if (/Public Global Stellar Network/.test(network_passphrase)) throw new Error('archive: testnet only; the public network is refused');
  if (!Array.isArray(contracts) || !contracts.length || contracts.length > 5) throw new Error('archive: contracts must list 1 to 5 contracts (one getEvents filter)');
  const names = new Set(), ids = new Set();
  for (const c of contracts) {
    if (!c || typeof c.name !== 'string' || !/^[a-z0-9][a-z0-9_-]{0,31}$/.test(c.name)) throw new Error(`archive: contract name ${JSON.stringify(c && c.name)} must be lowercase letters, digits, - or _`);
    if (!CONTRACT_RE.test(c.id || '')) throw new Error(`archive: contract ${c.name} id must be a C… contract address`);
    if (names.has(c.name) || ids.has(c.id)) throw new Error(`archive: contract ${c.name} listed twice`);
    names.add(c.name); ids.add(c.id);
  }
  if (!Number.isInteger(genesis_ledger) || genesis_ledger < 2) throw new Error('archive: genesis_ledger must be the ceremony ledger (a whole number)');
  if (!Number.isInteger(window_ledgers) || window_ledgers < 1 || window_ledgers > 10000) throw new Error('archive: window_ledgers must be 1 to 10000');
  return { format: FORMAT, network_passphrase, contracts: contracts.map((c) => ({ name: c.name, id: c.id })), genesis_ledger, window_ledgers };
}

/** One RPC event as one canonical line. Fixed key order; only what the network said, nothing added. */
function eventLine(e) {
  const o = {
    id: String(e.id), ledger: Number(e.ledger), closed_at: String(e.ledgerClosedAt), tx_hash: String(e.txHash),
    tx_index: e.transactionIndex == null ? null : Number(e.transactionIndex), op_index: e.operationIndex == null ? null : Number(e.operationIndex),
    contract_id: String(e.contractId || ''), type: String(e.type),
    topic: Array.isArray(e.topic) ? e.topic.map(String) : [], value: e.value == null ? null : String(e.value),
  };
  return JSON.stringify(o);
}

/** The ledger an event id encodes (TOID >> 32). */
function idLedger(id) {
  const m = ID_RE.exec(id);
  return m ? Number(BigInt(m[1]) >> 32n) : null;
}

function manifestLine(o) {
  if (o.gap) return JSON.stringify({ seq: o.seq, gap: true, from_ledger: o.from_ledger, to_ledger: o.to_ledger, reason: o.reason, prev: o.prev });
  return JSON.stringify({ seq: o.seq, from_ledger: o.from_ledger, to_ledger: o.to_ledger, events: o.events, sha256: o.sha256,
    end_ledger_hash: o.end_ledger_hash, end_ledger_closed_at: o.end_ledger_closed_at, prev: o.prev });
}

function readManifest(dir) {
  const f = path.join(dir, 'manifest.jsonl');
  if (!fs.existsSync(f)) return { lines: [], texts: [], torn: false };
  const text = fs.readFileSync(f, 'utf8');
  const parts = text.split('\n');
  const torn = parts[parts.length - 1] !== '';          // a last line without its newline: a write cut short
  const texts = parts.slice(0, -1);
  return { lines: texts.map((t) => JSON.parse(t)), texts, torn };
}

/**
 * The ledger-continuity check of a whole archive directory.
 * @returns {{ok:boolean, problems:string[], windows:number, events:number, gaps:object[], covered:{from:number,to:number}|null, header:object|null}}
 */
function checkArchive(dir) {
  const problems = [], gaps = [];
  const bad = (m) => problems.push(m);
  let header = null;
  try { header = JSON.parse(fs.readFileSync(path.join(dir, 'archive.json'), 'utf8')); } catch (e) { bad(`archive.json: ${e.code === 'ENOENT' ? 'missing' : 'does not parse'}`); }
  if (header) {
    try { const h = makeHeader(header); if (JSON.stringify(h) !== JSON.stringify(header)) bad('archive.json: not in canonical form'); if (header.format !== FORMAT) bad(`archive.json: format ${header.format}, expected ${FORMAT}`); }
    catch (e) { bad(`archive.json: ${e.message}`); }
  }
  if (problems.length) return { ok: false, problems, windows: 0, events: 0, gaps, covered: null, header };
  const W = header.window_ledgers, ids = new Set(header.contracts.map((c) => c.id));

  let man;
  try { man = readManifest(dir); } catch (e) { bad(`manifest.jsonl: a line does not parse (${e.message})`); return { ok: false, problems, windows: 0, events: 0, gaps, covered: null, header }; }
  if (man.torn) bad('manifest.jsonl: the last line is incomplete');
  let prev = ZERO, expectFrom = header.genesis_ledger, events = 0;
  const listed = new Set();
  man.lines.forEach((l, i) => {
    const at = `manifest line ${i + 1}`;
    if (manifestLine(l) !== man.texts[i]) bad(`${at}: not in canonical form`);
    if (l.seq !== i) bad(`${at}: seq ${l.seq}, expected ${i}`);
    if (l.prev !== prev) bad(`${at}: prev does not chain to the line before (a line changed, dropped or reordered)`);
    prev = sha256(man.texts[i]);
    if (l.from_ledger !== expectFrom) bad(`${at}: starts at ledger ${l.from_ledger}, expected ${expectFrom} (${l.from_ledger > expectFrom ? 'a hole' : 'an overlap'})`);
    if ((l.from_ledger - header.genesis_ledger) % W !== 0 || l.to_ledger < l.from_ledger || (l.to_ledger - l.from_ledger + 1) % W !== 0) bad(`${at}: ledgers ${l.from_ledger}–${l.to_ledger} are not whole windows of ${W} from genesis ${header.genesis_ledger}`);
    expectFrom = l.to_ledger + 1;
    if (l.gap) { gaps.push({ from_ledger: l.from_ledger, to_ledger: l.to_ledger, reason: l.reason }); return; }
    if (l.to_ledger - l.from_ledger + 1 !== W) bad(`${at}: a segment is exactly one window`);
    if (!HEX64.test(l.end_ledger_hash || '')) bad(`${at}: end_ledger_hash is not 64 hex`);
    if (!ISO_Z.test(l.end_ledger_closed_at || '')) bad(`${at}: end_ledger_closed_at is not a UTC time`);
    const rel = segmentRel(l.from_ledger, l.to_ledger);
    listed.add(rel);
    let buf;
    try { buf = fs.readFileSync(path.join(dir, rel)); } catch (e) { bad(`${rel}: listed in the manifest but missing`); return; }
    if (sha256(buf) !== l.sha256) { bad(`${rel}: SHA-256 differs from the manifest`); return; }
    const text = buf.toString('utf8');
    if (text !== '' && !text.endsWith('\n')) bad(`${rel}: the last line is incomplete`);
    const rows = text === '' ? [] : text.slice(0, -1).split('\n');
    if (rows.length !== l.events) bad(`${rel}: ${rows.length} events, the manifest says ${l.events}`);
    let lastId = '';
    rows.forEach((r, j) => {
      const where = `${rel} line ${j + 1}`;
      let e;
      try { e = JSON.parse(r); } catch (x) { bad(`${where}: does not parse`); return; }
      if (eventLine({ id: e.id, ledger: e.ledger, ledgerClosedAt: e.closed_at, txHash: e.tx_hash, transactionIndex: e.tx_index, operationIndex: e.op_index, contractId: e.contract_id, type: e.type, topic: e.topic, value: e.value }) !== r) bad(`${where}: not in canonical form`);
      if (!(e.ledger >= l.from_ledger && e.ledger <= l.to_ledger)) bad(`${where}: ledger ${e.ledger} outside the window ${l.from_ledger}–${l.to_ledger}`);
      if (idLedger(e.id) !== e.ledger) bad(`${where}: id ${e.id} does not encode ledger ${e.ledger}`);
      if (!(e.id > lastId)) bad(`${where}: id ${e.id} does not follow ${lastId} (duplicate or out of order)`);
      lastId = e.id;
      if (!ids.has(e.contract_id)) bad(`${where}: contract ${e.contract_id} is not one of the archived contracts`);
      if (!HEX64.test(e.tx_hash || '')) bad(`${where}: tx_hash is not 64 hex`);
      if (![...e.topic, e.value || ''].every((x) => typeof x === 'string' && B64.test(x))) bad(`${where}: topic or value is not base64 XDR`);
      if (ISO_Z.test(e.closed_at || '') && !(e.closed_at <= l.end_ledger_closed_at)) bad(`${where}: closed after the window's last ledger`);
    });
    events += rows.length;
  });
  /* a segment file the manifest does not list: written, then the manifest line was lost or removed */
  const segDir = path.join(dir, 'segments');
  if (fs.existsSync(segDir)) for (const f of fs.readdirSync(segDir)) {
    const rel = `segments/${f}`;
    if (!listed.has(rel) && !f.includes('.tmp-')) {
      const m = SEGMENT_RE.exec(rel);
      /* the next window, written just before its manifest line (a crash in between): not a fault, it is rewritten */
      if (!(m && Number(m[1]) === expectFrom)) bad(`${rel}: not listed in the manifest`);
    }
  }
  const first = man.lines[0], last = man.lines[man.lines.length - 1];
  return { ok: problems.length === 0, problems, windows: man.lines.length, events, gaps, covered: last ? { from: first.from_ledger, to: last.to_ledger } : null, header };
}

module.exports = { FORMAT, ZERO, makeHeader, eventLine, idLedger, manifestLine, readManifest, checkArchive, segmentRel, sha256, SEGMENT_RE };
