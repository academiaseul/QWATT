/* GENERATED FILE — do not edit by hand. Generator: protocol/build-constancia.js
 * Statements v1 and the SDK-free Soroban reader for constancia.html, embedded byte for byte.
 * Sources (SHA-256 of the file bytes, LF line endings as stored in git):
 *   protocol/statements.js    f7151aef22a0dbb9c5be43adcd78e6045d568baa6be57b9c34d9fca15423c4b5
 *   protocol/soroban-lite.js  9656950a7407266fe517d2dbceab5b63f3c79663277f1ba49808e73f3fba1627
 *   protocol/browser-shim.js  0acd8489b626ccee234bdd432b1d101c2e8f6d76e87dc4f361f024d015c7f9ec  (the shim)
 * CI: node protocol/build-constancia.js --check
 */
(function (root) {
  'use strict';
  var SHIM = (function () {
    var module = { exports: {} };
/**
 * QWATT — the three Node built-ins the protocol sources use, for the browser build
 * ---------------------------------------------------------------------------
 * protocol/build-browser.js embeds protocol/evidence.js, protocol/schema-lite.js
 * and batch/verify.js byte for byte into assets/qwatt-protocol.js (DESIGN D-12,
 * §9.2). Those sources call require('crypto'), require('path') and, from week 2,
 * Buffer. In the browser they get exactly this, and nothing else:
 *
 *   hash.createHash('sha256') → { update(data, enc), digest('hex') }
 *       data is a string (UTF-8; enc must be 'utf8' or absent) or a Uint8Array.
 *       Incremental, 64-byte blocks, pure JavaScript and synchronous, because
 *       verifyBatch is synchronous and the browser's own SHA-256 is not.
 *       Any other algorithm or encoding throws.
 *   Buffer   a Uint8Array subclass: from(string, 'utf8'|'hex'|'base64'),
 *            from(bytes), alloc(size, fill), isBuffer; instance subarray,
 *            toString('hex'|'utf8'|'base64'), equals.
 *   path     join(...parts) and normalize(p), POSIX only.
 *
 * The build refuses a source that uses a member not listed here, and
 * ops/protocol-browser.test.js holds the hash to Node's on NIST vectors, a
 * million "a" in uneven chunks and thousands of seeded inputs.
 * Loads in Node (module.exports) for those tests. Zero dependencies, ES2017.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.QWATT_BROWSER_SHIM = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────────────────────────── UTF-8 ───────────────────────────── */

  function utf8Bytes(s) {
    if (typeof TextEncoder === 'function') return new TextEncoder().encode(s);
    var out = [];
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
        var d = s.charCodeAt(i + 1);
        if (d >= 0xdc00 && d <= 0xdfff) { c = 0x10000 + ((c - 0xd800) << 10) + (d - 0xdc00); i++; } else c = 0xfffd;
      } else if (c >= 0xd800 && c <= 0xdfff) c = 0xfffd;
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
      else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
      else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    return new Uint8Array(out);
  }
  function utf8Text(bytes) {
    if (typeof TextDecoder === 'function') return new TextDecoder('utf-8').decode(bytes);
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += '%' + (bytes[i] < 16 ? '0' : '') + bytes[i].toString(16);
    return decodeURIComponent(s);
  }

  /* ───────────────────────────── SHA-256 ───────────────────────────── */

  var K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);

  function Sha256() {
    this.h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
    this.block = new Uint8Array(64);
    this.used = 0;          // bytes waiting in this.block
    this.total = 0;         // bytes hashed so far (fits a double far beyond any batch)
    this.w = new Uint32Array(64);
    this.done = false;
  }
  Sha256.prototype._compress = function (b, off) {
    var w = this.w, h = this.h, i;
    for (i = 0; i < 16; i++) w[i] = (b[off + 4 * i] << 24) | (b[off + 4 * i + 1] << 16) | (b[off + 4 * i + 2] << 8) | b[off + 4 * i + 3];
    for (i = 16; i < 64; i++) {
      var x = w[i - 15], y = w[i - 2];
      var s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
      var s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    var a = h[0], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7], bb = h[1];
    for (i = 0; i < 64; i++) {
      var S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      var ch = (e & f) ^ (~e & g);
      var t1 = (hh + S1 + ch + K[i] + w[i]) | 0;
      var S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      var maj = (a & bb) ^ (a & c) ^ (bb & c);
      var t2 = (S0 + maj) | 0;
      hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
    }
    h[0] = (h[0] + a) | 0; h[1] = (h[1] + bb) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
    h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
  };
  Sha256.prototype.update = function (data, enc) {
    if (this.done) throw new Error('hash: update() after digest()');
    var bytes;
    if (typeof data === 'string') {
      if (enc !== undefined && enc !== 'utf8' && enc !== 'utf-8') throw new Error('hash: only utf8 strings are supported, got ' + enc);
      bytes = utf8Bytes(data);
    } else if (data instanceof Uint8Array) {
      if (enc !== undefined) throw new Error('hash: an encoding applies only to strings');
      bytes = data;
    } else throw new Error('hash: update() takes a string or a Uint8Array');
    var i = 0, n = bytes.length;
    this.total += n;
    if (this.used) {
      while (i < n && this.used < 64) this.block[this.used++] = bytes[i++];
      if (this.used === 64) { this._compress(this.block, 0); this.used = 0; }
    }
    while (n - i >= 64) { this._compress(bytes, i); i += 64; }
    while (i < n) this.block[this.used++] = bytes[i++];
    return this;
  };
  Sha256.prototype.digest = function (enc) {
    if (enc !== 'hex') throw new Error('hash: only digest("hex") is supported');
    if (this.done) throw new Error('hash: digest() called twice');
    this.done = true;
    var bits = this.total * 8;
    var pad = new Uint8Array(((this.used + 9 + 63) >> 6 << 6) - this.used);
    pad[0] = 0x80;
    var hi = Math.floor(bits / 4294967296), lo = bits >>> 0;
    var L = pad.length;
    pad[L - 8] = hi >>> 24; pad[L - 7] = (hi >>> 16) & 255; pad[L - 6] = (hi >>> 8) & 255; pad[L - 5] = hi & 255;
    pad[L - 4] = lo >>> 24; pad[L - 3] = (lo >>> 16) & 255; pad[L - 2] = (lo >>> 8) & 255; pad[L - 1] = lo & 255;
    this.done = false; this.total -= pad.length;   // padding is not message
    this.update(pad);
    this.done = true;
    var out = '';
    for (var j = 0; j < 8; j++) out += ('0000000' + (this.h[j] >>> 0).toString(16)).slice(-8);
    return out;
  };

  var hash = {
    createHash: function (alg) {
      if (alg !== 'sha256') throw new Error('hash: only sha256 is bundled, got ' + alg);
      return new Sha256();
    }
  };

  /* ───────────────────────────── Buffer ───────────────────────────── */

  var B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  function b64Encode(bytes) {
    var out = '', i;
    for (i = 0; i + 2 < bytes.length; i += 3) {
      var n = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2];
      out += B64[n >> 18] + B64[(n >> 12) & 63] + B64[(n >> 6) & 63] + B64[n & 63];
    }
    var rest = bytes.length - i;
    if (rest === 1) { var a = bytes[i] << 16; out += B64[a >> 18] + B64[(a >> 12) & 63] + '=='; }
    else if (rest === 2) { var b = (bytes[i] << 16) | (bytes[i + 1] << 8); out += B64[b >> 18] + B64[(b >> 12) & 63] + B64[(b >> 6) & 63] + '='; }
    return out;
  }
  function b64Decode(s) {
    s = String(s).replace(/[\s=]+$/g, '').replace(/\s+/g, '');
    if (/[^A-Za-z0-9+/]/.test(s) || s.length % 4 === 1) throw new Error('Buffer: invalid base64');
    var out = new Uint8Array(Math.floor(s.length * 3 / 4)), bits = 0, val = 0, j = 0;
    for (var i = 0; i < s.length; i++) {
      val = (val << 6) | B64.indexOf(s[i]); bits += 6;
      if (bits >= 8) { bits -= 8; out[j++] = (val >> bits) & 255; }
    }
    return out;
  }

  class Buffer extends Uint8Array {
    static from(value, enc) {
      if (typeof value === 'string') {
        if (enc === undefined || enc === 'utf8' || enc === 'utf-8') return Buffer._of(utf8Bytes(value));
        if (enc === 'hex') {
          if (value.length % 2 || /[^0-9a-fA-F]/.test(value)) throw new Error('Buffer: invalid hex string');
          var h = new Buffer(value.length / 2);
          for (var i = 0; i < h.length; i++) h[i] = parseInt(value.substr(2 * i, 2), 16);
          return h;
        }
        if (enc === 'base64') return Buffer._of(b64Decode(value));
        throw new Error('Buffer: encoding ' + enc + ' is not bundled');
      }
      if (value instanceof Uint8Array || Array.isArray(value)) return Buffer._of(value);
      throw new Error('Buffer: from() takes a string, a Uint8Array or an array of bytes');
    }
    static _of(bytes) { var b = new Buffer(bytes.length); b.set(bytes); return b; }
    static alloc(size, fill) {
      var b = new Buffer(size);
      if (typeof fill === 'number') b.fill(fill & 255);
      else if (fill != null) {
        var f = typeof fill === 'string' ? utf8Bytes(fill) : fill;
        if (!f.length) throw new Error('Buffer: empty fill');
        for (var i = 0; i < size; i++) b[i] = f[i % f.length];
      }
      return b;
    }
    static isBuffer(x) { return x instanceof Buffer; }
    toString(enc) {
      if (enc === undefined || enc === 'utf8' || enc === 'utf-8') return utf8Text(this);
      if (enc === 'hex') { var s = ''; for (var i = 0; i < this.length; i++) s += (this[i] < 16 ? '0' : '') + this[i].toString(16); return s; }
      if (enc === 'base64') return b64Encode(this);
      throw new Error('Buffer: encoding ' + enc + ' is not bundled');
    }
    equals(other) {
      if (!(other instanceof Uint8Array) || other.length !== this.length) return false;
      for (var i = 0; i < this.length; i++) if (this[i] !== other[i]) return false;
      return true;
    }
  }

  /* ───────────────────────────── path ───────────────────────────── */

  function normalize(p) {
    var abs = p.charAt(0) === '/', out = [];
    p.split('/').forEach(function (seg) {
      if (!seg || seg === '.') return;
      if (seg === '..') { if (out.length && out[out.length - 1] !== '..') out.pop(); else if (!abs) out.push('..'); return; }
      out.push(seg);
    });
    var s = (abs ? '/' : '') + out.join('/');
    return s || (abs ? '/' : '.');
  }
  var path = {
    sep: '/',
    join: function () { return normalize(Array.prototype.slice.call(arguments).filter(function (x) { return x !== ''; }).join('/')); },
    normalize: normalize
  };

  /* What the build checks a source against: anything else is refused. */
  var PROVIDES = {
    hash: ['createHash'],
    Buffer: ['from', 'alloc', 'isBuffer'],
    path: ['join', 'normalize'],
    digest: ['hex'],
    updateEncodings: ['utf8']
  };

  return { hash: hash, Buffer: Buffer, path: path, PROVIDES: PROVIDES };
}));
    return module.exports;
  })();
  function load(fn) { var module = { exports: {} }; fn(module, module.exports, function (id) { if (id === 'crypto') return SHIM.hash; throw new Error('not bundled: ' + id); }, SHIM.Buffer); return module.exports; }
  var M0 = load(function (module, exports, require, Buffer) {
/* ──── protocol/statements.js (verbatim) ──── */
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
  });
  var M1 = load(function (module, exports, require, Buffer) {
/* ──── protocol/soroban-lite.js (verbatim) ──── */
'use strict';
/**
 * QWATT — the few Stellar/Soroban encodings the constancia and proof pages need, without an SDK
 * ---------------------------------------------------------------------------
 * protocol/build-browser.js embeds this file into assets/qwatt-protocol.js as api.sorobanLite.
 * protocol/conformance/soroban-lite-v1.json (made with the Stellar JavaScript SDK 17.4.0) holds every
 * function here to the SDK byte for byte; protocol/soroban-lite.test.js runs it.
 *
 *   strkey        decode/encode G… and C… with the CRC16-XModem checksum
 *   viewTx        an unsigned envelope that calls one contract function, for simulateTransaction only
 *   scBytes       ScVal bytes argument
 *   decodeScVal   an ScVal (base64) → plain JS: null, booleans, numbers, decimal strings, hex, maps, vectors
 *   inspectRetire an unsigned retire() envelope against what the statement says it must be: source,
 *                 one operation, contract, function, the four arguments, source-account authorization only
 *   checkSigned   the signed envelope is the same transaction, with signatures from the expected account
 * It never creates, reads or stores a key: signing is the wallet's.
 */
const crypto = require('crypto');

/* ───────────── strkey ───────────── */
const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const VERSION = { G: 6 << 3, C: 2 << 3 };
function crc16(bytes) {
  let crc = 0;
  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i] << 8;
    for (let j = 0; j < 8; j++) crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc;
}
function strkeyDecode(key) {
  if (typeof key !== 'string' || key.length !== 56 || !(key[0] in VERSION)) throw new Error('strkey: a G… or C… key of 56 characters');
  const out = []; let bits = 0, val = 0;
  for (const ch of key) {
    const v = B32.indexOf(ch); if (v < 0) throw new Error('strkey: not base32');
    val = (val << 5) | v; bits += 5;
    if (bits >= 8) { out.push((val >>> (bits - 8)) & 255); bits -= 8; }
  }
  if (out.length !== 35 || out[0] !== VERSION[key[0]]) throw new Error('strkey: wrong length or version byte');
  const body = out.slice(0, 33), sum = out[33] | (out[34] << 8);
  if (crc16(body) !== sum) throw new Error('strkey: checksum does not match');
  return Buffer.from(body.slice(1));
}
function strkeyEncode(kind, bytes32) {
  const body = [VERSION[kind]].concat(Array.prototype.slice.call(bytes32));
  const c = crc16(body);
  const all = body.concat([c & 255, c >>> 8]);
  let s = '', bits = 0, val = 0;
  for (const b of all) { val = (val << 8) | b; bits += 8; while (bits >= 5) { s += B32[(val >>> (bits - 5)) & 31]; bits -= 5; } val &= (1 << bits) - 1; }
  if (bits > 0) s += B32[(val << (5 - bits)) & 31];
  return s;
}

/* ───────────── XDR writer and reader ───────────── */
function Writer() { this.parts = []; }
Writer.prototype.u32 = function (n) { const b = Buffer.alloc(4); b[0] = (n >>> 24) & 255; b[1] = (n >>> 16) & 255; b[2] = (n >>> 8) & 255; b[3] = n & 255; this.parts.push(b); return this; };
Writer.prototype.u64dec = function (s) { return this.uint(String(s), 8); };
Writer.prototype.uint = function (dec, size) {
  let x = BigInt(dec); const b = Buffer.alloc(size);
  if (x < BigInt(0)) x += BigInt(2) ** BigInt(size * 8);
  for (let i = size - 1; i >= 0; i--) { b[i] = Number(x % BigInt(256)); x /= BigInt(256); }
  this.parts.push(b); return this;
};
Writer.prototype.raw = function (bytes) { this.parts.push(Buffer.from(bytes)); return this; };
Writer.prototype.opaque = function (bytes) { this.u32(bytes.length).raw(bytes); const pad = (4 - (bytes.length % 4)) % 4; if (pad) this.raw(Buffer.alloc(pad)); return this; };
Writer.prototype.string = function (s) { return this.opaque(Buffer.from(s, 'utf8')); };
Writer.prototype.bytes = function () {
  let n = 0; for (const p of this.parts) n += p.length;
  const out = Buffer.alloc(n); let o = 0;
  for (const p of this.parts) { for (let i = 0; i < p.length; i++) out[o + i] = p[i]; o += p.length; }
  return out;
};

function Reader(bytes) { this.b = bytes; this.o = 0; }
Reader.prototype.need = function (n) { if (this.o + n > this.b.length) throw new Error('xdr: truncated'); };
Reader.prototype.u32 = function () { this.need(4); const b = this.b, o = this.o; this.o += 4; return ((b[o] << 24) >>> 0) + (b[o + 1] << 16) + (b[o + 2] << 8) + b[o + 3]; };
Reader.prototype.uint = function (size) { this.need(size); let x = BigInt(0); for (let i = 0; i < size; i++) x = x * BigInt(256) + BigInt(this.b[this.o + i]); this.o += size; return x; };
Reader.prototype.int = function (size) { const x = this.uint(size), top = BigInt(2) ** BigInt(size * 8 - 1); return x >= top ? x - top * BigInt(2) : x; };
Reader.prototype.fixed = function (n) { this.need(n); const s = this.b.subarray(this.o, this.o + n); this.o += n; return s; };
Reader.prototype.opaque = function (max) { const n = this.u32(); if (max != null && n > max) throw new Error('xdr: opaque too long'); const s = this.fixed(n); this.fixed((4 - (n % 4)) % 4); return s; };
Reader.prototype.string = function () { return this.opaque().toString('utf8'); };
const hex = (b) => Buffer.from(b).toString('hex');

/* ───────────── ScVal ───────────── */
const SCV = { BOOL: 0, VOID: 1, ERROR: 2, U32: 3, I32: 4, U64: 5, I64: 6, TIMEPOINT: 7, DURATION: 8, U128: 9, I128: 10, U256: 11, I256: 12, BYTES: 13, STRING: 14, SYMBOL: 15, VEC: 16, MAP: 17, ADDRESS: 18 };
function scBytes(h) { return new Writer().u32(SCV.BYTES).opaque(Buffer.from(h, 'hex')).bytes(); }
function scU128(dec) { const x = BigInt(dec), two64 = BigInt(2) ** BigInt(64); return new Writer().u32(SCV.U128).uint(String(x / two64), 8).uint(String(x % two64), 8).bytes(); }

function readAddress(r) {
  const t = r.u32();
  if (t === 0) { if (r.u32() !== 0) throw new Error('xdr: account key type'); return strkeyEncode('G', r.fixed(32)); }
  if (t === 1) return strkeyEncode('C', r.fixed(32));
  throw new Error('xdr: unsupported address type ' + t);
}
function readScVal(r, depth) {
  if ((depth || 0) > 8) throw new Error('xdr: ScVal nested too deep');
  const t = r.u32(), d = (depth || 0) + 1;
  switch (t) {
    case SCV.BOOL: return r.u32() === 1;
    case SCV.VOID: return null;
    case SCV.U32: return r.u32();
    case SCV.I32: return Number(r.int(4));
    case SCV.U64: case SCV.TIMEPOINT: case SCV.DURATION: return r.uint(8).toString();
    case SCV.I64: return r.int(8).toString();
    case SCV.U128: { const hi = r.uint(8), lo = r.uint(8); return (hi * BigInt(2) ** BigInt(64) + lo).toString(); }
    case SCV.I128: { const hi = r.int(8), lo = r.uint(8); return (hi * BigInt(2) ** BigInt(64) + lo).toString(); }
    case SCV.BYTES: return hex(r.opaque());
    case SCV.STRING: case SCV.SYMBOL: return r.string();
    case SCV.VEC: { if (r.u32() !== 1) return null; const n = r.u32(), a = []; for (let i = 0; i < n; i++) a.push(readScVal(r, d)); return a; }
    case SCV.MAP: {
      if (r.u32() !== 1) return null;
      const n = r.u32(), o = {};
      for (let i = 0; i < n; i++) { const k = readScVal(r, d); if (typeof k !== 'string') throw new Error('xdr: map key is not a symbol or string'); o[k] = readScVal(r, d); }
      return o;
    }
    case SCV.ADDRESS: return readAddress(r);
    case SCV.ERROR: { const type = r.u32(), code = r.u32(); return { error: { type: type, code: code } }; }
    default: throw new Error('xdr: unsupported ScVal type ' + t);
  }
}
function decodeScVal(b64) { const r = new Reader(Buffer.from(b64, 'base64')); const v = readScVal(r); if (r.o !== r.b.length) throw new Error('xdr: trailing bytes after ScVal'); return v; }

/* ───────────── transactions ───────────── */
/* InvokeContractArgs: ScAddress(contract) ‖ SCSymbol ‖ vec<ScVal> (each already encoded) */
function invokeArgs(contract, fn, encodedArgs) {
  const w = new Writer().u32(1).raw(strkeyDecode(contract)).string(fn).u32(encodedArgs.length);
  for (const a of encodedArgs) w.raw(a);
  return w.bytes();
}
/** Unsigned envelope calling contract.fn(args) from `source`, timebounds 0/0, fee 100, seq. For simulation only. */
function viewTx(source, contract, fn, encodedArgs, seq) {
  const w = new Writer().u32(2)                    // ENVELOPE_TYPE_TX
    .u32(0).raw(strkeyDecode(source))              // MuxedAccount ed25519
    .u32(100).uint(String(seq == null ? 0 : seq), 8)
    .u32(1).uint('0', 8).uint('0', 8)              // PRECOND_TIME 0/0
    .u32(0)                                        // MEMO_NONE
    .u32(1).u32(0).u32(24)                         // one op, no op source, INVOKE_HOST_FUNCTION
    .u32(0).raw(invokeArgs(contract, fn, encodedArgs)) // HOST_FUNCTION_TYPE_INVOKE_CONTRACT
    .u32(0)                                        // no auth entries
    .u32(0)                                        // tx ext v0
    .u32(0);                                       // no signatures
  return w.bytes().toString('base64');
}

function readMuxed(r) {
  const t = r.u32();
  if (t === 0) return strkeyEncode('G', r.fixed(32));
  if (t === 0x100) { r.uint(8); return strkeyEncode('G', r.fixed(32)); }
  throw new Error('xdr: unsupported muxed account type ' + t);
}
function readInvokeContract(r) {
  if (r.u32() !== 1) throw new Error('xdr: the called address is not a contract');
  const contract = strkeyEncode('C', r.fixed(32));
  const fn = r.string();
  const n = r.u32(), start = r.o, args = [];
  for (let i = 0; i < n; i++) args.push(readScVal(r));
  return { contract: contract, fn: fn, args: args, raw: hex(r.b.subarray(start - 4, r.o)) };
}
function readInvocation(r, depth) {
  if (depth > 4) throw new Error('xdr: invocation nested too deep');
  const ft = r.u32();
  if (ft !== 0) throw new Error('xdr: authorized function is not a contract call (type ' + ft + ')');
  const call = readInvokeContract(r);
  const n = r.u32(), subs = [];
  for (let i = 0; i < n; i++) subs.push(readInvocation(r, depth + 1));
  return { call: call, subs: subs };
}
/** Splits an envelope into its transaction bytes and signatures; parses up to the first operation's auth. */
function parseEnvelope(b64) {
  const b = Buffer.from(b64, 'base64');
  const r = new Reader(b);
  if (r.u32() !== 2) throw new Error('not a v1 transaction envelope');
  const tx = { source: readMuxed(r), fee: r.u32(), seq: r.int(8).toString() };
  const cond = r.u32();
  if (cond === 1) tx.timebounds = { min: r.uint(8).toString(), max: r.uint(8).toString() };
  else if (cond !== 0) throw new Error('unsupported preconditions (type ' + cond + ')');
  tx.memo = r.u32();
  if (tx.memo !== 0) throw new Error('a retire transaction carries no memo');
  tx.opCount = r.u32();
  if (tx.opCount !== 1) return { tx: tx, bytes: b };
  if (r.u32() !== 0) tx.opSource = readMuxed(r);
  tx.opType = r.u32();
  if (tx.opType !== 24) return { tx: tx, bytes: b };
  const hf = r.u32();
  if (hf !== 0) throw new Error('the host function is not a contract call');
  tx.invoke = readInvokeContract(r);
  const na = r.u32(); tx.auth = [];
  for (let i = 0; i < na; i++) {
    const cred = r.u32();
    if (cred !== 0) { tx.auth.push({ credentials: cred }); break; }
    tx.auth.push({ credentials: 0, root: readInvocation(r, 0) });
  }
  return { tx: tx, bytes: b };
}
/* The signatures sit at the end: count ‖ n × (hint 4 ‖ length 4 = 64 ‖ signature 64). */
function splitSignatures(b) {
  for (let n = 0; n <= 20; n++) {
    const at = b.length - 4 - 72 * n;
    if (at < 8) break;
    const r = new Reader(b); r.o = at;
    if (r.u32() !== n) continue;
    const sigs = []; let good = true;
    for (let i = 0; i < n; i++) { const hint = hex(r.fixed(4)); if (r.u32() !== 64) { good = false; break; } sigs.push({ hint: hint, sig: hex(r.fixed(64)) }); }
    if (good) return { txBytes: b.subarray(4, at), sigs: sigs };
  }
  throw new Error('cannot read the signatures at the end of the envelope');
}
function txHash(txBytes, passphrase) {
  const nid = crypto.createHash('sha256').update(passphrase, 'utf8').digest('hex');
  return crypto.createHash('sha256').update(Buffer.from(nid, 'hex')).update(Buffer.from([0, 0, 0, 2])).update(txBytes).digest('hex');
}

/**
 * Is this unsigned envelope exactly retire(site_id, start_wh, end_wh, statement_hash) on `contract`, from
 * `responsible`, authorized only by the source account? want: { contract, responsible, passphrase, args:
 * { site_id, start_wh, end_wh, statement_hash } }. Returns { ok, reasons, hash, fee, timebounds }; never throws.
 */
function inspectRetire(b64, want) {
  const reasons = [];
  let p, split;
  try { p = parseEnvelope(b64); split = splitSignatures(p.bytes); } catch (e) { return { ok: false, reasons: [e.message] }; }
  const t = p.tx, a = want.args;
  if (split.sigs.length) reasons.push('the transaction is already signed');
  if (t.source !== want.responsible) reasons.push('the source account is ' + t.source + ', not the site\'s responsible account ' + want.responsible);
  if (t.opCount !== 1) reasons.push('it has ' + t.opCount + ' operations: a retire transaction has exactly one');
  else if (t.opType !== 24) reasons.push('the operation is not a contract call');
  else {
    if (t.opSource && t.opSource !== want.responsible) reasons.push('the operation has another source account');
    const inv = t.invoke;
    if (inv.contract !== want.contract) reasons.push('it calls contract ' + inv.contract + ', not ' + want.contract);
    if (inv.fn !== 'retire') reasons.push('it calls ' + inv.fn + '(), not retire()');
    const expect = [a.site_id, String(a.start_wh), String(a.end_wh), a.statement_hash];
    if (inv.args.length !== 4 || inv.args.some((x, i) => String(x) !== expect[i])) reasons.push('its arguments are not this statement\'s: got [' + inv.args.join(', ') + ']');
    if (!t.auth.length) reasons.push('it carries no authorization for retire()');
    for (const e of t.auth) {
      if (e.credentials !== 0) { reasons.push('it asks for an authorization signed by another account: only the source account may authorize'); break; }
      if (e.root.call.raw !== inv.raw || e.root.call.contract !== inv.contract || e.root.call.fn !== inv.fn) reasons.push('its authorization covers a different call');
      if (e.root.subs.length) reasons.push('its authorization covers further calls');
    }
  }
  return { ok: reasons.length === 0, reasons: reasons, hash: txHash(split.txBytes, want.passphrase), fee: t.fee, timebounds: t.timebounds || null };
}

/** The wallet's signed envelope: the same transaction, and every signature's hint is the responsible key's. */
function checkSigned(unsignedB64, signedB64, responsible) {
  try {
    const u = splitSignatures(Buffer.from(unsignedB64, 'base64')), s = splitSignatures(Buffer.from(signedB64, 'base64'));
    const reasons = [];
    if (hex(u.txBytes) !== hex(s.txBytes)) reasons.push('the wallet returned a different transaction');
    if (!s.sigs.length) reasons.push('the wallet returned no signature');
    const hint = hex(strkeyDecode(responsible).subarray(28));
    if (s.sigs.some((x) => x.hint !== hint)) reasons.push('a signature is not from the responsible account');
    return { ok: reasons.length === 0, reasons: reasons };
  } catch (e) { return { ok: false, reasons: [e.message] }; }
}

module.exports = { strkeyDecode, strkeyEncode, scBytes, scU128, decodeScVal, viewTx, inspectRetire, checkSigned, txHash };
  });
  var api = {
    prepare: M0.retireArgs, check: M0.checkStatement, recordOk: M0.checkRecord, statementHash: M0.statementHash, verifyRow: M0.verifyRow,
    inspect: M1.inspectRetire, signedOk: M1.checkSigned, viewTx: M1.viewTx, scBytes: M1.scBytes, decodeScVal: M1.decodeScVal, txHash: M1.txHash,
    sources: [{"path":"protocol/statements.js","sha256":"f7151aef22a0dbb9c5be43adcd78e6045d568baa6be57b9c34d9fca15423c4b5"},{"path":"protocol/soroban-lite.js","sha256":"9656950a7407266fe517d2dbceab5b63f3c79663277f1ba49808e73f3fba1627"}]
  };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.QWATT_CONSTANCIA = api;
}(typeof self !== 'undefined' ? self : this));
