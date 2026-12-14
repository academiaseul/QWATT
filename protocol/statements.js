'use strict';
/**
 * QWATT — statements v1, the documents a retirement points to (browser and Node)
 * ---------------------------------------------------------------------------
 * The same rules as qwatt-soroban statements/statements.mjs and statements/retire.mjs,
 * written for the browser build (protocol/build-constancia.js embeds this file byte for
 * byte into assets/qwatt-constancia.js). It only checks and hashes:
 * building a statement from private rows stays off the site.
 * protocol/conformance/statements-v1.json pins every hash to the qwatt-soroban output
 * and protocol/statements.test.js holds this file to it.
 *
 *   statement_hash  sha256("QWATT/statement/v1\0" ‖ canonical JSON)
 *   row commitment  sha256("QWATT/row/v1\0" ‖ salt ‖ canonical(row))
 *   Merkle node     sha256("QWATT/merkle/v1\0" ‖ left ‖ right); an unpaired node moves up unchanged
 *   commitment      sha256("QWATT/issuance/v1/retire\0" ‖ site_id ‖ class u32 BE ‖ start_wh u128 BE ‖
 *                          end_wh u128 BE ‖ statement_hash), as qwatt-issuance retire() returns it
 *   disclaimer      bilingual, by data class: measured energy (live) or simulated energy (simulated);
 *                   checkStatement refuses the other class's text
 * Never a price, an amount of money, a currency or a market field (Token Policy rule 3).
 */
const crypto = require('crypto');

const SCHEMA = 'qwatt.statement/v1';
const TYPES = ['allocation', 'billing_check', 'self_generation'];
/* The disclaimer depends on data_class (amended 14 Dec 2026, before any real use of v1): a statement about
   simulated data must not read as measured energy. checkStatement refuses the other class's text. */
const DISCLAIMERS = {
  simulated: {
    es: 'Registro de energía simulada en Stellar testnet; no es generación real. No es un certificado, un crédito ni un atributo ambiental, y no tiene precio.',
    en: 'A record of simulated energy on Stellar testnet, not real generation. It is not a certificate, a credit or an environmental attribute, and it has no price.'
  },
  live: {
    es: 'Registro de energía medida en Stellar testnet. No es un certificado, un crédito ni un atributo ambiental, y no tiene precio.',
    en: 'A record of measured energy on Stellar testnet. It is not a certificate, a credit or an environmental attribute, and it has no price.'
  }
};
const CLASS = { simulated: 0, live: 1 };
const TAG = { statement: 'QWATT/statement/v1\u0000', row: 'QWATT/row/v1\u0000', merkle: 'QWATT/merkle/v1\u0000', retire: 'QWATT/issuance/v1/retire\u0000' };
const HEX32 = /^[0-9a-f]{64}$/;
const FORBIDDEN_WORDS = ['price', 'prices', 'cost', 'costs', 'value', 'amount', 'currency', 'usd', 'clp', 'eur', 'fee', 'fees', 'tariff', 'pay', 'payment', 'sell', 'buy', 'trade', 'market', 'money'];

/* sha256 over a tag (ASCII) and parts: strings are UTF-8, everything else is bytes. */
function h(tag, parts) {
  const x = crypto.createHash('sha256');
  x.update(tag, 'utf8');
  for (let i = 0; i < parts.length; i++) x.update(parts[i]);
  return x.digest('hex');
}
const bytes = (hex) => Buffer.from(hex, 'hex');
const isWh = (n) => Number.isSafeInteger(n) && n >= 0;

/* a plain object from any realm (a page's JSON.parse, or a test harness's), never a class instance */
function isPlainObject(v) {
  if (typeof v !== 'object' || Object.prototype.toString.call(v) !== '[object Object]') return false;
  const p = Object.getPrototypeOf(v);
  return p === null || Object.getPrototypeOf(p) === null;
}

function canonical(v) {
  if (v === null || typeof v === 'boolean') return JSON.stringify(v);
  if (typeof v === 'number') {
    if (!Number.isSafeInteger(v)) throw new Error('canonical: ' + v + ' is not a safe integer (no floats in a statement)');
    return String(v);
  }
  if (typeof v === 'string') return JSON.stringify(v.normalize('NFC'));
  if (Array.isArray(v)) return '[' + v.map(canonical).join(',') + ']';
  if (isPlainObject(v)) {
    return '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canonical(v[k])).join(',') + '}';
  }
  throw new Error('canonical: unsupported value ' + typeof v);
}

const statementHash = (s) => h(TAG.statement, [canonical(s)]);

function rowCommitment(row, salt) {
  if (!HEX32.test(salt)) throw new Error('salt must be 32 bytes as 64 lowercase hex');
  return h(TAG.row, [bytes(salt), canonical(row)]);
}

/* A row's owner checks it against the published root with only their row, salt and proof. */
function verifyRow(row, salt, proof, root) {
  let cur = rowCommitment(row, salt);
  for (const p of proof) {
    if (!p || !HEX32.test(p.hash) || (p.side !== 'left' && p.side !== 'right')) return false;
    cur = p.side === 'left' ? h(TAG.merkle, [bytes(p.hash), bytes(cur)]) : h(TAG.merkle, [bytes(cur), bytes(p.hash)]);
  }
  return cur === root;
}

function keyWords(k) {
  return k.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase().split(/[_\-\s]+/).filter(Boolean);
}
function forbidKeys(v, where) {
  if (Array.isArray(v)) { v.forEach((x, i) => forbidKeys(x, where + '[' + i + ']')); return; }
  if (v && typeof v === 'object') {
    for (const k of Object.keys(v)) {
      if (keyWords(k).some((w) => FORBIDDEN_WORDS.indexOf(w) >= 0)) throw new Error(where + '.' + k + ': no price, money or market field in a statement');
      forbidKeys(v[k], where + '.' + k);
    }
  }
}

function checkStatement(s) {
  if (!s || typeof s !== 'object' || Array.isArray(s)) throw new Error('statement must be an object');
  const want = ['data_class', 'disclaimer', 'issued', 'range', 'rows', 'schema', 'site_id', 'type'];
  const keys = Object.keys(s).sort().join(',');
  if (keys !== want.join(',') && keys !== want.concat('note').sort().join(',')) throw new Error('statement fields must be ' + want.join(', ') + ' (and an optional note), got ' + keys);
  if (s.schema !== SCHEMA) throw new Error('schema must be ' + SCHEMA);
  if (TYPES.indexOf(s.type) < 0) throw new Error('type must be one of ' + TYPES.join(', '));
  if (!HEX32.test(s.site_id)) throw new Error('site_id must be 32 bytes as hex');
  if (!Object.prototype.hasOwnProperty.call(CLASS, s.data_class)) throw new Error('data_class must be simulated or live');
  const r = s.range || {};
  if (Object.keys(r).sort().join(',') !== 'end_wh,start_wh' || !isWh(r.start_wh) || !isWh(r.end_wh) || r.end_wh <= r.start_wh) throw new Error('range: { start_wh, end_wh } in whole watt-hours with end_wh > start_wh');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s.issued)) throw new Error('issued must be a date YYYY-MM-DD');
  const rows = s.rows || {};
  if (Object.keys(rows).sort().join(',') !== 'count,root' || !Number.isSafeInteger(rows.count) || rows.count < 1 || !HEX32.test(rows.root)) throw new Error('rows: { count >= 1, root: 32 bytes hex }');
  if (s.type === 'self_generation' && rows.count !== 1) throw new Error('self_generation has exactly one row');
  const d = s.disclaimer || {};
  const isText = (t) => Object.keys(d).length === 2 && d.es === t.es && d.en === t.en;
  if (!isText(DISCLAIMERS[s.data_class])) {
    const other = Object.keys(DISCLAIMERS).filter((c) => isText(DISCLAIMERS[c]))[0];
    if (other) throw new Error('disclaimer: the ' + other + ' text on a ' + s.data_class + ' statement (the disclaimer must match data_class)');
    throw new Error('disclaimer must be the bilingual statements v1 disclaimer, unchanged');
  }
  if (s.note != null && (typeof s.note !== 'string' || s.note.length > 280)) throw new Error('note: a string of at most 280 characters');
  forbidKeys(s, 'statement');
  return s;
}

function u32be(n) { const b = Buffer.alloc(4); b[0] = (n >>> 24) & 255; b[1] = (n >>> 16) & 255; b[2] = (n >>> 8) & 255; b[3] = n & 255; return b; }
/* whole watt-hours (safe integers, or decimal strings for larger values) as 16 bytes big-endian */
function u128be(n) {
  let s = String(n);
  if (!/^\d+$/.test(s)) throw new Error('u128: ' + n + ' is not a whole number');
  const b = Buffer.alloc(16);
  for (let i = 15; i >= 0 && s !== '0'; i--) {
    let q = '', rem = 0;
    for (const ch of s) { const cur = rem * 10 + (ch.charCodeAt(0) - 48); const d = Math.floor(cur / 256); rem = cur % 256; if (q || d) q += String(d); }
    b[i] = rem; s = q || '0';
  }
  if (s !== '0') throw new Error('u128: ' + n + ' does not fit in 128 bits');
  return b;
}

function retireCommitment(a) {
  if (!HEX32.test(a.site_id) || !HEX32.test(a.statement_hash)) throw new Error('site_id and statement_hash: 32 bytes as hex');
  return h(TAG.retire, [bytes(a.site_id), u32be(a.class), u128be(a.start_wh), u128be(a.end_wh), bytes(a.statement_hash)]);
}

function retireArgs(s) {
  checkStatement(s);
  const a = { site_id: s.site_id, class: CLASS[s.data_class], start_wh: s.range.start_wh, end_wh: s.range.end_wh, statement_hash: statementHash(s) };
  a.commitment = retireCommitment(a);
  return a;
}

/* Compare a statement with the contract's statement(statement_hash) record. Never throws. */
function checkRecord(s, record) {
  let a;
  try { a = retireArgs(s); } catch (e) { return { ok: false, reasons: ['statement: ' + e.message] }; }
  if (!record) return { ok: false, reasons: ['not retired: the contract has no record for this statement hash'] };
  const reasons = [];
  const same = (x, y) => String(x) === String(y);
  if (String(record.site_id).toLowerCase() !== a.site_id) reasons.push('site_id differs');
  if (!same(record.class, a.class)) reasons.push('class differs: the site is ' + (same(record.class, 1) ? 'live' : 'simulated') + ', the statement says ' + s.data_class);
  if (!same(record.start_wh, a.start_wh) || !same(record.end_wh, a.end_wh)) reasons.push('range differs: record [' + record.start_wh + ', ' + record.end_wh + '), statement [' + a.start_wh + ', ' + a.end_wh + ')');
  if (String(record.commitment).toLowerCase() !== a.commitment) reasons.push('commitment differs');
  return { ok: reasons.length === 0, reasons: reasons };
}

module.exports = { SCHEMA, TYPES, DISCLAIMERS, CLASS, canonical, statementHash, rowCommitment, verifyRow, checkStatement, retireCommitment, retireArgs, checkRecord };
