/**
 * QWATT home page, Quantum Dawn: the solar field behind the hero (magnetic filaments, slow pulses, drifting
 * particles) and the interactive energy spectrum. Both are decorative brand art, not measured energy data.
 *
 * Performance: each canvas draws only while it is on screen and the tab is visible; the pixel ratio is capped
 * (1.5 on small screens, 2 elsewhere); small screens draw fewer lines and particles. Accessibility: one button
 * pauses and resumes all motion (a native <button>, so keyboard and pointer both work); with
 * prefers-reduced-motion the page starts paused and draws one still frame. Nothing is stored and nothing is sent.
 */
(function (root) {
  'use strict';
  var d = root.document, S = root.QWATT_SITE, M = Math;
  if (!d || !S) return;
  var hero = d.getElementById('qdField'), waves = d.getElementById('qdWaves'), btn = d.getElementById('qdMotion'), bar = d.getElementById('qdSwatches');
  if (!hero || !waves || !hero.getContext) return;

  var COLORS = [
    ['#7048E8', { es: 'Violeta cuántico', en: 'Quantum violet' }, { es: 'Innovación y diseño del protocolo.', en: 'Innovation and protocol design.' }],
    ['#246BFD', { es: 'Azul eléctrico', en: 'Electric blue' }, { es: 'Infraestructura y tecnología.', en: 'Infrastructure and technology.' }],
    ['#00BCD4', { es: 'Cian de frecuencia', en: 'Frequency cyan' }, { es: 'Conectividad y flujo de datos.', en: 'Connectivity and data flow.' }],
    ['#27C879', { es: 'Verde renovable', en: 'Renewable green' }, { es: 'Generación y constancias verificables.', en: 'Generation and verifiable records.' }],
    ['#F4D83E', { es: 'Amarillo eléctrico', en: 'Electric yellow' }, { es: 'Potencia y electricidad.', en: 'Power and electricity.' }],
    ['#FF8738', { es: 'Naranja solar', en: 'Solar orange' }, { es: 'Generación de energía solar.', en: 'Solar energy generation.' }],
    ['#C6A15B', { es: 'Oro metálico', en: 'Metallic gold' }, { es: 'Registros que perduran.', en: 'Records that last.' }]
  ];
  var reduced = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var paused = !!reduced, sel = 0, raf = 0, last = 0, seen = { h: true, w: false };
  var hx = hero.getContext('2d'), wx = waves.getContext('2d'), hw, hh, ww, wh, small, P = [];

  /* == swatches: real buttons, one pressed at a time == */
  function pick(i) {
    sel = i;
    d.getElementById('qdName').innerHTML = S.pair(COLORS[i][1]);
    d.getElementById('qdDesc').innerHTML = S.pair(COLORS[i][2]);
    var bs = bar.querySelectorAll('button');
    for (var j = 0; j < bs.length; j++) bs[j].setAttribute('aria-pressed', String(j === i));
    if (paused) drawWaves(last);
  }
  COLORS.forEach(function (c, i) {
    var b = d.createElement('button');
    b.type = 'button';
    b.style.setProperty('--sw', c[0]);
    b.setAttribute('aria-pressed', String(i === sel));
    b.innerHTML = '<span class="q-vh">' + S.pair(c[1]) + '</span>';
    b.addEventListener('click', function () { pick(i); });
    bar.appendChild(b);
  });

  /* == sizing == */
  function fit(cv, ctx) {
    var r = cv.getBoundingClientRect(), k = M.min(root.devicePixelRatio || 1, small ? 1.5 : 2);
    cv.width = M.max(1, r.width * k | 0); cv.height = M.max(1, r.height * k | 0);
    ctx.setTransform(k, 0, 0, k, 0, 0);
    return [r.width, r.height];
  }
  function size() {
    small = root.innerWidth < 800;
    var a = fit(hero, hx), b = fit(waves, wx);
    hw = a[0]; hh = a[1]; ww = b[0]; wh = b[1];
    var n = small ? 34 : 65;
    if (P.length !== n) {
      P = [];
      for (var i = 0; i < n; i++) P.push({ x: M.random(), y: M.random(), r: M.random() * 1.5 + 0.2, s: M.random() * 0.000025 + 0.000008, a: M.random() * 0.5 + 0.15 });
    }
    drawHero(last); drawWaves(last);
  }

  /* == the spectrum, star-field style: rows of points riding one wave and its 3rd and 5th harmonics.
        Each row mixes the harmonics a little differently; the chosen colour rides in front, brighter.
        Each point twinkles on its own slow phase. Decorative, not measured data. == */
  function hash(i) { var x = M.sin(i * 127.1) * 43758.5453; return x - M.floor(x); }
  function drawWaves(t) {
    if (!ww) return;
    var n = small ? 20 : 26, gap = small ? 3.5 : 6, k, idx, x, u, env, a, y, h3, h5, tw, sz, front, i, c;
    wx.clearRect(0, 0, ww, wh);
    for (k = 0; k < n; k++) {
      idx = (k + sel + 4) % 7; front = idx === sel;
      h3 = 0.30 + 0.25 * M.sin(k * 0.7); h5 = 0.16 + 0.12 * M.cos(k * 0.9);
      c = COLORS[idx][0];
      wx.fillStyle = c;
      for (x = (k % 2) * gap / 2, i = 0; x <= ww; x += gap, i++) {
        u = x / ww; env = M.sin(M.PI * u) * 0.8 + 0.2;
        a = u * 6.2 - t * 0.00035 + k * 0.11;
        y = wh * 0.44 + (M.sin(a) + h3 * M.sin(3 * a + k * 0.2) / 1.5 + h5 * M.sin(5 * a - k * 0.3) / 2) * wh * 0.2 * env + (k - n / 2) * (small ? 4.5 : 3.4);
        tw = 0.55 + 0.45 * M.sin(t * 0.0015 * (0.4 + hash(k * 997 + i)) + hash(i * 31 + k) * 6.28);
        sz = (front ? 1.7 : 1.05) * (hash(k * 13 + i * 7) < 0.06 ? 1.9 : 1);
        wx.globalAlpha = (front ? 0.9 : small ? 0.4 : 0.3) * tw * (0.35 + 0.65 * env);
        wx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
      }
    }
    wx.globalAlpha = 1;
  }

  /* == the hero: magnetic filaments and gold and violet pulses rising from the sun, and drifting particles == */
  function drawHero(t) {
    if (!hw) return;
    var cx = hw * (small ? 0.70 : 0.74), cy = hh * 0.60, sc = M.min(hw, hh), i, q, ph, f, r, p, fade;
    hx.clearRect(0, 0, hw, hh);
    fade = hx.createLinearGradient(0, 0, hw, 0);
    fade.addColorStop(0, 'rgba(155,101,240,0)'); fade.addColorStop(0.31, 'rgba(155,101,240,0)'); fade.addColorStop(0.60, 'rgba(177,123,251,.18)');
    fade.addColorStop(0.75, 'rgba(255,204,124,.39)'); fade.addColorStop(1, 'rgba(224,171,255,.08)');
    hx.strokeStyle = fade;
    for (i = 0; i < (small ? 9 : 14); i++) {
      q = i / 13; ph = t * 0.00023 + i * 0.39;
      hx.beginPath();
      hx.moveTo(cx - sc * (0.12 + q * 0.18), cy + sc * (0.08 + q * 0.08));
      hx.bezierCurveTo(cx - sc * (0.65 + q * 0.27), cy - sc * (0.44 + q * 0.17) + M.sin(ph) * sc * 0.032, cx + sc * (0.50 + q * 0.25), cy - sc * (0.60 + q * 0.21) + M.cos(ph) * sc * 0.028, cx + sc * (0.11 + q * 0.16), cy + sc * (0.07 + q * 0.10));
      hx.lineWidth = i % 5 === 0 ? 1.5 : 0.7;
      hx.stroke();
    }
    hx.lineWidth = 1.2;
    for (i = 0; i < 5; i++) {
      f = (t * 0.000075 + i / 5) % 1; r = sc * (0.075 + f * 0.65);
      hx.beginPath();
      hx.ellipse(cx, cy, r, r * 0.68, -0.26, M.PI * 1.02, M.PI * 1.96);
      hx.strokeStyle = i % 2 ? 'rgba(244,203,132,' + (0.13 * (1 - f)) + ')' : 'rgba(179,120,255,' + (0.20 * (1 - f)) + ')';
      hx.stroke();
    }
    hx.fillStyle = 'rgb(227,204,255)';
    for (i = 0; i < P.length; i++) {
      p = P[i]; hx.globalAlpha = p.a;
      hx.beginPath(); hx.arc((p.x + t * p.s) % 1 * hw, p.y * hh, p.r, 0, M.PI * 2); hx.fill();
    }
    hx.globalAlpha = 1;
  }

  /* == one loop for both canvases; it runs only while one of them is on screen, the tab is visible and motion is on == */
  function frame(t) {
    raf = 0; last = t;
    if (seen.h) drawHero(t);
    if (seen.w) drawWaves(t);
    run();
  }
  function run() { if (!raf && !paused && !d.hidden && (seen.h || seen.w)) raf = root.requestAnimationFrame(frame); }
  function stop() { if (raf) root.cancelAnimationFrame(raf); raf = 0; }

  function setPaused(v) {
    paused = v;
    if (btn) btn.setAttribute('aria-pressed', String(paused));
    if (paused) stop(); else run();
  }
  if (btn) btn.addEventListener('click', function () { setPaused(!paused); });

  if (root.IntersectionObserver) {
    var io = new root.IntersectionObserver(function (es) {
      es.forEach(function (e) { seen[e.target === hero ? 'h' : 'w'] = e.isIntersecting; });
      run();
    });
    io.observe(hero); io.observe(waves);
  } else seen.w = true;
  d.addEventListener('visibilitychange', function () { if (d.hidden) stop(); else run(); });

  var rt = 0;
  root.addEventListener('resize', function () { root.clearTimeout(rt); rt = root.setTimeout(size, 120); });
  size();
  setPaused(paused);
})(typeof window !== 'undefined' ? window : this);
