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

  /* == hero: a halftone sun rising over copper dust; the pointer stirs the dust and swells the sun's dots, a click sends a pulse (decorative) == */
  function field() {
    var cv = d.getElementById('qWave'), H = cv && cv.parentElement;
    if (!cv || !cv.getContext) return;
    var X = cv.getContext('2d'), k, w, h, hz, cx, cy, R, P = [], S = [], Q = [], on = 1, raf, t = 0, mx = -1e5, my = -1e5, M = Math;
    function home(p) { p.hx = p.u * w; p.hy = hz + 6 * k + M.abs(p.o) * (h - hz) * (0.12 + 0.5 * (1 - p.u)) + M.sin(t + p.f) * 3 * k; }
    function seed() {
      var r = H.getBoundingClientRect(), n, x, y, e, g;
      k = M.min(root.devicePixelRatio || 1, 2); w = r.width * k;
      R = M.max(0.5 * w, 280 * k); cx = 0.62 * w; cy = 18 * k + R; hz = 18 * k + 0.22 * R;
      H.style.setProperty('--hz', (hz / k | 0) + 'px');
      h = H.getBoundingClientRect().height * k; cv.width = w; cv.height = h;
      for (S = [], g = 6 * k, y = 18 * k; y < hz; y += g) for (x = (y / g & 1) * g / 2; x < w; x += g) { e = M.hypot(x - cx, y - cy) / R; if (e < 1) S.push([x, y, e * e]); }
      for (P = [], n = M.min(1100, r.width * r.height / 900 | 0); n--;) {
        var p = { u: M.random(), o: M.random() + M.random() + M.random() - 1.5, f: M.random() * 7, v: 1e-4 + M.random() * 3e-4,
          s: (M.random() < 0.1 ? 2.4 : 1.4) * k, a: 0.25 + M.random() * 0.65, g: M.random() < 0.7, vx: 0, vy: 0 };
        home(p); p.x = p.hx; p.y = p.hy; P.push(p);
      }
    }
    function frame() {
      var R2 = 14400 * k * k, cs = root.getComputedStyle(H), c = [cs.getPropertyValue('--accent'), cs.getPropertyValue('--gold')], i, j, p, q, x, y, e, l;
      X.clearRect(0, 0, w, h);
      for (X.fillStyle = c[1], i = 0; q = S[i]; i++) {
        x = q[0] - mx; y = q[1] - my; e = x * x + y * y;
        l = (0.4 + 0.6 * q[2]) * (0.75 + 0.25 * M.sin(q[2] * 30 - t * 4)) * 1.7 * k * (e < R2 ? 2.4 - 1.4 * e / R2 : 1);
        X.globalAlpha = 0.14 + 0.5 * q[2]; X.fillRect(q[0] - l / 2, q[1] - l / 2, l, l);
      }
      for (j = Q.length; j--;) { Q[j].r += 7 * k; if ((Q[j].l -= 0.016) <= 0) Q.splice(j, 1); }
      for (i = 0; i < P.length; i++) {
        p = P[i]; x = p.x - mx; y = p.y - my; e = x * x + y * y; l = 0;
        if (!reduced && (p.u += p.v) > 1) { p.u--; p.x = 0; }
        home(p);
        if (e < R2) { l = 1 - e / R2; e = l * 1.8 / (M.sqrt(e) + 1); p.vx += x * e; p.vy += y * e; }
        for (j = 0; q = Q[j]; j++) {
          x = p.x - q.x; y = p.y - q.y; e = M.sqrt(x * x + y * y) + 1;
          if (M.abs(e - q.r) < 24 * k) { p.vx += x / e * 2.2 * k * q.l; p.vy += y / e * 2.2 * k * q.l; l = M.max(l, q.l); }
        }
        p.x += p.vx = (p.vx + (p.hx - p.x) * 0.012) * 0.9; p.y += p.vy = (p.vy + (p.hy - p.y) * 0.012) * 0.9;
        X.globalAlpha = M.min(1, p.a * (0.65 + 0.35 * M.sin(t * 3 + p.f)) * M.min(1, p.u * 12, (1 - p.u) * 12) + l * 0.7);
        X.fillStyle = c[+p.g]; X.fillRect(p.x, p.y, p.s * (1 + l), p.s * (1 + l));
      }
      X.strokeStyle = c[1]; X.lineWidth = k;
      for (j = 0; q = Q[j]; j++) { X.globalAlpha = q.l * 0.35; X.beginPath(); X.arc(q.x, q.y, q.r, 0, 7); X.stroke(); }
      X.globalAlpha = 1; t += 0.01;
      if (!reduced && on && !d.hidden) raf = root.requestAnimationFrame(frame);
    }
    function go() { root.cancelAnimationFrame(raf); raf = root.requestAnimationFrame(frame); }
    function at(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * k, (e.clientY - r.top) * k, e.clientX - r.left, e.clientY - r.top]; }
    function fit() { seed(); if (reduced) frame(); }
    seed(); frame();
    if (root.ResizeObserver) new root.ResizeObserver(fit).observe(H); else root.addEventListener('resize', fit);
    root.addEventListener('qwatt-theme', function () { if (reduced) frame(); });
    if (reduced) return;
    H.addEventListener('pointermove', function (e) { e = at(e); mx = e[0]; my = e[1]; H.style.setProperty('--mx', e[2] + 'px'); H.style.setProperty('--my', e[3] + 'px'); });
    H.addEventListener('pointerleave', function () { mx = my = -1e5; });
    H.addEventListener('pointerdown', function (e) { if (!e.target.closest('a,button,[data-widget]') && Q.length < 5) { e = at(e); Q.push({ x: e[0], y: e[1], r: 0, l: 1 }); } });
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
