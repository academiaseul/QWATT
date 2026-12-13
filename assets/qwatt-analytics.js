/**
 * QWATT — Google Analytics, only with the visitor's consent (docs/ANALYTICS.md, D-GA1)
 * ---------------------------------------------------------------------------
 * Google Analytics does not load until the visitor presses Accept. The choice is kept in local
 * storage as 'qwatt.analytics': 'granted', 'denied', or 'granted-gpc' (accepted while the browser
 * sends Global Privacy Control). A GPC browser is not asked, and only an Accept given with GPC on
 * counts for it. Advertising stays off; the _ga cookies last 13 months from the last visit; a
 * referrer from this site is reduced to its origin. A withdrawal reaches every open tab (storage)
 * and pages restored from the back/forward cache (pageshow): stop, expire _ga cookies, reload.
 *
 * Pages where a visitor types or pastes data, or that touch keys, never load this file, and their
 * Content-Security-Policy refuses Google's script (NO_ANALYTICS in ops/site.test.js).
 * This is the only deployed file that may name Google Analytics or its measurement ID.
 * Behaviour tests: ops/analytics.test.js. Any edit also needs exception E8 re-pinned in ops/site.test.js.
 */
(function () {
  'use strict';
  var ID = 'G-ESWGGQ9742';
  var loaded = false;
  var mem = null;   // the choice made on this page, for browsers whose storage is unavailable

  function choice() { try { return localStorage.getItem('qwatt.analytics'); } catch (e) { return null; } }
  function remember(v) { try { localStorage.setItem('qwatt.analytics', v); } catch (e) { /* storage unavailable: kept in mem */ } }
  function gpc() { try { return navigator.globalPrivacyControl === true; } catch (e) { return false; } }
  /* The choice in force: 'granted', 'denied' or null. With GPC on, an Accept given without it does not count. */
  function current() {
    var v = choice() || mem;
    if (v === 'granted-gpc') return 'granted';
    if (v === 'granted') return gpc() ? null : 'granted';
    return v === 'denied' ? 'denied' : null;
  }

  /* Only the origin of a referrer from this site (the site sends Referrer-Policy: strict-origin too). */
  function referrer() {
    try { var r = new URL(document.referrer); return r.origin === location.origin ? r.origin + '/' : null; } catch (e) { return null; }
  }

  function load() {
    if (loaded) return;
    loaded = true;
    window['ga-disable-' + ID] = false;
    window.dataLayer = window.dataLayer || [];
    var gtag = function () { window.dataLayer.push(arguments); };
    window.gtag = gtag;
    var cfg = { allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: 34128000 };
    var ref = referrer();
    if (ref) cfg.page_referrer = ref;
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('js', new Date());
    gtag('config', ID, cfg);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  /* Withdrawn: stop sending, and expire Google Analytics' own cookies (_ga, _ga_…) on this host and its parent domain. */
  function forget() {
    window['ga-disable-' + ID] = true;
    var host = location.hostname, parts = host.split('.');
    var domains = ['', host, '.' + host];
    if (parts.length > 2) domains.push('.' + parts.slice(-2).join('.'));
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_ga(_[A-Z0-9]+)?$/.test(name)) return;
      domains.forEach(function (d) { document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : ''); });
    });
  }

  var STATE = {
    granted: '<span data-l="es">aceptada</span><span data-l="en">accepted</span>',
    denied: '<span data-l="es">rechazada</span><span data-l="en">declined</span>',
    none: '<span data-l="es">sin elegir</span><span data-l="en">not chosen yet</span>',
    gpc: '<span data-l="es">sin elegir: tu navegador envía Global Privacy Control</span><span data-l="en">not chosen: your browser sends Global Privacy Control</span>'
  };

  /* The control on terminos.html#analitica: shows the choice and changes it. */
  function paintControls() {
    var v = current();
    var shown = v || (gpc() ? 'gpc' : 'none');
    var els = document.querySelectorAll('[data-q-analytics-state]');
    for (var i = 0; i < els.length; i++) els[i].innerHTML = STATE[shown];
    var bs = document.querySelectorAll('[data-q-analytics-set]');
    for (var j = 0; j < bs.length; j++) bs[j].setAttribute('aria-pressed', String(bs[j].getAttribute('data-q-analytics-set') === v));
  }

  /* While the banner shows, keep the page's end and any focused element clear of it. */
  var watcher = null, basePad = null;
  function makeRoom(h) {
    var b = document.body, r = document.documentElement;
    if (basePad === null) { try { basePad = parseFloat(getComputedStyle(b).paddingBottom) || 0; } catch (e) { basePad = 0; } }
    b.style.paddingBottom = h ? (basePad + h + 16) + 'px' : '';
    r.style.scrollPaddingBottom = h ? (h + 16) + 'px' : '';
  }
  function closeBanner() {
    var b = document.getElementById('q-consent');
    if (watcher) { watcher.disconnect(); watcher = null; }
    if (b) { b.parentNode.removeChild(b); makeRoom(0); }
  }

  function decide(v) {
    mem = v === 'granted' && gpc() ? 'granted-gpc' : v;
    remember(mem);
    closeBanner();
    if (v === 'granted') load();
    else { forget(); if (loaded) { location.reload(); return; } }
    paintControls();
  }

  function banner() {
    if (document.getElementById('q-consent')) return;
    var box = document.createElement('section');
    box.id = 'q-consent';
    box.className = 'q-consent';
    box.setAttribute('aria-labelledby', 'q-consent-h');
    box.innerHTML =
      '<p class="q-consent-h" id="q-consent-h"><span data-l="es">¿Contamos tu visita con Google Analytics?</span><span data-l="en">May we count your visit with Google Analytics?</span></p>' +
      '<p class="q-consent-p"><span data-l="es">Usa cookies de Google. Si no aceptas, Google Analytics no se carga. Ocho páginas nunca lo cargan.</span>' +
      '<span data-l="en">It uses Google cookies. If you do not accept, Google Analytics does not load. Eight pages never load it.</span> ' +
      '<a class="q-link" href="/terminos.html#analitica"><span data-l="es">Más</span><span data-l="en">More</span></a></p>' +
      '<p class="q-consent-b"><button type="button" class="q-btn is-small is-primary" data-q-consent="granted"><span data-l="es">Aceptar</span><span data-l="en">Accept</span></button>' +
      '<button type="button" class="q-btn is-small" data-q-consent="denied"><span data-l="es">No, gracias</span><span data-l="en">No, thanks</span></button></p>';
    box.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('[data-q-consent]') : null;
      if (t) decide(t.getAttribute('data-q-consent'));
    });
    /* early in the document, so the keyboard reaches it right after the skip link */
    var skip = document.querySelector('.q-skip');
    if (skip && skip.parentNode === document.body) document.body.insertBefore(box, skip.nextSibling);
    else document.body.insertBefore(box, document.body.firstChild);
    if (typeof ResizeObserver === 'function') {
      watcher = new ResizeObserver(function () { makeRoom(box.offsetHeight); });
      watcher.observe(box);
    }
    makeRoom(box.offsetHeight);
  }

  /* Another tab changed the choice, or this page came back from the back/forward cache. */
  function recheck() {
    var v = current();
    if (v) closeBanner();
    if (loaded && v !== 'granted') { forget(); location.reload(); return; }
    if (!loaded && v === 'granted') load();
    paintControls();
  }

  function init() {
    var v = current();
    if (v === 'granted') load();
    else if (v !== 'denied' && !gpc() && !document.querySelector('[data-q-analytics-state]')) banner();
    var bs = document.querySelectorAll('[data-q-analytics-set]');
    for (var i = 0; i < bs.length; i++) bs[i].addEventListener('click', function () { decide(this.getAttribute('data-q-analytics-set')); });
    paintControls();
    window.addEventListener('storage', function (e) { if (e.key === 'qwatt.analytics' || e.key === null) { mem = null; recheck(); } });
    window.addEventListener('pageshow', function (e) { if (e.persisted) recheck(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
