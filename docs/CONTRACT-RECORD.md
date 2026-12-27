# The published QWATT contract (`evidence/testnet/contract.json`)

One file on qwatt.org says which contract is QWATT's on Stellar testnet. Until the setup ceremony its status was
`pending`. After the ceremony, `ops/contract-record.js` writes it from the ceremony's own public inputs.
Merging that change is the only edit the site needs.

**Status (23 Dec 2026): `live`.** The ceremony ran on Sat 19 Dec 2026 (planned for 17 or 18 Dec). The file was
written on 23 Dec and names the contract `CDF2DG5BZPX2PNSJNVCAW7DZPFR6NV6WM5BKDUSY5Q5COGZBDIPDFTCF`. Since
27 Dec it names the v3 configuration `/evidence/testnet/reconcile-v3/config.json` (step 4 below), so `reconcile.html`
offers the published run first and `comprobar.html` step 3 uses it by default. The event archive that configuration
points to is not published yet; until then both pages say so and give no verdict on the batches.

## Why the pages need it
A statement file names a contract, and a reconciliation config names one too. Anyone can deploy a contract that
answers whatever they like, so a record, an archive or a run on another contract proves nothing about QWATT. The three
pages that read a contract now judge it against this file, through `assets/qwatt-contract.js`:

| Page | Before the ceremony (`pending`) | After it (`live`) |
|---|---|---|
| `comprobar.html` step 2 (the record) | "the QWATT contract is not published yet"; nothing is read | the published contract: read and compared. Another contract: **✗ THIS IS NOT THE QWATT CONTRACT**, nothing read. A published file without a contract gets the published one. |
| `comprobar.html` step 3 (the batches) | only the page's example (marked demonstration) runs | the published v3 config, or the example. Any other config URL is refused and never fetched. A run that turns out demo-flagged, or on another contract, is refused. |
| `constancia.html` step 1 | "not published yet", **do not sign** | a transaction to any other contract fails step 1: the visitor is never asked to sign for a look-alike |
| `reconcile.html` (v3) | the note "the run appears after the ceremony"; examples as before | the note names the contract and offers **Reconcile the published run**. A run of any other non-example config says first that it is not the published contract, and its verdict word is not shown in green or red. |

## After the ceremony
1. In qwatt-soroban, once `ceremony.mjs check` passes:

   ```bash
   node scripts/ceremony.mjs check --config ceremony.json --json > check.json
   ```

2. In QWATT, with the same `ceremony.json` (public keys only) and the `ceremony-out` folder of the ten steps:

   ```bash
   node ops/contract-record.js --ceremony ceremony.json --check check.json --steps ceremony-out --deployed 2026-12-16
   ```

   It refuses anything that falls short:
   - a network other than testnet;
   - any of the eleven checks not PASS: C1, C5, C2, then for each issuer C3, C4, C4b (home domain) and C4c (no
     authorization flag), in the order `ceremony.mjs check` reports them;
   - a checked contract that is not the address that follows from the deployer and the salt;
   - a step manifest missing, out of order or for another network;
   - a transaction that Horizon testnet does not show as successful.

   The check output must come from a `ceremony.mjs` that reports C4b and C4c: qwatt-soroban 4cbb4cc or later. On
   14 Dec that commit is on its `refusals` branch, not on `main`; it must reach `main` before the ceremony. An older
   check output is refused as `--check: not PASS: C4b-live, C4c-live, C4b-sim, C4c-sim`.

   It computes the two asset contracts from each asset's code and origin account.
3. Open a PR with `evidence/testnet/contract.json`. Merging it is the production change.
4. When the event archive runs and the v3 config is published (Diego), run step 2 again with
   `--reconcile-config <url>` (a `.json` under `/evidence/` or on `raw.githubusercontent.com/academiaseul/`) and merge.

## Tested (13 Dec 2026)
- **`node ops/contract-record.test.js`: 9/9.** 5/5 mutants of `assets/qwatt-contract.js` caught (any contract accepted, pending read as live, a FAIL check accepted, a pending file refused, any config host).
  - The committed file is valid and pending.
  - The three pages load the module first.
  - The contract and asset addresses equal those from qwatt-soroban `ceremony.mjs` on the same config.
  - The builder refuses each shortfall listed above.
  - `validate`, `judge` and `load` behave as described.
  - The Horizon check works against a fake.
- **Chromium against a local server: 29/29.** It used a fake testnet RPC and a fake `live` file, served by Playwright
  routes; the script is a scratch file, not in the repository. The checks were every cell of the table above, a ready
  to sign on the published contract, English, 390 px and no page error.
  - In the two published-run checks the engine's result was replaced by the demonstration run relabelled as published.
  - The engine itself is covered by `ops/reconcile-v3.test.js`.
- **14 Dec 2026: C4b and C4c added.** `node ops/contract-record.test.js`: 10/10. The record now needs the eleven checks
  `ceremony.mjs check` reports, in its order, and the test compares the list with `ceremony.mjs` itself when
  qwatt-soroban is checked out beside QWATT (a stand-in RPC that only names its network; no chain). It compares with
  whatever branch is checked out there: on 14 Dec, `refusals`. A build missing
  or failing C4b or C4c for either issuer is refused. The Chromium check above was not run again.
- **NOT TESTED:**
  - the real testnet RPC and Horizon (not reachable from the build container);
  - a real `ceremony-out` folder;
  - `--no-verify` left off against the real Horizon.
- **23 Dec 2026: the real record.** `ops/contract-record.js` ran with the ceremony's config, a new
  `ceremony.mjs check --json` output read from the testnet RPC that day (eleven PASS) and the ten step manifests,
  with the Horizon check on: the ten transactions landed and succeeded. `node ops/contract-record.test.js`: 10/10;
  the first test now expects the committed file to be `live` with that contract. The record's `source` line now
  names the tool and its inputs, with no link.
  - Chromium against a local server with the committed file and the real testnet RPC, no wallet: 16/16 (scratch
    script, not in the repository). `constancia.html` step 1 ends in "ready to sign" for a transaction to the
    published contract and in "do not sign" for one to another contract; `comprobar.html` step 2 reads the
    published contract and refuses another one without reading it; `reconcile.html` names the contract. The
    statement was the page's example (`evidence/demo/comprobar/statement.json`) with a test account that was never
    funded as responsible, and an unsigned transaction built offline. It is not recorded on testnet, so both reads
    answer "no record". The only calls to the RPC were `simulateTransaction`.
  - **Still not tested:** a signature (Freighter or pasted), a `sendTransaction`, a statement that is recorded on
    testnet, the site's own response headers (the local server sends none), and qwatt.org itself after the merge.
  - **Update, 26 Dec 2026:** the first three are done. Statement C was signed with stellar-cli and pasted, statement A
    was signed in Freighter, and both were sent from the page and recorded on testnet with simulated data
    ([`I2-DELIVERABLE-2-EVIDENCE.md`](I2-DELIVERABLE-2-EVIDENCE.md)). The response headers were not checked again here.

- **27 Dec 2026: `reconcile_config` added.** `ops/contract-record.js` ran again with the ceremony's config, the check output of
  23 Dec and the ten step manifests, plus `--reconcile-config /evidence/testnet/reconcile-v3/config.json`, with the Horizon
  check on (ten transactions landed). Only that line of the file changed. `ceremony.mjs check` was not run again.
  `node ops/contract-record.test.js`: 11/11.

## Resolved
- **Simulated flow sites and reconciliation v3** (13 Dec, same PR). The flow sites A, B and C are accrued at level
  A0 from published simulated batch files, with no anchors, so the published run would have read BROKEN. v3 now
  takes a simulated site entry and checks each accrual against its published batch file (SHA-256, site, seq and
  total) on a twelfth line, «Lotes simulados». Shown as simulated, never as anchored. See `docs/RECONCILE-V3.md`,
  Simulated sites.
