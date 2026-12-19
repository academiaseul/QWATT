/**
 * QWATT home page, Quantum Dawn: the solar field behind the hero (magnetic filaments, slow pulses, drifting
 * particles), the deep wave and the interactive energy spectrum. All of it is decorative brand art, not measured
 * energy data. The hero's 20-second film is drawn by quantum-dawn-gl.js (WebGL); while that runs, the 2D field here
 * stays empty, and without WebGL the photo and this 2D field are the static fallback.
 *
 * Motion interface for quantum-dawn-gl.js: this file owns the paused state. It keeps window.QWATT_QD.paused current
 * and dispatches a 'qd:motion' event on the document (detail.paused) whenever it changes. The WebGL file answers with
 * a 'qd:gl' event (detail.on) when it starts or stops drawing.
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
  var paused = !!reduced, sel = 0, raf = 0, last = 0, seen = { h: true, w: false, d: true }, glOn = false, QD = root.QWATT_QD = { paused: paused };
  var hx = hero.getContext('2d'), wx = waves.getContext('2d'), hw, hh, ww, wh, small, P = [];

  /* == swatches: real buttons, one pressed at a time == */
  function pick(i) {
    sel = i;
    d.getElementById('qdName').innerHTML = S.pair(COLORS[i][1]);
    d.getElementById('qdDesc').innerHTML = S.pair(COLORS[i][2]);
    var bs = bar.querySelectorAll('button');
    for (var j = 0; j < bs.length; j++) bs[j].setAttribute('aria-pressed', String(j === i));
    qd.querySelector('.qd-mark').style.setProperty('--mk', COLORS[i][0]);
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
    fitDeep();
    drawHero(last); drawWaves(last); drawDeep(last);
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
    if (glOn) return;                                  /* the WebGL hero is running: the 2D field stays empty */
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

  /* hp: how far the hero has scrolled away (0 at the top, 1 when it has left); the deep wave fades in with it */
  var hp = reduced ? 1 : 0;
  function ease(a, b, v) { v = M.min(1, M.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); }

  /* == the deep wave: rows of points on one wave and its 3rd and 5th harmonics, seen in perspective. Scrolling moves
        the camera forward, so rows grow, pass by and new ones rise from the distance; time adds a slow drift.
        Violet far away, gold up close. Decorative. == */
  var deep = d.getElementById('qdDeep'), dx2 = deep && deep.getContext('2d'), dw = 0, dh = 0, cam = 0, deepOff = null;
  function fitDeep() { if (!deep) return; var a = fit(deep, dx2); dw = a[0]; dh = a[1]; }
  function drawDeep(t) {
    if (!dw) return;
    var rows = small ? 20 : 30, D = 26, f = dh * 0.9, hz = dh * 0.36, k, z, u, x, a, y, al, sz, near, col, gap, sx, zr;
    var y0 = root.pageYOffset || 0, zc = y0 * 0.0045 + t * 0.00018;
    cam += (zc - cam) * (paused ? 1 : 0.12);
    var wa = ease(0.7, 0.96, hp), off = wa <= 0.01;
    if (off !== deepOff) { deepOff = off; deep.style.visibility = off ? 'hidden' : ''; }   /* no empty full-screen layer to composite */
    if (off) return;
    dx2.clearRect(0, 0, dw, dh);
    for (k = 0; k < rows; k++) {
      z = ((k * D / rows - cam) % D + D) % D + 0.5;
      u = f / z; near = 1 - z / D;                       /* u: pixels per world unit at this depth */
      al = M.min(1, (D - z) / 6) * M.min(1, (z - 0.5) / 1.5) * (0.14 + 0.46 * near * near) * wa;
      if (al <= 0.01) continue;
      col = near > 0.8 ? '245,213,157' : near > 0.5 ? '196,163,255' : '132,96,240';
      dx2.fillStyle = 'rgb(' + col + ')'; dx2.globalAlpha = al;
      sz = M.max(0.8, M.min(3.6, u / 70)); gap = M.max(small ? 6 : 5, M.min(15, u / 22)); zr = cam + z;
      for (sx = (k % 3) * gap / 3; sx <= dw; sx += gap) {
        x = (sx - dw * 0.5) / u;
        a = x * 0.55 + zr * 0.5 - t * 0.00035;
        y = (M.sin(a) + 0.42 * M.sin(3 * a + zr * 0.3) / 1.5 + 0.26 * M.sin(5 * a - zr * 0.2) / 2) * 0.55 + 1.5;
        dx2.fillRect(sx - sz / 2, hz + y * u - sz / 2, sz, sz);
      }
    }
    dx2.globalAlpha = 1;
  }

  /* == one loop for both canvases; it runs only while one of them is on screen, the tab is visible and motion is on == */
  function frame(t) {
    raf = 0; last = t;
    if (seen.h && !glOn) drawHero(t);
    if (seen.d) drawDeep(t);
    if (seen.w) drawWaves(t);
    run();
  }
  function run() { if (!raf && !paused && !d.hidden && ((seen.h && !glOn) || seen.w || (seen.d && hp > 0.69))) raf = root.requestAnimationFrame(frame); }
  function stop() { if (raf) root.cancelAnimationFrame(raf); raf = 0; }

  function setPaused(v) {
    paused = QD.paused = v;
    if (btn) btn.setAttribute('aria-pressed', String(paused));
    if (paused) stop(); else run();
    var ev;
    try { ev = new root.CustomEvent('qd:motion', { detail: { paused: paused } }); } catch (e) { ev = null; }
    if (ev) d.dispatchEvent(ev);
  }
  d.addEventListener('qd:gl', function (e) { glOn = !!(e.detail && e.detail.on); drawHero(last); run(); });
  if (btn) btn.addEventListener('click', function () { setPaused(!paused); });

  if (root.IntersectionObserver) {
    var io = new root.IntersectionObserver(function (es) {
      es.forEach(function (e) { seen[e.target === hero ? 'h' : 'w'] = e.isIntersecting; });
      run();
    });
    io.observe(hero); io.observe(waves);
  } else seen.w = true;
  /* Protocol scene, drawn by scroll alone: a day's curve, hourly samples, two signature rings, then one
     block per hour that fills once. An illustration, not measured data. */
  var tr, tx;
  function trace(p) {
    if (!tx) return;
    var W = tr.clientWidth, H = tr.clientHeight, k = M.min(2, root.devicePixelRatio || 1), n = 24, i, u, x, y, s;
    if (!W || !H) return;
    if (tr.width !== M.round(W * k)) { tr.width = M.round(W * k); tr.height = M.round(H * k); }
    tx.setTransform(k, 0, 0, k, 0, 0); tx.clearRect(0, 0, W, H);
    var x0 = W * 0.44, x1 = W - 84, yB = flow.offsetTop - 34, A = M.max(60, yB - H * 0.16), q = p * 4;
    var Y = function (u) { var b = M.pow(M.sin(M.PI * u), 1.6); return yB - 26 - A * 0.78 * b * (1 + 0.07 * M.sin(u * 31)) - (1 - ease(0, 0.8, q)) * 9 * M.sin(u * 40 + q * 9) * b; };
    var g = tx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#6a45e0'); g.addColorStop(1, '#b8842f');
    tx.lineWidth = 1.5; tx.strokeStyle = g; tx.beginPath();
    for (i = 0, s = ease(0, 0.55, q) * 120; i <= s; i++) { u = i / 120; x = x0 + (x1 - x0) * u; if (i) tx.lineTo(x, Y(u)); else tx.moveTo(x, Y(u)); }
    tx.stroke();
    for (i = 0; i < n; i++) {
      u = (i + 0.5) / n; x = x0 + (x1 - x0) * u; y = Y(u);
      s = ease(0.3 + u * 0.6, 0.4 + u * 0.6, q); if (!s) continue;
      tx.globalAlpha = s * 0.3; tx.strokeStyle = '#3b2a63'; tx.lineWidth = 1; tx.beginPath(); tx.moveTo(x, y); tx.lineTo(x, y + (yB - y) * s); tx.stroke();
      tx.globalAlpha = s; tx.fillStyle = '#5b3fd0'; tx.beginPath(); tx.arc(x, y, 2.6, 0, 6.3); tx.fill();
      s = ease(1 + u * 0.6, 1.2 + u * 0.6, q);
      if (s) { tx.globalAlpha = s; tx.strokeStyle = '#5b3fd0'; tx.beginPath(); tx.arc(x, y, 6, 0, 6.3); tx.stroke(); tx.strokeStyle = '#b8842f'; tx.beginPath(); tx.arc(x, y, 9.5, 0, 6.3 * ease(1.3 + u * 0.6, 1.7 + u * 0.6, q)); tx.stroke(); }
      s = ease(2 + u * 0.6, 2.2 + u * 0.6, q);
      if (s) { tx.globalAlpha = s; tx.strokeStyle = '#3b2a63'; tx.strokeRect(x - 5, yB - 5, 10, 10); s = ease(3 + u * 0.6, 3.15 + u * 0.6, q); if (s) { tx.globalAlpha = s; tx.fillStyle = '#b8842f'; tx.fillRect(x - 3, yB - 3, 6, 6); } }
    }
    tx.globalAlpha = 1;
  }

  d.addEventListener('visibilitychange', function () { if (d.hidden) stop(); else run(); });

  /* == scroll design: progress line, chapter rail, reveals, hero depth, the pinned protocol scene, count-up.
        All of it follows the visitor's own scrolling. With prefers-reduced-motion only the rail is built. == */
  var html = d.documentElement, qd = d.getElementById('qd');
  var CH = [['top', { es: 'Inicio', en: 'Start' }], ['espectro', { es: 'Espectro', en: 'Spectrum' }], ['protocolo', { es: 'Protocolo', en: 'Protocol' }], ['prueba', { es: 'Prueba', en: 'Proof' }], ['siguiente', { es: 'Lo que sigue', en: 'What is next' }]];
  var rail = d.createElement('nav'), prog = d.createElement('div'), secs = [], links = [];
  rail.className = 'qd-rail'; rail.setAttribute('aria-label', 'Capítulos'); rail.setAttribute('data-aria-en', 'Chapters');
  CH.forEach(function (c) {
    var el = d.getElementById(c[0]); if (!el) return;
    var a = d.createElement('a'); a.href = '#' + c[0];
    a.innerHTML = '<span class="qd-rail-t">' + S.pair(c[1]) + '</span><i aria-hidden="true"></i>';
    rail.appendChild(a); secs.push(el); links.push(a);
  });
  prog.className = 'qd-bar'; prog.setAttribute('aria-hidden', 'true');
  d.body.appendChild(prog); d.body.appendChild(rail);

  tr = qd.querySelector('.qd-trace'); tx = tr && tr.getContext && tr.getContext('2d');
  var flow = qd.querySelector('.qd-flow'), steps = flow ? flow.querySelectorAll('li') : [], proto = d.getElementById('protocolo');
  var heroIn = qd.querySelector('.qd-hero-in'), sky = qd.querySelector('.qd-sky img'), heroBox = d.getElementById('top'), heroFoot = qd.querySelector('.qd-hero-foot'), tick = 0;
  function onScroll() {
    tick = 0;
    var vh = root.innerHeight, y = root.pageYOffset || html.scrollTop, max = M.max(1, html.scrollHeight - vh), i, r, cur = 0;
    prog.style.transform = 'scaleX(' + M.min(1, y / max) + ')';
    for (i = 0; i < secs.length; i++) if (secs[i].getBoundingClientRect().top <= vh * 0.45) cur = i;
    for (i = 0; i < links.length; i++) { if (i === cur) links[i].setAttribute('aria-current', 'true'); else links[i].removeAttribute('aria-current'); }
    rail.classList.toggle('is-light', secs[cur] === proto);
    rail.classList.toggle('is-off', qd.getBoundingClientRect().bottom < vh * 0.5);
    if (deep) { seen.d = qd.getBoundingClientRect().bottom > 0; deep.classList.toggle('is-on', seen.d); deep.classList.toggle('is-dim', secs[cur] === proto); if (paused && !reduced) drawDeep(last); else run(); }
    if (reduced) return;
    if (heroBox) {
      hp = M.min(1, M.max(0, y / M.max(1, heroBox.offsetHeight))); run();
      r = ease(0.03, 0.18, hp);
      heroIn.style.transform = 'translate3d(0,' + (-r * 50) + 'px,0)'; heroIn.style.opacity = String(1 - r);
      if (heroFoot) heroFoot.style.opacity = String(1 - ease(0.02, 0.12, hp));
      if (sky) sky.style.transform = 'scale(' + (1 + hp * 0.14) + ')';
    }
    if (proto && steps.length) {
      r = proto.getBoundingClientRect();
      var pinned = r.height > vh * 1.5, p = pinned ? M.min(1, M.max(0, -r.top / (r.height - vh))) : 1, on = pinned ? M.min(steps.length, 1 + M.floor(p * steps.length * 0.999)) : steps.length;
      flow.style.setProperty('--p', pinned ? String(M.min(1, on / steps.length)) : '1');
      for (i = 0; i < steps.length; i++) steps[i].classList.toggle('is-on', i < on);
      if (pinned) trace(p);
    }
  }
  function queue() { if (!tick) tick = root.requestAnimationFrame(onScroll); }
  root.addEventListener('scroll', queue, { passive: true });

  function countUp(el) {
    var node = el.firstChild, end = node && +node.nodeValue, t0 = 0;
    if (!end || end < 3) return;
    (function step(t) {
      if (!t0) t0 = t;
      var k = M.min(1, (t - t0) / 1100); node.nodeValue = String(M.round(end * (1 - M.pow(1 - k, 3))));
      if (k < 1) root.requestAnimationFrame(step);
    })(0);
  }
  if (!reduced && root.IntersectionObserver) {
    html.classList.add('qd-fx');
    var groups = qd.querySelectorAll('.qd-intro, .qd-flow, .qd-metrics, .qd-closing'), singles = qd.querySelectorAll('.qd-visual, .qd-foot, .qd-more, .qd-src, .qd-card, .qd-live');
    var ro = new root.IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in'); ro.unobserve(e.target);
        if (e.target.classList.contains('qd-big')) countUp(e.target);
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    var mark = function (el, i) { el.classList.add('qd-rv'); el.style.setProperty('--i', String(i)); ro.observe(el); };
    for (var g = 0; g < groups.length; g++) for (var c2 = 0; c2 < groups[g].children.length; c2++) mark(groups[g].children[c2], c2);
    for (g = 0; g < singles.length; g++) mark(singles[g], 0);
    var bigs = qd.querySelectorAll('.qd-big'); for (g = 0; g < bigs.length; g++) ro.observe(bigs[g]);
  }
  onScroll();

  var rt = 0;
  root.addEventListener('resize', function () { root.clearTimeout(rt); rt = root.setTimeout(function () { size(); onScroll(); }, 120); });
  size();
  setPaused(paused);
})(typeof window !== 'undefined' ? window : this);
