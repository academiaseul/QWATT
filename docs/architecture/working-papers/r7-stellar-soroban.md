# r7 — Stellar and Soroban platform facts for QWATT's on-chain design, and token-free alternatives

Verified 2026-12-30 (UTC). Read-only work: no repository file changed, no transaction sent to any network.

## 0. Method, evidence tags, access limits

- **[F:ID]** page or file fetched today (ID in the source register, section 14). **[L]** live read-only query run today against SDF's public *testnet* Horizon and RPC (generic endpoints only; no QWATT account or contract identifier was sent to any outside service). **[R]** file in the repositories or local build tree (path:line). **[I]** my inference. **[S]** search-result snippet only. **[M]** memory, not checked today (= TO VERIFY).
- `developers.stellar.org` and `horizon.stellar.org` are not reachable from this container. Stellar documentation was read from its source repository (`stellar/stellar-docs`, branch `main`, raw `.mdx`), not from the rendered site. **No live mainnet value was read**; mainnet figures come from SDF documents dated 2026-11-23 and 2026-12-03.
- GitHub release pages show day and month only; the year 2026 is inferred from the documented protocol timeline [I].
- Local evidence (not in the register): the two repositories; `~/.cargo/registry/src/*/soroban-env-host-29.0.1/src/fees.rs`; `soroban-env-common-29.0.1/env.json`; the built `qwatt_issuance.wasm`.
- SDF documentation is the platform vendor's own description. Where possible it was cross-checked against XDR definitions, stellar-core source and live testnet settings.
- "a2", "a3", "a4" and "a6" refer to the sibling findings files `a2-batch-anchor-relay.md`, `a3-live-ops-evidence.md`, `a4-design-history.md` and `a6-soroban-contract.md` in the same directory; their statements are reported, not re-verified here.

## 1. Versions and network status

| Item | Value | Evidence |
|---|---|---|
| Mainnet protocol | 30 ("Bell"), activated 2026-11-23 17:00 UTC at ledger 65,633,432 | [F:D1] lines 27-29; [F:F3] "Last updated: November 23, 2026". Not re-read live. |
| Testnet protocol | 30 since 2026-11-03 (ledger 5,540,313); live today: protocol 30, core 30.0.0, Horizon 30.0.1, RPC 30.0.1 | [F:D1] line 65; [L] |
| stellar-core | v30.0.0 is the latest release (16 Oct) | [F:X5] |
| stellar-cli | 30.1.0 latest release (15 Dec); `main` manifest says 30.1.0. SDF's Protocol 30 table lists 30.0.1 | [F:X5], [F:X4], [F:D1] |
| soroban-sdk (Rust) | 30.1.0 latest release (18 Dec); `main` manifest 30.1.0. Protocol 30 table lists SDK 30.0.0, host environment 30.0.1 | [F:X5], [F:X4], [F:D1] |
| JS SDK | v17.4.0 in the Protocol 30 table | [F:D1] |
| 2026 protocol upgrades on mainnet | P25 22 Jan, P26 6 May, P27 8 Jul, P28 16 Sep, P29 1 Oct, P30 23 Nov | [F:D1] |
| SDK support policy | "The two most recent soroban-sdk major releases are supported with critical security fixes" | [F:X4] README lines 11-15 |

QWATT pins [R]: `soroban-sdk = "=29.0.1"` (`qwatt-soroban/Cargo.toml`), stellar-cli 28.1.0 (`qwatt-soroban/.github/workflows/soroban-issuance.yml:19`), JS SDK 17.4.0 (`relay/package.json`, `scripts/package.json`) and 13.1.0 (`anchor/package.json`). SDK 29 is one major behind and inside the support window until a major 31 ships [I]. The Protocol 30 guide warns that "an older SDK may fail to decode Protocol 30 ledgers" (CAP-88 header change) [F:F3]; whether JS SDK 13.1.0 in the anchor component is affected is TO VERIFY (a3 reports anchoring runs on testnet after its Protocol 30 upgrade; which SDK version submitted them was not checked here).

## 2. Soroban storage: TTL, rent, archival, restoration

**Rules (in force).**
- Three storage types. Temporary entries are permanently deleted when TTL reaches 0. Persistent and Instance entries are archived and can be restored [F:D4] line 12.
- Lifetimes are counted in ledgers [F:D3 lifetimes:3-5]:

| Setting | Mainnet (read 2026-12-03, ledger 65,799,107) | Testnet |
|---|---|---|
| `min_temporary_ttl` | 17,280 (about 1 day) | 720 |
| `min_persistent_ttl` (new or restored Persistent/Instance) | 2,073,600 (about 120 days) | 120,960 (about 7 days) [L confirms] |
| `max_entry_ttl` | 3,110,400 (about 180 days) | 3,110,400 [L confirms] |

- "Validators can vote to change any of these values" [F:D3 as-of:1]. "Close time is a network setting, so day-based TTL constants are approximations, not wall-clock guarantees" [F:D6] line 851.
- Reading or writing does not extend a TTL; only an explicit extension does [F:D4] line 54. Any account can extend any entry with no authorization [F:D4] line 91.
- "Archived persistent entries can never be re-created. They must instead be restored" [F:D4] line 99. A transaction whose footprint holds an archived entry that is not in its restore list fails before the contract runs [F:D4] line 107. Since Protocol 23 restoration is automatic for entries in the restore list produced by simulation (CAP-66); the manual `RestoreFootprintOp` remains [F:D4] lines 52, 182. A restored entry gets only the minimum TTL, paid by the restoring transaction's fee payer [F:D4] line 204; [F:D7] line 30.
- Archived entries are moved from live state to a "Hot Archive" bucket list that validators keep and that is written to history archives: "evicted entries are not deleted from validators" (CAP-62, Final, P23) [F:P2 cap-0062:17, 43]. A further stage in which validators stop storing archived entries (CAP-57) is **Draft**, not in force [F:P1].
- A contract cannot list its own keys and no RPC method lists them; a keeper job needs an off-chain key inventory [F:D7] line 79. `stellar snapshot create --address` can copy a contract's entries from a history archive [F:D7] line 94.
- Extending an archived entry does nothing but still costs a fee [F:D7] line 497.

**Rent.** Host formula [R `soroban-env-host-29.0.1/src/fees.rs:397-415`]: `rent = ceil(entry_size × fee_per_rent_1KB × ledgers / (1024 × rent_rate_denominator))`, plus per extended entry a TTL-entry write fee. Live testnet: persistent denominator 1,215, temporary 2,430 [L]. The rate is at its floor on mainnet "as of December 2026" [F:D5] line 161. SDF worked examples at mainnet rates (ledger 65,799,107) [F:D6] lines 396, 431-433: fixed fee 1,271 stroops per extension; a 148-byte entry extended daily costs 0.1162863 XLM in its first year; instance plus code for a 2,361-byte Wasm costs 0.9409487 XLM per 30-day extension; a 57 KB Wasm about 19 XLM per 30 days.

Derived [I]: at the floor, persistent rent is about 0.00051 XLM per byte-year (about 0.52 XLM per KB-year) at 5-second ledgers; this reproduces the 148-byte example. A 300-byte record costs about 0.15 XLM per year, so 10,000 such records cost about 1,500 XLM per year while kept live. QWATT's 14,226-byte Wasm [R] would cost roughly 5 XLM per 30 days for instance plus code by linear scaling of the two SDF examples (range 4.7-5.7); TO VERIFY by simulation. XLM/fiat price was not looked up.

**Ten-year retention [I].** No Soroban entry can be paid for more than about 180 days ahead, so a decade means roughly 21-25 extension rounds per live entry, each dependent on a funded keeper, a complete key list and an unchanged fee regime. The alternative is to let records archive and restore on demand: the value stays committed in the ledger's archived state, but is not readable by a contract call until someone pays to restore it, and its long-term handling depends on CAP-57's outcome. Neither path is a retention guarantee. By contrast, classic ledger entries (including `manage_data` entries) "do not expire" and are paid for by a locked reserve [F:D20 prerequisites:153].

**Precedent.** A Protocol 23 bug archived 478 mainnet entries with outdated state; 394 never-restored entries were amended by validators at Protocol 24, which CAP-76 calls "a rare and unusual precedent for validators to make any changes to the on-chain state" [F:P2 cap-0076:28-32]; [F:F2].

**QWATT observations [R].** `contracts/qwatt-issuance/src/lib.rs:160-167` extends instance and persistent entries to `min(max_ttl, 30 days)` with a 29-day threshold. On mainnet a new entry starts at about 120 days, so this call does nothing until under 29 days remain and then holds entries at no more than 30 days [I]. SDF's 148-byte example behaves the same way: its fixed fees (0.0350796 XLM) equal 276 × 1,271 stroops, that is creation plus about 275 daily extensions in the first year [I]. On testnet the minimum is 7 days, so the same code extends at once to 30 days; the two networks age QWATT's records differently. The sibling contract finding (a6) reports that Statement records are never extended after creation and that no keeper, extend or restore tooling exists.

## 3. Contract events and data-access layers

- Events are part of transaction metadata and exist only for successful transactions [F:D8]. "Events are ephemeral: an RPC provider keeps a window of history that its operator sets, 120,960 ledgers (about 7 days) by default" [F:D8] line 188. Live testnet RPC: `ledgerRetentionWindow` 120,960, oldest ledger exactly 7 days old [L]. Diagnostic events are "not hashed" [F:D8] lines 61, 174. Events plus return value are limited to 16,384 bytes per transaction [F:D3].
- Commitment: the operation result of a successful contract call is `sha256(InvokeHostFunctionSuccessPreImage)`, whose preimage contains the return value and the contract events [F:X1 `Stellar-transaction.x`, `Stellar-ledger.x`]. Results are hashed into the ledger header (`txSetResultHash`) [F:X1]. History archives hold ledger headers, transaction sets and results, written once and never modified, but not transaction metadata [F:X2 history.md:68-71, 119]. Therefore [I]: an event list kept by anyone can later be checked against public archives, but the archives do not serve the events themselves.
- After the RPC window, SDF docs point to Galexie (exports full ledger metadata to a data lake; SDF hosts none; public lakes are listed from AWS Open Data and one other provider) [F:D9 ingest:278], [F:D12]; to RPC `getLedgers` backed by a data lake ("Currently only the getLedgers RPC method supports this feature") [F:D10]; and to Hubble on BigQuery (SDF public dataset, user pays queries, intraday batches) [F:D12]. "A gap is easier to avoid than to fill" [F:D9].
- Horizon: "nearing end-of-life and will eventually be deprecated in favor of Stellar RPC", no date given [F:D11 index:30]. SDF-hosted Horizon history has been limited to one year since 2024-08-01 and holds no smart-contract data [F:D11]. Mainnet RPC: "Third-party providers only" [F:D2] line 25.
- Audit-trail meaning [I]: an event proves that a given contract emitted given data in a successful transaction in a given ledger. It does not prove the data are true, and the network does not keep it queryable. Long-term availability is the publisher's job; integrity can be shown against result hashes.
- QWATT [R, sibling a2/a6]: reconcilers read Horizon plus a published event archive; the contract emits only `Accrued` and `Retired`. The Horizon dependency (`relay/history.js:14-25`) is on a component SDF describes as nearing end-of-life.

## 4. Upgradeability, admin patterns, multisig and Soroban authorization

- `update_current_contract_wasm` replaces a contract's code and keeps its address and storage; a version with no upgrade entry point "can never change its code again" when its executable is its own Wasm, and the call emits the SYSTEM event `executable_update` [F:D18] line 317; [F:D8].
- Since Protocol 28 (CAP-85, Final) a contract's executable can be a **reference** owned by another contract; repointing it "emits no `executable_update` event for the contracts that use it" [F:D18] lines 574-576. An immutability check must therefore confirm (a) the instance's executable is `Wasm(hash)`, not `ExternalRef`, and (b) the Wasm imports neither host function `l.6` (`update_current_contract_wasm`) nor `l.j` (`update_current_contract_executable_ref`) [R `env.json`; I].
- Observed on QWATT's build artifact [R]: `target/wasm32v1-none/release/qwatt_issuance.wasm`, 14,226 bytes, SHA-256 `1138c965…0b7fee`, 31 imports, none of `l.6`, `l.j`, `l.h`; exports are exactly the 11 expected functions. `scripts/check-interface.mjs:17-18` tests export names only (regex includes `upgrade`); it does not test imports or the executable type. That the deployed instance uses this hash as a `Wasm` executable is TO VERIFY.
- Admin patterns: an admin is an `Address` checked with `require_auth`; it can be a classic account or a contract account with custom `__check_auth` [F:D13]. Timelock, role and upgrade modules exist in OpenZeppelin's Stellar library (v0.8.0, built on soroban-sdk 30.0.0; its README calls it "experimental software") [F:X6]. SEP-49 (upgradeable contracts) is Draft [F:P4].
- Classic multisig: weighted signers, low/medium/high thresholds, at most 20 signers; changing signers or thresholds needs the high threshold; `manage_data` and contract invocation need medium [F:X1], [F:D14], [F:D15].
- Interaction: "When a Stellar account signs an authorization entry, the weights of its signatures must reach the account's medium threshold. Only Ed25519 signers count there" [F:D14] line 8. Address credentials carry a nonce and an expiration ledger and are not tied to one transaction [F:D13] lines 160-161. The contract sees only an address: how many people approved is not in contract state or events, and the account can change its own thresholds without the contract noticing [I]. QWATT's 2-of-3 and 2-of-2 properties (a6, a2) must be evidenced from the classic accounts' signer history, not from the contract.

## 5. Classic anchoring primitives and limits

- Memo: text up to 28 bytes, id (uint64), hash or return (32 bytes) [F:X1], [F:D15]. "A transaction that calls, uploads, or deploys a contract can't have a memo" [F:D15] line 45.
- `manage_data`: name up to 64 bytes, value up to 64 bytes, medium threshold [F:X1], [F:D15]. Each entry is a subentry: 0.5 XLM reserve, at most 1,000 subentries per account [F:D16]. Up to 100 operations per transaction [F:X1].
- QWATT [R `anchor/tx.js:31-32, 98-101`]: two entries (`qwatt.anchor.sha256`, `qwatt.cumulative_mwh`) plus memo text `QW#<seq>`; the digest is stored as 64 hex characters. Entries are overwritten each batch (a2), so the per-batch record lives only in transaction history [I].
- Conventions: SEP-18 (Active, v0.3.0, 2020-06-30) reserves `app.{domain}` for application data-entry keys; QWATT's key names are outside it [F:P5], [R]. SEP-15 (Draft, 2018) puts the SHA-256 of a JSON attachment in a hash memo [F:P5]. **No SEP dedicated to timestamp anchoring or attestation appears in the SEP index** [F:P4].

## 6. Close time, finality, fees, limits, timestamp trust

- Target close time 5,000 ms on both networks, a votable setting [F:D3], [L]; observed 5 s on testnet [L]. SDF's roadmap page lists a 2.5-second aim (an intention, not in force) [F:F4].
- Consensus: SCP "prioritizes fault tolerance and safety over liveness… blocks can sometimes get stuck" [F:D17] line 21. That closed ledgers are not reorganised is the SCP design property [M]; no fetched page states it in those words.
- Fees: minimum inclusion fee 100 stroops per operation [L], [F:D5]. A Soroban transaction has exactly one operation and pays resource fee plus inclusion fee [F:D5]. SLP-0007 (2026-10-22) halved resource fee rates except rent [F:D1], [F:P3]. QWATT's anchor uses a fixed 1,000 stroops per operation and time bounds of at most 60 minutes [R `anchor/tx.js:35-47, 90, 94`]; under surge pricing a fixed fee can delay inclusion past the time bounds [I].
- Soroban limits (mainnet 2026-12-03 = testnet live): per transaction 400M instructions, 200 disk-read and 200 write entries, 132,096 write bytes, 132,096-byte transaction; entry 64 KiB, key 250 bytes, Wasm 128 KiB; 2,000 Soroban transactions per ledger [F:D3], [L].
- **Timestamp trust.** Ledger close time: "Its accuracy depends on the system clock of the validator proposing the block… SCP may confirm a close time that lags a few seconds behind or up to 60 seconds ahead" [F:D16 ledgers:87]. stellar-core enforces only `closeTime > previous` and `closeTime ≤ local clock + 60 s` (`MAX_TIME_SLIP_SECONDS`) [F:X2 Herder.h:64, HerderSCPDriver.cpp:275-292]. From Protocol 30 whole-second close times can repeat across consecutive ledgers; contracts read whole seconds [F:D16 ledgers:89], [F:F3].
- What an anchor proves [I]: the hash was submitted no later than ledger N, whose close time the validator quorum accepted within the tolerance above. It does not prove when the underlying meter reading was taken or that it is correct, and it is not a time-stamp issued by a provider accredited under any law.

## 7. Network-level powers relevant to "immutability" wording

- Validators can freeze account, trustline, contract-data and contract-code entries by a settings vote (CAP-77, Final, P26) [F:P2]. SLP-0008 froze one account on mainnet on 2026-11-02 (ledger 65,273,932), reversibly by a later vote [F:D1], [F:P3]; SLP-0006 ("Freeze YieldBlox Exploit Stellar Accounts") is also listed as Final [F:P3].
- Validators amended archived state once (CAP-76, section 2) and may vote an empty transaction set for a ledger (CAP-83, Final, P28) [F:P2].
- SDF's example full-validator configuration lists 10 high-quality organisations with 30 validators [F:X3].
- Consequence [I]: accurate wording is "tamper-evident under the Stellar validator quorum", not "immutable" or "cannot be altered".

## 8. Testnet policy, history archives, running a watcher or node

- Testnet resets "typically happen 2-4 times per year… announced at least two weeks in advance". "There are no more resets scheduled for 2026. Scheduled reset dates have not yet been announced for 2027." [F:D2] lines 60-62. A reset removes all data; testnet is not for "long-term storage" and has no availability guarantee [F:D2] lines 119-120.
- Live: the oldest testnet ledger served closed 2025-12-17, so the last reset was about a year ago [L, I]. All QWATT evidence since its genesis ledger 4,277,175 [R `deployment.json:7`] is on a network that will be wiped on a date not yet announced. Evidence should be exported (envelopes, results, metadata, ledger headers) before then [I].
- History archives: checkpoints every 64 ledgers; readable by any program over HTTP without the peer protocol [F:X2]. `stellar-archivist` offers `scan`, `mirror`, `repair` and a content check `--verify` [F:D20].
- Options for independent verification: (a) mirror or verify the archive range that contains one's transactions; (b) run Stellar RPC (7-day default window) or Galexie with captive core as a non-validating node [F:D20]; (c) run a validator: 8 vCPU, 16 GB RAM, 100 GB NVMe per node (figures "verified… April 2024") [F:D20 prerequisites:25-29]. Tier 1 status needs three full validators with public archives [F:D20].

## 9. Mainnet considerations and SDF audit programmes

- Differences from testnet that change behaviour: 120-day minimum persistent TTL (7 days on testnet), real rent and reserves, no SDF-hosted RPC, one-year SDF Horizon history [F:D3], [F:D2], [F:D11].
- Six protocol upgrades in 2026 imply recurring SDK, CLI and infrastructure updates before each vote [F:D1], [F:F3].
- Published platform audits cover stellar-core v20.0.0, v23.0.0, v24.0.0, v25.0.0 and soroban-sdk v25.1.0; "A version that isn't listed here hasn't been audited, or its report hasn't been published" [F:D21]. The SDK report file names carry the date 2027-03-07, which is after today: TO VERIFY.
- Build provenance: SEP-55 (Draft; GitHub attestations) and SEP-58 (Draft; reproducible-build vocabulary) [F:P5].
- Soroban Security Audit Bank: see block B10.

## 10. Framework blocks (fixed format)

None of the frameworks in B1-B13 is a law or regulation. "Enacted" below means "in force on the network or published as a final standard".

**B1. Stellar network and protocol (SCP, Protocol 30)**
- Purpose: public ledger with classic operations and Soroban contracts, agreed by federated Byzantine agreement.
- Geographic applicability: none; global technical network.
- Current status and version: Protocol 30 on mainnet since 2026-11-23 [F:D1].
- Mandatory or voluntary: voluntary technology choice; network rules bind anyone who transacts.
- Applies to QWATT directly?: yes, as a technical dependency (testnet only today).
- Requires an accredited/authorized organization?: no.
- Creates market-recognized environmental attributes?: no.
- Technical requirements QWATT should implement: track protocol votes; read settings at run time; do not depend on one API provider; export testnet evidence.
- Enacted vs proposed: Final/Implemented CAPs activated by validator vote are in force (CAP-62/66/67 P23, CAP-76 P24, CAP-77/78 P26, CAP-71 P27, CAP-83/85 P28, CAP-84/87/88 P30). CAP-57 is Draft. Roadmap items are intentions.

**B2. Soroban state archival and rent (CAP-46-12, CAP-62, CAP-66, CAP-78)**
- Purpose: bound live contract state by charging rent and archiving unpaid entries.
- Geographic applicability: none.
- Current status and version: in force; settings as in section 2 (mainnet read 2026-12-03).
- Mandatory or voluntary: unavoidable for any Soroban contract.
- Applies to QWATT directly?: yes, to every entry of the prototype contract.
- Requires an accredited/authorized organization?: no; anyone can extend or restore.
- Creates market-recognized environmental attributes?: no.
- Technical requirements: keeper job with key inventory; restore-then-extend handling; targets derived from `max_ttl()`; rent budget; tests under mainnet TTL settings.
- Enacted vs proposed: CAP-62/66/78 Final; CAP-57 Draft.

**B3. Stellar Asset Contract (SAC, CAP-46-6)**
- Purpose: built-in contract exposing a classic asset to contracts through the SEP-41 interface [F:D19].
- Geographic applicability: none.
- Current status and version: CAP-46-6 Final, Protocol 20; `trust` function added in Protocol 26 (CAP-73) [F:P1], [F:D19].
- Mandatory or voluntary: voluntary.
- Applies to QWATT directly?: only if a classic asset is used from a contract. Anyone can deploy the SAC of any asset, so its existence says nothing about the issuer [F:D19].
- Requires an accredited/authorized organization?: no; the issuer is the initial admin.
- Creates market-recognized environmental attributes?: no.
- Technical requirements: none unless a token is wanted; contract-held balances are contract-data entries subject to TTL [F:D19].
- Enacted vs proposed: in force.

**B4. SEP-1 (stellar.toml)**
- Purpose: domain-hosted file declaring an organisation's accounts, assets and validators.
- Geographic applicability: none.
- Current status and version: Active, v2.7.0, updated 2025-01-16 [F:P5].
- Mandatory or voluntary: voluntary convention; required for Tier 1 validators.
- Applies to QWATT directly?: yes, QWATT publishes one.
- Requires an accredited/authorized organization?: no; proves domain control only.
- Creates market-recognized environmental attributes?: no.
- Technical requirements: correct `VERSION`, complete `ACCOUNTS`, CORS header, under 100 KB. QWATT's file states `VERSION = "2.8.0"` [R `.well-known/stellar.toml:5`], while the SEP text fetched today is 2.7.0; its `ACCOUNTS` list (line 11) names only the asset issuer and distributor, not the anchoring, relay or governance accounts; a2 reports further stale entries.
- Enacted vs proposed: published Active SEP.

**B5. SEP-10 (web authentication); SEP-45 for contract accounts**
- Purpose: prove control of a Stellar account to a web service by signing a challenge transaction.
- Geographic applicability: none.
- Current status and version: SEP-10 Active v3.4.1 (2024-03-20); SEP-45 Draft v0.1.1 (2025-12-16) [F:P5].
- Mandatory or voluntary: voluntary.
- Applies to QWATT directly?: no; only if QWATT authenticates outside users by Stellar key.
- Requires an accredited/authorized organization?: no.
- Creates market-recognized environmental attributes?: no.
- Technical requirements: none now.
- Enacted vs proposed: SEP-10 published Active; SEP-45 Draft.

**B6. SEP-23 (strkeys)**
- Purpose: text encoding of account, contract, muxed and signer keys.
- Geographic applicability: none.
- Current status and version: Active v1.4.0, updated 2026-09-18 [F:P5]; Protocol 30 adds a muxed contract address type [F:F3].
- Mandatory or voluntary: de facto required by all SDKs.
- Applies to QWATT directly?: yes, wherever addresses are parsed or published.
- Requires an accredited/authorized organization?: no.
- Creates market-recognized environmental attributes?: no.
- Technical requirements: validate addresses with SDK functions, by expected type.
- Enacted vs proposed: published Active.

**B7. SEP-41 (Soroban token interface)**
- Purpose: common interface and events for fungible tokens.
- Geographic applicability: none.
- Current status and version: **Draft**, v0.5.2, updated 2026-08-24 [F:P5], although the SAC implements it [F:D19].
- Mandatory or voluntary: voluntary.
- Applies to QWATT directly?: no. QWATT's contract deliberately has no transfer or approve functions [R `scripts/check-interface.mjs:18`]; it is not a SEP-41 token.
- Requires an accredited/authorized organization?: no.
- Creates market-recognized environmental attributes?: no.
- Technical requirements: none unless a transferable unit is designed; QWATT's own architecture document places sale, transfer and trading out of scope (a4).
- Enacted vs proposed: Draft.

**B8. SEP-18 (data-entry namespaces) and SEP-15 (attachment convention)**
- Purpose: naming of `manage_data` keys; hashing an off-chain attachment into a memo.
- Geographic applicability: none.
- Current status and version: SEP-18 Active v0.3.0 (2020-06-30); SEP-15 Draft (created 2018-08-03) [F:P5].
- Mandatory or voluntary: voluntary; not enforced by the network.
- Applies to QWATT directly?: SEP-18 is relevant to the anchor keys; QWATT does not follow it.
- Requires an accredited/authorized organization?: no.
- Creates market-recognized environmental attributes?: no.
- Technical requirements: optional key renaming in a future anchor format; document the format publicly either way.
- Enacted vs proposed: SEP-18 Active; SEP-15 Draft.

**B9. Contract metadata and provenance SEPs (SEP-46, SEP-48, SEP-55, SEP-58; also SEP-49, SEP-53, SEP-54)**
- Purpose: contract metadata section (46), interface specification (48), build attestation (55), reproducible-build vocabulary (58), upgradeable contracts (49), message signing with Stellar keys (53), ledger-metadata storage format (54).
- Geographic applicability: none.
- Current status and version: SEP-46 Active v1.0.0; SEP-48 Active v1.1.0; SEP-53 Final v1.0.0 (2026-06-18); SEP-54 Active v0.2.0; SEP-49, SEP-55 (v0.4.1), SEP-58 (v0.6.0, 2026-07-15) Draft [F:P4], [F:P5].
- Mandatory or voluntary: voluntary.
- Applies to QWATT directly?: useful, not required.
- Requires an accredited/authorized organization?: no.
- Creates market-recognized environmental attributes?: no.
- Technical requirements: publish source reference and build inputs so that a third party can reproduce the Wasm hash.
- Enacted vs proposed: 46/48/53/54 published; 49/55/58 Draft.

**B10. SDF Soroban Security Audit Bank**
- Purpose: SDF-funded third-party audits "for eligible projects funded through the Stellar Community Fund" [F:F1].
- Geographic applicability: none stated on the page.
- Current status and version: programme page live today; undated. Official rules are on a separate handbook site, not opened [S:F6].
- Mandatory or voluntary: voluntary; SDF may change or cancel it [S:F6].
- Applies to QWATT directly?: unknown. Eligibility names SCF-funded "financial protocols, high-dependency data services, or high-traction dApps" [F:F1]. Whether QWATT's funding qualifies is TO VERIFY.
- Requires an accredited/authorized organization?: audits are done by SDF-pre-approved firms (Certora, Halborn, Oak Security, OtterSec, Runtime Verification, Spearbit + Cantina, Veridise, Zellic) [F:F1]. This is vendor selection, not accreditation.
- Creates market-recognized environmental attributes?: no.
- Technical requirements: readiness review with threat model; 5% co-payment refundable when critical, high and medium findings are fixed within 20 business days; expect several weeks of matching and scheduling plus 2-8 weeks of audit [F:F1].
- Enacted vs proposed: programme terms, not a standard. An audit reviews code; it does not validate energy data or claims.

**B11. RFC 3161 Time-Stamp Protocol (updated by RFC 5816)**
- Purpose: a Time-Stamping Authority signs a token binding a hash to a time.
- Geographic applicability: none in the RFC; legal effect is jurisdiction-specific.
- Current status and version: IETF Proposed Standard, August 2001, updated by RFC 5816 [S:T7]. Text not fetched.
- Mandatory or voluntary: voluntary.
- Applies to QWATT directly?: no obligation; a candidate addition.
- Requires an accredited/authorized organization?: the RFC does not; legal recognition may. A snippet of Chile's Ley 19.799 says an electronic document's date is not proven unless it carries "un fechado electrónico otorgado por un prestador acreditado" [S:T11]. Article, current text and accredited providers are TO VERIFY.
- Creates market-recognized environmental attributes?: no.
- Technical requirements: one request per batch; store the token with the batch; keep the authority's certificate chain; plan renewal before certificates or algorithms expire [M].
- Enacted vs proposed: published standard. Ley 19.799 is enacted law, but read here only as a snippet.

**B12. OpenTimestamps**
- Purpose: prove a hash existed before a Bitcoin block, via public calendar servers that aggregate many hashes into one transaction [F:T1].
- Geographic applicability: none.
- Current status and version: open-source client and calendar server; README states confirmation takes "a few hours" and verification needs a local Bitcoin node (pruned is enough) [F:T1]. Latest release and maintenance status TO VERIFY.
- Mandatory or voluntary: voluntary.
- Applies to QWATT directly?: no obligation; a candidate addition.
- Requires an accredited/authorized organization?: no.
- Creates market-recognized environmental attributes?: no.
- Technical requirements: stamp each batch digest, upgrade and store the proof file with the batch.
- Enacted vs proposed: community protocol, not a formal standard; no legal status established here.

**B13. Transparency logs (Certificate Transparency RFC 6962/9162, Trillian, Tessera, Sigstore Rekor, C2SP tlog specifications, IETF SCITT)**
- Purpose: append-only Merkle logs with inclusion and consistency proofs; witnesses cosign checkpoints so that the operator cannot show different histories to different parties [F:T6].
- Geographic applicability: none.
- Current status and version: RFC 9162 (CT v2.0) Experimental, December 2021, obsoletes RFC 6962 [S:T8]. Trillian "is in maintenance mode… any new log operators first try Tessera" [F:T2]. Tessera is "considered production ready since the Beta release" (the link points to release tag v0.2.0) [F:T3]. Rekor v1 in maintenance mode [F:T4]; Rekor v2 general availability 2025-10-10 [S:T10]. SCITT architecture RFC 9943, June 2026, standards track [S:T9].
- Mandatory or voluntary: voluntary.
- Applies to QWATT directly?: no obligation; a candidate design for the batch and event archives.
- Requires an accredited/authorized organization?: no; value depends on independent witnesses or monitors.
- Creates market-recognized environmental attributes?: no.
- Technical requirements: signed checkpoints, public tiles, at least one independent witness; an external time source, since a log's own clock "is not externally verifiable or immutable" [F:T5].
- Enacted vs proposed: RFC 9162 Experimental; C2SP documents are community specifications; RFC 9943 seen as a snippet only.

## 11. Alternatives compared: does a smart contract add measurable value?

| Option | What a verifier gets | Trust assumption | Running burden |
|---|---|---|---|
| RFC 3161 token | Authority's signature: hash H existed at time T | One authority's key, clock and policy | One request per batch; token storage; certificate renewal [M] |
| OpenTimestamps | H committed in a Bitcoin block | Bitcoin proof-of-work chain; calendars for availability | Stamp, later upgrade; Bitcoin node to verify [F:T1] |
| Transparency log | H is in an append-only log; rewriting is detectable | Witnesses and monitors exist and are independent | Operate a log, recruit witnesses |
| Stellar classic anchor (QWATT today) | H was in a transaction in ledger N at close time T | Stellar validator quorum; archive availability | Funded account; history export; no rent, no expiry |
| Soroban contract | As above, plus rules enforced at write time and queryable state | As above, plus contract code, admin keys, keeper | Rent, 180-day TTL cycle, key inventory, SDK and protocol updates, audit |

Assessment [I]. For the claim "this batch existed, unchanged, by time T", each of the first four options is sufficient under its own trust assumption and none needs a token design. A contract adds something only where a rule must be enforced on shared state at write time and cannot be re-derived afterwards by a verifier: for example refusing a second retirement of the same quantity, or separating who may accrue from who may configure. a2 reports that QWATT's reconcilers already reach a verdict from anchors plus published batches. Tests the team can apply: (1) list each contract rule and ask whether an independent reconciler detects its violation from public data alone; (2) compare annual cost (section 2) and added failure modes (archival, missing keys, upgrade churn) with the classic anchor; (3) ask which external party needs to read contract state rather than a published file. If no rule fails test 1, the contract is a redundant second record rather than a control. The options also combine: an RFC 3161 token or OpenTimestamps proof over the same batch digest gives a time reference that does not depend on Stellar.

## 12. Implications for QWATT

**What to implement**
1. Treat on-chain data as commitments, not storage: keep and publish full batches, transaction envelopes, results, metadata and events in an archive QWATT controls, and show how each item is checked against ledger hashes (sections 3, 8).
2. Before any testnet reset or mainnet step: export all testnet evidence; add a keeper job with a key inventory, restore handling and a rent budget; test with mainnet TTL settings (sections 2, 8).
3. Remove single-provider dependence: plan the move from Horizon to RPC plus an archive source; document a second endpoint (section 3).
4. Extend the immutability check to Wasm imports and executable type, and publish the Wasm hash with reproducible-build inputs (section 4, B9).
5. Correct `stellar.toml` (`VERSION`, account list, description) (B4).
6. Upgrade to soroban-sdk and stellar-cli 30.x and JS SDK 17.x everywhere, with a routine for each protocol vote (section 1).
7. Consider a second, Stellar-independent time reference per batch (B11 or B12).

**What QWATT must not claim**
- "Immutable", "permanent" or "stored on-chain for 10 years" for Soroban data or testnet records (sections 2, 7, 8).
- That events are permanently available from the network (section 3).
- That a ledger close time is a certified or legally recognized time-stamp, or the time of measurement (section 6).
- That an on-chain record or SEP conformance is an energy attribute certificate or implies any recognition (all blocks: no).
- That the contract enforces 2-of-3 or 2-of-2 approval; the classic accounts do, and can be reconfigured (section 4).
- That the core or SDK version in use is covered by a published audit, or that QWATT's contract has been audited (section 9; QWATT's own README says "Not audited").

**What needs an external party**
- A security audit firm (through the Audit Bank if eligible, otherwise paid) before mainnet.
- An infrastructure provider for mainnet RPC and archive data, or own nodes.
- Independent witnesses or verifiers that hold copies of the evidence.
- Chilean counsel on the evidentiary status of time-stamps (Ley 19.799) and on what may be said about them.
- SDF for programme eligibility and testnet reset dates.

## 13. TO VERIFY

1. Live mainnet protocol, settings and whether eviction is active. Settled by `stellar network settings` against a mainnet RPC (team, with network access).
2. Year of GitHub release dates; exact commit dates of the docs files read. Settled on github.com (anyone).
3. Rent for QWATT's real Wasm and entries on mainnet rates; size of a Statement entry. Settled by simulation or `stellar contract extend` dry runs (team).
4. Whether the deployed contract instance's executable is `Wasm(1138c965…)`. Settled by a read-only ledger-entry lookup (team).
5. Whether archived QWATT statements are returned by RPC reads or simulation without a paying transaction. Settled by testing an entry older than its TTL on testnet (team).
6. Whether JS SDK 13.1.0 in the anchor component is safe under Protocol 30. Settled by the component's tests against testnet (team) or the SDK changelog.
7. Audit Bank eligibility of QWATT's funding, and the official rules. Settled by SDF / the SCF handbook page.
8. Horizon end-of-life date; retention of third-party Horizon providers. Settled by SDF announcements or providers.
9. 2027 testnet reset dates. Settled by the Stellar Dashboard or SDF developer channels.
10. Future close-time target and CAP-57 timeline. Settled by stellar-protocol discussions (SDF core team).
11. The 2027-dated file names of the soroban-sdk audit reports. Settled by opening the reports (SDF docs maintainers).
12. RFC 3161/5816, RFC 9162, RFC 9943 texts and status; OpenTimestamps maintenance status. Settled by fetching rfc-editor.org and the project site.
13. Ley 19.799: article, current wording, list of accredited time-stamping providers and accrediting body. Settled by the BCN consolidated text and Chilean counsel.
14. SCP finality wording suitable for quotation. Settled by the SCP paper or SDF documentation.
15. Whether replaying history regenerates transaction metadata byte-for-byte for old ledgers (so that lost events can be rebuilt). Settled by a Galexie or captive-core backfill test (team or an infrastructure provider).

## 14. Source register

Abbreviations for URL prefixes, each followed by the listed paths, all fetched: DOCS = `https://raw.githubusercontent.com/stellar/stellar-docs/main/` ; PROTO = `https://raw.githubusercontent.com/stellar/stellar-protocol/master/` ; RAW = `https://raw.githubusercontent.com/`. For raw repository files the "version date" is the branch head on the day of fetch unless the file states a date.

| ID | Title | Publisher | URL | Publication/version date | Date verified | Retrieval status |
|---|---|---|---|---|---|---|
| D1 | Software versions and protocol timeline | SDF (stellar-docs source) | DOCS`docs/networks/software-versions.mdx` | Covers Protocol 30, 2026-11-23 | 2026-12-30 | FETCHED |
| D2 | Networks (endpoints, testnet reset policy) | SDF | DOCS`docs/networks/index.mdx` | branch head; states "no more resets scheduled for 2026" | 2026-12-30 | FETCHED |
| D3 | Network settings snippets; resource limits and fees | SDF | DOCS`snippets/network-settings/as-of.mdx`, `lifetimes.mdx`, `transaction-limits.mdx`, `ledger-limits.mdx`, `sizes.mdx`; DOCS`docs/networks/resource-limits-fees.mdx` | Mainnet read 2026-12-03; testnet 2026-11-13 | 2026-12-30 | FETCHED |
| D4 | State archival | SDF | DOCS`docs/learn/fundamentals/contract-development/storage/state-archival.mdx` | branch head | 2026-12-30 | FETCHED |
| D5 | Fees, resource limits and metering | SDF | DOCS`docs/learn/fundamentals/fees-resource-limits-metering.mdx` | branch head; "as of December 2026" | 2026-12-30 | FETCHED |
| D6 | Storage strategies guide | SDF | DOCS`docs/build/guides/storage/storage-strategies.mdx` | rates at ledger 65,799,107 | 2026-12-30 | FETCHED |
| D7 | Keep your contract's data alive | SDF | DOCS`docs/build/guides/archival/keep-data-alive.mdx` | branch head | 2026-12-30 | FETCHED |
| D8 | Events (data structures) | SDF | DOCS`docs/learn/fundamentals/stellar-data-structures/events.mdx` | branch head | 2026-12-30 | FETCHED |
| D9 | getEvents method; event ingestion guide | SDF | DOCS`docs/data/apis/rpc/api-reference/methods/getEvents.mdx`; DOCS`docs/build/guides/events/ingest.mdx` | branch head | 2026-12-30 | FETCHED |
| D10 | Stellar RPC overview, providers, data-lake integration | SDF | DOCS`docs/data/apis/rpc/index.mdx`, `docs/data/apis/rpc/providers.mdx`, `docs/data/apis/rpc/admin-guide/data-lake-integration.mdx` | branch head | 2026-12-30 | FETCHED |
| D11 | Data APIs index; Horizon index and providers; data overview | SDF | DOCS`docs/data/apis/index.mdx`, `docs/data/apis/horizon/index.mdx`, `docs/data/apis/horizon/providers.mdx`, `docs/data/index.mdx` | branch head | 2026-12-30 | FETCHED |
| D12 | Galexie, Galexie providers, Hubble | SDF | DOCS`docs/data/indexers/build-your-own/galexie/index.mdx`, `.../galexie/providers.mdx`, `docs/data/analytics/hubble/index.mdx` | branch head | 2026-12-30 | FETCHED |
| D13 | Authorization | SDF | DOCS`docs/learn/fundamentals/contract-development/authorization.mdx` | branch head | 2026-12-30 | FETCHED |
| D14 | Signatures and multisig | SDF | DOCS`docs/learn/fundamentals/transactions/signatures-multisig.mdx` | branch head | 2026-12-30 | FETCHED |
| D15 | Operations and transactions; list of operations | SDF | DOCS`docs/learn/fundamentals/transactions/operations-and-transactions.mdx`, `list-of-operations.mdx` | branch head | 2026-12-30 | FETCHED |
| D16 | Accounts; ledgers | SDF | DOCS`docs/learn/fundamentals/stellar-data-structures/accounts.mdx`, `ledgers.mdx` | branch head | 2026-12-30 | FETCHED |
| D17 | Stellar Consensus Protocol | SDF | DOCS`docs/learn/fundamentals/stellar-consensus-protocol.mdx` | branch head | 2026-12-30 | FETCHED |
| D18 | Upgrading contracts | SDF | DOCS`docs/build/guides/conventions/upgrading-contracts.mdx` | branch head | 2026-12-30 | FETCHED |
| D19 | Stellar Asset Contract | SDF | DOCS`docs/tokens/stellar-asset-contract.mdx` | branch head | 2026-12-30 | FETCHED |
| D20 | Validators: overview, Tier 1, prerequisites, history archives | SDF | DOCS`docs/validators/index.mdx`, `tier-1-orgs.mdx`, `admin-guide/prerequisites.mdx`, `admin-guide/publishing-history-archives.mdx` | hardware "verified April 2024"; costs reviewed May 2026 | 2026-12-30 | FETCHED |
| D21 | Audits of network software | SDF | DOCS`docs/networks/audits/index.mdx`, `soroban-sdk.mdx`, `stellar-core.mdx` | branch head | 2026-12-30 | FETCHED |
| P1 | CAP index and statuses | stellar-protocol | PROTO`core/README.md` | branch head | 2026-12-30 | FETCHED |
| P2 | CAP-0062, 0066, 0071, 0076, 0077, 0078, 0083, 0085, 0088 | stellar-protocol | PROTO`core/cap-0062.md` (same pattern for the others) | CAP-71 created 2025-09-10; CAP-78 2025-12-16; CAP-88 2026-08-21; others TO VERIFY | 2026-12-30 | FETCHED |
| P3 | Network settings proposals index; SLP-0007; SLP-0008 | stellar-protocol | PROTO`limits/README.md`, `limits/slp-0007.md`, `limits/slp-0008.md` | SLP-0007 created 2026-10-06; SLP-0008 2026-11-02 | 2026-12-30 | FETCHED |
| P4 | SEP index and statuses | stellar-protocol | PROTO`ecosystem/README.md` | branch head | 2026-12-30 | FETCHED |
| P5 | SEP-0001, 0010, 0015, 0018, 0020, 0023, 0041, 0045, 0046, 0048, 0049, 0053, 0054, 0055, 0058 | stellar-protocol | PROTO`ecosystem/sep-0001.md` (same pattern for the others) | versions and dates as quoted in section 10 | 2026-12-30 | FETCHED |
| X1 | Stellar XDR definitions | SDF (stellar-xdr) | RAW`stellar/stellar-xdr/curr/Stellar-transaction.x`, `Stellar-ledger.x`, `Stellar-ledger-entries.x`, `Stellar-contract-config-setting.x` | branch `curr` head | 2026-12-30 | FETCHED |
| X2 | stellar-core source and history documentation | SDF (stellar-core) | RAW`stellar/stellar-core/master/src/herder/Herder.h`, `src/herder/HerderSCPDriver.cpp`, `docs/history.md` | branch head | 2026-12-30 | FETCHED |
| X3 | Example full-validator configuration | SDF (stellar/packages) | RAW`stellar/packages/master/docs/examples/pubnet-validator-full/stellar-core.cfg` | branch head | 2026-12-30 | FETCHED |
| X4 | rs-soroban-sdk manifest and README; stellar-cli manifest | SDF | RAW`stellar/rs-soroban-sdk/main/Cargo.toml`, `README.md`; RAW`stellar/stellar-cli/main/Cargo.toml` | version 30.1.0 in both manifests | 2026-12-30 | FETCHED |
| X5 | Release lists: stellar-core, stellar-cli, rs-soroban-sdk | GitHub / SDF | https://github.com/stellar/stellar-core/releases ; https://github.com/stellar/stellar-cli/releases ; https://github.com/stellar/rs-soroban-sdk/releases | day and month shown; year TO VERIFY | 2026-12-30 | FETCHED |
| X6 | OpenZeppelin Stellar Soroban Contracts (README, manifest, upgradeable and timelock modules) | OpenZeppelin | RAW`OpenZeppelin/stellar-contracts/main/README.md`, `Cargo.toml`, `packages/contract-utils/src/upgradeable/mod.rs`, `packages/governance/src/timelock/mod.rs` | workspace version 0.8.0 | 2026-12-30 | FETCHED |
| N1 | Horizon testnet root and oldest ledgers (live read) | SDF | https://horizon-testnet.stellar.org/ | read 2026-12-30 01:17 UTC | 2026-12-30 | FETCHED |
| N2 | Soroban testnet RPC: getHealth, getVersionInfo, getFeeStats, getLedgerEntries (config settings) | SDF | https://soroban-testnet.stellar.org | read 2026-12-30 01:24 UTC, ledger 6,514,057 | 2026-12-30 | FETCHED |
| F1 | Soroban Security Audit Bank | SDF | https://stellar.org/grants-and-funding/soroban-audit-bank | undated: TO VERIFY | 2026-12-30 | FETCHED |
| F2 | Addressing state archival inconsistencies (Protocol 23 bug) | SDF | https://stellar.org/blog/developers/addressing-state-archival-inconsistencies-protocol-upgrade-vote-next-week | October 2025 (exact date TO VERIFY) | 2026-12-30 | FETCHED |
| F3 | Bell, Protocol 30 upgrade guide | SDF | https://stellar.org/blog/developers/bell-protocol-30-upgrade-guide | Last updated 2026-11-23 | 2026-12-30 | FETCHED |
| F4 | SDF roadmap | SDF | https://stellar.org/foundation/roadmap | items dated 2025; page date TO VERIFY | 2026-12-30 | FETCHED |
| F5 | SDF's Horizon: limiting data to 1 year | SDF | https://stellar.org/blog/foundation-news/sdf-s-horizon-limiting-data-to-1-year | 2024 (TO VERIFY) | 2026-12-30 | SNIPPET |
| F6 | Audit Bank official rules (SCF handbook) | SDF / Stellar Community Fund | https://stellarcommunityfund.gitbook.io/scf-handbook/supporting-programs/audit-bank/official-rules | TO VERIFY | 2026-12-30 | SNIPPET |
| T1 | OpenTimestamps client and calendar server READMEs | OpenTimestamps project | RAW`opentimestamps/opentimestamps-client/master/README.md` ; RAW`opentimestamps/opentimestamps-server/master/README.md` | branch head; release TO VERIFY | 2026-12-30 | FETCHED |
| T2 | Trillian README | Google | RAW`google/trillian/master/README.md` | branch head | 2026-12-30 | FETCHED |
| T3 | Tessera README | transparency.dev | RAW`transparency-dev/tessera/main/README.md` | branch head | 2026-12-30 | FETCHED |
| T4 | Rekor README; rekor-tiles README | Sigstore | RAW`sigstore/rekor/main/README.md` ; RAW`sigstore/rekor-tiles/main/README.md` | branch head | 2026-12-30 | FETCHED |
| T5 | Sigstore timestamp-authority README | Sigstore | RAW`sigstore/timestamp-authority/main/README.md` | branch head | 2026-12-30 | FETCHED |
| T6 | C2SP tlog-witness, tlog-checkpoint, tlog-tiles | C2SP | RAW`C2SP/C2SP/main/tlog-witness.md`, `tlog-checkpoint.md`, `tlog-tiles.md` | editor's copies, branch head | 2026-12-30 | FETCHED |
| T7 | RFC 3161 Time-Stamp Protocol | IETF | https://datatracker.ietf.org/doc/rfc3161/ ; https://rfc-editor.org/info/rfc3161 | August 2001 | 2026-12-30 | SNIPPET |
| T8 | RFC 9162 Certificate Transparency Version 2.0 | IETF | https://rfc-editor.org/info/rfc9162 | December 2021 | 2026-12-30 | SNIPPET |
| T9 | RFC 9943 SCITT architecture; RFC 10103 | IETF | https://datatracker.ietf.org/doc/html/rfc9943 ; https://www.rfc-editor.org/rfc/rfc10103.pdf | June 2026; December 2026 | 2026-12-30 | SNIPPET |
| T10 | Rekor v2 general availability | Sigstore blog | https://blog.sigstore.dev/rekor-v2-ga/ | 2025-10-10 | 2026-12-30 | SNIPPET |
| T11 | Ley 19.799 (documentos electrónicos, firma electrónica) | Biblioteca del Congreso Nacional de Chile | https://www.bcn.cl/leychile/navegar?idLey=19799 | TO VERIFY (page opened but returned no text) | 2026-12-30 | SNIPPET |
| M1 | SCP finality property; RFC 3161 long-term validation practice | none (not retrieved) | none | TO VERIFY | 2026-12-30 | MEMORY |
