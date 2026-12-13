# Reconciliation v3: the contract against the anchors (Instaward #2)

Status (13 Dec 2026): **merged and deployed** to qwatt.org with PR #84 (`145dc77`); tested offline only, with the
synthetic sets. Site-rule decision D-R5 approved by both founders on 13 Dec (Diego in his PR review, Jay in chat).
The run config for the real deployment is published after the ceremony (16–17 Dec).

## What it does
`reconcile.html` gets a new section, «El contrato, contra los anclajes». In the browser it reads only public
sources by GET:
- the event archive (`archive/archiver.js` output: `archive.json`, `manifest.jsonl`, `segments/`), read at
  one commit;
- Horizon: the anchors, the relay account, the two origin accounts and the two assets.

It needs no RPC, no SDK and no key. The site's CSP `connect-src` is unchanged.

Eleven lines, each **ok / pending / broken**:

| Line | Broken when |
|---|---|
| archive | a segment's SHA-256, the manifest chain, a hole, an overlap or a declared gap |
| fresh | (pending only) the last archived window is more than 3 h old |
| contracts | an asset contract id does not follow from its code + origin account, or the archive misses a contract |
| events | an event does not decode, or is not one these contracts write |
| accruals | seq not 0,1,2…; digest chain; Wh ≠ floor(mWh/1000); level |
| anchors | accrual n ≠ anchor n (hash or total); an anchor not signed proposer+verifier or proposer+third. Anchors not accrued yet: pending |
| ranges | statement ranges not contiguous from 0, past what was accrued, a statement twice, a commitment that does not recompute |
| pairs | a statement's transaction without exactly one create then one destroy of its range on its class's asset; any other asset event (the admin change to the contract is allowed) |
| zero | Horizon shows any unit held (accounts, claimable, pools, contracts), or the archive's creates and destroys do not net to zero |
| locked | an origin account with master weight > 0 or another signer |
| relay | relay account not 2/2/2, master 0, exactly proposer + verifier |

The verdict is BROKEN if any line is broken, otherwise PENDING if any line is pending, otherwise RECONCILED.
The SOW's "counters = accrued − retired" is shown as tiles: Wh accrued, Wh in statements, and Wh open.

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
0 RECONCILED, 3 PENDING, 1 BROKEN.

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

## Tested and not tested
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
- **Not tested:**
  - anything on the network: real testnet events, the real Horizon, the published archive on GitHub;
  - the reading of contract events from a real ceremony.
- **Not checked by v3 (yet):**
  - the live `site()` counters: reading them needs the RPC (D-R2/D-R3, on branch `statements-browser`);
  - the governance account's 2-of-3.

## After the ceremony (16–17 Dec)
1. Publish the run's v3 config: contract id, the two assets, relay keys, site id and level, anchor keys, and
   the archive URL under `qwatt-verifier-log/<run>/events/`.
2. Name it in `evidence/testnet/contract.json` (`ops/contract-record.js --reconcile-config`, `docs/CONTRACT-RECORD.md`).
   The page then offers it as the published run, and the proof page uses it. Before that, flow sites A, B and C
   need a v3 entry for simulated sites (see `docs/CONTRACT-RECORD.md`, Open).
3. Run it once from a founder's PC and record the verdict.
