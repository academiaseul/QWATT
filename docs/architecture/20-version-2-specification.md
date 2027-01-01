# 20 · Version 2 Specification — first draft

| | |
|---|---|
| Document type | Specification (Version 2, first draft) |
| Status | Draft for founder review. Proposal, unsigned. Nothing in it is built. |
| Study date | 2026-12-30; this draft 2026-12-31 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f`; doc 15, sections 1 to 13 |
| Supersession | Supersedes nothing. Where this document and doc 15, sections 1 to 13, differ, doc 15 prevails until both founders adopt this document (section 37). Version 1 documents stay as doc 15 section 5.6 disposes of them. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

## 1. Purpose, standing and reading guide

This is the first draft of the one maintained specification that doc 15 CH-20 proposes and doc 16 BL-033 lists. It binds nobody. Adoption is an act of both founders, which section 37 defines and which is not asked for on this draft.

1. Every design in it is a proposal. A sentence that restates doc 15 cites the passage; everything else is a proposal of the specification. Section 3 says how the tables show the difference.
2. Doc 15 prevails over it, as the header says.
3. It adds no component, table, endpoint, key, role, gate or outside party to doc 15. Its counts are those of doc 15 §5.7.
4. Readings. An auditor-role reading of this draft, made on 2026-12-31 by the same AI system in a separate pass, is recorded in doc 20a with the response to it. The readings of doc 15 Annex A were not reopened, and no person outside QWATT has read the draft.
5. Standing. Doc 16 places BL-033 after EG-1 (a), (b) and (c) and makes it depend on the founders' own reading of the RFCs (BL-021). This draft was written before all three, with the assistant policy unsigned and `main` unprotected (doc 15 §10, EG-1 (b)). It is an input to BL-033 and not its deliverable: it discharges no part of BL-033 and passes no gate. BL-033 is done when the founders, after EG-1 (b) and (c), have worked through the text and tagged it. Their reading may reopen section 6 and each clause of sections 20 and 21 that cites an RFC or the OpenTimestamps sources.
6. Nothing of Version 2 is built. The repositories run on simulated data or one public dataset, on Stellar testnet. "No physical meter has been read" (`README.md`, section 1); the founders have not been asked whether the rig of August 2026 read a device.
7. Definition files. Doc 15 CH-20 asks for tables "generated from the machine-readable definitions the code uses", so that they "cannot drift from the code". A script (`tools/gen-spec-tables.py`) writes the tables from `spec/*.json`; its check fails where a table differs from its file and shows nothing else. No code reads the files, and as they stand none can: types and constraints are sentences, and the members of the hashed objects and the reason codes of section 27 are prose. The property therefore holds for no file. Before adoption the founders decide, file by file, whether code will read it. Such a file gets a form a program can check (typed columns, structured constraints, a closed schema per hashed object and record type, a registry of reason codes), lives with the code and has a test that fails where the two differ (`QWATT:protocol/gen.js:5-13`; `QWATT:protocol/reasons.json:3`). For any other the property is withdrawn.
8. Borrowed standards. RFC 8785, RFC 6962, RFC 9162, RFC 8032, RFC 3161, the python-opentimestamps library sources and the README of the OpenTimestamps client were fetched on 2026-12-31 and read, at the passages cited, by the AI system that drafted this document. Section 6.7 lists the files; doc 19 does not register the reading. It is not the founders' reading of EG-1 (c): every borrowed rule stays subject to it.
9. Size and completeness. At most 30,000 whitespace-separated words (doc 15 CH-20), counted by the generator over this file with its tables. A definition file must hold no field that a table does not render (section 35), so that nothing normative lies outside the count. One exception stands, for the founders to accept or end (SP-03): the class predicates of the fourteen rules and the engine rules of section 12.1 are normative in `rules.json` and printed in no table, about 7,600 words with their sources, and with them the text passes 30,000. The draft is not complete. The predicates are proposals that no founder, adviser or second reader has checked; the inputs object of each rule and the criteria file are not written. Until they are checked and written, sections 11 to 17 are not a text to build from and this document is not handed to a vector author. Sections 6, 19, 20 and 24 to 28 are nearest to that, subject to the points section 38 marks F.

Readers: a founder, all; the criteria adviser, sections 8, 11, 12 and 15; the reviewer, 14 to 29; the author of the vectors, 3, 6 and 8 to 29 with the tables of 7, 30 and 31; the holder, 23. Each reads this section and section 3 first. No section or excerpt leaves QWATT without the header table and this section (doc 15 CH-20).

## 2. Scope

### 2.1 What is specified

One site; one measurement point at the AC output of a PV-only inverter; one meter register read by one gateway; intervals, fourteen rules and holds; lots by period; one evidence log; a daily checkpoint with a second anchor and, only where the ledger anchor is kept, a ledger anchor; packages in two variants; one offline verifier.

### 2.2 Not part of this specification

Nothing that doc 15 withdraws or defers (its sections 2 and 5.4 to 5.6; CH-07, CH-09, CH-14, CH-16) is used by a field, state, verdict, rule, vector or example here: no claim instrument or unit denominated in energy, no public feed of site data, no contract or relay, no eligibility, registry port, matching, emission calculation or web application, no deferred rule or detector, no estimated reading, no second site or site type, no mainnet anchoring, no third signer, stand-in anchor or voided checkpoint, no tier T4, lot state `DISPUTED` or `WITHDRAWN`, or label `verified by accredited body`.

### 2.3 Gates

The core build starts after EG-1 (a), (b) and (c), and `ENV-C` after EG-3 to EG-5 (doc 15 §10), not restated here.

EG-1 (a) stands before "Any enquiry to an outside party other than counsel". The word is read as any message from a founder, or on a founder's behalf, to a named person or organisation outside QWATT that asks for an answer, a document or an act. Reading what a party has published is not one. Whether buying the bench meter is one is NOT STATED; the founders decide.

## 3. Conformance language, notation and types

**Words.** "must" marks what conformance requires, "must not" what it forbids, "may" what it permits. A present-tense sentence such as "the verifier prints" or "the tool refuses", in the text or in a generated table, is a requirement on the future build: nothing so described exists. A sentence with a citation `QWATT:path:line` describes code that exists at commit `78e8e3c`; `soroban:path:line`, code of qwatt-soroban at `bfedf5f`. A requirement citing doc 15 restates it; any other is a proposal of the specification.

**Status of a number.** Every numeric parameter carries one of three statuses (doc 15 CH-15). `sourced`: taken from a measurement or from a text read for it, which its row names. `engineering default`: chosen by the study or the founders without one; its row gives the basis and what would change it; it may decide. `placeholder`: no basis yet; "a placeholder may not decide". No value in this draft is sourced.

**NOT STATED (X).** No document gives it; X decides, and section 38 is the register. "Next draft" marks a format this specification owes: the founders propose it in the next draft, written under the controls of EG-1 (b), and adopt it. Below the header "the reviewer" is the outside reviewer of doc 15 §7.

**Text forms.** One form each, in every object, message, receipt and report line.

- Time: `YYYY-MM-DDThh:mm:ssZ`, UTC, whole seconds: a date of the Gregorian calendar from year 1970, hour 00 to 23, minute and second 00 to 59. An impossible date and second 60 are refused, never mapped to another instant. Day: `YYYY-MM-DD`, UTC.
- Hash: 64 lower-case hexadecimal characters. Key identifier: the public key in that form.
- Raw content identifier: `raw:sha256:` followed by 64 lower-case hexadecimal characters.
- Identifier of a party, site, measurement point or device: `^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$`.
- Integer: absolute value at most 2^53 − 1; a register count is a digit string (section 6.1, rule 6).
- Energy: integer mWh, in a member whose name ends in `_mwh`.

**Notation.** ‖ joins byte strings; 0x00 is one zero byte; SHA-256(x) is the 32-byte digest of x; a tag is ASCII text.

**Definition files.** A generated table renders one definition file. A rule is written once: where a table states it, the prose refers to the table. Where prose and a file differ all the same, the file prevails and the difference is a defect.

**Basis.** In the entity table a mark shows each column's basis (section 30). In the other tables doc 15 fixes the names and number of the rows, the Subject and Decides-from columns of the rules, the deferred rules, what each exception records, the second-anchor cases and which commands need no personal signature; every other cell is a proposal.

**Conformance.** An implementation conforms if it gives the stated result on every conformance vector of section 29. No implementation and no vector exists.

## 4. Actors, roles, keys and environments

### 4.1 The founders and the six roles

"The six roles in use are `platform_operator`, `site_owner`, `meter_operator`, `data_provider` (the gateway), `technical_verifier` (the other founder, labelled `internally reviewed`) and `independent_auditor` (witness, criteria adviser and reviewer, each for a stated scope). The trust-root holder is a custody function, not a role" (doc 15 §5.5). Who holds `meter_operator` is NOT STATED; the founders decide.

### 4.2 Outside functions

Doc 15 sections 2 and 7 name nine outside functions (site owner, who is the declarant; installer; calibration laboratory; commissioning witness; criteria adviser; reviewer; trust-root holder; author of the sealed vectors; Chilean counsel) and two single acts (witnessing the signature attempt of EG-1 (b); repeating the gate run of EG-4). Nobody is engaged. One party holds one function, with the three exceptions of doc 15 §7.

The founders may not sign "The commissioning record, the seal register, any display reading, a clock-offset measurement, the load-test record, the approval of the criteria, the opinion, the owner's declaration, and the lifting of stop rules ST-3 to ST-6. They may not waive the inspection without notice or be told its date" (doc 15 §7).

### 4.3 Keys

The design has five keys on QWATT's side, three where the ledger anchor is dropped at EG-4 (doc 15 CH-12). Each quoted meaning is doc 15 §8.

- Gateway device key (`gateway`), one: an encrypted file on the device, enrolled at commissioning. "This device image sent this segment. Raises no tier". It signs segments only.
- Personal approval key (`personal`), two: each founder's touch-required hardware security key. "This person approved this digest". It signs the acts doc 15 §5.4 lists and the notice of trust roots (section 23).
- Anchoring service key (`anchoring`), two, only where the ledger anchor is kept: an encrypted file on each founder's host, unlocked by the founder at service start. "This host's service agreed to anchor this checkpoint hash". It signs the daily ledger transaction.

"There will be no operator service key" (doc 15 CH-12). Anchoring keys have no scheduled rotation. A spare personal key is not decided (TV15-12; doc 15 §13.3); none is assumed.

### 4.4 Environments

`ENV-A` holds synthetic data with injected faults, `ENV-B` replayed historical measurements and public datasets, `ENV-C` continuous readings from one physical site (doc 13 §1.1), only after EG-3. By proposal each environment has its own database, log, checkpoint chain and raw store. Each site and each gateway key belongs to one environment; a personal key is enrolled in the log of each environment it signs in, and a signature made in one is void in another (doc 09 §5.4).

The five keys are those of `ENV-C`. NOT STATED (the founders, before doc 16 BL-044 and BL-046): which keys sign in `ENV-A` and `ENV-B`, where CI cannot touch a hardware key; whether keys made for a test are keys beside the five of doc 15; how the agreement of two hosts and the anchors are exercised in CI. `ENV-A` and `ENV-B` have no holder: a test supplies receipts in the form of section 23 from a fixture.

Behaviour tied to `ENV-C` (the record-only window, tiers T1 to T3, the release in force, the PC-7 check, the recipient restriction, sentence 5) is tested before EG-4 in logs with `env` `ENV-C` started under keys made for the test. By proposal what makes a log the pilot's is its trust roots, which the holder has (section 23), never its `env` value: a test log fails `trust-root` under them.

A founder's home "may host a field trial only": it is capped at T2, labelled "self-reported by the operator", takes "no declaration of claim status" and is "not counted as `ENV-C`" (doc 15 CH-08). Doc 15 names no fourth environment: the `env` value of a field trial, and how the tools mark it and refuse a `claim_status` declaration, are NOT STATED (the founders).

## 5. Containers and data path

The containers and their links are those of the diagram of doc 15 §5.2, not repeated here. Of them the anchoring proposer, the second service, a feed of batches, a testnet account and a verifier for batches exist; every other part is proposed.

Doc 15 §5.3 gives the data path in eleven steps; sections 8 to 28 follow its order.

Existing code the build changes includes the register poll (`QWATT:ingest/adapters/modbus.js:152`), the batch chain (`QWATT:batch/assemble.js:217-269`), the anchoring transaction check (`QWATT:anchor/tx.js:121-168`) and the batch verifier (`QWATT:batch/verify.js:179`). No part labelled proposed exists in the form specified here; four of the five modules extend existing code (doc 15 §5.2).

## 6. Cryptographic profile

Proposal; nothing in this section is built. "The cryptographic profile will be fixed before any object of the new format is hashed" (doc 15 CH-13). SHA-256 is the only hash function and Ed25519 the only signature algorithm (doc 18 ADR-012).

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
10. Time has the one form of section 3 and is a valid instant.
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

RFC 8032 §5.1.7 allows either equation, so steps 4 and 6 stand only once vectors on which libraries differ pass on two independent libraries (doc 16 BL-034). Section 29 lists them.

### 6.4 Envelope

An envelope is one object with two members: `protected`, and `sig`, the signature as 128 hexadecimal characters. `protected` has exactly ten members: `schema` (`qwatt.envelope`), `v` (1), `alg` (`ed25519`), `env` (that of the signed object), `purpose`, `payload_type` (the `schema` value of the signed object), `payload_hash` (its object hash), `key` (the signer's key identifier), `role` and `signed_at` (the signer's clock, a claimed time that decides nothing).

Purposes: `origin`, the gateway key over a segment; `record`, a personal key over a record, as only or first signer; `propose`, a personal key over a lot or the record of a hold resolution; `approve`, a second personal key over what the first signed; `reject`, a second personal key over a lot it refuses; `key_event`, a personal key over a key event record; `manifest`, the builder's key over a manifest. Sections 16 and 19 say which envelopes an act needs.

Roles, a proposal read from doc 15 §5.5: `data_provider` with `origin`, `technical_verifier` with `approve` and `reject`, `platform_operator` otherwise. Outside parties make no envelope.

### 6.5 Merkle rule `MT-1`

`MT-1` is the Merkle Tree Hash of RFC 6962 §2.1, the same in RFC 9162 §2.1.1 with SHA-256 as its HASH, over an ordered list of n values, each a 32-byte hash, a restriction of this profile. For n = 0 the root is SHA-256 of the empty string; for n = 1, SHA-256(0x00 ‖ value); for n > 1, SHA-256(0x01 ‖ root of the first k values ‖ root of the other n − k), k being the largest power of two smaller than n. Only the tree hash is borrowed: no signed tree head, no consistency proof, no transparency log, and no inclusion proof, since a package carries whole days. The one tree is the checkpoint root (section 20).

### 6.6 Identifiers

A key is named by its public key; a party, site, measurement point or device by an identifier chosen at enrolment (section 3). A database row number never enters a hashed object.

### 6.7 What stays open

TV15-12: if a touch-required hardware key cannot sign the message of section 6.3, the envelope needs a second form and sections 6.3 and 6.4 reopen. No vector of 6.3 or 6.4 is therefore written, and no vector author engaged, before the spike has answered (doc 16 BL-028; BL-034 names only BL-021 and BL-033 as its dependencies). Steps 4 and 6 of section 6.3 wait for the vectors, TV09-02 for a test, the whole profile for the reading at EG-1 (c). The archived tool for the existing batch format (doc 15 CH-13) is not specified here.

The texts of section 1, item 8, by file name and SHA-256, as fetched at 2026-12-31T16:02:22Z. The addresses and, for the OpenTimestamps files, the revisions were not recorded, and the files are not kept in this folder: a hash can be compared only with a copy fetched anew. Doc 19 holds RFC 3161 [R7:T7] and RFC 9162 [R7:T8] at status SNIPPET and no entry for RFC 8785, RFC 6962 or RFC 8032. The founders' reading log of EG-1 (c) records address, date, hash and reader afresh.

```text
rfc8785.txt 63d52294eb0e3f0014174288186d388b4ddbf2c67d1ce8af1d9726eb0c3ab240
rfc6962.txt 08fdf31c10b9f20872a65c027a9fe8cee27280f930120784241a57de744752af
rfc9162.txt a0e432ce7580c99fcc8faf0cf3f6191f9ce6b4864f949158e020d4ecb295081f
rfc8032.txt ed63657ff389301282b169b0abde9b5dd2c7e4d524fdfa5da6ff3094fc93c4c3
rfc3161.txt 39fd17644ff2d654bc83814a78b1c5b5e7517f496741f34ead5064943eb98240
ots-py-timestamp.py 8b66811f91d05218105e2fb08db3d864045755bc708134f85d176c8f53fbae91
ots-py-notary.py 62111f56d553b5c074be6ba26a5defd6466b21fc6d5eca245767239843cd43f6
ots-py-op.py 203a632f30fe687f14c30b0945d8e709bdb1edbb1e75547b0c412f2085548bac
ots-py-serialize.py 5b4c2c02ce2a412294ca393d25224b7293d24c3ae9df37953c53345cc02fb745
ots-python-README.md b13cab652723b0fbc44bd559af8ff4f1652fb0f08db2e6c69fed7f2075177267
ots-client-README.md c1a65e8443d5bef6774274ae40ab4e3d16144be394c1508c47f29bf71538b116
```

## 7. Glossary and constants

Each term is defined in the section that specifies it.

The table holds the numeric constants of the format that are in no parameter or criteria file (section 12.1); code reads them from `constants.json`. Status is as section 3 defines it; the Source column says where the value is written, which founds nothing.

<!-- gen:constants -->

| Name | Value | Unit | Status | Source | Note |
|---|---|---|---|---|---|
| `slot_s` | 300 | s | placeholder | doc 15 CH-07 item 7, as an example | A field of the measurement point. The founders decide the value for ENV-C after the bench read, with the adviser |
| `poll_period_max_s` | 10 | s | engineering default | doc 15 CH-07 item 6 | A required field of the device profile; never more than one tenth of the slot. The bench read (BL-032) may change it |
| `record_only_days` | 30 | UTC days | engineering default | doc 15 CH-15 and section 5.4 | Nothing is fitted. Counted, as a proposal, from the UTC day of the log entry of the commissioning device event |
| `anchoring_hour` | 6 | hour UTC | engineering default | doc 15 CH-11 | The run for day D starts at this hour on day D+1 |
| `second_anchor_max_delay_h` | 48 | h | engineering default | doc 15 section 6.2 | From the end of the UTC day of the checkpoint. The verifier reads it here; the signed criterion must state the same number |
| `receipt_interval` | 1 | week | placeholder | doc 15 CH-11 item 5 | Doc 15 Annex A.7, point 5, keeps the interval open (TV16-15): the founders and the holder decide at EG-5 (b) |
| `spool_retention_days` | 30 | days | engineering default | doc 15 CH-17 and section 5.8 | At least 30 days of reads. The verifier reads it here (step 7) |
| `storage_lock_days` | 30 | days | engineering default | doc 15 CH-06 and section 5.8 | At most 90. Awaits counsel at EG-3 |
| `load_test_ratio` | 3 | ratio | engineering default | doc 15 CH-07 item 9 | No text was read for it. A reference qualifies if its stated uncertainty is at most one third of the class limit of the meter |

<!-- /gen:constants -->

## 8. Device profile and bench record

Sections 8 to 15 are proposals; nothing in them is built or agreed with any party.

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

The bench read is that of doc 15 CH-07, item 10.

A new profile is carried by a `firmware_change` event (section 14); the `device` row and the old file stay.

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
| `readings` | Array in read order. Each object: `ch` (`meter` or `inverter`), `t` (read time), `count` (digit string) |

Segment hash = SHA-256(`QWATT/segment/v1` ‖ 0x00 ‖ `QCJ-2` bytes of the object). The gateway signs it in one envelope of purpose `origin` (section 6); no reading has its own signature. The request body is the object `{segment, envelope}`, and its bytes are the raw object. Inside a hashed object a segment is named by its segment hash, and a reading by segment hash and position in `readings`; the raw identifier names the stored body.

A segment closes at a slot boundary. Its length is a field of the gateway configuration with no default: NOT STATED (the founders, after the bench read). Also NOT STATED (the founders, next draft): the values of `clock.source`. By proposal `offset_s` is the gateway clock minus its reference, and a position counts from 0.

One count. A reading carries the register value once (rule 12 of 6.1): the words as read are not carried. A gateway that decodes them wrongly is found by the bench comparison and by display closure, not by a rule. Proposal.

Serial read-back. "The serial number is read back in every session" (doc 15 §5.4); a session is read as one segment. On a serial number other than the last one read, the gateway stops the session (doc 16 BL-037): it closes the segment at once and opens the next with the new value in `sources`. It goes on reading, and DQ-020 judges.

Image hash. The device's own report, "compared with the list of released images and shown as a self-report"; the hash is also recorded at commissioning and at each visit (doc 15 CH-12). By proposal the list is the `image_hash` values of the gateway's `firmware_change` events (section 14), and step 7 of the verifier prints the comparison.

Back-fill. During a link loss the gateway keeps reading and spooling; afterwards it sends the undelivered segments in `sequence` order. A sequence range never delivered is a spool gap (section 24).

Signature and key. The gateway's signature (section 4.3) does not mean that a meter produced the values. The key is rotated "only at a visit, after the spool has been drained and the receipt confirmed" (doc 15 §5.8), by `record key event`.

## 10. Ingestion and reading states

The ingestion endpoint has one operation, submit a spool segment (doc 15 §5.4). Module `ingest` handles a request in this order.

1. Authenticate (DQ-027). The envelope must verify under the acceptance rule of section 6, its `payload_hash` must equal the segment hash, and its key must be an enrolled gateway key, retired or not (section 19).
2. A body equal byte for byte to a stored body is answered as stored and writes nothing.
3. Check the chain (DQ-027, class `CHAIN`; the lookup is `raw_object`, section 30): no other segment is stored under this `sequence`; where the segment one lower is stored, `previous` must be its hash, and where the segment one higher is stored, that segment's `previous` must be this segment's hash. A segment that fails is kept as evidence, because its signature verified: its bytes are stored, it forms no reading, its receipt says `held` and a hold of reason `RULE_QUARANTINE` covers the span of its read times. Which chain is the meter's is for the two founders at the resolution; how a displaced spool is admitted afterwards is NOT STATED (the founders with the adviser). A segment after a missing range is stored; the range is `SEQUENCE_GAP` of DQ-001 and, once the spool retention has passed since the day of that segment's receipt entry, a spool gap (section 24). This step is a proposal: doc 06 §4.3 takes segments in order only.
4. Store the bytes unchanged in the raw store.
5. Parse (DQ-026). A failure in the header refuses the segment. A failure in one reading makes that reading `REJECTED_SCHEMA`.
6. Insert each reading as `RECEIVED` and move it once, in the same transaction, to `ACCEPTED`, `REJECTED_SCHEMA`, `REJECTED_AUTH` or `DUPLICATE` (state table, section 31).
7. Append one `segment_receipt` entry (section 19), with result `stored` or `held`.
8. Answer stored or refused, with the lowest sequence number not stored (doc 06 §4.3 has the next expected). Transport, path and byte form of the answer are NOT STATED (the founders, next draft).

A request that fails step 1, or from which no segment and envelope can be read, is refused and "logged by hash and size only" (doc 15 §5.8) in the operational log: no raw object, no reading, no rule decision, no log entry.

`DUPLICATE` is for a reading that repeats, in another segment, the device, channel, read time and count of an earlier one. This is a proposal: doc 16 BL-038 words it "a repeated segment recorded as `DUPLICATE`".

A segment that arrives after the key event that retires its key (`rotate` or `exposure`) is stored. Its readings are `ACCEPTED`, its receipt says `held`, and a hold `KEY_REVOKED` covers its span (doc 15 §5.8). Log order decides, not a clock.

Readings and raw objects are append-only by trigger (doc 15 §5.4). Whether a segment refused at step 5, whose bytes are stored, gets a receipt entry is NOT STATED (the founders, next draft).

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

Display closure. Over a span between two display readings, PC-1 sums the current version of every slot, "in every state" (doc 15 CH-07, item 3). A span that holds a null energy is listed apart and cannot be closed.

## 12. Rule engine and the fourteen rules

### 12.1 Engine

The engine is a pure function of its inputs, the rule set and the parameter file. It reads no clock, no network and no random source (doc 06a §2.1). Arithmetic is on integers only: mWh, mW, seconds and parts per million, with floor division. The one exception is the solar elevation of DQ-010: it is stored as an integer in millidegrees among the hashed inputs of the decision, and the verifier decides on the stored integer without recomputing it, because no function is pinned (TV15-10).

Rules run in stages 1 to 5. A deciding `REJECT` stops later stages for that subject; later rules record `SKIPPED` with reason code `skipped.upstream`. A `QUARANTINE` stops nothing (doc 06a §2.2). A class that would reject on the time of a value is limited to `QUARANTINE` while a stage-2 finding of DQ-003 or DQ-005 on that time is open for the subject: `NIGHT` of DQ-010 and `HARD` of DQ-017 (doc 06a §2.2, item 5, kept by doc 15 §5.6).

One `rule_decision` is written per rule and subject, whatever the outcome (doc 15 §5.8). `inputs_hash` = SHA-256(`QWATT/rule-inputs/v1` ‖ 0x00 ‖ `QCJ-2` bytes of the object of the inputs read). The members of that object for each rule are NOT STATED (the founders, next draft). A refused request (section 10) gets no decision.

**Classes.** The predicate of each class is normative in `rules.json`, member `classes`, and is printed in no table (section 1, item 9). It is one statement in integers over the fields that `engine.notation` of that file names, and says what a null input does. For a subject the classes of its kind are tried in the order of the array, which the class table of 12.3 keeps. The first that holds gives the decision its `class`, `outcome`, `severity` and `reason_code`; no other class is recorded or takes effect. If none holds the outcome is `PASS`, or `INSUFFICIENT_DATA` where a class could not be evaluated, with reason code `dq.<rule number>.pass` or `dq.<rule number>.insufficient_data`. Under `engine` the file also fixes when each rule runs, when a `day` is judged, the time that places a decision in the window and the form of the three released files. All of it is a proposal.

Volume. At a poll period of 10 s and a slot of 300 s the table of 12.3 gives 69,120 decisions a day on readings and 1,728 on intervals: about 7.4 million in 15 weeks and 12.9 million in 26, each a file of the package (section 25). That is not usable. NOT STATED (the founders, before doc 16 BL-041 and BL-047): whether the rules that judge a reading take the segment as subject, how decisions are laid out in a package, and the size at which the builder refuses.

A decision carries `decides`. It is false:

1. inside the record-only window of its rule, "the first 30 days of `ENV-C`" (doc 15 CH-15). DQ-005 has one for its warning band, DQ-010 and DQ-015 for every class. As a proposal the window runs for 30 UTC days from the day (section 19) of the log entry of the first device event with occasion `commissioning`, and `ENV-A` and `ENV-B` have no window;
2. whenever a parameter that the fired class, or a `PASS` of DQ-015, rests on has status `placeholder`. As a proposal `reason_code` is then the rule's code, one space and `param.placeholder`;
3. for every decision of DQ-010, while the rule-set file in force names no solar function (TV15-10).

A decision that does not decide changes no state and opens no hold. A deciding `QUARANTINE` opens a hold (section 13); a deciding `REJECT` rejects the subject; `INFO` and `WARN` open no hold and reject nothing; what a class does besides is in its Outcome (12.3).

**Parameters.** Each number has one home. A rule parameter lives in the parameter file of a release: the engine and the verifier read its value and status there, by the raw identifier the `release` entry names, and the table of 12.3 gives only its name, unit and the default and status the first file is to carry. What the adviser fixes (the ceiling of PC-3; the ceiling of `f_ppm` and the window of `r0_ppm`) lives in the criteria file. A Version 1 default enters as `placeholder` unless doc 15 calls it an engineering default; as a proposal `k_ac_ppm`, `hard_factor` and `max_coarse_s` enter as `engineering default`, because doc 15 has their rules decide from the first day. None is fitted: until the fit of doc 06a §5.4 stands in a release in force, class `HARD` of DQ-017 is limited to `QUARANTINE`. Raising a status is a release.

**Release in force.** In `ENV-C` stages 2 to 5 run only while the latest `release` entry (section 19) is in force: a `criteria_approval` declaration names its three files, and a recorded holder receipt lists that declaration from the adviser (section 18). Otherwise they do not run: intervals stay `NORMALIZED`, enter no lot, and nothing is validated for want of a rule. Stage 1 always runs and reads no parameter but `k_ac_ppm`, in class `REGISTER_JUMP`. That the approval also names the rule-set file is a proposal stricter than doc 15 CH-07, item 8.

### 12.2 Points of the rules on the pilot

The Inputs and Outcome columns of 12.3 carry what changes against the cards of doc 06a. DQ-005 applies its outer limit to `clock.offset_s`. The criteria file bounds `f_ppm` and `r0_ppm` of DQ-015 (doc 15 CH-07, item 8).

### 12.3 Active rules

<!-- gen:rules -->

| Rule | Subject | Stage | Judges | Inputs | Outcome | Decides from |
|---|---|---|---|---|---|---|
| DQ-001 | Missing intervals | 2 | interval, day | The slot grid of the measurement point from commissioning; current interval versions with slot_count; the spool sequence of the gateway | Changes no quantity and quarantines nothing. A missing slot is never filled by interpolation. A sequence range still missing when the spool retention has passed is recorded by the checkpoint run as a spool gap | First day |
| DQ-002 | Duplicate readings | 2 | reading, day | Device, channel, read time and count of each reading; the segment sequence | EXACT: the reading is DUPLICATE. VALUE_CONFLICT (same device, channel and read time, another count): neither value bounds a slot; the slots on both sides merge into one coarse interval between the nearest undisputed readings | First day |
| DQ-003 | Out-of-order readings | 2 | reading | Per channel: position in the segment chain, read time, count | QUARANTINE of the slots between the two read times and of every slot either reading bounds. TIME_REGRESSION of less than one slot with no REGISTER_ORDER is WARN | First day |
| DQ-005 | Clock drift | 2 | segment | The segment header: the gateway's time source, the time of its last synchronisation and its estimated offset. A meter without its own clock gives the rule the gateway's report about itself and nothing else (doc 15 CH-07 item 7) | OFFSET_MAX is applied to the gateway's own estimated offset: QUARANTINE of the slots bounded by readings of the segment. The two indicators of CH-07 item 7 are recorded and decide nothing | The outer limit from the first day; the warning band after 30 days |
| DQ-009 | Negative generation | 4 | interval | energy_mwh of the interval version | New text of the specification: the card of doc 06a judges power samples and interval values, which Version 2 does not admit. A negative register difference is classified by DQ-011 or DQ-012 and is never clamped and never stored; this rule fires if an interval version carries a negative energy all the same | First day |
| DQ-010 | Solar generation at night | 4 | interval | Interval energy and bounds; site coordinates; step of the device profile; the solar-position function, which is unchecked (TV15-10) | Records and does not decide until both conditions of its last column hold | After 30 days, and only once the solar function has been checked (TV15-10) |
| DQ-011 | Meter resets | 3 | reading | Consecutive counts of the meter channel; ac_rating_mw; step and modulus of the device profile | The energy of the affected interval is undefined (null) until the hold is resolved. While the hold is OPEN no lot of the measurement point whose period ends after the regression may be proposed | First day |
| DQ-012 | Counter rollover | 3 | reading | Consecutive counts of the meter channel; step and modulus of the device profile; ac_rating_mw | ROLLOVER: the interval proceeds with the wrapped difference. The tested fact is the modulus; the register width is recorded beside it and is not used to infer it | First day |
| DQ-015 | Meter and inverter disagreement | 5 | interval, day | Slot energy A of the meter channel and B of the inverter channel, from distinct devices; the step of each profile. Mode same_point only | Pass condition abs(A - B) <= max(f * max(A, B), d). A deciding PASS moves the interval to RECONCILED. Never REJECT: the rule does not show which source is wrong. The day is the UTC day | After 30 days |
| DQ-017 | Capacity violations | 4 | interval | Interval energy and span; ac_rating_mw of the measurement point | SOFT: energy above the rating times k_ac over the span. HARD: above hard_factor times the rating over the span | First day |
| DQ-020 | Unauthorized device substitution | 1 | segment | Serial number and profile identifier in the sources of every segment; the serial and profile in force for the device (section 14); replacement events in the log; consecutive counts | QUARANTINE from the first affected segment; the readings stay ACCEPTED. Passes if a replacement event entered the log before the first reading of the new device. Plain Modbus has no authentication: an emulator on the bus can answer with any serial number (doc 06 section 3.8) | First day |
| DQ-026 | Schema and canonical form | 1 | segment, reading | The stored raw object; the segment and reading schemas; the canonical form | Order at the door: authenticate (DQ-027), store, parse (this rule). A failure in the segment header refuses the segment; a failure in one reading makes that reading REJECTED_SCHEMA. TIME_FORM includes the refusal of a time without UTC offset. Class names are new: the constraint list of doc 06 belongs to a reading format that is not kept | First day |
| DQ-027 | Signature and authentication | 1 | segment | The envelope of the segment; key records and key events by log position; the sequence number and previous-segment hash of the header | SIGNATURE and UNKNOWN_KEY: the request is refused and logged by hash and size only; nothing is stored. CHAIN (a sequence already stored, or a previous that differs from the hash of the stored neighbour): the body is stored as evidence and held (section 10, step 3). BINDING: readings REJECTED_AUTH. KEY_RETIRED: a segment received after the key event that retires its key is held for two-person review. No freshness window and no challenge: a spooled segment is accepted whatever its age if the chain verifies | First day |
| DQ-028 | Misalignment and partial coverage | 2 | interval | Read times of the boundary readings; slot length; poll period; slot_count | A coarse interval longer than max_coarse_s, or one that crosses the end of a lot period, enters no lot. BOUNDARY_SKEW is overtaken by the boundary rule: a boundary without a read inside one poll period is a gap | First day |

Classes. The reason code is `dq.<rule number>.<class in lower case>`.

| Rule | Class and severity, in the order tried | Not carried |
|---|---|---|
| DQ-001 | `COARSE` (interval): INFO; `SLOT_MISSING` (day): WARN; `SEQUENCE_GAP` (day): WARN | `AVAILABILITY` |
| DQ-002 | `VALUE_CONFLICT` (reading): WARN; `EXACT` (reading): INFO; `RATE` (day): WARN | `KEY_CONFLICT`, `TWIN_SERIES` |
| DQ-003 | `REGISTER_ORDER`: QUARANTINE; `TIME_REGRESSION`: QUARANTINE; `TIME_REGRESSION`: WARN | `SEQ_REGRESSION` |
| DQ-005 | `OFFSET_MAX`: QUARANTINE; `OFFSET_WARN`: WARN; `UNSYNCHRONISED`: WARN | `RATE`, `STEP` |
| DQ-009 | `NEGATIVE_INTERVAL`: QUARANTINE | `STANDBY`, `NEGATIVE_POWER`, `NEGATIVE_ENERGY`, `REVERSED_POLARITY`, `CLAMP_SUSPECTED` |
| DQ-010 | `NIGHT`: QUARANTINE (REJECT once the function is pinned with its accuracy bound); `NIGHT_SPAN`: QUARANTINE; `NIGHT_SUM`: QUARANTINE; `GUARD_BAND`: QUARANTINE; `IDLE`: PASS | `WRONG_POINT` |
| DQ-011 | `RESET_TO_ZERO`: QUARANTINE; `UNRELATED_VALUE`: QUARANTINE; `TRANSIENT`: QUARANTINE | `SCHEDULED_RESET` |
| DQ-012 | `ABOVE_MODULUS`: QUARANTINE; `ROLLOVER`: INFO; `NOT_PLAUSIBLE`: INFO (handled as DQ-011) |  |
| DQ-015 | `DIVERGE` (interval): QUARANTINE; `NO_SECOND_SOURCE` (interval): WARN; `DAY_BAND` (day): QUARANTINE (as the hold RECONCILIATION_FAILED on the UTC day) | `AC_NO_DC`, `AC_OVER`, `EFF_FLOOR` |
| DQ-017 | `HARD`: QUARANTINE (REJECT once k_ac_ppm and hard_factor are fitted (section 12.1)); `SOFT`: QUARANTINE |  |
| DQ-020 | `IDENTITY_MISMATCH`: QUARANTINE; `PROFILE_MISMATCH`: QUARANTINE; `REGISTER_JUMP`: QUARANTINE |  |
| DQ-026 | `FORM` (segment): REJECT; `REPERTOIRE` (segment, reading): REJECT; `TIME_FORM` (segment, reading): REJECT; `COUNT_FORM` (reading): REJECT; `SCHEMA` (segment, reading): REJECT |  |
| DQ-027 | `SIGNATURE`: REJECT; `UNKNOWN_KEY`: REJECT; `BINDING`: REJECT; `CHAIN`: QUARANTINE; `KEY_RETIRED`: QUARANTINE (as the hold KEY_REVOKED) |  |
| DQ-028 | `COARSE_TOO_LONG`: WARN | `CROSSES_HOUR`, `BOUNDARY_SKEW`, `OVERLAP`, `PARTIAL_COVERAGE` |

Parameters.

| Rule | Parameter | Default | Unit | Status | Awaits the bench test | Note |
|---|---|---|---|---|---|---|
| DQ-001 | `settle_s` | 259200 | s | placeholder | no | Also fixes when a day is judged (section 12.1) |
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
| DQ-015 | `f_ppm` | 50000 | ppm | placeholder | no | Its ceiling is fixed in the criteria file before commissioning (doc 15 CH-07 item 8) |
| DQ-015 | `deadband_mw` | 2000 | mW | placeholder | no | d is the larger of deadband_mw over the period and the sum of the two profiles' steps (doc 15 section 5.8; doc 06, RC-1) |
| DQ-015 | `day_band_ppm` | 20000 | ppm | placeholder | no |  |
| DQ-015 | `r0_ppm` | fitted | ppm | placeholder | no | Fitted on the first 30 days; a fit outside the acceptance window of the criteria file is a finding, not a new baseline |
| DQ-017 | `k_ac_ppm` | 1020000 | ppm | engineering default | no | Proposal (section 12.1). Basis: doc 06a section 5.4, "for meter error"; not fitted. Also read by DQ-011, DQ-012 and DQ-020 |
| DQ-017 | `hard_factor` | 2 | ratio | engineering default | no | Proposal, as k_ac_ppm. Basis: doc 06a section 5.4, "a design choice"; not fitted |
| DQ-028 | `max_coarse_s` | 3600 | s | engineering default | no | Proposal, as k_ac_ppm. Basis: the Version 1 default of doc 06a; not fitted. Also read by DQ-012 and by the lot guards |

<!-- /gen:rules -->

### 12.4 Deferred rules

<!-- gen:deferred-rules -->

| Rules | Reason | Re-opened at |
|---|---|---|
| DQ-004, DQ-006, DQ-007, DQ-008, DQ-013, DQ-014, DQ-016, DQ-018, DQ-019, DQ-021 to DQ-025, DQ-029 to DQ-032; SA-001 to SA-005 | As doc 15 section 5.4, row by row | EG-6; for DQ-024 and DQ-025 then a decision on a second site type |

<!-- /gen:deferred-rules -->

## 13. Holds

Doc 15 defines a hold: "A reason an interval or period may not enter a lot, with its resolution" (doc 15 §5.4). Six reasons open one:

- `RULE_QUARANTINE`: a deciding `QUARANTINE` finding at the first rule run. A proposal: doc 15 §5.8 names the other five.
- `LATE_FINDING`: a deciding finding after validation.
- `RECONCILIATION_FAILED`: DQ-015, class `DAY_BAND`, on the UTC day.
- `KEY_REVOKED`: a segment received after the key event that retires its key (section 10).
- `DISPUTE_OPEN`: a challenge by an outside party. It arrives as a document; `import attachment` stores it and opens the hold on the span named.
- `CORRECTION_PENDING`: a newer interval version or a rejection that touches a slot of an approved lot. It blocks nothing else; the verifier reports it (step 9), and the approval of the correcting lot releases it (section 17).

Opening writes a `hold_opened` entry and needs no signature: it only blocks. While a hold is `OPEN` its span enters no lot. Resolving a hold is the only way out of `QUARANTINED`.

Resolution. With `resolve hold` one founder proposes `RELEASED` or `REJECTED` with cause and evidence, and the other, a different person, co-signs. One `hold_resolved` entry is written when the second envelope is added. Before signing: "The approver reads the rule decision and the readings of the held slots through their own query" (doc 15 §8).

Effect: the transitions of the interval and hold sets (section 31).

A challenge is "a hold and, if upheld, a correction" (doc 15 §5.4); one not upheld is released with the founders' reason and shown in the package.

## 14. Device events, occasions and display readings

`record device event` writes one record of one of seven types; the fields are in the row device event of the entry type table (section 19). A founder signs it and types every field: results, dates, limits and display values are that founder's transcription of the observer's document. The observer signs that document, a raw object named by `document`, which no tool parses (section 15).

- `seal`: kind `applied`, `check` (with `result`) or `broken`.
- `calibration`: kind `certificate`, with `valid_until`; or kind `load_test`, with `result`. Its reference qualifies if `ref_uncertainty_ppm` × 3 ≤ `class_limit_ppm` (doc 15 CH-07, item 9).
- `installation`, `visit`: no kind.
- `firmware_change`: the new `firmware`, `image_hash` or `profile`. `replacement`: recorded on the device replaced, with `replaced_by`. The firmware, image hash and profile in force for a device at a log position are those of the latest such event before it, otherwise those of the `device` row. Proposal.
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

Two clock indicators decide nothing (doc 15 CH-07, item 7): read time against receipt time, and the daily generation midpoint against solar noon. Where they are recorded is NOT STATED (the founders, next draft).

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

Each of the five counts only with label `cross-attested`, by a receipt recorded before the approval entry: a proposal stricter than doc 15 (section 23, limits).

What the tier rests on. Every input of the five conditions, and of display closure, is a field a founder types (section 14). `cross-attested` says that the hash of the observer's document reached the holder from the address the user holds for that party (section 18); it says nothing of the fields. That they agree with the documents is the reviewer's reading for the opinion (EG-6). The verifier prints each record a tier rests on (step 9), and sentence 7 says the rest.

A site whose owner is not of class `outside` is capped at T2. A gateway signature raises no tier. No rule decision caps a tier: an unsynchronised clock or a missing second source shows in the lot's two sub-totals and in the rule decisions. Without a qualifying load test no lot is T3 (doc 15 CH-07, item 9). What "current" means for a certificate beyond `valid_until` is NOT STATED (the founders with the reviewer).

A lot approved at T2 reaches T3 "only through a superseding lot for the same period with unchanged energy", with reason `tier` (section 17).

## 16. Lots

Sections 16 to 35 are proposals; nothing in them is built or agreed with any party.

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

Periods of whole UTC days are a proposal; the period length is NOT STATED (the founders and the adviser). The five classes after `total` partition the period's slots, a coarse interval counting as every slot it spans. A slot of an interval left out for its length counts as `missing`. Which class takes a slot that fits two, and the order of `tier_evidence`, are NOT STATED (the founders, next draft).

**Proposal.** `propose lot` computes the lot from the raw store (`DRAFT`). Its guards are those of the transition to `DRAFT` in the state table (section 31). The tool shows the lot hash and decoded fields; the proposer signs an envelope of purpose `propose` (`PENDING_APPROVAL`).

**Approval.** A different person first makes the check of doc 15 §8, "on their own machine against the raw store, not against the proposer's output". The verifier reads packages only, so by proposal the approver builds a confidential package there with `build package` and runs the verifier on it: step 9 recomputes the pending lot and prints it, and step 6 lists the acts under each key, which is how a founder checks "the acts under their own key" (doc 15 §5.8). Each approval then costs one more manifest signature and one `package_built` entry. Then `approve lot`. The tool refuses unless its recomputation equals the proposal, the tier rule gives the stated tier and the guards still hold. The approver signs the same hash with purpose `approve`; one transaction sets `APPROVED` and appends `lot_approved` with both envelopes. To reject, the approver signs with purpose `reject` and gives a reason (`REJECTED`); how the reason is bound to the signature is NOT STATED (the founders, next draft). A proposal and a rejection make no log entry: doc 15 section 5.7 names no type for them.

**Counted once within QWATT.** No two `APPROVED` lots of one measurement point share a slot. "Live" in doc 15 CH-14 is read as `APPROVED`: two proposals for the same slots may be pending, and the second approval fails at commit. The rule exists twice: as the exclusion constraint on `lot_slot` and in the verifier.

**Stops.** Two, each a refusal of the tool and a check of the verifier (steps 6 and 9).

1. From a key-exposure entry for a personal key until the log holds the recording of a holder receipt that lists the notice from each of the two host addresses (section 23), `approve lot` refuses. As a proposal stricter than doc 15 §5.4, which stops lots only, the replacement key counts until then as second signer of no act: `resolve hold`, `record key event` and `record restore` refuse it too. A founder who records the other's key as lost holds both valid personal keys: only the stop keeps that founder from meeting the two-person rule alone, and it rests on host 2's sender address and nothing stronger.
2. After a `calibration` event of kind `load_test` with result `not_ok`, `approve lot` refuses for that measurement point "until the reviewer decides in writing" (doc 15 CH-07, item 9; PF-3): by proposal a `cross-attested` declaration of type `review_opinion` by the reviewer whose `files` names the `document` of that event.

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
- `criteria_approval`: the adviser's signed approval of the files of a release; the record names them in `files`.
- `relationship_declaration`: a party's declaration of relationships.
- `review_opinion`: the reviewer's opinion, or the written decision of section 16, stop 2; it raises no label on a lot.
- `holder_receipt`: a receipt of section 23; one row, recorded once by each founder with `host_lines`.

**Labels.** A declaration, or the document of a device event, is "operator-recorded" until a holder receipt recorded in the log lists the document's SHA-256 from the `sender_address` of the party or observer, never a host address; from then on it is "cross-attested", which doc 15 allows "only if that party itself delivered the document or its hash" (doc 15 CH-09, item 3). A label is derived, never a member of a hashed record. `sender_address` is entered by a founder, who could enrol a party under an address of their own. The verifier therefore prints `cross-attested` only where the user supplies a `party-address` line for that party (section 26), obtained from the holder or from the party, equal to the address in force. How the holder knows that a sender is the party named is NOT STATED (the founders and the holder). Delivery to the reviewer has no recorded form: of the two routes of doc 15 only the holder's counts here.

**Changes.** A party's address or functions change by a further `enrol` for the same identifier: a new `party` row and enrolment entry. The values in force at a log position are those of the latest such entry before it, and a label uses the address in force at the entry that records the receipt. Proposal.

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

**Field types.** A field named like an entity column (section 30) has that column's type. A reference is an identifier (party, site, measurement point, device), a public key, a raw identifier (document, file) or an object hash (segment, lot, checkpoint, manifest, record). Counts, sequences, ledger numbers, `receipt_number` and `_seq` fields are integers; `backup` and both heads are hashes. `received_from_address` decides nothing. A field without a value is null, never left out. In a key event `key` is the key enrolled (`enrol`) or retired (`rotate`, `exposure`), and `replacement_key` the key the same record enrols.

**Order.** No host clock is inside a body or record. Log order decides before and after: a key is valid for an act if its enrolling key event has a lower `seq` than the act's entry and its retiring key event, if any, a higher one. The table says who signs a key event. The day of an entry is the day of the checkpoint that covers it.

**Start of a log.** One transaction, with its checks deferred to the commit, appends entries 1 to 4: entries 1 and 2 are key events of kind `enrol` for the two personal keys, each signed by both; entries 3 and 4 enrol the two founders as parties, each under that founder's key. The verifier accepts the four only in this form and only if both keys are trust roots the user supplies. Every later key is valid only through a key event. Proposal.

**Two signatures.** The first signer's command writes record and envelope to a file; the second signer's command shows digest and decoded fields, adds its envelope and appends the entry. One signature has no effect. How the file passes between the two founders is NOT STATED (the founders, doc 16 BL-044).

**Unsigned entries.** An entry no person signs (see the table) is fixed only by its place in the chain under a checkpoint both hosts agreed on. The application writes `release` at a start with rule-set, parameter or criteria files whose raw identifiers differ from the last `release` entry, naming tag and commit as configured. Doc 15 section 5.4 has the files "released from signed tags" and lists no release among the signed acts. This is the thinnest place of the log: nothing in it shows who signed the tag. Section 12.1 gives the rule for `ENV-C`.

**Storage.** Entries are append-only by trigger (doc 15 section 5.4); host 2 keeps its own copy of the bodies (section 20). The log holds no interval version, rule decision, lot proposal or rejection: these are recomputed or carried beside it.

<!-- gen:log-entry-types -->

| Entry type | Machine name | What it records | Signed by | Written by | Record fields |
|---|---|---|---|---|---|
| enrolment | `enrolment` | A party, a site, a measurement point or a device comes into existence, with its documents; or a party's address or functions change (section 18) | One personal key (purpose record) | enrol | entity (party, site, measurement_point, device), row (its columns by name, without enrol_entry), documents |
| device event | `device_event` | One of the seven device events | One personal key (purpose record). The observer signs their own document, not this record | record device event | device, type, kind, occasion, observed_at, observer, document, display_mwh, display_reverse_mwh, ref_uncertainty_ppm, class_limit_ppm, valid_until, result, firmware, image_hash, profile, replaced_by |
| key event | `key_event` | A key is enrolled or rotated; a rotation retires the old key. Kind exposure and kind succession are typed exceptions | Two personal keys (purposes key_event and approve). A key may sign the event that rotates it, never the one that records its loss or exposure. For a lost or exposed personal key: the key of the other founder and the replacement key, which this entry enrols (a reading of doc 15 section 5.4; section 16 limits the replacement). Entries 1 and 2: section 19 | record key event | kind (enrol, rotate, exposure, succession), key, class, holder, device, cause (exposed, lost), claimed_time, replacement_key, old_account, old_first_ledger, old_last_ledger, new_account, reason |
| rule-set or parameter release | `release` | The rule set, the parameter file and the criteria file the application runs with | None. The files come from a signed tag (doc 15 section 5.4) | The application, at a start with files whose hashes differ from the last release entry | tag, commit, rule_set, parameters, criteria |
| segment receipt | `segment_receipt` | A spool segment was stored: one that forms readings, or one kept as evidence because it conflicts with a stored sequence | None. The gateway's envelope (purpose origin) is in the stored body; envelopes is empty | Module ingest | segment (segment hash), body (raw identifier of the stored request), device, sequence, previous_segment, key, reading_count, result (stored, held) |
| hold opened | `hold_opened` | A span may not enter a lot | None: opening only blocks | A rule run, module ingest, import attachment for a challenge, or an act that touches an approved lot (section 13) | measurement_point, span_start, span_end, lot, reason, opened_by, inputs_hash (of the rule decision), document |
| hold resolved | `hold_resolved` | A hold is RELEASED or REJECTED, with the evidence | Two personal keys of two persons (purposes propose and approve). None where the approval of a correcting lot releases CORRECTION_PENDING | resolve hold; approve lot | hold_opened_seq, status, cause, evidence, lot_approved_seq |
| lot approved | `lot_approved` | A lot became APPROVED. The lot object is in the package; the record names its hash | Two personal keys of two persons: the proposer (purpose propose) and the approver (purpose approve), over the lot hash | approve lot | lot, measurement_point, lot_sequence |
| lot superseded | `lot_superseded` | An approved lot was replaced by a correcting lot | None of its own: it is written in the transaction of the lot approved entry it names | approve lot | replaced_lot, superseding_lot, reason (energy, tier), lot_approved_seq |
| declaration recorded | `declaration_recorded` | An outside party's signed document was received, or a founder checked a holder's receipt | One personal key (purpose record). A holder's receipt is recorded once by each founder | record declaration | document, type, party, period_start, period_end, receipt_number, received_from_address, host_lines (holder_receipt: equal or differ), files (criteria_approval: the raw identifiers of the files approved; review_opinion on a load test: the document of that event) |
| package built | `package_built` | A package was built for a recipient | One personal key, of the builder (purpose manifest), over the manifest hash | build package | manifest, variant, period_start, period_end, recipient |
| checkpoint | `checkpoint` | The checkpoint of the day before was made and both hosts agreed on its hash | None: the agreement of the two hosts authorises a checkpoint (doc 15 CH-11 item 7) | run checkpoint | day, number, checkpoint |
| restore record | `restore_record` | The database was restored. A typed exception | Two personal keys (purposes record and approve) | record restore | backup, segments_reingested, head_before, head_after, last_checkpoint_day |
| exception record | `exception_record` | A missed anchor or a spool gap. Both are typed exceptions | None: the checkpoint run writes it | run checkpoint | kind (missed-anchor, spool-gap), day, missing (checkpoint, second-anchor-proof, holder-delivery), device, first_sequence, last_sequence, first_slot, last_slot, slot_count |

<!-- /gen:log-entry-types -->

## 20. Checkpoints and the daily run

One checkpoint per UTC day; "A checkpoint will never be voided or replaced" (doc 15 CH-11, item 1).

**Object.** `schema` (`qwatt.checkpoint`), `v` (1), `env`, `day`, `number` (from 1), `first_seq`, `count`, `root`, `head`, `prev`. `first_seq` is 1 for the first checkpoint, otherwise `first_seq` plus `count` of the one before. `root` is the `MT-1` root (section 6) over the entry hashes of entries `first_seq` to `first_seq + count − 1`, in `seq` order. `head` is `entry_hash(first_seq + count − 1)`. `prev` is the hash of the checkpoint before, 64 zeros for the first. Checkpoint hash: SHA-256(`QWATT/checkpoint/v1` ‖ 0x00 ‖ canonical bytes).

The published file shows `count`, the number of entries of the day: more than "reduced to hashes" (doc 15 §5.2). A proposal; the founders and counsel decide (EG-3).

Status, delivery time and the anchor records (sections 21 and 22, carried in `proofs/`) are outside the object.

**Coverage.** The checkpoint of day D covers every entry not covered before and appended before 00:00:00Z of D+1 by host 1's clock (operator-attested). The anchor bounds an entry from above only: nothing shows that an entry is not older than its day, and after days without a run the bound is the later day (`BOUNDS`, section 28). A day without an entry has `count` 0 and the root of the empty list. A day without a run has no checkpoint: a later one covers its entries and a missed-anchor record names the day.

**The run for day D** starts at the anchoring hour of D+1 (6, engineering default), by a schedule and not by a person (section 34). Steps, in order:

1. Write the exception records now due (section 24).
2. Build the checkpoint.
3. Obtain the same hash from host 2 (below). Without it nothing leaves QWATT (doc 15 CH-11, item 7).
4. Publish the canonical bytes as `checkpoints/<day>.json` on the feed and its mirror on host 2.
5. Request the second anchor and, where kept, the ledger anchor.
6. Upgrade earlier incomplete proofs (section 21).
7. Send the line to the holder, each host its own (section 23).
8. Append the `checkpoint` entry, which falls in the range of D+1.

No person and no key signs a checkpoint: "the agreement of the two hosts authorises a checkpoint" (doc 15 section 5.4). The feed holds checkpoint files only, and "a file appears only after both hosts have agreed on its hash" (doc 16 BL-049).

**Host 2.** Host 1 hands each entry body to host 2 as it is appended, over the link between the hosts that doc 15 §5.2 draws: internal, so not an interface of doc 15 §5.7's count. Host 2 stores the body, refuses a second body for a `seq` it holds, and checks only canonical form, the next `seq` and a type of the table. It checks no signature, key or signer. At the run it recomputes the checkpoint from its own bodies and returns the hash, then sends its line to the holder with no act of its founder. Agreement is thus equality of bytes on two machines; a second person's consent shows only in the recorded receipts (section 23). NOT STATED (the founders, before doc 16 BL-045): how the link is authenticated and host 2's copy protected, and the database role of the operator tool, which appends entries although doc 15 CH-13 names three roles.

## 21. Second anchor

Every checkpoint hash is time-stamped by a mechanism that does not depend on Stellar testnet (doc 15 CH-11, item 2): OpenTimestamps by default, an RFC 3161 time-stamp as fallback; the spike chooses (doc 16 BL-030; TO VERIFY, TV15-08).

**Proof.** One proof file per checkpoint. In the python-opentimestamps library the file is: fixed header bytes, major version byte 1, the file-hash operation, the digest, then the tree of operations and attestations. The digest must be the 32 bytes of the checkpoint hash. The client stamps and checks a file by its SHA-256, and the checkpoint hash is tagged (section 6.2), so no file of the feed or the package has it. As a proposal the run stamps a file of the 19 tag bytes, the zero byte and the bytes of `checkpoints/<day>.json`, and the package carries it as `proofs/<day>.input`: the user's tool checks the proof against a carried file, and the verifier checks that file against the checkpoint (step 11). The spike of doc 15 §6.2 stamps plain file hashes: it must cover this path (doc 16 BL-030).

**Complete**, by proposal (TV16-20), means: the file parses so, its digest is the checkpoint hash, and a path from the digest ends in a Bitcoin block header attestation (tag `0588960d73d71901`). With only pending attestations (tag `83dfe30d2ef90c8e`) it is incomplete and "counts as no second anchor" (doc 15 §6.2).

**In time**, by proposal (TV16-20), is found by the run from its own storage time, since the file holds no time: host 1 stored the complete file by the end of the checkpoint's UTC day plus the maximum delay (48 hours, engineering default, fixed in the signed criterion). The attested time the user enters can differ from it by the error of the block time; the tolerance is NOT STATED (the founders, by the spike, in the parameter file and the signed criterion).

**Upgrades.** The daily run alone leaves one attempt inside the delay. By proposal `run checkpoint`, with an option that does nothing else, asks the calendars to upgrade every incomplete proof on a schedule of its own and stores each complete file; hourly is assumed and the interval is NOT STATED (the founders, by the spike). The first daily run that starts after a deadline with no complete proof stored writes a missed-anchor record (`missing` `second-anchor-proof`). The record stays where the user later finds the attested time in time: step 11 then prints `in-time` with its record.

**What decides.** QWATT's verifier checks that each checkpoint has a proof file, that its digest is the checkpoint hash and whether it is complete; nothing against Bitcoin data. The user does that with the OpenTimestamps client, which needs a local Bitcoin node (doc 15 §6.2), or another tool QWATT did not write, and enters one `second-anchor` line per checkpoint (section 26). The attested time is the time field of the block header at the attested height, in the time form of section 3; the client's README shows it printing a local date only. With the fallback it is `genTime`, cut to whole seconds. The entered time decides (verdict table, section 28); `PENDING` is judged at the manifest's `built_at`. To be trusted: "SHA-256; the Bitcoin data the user's tool reads; the block time, which bounds the hash to hours; and the public calendar servers until the proof is complete" (doc 15 §6.2).

**Fallback.** The proof is the authority's token (RFC 3161 §2.4.2), complete on receipt. The run compares `genTime` with the deadline and `messageImprint` with the SHA-256 identifier and the checkpoint hash (RFC 3161 §2.2). The user's tool checks the token's signature and certificate chain, and must find exactly one extended key usage in the authority's certificate, `id-kp-timeStamping`, marked critical (RFC 3161 §2.3). The authority is trusted; which one is NOT STATED (the founders, by the spike).

## 22. Ledger anchor, only where it is kept

This section applies to `ENV-A` and `ENV-B` in both branches, and to `ENV-C` only where the ledger anchor is kept (doc 15 CH-11, item 3; decided at EG-4).

**Transaction.** One classic transaction a day with one `manage_data` operation "that carries the checkpoint hash and nothing else" (doc 15 §6.2).

**Anchor record.** Per checkpoint: the transaction hash and "the network passphrase, ledger sequence, ledger hash and close time, so that a reset is detectable" (doc 15 CH-11, item 4), carried in `proofs/`. After a testnet reset the reset drill re-anchors (section 34).

**Account.** `ENV-C` uses "a new account that has never held an exposed key: two signers of weight 1, all thresholds 2, master weight 0" (doc 15 CH-12). Loss or exposure of an anchoring key is an account succession (section 24), after which the new identifier appears "in the checkpoint feed" (doc 15 CH-12); in which file, the feed holding checkpoint files only, is NOT STATED (the founders, at EG-4).

**Validity rule**, verbatim (doc 15 CH-11, item 4): "the transaction's source must be the anchoring account, it must have exactly one operation, the operation must have no source of its own, the transaction must have succeeded, and the ledger must lie inside the validity range of the account record. Any other transaction from the anchoring account, any operation in another account's transaction that names it as source, and any sequence bump inside that range, other than a recorded succession, will give the verdict `FAILED`." The offline check shows "that the set of checkpoint anchors is complete, and nothing wider". The ledger's sequence-number rule is unread: TO VERIFY (TV15-09). Two ledger sources that disagree give `INCOMPLETE` (doc 15 section 5.4).

**NOT STATED (the founders, at EG-4).** The data entry's name, its value encoding and whether a memo is allowed: Version 1 proposed one form (doc 09 §5.6); the existing code writes another, with a second data entry and a memo (`QWATT:anchor/tx.js:31-32`, `QWATT:anchor/tx.js:98-101`). Also, before the criterion is signed (section 36): whether the validity rule runs on `ENV-A` and `ENV-B` where doc 16 BL-031 is closed unbuilt, which account and keys anchor them, and where the first ledger of an account in use is recorded.

## 23. Delivery to the holder and receipts

Proposal: no holder is engaged and nothing here is agreed with any party. The holder receives everything by channels QWATT does not control (doc 15 CH-11, item 5); the channel is NOT STATED (the founders and the holder, at EG-5 (b)).

**Once.** A notice signed by both personal keys with "the public keys, the account identifier, the format hash and each host's sender address". The format hash is the format identifier of section 25.1. How a user learns who the holder is and how to reach it without asking QWATT, for example from a page the holder itself publishes, is NOT STATED (the founders and the holder, EG-5 (b)); until then the pointer comes from the package and the report says so. The form of the notice, and which command and envelope purpose make its two signatures and the personal-key signature of the assistant policy (doc 15 CH-10), are NOT STATED (the founders, with the holder): no command signs a free document.

**Daily.** After the hosts agree, each sends from its own address the line `QWATT-CHECKPOINT 1 <YYYY-MM-DD> <checkpoint hash>`: four fields, single spaces, unsigned in both branches. The notice of a typed exception is `QWATT-EXCEPTION 1 <type> <hash of the record>`, `<type>` being the name in the output lines of section 24, as `key-exposure`. An outside party sends the SHA-256 of its document as 64 lower-case hexadecimal characters.

**Receipts.** The holder returns signed receipts, weekly by default, "listing what arrived, from which sender and when; nothing acknowledges a single day". Form, a proposal to the holder:

```text
QWATT-RECEIPT 1 <receipt number> <start of range> <end of range>
<arrival time> <sender address> <message as received>
END
```

The range and each arrival are times (section 3); the range is half-open. One line per arrival: the notice of trust roots, the criteria hash, daily lines, exception notices, document hashes. A sender address has no space. Receipts are numbered without a gap and their ranges touch. The holder's signature follows `END` in the form counsel confirms at EG-3 and is not parsed.

**Recording.** Each founder runs `record declaration` on each receipt (section 18). The tool compares every line from that founder's host address with what the host sent and writes the result into the record as `host_lines`; it does not refuse a difference, which the verifier fails (step 13). The founder signs and returns the envelope to the holder, who "thereby knows that the hashes are QWATT's and that both hosts agreed".

**Delivered.** "A day is delivered if the receipt lists the same hash from both hosts, arrived on the UTC day after the checkpoint's day." Otherwise the day is found when a founder records the receipt; the next run writes one missed-anchor record for it (`missing` `holder-delivery`), and each host sends the line again. The day stays missed; a second miss writes no second record. With no receipt at all the verdict is at best `INCOMPLETE` (section 28).

**Key exposure.** Each founder's host sends the line; the record and its two envelopes follow as an attachment the receipt does not list. How the holder knows the notice of the founder whose key is gone is NOT STATED (the founders and the holder, in the holder's terms); until then it has the sender address alone.

**Limits.** A miss is seen up to one receipt interval late; the holder has no duty on a silent day. Three things wait for a recorded receipt: a T3 condition (section 15), a release in force (section 12.1) and the end of the first stop (section 16). With weekly receipts each waits up to a week: a new parameter file stops the rule runs of `ENV-C` for that time, a lost key every two-signature act. Only a receipt out of cycle, on request, shortens the wait: a duty not yet asked of any holder. The three are decided with the receipt interval, in the holder's terms (the founders and the holder, EG-5 (b)). Where the ledger anchor is dropped no key signs a daily message: "the founders' signatures on the weekly receipt take its place" (doc 15 CH-11, item 7), which step 13 checks.

## 24. Typed exceptions

A typed exception is a log entry for one of five events the design cannot exclude: missed anchor, spool gap, key exposure, restore, account succession. Each is one log entry, and each host notifies the holder (below the table). A package that contains one receives at best `CONSISTENT_WITH_EXCEPTIONS` (doc 15 CH-11, item 6).

"None permits changing or removing an entry, a checkpoint or an approved lot, or makes an earlier signature invalid." (doc 15 section 5.4). No party outside QWATT co-signs an exception.

**A lost personal key** is, by proposal (doc 15 Annex A.7, point 9; TV16-22), recorded as a key exposure with `cause` `lost`: its holder no longer has it and does not claim that another person has it. `claimed_time` is the earliest time the holder cannot exclude (`exposed`) or the last time the holder knows the key was in their own hands (`lost`). Its signers are in the table of section 19; section 16 limits what the replacement key then counts for. With both personal keys unusable no record can be made: NOT STATED (the founders, in the continuity note).

**Output fields.** `covered-by` is the first later day in the package whose checkpoint lacks none of the three things a missed anchor names, else `none`. `holder-receipt` is the later of the two arrival times a supplied receipt lists for the line, one per host address. By proposal `head-match` is `yes` where `head_before` and `head_after` both equal the entry hash of the entry before the restore record: beyond step 5 this shows that the signed record names the log it continues. Heads that differ say that entries host 2 held were not restored. `number` counts the successions in the package, k of the total. An act is after the claimed time when the checkpoint covering its entry is for that time's UTC day or later.

<!-- gen:exceptions -->

| Exception | What it records | Written or signed by | Entry type; command | What it permits afterwards | Effect on the verdict |
|---|---|---|---|---|---|
| Missed anchor | The days without a checkpoint, without a complete second-anchor proof inside the delay of section 21 (doc 15 section 6.2), or not delivered to the holder (doc 15 CH-11, item 5) | The checkpoint run. No signature | exception record; `run checkpoint` | The hash is sent again; a later checkpoint covers the entries | covered-by=none: at best INCOMPLETE |
| Spool gap | The sequence range the gateway never delivered | The checkpoint run. No signature | exception record; `run checkpoint` | Nothing. The slots stay gaps; no reading is estimated | None beyond the exception itself |
| Key exposure | The key and the claimed time of exposure. Proposal: also the cause, exposed or lost | As the row key event of section 19 | key event; `record key event` | The replacement key is valid from this entry on, within the first stop of section 16 | holder-receipt=not-supplied: at best INCOMPLETE |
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

- `confidential`: every path of 25.2. It goes "to the owner and to the parties the owner names" (doc 15 CH-03). It carries every object the entries name, whatever its period.
- `public`: only the paths marked P, the items of doc 15 CH-03 under the builder's signature: "the format version" (`format`), "checkpoint hashes" (`checkpoints/`), "anchor references" (`proofs/`), "salted commitments" (`log/`), "the rules" (`definitions/`, rule-set files) and "the verifier" (`VERIFY.md`). It carries "no energy value, site identifier, location or owner".

By proposal both variants carry the log from entry 1 to `last_seq`, the last entry under the latest checkpoint both hosts agreed on at the build: key validity and the tier depend on the whole log.

**Format.** The format identifier is the raw identifier of a format list, `format.txt`: nine lines, each a name and a SHA-256, for `specification` and the eight definition files. The hash of `specification` is taken over this file from the heading of section 3 up to the heading of section 33, so that sections 1, 2 and 33 to 38 change without a new format. The verifier checks `definitions/` against the list and reads its constants there. A change of a listed byte is a new format; a log has one. How a running log passes to another (a further notice under both personal keys, with the `seq` from which it applies) is NOT STATED (the founders and the holder): meanwhile a new format means a new log. Proposal.

### 25.2 Layout

`<seq>` is decimal without leading zeros; `<hex>` is the 64 hexadecimal characters of the file's raw identifier. A `.json` file outside `definitions/` holds `QCJ-2` bytes only. File names are proposals; owning sections are in brackets.

- `manifest.json` P: the manifest (25.3).
- `manifest.sig.json` P: the builder's envelope, `purpose` `manifest`, over the manifest hash (6).
- `VERIFY.md` P: where to obtain the verifier, by tag and commit, and that the trust roots are asked of the holder.
- `format.txt` P, `definitions/<name>.json` P: the format list and the eight definition files (25.1).
- `files/<hex>`: rule-set (P), parameter, criteria and device profile files (8, 12).
- `log/<seq>.json` P, `salts/<seq>.txt`, `records/<seq>.json`: entry body; salt, 64 hexadecimal characters; record (19).
- `envelopes/<envelope hash>.json`: every envelope an entry lists and every stored envelope of a lot proposal or rejection (6, 16).
- `lots/<lot hash>.json`: every lot a record or an envelope names (16).
- `intervals/<interval hash>.json`: an object of `interval` (the hashed object of section 11) and `state`; every version in every state.
- `decisions/<hex>.json`: the `rule_decision` columns of the entity table, `id` aside, and `inputs`, the object under `inputs_hash` (12).
- `checkpoints/<day>.json` P: the checkpoint, as on the feed (20).
- `proofs/<day>.proof` P, `proofs/<day>.input` P: the second-anchor proof file and the file stamped (21).
- `proofs/<day>.ledger.json` P: the anchor record, where used: `day` and the five `ledger_` columns of `checkpoint` (22).
- `raw/<hex>`: segment request bodies and documents (9, 18).
- `receipts/<receipt number>.txt`: holder receipts as received (23).

`envelopes/` is the list of "every signed act by key" (doc 15 §5.8). Envelopes outside the log cannot be shown complete.

### 25.3 Manifest

One object with exactly these members. Manifest hash: SHA-256(`QWATT/manifest/v1` ‖ 0x00 ‖ its bytes).

- `schema`, `v`, `canonical`, `merkle`: `qwatt.manifest`; 1; `QCJ-2`; `MT-1`.
- `env`, `variant`: the environment; `confidential` or `public`.
- `format`: the format identifier (25.1): "the format version" (doc 15 CH-03) and the format hash the holder receives.
- `period_start`, `period_end`, `measurement_point`, `recipient`: the half-open period built for; two identifiers.
- `built_at`, `builder_key`: the builder's clock, a claimed time; the builder's key.
- `rule_set`, `parameters`, `criteria`: raw identifiers of the last `release` entry up to `last_seq`.
- `last_seq`, `checkpoint_days`: the last entry carried (25.1); the days of the checkpoints carried, covering entries 1 to `last_seq` exactly.
- `corrections`: object of `raised_count`, `raised_mwh`, `lowered_count`, `lowered_mwh`, `equal_count`, `tier_only_count`.
- `outside_parties`: array by identifier of `party`, `functions` (array), `relationship_declaration` (day or `none`).
- `holder`: `party`; `contact`, a text saying where the holder states how to reach it. Carried in both variants; it is QWATT's pointer.
- `disclosure`: the first sentence of sentence 3 of section 28, so that a package read without the verifier discloses AI-assisted authorship (doc 15 CH-10).
- `files`: array by `path` of `path`, `raw_id`, `size_bytes`: every file but the two manifest files.

`corrections` counts every `lot_superseded` entry up to `last_seq` "by sign and size, with tier-only supersessions counted apart" (doc 15 §5.8): the superseding lot's energy minus the replaced lot's, summed as absolute differences.

`outside_parties` is operator-attested; the day is that of the checkpoint covering the declaration's entry. In the public variant `measurement_point`, `recipient` and `corrections` are null and `outside_parties` is empty.

### 25.4 Building and delivery

`build package` runs the verifier on the built directory and shows the verdict before the touch; the other founder repeats the run before delivery (doc 15 §8). By proposal only `FAILED` stops the signature, and delivery follows the other founder's run with the same result. A routine package is `INCOMPLETE` or `PENDING` at the build, for want of `second-anchor` lines and a receipt for the last days and by `record-not-yet-covered` or `gap-open`: the tool prints these expected reasons apart from any other. A typed exception lowers the verdict of every later package of its log, whatever the period (doc 15 CH-11, item 6): drills are therefore run in logs of `ENV-A` or `ENV-B`, never in the pilot's.

Until EG-7 "a pilot package goes to the owner, the reviewer and the adviser only" (doc 15 CH-11, item 5): in `ENV-C` a configuration value makes the tool refuse another recipient. Whether a public variant of `ENV-C` may be built before then is NOT STATED (the founders).

The owner's confidential package can be built at any time, whatever holds are open (doc 15 CH-02). A package never contains a private key or another site's data.

## 26. Verifier: inputs and trust roots

The verifier has one command, "verify a package" (doc 15 §5.4). It takes a package directory and one input file, opens no network connection and writes the report of section 28 to standard output. Its command-line spelling is NOT STATED (the founders, next draft; doc 16 BL-048).

The input file is text of U+0020 to U+007E, one line feed after each line, in eight forms:

```text
personal-key <key> <where it came from>
host-address <1 or 2> <sender address> <where it came from>
format <raw identifier> <where it came from>
ledger-account <id> <where it came from>
ledger-source <name> <file>
receipt <file>
second-anchor <YYYY-MM-DD> <attested time> <tool name>
party-address <party> <sender address> <where it came from>
```

Fields are separated by one space; the last runs to the end of the line. `<where it came from>` is the user's words, printed and never checked. Exit code 2 follows a line of no form, an empty one included; a repeated `format` line, host number, `second-anchor` day or `party-address` party; a named file that is unreadable or, for `receipt`, not in the form of section 23.

The first four forms are the trust roots of the notice the holder received once (section 23). The user obtains that notice and the receipts of the period from the holder, not from QWATT. Trust roots come from the input file only. A `ledger-account` line also says that the ledger anchor is kept (step 12). A `party-address` line is no trust root: it gives the address the user learned, from the holder or from the party, for an outside party (section 18).

A ledger source is used only where the ledger anchor is kept. Its file form is NOT STATED (the founders, next draft, after the trial of doc 16 BL-031; TO VERIFY, TV15-09). It must give every transaction and sequence change of each anchoring account in its validity range.

## 27. Verifier: algorithm

The steps are proposed for module `verify`. A check gives `pass`, `fail`, `pending` or `not-run`; the code words after a check are its reason codes, of `fail` unless marked. After a step with a `fail`, later steps are `not-run` `earlier-failure`. The public variant runs steps 1 to 5, 11 to 14 and 16; a step or check it cannot run for want of a record is `not-run` `public-variant`, except as step 14 states. A `not-run` counts, giving at best `INCOMPLETE`, except `earlier-failure`, `public-variant` and `no-ledger-anchor`.

A missed-anchor record is written by a later run, so a check that asks for one gives `fail` only where the package carries the `checkpoint` entry of the run that had to write it: for step 5 the one in the range of the day after the next listed day; for step 11 the first in the range of the deadline's day or later; for step 13 the first after the entry that records the receipt. Otherwise it is `not-run` `record-not-yet-covered`, which counts.

1. **Start.** Read the input file and the manifest, which must have the members of 25.3 and the fixed values of its first line; otherwise exit code 2, no verdict.
2. **Files.** The files present, the manifest files aside, are the paths of `files`, each allowed by 25.2 for the variant: `file-list`. Each has the listed size and raw identifier: `file-hash`. The builder's envelope is as 25.2 states, under `builder_key`, and passes the acceptance rule of section 6.3: `manifest-signature`. The raw identifier of `format.txt` is `format` and equals the user's: `format-differs`; no `format` line: `not-run` `format-not-supplied`. Each file of `definitions/` has the hash the list gives: `definitions`. `built_at` is not before the day after the last carried checkpoint day: `built-at`.
3. **Form.** Every `.json` file outside `definitions/` is canonical and has exactly the members and value forms its section gives, the manifest's `env` where it has that member, and the object hash it is named by: `form`. `disclosure` is the fixed text: `disclosure`.
4. **Log.** Every `seq` from 1 to `last_seq` has its body: `seq`. The rest is for the confidential variant (public: `not-run` `public-variant`). Entries 1 to 4 have the form of section 19: `log-start`. Each record's `entry` is the body's `type`, and the commitment over salt and record hash is the body's `record`: `commitment`. Each listed envelope has its file: `envelope-missing`. Absent salt or record: `not-run` `salt-absent`.
5. **Checkpoints.** Each day of `checkpoint_days` has its file: `checkpoint-missing`. `number` rises by one and the ranges touch, from 1 to `last_seq`: `range`. `root`, `head` and `prev` are as section 20 defines them, the first `prev` only where `number` is 1: `checkpoint`. Each `checkpoint` record names the hash of the file of its `day`: `checkpoint-record`. A UTC day between two listed days has a missed-anchor record with `missing` `checkpoint`: `day-no-record`.
6. **Keys and signatures.** Key events are replayed by the validity rule of section 19. The keys of entries 1 and 2 are among the `personal-key` lines: `trust-root`; fewer than two lines: `not-run` `personal-keys-not-supplied`. Every listed envelope passes the acceptance rule and signs the record hash (for `lot_approved` the lot hash, for `package_built` the manifest hash) under a key valid at that `seq`: `signature`, `payload`, `key-invalid`. It has the `purpose` and `role` its place requires (sections 6.4, 16 and 19), the `payload_type` of the object signed and the manifest's `env`: `purpose`. Each entry has the signers section 19 names: `signers`. The keys of two required signers are recorded under different holders: `same-holder` (doc 15 §7, PF-5). After a key-exposure entry for a personal key, the replacement key is one of two signers of no entry before the one that ends the first stop of section 16: `replacement-unconfirmed`; without the receipt or the `host-address` lines, `not-run` `receipt-not-supplied`. `builder_key` is a personal key valid at `last_seq`: `builder-key`. Each envelope is printed as `info` `signed-act`, by key.
7. **Segments.** For each `segment_receipt` record: its `body` is in `raw/`: `segment-missing`; the segment hash equals the record's `segment` and the envelope's `payload_hash`: `segment-hash`; the envelope has `purpose` `origin` under the record's `key`, a `gateway` key enrolled before that `seq`, and passes the acceptance rule: `segment-signature`; the record's other members equal the segment's, and `result` is `held` exactly where that key was retired before that `seq` or the segment fails the chain check of section 10: `receipt-fields`. A segment so failing is printed as `info` `conflict`; one whose `image_hash` is not the image in force (section 14), as `info` `image`. Per device, the conflicting ones aside: no `sequence` occurs twice: `sequence-fork`; `previous` is the hash of the segment one lower, 64 zeros for the first: `chain`; a missing `sequence` lies in the range of a spool-gap record: `gap-no-record`, or `not-run` `gap-open`, which counts, while the last listed day is less than the spool retention after the day of the receipt above the gap.
8. **Recomputation** (doc 16 BL-048). Take the segments in the order of their receipt entries, with the files in force at each log position (one not in `files/`: `file-absent`). Recompute readings, interval versions, rule decisions with `decides`, holds and states (sections 10 to 13). Compare as sets of bytes: `intervals/`: `interval`; `decisions/`, with the solar elevation of DQ-010 as stored: `decision`; every hold, `CORRECTION_PENDING` included, against the `hold_opened` and `hold_resolved` records, both ways: `hold`.
9. **Lots.** For each `lot_approved` record recompute, at its `seq`, the guards, the three energies, `completeness`, `tier` and `tier_evidence`: `lot`. Neither stop of section 16 applied: `stop-key-exposure`, `stop-load-test`. Where a tier, a stop or a `decides` of step 8 rests on a label the verifier cannot derive, the check is `not-run` `receipt-not-supplied` or `party-address-not-supplied`, not `fail`. At no `seq` do two `APPROVED` lots of a measurement point share a slot: `slot-shared` (doc 15 §5.4); `lot_sequence` is unique: `lot-sequence`; a superseding lot obeys section 17: `supersession`. The manifest's `corrections` equals the recomputed counts: `corrections`. By proposal an `APPROVED` lot with `CORRECTION_PENDING` open at `last_seq` gives `pending` `correction-pending`, with the slots and energy affected; no time limit for the correcting lot is set (NOT STATED: the founders with the adviser). Printed as `info`: per lot, `tier-inputs`, each record the tier rests on, as fields a founder typed; `lot-findings`, its intervals with a fired decision that did not decide, counted by rule; `lot-sequence-gap`, each unused number below the highest approved; `pending-lot`, a recomputed lot with a `propose` envelope and no approval.
10. **Declarations, labels, releases.** Every `document` a record names is in `raw/`: `document-missing`. `outside_parties` equals what the records give: `outside-parties`. Labels (sections 14 and 18) are printed as `info` `label`. The verifier "can show that a document's hash was in the log under an anchored checkpoint, not that the named party exists or signed" (doc 15 CH-09, item 3): it prints `cross-attested` only where the user supplied the `host-address` lines, a `party-address` line equal to the party's address in force and an equal copy of the receipt relied on; otherwise `operator-recorded`, with `not-run` `receipt-not-supplied` or `party-address-not-supplied`. Each `release` record is printed as `info` `release` with the `seq` of the `criteria_approval` entry whose `files` hold its three files and of the entry recording the receipt that lists the approval, or `none` (PF-7). A lot that fails the guard of the release in force: `release-not-in-force`. PC-7 (doc 15 §7), by a bound no founder types: a user's receipt lists the hash of the criteria file in force at the entry of the first device event with occasion `commissioning`, from the adviser's address, arrived before the hash of the witness's `commissioning_record`; otherwise `not-run` `criteria-receipt`. The date in the witness's document is the reviewer's to read.
11. **Second anchor.** The proof is `missing`, `incomplete`, `complete` or `other-digest` by the tests of section 21, and `other-digest` too where `proofs/<day>.input` is not the tag, the zero byte and the bytes of the checkpoint file; the deadline is the end of the checkpoint's UTC day plus the maximum delay; the record meant is a missed-anchor record with `missing` `second-anchor-proof` for the day. `other-digest`: `fail`. Not complete, `built_at` not after the deadline: `pending`. Not complete, `built_at` later: `missing-with-record`, or `fail` `missing-no-record`. Complete, no `second-anchor` line: `not-run` `not-entered`. Complete, entered time not after the deadline: `in-time`, and a record stands all the same. Complete, entered time later: `late-with-record`, or `fail` `late-no-record`. These eight words are the `result` of the line. The maximum delay is `second_anchor_max_delay_h` of the constants file the format list names.
12. **Ledger anchor, only where the ledger anchor is kept.** No anchor record in the package and no `ledger-account` line: `not-run` `no-ledger-anchor`. With that line a checkpoint without an anchor record: `not-run` `anchor-record-missing`, which counts. Records but no `ledger-account` or `ledger-source` line: `not-run` `ledger-input-not-supplied`. Each source holds the recorded ledger, by sequence, hash and close time; if not, a reset shows: `not-run` `ledger-not-in-source`. The transaction's `manage_data` value is the checkpoint hash: `anchor-value`. The validity rule of section 22 holds for each supplied account: `validity-rule`. Two sources differ: `not-run` `sources-disagree` (doc 15 §5.4).
13. **Holder.** A file of `receipts/` equals the user's copy of the same number byte for byte: `receipt-differs`; its raw identifier is the `document` of a `holder_receipt` record with that `receipt_number` under each of two personal keys recorded under different holders: none, `receipt-unrecorded`; one, `not-run` `receipt-one-founder`, which counts; a record whose `host_lines` is `differ`: `host-line-differs`. No checkpoint line in a user's copy gives another hash for a carried day: `hash-differs` (doc 15 §7, PF-6). A day is delivered, as section 23 defines, when a copy lists "the same hash from both hosts" (doc 15 CH-11, item 5), each from its `host-address`; without those lines: `not-run` `host-address-not-supplied`. No copy's range holds the whole UTC day after the checkpoint's day: `not-run` `receipt-not-supplied`. An undelivered day inside a supplied range has a missed-anchor record with `missing` `holder-delivery`: `undelivered-no-record`. A copy lists a checkpoint line for a day after the last carried day: `not-run` `later-days`, which counts, with the number of such days.
14. **Typed exceptions.** For each `exception_record`, `restore_record` and `key_event` of kind `exposure` or `succession`, in `seq` order, print the line of section 24 and apply the effect of the exception table: `fail` `head-mismatch` for `head-match=no`, and `not-run` `uncovered`, `receipt-not-supplied` and `account-not-supplied` for the three others; then print the `EXCEPTIONS` and `BOUNDS` lines. Step 14 prints its lines even after an earlier failure. `new-account-is-supplied-trust-root` is `yes` where a `ledger-account` line gives the new account. In the public variant, by proposal, a body of type `exception_record`, `restore_record` or `key_event` gives at best `CONSISTENT_WITH_EXCEPTIONS`, since an enrolment cannot be told from an exposure; a check of step 5, 11 or 13 that needs a record is `fail` where the condition above holds for step 5 or 11 and no `exception_record` body follows the day concerned, otherwise `not-run` `record-unreadable`, which counts.
15. **Display closure.** For each pair of consecutive `display_reading` events by the witness or the reviewer, print as `info` `closure` the two times, the label of each reading, the difference of `display_mwh`, the bound of PC-1 and whether the difference lies inside it, the sum of section 11 over the span "in every state" and "how much of that energy lies in approved lots" (doc 15 CH-07, item 3), and one `info` `closure-null` line per run of slots with null energy. No verdict changes: the reviewer's opinion judges PC-1 and PF-1.
16. **Verdict.** The first row of the verdict table (section 28) that holds.

## 28. Verifier: report, verdicts and exit codes

The report is text of U+0020 to U+007E, one line feed after each line, in this order and these forms:

```text
QWATT-VERIFY 1
PACKAGE manifest=<manifest hash> variant=<variant> env=<env> period=<period_start>..<period_end> built-at=<built_at> seq=1..<last_seq> days=<first day>..<last day>
TRUST-ROOT <a line of one of the first four forms of the input file, as written>
TRUST-ROOT <personal-key|host-address|format|ledger-account> not-supplied
PARTY-ADDRESS <a party-address line, as written>
HOLDER party=<party> source=package contact=<text to the end of the line>
OUTSIDE-PARTY party=<party> functions=<function>[,<function>] relationship-declaration=<YYYY-MM-DD|none> first-document=<YYYY-MM-DD|none>
CHECK step=<n> result=<fail|pending|not-run|info> reason=<code> subject=<text to the end of the line>
SECOND-ANCHOR day=<YYYY-MM-DD> proof=<proof> deadline=<time> record=<seq|none> entered=<time|none> result=<result> tool=<tool name|none>
CHECK step=<n> result=<pass|fail|pending|not-run>[ reason=<earlier-failure|public-variant|no-ledger-anchor>]
BOUNDS first-day=<YYYY-MM-DD> late-days=<n> longest-delay-days=<n>
LIMIT <number> <sentence>
VERDICT <verdict> exit=<exit code>
```

`TRUST-ROOT` lines keep the input file's order; a `not-supplied` line stands for each of the four forms without a line. One `OUTSIDE-PARTY` line per party of the manifest shows its functions and the checkpoint days of its relationship declaration and of its first recorded declaration or device event, for the engagement rule of doc 15 §10; it changes no verdict. `BOUNDS` gives the first carried day, before which nothing bounds an entry; the number of carried days a missed-anchor record names, whose only bound in time is a later day; and the longest run from such a day to its `covered-by`. The ceiling PC-6 applies to that number is NOT STATED (the adviser, in the criteria file; the reviewer counts).

Steps 2 to 15 print in order: detail lines, sorted by reason, then subject, in byte order, then a summary `CHECK` line with the first of `fail`, `pending`, `not-run` and `pass` that a detail has. The subject is the path, `seq`, day, hash or key concerned. Step 11 prints its `SECOND-ANCHOR` lines by day, step 14 the exception lines of section 24. A run that cannot start prints `QWATT-VERIFY 1` and `CHECK step=1 result=fail reason=<input-file|manifest>`.

Each `LIMIT` line carries one of seven fixed sentences. The verifier prints them itself; none is read from the package, and a test compares them byte for byte. The quotation marks are not part of them.

1. Always: "The trust roots above were supplied by the user of this verifier, who states where each came from; none was taken from the package." (doc 15 CH-11, item 5)
2. Always, until a verifier release made after EG-7 leaves it out: "Only QWATT's code checked the chain."
3. Always: "The software that built and checked this package was written with an AI assistant." On the same line after one space, as long as sentence 2 is printed: "Code and tests were written by one AI-assisted process." (doc 15 CH-10; doc 15 §8)
4. Always: "The SECOND-ANCHOR lines show for which checkpoints the user entered a time; QWATT's code checked none of these times."
5. Where `env` is `ENV-C`: "The gateway clock and the inverter-off test were observed only at occasions arranged with QWATT."
6. Where the package has no anchor record: "No key signed the daily checkpoint messages. Equal hashes from two hosts show equal bytes on two machines, not the consent of a second person."
7. Always: "This verdict concerns the agreement of the package with itself and with the user's inputs, for the range shown. It says nothing about the meter, the display, the parties or the log after that range. Fields of device events and declarations were typed by a founder; no document was read."

<!-- gen:verdicts -->

| Rank | Verdict | Exit code | When |
|---|---|---|---|
| 1 | `FAILED` | 1 | A check gave fail. Section 27 names each check and its reason code; this table adds none |
| 2 | `PENDING` | 3 | No fail, and a check gave pending: a second-anchor proof still incomplete in a package built before the deadline of its checkpoint or, as a proposal, a correction pending on an approved lot (step 9). A later build replaces the package |
| 3 | `INCOMPLETE` | 4 | No fail and no pending, and a check gave a not-run that counts (section 27): the user did not supply an input, or the package does not carry a record or, in the public variant, cannot show it |
| 4 | `CONSISTENT_WITH_EXCEPTIONS` | 5 | None of the three above, and the package contains at least one typed exception |
| 5 | `CONSISTENT` | 0 | None of the four above |

Second anchor (doc 15, section 6.2).

| Case | Verdict | Proposal of the specification |
|---|---|---|
| A proof naming another digest, or a late or missing proof with no exception record | FAILED |  |
| A late proof with its record | at best CONSISTENT_WITH_EXCEPTIONS |  |
| A proof still incomplete inside the delay | PENDING | Proposal: inside the delay is judged at the build time in the manifest, not at the clock of the machine that runs the verifier |
| No result entered by the user | at best INCOMPLETE | Proposal: the second-anchor line of section 26 |

<!-- /gen:verdicts -->

The names are those of doc 15 §5.4; precedence, exit codes and every condition doc 15 does not state are proposals. A run of this verifier is "reproduction with QWATT's verifier" (doc 15 CH-09, item 1), never outside recomputation.

## 29. Conformance vectors

The author of the sealed set receives this document, the eight definition files and the generator, and nothing of QWATT's code; not before the conditions of section 1, item 9, and of 6.7 are met. The author makes every key a vector needs and returns "The vector set, the hash of its expected results and a note on the first run" (doc 15 §7). The hash is committed before the run (doc 15 CH-09, item 4).

A primitive vector gives input bytes and the expected bytes, hash, root, acceptance or refusal. A package vector gives a package directory, an input file (section 26) with the files it names, the expected exit code and the expected `VERDICT`, `CHECK`, `SECOND-ANCHOR` and exception lines the case is about. No expected value is given here.

**Making a package vector** is NOT STATED (the founders, before doc 16 BL-052 and before an author is approached). Built from nothing, a package needs its author to write a builder and most of a verifier: work of the order of doc 16 BL-047 and BL-048 together (size classes M and L), sized nowhere for an author and not to be assumed of the adviser. Made by altering base packages QWATT builds, the set shows that the verifier finds the alterations, not that a second reading of this text gives QWATT's bytes, and is labelled so.

Marks: (Q) a case doc 15 or doc 16 requires among QWATT's own tests; (S) one doc 15 requires in the sealed set; (B) blocked by the point of section 38 named. Every other case can be written once 6.7 is met. EG-4 cannot be passed while a (Q) or (S) case is blocked.

- Sections 3 and 6.1: each refusal of the canonical form; a time without `Z`, an impossible date, hour 24 and second 60, refused by DQ-026.
- Section 6.3, where libraries differ (Q; doc 16 BL-034; B: SP-09): S equal to L and above it; a y-coordinate not below p in A and in R; small-order A; small-order R; a signature valid under one of the two equations of RFC 8032 §5.1.7 only.
- Section 6.5: roots for 0, 1, 2, 3 and 5 leaves.
- Section 10 (B: SP-13): a key event after which a late segment arrives; a second verified segment for a stored sequence.
- Section 11 (B: SP-03): reads 2 s before and 2 s after a boundary (Q; doc 15 CH-07, item 6); a wrap and a regression.
- Section 12: each class of `rules.json` holding, firing without deciding, a pass and a rule not evaluated; rules not run for want of a release in force. The expected `class`, `outcome`, `severity`, `reason_code` and `decides` follow from stated rows and files and can be written as primitive vectors once the predicates are checked (section 1, item 9). `inputs_hash`, a decision file and so a package that carries a decision cannot (B: SP-03); nor a case on a criteria bound (B: SP-21), the decision of a segment refused at its header (B: SP-13) or the hold a finding opens on a validated slot (B: SP-22).
- Sections 16 and 17 (B: SP-03): slot exclusion; overlap; each correction case, with a tier-only supersession (S; doc 15 CH-14); an approved lot with a correction pending.
- Steps 4 and 6: a log whose first four entries have another form; a commitment opened with a wrong salt; a `lot_approved` entry that carries a `reject` envelope; a two-signature act of an unconfirmed replacement key.
- Step 7: an altered reading; an omitted segment (Q; doc 16 BL-048).
- Step 10: "a package that names an invented party" (S, Q; doc 15 CH-09, item 3), once without a `party-address` line and once with a receipt that lists its hash from the address the log gives it: the document's hash is shown in the log, and `cross-attested` never without the user's line. A device event whose typed field contradicts its document: not detected, and sentence 7 printed.
- Steps 11 and 16 (B: SP-34): each of the four second-anchor cases of the verdict table; each verdict.
- Step 12 (B: SP-46), only where the ledger anchor is kept: an operation in another account's transaction that names the anchoring account as source; a sequence bump (Q; doc 16 BL-031); a reset shown by the anchor record. By proposal the packages of all other cases carry no anchor record and no `ledger-account` line.
- Step 13: a receipt that differs from the user's copy; a receipt recorded by one founder; a package cut before a `lot_superseded` entry, with a receipt that lists later days.
- Step 14: one package per typed exception (Q; doc 15 §10), a restored log head that does not match among them.
- Section 25: a public variant with no energy value, site identifier, location or owner (Q; doc 16 BL-047).

Blocked besides: every value measured on the bench (BL-032; a vector states its own device profile and parameter file); the signature a hardware key produces (BL-028; TO VERIFY, TV15-12); the solar function of DQ-010 (TV15-10; vectors carry the stored elevation).

Until the sealed set exists, results are stated as "tested against in-house vectors only" (doc 15 CH-09, item 4).

## 30. Data model

The build must have one PostgreSQL schema of 19 tables, without partitioning or row-level security, and three database roles: migrations, application and ingestion (doc 15 CH-13). Readings, raw objects and log entries must be append-only by trigger. "Each invariant will be implemented twice, once as a database constraint and once in the offline verifier" (doc 15 §5.4). Each constraint line below is marked with C, a database constraint or index; T, a trigger; A, a check of the application; V, repeated by the verifier. A line without V is checked once only. The entity definition file is the only list, and "the schema is generated from it" (doc 15 §5.8); as it stands no program can do that (section 1, item 7).

**Bytes.** By proposal every hashed object that cannot be recomputed is kept as bytes in the raw store, with a `raw_object` row: a segment as received and, as kind `object`, each record, envelope (those of lot proposals and rejections included), lot, rule-decision inputs object, checkpoint and manifest. Intervals are recomputed. The other tables index these bytes; the package and a restore are built from them, and their retention is the raw store's (section 33). The spike of doc 16 BL-029 covers neither this storage nor the exact exclusion of `lot_slot`, the one-update trigger of `reading` or a restore with the triggers in place: the founders extend it before BL-036.

Types: `id` is a database number, never inside a hashed object; `int` is a signed 64-bit integer; `mwh` an `int` of milliwatt-hours; `ref X` a foreign key; `text` a string of rule 7 (section 6.1); the others have the forms of section 3.

<!-- gen:entities -->

Basis: D = fixed by doc 15, section 5.4; P = proposal of the specification. A type ending in "?" may be null.

**1. `party`.** A person or organisation with a relationship class and its declaration of relationships.

| Column | Type | Basis | Note |
|---|---|---|---|
| `party_ident` | ident | P | One row per enrolment entry of the party |
| `relationship_class` | enum(operator, related, outside) | D | operator: a founder (Version 1 name, doc 11 SOD-03). related: a declared relative, household member, employee or contractor of QWATT or of a founder. outside: none declared. The values related and outside are proposals |
| `functions` | text | P | Space-separated set of: founder, site_owner, installer, laboratory, witness, adviser, reviewer, holder, vector_author, counsel |
| `sender_address` | text? | P | Where the party sends from to the holder; null for a founder. Operator-attested (section 18) |
| `enrol_entry` | ref log_entry | P |  |

Constraints: (C) unique (party_ident, enrol_entry); the values in force are those of the latest enrolment entry (section 18); (C) class operator holds the function founder and no other; (A) functions combine only as doc 15 section 7 allows.

**2. `site`.** One installation, its owner party and the hash of the site agreement.

| Column | Type | Basis | Note |
|---|---|---|---|
| `site_ident` | ident | P | Unique |
| `env` | enum(ENV-A, ENV-B, ENV-C) | P | A field trial: section 4.4 |
| `owner` | ref party | D |  |
| `agreement` | rawid? | D | The document of the owner's consent declaration. Required in ENV-C |
| `lat_mdeg` | int | P | Latitude in millidegrees, north positive. Input of DQ-010 |
| `lon_mdeg` | int | P | Longitude in millidegrees, east positive. Input of DQ-010 |
| `enrol_entry` | ref log_entry | P |  |

Constraints: (C) site_ident unique; (AV) an owner not of class outside caps the site at T2 (section 15).

**3. `measurement_point`.** One electrical location with a direction; the pilot has one, the inverter's AC output.

| Column | Type | Basis | Note |
|---|---|---|---|
| `mp_ident` | ident | P | Unique |
| `site` | ref site | P |  |
| `direction` | enum(generation) | D | Named by doc 15; no rule reads it |
| `slot_s` | int | P | Section 11 |
| `ac_rating_mw` | int | P | Inverter AC rating in milliwatts. Ceiling of DQ-017 |
| `rating_document` | rawid? | P | The document the rating was read from |
| `enrol_entry` | ref log_entry | P |  |

Constraints: (C) mp_ident unique; (C) slot_s > 0 and 86400 is a multiple of slot_s.

**4. `device`.** Meter, inverter or gateway: type, serial, firmware, register map hash, image hash.

| Column | Type | Basis | Note |
|---|---|---|---|
| `device_ident` | ident | P | Unique |
| `site` | ref site | P |  |
| `mp` | ref measurement_point? | P | Null for a gateway |
| `type` | enum(meter, inverter, gateway) | D |  |
| `serial` | text | D | As read back over the protocol (DQ-020) |
| `firmware` | text | D | At enrolment; later values are device events |
| `register_map_hash` | hash? | D | Meter and inverter |
| `image_hash` | hash? | D | Gateway, at enrolment; later values are device events |
| `profile` | rawid? | P | Meter or inverter, at enrolment (section 8); later values are device events |
| `enrol_entry` | ref log_entry | P |  |

Constraints: (C) device_ident unique; (C) unique (type, serial); (T) a row is never updated: a later value is a device event, a replacement a new row (section 14).

**5. `device_event`.** Installation, seal, calibration, firmware change, replacement, visit, display reading.

| Column | Type | Basis | Note |
|---|---|---|---|
| `record_hash` | hash | P | Unique. Hash of the signed record |
| `device` | ref device | P |  |
| `type` | enum(installation, seal, calibration, firmware_change, replacement, visit, display_reading) | D | The seven types of doc 15 section 5.4 |
| `kind` | text? | P | Section 14 |
| `occasion` | enum(commissioning, visit, inspection, close_out, none) | P | Section 14 |
| `observed_at` | time | P | As stated by the observer; a claimed time |
| `observer` | ref party | P |  |
| `document` | rawid? | P | The observer's own signed document |
| `label` | enum(operator-recorded, cross-attested) | P | Derived (section 18); never inside the hashed record |
| `display_mwh` | int? | P | display_reading: the forward register value read on the display, in mWh |
| `display_reverse_mwh` | int? | P | display_reading: the reverse register (section 14) |
| `ref_uncertainty_ppm` | int? | P | calibration load_test: uncertainty stated on the certificate of the reference |
| `class_limit_ppm` | int? | P | calibration load_test: the meter's class limit |
| `valid_until` | day? | P | calibration certificate: end of validity if the certificate states one |
| `result` | enum(ok, not_ok)? | P | seal check: seals intact and serial numbers as in the commissioning record; at the inspection also conductors traced (doc 15 CH-07 item 2). load_test: inside class_limit_ppm with a qualifying reference, class_limit_ppm + ref_uncertainty_ppm otherwise (item 9) |
| `firmware` | text? | P | firmware_change: the new firmware |
| `image_hash` | hash? | P | firmware_change of a gateway: a released image |
| `profile` | rawid? | P | firmware_change: the new device profile |
| `replaced_by` | ref device? | P | replacement: the row enrolled for the new device |
| `log_entry` | ref log_entry | P |  |

Constraints: (C) record_hash unique; (C) display_reading requires display_mwh; (C) load_test requires ref_uncertainty_ppm and class_limit_ppm; (AV) the qualifying reference and the refused observers of section 14.

**6. `raw_object`.** Hash, size and location of bytes received; the bytes are in the raw store.

| Column | Type | Basis | Note |
|---|---|---|---|
| `raw_id` | rawid | D | Primary key. SHA-256 of the stored bytes, with no domain tag |
| `size_bytes` | int | D |  |
| `location` | text | D | Key in the raw evidence store |
| `kind` | enum(segment, document, proof, file, object) | P | file: a released or device profile file. object: the canonical bytes of a hashed object (section 30) |
| `object_hash` | hash? | P | Kinds segment and object: the object hash of the bytes |
| `device` | ref device? | P | Kind segment: the gateway |
| `sequence` | int? | P | Kind segment: with device, the lookup of ingestion step 3 |
| `received_at` | time | P | Clock of the receiving host. Never inside a hashed object |

Constraints: (T) append-only (doc 15 section 5.4); (AV) the stored bytes hash to raw_id, at insert and at every restore; (C) index on (device, sequence) for kind segment, not unique (section 10).

**7. `reading`.** One register value with device, read time, segment and state.

| Column | Type | Basis | Note |
|---|---|---|---|
| `id` | id | P |  |
| `device` | ref device | D |  |
| `channel` | enum(meter, inverter) | P | inverter serves DQ-015 only (doc 15 section 5.8) |
| `read_at` | time | D | Gateway clock at the read |
| `count` | int | D | Unsigned, at most 9,223,372,036,854,775,807, before scaling by the profile step |
| `segment` | ref raw_object | D | The stored request body |
| `position` | int | P | Index of the reading inside the segment, from 0 |
| `state` | enum(RECEIVED, ACCEPTED, REJECTED_SCHEMA, REJECTED_AUTH, DUPLICATE) | D |  |

Constraints: (C) unique (segment, position); (C) count >= 0; (T) append-only (doc 15 section 5.4), but for one change of state, out of RECEIVED, inside the inserting transaction.

**8. `interval_version`.** Energy of one slot of one measurement point in integer mWh, with its boundary readings and state.

| Column | Type | Basis | Note |
|---|---|---|---|
| `interval_hash` | hash | P | Unique. Hash of the interval object, which a lot lists |
| `mp` | ref measurement_point | D |  |
| `slot_start` | time | D | A multiple of slot_s from the Unix epoch, UTC |
| `slot_count` | int | P | More than 1 for a coarse interval |
| `version` | int | P | From 1 per measurement point and slot_start |
| `energy_mwh` | mwh? | D | Null while a regression is unresolved (section 11) |
| `start_reading` | ref reading | D |  |
| `end_reading` | ref reading | D |  |
| `state` | enum(NORMALIZED, VALIDATED, QUARANTINED, REJECTED, RECONCILED) | D |  |
| `current` | bool | P | True for the newest version covering its slots |

Constraints: (C) unique (mp, slot_start, version); (C) energy_mwh is null or >= 0 (DQ-009, DQ-011, DQ-012); (C) at most one current row per measurement point and slot_start, by a partial unique index; (AV) current coarse intervals do not overlap; the boundary rule of section 11.

**9. `rule_decision`.** One record per rule and subject, whatever the outcome.

| Column | Type | Basis | Note |
|---|---|---|---|
| `id` | id | P |  |
| `rule` | text | D | DQ identifier of doc 06a |
| `subject_kind` | enum(segment, reading, interval, day) | P |  |
| `subject` | text | D | Segment hash; segment hash, a slash and the position; interval hash; or measurement point, a slash and the UTC day |
| `outcome` | enum(PASS, FIRED, SKIPPED, NOT_APPLICABLE, INSUFFICIENT_DATA) | D | Version 1 names (doc 06a section 2) |
| `class` | text? | P | The class that fired |
| `severity` | enum(INFO, WARN, QUARANTINE, REJECT)? | P | Version 1 names (doc 06a section 2) |
| `reason_code` | text | P | Section 12.1 |
| `decides` | bool | P | Section 12.1 |
| `rule_set` | rawid | P |  |
| `parameters` | rawid | P |  |
| `inputs_hash` | hash | P | Hash of the canonical object of the inputs the rule read |

Constraints: (C) unique (rule, subject_kind, subject, rule_set, parameters).

**10. `hold`.** A reason an interval or period may not enter a lot, with its resolution.

| Column | Type | Basis | Note |
|---|---|---|---|
| `id` | id | P |  |
| `mp` | ref measurement_point | P |  |
| `span_start` | time | D |  |
| `span_end` | time | D | Half-open span of whole slots |
| `lot` | ref lot? | P | Set for CORRECTION_PENDING: the approved lot whose period is the span |
| `reason` | enum(RECONCILIATION_FAILED, LATE_FINDING, KEY_REVOKED, DISPUTE_OPEN, CORRECTION_PENDING, RULE_QUARANTINE) | D | RULE_QUARANTINE is a proposal (section 13) |
| `opened_by` | text | P | The rule identifier (as DQ-017), the segment hash, the raw identifier of the challenge, or the lot hash |
| `open_entry` | ref log_entry | P |  |
| `status` | enum(OPEN, RELEASED, REJECTED) | D |  |
| `resolve_entry` | ref log_entry? | D |  |

Constraints: (C) status is OPEN exactly while resolve_entry is null; (AV) the signers of a resolution (section 13).

**11. `lot`.** Measurement point, period, energy, tier, rule and parameter hashes, state, lot sequence.

| Column | Type | Basis | Note |
|---|---|---|---|
| `lot_hash` | hash | P | Unique. Hash of the lot object that proposer and approver both sign |
| `mp` | ref measurement_point | D |  |
| `lot_sequence` | int | D | Assigned at proposal from a counter per measurement point; a rejected proposal leaves a number unused |
| `period_start` | time | D |  |
| `period_end` | time | D | Half-open period of whole UTC slots, starting and ending at 00:00:00Z |
| `energy_mwh` | mwh | D |  |
| `energy_validated_mwh` | mwh | P | Energy in VALIDATED intervals |
| `energy_reconciled_mwh` | mwh | P | Energy in RECONCILED intervals |
| `tier` | enum(T0, T1, T2, T3) | D | Derived by the tier rule; never typed in |
| `rule_set` | rawid | D |  |
| `parameters` | rawid | D |  |
| `state` | enum(DRAFT, PENDING_APPROVAL, APPROVED, SUPERSEDED, REJECTED) | D |  |
| `supersedes` | ref lot? | P |  |
| `approve_entry` | ref log_entry? | P |  |

Constraints: (C) unique (mp, lot_sequence) (doc 15 CH-14); (C) energy_mwh = energy_validated_mwh + energy_reconciled_mwh; (T) a DRAFT row may be deleted; from PENDING_APPROVAL on only state and approve_entry change; (AV) the keys of proposer and approver are recorded under two different holders.

**12. `lot_slot`.** The slots of a lot; carries the exclusion constraint.

| Column | Type | Basis | Note |
|---|---|---|---|
| `lot` | ref lot | D |  |
| `mp` | ref measurement_point | P |  |
| `slot_start` | time | D |  |
| `slot_end` | time | P | End of the last slot the row covers |
| `interval` | ref interval_version | P |  |
| `live` | bool | P | True exactly while the lot is APPROVED |

Constraints: (CV) exclusion: no two live rows of one measurement point have overlapping ranges from slot_start to slot_end (doc 15 CH-14; only APPROVED lots count). It needs equality and range overlap in one index, unverified on the managed service (BL-029); (C) deferred to commit: a correcting lot is approved and the replaced lot superseded in one transaction.

**13. `correction`.** Links a superseding lot to the lot it replaces, with the reason.

| Column | Type | Basis | Note |
|---|---|---|---|
| `superseding_lot` | ref lot | D | Unique |
| `replaced_lot` | ref lot | D | Unique |
| `reason` | enum(energy, tier) | D | tier: same interval versions and unchanged energy, a higher tier (doc 15 CH-07 item 2) |
| `cause` | text | P | Short text of the restricted repertoire |
| `evidence` | rawid? | P |  |
| `log_entry` | ref log_entry | P | The lot superseded entry |

Constraints: (C) a lot is replaced at most once and replaces at most one lot; (AV) both lots have the same measurement point and period.

**14. `declaration`.** A party's signed document, by type; the row holds its hash, type, party, period and label (CH-09).

| Column | Type | Basis | Note |
|---|---|---|---|
| `id` | id | P |  |
| `document` | rawid | D |  |
| `type` | enum(claim_status, consent, commissioning_record, criteria_approval, relationship_declaration, review_opinion, holder_receipt) | D | The seven types of doc 15 section 5.4 |
| `party` | ref party | D |  |
| `period_start` | time? | D |  |
| `period_end` | time? | D |  |
| `files` | rawid[]? | P | criteria_approval: the files approved |
| `label` | enum(operator-recorded, cross-attested) | D | Derived (section 18); never inside the hashed record |
| `log_entry` | ref log_entry | P | The first declaration recorded entry |

Constraints: (C) unique (document, type); (AV) a holder's receipt is one row, with one envelope and one log entry per founder.

**15. `signature_envelope`.** Signer key, role exercised, signed digest, signature.

| Column | Type | Basis | Note |
|---|---|---|---|
| `envelope_hash` | hash | P | Unique |
| `key` | ref key_record | D |  |
| `role` | enum(platform_operator, site_owner, meter_operator, data_provider, technical_verifier, independent_auditor) | D | Section 6.4 |
| `purpose` | enum(origin, record, propose, approve, reject, key_event, manifest) | P |  |
| `payload_hash` | hash | D | The signed digest |
| `sig` | 64 bytes | D | Ed25519 signature |
| `signed_at` | time | P | A claimed time that decides nothing |

Constraints: (C) envelope_hash unique; (AV) inserted only after the signature verifies and the key is valid at the log position of the act (sections 6.3 and 19); for an origin envelope the key need only be enrolled.

**16. `key_record`.** Public key, holder party, class, validity range, anchoring account record.

| Column | Type | Basis | Note |
|---|---|---|---|
| `public_key` | 32 bytes | D | Primary key |
| `holder` | ref party | D |  |
| `device` | ref device? | P | Gateway key only |
| `class` | enum(gateway, personal, anchoring) | D | Classes KC-01, KC-03 and KC-06 of doc 11 (doc 15 CH-12) |
| `env` | enum(ENV-A, ENV-B, ENV-C) | P |  |
| `valid_from_entry` | ref log_entry | D | The key event that enrolled it |
| `valid_to_entry` | ref log_entry? | D | The key event that retired it |
| `account` | text? | D | Anchoring key only, where the ledger anchor is kept: the account it signs for |
| `account_first_ledger` | int? | D |  |
| `account_last_ledger` | int? | D | Closed by an account succession |

Constraints: (C) a key is enrolled once and never again after it is retired; (AV) at most two personal keys and one gateway key per device are valid at a log position.

**17. `log_entry`.** One hash-chained entry of the single evidence log.

| Column | Type | Basis | Note |
|---|---|---|---|
| `seq` | int | D | Primary key. From 1, without a gap |
| `type` | enum(enrolment, device_event, key_event, release, segment_receipt, hold_opened, hold_resolved, lot_approved, lot_superseded, declaration_recorded, package_built, checkpoint, restore_record, exception_record) | D | The machine names are proposals |
| `record_hash` | hash | P | Not inside the entry body |
| `record_commitment` | hash | P | The entry body holds this, not record_hash (doc 15 CH-03) |
| `envelopes` | hash[] | P | Empty for an entry no person signs |
| `body_hash` | hash | P |  |
| `entry_hash` | hash | D | Chains to the entry before it |
| `appended_at` | time | P | Clock of host 1. Not inside the hashed body; assigns the entry to a UTC day |

Constraints: (T) append-only (doc 15 section 5.4); (AV) the chain of section 19; (A) the salt is kept outside this table and outside the raw store (doc 15 CH-03).

**18. `checkpoint`.** Day, root, previous hash, second anchor record, ledger anchor record where used, status.

| Column | Type | Basis | Note |
|---|---|---|---|
| `number` | int | P | Primary key. From 1 |
| `day` | day | D | Unique |
| `first_seq` | int | P |  |
| `count` | int | P | Number of entries covered; 0 is allowed |
| `root` | hash | D | Section 20 |
| `head` | hash | P | entry_hash of the last covered entry |
| `prev` | hash | D | Section 20 |
| `checkpoint_hash` | hash | P | Unique. The subject of every anchor |
| `status` | enum(PUBLISHED, ANCHORED, UNANCHORED) | D | Covers the anchors only; the verifier derives its findings from the proofs and the records |
| `proof` | rawid? | D | Second anchor record: the proof file |
| `proof_complete_at` | time? | P | Second anchor record: clock of host 1 when the complete proof was stored |
| `ledger_tx` | text? | D | Ledger anchor record, only where the ledger anchor is kept: transaction hash |
| `ledger_seq` | int? | D | Ledger anchor record: ledger sequence |
| `ledger_passphrase` | text? | D | Network passphrase (doc 15 CH-11 item 4) |
| `ledger_hash` | hash? | D | Ledger hash |
| `ledger_close_time` | time? | D | Close time |

Constraints: (C) at most one per UTC day (doc 15 CH-11); (AV) the ranges and hashes of section 20.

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

Constraints: (AV) one envelope of purpose manifest, of the builder.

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
| created | `RECEIVED` | Ingestion stores a segment whose device signature and chain position verify, and parses it. A verified segment that conflicts with a stored sequence is stored and forms no reading (section 10) | A request whose signature fails leaves no raw object and no reading (doc 15 section 5.8) | doc 06 section 5.3, R-1 |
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
| `NORMALIZED` | `VALIDATED` | Rule run complete with no deciding QUARANTINE or REJECT finding | In ENV-C stages 2 to 5 ran under a release in force (section 12.1); otherwise the interval stays NORMALIZED | I-2 |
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
| created | `DRAFT` | propose lot computes the lot for a period | Every listed interval is the current version, VALIDATED or RECONCILED, wholly inside the period, not longer than max_coarse_s, with no OPEN hold on its span except CORRECTION_PENDING; no OPEN hold of DQ-011 on the measurement point whose regression lies before the period end; in ENV-C the release whose files the lot names is in force (section 12.1) | doc 06 section 5.3, L-1, amended by doc 15 section 5.4 |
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
| created | `OPEN` | A deciding rule finding (that of DQ-027 on a conflicting segment included), a segment received after the key event that retires its key, an imported challenge, or a newer interval version or a rejection under an approved lot. The entry hold opened is appended; no signature |  |  |
| `OPEN` | `RELEASED` | resolve hold: one founder proposes, the other co-signs; the entry hold resolved is appended when the second envelope is added. CORRECTION_PENDING is released by the approval of the correcting lot instead | Two different persons. A hold opened by a person's act is not resolved by that person alone (doc 06 section 5.2) |  |
| `OPEN` | `REJECTED` | resolve hold, as above, with status REJECTED | Two different persons |  |

**Checkpoint (status set).**

| State | Meaning | Final |
|---|---|---|
| `PUBLISHED` | Both hosts returned the same hash and it has left QWATT: feed, mirror and the line to the holder |  |
| `ANCHORED` | Every anchor the branch requires is complete inside its delay. The status covers the anchors only (section 23) | yes |
| `UNANCHORED` | A deadline passed first; a missed-anchor record names the day | yes |

| From | To | Act that causes it | Guard | Version 1 source |
|---|---|---|---|---|
| created | `PUBLISHED` | run checkpoint, after host 2 has recomputed the root from its own copy of the entry bodies and returned the same hash | A day with no run has no row; a later checkpoint covers its entries |  |
| `PUBLISHED` | `ANCHORED` | A later run stores a complete second-anchor proof before the deadline and, where the ledger anchor is kept, the ledger transaction is found valid |  |  |
| `PUBLISHED` | `UNANCHORED` | The first run that starts after the deadline finds an anchor missing or incomplete; it writes the missed-anchor record |  |  |

<!-- /gen:states -->

## 32. Interfaces and commands

The design has five interfaces (doc 15 §5.4, §5.7). The existing static pages (doc 15 §5.2) are not specified here, and the link between the hosts (section 20) is internal.

1. **Ingestion endpoint.** One operation: submit a spool segment, "authenticated by the device signature" (section 10).
2. **Status endpoint.** One operation: health and the latest checkpoint. Its body is NOT STATED (the founders, BL-049).
3. **Checkpoint feed.** One static path, `checkpoints/<day>.json` (section 20): "Daily checkpoint files. No heads list, no entry bodies" (doc 15 §5.8). Whether it stays a git repository, and the form of its mirror on host 2, are NOT STATED (the founders).
4. **Operator command-line tool.** Thirteen commands. Before any signature the tool must show the digest and the decoded fields, and each signature must need a touch of that person's hardware key; a command that needs a personal signature must fail with any other key (doc 15 CH-10; doc 16 BL-044).
5. **Offline verifier.** One command (sections 26 to 28).

In the table, "one" is the personal key of the founder who runs the command; "two" means that the other founder adds an envelope to the same record before it enters the log (section 19). No command writes the `release` entry.

<!-- gen:commands -->

| # | Command | Spelling | What it does | Personal signature | Entities written | Log entry |
|---|---|---|---|---|---|---|
| 1 | enrol | `qwatt enrol` | Enrols a party, a site, a measurement point or a device, with its documents. Run again for a party, it records a changed address or changed functions | one | `party`, `site`, `measurement_point`, `device`, `signature_envelope`, `log_entry` | enrolment |
| 2 | record device event | `qwatt device-event` | Records one of the seven device events with its occasion, observer and document | one | `device_event`, `signature_envelope`, `log_entry` | device event |
| 3 | import attachment | `qwatt import` | Stores a document or a file in the raw store and prints its raw identifier. With the option for a challenge it also opens a hold DISPUTE_OPEN on the span named | none | `raw_object`, `hold`, `log_entry` | none; hold opened for a challenge |
| 4 | list holds | `qwatt holds` | Lists holds with reason, span, rule decision and status | none | none | none |
| 5 | resolve hold | `qwatt resolve-hold` | Proposes or co-signs the resolution of a hold as RELEASED or REJECTED, with the evidence | two | `hold`, `interval_version`, `signature_envelope`, `log_entry` | hold resolved; hold opened for CORRECTION_PENDING |
| 6 | propose lot | `qwatt propose-lot` | Computes the lot of a period from the raw store, shows digest and decoded fields, and signs the lot hash | one | `lot`, `lot_slot`, `signature_envelope` | none; the proposal enters the log with the approval |
| 7 | approve lot | `qwatt approve-lot` | Recomputes the lot, then signs its approval or records its rejection with a reason. Approval of a correcting lot supersedes the replaced lot in the same transaction | one, of a person other than the proposer | `lot`, `lot_slot`, `correction`, `hold`, `signature_envelope`, `log_entry` | lot approved; lot superseded; hold resolved for CORRECTION_PENDING; none for a rejection |
| 8 | correct lot | `qwatt correct-lot` | Proposes a superseding lot for the period of an approved lot, with the reason (energy or tier) and the evidence | one | `lot`, `lot_slot`, `signature_envelope` | none; enters the log with the approval |
| 9 | record declaration | `qwatt declaration` | Records an outside party's signed document by type, party and period, or a founder's check of a holder's receipt | one | `declaration`, `raw_object`, `signature_envelope`, `log_entry` | declaration recorded |
| 10 | build package | `qwatt build-package` | Builds the confidential or the public variant up to the latest agreed checkpoint, for a period and a recipient, runs the verifier on it and signs the manifest | one | `package`, `signature_envelope`, `log_entry` | package built |
| 11 | run checkpoint | `qwatt checkpoint` | The daily run of section 20. With an option, only upgrades incomplete proofs (section 21) | none | `checkpoint`, `raw_object`, `log_entry` | checkpoint; exception record |
| 12 | record key event | `qwatt key-event` | Enrols or rotates a key (a rotation retires the old key); records a key exposure or loss, or an account succession | two | `key_record`, `signature_envelope`, `log_entry` | key event |
| 13 | record restore | `qwatt restore-record` | Records a restore (section 33) | two | `signature_envelope`, `log_entry` | restore record |

<!-- /gen:commands -->

## 33. Storage, backup and restore

The raw evidence store must be private and versioned, with a second copy and a lock of at most 90 days (engineering default 30) until counsel answers at EG-3 (doc 15 CH-06; doc 16 BL-039).

The database must be the system of record; the raw store is evidence (doc 15 CH-11, item 8). Host 2's copy of the entry bodies (section 20) is the restore source (doc 15 §5.8). After a loss, by proposal:

1. Restore the database from backup.
2. Take the entry bodies after the backup from host 2, byte for byte, up to the last it holds; take records, envelopes and the other objects from the raw store and the salts from the salt store; rebuild the rows of every table from them. No entry is appended and no salt drawn again: an entry made anew would have another hash.
3. Ingest anew, from the gateway spool, only segments that have no receipt entry.
4. Recompute the chain against every checkpoint.
5. Both founders sign the restore record with `record restore`, whatever step 4 found (section 24): `head_before` is the entry hash of the last entry host 2 held, `head_after` that of the last entry restored.

An act whose entry had not reached host 2 leaves no trace: the founders make it again. An object or salt written after the last copy of its store is lost with it, so the intervals at which the database, the raw store and the salt store are copied bound the loss: NOT STATED (the founders, BL-039). The drill, run in a log of `ENV-A` or `ENV-B`, is expected to give `head-match=yes` and `CONSISTENT_WITH_EXCEPTIONS`. The restore of a managed database with the triggers in place is untried (section 30).

Salts (section 19) must stay outside the append-only tables, so that one can be deleted.

NOT STATED: the form of the salt store, the place and retention of backups (the founders); whether the lock covers backups; retention and deletion of raw evidence (counsel, EG-3). Whether a commitment or checkpoint hash left after deletion is personal data is TO VERIFY (TV15-22).

## 34. Operations, alerts and drills

The operation must have two always-on hosts at different providers; each founder administers one by hand and deploys from a signed tag (doc 15 CH-10, CH-17). `ENV-A` and `ENV-B` must run locally and in CI, with one checkpoint a day and approvals once a week. The cadence in `ENV-C`, and whether `ENV-A` and `ENV-B` go on during the pilot, are NOT STATED (the founders).

It must have at most six alerts, each with a named owner: gateway silent; ingestion failing; checkpoint not anchored by a stated hour; second anchor missing; backup failed; capacity. Thresholds, the stated hour and the third alert's meaning without a ledger anchor are NOT STATED (the founders, BL-055). The six leave out a receipt overdue, host 2's copy behind host 1, a stopped upgrade schedule and a stale second copy of the raw store: by proposal a founder checks these by hand when recording each receipt.

The service level is the next working day; the gateway spool holds at least 30 days of reads, "so that the wait loses nothing" (doc 15 CH-17).

Recurring acts, by proposal:

|Act |Who |How often |Key |What waits on it |
|---|---|---|---|---|
|Daily run; proof upgrades |A schedule on host 1, installed by its founder by hand under an account the assistant cannot use (doc 16 BL-004) |Daily; hourly |None; the anchoring key where kept |Publication, anchors, lines to the holder |
|Agreement and line of host 2 |Its service |Daily |As above |Publication |
|Service start |Each founder, on their own host |At each restart |The anchoring key, where kept |The ledger anchor |
|Propose a lot; check by package and approve |One founder; the other |Weekly, if the cadence of `ENV-A` and `ENV-B` is kept |One personal signature; two |Lots |
|Record a receipt |Each founder |Each receipt |One personal signature each |T3, a release in force, the end of a stop, delivery findings |
|Resolve a hold; record a device event or declaration |Both; one founder |As they arise |One each; one |Quarantined intervals; tier and labels |

The drills of doc 15 CH-17 are run in logs of `ENV-A` or `ENV-B`, each for the gate doc 15 §10 names: restore with re-ingestion, and gateway outage with back-fill from the spool, EG-4; loss of a key (a personal key and its replacement in both branches; the succession part, with a case of unknown compromise time, only where the ledger anchor is kept), EG-5 (b); testnet reset with re-anchoring, only where the ledger anchor is kept, EG-4.

With one founder incapacitated "nothing is approved and anchoring stops" (doc 15 §3, AF-55). The continuity note of doc 15 CH-12 must say who may act alone, and what happens while both are away for up to the spool retention: by this text the schedule runs on, nothing is approved, resolved or recorded, and nobody answers an alert.

## 35. Tests and controls on the founders' own work

Proposed: plain JavaScript on Node.js with no compile step before `npm test`; SQL migrations generated from the entity definition file (doc 15 §5.8; section 30); the one existing public repository.

The six defects of doc 15 CH-13 must be fixed first; two touch a format: a host-clock value inside a hashed record (`QWATT:ingest/lib/normalize.js:218`) and the clamping of negative differences (`QWATT:ingest/lib/normalize.js:199`).

The tests are those of doc 15 CH-17. `npm test` on a clean clone must equal CI. Each database constraint must have one violation test. Security tests must cover the three kept interfaces: ingestion endpoint, spool signature, command-line signing.

The generator must be a committed script whose check mode runs in `npm test` and fails on a stale table, as the existing generator does (`QWATT:protocol/gen.js:5-13`; `QWATT:package.json:9`). CI must print this document's word count and fail above 30,000 (doc 16 BL-033). The script of this draft is Python, and `npm test` and CI run Node.js only: its language is decided with the build. Its check must also fail on a count other than doc 15 §5.7's (19 entities; 21 states in five sets; 14 rules; 14 entry types; 13 commands; 5 exceptions; 5 verdicts), on a name one file uses and another does not define, and on a field no table renders. It must hold no rule: today it holds the `EXCEPTIONS` line of section 24, the sentence on notifying the holder and the reason-code pattern of 12.3.

Until EG-7 every statement about tests must carry "code and tests were written by one AI-assisted process".

## 36. Anchoring inventory by branch

No effort figure is given for either branch, here or in doc 16 (doc 16 §5.6, item 7). BL-027, TV16-13 and NW-6 (doc 15 §13.1) stay open: with the signed criterion of EG-1 (b) the founders owe an inventory that lists, for each branch, every part as reused from commit `78e8e3c`, changed or new. The parts only the kept branch has are: the ledger transaction and its check (`QWATT:anchor/tx.js:121-168`), the two anchoring keys and the account, the succession kind of the key event, the five `ledger_` columns, `proofs/<day>.ledger.json`, step 12 with its two input forms, the reset drill and the succession part of the key-loss drill. Before signing, the founders decide whether the ledger path and its validity rule run on `ENV-A` and `ENV-B` where the anchor is dropped for `ENV-C`: doc 15 CH-11, item 3, builds it in both branches, and the saving of the dropped branch depends on the answer. The criterion must say that the spike does not exercise the stamping path of section 21.

## 37. Adoption, ownership and differences

**Adoption** is one act of both founders, not asked for on this draft. Its object is a signed tag with the SHA-256 of this file, of the eight definition files and of the generator, the check passing. With it they sign a record that marks as accepted, amended, refused or left open, with its decider: each section and sub-section from 3 to 35, each generated table, and each row of section 38. A refused unit is rewritten before the tag. A default of section 38 left open binds the build from adoption until its decider decides. The record states what each founder read (as doc 16 BL-001 does for the study); its effort is unsized and belongs in the record of doc 16 BL-002. Work on this draft before EG-1 is the study's, not the build's.

**Ownership.** Until adoption doc 15 owns every topic. From adoption this document owns the formats and behaviour of sections 3 to 35, and doc 15 §5.4 to §5.8 with the acceptance tests of doc 16 that restate them are superseded by reference, by a disposition line the founders add; this pass edits neither. Doc 15 keeps decisions, gates, parties and criteria. The maintained set is then five documents of about 186,000 words against the one text of 30,000 of doc 15 CH-20, and this draft replaces nothing: the founders accept that in writing or name what adoption retires.

**Differences** from an acceptance test of doc 16 or a row of doc 15 §5.4, each a decision asked of the founders at adoption:

- BL-037: a replayed segment is answered as stored, not refused (section 10, step 2); a changed serial number closes the segment and reading goes on (section 9).
- BL-038: `DUPLICATE` is a state of a reading, not of a segment; a segment after a missing range is stored; a second verified segment for a stored sequence is kept and held (section 10).
- BL-040 and the row DQ-012 of doc 15 §5.4: a wrap is told by the modulus of the profile, never by the register width (section 8).
- BL-034: no vector before the spike of BL-028 (section 6.7).
- BL-029, BL-030: each spike is extended (sections 21, 30). BL-043, BL-048: the approver's check is a package and a verifier run (section 16).
- Doc 15 CH-17 has the drills "before EG-5"; doc 15 §10 asks two of them, and the reset drill, at EG-4 (section 34).
- Keys or fixtures beside the five keys, for tests (section 4.4).

## 38. Open points

The register of what this specification leaves open, each point with an identifier; docs 17 and 18 stay the registers of the study. A proposal the text marks as such is not repeated: the adoption record answers it by its section (section 37). "Meanwhile" is a default, not a decision.

Class F: the point, like every proposal of sections 6 to 28 on a hashed or parsed object, changes what a vector fixes. The founders decide it before the vector author starts (doc 16 BL-034, BL-052), also where a later party is named: that party may reopen it at the cost of a new sealed set, and meanwhile the default is a term of its engagement. Class B: it blocks the build item named, and no format. Class C: it blocks `ENV-C` only.

|Id |Point |Meanwhile |Class |Decides |Section |
|---|---|---|---|---|---|
|SP-01 |Adoption record; ownership of topics |Doc 15 prevails |B |Founders (BL-001, BL-033) |1, 37 |
|SP-02 |Which definition files code reads, and their checkable form |None is read |F |Founders, before adoption |1, 35 |
|SP-03 |Inputs object per rule; whether the predicates of `rules.json`, printed in no table, stay outside the word count; members of the criteria file beyond its three bounds |Unwritten; outside; none |F |Founders, next draft (BL-041); adviser |1, 12, 29 |
|SP-04 |Whether buying the bench meter is an enquiry under EG-1 (a) |None |B |Founders |2 |
|SP-05 |Holder of `meter_operator` |None |C |Founders |4 |
|SP-06 |Spare personal key |None |F |Founders (TV15-12; BL-028) |4 |
|SP-07 |Keys that sign in `ENV-A` and `ENV-B`; test keys beside the five; hosts and anchors in CI |Fixture receipts |B |Founders (BL-044, BL-046) |4 |
|SP-08 |`env` of a field trial; its label; refusal of `claim_status` |None |F |Founders |4 |
|SP-09 |Signature equation; small-order points; hardware-key signing |Section 6.3 |F |Spike (BL-028; TV15-12); vectors (BL-034); EG-1 (c) |6 |
|SP-10 |`QCJ-2` against RFC 8785; what strict parsing refuses |As written; not claimed |F |Test (TV09-02); founders, next draft |6 |
|SP-11 |Device profile values; meaning of `standby_mw` |None; datasheet |C |Bench read (BL-032; TV15-06, TV15-07) |8 |
|SP-12 |Segment length; values of `clock.source` |Slot boundary; none |F |Founders, after the bench read (BL-037) |9 |
|SP-13 |Ingestion transport and answer; receipt of a segment refused at its header; whether such a segment, or one rejected by `BINDING`, keeps its sequence; an envelope of another `env`, `payload_type` or `role` |None |F |Founders, next draft (BL-038) |10 |
|SP-14 |Admission of a displaced chain; hold on spans received under an exposed key since the claimed time |None |F |Founders, adviser |10 |
|SP-15 |`slot_s` for `ENV-C` |300 s in examples |C |Founders, adviser, after the bench read |11 |
|SP-16 |Energy after a DQ-011 hold; coarse interval across a period end |None; enters no lot |F |Founders, adviser (PC-3) |11 |
|SP-17 |Parameter values and statuses; the fit of DQ-017 |Section 12.1 |C |Founders, adviser |12 |
|SP-18 |Subject of the rules that judge a reading; layout of decisions; size the builder refuses |One per reading; none |F |Founders (BL-041, BL-047) |12 |
|SP-19 |DQ-005 warning band; test without meter clock |No band; gateway's estimate |F |Founders, adviser (PC-4) |12 |
|SP-20 |DQ-010 solar function |Unchecked; records only |F |Founders (TV15-10; BL-042) |12 |
|SP-21 |DQ-015 criteria parameters; a value outside a bound; day; the hour rule of the card |`f_ppm`, `r0_ppm`; none; UTC day; dropped |C |Adviser, founders |12 |
|SP-22 |Member `engine` of `rules.json`: order of classes, reason codes without a class, run points, day run, window time, file forms, a finding on the inverter; the hold on a slot already validated |As proposed; none |F |Founders, next draft |12 |
|SP-23 |Form and occasions of the clock offset and inverter-off test; the two clock indicators; reverse register in closure |Observer's document; none |F |Founders, adviser |14 |
|SP-24 |Whether the observer's document carries values the verifier reads; "current" certificate; approval day after a missed run |Section 15 |F |Founders, adviser, reviewer |15 |
|SP-25 |Lot period length |Whole UTC days; no length |F |Founders, adviser |16 |
|SP-26 |Completeness class of a slot that fits two; order of `tier_evidence`; binding of a rejection's reason |None |F |Founders, next draft |16 |
|SP-27 |What, stronger than host 2's address, confirms a replacement key; time limit for a correcting lot |None |F |Founders, holder, adviser |16, 27 |
|SP-28 |Form of an outside party's document |As counsel confirms |C |Counsel (EG-3) |18 |
|SP-29 |How the holder knows a party's address; the reviewer's confirmation |None |F |Founders, holder, reviewer |18 |
|SP-30 |Engagement rule: counsel, installer, laboratory; an act without declaration |Tools refuse nothing |C |Founders, reviewer |18 |
|SP-31 |Keys of a successor account; key event fields by kind |None |F |Founders, next draft |19 |
|SP-32 |Transfer of the first signer's file; database role of the operator tool; authentication of the link to host 2 and protection of its copy |None |B |Founders (BL-044, BL-045) |19, 20 |
|SP-33 |`count` in the published checkpoint |Published |F |Founders, counsel (EG-3) |20 |
|SP-34 |Second-anchor mechanism, delay, hour; upgrade interval; storage-time test; block-time tolerance; fallback authority |OpenTimestamps; 48 h; hour 6; hourly |F |Founders, by the spike (BL-030; TV15-08, TV16-20); signed criterion |21 |
|SP-35 |Ledger anchor kept or dropped; data entry, memo; sequence rule; successor identifier in the feed |Both branches specified |F |Founders (criterion, EG-1 (b); EG-4); TV15-09 |22 |
|SP-36 |Validity rule, account and first ledger on `ENV-A`, `ENV-B` |Both specified |B |Founders, before the criterion (BL-027) |22, 36 |
|SP-37 |Channel to the holder; receipt interval; receipt out of cycle; silent day; counsel as holder |None; weekly; no duty |C |Founders, holder (EG-5 (b)); counsel (EG-3); TV16-15 |4, 23 |
|SP-38 |Notice of trust roots: form, command, purpose; personal-key signature of the assistant policy |None |F |Founders, holder |23 |
|SP-39 |How a user learns the holder without QWATT |Pointer in the package |C |Founders, holder (EG-5 (b)) |23 |
|SP-40 |Notice of the founder whose key is gone |Sender address alone |F |Founders, holder (EG-5 (b)); TV16-22 |23, 24 |
|SP-41 |Both personal keys unusable; continuity note; absence of both founders |None |C |Founders, holder |24, 34 |
|SP-42 |Restore: bytes under `backup`; copy intervals |None |B |Founders (BL-029, BL-039) |24, 33 |
|SP-43 |Change of format in a running log |A new log |F |Founders, holder |25 |
|SP-44 |Archive form of a package; envelopes outside the log |None; not shown complete |F |Founders |25 |
|SP-45 |Public variant of `ENV-C` before EG-7 |None |B |Founders |25 |
|SP-46 |Verifier spelling; ledger source file |None |F |Founders, next draft (BL-048; BL-031, TV15-09) |26 |
|SP-47 |Ceiling for late days under PC-6 |None |C |Adviser (criteria file), reviewer |28 |
|SP-48 |How a package vector is made; form of the hash of expected results |None |B |Founders, before BL-052; vector author |29 |
|SP-49 |Classes `related`, `outside` |The `party` entity |C |Founders, counsel |30 |
|SP-50 |Invariants the verifier re-checks, one for one |The marks of section 30 |F |Founders, next draft |30 |
|SP-51 |Status endpoint body; feed as git repository; mirror |None |B |Founders (BL-049) |32 |
|SP-52 |Retention and deletion of raw evidence; backups; lock scope; salt store |None; `salts/` |C |Counsel (EG-3); founders (BL-039) |33 |
|SP-53 |Alert thresholds; third alert without a ledger; cadence of `ENV-C`; `ENV-A` and `ENV-B` during the pilot |None |C |Founders (BL-055) |34 |
|SP-54 |Generator: language, counts, references between files, no rule inside |Python script of this draft |B |Founders (BL-033) |35 |
|SP-55 |Inventory and effort per branch |No figure |B |Founders (BL-027; TV16-13) |36 |
|SP-56 |Acceptance of doc 15 §13; the differences of section 37 |Assumed; proposed |B |Founders (TV16-03) |37 |
|SP-57 |Inputs the cards read and no column holds: `dc_nameplate_mw` (DQ-010, DQ-017), a declared outage (DQ-001), manufacturer and model read back (DQ-020), a gateway never synchronised (DQ-005) |`ac_rating_mw`; not carried; serial only; no form |F |Founders, adviser |12 |

Facts about the site, the parties, the law, the money and the public record are outside this specification (doc 15 §12.2; doc 16 §7).

