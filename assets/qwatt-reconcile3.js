/**
 * QWATT reconciliation v3 (Instaward #2): the contract's own record against the anchors, in the browser
 * ---------------------------------------------------------------------------
 * Reads only public, read-only sources: the published event archive (manifest + segments, written by
 * archive/archiver.js, at one commit) and Horizon (GET). No RPC, no key, no SDK. The same file runs in
 * Node (ops/reconcile-v3.js, the reproduction script) and as a classic <script> (window.QWATT_RECONCILE3).
 *
 * What it checks, each as one line of the report (state ok / pending / broken):
 *   archive    every segment matches its SHA-256, the manifest chain holds, windows run from the genesis
 *              ledger with no hole, no overlap and no declared gap
 *   fresh      the archive's last window is recent (else PENDING: the archive is behind)
 *   contracts  the two asset contract ids follow from their code and account on this network; the
 *              archive covers the QWATT contract and both asset contracts
 *   events     every archived event decodes (XDR, read here) and is one the contracts are meant to write
 *   accruals   per site: seq 0, 1, 2… with no hole, the digest chain recomputed, accrued Wh = floor(mWh/1000)
 *   anchors    for a site with anchors: accrual n carries anchor n's batch hash and total, and anchor n is
 *              signed proposer+verifier (or the stand-in proposer+third); anchors not accrued yet make the
 *              verdict PENDING, and the note says which: newer than the archive (normal), or older (the relay is behind)
 *   simulated  for a simulated site (level 0, no anchors: accrued by the relay account from a published
 *              file, qwatt-soroban scripts/operate.mjs accrue-simulated): each accrual's batch file is
 *              published at <batches>/<batch_hash>.json, its SHA-256 is the batch hash, and it says
 *              qwatt-simulated-batch/v1, data_class simulated, and the accrual's own site, seq and total
 *   ranges     statement ranges run from 0 with no hole and no overlap, never past what was accrued
 *              before them, each statement once, each commitment recomputed
 *   pairs      each statement's transaction creates exactly its range's units on its class's asset and
 *              destroys them in the same call; no asset event happens anywhere else
 *   zero       Horizon: nothing of either asset is held by any account, pool or contract
 *   locked     Horizon: both asset accounts have master weight 0 and no other signer
 *   relay      Horizon: the relay account is 2-of-2 (proposer + verifier, thresholds 2/2/2, master 0)
 * Verdict: BROKEN if any line is broken; else PENDING if any line is pending; else RECONCILED.
 *
 * A site in the config is backed one way or the other: { id, level, anchors: { account, proposer, verifier,
 * third } }, or, level 0 only, { id, level: 0, simulated: { batches: "<URL, relative to the config>" } }.
 * A simulated site's file is the whole evidence of its input: it is published before the accrual is sent,
 * so an archived accrual whose file is missing is BROKEN, never waiting.
 *
 * API: load(configUrl, opt) → input; reconcile(input) → report; run(configUrl, opt) → report;
 *      load and run throw an error with code NOT_PUBLISHED when the archive's URL holds neither archive.json nor
 *      manifest.jsonl: nothing was read, so there is no verdict to give. Once the config says archive_published
 *      (the UTC date the archive went public), the same absence is BROKEN: what was public is gone. Without archive.json alone it is BROKEN; without manifest.jsonl alone, an archive with no window yet (PENDING).
 *      verifyArchive(files); decodeScVal(b64); assetContractId(code, account, passphrase); FORMAT_CONFIG;
 *      checkBatch(text, accrual); siteIdOf(label).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./qwatt-reconcile3-names.js'), require('./qwatt-reconcile.js'), require('./qwatt-pin.js'));
  else root.QWATT_RECONCILE3 = factory(root.QWATT_R3_NAMES, root.QWATT_RECONCILE, root.QWATT_PIN);
}(typeof self !== 'undefined' ? self : this, function (N, R2, PIN) {
  'use strict';

  var FORMAT_CONFIG = 'qwatt-reconcile/v3-config';
  var FORMAT_ARCHIVE = 'qwatt-events/v1';
  var NOT_PUBLISHED = 'archive-not-published';
  var UNITS_PER_WH = 10n;          // the contract's STROOPS_PER_WH: 1 Wh = 10 units of the asset's smallest step
  var MWH_PER_WH = 1000n;
  var GRACE_LEDGERS = 120;         // about 10 min: an anchor this close to the end of the last window may be accrued in the next one
  var READ_AHEAD = 6;              // archive segments read at the same time
  var ZERO64 = '0'.repeat(64);
  var EMPTY_SHA = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';   // SHA-256 of no bytes
  var FORMAT_BATCH = 'qwatt-simulated-batch/v1';
  var SITE_TAG = 'QWATT/site/v1\u0000';   // site id = SHA-256(SITE_TAG ‖ label), as relay/accrual.js and the contract's tools
  var CHECKS = ['archive', 'fresh', 'contracts', 'events', 'accruals', 'anchors', 'simulated', 'ranges', 'pairs', 'zero', 'locked', 'relay'];
  var HEX64 = /^[0-9a-f]{64}$/;
  var G_RE = /^G[A-Z2-7]{55}$/, C_RE = /^C[A-Z2-7]{55}$/;

  /* == bytes == */

  function subtle() {
    var c = (typeof globalThis !== 'undefined' && globalThis.crypto) || (typeof self !== 'undefined' && self.crypto);
    if (!c || !c.subtle) throw new Error('WebCrypto (crypto.subtle) is required');
    return c.subtle;
  }
  function b64(s) {
    if (typeof atob === 'function') { var t = atob(s), u = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u; }
    return new Uint8Array(Buffer.from(s, 'base64'));
  }
  function hex(u) { var s = ''; for (var i = 0; i < u.length; i++) s += (u[i] < 16 ? '0' : '') + u[i].toString(16); return s; }
  function unhex(h) { var u = new Uint8Array(h.length / 2); for (var i = 0; i < u.length; i++) u[i] = parseInt(h.substr(i * 2, 2), 16); return u; }
  function utf8(s) { return new TextEncoder().encode(s); }
  function cat(parts) {
    var n = 0, i; for (i = 0; i < parts.length; i++) n += parts[i].length;
    var u = new Uint8Array(n), o = 0; for (i = 0; i < parts.length; i++) { u.set(parts[i], o); o += parts[i].length; }
    return u;
  }
  function be(n, len) { n = BigInt(n); var u = new Uint8Array(len); for (var i = len - 1; i >= 0; i--) { u[i] = Number(n & 255n); n >>= 8n; } return u; }
  async function shaHex(bytes) { return hex(new Uint8Array(await subtle().digest('SHA-256', bytes))); }

  /* == StrKey (G… accounts, C… contracts, M… muxed accounts) == */

  var B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  var VER_G = 6 << 3, VER_C = 2 << 3, VER_M = 12 << 3;
  function crc16(bytes) {
    var crc = 0;
    for (var i = 0; i < bytes.length; i++) {
      crc ^= bytes[i] << 8;
      for (var k = 0; k < 8; k++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
    return crc;
  }
  function strkey(ver, payload) {
    var d = cat([new Uint8Array([ver]), payload]), c = crc16(d);
    d = cat([d, new Uint8Array([c & 255, c >> 8])]);
    var out = '', bits = 0, v = 0;
    for (var i = 0; i < d.length; i++) {
      v = (v << 8) | d[i]; bits += 8;
      while (bits >= 5) { out += B32[(v >>> (bits - 5)) & 31]; bits -= 5; }
      v &= (1 << bits) - 1;
    }
    if (bits > 0) out += B32[(v << (5 - bits)) & 31];
    return out;
  }
  function strkeyBytes(s, ver) {
    var out = [], bits = 0, v = 0;
    for (var i = 0; i < s.length; i++) {
      var k = B32.indexOf(s[i]); if (k < 0) return null;
      v = (v << 5) | k; bits += 5;
      if (bits >= 8) { out.push((v >>> (bits - 8)) & 0xff); bits -= 8; v &= (1 << bits) - 1; }
    }
    if (out.length !== 35 || out[0] !== ver || crc16(out.slice(0, 33)) !== (out[33] | (out[34] << 8))) return null;
    return new Uint8Array(out.slice(1, 33));
  }

  /* == XDR: just the ScVal subset the events use == */

  function Reader(u) { this.u = u; this.p = 0; }
  Reader.prototype.need = function (n) { if (this.p + n > this.u.length) throw new Error('XDR ends early'); };
  Reader.prototype.u32 = function () { this.need(4); var u = this.u, p = this.p; this.p += 4; return ((u[p] << 24) >>> 0) + (u[p + 1] << 16) + (u[p + 2] << 8) + u[p + 3]; };
  Reader.prototype.u64 = function () { var hi = BigInt(this.u32()), lo = BigInt(this.u32()); return (hi << 32n) | lo; };
  Reader.prototype.i64 = function () { return BigInt.asIntN(64, this.u64()); };
  Reader.prototype.fixed = function (n) { this.need(n); var s = this.u.slice(this.p, this.p + n); this.p += n; return s; };
  Reader.prototype.opaque = function () {
    var n = this.u32(), s = this.fixed(n), pad = (4 - (n % 4)) % 4, z = this.fixed(pad);
    for (var i = 0; i < z.length; i++) if (z[i]) throw new Error('XDR padding is not zero');
    return s;
  };

  var SCV = ['bool', 'void', 'error', 'u32', 'i32', 'u64', 'i64', 'timepoint', 'duration', 'u128', 'i128', 'u256', 'i256', 'bytes', 'string', 'symbol', 'vec', 'map', 'address'];
  function address(r) {
    var t = r.u32();
    if (t === 0) { if (r.u32() !== 0) throw new Error('XDR: unknown public key type'); return strkey(VER_G, r.fixed(32)); }
    if (t === 1) return strkey(VER_C, r.fixed(32));
    if (t === 2) { var id = r.u64(); return strkey(VER_M, cat([r.fixed(32), be(id, 8)])); }
    throw new Error('XDR: address type ' + t + ' is not read here');
  }
  function scval(r, depth) {
    if (depth > 16) throw new Error('XDR nests too deep');
    var k = r.u32(), t = SCV[k], v, n, i;
    if (!t) throw new Error('XDR: value type ' + k + ' is not read here');
    switch (k) {
      case 0: v = r.u32(); if (v > 1) throw new Error('XDR: bad bool'); v = v === 1; break;
      case 1: v = null; break;
      case 2: v = { type: r.u32(), code: r.u32() }; break;
      case 3: v = r.u32(); break;
      case 4: v = r.u32() | 0; break;
      case 5: case 7: case 8: v = r.u64(); break;
      case 6: v = r.i64(); break;
      case 9: v = (r.u64() << 64n) | r.u64(); break;
      case 10: v = (r.i64() << 64n) + r.u64(); break;
      case 11: v = (r.u64() << 192n) | (r.u64() << 128n) | (r.u64() << 64n) | r.u64(); break;
      case 12: v = (r.i64() << 192n) + (r.u64() << 128n) + (r.u64() << 64n) + r.u64(); break;
      case 13: v = hex(r.opaque()); break;
      case 14: case 15: v = new TextDecoder('utf-8', { fatal: true }).decode(r.opaque()); break;
      case 16: v = null; if (r.u32()) { n = r.u32(); v = []; for (i = 0; i < n; i++) v.push(scval(r, depth + 1)); } break;
      case 17: v = null; if (r.u32()) { n = r.u32(); v = []; for (i = 0; i < n; i++) v.push({ k: scval(r, depth + 1), v: scval(r, depth + 1) }); } break;
      case 18: v = address(r); break;
    }
    return { t: t, v: v };
  }
  /** One base64 XDR ScVal → { t: type name, v: value } (integers wider than 32 bits as BigInt, bytes as hex). */
  function decodeScVal(s) {
    var r = new Reader(b64(s)), v = scval(r, 0);
    if (r.p !== r.u.length) throw new Error('XDR has trailing bytes');
    return v;
  }
  function want(v, t, what) { if (!v || v.t !== t) throw new Error(what + ' is ' + (v ? v.t : 'missing') + ', expected ' + t); return v.v; }
  function bytes32(v, what) { var h = want(v, 'bytes', what); if (!HEX64.test(h)) throw new Error(what + ' is not 32 bytes'); return h; }
  /** A contract event's map body, with exactly these fields (name → type) and nothing else. */
  function record(v, spec, what) {
    var m = want(v, 'map', what) || [], out = {}, names = Object.keys(spec).sort();
    if (m.length !== names.length) throw new Error(what + ' has ' + m.length + ' fields, expected ' + names.length);
    m.forEach(function (e, i) {
      var name = want(e.k, 'symbol', what + ' field name');
      if (name !== names[i]) throw new Error(what + ': field ' + name + ' where ' + names[i] + ' was expected');
      out[name] = spec[name] === 'hash' ? bytes32(e.v, what + '.' + name) : want(e.v, spec[name], what + '.' + name);
    });
    return out;
  }

  /* == asset contract ids == */

  /** The Stellar asset contract id of CODE:ACCOUNT on a network: sha256(HashIDPreimage CONTRACT_ID FROM_ASSET), as a C… address. */
  async function assetContractId(code, account, passphrase) {
    var key = strkeyBytes(account, VER_G);
    if (!key || !/^[A-Za-z0-9]{1,12}$/.test(code || '')) throw new Error('not an asset: ' + code + ':' + account);
    var len = code.length <= 4 ? 4 : 12, c = new Uint8Array(len); c.set(utf8(code));
    var asset = cat([be(len === 4 ? 1 : 2, 4), c, be(0, 4), key]);
    var network = unhex(await shaHex(utf8(passphrase)));
    return strkey(VER_C, unhex(await shaHex(cat([be(8, 4), network, be(1, 4), asset]))));
  }

  /* == the archive (same rules as archive/events.js checkArchive, on fetched text) == */

  function eventLine(e) {
    return JSON.stringify({ id: String(e.id), ledger: Number(e.ledger), closed_at: String(e.closed_at), tx_hash: String(e.tx_hash),
      tx_index: e.tx_index == null ? null : Number(e.tx_index), op_index: e.op_index == null ? null : Number(e.op_index),
      contract_id: String(e.contract_id || ''), type: String(e.type), topic: Array.isArray(e.topic) ? e.topic.map(String) : [], value: e.value == null ? null : String(e.value) });
  }
  function manifestLine(o) {
    if (o.gap) return JSON.stringify({ seq: o.seq, gap: true, from_ledger: o.from_ledger, to_ledger: o.to_ledger, reason: o.reason, prev: o.prev });
    return JSON.stringify({ seq: o.seq, from_ledger: o.from_ledger, to_ledger: o.to_ledger, events: o.events, sha256: o.sha256,
      end_ledger_hash: o.end_ledger_hash, end_ledger_closed_at: o.end_ledger_closed_at, prev: o.prev });
  }
  function idLedger(id) { var m = /^(\d{19})-(\d{10})$/.exec(id); return m ? Number(BigInt(m[1]) >> 32n) : null; }

  /**
   * The ledger-continuity check of a fetched archive.
   * @param {{header:string|null, manifest:string|null, segment:function(string):Promise<string|null>}} f
   *        archive.json and manifest.jsonl as text, and a reader for segments/<from>-<to>.jsonl.
   *        A window with no events is not fetched: its file is empty, and the manifest's hash says so.
   * @returns {Promise<{ok:boolean, problems:string[], gaps:object[], windows:number, events:object[], header:object|null, head:object|null}>}
   */
  async function verifyArchive(f) {
    var problems = [], gaps = [], events = [], bad = function (m) { problems.push(m); };
    var out = function (header, head) { return { ok: !problems.length, problems: problems, gaps: gaps, windows: windows, events: events, header: header, head: head }; };
    var windows = 0, header = null;
    if (f.header == null) { bad('archive.json: missing'); return out(null, null); }
    try { header = JSON.parse(f.header); } catch (e) { bad('archive.json: does not parse'); return out(null, null); }
    var hOk = header && header.format === FORMAT_ARCHIVE && typeof header.network_passphrase === 'string' && Array.isArray(header.contracts) &&
      Number.isInteger(header.genesis_ledger) && Number.isInteger(header.window_ledgers) && header.window_ledgers >= 1;
    if (!hOk) { bad('archive.json: not a ' + FORMAT_ARCHIVE + ' header'); return out(header, null); }
    var canon = JSON.stringify({ format: header.format, network_passphrase: header.network_passphrase, contracts: header.contracts.map(function (c) { return { name: c.name, id: c.id }; }),
      genesis_ledger: header.genesis_ledger, window_ledgers: header.window_ledgers });
    /* as archive/events.js checkArchive: the same keys and values in the same order; the archiver writes it indented */
    if (canon !== JSON.stringify(header)) bad('archive.json: not in canonical form');
    var W = header.window_ledgers, ids = {};
    header.contracts.forEach(function (c) { ids[c.id] = true; });
    var text = f.manifest == null ? '' : f.manifest;
    if (text !== '' && !text.endsWith('\n')) bad('manifest.jsonl: the last line is incomplete');
    var texts = text === '' ? [] : text.replace(/\n$/, '').split('\n');
    var prev = ZERO64, expectFrom = header.genesis_ledger, head = null;
    for (var i = 0; i < texts.length; i++) {
      var at = 'manifest line ' + (i + 1), l;
      try { l = JSON.parse(texts[i]); } catch (e) { bad(at + ': does not parse'); break; }
      if (manifestLine(l) !== texts[i]) bad(at + ': not in canonical form');
      if (l.seq !== i) bad(at + ': seq ' + l.seq + ', expected ' + i);
      if (l.prev !== prev) bad(at + ': prev does not chain to the line before (a line changed, dropped or reordered)');
      prev = await shaHex(utf8(texts[i]));
      if (l.from_ledger !== expectFrom) bad(at + ': starts at ledger ' + l.from_ledger + ', expected ' + expectFrom + (l.from_ledger > expectFrom ? ' (a hole)' : ' (an overlap)'));
      if ((l.from_ledger - header.genesis_ledger) % W !== 0 || l.to_ledger < l.from_ledger || (l.to_ledger - l.from_ledger + 1) % W !== 0) bad(at + ': not whole windows of ' + W + ' ledgers from genesis');
      expectFrom = l.to_ledger + 1;
      windows++;
      if (l.gap) { gaps.push({ from_ledger: l.from_ledger, to_ledger: l.to_ledger, reason: l.reason }); continue; }
      if (l.to_ledger - l.from_ledger + 1 !== W) bad(at + ': a segment is exactly one window');
      if (!HEX64.test(l.end_ledger_hash || '')) bad(at + ': end_ledger_hash is not 64 hex');
      if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(l.end_ledger_closed_at || '')) bad(at + ': end_ledger_closed_at is not a UTC time');
      head = { ledger: l.to_ledger, closed_at: l.end_ledger_closed_at };
      var rel = 'segments/' + l.from_ledger + '-' + l.to_ledger + '.jsonl', seg;
      if (l.events === 0 && l.sha256 === EMPTY_SHA) continue;
      seg = await f.segment(rel);
      if (seg == null) { bad(rel + ': listed in the manifest but missing'); continue; }
      if (await shaHex(utf8(seg)) !== l.sha256) { bad(rel + ': SHA-256 differs from the manifest'); continue; }
      if (seg !== '' && !seg.endsWith('\n')) bad(rel + ': the last line is incomplete');
      var rows = seg === '' ? [] : seg.slice(0, -1).split('\n'), lastId = '';
      if (rows.length !== l.events) bad(rel + ': ' + rows.length + ' events, the manifest says ' + l.events);
      for (var j = 0; j < rows.length; j++) {
        var where = rel + ' line ' + (j + 1), e;
        try { e = JSON.parse(rows[j]); } catch (x) { bad(where + ': does not parse'); continue; }
        if (eventLine(e) !== rows[j]) bad(where + ': not in canonical form');
        if (!(e.ledger >= l.from_ledger && e.ledger <= l.to_ledger)) bad(where + ': ledger ' + e.ledger + ' outside its window');
        if (idLedger(e.id) !== e.ledger) bad(where + ': id ' + e.id + ' does not encode ledger ' + e.ledger);
        if (!(e.id > lastId) || (events.length && !(e.id > events[events.length - 1].id))) bad(where + ': id ' + e.id + ' is out of order or repeated');
        lastId = e.id;
        if (!ids[e.contract_id]) bad(where + ': contract ' + e.contract_id + ' is not one of the archived contracts');
        if (!HEX64.test(e.tx_hash || '')) bad(where + ': tx_hash is not 64 hex');
        events.push(e);
      }
    }
    return out(header, head);
  }

  /* == reading the sources == */

  async function getText(url, ms) {
    var opt = { cache: 'no-store' };
    if (typeof AbortSignal !== 'undefined' && AbortSignal.timeout) opt.signal = AbortSignal.timeout(ms || 20000);
    var r = await fetch(url, opt);
    if (r.status === 404) return null;
    if (!r.ok) { var e = new Error(url + ': HTTP ' + r.status); e.status = r.status; throw e; }
    return r.text();
  }
  /** One more try after a dropped connection, a timeout or a server error; never after a refusal (4xx). */
  async function getTextTwice(url, ms) {
    try { return await getText(url, ms); } catch (e) {
      if (e.status && e.status < 500) throw e;
      await new Promise(function (r) { setTimeout(r, 500); });
      return getText(url, ms);
    }
  }
  /** A segment reader that also starts the next few reads of the manifest's list, so the archive is not read one file at a time. */
  function readAhead(manifest, read) {
    var rels = [], started = {};
    String(manifest || '').split('\n').forEach(function (t) {
      var l; try { l = JSON.parse(t); } catch (e) { return; }
      if (l && !l.gap && l.events > 0 && Number.isInteger(l.from_ledger) && Number.isInteger(l.to_ledger)) rels.push('segments/' + l.from_ledger + '-' + l.to_ledger + '.jsonl');
    });
    var start = function (rel) {
      if (!started[rel]) { started[rel] = read(rel); started[rel].catch(function () {}); }   // a failed read is thrown when its turn comes
      return started[rel];
    };
    return function (rel) {
      var i = rels.indexOf(rel);
      if (i >= 0) rels.slice(i, i + READ_AHEAD).forEach(start);
      return start(rel);
    };
  }
  function joinUrl(base, rel) { return String(base).replace(/\/+$/, '') + '/' + rel; }

  /** The asset as Horizon lists it (GET /assets?asset_code&asset_issuer): null when Horizon lists nothing for it. */
  async function fetchAssetRecord(horizon, code, account) {
    var j = await getTextTwice(String(horizon).replace(/\/+$/, '') + '/assets?asset_code=' + encodeURIComponent(code) + '&asset_issuer=' + encodeURIComponent(account));
    j = j == null ? null : JSON.parse(j);
    var recs = (j && j._embedded && j._embedded.records) || [];
    return recs.filter(function (r) { return r.asset_code === code && r.asset_issuer === account; })[0] || null;
  }

  function checkConfig(c) {
    var p = [];
    if (!c || c.format !== FORMAT_CONFIG) p.push('format is not ' + FORMAT_CONFIG);
    if (!c) return p;
    if (typeof c.network_passphrase !== 'string' || !/;/.test(c.network_passphrase)) p.push('network_passphrase is missing');
    if (/Public Global Stellar Network/.test(c.network_passphrase || '')) p.push('the public network is refused: testnet only');
    if (!C_RE.test(c.contract || '')) p.push('contract is not a C… address');
    if (!Array.isArray(c.assets) || c.assets.length !== 2 || [0, 1].some(function (k) { return !c.assets.some(function (a) { return a && a.class === k; }); })) p.push('assets must be the two classes, 0 (simulated) and 1 (live)');
    (c.assets || []).forEach(function (a, i) { if (!a || !G_RE.test(a.account || '') || !C_RE.test(a.contract || '') || !/^[A-Za-z0-9]{1,12}$/.test(a.code || '')) p.push('assets[' + i + '] needs code, account (G…) and contract (C…)'); });
    var rl = c.relay || {};
    if (!['account', 'proposer', 'verifier'].every(function (k) { return G_RE.test(rl[k] || ''); })) p.push('relay needs account, proposer and verifier (G…)');
    if (!Array.isArray(c.sites) || !c.sites.length) p.push('sites must list at least one site');
    var ids = {};
    (c.sites || []).forEach(function (s, i) {
      if (!s || !HEX64.test(s.id || '') || [0, 1, 2].indexOf(s.level) < 0) { p.push('sites[' + i + '] needs id (64 hex) and level (0, 1 or 2)'); return; }
      if (ids[s.id]) p.push('sites[' + i + '] repeats site ' + s.id.slice(0, 12) + '…');
      ids[s.id] = true;
      if (s.anchors && s.simulated) p.push('sites[' + i + '] has both anchors and simulated: a site is backed one way or the other');
      else if (s.simulated) {
        if (s.level !== 0) p.push('sites[' + i + '] is simulated, so its level must be 0 (simulated input)');
        if (typeof s.simulated.batches !== 'string' || !s.simulated.batches) p.push('sites[' + i + '].simulated needs batches (the URL of its batch files)');
      } else {
        var an = s.anchors || {};
        if (!['account', 'proposer', 'verifier', 'third'].every(function (k) { return G_RE.test(an[k] || ''); })) p.push('sites[' + i + '].anchors needs account, proposer, verifier and third (G…)');
      }
    });
    if (typeof c.archive !== 'string' || !c.archive) p.push('archive (the events/ URL) is missing');
    if (c.archive_published != null && !/^\d{4}-\d{2}-\d{2}$/.test(c.archive_published)) p.push('archive_published must be a UTC date (YYYY-MM-DD)');
    return p;
  }

  /**
   * Everything the reconciliation needs, archive first, then Horizon: an anchor that appears after the
   * archive was read is only waiting, never a fault, and an archived accrual always finds its anchor.
   * A demo config (demo: true) carries a `snapshot` of Horizon answers instead, and its own `now`.
   * @param {string} configUrl
   * @param {{timeoutMs?:number, via?:string, horizon?:string, getText?:function(string):Promise<string|null>, onProgress?:function(string)}} [opt]
   */
  async function load(configUrl, opt) {
    opt = opt || {};
    var say = opt.onProgress || function () {};
    var get = opt.getText || getTextTwice;
    var json = async function (u) { var t = await get(u, opt.timeoutMs); return t == null ? null : JSON.parse(t); };
    var here = typeof location !== 'undefined' ? location.href : undefined;
    var config = await json(new URL(configUrl, here).href);
    if (config == null) throw new Error(configUrl + ': not found');
    var cp = checkConfig(config);
    if (cp.length) throw new Error('config: ' + cp.join('; '));
    if (config.demo && typeof config.snapshot !== 'string') throw new Error('config: a demo needs its snapshot');
    var base = new URL(config.archive, new URL(configUrl, here)).href;
    var pinned = PIN && PIN.pinBase ? await PIN.pinBase(base, { via: opt.via, timeoutMs: opt.timeoutMs }) : { base: base, commit: null };
    say('archive');
    var nFetched = 0;
    var headerText = await get(joinUrl(pinned.base, 'archive.json'), opt.timeoutMs), manifestText = await get(joinUrl(pinned.base, 'manifest.jsonl'), opt.timeoutMs);
    if (headerText == null && manifestText == null && !config.archive_published) {
      var none = new Error('there is no event archive at ' + base + ' now: it is not published, so nothing was reconciled');
      none.code = NOT_PUBLISHED; none.url = base;
      throw none;
    }
    var ahead = readAhead(manifestText, function (rel) { return get(joinUrl(pinned.base, rel), opt.timeoutMs); });
    var archive = await verifyArchive({
      header: headerText,
      manifest: manifestText,
      segment: function (rel) { nFetched++; if (nFetched % 10 === 0) say('segments ' + nFetched); return ahead(rel); },
    });
    var gone = headerText == null && manifestText == null ? { since: config.archive_published, url: base } : null;   // public once, and now not there
    if (gone) archive.problems.push('the archive was public since ' + config.archive_published + ' and is not at ' + base + ' now');
    var h = { accounts: {}, assets: {}, anchors: {} };
    if (config.demo) {
      say('snapshot');
      var snap = await json(new URL(config.snapshot, new URL(configUrl, here)).href);
      if (!snap) throw new Error('demo snapshot not found');
      h = snap;
    } else {
      var hz = opt.horizon || config.horizon || 'https://horizon-testnet.stellar.org';
      say('horizon');
      var accts = [config.relay.account].concat(config.assets.map(function (a) { return a.account; }));
      for (var i = 0; i < accts.length; i++) {
        try { h.accounts[accts[i]] = await R2.fetchAccount(hz, accts[i]); } catch (e) { if (/not found/.test(e.message)) h.accounts[accts[i]] = null; else throw e; }
      }
      for (var k = 0; k < config.assets.length; k++) { var a = config.assets[k]; h.assets[a.code + ':' + a.account] = await fetchAssetRecord(hz, a.code, a.account); }
      for (var s = 0; s < config.sites.length; s++) {
        if (!config.sites[s].anchors) continue;
        var acct = config.sites[s].anchors.account;
        if (!h.anchors[acct]) { say('anchors'); h.anchors[acct] = await R2.fetchAnchors(hz, acct); }
      }
    }
    /* simulated sites: the batch file of every archived accrual, by its hash (content-addressed, so no pin is needed) */
    var simulated = {};
    config.sites.forEach(function (sc) { if (sc.simulated) simulated[sc.id] = { base: new URL(sc.simulated.batches, new URL(configUrl, here)).href, files: {} }; });
    var wanted = [];
    archive.events.forEach(function (e) {
      if (e.contract_id !== config.contract) return;
      var p;
      try { p = parseEvent(e, config, {}); } catch (x) { return; }   // reconcile() reports it
      if (p.kind === 'accrued' && simulated[p.site] && !(p.batch_hash in simulated[p.site].files)) { simulated[p.site].files[p.batch_hash] = null; wanted.push([p.site, p.batch_hash]); }
    });
    for (var b = 0; b < wanted.length; b++) {
      if (b % 10 === 0) say('batches ' + b);
      var sim = simulated[wanted[b][0]];
      sim.files[wanted[b][1]] = await get(joinUrl(sim.base, wanted[b][1] + '.json'), opt.timeoutMs);
    }
    return { config: config, archive: archive, archive_gone: gone, horizon: h, simulated: simulated, commit: pinned.commit, base: pinned.base, read_at: config.demo && config.now ? config.now : new Date().toISOString() };
  }

  /* == reconciling == */

  function hb(h) { return unhex(h); }
  async function accrualDigest(prev, site, seq, cum, level, batch) {
    return shaHex(cat([utf8(N.TAG_ACCRUE), hb(prev), hb(site), be(seq, 8), be(cum, 16), be(level, 4), hb(batch)]));
  }
  async function rangeCommitment(site, klass, start, end, statement) {
    return shaHex(cat([utf8(N.TAG_CLOSE), hb(site), be(klass, 4), be(start, 16), be(end, 16), hb(statement)]));
  }

  /** The contract's site id for a site label. */
  async function siteIdOf(label) { return shaHex(utf8(SITE_TAG + label)); }

  /**
   * A simulated batch file against the accrual that carries its hash: { ok, code, why }. code is
   * 'no-file' (not published) or 'file-differs' (its bytes or what it says are not the accrual's).
   * The file's bytes are hashed as published (UTF-8, no byte-order mark); site is the label, or
   * site_id the 64-hex id; seq a whole number; cumulative_mwh a whole number as a decimal string.
   * @param {string|null} text
   * @param {{site:string, seq:bigint, cumulative_mwh:bigint, batch_hash:string}} x
   */
  async function checkBatch(text, x) {
    var name = x.batch_hash.slice(0, 12) + '….json';
    var no = function (why) { return { ok: false, code: 'file-differs', why: name + ' ' + why }; };
    if (text == null) return { ok: false, code: 'no-file', why: 'batch file ' + name + ' is not published' };
    var h = await shaHex(utf8(text));
    if (h !== x.batch_hash) return no('hashes to ' + h.slice(0, 12) + '…, not to the batch hash');
    var f;
    try { f = JSON.parse(text); } catch (e) { return no('is not JSON'); }
    if (!f || typeof f !== 'object' || Array.isArray(f)) return no('is not a JSON object');
    if (f.format !== FORMAT_BATCH) return no('is not ' + FORMAT_BATCH);
    if (f.data_class !== 'simulated') return no('says data_class ' + JSON.stringify(f.data_class) + ', not "simulated"');
    if (f.site == null && f.site_id == null) return no('names no site (site or site_id)');
    if (f.site_id != null && String(f.site_id).toLowerCase() !== x.site) return no('is for site ' + String(f.site_id).slice(0, 12) + '…, not ' + x.site.slice(0, 12) + '…');
    if (f.site != null && (typeof f.site !== 'string' || !f.site || await siteIdOf(f.site) !== x.site)) return no('is for site "' + f.site + '", not ' + x.site.slice(0, 12) + '…');
    var whole = function (v) { return (typeof v === 'number' && Number.isSafeInteger(v) && v >= 0) || (typeof v === 'string' && /^(0|[1-9][0-9]*)$/.test(v)); };
    if (!whole(f.seq) || BigInt(f.seq) !== x.seq) return no('says seq ' + JSON.stringify(f.seq) + ', the accrual is seq ' + x.seq);
    if (typeof f.cumulative_mwh !== 'string' || !whole(f.cumulative_mwh) || BigInt(f.cumulative_mwh) !== x.cumulative_mwh) return no('says total ' + JSON.stringify(f.cumulative_mwh) + ' mWh, the accrual says ' + x.cumulative_mwh);
    return { ok: true, code: null, why: '' };
  }

  /** One archived event → what it says, or an Error when it is not an event these contracts are meant to write. */
  function parseEvent(e, cfg, assetsByContract) {
    if (e.type !== 'contract') throw new Error('event type ' + e.type);
    var topics = e.topic.map(decodeScVal), value = e.value == null ? null : decodeScVal(e.value);
    var name = want(topics[0], 'symbol', 'first topic');
    if (e.contract_id === cfg.contract) {
      if (name === N.ACCRUED) {
        if (topics.length !== 2) throw new Error('accrual event with ' + topics.length + ' topics');
        var a = record(value, { seq: 'u64', cumulative_mwh: 'u128', accrued_wh: 'u128', level: 'u32', batch_hash: 'hash', digest: 'hash' }, 'accrual');
        a.kind = 'accrued'; a.site = bytes32(topics[1], 'site id'); return a;
      }
      if (name === N.CLOSED) {
        if (topics.length !== 3) throw new Error('statement event with ' + topics.length + ' topics');
        var r = record(value, { class: 'u32', start_wh: 'u128', end_wh: 'u128', commitment: 'hash' }, 'statement');
        r.kind = 'closed'; r.site = bytes32(topics[1], 'site id'); r.statement = bytes32(topics[2], 'statement hash'); return r;
      }
      throw new Error('the QWATT contract wrote an unknown event "' + name + '"');
    }
    var asset = assetsByContract[e.contract_id];
    if (!asset) throw new Error('contract ' + e.contract_id + ' is not in the config');
    var label = want(topics[topics.length - 1], 'string', 'asset name topic');
    if (label !== asset.code + ':' + asset.account) throw new Error('asset contract names itself ' + label);
    var ev = { kind: 'asset-other', name: name, asset: asset };
    if ((name === N.CREATE || name === N.DESTROY || name === N.ADMIN) && topics.length === 3) {
      ev.kind = name === N.CREATE ? 'create' : name === N.DESTROY ? 'destroy' : 'admin';
      ev.who = want(topics[1], 'address', 'address topic');
      if (ev.kind === 'admin') ev.new_admin = want(value, 'address', 'new admin');
      else if (value && value.t === 'map') {
        var fm = {};
        (value.v || []).forEach(function (f) { fm[want(f.k, 'symbol', 'asset event field')] = f.v; });
        var keys = Object.keys(fm).sort().join(',');
        if (keys !== 'amount' && !(ev.kind === 'create' && keys === 'amount,to_muxed_id')) throw new Error('asset event body has fields ' + keys);
        ev.amount = want(fm.amount, 'i128', 'amount');
      } else ev.amount = want(value, 'i128', 'amount');
    }
    return ev;
  }

  /**
   * @param {{config:object, archive:object, horizon:{accounts:object, assets:object, anchors:object}, read_at:string}} input  as load() returns it
   * @returns {Promise<{verdict:string, checks:object[], sites:object[], assets:object[], archive:object, read_at:string, demo:boolean, contract:string}>}
   */
  async function reconcile(input) {
    var cfg = input.config, ar = input.archive, hz = input.horizon || { accounts: {}, assets: {}, anchors: {} };
    var lines = {};
    CHECKS.forEach(function (id) { lines[id] = { id: id, state: 'ok', notes: [] }; });
    var broken = function (id, m) { lines[id].state = 'broken'; lines[id].notes.push(m); };
    var pending = function (id, m) { if (lines[id].state === 'ok') lines[id].state = 'pending'; lines[id].notes.push(m); };

    /* archive and freshness */
    ar.problems.forEach(function (p) { broken('archive', p); });
    ar.gaps.forEach(function (g) { broken('archive', 'declared gap, ledgers ' + g.from_ledger + '–' + g.to_ledger + ': ' + g.reason); });
    var behind = null;
    if (!ar.head) pending('fresh', 'the archive has no window yet');
    else {
      behind = Math.round((Date.parse(input.read_at) - Date.parse(ar.head.closed_at)) / 1000);
      var limit = cfg.fresh_s || 3 * 3600;
      if (behind > limit) pending('fresh', 'the last archived window closed ' + Math.round(behind / 60) + ' min before this read (limit ' + Math.round(limit / 60) + ' min)');
    }

    /* contracts */
    var byContract = {}, byClass = {};
    for (var i = 0; i < cfg.assets.length; i++) {
      var a = cfg.assets[i];
      byContract[a.contract] = a; byClass[a.class] = a;
      var id = await assetContractId(a.code, a.account, cfg.network_passphrase);
      if (id !== a.contract) broken('contracts', a.code + ': the config names ' + a.contract + ', but ' + a.code + ':' + a.account + ' is ' + id + ' on this network');
    }
    if (ar.header) {
      if (ar.header.network_passphrase !== cfg.network_passphrase) broken('contracts', 'the archive is for another network');
      var archived = (ar.header.contracts || []).map(function (c) { return c.id; });
      [cfg.contract].concat(cfg.assets.map(function (x) { return x.contract; })).forEach(function (c) { if (archived.indexOf(c) < 0) broken('contracts', 'the archive does not cover ' + c); });
    }

    /* events, in archive (id) order */
    var sites = {};
    cfg.sites.forEach(function (s) {
      sites[s.id] = { id: s.id, level: s.level, klass: s.level === 0 ? 0 : 1, next: 0n, digest: ZERO64, cum: 0n, accrued: 0n, closed: 0n, accruals: [], statements: [] };
    });
    var seenStatements = {}, txAsset = {}, assetEvents = [];
    var parsed = [];
    ar.events.forEach(function (e) {
      try { parsed.push({ e: e, p: parseEvent(e, cfg, byContract) }); }
      catch (x) { broken('events', e.id + ': ' + x.message); }
    });
    for (var k = 0; k < parsed.length; k++) {
      var e = parsed[k].e, p = parsed[k].p, at = e.id + ' (ledger ' + e.ledger + ')';
      if (p.asset) { p.e = e; assetEvents.push(p); (txAsset[e.tx_hash] = txAsset[e.tx_hash] || []).push(p); continue; }
      var s = sites[p.site];
      if (!s) { broken(p.kind === 'accrued' ? 'accruals' : 'ranges', at + ': an event for a site that is not in the config'); continue; }
      if (p.kind === 'accrued') {
        if (p.seq !== s.next) broken('accruals', at + ': accrual seq ' + p.seq + ', expected ' + s.next);
        if (p.cumulative_mwh < s.cum) broken('accruals', at + ': the total goes down (' + s.cum + ' → ' + p.cumulative_mwh + ' mWh)');
        if (p.accrued_wh !== p.cumulative_mwh / MWH_PER_WH) broken('accruals', at + ': accrued ' + p.accrued_wh + ' Wh ≠ floor(' + p.cumulative_mwh + ' / 1000)');
        if (p.level !== s.level) broken('accruals', at + ': level ' + p.level + ', the site is level ' + s.level);
        var d = await accrualDigest(s.digest, s.id, p.seq, p.cumulative_mwh, p.level, p.batch_hash);
        if (d !== p.digest) broken('accruals', at + ': the digest does not chain (recomputed ' + d.slice(0, 12) + '…)');
        s.next = p.seq + 1n; s.digest = p.digest; s.cum = p.cumulative_mwh; s.accrued = p.accrued_wh;
        s.accruals.push({ seq: p.seq, batch_hash: p.batch_hash, cumulative_mwh: p.cumulative_mwh, accrued_wh: p.accrued_wh, ledger: e.ledger, tx_hash: e.tx_hash, closed_at: e.closed_at });
        continue;
      }
      /* a statement closing a range */
      var want0 = s.closed;
      if (p.class !== s.klass) broken('ranges', at + ': class ' + p.class + ', the site is class ' + s.klass);
      if (p.end_wh <= p.start_wh) broken('ranges', at + ': empty range ' + p.start_wh + '–' + p.end_wh);
      if (p.start_wh < want0) broken('ranges', at + ': range starts at ' + p.start_wh + ' Wh, overlapping the one before (next free Wh: ' + want0 + ')');
      if (p.start_wh > want0) broken('ranges', at + ': range starts at ' + p.start_wh + ' Wh, leaving a hole (next free Wh: ' + want0 + ')');
      if (p.end_wh > s.accrued) broken('ranges', at + ': range ends at ' + p.end_wh + ' Wh, past the ' + s.accrued + ' Wh accrued before it');
      if (seenStatements[p.statement]) broken('ranges', at + ': statement ' + p.statement.slice(0, 12) + '… used twice');
      seenStatements[p.statement] = true;
      var c = await rangeCommitment(s.id, p.class, p.start_wh, p.end_wh, p.statement);
      if (c !== p.commitment) broken('ranges', at + ': the commitment does not match its fields');
      var cover = s.accruals.filter(function (x) { return x.accrued_wh >= p.end_wh; })[0];
      s.statements.push({ statement: p.statement, start_wh: p.start_wh, end_wh: p.end_wh, class: p.class, commitment: p.commitment, ledger: e.ledger, tx_hash: e.tx_hash,
        closed_at: e.closed_at, through_accrual: cover ? cover.seq : null, accruals_before: s.accruals.length });
      if (p.end_wh > s.closed) s.closed = p.end_wh;
      /* its pair: exactly one create then one destroy of the range's units, on its class's asset, in this transaction, before this event */
      var units = (p.end_wh - p.start_wh) * UNITS_PER_WH, asset = byClass[p.class];
      var mine = (txAsset[e.tx_hash] || []).filter(function (x) { return !x.used && x.e.id < e.id; });
      var ok = mine.length === 2 && mine[0].kind === 'create' && mine[1].kind === 'destroy' &&
        mine.every(function (x) { return asset && x.asset === asset && x.who === cfg.contract && x.amount === units; });
      if (!ok) broken('pairs', at + ': the transaction does not hold exactly one create then one destroy of this range, by the contract, on ' + (asset ? asset.code : '?') +
        ' (found: ' + (mine.map(function (x) { return x.kind + ' on ' + x.asset.code + (x.amount === units ? '' : ', another size'); }).join('; ') || 'none') + ')');
      mine.forEach(function (x) { x.used = true; });
    }
    var created = {}, destroyed = {};
    cfg.assets.forEach(function (x) { created[x.code] = 0n; destroyed[x.code] = 0n; });
    assetEvents.forEach(function (x) {
      var at = x.e.id + ' (ledger ' + x.e.ledger + ')';
      if (x.kind === 'create') created[x.asset.code] += x.amount;
      if (x.kind === 'destroy') destroyed[x.asset.code] += x.amount;
      if (x.kind === 'admin') { if (x.new_admin !== cfg.contract) broken('pairs', at + ': ' + x.asset.code + ' admin set to ' + x.new_admin + ', not the QWATT contract'); return; }
      if (x.kind === 'asset-other') { broken('pairs', at + ': ' + x.asset.code + ' event "' + x.name + '" outside any statement'); return; }
      if (!x.used) broken('pairs', at + ': ' + x.asset.code + ' ' + x.kind + ' outside any statement');
    });
    cfg.assets.forEach(function (x) { if (created[x.code] !== destroyed[x.code]) broken('zero', x.code + ': in the archive, what was created and what was destroyed do not net to zero'); });

    /* accruals against anchors, or against published batch files (simulated sites) */
    var siteOut = [];
    for (var si = 0; si < cfg.sites.length; si++) {
      var sc = cfg.sites[si], st = sites[sc.id];
      if (sc.simulated) {
        var sim = (input.simulated || {})[sc.id] || { base: null, files: {} };
        for (var j = 0; j < st.accruals.length; j++) {
          var xa = st.accruals[j];
          var fc = await checkBatch(sim.files[xa.batch_hash], { site: sc.id, seq: xa.seq, cumulative_mwh: xa.cumulative_mwh, batch_hash: xa.batch_hash });
          xa.batch_url = sim.base ? joinUrl(sim.base, xa.batch_hash + '.json') : null;
          xa.sim_ok = fc.ok; xa.sim_problem = fc.code;
          if (!fc.ok) broken('simulated', 'site ' + sc.id.slice(0, 8) + '… accrual ' + xa.seq + ': ' + fc.why);
        }
        siteOut.push({ id: st.id, level: st.level, class: st.klass, simulated: true, accruals: st.accruals, statements: st.statements, anchors: 0, waiting: 0, late: 0,
          modes: { normal: 0, 'stand-in': 0, broken: 0 }, accrued_wh: st.accrued, closed_wh: st.closed, open_wh: st.accrued - st.closed, cumulative_mwh: st.cum });
        continue;
      }
      var anchors = hz.anchors[sc.anchors.account];
      var roles = { proposer: sc.anchors.proposer, verifier: sc.anchors.verifier, third: sc.anchors.third };
      if (!Array.isArray(anchors)) { broken('anchors', 'no anchors were read for ' + sc.anchors.account); anchors = []; }
      var modes = { normal: 0, 'stand-in': 0, broken: 0 };
      for (var n = 0; n < anchors.length; n++) {
        var cl = await R2.classify(anchors[n], roles);
        anchors[n].mode = cl.mode; anchors[n].signed_by = cl.signed_by; modes[cl.mode]++;
        if (cl.mode === 'broken') broken('anchors', 'anchor ' + n + ' (' + String(anchors[n].tx_hash).slice(0, 12) + '…) is signed ' + cl.signed_by + ', not proposer+verifier or proposer+third');
      }
      st.accruals.forEach(function (x) {
        var an = anchors[Number(x.seq)];
        if (!an) { broken('anchors', 'accrual ' + x.seq + ' has no anchor ' + x.seq + ' on ' + sc.anchors.account.slice(0, 8) + '…'); return; }
        x.anchor_tx = an.tx_hash; x.anchor_mode = an.mode; x.anchor_signed_by = an.signed_by;
        x.anchor_ok = an.sha256 === x.batch_hash && an.cumulative_mwh != null && BigInt(an.cumulative_mwh) === x.cumulative_mwh;
        if (an.sha256 !== x.batch_hash) broken('anchors', 'accrual ' + x.seq + ': batch hash ' + x.batch_hash.slice(0, 12) + '…, anchor ' + x.seq + ' wrote ' + String(an.sha256).slice(0, 12) + '…');
        if (an.cumulative_mwh == null || BigInt(an.cumulative_mwh) !== x.cumulative_mwh) broken('anchors', 'accrual ' + x.seq + ': total ' + x.cumulative_mwh + ' mWh, anchor ' + x.seq + ' wrote ' + an.cumulative_mwh);
      });
      var waiting = anchors.length - st.accruals.length;
      /* an anchor the archive should already hold the accrual of: at or before the last archived window, less the grace */
      var late = anchors.slice(st.accruals.length).filter(function (x) { return ar.head && Number(x.ledger) <= ar.head.ledger - GRACE_LEDGERS; }).length;
      var count = function (n) { return n + ' anchor' + (n === 1 ? '' : 's') + ' of ' + sc.anchors.account.slice(0, 8) + '… not accrued yet'; };
      if (late > 0) pending('anchors', count(late) + ', though older than the archive\'s last window: the relay is behind');
      if (waiting - late > 0) pending('anchors', count(waiting - late) + ' in the archive, and newer than its last window (or within 10 minutes of its end)');
      siteOut.push({ id: st.id, level: st.level, class: st.klass, simulated: false, accruals: st.accruals, statements: st.statements, anchors: anchors.length, waiting: Math.max(0, waiting), late: late, modes: modes,
        accrued_wh: st.accrued, closed_wh: st.closed, open_wh: st.accrued - st.closed, cumulative_mwh: st.cum });
    }
    if (!siteOut.some(function (x) { return x.accruals.length; })) pending('accruals', 'no accrual archived yet');

    /* Horizon: nothing held, asset accounts locked, relay 2-of-2 */
    var assetOut = [];
    cfg.assets.forEach(function (x) {
      var rec = hz.assets[x.code + ':' + x.account], held = [];
      if (rec) {
        Object.keys(rec).forEach(function (f) { if (/amount$/.test(f) && Number(rec[f]) !== 0) held.push(f); });
        var b = rec.balances || {};
        Object.keys(b).forEach(function (f) { if (Number(b[f]) !== 0) held.push(f); });
      }
      if (held.length) broken('zero', x.code + ': Horizon shows units held (' + held.join(', ') + ')');
      var acct = hz.accounts[x.account], lockedOk = false;
      if (!acct) broken('locked', x.code + ': account ' + x.account.slice(0, 8) + '… not found on Horizon');
      else {
        var signers = acct.signers || [], master = signers.filter(function (g) { return g.key === x.account; })[0];
        var others = signers.filter(function (g) { return g.key !== x.account && g.weight > 0; });
        lockedOk = (!master || master.weight === 0) && !others.length;
        if (!lockedOk) broken('locked', x.code + ': account ' + x.account.slice(0, 8) + '… can still sign (master weight ' + (master ? master.weight : '?') + ', ' + others.length + ' other signer' + (others.length === 1 ? '' : 's') + ')');
      }
      assetOut.push({ code: x.code, class: x.class, account: x.account, contract: x.contract, created: created[x.code], destroyed: destroyed[x.code], held: held, listed: !!rec, locked: lockedOk });
    });
    var ra = hz.accounts[cfg.relay.account];
    if (!ra) broken('relay', 'relay account not found on Horizon');
    else {
      var t = ra.thresholds || {}, sg = ra.signers || [], m = sg.filter(function (g) { return g.key === cfg.relay.account; })[0];
      var rest = sg.filter(function (g) { return g.key !== cfg.relay.account && g.weight > 0; }).map(function (g) { return g.key + ':' + g.weight; }).sort();
      var expect = [cfg.relay.proposer + ':1', cfg.relay.verifier + ':1'].sort();
      if (t.low_threshold !== 2 || t.med_threshold !== 2 || t.high_threshold !== 2) broken('relay', 'thresholds ' + t.low_threshold + '/' + t.med_threshold + '/' + t.high_threshold + ', expected 2/2/2');
      if (m && m.weight !== 0) broken('relay', 'master key weight ' + m.weight + ', expected 0');
      if (rest.join(',') !== expect.join(',')) broken('relay', 'signers are not exactly the proposer and the verifier, weight 1 each');
    }

    var checks = CHECKS.map(function (id) { return lines[id]; });
    var verdict = checks.some(function (x) { return x.state === 'broken'; }) ? 'BROKEN' : checks.some(function (x) { return x.state === 'pending'; }) ? 'PENDING' : 'RECONCILED';
    return { verdict: verdict, archive_gone: input.archive_gone || null, checks: checks, sites: siteOut, assets: assetOut, demo: !!cfg.demo, contract: cfg.contract, read_at: input.read_at, commit: input.commit || null,
      archive: { windows: ar.windows, events: ar.events.length, gaps: ar.gaps.length, head: ar.head, behind_s: behind, genesis_ledger: ar.header ? ar.header.genesis_ledger : null } };
  }

  async function run(configUrl, opt) { return reconcile(await load(configUrl, opt)); }

  /* == one statement against the batches behind its range (comprobar.html) == */
  var PROOF_LINES = ['archive', 'contracts', 'events', 'accruals', 'anchors', 'simulated', 'ranges', 'pairs'];
  /**
   * Where one statement's watt-hours come from, in a reconciliation report: the statement's record in the event
   * archive, the accruals whose watt-hours its range covers (accrual n covers [Wh after n-1, Wh after n)), and
   * each accrual's anchor, or, for a simulated site, its published batch file. `want` is what the statement gives, recomputed in the visitor's browser:
   * { site_id, class, start_wh, end_wh, statement_hash, commitment }.
   * state: 'ok' · 'pending' (the archive does not hold the statement yet) · 'broken' · 'other-site' (the
   * configuration does not list the statement's site). Problems are codes, worded by the page.
   */
  function proveStatement(rep, want) {
    var out = { state: 'ok', problems: [], record: null, batches: [], covered_wh: 0n, verdict: rep.verdict, lines: [], simulated: false };
    var bad = function (code, vars) { out.state = 'broken'; out.problems.push({ code: code, vars: vars || {} }); };
    rep.checks.forEach(function (c) { if (PROOF_LINES.indexOf(c.id) >= 0 && c.state === 'broken') out.lines.push(c.id); });
    var id = String(want.site_id || '').toLowerCase(), hash = String(want.statement_hash || '').toLowerCase();
    var start = BigInt(want.start_wh), end = BigInt(want.end_wh);
    var s = rep.sites.filter(function (x) { return x.id === id; })[0];
    if (!s) { out.state = 'other-site'; return out; }
    out.simulated = !!s.simulated;
    var rec = s.statements.filter(function (x) { return x.statement === hash; })[0];
    /* only the accruals archived before the statement can back it */
    var before = rec ? s.accruals.slice(0, rec.accruals_before) : s.accruals, prev = 0n;
    before.forEach(function (x) {
      var from = prev, to = x.accrued_wh; prev = to;
      if (!(from < end && to > start)) return;
      var a = from > start ? from : start, b = to < end ? to : end;
      out.covered_wh += b - a;
      out.batches.push({ seq: x.seq, from_wh: a, to_wh: b, batch_hash: x.batch_hash, cumulative_mwh: x.cumulative_mwh, ledger: x.ledger, tx_hash: x.tx_hash,
        anchor_tx: x.anchor_tx || null, anchor_mode: x.anchor_mode || null, anchor_signed_by: x.anchor_signed_by || null, anchor_ok: !!x.anchor_ok,
        batch_url: x.batch_url || null, sim_ok: !!x.sim_ok, sim_problem: x.sim_problem || null });
    });
    if (!rec) {
      out.state = 'pending'; out.problems.push({ code: 'not-archived', vars: {} });
      if (out.lines.length) bad('lines', { l: out.lines.join(', ') });
      return out;
    }
    out.record = rec;
    if (rec.start_wh !== start || rec.end_wh !== end) bad('range', { a: String(rec.start_wh), b: String(rec.end_wh) });
    if (Number(rec['class']) !== Number(want['class'])) bad('class', { c: String(rec['class']) });
    if (!want.commitment || rec.commitment !== String(want.commitment).toLowerCase()) bad('commitment');
    if (out.covered_wh !== end - start) bad('uncovered', { n: String(end - start - out.covered_wh) });
    out.batches.forEach(function (b) {
      if (out.simulated) { if (!b.sim_ok) bad(b.sim_problem === 'no-file' ? 'no-file' : 'file-differs', { s: String(b.seq) }); return; }
      if (!b.anchor_tx) bad('no-anchor', { s: String(b.seq) });
      else if (!b.anchor_ok) bad('anchor-differs', { s: String(b.seq) });
      else if (b.anchor_mode !== 'normal' && b.anchor_mode !== 'stand-in') bad('anchor-signers', { s: String(b.seq) });
    });
    if (out.lines.length) bad('lines', { l: out.lines.join(', ') });
    return out;
  }

  return { NOT_PUBLISHED: NOT_PUBLISHED, FORMAT_CONFIG: FORMAT_CONFIG, FORMAT_BATCH: FORMAT_BATCH, CHECKS: CHECKS, checkBatch: checkBatch, siteIdOf: siteIdOf, UNITS_PER_WH: UNITS_PER_WH, load: load, reconcile: reconcile, run: run, proveStatement: proveStatement, verifyArchive: verifyArchive,
    decodeScVal: decodeScVal, assetContractId: assetContractId, checkConfig: checkConfig, accrualDigest: accrualDigest, rangeCommitment: rangeCommitment, eventLine: eventLine, manifestLine: manifestLine };
}));
