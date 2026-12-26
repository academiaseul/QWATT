/**
 * QWATT · constancia.html: record a statement in the QWATT contract on Stellar testnet.
 *
 *   1. The visitor pastes the statement file and the prepared, unsigned transaction (made by
 *      qwatt-soroban scripts/flows.mjs). QWATT_CONSTANCIA (assets/qwatt-constancia.js), the repository's own code,
 *      recomputes the statement's fingerprint and the exact call, and checks the transaction against
 *      them: source account, one operation, contract, the four arguments, source-account authorization only.
 *   2. Freighter shows the transaction and signs it (or the visitor signs with stellar-cli and pastes it).
 *      The page checks that the signed transaction is the same one, signed by the responsible account,
 *      and sends it to the testnet RPC. It never creates, reads or stores a key.
 *   3. Anyone reads the contract's record for the statement and compares it with the statement.
 * Only the published QWATT contract is accepted (QWATT_CONTRACT, evidence/testnet/contract.json): a transaction
 * to any other contract fails step 1, so the visitor is never asked to sign for a look-alike.
 * Approved exceptions to the site rules: docs/CONSTANCIA-PAGE.md (D-R1 to D-R4).
 */
(function (root) {
  'use strict';
  var d = root.document, S = root.QWATT_SITE, C = root.QWATT_CONSTANCIA, CT = root.QWATT_CONTRACT;
  if (!d || !S || !C) return;
  var pair = S.pair, esc = S.esc;
  var RPC = 'https://soroban-testnet.stellar.org';
  var PASSPHRASE = 'Test SDF Network ; September 2015';
  var EXPLORER = 'https://stellar.expert/explorer/testnet';
  function $(id) { return d.getElementById(id); }
  var pub = null;   // Promise of the published contract: { state: live | pending | unreadable, record, problems }
  function published() { if (!pub) pub = CT ? CT.load() : Promise.resolve({ state: 'unreadable', record: null, problems: ['assets/qwatt-contract.js did not load'] }); return pub; }

  /* ───────────── words (every es: has its en: on the same line) ───────────── */
  var T = {
    vOk: { es: '✓ TODO COINCIDE: SE PUEDE FIRMAR', en: '✓ EVERYTHING MATCHES: READY TO SIGN' },
    vBad: { es: '✗ NO FIRMES ESTA TRANSACCIÓN', en: '✗ DO NOT SIGN THIS TRANSACTION' },
    json: { es: 'El archivo de la constancia es JSON válido', en: 'The statement file is valid JSON' },
    format: { es: 'La constancia sigue el formato v1 (campos, rango, el aviso bilingüe de su clase de datos, ningún campo prohibido)', en: 'The statement follows format v1 (fields, range, the bilingual notice of its data class, no forbidden field)' },
    hash: { es: 'Huella de la constancia recalculada en tu navegador', en: 'Statement fingerprint recomputed in your browser' },
    same: { es: 'La huella coincide con la que declara el archivo', en: 'The fingerprint matches the one the file declares' },
    resp: { es: 'El archivo nombra la cuenta responsable del sitio', en: 'The file names the site\'s responsible account' },
    contract: { es: 'Contrato válido (C…)', en: 'Valid contract (C…)' },
    cOk: { es: 'Es el contrato publicado de QWATT', en: 'It is the published QWATT contract' },
    cOther: { es: 'No es el contrato publicado de QWATT ({p}): no firmes una transacción para otro contrato', en: 'It is not the published QWATT contract ({p}): do not sign a transaction for another contract' },
    cPending: { es: 'El contrato de QWATT aún no está publicado: su registro no está en este sitio todavía', en: 'The QWATT contract is not published yet: its record is not on this site yet' },
    cUnread: { es: 'No pudimos leer el contrato publicado ({u}): {m}', en: 'Could not read the published contract ({u}): {m}' },
    tx: { es: 'La transacción hace exactamente esta llamada, desde la cuenta responsable, y nada más', en: 'The transaction makes exactly this call, from the responsible account, and nothing else' },
    range: { es: 'Rango: {a} a {b} Wh ({n} Wh) · datos {c}', en: 'Range: {a} to {b} Wh ({n} Wh) · {c} data' },
    txid: { es: 'Transacción {h}', en: 'Transaction {h}' },
    sim: { es: 'simulados', en: 'simulated' },
    live: { es: 'en vivo', en: 'live' },
    noWallet: { es: 'No encontramos Freighter en este navegador. Instálalo, o firma con stellar-cli (abajo).', en: 'Freighter was not found in this browser. Install it, or sign with stellar-cli (below).' },
    access: { es: 'Freighter: cuenta {a}', en: 'Freighter: account {a}' },
    wrongAcct: { es: 'Freighter tiene seleccionada otra cuenta: elige la cuenta responsable {a}', en: 'Freighter has another account selected: choose the responsible account {a}' },
    refused: { es: 'Freighter no firmó: {m}', en: 'Freighter did not sign: {m}' },
    signedOk: { es: 'Lo firmado es exactamente la transacción comprobada, con la firma de la cuenta responsable', en: 'What was signed is exactly the checked transaction, with the responsible account\'s signature' },
    sending: { es: 'Enviando a Stellar testnet…', en: 'Sending to Stellar testnet…' },
    sent: { es: 'Recibida por la red; esperando confirmación…', en: 'Received by the network; waiting for confirmation…' },
    rejected: { es: 'La red no la aceptó: {m}', en: 'The network did not accept it: {m}' },
    done: { es: 'Confirmada en el ledger {l}', en: 'Confirmed in ledger {l}' },
    failed: { es: 'La transacción falló en la red ({m})', en: 'The transaction failed on the network ({m})' },
    late: { es: 'Sin confirmación después de 90 s: revisa la transacción en stellar.expert antes de reintentar', en: 'No confirmation after 90 s: look the transaction up on stellar.expert before trying again' },
    returned: { es: 'El contrato devolvió la huella esperada del registro', en: 'The contract returned the expected record fingerprint' },
    notReturned: { es: 'El contrato devolvió otra huella: {h}', en: 'The contract returned another fingerprint: {h}' },
    already: { es: 'Esta constancia ya está registrada en el contrato: no hace falta firmar', en: 'This statement is already recorded in the contract: no need to sign' },
    reading: { es: 'Leyendo el registro en el contrato…', en: 'Reading the record in the contract…' },
    recOk: { es: '✓ EL REGISTRO COINCIDE CON LA CONSTANCIA', en: '✓ THE RECORD MATCHES THE STATEMENT' },
    recNone: { es: '✗ NO HAY REGISTRO PARA ESTA CONSTANCIA', en: '✗ NO RECORD FOR THIS STATEMENT' },
    recBad: { es: '✗ EL REGISTRO NO COINCIDE', en: '✗ THE RECORD DOES NOT MATCH' },
    recRow: { es: 'Registro guardado en el ledger {l} · rango {a} a {b} Wh', en: 'Record stored in ledger {l} · range {a} to {b} Wh' },
    rpcErr: { es: 'No pudimos leer Stellar testnet: {m}', en: 'Could not read Stellar testnet: {m}' },
    explorer: { es: 'Ver en stellar.expert', en: 'View on stellar.expert' },
    pasteFirst: { es: 'Primero comprueba la constancia y la transacción (paso 1)', en: 'First check the statement and the transaction (step 1)' },
  };

  /* ───────────── state ───────────── */
  var st = null;   // { statement, fingerprint, expectWh, args, responsible, contract, unsigned, hash }

  function row(ok, words, vars, note) {
    return '<div class="qc-row" data-st="' + (ok === null ? 'wait' : ok ? 'ok' : 'bad') + '"><span class="qc-i" aria-hidden="true">' + (ok === null ? '…' : ok ? '✓' : '✗') + '</span><div>' +
      pair(words, vars) + (note ? '<small>' + esc(note) + '</small>' : '') + '</div></div>';
  }
  function verdict(ok, words) { return '<p class="qc-verdict" data-st="' + (ok ? 'ok' : 'bad') + '">' + pair(words) + '</p>'; }
  function short(h) { return String(h).slice(0, 10) + '…' + String(h).slice(-6); }
  function wh(n) { return S.fmtNum ? S.fmtNum(Number(n)) : String(n); }
  function txLink(h) { return '<a href="' + EXPLORER + '/tx/' + esc(h) + '" target="_blank" rel="noopener">' + pair(T.explorer) + '<span class="q-ext" aria-hidden="true">↗</span><span class="q-vh"><span data-l="es">(abre en una pestaña nueva)</span><span data-l="en">(opens in a new tab)</span></span></a>'; }

  /* ───────────── step 1: check ───────────── */
  function check() {
    st = null;
    $('qcSign').disabled = true; $('qcSendSigned').disabled = true; $('qcRecord').disabled = true;
    return published().then(checkWith);
  }
  function checkWith(info) {
    var out = [], ok = true, file;
    st = null;
    $('qcSign').disabled = true; $('qcSendSigned').disabled = true; $('qcRecord').disabled = true;
    $('qcSend').innerHTML = ''; $('qcRecordOut').innerHTML = '';
    try { file = JSON.parse($('qcStmt').value); out.push(row(true, T.json)); } catch (e) { $('qcChecks').innerHTML = verdict(false, T.vBad) + row(false, T.json, null, e.message); return; }
    var statement = file && file.statement && file.statement.schema ? file.statement : file;
    var args;
    try { args = C.prepare(statement); out.push(row(true, T.format)); } catch (e) { $('qcChecks').innerHTML = verdict(false, T.vBad) + out.join('') + row(false, T.format, null, e.message); return; }
    out.push(row(true, T.hash, null, args.statement_hash));
    var declared = file.statement_hash || file.hash;
    if (declared != null) { var same = declared === args.statement_hash; ok = ok && same; out.push(row(same, T.same, null, same ? '' : String(declared))); }
    out.push(row(true, T.range, { a: wh(args.start_wh), b: wh(args.end_wh), n: wh(args.end_wh - args.start_wh), c: function (lg) { return (args['class'] === 1 ? T.live : T.sim)[lg]; } }));
    var resp = file.responsible || '', contract = ($('qcContract').value || file.contract || (info.state === 'live' ? info.record.contract : '') || '').trim();
    var respOk = /^G[A-Z2-7]{55}$/.test(resp); ok = ok && respOk;
    out.push(row(respOk, T.resp, null, resp || '—'));
    var cOk = /^C[A-Z2-7]{55}$/.test(contract); ok = ok && cOk;
    out.push(row(cOk, T.contract, null, contract || '—'));
    var j = CT ? CT.judge(info, contract) : 'unreadable';
    if (j === 'ok') out.push(row(true, T.cOk));
    else if (j === 'other') out.push(row(false, T.cOther, { p: info.record.contract }));
    else if (j === 'pending') out.push(row(false, T.cPending));
    else if (j === 'unreadable') out.push(row(false, T.cUnread, { u: CT ? CT.PATH : 'assets/qwatt-contract.js', m: info.problems.join('; ') }));
    ok = ok && j === 'ok';
    var unsigned = $('qcTx').value.replace(/\s+/g, '');
    var ins = C.inspect(unsigned, { contract: contract, responsible: resp, passphrase: PASSPHRASE, args: args });
    ok = ok && ins.ok;
    out.push(row(ins.ok, T.tx, null, ins.ok ? '' : ins.reasons.join(' · ')));
    if (ins.hash) out.push(row(ins.ok, T.txid, { h: short(ins.hash) }));
    $('qcChecks').innerHTML = verdict(ok, ok ? T.vOk : T.vBad) + out.join('');
    if (!ok) return;
    st = { statement: statement, args: args, responsible: resp, contract: contract, unsigned: unsigned, hash: ins.hash };
    $('qcSign').disabled = false; $('qcSendSigned').disabled = false; $('qcRecord').disabled = false;
    readRecord(true);
  }

  /* ───────────── the testnet RPC (JSON-RPC; approved exception D-R2/D-R3) ───────────── */
  function rpcCall(method, params) {
    return root.fetch(RPC, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: method, params: params }) })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) { if (j.error) throw new Error(j.error.message || 'RPC error'); return j.result; });
  }

  /* ───────────── step 3: the contract's record ───────────── */
  function readRecord(quiet) {
    if (!st) { $('qcRecordOut').innerHTML = row(false, T.pasteFirst); return Promise.resolve(); }
    if (!quiet) $('qcRecordOut').innerHTML = row(null, T.reading);
    var env = C.viewTx(st.responsible, st.contract, 'statement', [C.scBytes(st.args.statement_hash)], 0);
    return rpcCall('simulateTransaction', { transaction: env }).then(function (res) {
      if (res.error) throw new Error(String(res.error).split('\n')[0]);
      var rec = C.decodeScVal(res.results[0].xdr);
      var r = C.recordOk(st.statement, rec);
      if (quiet) {
        if (rec) { $('qcSign').disabled = true; $('qcSendSigned').disabled = true; $('qcChecks').innerHTML += row(r.ok, T.already); }
        return;
      }
      if (!rec) { $('qcRecordOut').innerHTML = verdict(false, T.recNone); return; }
      $('qcRecordOut').innerHTML = verdict(r.ok, r.ok ? T.recOk : T.recBad) +
        row(r.ok, T.recRow, { l: rec.ledger, a: wh(rec.start_wh), b: wh(rec.end_wh) }, r.ok ? '' : r.reasons.join(' · '));
    }).catch(function (e) { if (!quiet) $('qcRecordOut').innerHTML = row(false, T.rpcErr, { m: e.message }); });
  }

  /* ───────────── step 2: sign in Freighter (extension messaging) and send ───────────── */
  function wallet(type, extra) {
    return new Promise(function (resolve, reject) {
      var id = Date.now() + Math.random(), timer = null;
      function onMsg(ev) {
        var m = ev.data;
        if (ev.source !== root || !m || m.source !== 'FREIGHTER_EXTERNAL_MSG_RESPONSE' || m.messagedId !== id) return;
        root.removeEventListener('message', onMsg); if (timer) root.clearTimeout(timer);
        resolve(m);
      }
      root.addEventListener('message', onMsg);
      if (type === 'REQUEST_CONNECTION_STATUS') timer = root.setTimeout(function () { root.removeEventListener('message', onMsg); resolve({ isConnected: false }); }, 2000);
      var msg = { source: 'FREIGHTER_EXTERNAL_MSG_REQUEST', messageId: id, type: type };
      for (var k in extra) if (Object.prototype.hasOwnProperty.call(extra, k)) msg[k] = extra[k];
      try { root.postMessage(msg, root.location.origin); } catch (e) { reject(e); }
    });
  }
  function signWithWallet() {
    if (!st) return;
    var out = $('qcSend');
    wallet('REQUEST_CONNECTION_STATUS', {}).then(function (c) {
      if (!c.isConnected) { out.innerHTML = row(false, T.noWallet); return null; }
      return wallet('REQUEST_ACCESS', {});
    }).then(function (a) {
      if (!a) return null;
      if (a.apiError || !a.publicKey) { out.innerHTML = row(false, T.refused, { m: (a.apiError && a.apiError.message) || String(a.apiError || '') }); return null; }
      if (a.publicKey !== st.responsible) { out.innerHTML = row(false, T.wrongAcct, { a: short(st.responsible) }); return null; }
      out.innerHTML = row(true, T.access, { a: short(a.publicKey) });
      return wallet('SUBMIT_TRANSACTION', { transactionXdr: st.unsigned, networkPassphrase: PASSPHRASE, accountToSign: st.responsible });
    }).then(function (s) {
      if (!s) return;
      if (s.apiError || !s.signedTransaction) { out.innerHTML += row(false, T.refused, { m: (s.apiError && s.apiError.message) || String(s.apiError || '') }); return; }
      send(s.signedTransaction);
    }).catch(function (e) { out.innerHTML += row(false, T.refused, { m: e.message }); });
  }

  function send(signed) {
    var out = $('qcSend');
    var chk = C.signedOk(st.unsigned, signed, st.responsible);
    out.innerHTML += row(chk.ok, T.signedOk, null, chk.ok ? '' : chk.reasons.join(' · '));
    if (!chk.ok) return;
    out.innerHTML += row(null, T.sending);
    rpcCall('sendTransaction', { transaction: signed }).then(function (r) {
      if (r.status === 'ERROR' || r.status === 'TRY_AGAIN_LATER') { out.innerHTML += row(false, T.rejected, { m: r.status + (r.errorResultXdr ? ' · ' + r.errorResultXdr : '') }); return; }
      out.innerHTML += row(null, T.sent, null, r.hash);
      poll(r.hash || st.hash, 0);
    }).catch(function (e) { out.innerHTML += row(false, T.rpcErr, { m: e.message }); });
  }
  function poll(h, n) {
    var out = $('qcSend');
    if (n > 45) { out.innerHTML += row(false, T.late) + '<p>' + txLink(h) + '</p>'; return; }
    rpcCall('getTransaction', { hash: h }).then(function (r) {
      if (r.status === 'NOT_FOUND') { root.setTimeout(function () { poll(h, n + 1); }, 2000); return; }
      if (r.status !== 'SUCCESS') { out.innerHTML += row(false, T.failed, { m: r.status }) + '<p>' + txLink(h) + '</p>'; return; }
      out.innerHTML += row(true, T.done, { l: r.ledger });
      /* The RPC's getTransaction answers with resultMetaXdr and no returnValue field: without one there is
         nothing to compare here, and readRecord below checks the fingerprint the contract keeps. */
      if (r.returnValue) {
        var got = C.decodeScVal(r.returnValue);
        out.innerHTML += got === st.args.commitment ? row(true, T.returned, null, got) : row(false, T.notReturned, { h: String(got) });
      }
      out.innerHTML += '<p>' + txLink(h) + '</p>';
      readRecord(false);
    }).catch(function (e) { out.innerHTML += row(false, T.rpcErr, { m: e.message }); });
  }

  /* ───────────── wiring ───────────── */
  $('qcCheck').addEventListener('click', check);
  $('qcSign').addEventListener('click', signWithWallet);
  $('qcSendSigned').addEventListener('click', function () { if (st) send($('qcSigned').value.replace(/\s+/g, '')); });
  $('qcRecord').addEventListener('click', function () { readRecord(false); });
  $('qcStmtFile').addEventListener('change', function () {
    var f = this.files && this.files[0]; if (!f) return;
    f.text().then(function (txt) { $('qcStmt').value = txt; });
  });
}(typeof self !== 'undefined' ? self : this));
