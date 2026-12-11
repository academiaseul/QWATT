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
