# Google Analytics on qwatt.org (D-GA1)

**Decision, 13 Dec 2026.** Jay Kim asked to measure qwatt.org with Google Analytics, measurement ID
`G-ESWGGQ9742`. The same ID was removed in week 1 ([PR #3](https://github.com/academiaseul/QWATT/pull/3)), when the
site promised "no Google Analytics" and "no cookies". It comes back **only with the visitor's consent**, and never
on the pages that check records or touch keys. Diego Ostertag approves it in the pull request review.

What the site may say: "Google Analytics only if you accept / does not load until you accept". It may **not** say
"nothing from Google": Google Fonts loads on every page, as before, with no cookies.

## What a visitor gets

- **Before a choice, Google Analytics does not load.** No `gtag.js`, no `dataLayer`, no `_ga` cookie. A banner asks:
  "¿Contamos tu visita con Google Analytics? / May we count your visit with Google Analytics?" with
  **Aceptar / Accept** and **No, gracias / No, thanks**. It comes right after the skip link in keyboard order, and
  while it shows the page gets extra bottom padding and scroll padding, so the footer and a focused element stay
  clear of it.
- **Accept:** `gtag.js` loads from `www.googletagmanager.com`. Advertising stays off: consent default
  `ad_storage`, `ad_user_data`, `ad_personalization` denied; config `allow_google_signals: false`,
  `allow_ad_personalization_signals: false`. The `_ga` cookie lasts **13 months** (`cookie_expires: 34128000`).
  Google receives the page, the referrer (origin only, below), the actions Google Analytics counts by itself
  (enhanced measurement: scroll, outside links and the like), browser, screen and language; the IP address reaches
  Google, which uses it for an approximate location and says it does not store it.
- **Referrer:** every page sends `Referrer-Policy: strict-origin`, and the consent file passes a referrer from this
  site as its origin only (`https://qwatt.org/`). Addresses with typed data (a feed URL or account on
  `reconcile.html`, a record id on `/proof/…`) never reach Google.
- **No, thanks:** nothing loads, and the banner does not come back.
- **The choice** is kept in this browser's local storage as `qwatt.analytics` (`granted` or `denied`). Where storage
  is blocked, the choice holds for the page that made it.
- **Change it** at [terminos.html#analitica](../terminos.html), linked from every footer ("cookies de Google solo si las
  aceptas / Google cookies only if you accept"). Declining after accepting stops Google Analytics, expires the `_ga`
  cookies on this host and its parent domain, and reloads — in **every open tab** (`storage` event) and on a page
  that comes back from the back/forward cache (`pageshow`).
- **Global Privacy Control:** a browser that sends it is not asked; Google Analytics loads only if the visitor accepts
  on the terms page.
- Vercel Web Analytics (first-party, no cookies) stays as before.

Jay can see or turn off enhanced measurement in Google Analytics → Admin → Data streams → the qwatt.org stream.
If it changes what is collected, the terms page §06 changes with it.

## Where it can load

| Pages | Tag | Content-Security-Policy |
|---|---|---|
| 404, como-funciona, grid, hoja-de-ruta, index, instaward-2, pay, piloto, pruebas, red, respaldo, terminos, wallet, whitepaper | `<script defer src="/assets/qwatt-analytics.js">` | strict + `script-src https://*.googletagmanager.com`, `img-src` and `connect-src https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com` |
| verificacion, comprobar, reconcile, constancia, proof (also `/proof` and `/proof/:id`), console, backup | none | the strict one, unchanged: the browser refuses Google's script even if someone adds it |

`vercel.json` sends the six security headers (Referrer-Policy `strict-origin`) to every path, then one CSP per
path: a negative-lookahead source for the GA pages and a matching source for the seven others. The terms page names
the seven pages with their menu labels.

## Site rules (ops/site.test.js)

- **R-ANALYTICS:** Google Analytics names (`gtag(`, `dataLayer`, the ID, Google's hosts) only in
  `assets/qwatt-analytics.js`; terminos.html may name the hosts in `code.q-host`. Every GA page loads the file
  exactly once; the seven pages never name it; no other script may name or inject it. Other vendors stay banned
  everywhere, the GA file included.
- **R-HOSTS:** `www.googletagmanager.com` is allowed only in the GA file.
- **R-STORAGE:** `qwatt.analytics` joins the three UI keys.
- **R-SECRET / E8:** the GA file may write `document.cookie` only to expire `_ga` cookies (empty value,
  `Max-Age=0`), and E8 is pinned to the file's sha256: any edit ends it until it is reviewed and re-pinned.
  `document['cookie']` writes are caught too.
- **R-VERCEL 3:** each page's CSP must equal `CSP_GA`, or `CSP_CANON` on the seven pages, directive by directive;
  every rewrite gets its destination's policy; the two `vercel.json` sources must be built from exactly the
  seven-page list; Referrer-Policy must be `strict-origin` on every page.
- **R-VERCEL 5/7:** the terms page lists the Google hosts in both languages; feed hosts are read from what every page
  allows, and `connect-src` minus Google's hosts must be the same on every page.
- **R-WEIGHT:** index.html page total 310 KB (was 300 KB; it was at 299 KB and the consent file and styles add about
  7 KB). Google's own script is not counted: it loads from Google, after consent.

## Behaviour test (ops/analytics.test.js)

The real consent file runs in a small simulated browser (`node:vm`, no install), in `npm test` and in CI, 16 cases:
first visit (banner, nothing loaded, no cookie write, banner after the skip link, room made); No, thanks; stored
denied; GPC; terms page; Accept (exact `gtag.js` URL, consent and config entries); stored granted loads once; referrer
reduced to the origin; Decline after Accept (only `_ga` expiries, on host, `.host` and parent domain; one reload);
Decline before loading (no reload); another tab declines; another tab chooses; back/forward cache after a decline;
storage blocked; banner resize; one ID and one host in the file. Each of 8 deliberate breakages (load always, no
cookie expiry, GPC ignored, no `storage` listener, no `pageshow` listener, full referrer, ad storage on, no parent
domain) fails it.

## Tested (13 Dec 2026, in Claude's cloud machine)

- `npm test`: exit 0. Site rules 0 failures; self-test 23 must-flag, 22 must-pass, 61 controls (15 for D-GA1).
  `ops/analytics.test.js` 16/16. `batch/reconcile.test.js` reads the CSP Vercel sends for `/reconcile.html`.
- Vercel's own routing package (`@vercel/routing-utils` 6.6.2) on `vercel.json`: each path gets exactly one CSP,
  strict on the seven pages and on `/proof` and `/proof/abc123`.
- Chromium against a local server that sends those headers: **47/47 PASS**. Nothing from Google Analytics before a
  choice; Accept loads `gtag.js` once with the ID, the advertising settings and the 13-month cookie; the next page
  loads it without asking; the seven pages have no tag and their CSP refuses an injected `gtag.js`; Decline on the
  terms page deletes both `_ga` cookies and reloads without it; No, thanks stays; GPC is not asked and can accept on
  the terms page; Referrer-Policy `strict-origin` on four paths; from `reconcile.html?feed=…&account=…` Google gets
  the origin only; a decline in a second tab reloads the first without Google Analytics; back/forward cache (full
  Chromium with the cache on): the page comes back from the cache and then runs without it; the keyboard reaches the
  banner right after the skip link; the last footer link stays above the banner at the page end (390 px); the footer
  link is marked as a link; the pressed button on the terms page has contrast ≥ 4.5:1 in light and dark; one
  language at a time; inside the viewport at 390 px; no page errors. In Chromium either listener alone (`storage` or
  `pageshow`) covers the back/forward case; without both the restored page keeps Google Analytics. Other browsers
  may deliver only `pageshow`, which the behaviour test checks on its own.

## Not tested

- **Google's real script and the Realtime report.** The test machine cannot reach Google, so `gtag.js` was a stub.
  After the deploy: open qwatt.org, press Accept, then in Google Analytics open Reports → Realtime and look for one
  visitor; the browser console should show no Content-Security-Policy error.
- The Vercel preview and production headers (check with `curl -sI https://qwatt.org/ | grep -i -E 'content-security|referrer'`
  and the same for `/comprobar.html`).
- Safari and Firefox (back/forward cache, Global Privacy Control).
