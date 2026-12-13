/**
 * QWATT home page: the energy field behind the hero (decorative), the mini
 * "try to fool the verifier" lab (the real gate engine, simulated input, sends
 * nothing) and the filter of the "every idea" index.
 */
(function (root) {
  'use strict';
  var d = root.document, S = root.QWATT_SITE;
  if (!d || !S) return;
  var pair = S.pair, esc = S.esc;
  var reduced = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* == hero: gold dust riding an energy wave and its 3rd and 5th harmonics; the pointer stirs the dust, a click adds a 7th harmonic that dies away (decorative) == */
  function field() {
    var cv = d.getElementById('qWave'), H = cv && cv.parentElement;
    if (!cv || !cv.getContext) return;
    var X = cv.getContext('2d'), C = [1, 1, 1, 0, 0, 2], A = [0.45, 0.75, 1, 0.5, 0.85, 1], k, w, h, B, P = [], on = 1, raf, t = 0, z = 0, mx = -1e5, my = -1e5, M = Math;
    function rnd() { return M.random(); }
    function seed() {
      var r = H.getBoundingClientRect(), n, e;
      k = M.min(root.devicePixelRatio || 1, 1.5); cv.width = w = r.width * k; cv.height = h = r.height * k;
      B = M.min(h * 0.6, 170 * k + w * 0.26);
      for (P = [], n = M.min(16000, w * B / 28 / k / k | 0); n--;) {
        e = rnd();
        P.push({ j: e < 0.6 ? 1 : e < 0.85 ? 3 : 5, u: rnd(), o: (rnd() + rnd() + rnd() - 1.5) * (rnd() < 0.15 ? 4 : 1), v: 4e-5 + rnd() * 1e-4, s: (rnd() < 0.08 ? 2 : 1.1) * k, dx: 0, dy: 0 });
      }
    }
    function frame() {
      var R2 = 12000 * k * k, cs = root.getComputedStyle(H), c = [cs.getPropertyValue('--accent'), cs.getPropertyValue('--gold'), cs.getPropertyValue('--ink')], b, i, p, a, x, y, e, l, f;
      X.clearRect(0, 0, w, h);
      for (b = 0; b < 6; b++) {
        X.globalAlpha = M.min(1, A[b] * (0.8 + 0.2 * M.sin(t * 2.3 + b * 1.7) + z * 0.4)); X.fillStyle = c[C[b]]; X.beginPath();
        for (i = b; p = P[i]; i += 6) {
          if (!reduced && (p.u += p.v) > 1) p.u--;
          a = p.u * 5 - t * 0.3; x = p.u * w;
          y = (0.45 + 0.28 * M.sin(a) + (p.j > 1) * 0.3 / p.j * M.sin(p.j * a + p.j) + z * 0.07 * M.sin(7 * a - t * 9) + p.o * 0.2 * (1.1 + M.sin(p.u * 9 + p.j - t * 0.3)) / p.j) * B;
          e = x + p.dx - mx; l = y + p.dy - my; f = e * e + l * l;
          if (f < R2) { f = (1 - f / R2) * 9 * k / (M.sqrt(f) + 1); p.dx += e * f; p.dy += l * f; }
          X.rect(x + (p.dx *= 0.93), y + (p.dy *= 0.93), p.s, p.s);
        }
        X.fill();
      }
      X.globalAlpha = 1; t += 0.01; z *= 0.99;
      if (!reduced && on && !d.hidden) raf = root.requestAnimationFrame(frame);
    }
    function go() { root.cancelAnimationFrame(raf); raf = root.requestAnimationFrame(frame); }
    function fit() { seed(); if (reduced) frame(); }
    seed(); frame();
    if (root.ResizeObserver) new root.ResizeObserver(fit).observe(H); else root.addEventListener('resize', fit);
    root.addEventListener('qwatt-theme', function () { if (reduced) frame(); });
    if (reduced) return;
    H.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; mx = x * k; my = y * k; H.style.setProperty('--mx', x + 'px'); H.style.setProperty('--my', y + 'px'); });
    H.addEventListener('pointerleave', function () { mx = my = -1e5; });
    H.addEventListener('pointerdown', function (e) { if (!e.target.closest('a,button,[data-widget]')) z = 1; });
    if (root.IntersectionObserver) new root.IntersectionObserver(function (es) { on = es[0].isIntersecting; if (on) go(); }).observe(cv);
    d.addEventListener('visibilitychange', function () { if (!d.hidden && on) go(); });
  }

  /* == mini lab: three attempts against the real gate engine == */
  var PRESETS = {
    honest: { ts: '2026-09-20T16:30:00Z', a: 9800, b: 9650, title: { es: 'Intervalo honesto', en: 'Honest interval' } },
    night: { ts: '2026-09-20T06:00:00Z', a: 8000, b: 7900, title: { es: 'Generar de noche', en: 'Generate at night' } },
    covered: { ts: '2026-09-20T16:30:00Z', a: 9800, b: 1200, title: { es: 'Sensor tapado', en: 'Covered sensor' } }
  };
  var current = 'honest';
  var ELEVATION = {
    'elevation.ok': { es: 'El sol está sobre el umbral del perfil.', en: 'The sun is above the profile threshold.' },
    'elevation.idle': { es: 'Sin generación que justificar.', en: 'No generation to justify.' },
    'elevation.night': { es: 'Generación reportada con el sol bajo el umbral del perfil: de noche.', en: 'Generation reported with the sun below the profile threshold: at night.' },
    'skipped.upstream': { es: 'No evaluada: una compuerta anterior rechazó la entrada.', en: 'Not evaluated: an earlier gate rejected the input.' }
  };
  function interval(p) {
    var end = new Date(Date.parse(p.ts) + 300000).toISOString().replace('.000Z', 'Z');
    return { ts_start: p.ts, ts_end: end, dt_s: 300, meters: { a: { mwh: p.a }, b: { mwh: p.b } } };
  }
  function wh(mwh) { var v = (mwh / 1000).toFixed(2); return S.lang() === 'en' ? v : v.replace('.', ','); }
  function renderLab() {
    var out = d.getElementById('labOut');
    var G = root.QWATT_GATES, SPEC = root.QWATT_GATES_SPEC;
    if (!out || !G || !SPEC) return;
    var p = PRESETS[current];
    var res = G.evaluateInterval(interval(p), SPEC.profiles.bench, SPEC);
    var lg = S.lang();
    /* numbers in the gate messages as on the rest of the page (and as verificacion-lab.js): decimal comma in ES */
    var n1 = function (x, k) { var v = x.toFixed(k == null ? 1 : k); return lg === 'en' ? v : v.replace('.', ','); };
    var INT = { dt: 1, dt_ts: 1, max_dt: 1, max_skew: 1, skew: 1, minutes: 1, nameplate: 1 };
    var fmt = function (v, k) {
      if (typeof v !== 'number') return String(v);
      if (INT[k]) return String(Math.round(v));
      if (k === 'diff' || k === 'tol') return n1(v, 2);
      if (k === 'ratio') return n1(v, 3);
      return n1(v);
    };
    var titles = {};
    (SPEC.gates || []).forEach(function (g) { titles[g.id] = g.title; });
    var gates = res.checks.map(function (c) {
      /* G2 says only above / below the threshold: the degrees at a known time would hint at the reference location. */
      var msg = c.id === 'elevation' ? S.t(ELEVATION[c.code] || ELEVATION['elevation.ok'])
        : SPEC.messages && SPEC.messages[lg] && SPEC.messages[lg][c.code] ? G.format(SPEC.messages[lg][c.code], c.detail, fmt) : c.code;
      var t = titles[c.id] || { es: c.id, en: c.id };
      var st = c.status === 'pass' ? '<span class="q-state" data-state="ok">' + pair({ es: '✓ PASA', en: '✓ PASSES' }) + '</span>'
        : c.status === 'fail' ? '<span class="q-state" data-state="fail">' + pair({ es: '✗ FALLA', en: '✗ FAILS' }) + '</span>'
          : '<span class="q-state" data-state="na">' + pair({ es: '– NO SE EVALÚA', en: '– NOT EVALUATED' }) + '</span>';
      return '<li><b translate="no">' + esc(c.label || c.id) + '</b><span>' + pair(t) + ' · ' + st + '<br>' + esc(msg) + '</span></li>';
    }).join('');
    var basis = Math.min(p.a, p.b);
    var verdict = res.verdict === 'accept'
      ? '<p class="q-verdict" data-v="accept"><span data-l="es">ACEPTADO · se anclaría min(A,B) = ' + S.num(wh(basis), 'demo') + ' Wh</span>' +
        '<span data-l="en">ACCEPTED · min(A,B) = ' + S.num(wh(basis), 'demo') + ' Wh would be anchored</span></p>'
      : '<p class="q-verdict" data-v="reject">' + pair({ es: 'RECHAZADO · {n} filtro(s) fallaron · no se anclaría', en: 'REJECTED · {n} filter(s) failed · nothing would be anchored' }, { n: res.failures.length }) + '</p>';
    out.innerHTML = verdict +
      '<p class="q-meters">' + pair({ es: 'Medidor A: ', en: 'Meter A: ' }) + S.num(wh(p.a), 'demo') + ' Wh · ' + pair({ es: 'Medidor B: ', en: 'Meter B: ' }) + S.num(wh(p.b), 'demo') + ' Wh · ' +
      pair({ es: '5 minutos desde las ', en: '5 minutes from ' }) + esc(p.ts.slice(11, 16)) + ' UTC</p>' +
      '<ul class="q-gates">' + gates + '</ul>' + S.badge('demo');
    var bs = d.querySelectorAll('[data-preset]');
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-pressed', bs[i].getAttribute('data-preset') === current ? 'true' : 'false');
  }
  function lab() {
    var box = d.getElementById('labPresets');
    if (!box) return;
    box.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-preset]');
      if (!b) return;
      current = b.getAttribute('data-preset');
      renderLab();
    });
    renderLab();
    S.onLang(renderLab);
  }

  /* == "every idea" filter == */
  function ideas() {
    var bar = d.getElementById('ideaFilters');
    if (!bar) return;
    var cards = d.querySelectorAll('.q-idea[data-tags]');
    var btns = bar.querySelectorAll('[data-filter]');
    for (var i = 0; i < btns.length; i++) {
      var f = btns[i].getAttribute('data-filter'), n = 0;
      for (var j = 0; j < cards.length; j++) if (f === 'all' || (' ' + cards[j].getAttribute('data-tags') + ' ').indexOf(' ' + f + ' ') >= 0) n++;
      var c = btns[i].querySelector('.q-count'); if (c) c.textContent = '(' + n + ')';
    }
    bar.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-filter]');
      if (!b) return;
      var f = b.getAttribute('data-filter');
      for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-pressed', btns[i] === b ? 'true' : 'false');
      for (var j = 0; j < cards.length; j++) cards[j].hidden = !(f === 'all' || (' ' + cards[j].getAttribute('data-tags') + ' ').indexOf(' ' + f + ' ') >= 0);
    });
  }

  function start() { field(); lab(); ideas(); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start); else start();
}(typeof self !== 'undefined' ? self : this));
