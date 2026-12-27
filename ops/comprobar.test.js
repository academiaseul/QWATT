'use strict';
/**
 * comprobar.html (the proof page): the example files it loads, and the three checks it runs, with the
 * same bundle the page uses (assets/qwatt-constancia.js).
 *   - evidence/demo/comprobar/ holds the "allocation" statement and the apt-1 row from
 *     protocol/conformance/statements-v1.json, unchanged
 *   - the fingerprint, the disclaimer of the statement's data class, the row path to the published root,
 *     and the record comparison
 * Run: node ops/comprobar.test.js
 */
const fs = require('fs');
const path = require('path');
const C = require('../assets/qwatt-constancia.js');

const ROOT = path.join(__dirname, '..');
const V = JSON.parse(fs.readFileSync(path.join(ROOT, 'protocol/conformance/statements-v1.json'), 'utf8'));
const demo = (n) => JSON.parse(fs.readFileSync(path.join(ROOT, 'evidence/demo/comprobar', n), 'utf8'));

let pass = 0, fail = 0;
function t(name, fn) {
  try { fn(); pass++; console.log('  ✓ ' + name); } catch (e) { fail++; console.log('  ✗ ' + name + ': ' + e.message); }
}
function eq(a, b, what) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error((what || 'value') + ': ' + JSON.stringify(a) + ' ≠ ' + JSON.stringify(b)); }

const file = demo('statement.json'), mine = demo('row-apt-1.json');
const vec = V.statements.allocation;
const args = C.prepare(file.statement);
const recordFor = (a, over) => Object.assign({ site_id: a.site_id, class: a['class'], start_wh: String(a.start_wh), end_wh: String(a.end_wh), commitment: a.commitment, ledger: 123 }, over || {});

console.log('comprobar.html (proof page)');
t('the example statement is the conformance vector, unchanged', () => { eq(file.statement, vec.statement, 'statement'); eq(file.statement_hash, vec.hash, 'declared hash'); });
t('the example row is the apt-1 vector row, unchanged', () => { const r = V.allocation_rows[0]; eq({ row: mine.row, salt: mine.salt, proof: mine.proof }, { row: r.row, salt: r.salt, proof: r.proof }); });
t('the fingerprint recomputed in the browser bundle equals the vector', () => { eq(args.statement_hash, vec.hash); eq(args.commitment, vec.retire.commitment, 'commitment'); });
t('one changed character changes the fingerprint', () => {
  const s = JSON.parse(JSON.stringify(file.statement)); s.range.end_wh += 1;
  if (C.prepare(s).statement_hash === vec.hash) throw new Error('same fingerprint after a change');
});
t('the example carries the simulated disclaimer; the bundle refuses the live text on it', () => {
  eq(file.statement.data_class, 'simulated', 'data class');
  eq(file.statement.disclaimer, V.disclaimers.simulated, 'disclaimer');
  const s = JSON.parse(JSON.stringify(file.statement)); s.disclaimer = Object.assign({}, V.disclaimers.live);
  let m = 'accepted'; try { C.prepare(s); } catch (e) { m = e.message; }
  eq(m, 'disclaimer: the live text on a simulated statement (the disclaimer must match data_class)', 'refusal');
});
t('every vector row reaches the published root', () => {
  V.allocation_rows.forEach((r, i) => { if (!C.verifyRow(r.row, r.salt, r.proof, vec.statement.rows.root)) throw new Error('row ' + i); });
});
t('a row with other watt-hours, another salt or a cut path does not', () => {
  const root = vec.statement.rows.root;
  if (C.verifyRow(Object.assign({}, mine.row, { wh: mine.row.wh + 1 }), mine.salt, mine.proof, root)) throw new Error('changed wh accepted');
  if (C.verifyRow(mine.row, mine.salt.replace(/^./, (c) => (c === '0' ? '1' : '0')), mine.proof, root)) throw new Error('changed salt accepted');
  if (C.verifyRow(mine.row, mine.salt, mine.proof.slice(1), root)) throw new Error('cut path accepted');
  if (C.verifyRow(mine.row, mine.salt, mine.proof, V.statements.billing_check.statement.rows.root)) throw new Error('another statement\'s root accepted');
});
t('a record equal to the statement matches', () => { const r = C.recordOk(file.statement, recordFor(args)); if (!r.ok) throw new Error(r.reasons.join('; ')); });
t('no record, another range, another class or another commitment do not', () => {
  const cases = [[null, 'no record'], [recordFor(args, { end_wh: '411999' }), 'range differs'], [recordFor(args, { class: 1 }), 'class differs'], [recordFor(args, { commitment: '00'.repeat(32) }), 'commitment differs']];
  cases.forEach(([rec, want]) => { const r = C.recordOk(file.statement, rec); if (r.ok || !r.reasons.join(' ').includes(want === 'no record' ? 'no record' : want)) throw new Error(want + ': ' + JSON.stringify(r)); });
});

/* the public list of recorded statements (section «Constancias publicadas») */
const S = require('../relay/node_modules/@stellar/stellar-sdk');
const at = (p) => path.join(ROOT, p);
const json = (p) => JSON.parse(fs.readFileSync(at(p), 'utf8'));
const LIST = json('evidence/testnet/statements.json'), REC = json('evidence/testnet/contract.json');
t('the public list is on the published contract and holds every published flow, once', () => {
  eq([LIST.format, LIST.network, LIST.contract], ['qwatt-statements/v1', 'testnet', REC.contract], 'header');
  eq(LIST.statements.map((x) => x.file).sort(), fs.readdirSync(at('evidence/testnet/flows')).sort().map((f) => `/evidence/testnet/flows/${f}/statement.json`), 'files');
  eq(new Set(LIST.statements.map((x) => x.id)).size, LIST.statements.length, 'ids');
});
t('each listed statement: valid, its declared fingerprint, and the transaction that was prepared for it', () => {
  for (const x of LIST.statements) {
    const f = json(x.file), dir = path.dirname(x.file), a = C.prepare(f.statement);
    eq(a.statement_hash, f.statement_hash, x.id + ' fingerprint'); eq(f.statement.data_class, 'simulated', x.id + ' data class');
    const tx = S.TransactionBuilder.fromXDR(fs.readFileSync(at(dir + '/retire.xdr'), 'utf8').trim(), REC.network_passphrase), hash = Buffer.from(tx.hash()).toString('hex');
    eq([x.tx_hash, json(dir + '/retire.manifest.json').tx_hash], [hash, hash], x.id + ' transaction');
    const row = fs.readFileSync(at('docs/I2-DELIVERABLE-2-EVIDENCE.md'), 'utf8').split('\n').find((l) => l.startsWith('| **Statement ' + x.id + ' recorded**'));
    const day = Number(x.recorded_at.slice(8, 10)) + ' Dec ' + x.recorded_at.slice(11, 19);
    if (!row || !row.includes(x.tx_hash) || !row.includes('| ' + x.ledger + ' |') || !row.includes(day)) throw new Error(x.id + ': ledger or date differ from the evidence page');
  }
});
t('each listed statement\'s site is in the published configuration, and one published batch file covers its range', () => {
  const cfg = json(REC.reconcile_config), files = fs.readdirSync(at('evidence/testnet/reconcile-v3/batches')).map((f) => json('evidence/testnet/reconcile-v3/batches/' + f));
  for (const x of LIST.statements) {
    const f = json(x.file), s = cfg.sites.find((y) => y.id === f.statement.site_id);
    if (!s || !s.simulated) throw new Error(x.id + ': site not in the configuration as simulated');
    const b = files.filter((y) => y.site === f.site);
    eq(b.map((y) => String(BigInt(y.cumulative_mwh) / 1000n)), [String(f.statement.range.end_wh)], x.id + ' batch total');
  }
});
t('the page has the list, its data file, and the checks the button runs', () => {
  const html = fs.readFileSync(at('comprobar.html'), 'utf8'), js = fs.readFileSync(at('assets/pages/comprobar.js'), 'utf8');
  for (const id of ['qpList', 'qpStmt', 'qpContract', 'qpConfig', 'qpLocal', 'qpRecordOut', 'qpBatchesOut']) if (!html.includes(`id="${id}"`)) throw new Error('#' + id);
  if (!html.includes('href="/evidence/testnet/statements.json"') || !js.includes("LIST = '/evidence/testnet/statements.json'")) throw new Error('data file');
});
t('every figure is written for each language, and nothing unread is shown as a mismatch', () => {
  const js = fs.readFileSync(at('assets/pages/comprobar.js'), 'utf8');
  if (!/function wh\(n\) \{ return function \(lg\)/.test(js)) throw new Error('wh() must give one text per language');
  for (const k of ['cUnread', 'noEngine', 'rpcErr', 'bErr', 'bLimited', 'bNoArchWhy']) { if (new RegExp('row\\(false, T\\.' + k + '\\b').test(js) || !new RegExp('row\\(null, T\\.' + k + '\\b').test(js)) throw new Error(k + ' must be a wait, not a cross'); }
});

/* step 3: the anchored batches behind the range, read from the example's demonstration archive on disk
   exactly as the page reads it (same engine, same files, same order) */
async function batches() {
  const R3 = require('../assets/qwatt-reconcile3.js');
  const js = fs.readFileSync(path.join(ROOT, 'assets/pages/comprobar.js'), 'utf8');
  const html = fs.readFileSync(path.join(ROOT, 'comprobar.html'), 'utf8');
  const cfgUrl = /EXAMPLE_CONFIG = '([^']+)'/.exec(js)[1];
  const getText = async (url) => { const f = path.join(ROOT, new URL(url).pathname); return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null; };
  const rep = await R3.reconcile(await R3.load('http://site' + cfgUrl, { getText }));
  const p = R3.proveStatement(rep, args);
  const scripts = [...html.matchAll(/<script defer src="([^"]+)"/g)].map((m) => m[1]);
  return { rep, p, scripts };
}
batches().then(({ rep, p, scripts }) => {
  t('the page loads the v3 engine and its three dependencies before its own script', () => {
    const at = (s) => scripts.indexOf(s);
    ['/assets/qwatt-pin.js', '/assets/qwatt-reconcile.js', '/assets/qwatt-reconcile3-names.js', '/assets/qwatt-reconcile3.js'].forEach((s) => {
      if (at(s) < 0 || at(s) > at('/assets/pages/comprobar.js')) throw new Error(s);
    });
  });
  t('the example\'s demonstration archive is marked demo and reconciles', () => { eq(rep.demo, true, 'demo'); eq(rep.verdict, 'RECONCILED', 'verdict'); });
  t('the example statement\'s range comes from accruals 0–2, each matching its anchor', () => {
    eq(p.state, 'ok', 'state ' + JSON.stringify(p.problems));
    eq(p.batches.map((b) => Number(b.seq)), [0, 1, 2], 'batches');
    eq(String(p.covered_wh), String(args.end_wh - args.start_wh), 'covered');
    eq(p.record.commitment, args.commitment, 'the archived commitment is the one the browser recomputes');
  });
  console.log('\ncomprobar: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
}).catch((e) => { console.log('  ✗ step 3 could not run: ' + e.message); process.exit(1); });
