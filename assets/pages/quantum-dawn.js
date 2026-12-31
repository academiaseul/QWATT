/* QWATT home page: drives the Harmonic Field (assets/harmonic-field.js) along the page.
 * Sequence on the canvas: A W T | A W B R T
 *   0..2  opening, by time: light (arcs) → waves → the field (torus), where the hero rests
 *   2..7  chapter II, by scroll: field → sunlight → wave → sampled bars → written rows → field
 * Reduced motion: no opening, no drift; the drawing still follows the scroll, one still frame per step.
 */
(function () {
  'use strict';
  var d = document, cv = d.getElementById('hdField'), F = window.QWATT_FIELD;
  if (!cv || !F) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wide = function () { return window.innerWidth > 900; };
  var field = F.mount(cv, { seq: 'AWTAWBRT', cy: function () { return wide() ? .5 : .66; }, scale: .37, autoplay: !reduce, cx: function () { return wide() ? .75 : .5; } });
  if (!field) return;
  var steps = [].slice.call(d.querySelectorAll('#hdSteps li')), hero = d.getElementById('top');
  var intro = reduce ? 1 : 0, t0 = 0, paused = false;

  function centre(el) { var r = el.getBoundingClientRect(); return r.top + r.height / 2; }
  function scrollPos() {
    var mid = window.innerHeight / 2, prev = centre(hero), on = -1, p = 2;
    for (var i = 0; i < steps.length; i++) {
      var c = centre(steps[i]);
      if (mid >= c) { p = 3 + i; prev = c; on = i; continue; }
      var f = (mid - prev) / (c - prev); f = f < 0 ? 0 : f > 1 ? 1 : f;
      p = 2 + i + f; if (f > .5) on = i; break;
    }
    for (var j = 0; j < steps.length; j++) steps[j].classList.toggle('is-on', j === on);
    return p;
  }
  function update() { var p = scrollPos(); field.set(intro < 1 ? Math.min(p, 2 * intro) + Math.max(0, p - 2) : p); }
  function opening(now) {
    if (!t0) t0 = now;
    var x = Math.min(1, (now - t0) / 2600); intro = x * x * (3 - 2 * x);
    update(); if (x < 1) window.requestAnimationFrame(opening);
  }
  var tick = 0;
  window.addEventListener('scroll', function () { if (!tick) tick = window.requestAnimationFrame(function () { tick = 0; update(); }); }, { passive: true });
  window.addEventListener('resize', update);
  if (reduce) update(); else window.requestAnimationFrame(opening);

  var b = d.getElementById('hdMotion');
  if (b) b.addEventListener('click', function () {
    paused = !paused; b.setAttribute('aria-pressed', paused ? 'true' : 'false');
    if (paused) field.pause(); else field.play();
  });
  window.QWATT_HD = { field: field, update: update };
}());
