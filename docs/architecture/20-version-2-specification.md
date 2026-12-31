# 20 · Version 2 Specification — first draft

| | |
|---|---|
| Document type | Specification (Version 2, first draft) |
| Status | Draft for founder review. Proposal, unsigned. Nothing in it is built. |
| Study date | 2026-12-30; this draft 2026-12-31 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f`; doc 15, sections 1 to 13 |
| Supersession | Supersedes nothing. Where this document and doc 15, sections 1 to 13, differ, doc 15 prevails until both founders adopt this document. Version 1 documents stay as doc 15 section 5.6 disposes of them. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

## 1. Purpose, standing and reading guide

This is the first draft of the one maintained specification that doc 15 CH-20 proposes and doc 16 BL-033 lists. It is meant to become normative for the build once both founders sign it. Until then it binds nobody.

1. Every design in it is a proposal. A sentence that restates doc 15 cites the passage; everything else is a proposal of the specification, marked `"proposal": true` in the definition files.
2. Doc 15 prevails over it, as the header says.
3. It adds no component, table, endpoint, key, role, gate or outside party to doc 15. Its counts are those of doc 15 §5.7.
4. The review in Annex A of doc 15 has not read it, nor has any person outside QWATT. It was written before the assistant policy was signed and before `main` was protected (doc 15 §10, EG-1 (b)).
5. Nothing of Version 2 is built. The repositories run on simulated data or one public dataset, on Stellar testnet. "No physical meter has been read" (`README.md`, section 1); the founders have not been asked whether the rig of August 2026 read a device.
6. Doc 15 CH-20 asks for tables "generated from the machine-readable definitions the code uses". A script (`tools/gen-spec-tables.py`) writes them from the definition files (`spec/*.json`); its check mode fails where a table differs from its file. No test or CI run calls it yet (section 35). No code reads the files yet; whether it will is a build decision this draft cannot show.
7. RFC 8785, RFC 6962, RFC 9162, RFC 8032, RFC 3161, the python-opentimestamps library sources and the README of the OpenTimestamps client were fetched on 2026-12-31 and read, at the passages cited, by the AI system that drafted this document. That is not the founders' reading of EG-1 (c): every borrowed rule stays subject to it.
8. Size: at most 30,000 whitespace-separated words (doc 15 CH-20), tables included, counted by the generator.

Readers: a founder, all; the criteria adviser, sections 8, 11, 12 and 15; the reviewer, 14 to 29; the author of the vectors, 3, 6 and 8 to 29 with the tables of 7, 30 and 31; the holder, 23.

## 2. Scope

### 2.1 What is specified

One site; one measurement point at the AC output of a PV-only inverter; one meter register read by one gateway; intervals, fourteen rules and holds; lots by period; one evidence log; a daily checkpoint with a second anchor and, only where the ledger anchor is kept, a ledger anchor; packages in two variants; one offline verifier.

### 2.2 Not part of this specification

Doc 15 withdraws or defers what follows (sections 2 and 5.4 to 5.6; CH-07, CH-09, CH-14). No field, state, verdict, rule, vector or example of this document uses any of it.

- Claim instruments: `ATTRIBUTE_ASSIGNED` allocations, any QWATT-side claim, assignment or transfer of an attribute, any unit denominated in energy, public evidence statements denominated in energy and a public feed of site data, the Soroban contract and its relay.
- Eligibility, tracking records, registry adapters and the registry port; matching and consumption; emission calculations (doc 15 CH-16); positions and dispositions; hourly quantities; the web application and its identity provider.
- The eighteen deferred rules and five detectors; estimated or substituted readings; battery, hybrid and DC-side sites; a second site; mainnet anchoring.
- The third anchoring signer, stand-in anchors, signer-set history, voiding of checkpoints, the approved generation counter.
- Tier T4 and basis `bound`; lot states `DISPUTED` and `WITHDRAWN`; the label `verified by accredited body`.

### 2.3 Gates

The core build starts after EG-1 (a), (b) and (c), and `ENV-C` after EG-3 to EG-5 (doc 15 §10), not restated here.

EG-1 (a) stands before "Any enquiry to an outside party other than counsel". The word is read as any message from a founder, or on a founder's behalf, to a named person or organisation outside QWATT that asks for an answer, a document or an act. Reading what a party has published is not one. Whether buying the bench meter is one is NOT STATED; the founders decide.

## 3. Conformance language, notation and types

**Words.** "must" marks what conformance requires, "must not" what it forbids, "may" what it permits. A present-tense sentence such as "the verifier prints" or "the tool refuses" is a requirement on the future build. A sentence with a citation `QWATT:path:line` describes code that exists at commit `78e8e3c`; `soroban:path:line`, code of qwatt-soroban at `bfedf5f`. A requirement citing doc 15 restates it; any other is a proposal of the specification.

**Status of a number.** Every numeric parameter carries `sourced`, `engineering default` or `placeholder`; "a placeholder may not decide" (doc 15 CH-15).

**NOT STATED (X).** No document gives it; X decides. Where X is "a later draft", the point is a format this specification owes: its next draft proposes and the founders adopt. Below the header "the reviewer" is the outside reviewer of doc 15 §7.

**Text forms.** One form each, in every object, message, receipt and report line.

- Time: `YYYY-MM-DDThh:mm:ssZ`, UTC, whole seconds. Day: `YYYY-MM-DD`, UTC.
- Hash: 64 lower-case hexadecimal characters. Key identifier: the public key in that form.
- Raw content identifier: `raw:sha256:` followed by 64 lower-case hexadecimal characters.
- Identifier of a party, site, measurement point or device: `^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$`.
- Integer: absolute value at most 2^53 − 1; a register count is a digit string (section 6.1, rule 6).
- Energy: integer mWh, in a member whose name ends in `_mwh`.

**Notation.** ‖ joins byte strings; 0x00 is one zero byte; SHA-256(x) is the 32-byte digest of x; a tag is ASCII text.

**Definition files.** A generated table renders one definition file. Where prose and a file differ, the file prevails.

**Conformance.** An implementation conforms if it gives the stated result on every conformance vector of section 29. No implementation and no vector exists.

## 4. Actors, roles, keys and environments

### 4.1 The founders and the six roles

"The six roles in use are `platform_operator`, `site_owner`, `meter_operator`, `data_provider` (the gateway), `technical_verifier` (the other founder, labelled `internally reviewed`) and `independent_auditor` (witness, criteria adviser and reviewer, each for a stated scope). The trust-root holder is a custody function, not a role" (doc 15 §5.5). Who holds `meter_operator` is NOT STATED; the founders decide.

### 4.2 Outside functions

Doc 15 sections 2 and 7 name nine outside functions (site owner, who is the declarant; installer; calibration laboratory; commissioning witness; criteria adviser; reviewer; trust-root holder; author of the sealed vectors; Chilean counsel) and two single acts (witnessing the signature attempt of EG-1 (b); repeating the gate run of EG-4). Nobody is engaged. One party holds one function, with three exceptions (doc 15 §7): the holder may be counsel, if counsel may confirm a receipt to a third party; the author of the vectors may be the adviser; the persons of the single acts may be one person and any outside party. That gives seven to eleven outside parties.

The founders may not sign "The commissioning record, the seal register, any display reading, a clock-offset measurement, the load-test record, the approval of the criteria, the opinion, the owner's declaration, and the lifting of stop rules ST-3 to ST-6. They may not waive the inspection without notice or be told its date" (doc 15 §7).

### 4.3 Keys

The design has five keys on QWATT's side, three where the ledger anchor is dropped at EG-4 (doc 15 CH-12). Each quoted meaning is doc 15 §8.

- Gateway device key (`gateway`), one: an encrypted file on the device, enrolled at commissioning. "This device image sent this segment. Raises no tier". It signs segments only.
- Personal approval key (`personal`), two: each founder's touch-required hardware security key. "This person approved this digest". It signs the acts doc 15 §5.4 lists and the notice of trust roots (section 23).
- Anchoring service key (`anchoring`), two, only where the ledger anchor is kept: an encrypted file on each founder's host, unlocked by the founder at service start. "This host's service agreed to anchor this checkpoint hash". It signs the daily ledger transaction.

"There will be no operator service key" (doc 15 CH-12). Anchoring keys have no scheduled rotation. A spare personal key is not decided (TV15-12; doc 15 §13.3); none is assumed.

### 4.4 Environments

`ENV-A` holds synthetic data with injected faults, `ENV-B` replayed historical measurements and public datasets, `ENV-C` continuous readings from one physical site (doc 13 §1.1), only after EG-3. Each site and each gateway key belongs to one environment; a personal key is enrolled in the log of each environment it signs in, and a signature made in one is void in another (doc 09 §5.4). The five keys are those of `ENV-C`: which keys sign in `ENV-A` and `ENV-B`, where CI cannot touch a hardware key, is NOT STATED (the founders). A founder's home "may host a field trial only": it is capped at T2, labelled "self-reported by the operator", takes "no declaration of claim status" and is "not counted as `ENV-C`" (doc 15 CH-08). Doc 15 names no fourth environment: the `env` value of a field trial, and how the tools mark it and refuse a `claim_status` declaration, are NOT STATED (the founders).

### 4.5 Limit

Outside parties hold no QWATT key and sign their own documents, never with QWATT's tools (doc 15 §5.4).

## 5. Containers and data path

The diagram shows the containers of doc 15 §5.2.

```mermaid
flowchart TB
  subgraph SITE["Site"]
    MTR["Meter, not chosen"]
    GWA["Gateway agent and spool, proposed"]
  end
  subgraph HOST1["Host 1"]
    ING["Ingestion endpoint, proposed"]
    MODS["Modules ingest, energy, lots, evidence, extending existing code, proposed"]
    PROP["Anchoring proposer, exists, daily checkpoint proposed"]
  end
  subgraph HOST2["Host 2"]
    SECS["Second service, exists, with its own copy of the entries, proposed"]
  end
  DBS["Database, 19 tables, proposed"]
  RAWS["Raw store with second copy, proposed"]
  CLI["Operator tool, proposed"]
  FEED["Feed, exists for batches, checkpoint files and mirror on host 2 proposed"]
  ANC2["Second anchor, proposed"]
  LEDG["Testnet account, exists, new account for ENV-C if the ledger anchor is kept"]
  HOLD["Holder, not engaged"]
  VFY["Offline verifier, module verify, exists for batches only"]
  MTR --> GWA
  GWA -->|"signed segments"| ING
  ING --> RAWS
  ING --> MODS
  MODS --> DBS
  CLI -->|"signed records"| MODS
  MODS --> PROP
  PROP -->|"proposed checkpoint"| SECS
  SECS -->|"same hash"| PROP
  PROP --> ANC2
  PROP --> FEED
  SECS -->|"co-signed transaction"| LEDG
  PROP -->|"hash, daily"| HOLD
  SECS -->|"hash, daily"| HOLD
  MODS -->|"package"| VFY
```

The eleven steps of doc 15 §5.3, with the sections that specify them:

1. Meter accumulates energy in its register (section 8).
2. Gateway reads the register each poll period (section 9).
3. Hash-linked spool, signed segments (section 9).
4. Ingestion: signature, sequence, bytes stored unchanged, readings (section 10).
5. Intervals, fourteen rules, holds (sections 11 to 13).
6. Two persons resolve a hold (section 13).
7. One founder proposes a lot, the other approves (section 16).
8. Daily checkpoint, agreed by host 2 before it leaves QWATT (sections 20 to 23).
9. Confidential package to the owner (section 25).
10. QWATT's verifier, run by anyone: "reproduction, not independent verification" (sections 26 to 28).
11. Outside recomputation and display closure by the reviewer (sections 14 and 27).

Existing code the build changes includes the register poll (`QWATT:ingest/adapters/modbus.js:152`), the batch chain (`QWATT:batch/assemble.js:217-269`), the anchoring transaction check (`QWATT:anchor/tx.js:121-168`) and the batch verifier (`QWATT:batch/verify.js:179`). No part labelled proposed exists in the form specified here; four of the five modules extend existing code (doc 15 §5.2).

## 6. Cryptographic profile

"The cryptographic profile will be fixed before any object of the new format is hashed" (doc 15 CH-13). SHA-256 is the only hash function and Ed25519 the only signature algorithm (doc 18 ADR-012).

### 6.1 Canonical form `QCJ-2`

`QCJ-2` is the form QCJ-1 of doc 09 §5.1 with four changes: top-level members (rule 2), large integers (rule 6), strings (rule 7) and binary values (rule 11). It is stricter than RFC 8785; that its output equals that of an RFC 8785 implementation is not claimed and is untested (TV09-02 of doc 09). The build has exactly one canonicaliser, starting from `QWATT:protocol/evidence.js:31-54`. A clause followed by an RFC 8785 section is that RFC's rule; every other clause is a restriction of this profile.

1. UTF-8 (RFC 8785 §3.2.4); no whitespace between tokens (RFC 8785 §3.2.1); no byte-order mark or trailing newline.
2. The top level is one object. A segment, lot, record, entry body, checkpoint and manifest have members `schema` and `v`; an envelope has them inside `protected`; another object has the members its section lists.
3. Member names match `^[a-z][a-z0-9_]{0,63}$`, are unique (RFC 8785 §3.1) and are sorted at every depth by byte value, for such names the order of RFC 8785 §3.2.3.
4. Literals are `true`, `false`, `null` (RFC 8785 §3.2.2.1).
5. An integer is `0` or `-?[1-9][0-9]*`, of absolute value at most 2^53 − 1: no fraction, exponent, leading zero, plus sign or `-0`.
6. A value that can exceed rule 5 is a string matching `^(0|[1-9][0-9]{0,18})$`, at most 9223372036854775807; a schema types each member once.
7. A string holds only U+0020 to U+007E; the quote is written `\"`, the backslash `\\`, all else as is (RFC 8785 §3.2.2.2). Another character is refused, never normalised, at the door by rule DQ-026 (doc 18 ADR-013); such text belongs in a raw-store document.
8. Schemas are closed: every listed member present, no other member, `null` only where the schema allows.
9. Array order is significant and never changed (RFC 8785 §3.2.3); the schema states it.
10. Time has the one form of section 3.
11. Binary values are lower-case hexadecimal: hash 64 characters, public key 64, signature 128.
12. A quantity appears once, as an integer with its unit in the member name.
13. A reader parses strictly, serialises again and compares bytes: a difference is a failure, and a hash is taken over the bytes received. Strict parsing refuses invalid UTF-8, a duplicate name and any value that breaks rules 3 to 11.

### 6.2 Hashes, tags, commitment and raw identifier

**Object hash.** SHA-256(tag ‖ 0x00 ‖ `QCJ-2` bytes): for a tag of t bytes, bytes 0 to t − 1 are the tag, byte t is 0x00, the canonical bytes follow. An object never contains its own hash. The twelve tags, each with what follows the zero byte and the owning section:

- `QWATT/signature/v1`: `protected` of an envelope; signed, not hashed (6.3).
- `QWATT/envelope/v1`: an envelope (6.4).
- `QWATT/record/v1`: a record (19).
- `QWATT/commit/v1`: salt ‖ record hash, raw bytes (19).
- `QWATT/log-entry/v1`: an entry body (19).
- `QWATT/log-link/v1`: previous entry hash ‖ body hash, raw bytes (19).
- `QWATT/checkpoint/v1`: a checkpoint (20).
- `QWATT/segment/v1`: a segment (9).
- `QWATT/interval/v1`: an interval (11).
- `QWATT/rule-inputs/v1`: the inputs of a rule decision (12).
- `QWATT/lot/v1`: a lot (16).
- `QWATT/manifest/v1`: a manifest (25).

A tag must not equal a prefix of the existing code: `QWATT/statement/v1`, `QWATT/row/v1`, `QWATT/merkle/v1`, `QWATT/issuance/v1/retire` (`QWATT:protocol/statements.js:12-15`), `QWATT/issuance/v1/accrue`, `QWATT/site/v1` (`QWATT:relay/accrual.js:37-38`) and, in qwatt-soroban, `QWATT/batch/v1` (`soroban:model/model.mjs:24`).

**Salted commitment.** SHA-256(`QWATT/commit/v1` ‖ 0x00 ‖ salt ‖ record hash), 80 bytes of input: 0 to 14 the tag, 15 the zero byte, 16 to 47 the salt, 48 to 79 the record hash as raw bytes. The salt is 32 random bytes drawn when the entry is written. It is the construction of doc 09 §5.2, used in one place, the `record` member of a log entry body (section 19): the public variant carries "salted commitments" (doc 15 CH-03).

**Raw content identifier.** Its 64 characters are the SHA-256 of the stored bytes, with no tag in the hash input, so that any standard tool reproduces it. The "separate prefix for raw content identifiers" (doc 15 CH-13) is thus read as a prefix in the identifier text. A raw identifier is never accepted where an object hash is expected, or the reverse.

### 6.3 Signature and acceptance rule

Ed25519 of RFC 8032 §5.1, the pure variant: no context, no pre-hash. The signed message M is `QWATT/signature/v1` (18 bytes) ‖ 0x00 ‖ `QCJ-2` bytes of the envelope's `protected` object. A signature is accepted only if every step holds:

1. The public key A has 32 bytes and the signature 64, R then S.
2. S, a little-endian integer, is below L (RFC 8032 §5.1.7, step 1).
3. A and R decode as points (RFC 8032 §5.1.3): y is below p, a square root exists, and x = 0 does not come with sign bit 1.
4. Neither A nor R has small order: [8]P is the neutral element for neither. Proposal; RFC 8032 does not require it.
5. k is SHA-512(R ‖ A ‖ M) as a little-endian integer (RFC 8032 §5.1.7, step 2).
6. [S]B = R + [k]A', the equation RFC 8032 §5.1.7, step 3, calls sufficient. The equation multiplied by the cofactor 8 is not used. Proposal.

RFC 8032 §5.1.7 allows either equation, so steps 4 and 6 stand only once vectors on which libraries differ pass on two independent libraries (doc 16 BL-034). Such a set holds at least: S equal to L and above it; y not below p in A, and in R; a small-order A; a small-order R; a signature valid under the cofactor equation only.

### 6.4 Envelope

An envelope is one object with two members: `protected`, and `sig`, the signature as 128 hexadecimal characters. `protected` has exactly ten members: `schema` (`qwatt.envelope`), `v` (1), `alg` (`ed25519`), `env` (that of the signed object), `purpose`, `payload_type` (the `schema` value of the signed object), `payload_hash` (its object hash), `key` (the signer's key identifier), `role` and `signed_at` (the signer's clock, a claimed time that decides nothing).

Purposes: `origin`, the gateway key over a segment; `record`, a personal key over a record, as only or first signer; `propose`, a personal key over a lot or the record of a hold resolution; `approve`, a second personal key over what the first signed; `reject`, a second personal key over a lot it refuses; `key_event`, a personal key over a key event record; `manifest`, the builder's key over a manifest. Sections 16 and 19 say which envelopes an act needs.

Roles, a proposal read from doc 15 §5.5: `data_provider` with `origin`, `technical_verifier` with `approve` and `reject`, `platform_operator` otherwise. Outside parties make no envelope.

### 6.5 Merkle rule `MT-1`

`MT-1` is the Merkle Tree Hash of RFC 6962 §2.1, the same in RFC 9162 §2.1.1 with SHA-256 as its HASH, over an ordered list of n values, each a 32-byte hash, a restriction of this profile. For n = 0 the root is SHA-256 of the empty string; for n = 1, SHA-256(0x00 ‖ value); for n > 1, SHA-256(0x01 ‖ root of the first k values ‖ root of the other n − k), k being the largest power of two smaller than n. Only the tree hash is borrowed: no signed tree head, no consistency proof, no transparency log, and no inclusion proof, since a package carries whole days. The one tree is the checkpoint root (section 20).

### 6.6 Identifiers

A key is named by its public key; a party, site, measurement point or device by an identifier chosen at enrolment (section 3). A database row number never enters a hashed object.

### 6.7 What stays open

TV15-12: if a touch-required hardware key cannot sign the message of section 6.3, the envelope needs a second form and sections 6.3 and 6.4 reopen. Steps 4 and 6 of section 6.3 wait for the vectors, TV09-02 for a test, the whole profile for the reading at EG-1 (c). The archived tool for the existing batch format (doc 15 CH-13) is not specified here.

## 7. Glossary and constants

- Slot: one span of `slot_s` seconds on the UTC grid.
- Boundary: the instant between two slots.
- Coarse interval: one interval over several slots.
- Segment: the readings object the gateway signs.
- Record: the `QCJ-2` object of one act.
- Entry: one hash-chained item of the evidence log.
- Checkpoint: the object closing one UTC day of entries.
- Anchor: an outside record bounding when a checkpoint hash existed.
- Second anchor: the mandatory anchor, independent of Stellar testnet.
- Proof: the second-anchor file for one hash.
- Receipt: the holder's numbered list of arrivals.
- Trust root: a value the verifier's user supplies.
- Hold: a reason a span may not enter a lot.
- Lot: one measurement point's energy over one period.
- Superseding lot: a lot replacing an approved lot.
- Tier: T0 to T3, the measurement evidence behind a lot.
- Occasion: commissioning, visit, inspection without notice or close-out.
- Record-only: of a rule decision, recorded and changing nothing.
- Typed exception: one of five recorded deviations.

Status values of the table: `fixed by doc 15`, `engineering default`, `placeholder`, `measured on the bench`, `proposal` or `NOT STATED`. A value shown beside `NOT STATED` is the one doc 15 uses, kept until the decision.

<!-- gen:constants -->

| Name | Value | Unit | Status | Source | Note |
|---|---|---|---|---|---|
| `slot_s` | 300 | s | NOT STATED | doc 15 CH-07 item 7 (as an example); doc 06 section 5.4 N-1 | 300 s is the only slot length doc 15 uses. The value for ENV-C is a field of the measurement point; the founders decide after the bench read, with the adviser |
| `poll_period_max_s` | 10 | s | engineering default | doc 15 CH-07 item 6 | A required field of the device profile; never more than one tenth of the slot. Awaits the bench read |
| `boundary_window` | 1 | poll period | fixed by doc 15 | doc 15 CH-07 item 6 | A slot boundary takes the last read at or before it within one poll period; otherwise the boundary is a gap |
| `boundary_test_offset_s` | 2 | s | fixed by doc 15 | doc 15 CH-07 item 6 | Unit tests place reads 2 s before and 2 s after a boundary |
| `clock_limit_s` | 60 | s | engineering default | doc 15 CH-07 item 7 | On a 300 s slot: one fifth of the slot. Read by the specification as the outer limit of DQ-005. Parameter drift_max_s of DQ-005 |
| `record_only_days` | 30 | UTC days | fixed by doc 15 | doc 15 CH-15 and section 5.4 | First 30 days of ENV-C. Counted, as a proposal, from the UTC day of the log entry of the commissioning device event |
| `energy_unit` | 1 | mWh | fixed by doc 15 | doc 15 CH-14; doc 18 ADR-005 | Intervals and lots are integer milliwatt-hours |
| `register_max` | 9223372036854775807 | count | fixed by doc 15 | doc 06 section 4.7 RS-05 | A register value is stored as a 64-bit integer (doc 15 section 5.8); the bound is that of doc 06, RS-05 |
| `step_mwh` | none | mWh per count | measured on the bench | doc 15 CH-07 item 10 and section 5.8 | Device profile fact. Must be a whole number of mWh (proposal) |
| `register_modulus` | none | count | measured on the bench | doc 15 CH-07 item 10 and section 5.8 | Device profile fact, recorded beside the register width |
| `bench_read_weeks` | 2 | weeks | fixed by doc 15 | doc 15 CH-07 item 10 and section 13.3 | At least two weeks, four with the fallback window; at least 1,000 register steps |
| `checkpoints_per_day` | 1 | per UTC day | fixed by doc 15 | doc 15 CH-11 |  |
| `anchoring_hour` | 6 | hour UTC | engineering default | doc 15 CH-11 | The run for day D starts at this hour on day D+1 |
| `second_anchor_max_delay_h` | 48 | h | engineering default | doc 15 section 6.2 | From the end of the UTC day of the checkpoint; fixed in the signed criterion |
| `holder_arrival_max_h` | 48 | h | proposal | doc 15 CH-11 (30 hours at the default hour) | With no miss recorded, a checkpoint hash reaches the holder at most 48 h after the start of the UTC day whose entries it covers; about 30 h at anchoring hour 6 |
| `spike_window_days` | 14 | UTC days | fixed by doc 15 | doc 15 section 6.2 | First 14 consecutive UTC days of the bench read; the fallback is tried once on the next 14 |
| `receipt_interval` | 1 | week | NOT STATED | doc 15 CH-11 item 5 | Weekly in doc 15 CH-11 item 5; doc 15 Annex A.7, point 5, keeps the interval open (TV16-15): the founders and the holder decide in the holder's terms at EG-5 (b) |
| `ledger_tx_per_day` | 1 | transaction | fixed by doc 15 | doc 15 section 6.2 | Only where the ledger anchor is kept: one manage_data operation, base fee 1,000 stroops, 0.0365 XLM a year |
| `account_signers` | 2 | signers of weight 1 | fixed by doc 15 | doc 15 CH-12 | Only where the ledger anchor is kept: all thresholds 2, master weight 0 |
| `spool_retention_days` | 30 | days | fixed by doc 15 | doc 15 CH-17 and section 5.8 | At least 30 days of reads |
| `storage_lock_days` | 30 | days | engineering default | doc 15 CH-06 and section 5.8 | At most 90. Awaits counsel at EG-3 |
| `keys` | 5 | keys | fixed by doc 15 | doc 15 CH-12 | The keys of ENV-C; 3 if the ledger anchor is dropped at EG-4. A spare personal key is undecided (TV15-12) |
| `load_test_ratio` | 3 | ratio | fixed by doc 15 | doc 15 CH-07 item 9 | A reference qualifies if its stated uncertainty is at most one third of the class limit of the meter |
| `pc3_ceiling` | 5 | % | placeholder | doc 15 section 7 PC-3 | The adviser sets it in the criteria file |
| `specification_max_words` | 30000 | words | fixed by doc 15 | doc 15 CH-20 | Counted as whitespace-separated words of the Markdown file, generated tables included (proposal) |
| `hash_function` | SHA-256 |  | fixed by doc 15 | doc 18 ADR-012; doc 09 section 5.2 | Subject to the reading of the texts at EG-1 (c) |
| `signature_algorithm` | Ed25519 |  | fixed by doc 15 | doc 18 ADR-012; RFC 8032 section 5.1 | The pure variant, no context, no pre-hash (proposal). Subject to TV15-12 |
| `canonical_profile` | QCJ-2 |  | proposal | doc 15 CH-13; doc 09 section 5.1 | QCJ-1 of doc 09 with the restricted repertoire; a new name because the behaviour changes |
| `merkle_rule` | MT-1 |  | fixed by doc 15 | doc 09 section 5.3; RFC 6962 section 2.1 | Leaf SHA-256(0x00 \|\| value), node SHA-256(0x01 \|\| left \|\| right). Subject to the reading at EG-1 (c) |
| `repertoire` | U+0020 to U+007E |  | proposal | doc 15 CH-13 | Every string inside a hashed object |
| `raw_id_prefix` | raw:sha256: |  | proposal | doc 15 CH-13 | The separate prefix is in the identifier text, so that a standard tool reproduces the hash of a file |
| `tag_signature` | QWATT/signature/v1 |  | proposal | doc 09 section 5.4 | Each tag is followed by one zero byte |
| `tag_envelope` | QWATT/envelope/v1 |  | proposal | doc 09 section 5.2 |  |
| `tag_record` | QWATT/record/v1 |  | proposal | specification |  |
| `tag_commit` | QWATT/commit/v1 |  | proposal | doc 15 CH-03; doc 09 section 5.2 | Salted commitment to a record hash; salt of 32 random bytes |
| `tag_log_entry` | QWATT/log-entry/v1 |  | proposal | doc 09 section 5.2 |  |
| `tag_log_link` | QWATT/log-link/v1 |  | proposal | doc 09 section 5.2 |  |
| `tag_checkpoint` | QWATT/checkpoint/v1 |  | proposal | doc 09 section 5.2 |  |
| `tag_segment` | QWATT/segment/v1 |  | proposal | specification |  |
| `tag_interval` | QWATT/interval/v1 |  | proposal | specification |  |
| `tag_rule_inputs` | QWATT/rule-inputs/v1 |  | proposal | doc 09 section 5.2 |  |
| `tag_lot` | QWATT/lot/v1 |  | proposal | specification |  |
| `tag_manifest` | QWATT/manifest/v1 |  | proposal | specification |  |
| `exit_not_started` | 2 | exit code | proposal | doc 09 section 9.5 (Version 1 verifier) | The run could not start; no verdict |

<!-- /gen:constants -->

## 8. Device profile and bench record

Sections 8 to 15 are proposals; nothing in them is built.

A device profile is a `QCJ-2` file (section 6) in the raw store. `import attachment` stores it and `enrol` names it. Its raw identifier is the `profile` column of the `device` row and the `profile` member of every segment header (section 9). The inverter's profile has the same members for its energy register.

Required members (the names are proposals). Each value: measured on the bench (BL-032); no value until then.

- `step_mwh`: mWh per count, a whole number.
- `register_width_bits`: width of the register.
- `register_modulus`: the count at which the register wraps, a digit string (section 6.1, rule 6); a register whose modulus is above 9223372036854775807 is, as a proposal, refused at procurement.
- `poll_period_s`: at most 10 (engineering default), never more than one tenth of the slot.
- `register_map`: address, word order, signedness.
- `serial_readback`: how the serial number is read.
- `standby_mw`: standby draw from the datasheet.
- `display_step_mwh`: one step of the display.
- `type_test_document`: a raw identifier, or null.

A meter that "exposes only a floating-point or derived register over the protocol" is refused at procurement (doc 15 CH-07, item 5). So is, as a proposal, one whose step is not a whole number of mWh. The width is never used to infer the modulus.

The bench read lasts at least two weeks, four with the fallback window, "with register step, width, wrap and reset behaviour, clock drift and link loss recorded, and with the protocol register compared with the display over at least 1,000 register steps" (doc 15 CH-07, item 10).

A new profile is a device event (section 14); the `device` row and the old file stay. Which of the seven types carries it is NOT STATED (a later draft).

Today the register maps allow a 32-bit float (`QWATT:ingest/lib/registermap.js:50`); they give each field a type and a word count, but no modulus and no serial-number read-back.

## 9. Gateway agent, spool and segment

The gateway reads the meter register and the inverter's energy register every `poll_period_s`, records each read time from its own clock, and appends the reads to a hash-linked spool that holds at least 30 days. The spool is cut into segments; a segment is the reading record and the only object the gateway signs.

| Member | Form and meaning |
|---|---|
| `schema` | `qwatt.segment` |
| `v` | Integer 1 |
| `env` | `ENV-A`, `ENV-B` or `ENV-C` |
| `device` | Identifier of the gateway |
| `sequence` | Integer; 1 for the first segment, then plus 1 |
| `previous` | Segment hash of the segment before; 64 zeros in the first |
| `image_hash` | Hash of the device image, as the device reports it |
| `clock` | Object: `source` (text), `synchronised_at` (time), `offset_s` (integer, the gateway's own estimate) |
| `sources` | Array, one object per device read: `device`, `serial` (read back at the start of the segment), `profile` (raw identifier) |
| `readings` | Array in read order. Each object: `ch` (`meter` or `inverter`), `t` (read time), `count` (digit string), `raw` (the register words as read, hexadecimal) |

Segment hash = SHA-256(`QWATT/segment/v1` ‖ 0x00 ‖ `QCJ-2` bytes of the object). The gateway signs it in one envelope of purpose `origin` (section 6); no reading has its own signature. The request body is the object `{segment, envelope}`, and its bytes are the raw object. Inside a hashed object a segment is named by its segment hash, and a reading by segment hash and position in `readings`; the raw identifier names the stored body.

A segment closes at a slot boundary. Its length is a field of the gateway configuration with no default: NOT STATED (the founders, after the bench read). Also NOT STATED (a later draft): the values of `clock.source`, the sign of `offset_s`, and whether a position counts from 0 or 1.

Serial read-back. "The serial number is read back in every session" (doc 15 §5.4); a session is read as one segment.

Image hash. The device's own report, "compared with the list of released images and shown as a self-report"; the hash is also recorded at commissioning and at each visit (doc 15 CH-12). Where the list of released images is kept is NOT STATED (the founders).

Back-fill. During a link loss the gateway keeps reading and spooling; afterwards it sends the undelivered segments in `sequence` order. A sequence range never delivered is a spool gap (section 24).

Signature and key. The gateway's signature (section 4.3) does not mean that a meter produced the values. The key is rotated "only at a visit, after the spool has been drained and the receipt confirmed" (doc 15 §5.8), by `record key event`.

## 10. Ingestion and reading states

The ingestion endpoint has one operation, submit a spool segment (doc 15 §5.4). Module `ingest` handles a request in this order.

1. Authenticate (DQ-027). The envelope must verify under the acceptance rule of section 6, its `payload_hash` must equal the segment hash, and its key must be an enrolled gateway key, retired or not (section 19).
2. A body equal byte for byte to a stored body is answered as stored and writes nothing.
3. Check the chain (DQ-027): no other segment is stored under this `sequence`; where the segment one lower is stored, `previous` must be its hash, and where the segment one higher is stored, that segment's `previous` must be this segment's hash. A segment after a missing range is stored; the range is `SEQUENCE_GAP` of DQ-001 and, once the spool retention has passed since the day of that segment's receipt entry, a spool gap (section 24). This is a proposal: doc 06 §4.3 takes segments in order only.
4. Store the bytes unchanged in the raw store.
5. Parse (DQ-026). A failure in the header refuses the segment. A failure in one reading makes that reading `REJECTED_SCHEMA`.
6. Insert each reading as `RECEIVED` and move it once, in the same transaction, to `ACCEPTED`, `REJECTED_SCHEMA`, `REJECTED_AUTH` or `DUPLICATE` (state table, section 31).
7. Append one `segment_receipt` entry (section 19), with result `stored` or `held`.
8. Answer stored or refused, with the lowest sequence number not stored (doc 06 §4.3 has the next expected). Transport, path and byte form of the answer are NOT STATED (a later draft).

A request that fails step 1 or 3, or from which no segment and envelope can be read, is refused and "logged by hash and size only" (doc 15 §5.8) in the operational log: no raw object, no reading, no rule decision, no log entry.

`REJECTED_AUTH` is for a segment whose key is enrolled, but not for the device or the environment its header names. `DUPLICATE` is for a reading that repeats, in another segment, the device, channel, read time and count of an earlier one. This is a proposal: doc 16 BL-038 words it "a repeated segment recorded as `DUPLICATE`".

A segment that arrives after the key event that retires its key (`rotate` or `exposure`) is stored. Its readings are `ACCEPTED`, its receipt says `held`, and a hold `KEY_REVOKED` covers its span (doc 15 §5.8). Log order decides, not a clock.

Readings and raw objects are append-only by trigger (doc 15 §5.4). Whether a segment refused at step 5, whose bytes are stored, gets a receipt entry is NOT STATED (a later draft).

```mermaid
sequenceDiagram
  participant G as Gateway agent, proposed
  participant I as Module ingest, proposed
  participant R as Raw store, proposed
  participant D as Database, proposed
  participant L as Evidence log, proposed
  G->>I: segment and envelope
  I->>R: bytes unchanged
  I->>D: readings
  I->>L: segment receipt
  I-->>G: stored
  G->>I: bad signature
  I-->>G: refused, hash and size logged
```

## 11. Intervals

Slots. A slot is `[k × slot_s, (k+1) × slot_s)` counted from the Unix epoch in UTC. `slot_s` is a field of the measurement point and divides 86,400. Its value for `ENV-C` is NOT STATED (the founders after the bench read, with the adviser); examples use 300 s. No local time and no time-zone data enter any computation.

Boundary rule: "a slot boundary will take the last read at or before it within one poll period, with the read time recorded; otherwise the boundary will be a gap" (doc 15 CH-07, item 6). The reading of boundary `b` is the last `ACCEPTED` reading of channel `meter` with read time `t` such that `b − poll_period_s ≤ t ≤ b`. Unit tests "place reads 2 s before and 2 s after a boundary": the first is its boundary reading, the second is not.

Energy. Energy = (count at the end boundary − count at the start boundary) × `step_mwh`, an integer in mWh. A negative difference is never clamped and never stored; the existing code clamps it (`QWATT:ingest/lib/normalize.js:199`). It is a wrap or a regression:

- Wrap (DQ-012, class `ROLLOVER`): the difference is taken modulo `register_modulus`.
- Regression (DQ-011): the energy is null until the hold is resolved. How it is then fixed is NOT STATED (the founders with the adviser).

Gaps. The slots between two known boundaries form one coarse interval with `slot_count` above 1. It carries the whole register difference, so no energy is invented or dropped. It enters a lot only if it lies wholly inside the lot's period and is not longer than `max_coarse_s`. The known limit: "Daytime omission inside a coarse interval | Not detected by any active rule" (doc 15 §5.8).

Channels. Only the meter channel forms `interval_version` rows. The inverter's slot energy, computed in the same way, is an input of DQ-015 and is kept in the hashed inputs of that decision. An interval carries no tier.

Interval object. One `QCJ-2` object; interval hash = SHA-256(`QWATT/interval/v1` ‖ 0x00 ‖ its bytes). Members (the names are proposals):

- `measurement_point`: identifier.
- `slot_start`: time, a slot boundary.
- `slot_count`: integer, 1 or more.
- `version`: integer, from 1 per measurement point and `slot_start`.
- `energy_mwh`: integer, or null.
- `start_reading`, `end_reading`: each an object of `segment` (segment hash) and `position`.

It holds no state and no host clock; the existing record holds a value taken from the host clock (`QWATT:ingest/lib/normalize.js:218`).

Versions. When the boundary readings of a slot change, for example after a late segment, a new version is formed and starts at `NORMALIZED`. The earlier version keeps its state (doc 06 §5.2). At most one version covering a slot is current, and current coarse intervals must not overlap.

States (state table, section 31). `RECONCILED` means "only that rule DQ-015 compared the interval with the second source and found it inside tolerance" (doc 15 §5.4). A comparison made in the record-only window leaves the interval `VALIDATED`.

Display closure. Over a span between two display readings, PC-1 sums the current version of every slot, "in every state" (doc 15 CH-07, item 3). A span that holds a null energy is listed apart and cannot be closed.

## 12. Rule engine and the fourteen rules

### 12.1 Engine

The engine is a pure function of its inputs, the rule set and the parameter file. It reads no clock, no network and no random source (doc 06a §2.1). Arithmetic is on integers only: mWh, mW, seconds and parts per million, with floor division. The one exception is the solar elevation of DQ-010: it is stored as an integer in millidegrees among the hashed inputs of the decision, and the verifier decides on the stored integer without recomputing it, because no function is pinned (TV15-10).

Rules run in stages 1 to 5. A deciding `REJECT` stops later stages for that subject; later rules record `SKIPPED` with reason code `skipped.upstream`. A `QUARANTINE` stops nothing (doc 06a §2.2).

One `rule_decision` is written per rule and subject, whatever the outcome (doc 15 §5.8). `inputs_hash` = SHA-256(`QWATT/rule-inputs/v1` ‖ 0x00 ‖ `QCJ-2` bytes of the object of the inputs read). The members of that object for each rule, and the reason code of a decision in which no class fired, are NOT STATED (a later draft). So are the log position at which a rule runs, the moment a `day` subject is judged and the time that places a decision inside the window; a refused request (section 10) gets no decision.

A decision carries `decides`. It is false:

1. inside the record-only window of its rule, "the first 30 days of `ENV-C`" (doc 15 CH-15). DQ-005 has one for its warning band, DQ-010 and DQ-015 for every class. As a proposal the window runs for 30 UTC days from the day (section 19) of the log entry of the first device event with occasion `commissioning`, and `ENV-A` and `ENV-B` have no window;
2. whenever a parameter that the fired class, or a `PASS` of DQ-015, rests on has status `placeholder`. As a proposal `reason_code` is then the rule's code, one space and `param.placeholder`.

A decision that does not decide changes no state and opens no hold. A deciding `QUARANTINE` opens a hold (section 13); a deciding `REJECT` rejects the subject; `INFO` and `WARN` open no hold and reject nothing; what a class does besides is in its Outcome (12.3).

There is one parameter file per release. A Version 1 default enters as `placeholder` unless doc 15 calls it an engineering default. As a proposal, `k_ac_ppm`, `hard_factor` and `max_coarse_s` enter as `engineering default`, because doc 15 has their rules decide from the first day. Raising a status is a release. Rule set, parameter file and criteria file are released as section 19 states; in `ENV-C` after commissioning a release decides nothing until the adviser has approved its files.

### 12.2 Points of the rules on the pilot

The Inputs and Outcome columns of 12.3 carry what changes against the cards of doc 06a. DQ-005 applies its outer limit to `clock.offset_s`. The criteria file bounds `f_ppm` and `r0_ppm` of DQ-015 (doc 15 CH-07, item 8).

### 12.3 Active rules

<!-- gen:rules -->

| Rule | Subject | Stage | Judges | Inputs | Outcome | Decides from |
|---|---|---|---|---|---|---|
| DQ-001 | Missing intervals | 2 | interval, day | The slot grid of the measurement point from commissioning; current interval versions with slot_count; the spool sequence of the gateway | Changes no quantity and quarantines nothing. A missing slot is never filled by interpolation. A sequence range still missing when the spool retention has passed is recorded by the checkpoint run as a spool gap | First day |
| DQ-002 | Duplicate readings | 2 | reading | Device, channel, read time and count of each reading; the segment sequence | EXACT: the reading is DUPLICATE. VALUE_CONFLICT (same device, channel and read time, another count): neither value bounds a slot; the slots on both sides merge into one coarse interval between the nearest undisputed readings | First day |
| DQ-003 | Out-of-order readings | 2 | reading | Per channel: position in the segment chain, read time, count | QUARANTINE of the slots between the two read times and of every slot either reading bounds. TIME_REGRESSION of less than one slot with no REGISTER_ORDER is WARN | First day |
| DQ-005 | Clock drift | 2 | segment | The segment header: the gateway's time source, the time of its last synchronisation and its estimated offset. A meter without its own clock gives the rule the gateway's report about itself and nothing else (doc 15 CH-07 item 7) | OFFSET_MAX is applied to the gateway's own estimated offset: QUARANTINE of the slots bounded by readings of the segment. The two indicators of CH-07 item 7 are recorded and decide nothing | The outer limit from the first day; the warning band after 30 days |
| DQ-009 | Negative generation | 4 | interval | energy_mwh of the interval version | New text of the specification: the card of doc 06a judges power samples and interval values, which Version 2 does not admit. A negative register difference is classified by DQ-011 or DQ-012 and is never clamped and never stored; this rule fires if an interval version carries a negative energy all the same | First day |
| DQ-010 | Solar generation at night | 4 | interval | Interval energy and bounds; site coordinates; step of the device profile; the solar-position function, which is unchecked (TV15-10) | Records and does not decide until both conditions of its last column hold | After 30 days, and only once the solar function has been checked (TV15-10) |
| DQ-011 | Meter resets | 3 | reading | Consecutive counts of the meter channel; ac_rating_mw; step and modulus of the device profile; device events | The energy of the affected interval is undefined (null) until the hold is resolved. While the hold is OPEN no lot of the measurement point whose period ends after the regression may be proposed | First day |
| DQ-012 | Counter rollover | 3 | reading | Consecutive counts of the meter channel; modulus and width of the device profile; ac_rating_mw | ROLLOVER: the interval proceeds with the wrapped difference. The tested fact is the modulus; the register width is recorded beside it and is not used to infer it | First day |
| DQ-015 | Meter and inverter disagreement | 5 | interval, day | Slot energy A of the meter channel and B of the inverter channel, from distinct devices; the step of each profile. Mode same_point only | Pass condition abs(A - B) <= max(f * max(A, B), d). A deciding PASS moves the interval to RECONCILED. Never REJECT: the rule does not show which source is wrong. The day is the UTC day | After 30 days |
| DQ-017 | Capacity violations | 4 | interval | Interval energy and span; ac_rating_mw of the measurement point | SOFT: energy above the rating times k_ac over the span. HARD: above twice that bound | First day |
| DQ-020 | Unauthorized device substitution | 1 | segment | Serial number and profile identifier in the sources of every segment; the device row; replacement events in the log; consecutive counts | QUARANTINE from the first affected segment; the readings stay ACCEPTED. Passes if a replacement event entered the log before the first reading of the new device. Plain Modbus has no authentication: an emulator on the bus can answer with any serial number (doc 06 section 3.8) | First day |
| DQ-026 | Schema and canonical form | 1 | segment, reading | The stored raw object; the segment and reading schemas; the canonical form | Order at the door: authenticate (DQ-027), store, parse (this rule). A failure in the segment header refuses the segment; a failure in one reading makes that reading REJECTED_SCHEMA. TIME_FORM includes the refusal of a time without UTC offset. Class names are new: the constraint list of doc 06 belongs to a reading format that is not kept | First day |
| DQ-027 | Signature and authentication | 1 | segment | The envelope of the segment; key records and key events by log position; the sequence number and previous-segment hash of the header | SIGNATURE, UNKNOWN_KEY and CHAIN (a sequence already stored, or a previous that differs from the hash of the stored neighbour): the request is refused and logged by hash and size only; nothing is stored. BINDING: readings REJECTED_AUTH. KEY_RETIRED: a segment received after the key event that retires its key is held for two-person review. No freshness window and no challenge: a spooled segment is accepted whatever its age if the chain verifies | First day |
| DQ-028 | Misalignment and partial coverage | 2 | interval | Read times of the boundary readings; slot length; poll period; slot_count | A coarse interval longer than max_coarse_s, or one that crosses the end of a lot period, enters no lot. BOUNDARY_SKEW is overtaken by the boundary rule: a boundary without a read inside one poll period is a gap | First day |

Classes. The reason code is `dq.<rule number>.<class in lower case>`.

| Rule | Class and severity, evaluable on the pilot | Not evaluable on the pilot |
|---|---|---|
| DQ-001 | `SLOT_MISSING`: WARN; `COARSE`: INFO; `SEQUENCE_GAP`: WARN | `AVAILABILITY` |
| DQ-002 | `EXACT`: INFO; `VALUE_CONFLICT`: QUARANTINE; `RATE`: WARN | `KEY_CONFLICT`, `TWIN_SERIES` |
| DQ-003 | `TIME_REGRESSION`: WARN or QUARANTINE; `SEQ_REGRESSION`: QUARANTINE; `REGISTER_ORDER`: QUARANTINE |  |
| DQ-005 | `OFFSET_MAX`: QUARANTINE; `OFFSET_WARN`: WARN; `UNSYNCHRONISED`: WARN | `RATE`, `STEP` |
| DQ-009 | `NEGATIVE_INTERVAL`: QUARANTINE |  |
| DQ-010 | `NIGHT`: QUARANTINE; REJECT once the function is pinned with its accuracy bound; `GUARD_BAND`: QUARANTINE; `NIGHT_SPAN`: QUARANTINE; `NIGHT_SUM`: QUARANTINE | `WRONG_POINT` |
| DQ-011 | `TRANSIENT`: QUARANTINE; `RESET_TO_ZERO`: QUARANTINE; `UNRELATED_VALUE`: QUARANTINE | `SCHEDULED_RESET` |
| DQ-012 | `ROLLOVER`: INFO; `ABOVE_MODULUS`: QUARANTINE; `NOT_PLAUSIBLE`: handled as DQ-011 |  |
| DQ-015 | `DIVERGE`: QUARANTINE; `DAY_BAND`: QUARANTINE, as the hold RECONCILIATION_FAILED on the UTC day; `NO_SECOND_SOURCE`: WARN | `AC_NO_DC`, `AC_OVER`, `EFF_FLOOR` |
| DQ-017 | `SOFT`: QUARANTINE; `HARD`: REJECT |  |
| DQ-020 | `IDENTITY_MISMATCH`: QUARANTINE; `PROFILE_MISMATCH`: QUARANTINE; `REGISTER_JUMP`: QUARANTINE |  |
| DQ-026 | `FORM`: REJECT; `SCHEMA`: REJECT; `REPERTOIRE`: REJECT; `TIME_FORM`: REJECT; `COUNT_FORM`: REJECT |  |
| DQ-027 | `SIGNATURE`: REJECT; `UNKNOWN_KEY`: REJECT; `BINDING`: REJECT; `CHAIN`: REJECT; `KEY_RETIRED`: QUARANTINE, as the hold KEY_REVOKED |  |
| DQ-028 | `COARSE_TOO_LONG`: WARN | `CROSSES_HOUR`, `BOUNDARY_SKEW`, `OVERLAP`, `PARTIAL_COVERAGE` |

Parameters.

| Rule | Parameter | Default | Unit | Status | Awaits the bench test | Note |
|---|---|---|---|---|---|---|
| DQ-001 | `settle_s` | 259200 | s | placeholder | no |  |
| DQ-001 | `max_missing_ppm` | 30000 | ppm | placeholder | no | Not used on the pilot: PC-3 of the criteria file counts the share of slots without a valid boundary reading |
| DQ-002 | `dup_rate_ppm` | 50000 | ppm | placeholder | no |  |
| DQ-005 | `drift_max_s` | 60 | s | engineering default | no | The outer limit: 60 s on a 300 s slot (doc 15 CH-07 item 7) |
| DQ-005 | `drift_warn_s` | NOT STATED | s | placeholder | no | The warning band. Doc 06a's 60 s is now the outer limit; the founders set a value with the adviser |
| DQ-005 | `sync_age_max_s` | 86400 | s | placeholder | no |  |
| DQ-010 | `el_night` | -2000 | millidegree | placeholder | no |  |
| DQ-010 | `el_guard` | 100 | millidegree | placeholder | no |  |
| DQ-010 | `el_acc` | 50 | millidegree | placeholder | no | Target for a pinned function; none is pinned |
| DQ-010 | `night_tol_ppm` | 5000 | ppm | placeholder | no |  |
| DQ-010 | `night_steps` | 1 | register step | placeholder | no |  |
| DQ-010 | `night_cap_steps` | 2 | register step | placeholder | no |  |
| DQ-012 | `register_modulus` | device profile | count | measured on the bench | yes |  |
| DQ-012 | `max_coarse_s` | 3600 | s | engineering default | no | As in DQ-028 |
| DQ-015 | `f_ppm` | 50000 | ppm | placeholder | no | Its ceiling is fixed in the criteria file before commissioning (doc 15 CH-07 item 8) |
| DQ-015 | `deadband_mw` | 2000 | mW | placeholder | no | d is the larger of deadband_mw over the period and the sum of the two profiles' steps (doc 15 section 5.8; doc 06, RC-1) |
| DQ-015 | `day_band_ppm` | 20000 | ppm | placeholder | no |  |
| DQ-015 | `r0_ppm` | fitted | ppm | placeholder | no | Fitted on the first 30 days; a fit outside the acceptance window of the criteria file is a finding, not a new baseline |
| DQ-017 | `k_ac_ppm` | 1020000 | ppm | engineering default | no | Proposal: not a placeholder, because the rule decides from the first day |
| DQ-017 | `hard_factor` | 2 | ratio | engineering default | no | Proposal: not a placeholder, because the rule decides from the first day |
| DQ-028 | `max_coarse_s` | 3600 | s | engineering default | no | Proposal: not a placeholder, because the rule decides from the first day |

<!-- /gen:rules -->

### 12.4 Deferred rules

<!-- gen:deferred-rules -->

| Rules | Reason | Re-opened at |
|---|---|---|
| DQ-004, DQ-006, DQ-007, DQ-008, DQ-016 | Not evaluable or not needed on one register read in UTC by one gateway | EG-6 |
| DQ-013, DQ-014, DQ-018, DQ-019, DQ-030 | Thresholds have no basis before pilot data. Replay is limited meanwhile by the spool sequence under DQ-002 and DQ-027 | EG-6 |
| DQ-021, DQ-029, DQ-032 | Device events are recorded, and a person reads them at lot approval. The calibration and commissioning conditions of T3 are checked once per lot by the tier rule of CH-07, not per interval | EG-6 |
| DQ-022, DQ-023, DQ-031 | Estimated or substituted readings are not admitted, the only energy method admitted is the difference of the profiled register, and corrections are superseding lots | EG-6 |
| DQ-024, DQ-025 | No battery and no hybrid inverter on the pilot site | EG-6, then a decision on a second site type |
| SA-001 to SA-005 | Need an irradiance source or a history that does not exist | EG-6 |

<!-- /gen:deferred-rules -->

## 13. Holds

Doc 15 defines a hold: "A reason an interval or period may not enter a lot, with its resolution" (doc 15 §5.4). Six reasons open one:

- `RULE_QUARANTINE`: a deciding `QUARANTINE` finding at the first rule run. A proposal: doc 15 §5.8 names the other five.
- `LATE_FINDING`: a deciding finding after validation.
- `RECONCILIATION_FAILED`: DQ-015, class `DAY_BAND`, on the UTC day.
- `KEY_REVOKED`: a segment received after the key event that retires its key (section 10).
- `DISPUTE_OPEN`: a challenge by an outside party. It arrives as a document; `import attachment` stores it and opens the hold on the span named.
- `CORRECTION_PENDING`: a newer interval version or a rejection that touches a slot of an approved lot. It is a visible mark and blocks nothing else; the approval of the correcting lot releases it (section 17).

Opening writes a `hold_opened` entry and needs no signature: it only blocks. While a hold is `OPEN` its span enters no lot. Resolving a hold is the only way out of `QUARANTINED`.

Resolution. With `resolve hold` one founder proposes `RELEASED` or `REJECTED` with cause and evidence, and the other, a different person, co-signs. One `hold_resolved` entry is written when the second envelope is added. Before signing: "The approver reads the rule decision and the readings of the held slots through their own query" (doc 15 §8).

Effect. `RELEASED`: a `QUARANTINED` interval of the span becomes `VALIDATED` if no other hold on it is `OPEN`. `REJECTED`: the intervals of the span become `REJECTED`; if a slot is in an `APPROVED` lot, the same transaction opens `CORRECTION_PENDING` on that lot.

A challenge is "a hold and, if upheld, a correction" (doc 15 §5.4); one not upheld is released with the founders' reason and shown in the package.

## 14. Device events, occasions and display readings

`record device event` writes one record of one of seven types; the fields are in the row device event of the entry type table (section 19). A founder signs it. The observer signs their own document, a raw object named by `document`.

- `seal`: kind `applied`, `check` (with `result`) or `broken`.
- `calibration`: kind `certificate`, with `valid_until`; or kind `load_test`, with `result`. Its reference qualifies if `ref_uncertainty_ppm` × 3 ≤ `class_limit_ppm` (doc 15 CH-07, item 9).
- `installation`, `firmware_change`, `replacement`, `visit`: no kind.
- `display_reading`: `display_mwh` (forward register), `display_reverse_mwh` and `observed_at`, a claimed time (doc 15 CH-07, item 3).

Occasions, each word in one sense (doc 15 CH-07, item 3; "visit" as doc 15 §13.3 fixes it):

- `commissioning`: the first occasion, with the witness.
- `visit`: a later occasion arranged with QWATT.
- `inspection`: the inspection without notice, on a date the reviewer chooses and QWATT is not told. It is not a visit and is recorded as a `seal` event of kind `check` and a `display_reading`.
- `close_out`: the last occasion, with the reviewer.
- `none`: an event made without attending the site.

A display reading is taken at all four. The clock offset and the inverter-off test are taken at commissioning, at each visit and at close-out, not at the inspection, where the reviewer "operates no equipment" (doc 15 §7). This is the stricter reading of "at each visit"; the adviser decides. The recorded form of the two tests beyond the observer's document is NOT STATED (the founders with the adviser).

A founder is refused as observer of a display reading, a seal check, a calibration and anything with occasion `inspection` (doc 15 §7).

Labels of an event's document: section 18. The third label, `operator-attested`, is for attributes the founders enter about keys and parties (doc 15 CH-09, item 3).

Two clock indicators decide nothing (doc 15 CH-07, item 7): read time against receipt time, and the daily generation midpoint against solar noon. Where they are recorded is NOT STATED (a later draft).

## 15. Tier rule

The rule: "a lot takes, on the day of its approval, the tier its evidence supports on that day, and is never edited afterwards" (doc 15 CH-07, item 2; doc 15 §13.3). "On that day" means: from the records that stand in the log before the lot's approval entry. Module `lots` computes the tier and the verifier computes it again; it is never typed in.

- T0: the environment is `ENV-A` or `ENV-B` (doc 13 §1.1).
- T2: `ENV-C`, a meter with a device profile that names a type-test document, and an `installation` event with the installer's document.
- T1: `ENV-C` otherwise.
- T3: T2 and all five conditions:

1. a `calibration` event of kind `certificate` for the meter's serial number, not past `valid_until` on the day of the approval entry (section 19). The tool cannot know that day when it signs: as a proposal `approve lot` refuses T3 on the certificate's last day;
2. a declaration of type `commissioning_record` by the witness, whose document carries the signed statement of who engaged and paid the witness. A person reads that statement; the function cannot;
3. a `calibration` event of kind `load_test` with a qualifying reference and result `ok`;
4. a `seal` event of kind `check` with occasion `inspection`, observer the reviewer, result `ok`;
5. two `display_reading` events by the witness or the reviewer, one at or before the period start and one at or after the period end.

Each of the five counts only with label `cross-attested`, by a receipt recorded before the approval entry. This is a proposal stricter than doc 15: with weekly receipts it delays T3 by up to a week.

A site whose owner is not of class `outside` is capped at T2. A gateway signature raises no tier. No rule decision caps a tier: an unsynchronised clock or a missing second source shows in the lot's two sub-totals and in the rule decisions. Without a qualifying load test no lot is T3 (doc 15 CH-07, item 9). What "current" means for a certificate beyond `valid_until` is NOT STATED (the founders with the reviewer).

A lot approved at T2 reaches T3 "only through a superseding lot for the same period with unchanged energy", with reason `tier` (section 17).

## 16. Lots

A lot states the energy of one measurement point over one period. It is one `QCJ-2` object, signed twice over the lot hash, SHA-256(`QWATT/lot/v1` ‖ 0x00 ‖ canonical bytes). Members:

- `schema` (`qwatt.lot`), `v` (1), `env`.
- `measurement_point`, `lot_sequence`: the key (doc 15 CH-14). The sequence comes from a counter per measurement point at proposal; a rejected proposal leaves a number unused.
- `period_start`, `period_end`, `slot_s`: a half-open period of whole UTC slots.
- `energy_mwh`, `energy_validated_mwh`, `energy_reconciled_mwh`: integers; the sum over the listed intervals and its parts in `VALIDATED` and `RECONCILED` intervals.
- `tier` (section 15); `tier_evidence`, the hashes of the records the tier rests on.
- `rule_set`, `parameters`: raw identifiers.
- `intervals`: in slot order, objects with `slot_start`, `slot_count`, `interval` (interval hash, section 11).
- `completeness`: slot counts `total`, `included`, `quarantined`, `rejected`, `on_hold`, `missing`.
- `supersedes`: null, or the object of section 17.

Periods of whole UTC days are a proposal; the period length is NOT STATED (the founders and the adviser). The five classes after `total` partition the period's slots, a coarse interval counting as every slot it spans. A slot of an interval left out for its length counts as `missing`. Which class takes a slot that fits two, and the order of `tier_evidence`, are NOT STATED (a later draft).

**Proposal.** `propose lot` computes the lot from the raw store (`DRAFT`). Guards: every listed interval is the current version, `VALIDATED` or `RECONCILED`, wholly inside the period, not longer than `max_coarse_s`, with no `OPEN` hold on its span except `CORRECTION_PENDING`; no `OPEN` hold of DQ-011 is on the measurement point whose regression lies before the period end. The tool shows the lot hash and decoded fields; the proposer signs an envelope of purpose `propose` (`PENDING_APPROVAL`).

**Approval.** A different person first runs the verifier on their own machine against the raw store, not the proposer's output (doc 15 §8), then `approve lot`. The tool refuses unless its recomputation equals the proposal, the tier rule gives the stated tier and the guards still hold. The approver signs the same hash with purpose `approve`; one transaction sets `APPROVED` and appends `lot_approved` with both envelopes. To reject, the approver signs with purpose `reject` and gives a reason (`REJECTED`); how the reason is bound to the signature is NOT STATED (a later draft). A proposal and a rejection make no log entry: doc 15 section 5.7 names no type for them.

**Counted once within QWATT.** No two `APPROVED` lots of one measurement point share a slot. "Live" in doc 15 CH-14 is read as `APPROVED`: two proposals for the same slots may be pending, and the second approval fails at commit. The rule exists twice: as the exclusion constraint on `lot_slot` and in the verifier.

**Stops.** After a key-exposure record `approve lot` refuses until both founders have recorded a holder receipt that lists the notice from each of the two host addresses (section 23). This is a proposal: doc 15 §5.4 says only that "both notices have arrived", and with weekly receipts approvals wait up to a week. After a `calibration` event of kind `load_test` with result `not_ok`, `approve lot` refuses for that measurement point "until the reviewer decides in writing" (doc 15 CH-07, item 9; PF-3); which record carries that decision and names the event is NOT STATED (the founders with the reviewer).

A pilot lot has authorization level `two-party` and label `internally reviewed`.

## 17. Corrections and supersession

An `APPROVED` lot is replaced, never edited: "A correction will be a superseding lot for the same period, and the original will stay" (doc 15 CH-14; doc 18 ADR-008).

`correct lot` proposes a lot with the measurement point and period of the lot it replaces and a `supersedes` object: `replaced_lot` (lot hash), `reason`, `cause` (short text), `evidence` (raw identifier or null). Both signers thus sign the reason. `reason` is `tier` where interval versions and energy are unchanged and the tier is higher (doc 15 CH-07, item 2), otherwise `energy`.

The correcting lot is proposed while the replaced lot is still `APPROVED` and passes section 16; the approver checks both lots and reads the reason (doc 15 §8). One transaction approves it, moves the replaced lot to `SUPERSEDED`, writes the `correction` row and appends `lot_approved`, then `lot_superseded` and, where `CORRECTION_PENDING` is open on the replaced lot, `hold_resolved`.

A lot is replaced at most once; a correcting lot may itself be corrected. A lot of reason `tier` "is counted as a tier change, not as a correction of energy" (doc 15 CH-14). Slots that were in no lot form a new lot (doc 06 §5.8).

## 18. Declarations, labels and outside parties

An outside party signs its own document "in the form counsel confirms at EG-3" (doc 15 section 5.4), never with QWATT's tools. The document is a raw object, whatever its form. `record declaration` writes one record (row `declaration recorded`, section 19), signed by the founder who runs it. Types:

- `claim_status`: per lot period the site owner, as declarant, signs one of three statements: "no claim on this generation has been or will be made by the declarant in any scheme; a claim is or will be made in the scheme named in a free-text reference; or not stated" (doc 15 CH-02). No eligibility is computed.
- `consent`: the owner's site agreement with consent.
- `commissioning_record`: the witness's record, stating who engaged and paid the witness.
- `criteria_approval`: the adviser's signed approval of criteria and parameter files; the record names them in `files`.
- `relationship_declaration`: a party's declaration of relationships.
- `review_opinion`: the reviewer's opinion; it raises no label on a lot.
- `holder_receipt`: a receipt of section 23; one row, with one envelope and one log entry per founder.

**Labels.** A declaration, or the document of a device event, is "operator-recorded" until a holder receipt recorded in the log lists the document's SHA-256 from the `sender_address` of the party or observer, never a host address; from then on it is "cross-attested", which doc 15 allows "only if that party itself delivered the document or its hash" (doc 15 CH-09, item 3). A label is derived, never a member of a hashed record. Delivery to the reviewer has no recorded form: NOT STATED (the founders with the reviewer). `sender_address` is entered by a founder: that a sender is the party named is the holder's knowledge, not the verifier's.

**Released files.** In `ENV-C` the parameter and criteria files of a release (section 19) decide only from the log position of a `declaration_recorded` entry of type `criteria_approval`, and only where a holder receipt lists the SHA-256 of each of its `files` from the adviser's `sender_address` (doc 15 CH-07, item 8; CH-08; the receipt condition is a proposal). What a rule run does between that entry and the recording of the receipt is NOT STATED (the founders with the adviser).

**Engagement.** An outside person's act "counts only if that person's engagement and declaration of relationships are dated before it" (doc 15 section 10). As worded the rule also binds counsel, the installer and the laboratory, for whom EG-3 and EG-5 (b) list no declaration: NOT STATED (the founders, in the engagement papers; doc 15 Annex A.7, point 7). By proposal the tools refuse no document for want of the declaration, the tier rule counts the act and the verifier prints the date or `none` per party; whether such an act may support T3 is NOT STATED (the founders with the reviewer).

## 19. Evidence log

One log, fourteen entry types (doc 15 section 5.7). An entry is built from:

1. **Record.** The `QCJ-2` object of one act: `schema` (`qwatt.record`), `v` (1), `env`, `entry` (the machine name of the entry type), then the record fields of its type (table below). Record hash: SHA-256(`QWATT/record/v1` ‖ 0x00 ‖ canonical bytes).
2. **Envelope** (section 6). It signs the record hash; for `lot_approved` the lot hash; for `package_built` the manifest hash.
3. **Entry body.** `schema` (`qwatt.log_entry`), `v` (1), `seq` (from 1, no gap), `type`, `record`, `envelopes`. `record` is the salted commitment of section 6 to the record hash, never the bare hash. `envelopes` holds the envelope hashes in the order added, and is empty where no person signs.

```text
body_hash(n)  = SHA-256("QWATT/log-entry/v1" ‖ 0x00 ‖ canonical bytes of body n)
entry_hash(n) = SHA-256("QWATT/log-link/v1" ‖ 0x00 ‖ entry_hash(n − 1) ‖ body_hash(n))
entry_hash(0) = 32 zero bytes
```

**Salts** are kept "with the owner's copy and in a store separate from the raw evidence" (doc 15 CH-03): outside the append-only table, in `salts/` of the confidential package, never in the public variant. Without its salt a record cannot be matched to its entry.

**Field types.** A field named like an entity column (section 30) has that column's type. A reference is an identifier (party, site, measurement point, device), a public key, a raw identifier (document, file) or an object hash (segment, lot, checkpoint, manifest, record). Counts, sequences, ledger numbers, `receipt_number` and `_seq` fields are integers; `backup` and both heads are hashes. What `received_from_address` holds beside `party.sender_address` is NOT STATED (a later draft). A field without a value is null, never left out. In a key event `key` is the key enrolled (`enrol`) or retired (`rotate`, `exposure`), and `replacement_key` the key the same record enrols.

**Order.** No host clock is inside a body or record. Log order decides before and after: a key is valid for an act if its enrolling key event has a lower `seq` than the act's entry and its retiring key event, if any, a higher one. Entries 1 and 2 enrol the two personal keys, each signed by both; the verifier accepts them only if both keys are trust roots the user supplies. Every later key is valid only through a key event. A key may sign the key event that rotates it, never the one that records its loss or exposure, and a replacement personal key the key event that enrols it; the other signer must be valid already. The day of an entry is the day of the checkpoint that covers it.

**Two signatures.** The first signer's command writes record and envelope to a file; the second signer's command shows digest and decoded fields, adds its envelope and appends the entry. One signature has no effect.

**Unsigned entries.** An entry no person signs (see the table) is fixed only by its place in the chain under a checkpoint both hosts agreed on. The application writes `release` at a start with rule-set, parameter or criteria files whose raw identifiers differ from the last `release` entry, naming tag and commit as configured. Doc 15 section 5.4 has the files "released from signed tags" and lists no release among the signed acts. This is the thinnest place of the log: nothing in it shows who signed the tag. Section 18 gives the rule for `ENV-C`.

**Storage.** Entries are append-only by trigger (doc 15 section 5.4); host 2 keeps its own copy of those it checked. The log holds no interval version, rule decision, lot proposal or rejection: these are recomputed or carried beside it.

<!-- gen:log-entry-types -->

| Entry type | Machine name | What it records | Signed by | Written by | Record fields |
|---|---|---|---|---|---|
| enrolment | `enrolment` | A party, a site, a measurement point or a device comes into existence, with its documents | One personal key (purpose record) | enrol | entity (party, site, measurement_point, device), row (its columns by name, without enrol_entry), documents |
| device event | `device_event` | One of the seven device events | One personal key (purpose record). The observer signs their own document, not this record | record device event | device, type, kind, occasion, observed_at, observer, document, display_mwh, display_reverse_mwh, ref_uncertainty_ppm, class_limit_ppm, valid_until, result |
| key event | `key_event` | A key is enrolled or rotated; a rotation retires the old key. Kind exposure and kind succession are typed exceptions | Two personal keys (purposes key_event and approve). For a lost or exposed personal key: the key of the other founder and the replacement key, which this entry enrols (a reading of doc 15 section 5.4). The first two entries of a log enrol the two personal keys, each signed by both; they count only as trust roots the user supplies | record key event | kind (enrol, rotate, exposure, succession), key, class, holder, device, cause (exposed, lost), claimed_time, replacement_key, old_account, old_first_ledger, old_last_ledger, new_account, reason |
| rule-set or parameter release | `release` | The rule set, the parameter file and the criteria file the application runs with | None. The files come from a signed tag (doc 15 section 5.4) | The application, at a start with files whose hashes differ from the last release entry | tag, commit, rule_set, parameters, criteria |
| segment receipt | `segment_receipt` | A spool segment was stored | None. The gateway's envelope (purpose origin) is in the stored body; envelopes is empty | Module ingest | segment (segment hash), body (raw identifier of the stored request), device, sequence, previous_segment, key, reading_count, result (stored, held) |
| hold opened | `hold_opened` | A span may not enter a lot | None: opening only blocks | A rule run, module ingest, import attachment for a challenge, the creation of a newer interval version under an approved lot, or resolve hold where a rejection touches an approved lot | measurement_point, span_start, span_end, lot, reason, opened_by, inputs_hash (of the rule decision), document |
| hold resolved | `hold_resolved` | A hold is RELEASED or REJECTED, with the evidence | Two personal keys of two persons (purposes propose and approve). None where the approval of a correcting lot releases CORRECTION_PENDING | resolve hold; approve lot | hold_opened_seq, status, cause, evidence, lot_approved_seq |
| lot approved | `lot_approved` | A lot became APPROVED. The lot object is in the package; the record names its hash | Two personal keys of two persons: the proposer (purpose propose) and the approver (purpose approve), over the lot hash | approve lot | lot, measurement_point, lot_sequence |
| lot superseded | `lot_superseded` | An approved lot was replaced by a correcting lot | None of its own: it is written in the transaction of the lot approved entry it names | approve lot | replaced_lot, superseding_lot, reason (energy, tier), lot_approved_seq |
| declaration recorded | `declaration_recorded` | An outside party's signed document was received, or a founder checked a holder's receipt | One personal key (purpose record). The party signs its own document in the form counsel confirms at EG-3 | record declaration | document, type, party, period_start, period_end, receipt_number, received_from_address, files (criteria_approval: the raw identifiers of the files approved) |
| package built | `package_built` | A package was built for a recipient | One personal key, of the builder (purpose manifest), over the manifest hash | build package | manifest, variant, period_start, period_end, recipient |
| checkpoint | `checkpoint` | The checkpoint of the day before was made and both hosts agreed on its hash | None: the agreement of the two hosts authorises a checkpoint (doc 15 CH-11 item 7) | run checkpoint | day, number, checkpoint |
| restore record | `restore_record` | The database was restored. A typed exception | Two personal keys (purposes record and approve) | record restore | backup, segments_reingested, head_before, head_after, last_checkpoint_day |
| exception record | `exception_record` | A missed anchor or a spool gap. Both are typed exceptions | None: the checkpoint run writes it | run checkpoint | kind (missed_anchor, spool_gap), day, missing (checkpoint, second-anchor-proof, holder-delivery), device, first_sequence, last_sequence, first_slot, last_slot, slot_count |

<!-- /gen:log-entry-types -->

## 20. Checkpoints and the daily run

One checkpoint per UTC day; "A checkpoint will never be voided or replaced" (doc 15 CH-11, item 1).

**Object.** `schema` (`qwatt.checkpoint`), `v` (1), `env`, `day`, `number` (from 1), `first_seq`, `count`, `root`, `head`, `prev`. `first_seq` is 1 for the first checkpoint, otherwise `first_seq` plus `count` of the one before. `root` is the `MT-1` root (section 6) over the entry hashes of entries `first_seq` to `first_seq + count − 1`, in `seq` order. `head` is `entry_hash(first_seq + count − 1)`. `prev` is the hash of the checkpoint before, 64 zeros for the first. Checkpoint hash: SHA-256(`QWATT/checkpoint/v1` ‖ 0x00 ‖ canonical bytes).

The published file shows `count`, the number of entries of the day: more than "reduced to hashes" (doc 15 §5.2). A proposal; the founders and counsel decide (EG-3).

Status, delivery time and the anchor records (sections 21 and 22, carried in `proofs/`) are outside the object.

**Coverage.** The checkpoint of day D covers every entry not covered before and appended before 00:00:00Z of D+1 by host 1's clock (operator-attested; the outside bound on time is the anchor). A day without an entry has `count` 0 and the root of the empty list. A day without a run has no checkpoint: a later one covers its entries and a missed-anchor record names the day.

**The run for day D** starts at the anchoring hour of D+1 (6, engineering default). Steps, in order:

1. Write the exception records now due (section 24).
2. Build the checkpoint.
3. Obtain the same hash from host 2, which recomputes it from its own copy of the entries; its checks are structural. Without the same hash nothing leaves QWATT (doc 15 CH-11, item 7).
4. Publish the canonical bytes as `checkpoints/<day>.json` on the feed and its mirror on host 2.
5. Request the second anchor and, where kept, the ledger anchor.
6. Upgrade earlier incomplete proofs (section 21).
7. Send the line to the holder, each host its own (section 23).
8. Append the `checkpoint` entry, which falls in the range of D+1.

No person and no key signs a checkpoint: "the agreement of the two hosts authorises a checkpoint" (doc 15 section 5.4). The feed holds checkpoint files only, and "a file appears only after both hosts have agreed on its hash" (doc 16 BL-049).

Bound: `holder_arrival_max_h` (section 7). Alerts: section 34.

## 21. Second anchor

Every checkpoint hash is time-stamped by a mechanism that does not depend on Stellar testnet (doc 15 CH-11, item 2): OpenTimestamps by default, an RFC 3161 time-stamp as fallback; the spike chooses (doc 16 BL-030; TO VERIFY, TV15-08).

**Proof.** One proof file per checkpoint. In the python-opentimestamps library the file is: fixed header bytes, major version byte 1, the file-hash operation, the digest, then the tree of operations and attestations. The digest must be the 32 bytes of the checkpoint hash. The client stamps and checks a file by its SHA-256, and the checkpoint hash is tagged (section 6.2), so no file of the feed or the package has it. As a proposal the run stamps, and the user checks the proof against, a file of the 19 tag bytes, the zero byte and the bytes of `checkpoints/<day>.json`. The spike of doc 15 §6.2 stamps plain file hashes and does not show this.

**Complete**, by proposal (TV16-20), means: the file parses so, its digest is the checkpoint hash, and a path from the digest ends in a Bitcoin block header attestation (tag `0588960d73d71901`). With only pending attestations (tag `83dfe30d2ef90c8e`) it is incomplete and "counts as no second anchor" (doc 15 §6.2).

**In time**, by proposal (TV16-20), is found by the run from its own storage time, since the file holds no time: host 1 stored the complete file by the end of the checkpoint's UTC day plus the maximum delay (48 hours, engineering default, fixed in the signed criterion). The attested time the user enters can differ from it by the error of the block time; the tolerance is NOT STATED (the founders, by the spike, in the parameter file and the signed criterion).

**The run** asks the calendars to upgrade every incomplete proof and stores each complete file. The first run that starts after a deadline with no complete proof stored writes a missed-anchor record (`missing` `second-anchor-proof`).

**What decides.** QWATT's verifier checks that each checkpoint has a proof file, that its digest is the checkpoint hash and whether it is complete; nothing against Bitcoin data. The user does that with the OpenTimestamps client, which needs a local Bitcoin node (doc 15 §6.2), or another tool QWATT did not write, and enters one `second-anchor` line per checkpoint (section 26). The attested time is the time field of the block header at the attested height, in the time form of section 3; the client's README shows it printing a local date only. With the fallback it is `genTime`, cut to whole seconds. The entered time decides (verdict table, section 28); `PENDING` is judged at the manifest's `built_at`. To be trusted: "SHA-256; the Bitcoin data the user's tool reads; the block time, which bounds the hash to hours; and the public calendar servers until the proof is complete" (doc 15 §6.2).

**Fallback.** The proof is the authority's token (RFC 3161 §2.4.2), complete on receipt. The run compares `genTime` with the deadline and `messageImprint` with the SHA-256 identifier and the checkpoint hash (RFC 3161 §2.2). The user's tool checks the token's signature and certificate chain, and must find exactly one extended key usage in the authority's certificate, `id-kp-timeStamping`, marked critical (RFC 3161 §2.3). The authority is trusted; which one is NOT STATED (the founders, by the spike).

## 22. Ledger anchor, only where it is kept

This section applies to `ENV-A` and `ENV-B` in both branches, and to `ENV-C` only where the ledger anchor is kept (doc 15 CH-11, item 3; decided at EG-4).

**Transaction.** One classic transaction a day with one `manage_data` operation "that carries the checkpoint hash and nothing else" (doc 15 §6.2).

**Anchor record.** Per checkpoint: the transaction hash and "the network passphrase, ledger sequence, ledger hash and close time, so that a reset is detectable" (doc 15 CH-11, item 4), carried in `proofs/`. After a testnet reset the reset drill re-anchors (section 34).

**Account.** `ENV-C` uses "a new account that has never held an exposed key: two signers of weight 1, all thresholds 2, master weight 0" (doc 15 CH-12). Loss or exposure of an anchoring key is an account succession (section 24), after which the new identifier appears "in the checkpoint feed" (doc 15 CH-12); in which file, the feed holding checkpoint files only, is NOT STATED (the founders, at EG-4).

**Validity rule**, verbatim (doc 15 CH-11, item 4): "the transaction's source must be the anchoring account, it must have exactly one operation, the operation must have no source of its own, the transaction must have succeeded, and the ledger must lie inside the validity range of the account record. Any other transaction from the anchoring account, any operation in another account's transaction that names it as source, and any sequence bump inside that range, other than a recorded succession, will give the verdict `FAILED`." The offline check shows "that the set of checkpoint anchors is complete, and nothing wider". The ledger's sequence-number rule is unread: TO VERIFY (TV15-09). Two ledger sources that disagree give `INCOMPLETE` (doc 15 section 5.4).

**NOT STATED (the founders, at EG-4).** The data entry's name, its value encoding and whether a memo is allowed: Version 1 proposed `qwatt.cp.v1` with memo `QWCP#` and a sequence number (doc 09 §5.6); the existing code writes `qwatt.anchor.sha256` as 64 hexadecimal characters, a second entry `qwatt.cumulative_mwh`, in format v1 a payment, and memo `QW#` with a sequence number (`QWATT:anchor/tx.js:31-32`, `QWATT:anchor/tx.js:98-101`). Also: whether the validity rule runs on `ENV-A` and `ENV-B` where doc 16 BL-031 is closed unbuilt, which account and keys anchor them, and where the first ledger of an account in use is recorded.

## 23. Delivery to the holder and receipts

The holder receives everything by channels QWATT does not control (doc 15 CH-11, item 5); the channel is NOT STATED (the founders and the holder, at EG-5 (b)).

**Once.** A notice signed by both personal keys with "the public keys, the account identifier, the format hash and each host's sender address". The format hash is, by proposal, the raw identifier of the tagged specification file (section 25). The form of the notice, and which command and envelope purpose make its two signatures and the personal-key signature of the assistant policy (doc 15 CH-10), are NOT STATED (the founders, with the holder): no command signs a free document.

**Daily.** After the hosts agree, each sends from its own address the line `QWATT-CHECKPOINT 1 <YYYY-MM-DD> <checkpoint hash>`: four fields, single spaces, unsigned in both branches. The notice of a typed exception is `QWATT-EXCEPTION 1 <type> <hash of the record>`, `<type>` being the name in the output lines of section 24, as `key-exposure`. An outside party sends the SHA-256 of its document as 64 lower-case hexadecimal characters.

**Receipts.** The holder returns signed receipts, weekly by default, "listing what arrived, from which sender and when; nothing acknowledges a single day". Form, a proposal to the holder:

```text
QWATT-RECEIPT 1 <receipt number> <start of range> <end of range>
<arrival time> <sender address> <message as received>
END
```

The range and each arrival are times (section 3); the range is half-open. One line per arrival: the notice of trust roots, the criteria hash, daily lines, exception notices, document hashes. A sender address has no space. Receipts are numbered without a gap and their ranges touch. The holder's signature follows `END` in the form counsel confirms at EG-3 and is not parsed.

**Recording.** Each founder runs `record declaration` on each receipt (section 18). The tool compares every line from that founder's host address with what the host sent; the founder signs and returns the envelope to the holder, who "thereby knows that the hashes are QWATT's and that both hosts agreed".

**Delivered.** "A day is delivered if the receipt lists the same hash from both hosts, arrived on the UTC day after the checkpoint's day." Otherwise the day is found when a founder records the receipt; the next run writes one missed-anchor record for it (`missing` `holder-delivery`), and each host sends the line again. The day stays missed; a second miss writes no second record. With no receipt at all the verdict is at best `INCOMPLETE` (section 28).

**Key exposure.** Each founder's host sends the line; the record and its two envelopes follow as an attachment the receipt does not list. How the holder knows the notice of the founder whose key is gone is NOT STATED (the founders and the holder, in the holder's terms); until then it has the sender address alone.

**Limits.** A miss is seen up to a week late; the holder has no duty on a silent day. Where the ledger anchor is dropped no key signs a daily message: "the founders' signatures on the weekly receipt take its place" (doc 15 CH-11, item 7).

## 24. Typed exceptions

A typed exception is a log entry for one of five events the design cannot exclude: missed anchor, spool gap, key exposure, restore, account succession. Each is "one log entry, notified to the holder before the next checkpoint" (doc 15 section 5.4), by each host with the line of section 23. A package that contains one receives at best `CONSISTENT_WITH_EXCEPTIONS` (doc 15 CH-11, item 6).

"None permits changing or removing an entry, a checkpoint or an approved lot, or makes an earlier signature invalid." (doc 15 section 5.4). No party outside QWATT co-signs an exception.

**A lost personal key** is, by proposal (doc 15 Annex A.7, point 9; TV16-22), recorded as a key exposure with `cause` `lost`: its holder no longer has it and does not claim that another person has it. `claimed_time` is the earliest time the holder cannot exclude (`exposed`) or the last time the holder knows the key was in their own hands (`lost`). The key does not sign: the record carries the other founder's key and the replacement key (doc 15 section 5.4), read here as its two signers (section 19). With both personal keys unusable no record can be made: NOT STATED (the founders, in the continuity note).

**Output fields.** `covered-by` is the first later day in the package whose checkpoint lacks none of the three things a missed anchor names, else `none`. `holder-receipt` is the later of the two arrival times a supplied receipt lists for the line, one per host address. `head-match` is `yes` where the entry hash of the last entry under the checkpoint of `last_checkpoint_day`, computed from the carried log, equals that checkpoint's `head`. `number` counts the successions in the package, k of the total. An act is after the claimed time when the checkpoint covering its entry is for that time's UTC day or later.

<!-- gen:exceptions -->

| Exception | What it records | Written or signed by | Entry type; command | What it permits afterwards | Effect on the verdict |
|---|---|---|---|---|---|
| Missed anchor | The days without a checkpoint, without a complete second-anchor proof inside the delay of section 21 (doc 15 section 6.2), or not delivered to the holder (doc 15 CH-11, item 5) | The checkpoint run. No signature | exception record; `run checkpoint` | The hash is sent again; a later checkpoint covers the entries | covered-by=none: at best INCOMPLETE |
| Spool gap | The sequence range the gateway never delivered | The checkpoint run. No signature | exception record; `run checkpoint` | Nothing. The slots stay gaps; no reading is estimated | None beyond the exception itself |
| Key exposure | The key and the claimed time of exposure. Proposal: also the cause, exposed or lost | Both personal keys. Where the key lost or exposed is a personal key, the key of the other founder and the replacement key | key event; `record key event` | The replacement key is valid from this entry on. No lot is approved before both founders have recorded a receipt of the holder that lists the notice from both host addresses | holder-receipt=not-supplied: at best INCOMPLETE |
| Restore | The backup used, the segments ingested again, the log head before and after | Both personal keys | restore record; `record restore` | The restored database is used | head-match=no: FAILED |
| Account succession | Old and new account, the closed validity range, the reason | Both personal keys | key event; `record key event` | Anchors from the new account are accepted where the user supplies it as a trust root. Only where the ledger anchor is kept | new-account-is-supplied-trust-root=no: at best INCOMPLETE |

The holder is notified of each: Before the next checkpoint (doc 15 section 5.4), by the line QWATT-EXCEPTION 1 <name as in the output line> <hash of the record>.

Verifier output, one form per exception:

```text
EXCEPTION missed-anchor entry=<n> day=<YYYY-MM-DD> missing=<checkpoint|second-anchor-proof|holder-delivery> covered-by=<YYYY-MM-DD|none>
EXCEPTION spool-gap entry=<n> device=<device id> sequence=<first>..<last> slots=<start of first slot>..<start of last slot> slot-count=<n> state=gap
EXCEPTION key-exposure entry=<n> key=<key id> class=<personal|gateway> cause=<exposed|lost> claimed-time=<time> holder-receipt=<time|not-supplied> acts-after-claimed-time=<n>
  SIGNED-AFTER-CLAIMED-TIME entry=<n> type=<log entry type> checkpoint-day=<YYYY-MM-DD>
EXCEPTION restore entry=<n> backup=<hash of the backup> segments-reingested=<n> head-before=<hash> head-after=<hash> last-checkpoint=<YYYY-MM-DD> head-match=<yes|no>
EXCEPTION account-succession entry=<n> number=<k>/<total> old-account=<id> old-valid=<first ledger>..<last ledger> new-account=<id> new-account-is-supplied-trust-root=<yes|no> reason=<text to the end of the line>
EXCEPTIONS total=<n> missed-anchor=<n> spool-gap=<n> key-exposure=<n> restore=<n> account-succession=<n>
```

<!-- /gen:exceptions -->

## 25. Package

### 25.1 Variants

A package is a directory; its identifier is the hash of its manifest (doc 15 §5.8). Its archive form is NOT STATED (the founders).

- `confidential`: every path of 25.2. It goes "to the owner and to the parties the owner names" (doc 15 CH-03). By proposal it carries the log from entry 1 and every object the entries name, whatever its period: key validity and the tier depend on the whole log.
- `public`: only the paths marked P, the items of doc 15 CH-03 under the builder's signature: "the format version" (`format`), "checkpoint hashes" (`checkpoints/`), "anchor references" (`proofs/`), "salted commitments" (`log/`), "the rules" (`definitions/`, rule-set files) and "the verifier" (`VERIFY.md`). It carries "no energy value, site identifier, location or owner".

### 25.2 Layout

`<seq>` is decimal without leading zeros; `<hex>` is the 64 hexadecimal characters of the file's raw identifier. A `.json` file outside `definitions/` holds `QCJ-2` bytes only. File names are proposals; owning sections are in brackets.

- `manifest.json` P: the manifest (25.3).
- `manifest.sig.json` P: the builder's envelope, `purpose` `manifest`, over the manifest hash (6).
- `VERIFY.md` P: where to obtain the verifier, by tag and commit, and that the trust roots are asked of the holder.
- `definitions/<name>.json` P: the eight definition files (1).
- `files/<hex>`: rule-set (P), parameter, criteria and device profile files (8, 12).
- `log/<seq>.json` P, `salts/<seq>.txt`, `records/<seq>.json`: entry body; salt, 64 hexadecimal characters; record (19).
- `envelopes/<envelope hash>.json`: every envelope an entry lists and every stored envelope of a lot proposal or rejection (6, 16).
- `lots/<lot hash>.json`: every lot a record or an envelope names (16).
- `intervals/<interval hash>.json`: an object of `interval` (the hashed object of section 11) and `state`; every version in every state.
- `decisions/<hex>.json`: the `rule_decision` columns of the entity table, `id` aside, and `inputs`, the object under `inputs_hash` (12).
- `checkpoints/<day>.json` P: the checkpoint, as on the feed (20).
- `proofs/<day>.proof` P: the second-anchor proof file (21).
- `proofs/<day>.ledger.json` P: the anchor record, where used: `day` and the five `ledger_` columns of `checkpoint` (22).
- `raw/<hex>`: segment request bodies and documents (9, 18).
- `receipts/<receipt number>.txt`: holder receipts as received (23).

`envelopes/` is the list of "every signed act by key" (doc 15 §5.8). Envelopes outside the log cannot be shown complete.

### 25.3 Manifest

One object with exactly these members. Manifest hash: SHA-256(`QWATT/manifest/v1` ‖ 0x00 ‖ its bytes).

- `schema`, `v`, `canonical`, `merkle`: `qwatt.manifest`; 1; `QCJ-2`; `MT-1`.
- `env`, `variant`: the environment; `confidential` or `public`.
- `format`: raw identifier of the specification text built to: "the format version" (doc 15 CH-03) and, by proposal, the format hash the holder receives.
- `period_start`, `period_end`, `measurement_point`, `recipient`: the half-open period built for; two identifiers.
- `built_at`, `builder_key`: the builder's clock, a claimed time; the builder's key.
- `rule_set`, `parameters`, `criteria`: raw identifiers of the last `release` entry up to `last_seq`.
- `first_seq`, `last_seq`, `previous_entry_hash`, `checkpoint_days`: the entries carried; the entry hash before them, 64 zeros before entry 1; the days of the checkpoints carried, covering exactly those entries.
- `corrections`: object of `raised_count`, `raised_mwh`, `lowered_count`, `lowered_mwh`, `equal_count`, `tier_only_count`.
- `outside_parties`: array by identifier of `party`, `functions` (array), `relationship_declaration` (day or `none`).
- `holder`: `party`; `contact`, raw identifier of the document saying how to reach the holder.
- `sentences`: array, in number order, of the texts of sentences 2, 3, 5 and 6 of section 28 that applied at the build; the verifier prints these as its `LIMIT` lines. They disclose AI-assisted authorship (doc 15 CH-10).
- `files`: array by `path` of `path`, `raw_id`, `size_bytes`: every file but the two manifest files.

`corrections` counts every `lot_superseded` entry up to `last_seq` "by sign and size, with tier-only supersessions counted apart" (doc 15 §5.8): the superseding lot's energy minus the replaced lot's, summed as absolute differences.

`outside_parties` is operator-attested; the day is that of the checkpoint covering the declaration's entry. In the public variant `measurement_point`, `recipient` and `corrections` are null and `outside_parties` is empty.

### 25.4 Building and delivery

`build package` runs the verifier on the built directory and shows the verdict before the touch; the other founder repeats the run before delivery (doc 15 §8). Whether a verdict stops the signature is NOT STATED (the founders).

Until EG-7 "a pilot package goes to the owner, the reviewer and the adviser only" (doc 15 CH-11, item 5): in `ENV-C` a configuration value makes the tool refuse another recipient. Whether a public variant of `ENV-C` may be built before then is NOT STATED (the founders).

The owner's confidential package can be built at any time, whatever holds are open (doc 15 CH-02). A package never contains a private key or another site's data.

## 26. Verifier: inputs and trust roots

The verifier has one command, "verify a package" (doc 15 §5.4). It takes a package directory and one input file, opens no network connection and writes the report of section 28 to standard output. Its command-line spelling is NOT STATED (a later draft; doc 16 BL-048).

The input file is text of U+0020 to U+007E, one line feed after each line, in seven forms:

```text
personal-key <key> <where it came from>
host-address <1 or 2> <sender address> <where it came from>
format <raw identifier> <where it came from>
ledger-account <id> <where it came from>
ledger-source <name> <file>
receipt <file>
second-anchor <YYYY-MM-DD> <attested time> <tool name>
```

Fields are separated by one space; the last runs to the end of the line. `<where it came from>` is the user's words, printed and never checked. Exit code 2 follows a line of no form, an empty one included; a repeated `format` line, host number or `second-anchor` day; a named file that is unreadable or, for `receipt`, not in the form of section 23.

The first four forms are the trust roots, "the public keys, the account identifier, the format hash and each host's sender address" (doc 15 CH-11, item 5), which the holder received once in a notice signed by both personal keys (section 23). The user obtains that notice and the receipts of the period from the holder, not from QWATT. Trust roots come from the input file only.

A `second-anchor` line gives the time the proof of that day's checkpoint attests (section 21).

A ledger source is used only where the ledger anchor is kept. Its file form is NOT STATED (a later draft, after the trial of doc 16 BL-031; TO VERIFY, TV15-09). It must give every transaction and sequence change of each anchoring account in its validity range.

## 27. Verifier: algorithm

The steps are proposed for module `verify`. A check gives `pass`, `fail`, `pending` or `not-run`; the code words after a check are its reason codes, of `fail` unless marked. After a step with a `fail`, later steps are `not-run` `earlier-failure`. The public variant runs steps 1 to 5, 11 to 14 and 16; a step or check it cannot run for want of a record is `not-run` `public-variant`, except as step 14 states. A `not-run` counts, giving at best `INCOMPLETE`, except `earlier-failure`, `public-variant` and `no-ledger-anchor`.

A missed-anchor record is written by a later run, so a check that asks for one gives `fail` only where the package carries the `checkpoint` entry of the run that had to write it: for step 5 the one in the range of the day after the next listed day; for step 11 the first in the range of the deadline's day or later; for step 13 the first after the entry that records the receipt. Otherwise it is `not-run` `record-not-yet-covered`, which counts.

1. **Start.** Read the input file and the manifest, which must have the members of 25.3 and the fixed values of its first line; otherwise exit code 2, no verdict.
2. **Files.** The files present, the manifest files aside, are the paths of `files`, each allowed by 25.2 for the variant: `file-list`. Each has the listed size and raw identifier: `file-hash`. The builder's envelope is as 25.2 states, under `builder_key`, and passes the acceptance rule of section 6.3: `manifest-signature`. `format` equals the user's: `format-differs`; no `format` line: `not-run` `format-not-supplied`.
3. **Form.** Every `.json` file outside `definitions/` is canonical and has exactly the members and value forms its section gives, the manifest's `env` where it has that member, and the object hash it is named by: `form`. `sentences` holds sentences of section 28 only: `sentences`.
4. **Log.** Every `seq` from `first_seq` to `last_seq` has its body: `seq`. Entry hashes are computed from `previous_entry_hash`. The rest is for the confidential variant (public: `not-run` `public-variant`). `first_seq` is 1: `log-start`. Each record's `entry` is the body's `type`, and the commitment over salt and record hash is the body's `record`: `commitment`. Each listed envelope has its file: `envelope-missing`. Absent salt or record: `not-run` `salt-absent`.
5. **Checkpoints.** Each day of `checkpoint_days` has its file: `checkpoint-missing`. `number` rises by one and the ranges touch, from the manifest's `first_seq` to `last_seq`: `range`. `root`, `head` and `prev` are as section 20 defines them, the first `prev` only where `number` is 1: `checkpoint`. Each `checkpoint` record names the hash of the file of its `day`: `checkpoint-record`. A UTC day between two listed days has a missed-anchor record with `missing` `checkpoint`: `day-no-record`.
6. **Keys and signatures.** Key events are replayed by the validity rule of section 19. The keys of entries 1 and 2 are among the `personal-key` lines: `trust-root`; fewer than two lines: `not-run` `personal-keys-not-supplied`. Every listed envelope passes the acceptance rule and signs the record hash (for `lot_approved` the lot hash, for `package_built` the manifest hash) under a key valid at that `seq`: `signature`, `payload`, `key-invalid`. Each entry has the signers section 19 names; two required signers have different holders: `signers`, `one-person` (doc 15 §7, PF-5). `builder_key` is a personal key valid at `last_seq`: `builder-key`. Each envelope is printed as `info` `signed-act`.
7. **Segments.** For each `segment_receipt` record: its `body` is in `raw/`: `segment-missing`; the segment hash equals the record's `segment` and the envelope's `payload_hash`: `segment-hash`; the envelope has `purpose` `origin` under the record's `key`, a `gateway` key enrolled before that `seq`, and passes the acceptance rule: `segment-signature`; the record's other members equal the segment's, and `result` is `held` exactly where that key was retired before that `seq`: `receipt-fields`. Per device: no `sequence` occurs twice: `sequence-fork`; `previous` is the hash of the segment one lower, 64 zeros for the first: `chain`; a missing `sequence` lies in the range of a spool-gap record: `gap-no-record`, or `not-run` `gap-open`, which counts, while the last listed day is less than the spool retention after the day of the receipt above the gap.
8. **Recomputation** (doc 16 BL-048). Take the segments in the order of their receipt entries, with the files in force at each log position (one not in `files/`: `file-absent`). Recompute readings, interval versions, rule decisions with `decides`, holds and states (sections 10 to 13). Compare as sets of bytes: `intervals/`: `interval`; `decisions/`, with the solar elevation of DQ-010 as stored: `decision`; the holds a rule or `ingest` opens against the `hold_opened` records, both ways: `hold`.
9. **Lots.** For each `lot_approved` record recompute, at its `seq`, the guards, the three energies, `completeness`, `tier` and `tier_evidence`: `lot`. Where a tier, or a `decides` of step 8, rests on a label the verifier cannot derive, for want of a `host-address` line or of the user's copy of the receipt, the check is `not-run` `receipt-not-supplied`, not `fail`. At no `seq` do two `APPROVED` lots of a measurement point share a slot: `slot-shared` (doc 15 §5.4); `lot_sequence` is unique: `lot-sequence`; a superseding lot obeys section 17: `supersession`. The manifest's `corrections` equals the recomputed counts: `corrections`.
10. **Declarations, labels, releases.** Every `document` a record names is in `raw/`: `document-missing`. `outside_parties` equals what the records give: `outside-parties`. Labels (sections 14 and 18) are printed as `info` `label`. The verifier "can show that a document's hash was in the log under an anchored checkpoint, not that the named party exists or signed" (doc 15 CH-09, item 3): it prints `cross-attested` only where the user supplied the `host-address` lines and an equal copy of the receipt relied on; otherwise it prints `operator-recorded`, with `not-run` `receipt-not-supplied`. Each `release` record is printed as `info` `release` with the `seq` of the `criteria_approval` entry whose `files` hold its parameter and criteria files, or `none` (PF-7). In `ENV-C` a user's receipt lists the manifest's `criteria` in hexadecimal, from the adviser's `sender_address`, arrived before the earliest `observed_at` with occasion `commissioning` (doc 15 §7, PC-7); otherwise `not-run` `criteria-receipt`.
11. **Second anchor.** The proof is `missing`, `incomplete`, `complete` or `other-digest` by the tests of section 21; the deadline is the end of the checkpoint's UTC day plus the maximum delay; the record meant is a missed-anchor record with `missing` `second-anchor-proof` for the day. `other-digest`: `fail`. Not complete, `built_at` not after the deadline: `pending`. Not complete, `built_at` later: `missing-with-record`, or `fail` `missing-no-record`. Complete, no `second-anchor` line: `not-run` `not-entered`. Complete, entered time not after the deadline: `in-time`, and a record stands all the same. Complete, entered time later: `late-with-record`, or `fail` `late-no-record`. The `result` of the line is one of `other-digest`, `pending`, `missing-with-record`, `missing-no-record`, `not-entered`, `in-time`, `late-with-record`, `late-no-record`. The maximum delay is `second_anchor_max_delay_h` of the specification that `format` names, never a value read from the package.
12. **Ledger anchor, only where the ledger anchor is kept.** No anchor record in the package: `not-run` `no-ledger-anchor`. No `ledger-account` or `ledger-source` line: `not-run` `ledger-input-not-supplied`. Each source holds the recorded ledger, by sequence, hash and close time; if not, a reset shows: `not-run` `ledger-not-in-source`. The transaction's `manage_data` value is the checkpoint hash: `anchor-value`. The validity rule of section 22 holds for each supplied account: `validity-rule`. Two sources differ: `not-run` `sources-disagree` (doc 15 §5.4). The result for a checkpoint without an anchor record is NOT STATED (the founders at EG-4).
13. **Holder.** A file of `receipts/` equals the user's copy of the same number byte for byte: `receipt-differs`; its raw identifier is the `document` of a `declaration_recorded` record of type `holder_receipt` with that `receipt_number`: `receipt-unrecorded`. No checkpoint line in a user's copy gives another hash for a carried day: `hash-differs` (doc 15 §7, PF-6). A day is delivered, as section 23 defines, when a copy lists "the same hash from both hosts" (doc 15 CH-11, item 5), each from its `host-address`; without those lines: `not-run` `host-address-not-supplied`. No copy's range holds the whole UTC day after the checkpoint's day: `not-run` `receipt-not-supplied`. An undelivered day inside a supplied range has a missed-anchor record with `missing` `holder-delivery`: `undelivered-no-record`.
14. **Typed exceptions.** For each `exception_record`, `restore_record` and `key_event` of kind `exposure` or `succession`, in `seq` order, print the line of section 24 and apply the effect of the exception table: `fail` `head-mismatch` for `head-match=no`, and `not-run` `uncovered`, `receipt-not-supplied` and `account-not-supplied` for the three others; then print the `EXCEPTIONS` line. Step 14 prints its lines even after an earlier failure. `new-account-is-supplied-trust-root` is `yes` where a `ledger-account` line gives the new account. In the public variant, by proposal, a body of type `exception_record`, `restore_record` or `key_event` gives at best `CONSISTENT_WITH_EXCEPTIONS`, since an enrolment cannot be told from an exposure; a check of step 5, 11 or 13 that needs a record is `fail` where the condition above holds for step 5 or 11 and no `exception_record` body follows the day concerned, otherwise `not-run` `record-unreadable`, which counts.
15. **Display closure.** For each pair of consecutive `display_reading` events by the witness or the reviewer, print as `info` `closure` the two times, the difference of `display_mwh`, the sum of section 11 over the span "in every state" and "how much of that energy lies in approved lots" (doc 15 CH-07, item 3), and one `info` `closure-null` line per run of slots with null energy. No verdict changes: the reviewer's opinion judges PC-1 and PF-1.
16. **Verdict.** The first that holds, in the order of the verdict table: any `fail`; any `pending`; any `not-run` that counts; any typed exception; none of these.

```mermaid
flowchart TD
  S1["Proposed verifier, step 1"]
  X["Exit code 2"]
  A["Steps 2 to 7, integrity"]
  B["Steps 8 to 10, recomputation"]
  C["Steps 11 to 13, anchors and holder"]
  D["Steps 14 and 15, exceptions"]
  V["Step 16, verdict"]
  S1 --> X
  S1 --> A
  A --> B
  B --> C
  C --> D
  D --> V
  A --> V
  B --> V
  C --> V
```

## 28. Verifier: report, verdicts and exit codes

The report is text of U+0020 to U+007E, one line feed after each line, in this order and these forms:

```text
QWATT-VERIFY 1
PACKAGE manifest=<manifest hash> variant=<variant> env=<env> period=<period_start>..<period_end> built-at=<built_at>
TRUST-ROOT <a line of one of the first four forms of the input file, as written>
TRUST-ROOT <personal-key|host-address|format|ledger-account> not-supplied
OUTSIDE-PARTY party=<party> functions=<function>[,<function>] relationship-declaration=<YYYY-MM-DD|none> first-document=<YYYY-MM-DD|none>
CHECK step=<n> result=<fail|pending|not-run|info> reason=<code> subject=<text to the end of the line>
SECOND-ANCHOR day=<YYYY-MM-DD> proof=<proof> deadline=<time> record=<seq|none> entered=<time|none> result=<result> tool=<tool name|none>
CHECK step=<n> result=<pass|fail|pending|not-run>[ reason=<earlier-failure|public-variant|no-ledger-anchor>]
LIMIT <number> <sentence>
VERDICT <verdict> exit=<exit code>
```

`TRUST-ROOT` lines keep the input file's order; a `not-supplied` line stands for each of the four forms without a line. One `OUTSIDE-PARTY` line per party of the manifest shows its functions and the checkpoint days of its relationship declaration and of its first recorded declaration or device event, for the engagement rule of doc 15 §10; it changes no verdict.

Steps 2 to 15 print in order: detail lines, sorted by reason, then subject, in byte order, then a summary `CHECK` line with the first of `fail`, `pending`, `not-run` and `pass` that a detail has. The subject is the path, `seq`, day, hash or key concerned. Step 11 prints its `SECOND-ANCHOR` lines by day, step 14 the exception lines of section 24. A run that cannot start prints `QWATT-VERIFY 1` and `CHECK step=1 result=fail reason=<input-file|manifest>`.

Each `LIMIT` line carries one of six fixed sentences, compared byte for byte by a test; the quotation marks are not part of them.

1. Always: "The trust roots above were supplied by the user of this verifier, who states where each came from; none was taken from the package." (doc 15 CH-11, item 5)
2. Until EG-7 is passed: "Only QWATT's code checked the chain."
3. Always: "The software that built and checked this package was written with an AI assistant." Until EG-7 is passed, on the same line after one space: "Code and tests were written by one AI-assisted process." (doc 15 CH-10; doc 15 §8)
4. Always: "The SECOND-ANCHOR lines show for which checkpoints the user entered a time; QWATT's code checked none of these times."
5. For `ENV-C`: "The gateway clock and the inverter-off test were observed only at occasions arranged with QWATT."
6. Only where the ledger anchor is dropped, read as a package without an anchor record: "No key signed the daily checkpoint messages. The hosts' agreement is shown by both founders' signatures on the holder's receipts."

<!-- gen:verdicts -->

| Rank | Verdict | Exit code | When |
|---|---|---|---|
| 1 | `FAILED` | 1 | Any check found a contradiction: a hash, signature, chain, root or recomputation that does not match; two approved lots sharing a slot; a lot approved by one person; a second-anchor proof naming another digest; a late or missing proof with no exception record; a breach of the ledger validity rule where the ledger anchor is kept; a restored log head that does not match the last checkpoint; a checkpoint hash or a receipt that differs from the holder's copy the user supplies (PF-6) |
| 2 | `PENDING` | 3 | No check failed, and a second-anchor proof is still incomplete in a package built before the deadline of its checkpoint. A later build replaces the package |
| 3 | `INCOMPLETE` | 4 | No check failed and none is pending, and a check could not run for want of an input the user supplies: a trust root, an attested time, a receipt of the holder that the package relies on for a checkpoint day or for a label, the successor account. Also: two ledger sources supplied by the user disagree; a missed anchor that no later checkpoint covers; a record the package does not yet carry or, in the public variant, cannot show |
| 4 | `CONSISTENT_WITH_EXCEPTIONS` | 5 | Every check ran and passed, and the package contains at least one typed exception |
| 5 | `CONSISTENT` | 0 | Every check ran and passed, and the package contains no typed exception |

Second anchor (doc 15, section 6.2).

| Case | Verdict | Proposal of the specification |
|---|---|---|
| A proof naming another digest, or a late or missing proof with no exception record | FAILED |  |
| A late proof with its record | at best CONSISTENT_WITH_EXCEPTIONS |  |
| A proof still incomplete inside the delay | PENDING | Proposal: inside the delay is judged at the build time in the manifest, not at the clock of the machine that runs the verifier |
| No result entered by the user | at best INCOMPLETE | Proposal: one text line per checkpoint with the UTC day, the attested time and the name of the tool |

<!-- /gen:verdicts -->

The names are those of doc 15 §5.4; precedence, exit codes and every condition doc 15 does not state are proposals. A run of this verifier is "reproduction with QWATT's verifier" (doc 15 CH-09, item 1), never outside recomputation.

## 29. Conformance vectors

The author of the sealed set receives this document, the eight definition files and the generator, and nothing of QWATT's code. The author makes every key a vector needs and returns "The vector set, the hash of its expected results and a note on the first run" (doc 15 §7). The hash is committed before the run (doc 15 CH-09, item 4).

A primitive vector gives input bytes and the expected bytes, hash, root, acceptance or refusal. A package vector gives a package directory, an input file (section 26) with the files it names, the expected exit code and the expected `VERDICT`, `CHECK`, `SECOND-ANCHOR` and exception lines the case is about. No expected value is given here: the author computes them.

(Q) marks a case doc 15 or doc 16 requires among QWATT's own tests, (S) one doc 15 requires in the sealed set; unmarked cases are this list's own.

- Section 6.1: each refusal of the canonical form; a time without `Z`, refused by DQ-026.
- Section 6.3, where libraries differ (Q; doc 16 BL-034): S not below L; a y-coordinate not below p in A and in R; small-order A; small-order R; a signature valid under one of the two equations of RFC 8032 §5.1.7 only.
- Section 6.5: roots for 0, 1, 2, 3 and 5 leaves.
- Section 10: a key event after which a late segment arrives.
- Section 11: reads 2 s before and 2 s after a boundary (Q; doc 15 CH-07, item 6); once the points below are fixed, a wrap and a regression.
- Section 12, once those are fixed: each of the fourteen rules firing, and firing without deciding.
- Sections 16 and 17: slot exclusion; overlap; each correction case, with a tier-only supersession (S; doc 15 CH-14).
- Step 7: an altered reading; an omitted segment (Q; doc 16 BL-048).
- Step 10: "a package that names an invented party" (S, Q; doc 15 CH-09, item 3). The expected result shows the document's hash in the log and never `cross-attested`.
- Step 14: one package per typed exception (Q; doc 15 §10), a restored log head that does not match among them.
- Steps 4, 11, 13 and 16: a commitment opened with a wrong salt; each of the four second-anchor cases of the verdict table; a receipt that differs from the user's copy; each verdict.
- Section 25: a public variant with no energy value, site identifier, location or owner (Q; doc 16 BL-047).
- Step 12, only where the ledger anchor is kept: an operation in another account's transaction that names the anchoring account as source; a sequence bump (Q; doc 16 BL-031); a reset shown by the anchor record.

No vector can yet be written for:

- rule decisions, intervals after a negative difference, and lots: the class predicates of the fourteen rules (the cards of doc 06a, as section 12 amends them), the byte form of the rule-set, parameter and criteria files, and the points sections 9, 12 and 16 mark NOT STATED are not fixed (a later draft);
- every value measured on the bench (BL-032); a vector states its own device profile and parameter file;
- the signature a hardware key produces (TO VERIFY, TV15-12);
- the solar function of DQ-010 (TO VERIFY, TV15-10); vectors carry the stored elevation;
- the parsing of a proof file, until the spike fixes the mechanism (doc 16 BL-030), and the ledger source file of section 26.

Until the sealed set exists, results are stated as "tested against in-house vectors only" (doc 15 CH-09, item 4).

## 30. Data model

The build must have one PostgreSQL schema of 19 tables, without partitioning or row-level security, and three database roles: migrations, application and ingestion (doc 15 CH-13). Readings, raw objects and log entries must be append-only by trigger. "Each invariant will be implemented twice, once as a database constraint and once in the offline verifier" (doc 15 §5.4): the constraint lines below list the invariants. The entity definition file is the only list, and "the schema is generated from it" (doc 15 §5.8).

Types: `id` is a database number, never inside a hashed object; `int` is a signed 64-bit integer; `mwh` an `int` of milliwatt-hours; `ref X` a foreign key; `text` a string of rule 7 (section 6.1); the others have the forms of section 3.

"There will be no table for positions, eligibility, tracking records, registry bindings, submissions, evidence statements, factors, allocations, consumption, disputes, roles and permissions, sessions or notifications" (doc 15 §5.4).

<!-- gen:entities -->

Basis: D = fixed by doc 15, section 5.4; P = proposal of the specification. A type ending in "?" may be null.

**1. `party`.** A person or organisation with a relationship class and its declaration of relationships.

| Column | Type | Basis | Note |
|---|---|---|---|
| `party_ident` | ident | P | Unique |
| `kind` | enum(person, organisation) | P |  |
| `relationship_class` | enum(operator, related, outside) | P | operator: a founder (Version 1 name, doc 11 SOD-03). related: a declared relative, household member, employee or contractor of QWATT or of a founder. outside: none declared. The values related and outside are proposals |
| `functions` | text | P | Space-separated set of: founder, site_owner, installer, laboratory, witness, adviser, reviewer, holder, vector_author, counsel. Entered by a founder, so operator-attested |
| `sender_address` | text? | P | The address the party sends from to the holder; null for a founder. Entered by a founder, so operator-attested |
| `relationship_declaration` | ref declaration? | P | The verifier prints its date or none for each outside party |
| `enrol_entry` | ref log_entry | P |  |

Constraints: party_ident unique; a party of class operator holds the function founder and no other; one party combines no outside functions other than holder with counsel, or vector_author with adviser (doc 15 section 7).

**2. `site`.** One installation, its owner party and the hash of the site agreement.

| Column | Type | Basis | Note |
|---|---|---|---|
| `site_ident` | ident | P | Unique |
| `env` | enum(ENV-A, ENV-B, ENV-C) | P | A field trial is "not counted as ENV-C" (doc 15 CH-08); its value is NOT STATED (the founders) |
| `owner` | ref party | P |  |
| `agreement` | rawid? | P | The signed site agreement with consent. Required in ENV-C |
| `lat_mdeg` | int | P | Latitude in millidegrees, north positive. Input of DQ-010 |
| `lon_mdeg` | int | P | Longitude in millidegrees, east positive. Input of DQ-010 |
| `enrol_entry` | ref log_entry | P |  |

Constraints: site_ident unique; a site whose owner is not of class outside is capped at T2 by the tier rule (doc 15 CH-07 item 2).

**3. `measurement_point`.** One electrical location with a direction; the pilot has one, the inverter's AC output.

| Column | Type | Basis | Note |
|---|---|---|---|
| `mp_ident` | ident | P | Unique |
| `site` | ref site | P |  |
| `direction` | enum(generation) | P | The pilot point is the AC output of a PV-only inverter, gross of site loads (doc 15 CH-07 item 4) |
| `slot_s` | int | P | Slot length in seconds. 300 is the only figure doc 15 uses; the value for ENV-C is not stated |
| `ac_rating_mw` | int | P | Inverter AC rating in milliwatts. Ceiling of DQ-017 |
| `rating_document` | rawid? | P | The document the rating was read from |
| `enrol_entry` | ref log_entry | P |  |

Constraints: mp_ident unique; slot_s > 0 and 86400 is a multiple of slot_s.

**4. `device`.** Meter, inverter or gateway: type, serial, firmware, register map hash, image hash.

| Column | Type | Basis | Note |
|---|---|---|---|
| `device_ident` | ident | P | Unique |
| `site` | ref site | P |  |
| `mp` | ref measurement_point? | P | Null for a gateway |
| `type` | enum(meter, inverter, gateway) | P | In ENV-A and ENV-B the devices are emulated or replayed |
| `serial` | text | P | As read back over the protocol. Compared by DQ-020 with the value in each segment |
| `firmware` | text | P |  |
| `register_map_hash` | hash? | P | Meter and inverter |
| `image_hash` | hash? | P | Gateway; the hash recorded at commissioning and at each visit |
| `profile` | rawid? | P | The device profile file of a meter or inverter (section 8 of the specification) |
| `enrol_entry` | ref log_entry | P |  |

Constraints: device_ident unique; unique (type, serial); a device row is never updated: a firmware change, a new image or a new profile is a device event, a replacement is a new row.

**5. `device_event`.** Installation, seal, calibration, firmware change, replacement, visit, display reading.

| Column | Type | Basis | Note |
|---|---|---|---|
| `record_hash` | hash | P | Unique. Hash of the signed record |
| `device` | ref device | P |  |
| `type` | enum(installation, seal, calibration, firmware_change, replacement, visit, display_reading) | D | The seven types of doc 15 section 5.4 |
| `kind` | text? | P | calibration: certificate or load_test. seal: applied, check or broken. Otherwise null |
| `occasion` | enum(commissioning, visit, inspection, close_out, none) | P | The four occasions of doc 15 CH-07 item 3; none for an event made without attending the site |
| `observed_at` | time | P | As stated by the observer; a claimed time |
| `observer` | ref party | P |  |
| `document` | rawid? | P | The observer's own signed document |
| `label` | enum(operator-recorded, cross-attested) | P | cross-attested only when a holder receipt recorded in the log lists the hash of the document from the observer's sender_address (doc 15 CH-09 item 3); the reviewer's confirmation has no recorded form (section 18). Derived; never inside the hashed record |
| `display_mwh` | int? | P | display_reading: the forward register value read on the display, in mWh |
| `display_reverse_mwh` | int? | P | display_reading: the reverse register (doc 15 CH-07 item 3); its use in closure is NOT STATED (the founders with the adviser) |
| `ref_uncertainty_ppm` | int? | P | calibration load_test: uncertainty stated on the certificate of the reference |
| `class_limit_ppm` | int? | P | calibration load_test: the meter's class limit |
| `valid_until` | day? | P | calibration certificate: end of validity if the certificate states one |
| `result` | enum(ok, not_ok)? | P | seal check: seals intact and serial numbers equal to the commissioning record; at the inspection also conductors traced (doc 15 CH-07 item 2). load_test: inside the limit of doc 15 CH-07 item 9: class_limit_ppm with a qualifying reference, class_limit_ppm + ref_uncertainty_ppm otherwise |
| `log_entry` | ref log_entry | P |  |

Constraints: record_hash unique; type display_reading requires display_mwh; kind load_test requires ref_uncertainty_ppm and class_limit_ppm; the reference qualifies only if ref_uncertainty_ppm * 3 <= class_limit_ppm (doc 15 CH-07 item 9); an observer of class operator is refused for display_reading, for seal with kind check, for calibration and for occasion inspection (doc 15 section 7, what the founders may not sign).

**6. `raw_object`.** Hash, size and location of bytes received; the bytes are in the raw store.

| Column | Type | Basis | Note |
|---|---|---|---|
| `raw_id` | rawid | P | Primary key. SHA-256 of the stored bytes, with no domain tag |
| `size_bytes` | int | P |  |
| `location` | text | P | Key in the raw evidence store |
| `kind` | enum(segment, document, proof, file) | P | file: a rule-set, parameter, criteria or device profile file |
| `received_at` | time | P | Clock of the receiving host. Never inside a hashed object |

Constraints: append-only by trigger (doc 15 section 5.4); the stored bytes hash to raw_id; checked at insert and at every restore.

**7. `reading`.** One register value with device, read time, segment and state.

| Column | Type | Basis | Note |
|---|---|---|---|
| `id` | id | P |  |
| `device` | ref device | P |  |
| `channel` | enum(meter, inverter) | P | meter is the authoritative source; inverter serves DQ-015 only (doc 15 section 5.8) |
| `read_at` | time | P | Gateway clock at the read |
| `count` | int | P | The register as an unsigned integer of at most 9,223,372,036,854,775,807, before scaling by the profile step |
| `segment` | ref raw_object | P | The stored request body |
| `position` | int | P | Index of the reading inside the segment |
| `state` | enum(RECEIVED, ACCEPTED, REJECTED_SCHEMA, REJECTED_AUTH, DUPLICATE) | D |  |

Constraints: unique (segment, position); count >= 0; append-only by trigger (doc 15 section 5.4); the trigger admits one change of state, out of RECEIVED, inside the inserting transaction.

**8. `interval_version`.** Energy of one slot of one measurement point in integer mWh, with its boundary readings and state.

| Column | Type | Basis | Note |
|---|---|---|---|
| `interval_hash` | hash | P | Unique. Hash of the interval object, which a lot lists |
| `mp` | ref measurement_point | P |  |
| `slot_start` | time | P | A multiple of slot_s from the Unix epoch, UTC |
| `slot_count` | int | P | 1; more than 1 for a coarse interval, which carries one register difference over several slots |
| `version` | int | P | From 1 per measurement point and slot_start |
| `energy_mwh` | mwh? | P | Register difference times the profile step. Null while a register regression is unresolved (energy undefined) |
| `start_reading` | ref reading | P |  |
| `end_reading` | ref reading | P |  |
| `state` | enum(NORMALIZED, VALIDATED, QUARANTINED, REJECTED, RECONCILED) | D |  |
| `current` | bool | P | True for the newest version covering its slots |

Constraints: unique (mp, slot_start, version); energy_mwh is null or >= 0: a negative difference is never stored and never clamped (DQ-009, DQ-011, DQ-012); at most one current row per measurement point and slot_start, by a partial unique index (the one exclusion constraint of doc 15 section 5.7 is on lot_slot); module energy and the verifier check that coarse intervals do not overlap; both boundary readings are ACCEPTED readings of channel meter, each the last read at or before its boundary within one poll period (doc 15 CH-07 item 6).

**9. `rule_decision`.** One record per rule and subject, whatever the outcome.

| Column | Type | Basis | Note |
|---|---|---|---|
| `id` | id | P |  |
| `rule` | text | P | DQ identifier of doc 06a |
| `subject_kind` | enum(segment, reading, interval, day) | P |  |
| `subject` | text | P | Segment hash; segment hash, a slash and the position; interval hash; or measurement point, a slash and the UTC day |
| `outcome` | enum(PASS, FIRED, SKIPPED, NOT_APPLICABLE, INSUFFICIENT_DATA) | P | Version 1 names (doc 06a section 2) |
| `class` | text? | P | The class that fired |
| `severity` | enum(INFO, WARN, QUARANTINE, REJECT)? | P | Version 1 names (doc 06a section 2) |
| `reason_code` | text | P | dq.<rule number>.<class in lower case>; section 12.1 gives the other forms |
| `decides` | bool | P | False inside the record-only window of the rule, and whenever a parameter its finding rests on has status placeholder. A decision with decides false changes no state and opens no hold (doc 15 CH-15) |
| `rule_set` | rawid | P |  |
| `parameters` | rawid | P |  |
| `inputs_hash` | hash | P | Hash of the canonical object of the inputs the rule read |

Constraints: unique (rule, subject_kind, subject, rule_set, parameters).

**10. `hold`.** A reason an interval or period may not enter a lot, with its resolution.

| Column | Type | Basis | Note |
|---|---|---|---|
| `id` | id | P |  |
| `mp` | ref measurement_point | P |  |
| `span_start` | time | P |  |
| `span_end` | time | P | Half-open span of whole slots |
| `lot` | ref lot? | P | Set for CORRECTION_PENDING: the approved lot whose period is the span |
| `reason` | enum(RECONCILIATION_FAILED, LATE_FINDING, KEY_REVOKED, DISPUTE_OPEN, CORRECTION_PENDING, RULE_QUARANTINE) | P | The first five are kept by doc 15 section 5.8. RULE_QUARANTINE is a proposal: a deciding QUARANTINE finding at the first rule run |
| `opened_by` | text | P | The rule identifier (as DQ-017), the segment hash, the raw identifier of the challenge, or the lot hash |
| `open_entry` | ref log_entry | P |  |
| `status` | enum(OPEN, RELEASED, REJECTED) | D |  |
| `resolve_entry` | ref log_entry? | P |  |

Constraints: status is OPEN exactly while resolve_entry is null; a resolution carries two envelopes of two different persons, except the release of CORRECTION_PENDING by the approval of the correcting lot.

**11. `lot`.** Measurement point, period, energy, tier, rule and parameter hashes, state, lot sequence.

| Column | Type | Basis | Note |
|---|---|---|---|
| `lot_hash` | hash | P | Unique. Hash of the lot object that proposer and approver both sign |
| `mp` | ref measurement_point | P |  |
| `lot_sequence` | int | P | Assigned at proposal from a counter per measurement point; a rejected proposal leaves a number unused |
| `period_start` | time | P |  |
| `period_end` | time | P | Half-open period of whole UTC slots, starting and ending at 00:00:00Z |
| `energy_mwh` | mwh | P |  |
| `energy_validated_mwh` | mwh | P | Energy in VALIDATED intervals |
| `energy_reconciled_mwh` | mwh | P | Energy in RECONCILED intervals |
| `tier` | enum(T0, T1, T2, T3) | P | Derived by the tier rule; never typed in |
| `rule_set` | rawid | P |  |
| `parameters` | rawid | P |  |
| `state` | enum(DRAFT, PENDING_APPROVAL, APPROVED, SUPERSEDED, REJECTED) | D |  |
| `supersedes` | ref lot? | P |  |
| `approve_entry` | ref log_entry? | P |  |

Constraints: unique (mp, lot_sequence) (doc 15 CH-14); energy_mwh = energy_validated_mwh + energy_reconciled_mwh; a row in state DRAFT may be deleted; from PENDING_APPROVAL on only state and approve_entry change; proposer and approver are two different persons.

**12. `lot_slot`.** The slots of a lot; carries the exclusion constraint.

| Column | Type | Basis | Note |
|---|---|---|---|
| `lot` | ref lot | P |  |
| `mp` | ref measurement_point | P |  |
| `slot_start` | time | P |  |
| `slot_count` | int | P |  |
| `interval` | ref interval_version | P |  |
| `live` | bool | P | True exactly while the lot is APPROVED |

Constraints: exclusion: no two rows with live true of one measurement point share a slot (doc 15 CH-14, read with doc 15 section 5.4: only APPROVED lots count); the approval of a correcting lot and the move of the lot it replaces to SUPERSEDED are one transaction, so the constraint is checked once, at commit.

**13. `correction`.** Links a superseding lot to the lot it replaces, with the reason.

| Column | Type | Basis | Note |
|---|---|---|---|
| `superseding_lot` | ref lot | P | Unique |
| `replaced_lot` | ref lot | P | Unique |
| `reason` | enum(energy, tier) | P | tier: same interval versions and unchanged energy, a higher tier (doc 15 CH-07 item 2) |
| `cause` | text | P | Short text of the restricted repertoire |
| `evidence` | rawid? | P |  |
| `log_entry` | ref log_entry | P | The lot superseded entry |

Constraints: a lot is replaced at most once and replaces at most one lot; both lots have the same measurement point and period.

**14. `declaration`.** A party's signed document, by type: claim status, consent, commissioning record, criteria approval, relationship declaration, review opinion, holder's receipt. The document is a raw object; the row holds its hash, type, party, period and label (CH-09).

| Column | Type | Basis | Note |
|---|---|---|---|
| `id` | id | P |  |
| `document` | rawid | D |  |
| `type` | enum(claim_status, consent, commissioning_record, criteria_approval, relationship_declaration, review_opinion, holder_receipt) | D | The seven types of doc 15 section 5.4 |
| `party` | ref party | D |  |
| `period_start` | time? | D |  |
| `period_end` | time? | D |  |
| `files` | rawid[]? | P | criteria_approval: the files approved |
| `label` | enum(operator-recorded, cross-attested) | D | operator-recorded until a holder receipt recorded in the log lists the hash from the party's sender_address; the reviewer's confirmation has no recorded form (section 18). Derived; never inside the hashed record |
| `log_entry` | ref log_entry | P | The first declaration recorded entry |

Constraints: unique (document, type); a holder's receipt is one row with one envelope and one log entry per founder who recorded it.

**15. `signature_envelope`.** Signer key, role exercised, signed digest, signature.

| Column | Type | Basis | Note |
|---|---|---|---|
| `envelope_hash` | hash | P | Unique |
| `key` | ref key_record | D |  |
| `role` | enum(platform_operator, site_owner, meter_operator, data_provider, technical_verifier, independent_auditor) | D | The six roles of doc 15 section 5.5. Envelopes are made only by QWATT keys, so only platform_operator, technical_verifier and data_provider occur |
| `purpose` | enum(origin, record, propose, approve, reject, key_event, manifest) | P |  |
| `payload_hash` | hash | D | The signed digest |
| `sig` | 64 bytes | D | Ed25519 signature |
| `signed_at` | time | P | The signer's clock; a claimed time that decides nothing |

Constraints: envelope_hash unique; inserted only after the signature verifies under the acceptance rule and the key is valid at the log position of the act; for the origin envelope of a segment the key need only be enrolled, retired or not.

**16. `key_record`.** Public key, holder party, class, validity range, anchoring account record.

| Column | Type | Basis | Note |
|---|---|---|---|
| `public_key` | 32 bytes | P | Primary key. The key identifier everywhere is the public key as 64 lower-case hexadecimal characters |
| `holder` | ref party | D |  |
| `device` | ref device? | P | Gateway key only |
| `class` | enum(gateway, personal, anchoring) | D | Classes KC-01, KC-03 and KC-06 of doc 11 (doc 15 CH-12) |
| `env` | enum(ENV-A, ENV-B, ENV-C) | P |  |
| `valid_from_entry` | ref log_entry | P | The key event that enrolled it. Validity is a range of log positions, not of clock times |
| `valid_to_entry` | ref log_entry? | P | The key event that retired it |
| `account` | text? | P | Anchoring key only, where the ledger anchor is kept: the account it signs for |
| `account_first_ledger` | int? | P |  |
| `account_last_ledger` | int? | P | Closed by an account succession |

Constraints: a key is enrolled once and never enrolled again after it is retired; at most two personal keys and one gateway key per device are valid at any log position (a spare personal key is undecided, TV15-12).

**17. `log_entry`.** One hash-chained entry of the single evidence log.

| Column | Type | Basis | Note |
|---|---|---|---|
| `seq` | int | P | Primary key. From 1, without a gap. Order in the log, not a clock, decides before and after |
| `type` | enum(enrolment, device_event, key_event, release, segment_receipt, hold_opened, hold_resolved, lot_approved, lot_superseded, declaration_recorded, package_built, checkpoint, restore_record, exception_record) | P | The fourteen types of doc 15 section 5.7; the machine names are proposals |
| `record_hash` | hash | P | Hash of the record the entry carries. Not inside the entry body |
| `record_commitment` | hash | P | Salted commitment to record_hash; the entry body holds this, not record_hash (doc 15 CH-03) |
| `envelopes` | hash[] | P | Hashes of the envelopes over record_hash; empty for an entry no person signs |
| `body_hash` | hash | P |  |
| `entry_hash` | hash | P | Chains to the entry before it |
| `appended_at` | time | P | Clock of host 1. Not inside the hashed body; assigns the entry to a UTC day |

Constraints: append-only by trigger (doc 15 section 5.4); entry_hash(n) is computed from entry_hash(n-1) and body_hash(n); entry_hash(0) is 32 zero bytes; the salt is kept outside this table and outside the raw store (doc 15 CH-03); where is NOT STATED (the founders, BL-039).

**18. `checkpoint`.** Day, root, previous hash, second anchor record, ledger anchor record where used, status.

| Column | Type | Basis | Note |
|---|---|---|---|
| `number` | int | P | Primary key. From 1 |
| `day` | day | D | Unique |
| `first_seq` | int | P |  |
| `count` | int | P | Number of entries covered; 0 is allowed |
| `root` | hash | D | Merkle root over the entry hashes of the covered entries, in seq order |
| `head` | hash | P | entry_hash of the last covered entry |
| `prev` | hash | D | Hash of the checkpoint before it; 32 zero bytes for the first |
| `checkpoint_hash` | hash | P | Unique. Hash of the checkpoint object; the subject of every anchor |
| `status` | enum(PUBLISHED, ANCHORED, UNANCHORED) | D |  |
| `proof` | rawid? | P | Second anchor record: the proof file |
| `proof_complete_at` | time? | P | Second anchor record: clock of host 1 when the complete proof was stored |
| `ledger_tx` | text? | P | Ledger anchor record, only where the ledger anchor is kept: transaction hash |
| `ledger_seq` | int? | P | Ledger anchor record: ledger sequence |
| `ledger_passphrase` | text? | P | Network passphrase (doc 15 CH-11 item 4) |
| `ledger_hash` | hash? | P | Ledger hash |
| `ledger_close_time` | time? | P | Close time |
| `delivered_at` | time? | P | When the daily line was sent to the holder |

Constraints: one checkpoint per UTC day at most (doc 15 CH-11); first_seq = first_seq + count of the checkpoint before it; the status, the anchor records and delivered_at are outside the hashed checkpoint object.

**19. `package`.** Manifest hash, variant, period, recipient, build time.

| Column | Type | Basis | Note |
|---|---|---|---|
| `manifest_hash` | hash | D | Primary key |
| `variant` | enum(confidential, public) | D |  |
| `period_start` | time | D |  |
| `period_end` | time | D |  |
| `recipient` | ref party? | D |  |
| `built_at` | time | D | Clock of the builder's machine. The reference time for the verdict PENDING |
| `log_entry` | ref log_entry | P |  |

Constraints: the manifest carries one envelope of purpose manifest, of the founder who built the package.

<!-- /gen:entities -->

## 31. State sets

Doc 15 §5.4 keeps three state machines (reading, interval, lot) and two status sets (hold, checkpoint) "without a transition table": five sets, 21 states. It restates no transition, so every transition below is a proposal, built on doc 06 §5.3 where a source is named. "created" means that the row is created.

<!-- gen:states -->

**Reading (state machine).**

| State | Meaning | Final |
|---|---|---|
| `RECEIVED` | Parsed from a stored segment; not yet judged |  |
| `ACCEPTED` | Passed the door checks; may bound a slot | yes |
| `REJECTED_SCHEMA` | Failed a constraint of DQ-026 | yes |
| `REJECTED_AUTH` | Its segment verifies under a key enrolled for another device or environment | yes |
| `DUPLICATE` | Same device, channel, read time and count as an earlier reading | yes |

| From | To | Act that causes it | Guard | Version 1 source |
|---|---|---|---|---|
| created | `RECEIVED` | Ingestion stores a segment whose device signature and chain position verify, and parses it | A request whose signature fails leaves no raw object and no reading (doc 15 section 5.8) | doc 06 section 5.3, R-1 |
| `RECEIVED` | `ACCEPTED` | Door checks of DQ-002, DQ-026 and DQ-027 pass, or of DQ-027 only class KEY_RETIRED fires (section 10) | Same transaction as the insert | R-2 |
| `RECEIVED` | `REJECTED_SCHEMA` | DQ-026 fires on the reading | Other readings of the segment are judged on their own | R-3 |
| `RECEIVED` | `REJECTED_AUTH` | DQ-027 class BINDING fires: the signing key is enrolled, but not for the device or the environment the segment header names |  | R-4 |
| `RECEIVED` | `DUPLICATE` | DQ-002 class EXACT fires |  | R-5 |

**Interval (state machine).**

| State | Meaning | Final |
|---|---|---|
| `NORMALIZED` | Register difference computed from two ACCEPTED boundary readings |  |
| `VALIDATED` | The rule run is complete and no deciding finding stops it |  |
| `QUARANTINED` | A deciding QUARANTINE finding; an OPEN hold names the span |  |
| `REJECTED` | A deciding REJECT finding, or a hold resolved as REJECTED | yes |
| `RECONCILED` | Only that rule DQ-015 compared the interval with the second source and found it inside tolerance (doc 15 section 5.4) |  |

| From | To | Act that causes it | Guard | Version 1 source |
|---|---|---|---|---|
| created | `NORMALIZED` | Module energy forms an interval version | Both boundary readings ACCEPTED and inside one poll period of their boundaries | doc 06 section 5.3, I-1 |
| `NORMALIZED` | `VALIDATED` | Rule run complete with no deciding QUARANTINE or REJECT finding |  | I-2 |
| `NORMALIZED` | `QUARANTINED` | A deciding QUARANTINE finding; the run writes hold opened with reason RULE_QUARANTINE |  | I-3 |
| `NORMALIZED` | `REJECTED` | A deciding REJECT finding |  | I-4 |
| `QUARANTINED` | `VALIDATED` | resolve hold with status RELEASED | No other OPEN hold on the span; two different persons signed | I-5 |
| `QUARANTINED` | `REJECTED` | resolve hold with status REJECTED | Two different persons signed | I-6 |
| `VALIDATED` | `RECONCILED` | A deciding DQ-015 decision with outcome PASS | Not inside the record-only window: a comparison made there is stored and moves no state | I-7, narrowed by doc 15 section 5.4 |
| `VALIDATED` | `REJECTED` | resolve hold with status REJECTED on a hold opened after validation | If the slot is in an APPROVED lot, the same transaction opens CORRECTION_PENDING on that lot |  |
| `RECONCILED` | `REJECTED` | resolve hold with status REJECTED on a hold opened after validation | If the slot is in an APPROVED lot, the same transaction opens CORRECTION_PENDING on that lot |  |

**Lot (state machine).**

| State | Meaning | Final |
|---|---|---|
| `DRAFT` | Computed by propose lot, not yet signed. Not an evidence object; may be discarded |  |
| `PENDING_APPROVAL` | Signed by the proposer. Reserves nothing |  |
| `APPROVED` | Signed by a second person; its slots are excluded from every other approved lot |  |
| `SUPERSEDED` | Replaced by an approved correcting lot; it stays readable | yes |
| `REJECTED` | Refused by the second person, with a reason | yes |

| From | To | Act that causes it | Guard | Version 1 source |
|---|---|---|---|---|
| created | `DRAFT` | propose lot computes the lot for a period | Every listed interval is the current version, VALIDATED or RECONCILED, wholly inside the period, not longer than max_coarse_s, with no OPEN hold on its span except CORRECTION_PENDING; no OPEN hold of DQ-011 on the measurement point whose regression lies before the period end | doc 06 section 5.3, L-1, amended by doc 15 section 5.4 |
| `DRAFT` | `PENDING_APPROVAL` | The proposer signs the lot hash (purpose propose) |  | L-2 |
| `PENDING_APPROVAL` | `APPROVED` | approve lot: a different person signs the same lot hash (purpose approve); the entry lot approved is appended | Recomputation from the raw store equals the proposal; the tier rule gives the stated tier; the guards of the draft still hold; neither stop of section 16 applies; the exclusion constraint holds at commit | L-3 |
| `PENDING_APPROVAL` | `REJECTED` | approve lot records a rejection: a different person signs the lot hash (purpose reject) and gives a reason | No log entry: doc 15 section 5.7 names no entry type for it | L-4 |
| `APPROVED` | `SUPERSEDED` | Approval of the correcting lot; the entry lot superseded is appended in the same transaction | The correcting lot has the same measurement point and period | L-7; doc 15 section 5.4 |

**Hold (status set).**

| State | Meaning | Final |
|---|---|---|
| `OPEN` | The span may not enter a lot |  |
| `RELEASED` | The span may be used | yes |
| `REJECTED` | The span stays out: its intervals become REJECTED | yes |

| From | To | Act that causes it | Guard | Version 1 source |
|---|---|---|---|---|
| created | `OPEN` | A deciding rule finding, a segment received after the key event that retires its key, an imported challenge, or a newer interval version or a rejection under an approved lot. The entry hold opened is appended; no signature | Opening only blocks, so no person signs it |  |
| `OPEN` | `RELEASED` | resolve hold: one founder proposes, the other co-signs; the entry hold resolved is appended when the second envelope is added. CORRECTION_PENDING is released by the approval of the correcting lot instead | Two different persons. A hold opened by a person's act is not resolved by that person alone (doc 06 section 5.2) |  |
| `OPEN` | `REJECTED` | resolve hold, as above, with status REJECTED | Two different persons |  |

**Checkpoint (status set).**

| State | Meaning | Final |
|---|---|---|
| `PUBLISHED` | Both hosts agreed on the hash and it has left QWATT: feed, mirror and the line to the holder |  |
| `ANCHORED` | Every anchor the branch requires is complete inside its delay | yes |
| `UNANCHORED` | A deadline passed first; a missed-anchor record names the day | yes |

| From | To | Act that causes it | Guard | Version 1 source |
|---|---|---|---|---|
| created | `PUBLISHED` | run checkpoint, after host 2 has recomputed the root from its own copy and returned the same hash | A day with no run has no row; a later checkpoint covers its entries |  |
| `PUBLISHED` | `ANCHORED` | A later run stores a complete second-anchor proof before the deadline and, where the ledger anchor is kept, the ledger transaction is found valid |  |  |
| `PUBLISHED` | `UNANCHORED` | The first run that starts after the deadline finds an anchor missing or incomplete, or the line to the holder unsent; it writes the missed-anchor record | The status is a convenience of the operator's database: the verifier derives its findings from the proof files and the records |  |

<!-- /gen:states -->

## 32. Interfaces and commands

The design has five interfaces (doc 15 §5.4, §5.7); the existing static pages (doc 15 §5.2) are not specified here.

1. **Ingestion endpoint.** One operation: submit a spool segment. Caller: the gateway, "authenticated by the device signature" (section 10).
2. **Status endpoint.** One operation: health and the latest checkpoint. Callers: monitoring, the founders. Its body is NOT STATED (the founders, BL-049).
3. **Checkpoint feed.** One static path, `checkpoints/<day>.json` (section 20). Caller: anyone. "Daily checkpoint files. No heads list, no entry bodies" (doc 15 §5.8). Whether the feed stays a git repository, and the form of its mirror on host 2, are NOT STATED (the founders).
4. **Operator command-line tool.** Thirteen commands. Caller: a founder. Before any signature the tool must show the digest and the decoded fields, and each signature must need a touch of that person's hardware key; a command that needs a personal signature must fail with any other key (doc 15 CH-10; doc 16 BL-044).
5. **Offline verifier.** One command: verify a package. Caller: anyone (sections 26 to 28).

In the table, "one" is the personal key of the founder who runs the command; "two" means that the other founder adds an envelope to the same record before it enters the log (section 19). No command writes the `release` entry.

<!-- gen:commands -->

| # | Command | Spelling | What it does | Personal signature | Entities written | Log entry |
|---|---|---|---|---|---|---|
| 1 | enrol | `qwatt enrol` | Enrols a party, a site, a measurement point or a device, with its documents | one | `party`, `site`, `measurement_point`, `device`, `signature_envelope`, `log_entry` | enrolment |
| 2 | record device event | `qwatt device-event` | Records one of the seven device events with its occasion, observer and document | one | `device_event`, `signature_envelope`, `log_entry` | device event |
| 3 | import attachment | `qwatt import` | Stores a document or a file in the raw store and prints its raw identifier. With the option for a challenge it also opens a hold DISPUTE_OPEN on the span named | none | `raw_object`, `hold`, `log_entry` | none; hold opened for a challenge |
| 4 | list holds | `qwatt holds` | Lists holds with reason, span, rule decision and status | none | none | none |
| 5 | resolve hold | `qwatt resolve-hold` | Proposes or co-signs the resolution of a hold as RELEASED or REJECTED, with the evidence | two | `hold`, `interval_version`, `signature_envelope`, `log_entry` | hold resolved; hold opened for CORRECTION_PENDING |
| 6 | propose lot | `qwatt propose-lot` | Computes the lot of a period from the raw store, shows digest and decoded fields, and signs the lot hash | one | `lot`, `lot_slot`, `signature_envelope` | none; the proposal enters the log with the approval |
| 7 | approve lot | `qwatt approve-lot` | Recomputes the lot, then signs its approval or records its rejection with a reason. Approval of a correcting lot supersedes the replaced lot in the same transaction | one, of a person other than the proposer | `lot`, `lot_slot`, `correction`, `hold`, `signature_envelope`, `log_entry` | lot approved; lot superseded; hold resolved for CORRECTION_PENDING; none for a rejection |
| 8 | correct lot | `qwatt correct-lot` | Proposes a superseding lot for the period of an approved lot, with the reason (energy or tier) and the evidence | one | `lot`, `lot_slot`, `signature_envelope` | none; enters the log with the approval |
| 9 | record declaration | `qwatt declaration` | Records an outside party's signed document by type, party and period, or a founder's check of a holder's receipt | one | `declaration`, `raw_object`, `signature_envelope`, `log_entry` | declaration recorded |
| 10 | build package | `qwatt build-package` | Builds the confidential or the public variant for a period and a recipient, runs the verifier on it and signs the manifest | one | `package`, `signature_envelope`, `log_entry` | package built |
| 11 | run checkpoint | `qwatt checkpoint` | Daily: writes the due exception records, closes the day, obtains the agreement of host 2, publishes, requests the anchors, upgrades earlier proofs and sends the line to the holder | none | `checkpoint`, `raw_object`, `log_entry` | checkpoint; exception record |
| 12 | record key event | `qwatt key-event` | Enrols or rotates a key (a rotation retires the old key); records a key exposure or loss, or an account succession | two | `key_record`, `signature_envelope`, `log_entry` | key event |
| 13 | record restore | `qwatt restore-record` | Records a restore: the backup used, the segments ingested again and the log head before and after | two | `signature_envelope`, `log_entry` | restore record |

<!-- /gen:commands -->

## 33. Storage, backup and restore

The raw evidence store must be private and versioned, with a second copy and a lock of at most 90 days (engineering default 30) until counsel answers at EG-3 (doc 15 CH-06; doc 16 BL-039).

The database must be the system of record; the raw store is evidence (doc 15 CH-11, item 8). After a loss the restore must run in this order:

1. Restore the database from backup. Host 2's own copy of the entries it checked is a second source (doc 15 §5.8).
2. Ingest again, from the raw store or the gateway spool, the segments the database lacks.
3. Recompute the entry chain: the entry hash of the last entry under the last checkpoint must equal that checkpoint's `head`.
4. Both founders sign the restore record with `record restore`, whatever step 3 found (section 24).

Salts (section 19) must stay outside the append-only tables, so that one can be deleted.

NOT STATED: the form of the salt store, the backup schedule, place and retention (the founders); whether the lock covers backups; retention and deletion of raw evidence (counsel, EG-3). Whether a commitment or checkpoint hash left after deletion is personal data is TO VERIFY (TV15-22).

## 34. Operations, alerts and drills

The operation must have two always-on hosts at different providers; each founder administers one by hand and deploys from a signed tag (doc 15 CH-10, CH-17). `ENV-A` and `ENV-B` must run locally and in CI, with one checkpoint a day and approvals once a week. The cadence in `ENV-C` is NOT STATED (the founders).

It must have at most six alerts, each with a named owner: gateway silent; ingestion failing; checkpoint not anchored by a stated hour; second anchor missing; backup failed; capacity. Thresholds, the stated hour and the third alert's meaning without a ledger anchor are NOT STATED (the founders, BL-055).

The service level is the next working day; the gateway spool holds at least 30 days of reads, "so that the wait loses nothing" (doc 15 CH-17).

Four drills must be run before EG-5, three where the ledger anchor is dropped (doc 15 CH-17):

1. Restore with re-ingestion.
2. Gateway outage with back-fill from the spool.
3. Loss of a key: a personal key and its replacement in both branches; the succession part, with a case of unknown compromise time, only where the ledger anchor is kept.
4. Only where the ledger anchor is kept: testnet reset with re-anchoring.

With one founder incapacitated "nothing is approved and anchoring stops" (doc 15 §3, AF-55). The continuity note of doc 15 CH-12 must say who may act alone.

## 35. Tests and controls on the founders' own work

Proposed: plain JavaScript on Node.js with no compile step before `npm test`; SQL migrations generated from the entity definition file (doc 15 §5.8; section 30); the one existing public repository.

Six defects must be fixed first (doc 15 CH-13): a host-clock value inside a hashed record (`QWATT:ingest/lib/normalize.js:218`); clamping of negative differences (`QWATT:ingest/lib/normalize.js:199`); a restart rule that leaves gaps unfilled (`QWATT:live/run.js:43-45`); `npm test` unequal to CI (`QWATT:package.json:9`); an outside check that exits 0 when unconfigured (`QWATT:ops/outside-check.js:25-26`); the second service not on an always-on host.

The tests are those of doc 15 CH-17. `npm test` on a clean clone must equal CI. Each database constraint must have one violation test. Security tests must cover the three kept interfaces: ingestion endpoint, spool signature, command-line signing.

The generator must be a committed script whose check mode runs in `npm test` and fails on a stale table, as the existing generator does (`QWATT:protocol/gen.js:5-13`; `QWATT:package.json:9`). CI must print this document's word count and fail above 30,000 (doc 16 BL-033).

The assistant policy, protected `main`, approval by the founder who did not request a change (doc 15 CH-10) and the approver's own checks (doc 15 §8) are not restated. Until EG-7 every statement about tests must carry "code and tests were written by one AI-assisted process".

## 36. Anchoring inventory by branch

The sizes are doc 16's classes for whole items (doc 16 §5.1), unverified estimates of the study and not the founders' figures.

C: both branches. K: only where the ledger anchor is kept for `ENV-C`. D: only where it is dropped. Unit: the person-day of doc 16 §1.4.

|Part |Backlog item |Section |Person-days |
|---|---|---|---|
|C1 Second-anchor spike and its specification |BL-030 |21 |3 to 8 |
|C2 Log, checkpoint, agreement of the hosts, typed exceptions |BL-045 |19, 20, 24 |9 to 20 |
|C3 Sending and anchoring; ledger transaction of `ENV-A`, `ENV-B` |BL-046 |20 to 22 |3 to 8 |
|C4 Hand-over to the holder; receipts |BL-067 |23 |0.5 to 2 |
|C5 Outside verification of the 14 proofs |BL-071 |21 |0.5 to 2 |
|K1 Trial of the validity rule |BL-031 |22 |0.5 to 2 |
|K2 Testnet reset drill |Part of BL-055 |34 |Not sized |
|K3 `ENV-C` account; succession drill; restore of two service keys |Part of BL-068 |22, 34 |Not sized |
|K4 Ledger anchor in the operation of `ENV-C` |Parts of BL-075, BL-088 |22, 34 |Not sized |
|D1 Three-key record; one alert reworded |BL-027, BL-055, BL-068 |34 |Not sized |

Sums of the parts sized: C1 to C5, 16 to 40; K1, 0.5 to 2. K2 to K4 and D1 are parts of items doc 16 sizes only as a whole: "this plan gives no effort figure for either branch" (doc 16 §5.6, item 7).

BL-027, TV16-13 and NW-6 (doc 15 §13.1) stay open: the founders owe the inventory of reused and new parts and both figures with the signed criterion. The ledger path is built for `ENV-A` and `ENV-B` in both branches (doc 15 CH-11, item 3), so K covers `ENV-C` only.

## 37. Traceability to doc 15

Items of doc 16 BL-033:

|Item |Section |
|---|---|
|Canonical form; hash prefixes; signature acceptance rule; envelope; Merkle rule |6.1; 6.2; 6.3; 6.4; 6.5 |
|Log entry types; package manifest |19; 25 |
|Five typed exceptions, signers, exact verifier output |24, 28 |
|Second-anchor verdicts; tier rule |21, 28; 15 |
|Generated tables |7, 12, 19, 24, 28, 30, 31, 32 |
|The two wordings of doc 15 §13.3 |15 (T3); 14 (display reading) |
|Who signs when a personal key is lost or exposed |19, 24 |
|Limit of 30,000 words |1 |

Amendments of doc 15 §13, with the sections a refusal reopens (TV16-03); rows not named carry no format.

|Part |Amendment: sections |
|---|---|
|§13.1 |NW-1: 2. NW-2: 14, 15. NW-3: 14, 15, 16. NW-4: 14, 18, 23, 27, 29. NW-5: 4, 22, 24. NW-6: 21, 22, 36. NW-7: 2, 29. NW-9: 4, 20, 23. NW-10: 1. AF-47, AF-75: 2. AF-62: 22, 29 |
|§13.2 |Point 1: 20, 23, 28. 2: 21. 3: 20, 21, 28. 4: 7, 21. 5: 23, 24. 6: 4. 7: 18. 9: 24, 29, 35. 10: 14, 15, 28. Minor: 14, 15 |
|§13.3 |T3: 15, 17. "Visit": 14. Carbon outputs: 2. Key-loss drill: 34. Spare key: 4. Assistant policy and hosts: 23, 35. Bench read: 8. Superseding lots: 17, 25 |

Settlements of doc 15 §5.8 this document relies on:

|Settlement |Section |
|---|---|
|One record per rule and subject |12 |
|Scope of the personal signature |32 |
|Meter register authoritative; inverter for DQ-015 only |11 |
|Host 2's own copy of entries |19, 33 |
|Segment after its key event held |10, 13 |
|Only `APPROVED` lots exclude slots |16, 17 |

## 38. Open points

Doc 15 leaves these open, or settles them only by a default, a criterion or a later act. A default is not a decision. Other points marked NOT STATED in the text name who decides where they arise.

|Point |Default meanwhile |Decides |Section |
|---|---|---|---|
|Standing of this specification beside docs 15 to 18; its authorship statement |Doc 15 prevails; header row |Founders |1 |
|Whether buying the bench meter is an enquiry under EG-1 (a) |NOT STATED |Founders |2 |
|Holder of `meter_operator` |NOT STATED |Founders |4 |
|Spare personal key |Not decided; none meanwhile |Founders (TV15-12) |4 |
|Keys that sign in `ENV-A` and `ENV-B` |NOT STATED |Founders |4 |
|`env` of a field trial; its label; refusal of `claim_status` |NOT STATED |Founders |4 |
|Signature equation; small-order points; hardware-key signing |Section 6 |Spike (TV15-12); vectors (BL-034); EG-1 (c) |6 |
|`QCJ-2` against RFC 8785; what strict parsing refuses; pattern and bound of rule 6 |Not claimed; as written |Test (TV09-02); a later draft |6 |
|Role of each envelope purpose; `env` and `payload_type` |Section 6.4 |Founders |6 |
|Device profile values |None |Bench read (BL-032); TV15-06, TV15-07 |8 |
|Event type of a new device profile; meaning of `standby_mw` |NOT STATED; datasheet value |A later draft |8 |
|Segment length |Slot boundary; no value |Founders, after the bench read |9 |
|`clock.source`; sign of `offset_s`; first position; `v` of a segment |NOT STATED; `v` 1 |A later draft |9 |
|Released gateway images |NOT STATED |Founders |9 |
|Ingestion transport and answer; receipt of a segment refused at its header |NOT STATED |A later draft (BL-038) |10 |
|Segment after a missing sequence range; when the range is a spool gap |Stored; after the spool retention |Founders (BL-038) |10 |
|`DUPLICATE`: segment or reading |Reading |Founders (BL-038) |10 |
|`slot_s` for `ENV-C` |300 s in examples |Founders, adviser, after the bench read |11 |
|Energy after a DQ-011 hold; coarse interval across a period end |NOT STATED; enters no lot |Founders, adviser (PC-3) |11 |
|Interval members; boundary window closed at both ends; closure over current versions |As written |A later draft; adviser |11 |
|Version 1 parameter defaults |`placeholder`, three excepted |Founders, adviser |12 |
|DQ-005 warning band; test without meter clock |No band; the gateway's own estimate |Founders, adviser (PC-4) |12 |
|DQ-010 solar function |Unchecked; records only |Founders (TV15-10) |12 |
|DQ-015 criteria parameters; day |`f_ppm`, `r0_ppm`; UTC day |Adviser, founders |12 |
|Rule inputs object; reason code when no class fires or a placeholder is read; when a rule runs; start and time of the record-only window |NOT STATED; proposals of 12.1 |A later draft |12 |
|Hold reason `RULE_QUARANTINE`; challenge by `import attachment` |Proposed |Founders |13 |
|Recorded form and occasions of the clock offset and inverter-off test; the two clock indicators; the reverse register in closure |Observer's document, stricter reading; NOT STATED |Founders, adviser |14 |
|Tier inputs; no rule cap; "current" certificate; approval day after a missed run; `cross-attested` T3 conditions |Section 15 |Founders, adviser, reviewer |15 |
|Lot period length; whole UTC days |Whole days; no length |Founders, adviser |16 |
|Completeness class of a slot that fits two; order of `tier_evidence`; binding of a rejection's reason |NOT STATED |A later draft |16 |
|Rejected lot proposal |Signed, not logged |Founders |16 |
|Stop after a key exposure: receipt from both hosts; record that lifts the load-test stop |Proposed; NOT STATED |Founders, reviewer |16 |
|Form of an outside party's document |As counsel confirms at EG-3 |Counsel |18 |
|Receipt form; a party's `sender_address`; reviewer's confirmation |Lines of section 23; operator-attested; none |Holder; founders, reviewer |18, 23 |
|When release files decide in `ENV-C`; rule runs before the receipt |From the adviser's recorded approval; NOT STATED |Founders, adviser (PC-7) |18 |
|Engagement rule: counsel, installer, laboratory; an act without declaration |NOT STATED; tools refuse nothing |Founders (engagement papers), reviewer |18 |
|`release` entry: no signature, no command |Section 19 |Founders |19 |
|Signers of a personal-key exposure; keys of a successor account; order of `envelopes`; key event fields by kind |Other founder and replacement key; NOT STATED; as written |Founders; a later draft |19 |
|`count` in the published checkpoint; who may start the run |Published; NOT STATED |Founders, counsel (EG-3) |20 |
|Second-anchor mechanism, delay, hour; the file stamped; how the run finds a proof complete and in time; block-time tolerance; fallback authority |OpenTimestamps, 48 h, hour 6; tagged file; storage time |Founders, by the spike (BL-030; TV15-08, TV16-20); parameter file; signed criterion |21 |
|Ledger anchor kept or dropped; where dropped, no key signs a daily message; data entry, memo; sequence rule; successor identifier in the feed; checkpoint without anchor record |Both branches specified |Founders (criterion, EG-1 (b); EG-4); TV15-09 |22, 27 |
|Validity rule, account and first ledger on `ENV-A`, `ENV-B`; succession where dropped |Both specified |Founders |22 |
|Channel to the holder; receipt interval; silent day; counsel as holder beside the EG-3 opinion and the legal texts |NOT STATED; weekly; no duty; permitted (doc 15 §7) |Founders, holder (EG-5 (b)); counsel (sixth question, EG-3); TV16-15 |4, 23 |
|Notice of trust roots: form, command, purpose; personal-key signature of the assistant policy |NOT STATED |Founders, holder |23 |
|Lost key as key exposure with `cause` `lost`; notice of the founder whose key is gone |Proposed; sender address alone |Founders, holder (EG-5 (b)); TV16-22 |23, 24 |
|Both personal keys unusable; form of the continuity note |NOT STATED |Founders, holder |24, 34 |
|Restore: bytes under `backup`; acts after the last checkpoint that are lost |NOT STATED; comparison only |Founders; a later draft |24, 33 |
|What the format hash covers |The tagged specification file |Founders, holder |25 |
|Confidential package from entry 1; archive form; envelopes outside the log |Whole log; NOT STATED; not shown complete |Founders |25 |
|Package file names; manifest members `rule_set`, `parameters`, `criteria`, `corrections` |As written |A later draft |25 |
|Verdict that stops the manifest signature; public variant of `ENV-C` before EG-7 |NOT STATED |Founders |25 |
|Verifier spelling; ledger source file |NOT STATED |A later draft (BL-048; BL-031, TV15-09) |26 |
|Reason codes, line forms, order; `not-run` after a failure |As written |A later draft; vector author (EG-4) |27, 28 |
|Verdict a public variant can reach; its builder key unchecked |Step 14 |Founders |27 |
|Cases the verdict table lacks: personal-key lines without the keys of entries 1 and 2; an undelivered day without record; a ledger not in the source; the PC-7 check; a record not yet covered |`FAILED` for the first two; `INCOMPLETE` |Founders (EG-4), adviser |27 |
|Dates printed for parties; wording and conditions of the fixed sentences |Checkpoint days; section 28 |Founders |28 |
|Form of the hash of expected results |NOT STATED |Founders, vector author |29 |
|Classes `related`, `outside` |The `party` entity |Founders, counsel |30 |
|Invariants the verifier re-checks, one for one |The constraint lines |A later draft |30 |
|Status endpoint body; feed as git repository; mirror |NOT STATED |Founders (BL-049) |32 |
|Retention, deletion of raw evidence; backups; lock scope |NOT STATED |Counsel (EG-3); founders |33 |
|Salt store; deleting a salt |`salts/`; record not checked |Founders (BL-039), counsel |33 |
|Alert thresholds; third alert without a ledger; `ENV-C` cadence |NOT STATED |Founders (BL-055) |34 |
|Effort per branch |Doc 16 size classes; no branch figure |Founders (BL-027; TV16-13) |36 |
|Acceptance of doc 15 §13 |Assumed |Founders (TV16-03) |37 |

Facts about the site, the parties, the law, the money and the public record are outside this specification (doc 15 §12.2; doc 16 §7).

