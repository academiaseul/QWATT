# Soroban issuance prototype (prior work)

*Status: Stellar testnet only. Not on mainnet, not audited. Updated Sun 13 Dec 2026, the eve of Day 1 of Instaward #2.*

## What it is

A prototype of the issuance contract for Instaward #2, written in Rust with soroban-sdk 29.0.1, and
the scripts around it. It was built between 13 Nov and 13 Dec 2026, before Day 1 of Instaward #2
(Mon 14 Dec), and **not funded by any Instaward**. We disclose it here as prior work. Work from Day 1 on
is sprint work and is reported as such.

Dates here are Chile time (UTC−3). Git records commit times in UTC, so commits made on the evening of
13 Dec in Chile show 14 Dec in the repository; they are prior work.

The code is in `academiaseul/qwatt-soroban`, under the MIT license. It is made public at the start of
Instaward #2.

## What was built before Day 1

| When | What |
|---|---|
| 13 Nov | The contract, an independent JavaScript model, 62 conformance cases, 1,000 random sequences, property tests, mutation check, local-network spike, CI |
| 23–28 Nov | Setup ceremony scripts (unsigned XDR, each holder signs on their own machine); spike and ceremony on Stellar testnet, 28 Nov |
| 2–8 Dec | Statements v1 (canonical JSON, salted row commitments, Merkle root); draft Token Policy |
| 8 Dec | Relay as one account with two keys (2-of-2); spike and ceremony on testnet again, 8 Dec |
| 11 Dec | Retire flow and record check; flows A/B/C runner (offline); public statement checker; toolchain pinned (Wasm `1138c965…`) |
| 12–13 Dec | The twelve refusals runner (12/12 on the local network); `operate.mjs` for what follows the ceremony; rehearsal of the testnet event with stellar-cli (local) |
| 13 Dec, evening | Flows B and C added to the rehearsal (58/58); archive of the 28 Nov and 8 Dec testnet runs before the 16 Dec reset, with an offline checker; the Token Policy text for the founders' signature; README and status for the public repository |

## What it does

- **Two-key accrual.** `accrue` records verified energy for a site only when the relay account authorizes
  it. The setup ceremony gives that account exactly two signers, the proposer's and the verifier's keys,
  and requires both (check C5; we re-run and publish it after any relay rotation). Each accrual takes the exact next
  sequence number and a total that never goes down.
- **Retire in one call.** `retire` mints and burns the same amount in one transaction, through a
  Stellar Asset Contract whose admin is the contract. The balance is zero before and after, so there
  is never a token to transfer or trade.
- **Locked issuer.** After setup the classic issuer has master weight 0 and no signers. Only the
  contract can mint.
- **2-of-3 governance** for registering sites, pausing, freezing and rotating the relay.
- **No double counting.** Each site's retirements cover contiguous ranges that cannot overlap, and
  every statement hash is used once per deployment.
- **No upgrade path**, on purpose: an upgrade key could mint.

## How it was tested before Day 1 (all performed)

| Test | Result |
|---|---|
| Conformance cases (replay, overlap, overflow, unauthorized, frozen, …) | 62 cases, 214 steps: JS model, Rust native and compiled Wasm give byte-identical transcripts |
| Random sequences, model vs contract | 1,000 sequences, 30,000 steps, identical |
| Property tests (proptest) | 7 invariants, pass |
| Mutation check (10 planted bugs) | 10/10 caught, after adding 3 boundary cases the first run showed were missing |
| Spike and ceremony on Stellar testnet | pass, 28 Nov and 8 Dec 2026 (earlier Wasm builds; archived before the 16 Dec reset) |
| The twelve refusals, local network | 12/12 refused for the expected reason, 12 Dec |
| Rehearsal of the testnet event, local network | 58/58, 13 Dec |
| Archive of the testnet runs | 91 transactions, including all 59 cited transactions that reached a ledger (the others were refused before one); re-archived byte-identical, 13 Dec |
| CI on GitHub Actions | runs on pushes to `main` and on pull requests into `main`; it builds the pinned Wasm and checks its hash |

## Built in this repository (QWATT) before Day 1

The site and the services around the contract were also started before Day 1, also unfunded. Times are
Chile time, the time each pull request was merged.

| Merged | Pull request | What it holds |
|---|---|---|
| 26 Nov | #75 | Anchor format v2 (no marker payment) in `anchor/tx.js`; the plan for the stand-in drill and the kill tests (`docs/DRILLS.md`, a plan only) |
| 1 Dec | #77 | Account check: an anchoring account in format v2 needs no QWATT balance |
| 12 Dec | #79 | Relay accrual core and its local-network check |
| 12 Dec | #84 | Relay proposer and verifier services; event archive with ledger-continuity check (tested against a fake RPC only); reconciliation v3 page with its BROKEN demonstration |
| 12 Dec | #85 | Proof page (`comprobar.html`) and retire page (`constancia.html`, signed in Freighter), tested offline |
| 12 Dec, night | #86 | Proof page: a statement matched to the anchored batches behind its range |

None of these has run against a deployment of the contract on testnet: the real one does not exist
until the ceremony after the 16 Dec reset. Running them on it is sprint work.

## Not done before Day 1

- The ceremony on testnet with the pinned Wasm, after the 16 Dec reset.
- The anchoring account in format v2 for the new run: the setup script still writes a format v1 account.
- Everything above run on the real deployment: the relay live, the event archive running from the
  ceremony, a retirement signed in Freighter on the retire page, a statement matched on the proof page,
  the reconciliation of the real deployment, including the governance account (not checked yet).
- The stand-in drill and the kill tests (`docs/KEY-MANAGEMENT.md`, "Still open").
- The twelve refusals on testnet, stellar.toml for both assets, testnet terms for the contract.
- A security audit: named in the plan as a condition before mainnet, not done in this sprint. In week 4
  one person outside the team reproduces three proofs from public URLs and signs a note.
