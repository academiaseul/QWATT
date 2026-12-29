# Reconciliation v3: the contract against the anchors (Instaward #2)

Status (13 Dec 2026): **merged and deployed** to qwatt.org with PR #84 (`145dc77`); tested offline only, with the
synthetic sets. Site-rule decision D-R5 approved by both founders on 13 Dec (Diego in his PR review, Jay in chat).

**Update (27 Dec 2026):** the run config is written and named by the contract record (see "The published run" below).
The event archive it points to was not published that day, so the page gave no verdict for the real run.

**Update (29 Dec 2026):** the event archive has been **public** since 12:08:25 UTC, and the config says so (`archive_published`).
The first verdict on the real run is PENDING, as expected while the run goes on (see "Tested and not tested").

## What it does
`reconcile.html` gets a new section, «El contrato, contra los anclajes». In the browser it reads only public
sources by GET:
- the event archive (`archive/archiver.js` output: `archive.json`, `manifest.jsonl`, `segments/`), read at
  one commit;
- Horizon: the anchors, the relay account, the two origin accounts and the two assets;
- for a simulated site, the published batch file of each of its accruals.

It needs no RPC, no SDK and no key. The site's CSP `connect-src` is unchanged.

Twelve lines, each **ok / pending / broken**:

| Line | Broken when |
|---|---|
| archive | a segment's SHA-256, the manifest chain, a hole, an overlap or a declared gap |
| fresh | (pending only) the last archived window is more than 3 h old |
| contracts | an asset contract id does not follow from its code + origin account, or the archive misses a contract |
| events | an event does not decode, or is not one these contracts write |
| accruals | seq not 0,1,2…; digest chain; Wh ≠ floor(mWh/1000); level |
| anchors | (sites with anchors) accrual n ≠ anchor n (hash or total); an anchor not signed proposer+verifier or proposer+third. Anchors not accrued yet: pending |
| simulated | (simulated sites) an accrual's batch file is not published, does not hash to its batch hash, or does not say `qwatt-simulated-batch/v1`, `simulated`, and the accrual's site, seq and total |
| ranges | statement ranges not contiguous from 0, past what was accrued, a statement twice, a commitment that does not recompute |
| pairs | a statement's transaction without exactly one create then one destroy of its range on its class's asset; any other asset event (the admin change to the contract is allowed) |
| zero | Horizon shows any unit held (accounts, claimable, pools, contracts), or the archive's creates and destroys do not net to zero |
| locked | an origin account with master weight > 0 or another signer |
| relay | relay account not 2/2/2, master 0, exactly proposer + verifier |

The verdict is BROKEN if any line is broken, otherwise PENDING if any line is pending, otherwise RECONCILED.
The SOW's "counters = accrued − retired" is shown as tiles: Wh accrued, Wh in statements, and Wh open.

**The published run** is the first button. The examples stay beside it.

**BROKEN demonstration:** three buttons.
- «Ejemplo que cuadra» runs a synthetic set that reconciles.
- «Ejemplo roto» runs a set in which someone created units outside any statement, so the pairs and zero lines break.
- «Cambiar un carácter» alters one character of one archived segment on its way in, so the archive line breaks.

The synthetic sets are in `evidence/demo/reconcile-v3/`. A third set, `proof/`, holds the proof page's example statement (see `docs/CONSTANCIA-PAGE.md`). They are made by `ops/test-fixtures/reconcile-v3.js`:
- the real SDK encodes the XDR;
- `archive/events.js` writes the archive;
- `relay/accrual.js` computes the digests;
- test keys come from public labels and are never funded.

**Reproduction script** (same code, no browser): `node ops/reconcile-v3.js --config <config>`. Exit codes:
0 RECONCILED, 3 PENDING, 1 BROKEN, 2 could not run (also when the archive is not published).

## The published run (27 Dec 2026)
- **Config:** `evidence/testnet/reconcile-v3/config.json`, named by `reconcile_config` in
  `evidence/testnet/contract.json`. Three sites, all level 0: `relay-simulated` (anchored on the relay run's
  account), `flow-a-shared-roof` and `flow-c-self-generation` (simulated, batch files in `batches/` beside it).
- **Archive:** `https://raw.githubusercontent.com/academiaseul/qwatt-verifier-log/main/instaward2/events/`. The
  engine resolves `main` to its head commit once and reads every file at that commit (`assets/qwatt-pin.js`; the
  browser asks api.github.com, the terminal reads the git refs). Both hosts were already in the site's CSP
  `connect-src`: nothing was added.
- **Before the archive is published:** if neither `archive.json` nor `manifest.jsonl` is at the URL, `load()` throws
  an error with code `archive-not-published`. The page says nothing was reconciled, and shows neither RECONCILED nor
  BROKEN. (Before this change the same state read BROKEN.) An archive with only `archive.json` missing is BROKEN;
  with only `manifest.jsonl` missing it has no window yet, and is PENDING.
- **Since the archive is public,** the config carries `"archive_published": "2026-12-29"` (UTC date). From then on a missing archive
  is BROKEN ("the archive was public since … and is not at … now"), not "not published".
- **Expect PENDING while the run goes on.** The archive keeps whole one-hour windows, so the newest anchor is usually
  on Horizon before its accrual is archived. The `anchors` line then says "1 anchor … not accrued yet in the archive,
  and newer than its last window (or within 10 minutes of its end)", and the page says this is normal. If an anchor is
  older than that, the line says "the relay is behind" and the page says it is not the normal wait. Three hours after
  the archiver stops, `fresh` goes pending too.
- **Reads:** one request per hourly window that holds events, up to six at a time. A read that drops or gets a server
  error is tried once more. The proof page keeps one report for five minutes, so checking a second statement reads
  nothing again. GitHub answers 60 commit lookups an hour per address without a login. A 403 or 429 is shown as "a
  public server refused the read for now", not as a verdict.

Reproduce it: `node ops/reconcile-v3.js --config evidence/testnet/reconcile-v3/config.json`

## Simulated sites (added 13 Dec 2026, PR #87)
The flow sites of Instaward #2 (qwatt-soroban `docs/OPERATIONS.md`) are accrued at level A0 by the relay account
from a batch file, with `operate.mjs plan --op accrue-simulated --batch-file <file>`. There is no anchor: the
file is the whole evidence of the input, and the accrual carries its SHA-256 as the batch hash.

A site in the config is backed one way or the other, never both:
- anchors: `{ "id": "<64 hex>", "level": 0|1|2, "anchors": { "account", "proposer", "verifier", "third" } }`;
- simulated, level 0 only: `{ "id": "<64 hex>", "level": 0, "simulated": { "batches": "batches/" } }`.
  `batches` is a URL relative to the config.

The batch file, `qwatt-simulated-batch/v1`, as `operate.mjs batch` writes it (one line of JSON, UTF-8, no BOM):
```json
{"format":"qwatt-simulated-batch/v1","site":"flow-a-shared-roof","data_class":"simulated","seq":0,"cumulative_mwh":"412000000","note":"…"}
```
- `site` is the site label (its id is SHA-256 of `QWATT/site/v1\0` + label), or `site_id` the 64-hex id;
- `seq` is a whole number, `cumulative_mwh` a whole number as a decimal string; other fields are allowed.

It is published content-addressed, at `<batches>/<batch_hash>.json`, so its place proves nothing and its
hash proves everything; no commit pin is needed. **Publish the file before sending the accrual.** An archived
accrual whose file is missing reads BROKEN, not pending, because nothing else can show where its Wh came from.

The pages say so: the reconciliation line «Lotes simulados», and on the proof page «✓ EL RANGO VIENE DE LOTES
SIMULADOS PUBLICADOS», with «Sitio simulado (nivel A0, sin anclajes) … Datos simulados, no mediciones».

## Decision D-R5 (approved by both founders, 13 Dec 2026)
R-VOCAB refuses "mint", "burn", "retire" and "issuance" in any served file, code included. The engine has
to match the events by those protocol names. The proposal:
- Put the names in one 1 KB file of identifiers, `assets/qwatt-reconcile3-names.js`, which is never page text.
- Add exception **E6** (R-VOCAB) for that file only, pinned by its SHA-256. Any edit ends the exception
  until it is reviewed again.

Page text keeps "constancia / statement", "crea / destruye" and "ninguna unidad fuera de una constancia".

The engine `assets/qwatt-reconcile3.js` is added to the site test's ENGINE list, as `qwatt-reconcile.js` is.
That list exempts it from R-FIELDS, which forbids `.amount` and `.site` in page scripts. The page script
still never shows amounts or site ids: the notes name events, not quantities.

## Fixed on 13 Dec: the archive header (PR #87)
The real archiver writes `archive.json` indented (`archive/archiver.js`). The browser engine compared it with
the compact text, so **every real archive would have read BROKEN** («archive.json: not in canonical form»).
The Node checker (`archive/events.js`) compares keys and values in order, ignoring layout. The browser now
does the same. The synthetic sets had a compact header, so no test saw it. The fixture now writes the header
the way the archiver does, and a test checks that both write the same text. Found by the local end-to-end run below.

## Local end to end (`ops/reconcile-v3-local.js`)
v3 on real data: the contract's own events on a local network, the real archiver, real Horizon, and a batch
file written by `operate.mjs batch`. It runs as phase 4 of qwatt-soroban's `scripts/rehearse-local.sh` when
QWATT is checked out beside it and the network runs Horizon:
```bash
QUICKSTART_ENABLE=core,rpc,horizon scripts/local-network.sh
```
```bash
scripts/rehearse-local.sh
```
It reads the contract's config by simulation, and the relay's keys and the asset accounts from Horizon. It
archives the events with `archive/event-archive.js` and lists flow A's site as simulated. Checks:
- L1: RECONCILED, twelve lines ok;
- L2: every accrual matches its published batch file;
- L3: every statement proves from published simulated batches;
- L4: with the first accrual's file removed, BROKEN on the simulated line alone.

It writes `reconcile-v3-local.json` beside the rehearsal record, with the QWATT commit. Local only: it
refuses any other network.

## Tested and not tested
- **Tested (29 Dec, the published archive):** the terminal script with the committed config, reading GitHub and Horizon testnet at
  12:09 UTC (log commit `387ef9f`): PENDING, exit 3. 229 windows, 138 events, 0 gaps. Eleven lines ok, `anchors` pending with 1
  anchor newer than the last window. Read again about once a minute from 12:46 to 13:07: PENDING; **RECONCILED** (exit 0, all twelve
  lines, 230 windows, 139 events) in every reading from 12:55:00 to 13:01:43, after a new window was public and before the next
  anchor; then PENDING again. In Chromium, 390 and 1280 px, ES and EN, `reconcile.html` gave the same verdicts and
  numbers as the terminal, and `comprobar.html` matched statements A and C on the three steps. With the archive answered by
  404, `reconcile.html` says BROKEN and why. In part of these runs the commit id came from GitHub's git refs, because the test
  machine was refused by api.github.com. Not tested: qwatt.org after a deployment; other browsers.
- **Tested (27 Dec, the published run):**
  - `ops/reconcile-v3.test.js`: 28 of 28. New: a missing archive is an error and never a verdict; the committed config is
    valid, on the published contract, with its batch files published by their hash; an anchor newer than the archive and one the
    archive is already past; one retry and no more; an archive that was public and is gone.
  - The terminal script with real Horizon testnet and a **local copy** of the archive (188 windows, 97 events, 0 gaps):
    PENDING, eleven lines ok, `anchors` pending with 1 anchor not accrued yet. With the committed config as it is: exit
    2, "not published".
  - Chromium on a local server with the site's CSP, 390 and 1280 px, ES and EN, real Horizon and real testnet RPC: 179 of 179
    checks (scratch script, not in the repository). GitHub was **simulated**: the archive URL was answered from the local copy,
    with a made-up commit id, then with 404 (not published), then with a 403 from api.github.com.
  - Chromium at 390 px, a second scratch script, 20 of 20: switching language after a check, keyboard focus, one report for two
    statements, an old anchor (Horizon's answer edited by the test), and Horizon, GitHub or the RPC failing (never a red cross; a
    changed character still is one).
- **Not tested (27 Dec):** the archive read from GitHub itself, because it is not there yet; qwatt.org after a deployment;
  a RECONCILED verdict on the real run.
- **Tested (13 Dec, local end to end, PR #87 with qwatt-soroban PR #8):** the rehearsal's own contract on
  quickstart with Horizon:
  - the rehearsal: 42 of 42;
  - `reconcile-v3-local.js`: 4 of 4: RECONCILED, the accrual matches its file, the flow A statement proves,
    and the removed file breaks the simulated line alone.

  Before the header fix, the same run read BROKEN on the archive line only.
- **Tested (13 Dec, simulated sites, PR #87):**
  - `ops/reconcile-v3.test.js`: 24 of 24 pass. The 6 new tests cover:
    - a simulated site that reconciles;
    - ten bad files, each BROKEN on the simulated line alone: missing, one byte changed, another total, a
      number for the total, another seq, site or site id, measured data, another format, no site;
    - config refusals: simulated at level 1, both anchors and simulated, no `batches`, a repeated site;
    - a simulated site next to an anchored one;
    - the proof of a statement on a simulated site, with a missing and a different file;
    - `archive.json` written by the fixture exactly as by the archiver; indented or compact accepted by both
      checkers, another key order or an extra key refused by both.
  - 11 of 11 code mutants caught; the old header rule fails 17 tests. The three demo sets changed only in
    `events/archive.json` (now indented, as the archiver writes it).
  - Chromium on a local server, with the example paths routed to simulated sets: 14 of 14. Both pages give
    the simulated verdicts and reasons, the anchored example is unchanged, twelve lines, no page errors, no
    horizontal scroll at 390 px.
  - `npm test` passes; site rules: 0 failures.
- **Tested (12 Dec):**
  - `ops/reconcile-v3.test.js`: 14 of 14 pass. It covers:
    - the XDR reader against the SDK for every value type;
    - asset contract ids against the SDK;
    - RECONCILED, PENDING (waiting anchors, stale archive, before the ceremony) and 8 planted faults;
    - byte, reorder, missing-segment and foreign-contract tampering;
    - the browser archive check agreeing with `archive/events.js`;
    - config refusals, the committed demo sets, and the CLI exit codes.
  - Site rules: 0 failures. Full `npm test` passes.
  - Playwright on a local server, desktop 1280 px and phone 390 px: the three buttons give CONCILIADO, ROTO
    and ROTO; ES/EN switching works; no horizontal scroll; no page errors.
- **Not tested on 12 and 13 Dec** (the runs of 27 and 29 Dec above cover the first point):
  - anything on testnet: real testnet events, the testnet Horizon, the published archive on GitHub;
  - anchored sites on real data (the local run has only a simulated site, no relay services).
- **Not checked by v3 (yet):**
  - the live `site()` counters: reading them needs the RPC (D-R2/D-R3, on branch `statements-browser`);
  - the governance account's 2-of-3.

## After the ceremony (Thu 17 Dec, or Fri 18 Dec)
1. Publish the run's v3 config: contract id, the two assets, relay keys, each site with its level and its
   anchor keys or (flow sites) `simulated.batches`, and the archive URL under `qwatt-verifier-log/<run>/events/`.
   The flow sites' batch files are published before each accrual is sent. Changed 23 Dec 2026: they go on the
   site, at `evidence/testnet/reconcile-v3/batches/<sha256>.json` (served by qwatt.org), not in
   `qwatt-verifier-log/<run>/batches/`. The files of flows A and C were published there on 23 Dec (PR #104), and
   both accruals were sent on 24 Dec 2026 ([`I2-DELIVERABLE-2-EVIDENCE.md`](I2-DELIVERABLE-2-EVIDENCE.md)). The
   run's v3 config was written on 27 Dec ("The published run", above). The archive was published on 29 Dec.
2. Name it in `evidence/testnet/contract.json` (`ops/contract-record.js --reconcile-config`, `docs/CONTRACT-RECORD.md`).
   The page then offers it as the published run, and the proof page uses it. Done 27 Dec.
3. Run it once from a founder's PC and record the verdict.
