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
  var paused = !!reduced, sel = 0, raf = 0, last = 0, seen = { h: true, w: false, d: true };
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
    drawAtom(t, cx, cy, sc);
  }

  /* == the atom: the page starts as one point with three orbits. Scrolling carries it along an arc into the light;
        there it flashes and the deep wave unfolds (hp: 0 at the top, 1 when the hero's pinned stage has passed). == */
  var hp = reduced ? 1 : 0;
  function ease(a, b, v) { v = M.min(1, M.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); }
  function drawAtom(t, cx, cy, sc) {
    if (reduced) return;
    var k = ease(0, 0.86, hp), al = 1 - ease(0.8, 0.9, hp), x0 = hw * (small ? 0.78 : 0.56), y0 = hh * (small ? 0.2 : 0.28), i, g, ro, an, ex, ey, c, s2;
    var ax = x0 + (cx - x0) * k, ay = y0 + (cy - y0) * k - M.sin(k * M.PI) * hh * 0.07, R = (small ? 32 : 60) * (1 - 0.6 * k);
    if (al > 0.01) {
      g = hx.createRadialGradient(ax, ay, 0, ax, ay, R * 2.2);
      g.addColorStop(0, 'rgba(255,236,196,' + 0.55 * al + ')'); g.addColorStop(0.25, 'rgba(196,163,255,' + 0.18 * al + ')'); g.addColorStop(1, 'rgba(196,163,255,0)');
      hx.fillStyle = g; hx.beginPath(); hx.arc(ax, ay, R * 2.2, 0, M.PI * 2); hx.fill();
      for (i = 0; i < 3; i++) {
        ro = i * M.PI / 3 + t * 0.00012; an = t * 0.0021 * (1 + i * 0.27) + i * 2.1; c = M.cos(ro); s2 = M.sin(ro);
        hx.strokeStyle = 'rgba(196,163,255,' + 0.5 * al + ')'; hx.lineWidth = 1;
        hx.beginPath(); hx.ellipse(ax, ay, R, R * 0.36, ro, 0, M.PI * 2); hx.stroke();
        ex = M.cos(an) * R; ey = M.sin(an) * R * 0.36;
        hx.fillStyle = 'rgba(245,213,157,' + al + ')'; hx.beginPath(); hx.arc(ax + ex * c - ey * s2, ay + ex * s2 + ey * c, 2.4, 0, M.PI * 2); hx.fill();
      }
      hx.fillStyle = 'rgba(255,246,224,' + al + ')'; hx.beginPath(); hx.arc(ax, ay, 2.5 + 2.5 * (1 - k), 0, M.PI * 2); hx.fill();
    }
    if (hp > 0.8 && hp < 1) {
      k = (hp - 0.8) / 0.2; hx.lineWidth = 1.5;
      g = hx.createRadialGradient(cx, cy, 0, cx, cy, sc * (0.5 + k));
      g.addColorStop(0, 'rgba(255,240,206,' + 0.6 * M.sin(k * M.PI) + ')'); g.addColorStop(1, 'rgba(245,213,157,0)');
      hx.fillStyle = g; hx.beginPath(); hx.arc(cx, cy, sc * (0.5 + k), 0, M.PI * 2); hx.fill();
      for (i = 0; i < 2; i++) { hx.strokeStyle = 'rgba(245,213,157,' + 0.55 * (1 - k) + ')'; hx.beginPath(); hx.arc(cx, cy, sc * (0.9 - i * 0.25) * k, 0, M.PI * 2); hx.stroke(); }
    }
  }

  /* == the deep wave: rows of points on one wave and its 3rd and 5th harmonics, seen in perspective. Scrolling moves
        the camera forward, so rows grow, pass by and new ones rise from the distance; time adds a slow drift.
        Violet far away, gold up close. Decorative. == */
  var deep = d.getElementById('qdDeep'), dx2 = deep && deep.getContext('2d'), dw = 0, dh = 0, cam = 0;
  function fitDeep() { if (!deep) return; var a = fit(deep, dx2); dw = a[0]; dh = a[1]; }
  function drawDeep(t) {
    if (!dw) return;
    var rows = small ? 20 : 30, D = 26, f = dh * 0.9, hz = dh * 0.36, k, z, u, x, a, y, al, sz, near, col, gap, sx, zr;
    var y0 = root.pageYOffset || 0, zc = y0 * 0.0045 + t * 0.00018;
    cam += (zc - cam) * (paused ? 1 : 0.12);
    dx2.clearRect(0, 0, dw, dh);
    var wa = ease(0.72, 1, hp);
    if (wa <= 0.01) return;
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
    if (seen.h) drawHero(t);
    if (seen.d) drawDeep(t);
    if (seen.w) drawWaves(t);
    run();
  }
  function run() { if (!raf && !paused && !d.hidden && (seen.h || seen.w || seen.d)) raf = root.requestAnimationFrame(frame); }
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

  /* == scroll design: progress line, chapter rail, reveals, hero depth, the pinned protocol scene, count-up.
        All of it follows the visitor's own scrolling. With prefers-reduced-motion only the rail is built. == */
  var html = d.documentElement, qd = d.getElementById('qd');
  var CH = [['top', { es: 'Inicio', en: 'Start' }], ['espectro', { es: 'Espectro', en: 'Spectrum' }], ['protocolo', { es: 'Protocolo', en: 'Protocol' }], ['prueba', { es: 'Prueba', en: 'Proof' }], ['siguiente', { es: 'Lo que sigue', en: 'What is next' }]];
  var rail = d.createElement('nav'), bar = d.createElement('div'), secs = [], links = [];
  rail.className = 'qd-rail'; rail.setAttribute('aria-label', 'Capítulos'); rail.setAttribute('data-aria-en', 'Chapters');
  CH.forEach(function (c) {
    var el = d.getElementById(c[0]); if (!el) return;
    var a = d.createElement('a'); a.href = '#' + c[0];
    a.innerHTML = '<span class="qd-rail-t">' + S.pair(c[1]) + '</span><i aria-hidden="true"></i>';
    rail.appendChild(a); secs.push(el); links.push(a);
  });
  bar.className = 'qd-bar'; bar.setAttribute('aria-hidden', 'true');
  d.body.appendChild(bar); d.body.appendChild(rail);

  var flow = qd.querySelector('.qd-flow'), steps = flow ? flow.querySelectorAll('li') : [], proto = d.getElementById('protocolo');
  var heroIn = qd.querySelector('.qd-hero-in'), sky = qd.querySelector('.qd-sky img'), heroBox = d.getElementById('top'), heroFoot = qd.querySelector('.qd-hero-foot'), tick = 0;
  function onScroll() {
    tick = 0;
    var vh = root.innerHeight, y = root.pageYOffset || html.scrollTop, max = M.max(1, html.scrollHeight - vh), i, r, cur = 0;
    bar.style.transform = 'scaleX(' + M.min(1, y / max) + ')';
    for (i = 0; i < secs.length; i++) if (secs[i].getBoundingClientRect().top <= vh * 0.45) cur = i;
    for (i = 0; i < links.length; i++) { if (i === cur) links[i].setAttribute('aria-current', 'true'); else links[i].removeAttribute('aria-current'); }
    rail.classList.toggle('is-light', secs[cur] === proto);
    rail.classList.toggle('is-off', qd.getBoundingClientRect().bottom < vh * 0.5);
    if (deep) { seen.d = qd.getBoundingClientRect().bottom > 0; deep.classList.toggle('is-on', seen.d); deep.classList.toggle('is-dim', secs[cur] === proto); if (paused && !reduced) drawDeep(last); else run(); }
    if (reduced) return;
    if (heroBox) {
      var span = heroBox.parentNode.offsetHeight - heroBox.offsetHeight;
      hp = M.min(1, M.max(0, y / M.max(1, span > 40 ? span : heroBox.offsetHeight)));
      r = ease(0.06, 0.34, hp);
      heroIn.style.transform = 'translate3d(0,' + (-r * 50) + 'px,0)'; heroIn.style.opacity = String(1 - r);
      if (heroFoot) heroFoot.style.opacity = String(1 - ease(0.05, 0.3, hp));
      if (sky) sky.style.transform = 'scale(' + (1 + hp * 0.14) + ')';
      if (paused && hp < 1) drawHero(last);
    }
    if (proto && steps.length) {
      r = proto.getBoundingClientRect();
      var pinned = r.height > vh * 1.5, p = pinned ? M.min(1, M.max(0, -r.top / (r.height - vh))) : 1, on = pinned ? M.min(steps.length, 1 + M.floor(p * steps.length * 0.999)) : steps.length;
      flow.style.setProperty('--p', pinned ? String(M.min(1, on / steps.length)) : '1');
      for (i = 0; i < steps.length; i++) steps[i].classList.toggle('is-on', i < on);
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
