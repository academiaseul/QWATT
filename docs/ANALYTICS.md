# Google Analytics on qwatt.org (D-GA1)

**Decision, 13 Dec 2026.** Jay Kim asked to measure qwatt.org with Google Analytics, measurement ID
`G-ESWGGQ9742`. The same ID was removed in week 1 ([PR #3](https://github.com/academiaseul/QWATT/pull/3)), when the
site promised "no Google Analytics" and "no cookies". It comes back **only with the visitor's consent**, and never
on the pages that check records or touch keys. Diego Ostertag approves it in the pull request review.

## What a visitor gets

- **Before a choice, nothing from Google loads.** No script, no request, no cookie. A banner asks:
  "¿Contamos tu visita con Google Analytics? / May we count your visit with Google Analytics?" with
  **Aceptar / Accept** and **No, gracias / No, thanks**.
- **Accept:** `gtag.js` loads from `www.googletagmanager.com`. Advertising stays off: consent default
  `ad_storage`, `ad_user_data`, `ad_personalization` denied; config `allow_google_signals: false`,
  `allow_ad_personalization_signals: false`. Google sets its `_ga` cookies.
- **No, thanks:** nothing loads, and the banner does not come back.
- **The choice** is kept in this browser's local storage as `qwatt.analytics` (`granted` or `denied`).
- **Change it** at [terminos.html#analitica](../terminos.html), linked from every footer ("cookies de Google solo si las
  aceptas / Google cookies only if you accept"). Declining after accepting deletes the `_ga` cookies and reloads the page.
- **Global Privacy Control:** a browser that sends it is not asked; Google Analytics loads only if the visitor accepts
  on the terms page.
- Vercel Web Analytics (first-party, no cookies) stays as before.

## Where it can load

| Pages | Tag | Content-Security-Policy |
|---|---|---|
| 404, como-funciona, grid, hoja-de-ruta, index, instaward-2, pay, piloto, pruebas, red, respaldo, terminos, wallet, whitepaper | `<script defer src="/assets/qwatt-analytics.js">` | strict + `script-src https://*.googletagmanager.com`, `img-src` and `connect-src https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com` |
| verificacion, comprobar, reconcile, constancia, proof (also `/proof` and `/proof/:id`), console, backup | none | the strict one, unchanged: the browser refuses Google's script even if someone adds it |

`vercel.json` sends the six security headers to every path, then one CSP per path: a negative-lookahead source for
the GA pages and a matching source for the seven others.

## Site rules (ops/site.test.js)

- **R-ANALYTICS:** Google Analytics names (`gtag(`, `dataLayer`, the ID, Google's hosts) only in
  `assets/qwatt-analytics.js`; terminos.html may name the hosts in `code.q-host`. Every GA page loads the file
  exactly once; the seven pages never name it. Other vendors stay banned everywhere, the GA file included.
- **R-HOSTS:** `www.googletagmanager.com` is allowed only in the GA file.
- **R-STORAGE:** `qwatt.analytics` joins the three UI keys.
- **R-VERCEL 3:** each page's CSP must equal `CSP_GA`, or `CSP_CANON` on the seven pages; `/proof` and `/proof/:id`
  must get exactly `CSP_CANON`. **R-VERCEL 5:** the terms page lists the Google hosts in both languages.
- **E8:** the GA file may write `document.cookie` only to expire `_ga` cookies (empty value, `Max-Age=0`).
- **R-WEIGHT:** index.html page total 310 KB (was 300 KB; it was at 299 KB and the consent file and styles add about
  7 KB). Google's own script is not counted: it loads from Google, after consent.

## Tested (13 Dec 2026, in Claude's cloud machine)

- `npm test`: exit 0. Site rules 0 failures; self-test 23 must-flag, 22 must-pass, 59 controls (13 new for D-GA1).
  `batch/reconcile.test.js` now reads the CSP Vercel sends for `/reconcile.html`.
- Vercel's own routing package (`@vercel/routing-utils` 6.6.2) on `vercel.json`: 18 paths, each gets exactly one
  CSP, strict on the seven pages and on `/proof` and `/proof/abc123`.
- Chromium against a local server that sends those headers: **31/31 PASS**. Nothing from Google before a choice;
  Accept loads `gtag.js` once with the ID and the advertising settings above; the next page loads it without asking;
  the seven pages have no tag and their CSP refuses an injected `gtag.js`; Decline on the terms page deletes both
  `_ga` cookies and reloads without Google; No, thanks stays; GPC is not asked and can accept on the terms page;
  one language at a time; inside the viewport at 390 px; no page errors.

## Not tested

- **Google's real script and the Realtime report.** The test machine cannot reach Google, so `gtag.js` was a stub.
  After the deploy: open qwatt.org, press Accept, then in Google Analytics open Reports → Realtime and look for one
  visitor; the browser console should show no Content-Security-Policy error.
- The Vercel preview and production headers (check with `curl -sI https://qwatt.org/ | grep -i content-security`
  and the same for `/comprobar.html`).
