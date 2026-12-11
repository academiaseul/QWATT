# Retire page and proof page: design proposal (Deliverable 2 and 3, SOW #2)

Status: **proposal, needs both founders' decision** (D-R1 to D-R4 below). Nothing here is built yet
beyond `api.statements` in `assets/qwatt-protocol.js` (branch `statements-browser`).

## What the SOW asks
- **Retire page (Week 2, Jay):** the site's responsible party signs `retire()` in Freighter. No page ever
  asks for a secret key.
- **Proof page (Week 3, Diego):** a pasted statement is hashed in the browser and matched on-chain.
- Each row owner can check their own row against the published statement (the per-apartment proof is
  the first thing cut if late).

## Proposal: the page never builds a transaction
1. The operator runs `node scripts/flows.mjs retire-xdr` (qwatt-soroban). It checks the site on chain,
   simulates `retire`, refuses unless the simulation returns the expected commitment, and writes the
   **unsigned** `retire.xdr` with a manifest. Both are published next to the statement.
2. The retire page loads `statement.json`, `retire.xdr` and the manifest. With `api.statements`
   (the repository's own code, no SDK) it recomputes the statement hash, the retire arguments and the
   expected commitment, and shows them in plain words: site, range in Wh, the disclaimer.
3. The visitor presses one button: Freighter shows the transaction and signs it. The page never sees a
   key. It submits the signed XDR to the testnet RPC with one JSON-RPC `sendTransaction` call and polls
   `getTransaction`.
4. The proof page (and the retire page after submission) reads `statement(statement_hash)` with one
   JSON-RPC `simulateTransaction` call and runs `checkRecord`: MATCH, NOT RETIRED or MISMATCH.

So the browser needs no Stellar SDK: hashing and checks come from `api.statements`; signing is
Freighter's; the RPC calls are two small JSON requests. The one hard part left is encoding the
`statement()` read call and decoding its result as XDR without the SDK; a small hand-written
encoder for exactly that call (one contract, one function, one 32-byte argument) is enough, and is
tested against the SDK in Node.

## Decisions needed (both founders)
| # | Site rule today | Proposal |
|---|---|---|
| D-R1 | **R-VOCAB** refuses "retire", "issuance", "price"… in any served file, including `assets/qwatt-protocol.js` (the generated engine). | Keep R-VOCAB for page text. Exempt only the generated engine file for the `protocol/statements.js` module (function names, the tags, the forbidden-field list), through one R-EXCEPTION entry with a reason. Page text keeps saying "constancia / record". |
| D-R2 | **R-SECRET** refuses any page that signs or posts. | One exception, for the retire page only: it may ask Freighter to sign the prepared XDR and post it to the testnet RPC. It never creates, reads or stores a key (Freighter holds it). |
| D-R3 | **CSP connect-src** allows Horizon testnet and two GitHub hosts. | Add `https://soroban-testnet.stellar.org` (the RPC for `simulateTransaction`, `sendTransaction`, `getTransaction`). |
| D-R4 | **R-WEIGHT** refuses bundled SDKs; scripts load only from the site (`script-src 'self'`). | No SDK. Freighter is reached through its extension messaging with a small reviewed file in `assets/` (no CDN), or the visitor signs with `stellar tx sign` and pastes the signed XDR (a fallback that needs no extension). |

## Not decided here
Which statements are published, when, and by which responsible accounts: that is the flows plan
(`docs/STATEMENTS.md` in qwatt-soroban, `scripts/flows.example.json`).
