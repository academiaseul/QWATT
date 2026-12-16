/**
 * QWATT · the published QWATT contract on Stellar testnet (evidence/testnet/contract.json).
 *
 * One file says which contract is QWATT's: before the setup ceremony (17 or 18 Dec 2026) its status is "pending";
 * after it, ops/contract-record.js writes it from the ceremony's own config and its check (C1–C5, with C4b and C4c
 * for both assets). The pages that read a contract (comprobar.html, constancia.html, reconcile.html) judge every
 * contract they are given against this file: a statement, a record or a reconciliation run on any other contract
 * proves nothing about QWATT, because anyone can deploy a contract that answers whatever they like.
 *
 * Browser: QWATT_CONTRACT. Node: module.exports (ops/contract-record.test.js). No network in Node.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.QWATT_CONTRACT = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var PATH = '/evidence/testnet/contract.json';
  var FORMAT = 'qwatt-contract/v1';
  var TESTNET = 'Test SDF Network ; September 2015';
  var C_RE = /^C[A-Z2-7]{55}$/, G_RE = /^G[A-Z2-7]{55}$/, HEX64 = /^[0-9a-f]{64}$/, DAY = /^\d{4}-\d{2}-\d{2}$/;
  /* every check qwatt-soroban `ceremony.mjs check` reports, in its order. C4b: each asset's origin account has the
     home domain qwatt.org. C4c: that account carries no authorization flag. */
  var CHECKS = ['C1', 'C5', 'C2', 'C3-live', 'C4-live', 'C4b-live', 'C4c-live', 'C3-sim', 'C4-sim', 'C4b-sim', 'C4c-sim'];
  var STEPS = ['gov-setup', 'relay-setup', 'sac-live', 'sac-sim', 'wasm-upload', 'contract-deploy', 'admin-live', 'admin-sim', 'lock-live', 'lock-sim'];
  /* where a published reconciliation config may live: this site, or the founders' GitHub */
  var CONFIG_RE = /^(\/evidence\/[A-Za-z0-9._\/-]+\.json|https:\/\/raw\.githubusercontent\.com\/academiaseul\/[A-Za-z0-9._\/-]+\.json)$/;

  /** Every problem with a contract file; [] when it is valid. */
  function validate(f) {
    var p = [];
    if (!f || typeof f !== 'object') return ['not a JSON object'];
    if (f.format !== FORMAT) p.push('format must be ' + FORMAT);
    if (f.network !== 'testnet' || f.network_passphrase !== TESTNET) p.push('network must be testnet');
    if (f.status === 'pending') {
      if (f.contract != null) p.push('a pending file names no contract');
      return p;
    }
    if (f.status !== 'live') { p.push('status must be pending or live'); return p; }
    if (!C_RE.test(f.contract || '')) p.push('contract must be a C… address');
    if (!HEX64.test(f.wasm_sha256 || '')) p.push('wasm_sha256 must be 64 hex characters');
    if (!DAY.test(f.deployed || '')) p.push('deployed must be a YYYY-MM-DD date');
    var g = f.governance || {}, r = f.relay || {};
    if (!G_RE.test(g.account || '') || !Array.isArray(g.signers) || g.signers.length !== 3 || !g.signers.every(function (k) { return G_RE.test(k); })) p.push('governance needs an account and three signers (G…)');
    if (!['account', 'proposer', 'verifier'].every(function (k) { return G_RE.test(r[k] || ''); })) p.push('relay needs account, proposer and verifier (G…)');
    var a = Array.isArray(f.assets) ? f.assets : [];
    var classes = a.map(function (x) { return x && x['class']; }).sort().join(',');
    if (a.length !== 2 || classes !== '0,1' || !a.every(function (x) { return x && x.code && G_RE.test(x.account || '') && C_RE.test(x.contract || ''); })) p.push('assets must be the simulated (class 0) and live (class 1) asset, each with code, account (G…) and contract (C…)');
    var cer = f.ceremony || {}, ch = Array.isArray(cer.checks) ? cer.checks : [];
    CHECKS.forEach(function (id) {
      var c = ch.filter(function (x) { return x && x.id === id; })[0];
      if (!c || c.result !== 'PASS') p.push('ceremony check ' + id + ' must be PASS');
    });
    var tx = Array.isArray(cer.transactions) ? cer.transactions : [];
    if (tx.length !== STEPS.length || !tx.every(function (x, i) { return x && x.step === STEPS[i] && HEX64.test(x.tx_hash || ''); })) p.push('ceremony.transactions must list the ten steps in order, each with its tx_hash');
    if (f.reconcile_config != null && !CONFIG_RE.test(f.reconcile_config)) p.push('reconcile_config must be a .json under /evidence/ or on raw.githubusercontent.com/academiaseul/');
    return p;
  }

  /**
   * Read the published file. Never rejects: { state: 'live' | 'pending' | 'unreadable', record, problems }.
   * getText(url) → Promise<string|null> (null: not found); the browser default is a GET with no cache.
   */
  function load(getText) {
    var get = getText || function (u) {
      return fetch(u, { cache: 'no-store' }).then(function (r) { if (r.status === 404) return null; if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); });
    };
    return Promise.resolve().then(function () { return get(PATH); }).then(function (t) {
      if (t == null) return { state: 'unreadable', record: null, problems: [PATH + ' is missing'] };
      var f;
      try { f = JSON.parse(t); } catch (e) { return { state: 'unreadable', record: null, problems: ['not JSON: ' + e.message] }; }
      var p = validate(f);
      if (p.length) return { state: 'unreadable', record: null, problems: p };
      return { state: f.status, record: f, problems: [] };
    }, function (e) { return { state: 'unreadable', record: null, problems: [e && e.message ? e.message : String(e)] }; });
  }

  /**
   * Is this contract QWATT's?  'ok' | 'other' | 'pending' (nothing published yet) | 'unreadable' | 'missing' (not a C… address).
   */
  function judge(info, contract) {
    contract = String(contract || '').trim();
    if (!info || info.state === 'unreadable') return 'unreadable';
    if (info.state === 'pending') return 'pending';
    if (!C_RE.test(contract)) return 'missing';
    return contract === info.record.contract ? 'ok' : 'other';
  }

  /** The published reconciliation config, or null. */
  function configUrl(info) { return info && info.state === 'live' && info.record.reconcile_config ? info.record.reconcile_config : null; }

  return { PATH: PATH, FORMAT: FORMAT, TESTNET: TESTNET, CHECKS: CHECKS, STEPS: STEPS, validate: validate, load: load, judge: judge, configUrl: configUrl };
}));
