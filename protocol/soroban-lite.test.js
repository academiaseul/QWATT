#!/usr/bin/env node
/**
 * QWATT — protocol/soroban-lite.js against @stellar/stellar-sdk vectors (protocol/conformance/soroban-lite-v1.json),
 * in Node and through the browser shim.   node protocol/soroban-lite.test.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const Module = require('module');

const ROOT = path.resolve(__dirname, '..');
const V = JSON.parse(fs.readFileSync(path.join(__dirname, 'conformance', 'soroban-lite-v1.json'), 'utf8'));
let pass = 0, fail = 0;
function t(name, fn) { try { fn(); pass++; console.log('  ✓ ' + name); } catch (e) { fail++; console.log('  ✗ ' + name + '\n      ' + e.message); } }
function eq(a, b, m) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error((m || 'not equal') + ': ' + JSON.stringify(a) + ' !== ' + JSON.stringify(b)); }
function has(list, re, m) { if (!list.some((x) => re.test(x))) throw new Error((m || '') + ' expected a reason matching ' + re + ', got ' + JSON.stringify(list)); }

function loadWithShim() {
  const shim = require(path.join(ROOT, 'protocol/browser-shim.js'));
  const file = path.join(ROOT, 'protocol/soroban-lite.js');
  const m = new Module(file);
  const req = (id) => { if (id === 'crypto') return shim.hash; throw new Error('not bundled: ' + id); };
  new Function('module', 'exports', 'require', 'Buffer', fs.readFileSync(file, 'utf8'))(m, m.exports, req, shim.Buffer);
  return m.exports;
}

for (const [label, L] of [['node', require('./soroban-lite.js')], ['browser shim', loadWithShim()]]) {
  console.log(label);
  const want = { contract: V.contract, responsible: V.responsible, passphrase: V.passphrase, args: V.args };
  t('strkey: G and C keys decode and encode as the SDK does; a changed character fails the checksum', () => {
    for (const s of V.strkeys) { eq(L.strkeyDecode(s.key).toString('hex'), s.hex, s.key); eq(L.strkeyEncode(s.key[0], Buffer.from(s.hex, 'hex')), s.key); }
    const k = V.responsible, bad = k.slice(0, 10) + (k[10] === 'A' ? 'B' : 'A') + k.slice(11);
    let threw = false; try { L.strkeyDecode(bad); } catch (e) { threw = /checksum/.test(e.message); }
    if (!threw) throw new Error('a mistyped key was accepted');
  });
  t('viewTx is byte for byte the SDK envelope for statement(bytes32)', () => {
    eq(L.viewTx(V.view.source, V.contract, 'statement', [L.scBytes(V.args.statement_hash)], 0), V.view.xdr);
  });
  t('decodeScVal: a StatementRecord map, void, bytes32 and the largest u128', () => {
    eq(L.decodeScVal(V.scval.record.xdr), V.scval.record.native);
    eq(L.decodeScVal(V.scval.void), null);
    eq(L.decodeScVal(V.scval.bytes32.xdr), V.scval.bytes32.hex);
    eq(L.decodeScVal(V.scval.u128_max.xdr), V.scval.u128_max.value);
  });
  t('inspectRetire accepts the right transaction and gives the SDK transaction hash', () => {
    const r = L.inspectRetire(V.retire.unsigned, want);
    eq(r.reasons, []); eq(r.ok, true); eq(r.hash, V.retire.tx_hash); eq(r.fee, 1312345, 'total fee: inclusion 700,000 + resource 612,345');
  });
  t('inspectRetire names each wrong transaction', () => {
    const cases = [['wrong_source', /source account/], ['wrong_contract', /calls contract/], ['wrong_range', /arguments/],
      ['address_credentials', /another account/], ['two_ops', /exactly one/], ['signed', /already signed/]];
    for (const [k, re] of cases) { const r = L.inspectRetire(V.retire[k], want); eq(r.ok, false, k); has(r.reasons, re, k); }
    eq(L.inspectRetire('not base64 xdr', want).ok, false);
    eq(L.inspectRetire(V.retire.unsigned, Object.assign({}, want, { args: Object.assign({}, V.args, { start_wh: '412001' }) })).ok, false, 'start_wh');
  });
  t('checkSigned: same transaction signed by the responsible key only', () => {
    eq(L.checkSigned(V.retire.unsigned, V.retire.signed, V.responsible), { ok: true, reasons: [] });
    has(L.checkSigned(V.retire.unsigned, V.retire.signed_by_other, V.responsible).reasons, /not from the responsible/);
    has(L.checkSigned(V.retire.unsigned, V.retire.wrong_range, V.responsible).reasons, /different transaction/);
  });
}
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
