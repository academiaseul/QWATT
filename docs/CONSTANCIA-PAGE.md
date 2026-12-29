# Constancia page (retire) and proof page (Deliverable 2 and 3, SOW #2)

Status (13 Dec 2026): **merged and deployed** to qwatt.org with PR #85 (`38ffcda`): `constancia.html` (record a
statement) and `comprobar.html` (check one). Decisions D-R1 to D-R4 and D-R6 below were approved by both founders
(Jay 11 and 13 Dec, Diego in his review of PR #85 on 13 Dec). **Not tried against the real testnet as of 13 Dec (done on 26 Dec, see the update below)**: the
contract was to be deployed at the ceremony (Thu 17 Dec, or Fri 18 Dec). Its address goes into `evidence/testnet/contract.json`, and both
pages accept only that contract (`docs/CONTRACT-RECORD.md`, added 13 Dec).

**Update (23 Dec 2026):** the ceremony ran on Sat 19 Dec and `evidence/testnet/contract.json` is `live` since
23 Dec. Both pages now accept the published contract, and both were tried in Chromium against the real testnet RPC
without a wallet (`docs/CONTRACT-RECORD.md`, 23 Dec). Not tried as of 23 Dec (all done on 26 Dec, see the next
update): a signature, a `sendTransaction` and a statement that is recorded on testnet.

**Update (26 Dec 2026):** the page has now recorded two statements on Stellar testnet, both with simulated data.
- **C** (0 to 5,000 Wh): signed with stellar-cli, pasted and sent through the page. Transaction
  [`aada5691…`](https://stellar.expert/explorer/testnet/tx/aada5691c95007e90fd5ae566060ed0b03da717007976421147532c0a2ebd10e), ledger 6454276.
- **A** (0 to 412,000 Wh): signed in Freighter, the first statement signed in a browser wallet. Transaction
  [`c1d107d7…`](https://stellar.expert/explorer/testnet/tx/c1d107d7180ff404eda29c7161c03f9422e5a99590c16bc645a5d35980e21e8d), ledger 6454511.
  The founders report that this wallet is now called Varial Wallet; the page still says Freighter.
- **Defect found:** after sending, the page showed "The contract returned another fingerprint: null" beside a correct
  record, because the RPC's `getTransaction` answers without `returnValue`. Fixed in PR #106 (merged 26 Dec 14:29 UTC,
  deployed 26 Dec 15:05 UTC with PR #107). The fix has not been seen with a new recording on testnet.
- `statement.json`, the unsigned `retire.xdr` and its manifest are in `evidence/testnet/flows/{A,C}/`. The evidence is in
  [`I2-DELIVERABLE-2-EVIDENCE.md`](I2-DELIVERABLE-2-EVIDENCE.md).

**Update (27 Dec 2026): the public list and the batch check on the real run.**
- `comprobar.html` opens with «Constancias publicadas»: statements A and C with range, date, transaction, file and one button.
  The button loads the published file and runs steps 1, 2 and 3; the card shows one line for each. The list is
  `evidence/testnet/statements.json` (`qwatt-statements/v1`: file, transaction, ledger and time of each statement); range and
  type are read from the statement file. **Add an entry there for each new recorded statement.**
- Step 3 uses the published v3 configuration by default (`docs/RECONCILE-V3.md`, "The published run"). A pasted published
  statement no longer runs on the example's configuration left by an earlier click.
- The event archive has been **public since 29 Dec 2026**, so step 3 runs on the real run. On 27 Dec it was not, and step 3 said so and
  marked nothing as failed.
- A read that fails (GitHub, Horizon or the RPC) shows "no result for now" and why, never a red cross. Red is only for a real
  mismatch.
- Tested: `ops/comprobar.test.js` 17/17 (5 new: the list against the contract record, the statement files, the prepared
  transactions, the evidence page, the configuration and the batch files, no red for a failed read). Chromium with the real testnet RPC and
  Horizon, and the archive served from a local copy: A and C match on the three steps, back to their published batch
  files. Not tested: the archive on GitHub, and qwatt.org after a deployment.

**Anchored batches** were merged and deployed with PR #86 (`dd11186`, 13 Dec).

**Disclaimer by data class (14 Dec, not deployed yet):** as in qwatt-soroban `statements/`, a statement carries the
disclaimer of its data class. Live keeps the old text, unchanged. Simulated now reads "A record of simulated energy
on Stellar testnet, not real generation. …" (es: "Registro de energía simulada en Stellar testnet; no es generación
real. …"). `checkStatement` refuses the other class's text with its own message, `disclaimer: the live text on a
simulated statement (the disclaimer must match data_class)`, so both pages refuse such a file at step 1. The vectors
(qwatt-soroban's export, which now also holds one live statement), the page's example statement and the `proof`
archive were made again with their generators. Tested: `protocol/statements.test.js` 14/14 (2 new tests, run in Node
and through the browser shim), `build-constancia.js --check`, `ops/comprobar.test.js` 12/12 (1 new: the bundle
refuses the live text on the example), `ops/reconcile-v3.test.js` 24/24 and `npm test`. Not tested: the pages in a
browser, and any network.

**Anchored batches (SOW Deliverable 4):** step 3 of the
proof page matches the statement to the anchored batches behind its range. With a reconciliation v3 configuration it
runs the same engine as `reconcile.html` (`assets/qwatt-reconcile3.js`: the event archive and Horizon, GET only, no new
host, no new site-rule exception) and `proveStatement()` shows:
- the statement's record in the archive (range, class, commitment equal to the one the browser recomputes);
- the accruals **archived before the statement** whose watt-hours its range covers (accrual n covers the Wh between
  the totals after n-1 and after n), with no hole;
- for each, that its anchor wrote the same batch fingerprint and running total, signed by the proposer and the
  verifier (or the stand-in pair), and the full v3 verdict of the archive.
The example uses a synthetic archive in which the example statement is recorded (`evidence/demo/reconcile-v3/proof/`,
made by `ops/test-fixtures/reconcile-v3.js`). The real deployment's configuration has been published since 27 Dec 2026 (see the update of 27 Dec above).
Tested: `ops/reconcile-v3.test.js` (4 new cases: match, changed statement, wrong range/class/commitment, anchor
mismatch, wrong signers, not archived yet, range past what was accrued), `ops/comprobar.test.js` (3 new), and a
Chromium run against a local server (example, edited statement, another deployment's config, missing config,
English, 390 px). **Not tested against a real archive or Horizon**: none exists before the ceremony.

## What was built
| File | What it is |
|---|---|
| `constancia.html`, `assets/pages/constancia.{js,css}` | The page: 1 check, 2 sign in Freighter and send, 3 read the contract's record. Fully bilingual. |
| `comprobar.html`, `assets/pages/comprobar.js` | The proof page: 1 paste a statement, the browser checks format v1 and recomputes the fingerprint; 2 one read-only `simulateTransaction` of `statement(fingerprint)` and `checkRecord`: MATCH / NO RECORD / MISMATCH; 3 (optional) a row owner checks their private row file (row, salt, path) against the published root with `verifyRow`, locally. Reuses `constancia.css` and the bundle. |
| `evidence/demo/comprobar/` | The page's example: the `allocation` statement and the `apt-1` row from `statements-v1.json`, unchanged (no contract, so the example never calls the network). |
| `protocol/statements.js` | Statements v1 in the browser (canonical JSON, hashes, rows, `checkStatement`, `retireArgs`, `checkRecord`). Same results as qwatt-soroban `statements/`. |
| `protocol/soroban-lite.js` | SDK-free reader: strkeys, the XDR subset for `retire` and `statement`, `inspectRetire` (the transaction makes exactly this one call from the responsible account, source-account auth only, nothing else), `checkSigned` (the signed envelope is the same transaction, signed by the responsible key only), the read-only `statement()` view and its result. |
| `assets/qwatt-constancia.js` | Generated bundle of the two (`node protocol/build-constancia.js`, 39.5 KB since 14 Dec, budget 40 KB). Kept apart from `assets/qwatt-protocol.js` so `verificacion.html` stays under its 400 KB budget. |
| `protocol/conformance/statements-v1.json`, `soroban-lite-v1.json` | Vectors made in qwatt-soroban (the second one with the real `@stellar/stellar-sdk` 17.4.0, test keys from public labels, never funded). |

Exceptions in `ops/site.test.js`: **E4** (D-R1, R-VOCAB in the generated `qwatt-constancia.js` only) and
**E5** (D-R2, R-SECRET: only the one `fetch(RPC, { method: 'POST' …` line in `assets/pages/constancia.js`).
D-R3: `https://soroban-testnet.stellar.org` added to the CSP `connect-src`, the host allowlist and
`terminos.html`. D-R4: no SDK, no CDN; Freighter is reached by its extension messaging
(`FREIGHTER_EXTERNAL_MSG_REQUEST`), with a `stellar tx sign` + paste fallback.

## Tested and not tested
- **Tested (11 Dec):** `protocol/statements.test.js` 10/10, `protocol/soroban-lite.test.js` 12/12,
  `build-constancia.js --check` (the bundle in a bare VM against both vector files), site rules 0 failures,
  full `npm test`. A Playwright run of the page with a **fake Freighter and a fake RPC** (scratch script,
  not in the repository): happy path to "record matches", wrong account selected, no wallet, signed by
  another key (refused before sending), tampered statement (sign button stays off); no horizontal scroll at 390 px.
- **Not tested on 11 Dec (both done on 26 Dec, see the update at the top):** a real Freighter signature and a real `sendTransaction` on testnet. The testnet RPC is
  not reachable from the build container; this needs a run on a founder's PC before the ceremony (Thu 17 Dec, or Fri 18 Dec).

## What the SOW asks
- **Retire page (Week 2, Jay):** the site's responsible party signs `retire()` in Freighter. No page ever
  asks for a secret key.
- **Proof page (Week 3, Diego):** a pasted statement is hashed in the browser and matched on-chain.
- Each row owner can check their own row against the published statement (the per-apartment proof is
  the first thing cut if late).

## Design: the page never builds a transaction
1. The operator runs `node scripts/flows.mjs retire-xdr` (qwatt-soroban). It checks the site on chain,
   simulates `retire`, refuses unless the simulation returns the expected commitment, and writes the
   **unsigned** `retire.xdr` with a manifest. Both are published next to the statement
   (for flows A and C, after the recording).
2. The retire page loads `statement.json`, `retire.xdr` and the manifest. With `QWATT_CONSTANCIA`
   (the repository's own code, no SDK) it recomputes the statement hash, the retire arguments and the
   expected commitment, and shows them in plain words: site, range in Wh, the disclaimer.
3. The visitor presses one button: Freighter shows the transaction and signs it. The page never sees a
   key. It submits the signed XDR to the testnet RPC with one JSON-RPC `sendTransaction` call and polls
   `getTransaction`.
4. The proof page (and the retire page after submission) reads `statement(statement_hash)` with one
   JSON-RPC `simulateTransaction` call and runs `checkRecord`: MATCH, NOT RETIRED or MISMATCH.

So the browser needs no Stellar SDK: hashing and checks come from `protocol/statements.js`; signing is
Freighter's; the RPC calls are two small JSON requests. The hard part was encoding the
`statement()` read call and decoding its result as XDR without the SDK; a small hand-written
encoder for exactly that call (one contract, one function, one 32-byte argument) (`protocol/soroban-lite.js`) is
tested against SDK-made vectors.

## Proof page: tested and not tested
- **Tested (13 Dec):** `ops/comprobar.test.js` 8/8 (the example files equal the vectors; the fingerprint, every
  vector row against the root, changed row / salt / path refused, record match and four kinds of mismatch).
  Site rules 0 failures; changing the page's call to `sendTransaction` makes E7 fail, as intended.
  Playwright with a **fake RPC** (scratch script, not in the repository): example (valid, no network call, row
  in), published file with a matching record, no record, other range, RPC down, a changed statement (refused
  before any call), a changed row, the EN toggle, 390 px without horizontal scroll, no page errors. The request
  the page sent was checked byte for byte against `viewTx(responsible, contract, 'statement', [fingerprint])`.
- **Not tested:** the real testnet RPC (not reachable from the build container). The read uses the statement's
  responsible account as the simulation source; it must exist on testnet, which it does once it has recorded.
- **Done 27 Dec:** the list of published statements, so a visitor can pick one instead of pasting (see the update at the top).

## Decisions (D-R1 to D-R4: Jay 11 Dec, Diego 13 Dec. D-R6: both founders 13 Dec)
| # | Site rule today | Proposal |
|---|---|---|
| D-R1 | **R-VOCAB** refuses "retire", "issuance", "price"… in any served file, including generated engines. | Keep R-VOCAB for page text. Exempt only the generated `assets/qwatt-constancia.js` for the `protocol/statements.js` module (function names, the tags, the forbidden-field list), through one R-EXCEPTION entry with a reason. Page text keeps saying "constancia / record". |
| D-R2 | **R-SECRET** refuses any page that signs or posts. | One exception, for the retire page only: it may ask Freighter to sign the prepared XDR and post it to the testnet RPC. It never creates, reads or stores a key (Freighter holds it). |
| D-R3 | **CSP connect-src** allows Horizon testnet and two GitHub hosts. | Add `https://soroban-testnet.stellar.org` (the RPC for `simulateTransaction`, `sendTransaction`, `getTransaction`). |
| D-R6 | **R-SECRET** refuses any page that posts; D-R2 allows it only on the retire page. | One exception (**E7**) for `assets/pages/comprobar.js`: exactly one `fetch` POST to the testnet RPC, and the line itself must name `simulateTransaction` (a read). Turning it into `sendTransaction` fails the site rules. The page signs and sends nothing. |
| D-R4 | **R-WEIGHT** refuses bundled SDKs; scripts load only from the site (`script-src 'self'`). | No SDK. Freighter is reached through its extension messaging with a small reviewed file in `assets/` (no CDN), or the visitor signs with `stellar tx sign` and pastes the signed XDR (a fallback that needs no extension). |

## Not decided here
Which statements are published, when, and by which responsible accounts: that is the flows plan
(`docs/STATEMENTS.md` in qwatt-soroban, `scripts/flows.example.json`).
