#!/usr/bin/env node
/**
 * QWATT — protocol/statements.js against the qwatt-soroban vectors (protocol/conformance/statements-v1.json),
 * in Node and through the browser shim (the pure-JavaScript SHA-256 that assets/qwatt-protocol.js uses).
 *   node protocol/statements.test.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const Module = require('module');

const ROOT = path.resolve(__dirname, '..');
const V = JSON.parse(fs.readFileSync(path.join(__dirname, 'conformance', 'statements-v1.json'), 'utf8'));
let pass = 0, fail = 0;
function t(name, fn) {
  try { fn(); pass++; console.log('  ✓ ' + name); } catch (e) { fail++; console.log('  ✗ ' + name + '\n      ' + e.message); }
}
function eq(a, b, m) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error((m || 'not equal') + ': ' + JSON.stringify(a) + ' !== ' + JSON.stringify(b)); }
function throws(fn, re) { try { fn(); } catch (e) { if (re.test(e.message)) return; throw new Error('wrong error: ' + e.message); } throw new Error('did not throw ' + re); }

/* The same file loaded with the browser shim's crypto and Buffer in place of Node's. */
function loadWithShim() {
  const shim = require(path.join(ROOT, 'protocol/browser-shim.js'));
  const file = path.join(ROOT, 'protocol/statements.js');
  const src = fs.readFileSync(file, 'utf8');
  const m = new Module(file);
  const req = (id) => { if (id === 'crypto') return shim.hash; throw new Error('not bundled: ' + id); };
  new Function('module', 'exports', 'require', 'Buffer', src)(m, m.exports, req, shim.Buffer);
  return m.exports;
}

for (const [label, S] of [['node', require('./statements.js')], ['browser shim', loadWithShim()]]) {
  console.log(label);
  t('statement hashes and retire arguments equal qwatt-soroban', () => {
    for (const [k, v] of Object.entries(V.statements)) {
      eq(S.statementHash(v.statement), v.hash, k);
      eq(S.retireArgs(v.statement), v.retire, k + ' retire');
    }
  });
  t('every allocation row verifies against the published root, and only its own row does', () => {
    const root = V.statements.allocation.statement.rows.root;
    for (const r of V.allocation_rows) {
      eq(S.rowCommitment(r.row, r.salt), r.commitment);
      if (!S.verifyRow(r.row, r.salt, r.proof, root)) throw new Error(r.row.unit + ' does not verify');
      if (S.verifyRow({ unit: r.row.unit, wh: r.row.wh + 1 }, r.salt, r.proof, root)) throw new Error(r.row.unit + ': a changed wh verified');
    }
    const a = V.allocation_rows[0], b = V.allocation_rows[1];
    if (S.verifyRow(a.row, a.salt, b.proof, root)) throw new Error('a row verified with another row\'s proof');
  });
  t('commitments at the edges of u128 equal the contract layout', () => {
    for (const c of V.commitments) eq(S.retireCommitment(c), c.commitment);
    throws(() => S.retireCommitment(Object.assign({}, V.commitments[0], { end_wh: '340282366920938463463374607431768211456' })), /128 bits/);
  });
  t('checkStatement refuses what statements v1 does not allow', () => {
    const base = () => JSON.parse(JSON.stringify(V.statements.allocation.statement));
    const cases = [
      [(s) => { s.price = 1; }, /fields must be/],
      [(s) => { s.rows.amount = 3; }, /rows:/],
      [(s) => { s.note = 'x'; s.note_price_clp = 1; }, /fields must be/],
      [(s) => { s.data_class = 'real'; }, /data_class/],
      [(s) => { s.disclaimer.en = 'A certificate.'; }, /disclaimer/],
      [(s) => { s.range.end_wh = 0.5; }, /range/],
    ];
    for (const [f, re] of cases) { const s = base(); f(s); throws(() => S.checkStatement(s), re); }
  });
  t('the disclaimer goes by data class: the two texts equal qwatt-soroban, each vector carries its own', () => {
    eq(Object.keys(V.disclaimers).sort(), ['live', 'simulated'], 'classes in the vectors');
    eq(S.DISCLAIMERS, V.disclaimers, 'texts');
    const seen = {};
    for (const [k, v] of Object.entries(V.statements)) { eq(v.statement.disclaimer, V.disclaimers[v.statement.data_class], k); seen[v.statement.data_class] = true; }
    eq(Object.keys(seen).sort(), ['live', 'simulated'], 'the vectors hold both classes');
  });
  t('checkStatement refuses the other class\'s disclaimer, both ways, with its own message', () => {
    const sim = () => JSON.parse(JSON.stringify(V.statements.allocation.statement));
    const live = () => JSON.parse(JSON.stringify(V.statements.live_self_generation.statement));
    const msg = (s) => { try { S.checkStatement(s); return 'accepted'; } catch (e) { return e.message; } };
    const a = sim(); a.disclaimer = Object.assign({}, V.disclaimers.live);
    eq(msg(a), 'disclaimer: the live text on a simulated statement (the disclaimer must match data_class)', 'live text, simulated class');
    const b = live(); b.disclaimer = Object.assign({}, V.disclaimers.simulated);
    eq(msg(b), 'disclaimer: the simulated text on a live statement (the disclaimer must match data_class)', 'simulated text, live class');
    const c = sim(); c.data_class = 'live';
    eq(msg(c), 'disclaimer: the simulated text on a live statement (the disclaimer must match data_class)', 'class changed, text kept');
    const old = 'disclaimer must be the bilingual statements v1 disclaimer, unchanged';
    const m = sim(); m.disclaimer = { es: V.disclaimers.live.es, en: V.disclaimers.simulated.en };
    eq(msg(m), old, 'es of one class, en of the other');
    const x = live(); x.disclaimer = Object.assign({ note: 'x' }, V.disclaimers.live);
    eq(msg(x), old, 'a third key');
    const p = sim(); p.data_class = 'toString';
    eq(msg(p), 'data_class must be simulated or live', 'an inherited property is not a class');
    eq(S.retireArgs(live()).class, 1, 'the live vector passes with class 1');
    const r = V.statements.allocation.retire, rec = { site_id: r.site_id, class: r.class, start_wh: String(r.start_wh), end_wh: String(r.end_wh), commitment: r.commitment, ledger: 1 };
    eq(S.checkRecord(a, rec), { ok: false, reasons: ['statement: disclaimer: the live text on a simulated statement (the disclaimer must match data_class)'] }, 'checkRecord');
  });
  t('checkRecord: the record passes; each mismatch is named; an edited statement does not find it', () => {
    const v = V.statements.allocation, r = v.retire;
    const rec = { site_id: r.site_id, class: r.class, start_wh: String(r.start_wh), end_wh: String(r.end_wh), commitment: r.commitment, ledger: 1 };
    eq(S.checkRecord(v.statement, rec), { ok: true, reasons: [] });
    eq(S.checkRecord(v.statement, null).ok, false);
    if (!/class differs/.test(S.checkRecord(v.statement, Object.assign({}, rec, { class: 1 })).reasons.join())) throw new Error('class');
    if (!/commitment differs/.test(S.checkRecord(v.statement, Object.assign({}, rec, { commitment: '00'.repeat(32) })).reasons.join())) throw new Error('commitment');
    const edited = JSON.parse(JSON.stringify(v.statement)); edited.issued = '2026-12-31';
    eq(S.checkRecord(edited, rec).ok, false);
  });
}
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
