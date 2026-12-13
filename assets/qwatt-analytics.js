/**
 * QWATT — Google Analytics, only with the visitor's consent (docs/ANALYTICS.md)
 * ---------------------------------------------------------------------------
 * Nothing from Google loads until the visitor presses Accept. The choice is kept in this
 * browser's local storage as 'qwatt.analytics' ('granted' or 'denied'); a browser that sends
 * Global Privacy Control counts as 'denied' until the visitor accepts on terminos.html.
 * Advertising signals stay off (Google signals, ad storage and ad personalisation).
 *
 * The pages that check records or touch keys never load this file, and their
 * Content-Security-Policy refuses Google's script (NO_ANALYTICS in ops/site.test.js).
 * This is the only deployed file that may name Google Analytics or its measurement ID.
 */
(function () {
  'use strict';
  var ID = 'G-ESWGGQ9742';
  var loaded = false;

  function choice() { try { return localStorage.getItem('qwatt.analytics'); } catch (e) { return null; } }
  function remember(v) { try { localStorage.setItem('qwatt.analytics', v); } catch (e) { /* private mode: ask again next time */ } }
  function gpc() { try { return navigator.globalPrivacyControl === true; } catch (e) { return false; } }

  function load() {
    if (loaded) return;
    loaded = true;
    window['ga-disable-' + ID] = false;
    window.dataLayer = window.dataLayer || [];
    var gtag = function () { window.dataLayer.push(arguments); };
    window.gtag = gtag;
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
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
    none: '<span data-l="es">sin elegir</span><span data-l="en">not chosen yet</span>'
  };

  /* The control on terminos.html#analitica: shows the choice and changes it. */
  function paintControls() {
    var v = choice();
    var shown = v === 'granted' || v === 'denied' ? v : 'none';
    var els = document.querySelectorAll('[data-q-analytics-state]');
    for (var i = 0; i < els.length; i++) els[i].innerHTML = STATE[shown];
    var bs = document.querySelectorAll('[data-q-analytics-set]');
    for (var j = 0; j < bs.length; j++) bs[j].setAttribute('aria-pressed', String(bs[j].getAttribute('data-q-analytics-set') === v));
  }

  function decide(v) {
    var before = choice();
    remember(v);
    var b = document.getElementById('q-consent');
    if (b) b.parentNode.removeChild(b);
    if (v === 'granted') load();
    else { forget(); if (before === 'granted' && loaded) { location.reload(); return; } }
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
      '<p class="q-consent-p"><span data-l="es">Usa cookies de Google. Si no aceptas, no se carga nada de Google. Las páginas que comprueban registros nunca lo cargan.</span>' +
      '<span data-l="en">It uses Google cookies. If you do not accept, nothing from Google loads. The pages that check records never load it.</span> ' +
      '<a class="q-link" href="/terminos.html#analitica"><span data-l="es">Más</span><span data-l="en">More</span></a></p>' +
      '<p class="q-consent-b"><button type="button" class="q-btn is-small is-primary" data-q-consent="granted"><span data-l="es">Aceptar</span><span data-l="en">Accept</span></button>' +
      '<button type="button" class="q-btn is-small" data-q-consent="denied"><span data-l="es">No, gracias</span><span data-l="en">No, thanks</span></button></p>';
    box.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-q-consent]') : null;
      if (t) decide(t.getAttribute('data-q-consent'));
    });
    document.body.appendChild(box);
  }

  function init() {
    var v = choice();
    if (v === 'granted') load();
    else if (v !== 'denied' && !gpc() && !document.querySelector('[data-q-analytics-state]')) banner();
    var bs = document.querySelectorAll('[data-q-analytics-set]');
    for (var i = 0; i < bs.length; i++) bs[i].addEventListener('click', function () { decide(this.getAttribute('data-q-analytics-set')); });
    paintControls();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
