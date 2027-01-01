# 09 · Cryptographic Evidence and Verification Architecture

| | |
|---|---|
| Document type | Proposed design, Version 1, with evaluation of the existing implementation |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Reviewed in doc 14 and revised in doc 15. Where they differ, doc 15 prevails. |
| Version 2 disposition | Normative for log, checkpoint, package and verifier, reduced by doc 15 CH-11 and CH-12: daily checkpoint, second anchor, ledger anchor only by criterion. Contract retired; third signer and portal dropped. See doc 15. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

This document owns Layer 5 (cryptographic evidence) and Layer 11 (independent verification) of the founders' brief (§7). Section 2 evaluates what exists; sections 3 and 4 compare three architectures and recommend one; sections 5 to 9 are proposed design, and nothing in them exists unless section 10 says so.

Cryptography here shows that a record has not changed since it was anchored, and which keys signed it. It shows nothing about whether a meter was right.

## 1. Reading rules

Three kinds of statement are kept apart: what the repositories contain today, cited `QWATT:path:line` or `soroban:path:line`; what research found, cited `[R<n>:<ID>]`; and what is proposed, written with "will" or "must". Schemas, JSON and formulas are specification, not code.

- Stellar documentation was read from its source repository, not the rendered site, and mainnet values come from Stellar Development Foundation (SDF) documents, not from a live read. Snippet-only facts carry "(snippet-level, TO VERIFY)"; facts from memory carry "(from memory, TO VERIFY)".
- RFC 8785, RFC 6962 and RFC 8032 are named by ADR-012 and ADR-013. Their texts were not retrieved and the source register has no entry for them. Every statement about their content is from memory, TO VERIFY (TV09-01).
- Test-input codes follow doc 02 §4: SIM simulator, VEC hand-written vectors, FAKE in-repository fakes of outside services, TESTNET Stellar testnet with simulated data.
- The website was reviewed from repository source at commit `78e8e3c`. The live site could not be opened on the study date. On 2026-12-31 the files it served were compared with that commit and had its content (doc 02 §9); which commit the hosting service built from is TO VERIFY (founders; TV09-21).
- Tiers T0 to T4 replace the repository's A0 to A4. `accrue` and `retire` appear only as code identifiers. The "verifier host" is the second operator host, and its signature is operator authorisation (doc 11 SOD-05). The third anchoring key belongs to the "external anchor signer", a custody function outside the eleven roles (doc 11 SOD-06).
- Third signer, exact state: the third anchoring key signed two drill transactions on throwaway accounts (6 November and 18 December 2026) and no anchor of a counted run; the third governance key of the December 2026 deployment is a different key and has signed nothing; the holder is unnamed in the repositories, by a repository rule (doc 02 §7; doc 11 §1.3).

## 2. Evaluation of the existing Stellar and Soroban implementation

### 2.1 What it establishes, and what it does not

For simulated input on Stellar testnet, the existing system establishes that:

1. a published batch file equals the file whose SHA-256 was written to the anchoring account;
2. that hash was submitted no later than the close of a specific ledger;
3. two of three keys authorised each anchor: the reconciliation verifies the Ed25519 signatures and reads each anchor as normal, STAND-IN or BROKEN (`QWATT:anchor/README.md:112-130`);
4. before co-signing, the verifier host re-derived the batch from the public feed and rebuilt the transaction byte for byte;
5. the batches of one site form a hash chain with consistent integer totals;
6. within one contract deployment, a watt-hour range of a site is consumed once and a statement hash is used once.

It does not establish:

1. that any reading came from a meter: none has been read (doc 02 §3), and nothing below the anchor is signed;
2. that two organisations agreed: the founders hold two of the three anchoring keys, every anchor of a counted run was signed by those two, and both hosts run the same code (doc 11 §1.1);
3. when a measurement was taken: an anchor bounds the time of anchoring only;
4. that the claimed energy follows from the raw readings (EL-05);
5. uniqueness beyond one chain and one deployment (EL-11);
6. that records stay readable (EL-07, EL-08, EL-12).

### 2.2 Strengths

Row IDs `ES-nn` and `EL-nn` are local to this document.

|ID|Strength|Evidence|Status; test input|
|---|---|---|---|
|ES-01|Deterministic transaction rebuild. The verifier host takes only the sequence number and two time bounds from the proposal, rebuilds the transaction from the published batch and public configuration, and co-signs only an identical hash that carries exactly one valid proposer signature|`QWATT:anchor/tx.js:17-24`, `:121-168`|`Implemented and tested`; FAKE (13 cases), TESTNET (doc 02 EX-16, EX-17)|
|ES-02|Publish-before-sign. The proposal follows its batch in the public feed; the verifier reads one commit and logs its decision before submitting|`QWATT:protocol/FEED-FORMAT.md:67-69`; `QWATT:anchor/verifier.js:238-242`|`Implemented and tested`; FAKE, TESTNET|
|ES-03|Thresholds 2/2/3 with master weight 0. One key can send nothing, not even a sequence bump; anchoring needs two keys, a signer change three|`QWATT:anchor/thresholds.js:8-16`|`Implemented and tested`; FAKE, TESTNET (doc 02 EX-18)|
|ES-04|Strict integer canonical JSON. A number that is not a safe integer is refused|`QWATT:protocol/evidence.js:31-54`; `QWATT:batch/batch.test.js:86-100`|`Implemented and tested`; VEC|
|ES-05|Model-checked contract accounting. Reference model, native build and Wasm give identical transcripts on 62 cases and 1,000 seeded sequences, with property tests and a mutation check|`soroban:contracts/qwatt-issuance/src/lib.rs:15-17`; `soroban:docs/ARCHITECTURE.md:87-94`|`Implemented and tested`; VEC, TESTNET. Not audited (`soroban:docs/THREAT-MODEL.md:5`)|
|ES-06|Also sound: salted row commitments with a row proof in statements; raw payloads bound to intervals by hash; signing tools that never read a secret key and refuse the public network; an event archive built as a chain of manifests; a transaction archive of an anchoring account (envelopes, results, a manifest of hashes) kept outside testnet|`QWATT:protocol/statements.js:12-16`, `:75-88`; `QWATT:batch/verify.js:101-121`; `QWATT:anchor/signer.js:92-97`; `QWATT:archive/README.md:8-11`; `QWATT:ops/archive-run.js:3-15`|`Implemented and tested`; VEC, SIM, FAKE. The transaction archive is `Implemented but not independently verified` (doc 02 EX-48)|

### 2.3 Defects and limits

|ID|Defect or limit|Evidence|Consequence|Answer|
|---|---|---|---|---|
|EL-01|No signature below the anchor. Samples, intervals, batches and statements are unsigned; node signing is "Planned"|`QWATT:protocol/interval.schema.json:14`; `QWATT:docs/VERIFICATION-MODEL.md:221`; `QWATT:protocol/statements.js:103-128`|Whoever controls the proposer host can publish a fabricated feed that passes every check (doc 02 §12). Neither origin nor approver is evidenced|5.4, 5.5|
|EL-02|Merkle roots without domain separation and with no proof code. Hex strings are concatenated as text, an odd node is paired with itself, leaves and nodes are hashed alike; a count field closes the duplicate-leaf ambiguity|`QWATT:protocol/evidence.js:58-81`. Only statement rows have a proof (`QWATT:protocol/statements.js:81-88`)|An interval cannot be shown to belong to a batch without the whole batch. Two tree rules coexist|5.3|
|EL-03|Several canonicalisers: seven hand-written definitions in two repositories and two generated browser bundles, under three rule sets (strict, dropping undefined members; strict with NFC strings, for statements; permissive). Three copies accept non-integers. Doc 02 EX-13 counts four, the strict one and those three; the count here adds the statement canonicalisers, the reconciliation copy and the bundles|Hand-written: `QWATT:protocol/evidence.js:31`; `QWATT:protocol/statements.js:59`; `QWATT:protocol/gen.js:30`; `QWATT:ingest/lib/normalize.js:239`; `QWATT:mining-rig/validators.js:265`; `QWATT:assets/qwatt-reconcile.js:118`; `soroban:statements/statements.mjs:44`. Generated: `QWATT:assets/qwatt-protocol.js:298`; `QWATT:assets/qwatt-constancia.js:314`|Drift. Tests pin equality on integer input only (`QWATT:batch/batch.test.js:94-100`). No published specification; equality with RFC 8785 untested|5.1|
|EL-04|Per-batch cumulative energy is written on-chain|`QWATT:anchor/tx.js:32`, `:99`|A per-site energy value is public and permanent. The record names no site, period or feed (doc 02 §8)|5.6|
|EL-05|The verifier does not recompute energy from raw readings. A separate tool does, and "runs on no host"|`QWATT:CHANGELOG.md:134`; `QWATT:batch/verify.js:230-231`; `QWATT:live/rederive.js:7-8`, `:24`|A batch with raised energy and untouched raw readings passes|9.5|
|EL-06|Signer changes need all three keys, and the signer set is read at check time|`QWATT:anchor/thresholds.js:16`; `QWATT:docs/RUNBOOK.md:202`; `QWATT:anchor/README.md:138-144`|One lost key freezes the signer set. A replaced signer makes earlier anchors read BROKEN. The exposed key is still a signer of the first account (doc 02 §8)|5.11 to 5.13, 7|
|EL-07|Contract state has a time to live and no keeper. Entries are extended on writes only, to about 30 days; a statement record once, at creation|`soroban:contracts/qwatt-issuance/src/lib.rs:160-168`, `:435-436`; `QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:119`|Records stop being readable until restored. "Not tested on a network over time" (`soroban:docs/THREAT-MODEL.md:48`)|4.2, 8|
|EL-08|Events are retained by the RPC for a short window|`QWATT:archive/README.md:3`; `QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:122`|The only long-lived copy is the project's own archive|8|
|EL-09|No upgrade and no correction path. No function replaces the code, supersedes a statement record or reopens a range|`soroban:docs/ARCHITECTURE.md:77`; `soroban:docs/THREAT-MODEL.md:47`; `soroban:contracts/qwatt-issuance/src/lib.rs:404-416`|A defect or a wrong record can be answered only by a new deployment that starts empty|5.14, 5.15|
|EL-10|Relay keys are held by the founders; the contract cannot see an account's signers|`soroban:docs/THREAT-MODEL.md:36`; `soroban:contracts/qwatt-issuance/src/lib.rs:78-81`|The founders can report any non-decreasing total through `accrue`. The on-chain rule adds no second party|4.2|
|EL-11|Uniqueness per deployment only|`soroban:docs/TOKEN-POLICY.md:48-50`, `:76-79`, `:101-102`|"Claimed once" holds inside one deployment and one site identifier. One batch can be accrued to two sites|5.9|
|EL-12|Testnet resets|`QWATT:docs/RUNBOOK.md:503-513`|A reset erases accounts, anchors and the contract; "the old transaction links die with the old testnet"|3.4, 5.13|
|EL-13|Tooling. No real-browser test; pages walk back 24 batches; reconciliation needs a fixed simulated-input label; the contract source is private|doc 02 EX-32; `QWATT:assets/qwatt-feed.js:35`; `QWATT:assets/qwatt-reconcile.js:380-382`; `QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:121`|No recorded use by an outside party (doc 02 §10)|9|

Status of Layer 5 today. Canonical form, batch chain, Merkle roots, anchoring and reconciliation are `Implemented and tested` on the inputs of 2.2. Operation on testnet is `Implemented but not independently verified`: every record of it is the project's own. Contract state lifetime is `Partially implemented` (doc 02 EX-25). Signatures below the anchor, batch inclusion proofs, key rotation and key revocation are `Proposed`.

## 3. Three architectures compared

### 3.1 Definitions

- **1, traditional signed database.** PostgreSQL is the system of record. QWATT keys sign records in append-only, hash-chained tables. Nothing is published outside QWATT's control.
- **2, database with periodic anchoring.** As 1, plus a periodic checkpoint over all evidence logs, whose hash a multi-party signature writes to a public ledger.
- **3, smart-contract-based evidence and lifecycle management.** A contract holds sites, counters, statement records and lifecycle states; every write is a ledger transaction. The existing contract is a partial instance.

### 3.2 Comparison

|Criterion|1 Signed database|2 Database with periodic anchoring|3 Smart contract|
|---|---|---|---|
|Trust assumptions|The operator does not rewrite history, guards its keys and keeps a correct clock|The operator, for content up to one checkpoint interval old; the ledger's validators, for order and time after that; SHA-256; the anchoring key holders|Validators; contract code; contract administrators; whoever feeds inputs, since a contract sees neither a meter nor an account's signers; continued payment of state rent|
|Security properties|Integrity and origin of each record. No independent time. The operator can show different histories to different readers|After anchoring, any change to a covered record is evident to whoever holds it. One public sequence of checkpoints exposes a split history. Time upper bound from the ledger|Rules enforced at write time on state shared by writers who do not trust each other. Inputs are no more true than in 1 or 2|
|Failure modes|Rewrite with re-signing; back-dating with a stolen key; silent fork; database loss|Off-chain data lost or withheld; anchoring stalled; ledger reset or halt; two colluding key holders anchoring a false but consistent history, though not back-dated|Contract defect with no upgrade path, or misuse of an upgrade key; archived state; lost events; SDK drift; ledger-level freeze; wrong records that cannot be corrected|
|Operational complexity|Lowest: database, keys, backups|Moderate: checkpoint service, two signing hosts, one ledger account, anchor archive. All exist in per-batch form|Highest: contract engineering and audit, keeper, event archive, relay, fees, SDK changes at protocol upgrades|
|Verification capability|Signatures and hashes of what the verifier is given. No check that it is the only version, or of when it was made|Offline verification of a package; independent time bound; single-history check against the ledger|Anyone can read live state and replay archived events. On-chain lifecycle states can be mistaken for registry states|
|Privacy implications|Nothing leaves QWATT unless disclosed|One 32-byte value per checkpoint on-chain; nothing per site|Per-site counters, ranges, statement hashes and timing are public and permanent|
|Recovery mechanisms|Backups. No outside reference shows that a restored state equals the old one|A restored database is checked against the last anchored checkpoint. Account and ledger can be replaced by a recorded succession|Redeploy with empty state, restore archived entries, replay from the off-chain record. None is tested|

### 3.3 Reasoning

Architecture 1 lacks two properties QWATT cannot supply by its own word: a time bound it does not control, and a single public history. Key revocation needs the first (7.2). The saving is small, because the anchoring code exists.

Architecture 3 fits a problem QWATT does not have. QWATT is the only writer. The contract's rule, a range claimed once, can be re-derived by any verifier from the evidence log, and Version 1 enforces it by a database constraint (ADR-007). States from `ISSUED` onward belong to external registries (ADR-016); an on-chain lifecycle would read as a parallel registry.

Architecture 2 keeps sensitive data off-chain, adds the two missing properties for one small transaction per checkpoint, and leaves the ledger replaceable.

For Layer 5 a public ledger is therefore beneficial, not necessary. A signed database with an RFC 3161 time-stamp and a witnessed transparency log would supply time and a single history through other parties (3.4). Stellar is kept because the anchoring account, the rebuild-and-compare code and the reconciliation exist and are tested (2.2), and because one transaction gives order, time bound and two-of-three authorisation together.

### 3.4 Anchor variants of architecture 2

The checkpoint hash is 32 bytes. More than one anchor can cover it.

|Anchor|What it would add|What it would not add|Evidence level|
|---|---|---|---|
|Stellar account data entry under the 2/2/3 policy (primary)|A public, ordered sequence of checkpoints; authorisation by two of three keys, readable from the ledger; a time upper bound; an entry that does not expire [R7:D20]|Accredited time; survival of a testnet reset [R7:D2]; independence from the validator quorum|Fetched|
|RFC 3161 time-stamp from a time-stamping authority|A time stated by a named authority; a file verifiable offline; survival of any ledger reset. Legal weight in Chile only if the provider is accredited and the rule applies (TV09-12)|A single public history: an authority stamps whatever it is sent. Multi-party authorisation. Validity beyond the authority's certificate without renewal [R7:M1] (from memory, TO VERIFY)|RFC status snippet-level, TO VERIFY [R7:T7]|
|OpenTimestamps|Evidence that the hash existed before a Bitcoin block, through public calendar servers, with no account, independent of QWATT's keys and of Stellar|Authorisation: anyone can stamp any hash. Fast confirmation: the project states a few hours. Verification without Bitcoin data: the client's README names a local Bitcoin node, which may be pruned. Any established legal status|Fetched (project READMEs) [R7:T1]|
|Transparency log with witnesses|Inclusion and consistency proofs; witness co-signatures that expose split views [R7:T6]|Independent time: a log's own clock is not externally verifiable [R7:T5]. Witnesses for a QWATT log do not exist. A public instance is replaced periodically [R7:T4]|Fetched. RFC 9162 snippet-level, TO VERIFY [R7:T8]|

Chile's electronic-signature law, read in a third-party mirror, gives private instruments signed with an advanced electronic signature evidentiary value, but not as to their date unless an accredited provider's electronic time-stamp records it [R7:T11] (third-party mirror, TO VERIFY). Whether the rule touches QWATT records is TV09-12. So is the class of the signatures of 5.4: under this design no accredited provider certifies those keys, and the mirrored text gives a private instrument under a simple electronic signature the evidentiary value of the general rules (same mirror, TO VERIFY). What a time-stamp from an accredited provider would add in law to a QWATT record is therefore a question for counsel, not a design assumption.

While QWATT stays on testnet (ADR-022), a ledger anchor does not survive a reset; the runbook's answer is to anchor every batch again, with new close times (`QWATT:docs/RUNBOOK.md:508-513`). The project's transaction archive keeps each envelope, its result and the time Horizon reported (`QWATT:ops/archive-run.js:3-15`): the signatures stay verifiable offline. After a reset that file is the project's own copy, and nothing outside QWATT then confirms inclusion or time, unless the ledger history was mirrored or a second anchor exists. One reset-independent second anchor is therefore recommended before `ENV-C`.

### 3.5 What a public ledger adds for QWATT, and what it does not

Measurable additions:

1. **Rewrite window.** A record can change without trace for at most the checkpoint interval plus the signing delay. Metric: age of the oldest unanchored log entry.
2. **Single history.** One account, one sequence. Metric: checkpoints on the ledger against checkpoints in the feed; any two that name the same predecessor.
3. **Authorisation readable without QWATT.** Signer set and thresholds are ledger state. Today 168 of 168 and 141 of 141 anchors reconciled, none by the stand-in pair in a counted run (doc 02 EX-20, EX-30).
4. **A time order for key events.** Revocation compares anchor times, not self-declared times (7.2).
5. **Cost.** Today's transactions offer a fixed 1,000 stroops per operation (`QWATT:anchor/tx.js:36`), against a network minimum of 100 [R7:D5]. Format `cp1` has one operation, so 8,760 hourly checkpoints cost at most 8,760,000 stroops, 0.876 XLM a year, plus a 0.5 XLM reserve for one data entry [R7:D16] (arithmetic from cited values; 1 XLM is 10,000,000 stroops). The offer is a ceiling; the fee charged is recorded per transaction in the transaction archive (`QWATT:ops/archive-run.js:3-15`). No price of XLM was researched, so no cost in pesos or dollars is given.

What it does not add:

- It does not attest physical truth: meter, wiring, accuracy, technology and attribute ownership are outside it.
- Ledger close time is not an accredited time-stamp. It depends on the proposing validator's clock and may lag a few seconds or run up to 60 seconds ahead [R7:D16] [R7:X2].
- It is not beyond intervention. Validators have frozen a mainnet account by vote and amended archived state after a protocol defect [R7:P2] [R7:P3]. The accurate wording is "tamper-evident under the validator quorum".
- It does not make the two founders independent, and it does not reveal withheld data.
- It gives no recognition by a registry, an Issuer or a regulator. No registry reviewed in this study was found to accept a third party's ledger as the source of an attribute (inference; doc 12).

Precedents (research found).

- **Signed metering.** One open format for meter readings that are relevant under calibration law signs each record as payload plus signature, with ECDSA on curve secp256r1 (P-256) and SHA-256 by default, and distributes public keys out of band, "e.g. via a central register", for checking by independent software [R5:F1] (fetched). A public Modbus model set defines a "Secure Dataset Read", a signature over a set of registers [R5:F2] (fetched). DLMS/COSEM security suites with asymmetric signatures are reported [R5:S28] (snippet-level, TO VERIFY), and the base Modbus protocol is reported to have no authentication [R5:S32] (snippet-level, TO VERIFY). The key registry, the envelope and the offline verifier of this document follow the first pattern. No device planned for the pilot signs its own data (doc 06 §4.4).
- **Ledgers in attribute tracking.** RENOVA, operated by the Coordinador, is described as blockchain-based, with no protocol named in any source found [R2:S1] [R2:S2] (snippet-level, TO VERIFY). The repository of Energy Web's Origin toolkit states that it has been replaced by another product [R8:F3] (fetched). Cero Trade, in Santiago, is reported to hold the I-TRACK Platform Operator accreditation (a role QWATT does not hold) and to keep custody in accounts inside the registry; what it writes to a ledger was not reproduced by the fact-check [R8:S17] [R8:S18] (snippet-level, TO VERIFY). As far as it could be read, the pattern is a ledger operated by, or beside, a recognised registry, not in place of one (inference; no scheme text was read that accepts or rejects such a design).
- **Commitments.** One open-source granular-certificate registry includes a Pedersen-commitment library [R8:F4] (fetched). Such commitments allow a sum to be checked without disclosing the values (from memory, TO VERIFY). Version 1 uses hash commitments only (9.4).

## 4. Recommendation

### 4.1 Decision

1. **Architecture 2** (ADR-009), on PostgreSQL and object storage (ADR-003, ADR-004).
2. **Evidence log and checkpoint.** One hash-chained log per site and one registry log; a checkpoint is the Merkle root over all log heads (5.6).
3. **Anchor.** A Stellar classic `manage_data` entry on the existing 2/2/3 anchoring account, carrying the checkpoint hash and nothing else (ADR-010). No per-site energy value will be written on-chain; the new format does not write `qwatt.cumulative_mwh`.
4. **Signatures and canonical form.** Ed25519 envelopes below the anchor (ADR-012); one integer-only canonical profile (ADR-013).
5. **Second anchor.** Optional in the study's baseline. Recommended here before `ENV-C`: OpenTimestamps first, because it needs no agreement with anyone; an RFC 3161 time-stamp once TV09-12 is answered.
6. **Soroban contract** off the critical path (ADR-011; 4.2).
7. **Verification.** Public evidence packages and an offline verifier are the primary interface (ADR-023).
8. **Network.** Testnet only until the criteria of 8.1 are met (ADR-022).

Decisions for the founders (doc 17 assigns numbers): the contract option and the action due before about 25 January 2027 (4.2); signer replacement (7.3); the checkpoint interval, publication of the heads list and of per-site entry bodies (5.6); the second anchor; the naming of the external anchor signer (doc 11 SOD-06).

### 4.2 The Soroban contract: options

|Option|Content|For|Against|
|---|---|---|---|
|A. Decommission (the brief's "retire")|Stop the relay when the current run ends on 7 January 2027 (`QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:97`). Governance calls `set_paused` as its last act (`soroban:contracts/qwatt-issuance/src/lib.rs:298-302`). Archive events and a state snapshot; publish a closing note|No keeper, no SDK drift, no registry vocabulary on a ledger afterwards (doc 08 §B.8)|The only demonstration of a write-time rule ends|
|B. Keep as a frozen testnet experiment|No new function, no site of live class, and no `retire` call for a period that is in an issuance candidate or handed to an external scheme (doc 08 §B.8; doc 12 §7.3). Labelled "testnet claim-once range register" (doc 08 §B.8). No Version 1 evidence statement refers to it. End condition: the next testnet reset, or soroban-sdk 29 leaving the two-version support window when a version 31 is released (inference from [R7:X4])|Keeps the reference model and differential tests in use at low cost|Needs a decision on state lifetime now. Keeps a private source and the names `accrue` and `retire` on a public ledger|
|C. Redesign as a statement registry without unit mechanics|A new contract under a new name (doc 08 §B.8 gives `range-register`, `mark_claimed` and `RangeClaimed` as examples), recording a statement hash against a range key, with supersession status: no asset, no unit created or destroyed, several writer roles, a keeper, archived events. Renaming is possible only by a new deployment|Write-time enforcement of "one non-superseded statement per range" among several writers|Every limit of 2.3 and 8 returns. Duplicates a database constraint while QWATT is the only writer. Publishes range metadata. Needs a security audit before mainnet (8.1); the published platform audits cover soroban-sdk v25.1.0, not the pinned 29.0.1 [R7:D21] (cost: TV09-07)|

**Recommendation: B for Version 1, with A as the default at the end condition.** C is not part of Version 1. After a testnet reset the contract is not deployed again and no accrual is replayed (doc 02 TV02-13): the reset is the end condition. This settles the decision doc 08 leaves to this document (doc 08 §B.8, row EA-14): the mechanism is neither redesigned nor renamed in Version 1; it keeps its code identifiers on testnet under the labels of doc 08 §B.8 until it is decommissioned.

A contract would add value only if all of these held:

1. several mutually distrusting organisations write to the same registry, and none accepts another's database as arbiter;
2. the rule must hold at write time and cannot be re-derived afterwards from published data;
3. an external party, such as an Issuer or a registry, states that it will read contract state, not a published file;
4. a funded keeper, an event archive and a security review exist;
5. the data written is not sensitive.

None holds today: the founders hold both relay keys and two of the three governance keys (`soroban:docs/TOKEN-POLICY.md:71`).

**Due before about 25 January 2027.** Statement records stay live until about then (EL-07). Archived persistent entries are restored, not re-created, and any account can extend any entry [R7:D4]. Whether the pinned tooling restores them, and how the check page reads an archived entry, is untried (TV09-05). Proposed: let the entries archive, run one restore drill on testnet, record it, and make the check page report "archived".

### 4.3 Transition from per-batch anchoring

- Legacy objects are not hashed again: batches of schema 1.1.0 and v1 statements stay verifiable by the existing code.
- Each legacy chain enters the registry log as one event naming its last batch hash, anchoring account and last anchor transaction.
- The first anchoring account will be treated as closed: no transaction on it in a ledger closed after the compromise time of its exposed key will count as an anchor (doc 11 KR-5; the time itself is doc 11 TV11-21).

## 5. Layer 5 design (proposed)

Rules in this section are written in the present tense, as specification. None is implemented unless a paragraph marked "Today" says so.

### 5.1 Canonical statement serialization

**Today.** Three rule sets in seven hand-written definitions (EL-03).

**Proposed: profile QCJ-1**, an integer-only restriction of RFC 8785, for every new object. One module of the protocol core will implement it for services, browser bundle and verifier; the permissive copies will be removed.

|Rule|Content|
|---|---|
|C-1 Encoding|UTF-8, no byte-order mark, no whitespace outside strings, no trailing newline|
|C-2 Top level|One object with members `schema` and `schema_version`. Exceptions: the signature envelope, whose schema members sit inside `protected` (5.4); a top-level array as the input of a derived value (5.2)|
|C-3 Member names|Match `^[a-z][a-z0-9_]{0,63}$`, sorted ascending by byte value, which for ASCII equals the UTF-16 order of RFC 8785 (from memory, TO VERIFY). No duplicates|
|C-4 Integers|`0` or `-?[1-9][0-9]*`, absolute value at most 2^53 − 1. No fraction, exponent, leading zero, plus sign or `-0`|
|C-5 Large integers|Type `intstring`: a string with the digit pattern of C-4. A schema types each field once; a value beyond the integer bound is a schema error, never a silent change of type|
|C-6 Strings|Unicode scalar values in NFC, escaped as ECMAScript `JSON.stringify` escapes them. A verifier rejects a string that is not NFC; it does not normalise. The v1 statement code normalises on output (`QWATT:protocol/statements.js:59-65`), so two different inputs can give one hash; QCJ-1 does not|
|C-7 Presence|Schemas are closed. Every listed member is present; `null` only where the schema allows|
|C-8 Arrays|Order is significant; the schema states the ordering key|
|C-9 Time|`YYYY-MM-DDThh:mm:ssZ`, UTC, no fraction|
|C-10 Binary values|Lower-case hexadecimal: content IDs `sha256:` plus 64 digits, commitments `commit:` plus 64 digits, Merkle roots 64 digits, signatures 128 digits|
|C-11 Quantities|Each quantity appears once, as an integer with its unit in the member name. Display strings, such as six-decimal MWh, are not hashed|
|C-12 Canonical check|A verifier parses strictly, serialises again and compares bytes; a difference is a failure. The hash is taken over the bytes received|

- Integers beyond 2^53 − 1 travel as digit strings, as doc 07 §7.2 needs (C-5). Legacy objects keep their own rule and code path, selected by schema version.
- Conformance vectors will be published; two implementations must give identical bytes on each. Whether the existing strict canonicaliser equals an RFC 8785 implementation on integer input is TV09-02.

**Evidence statement, schema `qwatt.statement` 2.0.0.** Doc 08 owns the content rules. Members: `record_class` (always `QWATT_EVIDENCE_STATEMENT`, doc 08 L-5), `statement_id`, `statement_type`, `environment`, `site_id`, `measurement_point_id`, `lots` (each with `lot_id`, content ID, `start_wh`, `end_wh`), `production_period` (start, end, IANA zone, tzdata version), `quantity_wh`, `tier`, `tier_basis`, `authorization_level`, `review_status`, `eligibility` (doc 08's two assessments, with reason codes), `validation`, `versions`, `rows` (count and root of private rows), `ctr_refs`, `supersedes`, `recorded_on`, `disclaimer` (Spanish and English, the text of doc 08 L-1), `note`.

- `recorded_on` replaces `issued` (doc 08 §B.8). The v1 types are `allocation`, `billing_check` and `self_generation` (`QWATT:protocol/statements.js:24`). In v2 they become `unit_split`, `billing_check` and `generation`: "allocation" is kept for doc 07's ledger.
- `validation` carries, per production period: the rule-set version, the rules that ran, the rules that were not evaluable, the controls in place, and `threshold_status` (`provisional` or `fitted`), as doc 06a requires.
- A statement about watt-hours that are in a CTR at `PENDING_EXTERNAL_ISSUANCE` or later must list that CTR in `ctr_refs` and name the external scheme (doc 08 L-6); a verifier that is given the CTR snapshot checks this (9.5, step 11).
- `tier_basis` is `null` below T4, and `equality` or `bound` at T4: behind the meter, T4 is a bound and a balance, not an equality (doc 06 §3.9). The statement text must say which.
- No money or price member, as today (`QWATT:protocol/statements.js:40`), and no signature member: signatures are detached (5.4).

### 5.2 Cryptographic hashes

SHA-256 is the only hash function, in three constructions.

|Construction|Formula|Use|
|---|---|---|
|Raw content ID|`SHA-256(bytes)`, with no tag|Raw evidence objects, so that any standard tool reproduces the ID. This confirms doc 06 §4.8|
|Object hash|`SHA-256(tag ‖ 0x00 ‖ QCJ-1 bytes)`, tag = `QWATT/` + schema short name, hyphenated + `/v` + schema major version|Every typed object: `QWATT/reading/v2`, `QWATT/lot-proposal/v1`, `QWATT/lot/v1`, `QWATT/statement/v2`, `QWATT/log-entry/v1`, `QWATT/checkpoint/v1`, `QWATT/package-manifest/v1`, and so on|
|Commitment|`SHA-256("QWATT/commit/v1" ‖ 0x00 ‖ salt ‖ object hash)`, salt = 32 random bytes|The published stand-in for a confidential object|

- Tags are ASCII without a zero byte, so tag and payload cannot be confused. A new schema major version gives a new tag. The registry log lists every tag in use.
- **Raw content IDs are not domain-separated.** A file can be written whose bytes are a tag, a zero byte and a canonical object, so that its raw content ID equals that object's hash. A content ID is therefore read by the type of the member that carries it: a schema types each reference as raw (`raw_ref`) or as one named object type, and a verifier never accepts a raw content ID where an object hash is expected, or the reverse.
- An object never contains its own hash. The v1 batch does (`QWATT:protocol/evidence.js:137-140`).
- **Salting rule.** A published hash of a confidential object with few possible values, such as a reading, can be reversed by trying values. The schema of each object type therefore fixes its disclosure class when the object is written, not when a package is built: `open` types are named by content ID, `committed` types by commitment only, in log entries, in Merkle leaves and in packages. Readings, raw evidence objects, intervals, consumption record sets, statement rows, eligibility documents, contracts and declarations are `committed`. The salt is drawn at write time and stored in private evidence storage, under the same object lock as the raw evidence, before the commitment is published; it is disclosed with the object. A commitment whose salt is lost can never be opened. A hash that has been published or anchored cannot be salted afterwards. Doc 06 §4.8 states the same rule for raw objects: a public package carries the commitment, not the plain hash.
- Tags already in the repositories keep their meaning: `QWATT/statement/v1`, `QWATT/row/v1`, `QWATT/merkle/v1`, `QWATT/issuance/v1/accrue`, `QWATT/issuance/v1/retire` (`QWATT:protocol/statements.js:12-16`; `soroban:contracts/qwatt-issuance/src/lib.rs:42-43`).
- Tags for derived values: `QWATT/signature/v1`, `QWATT/envelope/v1`, `QWATT/reading-origin/v2` (5.4); `QWATT/log-link/v1`, `QWATT/log-head/v1` (5.6); `QWATT/lot-key/v1` (5.7); `QWATT/reading-key/v2` (doc 06 §4.9).
- The five tags doc 07 requests are registered: `QWATT/emission-factor/v1`, `QWATT/emission-factor-commitment/v1`, `QWATT/calculation-run/v1`, `QWATT/allocation/v1`, `QWATT/consumption-record-set/v1`. Tags for the objects of docs 08 and 12 follow the same rule.

### 5.3 Merkle commitments

**Proposed: tree MT-1**, the construction of RFC 6962 (from memory, TO VERIFY; RFC 9162, reported to obsolete it, is snippet-level [R7:T8]).

```text
input      : an ordered list of n >= 0 leaf values, each 32 bytes
leaf hash  : SHA-256(0x00 ‖ value)
node hash  : SHA-256(0x01 ‖ left ‖ right)
root(n = 0): SHA-256 of the empty string
root(n = 1): the leaf hash
root(n > 1): node hash of root(first k values) and root(remaining n − k values),
             k = the largest power of two smaller than n
```

- No node is duplicated, so the ambiguity of EL-02 cannot arise. Leaf, node and tagged-hash inputs start with different bytes.
- A leaf value is an object hash for an `open` type and a commitment for a `committed` type (5.2). One tree holds one kind: an inclusion proof hands over the hashes of neighbouring leaves, and an unsalted neighbour with few possible values could be found by trial. The object that carries a root also carries the leaf count; a tree of a checkpoint or a lot is never empty.
- **Inclusion proof.** `leaf_index`, `tree_size`, the leaf value and the sibling hashes from leaf to root. The verifier derives left or right from index and size, recomputes the root, and rejects a proof whose length does not fit the size.
- **Selective disclosure.** The holder gives a chosen party the object, its salt and its proof. That party checks them against the public root and learns the position of the leaf and the size of the tree, and nothing about the content of other leaves.
- Trees in Version 1: readings of an interval; intervals of a lot; private rows of a statement; an object set named by a log entry; the log heads of a checkpoint. Legacy roots are verified by their legacy rule.

### 5.4 Digital signatures

**Algorithm.** Ed25519, as Stellar accounts and the existing reconciliation use. Libraries are reported to differ on malformed keys and signatures (from memory, TO VERIFY); the conformance vectors will include such cases, and the profile rejects them.

**Envelope.** A signature is a separate object. The signed message is `"QWATT/signature/v1" ‖ 0x00 ‖ QCJ-1(protected)`. The envelope's content ID is `SHA-256("QWATT/envelope/v1" ‖ 0x00 ‖ QCJ-1(envelope))`.

```json
{
  "protected": {
    "schema": "qwatt.signature",
    "schema_version": "1.0.0",
    "alg": "ed25519",
    "purpose": "approve",
    "payload_type": "qwatt.lot_proposal",
    "payload_version": "1.0.0",
    "payload_hash": "sha256:9c1f…a4e2",
    "key_id": "key_01JH3Z8Q4T6V8X0B2D4F6H8K0M",
    "role": "technical_verifier",
    "org_id": "org_01JH3Z7M2N4P6R8T0V2X4Z6B8D",
    "relationship_class": "operator",
    "environment": "ENV-A",
    "scope_ref": null,
    "signed_at": "2027-03-01T10:15:00Z"
  },
  "sig": "6b0e…41c9"
}
```

Values are illustrative and shortened hashes are not computed. Examples are laid out for reading, not in canonical form.

|Member|Rule|
|---|---|
|`alg`|`ed25519`. A second value, for wallet message signing under SEP-53 [R7:P5], is foreseen for declaration keys (TV09-15)|
|`purpose`|One of `origin`, `record`, `propose`, `approve`, `declare`, `review`, `key_event`|
|`payload_type`, `payload_version`, `payload_hash`|Schema name, version and object hash of what is signed. For a `committed` type (5.2) `payload_hash` is the commitment, written `commit:`, so that a public envelope does not make a withheld object guessable; a verifier given the object and its salt recomputes it|
|`key_id`, `role`, `org_id`, `relationship_class`|Must equal the key registry record. No personal name appears (ADR-020)|
|`environment`|A signature made in one environment is void in another|
|`scope_ref`|For `review`: content ID of the reviewer's scope document. Otherwise `null`|
|`signed_at`|The signer's claim. Never used to decide validity|

**Embedded form.** A reading carries its gateway signature as four members (doc 06 §4.4). The signed message is that of an envelope built from the reading: purpose `origin`, `signed_at` and `scope_ref` `null`, the rest from the key record. Its `payload_hash` is the origin hash, `SHA-256("QWATT/reading-origin/v2" ‖ 0x00 ‖ QCJ-1(reading without the members signature and received_at))`. The reading's content ID is taken over the complete reading under `QWATT/reading/v2`; the two values have different tags because they cover different member sets. A gateway signature attests what the gateway read, not what the meter measured (inference). A device signature in the device's own format is verified over the raw bytes, outside this envelope.

**Key registry record.** `key_id`, `alg`, `public_key`, `stellar_address` or `null`, `holder_ref` (an opaque identifier, one per person, device or organisation), `org_id`, `roles`, `relationship_class`, `custody_class` (doc 11 §7), `scope` (site or device, or `null`), `environment`, `not_after` or `null`. Validity is computed from events, not stored (7.2).

**What a verifier checks for each signature.**

1. The envelope is canonical and its schema valid.
2. `payload_hash` equals the recomputed hash of the object in hand, or its commitment recomputed with the disclosed salt; where the object is withheld the check is `NOT_RUN` and the envelope is matched to the commitment in the log entry.
3. The key record is in the key registry, whose events chain to the registry genesis the verifier holds.
4. The Ed25519 signature verifies.
5. The role is among the key's roles and may make this `purpose` on this object type (doc 11 §3).
6. The key was valid at the signature's anchor point (7.2).
7. `environment` equals the object's.

### 5.5 Multi-party authorization

Two layers exist and must not be confused.

**Layer A: signatures on evidence objects.** The authorization level of doc 06 §5.11 is computed from valid envelopes, never asserted.

|Act|Minimum in `ENV-C`|Level|
|---|---|---|
|Reading accepted|Gateway key from T2; service key on the receipt|—|
|Lot approved|Proposer and technical verifier, different persons|`two-party`|
|Lot approved, with a site owner's declaration|Plus a `declare` envelope from a site owner or attribute owner who is not QWATT, a founder, staff, or a person with a declared family or household tie to one of them (doc 11 SOD-09). A key of relationship class `operator` never raises the level|`multi-party`|
|Lot approved, with an auditor's review|Plus a `review` envelope from an `independent_auditor` key, bound by `scope_ref`|`externally reviewed`|
|Correction or withdrawal|At least the level of the superseded lot (doc 06 §5.8)|as reached|
|Key enrolment or revocation|Two operator persons; a holder may revoke their own key alone|—|
|Log entry, statement, package manifest|Service key; a statement takes the lowest level among its lots|inherited|

- Persons are told apart by `holder_ref`: two keys of one person count once.
- A founder who signs as site owner does not raise the level (doc 11 SOD-09, COI-02).
- No threshold cryptography: each signer stays visible as a separate envelope.
- A claimed level above the recomputed one is a failure.
- Proposal, approval, declaration and review envelopes for a lot name the lot proposal, not the approved lot document, which does not exist when they are made (5.7).

**Layer B: the anchor.** Two of the three anchoring keys sign the Stellar transaction; `manage_data` needs the medium threshold [R7:D15]. These signatures attest that the anchor was authorised, not that the data is accurate.

### 5.6 Evidence log and checkpoints

**Logs.** One log per site, and one registry log (`log_id` `registry`), which this document adds to the per-site logs of ADR-009 for what belongs to no site: keys, anchoring signer sets, versions of schemas, rule sets, methodologies and emission factors, contract deployments, checkpoint policy, legacy imports, verifier releases. The event archive's chain of manifests is the pattern (ES-06).

**Entry body** (schema `qwatt.log_entry` 1.0.0):

|Member|Content|
|---|---|
|`log_id`, `seq`|A site ID or `registry`; 1 for the first entry, then plus one|
|`event_type`|A dotted name owned by the document that defines the event: `reading.accepted`, `lot.approved`, `correction.recorded`, `key.revoked`|
|`object` or `object_set`|Content ID or commitment of one object version, or count and MT-1 root of a set; the other is `null`|
|`object_id`|The public ID, where one exists|
|`state_before`, `state_after`|State names of the owning document, or `null`|
|`inputs`, `rule_set`|Hash of the list of input content IDs; rule-set version; or `null`|
|`authorised_by`|Content IDs of the envelopes that authorise the event|
|`recorded_at`, `environment`|Service time, informative; `ENV-A`, `ENV-B` or `ENV-C`|

No energy value is a member. The body covers the list in doc 06 §5.3.

**Which log carries an event.** An event goes to the log of the site that holds the measurement point it concerns: readings, device events (the record `qwatt.device_event` of doc 06 §3.8), intervals, lots, corrections, statements, eligibility assessments and CTR events to the generation site's log; a consumption record set to the log of the consumption site. An allocation-ledger event of doc 07 §8.4 (record, reversal, period close) goes to the log of the generation site whose AGC positions it claims, and names the consumption record set by content ID or commitment. Calculation runs, factor versions and matching policies span sites and go to the registry log.

```text
body_hash(n)  = SHA-256("QWATT/log-entry/v1" ‖ 0x00 ‖ QCJ-1(body n))
entry_hash(n) = SHA-256("QWATT/log-link/v1"  ‖ 0x00 ‖ entry_hash(n − 1) ‖ body_hash(n))
entry_hash(0) = 32 zero bytes
head leaf     = SHA-256("QWATT/log-head/v1"  ‖ 0x00 ‖ QCJ-1([log_id, seq, entry_hash]))
```

The service key signs each body hash (purpose `record`). Body and link are hashed apart, so a proof that entry k lies under head h needs `entry_hash(k − 1)` and the body hashes of entries k + 1 to h, not their content.

```mermaid
flowchart LR
  subgraph Logs["Evidence logs"]
    LA["Site A log<br/>entries 1 to n"]
    LB["Site B log<br/>entries 1 to m"]
    LG["Registry log<br/>keys, versions, signer sets"]
  end
  LA --> HA["Head A<br/>seq and entry hash"]
  LB --> HB["Head B"]
  LG --> HR["Registry head"]
  HA --> MT["MT-1 tree<br/>over all log heads"]
  HB --> MT
  HR --> MT
  MT --> CP["Checkpoint<br/>root and previous checkpoint"]
  CP --> FEED["Public feed<br/>published before signing"]
  FEED --> TX["Stellar transaction<br/>manage_data, 2 of 3 keys"]
  TX --> LED["Ledger history"]
  CP -.-> SEC["Second anchor<br/>OpenTimestamps or RFC 3161"]
```

**Checkpoint.** At each interval the proposer service lists all log heads, ordered by the bytes of `log_id`, and builds the MT-1 root over their head leaves. A log with no new entry keeps its head. A log never leaves the list: a `log_id` that appears in one heads list appears in every later one, a closed site's log with its last head, so `log_count` never falls.

- `checkpoint_seq` counts every published checkpoint, anchored or not, and `prev_checkpoint` is the content ID of the checkpoint numbered one below. A checkpoint's content therefore does not depend on whether its predecessor reached the ledger.
- A checkpoint that is published and not anchored, because the second service refused it or the ledger did not take the transaction within its time bounds, stays in the feed marked unanchored. It is not anchored later. The next anchored checkpoint covers it through `prev_checkpoint`.
- A checkpoint is never replaced. An anchored one later found wrong is named by a registry-log event, `checkpoint.voided`, signed by two operator persons: no package may cite it as `status_as_of`, and an entry first covered by it takes its anchor point (7.2) from the next anchored checkpoint that is not voided.

```json
{
  "schema": "qwatt.checkpoint",
  "schema_version": "1.0.0",
  "environment": "ENV-A",
  "checkpoint_seq": 412,
  "prev_checkpoint": "sha256:07d4…be19",
  "created_at": "2027-03-01T11:00:04Z",
  "tree": "MT-1",
  "log_count": 4,
  "heads_root": "4be2…90af",
  "heads_list": "sha256:c3a1…7d20",
  "anchor": {
    "format": "cp1",
    "network": "Test SDF Network ; September 2015",
    "account": "GCPZ…GVSX",
    "data_key": "qwatt.cp.v1"
  }
}
```

Values are illustrative. The passphrase is the one the tools require today (`QWATT:anchor/signer.js:87`); the account is the current anchoring account (doc 02 §8).

**Anchor format `cp1`.** One classic transaction from the anchoring account: one `manage_data` operation named `qwatt.cp.v1`, whose value is the checkpoint hash as 64 lower-case hexadecimal characters, as the batch hash is written today (`QWATT:anchor/tx.js:98`); memo text `QWCP#` plus `checkpoint_seq`; time bounds of at most 60 minutes, as today (`QWATT:anchor/tx.js:34`); no payment and no second entry. Name and value fit the 64-byte limits, the memo the 28-byte limit [R7:X1] [R7:D15]. Whether the name should follow the `app.{domain}` form of SEP-18 is TV09-15 [R7:P5].

**Publish, then sign.** The proposer host publishes the new log entries, the heads list, the checkpoint and a pending envelope with one signature. The verifier host reads them at one commit and signs only if six checks pass; otherwise it publishes a refusal with its reason, as today (`QWATT:protocol/FEED-FORMAT.md:42-46`).

1. Every log of the last anchored checkpoint is in the heads list, and each extends the head named there: no log dropped, no entry changed or removed.
2. Each new entry's service signature verifies, as does every envelope it names; object hashes are recomputed for every object the host can read.
3. The heads root is recomputed from the heads list, and `log_count` agrees.
4. `checkpoint_seq` is one more than the predecessor's and `prev_checkpoint` is the predecessor's content ID. Walking the predecessors back reaches, through unanchored checkpoints only, the checkpoint whose hash is in the account's data entry, read from the ledger. In normal operation that is the direct predecessor.
5. Key events in the interval are valid under 5.11 and 5.12.
6. The transaction is rebuilt from the checkpoint, public configuration and the three proposal values; the hashes are equal, and the envelope carries exactly one valid proposer signature (ES-01).

This is the rule doc 11 §3 states for anchoring: the second operator service recomputes the checkpoint before it signs. Neither signature is a `technical_verifier` act.

**After a refusal.** Entries above the last anchored head are fixed by no anchor yet. After a refusal, and only then, the proposer may withdraw that tail and rebuild it. A tail the second service has accepted is never rebuilt, whether or not the ledger has yet taken the transaction. The refusal record keeps the refused head and the reason, and the feed's own history keeps the withdrawn files. A receipt already returned to a sender stays the sender's evidence: a reading that was acknowledged and is missing from the rebuilt log is a finding against the operator. Today a refused batch is final and the chain may skip it (`QWATT:batch/verify.js:213-217`); a hash-linked log cannot skip, which is why the tail is rebuilt.

```mermaid
sequenceDiagram
  participant P as Proposer service
  participant F as Public feed
  participant V as Verifier service
  participant S as Stellar ledger
  P->>F: publish new log entries, heads list and checkpoint
  P->>F: publish pending transaction with one signature
  V->>F: read all files at one commit
  V->>S: read data entry and signer set
  V->>V: run the six checks and rebuild the transaction
  alt all six checks pass
    V->>F: log the decision before submitting
    V->>S: submit with the second signature
    S-->>V: ledger sequence and close time
    V->>F: publish the anchor record
  else a check fails
    V->>F: publish refusal with its reason
  end
```

**Parameters.** One hour is proposed as the interval, as the existing run anchors hourly, with one day as ceiling. A revocation triggers an immediate checkpoint. A package may cite only anchored checkpoints. The heads list is public by default: site IDs are pseudonymous, but the list shows the number of sites and each site's event count. If only the root is public, outsiders cannot check that every site is covered.

**What the feed publishes.** Entry bodies carry identifiers, state names, content IDs and commitments, never a value. The stream of entries of a household site still shows when that site was active and when it was corrected. Where the site owner has not consented to publication (doc 11 §3), the public feed will carry only the body hashes of that site's entries; the second operator service reads the bodies over an authenticated channel, and a package recipient receives them in the confidential variant (9.4).

### 5.7 Unique energy lot identifiers

- `lot_id` (`lot_` plus ULID) is the handle from `DRAFT` onward.
- At approval a lot receives its range `[start_wh, end_wh)` on the AGC and `lot_seq`, the ordinal of approved lots on that AGC. The unique key is `(measurement_point_id, start_wh, end_wh)` (ADR-007).
- Two documents describe a lot, because the range is not known when people sign: it depends on the order in which approvals reach the counter (doc 06 §5.3, L-3).
    - The **lot proposal** (schema `qwatt.lot_proposal`, tag `QWATT/lot-proposal/v1`) holds what people decide: `lot_id`, site and measurement point, production period, `intervals` (count and MT-1 root in slot order, each leaf the commitment of an interval version), `energy_mwh` (integer milliwatt-hours), tier, `tier_basis`, rule-set version, `supersedes`. Proposer, technical verifier, declaring owner and reviewing auditor sign its hash.
    - The **approved lot document** (schema `qwatt.lot`, tag `QWATT/lot/v1`) is written by the service inside the approval transaction: the proposal's content ID, `lot_seq`, `prev_lot` (content ID of the preceding approved lot document on that AGC, or `null`), `r0`, the range, and the AGC values before and after (doc 06 §5.6). Every member it adds follows from the proposal's energy and the preceding lot documents by the formula of doc 06 §5.6. It needs no personal signature: the service key signs the `lot.approved` entry, and a verifier recomputes the members.
- The **lot content ID** is the hash of the approved lot document. A lot that is rejected or still pending has a proposal and no content ID.
- The **range key** `SHA-256("QWATT/lot-key/v1" ‖ 0x00 ‖ QCJ-1([measurement_point_id, start_wh, end_wh]))` can be recomputed by anyone from a disclosed range, for comparison in exports and registry adapters (doc 12).
- A lot that adds less than 1 Wh has an empty range, and two such lots in succession would share the triple: `(measurement_point_id, lot_seq)` is the key that is always unique (TV09-25).

A verifier checks both hashes and that the approval envelopes name the proposal the lot document cites; that the range length equals `floor((r0 + energy_mwh) / 1000)`, or zero if that is negative; that `start_wh` equals the AGC head before; that no two non-superseded lots of one measurement point overlap; and, given all lot documents and withdrawal events of the AGC, the `prev_lot` chain, each `r0` and the invariant `backed_wh = floor(net_mwh / 1000)` of doc 06 §5.6. Given one lot document only, `r0` and the head are the service's statement, fixed by the anchor but not recomputed. The key is unique within QWATT and says nothing about another system's record of the same generation.

### 5.8 Replay prevention

|Layer|Mechanism|Today|
|---|---|---|
|Transport|Session freshness of doc 06 §4.9|None: the HTTP adapter is unauthenticated (doc 02)|
|Reading|Idempotency key and per-channel `sequence` (doc 06 §4.9); a replayed reading is `DUPLICATE` (`DQ-019`)|`seq` is declared as replay protection and never compared (`QWATT:protocol/interval.schema.json:15`)|
|Signature|The protected header binds object hash, type, purpose and environment|None|
|Log entry|`log_id`, `seq` and the link hash fix the position|Batch chain (`QWATT:batch/verify.js:213-224`)|
|Checkpoint|`checkpoint_seq`, `prev_checkpoint`, and the anchor block naming network and account|—|
|Anchor transaction|Account sequence number, time bounds, and the network passphrase inside the transaction hash|Same (`QWATT:anchor/tx.js:17-19`; `QWATT:anchor/signer.js:94-97`)|
|Statement and package|`supersedes` links and `status_as_of`|A statement hash is used once per deployment (`soroban:contracts/qwatt-issuance/src/lib.rs:413-416`)|
|Contract, if kept|Exact next sequence; host nonces|`soroban:contracts/qwatt-issuance/src/lib.rs:344-349`; `soroban:docs/THREAT-MODEL.md:50`|

Limit: an offline package shows status as of its checkpoint. A superseded statement presented as current is detected only by a verifier that holds a later checkpoint.

### 5.9 Duplicate recording prevention

|Object|Duplicate to exclude|Control within QWATT|Verifier check|
|---|---|---|---|
|Reading|The same key twice|Unique idempotency key (doc 06 §4.9); `DQ-002`|No two disclosed readings share a key|
|Interval|Two current versions for one measurement point and slot|Unique constraint|Slots on the grid, none repeated|
|Lot|A slot in two non-superseded lots; overlapping ranges|Exclusion constraint (doc 05a); every lot starts at the head|5.7|
|Statement|Two non-superseded statements of one type over the same positions|Position dispositions (doc 06 §5.6; doc 08)|No overlap among the statements of the feed|
|Position claim|A position in two live CTRs, or in a CTR and an allocation on another basis; two live CTRs of one measurement point with overlapping declared periods|The two exclusion constraints of doc 08 §C.3 (CL-1 to CL-3); doc 07 §8.5|Both exclusions recomputed over the claims a package discloses. A package shows the claims it carries, not that no other exists: completeness needs every claim event of the site log to `status_as_of`|
|Log entry, checkpoint|The same event twice; two checkpoints with one predecessor|`seq` unique per log; one account, one sequence|The chain; a linear account history|
|Site and device|One installation under two site IDs|A serial number bound to one site at a time (doc 08). Not cryptographic|None: documents and inspection (9.6)|
|Other registries|The same MWh recorded elsewhere|None inside QWATT; external confirmations (doc 08, doc 12)|None|

These controls prevent double counting within QWATT only. Today the batch door refuses a repeated or overlapping interval (`QWATT:batch/assemble.js:154-160`).

### 5.10 Public verification

Everything needed to check a public package is public: schemas, rule sets, methodologies, key registry, checkpoints, verifier source. No QWATT server is in the trust path, and verification changes no state. A verifier obtains three **trust roots** apart from the package: the anchoring account, its network, and its signer set and thresholds at a stated ledger; the hash of the first registry-log entry; the verifier's release hash. A package built with its own keys and registry fails against them.

- The account address alone does not name the signers: the master key has weight 0 (ES-03), so the three signer keys are part of the root. Every later set follows from the one before it by a signer-change transaction that all three earlier keys signed (5.11).
- The first registry-log entry enrols the first operator keys and the service key. Nothing inside the system authenticates it, which is why its hash is a root and must reach the auditor by a channel other than the package.
- The roots are published by QWATT. An auditor who takes them from QWATT's site trusts QWATT for them; the account's state can be read from any Stellar data source, and the two hashes can be compared with a copy another party holds. Section 9 gives the portal, the toolkit and the procedure.

### 5.11 Key rotation

- A planned rotation is one registry-log event, `key.rotated`, naming the old and new key. The old key signs it, to show continuity, with two operator persons (doc 11 §7). For a gateway key the meter operator signs at the site visit.
- The new key is valid from the anchor of that event, where the old key stops (7.2). Rotation periods are those of doc 11 §7.
- **Anchoring keys.** A rotation is a signer change on the Stellar account plus an event `signer_set.changed` recording the new set and its first ledger. A verifier judges each anchor against the set valid at that anchor's ledger, which removes the BROKEN reading of EL-06. The registry-log event is QWATT's record; the evidence is the signer-change transaction, which the package carries and whose three signatures the verifier checks against the earlier set (doc 11 KR-4).
- Each rotation path will be drilled on testnet before `ENV-C`.

### 5.12 Key revocation

- A `key.revoked` event carries `key_id`, `reason` (`superseded`, `lost`, `exposed`, `holder_left`, `device_removed`) and `compromised_since` (a time, or `null`). The holder signs it, or two operator persons do. One operator person can suspend a key at once by a `key.suspended` event, to be co-signed within 72 hours; lifting a suspension needs two (doc 11 SOD-10).
- A revocation signed by the key alone stops the key, and no more. Its `compromised_since` counts only with the envelopes of two operator persons (doc 11 KR-1): a thief holding the key could otherwise revoke it with a late time and keep forged signatures valid. Without those envelopes a verifier reads the reason `lost` or `exposed` as unbounded, and every signature of the key is suspect (7.2).
- The service refuses new envelopes from the key once the event is written. For verifiers the revocation takes effect at the anchor of the first checkpoint that covers it, so a checkpoint is made at once.
- The registry log is the revocation list. A verifier with a later checkpoint sees later revocations; an offline package carries key state as of `status_as_of`.
- A revocation is never undone: the holder receives a new key. What it invalidates is in 7.2.

### 5.13 Emergency recovery

|Event|First action|Evidence that stays valid|Recovery|
|---|---|---|---|
|One anchoring key lost or exposed|`key.revoked`. Anchoring continues with the other two; one key alone can send nothing (ES-03)|All anchors|If the holder still has the key, all three sign the signer change; otherwise a successor account (7.3)|
|Two anchoring keys lost|Anchoring stops: one key can send nothing. Publish an incident record signed by two operator persons|All anchors|A new account, announced as a new trust root (7.3). The old account cannot name it|
|Two anchoring keys exposed|Stop anchoring. Publish an incident record signed by two operator persons in the registry log and under the second anchor. If all three holders can still sign, change the signers at once|Anchors closed before `compromised_since`|A new account as a new trust root. Whoever holds the two keys can anchor on the old account and write its successor entry, so nothing the old account says after `compromised_since` counts (7.3)|
|Service key exposed|Revoke; immediate checkpoint|Entries anchored before `compromised_since`|New key enrolled by two operator persons; suspect entries reviewed and signed again|
|Gateway key exposed, or device stolen|Revoke; later readings are `REJECTED_AUTH` (doc 11 §7)|Readings anchored before|New key at a site visit; suspect readings quarantined (doc 06a)|
|Database lost or corrupted|Restore from backup; recompute every log head|Whatever matches the last anchored checkpoint|Later entries are rebuilt from raw evidence under object lock (ADR-004); a mismatch becomes an incident event|
|Testnet reset|Before: run the transaction archive (ES-06) and mirror the history-archive range that holds the anchors. After: re-create or succeed the account and anchor a checkpoint that names the last one before the reset. Check 4 of 5.6 is then met by the succession event of 7.3, not by the new account's empty entry|Earlier anchors, as far as mirrored history or a second anchor supports them|Old checkpoints are not anchored again as if new|
|Ledger halted or unreachable|Checkpoints are still published, unanchored, and the second anchor continues|—|Anchor the latest on resumption; it covers the unanchored ones through `prev_checkpoint` (5.6, check 4). Their entries take the later anchor time|
|Weakness found in SHA-256 or Ed25519|New tag versions and algorithms; a checkpoint under the new hash covers every log again|Old anchors, until an attack is practical|Anchor under the new algorithm before then|

Whether the anchoring account can be re-created at the same address after a reset depends on whether its master key was kept (TV09-04). The runbook covers host rebuild and reset in text only (`QWATT:docs/RUNBOOK.md:449-513`; doc 02 EX-39).

### 5.14 Contract upgrades

- **Today.** No upgrade entry point, by decision (`soroban:docs/STATUS.md:237-240`). **Version 1.** No contract is on the critical path, so no upgrade mechanism is needed.
- **Policy for any later contract.** Code will not be replaceable in place; a change is a new deployment. An upgrade key could rewrite the rule the contract exists to enforce (`soroban:docs/THREAT-MODEL.md:47`). A wrong record is never repaired by an upgrade: it is superseded (ADR-008).
- **Check.** Contract code on Stellar can be replaced in place, and since Protocol 28 an executable can be a reference owned by another contract [R7:D18]. A deployment counts as non-upgradeable only if its instance executable is a Wasm hash and its Wasm imports no host function that replaces code or repoints an executable. Today's check tests export names only (`soroban:scripts/check-interface.mjs:17-21`); an import check will be added. The built Wasm, measured in this study, has no such import; the deployed instance is TV09-06.

### 5.15 Contract versioning

- A deployment is identified by network, contract ID, Wasm hash and source commit, recorded in the registry log as `contract.deployed`, with a version label and its predecessor, and as `contract.closed` when it ends.
- A new deployment starts empty. State is not copied on-chain; its first record cites a checkpoint hash as starting reference.
- The source will be public with a reproducible build. Today it is private (EL-13), though CI and a founder's separate build gave the same Wasm hash (`soroban:docs/TOKEN-POLICY.md:80-81`).
- **Releases.** Verifier, schemas and rule sets will be released from signed tags on a protected branch, each release recorded in the registry log by its hash (doc 11 SOD-07). Today `main` is not protected in either repository (doc 02 §5), so the code a verifier runs is not bound to a reviewed commit.
- **Formats.** Schemas use semantic versions; the hash tag follows the schema major version; the anchor format is named inside the checkpoint. A verifier keeps every published version, and old objects are never hashed again. Today two tools assume different default anchor formats (`QWATT:anchor/setup-account.js:83`; `QWATT:anchor/tx.js:57`): a format must always be explicit.

### 5.16 Offline evidence verification

- Every check except ledger inclusion needs no network.
- The package carries the anchoring transaction envelope, as the existing transaction archive keeps it (ES-06). Its signatures are verified offline against the signer set: this shows authorisation, not time.
- For time, the package carries the ledger header, transaction set and result set of the anchor's ledger, as a history archive serves them [R7:X2]. The header commits to the result set [R7:X1] and, from memory, to the transaction set (TO VERIFY). The one outside input is then the header hash for that ledger sequence, 32 bytes, which the auditor takes from any source they trust (TV09-11).
- A second-anchor file is verified against its own root: the authority's certificate chain for an RFC 3161 token; Bitcoin data for an OpenTimestamps proof, for which the client's README names a local Bitcoin node [R7:T1]. Whether block headers alone suffice offline is part of TV09-14.
- **Single history, offline.** A package carries, in order, every transaction of the anchoring account between the first and the last anchor it relies on. Format `cp1` allows no precondition other than time bounds, so each transaction's sequence number is one more than the one before (from memory of the Stellar sequence rule, TO VERIFY; TV09-23). The existing transaction archive already records that number for every transaction of the account (`QWATT:ops/archive-run.js:3-15`). A gap means a transaction of the account is missing from the package: a second chain of checkpoints anchored on the same account cannot be hidden without one. Online, the same check is a listing of the account's transactions.

## 6. Where each data item belongs (proposed)

The public ledger carries one checkpoint hash per interval and the anchoring account's signer set: no site, device, person or energy value (ADR-010, ADR-020). "Database" is PostgreSQL (ADR-003); "private storage" is object storage under object lock (ADR-004); "public package" is the public variant of 9.4; **C** is a salted commitment only (5.2).

|Data item|On-chain|Database|Private storage|Public package|Reason|
|---|---|---|---|---|---|
|Raw payloads|No|Content ID, size, source, receipt time|The bytes|C|May hold device addresses, source credentials and consumption patterns|
|Readings|No|Rows|Canonical exports, salts|C; values with the site owner's consent|A five-minute household profile is treated as personal data (doc 11 §10.1)|
|Intervals|No|Rows|Salts|Values with the site owner's consent (doc 11 §3); otherwise C|Needed at depth D2; granular profiles can be personal or commercial data|
|Batches|Not in `cp1`. Today: batch hash and the site's cumulative energy in mWh (EL-04)|Legacy batches; hourly interval sets|—|Legacy batches as published; new sets as count and root|Kept as the hourly grouping of intervals; no longer the anchored unit|
|Lots|No. Today: counters and ranges in the testnet contract|Rows|—|Lot documents|The unit a statement cites|
|Statements|No. Today: a hash in the testnet contract|Rows|Private rows, salts|The statement|The public object, released with the site owner's consent|
|Eligibility documents|No|Metadata, content ID, assessment result|The documents|C, with type and date|Names, addresses, tax identifiers, permits (doc 08 Part A)|
|Contracts|No|Metadata, content ID|The documents|C|Commercial terms, personal data|
|Personal data|No, not even hashed|Minimum fields, access-controlled|Identity evidence|None: opaque `holder_ref` and `org_id` only|ADR-020; erasure must stay possible (doc 11 §10)|
|Device and calibration records|No|Rows|Calibration documents, photographs, seal records|Device type, declared class, calibration date; C for documents and serial number|A serial number with a location identifies premises|
|Keys and key events|Anchoring signer set and thresholds, as ledger state|Public keys, records, events|No secret key. The service key stays inside its key management service or hardware module; every other secret key stays with its holder (7.1)|Key records and key events|A verifier needs them; they carry no names|
|Checkpoints|The checkpoint hash and its sequence number|Rows|—|Checkpoint, heads list, anchor record|The only item written on-chain|
|Corrections|No|Rows|Supporting documents|Event, reason code, both content IDs|A holder of a superseded object must see the supersession (ADR-008)|
|CTR states|No|Rows|External confirmations as received|Snapshot with as-of date, confirmation ID, evidence class; C for the document|The registry is authoritative (ADR-016); a ledger copy would read as a parallel registry|
|Emission factors|No|Factor registry|Source files as retrieved|Factor version records, source references|Public data; republication follows each source's licence (doc 07 §6.4)|
|Calculation runs|No|Rows|—|Run record: input content IDs, versions, outputs|Reproducible by a third party (doc 07 §7.3)|

No sensitive raw operational data is written to a public ledger. What is on testnet today concerns simulated sites only; `cp1` ends the per-batch values, and the contract takes no live site (4.2).

## 7. Key management (proposed)

Doc 11 §7 owns custody. This section owns the mechanics, adopts rules KR-1 to KR-5 of doc 11 §7 and treats the external anchor signer as a custody function outside the eleven roles (doc 11 SOD-06). Recovery cases are in 5.13.

### 7.1 Key inventory

|Class|Key and holder role|Signs|Custody (doc 11 §7)|
|---|---|---|---|
|KC-01|Gateway device key; `data_provider` device|Readings and spool segments (`origin`)|On the device, in a secure element where there is one (TV09-22); never exported|
|KC-02|Operator service key; `platform_operator`|Log entries, statements, manifests (`record`)|Key management service or hardware module, non-exportable|
|KC-03|Personal keys; operator persons, `technical_verifier`|Proposals, approvals, corrections, key events|Hardware security key or own device; paper backup|
|KC-04|Declaration keys; `site_owner`, `attribute_owner`, `meter_operator`|Declarations (`declare`)|Holder's device or wallet|
|KC-05|Auditor key; `independent_auditor`|Reviews, bound to a scope document (`review`)|Auditor's own system; QWATT holds the public key only|
|KC-06|Anchoring proposer and verifier keys; two operator persons, two hosts|Anchor transactions, signer changes|Today plain-text identity files; proposed encrypted or hardware-backed; paper backup|
|KC-07|External anchor signer key; a named external holder (TV09-03)|Stand-in anchors, signer changes|Holder's own device and paper backup|
|KC-08|Contract governance, relay and responsible-party keys|Testnet contract calls only|As KC-06; outside the key registry|

- KC-06 and KC-07 enter the registry log as signer sets by ledger range. KC-09 to KC-12 sign no evidence.
- One key, one purpose class: an anchoring key never signs an envelope, a service key never approves, a personal key never signs readings.

### 7.2 Validity windows and compromise handling

- **Anchor point** of an event: the first anchored checkpoint, not voided, whose heads cover the event's log entry. Its **anchor time** is the close time of the ledger that holds that checkpoint's anchor. An anchor time is an upper bound: the event existed no later than that. It is never a lower bound.
- **Order.** Events are ordered by the `checkpoint_seq` of their anchor points. Two events in different logs under one anchor point have no order that can be shown. The rules below resolve that case against the signature.
- **Window.** A key is valid for a signature whose anchor point is at or after that of the key's enrolment or rotation event and before that of its revocation event, and whose anchor time is before `not_after` where one is set. A signature under the same anchor point as the revocation is read as made after it. Rotation and revocation are thus recorded in the evidence log and ordered by the ledger.
- **Anchor point of a signature.** That of the log entry that cites the envelope; for a reading, of the entry whose object set includes it. `signed_at` is ignored.

|Anchor point and anchor time of the signature|Reading|
|---|---|
|Anchor point before the enrolment's, or at or after the revocation's|Invalid|
|Inside the window, anchor time before `compromised_since` where one is set|Valid: the signature existed before the key could have been misused|
|Inside the window, anchor time at or after `compromised_since`|`SUSPECT`: counts toward no authorization level. The object is held, then signed again after review or rejected; a dispute is opened on each approved lot that depends on it (doc 11 KR-2)|

- `compromised_since` is set by the holder and two operator persons (5.12). If it cannot be bounded it is the enrolment time, and every signature of the key is suspect (doc 11 KR-1). It is the holder's account of events, not a measured time: the rule is safe because an earlier time only widens the suspect range.
- A gateway that signs readings while offline delivers them later (doc 06 §4.3). Their anchor point is that of delivery, so readings signed before a compromise and delivered after it are suspect. Shorter checkpoint intervals and prompt delivery narrow that loss; nothing recovers it.
- **Example (illustrative).** A technical verifier reports on 10 May that a laptop was out of their control from 8 May, 14:00 UTC; the revocation is anchored on 10 May at 09:13. An approval anchored on 7 May stays valid. One anchored on 9 May is suspect: its lot falls from `two-party` to `single-party` until a technical verifier other than the proposer approves it again, under a valid key, by a new event; with two founders that is the same person with a new key, after review. One first anchored on 10 May at 11:00 is invalid, whatever its `signed_at` says.
- **What remains valid.** Everything first anchored before the compromise time, and every anchor, since one key cannot anchor alone.

### 7.3 Thresholds and signer replacement

The thresholds are low 2, medium 2, high 3, with master weight 0 (ES-03). Consequences:

1. Anchoring tolerates one lost or absent key.
2. A signer change needs all three keys. A lost key freezes the signer set for good (`QWATT:docs/RUNBOOK.md:202`); an exposed key can be removed only while its holder still has it; a holder who will not sign cannot be removed.
3. The high threshold gives the external anchor signer a veto over signer changes, which makes the third key more than a spare.

|Option|Content|Assessment|
|---|---|---|
|A. Keep 2/2/3; replace the account, not the signer|The two remaining keys write a last data entry, `qwatt.successor`, naming a new account; a registry-log event records both accounts; the new account's first checkpoint names the old account's last|Recommended. Recovers from any single loss, and every verifier sees the succession and the new signer set. Drill on testnet first|
|B. High threshold 2|Two keys change signers|Not proposed: the founders could remove the external signer alone (doc 11 KR-3)|
|C. More signers, for example five with a high threshold of four|A lost key no longer blocks a change|Later: it needs external holders who are not engaged. At most 20 signers [R7:D14]|
|D. Signer changes signed in advance, kept offline|A replacement prepared before a loss|Not proposed. A classic transaction names one sequence number and every anchor uses one up, so a change signed in advance would be void after the next anchor unless it carries a precondition that admits later numbers (from memory, TO VERIFY; TV09-16). It is also one more secret to guard|

**What a verifier accepts as a succession.** Both of: the entry `qwatt.successor` on the old account, written in a ledger closed before the time from which two of its keys count as compromised; and a registry-log event `anchor_account.succeeded` with the envelopes of two operator persons, covered by the new account's first checkpoint. The verifier reports which two anchoring keys signed the successor transaction. The data entry can be overwritten by any two keys, so it is read from that transaction, not from the account's present state. Where two keys are exposed the old account can no longer speak for itself: the new account is a new trust root, published out of band and under the second anchor, and accepting it is the auditor's decision.

Option A has a consequence to state plainly. Two key holders can always move anchoring to a new account, so the high threshold protects one account, not the anchoring function. That is true today. The design makes it visible: a verifier holding the first account as trust root reports every succession, the keys that signed it and whether the external anchor signer's key is in the new set. Accepting a succession made without that signer is the auditor's judgement.

## 8. Stellar operating facts that constrain the design

Evidence level: **F** fetched (documentation source, protocol documents, source code); **L** read live on testnet; **I** inference of this study; **M** from memory. Close-time tolerance and validator interventions are in 3.5; thresholds in 7.3.

|Fact|Constraint|Level|
|---|---|---|
|**State archival and TTL.** Persistent and instance entries are archived when their time to live lapses, and must be restored, not re-created; temporary entries are deleted [R7:D4]. A new or restored entry lives at least about 120 days on mainnet and about 7 on testnet, at most about 180 [R7:D3] [R7:N2]. Anyone can extend any entry; a contract cannot list its own keys [R7:D7]|A contract needs a funded keeper and an off-chain key list: roughly 21 to 25 extension rounds per entry in ten years (I). The existing contract extends on writes only (EL-07)|F, L|
|**Classic entries**, account data entries included, do not expire; a locked reserve pays for them [R7:D20]. The minimum fee is 100 stroops per operation [R7:D5]|The anchor needs no keeper, and `cp1` fits one overwritten entry. A fixed 1,000-stroop fee can be outbid under surge pricing and miss the 60-minute bound (I; TV09-17)|F, L|
|**Event retention.** Contract events are recorded only when the call succeeds, inside transaction metadata. An RPC provider keeps a window its operator sets, 120,960 ledgers (about 7 days) by default, as on testnet [R7:D8] [R7:N2]|A contract's events must be archived by the project (EL-08)|F, L|
|**History archives** hold ledger headers, transaction sets and results, not metadata, in checkpoints of 64 ledgers readable over HTTP; a tool mirrors and verifies them [R7:X2] [R7:D20]|Offline anchor evidence is feasible (5.16). Events can be checked against result hashes, not fetched there (I)|F|
|**Data access.** Horizon is described as nearing end-of-life, without a date; the SDF instance keeps one year and no contract data; mainnet RPC comes from third parties only [R7:D11] [R7:D2]|One public Horizon instance is the only chain reader today (doc 02 §6). A second reader is needed|F|
|**Finality.** Consensus favours safety over liveness and can stall [R7:D17]. That closed ledgers are not reorganised is from memory [R7:M1] (TO VERIFY, TV09-10)|Checkpoints queue during a stall (5.13)|F; M|
|**Testnet reset policy.** Resets typically come two to four times a year with at least two weeks' notice; none remains in 2026 and no 2027 date is announced, as of the documentation commit of 22 December 2026; a reset removes all data [R7:D2]. The oldest ledger served closed on 17 December 2025 [R7:N1]|Every anchor made so far sits on a network that will be erased on a date not yet known (TV09-08)|F, L|
|**Protocol pace.** Mainnet runs Protocol 30 since 23 November 2026, the sixth upgrade of 2026 [R7:D1] [R7:F3]. The two latest soroban-sdk major versions receive security fixes, and the CLI's major version must not be below the SDK's [R7:X4]; the latest release of both is 30.1.0 [R7:X5]|**Version drift in the repositories.** soroban-sdk `=29.0.1` (`soroban:Cargo.toml:6`) with CLI 28.1.0 in CI (`soroban:.github/workflows/soroban-issuance.yml:19`). JS SDK 17.4.0 in the relay, 13.1.0 in anchor and site, `^12.3.0` in `mining-rig` (`QWATT:relay/package.json:12`; `QWATT:anchor/package.json:12`; `QWATT:package.json:38`; `QWATT:mining-rig/package.json:14`). The upgrade guide names 17.4.0 or 16.4.1 as decoding Protocol 30 ledgers [R7:F3]; the older pins are TV09-09|F; repository|

### 8.1 Mainnet criteria

The repository lists preconditions for any main-network step: a security audit, a legal opinion on the unit in Chile, a written migration plan, repeated stand-in and outage drills, and verification that does not depend only on the founders (`QWATT:instaward-2.html:149`). For checkpoint anchoring on mainnet (ADR-022) all of these are proposed:

1. `ENV-C` evidence from a physical pilot (doc 13).
2. A named external anchor signer with declared relationships (doc 11 SOD-06).
3. Custody as in doc 11 §7; restore, rotation and succession drilled on testnet.
4. One SDK version across components, matching the network protocol.
5. Counsel's answer to TV09-20.
6. Legacy assets and the site's `stellar.toml` cleaned (ADR-024); the file declares version 2.8.0, the standard as fetched is 2.7.0 (`QWATT:.well-known/stellar.toml:5`) [R7:P5].
7. A review of the anchoring and verifier code by a party outside QWATT.
8. Monitoring off the monitored hosts, a fee policy and two ledger readers.
9. A mirror of the history-archive ranges that hold anchors, or a second anchor.

A contract on mainnet would also need a security audit, a keeper and published source.

## 9. Layer 11: independent verification (proposed)

### 9.1 Public verification portal

**Today** (`Implemented but not independently verified`; reviewed from page source at `78e8e3c`, section 1). The pages run under a strict content-security policy (`QWATT:vercel.json:39`) and state limits, among them "No prueba que la energía fue renovable." (`QWATT:verificacion.html:352`).

|Page|What it checks|What it does not check|
|---|---|---|
|`verificacion.html`|File hash, schema, gates G0 to G3, Merkle root, batch hash, chain, running total; the on-chain hash, total, signer set and Ed25519 signatures (doc 02 EX-32)|That readings came from a meter; energy recomputed from raw readings (EL-05); more than 24 batches back (EL-13)|
|`reconcile.html`|Each batch of the feed has a matching anchor with two valid signer roles; for the contract, accruals against anchors, ranges and the event archive (doc 02 EX-30)|Anything off-chain; the contract's code|
|`comprobar.html`|Statement hash, the contract's record by a read-only call, the Merkle path of a private row|That the energy was measured|
|`constancia.html`|Statement format; that the prepared transaction equals the recomputed call. It then sends a wallet-signed transaction to testnet (`QWATT:assets/pages/constancia.js:193`)|The identity of the responsible party beyond the account. Under 4.2 it stays limited to sites of simulated class|

**Proposed.**

1. The pages are extended, not replaced: a package check, and views of logs and checkpoints, the key registry, corrections and the methodology registry.
2. Every check runs in the visitor's browser on public files and ledger reads. No QWATT API is in the trust path and no account is needed (`public_observer`). A confidential package is opened locally, never uploaded.
3. Portal and toolkit share one protocol core; the existing bundle check stays (`QWATT:package.json:29`).
4. A page served by QWATT can be changed by QWATT: the toolkit is the reference for anyone who must not rely on QWATT.
5. Changes: tests in a real browser; a walk of the whole feed, not 24 batches; the environment read from signed data, not a fixed label; a second ledger reader; the labels of doc 08 §B.7 on every view; the label "Independent verifier" for the co-signing service the team runs (`QWATT:whitepaper.html:215`) replaced by "second operator service" (doc 11 SOD-05).

### 9.2 Offline verification toolkit

- One command-line program built from the existing tools: feed verification (`QWATT:batch/verify-cli.js:3`), anchor reconciliation (`QWATT:anchor/reconcile-cli.js:3`), contract reconciliation (`QWATT:ops/reconcile-v3.js:3`) and recomputation from raw samples (`QWATT:live/rederive.js:3`), which becomes a standard step.
- Input: a package, the trust roots and, optionally, a network. Output: a canonical JSON report and a text summary; the same inputs give the same report bytes. Legacy feeds keep their legacy verdicts.
- It will carry every published version of the rule sets (doc 06a) and of the calculation methodologies (doc 07 §7.3), and will re-check the allocation-ledger invariants of doc 07 §8.5 on the records a package discloses.
- A second implementation, by another author in another language, tested on the conformance vectors, is proposed for Phase 5. Until then every verification runs QWATT's code. Whether any outside party will read a package is TV09-19.

### 9.3 What an independent auditor can inspect

|Item|What the portal shows and the package holds|
|---|---|
|Evidence identifiers|Public IDs of site, measurement point, device, lot, statement, package and keys; the content ID of every object|
|Energy statement hashes|Statement content ID, recomputed from canonical bytes; the v1 hash for v1 statements|
|Signatures|Every envelope: purpose, payload, key, role, and the result of the seven checks of 5.4|
|Signer authorization|Key record, roles, relationship class, validity window and key events; anchoring signer sets by ledger range; the level as recomputed (5.5)|
|Generation intervals|Production period; the interval list with values, or its count and root|
|Approved energy quantities|`energy_mwh`, range, AGC before and after, `quantity_wh`, with the arithmetic of 5.7|
|Certificate references|CTR references in the fixed form of doc 08 N-4 (scheme, identifier and issuer as printed, state, as-of date, source), listed apart from internal records. The toolkit checks format and content ID only|
|Retirement status|The state an external registry confirmed for its certificate, with as-of date and sync status. QWATT retires nothing; the internal disposition of positions is shown separately. The toolkit shows that the snapshot lies under the checkpoint, not that the registry agrees|
|Corrections|The supersession chain to `status_as_of`: event, reason code, both content IDs|
|Methodology versions|Rule-set, methodology, factor-set and schema versions, each with a content ID its document hashes to|
|Relevant blockchain commitments|Checkpoint, heads list, inclusion proof, anchor transaction, ledger sequence and close time, signer set, second anchors. A testnet contract record carries the label of doc 08 §B.8|
|Verification results|The visitor's own report with verdict, depth and limits; QWATT's last run, labelled as the operator's|

### 9.4 Portable evidence package

A package is a directory, or an archive of one, named by its package ID. Its layout:

|Path|Holds|
|---|---|
|`manifest.json`, `manifest.sig.json`|**Manifest**: every file with size, hash and disclosure class; every withheld set with count, root, reason and holder. Signed by the service key. `trust_roots` is compared with values obtained elsewhere, never trusted|
|`VERIFY.md`|**Verification instructions**: how to obtain toolkit and trust roots independently; the commands; the verdicts; the limits statement|
|`schemas/`|**Data schemas** of every object type present, in the exact versions used|
|`statements/`, `lots/`|The evidence statements the package is about; for each lot, its proposal and its approved lot document (5.7)|
|`measurements/`|**Relevant measurements**: the intervals of the lots; readings and raw objects where disclosed; otherwise roots over commitments|
|`validation/`|**Validation reports**: rule results with rule ID and version (doc 06a); reconciliation reports; the approval record|
|`proofs/`|**Cryptographic proofs**: the site log's entries from each cited entry to the head at `status_as_of`, so that a later correction cannot be left out; inclusion of heads in checkpoints; the checkpoint chain; anchor records with ledger evidence; second-anchor files|
|`signatures/`, `keys/`|**Signatures**: every envelope a log entry cites; key records and the registry log back to its genesis (key events, signer sets, versions, voided checkpoints)|
|`registry/`|**Registry references**: CTR snapshots and external confirmations by ID, evidence class and content ID. A reference, not the registry's record|
|`methodology/`|**Methodology references**: documents by version and content ID; factor versions; calculation-run records (doc 07 §7.3)|
|`disclosures/`|Confidential variant only: withheld objects and their salts|

```json
{
  "schema": "qwatt.package_manifest",
  "schema_version": "1.0.0",
  "package_id": "pkg_01JH40A2C4E6G8J0M2P4R6T8V0",
  "variant": "public",
  "environment": "ENV-A",
  "created_at": "2027-03-01T12:00:00Z",
  "subject": {
    "site_id": "site_01JH3Y0K2M4P6R8T0V2X4Z6B8D",
    "statements": ["stmt_01JH3ZZB3D5F7H9K1N3Q5S7V9X"],
    "lots": ["lot_01JH3ZXA2C4E6G8J0M2P4R6T8V"]
  },
  "status_as_of": {"checkpoint_seq": 412, "checkpoint": "sha256:5e7a…c210"},
  "trust_roots": {
    "anchor_account": "GCPZ…GVSX",
    "network": "Test SDF Network ; September 2015",
    "anchor_signers": ["GAUI…ITZT", "GAJC…YI3U", "GCA6…MBSD"],
    "anchor_thresholds": {"low": 2, "medium": 2, "high": 3},
    "registry_genesis": "sha256:1d90…77ab"
  },
  "versions": {"canonical_profile": "QCJ-1", "merkle": "MT-1", "rule_set": "2.0.0", "methodology": "1.0.0", "verifier_min": "1.0.0"},
  "depth_available": "D2",
  "files": [
    {"path": "lots/lot_01JH3ZXA2C4E6G8J0M2P4R6T8V.json", "role": "lot", "bytes": 1840, "sha256": "sha256:aa31…0c4e", "disclosure": "public"}
  ],
  "withheld": [
    {"role": "reading", "count": 8640, "root": "77c0…e1b3", "reason": "personal_data", "holder": "platform_operator"}
  ]
}
```

Values are illustrative; account and signer keys are those of the current anchoring account, shortened as in doc 02 §8. The package content ID is the `QWATT/package-manifest/v1` hash of the manifest.

**Public and confidential variants.**

- Both carry the same manifest structure and the same roots. The public variant holds a commitment for each withheld object. The confidential variant adds `disclosures/` and goes to a named recipient under agreement; it is not published.
- A recipient checks each disclosed object against the public root, so a confidential variant cannot contradict the public one unnoticed. Any subset can be disclosed.
- Commitments are hashes: a sum over withheld values cannot be checked without disclosing them (3.5).
- Consumption interval values and hourly profiles never appear in a public variant: it carries the content ID or commitment of each consumption record set and the run's outputs (doc 07 §7.3).
- The field `package_sha256` of docs 08 and 12 will carry the package content ID defined above, not the hash of an archive file, which changes with compression.
- Deleting an object and its salt leaves a commitment that cannot be matched to the data by trial. Whether that answers an erasure request is TV09-18.

### 9.5 Verification procedure and verdicts

0. Obtain the toolkit and the trust roots independently of the package (5.10).
1. **Manifest.** Canonical form, service-key signature, size and hash of every file, no unlisted file.
2. **Objects.** Schema, canonical bytes (C-12) and content ID of each.
3. **Key registry.** Replay key events from the registry genesis to `status_as_of`; compute validity windows (7.2).
4. **Signatures.** The seven checks of 5.4.
5. **Authorization.** Recompute level and review status (5.5).
6. **Log.** Body hashes, link hashes, segments up to each head (5.6).
7. **Checkpoints.** Inclusion of each head; the checkpoint chain through `prev_checkpoint`, unanchored checkpoints included; no cited checkpoint voided; across the anchored checkpoints the package carries, each log head extends the earlier one and no log disappears.
8. **Anchors.** The `manage_data` value of the anchor transaction equals the checkpoint hash (the account's single entry is overwritten at each checkpoint, so earlier values are read from the transactions); two signatures of the signer set valid at that ledger, each set derived from the trust root by the signer-change transactions (5.10, 5.11); inclusion and close time, online or from ledger evidence (5.16); no transaction of the account missing between the anchors relied on (5.16); second anchors.
9. **Recomputation (D2).** Rules re-run on disclosed intervals under the stated version; reconciliation; lot sums; AGC and range arithmetic (5.7); the exclusions of 5.9 over the lots, statements and position claims disclosed.
10. **Raw evidence (D3, confidential variant).** Interval energy from readings; readings re-derived from raw payloads; raw content IDs.
11. **Statement.** Fields against lots; tier, level and review status as recomputed; disclaimer present; CTR cited where doc 08 L-6 requires it.
12. **Status.** Corrections, withdrawals, disputes and revocations to `status_as_of`; online, to the latest anchored checkpoint.
13. **External references.** Format and content ID only (9.6).
14. **Report.** Per-check results, verdict, depth, limits.

**Verdict vocabulary.**

- Each check: `PASS`, `FAIL`, or `NOT_RUN` with a reason (`input_withheld`, `network_unavailable`, `not_applicable`).
- Each package: `FAILED` if any check fails; otherwise `PENDING` if an object is not yet under a confirmed anchor; otherwise `INCOMPLETE` if a check could not run for a missing input; otherwise `CONSISTENT`. Exit codes 1, 3, 4 and 0, with 2 for a run that could not start. Today the anchor reconciliation exits 0 for both RECONCILED and PENDING (`QWATT:anchor/reconcile-cli.js:20`); the contract reconciliation already separates them (`QWATT:ops/reconcile-v3.js:10`), and the proposal follows it.
```mermaid
flowchart TD
  A["Run every check"] --> B{"Any check FAIL"}
  B -- yes --> F["FAILED"]
  B -- no --> C{"Every object under a confirmed anchor"}
  C -- no --> P["PENDING"]
  C -- yes --> D{"Any check NOT_RUN for a missing input"}
  D -- yes --> I["INCOMPLETE"]
  D -- no --> K["CONSISTENT"]
```

- Each verdict carries a depth: **D1** integrity (steps 1 to 8 and 11 to 13), **D2** recomputation from disclosed intervals, **D3** recomputation from readings and raw evidence.
- "Verified" is not a verdict: the word belongs to accredited verification. Calculation re-runs keep doc 07's verdicts.
- Every report ends with one limits statement: the result shows that the files are unchanged since anchoring, which registered keys signed them and that the stated arithmetic holds; it does not show that a meter was accurate, that the energy was renewable, who owns any attribute, or that no other system records the same generation.

### 9.6 Who can verify what

|Means|What it can establish|What it cannot|
|---|---|---|
|**Public, cryptographic**: anyone with a public package and the toolkit (`Proposed`; legacy checks `Implemented and tested`)|Files unchanged since anchoring; anchored no later than a ledger's close; which registered keys signed, in which role, valid at that time; the authorization level; quantities that follow from disclosed intervals; no overlap among published ranges; status as of the checkpoint; withheld data fixed by commitments|Any fact about the physical world|
|**Confidential supporting documents**: a named recipient with the confidential variant (`Proposed`)|That withheld readings and raw payloads are the committed ones; recomputation at D3; the content of eligibility documents, contracts, declarations, calibration documents and identity checks; the complete lot chain of a measurement point|That a document is genuine, or that the installation matches it|
|**Physical inspection**: a person on site (`Requires external integration`)|That the meter exists, with its serial number, wiring, transformer ratio, seals and position relative to the inverter and other sources; that the enrolled gateway is the installed one; technology and capacity|Correct operation between visits|
|**Independent accredited verifier**: a body accredited for the scope (`Requires independent accreditation`; none is engaged)|An assurance statement on a statement or an emission claim under a named standard; metrological conformity of the meter; conformity of QWATT's process|QWATT can record the result as a `review` envelope, not create it|
|**External registry confirmation**: the registry or its Issuer (`Requires regulatory or registry authorization`)|That a recognised certificate exists, who holds it, and whether it was transferred, redeemed or cancelled there; that the device is registered there; that the generation is not registered twice in that registry|Absence of a duplicate in another registry (doc 08 Part C)|

## 10. Status table

|Element|Status|Phase|
|---|---|---|
|Strict integer canonical JSON; batch chain; v1 Merkle root; v1 statements with row proofs|`Implemented and tested` (SIM, VEC)|Exists|
|Per-batch anchoring (rebuild, publish-before-sign, 2/2/3); feed verification and reconciliation CLI|`Implemented and tested` (FAKE, TESTNET); operation `Implemented but not independently verified`|Exists|
|Browser verification pages|`Implemented but not independently verified`|Exists; extended in 2|
|Recomputation from raw readings inside the verifier|`Partially implemented` (doc 02 EX-11)|1|
|Soroban contract: accounting|`Implemented and tested` (VEC, TESTNET); not audited|Frozen (4.2)|
|Soroban contract: state lifetime, restore|`Partially implemented`; drill `To verify` (TV09-05)|0|
|QCJ-1, MT-1, tags, conformance vectors; signature envelopes, key registry, authorization levels; lot proposal and approved lot document|`Proposed`|1|
|Evidence log, registry log, checkpoint, format `cp1`|`Proposed`|1|
|Signer-set history, rotation, revocation, succession|`Proposed`|1; drills in 2|
|Gateway reading signatures|`Proposed`; hardware `Requires external integration`|3|
|External anchor signer named|`To verify` (TV09-03)|0|
|Second anchor: OpenTimestamps, RFC 3161|`Requires external integration`; `To verify` (TV09-12 to TV09-14)|2|
|Evidence package, both variants; portal extensions; toolkit|`Proposed`|2|
|Offline anchor evidence from history archives|`Proposed`; `To verify` (TV09-11)|2|
|Second verifier implementation|`Proposed`|5|
|Review envelopes by an independent auditor|`Requires independent accreditation` for the status "verified by accredited body"|5, 7|
|CTR references confirmed at a registry|`Requires regulatory or registry authorization`|6|
|Checkpoint anchoring on mainnet|`Proposed`, under 8.1|After 3|

## 11. TO VERIFY

|ID|Question|Who can answer|
|---|---|---|
|TV09-01|Do QCJ-1, MT-1 (the empty-tree value included) and the signature rules match RFC 8785, RFC 6962 and RFC 8032 as published? The three texts have no entry in the source register; doc 19 must add them once read|Engineering: RFC texts and test vectors|
|TV09-02|Does the existing strict canonicaliser give RFC 8785 bytes on valid integer input?|Engineering: differential test|
|TV09-03|Who is the external anchor signer, will they be named, and does one person hold both third keys (doc 11 TV11-01)?|Founders; the signer|
|TV09-04|Were the anchoring accounts' master keys kept, so that an account can be re-created after a reset?|Founders|
|TV09-05|Does the pinned tooling restore archived contract entries, how does the check page read one, and who acts before about 25 January 2027?|Founders; a testnet drill|
|TV09-06|Is the deployed instance's executable a Wasm hash equal to the built one?|Engineering: one ledger read|
|TV09-07|What would rent and an audit cost for a contract at mainnet settings, and is QWATT eligible for SDF's audit programme [R7:F1]?|Engineering: simulation; SDF|
|TV09-08|When will testnet be reset in 2027?|SDF announcements|
|TV09-09|Do the components on JS SDK 13.1.0 and 12.3.0 read Protocol 30 ledger data correctly?|Engineering: tests on testnet|
|TV09-10|Which primary source states that closed ledgers are not reorganised?|Engineering: protocol documentation|
|TV09-11|Which history-archive files show a transaction's inclusion offline, and how large are they? How large is the checkpoint chain and the account's transaction list that a package must carry after a year of hourly checkpoints?|Engineering: prototype|
|TV09-12|Does the date rule of Ley 19.799 touch QWATT records; are the signatures of 5.4 simple or advanced electronic signatures under that law; which accredited providers offer time-stamping, at what cost (doc 03 VA-24; doc 03a VB-19)?|Chilean counsel|
|TV09-13|What are the current status and renewal practice of RFC 3161 time-stamps?|Engineering: RFC texts; a provider|
|TV09-14|How available are OpenTimestamps calendars, how long does confirmation take in practice, and what Bitcoin data does offline verification of a proof need?|Engineering: a trial|
|TV09-15|Should the data-entry name follow SEP-18; do the wallets in use support SEP-53?|Engineering: SEP texts, wallet documentation|
|TV09-16|Can a signer change be signed in advance and stay valid while anchors keep using sequence numbers?|Engineering: protocol documentation; a testnet trial|
|TV09-17|Can a fixed 1,000-stroop fee miss the 60-minute bound under surge pricing?|Engineering: fee statistics|
|TV09-18|Are salted commitments, Merkle roots and the published entry stream of a household site personal data; does deleting data and salt answer an erasure request (doc 11 TV11-12)?|Chilean data-protection counsel|
|TV09-19|Will an Issuer, a registry, an auditor or a buyer read a QWATT package, and in what form?|Those parties (doc 13)|
|TV09-20|Do scheme rules treat a statement, an anchor or a testnet contract record as a competing instrument (doc 08 TV08-04)?|The scheme's Issuer; counsel|
|TV09-21|Does production serve commit `78e8e3c`?|Founders|
|TV09-22|Does the gateway hardware have a secure element, and what signing rate does it sustain (doc 11 TV11-17)?|Hardware supplier; engineering test|
|TV09-23|Does a classic transaction without sequence preconditions always carry the account's sequence number plus one, so that a gap in a package's list shows a missing transaction (5.16)? Do the SDK versions in use let the second service refuse any other precondition?|Engineering: protocol documentation; a testnet trial|
|TV09-24|Is the heads list published in full, and are per-site entry bodies published by default, with body hashes only where the site owner has not consented (5.6)? The study's shared positions do not say|Founders; docs 05 and 10; data-protection counsel (TV09-18)|
|TV09-25|Do the other documents adopt what this one adds to their objects: `lot_seq`, the lot proposal and the approved lot document (5.7; docs 05a, 06); the origin hash of a reading (5.4; doc 06 §4.4); succession as a detective control, not a preventive one (7.3; docs 10, 11)? Settled: doc 06 §4.8 states commitments, not hashes, for raw evidence objects in public packages; docs 05a §4.5 and 06 §5.6 carry `lot_seq`; docs 05a §4.7, 08 §B.6 and 12 §6.3 carry `package_sha256`; doc 02 §4 (EX-13) records the canonicaliser count of EL-03.|Editors of those documents; doc 15|
