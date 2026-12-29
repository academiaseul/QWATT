/**
 * Reconciliation v3 — tests (offline: synthetic archives and Horizon answers; no network, no key)
 * Run: node ops/reconcile-v3.test.js
 *
 * Events are encoded with the real @stellar/stellar-sdk (relay/'s copy) and archived with archive/events.js,
 * so the page's own XDR reader, archive check and contract arithmetic are held to independent code.
 */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');
const S = require('../relay/node_modules/@stellar/stellar-sdk');
const R3 = require('../assets/qwatt-reconcile3.js');
const NAMES = require('../assets/qwatt-reconcile3-names.js');
const F = require('./test-fixtures/reconcile-v3.js');
const EV = require('../archive/events.js');
const { EventArchiver } = require('../archive/archiver.js');
const ACC = require('../relay/accrual.js');

let passed = 0, failed = 0;
const tests = [];
const test = (name, fn) => tests.push({ name, fn });
function assert(c, m) { if (!c) throw new Error(m || 'assertion failed'); }
function eq(a, b, w) { if (a !== b) throw new Error(`${w}: expected ${JSON.stringify(b, big)}, got ${JSON.stringify(a, big)}`); }
const big = (k, v) => (typeof v === 'bigint' ? v.toString() + 'n' : v);
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');

/** Reconcile a set of files as the page would, from an in-memory "server". */
async function run(files) {
  const getText = async (url) => { const rel = url.replace(/^mem:\/\/x\//, ''); return Object.prototype.hasOwnProperty.call(files, rel) ? files[rel] : null; };
  return R3.reconcile(await R3.load('mem://x/config.json', { getText }));
}
const filesOf = (o) => F.asFiles(F.scenario(o || {}));
const states = (rep) => Object.fromEntries(rep.checks.map((c) => [c.id, c.state]));
const notOk = (rep) => rep.checks.filter((c) => c.state !== 'ok').map((c) => c.id + ':' + c.state).sort().join(' ');

/** Recompute every segment's hash and count and the manifest chain, as an archiver would have written them. */
function rebuild(files) {
  let prev = EV.ZERO;
  const out = files['events/manifest.jsonl'].trim().split('\n').map((t) => {
    const l = JSON.parse(t);
    l.prev = prev;
    if (!l.gap) {
      const rel = 'events/' + EV.segmentRel(l.from_ledger, l.to_ledger), text = files[rel] || '';
      l.sha256 = EV.sha256(Buffer.from(text)); l.events = text ? text.split('\n').length - 1 : 0;
    }
    const line = EV.manifestLine(l); prev = EV.sha256(line); return line;
  });
  files['events/manifest.jsonl'] = out.join('\n') + '\n';
  return files;
}
/** Edit the archived events of one segment (parsed), then rebuild the manifest. */
function editEvents(files, rel, fn) {
  const rows = files[rel].trim().split('\n').map((l) => JSON.parse(l));
  files[rel] = fn(rows).map((e) => R3.eventLine(e) + '\n').join('');
  return rebuild(files);
}

test('the XDR reader agrees with the SDK on every value type the events use', async () => {
  const kp = F.key('xdr test');
  const muxed = new S.MuxedAccount(new S.Account(kp.publicKey(), '0'), '18446744073709551615').accountId();
  const contract = S.StrKey.encodeContract(Buffer.alloc(32, 7));
  const cases = [
    [S.xdr.ScVal.scvBool(true), 'bool', true], [S.xdr.ScVal.scvVoid(), 'void', null], [S.xdr.ScVal.scvU32(4294967295), 'u32', 4294967295],
    [S.xdr.ScVal.scvI32(-5), 'i32', -5], [S.nativeToScVal(18446744073709551615n, { type: 'u64' }), 'u64', 18446744073709551615n],
    [S.nativeToScVal(-9223372036854775808n, { type: 'i64' }), 'i64', -9223372036854775808n],
    [S.nativeToScVal(2n ** 128n - 1n, { type: 'u128' }), 'u128', 2n ** 128n - 1n], [S.nativeToScVal(-(2n ** 127n), { type: 'i128' }), 'i128', -(2n ** 127n)],
    [S.nativeToScVal(-123456789012345678901234567890n, { type: 'i128' }), 'i128', -123456789012345678901234567890n],
    [S.nativeToScVal(2n ** 255n + 3n, { type: 'u256' }), 'u256', 2n ** 255n + 3n], [S.nativeToScVal(-(2n ** 200n), { type: 'i256' }), 'i256', -(2n ** 200n)],
    [S.xdr.ScVal.scvBytes(Buffer.from('00ff10', 'hex')), 'bytes', '00ff10'], [S.xdr.ScVal.scvString('QWA0SIM:Ñandú ⚡'), 'string', 'QWA0SIM:Ñandú ⚡'],
    [S.xdr.ScVal.scvSymbol('accrued'), 'symbol', 'accrued'], [new S.Address(kp.publicKey()).toScVal(), 'address', kp.publicKey()],
    [new S.Address(contract).toScVal(), 'address', contract], [new S.Address(muxed).toScVal(), 'address', muxed],
  ];
  for (const [v, t, want] of cases) {
    const got = R3.decodeScVal(v.toXDR('base64'));
    eq(got.t, t, 'type'); eq(got.v, want, t);
  }
  const m = R3.decodeScVal(S.nativeToScVal({ a: 1, b: [true, 'x'] }, { type: { a: ['symbol', 'u32'], b: ['symbol', null] } }).toXDR('base64'));
  eq(m.t, 'map', 'map'); eq(m.v[0].k.v, 'a', 'key'); eq(m.v[0].v.v, 1, 'u32 in map'); eq(m.v[1].v.t, 'vec', 'vec'); eq(m.v[1].v.v[1].v, 'x', 'vec item');
  let threw = false; try { R3.decodeScVal(S.xdr.ScVal.scvU32(1).toXDR('base64') + 'AAAAAA=='); } catch (e) { threw = /trailing|XDR/.test(e.message) || e; }
  assert(threw, 'trailing bytes must be refused');
});

test('asset contract ids are derived exactly as the SDK derives them', async () => {
  for (const code of ['QWATT', 'QWA0SIM', 'ABC', 'ABCD', 'ABCDE', 'ABCDEFGHIJKL']) {
    const acct = F.key('asset ' + code).publicKey();
    for (const net of [S.Networks.TESTNET, S.Networks.FUTURENET]) eq(await R3.assetContractId(code, acct, net), new S.Asset(code, acct).contractId(net), code);
  }
});

test('the protocol names match the contract and the relay', () => {
  eq(NAMES.TAG_ACCRUE, ACC.TAG_ACCRUE.toString(), 'accrual tag');
  const lib = path.join(__dirname, '..', '..', 'qwatt-soroban', 'contracts', 'qwatt-issuance', 'src', 'lib.rs');
  if (fs.existsSync(lib)) {                     // the contract repository next to this one, when checked out
    const src = fs.readFileSync(lib, 'utf8');
    assert(src.includes('b"' + NAMES.TAG_CLOSE.replace('\u0000', '\\x00') + '"'), 'statement tag');
    assert(src.includes(`topics = ["${NAMES.ACCRUED}"]`) && src.includes(`topics = ["${NAMES.CLOSED}"]`), 'event names');
  }
});

test('a clean run is RECONCILED, with the counters it implies', async () => {
  const rep = await run(filesOf());
  eq(rep.verdict, 'RECONCILED', 'verdict'); eq(notOk(rep), '', 'every line ok');
  const s = rep.sites[0];
  eq(s.accruals.length, 6, 'accruals'); eq(s.anchors, 6, 'anchors'); eq(s.waiting, 0, 'waiting');
  eq(s.accrued_wh, 7777n, 'accrued'); eq(s.closed_wh, 6000n, 'in statements'); eq(s.open_wh, 1777n, 'open = accrued − in statements');
  eq(s.statements.length, 2, 'statements'); eq(s.statements[0].through_accrual, 2n, 'first range is covered by accruals 0–2');
  eq(s.modes['stand-in'], 1, 'one stand-in anchor'); eq(s.accruals[2].anchor_mode, 'stand-in', 'accrual 2 rests on the stand-in anchor');
  const sim = rep.assets.find((a) => a.code === 'QWA0SIM');
  eq(sim.created, 60000n, 'created'); eq(sim.destroyed, 60000n, 'destroyed'); assert(rep.assets.every((a) => a.locked && !a.held.length), 'locked, nothing held');
  eq(rep.archive.gaps, 0, 'gaps'); eq(rep.archive.windows, 4, 'windows');
});

test('anchors not accrued yet make it PENDING, never BROKEN', async () => {
  const rep = await run(filesOf({ waiting: 2 }));
  eq(rep.verdict, 'PENDING', 'verdict'); eq(notOk(rep), 'anchors:pending', 'only the anchors line'); eq(rep.sites[0].waiting, 2, 'waiting');
});

test('an anchor newer than the archive waits normally; one the archive is already past says the relay is behind', async () => {
  const at = async (ledgers) => {
    const files = filesOf({ waiting: 2 }), h = JSON.parse(files['horizon.json']), head = JSON.parse(files['events/manifest.jsonl'].trim().split('\n').pop()).to_ledger;
    const list = Object.values(h.anchors)[0]; list.slice(-2).forEach((a, i) => { a.ledger = head + ledgers[i]; });
    files['horizon.json'] = JSON.stringify(h);
    const rep = await run(files); eq(rep.verdict, 'PENDING', 'verdict'); eq(rep.sites[0].waiting, 2, 'waiting');
    return { late: rep.sites[0].late, notes: rep.checks.find((c) => c.id === 'anchors').notes.join(' | ') };
  };
  const newer = await at([-119, 50]); eq(newer.late, 0, 'late'); assert(/^2 anchors .*newer than its last window/.test(newer.notes) && !/behind/.test(newer.notes), newer.notes);
  const mixed = await at([-120, 1]); eq(mixed.late, 1, 'late'); assert(/^1 anchor .*the relay is behind \| 1 anchor .*newer/.test(mixed.notes), mixed.notes);
});

test('reads: one more try after a server error or a dropped connection, none after a refusal; segments are read a few at a time', async () => {
  const files = filesOf(), real = global.fetch, seen = {}; let open = 0, most = 0;
  const serve = (fault) => { global.fetch = async (url) => {
    const rel = String(url).replace('http://x/', ''); seen[rel] = (seen[rel] || 0) + 1;
    open++; most = Math.max(most, open); await new Promise((r) => setTimeout(r, 5)); open--;
    const f = fault(rel, seen[rel]); if (f === 'drop') throw new TypeError('fetch failed'); if (f) return new Response('x', { status: f });
    return files[rel] == null ? new Response('', { status: 404 }) : new Response(files[rel]);
  }; };
  const load = async () => { for (const k of Object.keys(seen)) delete seen[k]; return R3.run('http://x/config.json'); };
  try {
    const seg = (rel) => rel.startsWith('events/segments/');
    serve((rel, n) => (seg(rel) && n === 1 ? 503 : rel === 'horizon.json' && n === 1 ? 'drop' : 0));
    eq((await load()).verdict, 'RECONCILED', 'one fault per file'); assert(most > 1 && most <= 6, 'at the same time: ' + most);
    for (const [f, n] of [[503, 2], ['drop', 2], [403, 1], [429, 1]]) {
      serve((rel) => (seg(rel) ? f : 0)); let e = null; try { await load(); } catch (x) { e = x; }
      assert(e, f + ' gave a verdict'); eq(Math.max(...Object.keys(seen).filter(seg).map((k) => seen[k])), n, 'tries after ' + f);
    }
  } finally { global.fetch = real; }
});

test('a stale archive makes it PENDING', async () => {
  const files = filesOf(), c = JSON.parse(files['config.json']);
  c.now = '2026-12-17T03:00:00Z'; files['config.json'] = JSON.stringify(c);
  const rep = await run(files);
  eq(rep.verdict, 'PENDING', 'verdict'); eq(notOk(rep), 'fresh:pending', 'only freshness');
});

test('an archive with no window yet is PENDING (before the ceremony)', async () => {
  const files = filesOf();
  files['events/manifest.jsonl'] = '';
  const c = JSON.parse(files['config.json']); c.sites[0].anchors.account = F.key('fresh account').publicKey(); files['config.json'] = JSON.stringify(c);
  const h = JSON.parse(files['horizon.json']); h.anchors[c.sites[0].anchors.account] = []; files['horizon.json'] = JSON.stringify(h);
  const rep = await run(files);
  eq(rep.verdict, 'PENDING', 'verdict'); eq(notOk(rep), 'accruals:pending fresh:pending', 'nothing yet');
});

test('every planted fault is BROKEN, on its own line', async () => {
  const expect = {
    'stray-create': 'pairs:broken zero:broken', 'range-past-accrued': 'ranges:broken', 'accrual-anchor-mismatch': 'anchors:broken',
    'digest-break': 'accruals:broken', 'anchor-one-key': 'anchors:broken', 'asset-unlocked': 'locked:broken', 'relay-one-key': 'relay:broken',
    'archive-gap': 'anchors:pending archive:broken',
  };
  eq(Object.keys(expect).sort().join(), Object.keys(F.DEFECTS).sort().join(), 'every defect has an expectation');
  for (const [d, want] of Object.entries(expect)) {
    const rep = await run(filesOf({ defects: [d] }));
    eq(rep.verdict, 'BROKEN', d); eq(notOk(rep), want, d);
  }
});

test('the archive: one changed byte, a reordered manifest, a missing segment, a foreign event are all BROKEN', async () => {
  let files = filesOf();
  const rel = 'events/segments/1720-2439.jsonl';
  files[rel] = files[rel].replace('"ledger":2100', '"ledger":2101');
  let rep = await run(files);
  eq(rep.verdict, 'BROKEN', 'byte'); assert(rep.checks[0].notes.some((n) => /SHA-256 differs/.test(n)), 'hash');

  files = filesOf();
  const ls = files['events/manifest.jsonl'].trim().split('\n'); [ls[1], ls[2]] = [ls[2], ls[1]];
  files['events/manifest.jsonl'] = ls.join('\n') + '\n';
  rep = await run(files);
  eq(states(rep).archive, 'broken', 'reorder'); assert(rep.checks[0].notes.some((n) => /chain/.test(n)), 'chain');

  files = filesOf(); delete files[rel];
  rep = await run(files);
  eq(states(rep).archive, 'broken', 'missing'); assert(rep.checks[0].notes.some((n) => /missing/.test(n)), 'missing');

  files = editEvents(filesOf(), rel, (rows) => { rows[0].contract_id = S.StrKey.encodeContract(Buffer.alloc(32, 9)); return rows; });
  rep = await run(files);
  eq(states(rep).archive, 'broken', 'foreign contract'); assert(rep.checks[0].notes.some((n) => /not one of the archived/.test(n)), 'foreign');
});

test('an event the contracts are not meant to write is BROKEN; a muxed create body is read', async () => {
  const sym = (s) => S.xdr.ScVal.scvSymbol(s).toXDR('base64');
  let files = editEvents(filesOf(), 'events/segments/1000-1719.jsonl', (rows) => {
    const e = { ...rows[rows.length - 1] };
    e.id = e.id.replace(/-\d{10}$/, '-0000000009'); e.topic = [sym('paused')]; e.value = S.xdr.ScVal.scvBool(true).toXDR('base64');
    return rows.concat([e]);
  });
  let rep = await run(files);
  eq(rep.verdict, 'BROKEN', 'unknown event'); eq(notOk(rep), 'events:broken', 'events line');

  files = editEvents(filesOf(), 'events/segments/1720-2439.jsonl', (rows) => rows.map((e) => {
    if (R3.decodeScVal(e.topic[0]).v !== NAMES.CREATE) return e;
    const amount = R3.decodeScVal(e.value).v;
    return { ...e, value: S.nativeToScVal({ amount, to_muxed_id: 7n }, { type: { amount: ['symbol', 'i128'], to_muxed_id: ['symbol', 'u64'] } }).toXDR('base64') };
  }));
  rep = await run(files);
  eq(rep.verdict, 'RECONCILED', 'muxed body');
});

test('a create and destroy pair on the wrong asset, or of the wrong size, is BROKEN', async () => {
  const sc = F.scenario(), live = sc.config.assets.find((a) => a.class === 1);
  let files = editEvents(F.asFiles(sc), 'events/segments/1720-2439.jsonl', (rows) => rows.map((e) => {
    const n = R3.decodeScVal(e.topic[0]).v;
    if (n !== NAMES.CREATE && n !== NAMES.DESTROY) return e;
    return { ...e, contract_id: live.contract, topic: [e.topic[0], e.topic[1], S.xdr.ScVal.scvString(live.code + ':' + live.account).toXDR('base64')] };
  }));
  let rep = await run(files);
  eq(rep.verdict, 'BROKEN', 'wrong asset'); assert(states(rep).pairs === 'broken', 'pairs');

  files = editEvents(filesOf(), 'events/segments/1720-2439.jsonl', (rows) => rows.map((e) => {
    if (R3.decodeScVal(e.topic[0]).v !== NAMES.DESTROY) return e;
    return { ...e, value: S.nativeToScVal(29990n, { type: 'i128' }).toXDR('base64') };
  }));
  rep = await run(files);
  eq(rep.verdict, 'BROKEN', 'wrong size'); eq(notOk(rep), 'pairs:broken zero:broken', 'pairs and zero');
});

test('the fixture writes archive.json exactly as the archiver does', () => {
  const files = filesOf(), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'r3-'));
  new EventArchiver({ dir, header: JSON.parse(files['events/archive.json']), rpc: async () => { throw new Error('no RPC here'); } }).init();
  eq(fs.readFileSync(path.join(dir, 'archive.json'), 'utf8'), files['events/archive.json'], 'archive.json');
  fs.rmSync(dir, { recursive: true, force: true });
});

test('the browser archive check agrees with archive/events.js on the same directories', async () => {
  const header = (f, fn) => { f['events/archive.json'] = fn(JSON.parse(f['events/archive.json'])); return f; };
  const cases = [filesOf(), filesOf({ defects: ['archive-gap'] }), (() => { const f = filesOf(); f['events/segments/1000-1719.jsonl'] += 'x\n'; return f; })(),
    header(filesOf(), (h) => JSON.stringify(h) + '\n'),                                               // compact: the same header
    header(filesOf(), (h) => JSON.stringify({ network_passphrase: h.network_passphrase, ...h }, null, 2) + '\n'),   // keys in another order
    header(filesOf(), (h) => JSON.stringify({ ...h, extra: 1 }, null, 2) + '\n')];
  const verdicts = [];
  for (const files of cases) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'r3-'));
    for (const [rel, text] of Object.entries(files)) if (rel.startsWith('events/')) { fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true }); fs.writeFileSync(path.join(dir, rel), text); }
    const node = EV.checkArchive(path.join(dir, 'events'));
    const web = await R3.verifyArchive({ header: files['events/archive.json'], manifest: files['events/manifest.jsonl'], segment: async (rel) => files['events/' + rel] == null ? null : files['events/' + rel] });
    eq(web.ok, node.ok, 'ok'); eq(web.gaps.length, node.gaps.length, 'gaps'); eq(web.problems.length, node.problems.length, 'problem count');
    verdicts.push(web.ok);
    fs.rmSync(dir, { recursive: true, force: true });
  }
  eq(verdicts.join(), 'true,true,false,true,false,false', 'indented or compact is the same header; another key order or an extra key is not (a declared gap is a gap, not a fault, in both)');
});

test('no archive at its URL is "not published": an error with its code, never a verdict; half an archive is never RECONCILED', async () => {
  const gone = filesOf(); for (const k of Object.keys(gone)) if (k.startsWith('events/')) delete gone[k];
  let e = null; try { await run(gone); } catch (x) { e = x; }
  assert(e, 'a missing archive gave a verdict'); eq(e.code, R3.NOT_PUBLISHED, 'code'); eq(e.url, 'mem://x/events/', 'url');
  for (const [only, line, state] of [['archive.json', 'archive', 'broken'], ['manifest.jsonl', 'fresh', 'pending']]) {
    const half = filesOf(); delete half['events/' + only];
    const rep = await run(half);
    eq(states(rep)[line], state, 'without ' + only); assert(rep.verdict !== 'RECONCILED', 'without ' + only);
  }
  /* once the config says the archive went public, the same absence is a fault */
  const c = JSON.parse(gone['config.json']); c.archive_published = '2026-12-28'; gone['config.json'] = JSON.stringify(c);
  const lost = await run(gone); eq(lost.verdict, 'BROKEN', 'public, then gone'); assert(lost.checks[0].notes.some((n) => /was public since 2026-12-28/.test(n)), lost.checks[0].notes.join());
  eq(JSON.stringify(lost.archive_gone), JSON.stringify({ since: '2026-12-28', url: 'mem://x/events/' }), 'the report says the archive is gone, for the proof page');
  eq((await run(filesOf())).archive_gone, null, 'an archive in its place');
  assert(R3.checkConfig({ ...c, archive_published: 'yes' }).join().includes('archive_published'), 'not a date');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'r3-none-'));
  fs.writeFileSync(path.join(dir, 'config.json'), filesOf()['config.json']);
  const p = spawnSync(process.execPath, [path.join(__dirname, 'reconcile-v3.js'), '--config', path.join(dir, 'config.json')], { encoding: 'utf8' });
  fs.rmSync(dir, { recursive: true });
  eq(p.status, 2, 'exit code'); assert(/not published/.test(p.stderr) && !/BROKEN|RECONCILED/.test(p.stdout), 'terminal output: ' + p.stdout + p.stderr);
});
test('the published run\'s config is valid, on the published contract, and its simulated batches are published by their hash', async () => {
  const at = path.join(__dirname, '..', 'evidence/testnet/');
  const rec = JSON.parse(fs.readFileSync(at + 'contract.json', 'utf8')), cfg = JSON.parse(fs.readFileSync(at + 'reconcile-v3/config.json', 'utf8'));
  eq(rec.reconcile_config, '/evidence/testnet/reconcile-v3/config.json', 'the contract record names it');
  eq(R3.checkConfig(cfg).join('; '), '', 'problems');
  assert(!cfg.demo, 'not a demonstration');
  for (const k of ['network_passphrase', 'contract']) eq(cfg[k], rec[k], k);
  for (const k of ['assets', 'relay']) eq(JSON.stringify(cfg[k]), JSON.stringify(rec[k]), k);
  eq(cfg.archive, 'https://raw.githubusercontent.com/academiaseul/qwatt-verifier-log/main/instaward2/events/', 'archive');
  const PIN = require('../assets/qwatt-pin.js').parse(cfg.archive);
  eq([PIN.owner, PIN.repo, PIN.ref, PIN.dir].join(' '), 'academiaseul qwatt-verifier-log main instaward2/events', 'the archive is read at one commit');
  eq(cfg.sites.map((s) => s.id).join(), (await Promise.all(['relay-simulated', 'flow-a-shared-roof', 'flow-c-self-generation'].map(R3.siteIdOf))).join(), 'site ids');
  assert(cfg.sites.every((s) => s.level === 0), 'every site is level 0');
  const files = fs.readdirSync(at + 'reconcile-v3/batches');
  eq(files.length, 2, 'batch files');
  for (const f of files) eq(sha(fs.readFileSync(at + 'reconcile-v3/batches/' + f)) + '.json', f, 'batch file name');
});
test('the config is checked before anything is read', async () => {
  const base = JSON.parse(filesOf()['config.json']);
  const bad = [
    [{ network_passphrase: 'Public Global Stellar Network ; September 2015' }, /public network/],
    [{ relay: { account: base.relay.account } }, /relay needs/],
    [{ assets: base.assets.slice(0, 1) }, /two classes/],
    [{ sites: [{ id: 'nothex', level: 0, anchors: base.sites[0].anchors }] }, /64 hex/],
    [{ snapshot: undefined }, /snapshot/],
  ];
  for (const [patch, re] of bad) {
    const files = filesOf(); files['config.json'] = JSON.stringify({ ...base, ...patch });
    let msg = ''; try { await run(files); } catch (e) { msg = e.message; }
    assert(re.test(msg), `${JSON.stringify(patch)} → ${msg || 'no error'}`);
  }
});

test('the demonstration sets on disk are current, and the terminal script gives their verdicts', () => {
  const root = path.join(__dirname, '..');
  const chk = spawnSync(process.execPath, ['ops/test-fixtures/reconcile-v3.js', '--check'], { cwd: root, encoding: 'utf8' });
  eq(chk.status, 0, 'fixture --check: ' + chk.stderr);
  const ok = spawnSync(process.execPath, ['ops/reconcile-v3.js', '--config', 'evidence/demo/reconcile-v3/reconciled/config.json'], { cwd: root, encoding: 'utf8' });
  eq(ok.status, 0, 'reconciled exit'); assert(/^RECONCILED/.test(ok.stdout), ok.stdout);
  const br = spawnSync(process.execPath, ['ops/reconcile-v3.js', '--config', 'evidence/demo/reconcile-v3/broken/config.json', '--json'], { cwd: root, encoding: 'utf8' });
  eq(br.status, 1, 'broken exit'); eq(JSON.parse(br.stdout).verdict, 'BROKEN', 'broken verdict');
  eq(spawnSync(process.execPath, ['ops/reconcile-v3.js'], { cwd: root }).status, 2, 'usage');
});

/* == one statement against the batches behind its range (the proof page, comprobar.html) == */
const C = require('../assets/qwatt-constancia.js');
const EXAMPLE = require('../evidence/demo/comprobar/statement.json');
const want = () => C.prepare(EXAMPLE.statement);   // what the visitor's browser recomputes from the file
const proofFiles = (over) => F.asFiles(F.scenario({ ...F.DEMOS.proof, ...(over || {}) }));
const codes = (p) => p.problems.map((x) => x.code + (x.vars.s ? ':' + x.vars.s : '')).join(' ');

test('proof set: the example statement is in the archive, and accruals 0–2 cover its 412,000 Wh, each matching its anchor', async () => {
  const rep = await run(proofFiles());
  eq(rep.verdict, 'RECONCILED', 'the proof set reconciles');
  const p = R3.proveStatement(rep, want());
  eq(p.state, 'ok', 'state (' + codes(p) + ')');
  eq(p.record.statement, EXAMPLE.statement_hash, 'the archived record is the example statement');
  eq(p.record.ledger, 2000, 'record ledger');
  eq(p.batches.map((b) => b.seq).join(','), '0,1,2', 'covering accruals');
  eq(p.batches.map((b) => `${b.from_wh}-${b.to_wh}`).join(' '), '0-120000 120000-255500 255500-412000', 'the part of the range each accrual covers');
  eq(p.covered_wh, 412000n, 'covered');
  assert(p.batches.every((b) => b.anchor_ok && b.anchor_tx), 'every batch matches its anchor');
  eq(p.batches.map((b) => b.anchor_mode).join(','), 'normal,normal,stand-in', 'accrual 2 rests on the stand-in anchor');
  eq(want().commitment, p.record.commitment, 'the browser\'s commitment equals the archived one');
});

test('proof: a changed statement, a range or class the archive disagrees with, or a wrong commitment is never a match', async () => {
  const rep = await run(proofFiles());
  const edited = JSON.parse(JSON.stringify(EXAMPLE.statement)); edited.note = (edited.note || '') + '.';
  const p1 = R3.proveStatement(rep, C.prepare(edited));
  eq(p1.state, 'pending', 'an edited statement has another fingerprint, which the archive does not hold'); eq(codes(p1), 'not-archived', 'codes');
  const w = want();
  eq(codes(R3.proveStatement(rep, { ...w, end_wh: 411999 })), 'range', 'range');
  eq(codes(R3.proveStatement(rep, { ...w, class: 1 })), 'class', 'class');
  eq(codes(R3.proveStatement(rep, { ...w, commitment: sha('x') })), 'commitment', 'commitment');
  eq(codes(R3.proveStatement(rep, { ...w, commitment: '' })), 'commitment', 'a missing commitment is not a match');
  eq(R3.proveStatement(rep, { ...w, site_id: sha('another site') }).state, 'other-site', 'a site the config does not list');
});

test('proof: a batch whose anchor differs, or an anchor with the wrong signers, breaks the proof and names the batch', async () => {
  const p1 = R3.proveStatement(await run(proofFiles({ defects: ['accrual-anchor-mismatch'] })), want());
  eq(p1.state, 'broken', 'mismatch state'); eq(codes(p1), 'anchor-differs:2 lines', 'mismatch codes'); eq(p1.lines.join(), 'anchors', 'line');
  const p2 = R3.proveStatement(await run(proofFiles({ defects: ['anchor-one-key'] })), want());
  eq(p2.state, 'broken', 'signers state'); eq(codes(p2), 'anchor-signers:1 lines', 'signers codes');
});

test('proof: not archived yet is pending; a range past what was accrued is broken', async () => {
  const p1 = R3.proveStatement(await run(proofFiles({ closes: [] })), want());
  eq(p1.state, 'pending', 'no record yet'); eq(codes(p1), 'not-archived', 'codes'); eq(p1.batches.length, 3, 'the batches are still listed');
  const short = { totals: [120000400n, 255500000n, 400000000n, 498765432n] };   // accrual 2 reaches 400,000 Wh only
  const p2 = R3.proveStatement(await run(proofFiles(short)), want());
  eq(p2.state, 'broken', 'past accrued'); eq(codes(p2), 'uncovered lines', 'codes'); eq(p2.lines.join(), 'ranges', 'the ranges line is broken too');
  eq(p2.covered_wh, 400000n, 'accrual 3 would cover the rest, but it was archived after the statement, so it cannot back it');
});

/* == simulated sites: no anchors, a published batch file per accrual == */
const simFiles = (o) => F.asFiles(F.scenario({ simulated: true, ...(o || {}) }));
const batchRels = (files) => Object.keys(files).filter((k) => k.startsWith('batches/'));
const simNotes = (rep) => rep.checks.find((c) => c.id === 'simulated').notes.join(' | ');

test('a simulated site (level 0, no anchors) reconciles from its published batch files', async () => {
  const files = simFiles(), rep = await run(files);
  eq(rep.verdict, 'RECONCILED', 'verdict (' + notOk(rep) + ')'); eq(notOk(rep), '', 'every line ok');
  eq(rep.checks.length, 12, 'twelve lines'); eq(rep.checks[6].id, 'simulated', 'the simulated line follows the anchors line');
  const s = rep.sites[0];
  eq(s.simulated, true, 'simulated site'); eq(s.anchors, 0, 'no anchors read'); eq(s.waiting, 0, 'nothing waiting'); eq(s.accruals.length, 6, 'accruals');
  assert(s.accruals.every((x) => x.sim_ok && x.batch_url === 'mem://x/batches/' + x.batch_hash + '.json'), 'every accrual has its file, at its hash');
  eq(batchRels(files).length, 6, 'six files'); eq(s.accrued_wh, 7777n, 'accrued'); eq(s.closed_wh, 6000n, 'in statements');
  eq(JSON.parse(files['horizon.json']).anchors && Object.keys(JSON.parse(files['horizon.json']).anchors).length, 0, 'the snapshot holds no anchors');
});

test('a simulated batch file that is missing, changed, or says another site, seq, total, class or format is BROKEN on that line alone', async () => {
  const cases = [
    ['missing', (f) => { delete f[batchRels(f)[2]]; }, null, /accrual 2: batch file [0-9a-f]{12}….json is not published/],
    ['one byte changed', (f) => { const k = batchRels(f)[1]; f[k] = f[k].replace('"seq":1', '"seq": 1'); }, null, /accrual 1: [0-9a-f]{12}….json hashes to/],
    ['another total', null, (i, d) => (i === 2 ? { ...d, cumulative_mwh: '3999998' } : d), /accrual 2: .*says total "3999998" mWh, the accrual says 3999999/],
    ['a number for the total', null, (i, d) => (i === 0 ? { ...d, cumulative_mwh: 1234567 } : d), /accrual 0: .*says total 1234567 mWh/],
    ['another seq', null, (i, d) => (i === 3 ? { ...d, seq: 4 } : d), /accrual 3: .*says seq 4, the accrual is seq 3/],
    ['another site', null, (i, d) => (i === 0 ? { ...d, site: 'another-site' } : d), /accrual 0: .*is for site "another-site"/],
    ['another site id', null, (i, d) => (i === 0 ? { ...d, site_id: sha('x') } : d), /accrual 0: .*is for site/],
    ['measured data', null, (i, d) => (i === 5 ? { ...d, data_class: 'measured' } : d), /accrual 5: .*data_class "measured", not "simulated"/],
    ['another format', null, (i, d) => (i === 4 ? { ...d, format: 'qwatt-batch/v9' } : d), /accrual 4: .*is not qwatt-simulated-batch\/v1/],
    ['no site', null, (i, d) => { if (i !== 1) return d; const { site, ...rest } = d; return rest; }, /accrual 1: .*names no site/],
  ];
  for (const [what, edit, batchEdit, re] of cases) {
    const files = simFiles(batchEdit ? { batchEdit } : {});
    if (edit) edit(files);
    const rep = await run(files);
    eq(rep.verdict, 'BROKEN', what); eq(notOk(rep), 'simulated:broken', what + ': only the simulated line');
    assert(re.test(simNotes(rep)), what + ': ' + simNotes(rep));
  }
  const fine = [
    ['the site by its id', (i, d) => { const { site, ...rest } = d; return { ...rest, site_id: rep0.sites[0].id }; }],
    ['seq as a decimal string', (i, d) => ({ ...d, seq: String(d.seq) })],
    ['more fields', (i, d) => ({ ...d, period: '2026-12-16' })],
  ];
  const rep0 = await run(simFiles());
  for (const [what, batchEdit] of fine) { const rep = await run(simFiles({ batchEdit })); eq(rep.verdict, 'RECONCILED', what + ' (' + simNotes(rep) + ')'); }
});

test('a site is backed by anchors or, at level 0 only, by simulated batch files, never both or neither', async () => {
  const base = JSON.parse(simFiles()['config.json']), an = JSON.parse(filesOf()['config.json']).sites[0].anchors, id = base.sites[0].id;
  const bad = [
    [[{ id, level: 1, simulated: { batches: 'batches/' } }], /level must be 0/],
    [[{ id, level: 0, simulated: { batches: 'batches/' }, anchors: an }], /both anchors and simulated/],
    [[{ id, level: 0, simulated: {} }], /simulated needs batches/],
    [[{ id, level: 2 }], /anchors needs account/],
    [[{ id, level: 0, simulated: { batches: 'batches/' } }, { id, level: 0, anchors: an }], /repeats site/],
  ];
  for (const [sites, re] of bad) {
    const files = simFiles(); files['config.json'] = JSON.stringify({ ...base, sites });
    let msg = ''; try { await run(files); } catch (e) { msg = e.message; }
    assert(re.test(msg), `${JSON.stringify(sites).slice(0, 80)} → ${msg || 'no error'}`);
  }
  eq(R3.checkConfig({ ...base, sites: [{ id, level: 0, anchors: an }] }).length, 0, 'a level-0 site with anchors (relay-anchored simulated input) is still fine');
});

test('a simulated site next to an anchored one: each is checked its own way', async () => {
  const files = simFiles(), c = JSON.parse(files['config.json']);
  c.sites.push({ id: sha('a second, anchored site'), level: 1, anchors: JSON.parse(filesOf()['config.json']).sites[0].anchors });
  files['config.json'] = JSON.stringify(c);
  const snap = JSON.parse(files['horizon.json']); snap.anchors = JSON.parse(filesOf()['horizon.json']).anchors; files['horizon.json'] = JSON.stringify(snap);
  const rep = await run(files);
  eq(rep.sites.length, 2, 'two sites'); eq(rep.sites[0].simulated, true, 'first simulated'); eq(rep.sites[1].simulated, false, 'second anchored');
  eq(rep.sites[1].accruals.length, 0, 'the anchored site has no accrual'); eq(rep.sites[1].waiting, 6, 'its six anchors wait');
  eq(notOk(rep), 'anchors:pending', 'the simulated site is fine; the anchored one waits for its accruals');
});

test('proof on a simulated site: the range comes from published simulated batch files; a missing or different file names the batch', async () => {
  const rep = await run(proofFiles({ simulated: true }));
  eq(rep.verdict, 'RECONCILED', 'verdict (' + notOk(rep) + ')');
  const p = R3.proveStatement(rep, want());
  eq(p.state, 'ok', 'state (' + codes(p) + ')'); eq(p.simulated, true, 'simulated');
  eq(p.batches.map((b) => b.seq).join(','), '0,1,2', 'covering accruals'); eq(p.covered_wh, 412000n, 'covered');
  assert(p.batches.every((b) => b.sim_ok && /\/batches\/[0-9a-f]{64}\.json$/.test(b.batch_url) && !b.anchor_tx), 'files, no anchors');
  const files = proofFiles({ simulated: true });
  delete files['batches/' + p.batches[1].batch_hash + '.json'];
  const p1 = R3.proveStatement(await run(files), want());
  eq(p1.state, 'broken', 'missing'); eq(codes(p1), 'no-file:1 lines', 'missing codes'); eq(p1.lines.join(), 'simulated', 'line');
  const p2 = R3.proveStatement(await run(proofFiles({ simulated: true, batchEdit: (i, d) => (i === 2 ? { ...d, cumulative_mwh: '1' } : d) })), want());
  eq(codes(p2), 'file-differs:2 lines', 'different file');
  const p3 = R3.proveStatement(await run(proofFiles()), want());
  eq(p3.simulated, false, 'the anchored proof set is not simulated'); eq(p3.state, 'ok', 'and still proves');
});

(async () => {
  for (const t of tests) {
    try { await t.fn(); passed++; console.log('PASS  ' + t.name); } catch (e) { failed++; console.log('FAIL  ' + t.name + '\n      ' + (e.stack || e.message).split('\n').slice(0, 4).join('\n      ')); }
  }
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
