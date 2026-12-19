/* QWATT Harmonic Field: the brand's signature drawing, one reusable canvas component.
 * Fine lines that hold five shapes and move between them: sunlight (arcs over a horizon),
 * waves, a toroidal field, sampled data (bars) and a written record (rows).
 * Brand illustration only: it draws no measured data.
 *
 *   var f = QWATT_FIELD.mount(canvas, { seq: 'AWT', cx: .5, cy: .5, scale: .42 });
 *   f.set(1.5)   position along the sequence (0 = first shape, 1 = second, halves blend)
 *   f.play() / f.pause()
 * A <canvas data-harmonic="T"> anywhere mounts itself with that single shape.
 * Canvas 2D, no dependencies. Reduced motion: one still frame per position.
 */
(function (root) {
  'use strict';
  var N = 60, M = 72, TAU = Math.PI * 2;
  function h(i) { var x = Math.sin(i * 127.1 + 3.3) * 43758.5453; return x - Math.floor(x); }
  function ss(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  /* each shape writes x, y (unit square, y up) and depth d (-1 back .. 1 front) for line i at u */
  var SHAPES = {
    A: function (i, u, t, o) { var r = .22 + 1.25 * i / N + .012 * Math.sin(t * .7 + i * .5), a = Math.PI * u;
      o.x = r * Math.cos(a); o.y = -.78 + r * Math.sin(a) * .82; o.d = .55 - .9 * i / N; },
    W: function (i, u, t, o) { var k = 1.5 + (i % 5) * .5, e = Math.sin(Math.PI * u);
      o.x = (u - .5) * 2.5; o.y = (i / N - .5) * 1.15 + .1 * e * Math.sin(TAU * k * u - t * 1.1 + i * .37); o.d = .15 + .5 * e - .4 * Math.abs(i / N - .5); },
    T: function (i, u, t, o) { var p = TAU * u, q = TAU * i / N + p + t * .16, R = .62, r = .33, c = R + r * Math.cos(q);
      var y = c * Math.sin(p), z = r * Math.sin(q), ca = .47, sa = .883;
      o.x = c * Math.cos(p); o.y = y * ca - z * sa; o.d = (y * sa + z * ca) / (R + r); },
    B: function (i, u, t, o) { var s = Math.sin(Math.PI * i / N), b = Math.pow(s < 0 ? 0 : s, 1.5) * (.82 + .18 * h(i));
      o.x = (i / N - .5) * 2.2; o.y = -.52 + u * (.04 + b); o.d = .1 + .5 * s; },
    R: function (i, u, t, o) { var row = Math.floor(i / 4), col = i % 4;
      o.x = -1.02 + col * .53 + u * .44 * (.45 + .55 * h(i + 9)); o.y = .58 - row * .083; o.d = .35 - .03 * row; }
  };
  function rgb(s, fb) { var m = /^#?([0-9a-f]{6})$/i.exec((s || '').trim()); var v = parseInt(m ? m[1] : fb, 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; }

  function mount(cv, opt) {
    opt = opt || {};
    var seq = (opt.seq || cv.getAttribute('data-harmonic') || 'T').split('');
    var ctx = cv.getContext('2d'); if (!ctx) return null;
    var reduce = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var pos = 0, t = 0, last = 0, raf = 0, running = false, seen = true, W = 0, H = 0, dpr = 1, gold, violet;
    var a = { x: 0, y: 0, d: 0 }, b = { x: 0, y: 0, d: 0 };
    function colours() { var cs = root.getComputedStyle(cv); gold = rgb(cs.getPropertyValue('--hf-gold'), 'd6b46a'); violet = rgb(cs.getPropertyValue('--hf-violet'), '7953c6'); }
    function size() { var r = cv.getBoundingClientRect(); dpr = Math.min(root.devicePixelRatio || 1, 2);
      W = Math.max(1, Math.round(r.width * dpr)); H = Math.max(1, Math.round(r.height * dpr));
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } }
    function draw() {
      var k = Math.floor(pos); if (k > seq.length - 2) k = Math.max(0, seq.length - 2);
      var f0 = seq.length > 1 ? pos - k : 0, A = SHAPES[seq[k]] || SHAPES.T, B = SHAPES[seq[Math.min(k + 1, seq.length - 1)]] || A;
      var cx = (opt.cx == null ? .5 : typeof opt.cx === 'function' ? opt.cx() : opt.cx) * W, cy = (opt.cy == null ? .5 : typeof opt.cy === 'function' ? opt.cy() : opt.cy) * H;
      var sc = Math.min(W, H) * (opt.scale || .42);
      ctx.clearRect(0, 0, W, H); ctx.lineWidth = Math.max(1, dpr * .9); ctx.lineJoin = 'round';
      for (var i = 0; i < N; i++) {
        var f = ss(f0 * 1.45 - .45 * i / N), dsum = 0, c = i % 9 === 4 ? violet : gold;
        ctx.beginPath();
        for (var j = 0; j <= M; j++) {
          var u = j / M; A(i, u, t, a);
          if (f > 0) { B(i, u, t, b); a.x += (b.x - a.x) * f; a.y += (b.y - a.y) * f; a.d += (b.d - a.d) * f; }
          dsum += a.d;
          if (j) ctx.lineTo(cx + a.x * sc, cy - a.y * sc); else ctx.moveTo(cx + a.x * sc, cy - a.y * sc);
        }
        var al = .16 + .5 * ss(dsum / (M + 1) * .9 + .5);
        ctx.strokeStyle = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (c === violet ? al * .9 : al).toFixed(3) + ')';
        ctx.stroke();
      }
    }
    function frame(now) { raf = 0; if (!running) return; t += Math.min(.05, (now - (last || now)) / 1000); last = now; draw(); raf = root.requestAnimationFrame(frame); }
    function kick() { if (running && seen && !raf && !reduce) { last = 0; raf = root.requestAnimationFrame(frame); } }
    var api = {
      set: function (p) { p = Math.max(0, Math.min(seq.length - 1, p)); if (p === pos) return; pos = p; if (!raf) draw(); },
      get: function () { return pos; },
      play: function () { running = true; kick(); },
      pause: function () { running = false; if (raf) { root.cancelAnimationFrame(raf); raf = 0; } draw(); },
      running: function () { return running && !reduce; },
      render: function () { size(); colours(); draw(); }
    };
    size(); colours(); draw();
    root.addEventListener('resize', function () { size(); if (!raf) draw(); });
    if (root.MutationObserver) new root.MutationObserver(function () { colours(); if (!raf) draw(); }).observe(root.document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    if (root.IntersectionObserver) new root.IntersectionObserver(function (es) { seen = es[0].isIntersecting; if (seen) kick(); else if (raf) { root.cancelAnimationFrame(raf); raf = 0; } }).observe(cv);
    root.document.addEventListener('visibilitychange', function () { if (root.document.hidden) { if (raf) { root.cancelAnimationFrame(raf); raf = 0; } } else kick(); });
    if (opt.autoplay !== false) api.play();
    return api;
  }
  root.QWATT_FIELD = { mount: mount, shapes: Object.keys(SHAPES) };
  function auto() { var l = root.document.querySelectorAll('canvas[data-harmonic]:not([data-hf-manual])'); for (var i = 0; i < l.length; i++) mount(l[i]); }
  if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', auto); else auto();
}(window));
