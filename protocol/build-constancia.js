#!/usr/bin/env node
/**
 * QWATT — browser build for constancia.html (statements v1 and the SDK-free Soroban reader)
 * ---------------------------------------------------------------------------
 *   node protocol/build-constancia.js            write assets/qwatt-constancia.js
 *   node protocol/build-constancia.js --check    exit 1 if the committed file differs from a fresh build
 *                                                or the bundle disagrees with the pinned vectors (CI)
 *
 * Embeds protocol/statements.js and protocol/soroban-lite.js byte for byte, with the same synchronous
 * SHA-256 and minimal Buffer as assets/qwatt-protocol.js (protocol/browser-shim.js). Kept apart from that
 * bundle so verificacion.html stays within its page budget, and constancia.html loads no gate engine.
 * The page sees one global, QWATT_CONSTANCIA. After building, the bundle is loaded in a bare context
 * (no require, Buffer or crypto) and must reproduce protocol/conformance/statements-v1.json and
 * soroban-lite-v1.json (made in qwatt-soroban with the Stellar JavaScript SDK).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const nodeHash = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const OUT = 'assets/qwatt-constancia.js';
const SHIM = 'protocol/browser-shim.js';
const SOURCES = ['protocol/statements.js', 'protocol/soroban-lite.js'];
const BUDGET = 40 * 1024;
const readLF = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const sha = (s) => nodeHash.createHash('sha256').update(s, 'utf8').digest('hex');

function build() {
  const shim = readLF(SHIM);
  const src = SOURCES.map((p) => ({ path: p, text: readLF(p) }));
  for (const s of src) {
    for (const m of s.text.matchAll(/\brequire\(\s*['"]([^'"]+)['"]\s*\)/g)) if (m[1] !== 'crypto') throw new Error(`${s.path}: require('${m[1]}') is not provided`);
    for (const m of s.text.matchAll(/\bBuffer\.(\w+)/g)) if (!['from', 'alloc', 'isBuffer'].includes(m[1])) throw new Error(`${s.path}: Buffer.${m[1]} is not provided by the shim`);
  }
  const width = Math.max(...SOURCES.map((p) => p.length), SHIM.length) + 2;
  return [
    '/* GENERATED FILE — do not edit by hand. Generator: protocol/build-constancia.js',
    ' * Statements v1 and the SDK-free Soroban reader for constancia.html, embedded byte for byte.',
    ' * Sources (SHA-256 of the file bytes, LF line endings as stored in git):',
    ...src.map((s) => ' *   ' + s.path.padEnd(width) + sha(s.text)),
    ' *   ' + SHIM.padEnd(width) + sha(shim) + '  (the shim)',
    ' * CI: node protocol/build-constancia.js --check',
    ' */',
    '(function (root) {',
    '  \'use strict\';',
    '  var SHIM = (function () {',
    '    var module = { exports: {} };',
    shim.replace(/\n+$/, ''),
    '    return module.exports;',
    '  })();',
    '  function load(fn) { var module = { exports: {} }; fn(module, module.exports, function (id) { if (id === \'crypto\') return SHIM.hash; throw new Error(\'not bundled: \' + id); }, SHIM.Buffer); return module.exports; }',
    ...src.map((s, i) => '  var M' + i + ' = load(function (module, exports, require, Buffer) {\n/* ──── ' + s.path + ' (verbatim) ──── */\n' + s.text.replace(/\n*$/, '\n') + '  });'),
    '  var api = {',
    '    prepare: M0.retireArgs, check: M0.checkStatement, recordOk: M0.checkRecord, statementHash: M0.statementHash, verifyRow: M0.verifyRow,',
    '    inspect: M1.inspectRetire, signedOk: M1.checkSigned, viewTx: M1.viewTx, scBytes: M1.scBytes, decodeScVal: M1.decodeScVal, txHash: M1.txHash,',
    '    sources: ' + JSON.stringify(src.map((s) => ({ path: s.path, sha256: sha(s.text) }))),
    '  };',
    '  if (typeof module === \'object\' && module.exports) module.exports = api; else root.QWATT_CONSTANCIA = api;',
    '}(typeof self !== \'undefined\' ? self : this));',
    '',
  ].join('\n');
}

/** Load the bundle with nothing but the language, and hold it to the pinned vectors. */
function smoke(text) {
  const ctx = vm.createContext({ TextEncoder });
  ctx.self = ctx;
  vm.runInContext(text, ctx, { filename: OUT });
  const K = ctx.QWATT_CONSTANCIA;
  if (!K) throw new Error('the bundle defines no QWATT_CONSTANCIA');
  for (const g of ['require', 'Buffer', 'process']) if (ctx[g] !== undefined) throw new Error(g + ' leaked into the context');
  const S = JSON.parse(readLF('protocol/conformance/statements-v1.json'));
  const V = JSON.parse(readLF('protocol/conformance/soroban-lite-v1.json'));
  const eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(m + ': ' + JSON.stringify(a) + ' !== ' + JSON.stringify(b)); };
  for (const [k, v] of Object.entries(S.statements)) eq(JSON.parse(JSON.stringify(K.prepare(JSON.parse(JSON.stringify(v.statement))))), v.retire, k);
  for (const r of S.allocation_rows) if (!K.verifyRow(r.row, r.salt, r.proof, S.statements.allocation.statement.rows.root)) throw new Error(r.row.unit + ' row proof');
  eq(K.viewTx(V.view.source, V.contract, 'statement', [K.scBytes(V.args.statement_hash)], 0), V.view.xdr, 'viewTx');
  eq(JSON.parse(JSON.stringify(K.decodeScVal(V.scval.record.xdr))), V.scval.record.native, 'record');
  const want = { contract: V.contract, responsible: V.responsible, passphrase: V.passphrase, args: V.args };
  const r = K.inspect(V.retire.unsigned, want);
  if (!r.ok || r.hash !== V.retire.tx_hash) throw new Error('inspect: ' + JSON.stringify(r));
  if (K.inspect(V.retire.wrong_range, want).ok) throw new Error('inspect accepted a wrong range');
  if (!K.signedOk(V.retire.unsigned, V.retire.signed, V.responsible).ok) throw new Error('signedOk');
  if (K.signedOk(V.retire.unsigned, V.retire.signed_by_other, V.responsible).ok) throw new Error('signedOk accepted another key');
}

function main() {
  const text = build();
  const size = Buffer.byteLength(text);
  if (size > BUDGET) throw new Error(`${OUT} is ${size} bytes, over its ${BUDGET}-byte budget`);
  smoke(text);
  if (process.argv.includes('--check')) {
    const have = fs.existsSync(path.join(ROOT, OUT)) ? readLF(OUT) : '';
    if (have !== text) { console.error(`build-constancia --check: ${OUT} differs from a fresh build: run node protocol/build-constancia.js`); process.exit(1); }
    console.log(`build-constancia --check: ${OUT} equals a fresh build (${size} bytes); bundle matches the statements and soroban-lite vectors`);
  } else {
    fs.writeFileSync(path.join(ROOT, OUT), text);
    console.log(`build-constancia: wrote ${OUT} (${size} bytes); bundle matches the statements and soroban-lite vectors`);
  }
}

if (require.main === module) { try { main(); } catch (e) { console.error('build-constancia: ' + e.message); process.exit(1); } }
module.exports = { build, smoke, SOURCES, OUT };
