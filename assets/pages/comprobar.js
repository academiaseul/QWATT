/**
 * QWATT · comprobar.html: check a published statement against the QWATT contract on Stellar testnet.
 *
 *   0. The public list: evidence/testnet/statements.json names each recorded statement's file, transaction and
 *      date; the range and the type come from the statement file itself. One button loads that file and runs 1 to 3.
 *   1. The visitor pastes a statement file. QWATT_CONSTANCIA (assets/qwatt-constancia.js), the repository's
 *      own code, checks format v1 and recomputes the statement's fingerprint. Nothing is sent.
 *   2. The page asks the contract for its record under that fingerprint with one read-only
 *      simulateTransaction call to the testnet RPC, and compares site, data class, range and commitment.
 *   3. With a reconciliation v3 configuration, the page reads the contract's public event archive and the
 *      anchors on Horizon (GET only) through QWATT_RECONCILE3, the same code as reconcile.html, and shows the
 *      statement's record in the archive and the batches accrued before it that cover its range, each
 *      checked against its anchor (SOW #2, Deliverable 4: "and to the anchored batches behind its range").
 *   4. Optionally, a row owner pastes their private row file (row, salt, path) and the browser recomputes
 *      the path up to the statement's published root. Nothing is sent.
 * Steps 2 and 3 count only on the published QWATT contract (QWATT_CONTRACT, evidence/testnet/contract.json):
 * a record or an archive of any other contract proves nothing, since anyone can deploy one that answers anything.
 * Step 3 runs the published reconciliation config, or the page's own example (marked demonstration).
 * It never builds a transaction to send, never asks for a key and never stores anything.
 * Approved exceptions to the site rules: docs/CONSTANCIA-PAGE.md (D-R1, D-R3, D-R6).
 */
(function (root) {
  'use strict';
  var d = root.document, S = root.QWATT_SITE, C = root.QWATT_CONSTANCIA, R3 = root.QWATT_RECONCILE3, CT = root.QWATT_CONTRACT;
  if (!d || !S || !C) return;
  var pair = S.pair;
  var RPC = 'https://soroban-testnet.stellar.org';
  var EXAMPLE = '/evidence/demo/comprobar/';
  var EXAMPLE_CONFIG = '/evidence/demo/reconcile-v3/proof/config.json';   // synthetic: ops/test-fixtures/reconcile-v3.js
  var LIST = '/evidence/testnet/statements.json';   // the public list of recorded statements
  var EXPLORER = 'https://stellar.expert/explorer/testnet';
  function $(id) { return d.getElementById(id); }
  var pub = null;   // Promise of the published contract: { state: live | pending | unreadable, record, problems }
  function published() { if (!pub) pub = CT ? CT.load() : Promise.resolve({ state: 'unreadable', record: null, problems: ['assets/qwatt-contract.js did not load'] }); return pub; }

  /* == words (every es: has its en: on the same line) == */
  var T = {
    vOk: { es: '✓ CONSTANCIA VÁLIDA (FORMATO V1)', en: '✓ VALID STATEMENT (FORMAT V1)' },
    vBad: { es: '✗ ESTA CONSTANCIA NO SE PUEDE COMPROBAR', en: '✗ THIS STATEMENT CANNOT BE CHECKED' },
    json: { es: 'El archivo es JSON válido', en: 'The file is valid JSON' },
    format: { es: 'Sigue el formato v1 (campos, rango, el aviso bilingüe de su clase de datos, ningún campo prohibido)', en: 'It follows format v1 (fields, range, the bilingual notice of its data class, no forbidden field)' },
    hash: { es: 'Huella recalculada en tu navegador', en: 'Fingerprint recomputed in your browser' },
    same: { es: 'La huella coincide con la que declara el archivo', en: 'The fingerprint matches the one the file declares' },
    range: { es: 'Rango: {a} a {b} Wh ({n} Wh) · datos {c}', en: 'Range: {a} to {b} Wh ({n} Wh) · {c} data' },
    rows: { es: 'Filas: {n}, publicadas solo como una raíz', en: 'Rows: {n}, published only as a root' },
    sim: { es: 'simulados', en: 'simulated' },
    live: { es: 'en vivo', en: 'live' },
    first: { es: 'Primero comprueba la constancia (paso 1)', en: 'First check the statement (step 1)' },
    noContract: { es: 'Falta el contrato (C…). Las constancias publicadas lo traen; la de ejemplo no está registrada en la red.', en: 'The contract (C…) is missing. Published statements carry it; the example is not recorded on the network.' },
    cOk: { es: 'Es el contrato publicado de QWATT', en: 'It is the published QWATT contract' },
    cOther: { es: '✗ ESTE NO ES EL CONTRATO DE QWATT', en: '✗ THIS IS NOT THE QWATT CONTRACT' },
    cOtherWhy: { es: 'La constancia nombra {c}; el contrato publicado de QWATT es {p}. Un registro en otro contrato no prueba nada: cualquiera puede desplegar uno que responda lo que quiera. No lo leemos.', en: 'The statement names {c}; the published QWATT contract is {p}. A record in another contract proves nothing: anyone can deploy one that answers whatever they like. We do not read it.' },
    cPending: { es: 'El contrato de QWATT aún no está publicado: su registro no está en este sitio todavía. Hasta entonces no hay registro que leer.', en: 'The QWATT contract is not published yet: its record is not on this site yet. Until then there is no record to read.' },
    cUnread: { es: 'No pudimos leer el contrato publicado ({u}): {m}', en: 'Could not read the published contract ({u}): {m}' },
    noSource: { es: 'El archivo no nombra la cuenta responsable del sitio (G…), que la lectura usa como origen. Pega el archivo publicado completo.', en: 'The file does not name the site\'s responsible account (G…), which the read uses as its source. Paste the full published file.' },
    reading: { es: 'Leyendo el registro en el contrato…', en: 'Reading the record in the contract…' },
    recOk: { es: '✓ EL REGISTRO COINCIDE CON LA CONSTANCIA', en: '✓ THE RECORD MATCHES THE STATEMENT' },
    recNone: { es: '✗ NO HAY REGISTRO PARA ESTA CONSTANCIA', en: '✗ NO RECORD FOR THIS STATEMENT' },
    recNoneWhy: { es: 'El contrato no guardó nada bajo esta huella: o no se registró, o el archivo cambió.', en: 'The contract stored nothing under this fingerprint: either it was not recorded, or the file changed.' },
    recBad: { es: '✗ EL REGISTRO NO COINCIDE', en: '✗ THE RECORD DOES NOT MATCH' },
    recRow: { es: 'Registro guardado en el ledger {l} · rango {a} a {b} Wh', en: 'Record stored in ledger {l} · range {a} to {b} Wh' },
    recCommit: { es: 'Compromiso recalculado igual al del contrato', en: 'Recomputed commitment equal to the contract\'s' },
    rpcErr: { es: 'No pudimos leer Stellar testnet ({m}). No es un fallo de la constancia: vuelve a intentarlo.', en: 'Could not read Stellar testnet ({m}). This is not a failure of the statement: try again.' },
    rowJson: { es: 'El archivo de tu fila no es JSON válido', en: 'Your row file is not valid JSON' },
    rowOk: { es: '✓ TU FILA ESTÁ EN ESTA CONSTANCIA', en: '✓ YOUR ROW IS IN THIS STATEMENT' },
    rowBad: { es: '✗ TU FILA NO ESTÁ EN ESTA CONSTANCIA', en: '✗ YOUR ROW IS NOT IN THIS STATEMENT' },
    rowWhat: { es: 'Fila {u}: {w} Wh · camino de {p} paso(s) hasta la raíz publicada', en: 'Row {u}: {w} Wh · path of {p} step(s) up to the published root' },
    rowWhy: { es: 'El camino no llega a la raíz de esta constancia (otra constancia, o la fila, la sal o el camino cambiaron)', en: 'The path does not reach this statement\'s root (another statement, or the row, salt or path changed)' },
    exErr: { es: 'No pudimos cargar el ejemplo: {m}', en: 'Could not load the example: {m}' },
    cfgNone: { es: 'Falta la configuración v3. El registro publicado del contrato no nombra ninguna; el ejemplo trae una de demostración.', en: 'The v3 configuration is missing. The published contract record names none; the example brings a demonstration one.' },
    cfgOther: { es: '✗ ESTA NO ES LA CONFIGURACIÓN PUBLICADA', en: '✗ THIS IS NOT THE PUBLISHED CONFIGURATION' },
    cfgOtherWhy: { es: 'Solo cuentan la configuración v3 publicada de QWATT ({p}) y el ejemplo de esta página. Otra configuración puede describir cualquier contrato.', en: 'Only QWATT\'s published v3 configuration ({p}) and this page\'s example count. Another configuration can describe any contract.' },
    cfgNotPub: { es: 'Aún no hay configuración v3 publicada: aún no está en este sitio. Prueba el ejemplo.', en: 'There is no published v3 configuration yet: it is not on this site yet. Try the example.' },
    runOther: { es: 'La corrida describe el contrato {c}, no el publicado de QWATT.', en: 'The run describes contract {c}, not the published QWATT contract.' },
    noEngine: { es: 'El código de la conciliación v3 no cargó; recarga la página.', en: 'The reconciliation v3 code did not load; reload the page.' },
    bReading: { es: 'Leyendo el archivo de eventos y los anclajes… {w}', en: 'Reading the event archive and the anchors… {w}' },
    bNoArch: { es: '… AHORA NO HAY ARCHIVO DE EVENTOS PUBLICADO', en: '… THERE IS NO PUBLISHED EVENT ARCHIVE NOW' },
    bGone: { es: '✗ EL ARCHIVO DE EVENTOS NO ESTÁ EN SU SITIO', en: '✗ THE EVENT ARCHIVE IS NOT IN ITS PLACE' },
    bGoneWhy: { es: 'El archivo de eventos del contrato era público desde el {d} y ahora no está en {u}. No se comprobó ningún lote: el problema es del archivo, no de la constancia. Los pasos 1 y 2 no lo necesitan.', en: 'The contract\'s event archive was public since {d} and is not at {u} now. No batch was checked: the problem is the archive, not the statement. Steps 1 and 2 do not need it.' },
    bNoArchWhy: { es: 'Este paso necesita el archivo de eventos del contrato, y ahora no hay ninguno en {u}. No se comprobó ningún lote: esto no es un fallo de la constancia. Los pasos 1 y 2 no lo necesitan.', en: 'This step needs the contract\'s event archive, and there is none at {u} now. No batch was checked: this is not a failure of the statement. Steps 1 and 2 do not need it.' },
    bLimited: { es: 'Un servidor público rechazó la lectura por ahora, casi siempre por demasiadas lecturas seguidas desde tu conexión ({m}). No es un fallo de la constancia: espera unos minutos y vuelve a intentarlo.', en: 'A public server refused the read for now, usually because of too many reads in a row from your connection ({m}). This is not a failure of the statement: wait a few minutes and try again.' },
    wArchive: { es: 'eventos', en: 'events' },
    wSegments: { es: 'segmentos {n}', en: 'segments {n}' },
    wBatches: { es: 'lotes', en: 'batches' },
    wAnchors: { es: 'anclajes', en: 'anchors' },
    lType: { es: 'Constancia {i} · {t}', en: 'Statement {i} · {t}' },
    lRange: { es: 'Rango', en: 'Range' },
    lRangeV: { es: '{a} a {b} Wh · datos {c}', en: '{a} to {b} Wh · {c} data' },
    lDate: { es: 'Registrada', en: 'Recorded' },
    lDateV: { es: '{d} · ledger {l}', en: '{d} · ledger {l}' },
    lTx: { es: 'Transacción', en: 'Transaction' },
    lFile: { es: 'Archivo', en: 'File' },
    lGo: { es: 'Comprobar la constancia {i}', en: 'Check statement {i}' },
    lErr: { es: 'No pudimos leer la lista de constancias ({u}): {m}', en: 'Could not read the list of statements ({u}): {m}' },
    lErrOne: { es: 'No pudimos leer el archivo de esta constancia: {m}', en: 'Could not read this statement\'s file: {m}' },
    lOther: { es: 'La lista nombra otro contrato, no el publicado de QWATT: no la mostramos.', en: 'The list names another contract, not the published QWATT one: we do not show it.' },
    newTab: { es: '(abre en una pestaña nueva)', en: '(opens in a new tab)' },
    lRunning: { es: 'Comprobando…', en: 'Checking…' },
    s1: { es: '1 · Formato y huella', en: '1 · Format and fingerprint' },
    s2: { es: '2 · Registro en el contrato', en: '2 · Record in the contract' },
    s3: { es: '3 · Lotes detrás del rango', en: '3 · Batches behind the range' },
    sOk: { es: 'coincide', en: 'matches' },
    sBad: { es: 'no coincide', en: 'does not match' },
    sWait: { es: 'sin resultado por ahora (mira el detalle)', en: 'no result for now (see the detail)' },
    sMore: { es: 'Ver el detalle, paso a paso', en: 'See the detail, step by step' },
    bErr: { es: 'No pudimos leer el archivo o los anclajes ({m}). No es un fallo de la constancia: vuelve a intentarlo.', en: 'Could not read the archive or the anchors ({m}). This is not a failure of the statement: try again.' },
    bOk: { es: '✓ EL RANGO VIENE DE LOTES ANCLADOS', en: '✓ THE RANGE COMES FROM ANCHORED BATCHES' },
    bOkSim: { es: '✓ EL RANGO VIENE DE LOTES SIMULADOS PUBLICADOS', en: '✓ THE RANGE COMES FROM PUBLISHED SIMULATED BATCHES' },
    simSite: { es: 'Sitio simulado (nivel A0, sin anclajes): cada lote es un archivo publicado, y su SHA-256 es la huella que guardó el contrato. Datos simulados, no mediciones.', en: 'Simulated site (level A0, no anchors): each batch is a published file, and its SHA-256 is the fingerprint the contract stored. Simulated data, not measurements.' },
    bBad: { es: '✗ LOS LOTES NO RESPALDAN ESTE RANGO', en: '✗ THE BATCHES DO NOT BACK THIS RANGE' },
    bWait: { es: '… ESTA CONSTANCIA AÚN NO ESTÁ EN EL ARCHIVO', en: '… THIS STATEMENT IS NOT IN THE ARCHIVE YET' },
    bOther: { es: '✗ ESTA CONFIGURACIÓN NO INCLUYE EL SITIO DE LA CONSTANCIA', en: '✗ THIS CONFIGURATION DOES NOT LIST THE STATEMENT\'S SITE' },
    demo: { es: 'Datos de demostración: sintéticos, hechos por el repositorio, no leídos de la red.', en: 'Demonstration data: synthetic, made by the repository, not read from the network.' },
    recArch: { es: 'Registro en el archivo: ledger {l} · rango {a} a {b} Wh · compromiso igual al recalculado', en: 'Record in the archive: ledger {l} · range {a} to {b} Wh · commitment equal to the recomputed one' },
    covered: { es: '{n} lote(s) acreditados antes de la constancia cubren sus {w} Wh, sin huecos', en: '{n} batch(es) accrued before the statement cover its {w} Wh, with no hole' },
    batch: { es: 'Lote {s}: Wh {a} a {b} del rango · coincide con su anclaje · firmado por {m}', en: 'Batch {s}: Wh {a} to {b} of the range · matches its anchor · signed by {m}' },
    batchBad: { es: 'Lote {s}: Wh {a} a {b} del rango', en: 'Batch {s}: Wh {a} to {b} of the range' },
    batchSim: { es: 'Lote {s}: Wh {a} a {b} del rango · su archivo publicado tiene la huella del contrato y dice el mismo sitio, número y total', en: 'Batch {s}: Wh {a} to {b} of the range · its published file has the contract\'s fingerprint and says the same site, number and total' },
    mNormal: { es: 'proponente y verificador', en: 'proposer and verifier' },
    mStand: { es: 'proponente y tercera firma (suplente)', en: 'proposer and third signer (stand-in)' },
    full: { es: 'Conciliación v3 completa de este archivo: {v}', en: 'Full reconciliation v3 of this archive: {v}' },
    RECONCILED: { es: 'cuadra', en: 'reconciled' },
    PENDING: { es: 'pendiente', en: 'pending' },
    BROKEN: { es: 'rota', en: 'broken' }
  };
  var PROBLEM = {
    'not-archived': { es: 'El archivo aún no tiene el registro de esta constancia: puede ir atrasado, o la constancia no se registró (mira el paso 2).', en: 'The archive does not hold this statement\'s record yet: it may be behind, or the statement was not recorded (see step 2).' },
    range: { es: 'El archivo registró otro rango para esta huella: {a} a {b} Wh', en: 'The archive recorded another range for this fingerprint: {a} to {b} Wh' },
    'class': { es: 'El archivo registró otra clase de datos ({c})', en: 'The archive recorded another data class ({c})' },
    commitment: { es: 'El compromiso del archivo no es el que recalculó tu navegador', en: 'The archive\'s commitment is not the one your browser recomputed' },
    uncovered: { es: 'Faltan {n} Wh: los lotes acreditados antes de la constancia no cubren todo su rango', en: '{n} Wh missing: the batches accrued before the statement do not cover its whole range' },
    'no-anchor': { es: 'El lote {s} no tiene anclaje', en: 'Batch {s} has no anchor' },
    'anchor-differs': { es: 'El lote {s} no coincide con su anclaje (huella del lote o total acumulado)', en: 'Batch {s} does not match its anchor (batch fingerprint or running total)' },
    'anchor-signers': { es: 'El anclaje del lote {s} no lo firman el proponente y el verificador (ni el suplente)', en: 'The anchor of batch {s} is not signed by the proposer and the verifier (nor the stand-in)' },
    'no-file': { es: 'El archivo del lote {s} no está publicado', en: 'The file of batch {s} is not published' },
    'file-differs': { es: 'El archivo publicado del lote {s} no es el que acreditó el contrato (otra huella, o dice otro sitio, número o total)', en: 'The published file of batch {s} is not the one the contract accrued (another fingerprint, or it says another site, number or total)' },
    lines: { es: 'La conciliación v3 de este archivo falla en: {l}. Mira la página de conciliación.', en: 'Reconciliation v3 of this archive fails on: {l}. See the reconciliation page.' }
  };

  var TYPE = {
    allocation: { es: 'reparto de un techo compartido', en: 'split of a shared roof' },
    self_generation: { es: 'autogeneración', en: 'self-generation' },
    billing_check: { es: 'revisión de consumo', en: 'consumption check' }
  };
  var DOING = { archive: T.wArchive, segments: T.wSegments, batches: T.wBatches, anchors: T.wAnchors };

  var st = null;   // { statement, args, source }

  function row(ok, words, vars, note) {
    return '<div class="qc-row" data-st="' + (ok === null ? 'wait' : ok ? 'ok' : 'bad') + '"><span class="qc-i" aria-hidden="true">' + (ok === null ? '…' : ok ? '✓' : '✗') + '</span><div>' +
      pair(words, vars) + (note ? '<small>' + S.esc(note) + '</small>' : '') + '</div></div>';
  }
  function verdict(ok, words) { return '<p class="qc-verdict" data-st="' + (ok === null ? 'wait' : ok ? 'ok' : 'bad') + '">' + pair(words) + '</p>'; }
  /** A figure for pair(): written for each language, so switching the page's language switches its separators too. */
  function wh(n) { return function (lg) { return S.fmtNum(Number(n), lg); }; }

  /* == 1 · the statement, in the browser == */
  function check() {
    var out = [], ok = true, file, statement, args;
    st = null;
    $('qpRecord').disabled = true; $('qpRowCheck').disabled = true; $('qpBatches').disabled = true;
    $('qpRecordOut').innerHTML = ''; $('qpRowOut').innerHTML = ''; $('qpBatchesOut').innerHTML = '';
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
    if (file.reconcile_config) $('qpConfig').value = String(file.reconcile_config).trim();
    st = { statement: statement, args: args, source: String(file.responsible || '') };
    $('qpRecord').disabled = false; $('qpRowCheck').disabled = false; $('qpBatches').disabled = false;
    var asked = st;
    return published().then(function (info) {
      if (st !== asked) return;
      if (info.state === 'live') {
        if (!$('qpContract').value && /^G[A-Z2-7]{55}$/.test(asked.source)) $('qpContract').value = info.record.contract;   // a published file, not the example
        /* a published file (it names its responsible account) never runs on the example's configuration left by a click before */
        var cfg = $('qpConfig').value.trim();
        if ((!cfg || (cfg === EXAMPLE_CONFIG && asked.source && !file.reconcile_config)) && CT.configUrl(info)) $('qpConfig').value = CT.configUrl(info);
      }
      return Promise.all([readRecord(), $('qpConfig').value.trim() ? readBatches() : null]);
    });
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
    var asked = st;
    return published().then(function (info) {
      if (st !== asked) return;
      var j = CT ? CT.judge(info, contract) : 'unreadable';
      if (j === 'pending') { out.innerHTML = row(null, T.cPending); return; }
      if (j === 'unreadable') { out.innerHTML = row(null, T.cUnread, { u: CT ? CT.PATH : 'assets/qwatt-contract.js', m: info.problems.join('; ') }); return; }
      if (j === 'missing') { out.innerHTML = row(false, T.noContract); return; }
      if (j === 'other') { out.innerHTML = verdict(false, T.cOther) + row(false, T.cOtherWhy, { c: contract, p: info.record.contract }); return; }
      return readPublished(asked, contract, out);
    });
  }
  function readPublished(asked, contract, out) {
    if (!/^G[A-Z2-7]{55}$/.test(asked.source)) { out.innerHTML = row(false, T.noSource); return Promise.resolve(); }
    out.innerHTML = row(null, T.reading);
    return simulate(C.viewTx(asked.source, contract, 'statement', [C.scBytes(asked.args.statement_hash)], 0)).then(function (res) {
      if (st !== asked) return;
      if (res.error) throw new Error(String(res.error).split('\n')[0]);
      var rec = C.decodeScVal(res.results[0].xdr);
      if (!rec) { out.innerHTML = verdict(false, T.recNone) + row(false, T.recNoneWhy); return; }
      var r = C.recordOk(asked.statement, rec);
      out.innerHTML = verdict(r.ok, r.ok ? T.recOk : T.recBad) + row(true, T.cOk, null, contract) +
        row(r.ok, T.recRow, { l: String(rec.ledger), a: wh(rec.start_wh), b: wh(rec.end_wh) }, r.ok ? '' : r.reasons.join(' · ')) +
        (r.ok ? row(true, T.recCommit, null, rec.commitment) : '');
    }).catch(function (e) { if (st === asked) out.innerHTML = row(null, T.rpcErr, { m: e.message }); });
  }

  /* == 3 · the anchored batches behind the range (event archive + Horizon, GET only, through QWATT_RECONCILE3) == */
  var kept = null, KEEP_MS = 5 * 60000;   // the last report { url, at, rep }: checking A and then C reads the archive once
  function report(url, fresh, onProgress) {
    if (!fresh && kept && kept.url === url && Date.now() - kept.at < KEEP_MS) return Promise.resolve(kept.rep);
    return R3.run(url, { via: 'api', onProgress: onProgress }).then(function (rep) { kept = { url: url, at: Date.now(), rep: rep }; return rep; });
  }
  /** fresh: read everything again (the step's own button). */
  function readBatches(fresh) {
    var out = $('qpBatchesOut'), url = $('qpConfig').value.trim();
    if (!st) { out.innerHTML = row(false, T.first); return Promise.resolve(); }
    if (!url) { out.innerHTML = row(false, T.cfgNone); return Promise.resolve(); }
    if (!R3 || !R3.proveStatement) { out.innerHTML = row(null, T.noEngine); return Promise.resolve(); }
    var asked = st, isExample = url === EXAMPLE_CONFIG, info = null;
    return published().then(function (got) {
      info = got;
      if (st !== asked) return null;
      var pubUrl = CT ? CT.configUrl(info) : null;
      if (!isExample && url !== pubUrl) {
        out.innerHTML = verdict(false, T.cfgOther) + (pubUrl ? row(false, T.cfgOtherWhy, { p: pubUrl }, url) : row(null, T.cfgNotPub, null, url));
        return null;
      }
      out.innerHTML = row(null, T.bReading, { w: '' });
      var read = function (again) { return report(url, again, function (w) { if (st === asked) out.innerHTML = row(null, T.bReading, { w: doing(w) }); }); };
      return read(fresh === true).then(function (rep) {
        /* a kept report may be older than the statement's record: read again before saying it is not there */
        return fresh !== true && R3.proveStatement(rep, asked.args).state === 'pending' ? read(true) : rep;
      });
    }).then(function (rep) {
      if (!rep || st !== asked) return;
      if (!isExample && (rep.demo || CT.judge(info, rep.contract) !== 'ok')) { out.innerHTML = verdict(false, T.cfgOther) + row(false, T.runOther, { c: String(rep.contract || '—') }); return; }
      if (rep.archive_gone) { out.innerHTML = verdict(false, T.bGone) + row(false, T.bGoneWhy, { d: rep.archive_gone.since, u: rep.archive_gone.url }); return; }
      var p = R3.proveStatement(rep, asked.args), html = [];
      var head = p.state === 'ok' ? verdict(true, p.simulated ? T.bOkSim : T.bOk) : p.state === 'pending' ? verdict(null, T.bWait) : verdict(false, p.state === 'other-site' ? T.bOther : T.bBad);
      if (rep.demo) html.push('<p class="qp-demo">' + pair(T.demo) + '</p>');
      if (p.simulated) html.push('<p class="qp-demo">' + pair(T.simSite) + '</p>');
      if (p.record) html.push(row(p.problems.every(function (x) { return ['range', 'class', 'commitment'].indexOf(x.code) < 0; }), T.recArch, { l: String(p.record.ledger), a: wh(p.record.start_wh), b: wh(p.record.end_wh) }, p.record.tx_hash));
      p.batches.forEach(function (b) {
        if (p.simulated) {
          html.push(row(!!b.sim_ok, b.sim_ok ? T.batchSim : T.batchBad, { s: String(b.seq), a: wh(b.from_wh), b: wh(b.to_wh) },
            'lote/batch ' + String(b.batch_hash).slice(0, 16) + '… · archivo/file ' + String(b.batch_url || '—')));
          return;
        }
        var good = !!(b.anchor_tx && b.anchor_ok && (b.anchor_mode === 'normal' || b.anchor_mode === 'stand-in'));
        var who = function (lg) { return (b.anchor_mode === 'stand-in' ? T.mStand : T.mNormal)[lg]; };
        html.push(row(good, good ? T.batch : T.batchBad, { s: String(b.seq), a: wh(b.from_wh), b: wh(b.to_wh), m: who },
          'lote/batch ' + String(b.batch_hash).slice(0, 16) + '… · anclaje/anchor ' + String(b.anchor_tx || '—').slice(0, 16) + '…'));
      });
      if (p.record && p.state === 'ok') html.push(row(true, T.covered, { n: String(p.batches.length), w: wh(p.covered_wh) }));
      p.problems.forEach(function (x) { if (PROBLEM[x.code]) html.push(row(x.code === 'not-archived' ? null : false, PROBLEM[x.code], x.vars)); });
      html.push(row(rep.verdict === 'RECONCILED' ? true : rep.verdict === 'PENDING' ? null : false, T.full, { v: function (lg) { return T[rep.verdict][lg]; } }));
      out.innerHTML = head + html.join('');
    }).catch(function (e) {
      if (st !== asked) return;
      var m = e && e.message ? e.message : String(e);
      if (e && e.code === R3.NOT_PUBLISHED) out.innerHTML = verdict(null, T.bNoArch) + row(null, T.bNoArchWhy, { u: e.url });
      else if (/HTTP (403|429)\b/.test(m)) out.innerHTML = row(null, T.bLimited, { m: m });
      else out.innerHTML = row(null, T.bErr, { m: m });   // nothing was compared: no red
    });
  }
  /** What the engine is reading, in words: "segments 40" → segmentos 40 / segments 40. */
  function doing(w) {
    var p = String(w).split(' '), o = DOING[p[0]];
    return function (lg) { return o ? o[lg].replace('{n}', p[1] || '') : p[0] === 'horizon' ? 'Horizon' : ''; };
  }

  /* == 4 · the visitor's own row, against the published root (local only) == */
  function checkRow() {
    var out = $('qpRowOut'), rf, ok = false, note = '';
    if (!st) { out.innerHTML = row(false, T.first); return; }
    try { rf = JSON.parse($('qpRow').value); } catch (e) { out.innerHTML = verdict(false, T.rowBad) + row(false, T.rowJson, null, e.message); return; }
    try { ok = !!(rf && rf.row && typeof rf.salt === 'string' && Array.isArray(rf.proof)) && C.verifyRow(rf.row, rf.salt, rf.proof, st.statement.rows.root); } catch (e) { note = e.message; }
    out.innerHTML = verdict(ok, ok ? T.rowOk : T.rowBad) + (ok
      ? row(true, T.rowWhat, { u: String(rf.row.unit || '—'), w: wh(rf.row.wh), p: rf.proof.length })
      : row(false, T.rowWhy, null, note));
  }

  /* == the public list of recorded statements == */
  function getJson(u) { return root.fetch(u, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); }); }
  function day(iso) { return String(iso).replace('T', ' ').replace(/:\d\dZ$/, ' UTC'); }
  function dl(k, v) { return '<div><dt>' + pair(k) + '</dt><dd>' + v + '</dd></div>'; }
  function ext(href, words) { return '<a class="q-link" href="' + S.esc(href) + '" target="_blank" rel="noopener">' + words + '<span class="q-ext" aria-hidden="true">↗</span><span class="q-vh">' + pair(T.newTab) + '</span></a>'; }

  function card(x) {
    var li = d.createElement('li'), file = null, s = null, txt = '', why = '';
    li.className = 'qp-item';
    li.setAttribute('data-id', x.id);
    return getJson(x.file).then(function (t) { txt = t; file = JSON.parse(t); s = file.statement; C.prepare(s); }).catch(function (e) { s = null; why = e.message; }).then(function () {
      li.innerHTML = '<h3>' + pair(T.lType, { i: x.id, t: function (lg) { return s && TYPE[s.type] ? TYPE[s.type][lg] : '—'; } }) + '</h3><dl>' +
        dl(T.lRange, s ? pair(T.lRangeV, { a: wh(s.range.start_wh), b: wh(s.range.end_wh), c: function (lg) { return (s.data_class === 'live' ? T.live : T.sim)[lg]; } }) : '—') +
        dl(T.lDate, pair(T.lDateV, { d: day(x.recorded_at), l: String(x.ledger) })) +
        dl(T.lTx, ext(EXPLORER + '/tx/' + x.tx_hash, '<code translate="no">' + S.esc(x.tx_hash.slice(0, 8)) + '…</code>')) +
        dl(T.lFile, ext(x.file, '<code translate="no">statement.json</code>')) + '</dl>' +
        (s ? '<p><button type="button" class="q-btn">' + pair(T.lGo, { i: x.id }) + '</button></p><div class="qp-sum" aria-live="polite"></div>' : row(false, T.lErrOne, { m: why }));
      if (s) li.querySelector('button').addEventListener('click', function () { checkListed(txt, li); });
      return li;
    });
  }
  /** What a step's box says now: ok, bad or wait (its verdict line, or its first row when it gave none). */
  function stateOf(id) { var n = $(id).querySelector('.qc-verdict') || $(id).querySelector('.qc-row'); return n ? n.getAttribute('data-st') : 'wait'; }
  function checkListed(txt, li) {
    var button = li.querySelector('button');
    var sum = li.querySelector('.qp-sum'), all = d.querySelectorAll('.qp-list button');
    Array.prototype.forEach.call(d.querySelectorAll('.qp-sum'), function (n) { n.innerHTML = ''; });
    $('qpStmt').value = txt; $('qpRow').value = ''; $('qpContract').value = ''; $('qpConfig').value = '';
    sum.innerHTML = row(null, T.lRunning);
    Array.prototype.forEach.call(all, function (b) { b.disabled = true; });
    var done = Promise.resolve(check()), mine = st;
    return done.then(function () {
      Array.prototype.forEach.call(all, function (b) { b.disabled = false; });
      if (d.activeElement === d.body) button.focus({ preventScroll: true });   // disabling the button dropped the keyboard's place
      if (st !== mine) { sum.innerHTML = ''; return; }   // another statement was checked meanwhile
      sum.innerHTML = [['s1', 'qpLocal'], ['s2', 'qpRecordOut'], ['s3', 'qpBatchesOut']].map(function (p) {
        var v = stateOf(p[1]), w = v === 'ok' ? T.sOk : v === 'bad' ? T.sBad : T.sWait;
        return row(v === 'ok' ? true : v === 'bad' ? false : null, { es: T[p[0]].es + ': ' + w.es, en: T[p[0]].en + ': ' + w.en });
      }).join('') + '<p><a class="q-link" href="#h-1">' + pair(T.sMore) + '</a></p>';
    });
  }
  function list() {
    var box = $('qpList');
    if (!box) return Promise.resolve();
    return Promise.all([getJson(LIST).then(JSON.parse), published()]).then(function (r) {
      var L = r[0], info = r[1];
      if (!L || L.format !== 'qwatt-statements/v1' || !Array.isArray(L.statements) || !L.statements.every(function (x) { return x && /^[A-Z0-9-]{1,12}$/.test(x.id) && /^\/evidence\/testnet\/flows\/[A-Za-z0-9-]+\/statement\.json$/.test(x.file) && /^[0-9a-f]{64}$/.test(x.tx_hash); })) throw new Error('format');
      if (info.state === 'live' && L.contract !== info.record.contract) { box.innerHTML = '<li>' + row(false, T.lOther, null, String(L.contract)) + '</li>'; return; }
      return Promise.all(L.statements.map(card)).then(function (items) { box.innerHTML = ''; items.forEach(function (li) { box.appendChild(li); }); });
    }).catch(function (e) { box.innerHTML = '<li>' + row(false, T.lErr, { u: LIST, m: e.message }) + '</li>'; });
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
      $('qpStmt').value = t[0]; $('qpRow').value = t[1]; $('qpContract').value = ''; $('qpConfig').value = EXAMPLE_CONFIG;
      check(); checkRow();
    }).catch(function (e) { $('qpLocal').innerHTML = row(false, T.exErr, { m: e.message }); });
  }

  function init() {
    if (!$('qpCheck')) return;
    $('qpCheck').addEventListener('click', check);
    $('qpRecord').addEventListener('click', function () { readRecord(); });
    $('qpBatches').addEventListener('click', function () { readBatches(true); });
    $('qpRowCheck').addEventListener('click', checkRow);
    $('qpExample').addEventListener('click', example);
    readFile($('qpStmtFile'), $('qpStmt'), check);
    readFile($('qpRowFile'), $('qpRow'), checkRow);
    published().then(function (info) { if (CT && CT.configUrl(info) && !$('qpConfig').value.trim()) $('qpConfig').value = CT.configUrl(info); });
    list();
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
}(typeof self !== 'undefined' ? self : this));
