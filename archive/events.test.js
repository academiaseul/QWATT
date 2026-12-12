/**
 * QWATT event archive — tests (offline: a fake RPC with retention, paging and the real request rules; no network, no key)
 * Run: node archive/events.test.js
 */

'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');
const EV = require('./events');
const { EventArchiver, isoFromUnix } = require('./archiver');

let passed = 0, failed = 0;
const tests = [];
const test = (name, fn) => tests.push({ name, fn });
function assert(c, m) { if (!c) throw new Error(m || 'assertion failed'); }
function eq(a, b, w) { if (a !== b) throw new Error(`${w}: expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`); }

const PASS = 'Test SDF Network ; September 2015';
const cid = (s) => 'C' + crypto.createHash('sha256').update(s).digest().toString('hex').toUpperCase().replace(/[^A-Z2-7]/g, '').padEnd(55, 'A').slice(0, 55);
const C = { issuance: cid('issuance'), qwatt: cid('qwatt'), sim: cid('sim'), other: cid('someone else') };
const G = 1000, W = 10, T0 = Math.floor(Date.parse('2026-12-16T15:00:00Z') / 1000);
const HEADER = { network_passphrase: PASS, genesis_ledger: G, window_ledgers: W,
  contracts: [{ name: 'qwatt-issuance', id: C.issuance }, { name: 'qwatt-asset', id: C.qwatt }, { name: 'qwa0sim-asset', id: C.sim }] };
const b64 = (s) => Buffer.from(s).toString('base64');
const closeIso = (l) => isoFromUnix(T0 + (l - G) * 5);

/** Events on ledgers G..G+span: some ledgers busy (several txs), the window edges included, a foreign contract, one failed call. */
function makeEvents(span) {
  const out = [];
  for (let l = G; l <= G + span; l++) {
    const k = (l * 7 + 1) % 5;   // 0..4 events per ledger (window starts and ends included)
    for (let i = 0; i < k; i++) {
      const tx = i % 3, op = 0, toid = (BigInt(l) << 32n) | (BigInt(tx) << 12n) | BigInt(op);
      const contract = [C.issuance, C.qwatt, C.sim, C.other][(l + i) % 4];
      out.push({ id: `${String(toid).padStart(19, '0')}-${String(i).padStart(10, '0')}`, type: 'contract', ledger: l, ledgerClosedAt: closeIso(l),
        transactionIndex: tx, operationIndex: op, txHash: crypto.createHash('sha256').update(`tx ${l} ${tx}`).digest('hex'),
        contractId: contract, topic: [b64(`topic ${l} ${i}`), b64('accrue')], value: b64(`value ${l} ${i}`),
        ...((l === G + 21 && i === 0) ? { inSuccessfulContractCall: false } : {}) });
    }
  }
  return out.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));   // the RPC serves events in id order
}

function fakeRpc({ span = 200, latest = G + 55, oldest = G - 100 } = {}) {
  const st = { all: makeEvents(span), latest, oldest, calls: [] };
  const err = (code, message) => Object.assign(new Error(message), { code, reason: null });
  async function rpc(method, p) {
    st.calls.push({ method, p });
    if (method === 'getNetwork') return { passphrase: st.passphrase || PASS, protocolVersion: 23 };
    if (method === 'getHealth') return { status: 'healthy', latestLedger: st.latest, oldestLedger: st.oldest, ledgerRetentionWindow: 120960 };
    if (method === 'getLedgers') {
      const s = p.startLedger;
      if (s < st.oldest || s > st.latest) throw err(-32600, 'start ledger out of range');
      return { ledgers: [{ sequence: s, hash: crypto.createHash('sha256').update('ledger ' + s).digest('hex'), ledgerCloseTime: String(T0 + (s - G) * 5) }], latestLedger: st.latest, oldestLedger: st.oldest };
    }
    if (method === 'getEvents') {
      const cur = p.pagination && p.pagination.cursor, limit = (p.pagination && p.pagination.limit) || 100;
      if (cur && (p.startLedger || p.endLedger)) throw err(-32602, 'ledger ranges and cursor cannot both be set');
      if (!cur && !(p.startLedger >= st.oldest && p.startLedger <= st.latest)) throw err(-32600, `startLedger must be between the oldest ledger: ${st.oldest} and the latest ledger: ${st.latest}`);
      if (p.endLedger && p.endLedger > st.latest + 1) throw err(-32600, 'endLedger beyond the latest ledger');
      const ids = new Set(p.filters.flatMap((f) => f.contractIds));
      const pick = st.all.filter((e) => ids.has(e.contractId) && e.ledger <= st.latest && e.ledger >= st.oldest
        && (cur ? e.id > cur : e.ledger >= p.startLedger && (!p.endLedger || e.ledger < p.endLedger)));
      const page = pick.slice(0, limit);
      return { events: page, cursor: page.length ? page[page.length - 1].id : (cur || ''), latestLedger: st.latest, oldestLedger: st.oldest,
        latestLedgerCloseTime: String(T0), oldestLedgerCloseTime: String(T0) };
    }
    throw err(-32601, 'method not found');
  }
  return { st, rpc };
}

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'qwatt-events-'));
const files = (dir) => {
  const out = {};
  const walk = (rel) => { for (const n of fs.readdirSync(path.join(dir, rel))) { const r = rel ? `${rel}/${n}` : n; const st = fs.statSync(path.join(dir, r)); if (st.isDirectory()) walk(r); else if (n !== 'status.json') out[r] = EV.sha256(fs.readFileSync(path.join(dir, r))); } };
  walk('');
  return out;
};
const archiver = (dir, f, o = {}) => new EventArchiver({ dir, header: HEADER, rpc: f.rpc, now: () => T0 * 1000, ...o }).init();
const expected = (st, from, to) => st.all.filter((e) => e.ledger >= from && e.ledger <= to && e.contractId !== C.other && e.inSuccessfulContractCall !== false);

// ---------------------------------------------------------------------------

test('E1  only closed windows are archived; every event of the three contracts lands once in its window; the check passes with 0 gaps', async () => {
  const f = fakeRpc(), dir = tmp();
  const r = await archiver(dir, f).tick();
  eq(r.action, 'archived', 'action');
  eq(r.windows.length, 5, 'windows 1000–1049 (1050–1059 is not closed at latest 1055)');
  const c = EV.checkArchive(dir);
  assert(c.ok, c.problems.join('; '));
  eq(c.gaps.length, 0, 'gaps'); eq(c.covered.to, G + 49, 'covered to');
  eq(c.events, expected(f.st, G, G + 49).length, 'every event, foreign contract and failed call left out');
  eq(r.failed_call_events_dropped, 1, 'the failed-call event is counted, not archived');
  const seg = fs.readFileSync(path.join(dir, 'segments/1020-1029.jsonl'), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
  assert(seg.some((e) => e.ledger === 1020) && seg.some((e) => e.ledger === 1029), 'events on both edges of the window');
  assert(seg.every((e) => e.ledger >= 1020 && e.ledger <= 1029), 'all inside');
  const st = JSON.parse(fs.readFileSync(path.join(dir, 'status.json'), 'utf8'));
  eq(st.archived_to_ledger, G + 49, 'status'); eq(st.gaps, 0, 'status gaps');
});

test('E2  deterministic: page size 1 and page size 1000 give byte-identical archives (a second person can re-run and compare)', async () => {
  const a = tmp(), b = tmp();
  const fa = fakeRpc(), fb = fakeRpc();
  await archiver(a, fa, { pageLimit: 1 }).tick();
  await archiver(b, fb, { pageLimit: 1000 }).tick();
  eq(JSON.stringify(files(a)), JSON.stringify(files(b)), 'same files, same hashes');
  assert(fa.st.calls.filter((c) => c.method === 'getEvents' && c.p.pagination.cursor).length > 20, 'page size 1 did page through cursors');
});

test('E3  incremental: later ticks add windows and chain on; nothing already written changes', async () => {
  const f = fakeRpc(), dir = tmp(), A = archiver(dir, f);
  await A.tick();
  const before = files(dir), manBefore = fs.readFileSync(path.join(dir, 'manifest.jsonl'), 'utf8');
  eq((await A.tick()).action, 'up_to_date', 'nothing new');
  f.st.latest = G + 99;
  eq((await A.tick()).windows.length, 4, 'four more (1050–1089)');
  for (const [k, h] of Object.entries(before)) if (k !== 'manifest.jsonl') eq(files(dir)[k], h, k);
  const manAfter = fs.readFileSync(path.join(dir, 'manifest.jsonl'), 'utf8');
  assert(manAfter.length > manBefore.length && manAfter.startsWith(manBefore), 'the manifest only grew');
  const c = EV.checkArchive(dir); assert(c.ok, c.problems.join('; ')); eq(c.windows, 9, 'windows');
});

test('E4  a crash between the segment and its manifest line, or in the middle of a line: the next tick writes the same bytes again', async () => {
  const f = fakeRpc(), dir = tmp(), A = archiver(dir, f);
  await A.tick();
  const whole = files(dir);
  const mf = path.join(dir, 'manifest.jsonl'), text = fs.readFileSync(mf, 'utf8');
  const lines = text.trim().split('\n');
  fs.writeFileSync(mf, lines.slice(0, -1).join('\n') + '\n');                      // last line lost, its segment kept
  assert(EV.checkArchive(dir).ok, 'an unlisted next segment is not a fault');
  await A.tick();
  eq(JSON.stringify(files(dir)), JSON.stringify(whole), 'same archive again');
  fs.writeFileSync(mf, lines.slice(0, -1).join('\n') + '\n' + lines[lines.length - 1].slice(0, 30));   // torn line
  assert(!EV.checkArchive(dir).ok, 'a torn line is reported');
  await A.tick();
  eq(JSON.stringify(files(dir)), JSON.stringify(whole), 'repaired to the same bytes');
});

test('E5  retention lost: the archiver stops and writes nothing; a gap is only declared by hand, with a reason; then it goes on and the check counts the gap', async () => {
  const f = fakeRpc(), dir = tmp(), A = archiver(dir, f);
  await A.tick();                                     // to 1049
  f.st.oldest = G + 73; f.st.latest = G + 125;        // the archiver was down too long: 1050–1072 are gone
  const r = await A.tick();
  eq(r.action, 'blocked', 'blocked'); eq(r.reason, 'archive.retention_lost', 'reason');
  eq(EV.checkArchive(dir).covered.to, G + 49, 'nothing written');
  let e = null; try { await A.declareGap('x'); } catch (x) { e = x; } assert(e, 'a reason is required');
  const g = await A.declareGap('proposer host down 20–27 Dec; RPC retention passed; no other RPC held these ledgers');
  eq(g.from_ledger, G + 50, 'gap from'); eq(g.to_ledger, G + 79, 'gap to the end of the window holding the oldest ledger');
  const r2 = await A.tick();
  eq(r2.action, 'archived', 'goes on'); eq(r2.windows[0].from, G + 80, 'from the next whole window');
  const c = EV.checkArchive(dir);
  assert(c.ok, c.problems.join('; ')); eq(c.gaps.length, 1, 'one gap, public');
  eq((await A.declareGap('nothing is missing now, should be refused')).action, 'no_gap', 'no gap while the RPC serves the next window');
});

test('E6  the continuity check catches every kind of edit', async () => {
  const f = fakeRpc(), base = tmp();
  await archiver(base, f).tick();
  const copy = () => { const d = tmp(); fs.cpSync(base, d, { recursive: true }); return d; };
  const rewriteChain = (d) => {                       // a forger who also fixes every hash and the chain
    const mf = path.join(d, 'manifest.jsonl'); let prev = EV.ZERO;
    const out = fs.readFileSync(mf, 'utf8').trim().split('\n').map((t) => { const l = JSON.parse(t); if (!l.gap) { const b = fs.readFileSync(path.join(d, EV.segmentRel(l.from_ledger, l.to_ledger))); l.sha256 = EV.sha256(b); l.events = b.toString() ? b.toString().trim().split('\n').length : 0; } l.prev = prev; const s = EV.manifestLine(l); prev = EV.sha256(s); return s; });
    fs.writeFileSync(mf, out.join('\n') + '\n');
  };
  const seg = (d, r) => path.join(d, 'segments', r);
  const cases = [
    ['an edited event value', (d) => { const p = seg(d, '1010-1019.jsonl'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/"value":"[^"]+"/, `"value":"${b64('forged')}"`)); }, /SHA-256 differs/],
    ['an edited event with hashes redone: the chain breaks', (d) => { const p = seg(d, '1010-1019.jsonl'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/"value":"[^"]+"/, `"value":"${b64('forged')}"`)); const mf = path.join(d, 'manifest.jsonl'); const ls = fs.readFileSync(mf, 'utf8').trim().split('\n'); const l = JSON.parse(ls[1]); l.sha256 = EV.sha256(fs.readFileSync(p)); ls[1] = EV.manifestLine(l); fs.writeFileSync(mf, ls.join('\n') + '\n'); }, /prev does not chain/],
    ['a dropped manifest line', (d) => { const mf = path.join(d, 'manifest.jsonl'); const ls = fs.readFileSync(mf, 'utf8').trim().split('\n'); ls.splice(2, 1); fs.writeFileSync(mf, ls.join('\n') + '\n'); }, /seq 3, expected 2|a hole/],
    ['a dropped window with the chain redone: a hole', (d) => { const mf = path.join(d, 'manifest.jsonl'); const ls = fs.readFileSync(mf, 'utf8').trim().split('\n'); ls.splice(2, 1); fs.writeFileSync(mf, ls.map((t, i) => { const l = JSON.parse(t); l.seq = i; return EV.manifestLine(l); }).join('\n') + '\n'); fs.unlinkSync(seg(d, '1020-1029.jsonl')); rewriteChain(d); }, /a hole/],
    ['a missing segment file', (d) => fs.unlinkSync(seg(d, '1030-1039.jsonl')), /listed in the manifest but missing/],
    ['an event moved to the next window, all hashes redone', (d) => { const a = seg(d, '1010-1019.jsonl'), b = seg(d, '1020-1029.jsonl'); const la = fs.readFileSync(a, 'utf8').trim().split('\n'); const mv = la.pop(); fs.writeFileSync(a, la.join('\n') + '\n'); fs.writeFileSync(b, mv + '\n' + fs.readFileSync(b, 'utf8')); rewriteChain(d); }, /outside the window/],
    ['a duplicated event, hashes redone', (d) => { const p = seg(d, '1020-1029.jsonl'); const ls = fs.readFileSync(p, 'utf8').trim().split('\n'); ls.splice(1, 0, ls[0]); fs.writeFileSync(p, ls.join('\n') + '\n'); rewriteChain(d); }, /duplicate or out of order/],
    ['an event of another contract, hashes redone', (d) => { const p = seg(d, '1020-1029.jsonl'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(C.issuance, C.other)); rewriteChain(d); }, /not one of the archived contracts/],
    ['an id that does not encode its ledger, hashes redone', (d) => { const p = seg(d, '1020-1029.jsonl'); const ls = fs.readFileSync(p, 'utf8').trim().split('\n'); const e = JSON.parse(ls[0]); e.ledger += 1; ls[0] = EV.eventLine({ id: e.id, ledger: e.ledger, ledgerClosedAt: e.closed_at, txHash: e.tx_hash, transactionIndex: e.tx_index, operationIndex: e.op_index, contractId: e.contract_id, type: e.type, topic: e.topic, value: e.value }); fs.writeFileSync(p, ls.join('\n') + '\n'); rewriteChain(d); }, /does not encode ledger/],
    ['a re-formatted line, hashes redone', (d) => { const p = seg(d, '1020-1029.jsonl'); const ls = fs.readFileSync(p, 'utf8').trim().split('\n'); ls[0] = JSON.stringify(JSON.parse(ls[0]), null, 1).replace(/\n/g, ''); fs.writeFileSync(p, ls.join('\n') + '\n'); rewriteChain(d); }, /not in canonical form/],
    ['a stray segment far ahead', (d) => fs.writeFileSync(seg(d, '1500-1509.jsonl'), ''), /not listed in the manifest/],
    ['another genesis in archive.json', (d) => { const p = path.join(d, 'archive.json'); const h = JSON.parse(fs.readFileSync(p, 'utf8')); h.genesis_ledger = 990; fs.writeFileSync(p, JSON.stringify(h, null, 2) + '\n'); }, /starts at ledger 1000, expected 990/],
  ];
  for (const [name, edit, re] of cases) {
    const d = copy(); edit(d);
    const c = EV.checkArchive(d);
    assert(!c.ok && c.problems.some((p) => re.test(p)), `${name}: ${c.ok ? 'not caught' : c.problems.join(' | ')}`);
  }
});

test('E7  the header: written once, a different one is refused; testnet only; at most 5 contracts; ids must be contract addresses', async () => {
  const f = fakeRpc(), dir = tmp();
  await archiver(dir, f).tick();
  let e = null; try { new EventArchiver({ dir, header: { ...HEADER, genesis_ledger: G + 1 }, rpc: f.rpc }).init(); } catch (x) { e = x; }
  assert(e && /refusing to mix/.test(e.message), 'another genesis refused');
  const t = (h, re) => { let m = ''; try { EV.makeHeader(h); } catch (x) { m = x.message; } assert(re.test(m), m || 'not refused'); };
  t({ ...HEADER, network_passphrase: 'Public Global Stellar Network ; September 2015' }, /testnet only/);
  t({ ...HEADER, contracts: [1, 2, 3, 4, 5, 6].map((i) => ({ name: 'c' + i, id: cid('c' + i) })) }, /1 to 5/);
  t({ ...HEADER, contracts: [{ name: 'x', id: 'GABC' }] }, /contract address/);
  t({ ...HEADER, contracts: [HEADER.contracts[0], HEADER.contracts[0]] }, /twice/);
});

test('E8  catch-up is bounded per tick (maxWindowsPerTick) and resumes on the next tick', async () => {
  const f = fakeRpc({ latest: G + 199 }), dir = tmp(), A = archiver(dir, f, { maxWindowsPerTick: 7 });
  eq((await A.tick()).windows.length, 7, 'first tick');
  const r = await A.tick();
  eq(r.windows.length, 7, 'second tick'); eq(r.behind_ledgers, 199 - 139, 'behind');
  assert(EV.checkArchive(dir).ok, 'continuous');
});

test('E9  the RPC answering an error is an error tick, never a skipped window', async () => {
  const f = fakeRpc(), dir = tmp();
  const broken = async (m, p) => { if (m === 'getLedgers') throw Object.assign(new Error('getLedgers: boom'), { code: -32603 }); return f.rpc(m, p); };
  const r = await new EventArchiver({ dir, header: HEADER, rpc: broken }).init().tick();
  eq(r.action, 'error', 'error');
  eq(EV.readManifest(dir).lines.length, 0, 'no line');
  eq((await archiver(dir, f).tick()).windows[0].from, G, 'starts at genesis again');
});

test('E11 an RPC on another network is refused before anything is written', async () => {
  const f = fakeRpc(), dir = tmp();
  f.st.passphrase = 'Standalone Network ; February 2017';
  const r = await archiver(dir, f).tick();
  eq(r.action, 'blocked', 'blocked'); eq(r.reason, 'archive.wrong_network', 'reason');
  eq(EV.readManifest(dir).lines.length, 0, 'nothing written');
});

test('E10 CLI --check: CONTINUOUS (exit 0), WITH GAPS (exit 1 unless --allow-gaps), BROKEN (exit 1)', async () => {
  const f = fakeRpc(), dir = tmp(), A = archiver(dir, f);
  await A.tick();
  const cli = (...a) => spawnSync(process.execPath, [path.join(__dirname, 'event-archive.js'), ...a], { encoding: 'utf8' });
  let r = cli('--check', dir); eq(r.status, 0, 'continuous ' + r.stdout); assert(/CONTINUOUS/.test(r.stdout), r.stdout);
  f.st.oldest = G + 73; f.st.latest = G + 125;
  await A.declareGap('lost to retention in a test, declared by hand');
  r = cli('--check', dir); eq(r.status, 1, 'gaps fail'); assert(/WITH GAPS/.test(r.stdout), r.stdout);
  eq(cli('--check', dir, '--allow-gaps').status, 0, '--allow-gaps');
  fs.appendFileSync(path.join(dir, 'segments', '1000-1009.jsonl'), 'x\n');
  r = cli('--check', dir); eq(r.status, 1, 'broken'); assert(/BROKEN/.test(r.stdout), r.stdout);
});

(async () => {
  for (const t of tests) {
    try { await t.fn(); passed++; console.log('PASS  ' + t.name); } catch (e) { failed++; console.log('FAIL  ' + t.name + '\n      ' + (e.stack || e.message).split('\n').slice(0, 3).join('\n      ')); }
  }
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
