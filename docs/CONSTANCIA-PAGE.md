# Constancia page (retire) and proof page (Deliverable 2 and 3, SOW #2)

Status (11 Dec 2026): **built on branch `statements-browser`** as `constancia.html`. D-R1 to D-R4 below
are approved by Jay; **Diego's review is pending**. Not merged, not deployed.

## What was built
| File | What it is |
|---|---|
| `constancia.html`, `assets/pages/constancia.{js,css}` | The page: 1 check, 2 sign in Freighter and send, 3 read the contract's record. Fully bilingual. |
| `protocol/statements.js` | Statements v1 in the browser (canonical JSON, hashes, rows, `checkStatement`, `retireArgs`, `checkRecord`). Same results as qwatt-soroban `statements/`. |
| `protocol/soroban-lite.js` | SDK-free reader: strkeys, the XDR subset for `retire` and `statement`, `inspectRetire` (the transaction makes exactly this one call from the responsible account, source-account auth only, nothing else), `checkSigned` (the signed envelope is the same transaction, signed by the responsible key only), the read-only `statement()` view and its result. |
| `assets/qwatt-constancia.js` | Generated bundle of the two (`node protocol/build-constancia.js`, 38.5 KB, budget 40 KB). Kept apart from `assets/qwatt-protocol.js` so `verificacion.html` stays under its 400 KB budget. |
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
- **Not tested:** a real Freighter signature and a real `sendTransaction` on testnet. The testnet RPC is
  not reachable from the build container; this needs a run on a founder's PC before the 16 Dec ceremony.

## What the SOW asks
- **Retire page (Week 2, Jay):** the site's responsible party signs `retire()` in Freighter. No page ever
  asks for a secret key.
- **Proof page (Week 3, Diego):** a pasted statement is hashed in the browser and matched on-chain.
- Each row owner can check their own row against the published statement (the per-apartment proof is
  the first thing cut if late).

## Design: the page never builds a transaction
1. The operator runs `node scripts/flows.mjs retire-xdr` (qwatt-soroban). It checks the site on chain,
   simulates `retire`, refuses unless the simulation returns the expected commitment, and writes the
   **unsigned** `retire.xdr` with a manifest. Both are published next to the statement.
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

## Decisions (approved by Jay 11 Dec; Diego to review)
| # | Site rule today | Proposal |
|---|---|---|
| D-R1 | **R-VOCAB** refuses "retire", "issuance", "price"… in any served file, including generated engines. | Keep R-VOCAB for page text. Exempt only the generated `assets/qwatt-constancia.js` for the `protocol/statements.js` module (function names, the tags, the forbidden-field list), through one R-EXCEPTION entry with a reason. Page text keeps saying "constancia / record". |
| D-R2 | **R-SECRET** refuses any page that signs or posts. | One exception, for the retire page only: it may ask Freighter to sign the prepared XDR and post it to the testnet RPC. It never creates, reads or stores a key (Freighter holds it). |
| D-R3 | **CSP connect-src** allows Horizon testnet and two GitHub hosts. | Add `https://soroban-testnet.stellar.org` (the RPC for `simulateTransaction`, `sendTransaction`, `getTransaction`). |
| D-R4 | **R-WEIGHT** refuses bundled SDKs; scripts load only from the site (`script-src 'self'`). | No SDK. Freighter is reached through its extension messaging with a small reviewed file in `assets/` (no CDN), or the visitor signs with `stellar tx sign` and pastes the signed XDR (a fallback that needs no extension). |

## Not decided here
Which statements are published, when, and by which responsible accounts: that is the flows plan
(`docs/STATEMENTS.md` in qwatt-soroban, `scripts/flows.example.json`).
