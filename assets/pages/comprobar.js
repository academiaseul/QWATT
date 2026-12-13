/**
 * QWATT · comprobar.html: check a published statement against the QWATT contract on Stellar testnet.
 *
 *   1. The visitor pastes a statement file. QWATT_CONSTANCIA (assets/qwatt-constancia.js), the repository's
 *      own code, checks format v1 and recomputes the statement's fingerprint. Nothing is sent.
 *   2. The page asks the contract for its record under that fingerprint with one read-only
 *      simulateTransaction call to the testnet RPC, and compares site, data class, range and commitment.
 *   3. Optionally, a row owner pastes their private row file (row, salt, path) and the browser recomputes
 *      the path up to the statement's published root. Nothing is sent.
 * It never builds a transaction to send, never asks for a key and never stores anything.
 * Approved exceptions to the site rules: docs/CONSTANCIA-PAGE.md (D-R1, D-R3, D-R6).
 */
(function (root) {
  'use strict';
  var d = root.document, S = root.QWATT_SITE, C = root.QWATT_CONSTANCIA;
  if (!d || !S || !C) return;
  var pair = S.pair;
  var RPC = 'https://soroban-testnet.stellar.org';
  var EXAMPLE = '/evidence/demo/comprobar/';
  function $(id) { return d.getElementById(id); }

  /* == words (every es: has its en: on the same line) == */
  var T = {
    vOk: { es: '✓ CONSTANCIA VÁLIDA (FORMATO V1)', en: '✓ VALID STATEMENT (FORMAT V1)' },
    vBad: { es: '✗ ESTA CONSTANCIA NO SE PUEDE COMPROBAR', en: '✗ THIS STATEMENT CANNOT BE CHECKED' },
    json: { es: 'El archivo es JSON válido', en: 'The file is valid JSON' },
    format: { es: 'Sigue el formato v1 (campos, rango, aviso bilingüe, ningún campo prohibido)', en: 'It follows format v1 (fields, range, bilingual notice, no forbidden field)' },
    hash: { es: 'Huella recalculada en tu navegador', en: 'Fingerprint recomputed in your browser' },
    same: { es: 'La huella coincide con la que declara el archivo', en: 'The fingerprint matches the one the file declares' },
    range: { es: 'Rango: {a} a {b} Wh ({n} Wh) · datos {c}', en: 'Range: {a} to {b} Wh ({n} Wh) · {c} data' },
    rows: { es: 'Filas: {n}, publicadas solo como una raíz', en: 'Rows: {n}, published only as a root' },
    sim: { es: 'simulados', en: 'simulated' },
    live: { es: 'en vivo', en: 'live' },
    first: { es: 'Primero comprueba la constancia (paso 1)', en: 'First check the statement (step 1)' },
    noContract: { es: 'Falta el contrato (C…). Las constancias publicadas lo traen; la de ejemplo no está registrada en la red.', en: 'The contract (C…) is missing. Published statements carry it; the example is not recorded on the network.' },
    noSource: { es: 'El archivo no nombra la cuenta responsable del sitio (G…), que la lectura usa como origen. Pega el archivo publicado completo.', en: 'The file does not name the site\'s responsible account (G…), which the read uses as its source. Paste the full published file.' },
    reading: { es: 'Leyendo el registro en el contrato…', en: 'Reading the record in the contract…' },
    recOk: { es: '✓ EL REGISTRO COINCIDE CON LA CONSTANCIA', en: '✓ THE RECORD MATCHES THE STATEMENT' },
    recNone: { es: '✗ NO HAY REGISTRO PARA ESTA CONSTANCIA', en: '✗ NO RECORD FOR THIS STATEMENT' },
    recNoneWhy: { es: 'El contrato no guardó nada bajo esta huella: o no se registró, o el archivo cambió.', en: 'The contract stored nothing under this fingerprint: either it was not recorded, or the file changed.' },
    recBad: { es: '✗ EL REGISTRO NO COINCIDE', en: '✗ THE RECORD DOES NOT MATCH' },
    recRow: { es: 'Registro guardado en el ledger {l} · rango {a} a {b} Wh', en: 'Record stored in ledger {l} · range {a} to {b} Wh' },
    recCommit: { es: 'Compromiso recalculado igual al del contrato', en: 'Recomputed commitment equal to the contract\'s' },
    rpcErr: { es: 'No pudimos leer Stellar testnet: {m}', en: 'Could not read Stellar testnet: {m}' },
    rowJson: { es: 'El archivo de tu fila no es JSON válido', en: 'Your row file is not valid JSON' },
    rowOk: { es: '✓ TU FILA ESTÁ EN ESTA CONSTANCIA', en: '✓ YOUR ROW IS IN THIS STATEMENT' },
    rowBad: { es: '✗ TU FILA NO ESTÁ EN ESTA CONSTANCIA', en: '✗ YOUR ROW IS NOT IN THIS STATEMENT' },
    rowWhat: { es: 'Fila {u}: {w} Wh · camino de {p} paso(s) hasta la raíz publicada', en: 'Row {u}: {w} Wh · path of {p} step(s) up to the published root' },
    rowWhy: { es: 'El camino no llega a la raíz de esta constancia (otra constancia, o la fila, la sal o el camino cambiaron)', en: 'The path does not reach this statement\'s root (another statement, or the row, salt or path changed)' },
    exErr: { es: 'No pudimos cargar el ejemplo: {m}', en: 'Could not load the example: {m}' }
  };

  var st = null;   // { statement, args, source }

  function row(ok, words, vars, note) {
    return '<div class="qc-row" data-st="' + (ok === null ? 'wait' : ok ? 'ok' : 'bad') + '"><span class="qc-i" aria-hidden="true">' + (ok === null ? '…' : ok ? '✓' : '✗') + '</span><div>' +
      pair(words, vars) + (note ? '<small>' + S.esc(note) + '</small>' : '') + '</div></div>';
  }
  function verdict(ok, words) { return '<p class="qc-verdict" data-st="' + (ok ? 'ok' : 'bad') + '">' + pair(words) + '</p>'; }
  function wh(n) { return S.fmtNum ? S.fmtNum(Number(n)) : String(n); }

  /* == 1 · the statement, in the browser == */
  function check() {
    var out = [], ok = true, file, statement, args;
    st = null;
    $('qpRecord').disabled = true; $('qpRowCheck').disabled = true;
    $('qpRecordOut').innerHTML = ''; $('qpRowOut').innerHTML = '';
    try { file = JSON.parse($('qpStmt').value); out.push(row(true, T.json)); } catch (e) { $('qpLocal').innerHTML = verdict(false, T.vBad) + row(false, T.json, null, e.message); return; }
    statement = file && file.statement && file.statement.schema ? file.statement : file;
    try { args = C.prepare(statement); out.push(row(true, T.format)); } catch (e) { $('qpLocal').innerHTML = verdict(false, T.vBad) + out.join('') + row(false, T.format, null, e.message); return; }
    out.push(row(true, T.hash, null, args.statement_hash));
    var declared = file.statement_hash || file.hash;
    if (declared != null) { ok = declared === args.statement_hash; out.push(row(ok, T.same, null, ok ? '' : String(declared))); }
    out.push(row(true, T.range, { a: wh(args.start_wh), b: wh(args.end_wh), n: wh(args.end_wh - args.start_wh), c: function (lg) { return (args['class'] === 1 ? T.live : T.sim)[lg]; } }));
    out.push(row(true, T.rows, { n: wh(statement.rows.count) }));
    $('qpLocal').innerHTML = verdict(ok, ok ? T.vOk : T.vBad) + out.join('');
    if (!ok) return;
    $('qpContract').value = String(file.contract || $('qpContract').value || '').trim();
    st = { statement: statement, args: args, source: String(file.responsible || '') };
    $('qpRecord').disabled = false; $('qpRowCheck').disabled = false;
    readRecord();
  }

  /* == 2 · the contract's record (one read-only JSON-RPC call; approved exception D-R6) == */
  function simulate(env) {
    return root.fetch(RPC, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'simulateTransaction', params: { transaction: env } }) })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) { if (j.error) throw new Error(j.error.message || 'RPC error'); return j.result; });
  }
  function readRecord() {
    var out = $('qpRecordOut'), contract = $('qpContract').value.trim();
    if (!st) { out.innerHTML = row(false, T.first); return Promise.resolve(); }
    if (!/^C[A-Z2-7]{55}$/.test(contract)) { out.innerHTML = row(false, T.noContract); return Promise.resolve(); }
    if (!/^G[A-Z2-7]{55}$/.test(st.source)) { out.innerHTML = row(false, T.noSource); return Promise.resolve(); }
    out.innerHTML = row(null, T.reading);
    var asked = st;
    return simulate(C.viewTx(asked.source, contract, 'statement', [C.scBytes(asked.args.statement_hash)], 0)).then(function (res) {
      if (st !== asked) return;
      if (res.error) throw new Error(String(res.error).split('\n')[0]);
      var rec = C.decodeScVal(res.results[0].xdr);
      if (!rec) { out.innerHTML = verdict(false, T.recNone) + row(false, T.recNoneWhy); return; }
      var r = C.recordOk(asked.statement, rec);
      out.innerHTML = verdict(r.ok, r.ok ? T.recOk : T.recBad) +
        row(r.ok, T.recRow, { l: wh(rec.ledger), a: wh(rec.start_wh), b: wh(rec.end_wh) }, r.ok ? '' : r.reasons.join(' · ')) +
        (r.ok ? row(true, T.recCommit, null, rec.commitment) : '');
    }).catch(function (e) { if (st === asked) out.innerHTML = row(false, T.rpcErr, { m: e.message }); });
  }

  /* == 3 · the visitor's own row, against the published root (local only) == */
  function checkRow() {
    var out = $('qpRowOut'), rf, ok = false, note = '';
    if (!st) { out.innerHTML = row(false, T.first); return; }
    try { rf = JSON.parse($('qpRow').value); } catch (e) { out.innerHTML = verdict(false, T.rowBad) + row(false, T.rowJson, null, e.message); return; }
    try { ok = !!(rf && rf.row && typeof rf.salt === 'string' && Array.isArray(rf.proof)) && C.verifyRow(rf.row, rf.salt, rf.proof, st.statement.rows.root); } catch (e) { note = e.message; }
    out.innerHTML = verdict(ok, ok ? T.rowOk : T.rowBad) + (ok
      ? row(true, T.rowWhat, { u: String(rf.row.unit || '—'), w: wh(rf.row.wh), p: rf.proof.length })
      : row(false, T.rowWhy, null, note));
  }

  /* == files and the example == */
  function readFile(input, area, then) {
    input.addEventListener('change', function () {
      var f = input.files && input.files[0];
      if (!f) return;
      f.text().then(function (txt) { area.value = txt; then(); });
    });
  }
  function example() {
    Promise.all(['statement.json', 'row-apt-1.json'].map(function (n) {
      return root.fetch(EXAMPLE + n, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); });
    })).then(function (t) {
      $('qpStmt').value = t[0]; $('qpRow').value = t[1]; $('qpContract').value = '';
      check(); checkRow();
    }).catch(function (e) { $('qpLocal').innerHTML = row(false, T.exErr, { m: e.message }); });
  }

  function init() {
    if (!$('qpCheck')) return;
    $('qpCheck').addEventListener('click', check);
    $('qpRecord').addEventListener('click', function () { readRecord(); });
    $('qpRowCheck').addEventListener('click', checkRow);
    $('qpExample').addEventListener('click', example);
    readFile($('qpStmtFile'), $('qpStmt'), check);
    readFile($('qpRowFile'), $('qpRow'), checkRow);
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
}(typeof self !== 'undefined' ? self : this));
