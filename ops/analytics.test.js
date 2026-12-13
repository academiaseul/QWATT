'use strict';
/**
 * Google Analytics consent (D-GA1, docs/ANALYTICS.md): the real assets/qwatt-analytics.js, run in a small
 * simulated browser (node:vm, no dependencies). It checks what the site promises:
 *   - before a choice, with "No, thanks", with a stored "denied" or with Global Privacy Control, Google
 *     Analytics never loads (nothing inserted but the banner, nothing naming Google, no dataLayer, no cookie write);
 *   - with Global Privacy Control, only an Accept given while it is on counts;
 *   - the clicks go through the real buttons: the banner's markup and terminos.html#analitica, by their labels;
 *   - Accept loads gtag.js once, with the measurement ID, advertising off and a 13-month cookie;
 *   - a referrer from this site reaches Google as its origin only;
 *   - Decline (on this page, in another tab, or on a page back from the back/forward cache) stops it,
 *     expires every _ga cookie on this host and its parent domain, and reloads;
 *   - the banner leaves room for the page while it shows, and comes right after the skip link.
 * Run: node ops/analytics.test.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SRC = fs.readFileSync(path.join(__dirname, '..', 'assets', 'qwatt-analytics.js'), 'utf8');
const TERMS = fs.readFileSync(path.join(__dirname, '..', 'terminos.html'), 'utf8');
const GOOGLE = /googletagmanager|google-analytics|analytics\.google|gtag/i;

/** The <button>s of some markup that carry `attr`: their attributes and visible text (both languages). */
function buttons(html, attr) {
  return [...html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)].map((m) => ({
    attrs: Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map((a) => [a[1], a[2]])),
    text: m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
  })).filter((b) => attr in b.attrs);
}
/* The terms page control, as published. */
const CTL = (TERMS.match(/<div class="q-consent-ctl" id="analitica">([\s\S]*?)<\/div>/) || [])[1] || '';
const TERM_BUTTONS = buttons(CTL, 'data-q-analytics-set');
const ID = 'G-ESWGGQ9742';
const GTAG = 'https://www.googletagmanager.com/gtag/js?id=' + ID;

let pass = 0, fail = 0;
function t(name, fn) {
  try { fn(); pass++; console.log('  ✓ ' + name); } catch (e) { fail++; console.log('  ✗ ' + name + ': ' + e.message); }
}
function eq(a, b, what) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error((what || 'value') + ': ' + JSON.stringify(a) + ' ≠ ' + JSON.stringify(b)); }
function ok(c, what) { if (!c) throw new Error(what); }

/** A browser just big enough for the consent file. */
function browser(opts) {
  opts = opts || {};
  const listeners = { window: {}, doc: {} };
  const on = (bag) => (type, fn) => { (bag[type] = bag[type] || []).push(fn); };
  const store = Object.assign({}, opts.store || {});
  const writes = [];
  let jar = (opts.cookies || []).slice();          // names of the _ga… cookies present
  let reloads = 0;
  const appended = [];

  function el(tag) {
    const e = {
      tagName: tag.toUpperCase(), attrs: {}, style: {}, children: [], parentNode: null, listeners: {}, offsetHeight: 160, id: '', className: '', innerHTML: '',
      setAttribute(k, v) { this.attrs[k] = String(v); }, getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
      addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); },
      removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parentNode = null; },
      appendChild(c) { c.parentNode = this; this.children.push(c); appended.push(c); return c; },
      insertBefore(c, ref) { c.parentNode = this; const i = ref ? this.children.indexOf(ref) : -1; if (i >= 0) this.children.splice(i, 0, c); else this.children.push(c); appended.push(c); return c; },
    };
    Object.defineProperty(e, 'firstChild', { get() { return this.children[0] || null; } });
    Object.defineProperty(e, 'nextSibling', { get() { const p = this.parentNode; if (!p) return null; return p.children[p.children.indexOf(this) + 1] || null; } });
    return e;
  }
  const head = el('head'), body = el('body'), html = el('html');
  const skip = el('a'); skip.className = 'q-skip'; body.children.push(skip); skip.parentNode = body;
  const main = el('main'); body.children.push(main); main.parentNode = body;
  const stateEls = opts.terms && /<b data-q-analytics-state>/.test(CTL) ? [el('b')] : [];
  const setBtns = opts.terms ? TERM_BUTTONS.map((x) => { const b = el('button'); Object.assign(b.attrs, x.attrs); b.text = x.text; return b; }) : [];

  const document = {
    readyState: 'complete', head, body, documentElement: html,
    referrer: opts.referrer || '',
    createElement: el,
    addEventListener: on(listeners.doc),
    getElementById(id) { return body.children.find((c) => c.id === id) || null; },
    querySelector(sel) {
      if (sel === '.q-skip') return skip;
      if (sel === '[data-q-analytics-state]') return stateEls[0] || null;
      return null;
    },
    querySelectorAll(sel) {
      if (sel === '[data-q-analytics-state]') return stateEls;
      if (sel === '[data-q-analytics-set]') return setBtns;
      return [];
    },
  };
  Object.defineProperty(document, 'cookie', {
    get() { return jar.map((n) => n + '=GA1.1.1').join('; '); },
    set(v) { writes.push(v); const m = /^([^=]+)=; Max-Age=0;/.exec(v); if (m) jar = jar.filter((n) => n !== m[1]); else jar.push(v.split('=')[0]); },
  });
  const localStorage = opts.noStorage
    ? { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } }
    : { getItem(k) { return k in store ? store[k] : null; }, setItem(k, v) { store[k] = String(v); } };
  const win = {
    document, localStorage, navigator: { globalPrivacyControl: !!opts.gpc },
    location: { hostname: opts.host || 'qwatt.org', origin: 'https://' + (opts.host || 'qwatt.org'), reload() { reloads++; } },
    addEventListener: on(listeners.window),
    getComputedStyle() { return { paddingBottom: '0px' }; },
    URL, Date, String, parseFloat, JSON, Array, Object, RegExp,
  };
  if (opts.resizeObserver) win.ResizeObserver = function (fn) { this.observe = () => {}; this.disconnect = () => {}; this.fn = fn; };
  win.window = win;
  const ctx = vm.createContext(win);
  vm.runInContext(SRC, ctx, { filename: 'qwatt-analytics.js' });

  const scripts = () => appended.filter((c) => c.tagName === 'SCRIPT').map((c) => c.src);
  const banner = () => document.getElementById('q-consent');
  return {
    win, document, store, writes, skip, main, body, html, stateEls, setBtns, appended,
    scripts, banner, reloads: () => reloads, jar: () => jar.slice(),
    dataLayer: () => (win.dataLayer ? win.dataLayer.map((a) => JSON.parse(JSON.stringify(Array.from(a)))) : undefined),
    /* Click the banner button with this label, as the banner's own markup has it. */
    clickBanner(label) {
      const b = banner(); ok(b, 'no banner to click');
      const btn = buttons(b.innerHTML, 'data-q-consent').find((x) => x.text.includes(label)); ok(btn, 'no banner button "' + label + '"');
      const target = { closest: (sel) => (sel === '[data-q-consent]' ? { getAttribute: (k) => (k in btn.attrs ? btn.attrs[k] : null) } : null) };
      b.listeners.click.forEach((fn) => fn({ target }));
    },
    /* Click the terms-page button with this label, as terminos.html has it. */
    clickControl(label) { const b = setBtns.find((x) => x.text.includes(label)); ok(b, 'no terms button "' + label + '"'); b.listeners.click.forEach((fn) => fn.call(b)); },
    fire(type, ev) { (listeners.window[type] || []).forEach((fn) => fn(ev)); },
  };
}

const CONSENT = ['consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }];
const CONFIG = ['config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: 34128000 }];
/* Nothing from Google Analytics: only the banner may be inserted, nothing inserted names Google, no dataLayer, no cookie write. */
const nothing = (b, what) => {
  eq(b.appended.filter((e) => e.id !== 'q-consent').map((e) => e.tagName), [], what + ': inserted elements');
  const named = b.appended.filter((e) => GOOGLE.test([e.src, e.href, e.innerHTML].concat(Object.values(e.attrs)).join(' ')));
  eq(named.map((e) => e.tagName), [], what + ': elements naming Google');
  eq(b.dataLayer(), undefined, what + ': dataLayer'); eq(b.win.gtag, undefined, what + ': gtag'); eq(b.writes, [], what + ': cookie writes');
};
const expiry = /^_ga(_[A-Z0-9]+)?=; Max-Age=0; path=\/(; domain=\.?[a-z0-9.-]+)?$/;

console.log('Google Analytics consent (assets/qwatt-analytics.js)');

t('first visit: a banner, and nothing from Google Analytics', () => {
  const b = browser();
  ok(b.banner(), 'no banner');
  nothing(b, 'first visit');
  eq(b.body.children.indexOf(b.banner()), b.body.children.indexOf(b.skip) + 1, 'banner position (right after the skip link)');
  ok(parseFloat(b.body.style.paddingBottom) >= 160 && parseFloat(b.html.style.scrollPaddingBottom) >= 160, 'room for the banner: ' + b.body.style.paddingBottom + ' / ' + b.html.style.scrollPaddingBottom);
});

t('"No, thanks": nothing loads, the choice is kept, the room is given back', () => {
  const b = browser();
  b.clickBanner('No, gracias');
  nothing(b, 'after no');
  eq(b.store['qwatt.analytics'], 'denied', 'stored');
  eq(b.banner(), null, 'banner');
  eq([b.body.style.paddingBottom, b.html.style.scrollPaddingBottom], ['', ''], 'padding');
});

t('a stored "denied": no banner, nothing loads', () => {
  const b = browser({ store: { 'qwatt.analytics': 'denied' } });
  eq(b.banner(), null, 'banner'); nothing(b, 'denied');
});

t('Global Privacy Control: no banner, nothing loads', () => {
  const b = browser({ gpc: true });
  eq(b.banner(), null, 'banner'); nothing(b, 'GPC');
});

t('the terms page shows the control, not the banner', () => {
  const b = browser({ terms: true });
  eq(b.banner(), null, 'banner'); nothing(b, 'terms');
  ok(/sin elegir/.test(b.stateEls[0].innerHTML) && /not chosen yet/.test(b.stateEls[0].innerHTML), 'state: ' + b.stateEls[0].innerHTML);
});

t('Accept: gtag.js once, with the ID, advertising off and a 13-month cookie', () => {
  const b = browser();
  b.clickBanner('Aceptar');
  eq(b.scripts(), [GTAG], 'scripts');
  const dl = b.dataLayer();
  eq(dl[0], CONSENT, 'consent default'); eq(dl[1][0], 'js', 'js'); eq(dl[2], CONFIG, 'config');
  eq(b.store['qwatt.analytics'], 'granted', 'stored');
  eq(b.win['ga-disable-' + ID], false, 'ga-disable');
  eq(b.scripts().length, 1, 'still one script');
});

t('a stored "granted": loads at once, without a banner, exactly once', () => {
  const b = browser({ store: { 'qwatt.analytics': 'granted' } });
  eq(b.banner(), null, 'banner'); eq(b.scripts(), [GTAG], 'scripts');
  b.fire('pageshow', { persisted: true });
  eq(b.scripts().length, 1, 'pageshow does not load it twice');
});

t('a referrer from this site goes to Google as its origin only; another site\'s is left to the browser', () => {
  const a = browser({ store: { 'qwatt.analytics': 'granted' }, referrer: 'https://qwatt.org/reconcile.html?feed=x&account=GABC' });
  eq(a.dataLayer()[2][2].page_referrer, 'https://qwatt.org/', 'same site');
  const c = browser({ store: { 'qwatt.analytics': 'granted' }, referrer: 'https://example.org/some/page' });
  eq(c.dataLayer()[2][2].page_referrer, undefined, 'other site');
});

t('Decline on the terms page after accepting: stops, expires every _ga cookie on host and parent domain, reloads', () => {
  const b = browser({ terms: true, host: 'www.qwatt.org', store: { 'qwatt.analytics': 'granted' }, cookies: ['_ga', '_ga_ESWGGQ9742'] });
  eq(b.scripts(), [GTAG], 'loaded');
  b.clickControl('Rechazar');
  eq(b.win['ga-disable-' + ID], true, 'ga-disable');
  eq(b.store['qwatt.analytics'], 'denied', 'stored');
  eq(b.reloads(), 1, 'reloads');
  ok(b.writes.length > 0 && b.writes.every((w) => expiry.test(w)), 'only expiries: ' + JSON.stringify(b.writes));
  for (const n of ['_ga', '_ga_ESWGGQ9742']) for (const d of ['', 'www.qwatt.org', '.www.qwatt.org', '.qwatt.org']) {
    ok(b.writes.includes(n + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '')), `${n} on ${d || 'host'} not expired`);
  }
});

t('Decline before anything loaded: no reload, nothing loads', () => {
  const b = browser({ terms: true });
  b.clickControl('Rechazar');
  eq(b.reloads(), 0, 'reloads'); nothing(b, 'declined');
  ok(/rechazada/.test(b.stateEls[0].innerHTML), 'state');
});

t('another tab declines: this tab stops, expires the cookies and reloads', () => {
  const b = browser({ store: { 'qwatt.analytics': 'granted' }, cookies: ['_ga'] });
  b.store['qwatt.analytics'] = 'denied';
  b.fire('storage', { key: 'qwatt.analytics', newValue: 'denied' });
  eq(b.win['ga-disable-' + ID], true, 'ga-disable'); eq(b.reloads(), 1, 'reloads');
  ok(b.writes.some((w) => /^_ga=; Max-Age=0/.test(w)), 'cookie expired');
});

t('another tab chooses: the banner here closes', () => {
  const b = browser();
  b.store['qwatt.analytics'] = 'denied';
  b.fire('storage', { key: 'qwatt.analytics', newValue: 'denied' });
  eq(b.banner(), null, 'banner'); nothing(b, 'other tab declined');
});

t('back from the back/forward cache after a decline elsewhere: stops and reloads', () => {
  const b = browser({ store: { 'qwatt.analytics': 'granted' }, cookies: ['_ga_ESWGGQ9742'] });
  b.store['qwatt.analytics'] = 'denied';
  b.fire('pageshow', { persisted: true });
  eq(b.win['ga-disable-' + ID], true, 'ga-disable'); eq(b.reloads(), 1, 'reloads');
});

t('storage unavailable: Accept then Decline still stops and reloads, and the control shows the choice', () => {
  const b = browser({ terms: true, noStorage: true, cookies: ['_ga'] });
  b.clickControl('Aceptar Google Analytics');
  eq(b.scripts(), [GTAG], 'loaded');
  ok(/aceptada/.test(b.stateEls[0].innerHTML), 'state after accept: ' + b.stateEls[0].innerHTML);
  b.clickControl('Rechazar');
  eq(b.reloads(), 1, 'reloads'); eq(b.win['ga-disable-' + ID], true, 'ga-disable');
});

t('the banner follows its height while it shows (ResizeObserver)', () => {
  const b = browser({ resizeObserver: true });
  ok(b.banner(), 'banner'); ok(parseFloat(b.body.style.paddingBottom) >= 160, 'padding');
  b.clickBanner('Aceptar');
  eq([b.body.style.paddingBottom, b.html.style.scrollPaddingBottom], ['', ''], 'padding after');
});

t('the real buttons: Accept grants and No, thanks / Decline denies, on the banner and on the terms page', () => {
  const b = browser();
  const ban = buttons(b.banner().innerHTML, 'data-q-consent').map((x) => [x.text, x.attrs['data-q-consent']]);
  eq(ban, [['Aceptar Accept', 'granted'], ['No, gracias No, thanks', 'denied']], 'banner buttons');
  eq(TERM_BUTTONS.map((x) => [x.text, x.attrs['data-q-analytics-set']]), [['Aceptar Google Analytics Accept Google Analytics', 'granted'], ['Rechazar Decline', 'denied']], 'terms buttons');
  ok(/<b data-q-analytics-state>/.test(CTL), 'terms state element');
});

t('Global Privacy Control after an Accept given without it: Google Analytics stays off until accepted again on the terms page', () => {
  const b = browser({ gpc: true, terms: true, store: { 'qwatt.analytics': 'granted' } });
  nothing(b, 'GPC with an earlier grant');
  ok(/Global Privacy Control/.test(b.stateEls[0].innerHTML), 'state: ' + b.stateEls[0].innerHTML);
  eq(b.setBtns.map((x) => x.attrs['aria-pressed']), ['false', 'false'], 'no button pressed');
  b.clickControl('Aceptar Google Analytics');
  eq(b.store['qwatt.analytics'], 'granted-gpc', 'stored');
  eq(b.scripts(), [GTAG], 'loaded');
  eq(b.setBtns.map((x) => x.attrs['aria-pressed']), ['true', 'false'], 'Accept pressed');
});

t('an Accept given with Global Privacy Control on keeps counting, with or without it', () => {
  for (const gpc of [true, false]) {
    const b = browser({ gpc, store: { 'qwatt.analytics': 'granted-gpc' } });
    eq(b.scripts(), [GTAG], 'loaded (gpc ' + gpc + ')'); eq(b.banner(), null, 'banner (gpc ' + gpc + ')');
  }
});

t('with Global Privacy Control, a page restored from the cache after an earlier grant stays off', () => {
  const b = browser({ gpc: true, store: { 'qwatt.analytics': 'granted' } });
  b.fire('pageshow', { persisted: true });
  nothing(b, 'GPC pageshow'); eq(b.reloads(), 0, 'reloads');
});

t('the file names one measurement ID and one script URL, and no other host', () => {
  const ids = SRC.match(/G-[A-Z0-9]{6,}/g) || [];
  eq([...new Set(ids)], [ID], 'IDs');
  const hosts = [...new Set((SRC.match(/https:\/\/[a-z0-9.-]+/g) || []))];
  eq(hosts, ['https://www.googletagmanager.com'], 'hosts');
});

console.log('\nanalytics: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
