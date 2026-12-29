/**
 * QWATT · reconcile.html, section «El contrato, contra los anclajes» — reconciliation v3 (Instaward #2)
 * ---------------------------------------------------------------------------
 * Runs assets/qwatt-reconcile3.js (the same code as ops/reconcile-v3.js) on a v3 configuration: the published
 * run (named by evidence/testnet/contract.json, first button; its event archive has been public since 29 Dec
 * 2026, so if it is missing at its URL the verdict is BROKEN), the two
 * synthetic examples under /evidence/demo/reconcile-v3/, or a configuration URL. Read-only: the published
 * event archive and Horizon, by GET. Every value from those sources is written with textContent, never as
 * markup. The script sends nothing to QWATT and keeps nothing in browser storage.
 *
 * "Change one character" runs the matching example with one character of one archived segment altered on
 * its way in, so anyone can see a single changed byte turn the archive line BROKEN.
 */
(function (root) {
  'use strict';
  var d = root.document;
  if (!d) return;
  var R3 = root.QWATT_RECONCILE3, CT = root.QWATT_CONTRACT;
  /* the published QWATT contract (evidence/testnet/contract.json): which run is QWATT's, and its config */
  var pub = CT ? CT.load() : Promise.resolve({ state: 'unreadable', record: null, problems: ['assets/qwatt-contract.js did not load'] });
  var $ = function (id) { return d.getElementById(id); };

  var DEMO = { reconciled: '/evidence/demo/reconcile-v3/reconciled/config.json', broken: '/evidence/demo/reconcile-v3/broken/config.json' };

  /* == words == */

  var W = { RECONCILED: { es: 'CONCILIADO', en: 'RECONCILED' }, PENDING: { es: 'PENDIENTE', en: 'PENDING' }, BROKEN: { es: 'ROTO', en: 'BROKEN' } };
  var V = {
    RECONCILED: { es: 'El registro del contrato cuadra con sus lotes: cada acumulación es un lote anclado con dos firmas (o, en un sitio simulado, un archivo de lote publicado), cada constancia cierra un tramo ya acumulado y ninguna unidad queda fuera de una constancia.', en: "The contract's record matches its batches: every accrual is a batch anchored with two signatures (or, on a simulated site, a published batch file), every statement closes a range already accrued, and no unit is left outside a statement." },
    PENDING: { es: 'Nada se contradice, pero falta algo por llegar: anclajes que el relé aún no acumula, o un archivo de eventos atrasado. La línea pendiente dice cuál.', en: 'Nothing contradicts anything, but something has not arrived yet: anchors the relay has not accrued, or an event archive that is behind. The pending line says which.' },
    BROKEN: { es: 'Algo no cuadra. Cada línea rota dice qué encontró y dónde.', en: 'Something does not match. Each broken line says what it found and where.' }
  };
  var C = {
    archive: { t: { es: 'Archivo de eventos', en: 'Event archive' }, d: { es: 'Cada segmento calza con su SHA-256, la cadena del manifiesto se sostiene y las ventanas corren desde el ledger inicial sin huecos, sin solapes y sin brechas declaradas.', en: 'Every segment matches its SHA-256, the manifest chain holds, and the windows run from the first ledger with no hole, no overlap and no declared gap.' } },
    fresh: { t: { es: 'Archivo al día', en: 'Archive up to date' }, d: { es: 'La última ventana archivada cerró hace menos de 3 horas.', en: 'The last archived window closed less than 3 hours ago.' } },
    contracts: { t: { es: 'Contratos', en: 'Contracts' }, d: { es: 'Los dos contratos de activo salen de su código y su cuenta de origen en esta red, y el archivo cubre el contrato QWATT y los dos.', en: 'Both asset contracts follow from their code and origin account on this network, and the archive covers the QWATT contract and both of them.' } },
    events: { t: { es: 'Eventos', en: 'Events' }, d: { es: 'Cada evento archivado se decodifica aquí (XDR) y es uno de los que estos contratos deben escribir.', en: 'Every archived event is decoded here (XDR) and is one these contracts are meant to write.' } },
    accruals: { t: { es: 'Acumulaciones', en: 'Accruals' }, d: { es: 'Por sitio: n.º 0, 1, 2… sin huecos, el resumen encadenado recalculado y Wh = piso(mWh / 1000).', en: 'Per site: numbers 0, 1, 2… with no hole, the chained digest recomputed, and Wh = floor(mWh / 1000).' } },
    anchors: { t: { es: 'Anclajes', en: 'Anchors' }, d: { es: 'En un sitio con anclajes: la acumulación n lleva la huella y el total del anclaje n, firmado por proponente + verificador (o proponente + tercer firmante, el suplente).', en: 'On a site with anchors: accrual n carries the hash and total of anchor n, signed by proposer + verifier (or proposer + third signer, the stand-in).' } },
    simulated: { t: { es: 'Lotes simulados', en: 'Simulated batches' }, d: { es: 'En un sitio simulado (nivel A0, sin anclajes): el archivo de cada lote está publicado, su SHA-256 es la huella de la acumulación, y dice datos simulados y el mismo sitio, número y total.', en: 'On a simulated site (level A0, no anchors): each batch file is published, its SHA-256 is the accrual\'s hash, and it says simulated data and the same site, number and total.' } },
    ranges: { t: { es: 'Tramos de las constancias', en: 'Statement ranges' }, d: { es: 'Desde 0 Wh, sin huecos ni solapes, nunca más allá de lo acumulado antes; cada constancia una sola vez, con su compromiso recalculado.', en: 'From 0 Wh, with no hole and no overlap, never past what was accrued before; each statement once, its commitment recomputed.' } },
    pairs: { t: { es: 'Unidades de cada constancia', en: "Each statement's units" }, d: { es: 'La transacción de cada constancia crea las unidades de su tramo y las destruye en la misma llamada, en el activo de su clase. Ningún otro evento de activo.', en: "Each statement's transaction creates its range's units and destroys them in the same call, on its class's asset. No other asset event." } },
    zero: { t: { es: 'Ninguna unidad fuera de una constancia', en: 'No unit outside a statement' }, d: { es: 'Horizon: nadie tiene unidades de los dos activos (cuentas, pools ni contratos), y en el archivo lo creado y lo destruido suman cero.', en: 'Horizon: nobody holds units of either asset (accounts, pools or contracts), and in the archive what was created and destroyed nets to zero.' } },
    locked: { t: { es: 'Cuentas de origen bloqueadas', en: 'Origin accounts locked' }, d: { es: 'Horizon: las dos cuentas de origen tienen peso maestro 0 y ningún otro firmante.', en: 'Horizon: both origin accounts have master weight 0 and no other signer.' } },
    relay: { t: { es: 'Relé de dos claves', en: 'Two-key relay' }, d: { es: 'Horizon: la cuenta del relé exige proponente + verificador (umbrales 2/2/2, clave maestra 0).', en: 'Horizon: the relay account needs proposer + verifier (thresholds 2/2/2, master key 0).' } }
  };
  var ST = { ok: { es: 'bien', en: 'ok' }, pending: { es: 'pendiente', en: 'pending' }, broken: { es: 'roto', en: 'broken' } };
  var T = {
    normal: { es: 'Es lo normal mientras la corrida avanza: los anclajes que faltan son más nuevos que la última hora archivada, o de sus últimos minutos.', en: 'This is normal while the run goes on: the missing anchors are newer than the last archived hour, or from its last minutes.' },
    late: { es: 'Esto no es la espera normal: hay anclajes más antiguos que la última hora archivada y sin acumular. El relé va atrasado.', en: 'This is not the normal wait: some anchors are older than the last archived hour and not accrued. The relay is behind.' },
    demo: { es: 'Ejemplo: datos sintéticos hechos por ops/test-fixtures/reconcile-v3.js con claves de prueba. No vienen de la red.', en: 'Example: synthetic data made by ops/test-fixtures/reconcile-v3.js with test keys. Not from the network.' },
    tampered: { es: 'Un carácter de un segmento se cambió antes de comprobarlo.', en: 'One character of one segment was changed before the check.' },
    read: { es: 'Leído {t} · {src}', en: 'Read {t} · {src}' },
    srcDemo: { es: 'ejemplo en este sitio', en: 'example on this site' },
    nStatements: { es: '{n} constancias', en: '{n} statements' },
    nAccruals: { es: '{n} acumulaciones · {w} anclajes esperando', en: '{n} accruals · {w} anchors waiting' },
    nAccruals1: { es: '{n} acumulaciones · 1 anclaje esperando', en: '{n} accruals · 1 anchor waiting' },
    windows: { es: '{e} eventos · {g} brechas · ledger {a}–{b}', en: '{e} events · {g} gaps · ledger {a}–{b}' },
    noWindows: { es: 'sin ventanas todavía', en: 'no window yet' },
    noneYet: { es: 'Ninguna constancia todavía.', en: 'No statement yet.' },
    covered: { es: 'acumulaciones 0–{k}', en: 'accruals 0–{k}' },
    notCovered: { es: 'ninguna: pasa de lo acumulado', en: 'none: past what was accrued' },
    loading: { es: 'Leyendo {what}…', en: 'Reading {what}…' },
    failed: { es: 'No se pudo conciliar: {m}', en: 'Could not reconcile: {m}' },
    noUrl: { es: 'Escribe la URL de una configuración v3.', en: 'Enter the URL of a v3 configuration.' },
    noEngine: { es: 'El código de conciliación no cargó; recarga la página.', en: 'The reconciliation code did not load; reload the page.' },
    pubRun: { es: 'El primer botón concilia la corrida de Instaward #2 en Stellar testnet, con datos simulados: el contrato publicado de QWATT {c}, desplegado en la ceremonia del {d}. Su archivo de eventos es público desde el 29 dic 2026: si ya no estuviera en su sitio, el veredicto sería ROTO. Mientras la corrida esté en curso, lo más común es PENDIENTE: el último anclaje suele llegar antes que su hora archivada. Unos minutos, entre una hora recién archivada y el anclaje siguiente, puede decir CONCILIADO. Los otros tres botones usan datos sintéticos.', en: 'The first button reconciles the Instaward #2 run on Stellar testnet, with simulated data: the published QWATT contract {c}, deployed at the ceremony of {d}. Its event archive has been public since 29 Dec 2026: if it were no longer in its place, the verdict would be BROKEN. While the run is on, expect PENDING most of the time: the newest anchor usually arrives before its hour is archived. For a few minutes, between a newly archived hour and the next anchor, it can say RECONCILED. The other three buttons use synthetic data.' },
    noRun: { es: 'No hay una corrida publicada que conciliar: el registro del contrato no se pudo leer o no nombra una configuración v3.', en: 'There is no published run to reconcile: the contract record could not be read or names no v3 configuration.' },
    noArchive: { es: 'Ahora no hay un archivo de eventos en {u}. No se concilió nada: esto no es CONCILIADO ni ROTO. Mientras tanto, prueba los ejemplos.', en: 'There is no event archive at {u} now. Nothing was reconciled: this is neither RECONCILED nor BROKEN. Meanwhile, try the examples.' },
    limited: { es: 'Un servidor público rechazó la lectura por ahora, casi siempre por demasiadas lecturas seguidas desde tu conexión ({m}). No es un veredicto: espera unos minutos y vuelve a intentarlo.', en: 'A public server refused the read for now, usually because of too many reads in a row from your connection ({m}). This is not a verdict: wait a few minutes and try again.' },
    pubWait: { es: 'Contrato publicado {c}, desplegado el {d}. Su configuración v3 se publica cuando el archivo de eventos esté en marcha.', en: 'Published contract {c}, deployed on {d}. Its v3 configuration is published once the event archive is running.' },
    isPub: { es: 'Es el contrato publicado de QWATT.', en: 'It is the published QWATT contract.' },
    notPub: { es: 'No es el contrato publicado de QWATT ({p}): esta corrida describe otro despliegue y no prueba nada sobre QWATT.', en: 'It is not the published QWATT contract ({p}): this run describes another deployment and proves nothing about QWATT.' },
    noPub: { es: 'El contrato de QWATT aún no está publicado (su registro no está en este sitio todavía): esta corrida no es la de QWATT.', en: 'The QWATT contract is not published yet (its record is not on this site yet): this run is not QWATT\'s.' },
    pubUnread: { es: 'No pudimos leer el contrato publicado: no sabemos si esta corrida es la de QWATT.', en: 'Could not read the published contract: we cannot tell whether this run is QWATT\'s.' },
    ok: { es: 'sin observaciones', en: 'nothing found' }
  };
  var WHAT = { archive: { es: 'el archivo de eventos', en: 'the event archive' }, snapshot: { es: 'las respuestas de ejemplo', en: 'the example answers' },
    horizon: { es: 'Horizon', en: 'Horizon' }, anchors: { es: 'los anclajes', en: 'the anchors' }, batches: { es: 'los archivos de lotes simulados', en: 'the simulated batch files' },
    segments: { es: 'los segmentos del archivo de eventos', en: 'the event archive segments' } };

  /* == helpers (both languages into a node, as a data-l pair) == */

  function fill(s, vars) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; }); }
  function pick(vars, lg) { var out = {}; Object.keys(vars || {}).forEach(function (k) { var v = vars[k]; out[k] = v && typeof v === 'object' ? v[lg] : v; }); return out; }
  function put(node, o, vars) {
    node.textContent = '';
    var es = fill(o.es, pick(vars, 'es')), en = fill(o.en, pick(vars, 'en'));
    if (es === en) { node.textContent = es; return node; }
    var a = d.createElement('span'); a.setAttribute('data-l', 'es'); a.textContent = es;
    var b = d.createElement('span'); b.setAttribute('data-l', 'en'); b.textContent = en;
    node.appendChild(a); node.appendChild(b);
    return node;
  }
  function el(tag, cls, o, vars) {
    var n = d.createElement(tag);
    if (cls) n.className = cls;
    if (o != null) { if (typeof o === 'string') n.textContent = o; else put(n, o, vars); }
    return n;
  }
  function fmt(n, loc) { try { return n.toLocaleString(loc); } catch (e) { return String(n); } }
  function num(n) { return { es: fmt(n, 'es-CL'), en: fmt(n, 'en-US') }; }
  function short(h) { return h ? h.slice(0, 10) + '…' + h.slice(-6) : '—'; }
  function when(iso) { return iso ? String(iso).replace('T', ' ').replace(/\.000Z$|Z$/, ' UTC') : '—'; }
  function say(o, vars) { put($('v3Progress'), o, vars); }

  /* == rendering == */

  function render(rep, how) {
    var box = $('v3Verdict');
    box.textContent = '';
    /* a run that is not on the published QWATT contract (and not one of the examples) proves nothing about QWATT:
       it says so first, and its verdict word is not shown as a QWATT verdict (no green, no red) */
    var jj = rep.demo || !rep.pub ? null : CT ? CT.judge(rep.pub, rep.contract) : 'unreadable';
    var foreign = jj !== null && jj !== 'ok';
    box.className = 'q-verdict ' + (foreign ? 'v-foreign' : rep.verdict === 'RECONCILED' ? 'v-ok' : rep.verdict === 'PENDING' ? 'v-pending' : 'v-broken');
    box.appendChild(el('p', 'v-word', W[rep.verdict]));
    var body = el('div', 'v-body');
    if (foreign) body.appendChild(el('p', 'v-other', jj === 'pending' ? T.noPub : jj === 'unreadable' ? T.pubUnread : T.notPub, { p: rep.pub.record ? rep.pub.record.contract : '' }));
    body.appendChild(el('p', null, V[rep.verdict]));
    var open1 = rep.checks.filter(function (c) { return c.state !== 'ok'; });
    if (rep.sites.some(function (s) { return s.late > 0; })) body.appendChild(el('p', null, T.late));
    else if (rep.verdict === 'PENDING' && open1.length === 1 && open1[0].id === 'anchors') body.appendChild(el('p', null, T.normal));
    if (rep.demo) body.appendChild(el('p', 'v-intro', T.demo));
    else if (jj === 'ok') body.appendChild(el('p', 'v-intro', T.isPub));
    if (how === 'tamper') body.appendChild(el('p', 'v-intro', T.tampered));
    body.appendChild(el('p', 'v-intro', T.read, { t: when(rep.read_at), src: rep.demo ? T.srcDemo : (rep.commit ? 'commit ' + rep.commit.slice(0, 7) : '—') }));
    box.appendChild(body);

    var acc = 0n, cl = 0n, open = 0n, nAcc = 0, waiting = 0, nSt = 0;
    rep.sites.forEach(function (s) { acc += s.accrued_wh; cl += s.closed_wh; open += s.open_wh; nAcc += s.accruals.length; waiting += s.waiting; nSt += s.statements.length; });
    ['v3Acc', 'v3Cl', 'v3Open', 'v3Win'].forEach(function (id) { $(id).setAttribute('data-src', rep.demo ? 'demo' : 'archivo'); });
    put($('v3Acc'), num(acc)); put($('v3Cl'), num(cl)); put($('v3Open'), num(open));
    put($('v3AccS'), waiting === 1 ? T.nAccruals1 : T.nAccruals, { n: num(nAcc), w: num(waiting) });
    put($('v3ClS'), T.nStatements, { n: num(nSt) });
    var a = rep.archive;
    put($('v3Win'), { es: fmt(a.windows, 'es-CL') + ' ventanas', en: fmt(a.windows, 'en-US') + ' windows' });
    if (a.head) put($('v3WinS'), T.windows, { e: num(a.events), g: num(a.gaps), a: num(a.genesis_ledger), b: num(a.head.ledger) });
    else put($('v3WinS'), T.noWindows);

    var tb = $('v3Checks');
    tb.textContent = '';
    rep.checks.forEach(function (c) {
      var tr = d.createElement('tr');
      tr.className = 'st-' + c.state;
      var th = d.createElement('th'); th.setAttribute('scope', 'row');
      th.appendChild(el('span', 'q-v3-t', C[c.id].t)); th.appendChild(el('span', 'q-v3-d', C[c.id].d));
      tr.appendChild(th);
      var td = d.createElement('td'); td.appendChild(el('span', 'q-v3-st', ST[c.state])); tr.appendChild(td);
      var notes = d.createElement('td');
      if (!c.notes.length) notes.appendChild(el('span', 'q-v3-none', T.ok));
      else {
        var ul = el('ul', 'q-v3-notes'); ul.setAttribute('lang', 'en');
        c.notes.slice(0, 20).forEach(function (n) { ul.appendChild(el('li', null, n)); });
        if (c.notes.length > 20) ul.appendChild(el('li', null, '… ' + (c.notes.length - 20) + ' more'));
        notes.appendChild(ul);
      }
      tr.appendChild(notes);
      tb.appendChild(tr);
    });

    var sb = $('v3Statements');
    sb.textContent = '';
    var k = 0;
    rep.sites.forEach(function (s) {
      s.statements.forEach(function (x) {
        var tr = d.createElement('tr');
        tr.appendChild(el('td', 'num', String(++k)));
        tr.appendChild(el('td', 'mono', { es: fmt(x.start_wh, 'es-CL') + ' – ' + fmt(x.end_wh, 'es-CL'), en: fmt(x.start_wh, 'en-US') + ' – ' + fmt(x.end_wh, 'en-US') }));
        var h = el('td', 'mono', short(x.statement)); h.title = x.statement; tr.appendChild(h);
        tr.appendChild(el('td', null, x.through_accrual == null ? T.notCovered : T.covered, { k: String(x.through_accrual) }));
        tr.appendChild(el('td', 'num', num(x.ledger)));
        sb.appendChild(tr);
      });
    });
    if (!k) { var tr = d.createElement('tr'), td = el('td', null, T.noneYet); td.colSpan = 5; tr.appendChild(td); sb.appendChild(tr); }
    $('v3Result').hidden = false;
  }

  /* == running == */

  /** Fetch as the engine does, with one character of the first archived segment changed on the way in. */
  function tamperedFetch() {
    var done = false;
    return async function (url) {
      var r = await fetch(url, { cache: 'no-store' });
      if (r.status === 404) return null;
      if (!r.ok) throw new Error(url + ': HTTP ' + r.status);
      var t = await r.text();
      if (!done && /\/segments\/\d+-\d+\.jsonl$/.test(url) && t) {
        done = true;
        t = t.replace(/"tx_hash":"(.)/, function (m, c) { return '"tx_hash":"' + (c === '0' ? '1' : '0'); });
      }
      return t;
    };
  }

  var busy = false;
  async function run(configUrl, how) {
    if (busy) return;
    if (!R3) { say(T.noEngine); return; }
    busy = true;
    var buttons = d.querySelectorAll('[data-v3], #v3Go'), had = d.activeElement;
    $('v3Result').hidden = true;   // never leave the last run's verdict beside another run's message
    Array.prototype.forEach.call(buttons, function (b) { b.disabled = true; });
    try {
      var rep = await R3.run(configUrl, {
        via: 'api', getText: how === 'tamper' ? tamperedFetch() : undefined,
        onProgress: function (w) { var p = String(w).split(' '), o = WHAT[p[0]], n = p[1] ? ' (' + p[1] + ')' : ''; say(T.loading, { what: o ? { es: o.es + n, en: o.en + n } : w }); }
      });
      $('v3Progress').textContent = '';
      rep.pub = await pub;
      render(rep, how);
    } catch (e) {
      var m = e && e.message ? e.message : String(e);
      if (e && e.code === R3.NOT_PUBLISHED) say(T.noArchive, { u: e.url });
      else say(/HTTP (403|429)\b/.test(m) ? T.limited : T.failed, { m: m });
    } finally {
      busy = false;
      Array.prototype.forEach.call(buttons, function (b) { b.disabled = false; });
      if (d.activeElement === d.body && had && had.focus) had.focus({ preventScroll: true });   // disabling the button dropped the keyboard's place
    }
  }

  function start() {
    Array.prototype.forEach.call(d.querySelectorAll('[data-v3]'), function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-v3');
        if (k === 'published') { pub.then(function (info) { var u = CT ? CT.configUrl(info) : null; if (u) run(u, k); else say(T.noRun); }); return; }
        run(DEMO[k === 'tamper' ? 'reconciled' : k], k);
      });
    });
    $('v3Go').addEventListener('click', function () {
      var u = $('v3In').value.trim();
      if (!u) { say(T.noUrl); return; }
      run(u, 'url');
    });
    $('v3In').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); $('v3Go').click(); } });
    pub.then(showPublished);
  }

  /** The note above the buttons names the published contract; the first button runs its config. */
  function showPublished(info) {
    var box = $('v3Run');
    if (!box || !info || info.state !== 'live') return;
    var r = info.record, url = CT.configUrl(info);
    put(box, url ? T.pubRun : T.pubWait, { c: r.contract, d: r.deployed });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start); else start();
}(typeof self !== 'undefined' ? self : this));
