# 02 · Existing QWATT Capability Assessment

| | |
|---|---|
| Document type | Assessment of implemented work |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Not applicable: this is an assessment, not a design. Doc 14 reviews it. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

## 1. Scope, method and limits

**Scope.** What the two repositories contain at the basis commits: what is implemented, tested, operated, only documented, and reusable. This document proposes nothing. Design starts in doc 05.

**Method.**

| Step | What was done |
|---|---|
| Source reading | Code, schemas, tests, CI workflows, evidence folders, documents and the 22 root HTML pages. Important claims were re-opened at the cited line. |
| Local runs | QWATT: every test suite and `--check` script, the harness, the scale run, the batch verifier CLI and both reconciliation tools (Node v22.24.0; CI pins 24.14.1). qwatt-soroban: native and script tests, conformance cases and random sequences on model, native build and Wasm, a Wasm rebuild. |
| Scratch experiments | Fourteen ingestion experiments, a contract mutation check and a storage-lifetime probe on the SDK's test host, on unmodified code in a scratch directory. |
| Read-only network reads | 2026-12-30, testnet ledger 6,513,693: Horizon records and histories of the anchoring, relay, governance and legacy accounts; GitHub API reads of branch protection, Actions runs and logs, and repository visibility. |
| Review of this document | 2026-12-30, on a full-history scratch clone at `78e8e3c` (Node v22.24.0): the complete `npm test` chain and the anchor, relay and v3 suites; an offline seven-day replay of the simulator; a field-by-field comparison of four published batches of the seven-day run with their replayed twins (five files read from the public evidence feed); a re-read of the saved logs of the outside check. |
| Second review of this document | 2026-12-30, on the full-history clones at `78e8e3c` and `bfedf5f`: every cited line of the highest-stakes claims re-read; the history counts of §5 and §7 recounted; every number in this document recomputed. Read-only Horizon read at testnet ledger 6,517,270 (05:53 UTC): the two anchoring accounts, all anchors of the current run, the six QWATT-coded assets and the two August issuer accounts. |
| Checks added after the review in doc 14 | To act on finding AF-41 of doc 14. On 2026-12-30, on a full-history scratch clone at `78e8e3c`: (a) The complete `npm test` chain under Node v24.14.1, the version CI pins, with the dependencies of `relay` and `anchor` installed from their lock files: exit 0, no failed case (§5). (b) An offline seven-day replay of the simulator (seed 20261103, start 2026-11-10T03:00Z) and a field-by-field comparison of all 168 published batches of the seven-day run with their replayed twins; the published batches were read from the project's public evidence repository `academiaseul/qwatt-evidence` at commit `ae499a2` (§6). On 2026-12-31, one day after the study date, once the founders had allowed the study environment to reach the site: (c) A read-only comparison of the files served at `https://qwatt.org` with the files of `78e8e3c`, by plain GET requests sent one at a time (§9). Not done: the hosting record was not read and no page was rendered in a browser (TV02-01), and no counsel was consulted (TV02-11). |

Nothing outside `docs/architecture/` was changed. No transaction was signed or sent. No production system exists: every network object named here is on Stellar testnet.

**The brief's operating instructions (§3) and where this document meets them.**

| # | Instruction | Where | Result |
|---|---|---|---|
| 1 | Review the official website | §9 | Done from the repository source. On 2026-12-31 the files served by the live site were compared with that source: equal in content, one file not served (§9). No page was rendered in a browser (see Limits) |
| 2 | Inspect repository, documentation, contracts, tests and architecture | §2, §4, §5, §8 | Both repositories were available in the working environment, the private contract repository included. Repository access was not a limit of this study |
| 3 | Identify what has been implemented | §4 | 48 capability rows, one status class each |
| 4 | Identify what has been tested versus merely documented | §4, §5, §6 | Status class, input type and test evidence per row; drills done versus described |
| 5 | Identify reusable components | §11 | 20 components with a verdict |
| 6 | Identify architectural weaknesses and technical debt | §12 | 16 ranked items |
| 7 | Do not unnecessarily rebuild existing functionality | §11 | 15 of 20 components are kept, 13 of them with changes |
| 8 | Do not modify production systems or deploy contracts without authorization | This section | Nothing was modified, signed, sent or deployed |

The classification rule of the brief is applied in §4 and §10. A passing test on simulated input, a document, or a successful testnet transaction is not treated as production readiness anywhere in this document.

**Limits.**

- The live website could not be opened from the study environment on the study date. The site was reviewed from its source in the repository (root static pages, commit `78e8e3c`). On 2026-12-31 the files served at `https://qwatt.org` were compared with that commit and were equal in content, and one expected file was not served (§9). Which commit the hosting service built from is TO VERIFY (founders, from the hosting deployment record). No page was rendered in a browser.
- No host was inspected. Who operates which machine and holds which key comes from the project's documents: "the chain shows which key signed, not which person or which program" (`QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:9`).
- The contract repository `qwatt-soroban` is private on GitHub. It was read in the working environment; a member of the public cannot repeat the checks of §5 and §8 that need its source.
- Tests were re-run, not audited line by line. A passing suite shows that code meets the project's own expectations on the stated input.
- The audit notes were taken on a shallow clone (215 commits). The history counts in §5 and §7 use the full history (508 commits). The complete `npm test` chain exits 0 on a full-history clone under Node v22.24.0, once the relay dependencies are installed (§5). A check added after the review in doc 14 ran it end to end under the Node version that CI pins, 24.14.1: exit 0 (§5).
- External facts carry a key of the study's source register (doc 19), for example [R7:D4]. Unless marked "(snippet-level, TO VERIFY)", the cited source was fetched and read for the study. Stellar documentation was read from its source repository, because the rendered site could not be opened.
- This document was drafted with an AI assistant of the same family that the commit history names as author or co-author of most of the code (§7). It is a desk review, not an independent audit, and gives no assurance.

## 2. What QWATT is today

| Repository | Content | Size |
|---|---|---|
| `QWATT` (public, MIT licence) | Static site of 22 pages and a Node.js pipeline in eight directories | 157 code files, 44,462 lines; 508 commits since 2026-08-22 |
| `qwatt-soroban` (private on 2026-12-30) | One Soroban contract, `qwatt-issuance`, a BigInt reference model, statement tooling, setup and operation scripts | 64 commits since 2026-11-13 |

**The pipeline end to end.** A meter adapter receives power samples. The interval builder turns the samples of two meters into one 5-minute record in integer milliwatt-hours. Door checks and four gates (G0 plausibility, G1 nameplate, G2 solar elevation, G3 meter agreement) accept or refuse each interval. Counted energy is the smaller of the two meters, or the single meter where a profile allows one (`QWATT:assets/qwatt-gates.js:202`; `QWATT:protocol/evidence.js:151-155`). Every hour, twelve judged intervals close into a batch that carries the previous batch's hash and a cumulative total. The proposer host publishes the batch and signs an anchoring transaction without sending it. The verifier host reads only the public feed, re-derives the batch, rebuilds the transaction and co-signs when it is byte-identical. A relay with two keys on the same two hosts copies each anchored total into the contract (`accrue`). The key registered as a site's `responsible` can then consume a contiguous range of watt-hours once, bound to a statement hash (`retire`).

```mermaid
flowchart TD
  subgraph PH["Proposer host: VPS operated by one founder"]
    SRC["Source of samples<br/>simulator or file, no physical meter"]
    ADP["Meter adapter<br/>Modbus TCP, HTTP or CSV"]
    IB["Interval builder<br/>5 minutes, UTC, integer mWh"]
    GATE["Door checks and gates G0 to G3"]
    BAT["Batch assembler<br/>12 intervals, hash chain"]
    PUB["Publisher"]
    PROP["Proposer<br/>signs, never submits"]
    RP["Relay proposer"]
  end
  subgraph GH["Public GitHub repositories"]
    FEED[("Evidence feed")]
    VLOG[("Verifier log and event archive")]
  end
  subgraph VH["Verifier host: the other founder's own computer"]
    VER["Verifier<br/>re-derives, rebuilds, co-signs"]
    RV["Relay verifier"]
    ARC["Event archiver"]
  end
  subgraph NET["Stellar testnet"]
    ANC["Anchoring account<br/>2 of 3 keys"]
    RLY["Relay account<br/>2 of 2 keys"]
    CON["Contract qwatt-issuance<br/>accrue and retire"]
  end
  subgraph CHK["Public checks"]
    REC["Reconciliation pages and CLI"]
    VPG["Batch and statement check pages"]
  end
  STM["Statement page<br/>wallet of the responsible key"]
  SRC --> ADP --> IB --> GATE --> BAT --> PUB --> FEED
  BAT --> PROP --> FEED
  FEED --> VER --> ANC
  VER --> VLOG
  ANC --> RP --> FEED
  FEED --> RV --> RLY --> CON
  STM --> CON
  CON --> ARC --> VLOG
  FEED --> REC
  ANC --> REC
  VLOG --> REC
  FEED --> VPG
  CON --> VPG
```

The two founders operate every box in the diagram except the testnet and GitHub.

## 3. Data provenance

**No physical meter has ever been read by QWATT. Every interval that was batched, anchored or accrued came from a simulator, a typed file or one public historical dataset.**

| Source | Where it was used | Evidence |
|---|---|---|
| Deterministic simulator (`node_id` `live-sim`) | Both real-time runs, all rehearsals, the harness | `QWATT:live/run.js:62-63`; `QWATT:live/simulator.js:1-16`; `QWATT:ingest/harness.js:51-53` |
| Files typed by the team | Two contract sites accrued without anchoring: 412,000 Wh and 5,000 Wh | `QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:54-61`; `QWATT:assets/qwatt-reconcile3.js:19-22` |
| Public historical dataset: NREL PVDAQ system 4902, Gaithersburg MD, 270.7 kWp, September 2017, CC BY 4.0 | One offline scale run. Never anchored | `QWATT:datasets/README.md:5-10`, `:31-46` |
| Physical meter | None | `QWATT:ingest/README.md:197`; `QWATT:ingest/capture-evidence.js:63-64`; `QWATT:ingest/adapters/modbus.js:94-98` |

Consequences:

- The project's own ladder places it at A0 (`QWATT:docs/VERIFICATION-MODEL.md:193`), which is tier T0 Synthetic in this study (§13). All three sites registered in the contract are simulated (`QWATT:evidence/testnet/reconcile-v3/config.json`).
- The simulator is seeded, so each run's energy total is known before it starts. The real-time runs demonstrate liveness and signing, not measurement.
- The instrument path prepared for a first physical reading is tier T1 at best. Both shipped register maps make the gateway integrate polled power instead of reading the meter's energy register (`QWATT:ingest/maps/pzem-017.json:19-22`; `QWATT:ingest/maps/epever-tracer.json:20`). The bench meter's manual, whose hash the repository records (`QWATT:ingest/README.md:201`), states 1 % accuracy, cites no metering standard or accuracy class, and documents an energy-reset command that needs no password [R5:F3]. No register has been read from a device (`QWATT:ingest/README.md:197`).
- The bench that the simulator imitates is a 150 Wp, 12 V installation with two DC instruments, a shunt meter and a charge controller (`QWATT:protocol/gates.spec.json:48-49`; `QWATT:docs/VERIFICATION-MODEL.md:48-52`). It has no inverter and no grid connection. A first physical reading on it would be DC energy at a charge controller, measured by two instruments in the same DC circuit. It would not be AC generation at an inverter output or at a point of connection, which are the measurement points of the hierarchy in doc 06.
- The planned home pilot is a 4.4 kWp array with a 9.6 kWh battery behind a 5 kW hybrid inverter, configured not to export (`QWATT:piloto.html:69`, `:227`, `:310`). Its two sources would be the inverter's own Modbus registers and a current-transformer meter on generation, battery and consumption (`QWATT:piloto.html:234-239`). The page states no accuracy class, calibration or seal for either. As described, that is tier T1. The existing interval record cannot represent this site: it has no measurement point, direction, battery or consumption field (§10.1, §12).
- The dataset run is the only contact with real instruments. The gates refused 1,992 of 8,640 intervals (23 %), 1,942 of them on an AC/DC efficiency floor set for a different inverter size; 20 because the AC meter read more than the DC instrument, and 13 as generation at night (`QWATT:datasets/README.md:33-45`). On real instruments, then, a threshold that was not tuned for the site discards about a quarter of the intervals, and the only outcome available is refusal. The converter writes 923 negative values as zero (`QWATT:datasets/pvdaq-4902-2017-09/provenance.json:28`) and applies a fixed UTC−5 offset that the team inferred from the data, not from the dataset's documentation (`QWATT:batch/datasets/pvdaq.js:20-23`).

## 4. Capability inventory

One status class per row:

- `Implemented and tested`: an automated suite, re-run in this study, executes the code. The Input column says on what input.
- `Implemented but not independently verified`: it exists and was used, but the evidence is the project's own record, or no automated test executes it.
- `Partially implemented`: a named part is missing.
- `Proposed`: text or plan only.
- `To verify`: the repositories cannot settle it.
- `Requires external integration`, `Requires independent accreditation` and `Requires regulatory or registry authorization` describe things that do not exist in the repositories and that QWATT cannot complete alone. No inventory row carries them. They appear in the layer table of §10.

No row has been checked by a party outside the project, and none is production-ready: every input is simulated or historical and every network action is on testnet. `Implemented and tested` therefore means "tested by the project's own suites on the stated input", nothing more.

Input codes: SIM simulator or synthetic samples · VEC hand-written vectors · FAKE in-repository fakes of outside services · PUB public historical dataset · TESTNET Stellar testnet with simulated data. Numbers in brackets are case counts. Row IDs `EX-nn` are local to this document; doc 16 is to map them to its `CAP-nn` series.

| ID | Capability | Status | Evidence | Input | Remark |
|---|---|---|---|---|---|
| | **Ingestion** | | | | |
| EX-01 | Interval schema v1.1.0: closed, integer mWh, one 5-minute record for a pair of meters | Implemented and tested | `QWATT:protocol/interval.schema.json:4`; `QWATT:protocol/conformance.test.js` (40) | VEC | One aggregate shape, not a per-device reading. |
| EX-02 | Interval builder: UTC grid, integration of polled power, one rounding at close | Implemented and tested | `QWATT:ingest/lib/normalize.js:187-228`; `QWATT:ingest/ingest.test.js` (43) | SIM | Energy is a trapezoidal integral of polled power in floating point, with nothing booked across a gap longer than three sample periods (`QWATT:ingest/lib/normalize.js:17-20`, `:83`). The result depends on the polling period and is not a reading of a meter's energy register. Clamps negative values and negative counter deltas to zero without a flag (`QWATT:ingest/lib/normalize.js:196-203`). Stamps a host-clock value into the hashed record (§6). |
| EX-47 | Counter mode: interval energy as the difference of the meter's own cumulative register | Partially implemented | `QWATT:ingest/lib/normalize.js:199`; `QWATT:ingest/ingest.test.js:123-134` (1) | VEC | "No shipped register map uses counter mode" (`QWATT:ingest/README.md:90`). No reset or rollover detection and no register width. The first interval after a start counts zero. After a dropout, the energy counted by the meter during the dropout is booked in the interval where the meter returns (`QWATT:ingest/README.md:88-90`). Register values are not emitted. |
| EX-03 | Adapters: Modbus TCP, HTTP push, CSV replay | Implemented and tested | `QWATT:ingest/adapters/modbus.js:37-90`; `QWATT:ingest/adapters/http.js:50-61`; `QWATT:ingest/adapters/csv.js:51-56` | SIM, PUB | Modbus sample time is the gateway clock (`QWATT:ingest/adapters/modbus.js:180`). HTTP has no authentication, TLS, signature or idempotency key. CSV reads a timestamp without offset in the host time zone. |
| EX-04 | Modbus RTU adapter | Partially implemented | `QWATT:ingest/adapters/modbus.js:94-108` | none | Needs an undeclared dependency. Never run against a device. |
| EX-05 | Cross-adapter equivalence harness | Implemented and tested | Study run: 24 of 24 accepted, byte-identical across the three adapters | SIM | Adapters agree with each other, not with a device. |
| EX-06 | Public dataset converter, input of the scale run | Implemented but not independently verified | `QWATT:batch/datasets/pvdaq.js:103-107`; the scale run on the committed dataset was reproduced | PUB | No test executes the converter. One system, one month. |
| EX-07 | Simulator, fault schedule, expected-refusal list | Implemented and tested | `QWATT:live/schedule.js:30-37`; `QWATT:live/live.test.js` (34) | SIM | The only "meter" used in any run. |
| | **Validation** | | | | |
| EX-08 | Gate engine v1.2.0: G0 to G3, spec 1.0.0, two profiles | Implemented and tested | `QWATT:assets/qwatt-gates.js:102-202`; `QWATT:protocol/gates.spec.json:47-82`; 31 pinned cases | VEC, SIM, PUB | Thresholds are profile constants at one coordinate pair, never tuned on a site. One JavaScript implementation: the "Python gateway" the specification names is not in the repository (`QWATT:protocol/gates.spec.json:4`, `:29`). Verdicts use floating-point Wh with a relative tolerance of 1e-9 (`QWATT:assets/qwatt-gates.js:149`; `QWATT:protocol/gates.spec.json:8`); counted energy is computed separately in integer mWh. The engine alone accepts a record that fails the schema (pinned case `bench-unknown-field`, `QWATT:protocol/conformance/cases.json:171-175`), so every entry point must pass the door first. G3 has two modes: two instruments on the same quantity within 5 %, or an AC/DC ratio between 0.88 and 1.0; the `rooftop` profile accepts a single meter (`QWATT:protocol/gates.spec.json:58`, `:76`). G3 compares two instruments in one circuit, so it does not detect a source that feeds both. |
| EX-09 | Door checks at batch assembly; reason-code registry | Implemented and tested | `QWATT:batch/assemble.js:136-180`; `QWATT:batch/batch.test.js` (46) | SIM | Identity is the time slot. `seq` is never compared. |
| EX-10 | Phase-2 gates: sun witness, ramp and variance, chain and clock, node integrity | Partially implemented | `QWATT:protocol/gates.spec.json:116-143`; `QWATT:mining-rig/validators.js:167-260` (24 tests) | SIM (random) | Only for an older float-Wh record: "the active engine runs G0–G3 only" (`QWATT:docs/ARCHITECTURE-FREEZE-v2.md:26`). |
| EX-11 | Recomputing interval energy from published raw samples | Partially implemented | `QWATT:live/rederive.js:7-8`, `:24` | SIM | "It runs on no host and nothing in the pipeline imports it." |
| | **Batching and hashing** | | | | |
| EX-12 | Hourly batch: twelve judged intervals, `prev_hash` chain, cumulative mWh | Implemented and tested | `QWATT:protocol/batch.schema.json:8`; `QWATT:batch/assemble.js:217-269`; scale run: 720 batches | SIM, PUB | Chain validity also depends on the verifier's refusal log (`QWATT:batch/verify.js:213-217`). |
| EX-13 | Canonical JSON and SHA-256 batch hash | Implemented and tested | `QWATT:protocol/evidence.js:31-54`, `:137-140` | VEC | Four canonicalisers exist on the batch path; three are permissive copies (`QWATT:ingest/lib/normalize.js:239-244`). Counting also the statement canonicalisers, the reconciliation copy and the generated browser bundles, doc 09 §2.3 (EL-03) lists seven hand-written definitions in the two repositories and two generated bundles; "four" in this study means the batch path. |
| EX-14 | Merkle roots over intervals and raw samples | Implemented and tested | `QWATT:protocol/evidence.js:65-81`, `:101-109` | SIM | No domain separation and no inclusion-proof function. Statements use a different tree rule. |
| EX-15 | Batch verifier `verifyBatch` (21 failure codes) and CLI | Implemented and tested | `QWATT:batch/verify.js:179-302`; study run on a sample feed: OK | SIM | — |
| | **Anchoring and multi-party authorization** | | | | |
| EX-16 | Deterministic anchoring transaction, formats v1 and v2 | Implemented and tested | `QWATT:anchor/tx.js:86-102`; `QWATT:anchor/tx.test.js` (13); 168 and 141 testnet anchors | FAKE, TESTNET | Format in §8. A configuration without `anchor_format` builds v1, the format with the marker payment (`QWATT:anchor/tx.js:57`). |
| EX-17 | Proposer and verifier services; rebuild and compare before co-signing | Implemented and tested | `QWATT:anchor/tx.js:121-168`; `QWATT:anchor/recovery.test.js` (46) | FAKE, TESTNET | Both operators are founders and run the same `verifyBatch` code. A verifier refusal is final: the batch's energy stays out of the total, also when the cause was a feed file that could not be read (`QWATT:anchor/recovery.test.js:903`). No correction path exists. |
| EX-18 | Account policy: three weight-1 signers, thresholds 2/2/3, master weight 0 | Implemented and tested | `QWATT:anchor/tests-abcd.test.js` (53); configuration confirmed by the study's Horizon read (§8) | FAKE, TESTNET | Who holds the third key cannot be verified. |
| EX-19 | Signing through stellar-cli identities; Node never reads a secret | Implemented and tested | `QWATT:anchor/signer.js:94-99`; `QWATT:anchor/keys.test.js` (18) | FAKE | Identity files are plain text on the host (`QWATT:docs/RUNBOOK.md:49-50`). |
| EX-20 | Stand-in path: proposer plus third key | Implemented and tested | `QWATT:anchor/recovery.test.js:1128-1172`; one testnet transaction on a throwaway account (`QWATT:docs/I2-DELIVERABLE-1-EVIDENCE.md:111`) | FAKE, TESTNET | Never used in a counted run. |
| EX-21 | Refusal to operate on the public network | Implemented and tested | `QWATT:anchor/signer.js:97`; `QWATT:relay/config.js:20`; `QWATT:archive/events.js:46` | FAKE | Supports ADR-022. |
| | **Relay and contract** | | | | |
| EX-22 | Relay: reads anchors, builds `accrue`, two-key co-signature | Implemented and tested | `QWATT:relay/accrual.js:100-223`; suites (26 and 20); 143 successful testnet transactions | FAKE, TESTNET | Its verifier does not re-verify batch content. The fee has no margin (`QWATT:relay/services.js:102-104`). |
| EX-23 | Contract `qwatt-issuance` and BigInt reference model | Implemented and tested | `soroban:contracts/qwatt-issuance/src/lib.rs:236-482`; 62 cases, model = native = Wasm; 1,000 random sequences | VEC, TESTNET | Not audited. One team wrote model, cases and contract. The contract tests mock authorization, so the 2-of-3 and 2-of-2 rules are evidenced only by the recorded network runs. The suite is pinned to `soroban-sdk` 29.0.1 (`soroban:Cargo.toml:6`); testnet runs protocol 30 [R7:D1]. |
| EX-24 | Contract setup scripts; the setup of 19 Dec | Implemented and tested | `soroban:scripts/ceremony.test.mjs` (11); `soroban:evidence/testnet/ceremony-2026-12-19/README.md:14-29` | FAKE, TESTNET | One testnet run; final check 11 PASS. |
| EX-25 | Contract state lifetime management | Partially implemented | `soroban:contracts/qwatt-issuance/src/lib.rs:160-168` | none | Extended on writes only, to 30 days. No keeper or restore tooling. |
| EX-26 | Event archive with SHA-256 manifests and ledger-continuity check | Implemented and tested | `QWATT:archive/events.test.js` (11); study check: PASS, 4 runs, 91 transactions | FAKE, TESTNET | Made by the same operators. |
| | **Statements** | | | | |
| EX-27 | Statement format v1: canonical JSON, tagged hash, salted row commitments, money keys refused | Implemented and tested | `soroban:statements/statements.mjs:59-66`, `:98-104`; `QWATT:protocol/statements.test.js` (14) | VEC | No reference to batches, production period or evidence tier. |
| EX-28 | Page that records a statement with a wallet-signed transaction | Implemented but not independently verified | `QWATT:assets/pages/constancia.js:193`; two testnet statements (`QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:54-61`) | TESTNET | No test executes the page script. |
| EX-29 | Page that checks a statement; SDK-free contract reader | Implemented and tested | `QWATT:ops/comprobar.test.js` (17); `QWATT:protocol/soroban-lite.test.js` (12) | VEC, FAKE | Engine tested; page script only text-scanned. |
| | **Reconciliation and public verification** | | | | |
| EX-30 | Reconciliation v1: feed against anchors; RECONCILED, PENDING or BROKEN | Implemented and tested | `QWATT:batch/reconcile.test.js` (47); study runs: 168 of 168 and 141 of 141 | FAKE, TESTNET | The simulated-input label is a pass condition (`QWATT:assets/qwatt-reconcile.js:380-382`). |
| EX-31 | Reconciliation v3: contract events against anchors, twelve checks | Implemented and tested | `QWATT:assets/qwatt-reconcile3.js:8-30`; `QWATT:ops/reconcile-v3.test.js` (28); study run: RECONCILED | FAKE, TESTNET | Reads neither live contract state nor the governance account (`QWATT:docs/RECONCILE-V3.md:209-211`). |
| EX-32 | In-browser re-derivation of a batch | Implemented but not independently verified | `QWATT:verificacion.html:352-355`; engine build tested in Node (`QWATT:ops/protocol-browser.test.js`, 29) | SIM | No test runs the page. Walks back 24 batches only (`QWATT:assets/qwatt-feed.js:35`). |
| EX-33 | Twelve refusal demonstrations, RF01 to RF12 | Implemented and tested | `QWATT:ops/refusals.test.js` (13); `QWATT:docs/REFUSALS.md:3-5`, `:144` | FAKE, TESTNET | "one run on testnet, made by the team with its own script" |
| | **Operations and recovery** | | | | |
| EX-34 | Host packages and service units | Implemented and tested | `QWATT:ops/host-package.test.js` (22); CI job on a clean VM | FAKE | The verifier role runs on a personal computer. |
| EX-35 | Publication of evidence to two GitHub repositories | Implemented and tested | `QWATT:ops/publish-feed.test.js` (26) | FAKE | "Called a public history, not 'append-only'" (`QWATT:docs/ARCHITECTURE-FREEZE-v3.md:163`). |
| EX-36 | Watchdog and check from outside both hosts | Implemented and tested | `QWATT:ops/watch.js:37-48`; suites (20 and 12) | FAKE | The watchdog runs on the verifier host. The outside job passes when unconfigured (`QWATT:ops/outside-check.js:130`) and, outside the window of the run it is pointed at, counts only unreadable sources (`QWATT:ops/outside-check.js:22-23`). |
| EX-37 | Alerting during the current run | To verify | `QWATT:docs/DRILLS.md:44`; Actions run list and log read on 2026-12-30 | none | The outside check was still pointed at the 18 Dec drill and passed during the 27 Dec outage (§6). Its outside scheduler stopped on 18 Nov. Whether the watchdog alerted on 26 to 28 Dec is not recorded. |
| EX-38 | Service recovery after restart | Implemented and tested | `QWATT:anchor/recovery.test.js` (46) | FAKE | Kill test K6 not done (§6). |
| EX-39 | Host rebuild, testnet reset, signer rotation | Proposed | `QWATT:docs/RUNBOOK.md:449-513` | none | Text for the first two. Nothing for rotation. |
| EX-48 | Transaction archive of an anchoring account: envelopes, results and a SHA-256 manifest, kept to re-check a run after a testnet reset | Implemented but not independently verified | `QWATT:ops/archive-run.js:3-15`; `QWATT:evidence/archive/instaward1-run/manifest.json:5`; study check: 171 transactions, every hash recomputed, the same set on Horizon | TESTNET | No automated test and no offline check of the archived signatures. No archive of the 14-day run's account is committed yet. Transaction metadata is not kept (`QWATT:ops/archive-run.js:11-12`). |
| | **Key management** | | | | |
| EX-40 | Key register, custody rules, paper-backup drill | Implemented but not independently verified | `QWATT:docs/KEY-MANAGEMENT.md:23-26`, `:81-110` | TESTNET | The table was not updated for the December keys. Their backup tests are "not recorded here". |
| EX-41 | Handling of a lost or exposed key | Partially implemented | `QWATT:docs/KEY-MANAGEMENT.md:88`; `QWATT:docs/THIRD-SIGNER.md:65-66` | none | The exposed key is still a signer of the first account. |
| | **Documentation and governance** | | | | |
| EX-42 | Architecture freezes v1 to v3; contract rules (20) and threat list T1 to T19 | Implemented but not independently verified | `QWATT:docs/ARCHITECTURE-FREEZE-v3.md:3`; `soroban:docs/TOKEN-POLICY.md:28-85`; `soroban:docs/THREAT-MODEL.md:36-54` | none | Self-review. CI and the site linter cite a design document, `DESIGN.md`, that is absent (`QWATT:.github/workflows/conformance.yml:20`; `QWATT:ops/site.test.js:21`). |
| EX-43 | Approval records A-1 to A-3 | Implemented but not independently verified | `soroban:docs/APPROVALS.md:8-12`, `:55-58`, `:111` | none | No signature on the approved text (§7). |
| EX-44 | Site claim linter | Implemented and tested | `QWATT:ops/site.test.js:330-383`; CI: 0 failures | Site source | Deployed files only. Lexical. |
| EX-45 | Continuous integration in both repositories | Implemented but not independently verified | Runs #392 and #46, both green | none | Advisory: `main` is not protected (§5). |
| EX-46 | Review by a party outside the project | Proposed | `QWATT:instaward-2.html:148` | none | One person, three proofs, 4 to 12 Jan 2027. Not a security audit. |

## 5. Test evidence

CI reference runs on `main`: QWATT `conformance` run #392 at `78e8e3c` (2026-12-29); qwatt-soroban run #46 at `bfedf5f` (2026-12-28).

| Suite group and coverage | Cases | Input | This study | CI |
|---|---|---|---|---|
| Protocol conformance: schema, gate engine, bindings | 40 | VEC | Pass | Pass |
| Legacy validators V1 to V7 | 24 | SIM (random) | Pass | Pass |
| Ingestion: adapters, builder, ordering; harness run | 43 | SIM, vendor frame bytes | Pass | Pass |
| Batching: hash chain, tamper cases, restart | 46 | SIM | Pass | Pass |
| Scale run: 8,640 intervals to 720 batches, second run identical | 1 run | PUB | Reproduced | Pass |
| Reconciliation v1 | 47 | FAKE | Pass | Pass |
| Live-run engine: accelerated run, faults refused | 34 | SIM | Pass | Pass |
| Anchoring: transaction, recovery, tests A to D, keys | 130 | FAKE | Pass | Pass |
| Relay and event archive | 57 | FAKE | Pass | Pass |
| Reconciliation v3, refusals, contract record | 52 | FAKE | Pass | Pass; `contract-record` (11) is not in CI |
| Operations: watchdog, outside check, publisher, write-up, key policy, host package | 119 | FAKE | Pass | Pass |
| Site: analytics, live helper, evidence formats, browser build; rule linter | 84 plus 20 rule groups | Site source | Pass on a full-history clone: 0 rule failures. On a shallow clone the linter reports 20 `R-STATUS` findings by design (`QWATT:ops/site.test.js:1064`) | Pass (full history) |
| Statements and contract reader | 43 | VEC, FAKE | Pass | Pass |
| **QWATT total** | **719 in 29 files**; the thirtieth tracked test file, the site linter, reports rule groups, not cases | | 0 failed cases. The complete `npm test` chain exits 0 on a full-history clone with the relay dependencies installed (Node v22.24.0, and again under Node v24.14.1, the version CI pins) | Same counts; CI runs the suites step by step and never calls `npm test` |
| Contract conformance: 62 cases, 214 steps; 1,000 random sequences | Model, native, Wasm | VEC, seeded random | Identical | Identical |
| Contract native tests | 11 | VEC, random | Pass | Pass |
| Contract script tests | 55 | FAKE | Pass on re-run; one first-run failure caused by the study environment | 53 pass, 2 skipped |
| Contract mutation check | 10 mutants | VEC | Caught: cases 10, differential 10, property tests alone 4 | Not in CI |
| Contract local network: spike, refusals, rehearsal | 11, 12 and 65 checks | Local network | Not re-run | Pass |

**What the tests show.** The pipeline is deterministic and reproducible on its inputs. Tampering with a batch, a chain link, a pending transaction or an archive file is refused in the cases written. Three implementations of the contract logic agree on every fixture.

**What they do not show.** Nothing about measurement accuracy or about gate behaviour on a real site. Nothing about behaviour in a real browser, about an adversary outside the faults the team wrote, or about recovery on real hosts. They do not show independence: one process wrote the code, the fakes, the vectors and the tests.

**Weaknesses of the test architecture.**

| # | Weakness | Evidence |
|---|---|---|
| 1 | Single authoring process for code and tests | §7. Of the 129 non-merge commits that touch a test file, 81 change non-test JavaScript in the same commit (study count over the full history). |
| 2 | In-house fakes and vectors | `QWATT:anchor/fake-horizon.js`, fake RPC, fake stellar-cli. Few outside oracles: SHA-256 vectors, Modbus CRC, vendor frames, the Stellar SDK. |
| 3 | No coverage or mutation tooling in QWATT; hand-rolled runners without timeouts | A document cites "11 of 11 code mutants caught" with no committed script (`QWATT:docs/RECONCILE-V3.md:189`). |
| 4 | No real-browser test | No browser automation. A defect of 13 Dec in the browser engine was hidden by synthetic fixtures (`QWATT:docs/RECONCILE-V3.md:121-125`). |
| 5 | Files never executed by a test | 26 files are referenced by no test and 11 more are only named or text-scanned. |
| 6 | `main` is not protected; CI is advisory and differs from `npm test` | GitHub API: `branches/main` reports `"protected": false` in both repositories; the protection endpoint of the private one answered 403. Of 26 merged pull requests sampled, 6 have a review record. Root `npm test` omits the anchor, relay and v3 suites (`QWATT:package.json:9`). |
| 7 | `npm test` does not run on a clean clone | Without the relay dependencies, `ops/comprobar.test.js` and `ops/contract-record.test.js` exit 1 (review run). The README says `npm test` needs "no install" (`QWATT:README.md:64`); the check page says the same (`QWATT:verificacion.html:207`). |
| 8 | Timing-dependent tests | CI run #383 on `main` (27 Dec) failed on an ingestion test that uses the wall clock and a 2.5 s simulated outage (`QWATT:ingest/ingest.test.js:716`). The other 39 of the last 40 push runs passed. |
| 9 | Cross-repository checks and real services are outside CI | The comparison of protocol names with the contract source is skipped when the contract repository is not checked out beside this one (`QWATT:ops/reconcile-v3.test.js:95-100`). No test calls a real Horizon, RPC, stellar-cli or GitHub remote, so the fakes are never compared with the services they stand for. |
| 10 | Contract tests mock authorization and run one SDK major behind the network | `soroban:Cargo.toml:6` pins `soroban-sdk` 29.0.1; testnet runs protocol 30 [R7:D1]. The multi-signature rules are classic-account settings that no contract test exercises; the evidence for them is the recorded setup check of 19 Dec and the refusals run (EX-24, EX-33). |
| 11 | Real-instrument evidence is one system and one month | The scale run (EX-06). The refusal cases seen in the suites use synthetic input (inference from the test names and the case file). Solar elevation is checked only against a second in-house copy of the same algorithm (`QWATT:protocol/conformance.test.js:101`). |

## 6. Operations record

| Run | Window (UTC) | Result | Evidence |
|---|---|---|---|
| Seven-day run, Instaward #1, account `GDSE…4MDC` | 10 Nov 03:00 to 17 Nov 03:00, 2026 | 168 batches, 168 anchors, each signed by proposer and verifier. 4,494,421 mWh, simulated. 30 intervals refused, all listed before the run. RECONCILED. No outage recorded. | `QWATT:WRITEUP.md:9-14`, `:33-50`; study re-run of reconciliation v1 |
| 14-day run, Instaward #2, account `GCPZ…GVSX` | 24 Dec 2026 03:00 to 7 Jan 2027 03:00 (planned) | In progress. At the read (30 Dec, about 00:55 UTC) 141 of the 336 hourly batches had closed: 141 anchors, `QW#0` to `QW#140`, contiguous, each signed by proposer and verifier. 4,882,321 mWh, simulated. None missed, seven late. | Horizon read; `QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:97-113` |

A second read of the current run's account on 30 Dec at 05:53 UTC (ledger 6,517,270) found 146 anchors, `QW#0` to `QW#145`, contiguous, each with two signatures, and the same seven late anchors: batches 75 to 78 on 27 Dec, and 109, 110 and 113 on 28 Dec. The total was unchanged at 4,882,321 mWh, which fits night hours at the simulated site.

Study checks on the seven-day run: Horizon returns the same 171 transactions as the committed archive, and the on-chain total equals an offline replay of the simulator. The replay does not reproduce the batch hashes (0 of 168). The review of this document compared four published batches (sequences 0, 1, 100 and 167) with their replayed twins, field by field. Energy, cumulative totals and the root over the raw samples are equal. Only `clock_skew_s` differs (published values from −6 to 3 seconds; replayed values 0, except −10 in the run's last interval), and with it the interval root, the batch hash and the next batch's `prev_hash`. The cause is in the record format: every interval carries the gateway's receive delay inside the hashed record (`QWATT:ingest/lib/normalize.js:218`), and a real-time run takes it from the host clock (`QWATT:live/run.js:111-113`). Consequence: the hashes of a real-time run can be checked against the published feed but cannot be regenerated from the seed or from the raw samples alone. A check added after the review in doc 14 compared all 168 batches: 44,562 values in 168 batch files that hold 1,986 intervals. In no interval does a field other than `clock_skew_s` differ. The three values derived from it differ in every batch: the interval root, the batch hash and, from the second batch on, `prev_hash`. Published `clock_skew_s` is 0 to 3 seconds in 1,983 intervals, 301 seconds in two (the 15:00 interval of 12 November and the 17:00 interval of 15 November, each the interval before a disconnected-meter fault window; the replay gives 300) and −6 seconds in the last interval of the run (the replay gives −10). The replayed cumulative total equals the published one, 4,494,421 mWh.

**The 27 December outage against rule OD-8.** The project's rule: an anchoring outage whose backlog drains in order within 2 hours keeps a run continuous; "Either outage for longer than 2 hours breaks the run" (`QWATT:docs/ARCHITECTURE-FREEZE-v3.md:595-608`). On 27 Dec batch 75 closed at 07:00:00 and was anchored at 10:37:15; batch 78 was anchored at 10:42:45. By the write-up tool's measure, from the close of batch 75 to the anchor of batch 78, the outage lasted 3 h 42 min 45 s; the study's Horizon read gives the same times. The account shows no anchor for 4 h 34 min 40 s, from 06:02:35 to 10:37:15. Rule OD-8 does not say from which instant an outage is measured; both measures exceed 2 hours. The reported cause: the verifier computer lost its internet connection (`QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:107`). Intervals were still judged and the four waiting batches were anchored in order. Its own conclusion: "This run cannot be described as 14 consecutive days without an outage of more than 2 hours" (`QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:110`).

Two tools disagree about this run. `live/audit.js` reports 0 gaps and `"continuous": true`, because it looks only for intervals that were never judged (`QWATT:live/audit.js:118-143`). `ops/writeup.js` measures anchors that land more than 15 minutes after a batch closes (`QWATT:ops/writeup.js:38`, `:90-101`).

**Detection of the outage.** The check from outside both hosts was not watching this run. Its log of 30 Dec, 00:33 UTC, shows the job reading the account and feed of the 18 Dec drill: last anchor 18 Dec 21:12:40, `"run_live":false`. Outside the window of the run it is pointed at, the job counts only unreadable sources (`QWATT:ops/outside-check.js:22-23`). All 24 runs of the job between the start of the 14-day run and the read ended in success. One of them started at 07:48:32 UTC on 27 Dec, 106 minutes after the last anchor and past the job's own 90-minute limit (`QWATT:ops/outside-check.js:34`); its log was not read, so the link to the drill settings is an inference for that run. GitHub's schedule started the job every 3 h 20 min to 10 h 28 min, not every 15 minutes, and no outside scheduler started it (`QWATT:.github/workflows/outside-check.yml:3-6`, `:14`). A job that starts every 3 to 10 hours cannot give notice inside the 2-hour limit, even when it is pointed at the run. Whether the watchdog alerted is TO VERIFY (founders): it runs on the host that lost its connection.

Other incidents (`QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:105-106`, `:112`): the verifier computer froze on 26 Dec; two relay transactions failed on a low refundable fee and were re-sent; two delays on 28 Dec stayed within the limit, causes not recorded. By the same measure they lasted 1 h 19 min 56 s (17:00:00 to 18:19:56) and 48 min 16 s (21:00:00 to 21:48:16).

Operator error is a recorded cause in both sprints: the armed verifier was stopped by mistake on 9 Nov (`QWATT:docs/ARCHITECTURE-FREEZE-v3.md:745-749`); a cleanup command deleted nothing and left 25 rehearsal decisions in the run's verifier log (`QWATT:WRITEUP.md:58`); a service was stopped twice in kill test K3 (`QWATT:docs/I2-DELIVERABLE-1-EVIDENCE.md:114`); recovery words appeared in a screenshot (`QWATT:docs/KEY-MANAGEMENT.md:88`).

**Fault injection.** Each run schedules eight faults of four kinds and publishes the expected refusals before the start (OD-9). Seven-day run: 8 of 8 fault windows refused, 30 of 30 refusals as predicted. 14-day run: the first four refused (`QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:100`); three more windows have passed with no record in the repository. Limits: the same code injects, predicts and judges, and the "implausible ramp" is refused by the nameplate ceiling, not by a ramp rule (`QWATT:live/schedule.js:18-20`).

**Drills done versus described.**

| Drill or test | State | Evidence |
|---|---|---|
| Tests A to D and I | Done on 9 Nov on a rehearsal account. "Not run on the real account." | `QWATT:pruebas.html:75`; `QWATT:WRITEUP.md:20-27` |
| Paper-backup restore | Done on 6 Nov for the November keys. Not recorded for the December keys. | `QWATT:docs/KEY-MANAGEMENT.md:23-26`, `:110` |
| Stand-in signer | Not done before the seven-day run. Done once, 18 Dec, on a throwaway account. | `QWATT:WRITEUP.md:27`, `:56`; `QWATT:docs/I2-DELIVERABLE-1-EVIDENCE.md:111` |
| Kill tests K1 to K8 | 18 Dec: K1 to K5, K8 and the forged-batch refusal (K7) recorded as PASS (K4 on its second try). K6 (network cut during a batch close) not done. Evidence is in an unmerged draft: "several PASS lines rest on the checklist text alone". | `QWATT:docs/I2-DELIVERABLE-1-EVIDENCE.md:112-116` |
| Host rebuild, testnet reset | Described only | `QWATT:docs/RUNBOOK.md:449-513` |
| Signer rotation or revocation | Not described | No tool or procedure found |

No drill in the plan covers the 27 Dec failure. K6, which was not run, is a 12-minute cut of the services' traffic on the proposer host, and it undoes itself (`QWATT:docs/DRILLS.md:43`, `:218`). On 27 Dec the verifier host lost its connection for hours, and that host also runs the watchdog. The designed answer to an absent verifier is a stand-in anchor by proposer and third signer (`QWATT:docs/THIRD-SIGNER.md:32-33`). None was made: all 141 anchors read on 30 Dec carry the proposer's and the verifier's signatures.

**Single points of failure.**

| Element | Why | Evidence |
|---|---|---|
| Verifier host | One founder's personal computer. It also runs the watchdog, the relay verifier and the event archiver. | `QWATT:docs/DELIVERABLE-3-EVIDENCE.md:67-69`; `QWATT:ops/deploy/wsl/wslconfig.example:5` |
| Proposer host | One VPS. While it is down nothing is judged and nothing is backfilled. | `QWATT:live/run.js:43-45` |
| GitHub | Code, both evidence feeds, CI and the outside check, under one organisation; one founder manages the deploy keys. On 4 and 5 Nov the 15-minute schedule ran every 4 to 9 hours. | `QWATT:docs/RUNBOOK.md:456-457`; `QWATT:.github/workflows/outside-check.yml:3-10` |
| Alert path and chain reader | Watchdog and outside check share one delivery function and one alert address. One public Horizon instance is the only reader of the chain. | `QWATT:ops/outside-check.js:31`, `:128` |

## 7. Independence and control today

**Keys and hosts.**

| Function | Key | Holder according to the repositories | Where |
|---|---|---|---|
| Anchoring proposer (current run) | `GAUI…ITZT` | Diego Ostertag | VPS at a cloud provider |
| Anchoring verifier (both runs) | `GAJC…YI3U` | Jay Kim | His own computer |
| Anchoring third signer | `GCA6…MBSD` | A person outside the team: "The third signer's name is not recorded." | That person's computer |
| Relay proposer | `GDDY…55DY` | Diego Ostertag | Proposer host |
| Relay verifier | `GDDJ…VH76` | Jay Kim | Verifier host |
| Contract governance | `GDKN…MP6T`, `GD5E…DSCJ`, `GBXF…P3JP` | Jay Kim, Diego Ostertag, third signer | Each holder's computer |
| Site `responsible` keys, three sites | — | Jay Kim | Browser wallet or stellar-cli |

Sources: `QWATT:docs/KEY-MANAGEMENT.md:81-98`; `QWATT:docs/ARCHITECTURE-FREEZE-v3.md:424-428`, `:532-536`; `soroban:evidence/testnet/ceremony-2026-12-19/README.md:34-35`.

**What follows.**

- The founders hold two of three keys on the anchoring and governance accounts and both relay keys. The project says so: "This is a public record, not an independent one" (`QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:117`); the verifier is "independent in code and data, not in organization" (`QWATT:como-funciona.html:256`).
- The basis for the third signer's independence is one sentence: a founder "confirmed in writing" that the signer does not work for QWATT and depends on neither founder (`QWATT:docs/ARCHITECTURE-FREEZE-v3.md:589-591`).
- The third anchoring key signed two drill transactions on throwaway accounts (6 Nov and 18 Dec). It has signed no anchor in a counted run. The third governance key has signed nothing (`QWATT:docs/I2-DELIVERABLE-1-EVIDENCE.md:92`).
- The brief given to the third signer says the same key serves both accounts (`QWATT:docs/THIRD-SIGNER.md:20-21`). On chain the keys differ, and the key register confirms a new key (`QWATT:docs/KEY-MANAGEMENT.md:104-105`). Whether one person holds both is TO VERIFY (founders).
- In the study's terms (doc 11): each anchor so far has authorization level `two-party` in form, with both parties inside QWATT as platform operator, and review status `internally reviewed` at most. No record reaches `multi-party`: every site's `responsible` key is held by a founder, and a founder's declaration as site owner does not raise the level (doc 11, SOD-09 and COI-02). The signatures attest that the anchor was authorised, not that the data is accurate.
- Merge control rests on the two founders' own practice. One pull request with status notes was merged before the second founder approved it; the project recorded this and changed its practice (`QWATT:docs/ARCHITECTURE-FREEZE-v3.md:480-485`). `main` is unprotected (§5).

**The role of an AI coding assistant.** The repositories record these facts.

| Area | Fact | Evidence |
|---|---|---|
| Authorship | QWATT: 372 of 377 non-merge commits are authored under the name `Claude` (122) or carry a `Co-Authored-By: Claude` trailer (250). qwatt-soroban: 52 of 64 commits are authored under that name. | Study counts over `git log` at `78e8e3c` and `bfedf5f` |
| Operations | "The AI assistant that operates the verifier host for Jay Kim" stopped two services of the wrong run on 9 Nov, with his approval. | `QWATT:WRITEUP.md:57`; `QWATT:docs/ARCHITECTURE-FREEZE-v3.md:745-749` |
| Contract setup | "Planning and sending were done by Claude outside every key holder's machine"; each key holder signed locally and returned the signed envelope. | `soroban:evidence/testnet/ceremony-2026-12-19/README.md:10-12` |
| Approval records | One founder's sign-off lines were written in commits authored by the assistant: "the repository holds no record of the sign-off made by Jay Kim himself". | `QWATT:docs/I2-DELIVERABLE-1-EVIDENCE.md:97` |

These facts do not show a defect. They show that code, tests and part of operations come from one process under two people. On-chain signatures show that the founders' keys signed, not that a person independently reviewed each signed item.

**Approvals.**

| ID | Subject | Record |
|---|---|---|
| A-1 | Testnet spike of the contract | Approved by one founder alone, 23 Nov 2026 (`soroban:docs/APPROVALS.md:111`) |
| A-2 | Contract setup on testnet | "Approved 18 Dec 2026 by both founders", for 17 Dec, or 18 Dec if it moved (`soroban:docs/APPROVALS.md:55-58`). The setup ran on 19 Dec. No amendment was found. The approval names "Operator: Diego Ostertag" (`soroban:docs/APPROVALS.md:87`); the setup record says planning and sending were done by the AI assistant (`soroban:evidence/testnet/ceremony-2026-12-19/README.md:10-12`). |
| A-3 | Twelve refusals on testnet | Approved 27 Dec: one founder "in writing, in the working session", the other by approving a pull request (`soroban:docs/APPROVALS.md:8-12`) |

None of the three records is a signature over the approved text.

## 8. On-chain footprint

Everything is on Stellar testnet. The code refuses the public network (EX-21).

**Accounts** (Horizon read, 2026-12-30; master weight 0 on all four).

| Account | Use | Thresholds | Signers, weight 1 each |
|---|---|---|---|
| `GDSE…4MDC` | Anchoring, seven-day run, format v1 | 2/2/3 | Proposer `GDGT…QT5T`, verifier `GAJC…YI3U`, third `GCA6…MBSD` |
| `GCPZ…GVSX` | Anchoring, current run, format v2 | 2/2/3 | Proposer `GAUI…ITZT`, verifier `GAJC…YI3U`, third `GCA6…MBSD` |
| `GCZB…65MS` | Relay | 2/2/2 | `GDDY…55DY`, `GDDJ…VH76` |
| `GC3S…SW74` | Contract governance | 2/2/3 | `GDKN…MP6T`, `GD5E…DSCJ`, `GBXF…P3JP` |

What the thresholds mean: `manage_data` and a contract call need the medium threshold, so two keys on a 2/2/3 account. Changing signers or thresholds needs the high threshold, so all three keys [R7:D14] [R7:D15]. The runbook draws the same conclusion: "With high threshold 3, one lost key freezes the signer set" (`QWATT:docs/RUNBOOK.md:202`).

The recovery words of `GDGT…QT5T` were exposed in a screenshot on 7 Dec (`QWATT:docs/KEY-MANAGEMENT.md:88`). The key was retired for the current run and never added to the second account. It is still one of three signers of the first. Alone it cannot write to that account; with either other key it can. Removing it needs all three keys, the third signer's included. Replacing a signer would also make earlier anchors read as BROKEN in reconciliation, which judges every anchor by the signer set of the day of the check (`QWATT:anchor/README.md:140-142`).

**Anchoring transaction** (`QWATT:anchor/tx.js:12-15`, `:86-102`). One classic transaction per accepted batch:

| Element | Content |
|---|---|
| `manage_data` `qwatt.anchor.sha256` | Batch SHA-256 as 64 hex characters |
| `manage_data` `qwatt.cumulative_mwh` | Cumulative total as a decimal string |
| Memo | `QW#<seq>` |
| Payment (format v1 only) | 0.0000001 QWATT as a fixed marker. Format v2 drops it. |

- Each anchor overwrites the same two entries. Account state holds only the latest pair; earlier anchors exist only in transaction history. That history lasts as long as its host keeps it: a testnet reset removes all data [R7:D2], and SDF's hosted Horizon has kept only one year of history since 1 August 2024 [R7:D11]. The project's own copy is the transaction archive (EX-48).
- The record carries no site identifier, time window, Merkle root or pointer to the feed. Opening a hash needs the feed files in a GitHub repository that the project controls: the availability of the evidence is not anchored.
- An anchor shows that a hash was in a transaction no later than the close of its ledger, and which keys signed. It says nothing about when the data was produced or whether a meter produced it. The evidential weight of ledger close time is treated in doc 09.
- One site's cumulative energy is written in clear on a public ledger every hour. For a real site that would be an hourly production profile. ADR-010 proposes to keep per-site energy values off the ledger.
- One site identifier, `qwatt-chispa-01`, has two independent chains from sequence 0 on two accounts.

**Contract.** Identifier `CDF2DG5BZPX2PNSJNVCAW7DZPFR6NV6WM5BKDUSY5Q5COGZBDIPDFTCF` (`QWATT:evidence/testnet/contract.json:6`; `QWATT:instaward-2.html:124`). The Wasm hash rebuilt in this study equals the one recorded at setup.

| Aspect | Finding | Evidence |
|---|---|---|
| Entry points (11) | Constructor; governance: `register_site`, `set_frozen`, `set_paused`, `set_relay`; relay: `accrue`; site responsible: `retire`; four views | `soroban:contracts/qwatt-issuance/src/lib.rs:236-482` |
| Storage | Instance: `Config`, `Paused`. Persistent: `Site(site_id)`, `Statement(statement_hash)` | `soroban:contracts/qwatt-issuance/src/lib.rs:73-128` |
| Units | Accrued Wh = floor(cumulative mWh / 1000). "1 QWATT = 1 MWh", so 1 Wh = 10 stroops | `soroban:contracts/qwatt-issuance/src/lib.rs:13`, `:26`, `:354` |
| `retire` | Consumes a contiguous range once per statement hash. Creates the range's units on the class asset and destroys them in the same call (the code calls this mint and burn). | `soroban:contracts/qwatt-issuance/src/lib.rs:388-464` |
| Authorization | `require_auth()` on stored governance and relay addresses. The 2-of-3 and 2-of-2 rules live in classic accounts, invisible to the contract: an account's signatures on an authorization entry must reach its medium threshold [R7:D14], and how many people approved is in neither contract state nor events. Governance can register any site with any `responsible`. The relay can set any non-decreasing total on any unfrozen site, with an evidence level it supplies itself (`soroban:contracts/qwatt-issuance/src/lib.rs:328-341`). | `soroban:contracts/qwatt-issuance/src/lib.rs:78-81`; `soroban:docs/THREAT-MODEL.md:36-37` |
| Scope of the claimed-once rule | Per site, a range must start where the last one ended and end at or below the accrued total. A statement hash is a key for the whole deployment. Not prevented: one installation registered under two site identifiers; one batch accrued to two sites; anything outside this deployment. The hash is not bound on chain to the site named inside the statement, so the `responsible` of another site can record a copied hash first and block the original. An edited statement is a new hash. Ranges are positions on a counter: no production period is on chain. | `soroban:contracts/qwatt-issuance/src/lib.rs:404-416`; `soroban:docs/TOKEN-POLICY.md:48-50`, `:76-79`; `soroban:docs/THREAT-MODEL.md:40`, `:49` |
| Corrections and key loss | The total cannot decrease and a consumed range cannot be reopened or voided. A wrong accrual can only be frozen together with its site. A site's `responsible` address and the governance address cannot be changed: a lost `responsible` key strands the site's unconsumed watt-hours. Governance can replace the relay, but not while the contract is paused. The rule that a `responsible` is neither governance nor relay is in a script, not in the contract. | `soroban:contracts/qwatt-issuance/src/lib.rs:305-316`, `:350-352`, `:404-406`; `soroban:scripts/operate.mjs:160` |
| Evidence level | `accrue` takes a level 0, 1 or 2 from the relay. The level enters the event and the accrual digest only. Neither the site record nor the statement record stores it, so a recorded range does not say at which level it was accrued. Level 2 here means "two meters, min(A,B)", which is not the A2 of the August ladder (§13). | `soroban:contracts/qwatt-issuance/src/lib.rs:37-39`, `:88-115`, `:337-343` |
| Upgrade path | None. A fix means a new deployment with new assets and no state migration. | `soroban:docs/THREAT-MODEL.md:47`; `QWATT:instaward-2.html:93` |
| State lifetime | Extended on writes only, to 30 days, counted as 518,400 ledgers of 5 seconds (`soroban:contracts/qwatt-issuance/src/lib.rs:45`). A `Statement` entry is never extended after creation. No keeper, no restore tool; "Not tested on a network over time." The project expects the contract and both statement records to stay live "until about 25 Jan 2027"; after that the records "would have to be restored before anyone can read them". Read against the code, that date holds for the two statement records and the two file-fed sites. The contract instance and the relay's site are extended again by each hourly `accrue` while the relay runs (`soroban:contracts/qwatt-issuance/src/lib.rs:191`, `:369`), so they outlive the last relay write by 30 days. Platform rules: an entry whose lifetime runs out is archived, not deleted; it cannot be re-created and must be restored before a contract call can use it; anyone may extend an entry, with no authorization [R7:D4]. No lifetime can be bought beyond 3,110,400 ledgers, about 180 days [R7:D3] [R7:N2]. A new persistent entry starts with about 7 days on testnet and about 120 days on the public network [R7:D3] (the second figure is SDF's published value of 3 Dec 2026, not a live read), so the same 30-day rule ages records differently on the two networks. Consequence: expiry stops reads and writes of a record until someone pays to restore it; it does not reopen a consumed range or free a statement hash, because an archived entry cannot be re-created [R7:D4]. A scratch probe on the SDK's test host, not on a network, agreed: after 31 simulated days a second `retire` with the same hash was still refused. | `soroban:contracts/qwatt-issuance/src/lib.rs:160-168`; `soroban:docs/THREAT-MODEL.md:48`; `QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:119` |
| Events | Two event types, `accrued` and `retired`; governance calls emit none. An RPC provider serves events for a window its operator sets, 120,960 ledgers (about 7 days) by default [R7:D8]; the testnet RPC showed that window when read for the study [R7:N2]. After it, the project's own archive (EX-26) is the only copy the repositories name. | `soroban:contracts/qwatt-issuance/src/lib.rs:133-155`; `QWATT:archive/README.md:3` |
| Not on chain | Production period, technology, location, owner or beneficiary, evidence tier, link to any outside registry | `soroban:docs/TOKEN-POLICY.md:71-85` |

**Legacy testnet assets.** Six assets with the code QWATT exist on testnet.

| Asset issuer | Origin | State read on 2026-12-30 |
|---|---|---|
| `GDN6…LT46` | 22 Aug 2026, memo `QWATT genesis 1QWATT=1MWh` | 42,700,000 units held by `GCLS…SOKW`, whose key is lost (`QWATT:docs/KEY-MANAGEMENT.md:10-12`). Single-key issuer, not locked: master weight 1, thresholds 0/0/0, no authorization or clawback flag. |
| `GC5F…O3SX` | 24 Aug 2026 | 42,700,000 units outstanding, almost all in a treasury account whose key one founder holds. Single-key issuer with the same settings. Used as the v1 marker (`QWATT:docs/ARCHITECTURE-FREEZE-v3.md:587`). |
| `GB7S…WNJZ` | 8 Oct rehearsal | 1,000 units outstanding in two accounts (second review read). Issuer settings not read. |
| `GDHT…7IIN`, `GBCI…E6RZ` | Contract spikes | Nothing outstanding (second review read) |
| `GDHZ…I3GA` | Current contract, live class | Issuer locked, nothing held. A separate asset, `QWA0SIM`, serves the simulated class. |

Why they matter:

1. `.well-known/stellar.toml`, a machine-readable statement by the domain, lists the August pair as accounts under the domain's control (`QWATT:.well-known/stellar.toml:11-14`) although one key is lost, and describes that asset as the anchoring marker (`:38`) although the marker used was the 24 Aug asset and the current format uses none. `QWATT:terminos.html:93` and `QWATT:whitepaper.html:245-248` repeat the stale description. The file follows SEP-1, a voluntary convention by which a domain declares its accounts and assets [R7:P5]. It states `VERSION = "2.8.0"` (`QWATT:.well-known/stellar.toml:5`), while the SEP-1 text fetched for the study is version 2.7.0 [R7:P5]. It lists none of the anchoring, relay or governance accounts, and its description still says anchoring is "in preparation" (`QWATT:.well-known/stellar.toml:20`).
2. Two issuers each have 42,700,000 units outstanding under a memo that fixes one unit to one megawatt-hour: nominally 42.7 TWh each, with no generation behind it. No deployed page discloses the amounts; the site linter forbids showing amounts (`QWATT:ops/site.test.js:319`).
3. Both issuers are single-key and unlocked. Whoever holds an issuer key can create more units; the contract's own threat list counts the creation of units by an issuer account as closed only once that account is locked (`soroban:docs/THREAT-MODEL.md:44`). The key register has no row for the two issuer keys (§14).
4. The current contract reuses the asset code and the energy-denominated unit. The public statement that the asset "does not represent energy" (`QWATT:terminos.html:93`) is true of the marker and not of the contract's unit.
5. The legal relevance in Chile of energy-denominated transferable units on a test network is TO VERIFY (Chilean counsel). The project requires "a legal opinion on the unit in Chile" before any main-network step (`QWATT:instaward-2.html:149`).

ADR-024 retires these assets and the August material from public surfaces.

## 9. Website and public-claims review

**Basis.** This review reads the site source at commit `78e8e3c`. On the study date the live site could not be opened from the study environment. On 2026-12-31, one day later, the founders allowed the environment to reach it, and the study's editor compared the live site with the commit: read-only, with plain GET requests sent one at a time (`tools/live-site-check.py` in this folder; full result in `working-papers/live-site-check.json`). `https://www.qwatt.org` answers every path with a permanent redirect (308) to the same path on `https://qwatt.org`. The comparison was made against `https://qwatt.org` between 10:32 and 10:36 UTC.

| Checked | Result on 2026-12-31 |
|---|---|
| Files a deployment of `78e8e3c` would serve | The commit tracks 439 files. Its hosting ignore list (`QWATT:.vercelignore`) matches 227 of them. Leaving out the three configuration files `.vercelignore`, `.gitignore` and `vercel.json`, 209 remain |
| Content | 208 of the 209 were served with status 200 and a body whose SHA-256 equals that of the file at `78e8e3c`. They include all 22 HTML pages, `.well-known/stellar.toml`, the 65 files under `assets/`, the 105 under `evidence/`, the 4 under `datasets/` and the 3 under `protocol/`. No file was served with a different content |
| The one exception | `package.json` answers 404. Why the host does not serve it was not established |
| Refused requests | In the first pass, with requests 0.25 s apart, 38 of the files answered 403. Each answered 200 with identical content when asked again 1.5 s apart. What refused the first requests was not established |
| Paths the ignore list excludes | A sample of 13, for example `deployment.json`, `README.md`, `qwatt-wallet.js`, `set-home-domain.js`, `og-image.png`, `.env.example`, `ops/site-sync.js`, `anchor/package.json`, `assets/gates.generated.js` and `protocol/gen.js`: all answer 404 |
| Routing and headers | `/proof` and `/proof/<anything>` return the bytes of `proof.html`, the rewrite of `vercel.json`. An unknown path returns status 404 with the bytes of `404.html`. The response for `index.html` carries the Content-Security-Policy and the other security headers that `vercel.json` sets. `stellar.toml` is served as `text/plain` with `Access-Control-Allow-Origin: *` |

The result file records the first five rows. The script as published spaces its requests 1 s apart and asks again by itself for a file that answered 403; the run recorded here used the spacings of the fourth row. The last row is the editor's reading outside the script, which tests neither rewrites nor headers.

What this shows: on that day the public site served, byte for byte, the files of the commit this review read. What this section says about the pages and their wording therefore held for the live site on that day. The deployed `stellar.toml` and the thirteen wording items below are public as described: those on deployed pages are served as quoted, and those in files kept off the site are public in the repository. The main branch of the public repository was at `78e8e3c` when fetched on 2026-12-30.

What it does not show: which commit the hosting service built from (only the hosting record shows that; the founders can read it); how the pages behave in a browser (no page was rendered, no script was executed and no live network call of a page was observed); anything about a later day. The check is the study's own, not an outside party's.

The host serves the tracked static files (on 2026-12-31 all but `package.json`, see the table above) except those listed in `.vercelignore`, among them `docs/`, `mining-rig/`, the pipeline directories, `deployment.json` and the August social card (`QWATT:.vercelignore:3`, `:15`, `:33-35`). Files kept off the site are still public in the GitHub repository.

**Pages.** Line numbers refer to the page named in the row.

| Page | Purpose | Notable statements |
|---|---|---|
| `index.html` | Home | Headline and signature claims (items 2 to 4 below); 168 of 168 hours anchored, "simulated input" (`:145-149`) |
| `como-funciona.html` | The pipeline, piece by piece | "There is no hardware yet" (`:172`); the verifier is "independent in code and data, not in organization" (`:256`) |
| `sprint.html` | Log of the first sprint; index of all pages | "QWATT has no price and is not for sale." (`:417`); "this site only reads public data and signs nothing" (`:447`) |
| `instaward-2.html` | Plan and log of the second sprint | "Nothing is transferred" (`:93`); the contract repository is "still private" (`:100`); disclosed limit on keys (`:135`); out-of-scope list (`:180-186`) |
| `hoja-de-ruta.html` | Roadmap with a status and a label per item | "Nothing is on the main network." (`:186`) |
| `whitepaper.html` | Technical paper v3, in Spanish | The asset is only a marker and "no representa energía" (`:354`); a sentence on certificate registries (item 9 below) |
| `verificacion.html` | Re-derives a batch in the browser | "No prueba que la energía fue renovable." "No prueba entrega, propiedad ni derecho." (`:352-355`) |
| `reconcile.html` | Feed against anchors; contract events against anchors | Verdicts RECONCILED, PENDING, BROKEN |
| `comprobar.html` | Checks a statement | "not a certificate, a credit or an environmental attribute" (`:148`) |
| `pruebas.html` | Tests A to D: one key alone cannot write | "DONE · WEEK 2" beside "Not run on the real account" (`:75`) |
| `constancia.html` | Records a statement with a wallet-signed testnet transaction | Ownership sentence (item 6 below) |
| `proof.html` | Read-only explorer of anchors | Reads Horizon only |
| `red.html` | Read-only view of testnet activity | Reads Horizon only |
| `console.html` | Read-only verification console | Rebuilt read-only; describes its dropped August behaviour (`:169-170`) |
| `wallet.html` | Read-only view of accounts and signers | Carries a block on its dropped August behaviour (`:167-172`) |
| `pay.html` | How a testnet transaction is confirmed | Carries a block on its dropped August behaviour (`:243-244`) |
| `grid.html` | Simulated installation in the browser | "Ningún medidor real." (`:117`) |
| `piloto.html` | Hardware pilot plan | "planned, not installed" (`:62`); an unsourced installer and permit sentence (`:309`), TO VERIFY (SEC; doc 03) |
| `backup.html` | Key custody plan | Third signer not named (`:139`) |
| `respaldo.html` | Public accounts and evidence | "194 tests passing (run #34)", a figure of 23 Oct (`:117`); `home_domain` "not set" (`:182`) |
| `terminos.html` | Terms, limits, privacy | "not registered with any regulator" (`:92`); the asset "does not represent energy" (`:93`) |
| `404.html` | Not-found page | — |

**Disclaimers.** The footer disclaimer is the same on every deployed page: not electricity, not an investment, not a security or financial instrument, not a renewable energy certificate, not a carbon credit, no price, not for sale (`QWATT:index.html:212-213`). The page text is not always consistent with it, or with the limits the pages themselves state: items 2, 3, 4, 6 and 7 of the wording table below. Items 9 to 12 are other wording on deployed pages that could mislead. Public files outside the deployed site contradict the disclaimer (items 1, 5, 8 and 13).

**Statements by topic.**

| Topic | Deployed pages | Elsewhere in the public repository or on chain |
|---|---|---|
| Certificates | Footer on every page: not a REC (`QWATT:index.html:213`). A statement is "not a certificate, a credit or an environmental attribute" (`QWATT:comprobar.html:148`). A planned "Origin attribute for voluntary reporting", "not a REC" (`QWATT:sprint.html:313-314`). | The August model plans "QWATT-C", voluntary "unless and until formally homologated" (`QWATT:docs/VERIFICATION-MODEL.md:174-175`). |
| Carbon | Not a carbon credit. The linter bans carbon terms (`QWATT:ops/site.test.js:373`). | The August model names "24/7 carbon-free accounting" as a buyer need (`QWATT:docs/VERIFICATION-MODEL.md:207`). |
| Tokens | Linter hint: "nothing is issued, minted or tokenized" (`QWATT:ops/site.test.js:320`). The site's reconciliation script says "creates" and "destroys" (`QWATT:assets/qwatt-reconcile3.js:25-26`). | The contract is `qwatt-issuance`, its rules are "QWATT Token Policy v1" (`soroban:docs/TOKEN-POLICY.md:1`), and `retire` calls `mint` and `burn`. The frozen gate specification has an `issuance` block: "1 QWATT = 1 MWh" (`QWATT:protocol/gates.spec.json:12-20`). |
| Price | "QWATT has no price and is not for sale." (`QWATT:sprint.html:417`) | The August rig writes a spot price into each payout memo (`QWATT:mining-rig/miner.js:174-178`); the August model says that price "is fixed at origin, on-chain, forever" (`QWATT:docs/VERIFICATION-MODEL.md:96-104`). |
| Payment | "Nothing is transferred" (`QWATT:instaward-2.html:93`). | The August rig "pays the rig's wallet 0.001 QWATT per kWh" from a "42.7M QWATT treasury" (`QWATT:mining-rig/README.md:3-8`, `:104-108`). |

**Wording that an auditor or regulator could read as misleading.**

| # | Wording | Why |
|---|---|---|
| 1 | `docs/VERIFICATION-MODEL.md`, "Why this is the product": "three separate revenue lines", "Corporate attribute buyers", "QWATT is how it settles" (`QWATT:docs/VERIFICATION-MODEL.md:196-211`) | A public file with no superseded notice describes a settlement asset, revenue from attribute buyers and a level "a corporate ESG buyer can rely on" (`QWATT:docs/VERIFICATION-MODEL.md:191`). It contradicts every current disclaimer. |
| 2 | "Every watt-hour, counted once." "No energy counted twice." (`QWATT:index.html:82`, `:132`) | Present tense, no scope. A chip marks "only once" as planned (`QWATT:index.html:86`) and the card says "IN DEVELOPMENT". Neither says that the mechanism works only inside one contract deployment and one site chain (`soroban:docs/TOKEN-POLICY.md:48-50`), not across registries. |
| 3 | "Every solar reading" (`QWATT:index.html:82`); "lecturas de medidores solares" (`QWATT:README.md:3`) | No meter has been read. A chip beside the headline says simulated; the headline does not. |
| 4 | "Two independent signatures." (`QWATT:index.html:130`); "independent verifier" (`QWATT:como-funciona.html:64`) | Both signers are the founders. The limit is disclosed on other pages, not beside the claim. |
| 5 | Contract and specification vocabulary (Tokens row above) | Registry vocabulary for an internal testnet record. The contract interface reads as an issued, energy-denominated unit being retired. |
| 6 | "A statement says who a range of a site's energy belongs to." (`QWATT:constancia.html:64`) | Reads as an ownership claim, although the next sentence says the energy is simulated. `QWATT:verificacion.html:354` says the opposite. |
| 7 | No page "signs transactions" (`QWATT:terminos.html:151`); "This site only reads: it signs and sends nothing" (`QWATT:sprint.html:164`, `:447`; `QWATT:whitepaper.html:161`) | The recording page asks a wallet to sign and then submits the transaction; the terms disclose this further down (`QWATT:terminos.html:178`). Read literally, the wallet signs. "Sends nothing" is no longer true of the whole site. |
| 8 | `docs/VERIFICATION-MODEL.md`: hourly-matched records "are what 24/7 carbon-free accounting actually requires, and what flat annual certificates cannot give" (`QWATT:docs/VERIFICATION-MODEL.md:206-207`); A4 is "The level a corporate ESG buyer can rely on" (`:191`); "QWATT-C is a voluntary transparency instrument unless and until formally homologated" (`:174-175`) | The text gives a QWATT record a standing in carbon accounting and with corporate buyers that no framework reviewed gives it (doc 03 §5.1; doc 07 §9, §10). Hourly evidence is not a recognised granular certificate. "Homologated" implies a recognition procedure; none was found for such an instrument (doc 03 §5.1; doc 03a §13). |
| 9 | "Registros de certificados: agregan por períodos largos, lejos de la lectura original." "Esa fragmentación permite contar dos veces la misma energía" (`QWATT:whitepaper.html:126-128`) | A deployed page says, without a source, that the fragmentation of existing records, certificate registries among them, permits double counting. A registry or issuer could read it as a statement about its own controls. |
| 10 | "Asset rules v1, signed by both founders" (`QWATT:instaward-2.html:121`) | The record is a pull-request approval and a line in a commit authored by the assistant, not a signature over the text (§7; `QWATT:docs/I2-DELIVERABLE-1-EVIDENCE.md:97`). The document's own title is "QWATT Token Policy v1" (`soroban:docs/TOKEN-POLICY.md:1`), and it sits in a private repository. |
| 11 | "anyone checks it from a browser" (`QWATT:instaward-2.html:61`); "Compruébalo tú" (title of `QWATT:verificacion.html`) | The checks compare records with a contract whose source the public cannot read or rebuild: the repository is private (`QWATT:instaward-2.html:100`), and only the Wasm hash is published. The verification code is the project's own. |
| 12 | Status labels and stale figures: "DONE · WEEK 2" on tests "Not run on the real account" (`QWATT:pruebas.html:75`); anchoring "in preparation" (`QWATT:.well-known/stellar.toml:20`); "194 tests passing" (`QWATT:respaldo.html:117`); `npm test` "with no install" (`QWATT:verificacion.html:207`; `QWATT:README.md:64`) | A reader cannot tell a current status from a past one, and one instruction does not work as written (§5, weakness 7). |
| 13 | The README links the August README "still in the history" (`QWATT:README.md:17`, `:75`) | The linked text describes "a digital asset that tracks the spot price of one megawatt-hour of electricity", "tokenomics", buying "with atomic 3-op transactions" and "Live proof-of-backing" (commit `2bb5496`, `README.md:3-4`, `:15-18`). It is one click from the current disclaimer. |

**Control of claims.** The project's main control is the linter. It is lexical and carries pinned exceptions for files that must use the contract's names (`QWATT:docs/RECONCILE-V3.md:108-116`). It does not cover `docs/`, `mining-rig/` or the contract repository. One other organisation's name appears in August code (`QWATT:mining-rig/miner.js:3`); the linter bans it from the site as "a separate entity" (`QWATT:ops/site.test.js:531`). The relationship is TO VERIFY (founders).

## 10. Gap analysis against the fourteen layers

`Proposed` here means that nothing is implemented; the named document proposes a design.

| Layer | What exists | Status | Main gap | Design |
|---|---|---|---|---|
| 1 Physical energy infrastructure | Nothing installed. A pilot plan page and unconfirmed register notes (`QWATT:ingest/README.md:222-233`) | Proposed | No meter, accuracy class, serial number, calibration, seal or commissioning record | doc 06, doc 13 |
| 2 Data ingestion | Three tested adapters, one untested; one aggregate interval schema; raw samples bound by hash | Partially implemented | No per-device reading, sender authentication, signature, idempotency key, device timestamp, offline spool or backfill. §10.1: 5 covered, 7 partial, 10 absent | doc 06 |
| 3 Data quality and fraud detection | Gates G0 to G3, door checks, reason codes, 31 pinned cases | Partially implemented | §10.2: 7 covered, 6 partial, 12 absent. Accept or refuse only, no quarantine. Thresholds never tuned on a site | doc 06a |
| 4 Reconciliation and approved generation | Cumulative mWh per chain; smaller-of-two-meters rule; contract counter floored to Wh | Partially implemented | No comparison with a bill, distributor or operator data. No approval by a named person. No lots or corrections. Energy is integrated power, not a register delta | doc 06 |
| 5 Cryptographic evidence | Canonical JSON, SHA-256, Merkle roots, hash chain, 2-of-3 anchoring, event archive, offline CLI | Partially implemented | No signature on samples, intervals, batches or statements. No inclusion proofs, lot identifiers, key rotation, key revocation, contract upgrade or versioning | doc 09 |
| 6 Environmental attribute ownership | A `responsible` address per site; disclaimers | Proposed | No owner, beneficiary, eligibility assessment or declaration. Declared out of scope (`QWATT:instaward-2.html:182`) | doc 08 |
| 7 Electronic certificate lifecycle | One transition: a range is accrued, then consumed once | Requires regulatory or registry authorization | Only an authorised registry or issuer can issue. No status field, transfer, suspension, correction or dispute | doc 08 |
| 8 Double counting prevention | Slot identity per site chain; a range consumed once per contract deployment | Partially implemented | One chain and one deployment. The same installation under two site identifiers is not prevented. No link to any registry | doc 08 |
| 9 Carbon accounting | Nothing | Proposed | No factors, no engine | doc 07 |
| 10 Hourly energy matching | Hourly batches of generation only | Proposed | No consumption data, no allocation ledger | doc 07 |
| 11 Independent verification | Public feeds, reconciliation, browser checks, CLI | Implemented but not independently verified | No recorded use by an outside party. No evidence package format. Contract source is private | doc 09 |
| 12 Governance, identity and permissions | Multisig thresholds, key rules, approvals file, freezes | Partially implemented | No user identities, roles or permissions. Founders hold the deciding keys. No rotation or revocation | doc 11 |
| 13 Registry interoperability | Nothing | Requires external integration | No adapter, no manual workflow, no recorded contact with a registry or issuer | doc 12 |
| 14 Application and user experience | Static public pages in Spanish and English | Partially implemented | No authenticated application, no role-specific interface | doc 05 |

Reading notes:

- A layer has one class here: that of its defining capability. Docs 06 to 12 classify the capabilities inside each layer one by one; doc 08, for example, splits Layers 6 to 8 into fourteen rows with different classes. Doc 16 reconciles the two levels in the master capability matrix.
- `Requires independent accreditation` is not the class of any whole layer. It applies to parts of several: calibration of a meter by an accredited laboratory (Layer 1, tier T3) and review by an accredited body (Layers 11 and 12). QWATT cannot declare either for itself.
- Layer 4. Today's rule counts the smaller of two meters. Doc 06 §3.1 proposes one authoritative source per quantity instead, with the second source confirming it or triggering quarantine. Summed over a period, the smaller of two instruments is biased low and has no stated uncertainty.
- Layer 8. "Within QWATT" is the widest scope the existing mechanisms have. Nothing in either repository checks a quantity against any outside registry. Docs 03 and 03a describe the registries that operate in Chile.

### 10.1 The 22 fields of the brief's reading schema

Result: 5 covered, 7 partial, 10 absent. Covered: the record carries the item and code checks it. Partial: a related field exists, but it is optional, unchecked or less specific than the item. Absent: nothing carries it.

| Field in the brief | In the existing interval record | Verdict |
|---|---|---|
| Site ID | `site_id`, compared at the door | Covered |
| Device ID | `node_id` and `meters.x.id` are labels, never compared | Partial |
| Meter serial number | — | Absent |
| Measurement point | Roles `a` and `b` only | Absent |
| Measurement type | `class`: `dc` or `ac` | Partial |
| Interval start and end | `ts_start`, `ts_end`, `dt_s`, checked against the grid | Covered |
| Device timestamp | —; sample time is the gateway clock | Absent |
| Received-at timestamp | Optional `clock_skew_s` only | Partial |
| Time zone | `site.tz` in profiles; no code reads it | Absent |
| Energy value | `mwh`, integer | Covered |
| Power value | `mw_mean`, optional interval mean | Partial |
| Unit | Fixed by field name | Partial |
| Import or export direction | — | Absent |
| Cumulative register | Internal counter mode only, never emitted (`QWATT:ingest/README.md:88-90`) | Absent |
| Sequence number | `seq` present, not enforced | Partial |
| Reading status | — | Absent |
| Calibration reference | — | Absent |
| Source identifier | `source.adapter`, `source.register_map` | Partial |
| Firmware version | — | Absent |
| Digital signature | —; `node_id` is described as a future public key (`QWATT:protocol/interval.schema.json:14`) | Absent |
| Raw evidence reference | `source.raw_sha256`, `samples_root`, published raw files | Covered |
| Schema version | `schema_version`, `spec_version`, checked | Covered |

### 10.2 The 25 validation topics of the brief

Result: 7 covered, 6 partial, 12 absent. † marks behaviour observed in the scratch experiments of §1. Covered means that a deterministic check on the topic runs in the pipeline and is tested on simulated input. It does not mean that the check is adequate for a real site: thresholds were never tuned on one, and the only outcomes are accept and refuse.

| ID | Topic | Existing behaviour | Verdict |
|---|---|---|---|
| DQ-001 | Missing intervals | Sample dropouts refused. Process downtime is found only by a later audit | Partial |
| DQ-002 | Duplicate readings | Refused per interval slot. No check per sample † | Covered |
| DQ-003 | Out-of-order readings | Refused, never re-ordered (`QWATT:ingest/lib/normalize.js:125`) | Covered |
| DQ-004 | Incorrect units | 0.120 kW sent as watts is accepted † | Absent |
| DQ-005 | Clock drift | Tolerance 7,500 s; the field is optional and absent counts as 0 (`QWATT:assets/qwatt-gates.js:126`): without it an interval dated 2031 was accepted †. The value is the gateway's receive delay, not a comparison with a device clock or a time reference | Partial |
| DQ-006 | Time zone errors | A one-hour error is inside the tolerance † | Absent |
| DQ-007 | Daylight saving transitions | Avoided inside by UTC; the input boundary is untested | Absent |
| DQ-008 | Impossible power levels | G1 on interval energy; no limit per sample | Covered |
| DQ-009 | Negative generation | Negative `mwh` refused, but the builder clamps negative samples to zero first † | Partial |
| DQ-010 | Solar generation at night | G2 solar elevation. Doc 06a §4.10 reports, by its own computation, that the solar-position function behind G2 omits one term of the equation of time and departs by up to about 2° near the horizon on some dates; the pinned cases and the simulator, which uses the same function, cannot show it. Not re-checked for this assessment: TO VERIFY by comparison with an ephemeris (doc 06a TV06a-20) | Covered, with that reservation |
| DQ-011 | Meter resets | Negative counter delta clamped to zero, untested † | Partial |
| DQ-012 | Counter rollover | — | Absent |
| DQ-013 | Stuck readings | Constant values accepted † | Absent |
| DQ-014 | Sudden unexplained changes | 0 to 140 W in 10 s accepted †; ramp rule deferred | Absent |
| DQ-015 | Meter and inverter disagreement | G3 agreement between the two meters | Covered |
| DQ-016 | Energy and power inconsistency | G0; not independent when energy is integrated from the same power | Covered |
| DQ-017 | Capacity violations | G1; capacity is a profile constant | Covered |
| DQ-018 | Sensor manipulation | Two-meter agreement only | Partial |
| DQ-019 | Replayed data | Slot level only; `seq` 5, 5, 1 accepted †; sender not authenticated | Partial |
| DQ-020 | Unauthorized device substitution | Other meter identifiers accepted † | Absent |
| DQ-021 | Firmware changes | — | Absent |
| DQ-022 | Estimated readings | — | Absent |
| DQ-023 | Retroactive corrections | No correction path; later tampering is detected | Absent |
| DQ-024 | Battery-related double counting | — | Absent |
| DQ-025 | Grid electricity classified as renewable generation | A grid meter appears only in the August model (`QWATT:docs/VERIFICATION-MODEL.md:50`) | Absent |

## 11. Reusable components

Verdicts are recommendations; the changes do not exist. The brief asks not to rebuild existing functionality without need: 15 of the 20 components are kept. Of 20 components, 2 are kept unchanged, 13 kept with changes, 2 redesigned or possibly retired, and 3 retired or taken off the critical path.

| Component | Verdict | Justification | Picked up in |
|---|---|---|---|
| Integer-only energy and canonical serialization | Keep with changes | Sound discipline; reduce four canonicalisers to one specified profile | doc 09, doc 06 |
| Interval schema v1.1.0 | Keep with changes | Evolves to a per-measurement-point record with the fields of §10.1 | doc 06 |
| Interval builder | Redesign | Integrates polled power and clamps silently; the proposed V1 uses register deltas (ADR-006) | doc 06 |
| Modbus TCP, HTTP and CSV adapters; RTU adapter | Keep with changes | Tested transport code; add authentication, device time, idempotency, a time-zone rule. RTU: finish and test on a device | doc 06, doc 05a, doc 13 |
| Gate engine, conformance vectors, reason registry | Keep with changes | Deterministic and pinned; needs per-site parameters, rule versions, a quarantine outcome. The smaller-of-two-meters basis gives way to one authoritative source per quantity (doc 06 §3.1) | doc 06a, doc 06 |
| Legacy validators V1 to V7 | Retire | Old record shape; ramp, variance and sun witness stay as rule candidates | doc 06a |
| Batch, hash chain, `verifyBatch` | Keep with changes | Works; add signatures, domain-separated trees, inclusion proofs | doc 09 |
| Anchoring transaction; proposer and verifier split | Keep with changes | Rebuild-and-compare is sound; the proposed V1 anchors a checkpoint, not per-site energy (ADR-010) | doc 09 |
| 2/2/3 account policy | Keep with changes | Needs a named external third signer (ADR-021) and a rotation procedure | doc 11 |
| Relay | Retire from the critical path | Exists only to feed the contract (ADR-011) | doc 09 |
| Contract `qwatt-issuance` | Redesign or retire | No upgrade path, unbounded authorities, 30-day state, registry vocabulary; its claimed-once rule moves to the approved generation counter | doc 09, doc 08 |
| Reference model and differential testing | Keep | The method transfers to any rule engine | doc 05a |
| Statement format v1 | Keep with changes | Becomes the evidence statement; add lot references, production period, tier, signer roles; drop ownership wording | doc 08, doc 09 |
| Reconciliation engines, CLI and browser verification pages | Keep with changes | Remove the hard-coded simulated label; read the governance account; add real-browser tests and a full walk of the feed | doc 09, doc 05 |
| Event archive | Keep with changes | The manifest-chain pattern suits the evidence log | doc 09 |
| Simulator, fault schedule, expected-refusal method | Keep | It is environment `ENV-A` | doc 13 |
| Public dataset run | Keep with changes | Seed of `ENV-B`; test the converter, add datasets | doc 13 |
| Host packages, watchdog, outside check, write-up tool | Keep with changes | Move monitoring off the monitored host; one continuity rule | doc 05a |
| Site linter; freeze, deviation and approval records | Keep with changes | Extend the linter to all public files; approvals signed by the approver | doc 11, doc 18 |
| `mining-rig/`, `deployment.json`, `set-home-domain.js`, `qwatt-wallet.js`, the August social card, the August pair in `stellar.toml`, the `issuance` block of the gate specification, the revenue text of `VERIFICATION-MODEL.md`, the names `qwatt-issuance` and "Token Policy" | Retire | Legacy claims and registry vocabulary on public surfaces (ADR-024). The `issuance` block sits in the frozen gate specification (`QWATT:protocol/gates.spec.json:12-20`), so removing it needs a new specification version | doc 18, doc 16, doc 06a |

## 12. Architectural weaknesses and technical debt

Ranked by consequence.

| Rank | Weakness | Evidence | Consequence |
|---|---|---|---|
| 1 | No physical measurement | §3 | All evidence is T0. Nothing is known about accuracy or about the gates on a real site. |
| 2 | No organisational independence | §7 | Each "two-party" signature is one organisation. The third signer is unnamed and has signed no counted anchor. |
| 3 | No authenticity of origin | No signature on samples, intervals or batches; unauthenticated HTTP adapter; `seq` unenforced (`QWATT:protocol/interval.schema.json:15`) | Whoever controls the proposer host can publish a fabricated feed that passes every check. |
| 4 | Verification stops short of the raw data | `QWATT:CHANGELOG.md:134` | A batch with raised energy and untouched raw samples passes the batch check. |
| 5 | Silent alteration at ingestion | Clamping (`QWATT:ingest/lib/normalize.js:196-203`); host-zone CSV parsing; optional clock check | Wrong data can become accepted data with no trace. |
| 6 | No correction path at any level | A judged slot cannot be submitted again; a verifier refusal excludes a batch's energy for good (`QWATT:anchor/recovery.test.js:903`); the contract total cannot decrease and a consumed range cannot be voided (`soroban:contracts/qwatt-issuance/src/lib.rs:350-352`, `:404-406`); no dispute or supersession object exists | An error found later, in either direction, cannot be corrected in the record. A meter exchange, an estimated reading or a late distributor correction would have no place to go. |
| 7 | The data model fits one topology | One record for a pair of meters on one generation path (`QWATT:protocol/interval.schema.json:4`); no measurement point, direction, battery or consumption (§10.1) | The planned pilot, a non-exporting hybrid inverter with a battery (§3), cannot be represented. Battery discharge and grid import cannot be told apart from generation (DQ-024, DQ-025). |
| 8 | Legacy assets and public claims | §8, §9 | Public material contradicts the disclaimers and reads as an energy-denominated asset with a price. |
| 9 | Contract design | §8 | No correction or migration path; unbounded relay and governance authority; state expires without a keeper; a lost `responsible` key strands a site. |
| 10 | Single authoring process, advisory CI | §5, §7 | Errors shared by code and tests are not caught. Unreviewed merges are possible. |
| 11 | Availability and monitoring | §6 | A personal computer carries the verifier and its own watchdog. The 2-hour rule was broken on 27 Dec. A proposer-host outage loses intervals for good, because nothing is buffered at the source or backfilled (`QWATT:live/run.js:43-45`). |
| 12 | Key management | No rotation or revocation; an exposed key is still a signer of the first account; "one lost key freezes the signer set" (`QWATT:docs/RUNBOOK.md:202`) | A lost or exposed key cannot be handled without breaking verification of past anchors. |
| 13 | Evidence durability | Testnet resets erase accounts (`QWATT:terminos.html:87`); the RPC keeps contract events about 7 days (`QWATT:archive/README.md:3`); one GitHub organisation; one Horizon instance, read without a check against ledger headers | The record depends on services the project does not control and on the same two operators. |
| 14 | Evidence is public by construction | Feeds with raw samples go to public GitHub repositories (EX-35); the cumulative energy of a site is written on a public ledger every hour (§8) | Harmless for a simulator. For a home, an interval profile shows when the home is occupied. Whether it is personal data under Chilean law is TO VERIFY (Chilean data-protection counsel; doc 03 §3.16). A public repository history and a ledger entry cannot be withdrawn. |
| 15 | Scope of duplicate prevention | One chain, one deployment; the v3 check tests only site-identifier uniqueness (`QWATT:assets/qwatt-reconcile3.js:337-349`); one batch can be accrued to two sites (`soroban:docs/TOKEN-POLICY.md:76-79`) | "Counted once" holds only within one configured set inside QWATT. |
| 16 | Duplicated protocol code and documentation drift | Four canonicalisers, two Merkle rules, two Stellar SDK versions (`QWATT:anchor/package.json:12`; `QWATT:relay/package.json:12`); totals parsed with `Number()` (`QWATT:anchor/chain.js:27`); stale statements (`QWATT:archive/README.md:42`; `QWATT:docs/RUNBOOK.md:588`); no statement of work in either repository (`QWATT:docs/DELIVERABLE-1-EVIDENCE.md:95`) | Implementations and documents can drift apart. Totals are exact only up to 2^53 − 1 mWh. |

## 13. Vocabulary mapping

| Existing term | Study term | Note |
|---|---|---|
| *Constancia*, statement | Evidence statement | Internal record. Never a certificate |
| *Lote* (batch); interval record | Batch; Interval | Kept; a per-device Reading is new |
| Raw samples file | Raw evidence object | Private by default in the proposed V1 |
| *Filtros*, gates G0 to G3 | Deterministic validation rules DQ-nnn | Mapping in doc 06a |
| *Anclar*, anchor | Anchor of a checkpoint | The proposed V1 anchors a checkpoint over site log heads |
| *Verificador independiente*, independent verifier | Technical verifier | "Independent" only if organisationally independent |
| *Tercer firmante*, *suplente*, stand-in | External third signer | Must be named (ADR-021) |
| *Rechazo*, refusal | `REJECTED` interval, refused batch, refused transaction | The existing word has three meanings |
| *Conciliación*: RECONCILED, PENDING, BROKEN | Reconciliation of public artefacts | Not the Layer 4 reconciliation against a third data source |
| *Escalera de garantía*, assurance A0 to A4 (`QWATT:docs/VERIFICATION-MODEL.md:187-191`) | Measurement evidence tier T0 to T4 | A0 = T0. A1 = T1. A2 ≈ T2 only where one of the two instruments is a type-tested meter with a declared class read from its own register; two unclassed instruments that agree stay at T1. A4 is partly T3 (calibrated, sealed, commissioned) and partly a review status. T4 is new. The word "assurance" is dropped because it collides with ISO assurance vocabulary |
| A3 "co-signed" | Authorization level `two-party` | A separate dimension, not a tier |
| Contract levels `LEVEL_A0`, `LEVEL_A1`, `LEVEL_A2` (`soroban:contracts/qwatt-issuance/src/lib.rs:37-39`) | No study term | A second definition of A2 ("two meters, min(A,B)", no sun witness). Code identifiers only |
| `retire`, mint, burn | "Mark a range as claimed" | Code identifiers only |
| QWATT asset, `QWA0SIM`, "1 QWATT = 1 MWh", "mining", QWATT-C | Legacy testnet assets and August vocabulary | Retired (ADR-024) |
| Site `responsible` | Not `site_owner` or `attribute_owner` | A control key, not an ownership record |
| D-n, V3-n, OD-n, DV-n, FD-n (repository) | ADR-nnn, "study FD-nn" | Unrelated series |
| T1 to T19 (contract threat list) | Study threats `T-01`… (doc 10); tiers T0 to T4 | Three unrelated series with similar labels. This document writes "threat list T1 to T19" for the repository's |
| "Asset rules v1" (site), "QWATT Token Policy v1" (contract repository) | The contract's twenty rules | One document under two names. "Token" only when describing the existing contract |
| Proposer, verifier (hosts and keys) | `platform_operator` acting in two functions | Both are QWATT as platform operator. Neither is the I-TRACK role of the same name, which QWATT does not hold (doc 11 §2; doc 12) |

## 14. TO VERIFY

Identifiers `TV02-nn` are local to this document. Doc 17 consolidates them as `OQ-nn`.

| ID | Question | Who can answer |
|---|---|---|
| TV02-01 | Does production serve exactly commit `78e8e3c`, and does the deployed `stellar.toml` equal the repository copy? Answered for content on 2026-12-31 by a check of this study (§9): 208 of the 209 files that a deployment of `78e8e3c` would serve, `stellar.toml` among them, were served with the content of the commit, and `package.json` answered 404. What remains: which commit the hosting service built from. | Founders, from the hosting deployment record. Anyone can repeat the content comparison with `tools/live-site-check.py` |
| TV02-02 | Who is the third signer, does one person hold both `GCA6…MBSD` and `GBXF…P3JP`, and what does the written confirmation of independence say? | Founders; the third signer (one message signed with both keys would settle the second point) |
| TV02-03 | Final result of the 14-day run, causes of the 28 Dec delays, results of the last four faults | Founders; final write-up after 7 Jan 2027 |
| TV02-04 | Did the watchdog and the outside check alert on 26 to 28 Dec? Is the outside check configured for this run? | Founders; GitHub Actions logs; the alert service's records |
| TV02-05 | Were the paper backups of the December keys tested? | Each key holder |
| TV02-06 | Where is the evidence for the 18 Dec kill tests, and will K6 be run? | Founders |
| TV02-07 | Who has administrator rights on the GitHub organisation, the feed repositories, the hosting account and the domain? Is `main` protected in the private contract repository and in the two evidence repositories? | Founders |
| TV02-08 | Which legal entity operates QWATT, and what is its relationship with the organisation named in the August code? | Founders |
| TV02-09 | Did the August 2026 hackathon or the Instawards terms create commitments about the asset, claims or deliverables? The statements of work, the `DESIGN.md` that CI cites and the "certification blueprint" named in the changelog (`QWATT:CHANGELOG.md:81`) are in neither repository. The name of that last document supports no conclusion about any accreditation pathway. | Founders, by supplying the documents |
| TV02-10 | Is the installer and permit sentence on the pilot page correct, and which regime applies to a non-exporting installation? | SEC; a licensed installer; doc 03 (VA-07) |
| TV02-11 | Legal relevance in Chile of energy-denominated testnet units and of the `stellar.toml` declaration | Chilean counsel |
| TV02-12 | Do the keys of the two August issuer accounts (`GDN6…LT46`, `GC5F…O3SX`) still exist, and who holds them? The key register has no row for them. | Founders |
| TV02-13 | Can archived contract entries be restored with existing tooling, who extends state before about 25 Jan 2027, and is there a procedure to redeploy the contract and replay accruals after a testnet reset? | Founders; doc 09 |
| TV02-14 | Closed on 2026-12-30 by a check of this study (§6): in the seven-day run, `clock_skew_s` is the only field that differs between the 168 published batches and their replayed twins, apart from the three hash values derived from it. | Anyone can repeat it, with the public feed and the simulator seed |
| TV02-15 | Closed on 2026-12-30 by a check of this study (§5): `npm test` passes end to end on a full-history clone at `78e8e3c` with Node 24.14.1 (exit 0). | Anyone can repeat it |
| TV02-16 | Will the GPL-3.0 package bundled in an August file stay in the MIT repository (`QWATT:CHANGELOG.md:273`)? | Founders; counsel |
| TV02-17 | Is the project's canonical JSON byte-identical to RFC 8785 output for every valid record? Not tested. | Anyone, by running an RFC 8785 library over the conformance vectors; doc 09 |
| TV02-18 | Do the in-repository fakes of Horizon and of the RPC behave as the real services do in the tested scenarios? | Anyone, by running the same scenarios against a local Stellar node |
| TV02-19 | Do the committed dataset files equal a fresh conversion of the 30 source files named in the provenance record? | Anyone, by downloading the source files and comparing hashes |
| TV02-20 | Has any device operated by the team ever been read, on the bench or by the August rig (`QWATT:mining-rig/miner.js`)? The repositories say no for the pipeline and are silent on the rig. | Founders; a captured frame log would settle it |
| TV02-21 | Does the planned outside reproduction of three proofs take place (4 to 12 Jan 2027), who performs it, and what does the signed note say? | Founders; the reviewer |
