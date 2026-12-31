# 05 · Complete System Architecture — Version 1

| | |
|---|---|
| Document type | Proposed design, Version 1 |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Reviewed in doc 14 and revised in doc 15. Where they differ, doc 15 prevails. |
| Version 2 disposition | Context, containers, data model and state machines are replaced by doc 15 §5. Sections 2, 3.1 and 13 remain reference. Layer 14 screens are deferred behind EG-8. See doc 15. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

## 1. Purpose, reading guide and strategic position

### 1.1 Purpose

This document assembles the domain documents into one system. It owns the system context, the containers, the components of the core application, the data flows, the trust boundaries, the entity overview, the sequence diagrams, the layer map and Layer 14 (applications). It defines no schema, state transition, rule, role or key procedure: those belong to the documents named in each section, and where this document repeats one of their diagrams it repeats the overview only. Doc 05a holds the engineering specification (database schema, endpoints, events, authentication, deployment).

Version 1 specifies all fourteen layers as a reference architecture, because the brief asks for it. It is not a build plan. Doc 14 reviews it and doc 15 cuts it down; section 14.1 lists what is already known to be more than two founders need at first.

### 1.2 Reading rules

- **Three kinds of statement.** What exists today is cited to the repositories as `QWATT:path:line` or `soroban:path:line`, or marked "exists" in a diagram or table. What research found is cited `[R<n>:<ID>]`. Everything else is proposed and written with "will" or "must". A box in a diagram is proposed unless its label or the table under it says otherwise.
- **Test inputs.** Every existing component was tested on a simulator, on declared files or on one public historical dataset. No physical meter has been read (`QWATT:ingest/README.md:115-116`). All network activity is on Stellar testnet. No party outside the project has reviewed any of it (doc 02 §4).
- **External facts.** Of the 666 sources in the study's register, 117 were fetched and read, 531 were seen only as search-result snippets and 18 are from memory. The primary sites (I-TRACK, Coordinador, CNE, SEC, GHG Protocol, ISO, IEC, EnergyTag) could not be opened. A snippet-level fact carries "(snippet-level, TO VERIFY)" on first use here. This document uses few external facts; the domain documents carry them.
- **Website.** The live site `https://www.qwatt.org` could not be opened on the study date. Existing pages are described from their source at commit `78e8e3c`. On 2026-12-31 the files served by the live site were compared with that commit and had its content (doc 02 §9); which commit the hosting service built from is TO VERIFY (founders; TV05-01).
- **Identifiers.** Rule, transition, control and key identifiers are those of the owning documents: `DQ-`, `SA-` (doc 06a); `RS-`, `N-`, `RC-`, `R-`, `I-`, `L-`, `E-`, `AS-` (doc 06); `X-`, `CL-`, `IC-`, `DC-` and the naming and labelling rules `N-1` to `N-5` and `L-1` to `L-7` (doc 08 §B.7; "doc 08 L-3" below always means a labelling rule, "L-3" alone a lot transition); `AL-` (doc 07); `SOD-`, `KC-`, `KR-`, `COI-`, `OC-` (doc 11); `P-`, `C-`, `M-`, `TL-` (doc 12). Two more series collide across documents and are read here as follows: `R-1` to `R-5` alone are the reading transitions of doc 06 §5.3, and "doc 08 R-n" is a rule of doc 08 §B.4; `C-1` to `C-9` are the confirmation checks of doc 12 §4.2, not the canonical-form rules of doc 09 §5.1. Identifiers defined here: trust boundaries `TB-01` onward, screens by prefix (`SO-`, `VA-`, `EB-`, `PU-`, `AD-`), interface rules `UX-1` onward, and open points `TV05-01` onward.

### 1.3 Strategic position

QWATT is designed as evidence and verification infrastructure, not as a certificate issuer: Model E as the structure, with Model B (evidence packaged for a recognised issuer, registrant or auditor) and Model C (verification tooling for third parties) active from the start, Model D a later read-only calculation module, and Model A rejected for the planning horizon (ADR-001). Doc 04 §6 owns the argument; nothing in this architecture gives QWATT a part in issuing, holding, transferring or redeeming a certificate, and no component is designed to acquire one.

### 1.4 Names used in interfaces

Two naming collisions were raised by doc 12 (TV12-22) and are settled here for every interface, export and page. Role identifiers and state names do not change.

| Collision | Rule for display |
|---|---|
| The role identifier `platform_operator` reads like the I-TRACK role "Platform Operator" [R8:S04] (snippet-level, TO VERIFY) | Interfaces will show the display name "QWATT (operator)" and, for a person, "QWATT operator person". The I-TRACK role is always written in full as "I-TRACK Platform Operator (an accredited role QWATT does not hold)". The bare words "Platform Operator" will not appear on any screen |
| "Reconciliation" names four different reports, three of which use the verdict words RECONCILED, PENDING and BROKEN | Each report has a fixed title, and a verdict word is never shown without it: **Source reconciliation** (Layer 4: the authoritative meter against other sources, checks RC-1 to RC-5; doc 06 §5.5); **Anchor reconciliation** (public feed against ledger anchors; exists, `QWATT:assets/qwatt-reconcile.js:2-4`, verdicts at `:24-27`); **Contract reconciliation, testnet** (contract events against anchors; exists, `QWATT:assets/qwatt-reconcile3.js:8-30`); **Registry reconciliation** (QWATT's mirror against registry exports; doc 12 §4.5) |
| `PENDING` is an anchor verdict, a package verdict (doc 09 §9.5), a sync status (doc 12 §5.5) and part of three state names (`PENDING_APPROVAL` of a lot; `PENDING_VALIDATION` and `PENDING_EXTERNAL_ISSUANCE` of a certificate tracking record) | Always shown with its object: "anchor pending", "package verdict PENDING", "external sync pending". A state name is shown whole and never shortened to "pending" |
| "Verifier" names a role (`technical_verifier`), a host (the second operator service) and a program (the offline verifier) | "Technical verifier" for the role; "second operator service" for the host (doc 11 SOD-05); "offline verifier" or "toolkit" for the program. "Independent verifier" is not used for any of them |

## 2. Architectural principles and the mechanisms that implement them

The ten principles are those of the brief (§6). Each is tied to a mechanism that can be tested, and to the document that defines it. All mechanisms are proposed unless the last column says otherwise.

| # | Principle | Mechanism in Version 1 | Owner | Exists today |
|---|---|---|---|---|
| 1 | Physical measurements are not automatically trustworthy | A measurement evidence tier T0 to T4 derived per interval from recorded evidence, never asserted; one authoritative source per quantity, with a second source and the checks RC-1 to RC-5; deterministic rules `DQ-001` to `DQ-032` that can quarantine or reject; statistical detectors that can only quarantine; the tier caps what an evidence statement may say | Doc 06 §3, §5.5; doc 06a | Gates G0 to G3 on simulated input (`QWATT:protocol/gates.spec.json:47-82`); no tier field |
| 2 | Cryptographic integrity is not equivalent to physical accuracy | Three independent dimensions on every record: tier (how measured), authorization level (who signed), review status (who reviewed), each computed (doc 11 SOD-03, SOD-04, SOD-09). Every verification report ends with a fixed limits statement. A gateway signature is described as attesting what the gateway read | Doc 09 §5.5, §9.5; doc 11 §6 | The check page states its limits (`QWATT:verificacion.html:352`) |
| 3 | Renewable generation does not automatically establish attribute ownership | Plant owner, electricity seller and buyer, and attribute owner are three recorded facts, none derived from another. Two eligibility assessments attach to an approved lot, apart from approval; their result is computed from checklist items; `UNDETERMINED` counts as ineligible (ADR-017) | Doc 08 §A.3 to §A.6 | Nothing; a `responsible` key per site is a control key, not an ownership record (doc 02 §13) |
| 4 | Energy attribute certificates are not automatically carbon offsets | The carbon engine is a separate module with read-only access to energy data. No emission quantity enters a reading, lot or evidence statement. Machine-readable outputs carry `record_class` (doc 08 L-5), and no list or total mixes internal records with external certificates (doc 08 L-3) | Doc 07 §1.3, §10.1; doc 08 §B.7 | Disclaimers and a site test that bans carbon terms (`QWATT:ops/site.test.js:373`) |
| 5 | Avoided emissions are not equivalent to verified carbon credits | The avoided-emission estimate is one named method, disabled by default, shown only with its labels, never netted against an emissions figure and never expressed as a unit that could be held or transferred | Doc 07 §3.6, §10.1 | Nothing |
| 6 | Internal duplicate prevention does not guarantee cross-registry duplicate prevention | Within QWATT: lots as ranges on an approved generation counter, exclusion constraints on slots, ranges and position claims. Across registries: declarations per period, `device_claim_status` and `period_claim_status`, registry reconciliation where an export exists, and fail-closed status when the external position cannot be read. Every sentence about duplicates carries the scope "within QWATT" | Doc 08 §C.3, §C.4, §C.7; doc 12 §7 | A range consumed once per contract deployment (`soroban:contracts/qwatt-issuance/src/lib.rs:402-416`); no registry link |
| 7 | Hourly energy evidence does not automatically constitute a recognised granular certificate | The allocation ledger is an accounting view in integer Wh. Naming rule N-5 forbids calling an hourly record a granular certificate; no scheme label or logo is displayed | Doc 07 §9; doc 08 §B.7 | Hourly batches of generation only |
| 8 | An immutable record must still support corrections and disputes (the brief's wording; the study's term is "append-only and tamper-evident") | Records are append-only and tamper-evident, and are corrected by supersession (ADR-008): interval versions, holds, correcting lots with a correction record, dispute records, holds on certificate tracking records. A package carries the site log up to its `status_as_of`, so a later correction cannot be left out | Doc 06 §5.2, §5.8, §5.12; doc 11 §9.2; doc 09 §9.4 | No correction path at any level (doc 02 §12, rank 6) |
| 9 | Public verification must not expose confidential commercial or personal information | The ledger carries one checkpoint hash and no site, device, person or energy value. Packages exist in a public and a confidential variant over the same roots; withheld objects appear as salted commitments. Household interval values are published only with the site owner's consent; without it the public feed carries body hashes only (ADR-020) | Doc 09 §5.6, §6, §9.4; doc 11 §10.1 | The opposite: raw samples in public repositories and a site's cumulative energy on the ledger each hour (doc 02 §12, rank 14), for simulated sites only |
| 10 | Blockchain should only be used where it provides measurable architectural value | The system of record is PostgreSQL with object storage. A public ledger is used for one thing: fixing a checkpoint hash and its order under two of three signatures (ADR-009, ADR-010). The Soroban contract is off the critical path (ADR-011), and doc 09 lists five conditions that would all have to hold before a contract adds value. Section 14.2 states, layer by layer, whether a ledger is used | Doc 09 §3.5, §4 | Per-batch anchoring and a testnet contract, both in use on simulated data |

## 3. Layer map

### 3.1 What "independently testable" means here

The brief asks for independently testable layers. Version 1 applies four rules.

1. **Declared objects.** Each layer has a declared set of input objects and output objects. Every object is content-addressed and names its schema version; decisions also name the rule-set or methodology version (doc 05a §4.1).
2. **Fixture in, bytes out.** A layer's test supplies recorded input objects and compares the output objects byte for byte with expected ones. No other layer runs: the layer upstream is replaced by fixtures, and nothing downstream is needed. The existing conformance suite already works this way for the gates: 31 pinned cases (`QWATT:protocol/conformance/cases.json:3`) bound to the gate specification by a runner that reports 40 passed checks (`QWATT:protocol/conformance.test.js:4`; doc 02 §4, EX-01, EX-08; doc 02 §5).
3. **No reach-through.** A layer reads another layer's output only through that layer's published objects and events, never through its storage (section 6.2 gives the module rule that enforces this).
4. **No compensation.** A downstream layer treats its input as given. It does not repair an upstream defect; it refuses, holds or labels.

Two qualifications. Layers 8 and 12 are not pipeline stages: they are constraints and decisions applied inside other layers, and they are tested as tables of cases. Layers 3 and 4 interleave at run time: reading-level rules run at ingestion, normalisation follows, interval rules run on normalised intervals, and reconciliation follows validation (doc 06a §2.2; doc 06 §5.1). Each is still tested alone, because the hand-over between them is a stored object: a reading, an interval version or a decision record.

### 3.2 Responsibility and interfaces

| Layer | Responsibility | Inputs | Outputs | Interface to the next layer |
|---|---|---|---|---|
| 1 Physical measurement | Produce a quantity from an instrument whose identity, class, position and seals are recorded | Electrical quantities at a measurement point | Register values, device identity and status words; commissioning, seal and calibration records | The device's own protocol on a local bus, plus the registered device profile and commissioning record (doc 06 §3.8) |
| 2 Ingestion | Receive bytes over an authenticated channel, store them unchanged, turn them into canonical readings exactly once | Device payloads, files, vendor or operator API responses, spool segments | Raw evidence objects; readings in `ACCEPTED`, `REJECTED_SCHEMA`, `REJECTED_AUTH` or `DUPLICATE`; receipts | `qwatt.reading` v2.0.0 with `raw_ref` and ingestion flags (doc 06 §4.4, §4.9) |
| 3 Validation | Decide, by versioned rules, whether a reading or interval may be used | `ACCEPTED` readings, `NORMALIZED` intervals, site configuration, device profile, device events | One decision record per rule and subject; the outcome that the owner of the subject applies as interval state `VALIDATED`, `QUARANTINED` or `REJECTED` (6.2, rule 1) | Decision records with rule ID, rule-set version, severity and inputs hash (doc 06a §2) |
| 4 Reconciliation and approved generation | Turn readings into intervals, compare sources, form lots, obtain signed approval, advance the counter, correct by supersession | Readings, decisions, second and third sources, signatures | Interval versions; reconciliation reports; lot proposals; approved lot documents; correction and dispute records; AGC positions | The approved lot document and its hand-off facts (doc 06 §5.10); one evidence-log event per transition (doc 06 §5.3) |
| 5 Cryptographic evidence | Fix what was recorded, in what order, signed by which keys; publish a commitment others can check | Events and envelopes from every module | Log entries, log heads, checkpoints, anchor records, key registry events | Public feed files and one `manage_data` entry per checkpoint (doc 09 §5.6) |
| 6 Attribute ownership and eligibility | Record ownership facts and assess eligibility on documents | Approved lots, declarations, contracts by hash, registry bindings | Eligibility assessments (`elig_`) and their application to lots | `attribute_eligibility` and `certificate_eligibility` per lot (doc 08 §A.4) |
| 7 Certificate tracking | Mirror the lifecycle of an external certificate; prepare issuance candidates | Eligible lots, free AGC positions, external confirmations | Certificate tracking records, their holds and sync status | A candidate and its support pack to Layer 13; state changes only on confirmations returned by it (doc 08 §B.4) |
| 8 Double counting control | Make each duplicate of doc 08 §C.2 either impossible within QWATT or visibly unresolved outside it | Keys and ranges of every claiming object; declarations; registry exports | Constraint violations refused; claim-status values; fail-closed holds | The position-claim relation and the claim-status fields read by Layers 7, 10 and 13 (doc 08 §C.3; doc 12 §7.2) |
| 9 Carbon accounting | Compute labelled emission figures reproducibly | Approved lots, consumption record sets, allocation records, CTR states, factor versions | Calculation runs (`calc_`) | Run records with input content IDs and versions (doc 07 §7.1) |
| 10 Matching | Allocate generation positions to consumption without overlap | Lots with `r0`, consumption record sets, eligibility, CTR states and holds | Allocation records (`alloc_`), run records | The allocation ledger read by Layer 9 and by the buyer interface (doc 07 §8.4) |
| 11 Independent verification | Let a third party check a package without QWATT | A package, trust roots obtained elsewhere, optionally a ledger source | A report with per-check results, verdict, depth and limits | The report file; it changes no state (doc 09 §9.5) |
| 12 Governance, identity and permissions | Decide who may do what, bind every act to a person and a key, compute levels and review status | Organisations, persons, keys, role assignments, relationship declarations, signed requests | Allow or deny decisions; key registry; computed authorization level and review status | An authorisation decision consumed by every module, and the key registry consumed by Layer 5 (doc 11 §3, §6) |
| 13 Registry interoperability | Hand evidence to an account holder in a registry and take back what the registry confirmed | Candidates, packs, declarations, uploaded registry documents | Submissions, external confirmations, registry reconciliation runs | `RegistryPort` operations P-1 to P-11 (doc 12 §3.2) |
| 14 Applications | Give each role the workflows it needs and no others | The application API | Signed requests; views and exports | Section 12 |

### 3.3 Isolation test, components, reuse and status

Status is the class of the layer's defining capability as doc 02 §10 assessed it, followed by the class of the Version 1 design where they differ. Phases are those of the brief (§11) and are indicative; doc 16 owns the roadmap. A citation without a line number names a whole file.

| Layer | How it is tested in isolation | Components | Existing code reused | Status | Phase | Owner |
|---|---|---|---|---|---|---|
| 1 | Bench comparison of the meter's register against a reference over a known load; identity read-back; a commissioning record signed by the installer. No software layer is involved. Not done: no hardware exists | Generation meter (at the inverter's AC output for a PV-only inverter; at the PV input, as `GEN_DC`, for a DC-coupled hybrid inverter: doc 06 §3.5, §3.10), inverter as second source, distributor meter as third reference, enclosure and seals | None. A pilot plan page (`QWATT:piloto.html:235`) and two bench register maps, both of which integrate power (`QWATT:ingest/maps/pzem-017.json:19`, `QWATT:ingest/maps/epever-tracer.json:20`) | `Proposed`; calibration `Requires independent accreditation` | 3 | Doc 06 §3; doc 13 |
| 2 | Recorded payloads in, expected readings out, byte for byte; replay, conflict and fork vectors for the idempotency key and the spool chain; the cross-adapter equivalence harness | Gateway agent, ingestion API, adapters, raw evidence store, site and device registry | Modbus TCP, HTTP and CSV adapters (`QWATT:ingest/adapters/modbus.js:37-90`, `QWATT:ingest/adapters/http.js:50-61`, `QWATT:ingest/adapters/csv.js:51-56`); harness (`QWATT:ingest/harness.js:4-6`) | `Partially implemented`; reading schema, authentication and spool `Proposed` | 1; gateway on hardware 3 | Doc 06 §4 |
| 3 | The engine is a pure function of rule set, parameter set and content-addressed inputs, with no clock, network or store (doc 06a §2.1): for each rule the unit test and the adversarial test of doc 06a as vectors; replay of the simulator's fault schedule against its expected-refusal list | Rule engine, rule sets, parameter sets, decision store | Gate engine and specification (`QWATT:assets/qwatt-gates.js:102-202`, `QWATT:protocol/gates.spec.json:47-82`); reason registry (`QWATT:protocol/reasons.json:2`); fault schedule (`QWATT:live/schedule.js:30-37`) | `Partially implemented`; rule catalogue `Proposed` | 1 | Doc 06a |
| 4 | An independent integer reference model of the counter, compared with the implementation on the worked examples of doc 06 §5.7 and §5.9 and on seeded random sequences of approvals, corrections and withdrawals; the three invariants of doc 06 §5.3 under concurrent transactions | Normaliser, reconciliation job, lot service, AGC, correction and dispute services | Interval builder, to be redesigned (`QWATT:ingest/lib/normalize.js:187-228`); the reference-model method of the contract repository (`soroban:model/model.mjs:3-5`) | `Partially implemented`; lots and corrections `Proposed` | 1 to 2 | Doc 06 §5 |
| 5 | Conformance vectors for the canonical profile, the Merkle tree and the signature envelope; log-chain and checkpoint tests against in-repository fakes of the ledger; rotation, revocation and succession drills on testnet | Evidence log, checkpoint builder, anchoring proposer service, second operator service, key registry | Canonical JSON and hashing (`QWATT:protocol/evidence.js:31-54`); anchoring transaction and rebuild-and-compare (`QWATT:anchor/tx.js:86-102`, `QWATT:anchor/tx.js:121-168`); fakes (`QWATT:anchor/fake-horizon.js:2-4`) | `Partially implemented`; log, checkpoint and envelopes `Proposed` | 1; drills 2 | Doc 09 §5 |
| 6 | The result rule as a pure function over item results; one fixture per condition of doc 08 §A.6; expiry and re-assessment triggers | Declaration intake, eligibility assessor, document store | None | `Proposed` | 6 | Doc 08 Part A |
| 7 | Table tests: every pair of state and confirmation kind gives the transition of doc 08 §B.4 or a refusal; doc 08 rules R-1 to R-5; holds never change a state | CTR service, candidate selector, confirmation applier | None. The statement format is reused for evidence statements, not for CTRs (`soroban:statements/statements.mjs:59-66`) | `Proposed` for the mirror; the external certificate `Requires regulatory or registry authorization` | 6 | Doc 08 Part B |
| 8 | Concurrent transactions that try to claim overlapping slots, ranges or positions, one of which must fail; the offline verifier recomputing the same exclusions from a package | Database constraints, position-claim relation, claim-status fields | The contiguous-range rule of the contract as a precedent only (`soroban:contracts/qwatt-issuance/src/lib.rs:402-416`) | `Partially implemented` within one chain and one deployment; cross-registry control `Requires external integration` | 1 within QWATT; 6 across registries | Doc 08 Part C |
| 9 | A stored run re-executed from its recorded inputs gives the same bytes; the factor registry refuses an overwrite; each formula against hand-computed cases | Factor registry, calculation engine | None | `Proposed` | 4 | Doc 07 §3 to §7 |
| 10 | The worked example of doc 07 §8.8 as a fixture; invariants AL-1 to AL-7; the same inputs and ledger state give the same records | Matching engine, allocation ledger, consumption record sets | None | `Proposed`; consumption data `Requires external integration` | 4 | Doc 07 §8 |
| 11 | A valid package and a set of single mutations of it, each with the check that must fail; verdict and exit code per case; no network | Offline verifier, verification pages, package format | Feed verifier and CLI (`QWATT:batch/verify.js:179-302`, `QWATT:batch/verify-cli.js:3`); anchor reconciliation (`QWATT:anchor/reconcile-cli.js:3`); recomputation from raw samples (`QWATT:live/rederive.js:7-8`); browser pages | `Implemented but not independently verified`; package and toolkit `Proposed` | 2; second implementation 5 | Doc 09 §9 |
| 12 | The permission matrix as a table of role and action pairs; separation-of-duties rules evaluated on the person behind a key; review status computed from fixture signatures | Identity and access module, key registry, relationship register | Account policy 2/2/3 (`QWATT:anchor/tests-abcd.test.js:2`; read back by the anchor reconciliation, `QWATT:assets/qwatt-reconcile.js:15-17`); signing without reading a secret (`QWATT:anchor/signer.js:4-7`); the site claim linter (`QWATT:ops/site.test.js:330`) | `Partially implemented`; roles and permissions `Proposed`; external parties `Requires external integration` | 1; external parties 3 and 5 | Doc 11 |
| 13 | Contract tests of the port against a fake registry; the `manual` adapter driven by recorded documents; time limits expiring into `UNKNOWN`; checks C-1 to C-9 | `RegistryPort`, three adapter types, outbox, confirmation intake, reconciliation job | None; the `SOURCE_DOWN` convention of the watchdog (`QWATT:ops/watch.js:272-273`) | `Requires external integration`; design `Proposed` | 6 | Doc 12 |
| 14 | Each numbered workflow of section 12 run against the application API with seeded fixtures; every empty and error state of section 12 asserted; the banned-term test applied to application strings and export templates | Five interfaces over one API | Static pages and their protocol bundle (`QWATT:verificacion.html:352`, `QWATT:assets/qwatt-protocol.js:1-3`); site linter | `Partially implemented` (public pages only); authenticated interfaces `Proposed` | 1 to 2 operator and verifier; 2 public; 3 site operator; 4 buyer; 6 registry screens | This document, section 12 |

## 4. System context

The diagram shows QWATT and every external actor and system. Each label says what exists on the study date. No external party in it has been engaged: the repositories record no contact with a registry, an issuer, an auditor, a laboratory, a distributor or an installer (doc 12 §1.2; doc 11 §6.2).

```mermaid
flowchart TB
  subgraph SITE["Site"]
    DEV["Meter, inverter, battery<br/>planned, not installed"]
    GWY["Gateway agent<br/>proposed"]
  end
  SOW["Site owner and attribute owner<br/>none registered"]
  MOP["Meter operator and installer<br/>not engaged"]
  CAL["Calibration laboratory<br/>not engaged"]
  DIS["Distributor<br/>no data access yet"]
  SYS["System operator<br/>no data access yet"]
  VEN["Inverter vendor API<br/>no connector"]
  QWA["QWATT system<br/>pipeline exists, simulated input only"]
  RGT["Registrant or account holder<br/>none"]
  ISS["Recognised issuer and registry<br/>no contact"]
  AUD["Independent auditor<br/>not engaged"]
  BUY["Energy buyer<br/>none"]
  LED["Public ledger<br/>Stellar testnet, in use"]
  TSA["Time-stamp authority<br/>optional, not used"]
  EAS["External anchor signer<br/>key exists, holder unnamed"]
  PUB["Public observer<br/>pages exist"]

  DEV -->|"register values on a local bus"| GWY
  GWY -->|"signed readings and spool segments"| QWA
  MOP -->|"installs, seals, signs commissioning record"| DEV
  CAL -->|"calibration certificate for the meter"| MOP
  SOW -->|"declarations, consent, data grants"| QWA
  DIS -->|"bill or meter data, through the owner"| QWA
  SYS -->|"measurement data, where a plant is in settlement"| QWA
  VEN -->|"second-source values, pulled under a grant"| QWA
  QWA -->|"evidence package and support pack"| RGT
  RGT -->|"issue request, own credentials"| ISS
  ISS -->|"confirmations, to the account holder"| RGT
  RGT -->|"uploads the registry document"| QWA
  QWA -->|"confidential package"| AUD
  AUD -->|"signed review"| QWA
  AUD -.->|"volume verification, if the scheme requires"| ISS
  QWA -->|"allocation views and reports"| BUY
  BUY -->|"consumption data, redemption statements"| QWA
  QWA -->|"checkpoint hash, 2 of 3 signatures"| LED
  EAS -.->|"stand-in signature, signer changes"| LED
  QWA -.->|"checkpoint hash"| TSA
  QWA -->|"public packages, feed, pages"| PUB
  PUB -->|"reads anchors"| LED
```

| Actor or system | QWATT role name | What it supplies or receives | State on 2026-12-30 |
|---|---|---|---|
| Site and its devices | `data_provider` (the gateway as an enrolled device) | Register values, device identity, status | `Proposed`. No physical meter has been read; the pilot is "planned, not installed" (doc 02 §3) |
| Site owner; attribute owner | `site_owner`; `attribute_owner` | Consent, data grants, ownership declarations, authorisation of an issuance request | `Proposed`. Whether a founder owns the planned pilot home is TO VERIFY (doc 11 TV11-02) |
| Meter operator and installer | `meter_operator` | Installation, seals, commissioning record | `Requires external integration`; not engaged |
| Calibration laboratory | none (supplies a document to the meter operator) | Calibration certificate for tier T3 | `Requires independent accreditation`; not engaged. INN is reported as the accreditation body [R5:S79] (snippet-level, TO VERIFY) |
| Distributor | `data_provider` | Bill or meter data for the point of connection | `To verify`: access path unknown (doc 06 TV06-03) |
| System operator | `data_provider` | Settlement measurement data for plants in settlement | `To verify`. A third-party catalogue reports a measurement API [R1:F18] (fetched, third party); official terms not read [R1:S39] |
| Inverter vendor API | `data_provider` | Second-source values | `Requires external integration`; no connector exists |
| Registrant or account holder | `site_owner` or `attribute_owner` acting in the registry | Lodges requests; uploads registry documents | None. Under I-REC(E) only a Registrant is reported to register a device and request issuance [R3:S6] (snippet-level, TO VERIFY) |
| Recognised issuer and registry | `certificate_issuer`; `registry_administrator` | Decide and record; the only source of certificate state | `Requires regulatory or registry authorization`. For Chile the I-REC(E) Issuer is reported as SCX [R3:S8] [R3:S27] and RENOVA is operated by the Coordinador [R1:S21] (snippet-level, TO VERIFY). No contact |
| Independent auditor | `independent_auditor` | Signed review with its own scope | `Requires external integration`; accredited verification `Requires independent accreditation`; not engaged. Never a founder (doc 11 SOD-02) |
| Energy buyer | `energy_buyer` | Consumption data; receives allocations and reports | `Proposed`; none exists |
| Public ledger | none | Order and upper-bound time for a checkpoint hash | Exists on testnet: per-batch anchors of simulated runs (doc 02 §8). Nothing on mainnet (ADR-022) |
| External anchor signer | none: a custody function (doc 11 SOD-06) | Stand-in signature; third signature on signer changes | The third anchoring key signed two drill transactions on throwaway accounts and no anchor of a counted run; its holder is unnamed in the repositories, by a repository rule (doc 02 §7; doc 11 §1.3) |
| Time-stamp authority | none | A second anchor for a checkpoint hash | Optional and not used today. Doc 09 §4.1 (item 5) recommends a second anchor before `ENV-C`: first a proof that needs no agreement with anyone, then an RFC 3161 time-stamp once the question of its legal weight in Chile is answered (TO VERIFY: Chilean counsel; doc 09 TV09-12). No provider has been approached |
| Public observer | `public_observer` | Reads public packages and pages; runs the offline verifier | Verification pages exist (doc 09 §9.1); no recorded use by an outside party (doc 02 §10) |

## 5. Containers and trust zones

### 5.1 Diagram

One codebase is proposed for everything QWATT operates (ADR-002). The containers below are processes, stores or programs; the subgraphs are trust zones. Arrows show the direction in which data is sent. The pending anchor transaction with the proposer's one signature travels through the public feed, not over a private channel between the two operator services (doc 09 §5.6).

```mermaid
flowchart LR
  subgraph ZS["Zone S: site"]
    DEV["Devices<br/>local bus"]
    GWA["Gateway agent<br/>signed spool"]
  end
  subgraph ZX["Zone X: external institutions"]
    SRC["Distributor, system operator,<br/>vendor API"]
    RGY["Registry and Issuer"]
  end
  subgraph ZU["Zone U: users' own devices"]
    UIS["Role interfaces<br/>web client, personal keys"]
  end
  subgraph ZE["Zone E: operator edge"]
    ING["Ingestion API"]
    APP["Application API"]
  end
  subgraph ZC["Zone C: operator core"]
    subgraph COR["Core modular monolith"]
      MIN["ingestion"]
      MVA["validation"]
      MRE["reconciliation"]
      MLO["lots and approvals"]
      MEV["evidence log and checkpoints"]
      MEC["eligibility and certificate tracking"]
      MRG["registry adapters"]
      MCM["carbon and matching"]
      MIA["identity and access"]
    end
    PGS[("PostgreSQL")]
    OBS[("Object storage<br/>versioning, object lock")]
    KMS["Service key<br/>non-exportable"]
  end
  subgraph ZA["Zone A: anchoring signers"]
    PRS["Proposer service<br/>operator person 1"]
    SOS["Second operator service<br/>operator person 2, other host"]
    EXS["External anchor signer<br/>own device"]
  end
  subgraph ZP["Zone P: public"]
    FEE["Public feed<br/>logs, checkpoints, packages"]
    WEB["Static site and<br/>verification pages"]
    LED["Stellar ledger"]
    SAN["Second anchor<br/>optional"]
  end
  subgraph ZV["Zone V: verifier's own machine"]
    CLI["Offline verifier CLI"]
    BRW["Browser running<br/>the verification pages"]
  end

  DEV --> GWA
  GWA -->|"TB-02"| ING
  SRC -->|"TB-03"| ING
  UIS -->|"TB-04"| APP
  ING --> COR
  ING -->|"insert only"| PGS
  ING -->|"put only"| OBS
  APP --> COR
  COR --> PGS
  COR --> OBS
  COR --> KMS
  COR -->|"checkpoint material"| PRS
  PRS -->|"TB-07"| FEE
  FEE -->|"TB-08"| SOS
  COR -.->|"non-public entry bodies, read only"| SOS
  SOS -->|"decisions, refusals, anchor records"| FEE
  SOS -->|"TB-09"| LED
  EXS -.->|"stand-in"| LED
  PRS -.-> SAN
  COR -->|"packages"| FEE
  FEE --> WEB
  FEE -->|"TB-11"| CLI
  WEB -->|"TB-12"| BRW
  LED --> BRW
  LED -.-> CLI
  COR -->|"pack, through the account holder"| RGY
  RGY -->|"TB-10"| APP
```

### 5.2 Containers

Technology is that of the study's Version 1 baseline (doc 05a §3.1); doc 05a owns versions, hosting and process layout. "Keys" names the custody entries of doc 11 §7.

| Container | Responsibility | Technology (proposed) | Zone | Keys held | Exists today |
|---|---|---|---|---|---|
| Gateway agent | Poll devices; read back device identity; stamp each read in UTC and record the clock's synchronisation state with it (doc 06 §3.7; `DQ-005`); write every reading and raw frame to a local append-only signed spool; deliver segments in order; keep them until receipted | Node.js on a small computer, reusing the existing adapters; hardware TO VERIFY (TV05-06) | S | KC-01 gateway device key | No. A plan names a Raspberry Pi 4 as gateway (`QWATT:piloto.html:235`) and says it signs each batch with its own key (`QWATT:piloto.html:239`) |
| Ingestion API | Authenticate the sender; store bytes as a raw evidence object before parsing; run steps 1 to 7 of doc 06 §4.1; return a receipt only after the readings and their log entry are committed | The ingestion module started as its own process with its own database login. That login can read the site, device and key registries, which it cannot change, and can insert raw-object rows, readings, device events, spool state and log entries; it can update or delete nothing and can read no lot, document, declaration or certificate tracking record (doc 05a §2.5). Its object-storage credential can put objects and cannot overwrite or delete them. A finding that needs an act elsewhere, such as the suspension of a gateway key after a forked spool chain, leaves it as an event that the core handles | E | None; verifies gateway signatures | Partly: an unauthenticated loopback HTTP adapter (`QWATT:ingest/adapters/http.js:134`) |
| Application API | Serve the four authenticated interfaces; verify the envelope on every state-changing request; apply the permission matrix | The core started as an API process behind a reverse proxy. It is core code with the core's database access: it is drawn at the edge because it terminates outside connections, not because it is isolated from zone C (5.3) | E | None | No |
| Core modular monolith | The nine modules of section 6, plus scheduled work: rule runs, normalisation, reconciliation, checkpoint building, registry time limits, matching and calculation runs | TypeScript on Node.js LTS, reusing the dependency-free JavaScript protocol core | C | Uses KC-02 through the key service | Partly: `protocol/`, `ingest/`, `batch/`, `live/` as separate scripts (doc 02 §2) |
| PostgreSQL | System of record: rows, states, constraints, the evidence log, the outbox | PostgreSQL with native range partitioning for readings and intervals (ADR-003); one schema and one role per module | C | None | No. Today the record is files in public GitHub repositories (doc 02 §4, EX-35) |
| Object storage | Raw evidence objects, uploaded documents, package archives | S3-compatible storage with versioning and object lock (ADR-004) | C | None | No |
| Service key | Sign log entries, statements and manifests | Key management service or hardware module, non-exportable (doc 11 KC-02; provider: doc 05a) | C | KC-02 | No |
| Proposer service | Publish the log entries, heads list and checkpoint that the core built; build the anchor transaction; sign it once; publish it as pending; never submit | The existing proposer, changed to anchor a checkpoint (`QWATT:anchor/proposer.js:39-41`). Doc 05a §11.5 places it on the server host, under a dedicated user: a compromise of that host then exposes this one key, which cannot anchor alone (TV05-02) | A | KC-06 proposer key, operator person 1 | Yes, for per-batch anchors on testnet |
| Second operator service | Read the feed at one commit and the ledger; run the six checks of doc 09 §5.6; log its decision, then co-sign and submit, or publish a refusal; publish the anchor record | The existing verifier, changed likewise (`QWATT:anchor/verifier.js:3-5`); on a host the first person does not operate, with its own publishing credential and no credential for the server host, the database or private storage beyond a read-only channel for non-public entry bodies (doc 05a §11.3, §11.5) | A | KC-06 verifier key, operator person 2 | Yes, on the second founder's own computer (doc 02 §2), which doc 05a §11.3 proposes to replace by an always-on host at another provider |
| External anchor signer | Stand in for the second operator service after running the published verifier; third signature on a signer change | The holder's own device | A | KC-07 | A key exists; no named holder (doc 11 §1.3) |
| Public feed | Static files: log entries or their body hashes, heads lists, checkpoints, pending transactions, decisions, anchor records, refusals, public packages, schemas, rule sets, key registry. This document follows the proposal of doc 09 §5.6: the heads list is published in full, and entry bodies are published unless the site owner has not consented, in which case body hashes only. That is a founders' decision still open (doc 09 TV09-24) | Static hosting with two writers that hold separate credentials: the proposer service and the second operator service, so that the first cannot remove or rewrite the second's refusals. Today two public GitHub repositories (doc 02 §4, EX-35) under one organisation; a second, independently held copy is TO VERIFY (TV05-03) | P | None | Yes, in the per-batch format |
| Static site and verification pages | Explain; run checks in the visitor's browser on public files and ledger reads; no account, no QWATT API in the trust path (doc 09 §9.1) | The existing static site and protocol bundle | P | None | Yes (doc 02 §9) |
| Role interfaces | The four authenticated interfaces of section 12 | Static web client served apart from the public site; talks only to the application API. It prepares and displays what is to be signed and does not hold a signing key. In Version 1 a signature is made outside the page: by the toolkit's signing command for operator persons, technical verifiers and auditors, and by a wallet for declaration keys (doc 05a §7.1; rule UX-3) | U | KC-03, KC-04, KC-05 stay on the user's device | No |
| Offline verifier CLI | Check a package against trust roots obtained elsewhere; write a report | One command-line program built from the existing tools (doc 09 §9.2) | V | None | Partly: four separate tools (doc 09 §9.2) |
| Soroban contract and relay | Not a Version 1 container. Frozen testnet experiment, off the critical path (ADR-011; doc 09 §4.2, option B) | Rust; the existing relay | — | KC-08, outside the key registry | Yes, on testnet |

### 5.3 Trust zones

| Zone | Who controls it | What the design assumes about it |
|---|---|---|
| S Site | The site owner physically; the meter operator for metering | Devices may be wrong, mis-wired, substituted or bypassed. The local bus has no authentication. The gateway may be copied or reprogrammed by anyone with access to it |
| X External institutions | Each institution | Authoritative for their own records. QWATT cannot authenticate what an account holder relays from them (doc 11 OC-15) |
| U Users' devices | Each user | A device may be compromised; a key may be shared between persons, which software cannot detect (doc 11 OC-06, OC-11) |
| E Operator edge | QWATT as platform operator | Exposed to the internet. The two processes differ. A compromised ingestion API can insert false readings under its own login and can reach no lot, approval, document or key: that is the purpose of its separate process and database login. A compromised application API is a compromised core, because it runs core code (see zone C). What neither can do is produce a gateway signature, a personal signature or an anchoring signature |
| C Operator core | QWATT as platform operator | A person or an intruder with infrastructure access can read everything, can alter database rows and can obtain service-key signatures (TB-06). The per-module database roles of section 6.2 guard against programming errors; inside one process they are not a security boundary. Three things limit the damage. An approval, release, declaration or review needs an envelope from a key the core does not hold, and the second operator service and the offline verifier reject a log entry whose envelopes are missing or invalid. Alteration of anything already under an anchored checkpoint is detectable by anyone who compares the feed with the ledger; it is not prevented. Anything written since the last anchor can be rewritten without trace, which is why the checkpoint period bounds the exposure (doc 09 §3.5). What the service key alone can assert (reading acceptance below T2, rule decisions, reconciliation reports) rests on recomputation by the technical verifier before approval and by any verifier at depth D2 or D3 |
| A Anchoring signers | Three holders: two operator persons on two hosts, one external holder | No single key can send a transaction. Any two can: the ledger does not know which pair is the normal one, so the rule that the external holder stands in only when the second operator service is absent, and never after its refusal, is enforced by procedure and made visible by the feed, not by the ledger (11.3; TV05-15). The two operator services are run by the two founders with the same code: their agreement is operator authorisation, not independent verification (doc 11 SOD-05) |
| P Public | Hosting providers, the Stellar network, a time-stamp authority | Files can be withheld or served stale, not altered unnoticed. Ledger close time is an upper bound, not an accredited time-stamp. Testnet is reset from time to time (doc 09 §8) |
| V Verifier's machine | The auditor, buyer or observer | Nothing. The verifier needs no QWATT server and must obtain the toolkit and the trust roots independently of the package (doc 09 §5.10) |

## 6. Components of the core application

### 6.1 Diagram

An arrow from A to B means "A may call B's published interface or read B's published objects". The domain modules are drawn in evidence order. Validation stands beside that order and not inside it: it is a rule engine that the module owning a subject calls, and it calls no domain module. The evidence module has two parts at opposite ends of the order: the log, which every module appends to, and export, which reads from every module.

```mermaid
flowchart TB
  API["Application API<br/>and ingestion API"]
  subgraph DOM["Domain modules, in evidence order"]
    ING["ingestion<br/>adapters, readings, raw objects,<br/>site and device registry"]
    REC["reconciliation<br/>normaliser, intervals,<br/>checks RC-1 to RC-5"]
    LOT["lots and approvals<br/>AGC, corrections, disputes,<br/>position claims"]
    ELC["eligibility and certificate tracking<br/>assessments, CTRs, holds"]
    RGA["registry adapters<br/>port, outbox, confirmation intake"]
    CAM["carbon and matching<br/>factors, allocations, runs"]
  end
  EXP["evidence export<br/>statements, packages, feed files"]
  VAL["validation<br/>rule engine, rule and parameter sets,<br/>decision records, quarantine cases"]
  subgraph FND["Foundation"]
    ELG["evidence log and checkpoints<br/>append, heads, checkpoint builder"]
    IAA["identity and access<br/>organisations, keys, roles,<br/>authorisation decision"]
    PCO["protocol core<br/>canonical form, hashes, Merkle,<br/>schemas, envelope checks"]
  end
  API --> DOM
  API --> EXP
  API --> IAA
  REC --> ING
  LOT --> REC
  ELC --> LOT
  RGA --> ELC
  CAM --> LOT
  CAM --> ELC
  ING -->|"evaluate"| VAL
  REC -->|"evaluate"| VAL
  LOT -->|"evaluate"| VAL
  EXP --> DOM
  EXP --> VAL
  DOM --> ELG
  DOM --> IAA
  VAL --> ELG
  VAL --> IAA
  VAL --> PCO
  EXP --> ELG
  ELG --> IAA
  ELG --> PCO
  IAA --> PCO
  DOM --> PCO
```

### 6.2 Dependency rule

1. **One direction.** A domain module may depend only on modules earlier in the evidence order (ingestion, reconciliation, lots and approvals, eligibility and certificate tracking, then registry adapters and carbon and matching side by side), on validation and on the foundation. No module depends on a later one. Registry adapters and carbon and matching do not depend on each other.

   **Validation is called, not chained.** The order of states (a reading is accepted, an interval is normalised, then validated, then reconciled) is not the order of module dependencies. The rule engine judges intervals, which reconciliation owns because the normaliser creates them; several rules need the paired interval of the second source; and lot drafts, readings and configuration versions are rule subjects too (doc 06a §2.1, §2.3). A validation module placed between ingestion and reconciliation would have to read and change objects of a later module. Validation is therefore a module that depends on the foundation only. The module that owns a subject calls it with the rule set, the parameter set and the content-addressed inputs, and receives decision records. Validation stores the decisions; the caller applies the resulting state to its own object and publishes the event, in the same transaction. Ingestion calls it for readings and configuration versions, reconciliation for intervals and windows, lots and approvals for lot drafts. A quarantine case is opened and resolved the same way: the resolution record is validation's, the transition I-5 or I-6 is applied by reconciliation as owner of the interval. Doc 05a §2.4 keeps this dependency rule and stores quarantine cases and all holds with validation; its list of named transactions does not yet contain the rule evaluation or the quarantine resolution (TV05-10).
2. **Foundation.** The protocol core depends on nothing: it is the existing dependency-free code (`QWATT:protocol/evidence.js:31-54`) reduced to one canonicaliser. Identity and access depends only on the protocol core. The evidence log depends on those two and knows no domain type: it accepts an event type, content IDs, state names and envelope IDs (doc 09 §5.6).
3. **Export is last.** Evidence export reads every domain module and writes to none. It is the only component of the core that builds public files. Outside the core, the proposer service publishes what export and the log built, with the pending transaction, and the second operator service publishes its own decisions, refusals and anchor records under its own credential (doc 09 §5.6).
4. **Ownership of data.** Each module owns its tables under its own database schema and role. Another module reads them through the owner's query interface or a read-only view. Only the owner writes.

   **The log entry commits with the state change.** Every transition writes its evidence-log entry in the same database transaction as the change it records (doc 06 §5.3; doc 08 §B.4; doc 05a §2.4, rule 4). The log's append is therefore an in-process call inside the caller's transaction and never an outbox handler: an entry that could be lost after the state had changed would leave a state with no evidence, and an entry delivered without its state would assert an act that did not happen. Two consequences follow for doc 05a. First, a site log is a chain, so appends to one site's log are serialised by a lock on its head; under the scale assumptions of doc 05a §1.4 that lock is the write bottleneck of a site and must be measured in `ENV-A`. Second, the approval of a lot takes the counter lock of doc 06 §5.3 and then the log-head lock; every transaction must take the two in that same order, or two approvals can deadlock. The order proposed here is counter, then position claims, then log head (TV05-10).
5. **Upward effects travel as events.** When an act in an earlier module must change something in a later one, the earlier module publishes an event and the later module handles it; the earlier module never imports the later one. Two delivery modes exist. *In-transaction* handlers run inside the publisher's database transaction and are used where the domain documents require atomicity: a new interval version puts `CORRECTION_PENDING` on an approved lot in the same transaction (doc 06 §5.3, property 3); a lot's supersession sets `LOT_SUPERSEDED` on a certificate tracking record; a hand-over writes the registry outbox row (doc 12 §5.2). *Outbox* handlers run after commit and are used for notifications, exports and anything that calls outside the process. An in-transaction handler keeps the import direction, since the later module registers it; it does not remove the coupling at run time, because a handler that fails rolls back the earlier module's act. Such a handler is therefore limited to setting a hold or writing an outbox row on objects of its own module, takes no lock outside the order of rule 4, calls nothing outside the process and never refuses the act that triggered it. Doc 05a §2.4 lists these as named cross-module transactions. One of them needs the same treatment and is not yet settled there: on a key revocation, identity and access publishes the event and the owners of readings, intervals and lots set their own `KEY_REVOKED` holds (doc 06 §4.3), so that the foundation never writes a domain table.
6. **Read-only engines.** The matching and calculation engines hold no write permission on readings, intervals, lots, consumption record sets, statements or certificate tracking records (doc 07 §1.3). They claim AGC positions only through the interface of rule 7. Doc 05a §2.4 places the consumption record set in its `matching` module: the two statements agree only if intake and approval of consumption data are a component with its own database role, apart from the engines. Which module owns the approved object for consumption stays open (TV05-11).
7. **One owner for positions.** The position-claim relation, which holds every claim on AGC positions under one exclusion constraint (doc 06 §5.6; doc 07 §8.4; doc 08 §C.3), is proposed to belong to lots and approvals. Certificate tracking and matching claim and release positions through its interface, inside their own transaction. Doc 05a §2.5 confirms the owner and carries the constraint in its §4.5.
8. **Enforcement.** An import check in continuous integration fails the build on a forbidden dependency; database roles refuse a write outside the owner's schema; each module's test suite runs with every other domain module absent, which is the isolation test of section 3.3. These controls catch programming errors. They do not contain a compromised process: the core process can assume any module's role. The security boundaries are the ones of section 8, between processes, hosts and key holders.

The rule is what allows a later reduction. Doc 15 can drop a module at the end of the order (carbon and matching, registry adapters, then eligibility and certificate tracking) without touching the modules before it.

### 6.3 Modules

| Module | Owns | Publishes | Layer | Defined in |
|---|---|---|---|---|
| ingestion | Adapters; raw evidence index; readings; spool state per gateway; device events that a gateway reports. The registry of sites, configuration versions, measurement points, devices, device profiles and channel assignments is grouped here, as its own schema: the ingestion process reads it and cannot write it, and it changes only by acts that persons sign (doc 05a §2.5, `asset`) | `reading.*` events; receipts | 2 (and the registry of Layer 1 records) | Doc 06 §3.8, §4 |
| validation | Rule sets, parameter sets, validation runs, decision records, quarantine cases and their resolution records. Doc 05a §4.4 also stores every hold here, in one table; the module that sets a hold remains its owner in the sense of rule 4 | Decision records to its caller; rule-set and parameter-set events. It publishes no state event of another module's object | 3 | Doc 06a |
| reconciliation | Interval versions and the holds it sets; normalisation; reconciliation reports; tolerance sets; batches | `interval.normalized`, `interval.validated`, `interval.quarantined`, `interval.rejected`, `interval.reconciled`, `reconciliation.report` | 3 (interval states), 4 | Doc 06 §5.3 to §5.5 |
| lots and approvals | Lot proposals, approved lot documents, AGC, position claims, corrections, disputes on energy objects | `lot.*`, `correction.recorded` | 4, 8 | Doc 06 §5.6 to §5.12 |
| eligibility and certificate tracking | Declarations, eligibility assessments, certificate tracking records, holds, claim-status fields | `lot.eligibility_assessed`, CTR events | 6, 7, 8 | Doc 08 |
| registry adapters | Registry descriptors, bindings, submissions, outbox, external confirmations, registry reconciliation runs | Checked confirmations to certificate tracking | 13 | Doc 12 |
| carbon and matching | Factor registry, allocation ledger, matching and calculation runs, matching policies and period closes. Consumption record sets are stored with this module in doc 05a §2.4 and are not writable by its engines (rule 6; TV05-11) | Allocation and run events | 9, 10 | Doc 07 |
| evidence log and checkpoints; evidence export | Site logs and the registry log, heads, checkpoints, anchor records; evidence statements, packages, feed files | Checkpoints; public files | 5, 11 | Doc 09 |
| identity and access | Organisations, persons as opaque holder references, keys, role assignments, relationship declarations, sessions | Authorisation decisions; key events; computed authorization level and review status | 12 | Doc 11 |

## 7. Data flows

### 7.1 From device to approved lot

States are those of doc 06 §5.2. Every box that changes a state writes one evidence-log event (doc 06 §5.3).

```mermaid
flowchart TD
  DEV["Device register"] -->|"poll on the local bus"| GWA["Gateway agent"]
  GWA --> SPO[("Signed spool segments")]
  SPO -->|"authenticated channel"| ING["Ingestion API"]
  ING --> RAW[("Raw evidence object<br/>stored before parsing")]
  RAW --> PAR["Parse, schema, sender binding,<br/>signature, idempotency key"]
  PAR -->|"a check fails"| RRJ["Reading REJECTED_SCHEMA,<br/>REJECTED_AUTH or DUPLICATE<br/>raw object kept"]
  PAR -->|"checks pass"| RAC["Reading ACCEPTED"]
  RAC --> NOR["Normalise<br/>register difference on the UTC grid"]
  NOR --> INO["Interval NORMALIZED"]
  INO --> RUL["Rule engine<br/>stages 1 to 6"]
  RUL -->|"REJECT"| IRJ["Interval REJECTED"]
  RUL -->|"QUARANTINE"| IQU["Interval QUARANTINED"]
  RUL -->|"INFO or WARN only"| IVA["Interval VALIDATED"]
  IQU -->|"release with evidence, two persons"| IVA
  IQU -->|"decision, two persons"| IRJ
  SEC["Second source<br/>inverter or vendor API"] --> RCN
  THI["Third reference<br/>distributor or system operator"] --> RCN
  IVA --> RCN["Source reconciliation<br/>RC-1 to RC-5"]
  RCN -->|"RC-1 to RC-4 fails"| HLD["Hold RECONCILIATION_FAILED<br/>no lot can be drafted"]
  RCN -->|"checks pass, or outcome signed,<br/>or single source at T1"| IRC["Interval RECONCILED<br/>with its basis"]
  IRC --> LDR["Lot DRAFT<br/>after the settling window"]
  LDR -->|"proposer signs"| LPA["Lot PENDING_APPROVAL"]
  LPA -->|"verifier recomputes and signs"| LAP["Lot APPROVED<br/>range on the AGC"]
  LPA -->|"verifier refuses"| LRJ["Lot REJECTED"]
  LAP --> ELG[("Site evidence log<br/>covered by the next checkpoint")]
```

Three points the diagram compresses. The rule engine is called at more than one box: stage 1 runs on the message before a reading is accepted, and the later stages on the interval and its window (doc 06a §2.1); the diagram shows one box for readability. A site with one source has no pair to compare: its intervals become `RECONCILED` with the basis `single_source` and stay at T1 (doc 06 §5.5). RC-5 is advisory and never sets a hold alone.

What the flow does not do: it never takes the lower of two sources, never synthesises a missing value, never clamps a negative difference and never edits a stored reading (doc 06 §3.1, §5.4). Today's pipeline does the first and the third: it counts the smaller of two meters (`QWATT:protocol/gates.spec.json:18`) and sets a negative register difference to zero (`QWATT:ingest/lib/normalize.js:199`; doc 02 §12, rank 5). It has no back-fill, since the live loop only moves forward (`QWATT:live/run.js:43-45`), and no correction path (doc 02 §12, rank 6).

### 7.2 Evidence package creation and verification

```mermaid
flowchart LR
  subgraph QW["QWATT, zone C"]
    LOT["Approved lots and<br/>lot proposals"]
    INT["Intervals, readings,<br/>raw objects"]
    VRP["Validation and<br/>reconciliation reports"]
    SIG["Envelopes and<br/>key registry"]
    LOG["Site log to status_as_of,<br/>checkpoints, anchor records"]
    CTR["CTR snapshots,<br/>methodology and run records"]
    BLD["Package builder"]
    SPL{"Disclosure class<br/>of each object"}
    MAN["Manifest<br/>signed by the service key"]
  end
  PUBV["Public variant<br/>values or commitments"]
  CONV["Confidential variant<br/>adds withheld objects and salts"]
  LOT --> BLD
  INT --> BLD
  VRP --> BLD
  SIG --> BLD
  LOG --> BLD
  CTR --> BLD
  BLD --> SPL
  SPL -->|"public, or owner consented"| PUBV
  SPL -->|"personal or commercial"| CONV
  BLD --> MAN
  MAN --> PUBV
  MAN --> CONV
  subgraph VZ["Verifier, zone V"]
    ROOT["Trust roots<br/>obtained elsewhere"]
    TOOL["Offline verifier"]
    REP["Report<br/>checks, verdict, depth, limits"]
  end
  PUBV -->|"public feed"| TOOL
  CONV -->|"named recipient, under agreement"| TOOL
  ROOT --> TOOL
  LEDG["Ledger header or<br/>live ledger read"] -.-> TOOL
  TOOL --> REP
```

The builder adds nothing: every file in a package is a stored object or a proof computed from stored objects, and the manifest lists every withheld set with its count, root and reason (doc 09 §9.4). The verdict is one of `CONSISTENT`, `INCOMPLETE`, `PENDING` or `FAILED`, at depth D1, D2 or D3. "Verified" is not a verdict (doc 09 §9.5).

### 7.3 Correction after approval

```mermaid
flowchart TD
  TRG["Trigger<br/>late data, re-read, estimate found,<br/>parameter error, dispute upheld"] --> NIV["New interval version<br/>starts at NORMALIZED"]
  NIV --> FLG["DQ-023 flags the change"]
  NIV --> CPD["Hold CORRECTION_PENDING on the approved lot<br/>same transaction"]
  CPD --> BLK["Free positions of the lot blocked<br/>for statements, allocations, candidates"]
  NIV --> RER["Rule run and source reconciliation<br/>of the new version"]
  RER -->|"still quarantined or held"| WAI["Correction waits<br/>hold stays"]
  RER -->|"every slot RECONCILED or REJECTED"| COR["Correction record and correcting lot<br/>same slots, current versions"]
  COR --> SGN["Proposer and verifier sign<br/>at the level of the replaced lot or higher"]
  SGN --> TXN["One transaction on the locked AGC"]
  TXN --> NRG["Correcting lot APPROVED<br/>fresh range at the head"]
  TXN --> OLD["Earlier lot SUPERSEDED<br/>claimed positions stay, free become void"]
  TXN --> CAR["Carry by offset<br/>deficit positions reserved"]
  NRG --> DWN["Events to later modules"]
  OLD --> DWN
  DWN --> STM["Statements superseded and re-signed"]
  DWN --> ALC["Allocations and runs flagged<br/>for re-derivation"]
  DWN --> CTH["CTR keeps its state<br/>hold LOT_SUPERSEDED"]
  CTH --> NTF["Registrant, attribute owner and,<br/>where a certificate exists, the Issuer notified"]
  NRG --> CHK["Next checkpoint covers the correction"]
```

After a downward correction of energy that an external certificate already rests on, QWATT's records show both what the registry issued and what the corrected evidence supports. Only the registry can change the certificate (doc 06 §5.8, §5.9). What the Issuer for Chile would do in that case was not found (doc 06 TV06-02).

## 8. Trust boundaries

### 8.1 Diagram

Zones are those of section 5.3. Each numbered edge is a boundary of the table in 8.2. The proposer service has no edge to the ledger: it signs and never submits, and its signature reaches the ledger inside the transaction that the second operator service, or in a stand-in the external anchor signer, completes and sends.

```mermaid
flowchart LR
  subgraph ZS["S: site"]
    DEV["Devices"]
    GWA["Gateway"]
  end
  subgraph ZX["X: external institutions"]
    SRC["Data sources"]
    RGY["Registry and Issuer"]
  end
  subgraph ZU["U: users"]
    USR["Role holders<br/>with personal keys"]
    AHO["Account holder"]
  end
  subgraph ZO["E and C: operator"]
    EDG["Ingestion and<br/>application APIs"]
    COR["Core, database,<br/>object storage"]
    KMS["Service key"]
    DEVP["Source control, CI,<br/>AI assistant"]
  end
  subgraph ZA["A: anchoring"]
    PRS["Proposer service"]
    SOS["Second operator service"]
    EXS["External anchor signer"]
  end
  subgraph ZP["P: public"]
    FEE["Public feed and pages"]
    LED["Ledger"]
  end
  subgraph ZV["V: verifier"]
    VER["Offline verifier<br/>or browser"]
  end
  DEV -->|"TB-01"| GWA
  GWA -->|"TB-02"| EDG
  SRC -->|"TB-03"| EDG
  USR -->|"TB-04"| EDG
  EDG -->|"TB-05"| COR
  COR -->|"TB-06"| KMS
  COR -->|"TB-07"| PRS
  PRS -->|"TB-07"| FEE
  FEE -->|"TB-08"| SOS
  COR -.->|"TB-08, non-public bodies"| SOS
  SOS -->|"decisions and refusals"| FEE
  SOS -->|"TB-09"| LED
  FEE -.->|"published checkpoint"| EXS
  EXS -.->|"TB-09, stand-in only"| LED
  RGY -->|"registry documents"| AHO
  AHO -->|"TB-10"| EDG
  FEE -->|"TB-11"| VER
  LED -->|"TB-11"| VER
  FEE -->|"TB-12"| VER
  DEVP -->|"TB-13"| COR
```

### 8.2 Boundary table

Doc 10 owns the threats; this table states what each boundary carries and what the design relies on. Every row is proposed unless the last column says what exists.

| ID | Boundary | What crosses it | Authentication | Integrity control | Assumed about the other side | Today |
|---|---|---|---|---|---|---|
| TB-01 | Device to gateway, on the local bus | Register values, identity and firmware read-backs, status words | None: plain Modbus has no authentication [R5:S32] (snippet-level, TO VERIFY) | Physical only: short sealed cable, isolated segment, single master, seal register. Detective: identity read-back, register continuity, second source (doc 06 §3.8) | The device may be wrong, substituted or impersonated by something placed on the bus. Nothing cryptographic applies here | Simulator only (`QWATT:live/simulator.js:4-6`) |
| TB-02 | Gateway to ingestion API | Readings, raw frames, spool segments | Mutual TLS, or a request signed with the registered gateway key, with a timestamp window and a single-use nonce (doc 06 §4.9) | Ed25519 signature per reading and per segment; hash-linked segments; idempotency key; raw bytes stored before parsing | The gateway may be compromised, cloned or fed false values. Its signature shows what a key holder sent, not what a meter measured. A forked segment chain suspends the key | Unauthenticated HTTP on loopback (`QWATT:ingest/adapters/http.js:134`) |
| TB-03 | Other data sources to ingestion | Files, vendor API responses, distributor and system operator data | The uploader's session; an SSH key per provider; credentials delegated by the site owner (doc 11 KC-10) | File hash; the response stored byte-exact with its request and time; totals cross-checked on parse | The source did not sign anything. Data the operator retrieves is recorded as "retrieved by the operator, not signed by the source" (doc 11 §4) | CSV replay of declared files (`QWATT:ingest/adapters/csv.js:51-56`) |
| TB-04 | Role holders to application API | Signed acts (proposals, approvals, releases, declarations, reviews, grants) and unsigned requests (uploads, queries) | Account with a second factor at the identity level of the role (doc 11 §2). For every act the domain documents require to be signed, an envelope made with the person's own key; an upload is authenticated by the session and stored as raw evidence with the uploader's holder reference | The envelope binds payload hash, purpose, role, organisation and environment (doc 09 §5.4); the server recomputes the payload hash before accepting; the signing tool recomputes it from the payload before signing (doc 05a §7.1) | A user's device may be compromised; two persons may share one key. Neither is detectable by software (doc 11 OC-06, OC-11). In the other direction, the web client is served by QWATT: what a screen shows is not evidence of what was signed. A signature shows that the key was used on that payload hash, and only a tool the signer obtained apart from the page can show the signer the payload (UX-3; TV05-05) | None: no user accounts exist (doc 02 §10) |
| TB-05 | Edge to core, and core to its stores | Parsed objects; rows; raw objects | A database login per process (ingestion API; core); inside the core, one database role per module | Append-only tables by permission and trigger; exclusion constraints; object lock; every state change also in the evidence log, in the same transaction (6.2, rule 4) | An operator with infrastructure access can bypass the application, and a database owner can disable a trigger. The design makes a change to anchored records detectable after the fact, not impossible; records newer than the last anchor have no such protection. Object lock binds the operator only if the storage account's owner cannot lift it (doc 05a TV05a-03), and it conflicts with erasure of personal data unless the retention period is set with that in mind (TV05-14) | Files in git repositories |
| TB-06 | Core to service key | Hashes to be signed | The core's service identity | The key is non-exportable; each signature is recorded as a log entry | Whoever controls the core can obtain service signatures. A service signature is therefore the operator's statement and counts toward no authorization level (doc 09 §5.5) | None: no object is signed below the anchor (doc 02 §10) |
| TB-07 | Core to proposer service to public feed | New log entries or their body hashes, heads list, checkpoint, pending transaction with one signature | The proposer's publishing credential | Everything published is content-addressed and chained; publication precedes signing (doc 09 §5.6) | The feed host can withhold or delay. It cannot change a file without breaking a hash | Publish-before-sign exists for batches; the proposer never submits (`QWATT:anchor/proposer.js:39-41`) |
| TB-08 | Public feed to second operator service | The same files, read at one commit; bodies of non-public entries over an authenticated read-only channel from the core | None needed for public files; a signed request for non-public bodies (doc 05a §7.2) | The service recomputes everything it can read and rebuilds the transaction byte for byte before signing | It trusts nothing the proposer says. But it runs the same code, operated by the other founder: shared error and collusion are not addressed (doc 11 §6.2) | Rebuild-and-compare exists (`QWATT:anchor/tx.js:121-168`) |
| TB-09 | Anchoring signers to the ledger | One transaction with one `manage_data` entry: the checkpoint hash | Two of three Ed25519 signatures at the medium threshold [R7:D15]. The ledger accepts any two of the three; which two signed is readable from the transaction and is reported by the verifier | Network passphrase inside the transaction hash; account sequence number; time bounds of at most 60 minutes | The ledger orders and dates the hash. It knows nothing about the data. Testnet can be reset; close time is not an accredited time-stamp (doc 09 §8) | Exists on testnet, per batch, with the site's cumulative energy also written (doc 02 §8) |
| TB-10 | Registry to account holder to QWATT | Outward: support pack and exports. Inward: uploaded registry documents | Outward: none toward the registry; QWATT never logs in. Inward: the account holder's session | Hash on upload; checks C-1 to C-3 by the system and C-4 to C-9 by a second person; the registry's own verification route where one exists (doc 12 §4.2) | QWATT cannot authenticate an uploaded document or show that an export is complete. Every mirrored state says so (doc 08 §B.5, item 3) | Nothing |
| TB-11 | Public feed and ledger to a verifier | Packages, checkpoints, anchor transactions, ledger headers | None needed | Manifest hash and signature; inclusion proofs; anchor signatures against the signer set derived from the trust roots | The verifier assumes nothing about QWATT's servers and takes the toolkit and trust roots from a channel other than the package. QWATT assumes nothing about the verifier | Four separate tools; no package format (doc 09 §9.2) |
| TB-12 | Static pages to a visitor's browser | Page code and public files | TLS of the host | A content-security policy on the verification pages (`QWATT:vercel.json:39`); the bundle check (`QWATT:package.json:29`) | A page served by QWATT can be changed by QWATT. The offline verifier is the reference for anyone who must not rely on QWATT (doc 09 §9.1) | Exists |
| TB-13 | Code and deployment path to the core | Source, builds, configuration, operator sessions, an AI coding assistant acting for a person | Source-control and host accounts with a hardware second factor (doc 11 KC-11) | Protected `main`, review by a person who did not author the change, releases from signed tags recorded in the registry log by hash (doc 11 SOD-07); the assistant holds no key and no role (doc 11 SOD-08) | Whoever can merge and deploy can change what the system does from then on. Earlier anchored records stay checkable with an earlier verifier release | `main` is not protected in either repository (doc 02 §5) |

Three boundaries carry facts that no control in this document can establish, and each needs a party outside QWATT: TB-01 (the physical installation; doc 11 OC-02, OC-03), TB-10 (the registry's record; OC-15) and the agreement of the two operator services at TB-08 (OC-06).

## 9. Entity relationship overview

The diagram shows the principal entities under the study's names, with their public identifier prefixes. It is an overview: doc 05a owns the schema, keys, constraints and partitioning, and must confirm the prefixes that the domain documents added (`elig_`, `rbind_`, `rsub_`, `xconf_`, `decl_`, `rrec_`; doc 08 TV08 list; doc 12 TV12-20). Nothing in it exists as a database today.

```mermaid
erDiagram
  ORGANISATION ||--o{ ROLE_ASSIGNMENT : "is granted"
  ORGANISATION ||--o{ KEY_RECORD : "holds"
  ROLE_ASSIGNMENT }o--o{ KEY_RECORD : "exercised with, same holder"
  KEY_RECORD ||--o{ SIGNATURE_ENVELOPE : "signs"
  SITE ||--|{ MEASUREMENT_POINT : "has"
  SITE ||--o{ DEVICE : "hosts"
  DEVICE ||--o{ CHANNEL_ASSIGNMENT : "feeds, for a period"
  MEASUREMENT_POINT ||--o{ CHANNEL_ASSIGNMENT : "is fed by"
  DEVICE ||--o{ DEVICE_EVENT : "records"
  DEVICE ||--o{ READING : "produces"
  MEASUREMENT_POINT ||--o{ READING : "observed at"
  RAW_EVIDENCE_OBJECT ||--o{ READING : "parsed into"
  MEASUREMENT_POINT ||--o{ INTERVAL : "has versions of"
  READING }o--o{ INTERVAL : "bounds or fills"
  INTERVAL ||--o{ RULE_DECISION : "judged by"
  INTERVAL }o--o{ RECONCILIATION_REPORT : "compared in"
  MEASUREMENT_POINT ||--o| APPROVED_GENERATION_COUNTER : "generation points only"
  APPROVED_GENERATION_COUNTER ||--o{ ENERGY_LOT : "ranges on"
  ENERGY_LOT }o--|{ INTERVAL : "sums"
  ENERGY_LOT ||--o| CORRECTION : "superseded through"
  CORRECTION ||--|| ENERGY_LOT : "approves correcting"
  DISPUTE }o--o{ ENERGY_LOT : "may concern"
  ELIGIBILITY_ASSESSMENT }o--o{ ENERGY_LOT : "applies to"
  DECLARATION }o--o{ ELIGIBILITY_ASSESSMENT : "supports"
  APPROVED_GENERATION_COUNTER ||--o{ POSITION_CLAIM : "positions of"
  CERTIFICATE_TRACKING_RECORD ||--o{ POSITION_CLAIM : "claims"
  ALLOCATION ||--o| POSITION_CLAIM : "claims if attribute-assigned"
  MEASUREMENT_POINT }o--o{ REGISTRY_BINDING : "bound alone or in a group"
  REGISTRY_BINDING ||--o{ CERTIFICATE_TRACKING_RECORD : "scopes"
  CERTIFICATE_TRACKING_RECORD ||--o{ REGISTRY_SUBMISSION : "handed over as"
  EXTERNAL_CONFIRMATION }o--o{ CERTIFICATE_TRACKING_RECORD : "moves"
  REGISTRY_RECONCILIATION_RUN }o--o{ CERTIFICATE_TRACKING_RECORD : "compares"
  ENERGY_LOT }o--o{ EVIDENCE_STATEMENT : "asserted in"
  EVIDENCE_STATEMENT }o--o{ EVIDENCE_PACKAGE : "carried in"
  ENERGY_LOT ||--o{ ALLOCATION : "allocated by"
  CONSUMPTION_RECORD_SET ||--o{ ALLOCATION : "receives"
  CALCULATION_RUN ||--o{ ALLOCATION : "writes, if a matching run"
  CALCULATION_RUN }o--o{ EMISSION_FACTOR_VERSION : "uses"
  SITE ||--o{ LOG_ENTRY : "site log"
  LOG_ENTRY }o--o{ SIGNATURE_ENVELOPE : "authorised by"
  CHECKPOINT }o--o{ LOG_ENTRY : "covers heads of"
  CHECKPOINT ||--o| ANCHOR : "carried by"

  ORGANISATION {
    string org_id "org_"
  }
  KEY_RECORD {
    string key_id "key_"
    string holder_ref "person, device or service"
    string custody_class "KC-01 to KC-07"
    string relationship_class
  }
  ROLE_ASSIGNMENT {
    string holder_ref "one natural person"
    string role "one of eleven"
    string scope
  }
  CHANNEL_ASSIGNMENT {
    string channel_role "primary or secondary"
    string valid_period
  }
  DEVICE_EVENT {
    string event_type "doc 06 section 3.8"
  }
  SITE {
    string site_id "site_"
    string iana_time_zone
  }
  MEASUREMENT_POINT {
    string mp_id "mp_"
    string code "GEN_AC and others"
  }
  DEVICE {
    string device_id "dev_"
  }
  RAW_EVIDENCE_OBJECT {
    string content_id "sha256 of the bytes"
  }
  READING {
    string idempotency_key
    string state
  }
  INTERVAL {
    int version
    string state
    string tier "T0 to T4"
  }
  APPROVED_GENERATION_COUNTER {
    bigint head_wh
    string net_mwh "digit string"
    bigint backed_wh
  }
  ENERGY_LOT {
    string lot_id "lot_"
    bigint start_wh
    bigint end_wh
    string state
  }
  CORRECTION {
    string corr_id "corr_"
  }
  DISPUTE {
    string disp_id "disp_"
  }
  ELIGIBILITY_ASSESSMENT {
    string elig_id "elig_"
    string kind "ATTRIBUTE or CERTIFICATE"
    string result
  }
  DECLARATION {
    string decl_id "decl_"
  }
  POSITION_CLAIM {
    string disposition "claimed, carried, reserved, void"
  }
  CERTIFICATE_TRACKING_RECORD {
    string ctr_id "ctr_"
    string state
    string external_sync_status
  }
  REGISTRY_BINDING {
    string rbind_id "rbind_"
  }
  REGISTRY_SUBMISSION {
    string rsub_id "rsub_"
  }
  EXTERNAL_CONFIRMATION {
    string xconf_id "xconf_"
    string channel
  }
  REGISTRY_RECONCILIATION_RUN {
    string rrec_id "rrec_"
  }
  EVIDENCE_STATEMENT {
    string stmt_id "stmt_"
  }
  EVIDENCE_PACKAGE {
    string pkg_id "pkg_"
    string variant "public or confidential"
  }
  ALLOCATION {
    string alloc_id "alloc_"
    string basis
  }
  CALCULATION_RUN {
    string calc_id "calc_"
  }
  EMISSION_FACTOR_VERSION {
    string ef_id "ef_"
    string factor_type
  }
  LOG_ENTRY {
    string log_id
    int seq
  }
  CHECKPOINT {
    int checkpoint_seq
  }
```

Reading notes:

- Separation of duties is checked on the person, not on the key or the organisation: a key record and a role assignment both carry the opaque holder reference of doc 09 §5.4, one per natural person, and two envelopes count as two persons only if their holder references differ (doc 11 SOD-01). A gateway key's holder is a device and a service key's holder is the service; neither can hold a role.
- A device feeds a measurement point for a period, through a channel assignment. A reading keeps the device and the point it was taken for, so a meter replacement or a rewiring changes the assignment and never the stored readings (doc 06 §3.8; `DQ-020`). Device events (seal changes, firmware and clock changes, replacement) are records of their own; whether a calibration is a twelfth event type or a separate record is open between doc 06 §3.8 and doc 05a §4.2.
- A registry binding names one measurement point or a group of them (doc 12 §3.4), hence the many-to-many relation.
- An interval is identified by measurement point, channel, slot and version; at most one version is current (doc 06 §5.2). A lot names the versions it sums, so a superseded lot and its correcting lot can name different versions of the same slot.
- The approved generation counter exists only on a generation measurement point. A free position has no row: a row in the position-claim relation records a position that is `claimed`, `carried`, `reserved` or `void` (doc 06 §5.6, §5.8).
- A certificate tracking record is never the parent of an energy lot. It claims positions; the lot does not know it.
- External certificate identifiers are fields copied from a confirmation, never keys (doc 08 §B.6, group 9).
- The registry log (keys, signer sets, versions, deployments) is a log that belongs to no site; it is omitted from the diagram for readability (doc 09 §5.6).
- Consumption has no approved object in Version 1 beyond the consumption record set; its name, life cycle and owner are open (doc 06 TV06-18; TV05-11).
- The physical schema is doc 05a §4, with its own diagram in §4.9. The two were written in parallel. An editorial comparison of names found 29 of the 35 entities of this overview as tables of the same name in doc 05a, and six under another name: `APPROVED_GENERATION_COUNTER` is `agc`, `KEY_RECORD` is `key_registry`, `LOG_ENTRY` is `evidence_log_entry`, `RULE_DECISION` is `validation_decision`, `EMISSION_FACTOR_VERSION` is `emission_factor` and `REGISTRY_RECONCILIATION_RUN` is `reconciliation_run`. Attributes and relations were not compared one by one (doc 05a TV05a-23). Three differences are known and are packaging, not substance: doc 05a splits persons from organisations (`party`), stores every hold in one table, and keeps lot slots and lot approvals as tables where this overview shows relations. Where the two differ on anything else, the domain documents decide and doc 05a is corrected.

## 10. State machines

Docs 06 and 08 own the transition tables, guards, actors and evidence. The two diagrams below reproduce their overviews without change, so that this document can be read alone. Where a diagram here and a table there differ, the table prevails.

### 10.1 Energy approval

Labels are the transition IDs of doc 06 §5.3.

```mermaid
stateDiagram-v2
    state "Reading" as Reading {
        state "REJECTED_SCHEMA" as RejectedSchema
        state "REJECTED_AUTH" as RejectedAuth
        [*] --> RECEIVED
        RECEIVED --> ACCEPTED: R-2
        RECEIVED --> RejectedSchema: R-3
        RECEIVED --> RejectedAuth: R-4
        RECEIVED --> DUPLICATE: R-5
    }
    state "Interval" as Interval {
        state "REJECTED" as IntervalRejected
        [*] --> NORMALIZED
        NORMALIZED --> VALIDATED: I-2
        NORMALIZED --> QUARANTINED: I-3
        NORMALIZED --> IntervalRejected: I-4
        QUARANTINED --> VALIDATED: I-5
        QUARANTINED --> IntervalRejected: I-6
        VALIDATED --> RECONCILED: I-7
    }
    state "Energy lot" as Lot {
        state "PENDING_APPROVAL" as PendingApproval
        state "REJECTED" as LotRejected
        [*] --> DRAFT
        DRAFT --> PendingApproval: L-2
        PendingApproval --> APPROVED: L-3
        PendingApproval --> LotRejected: L-4
        APPROVED --> DISPUTED: L-5
        DISPUTED --> APPROVED: L-6
        APPROVED --> SUPERSEDED: L-7
        APPROVED --> WITHDRAWN: L-8
    }
    state "Eligibility, two assessments per lot" as Eligibility {
        state "NOT_ASSESSED" as NotAssessed
        [*] --> NotAssessed
        NotAssessed --> ELIGIBLE: E-1
        NotAssessed --> INELIGIBLE: E-1
        NotAssessed --> UNDETERMINED: E-1
    }
    Reading --> Interval: I-1
    Interval --> Lot: L-1
    Lot --> Eligibility: E-1
```

Points an interface must respect:

- No interval moves backward. A changed value is a new interval version; a doubt is a hold (`RECONCILIATION_FAILED`, `LATE_FINDING`, `KEY_REVOKED`, `DISPUTE_OPEN`, `CORRECTION_PENDING`), shown next to the state and never instead of it (doc 06 §5.2).
- No person sets `VALIDATED` directly. Release from quarantine (I-5, I-6), approval (L-2 by the proposer, then L-3 by a different person), correction (L-7) and withdrawal (L-8) each need the signatures of two different persons in `ENV-C` (doc 11 SOD-01, SOD-10). A rejection (L-4) and the opening of a dispute (L-5) are acts of one person and are shown as such.
- Eligibility is not a stage of approval. `UNDETERMINED` is treated as ineligible.

### 10.2 Certificate tracking record

Labels are the transition IDs of doc 08 §B.4. Where that table lists several source or target states, the diagram draws the edges through `ACTIVE` and those that leave or re-enter `RETIRED`.

```mermaid
stateDiagram-v2
  [*] --> DRAFT: X-01
  DRAFT --> PENDING_VALIDATION: X-02
  PENDING_VALIDATION --> ELIGIBLE: X-03
  PENDING_VALIDATION --> DRAFT: X-04
  ELIGIBLE --> PENDING_EXTERNAL_ISSUANCE: X-05
  ELIGIBLE --> DRAFT: X-06
  DRAFT --> [*]: X-21
  PENDING_EXTERNAL_ISSUANCE --> ISSUED: X-07
  PENDING_EXTERNAL_ISSUANCE --> CANCELLED: X-08
  ISSUED --> ACTIVE: X-09
  ACTIVE --> TRANSFERRED: X-10
  TRANSFERRED --> ACTIVE: X-11
  ACTIVE --> RESERVED: X-12
  RESERVED --> ACTIVE: X-13
  ACTIVE --> RETIRED: X-14
  RESERVED --> RETIRED: X-14
  TRANSFERRED --> RETIRED: X-14
  ACTIVE --> SUSPENDED: X-15
  SUSPENDED --> ACTIVE: X-16
  ACTIVE --> DISPUTED: X-17
  DISPUTED --> ACTIVE: X-18
  ACTIVE --> CORRECTED: X-19
  ACTIVE --> CANCELLED: X-20
  RETIRED --> DISPUTED: X-17
  DISPUTED --> RETIRED: X-18
  DISPUTED --> CANCELLED: X-20
  RETIRED --> [*]
  CANCELLED --> [*]
  CORRECTED --> [*]
```

Points an interface must respect:

- `DRAFT`, `PENDING_VALIDATION`, `ELIGIBLE` and `PENDING_EXTERNAL_ISSUANCE` are internal preparation: the record is an issuance candidate and no certificate exists. The nine states from `ISSUED` onward describe an external certificate, or an external decision on a request, and are entered only on an accepted external confirmation (doc 08 §B.5). `CANCELLED` reached by X-08 means the request was not issued.
- QWATT's own doubts are holds, not states: `QWATT_DISPUTE_OPEN`, `LOT_SUPERSEDED`, `ELIGIBILITY_LAPSED`, `SYNC_UNKNOWN`, `SYNC_CONFLICT`. The attribute `external_sync_status` (`NOT_APPLICABLE`, `PENDING`, `IN_SYNC`, `UNKNOWN`, `CONFLICT`) is shown beside the state (doc 12 §5.5).
- `RETIRED` mirrors a redemption that an account holder made in the registry. No QWATT function transfers, redeems or cancels anything (doc 11 §4).

## 11. Sequence diagrams

All six sequences are proposed. Participants named "Core" are modules of section 6; the evidence log is shown apart where the order of its events matters. Role names follow doc 11; "operator person" is a QWATT operator person.

### 11.1 Ingestion from an offline gateway, with back-fill

Rules: doc 06 §4.1, §4.3 and §4.9. The gateway key signs what the gateway read; it does not raise the tier.

```mermaid
sequenceDiagram
  autonumber
  participant MT as Meter
  participant GW as Gateway agent
  participant IN as Ingestion API
  participant OB as Object storage
  participant CO as Core
  participant EL as Evidence log
  Note over GW,IN: Uplink is down
  loop every poll period
    GW->>MT: read cumulative register and device identity
    MT-->>GW: register value and status
    GW->>GW: append reading and raw frame to the spool, close and sign each segment
  end
  Note over GW,IN: Uplink returns
  GW->>IN: open an authenticated session
  IN-->>GW: next segment number expected
  loop each held segment, in order
    GW->>IN: segment with its signature and the hash of the previous segment
    IN->>OB: store the segment as a raw evidence object
    IN->>IN: verify chain and signature, parse, check schema and binding, compute idempotency keys
    alt chain verifies and the segment is new
      IN->>CO: readings ACCEPTED, lateness recorded
      CO->>EL: reading.accepted events
      IN-->>GW: receipt with reading IDs and raw object ID
    else segment already held
      IN-->>GW: first receipt again, nothing changes
    else a different segment under a held number
      IN->>CO: raise DQ-019 and suspend the gateway key
      IN-->>GW: refused
    end
  end
  GW->>GW: delete receipted segments after the retention period
  CO->>CO: normalise, one coarse interval over the gap or load-profile entries where the meter keeps them
  CO->>EL: interval.normalized events
  CO->>CO: rule run, back-filled slots are judged like any others
```

Three conditions the diagram relies on. The receipt is sent only after the raw object, the readings and their log entry are committed, and the gateway deletes nothing it holds no receipt for; a crash between storing and committing therefore leads to a resend, which the idempotency key absorbs. The ingestion API writes these rows under its own database login (5.2); "Core" in the diagram is the ingestion module's code, not a call into another process. And a signature counts only if the anchor point of its delivery lies inside the key's validity window (doc 09 §7.2): a segment signed offline before a key was reported compromised and delivered afterwards is stored, and its readings are suspect, not accepted (doc 11 KR-2). For the same reason a routine key rotation must drain the spool first (doc 05a §7.2, TV05a-16). A fourth condition concerns time: for a polled register the gateway's clock dates the reading (doc 06 §3.7). A gateway whose only time source is the network runs on its real-time clock for the length of the outage; its readings then carry the state `unsynchronised`, and a rule may cap their tier (doc 06 §3.9). Period totals are unaffected; the assignment of energy to hours is not.

What an outage costs depends on the device: a meter with a cumulative register loses time resolution only; a device read by integrating power loses the energy of every period the gateway did not sample (doc 06 §4.3). Today a gap is never back-filled (`QWATT:live/run.js:43-45`).

### 11.2 Multi-party lot approval

Rules: doc 06 §5.3 (L-1 to L-4) and §5.11; doc 09 §5.5 and §5.7. The level is computed from the envelopes, never selected.

```mermaid
sequenceDiagram
  autonumber
  participant OP as Operator person, proposer
  participant CO as Core, lots and approvals
  participant TV as Technical verifier
  participant SO as Site owner or attribute owner
  participant IA as Independent auditor
  participant EL as Evidence log
  CO->>CO: draft lot after the settling window, with completeness report
  OP->>CO: sign the lot proposal
  CO->>EL: lot.proposed
  CO-->>TV: proposal, interval versions and raw evidence references
  TV->>TV: recompute the energy from raw evidence
  alt recomputation equals the proposal and tier evidence is valid
    TV->>CO: approve envelope naming the proposal
    opt owner is not QWATT, a founder or staff
      SO->>CO: declare envelope
    end
    opt auditor engaged, with a signed scope
      IA->>CO: review envelope bound to the scope
    end
    CO->>CO: one serialisable transaction, lock the AGC, check guards again, compute r0 and the range, write the approved lot document
    CO->>EL: lot.approved with the range and the AGC values before and after
    CO-->>OP: authorization level and review status as computed
  else mismatch, lapsed evidence or an open hold
    TV->>CO: reject with a signed reason
    CO->>EL: lot.rejected
  end
```

With two founders the result is `two-party` and `internally reviewed`. A declaration by a founder who owns the site is recorded and shown and does not raise the level (doc 11 COI-02). If the second person is unavailable or barred, the lot waits (doc 11 SOD-10).

### 11.3 Checkpoint anchoring with two of three signers

Rules: doc 09 §5.6; doc 11 SOD-05 and SOD-06. The signatures attest that the anchor was authorised, not that any data is accurate.

```mermaid
sequenceDiagram
  autonumber
  participant CO as Core, checkpoint builder
  participant PR as Proposer service
  participant FE as Public feed
  participant SV as Second operator service
  participant EX as External anchor signer
  participant LG as Stellar ledger
  participant SA as Second anchor, optional
  CO->>PR: new log entries, heads list and checkpoint
  PR->>FE: publish entries, heads list and checkpoint
  PR->>FE: publish the pending transaction with one signature
  alt second operator service available
    SV->>FE: read all files at one commit
    SV->>LG: read the data entry and the signer set
    SV->>SV: run the six checks and rebuild the transaction
    alt all six checks pass
      SV->>FE: log the decision before submitting
      SV->>LG: submit with the second signature
      LG-->>SV: ledger sequence and close time
      SV->>FE: publish the anchor record
    else a check fails
      SV->>FE: publish the refusal with its reason
      Note over PR,FE: The checkpoint stays published and unanchored. Only after a refusal may the proposer rebuild the unanchored tail.
    end
  else second operator service unavailable and no decision of it published for this checkpoint
    EX->>FE: read all files and refusals, run the published verifier
    EX->>LG: transaction with the proposer signature and the third key
    PR->>FE: publish the anchor record, labelled stand-in
  end
  opt second anchor configured
    PR->>SA: checkpoint hash
    SA-->>PR: proof file, published with the checkpoint
  end
```

One key can send nothing. The stand-in path exists in code and was exercised once on a throwaway account (doc 02 §4, EX-20); it has not been used on a counted run, and the holder of the third key is not named (TV09-03).

A gap the diagram closes by procedure only. The ledger accepts the proposer's signature with the third key whether or not the second operator service has refused the same checkpoint. Doc 09 §5.6 says a refused checkpoint is not anchored later; nothing on the ledger enforces that. This document proposes three controls, for docs 09, 10 and 11 to confirm (TV05-15): the stand-in is allowed only where the second operator service has published no decision on the checkpoint; the verifier release that the external holder runs treats a published refusal as a failed check; and the offline verifier reports an anchor whose checkpoint carries a published refusal, and any anchor signed by the stand-in pair, as findings with the signing keys named. The refusal must therefore be published under the second service's own credential (5.2), or the proposer could remove it before asking for a stand-in. None of this stops the proposer and the external holder from anchoring what the second operator refused; it makes the act visible to anyone who reads the feed and the ledger.

### 11.4 Independent verification of an evidence package, offline

Rules: doc 09 §5.10, §5.16 and §9.5. No QWATT server takes part.

```mermaid
sequenceDiagram
  autonumber
  participant AU as Auditor
  participant OS as Source independent of the package
  participant VT as Offline verifier
  participant PK as Package
  participant LH as Ledger header source
  AU->>OS: obtain the toolkit release and the trust roots
  OS-->>AU: release hash, anchoring account with signer set, registry genesis hash
  AU->>VT: run on the package with the trust roots, no network
  VT->>PK: read the manifest
  VT->>VT: check canonical form, manifest signature, size and hash of every file
  VT->>VT: recompute content IDs and commitments of every object
  VT->>VT: replay key events from the registry genesis and compute validity windows
  VT->>VT: check every envelope, recompute authorization level and review status
  VT->>VT: check log links, inclusion of heads and the checkpoint chain
  VT->>VT: check each anchor transaction against the signer set valid at its ledger, and that none is missing
  opt intervals disclosed, depth D2
    VT->>VT: run the rules again, reconciliation, lot sums and counter arithmetic
  end
  opt confidential variant, depth D3
    VT->>VT: derive readings from raw payloads and interval energy from readings
  end
  opt time of anchoring wanted
    AU->>LH: header hash for the ledger sequence of the anchor
    LH-->>AU: 32 bytes from a source the auditor trusts
    AU->>VT: supply the header hash
  end
  VT-->>AU: report with per-check results, verdict, depth and the limits statement
```

The report shows that files are unchanged since anchoring, which registered keys signed them and that the stated arithmetic holds. It does not show that a meter was accurate, that the energy was renewable, who owns any attribute, or that no other system records the same generation (doc 09 §9.5). Until a second implementation exists, every such run executes QWATT's code (doc 09 §9.2).

### 11.5 Correction of an approved lot

Rules: doc 06 §5.8; doc 08 §B.5; doc 07 §8.11.

```mermaid
sequenceDiagram
  autonumber
  participant DP as Data provider or gateway
  participant CO as Core
  participant OP as Operator person
  participant TV as Technical verifier
  participant EL as Evidence log
  participant DN as Later modules
  participant XP as Registrant and attribute owner
  DP->>CO: late or revised reading for a slot of an approved lot
  CO->>CO: new interval version, DQ-023 flag, hold CORRECTION_PENDING on the lot, one transaction
  CO->>EL: interval.normalized and the hold event
  CO->>CO: rule run and source reconciliation of the new version
  OP->>CO: correction record with cause and evidence, and the correcting lot proposal
  TV->>TV: recompute from raw evidence
  TV->>CO: approve at the level of the replaced lot or higher
  CO->>CO: one transaction on the locked AGC, fresh range at the head, earlier lot SUPERSEDED, carry and deficit applied
  CO->>EL: correction.recorded, lot.approved, lot.superseded
  CO->>DN: events to statements, matching and certificate tracking
  DN->>DN: statements superseded, allocations flagged, CTR hold LOT_SUPERSEDED
  alt a CTR at PENDING_EXTERNAL_ISSUANCE or later rests on the lot
    CO->>XP: notice with the corrected evidence
    Note over XP: Any change to an external certificate is made by the registry and reaches QWATT as a confirmation
  else no external record
    Note over DN: Re-derived inside QWATT by a matching run and new statements
  end
```

The approved lot is never edited, no counter position is given to two records, and the correction is covered by the next checkpoint, so a package built afterwards cannot omit it.

### 11.6 Manual support of an external issuance request, and recording the external confirmation

Rules: doc 12 §4.1 (steps M-1 to M-10) and §4.2; doc 08 §B.4 (X-01 to X-08). This is the overview of doc 12's sequence. QWATT never logs into a registry and holds no registry credentials (doc 11 KC-09).

```mermaid
sequenceDiagram
  autonumber
  participant OP as Operator person
  participant TV as Technical verifier
  participant CO as Core
  participant AO as Attribute owner
  participant RG as Registrant
  participant RY as Registry and Issuer
  OP->>CO: create an issuance candidate for one binding and one period
  CO->>CO: checks on eligibility, claim status, free positions and whole MWh
  TV->>CO: co-sign ELIGIBLE
  OP->>CO: build the issuance support pack
  TV->>CO: review and sign the pack manifest
  AO->>CO: authorise the request with own key
  CO->>RG: hand over the pack, CTR to PENDING_EXTERNAL_ISSUANCE
  Note over RG,RY: Where the scheme requires it, a Production Auditor verifies the volume
  RG->>RY: issue request with own credentials
  RG->>CO: upload the submission receipt
  alt issuance confirmed
    RY-->>RG: certificates credited to the account
    RG->>CO: upload the issuance confirmation
    CO->>CO: hash, store, checks C-1 to C-3
    TV->>CO: checks C-4 to C-9, as a person who did not upload
    CO->>CO: CTR to ISSUED, bind external identifiers, sync status IN_SYNC
  else rejected or withdrawn
    RY-->>RG: rejection or withdrawal acknowledgement
    RG->>CO: upload the notice
    TV->>CO: second check
    CO->>CO: CTR to CANCELLED, positions released
  else no confirmation within the time limit
    CO->>CO: sync status UNKNOWN, hold SYNC_UNKNOWN, positions kept
  end
```

The sequence starts after step M-1 of doc 12 §4.1: a registry binding in state `REGISTERED` exists, which presupposes a registered production device and an account holder outside QWATT. None exists today, and under the pilot plan no pilot energy would reach this sequence (14.1). Doc 12 §4.1 also carries branches that are omitted here, among them a request the registry refers back for more evidence. The CTR moved by an upload says so wherever its state is shown: "source: uploaded registry document, not authenticated by QWATT" (doc 08 §B.7, N-4). Whether the Production Auditor acts before or after the request is lodged is TO VERIFY (doc 12 TV12-02). In the pilot the second check is by the other founder and is `internally reviewed`.

## 12. Layer 14 — applications

### 12.1 Today, and scope of this section

Today there is no authenticated application and no user account (doc 02 §10). What exists is a static site in Spanish and English whose pages run checks in the visitor's browser on simulated runs: `verificacion.html`, `reconcile.html`, `comprobar.html`, `constancia.html`, `proof.html`, `console.html` (doc 02 §9; doc 09 §9.1), reviewed from source at commit `78e8e3c` (TV05-01). These become the public interface of 12.6.

This section specifies workflows, information architecture, the data each screen needs and the states that matter. It specifies no layout, colour, component or wording beyond fixed labels that other documents already define. Screen identifiers are local (`SO-`, `VA-`, `EB-`, `PU-`, `AD-`). Who will actually use four of the five interfaces is not known: no site owner other than possibly a founder, no buyer, no auditor and no registry counterpart exists (TV05-04). Section 14.1 says which interfaces should wait.

### 12.2 Rules common to all five interfaces

| ID | Rule | Source |
|---|---|---|
| UX-1 | One application API, five interfaces. The public interface is static and needs no account. The other four are workspaces of one web client with separate navigation and separate permissions. A person who holds two roles chooses a workspace, and every signed act carries exactly one role | Doc 11 §3 |
| UX-2 | Every screen that shows an energy quantity shows, in the same line or header, the environment (`ENV-A`, `ENV-B`, `ENV-C`), the measurement evidence tier, the authorization level and the review status. A T0 quantity is marked "Simulated input" or "Replayed dataset" wherever the number appears, including exports | Doc 11 SOD-04; doc 07 §10.1 |
| UX-3 | Signing is explicit. Before a signed act the screen shows the object, its content ID, the role and the environment that will be signed. The signature is made on the user's device with the user's own key; the server never holds it. If the key or the second person is not available, the act waits. The page is not the signing tool: in Version 1 the signature is made by the toolkit's signing command, or by a wallet for a declaration key, which recomputes the content ID from the payload and shows it before signing (doc 05a §7.1). The screen and the tool must show the same content ID, and the screen says that the tool's display is the one that counts. A sign-in assertion of a second factor is never used as an approval. Whether owners, buyers and auditors can work this way is not known (TV05-05) | Doc 09 §5.4; doc 11 SOD-10; doc 05a §7.1 |
| UX-4 | Internal records and external certificates never share a list, a counter or a total. Every external state is shown with its as-of date, channel and sync status | Doc 08 L-3, L-4 |
| UX-5 | Unknown is shown as unknown. No screen substitutes zero, the last known value or a positive default. Fixed texts: "No reading since [time]"; "External status unknown since [time]"; "Status unknown: treated as ineligible" | ADR-017; doc 12 §5.5 |
| UX-6 | A hold is shown next to the state it blocks, with its cause and who can lift it. It never replaces the state | Doc 06 §5.2; doc 08 §B.5 |
| UX-7 | No score, rating, grade, ranking, badge or "percentage green". No CO2 figure outside the carbon reporting screens, and there only with method, factor type and version | Doc 07 §10.1 |
| UX-8 | Naming: evidence statement, issuance candidate, certificate tracking record. Verbs for QWATT acts: record, approve, allocate, mark as claimed. "Issue", "transfer", "redeem", "retire" and "cancel" appear only in sentences that name the external party that did it | Doc 08 N-1 to N-5 |
| UX-9 | Quantities are integers in storage and exact decimal strings on screen: Wh, or MWh to six decimals. Times are shown in the site's local time with the UTC offset, and in UTC in every export. A local day at a daylight-saving change shows 23 or 25 hours | Study convention on time (doc 05a §4.1); doc 06 §5.4 |
| UX-10 | Every list can be exported with `record_class`, schema and rule-set versions. Every export and every view of confidential data is logged | Doc 08 L-5 |
| UX-11 | Interval values of a household site are visible to the site owner, to operator persons and technical verifiers within their scope, and to an auditor through a confidential package. They appear on no public screen without the owner's recorded consent | ADR-020; doc 11 §10.1 |
| UX-12 | Display names follow section 1.4. A founder's signature is shown as QWATT's, whatever role was exercised | Doc 11 SOD-04 |
| UX-13 | Application strings and export templates fall under the banned-term test that today covers deployed pages (`QWATT:ops/site.test.js:330`), extended with the terms of doc 08 N-1 | Doc 08 L-7 |

What no interface will show: a sustainability score or rating; a claim that energy "was renewable", "is green" or "is carbon-free"; "carbon neutral" or "net zero"; an internal record styled, named or laid out as a certificate (borders, seals, serial numbers in certificate form, the words of doc 08 N-1); a scheme's logo or mark; a price, a balance or a holding of QWATT units; a total that adds evidence statements to external certificates; an external state without its as-of date; a QWATT figure labelled "official" or "verified".

### 12.3 Site operators

**Users and goals.** A `site_owner`, or a person acting for the site as `data_provider`; a `meter_operator` sees SO-2 and SO-6 only. Their goals: know whether the metering works; know what was accepted, held, refused or missing, and why; supply documents and declarations; understand a reconciliation result; decide what may be published.

**Primary workflows.**

1. *Daily check.* (1) Open SO-1. (2) Read the age of the last reading per measurement point. (3) Open any slot shown as missing, quarantined or rejected. (4) Read the rule that fired and the evidence it asks for. (5) Submit the evidence in SO-6 or leave the slot as it is.
2. *Answer a gap.* (1) Open SO-4. (2) See each gap with start, end and what is known: gateway silent, device silent, link down. (3) See whether segments are still held on the gateway, so that back-fill is expected. (4) If the gap persists, record its cause with a document. (5) The gap stays a gap. The only entry by hand is a photographed register reading, recorded as a manual reading with its image as raw evidence (doc 06 §3.10).
3. *Submit evidence.* (1) Choose the type: distributor bill, commissioning record, seal record, calibration certificate, contract extract, declaration. (2) Upload; the content ID is shown. (3) For a declaration, read the text and sign with the owner's key. (4) Receive a receipt. (5) Follow its status: received, checked by a second person, used in an assessment, expired.
4. *Read a reconciliation.* (1) Open SO-5 for a period. (2) See the primary meter, the second source and the third reference side by side, with the check, the tolerance set and its version. (3) See the result and any hold. (4) Open a dispute if the result is contested (doc 11 §9.2).
5. *Grant and withdraw.* (1) Grant read-only access to a data source. (2) Give or refuse consent to publish interval values. (3) Withdraw either; the screen states the effect before the signature: later packages carry commitments only, and files already published cannot be recalled (TV05-07).
6. *Registry tasks, phase 6.* As attribute owner: read a candidate and its pack summary and authorise the request with own key (doc 12 §4.1, M-6). As registrant: lodge the request in the registry outside QWATT, then upload the receipt and the confirmation (M-7, M-9).

**Information architecture.**

```text
Site workspace
├── Generation                    SO-1
├── Meters and gateway            SO-2
├── Data quality                  SO-3
│   └── Missing readings          SO-4
├── Source reconciliation         SO-5
├── Evidence submissions          SO-6
│   ├── Documents
│   ├── Declarations
│   └── Grants and consent
├── Lots and statements           SO-7
├── Registry tasks                SO-8   (phase 6)
└── Disputes                      SO-9
```

| Screen | Brief item | Key objects | Data needed | Empty and error states that matter |
|---|---|---|---|---|
| SO-1 Generation | Generation dashboard | Intervals of the chosen period by state; lots by state; AGC head | Interval energy per slot with state, tier and holds; last reading time per measurement point; lot ranges | Five quantities kept apart, never one total: approved; reconciled, not yet in a lot; quarantined; rejected; missing. "Simulated input" in T0. "No device enrolled." "No reading since [time]" |
| SO-2 Meters and gateway | Meter status | Devices, device profile, gateway | Serial number, firmware, declared class, calibration reference and expiry, seal register, last identity read-back; gateway last contact, spool backlog, clock source and offset, key state | "Calibration reference expired or missing: tier capped" (`DQ-029`). "Device identity changed: readings held" (`DQ-020`). "Gateway key suspended." A device with no declared class shows "class not declared", never a blank |
| SO-3 Data quality | Data quality | Rule decisions | Per rule: count by severity, affected slots, rule-set version, evidence the rule requires | "No rule run yet for this period." A statistical detector's finding is labelled "for review", never "fault" |
| SO-4 Missing readings | Missing readings | Gaps; coarse intervals | Gap bounds, cause if recorded, spool state, whether the device keeps a register or a load profile | "Back-fill expected: segments held on the gateway." "Energy not recoverable: device has no energy register" (doc 06 §4.3). No estimated value is offered |
| SO-5 Source reconciliation | Reconciliation | Reconciliation reports; holds | Checks RC-1 to RC-5 with compared quantities, tolerance set, basis, path independence | "Single source: nothing to compare." "Third reference not available." Hold `RECONCILIATION_FAILED` with the three possible outcomes |
| SO-6 Evidence submissions | Evidence submissions | Documents, declarations, grants | Content ID, type, date, expiry, signer, status, where used | "Declaration expires in [n] days." "Document received, not yet checked by a second person" |
| SO-7 Lots and statements | — | Lots; evidence statements | Lot period, energy, range, level, review status, eligibility results; statement with its fixed disclaimer (doc 08 L-1) | "Not assessed" and "Undetermined: treated as ineligible" are shown as such. A founder-owned site shows "Site owned by an operator founder" |
| SO-8 Registry tasks | — | Candidates; submissions; confirmations | Candidate with "Issuance candidate. No certificate has been issued." (doc 08 L-2); deadlines; documents asked for | "External status unknown since [time]." "Upload awaiting second check" |
| SO-9 Disputes | — | Dispute records | Stage, handler, time limits, affected objects | "No handler qualifies: waiting for an external reviewer" |

**Never shown here.** A single headline "energy produced" figure that mixes states; an estimate filling a gap; savings, emissions avoided or any environmental equivalence; "certified" or "verified" next to a quantity; a count of certificates "earned".

### 12.4 Verifiers and auditors

**Users and goals.** A `technical_verifier`: in the pilot the founder who did not propose the item; later an engaged reviewer. An `independent_auditor`, who reads within an assigned scope and signs a review but changes no object state (doc 11 §3). Their goals: decide queued items on the evidence; reproduce what the system computed; see who did what; take evidence away in a form that can be checked without QWATT.

**Primary workflows.**

1. *Work the queue.* (1) Open VA-1. (2) Items the user is barred from (own proposal, own data, a relationship with the site) are listed with the reason and cannot be opened for decision. (3) Open an item. (4) Read every rule decision with its inputs hash and the evidence the rule requires. (5) Sign a release or a rejection with a reason. (6) The item leaves the queue; the event is in the log.
2. *Investigate an exception.* (1) Open VA-2 on an interval. (2) See the primary series, the second source, the third reference, the readings with their raw evidence references, device events around the slot, earlier decisions. (3) Run the stated rule-set version again and compare the decision records. (4) Record a finding. (5) Propose a release, a rejection, a request for evidence or a dispute.
3. *Review a lot proposal.* (1) Open the proposal and its completeness report. (2) Download the lot bundle and recompute the energy from raw evidence with the offline verifier; a result computed only by the server is not the verifier's own recomputation. (3) Check that tier evidence is valid for the whole period. (4) Sign approval, or rejection with a reason. (5) Read the computed authorization level and review status.
4. *Second check of an external confirmation.* (1) Open the uploaded document and the fields keyed from it. (2) Apply checks C-4 to C-9 (doc 12 §4.2). (3) Use the registry's own verification route where one exists. (4) Sign acceptance or refusal. (5) The record moves or takes `SYNC_CONFLICT`.
5. *Auditor review.* (1) Accept the assignment with a relationship declaration and a scope document. (2) Receive the confidential package. (3) Verify it offline. (4) Sample records in VA-3, read-only. (5) Sign a review envelope bound to the scope. (6) Review status is recomputed for the objects and period the scope names, and for nothing else (doc 11 SOD-03).
6. *Audit export.* (1) Choose site, period and object types. (2) The system builds a confidential package with the approval history and decision records. (3) The export is logged with its recipient.

**Information architecture.**

```text
Review workspace
├── Queue                         VA-1
│   ├── Quarantined intervals
│   ├── Reconciliation holds
│   ├── Lot proposals
│   ├── Eligibility assessments
│   ├── Support packs
│   └── Confirmations to check
├── Investigation                 VA-2
├── Evidence review               VA-3
│   ├── Readings and raw evidence
│   ├── Devices and commissioning
│   └── Documents and declarations
├── History                       VA-4
├── Disputes                      VA-5
└── Exports                       VA-6
```

| Screen | Brief item | Key objects | Data needed | Empty and error states that matter |
|---|---|---|---|---|
| VA-1 Queue | Validation queue | Items awaiting a second person | Item type, site, age, time limit, proposer, bar status | "Barred: you proposed this item." "No second person available: item waits." An empty queue says when it was last filled, not "all clear" |
| VA-2 Investigation | Exception investigation | One interval version and its context | Decisions, inputs hash, rule-set and parameter-set versions, series of all sources, device events, raw references | "Raw evidence object not retrievable": the item cannot be released. "Rule could not be evaluated: input missing" is a finding, not a pass |
| VA-3 Evidence review | Evidence review | Raw objects, readings, device records, documents | Content IDs, sizes, adapters and profile versions, signatures with key and validity window | "Signature suspect: key reported compromised from [time]" (doc 09 §7.2). "Document expired" |
| VA-4 History | Approval history | Evidence-log events of the scope | Event type, states before and after, actor key, role, relationship class, envelopes, checkpoint and anchor that cover it | "Not yet under an anchored checkpoint." A superseded object shows what replaced it |
| VA-5 Disputes | — | Dispute records | As SO-9, plus evidence by hash and decisions | "Handler barred" |
| VA-6 Exports | Audit exports | Packages; export log | Package ID, variant, `status_as_of`, depth available, recipient | "Package verdict PENDING: an object is not yet under a confirmed anchor" |

**Never shown here.** A one-click "approve all"; an approval control on an item the user proposed; a default decision; a pre-filled reason; the label "independent" on a review by a founder or staff; "verified" as a result (doc 09 §9.5); an auditor's conclusion summarised by QWATT in its own words.

### 12.5 Energy buyers

**Users and goals.** Persons of an `energy_buyer` organisation. Their goals: see which generation was allocated to their consumption and on what evidence; see what a registry has confirmed about certificates held or redeemed for them; supply consumption data; obtain a labelled calculation for a reporting period.

The brief's item names are kept as references; the screen titles differ where the brief's word would mislead. "Certificate inventory" is a list of mirrored external certificates: QWATT holds none. "Retirement history" is a list of redemptions that a registry confirmed.

**Primary workflows.**

1. *Supply consumption data.* (1) Upload a file or grant a source. (2) See the consumption record set, its evidence tier and its content ID. (3) A corrected file is a new set that supersedes the old one.
2. *Trace an allocation.* (1) Open EB-1. (2) Choose an allocation. (3) See the lot, the evidence statement, the tier, level and review status. (4) Open the public package. (5) Check it in the browser or offline.
3. *Record a redemption.* (1) The buyer or the attribute owner redeems in the registry, outside QWATT. (2) Upload the redemption statement. (3) The system hashes it and runs checks C-1 to C-3. (4) A second person checks it. (5) The record becomes `RETIRED` and the matching allocation's backing becomes `CONFIRMED` (doc 07 §8.4).
4. *Obtain a calculation.* (1) Choose a period and a method. (2) See the factor versions the method will use, with their type. (3) Run. (4) Read the result with its labels. (5) Export the run record, from which a third party can repeat the calculation (doc 07 §7.3).

**Information architecture.**

```text
Buyer workspace
├── Energy provenance             EB-1
├── External certificates         EB-2   (mirror of registry documents)
│   └── Issuance candidates              (listed apart)
├── Consumption and matching      EB-3
│   ├── Consumption data
│   └── Matching runs
├── Redemptions confirmed         EB-4
└── Carbon reporting              EB-5
    ├── Calculation runs
    └── Factors and methods
```

| Screen | Brief item | Key objects | Data needed | Empty and error states that matter |
|---|---|---|---|---|
| EB-1 Energy provenance | Energy provenance | Allocation records; lots; statements | Per allocation: source site by public ID, technology, grid system, production hour or period, quantity in Wh, basis (`CERT_BACKED` or `ATTRIBUTE_ASSIGNED`), tier, level, review status, package link | "Simulated input: supports no statement about a real site or consumer." "Allocation suspended: lot disputed." "No allocation recorded." Site address and coordinates are never shown |
| EB-2 External certificates | Certificate inventory | CTRs at `ISSUED` or later where the organisation is intended or confirmed beneficiary or holder | The fixed form of doc 08 N-4: scheme, identifier as printed, issuer as printed, state, as-of date, source; sync status; holds | "No external certificate is recorded for your organisation. Certificates exist only in the registry." "External status unknown since [time]" and nothing else. Candidates are listed apart under "Issuance candidate. No certificate has been issued." |
| EB-3 Consumption and matching | Consumption matching | Consumption record sets; matching runs; allocation ledger | Per unit: consumption, allocated, unmatched, suspended, each apart; granularity; policy; market boundary | "Hourly share computed from hourly records only." "Internal matching. Not a granular certificate" (doc 07 §9.3). "Consumption data missing for [n] hours" |
| EB-4 Redemptions confirmed | Retirement history | CTRs at `RETIRED` | Beneficiary, purpose and reporting period as printed; statement reference; check result (`REGISTRY_ROUTE_VERIFIED`, `SECOND_PERSON_CHECKED`, `UNVERIFIED`) | "Source: uploaded registry document, not authenticated by QWATT." "No redemption recorded" |
| EB-5 Carbon reporting | Carbon reporting | Calculation runs; factor versions | Method ID and version, factor versions and types, inputs by content ID, lowest tier, review status, share of estimated data | "Market-based figure not available: no confirmed external instrument." "Factor computed by QWATT: an estimate, not an official value" (doc 07 §4.2). Location-based and market-based figures are separate results, never summed or netted |

**Never shown here.** A "retire" or "redeem" control; a balance of certificates held at QWATT; "100 % renewable", "24/7 carbon-free" or any matched percentage without its granularity and method; an avoided-emission figure as a reduction, a credit or an offset; one number combining operational and lifecycle emissions; a comparison or ranking against other buyers.

### 12.6 Public users

**Users and goals.** Anyone, as `public_observer`: a prospective auditor, a registry or issuer employee, a journalist, a counterparty of a site owner. No account. Their goals: check a piece of QWATT evidence without trusting QWATT; see what QWATT says it does and under which versions; see plainly what the check does not establish.

**Primary workflows.**

1. *Check a package in the browser.* (1) Open PU-1 with a package ID or a local file. (2) The page fetches public files and reads the ledger; a confidential package is opened locally and never uploaded. (3) The checks of doc 09 §9.5 run in the browser. (4) The report shows each check, the verdict, the depth and the limits statement.
2. *Check offline.* (1) Read PU-4 for the toolkit release hash and the trust roots. (2) Obtain them also from a second place. (3) Run the offline verifier. The page says that a page served by QWATT can be changed by QWATT.
3. *Report a discrepancy.* (1) Open PU-7. (2) Describe it and attach the report file. (3) The filing is logged and receives an identifier; it changes no state before triage (doc 11 §9.2).

**Information architecture.**

```text
Public site
├── Check evidence                PU-1   (extends verificacion.html, comprobar.html)
├── Logs, checkpoints and anchors PU-2   (extends reconcile.html, proof.html)
├── External certificate reference PU-3  (where available)
├── Methodology and versions      PU-4
├── Keys and signers              PU-5
├── Corrections and disputes      PU-6
└── Report a discrepancy          PU-7
```

| Screen | Brief item | Key objects | Data needed | Empty and error states that matter |
|---|---|---|---|---|
| PU-1 Check evidence | Evidence verification; cryptographic verification results | Package; report | Manifest, objects, envelopes, proofs, anchor transactions; trust roots | Verdicts `CONSISTENT`, `INCOMPLETE`, `PENDING`, `FAILED`, each with depth. A check that could not run shows `NOT_RUN` with its reason. "Simulated input" from signed data, not from a fixed label. The limits statement closes every report |
| PU-2 Logs, checkpoints and anchors | Cryptographic verification results | Feed; checkpoints; anchors; refusals | Heads lists, checkpoint chain, anchor records, signer sets by ledger range | "Anchor reconciliation: source not readable" is distinct from BROKEN. "Checkpoint published, not anchored." For a site without publication consent: body hashes only |
| PU-3 External certificate reference | Certificate status, where available | CTR snapshot cited by a statement | The fixed form of doc 08 N-4 with as-of date and channel; a link to the registry's own public check where one exists (TV05-08) | "No external certificate is recorded for this evidence." "Issuance candidate. No certificate has been issued." "External status unknown since [time]." The registry is named as the authority |
| PU-4 Methodology and versions | Public methodology | Rule sets, schemas, methodologies, factor versions, verifier releases | Version, content ID, effective dates, change notes | A document whose hash does not match its registered content ID is shown as a failure |
| PU-5 Keys and signers | Cryptographic verification results | Key registry; anchoring signer sets | Key ID, role, relationship class, validity window, key events; no personal name | "2-of-3 multisignature; the founders hold two keys", until an external holder is named (doc 11 SOD-06) |
| PU-6 Corrections and disputes | — | Supersession chains; yearly dispute summary | Event, reason code, both content IDs | "Superseded on [date] by [content ID]" on every view of a superseded object |
| PU-7 Report a discrepancy | — | Filing | Text, attachment hash | "Logged. This filing changes no record until it has been triaged." |

**Never shown here.** Interval values, addresses, coordinates, serial numbers or names from a household site without recorded consent; a seal, tick or "verified" mark that outlives the check the visitor ran; QWATT's own last result presented as the visitor's; a statement that a check proves renewable origin, ownership or absence of other claims; the testnet contract's record without the label of doc 08 §B.8.

### 12.7 Platform administrators

**Users and goals.** QWATT operator persons: today the two founders. Their goals: enrol sites, devices and people correctly; run the proposing side of every workflow; change rules and methods under control; see failures early and record them; keep the mirror of registry states honest.

The brief lists six items. A seventh screen group, evidence operations, is added because the proposer's acts (drafting lots, corrections, statements, packages and candidates) need a place and belong to no other role.

**Primary workflows.**

1. *Register a device.* (1) Create the site and its measurement points. (2) Record the device with serial number, declared class, profile and firmware. (3) Attach the meter operator's signed commissioning record and the site owner's consent. (4) Enrol the gateway key on site. (5) A second operator person co-signs. All three parties are required (doc 11 §3).
2. *Grant a role.* (1) Register the organisation and person at the identity level of the role. (2) Record the relationship declaration. (3) The person generates a key on their own device and proves possession. (4) Two operator persons sign the grant. (5) The system refuses an assignment the relationship register forbids, such as `independent_auditor` for a founder (doc 11 SOD-02).
3. *Change a rule set or a method.* (1) Propose the new version with its artefact hash. (2) Replay it on the `ENV-A` and `ENV-B` datasets and publish the difference in decisions. (3) A second person signs. (4) The notice period runs. (5) The version takes effect; earlier objects keep the version they were produced with (doc 11 §9.1).
4. *Handle an incident.* (1) Open an incident record: type, time detected, affected objects. (2) Take the reducing action one person may take: suspend a key, a feed, a role or a site. (3) Obtain the co-signature within 72 hours. (4) For a key: record the compromise time with the holder; the system lists every object first anchored after it. (5) Open the disputes the rules oblige. (6) Close with a record of cause and actions; the record's hash goes to the evidence log. Doc 05a owns the procedures; doc 10 the threats.
5. *Run a registry reconciliation.* (1) Open a run for one registry, account and period. (2) Ask the account holder for exports. (3) Review line verdicts. (4) Sign the report; a technical verifier countersigns. (5) Conflicts set `SYNC_CONFLICT`; a missing export gives `SOURCE_DOWN`, never RECONCILED (doc 12 §4.5).
6. *Daily health check.* (1) Open AD-6. (2) Read ingestion lag per gateway, queue ages, age of the last checkpoint and of the last anchor, state of the second operator service, refusals. (3) Open an incident for anything outside its limit.

**Information architecture.**

```text
Operations workspace
├── Sites and devices             AD-1
├── People, roles and keys        AD-2
├── Methodology and versions      AD-3
│   ├── Rule sets and parameters
│   ├── Schemas and package format
│   ├── Calculation methods
│   └── Emission factors
├── Incidents                     AD-4
├── Registry reconciliation       AD-5
│   ├── Descriptors and bindings
│   ├── Submissions and time limits
│   └── Runs
├── System health                 AD-6
└── Evidence operations           AD-7
    ├── Lots to propose
    ├── Corrections
    ├── Statements and packages
    └── Issuance candidates
```

| Screen | Brief item | Key objects | Data needed | Empty and error states that matter |
|---|---|---|---|---|
| AD-1 Sites and devices | Device registration | Sites, measurement points, devices, profiles, gateways | Configuration version, generation basis, commissioning and seal records, calibration references, device events | "Installer's record missing: tier cannot exceed T1." "Third-party commissioning record missing: tier cannot exceed T2" (doc 06 §3.9). "Serial number already bound to another site" (doc 08 DC-04). "Configuration changed: `DQ-032` open" |
| AD-2 People, roles and keys | Permissions | Organisations, persons, role assignments, relationship register, key registry | Identity level, declarations, key events, validity windows | "Assignment refused: declared relationship." "Second person required." "Key suspended, co-signature due in [n] hours" |
| AD-3 Methodology and versions | Methodology management | Rule sets, parameter sets, schemas, methods, factor versions | Version, artefact hash, replay difference, signers, notice period, effective date | "Replay not run: version cannot be proposed." A loosening change is marked major. A factor without type and allowed uses cannot be registered (doc 07 §6) |
| AD-4 Incidents | Incident management | Incident records; suspensions; revocations; voided checkpoints | Affected objects, key events, actions, deadlines | "Compromise time not bounded: every signature of the key is suspect" (doc 11 KR-1) |
| AD-5 Registry reconciliation | Registry reconciliation | Descriptors, bindings, submissions, confirmations, runs | Time limits, line verdicts, sync status, holds, claim-status fields | "Descriptor entry unconfirmed: no hand-over possible" (doc 12 §3.4). "Registry reconciliation: SOURCE_DOWN." "External status unknown since [time]" |
| AD-6 System health | System health | Process and queue metrics; checkpoint and anchor state | Lag, backlog, ages, last results of both operator services, storage | "Silence is not health": a monitor that has not reported is shown as failed, as the existing tools already require (`QWATT:ops/outside-check.js:20`). "Second operator service not seen since [time]" |
| AD-7 Evidence operations | — | Drafts and proposals awaiting the proposer or the second person | Completeness reports, holds, settling windows, positions free, claimed, carried, reserved and void | "Settling window open until [time]." "Slot on hold: lot cannot be drafted." "Deficit: [n] Wh reserved for [record]" |

**Never shown here.** An override for a rule decision, an eligibility result, an external state or a sync status; an edit control on any stored record; a way to set `VALIDATED`, `ELIGIBLE` or `IN_SYNC` by hand; a function to act as another user; a view or export of any private key; a single-person approval path in `ENV-C`; a registry login form.

### 12.8 Coverage of the brief's Layer 14 list

| Interface | Brief item and the screen that carries it |
|---|---|
| Site operators | Generation dashboard SO-1 · meter status SO-2 · data quality SO-3 · missing readings SO-4 · reconciliation SO-5 · evidence submissions SO-6 |
| Verifiers and auditors | Validation queue VA-1 · exception investigation VA-2 · evidence review VA-3 · approval history VA-4 · audit exports VA-6 |
| Energy buyers | Energy provenance EB-1 · certificate inventory EB-2 · consumption matching EB-3 · retirement history EB-4 · carbon reporting EB-5 |
| Public users | Evidence verification PU-1 · certificate status where available PU-3 · public methodology PU-4 · cryptographic verification results PU-1, PU-2, PU-5 |
| Platform administrators | Device registration AD-1 · permissions AD-2 · methodology management AD-3 · incident management AD-4 · registry reconciliation AD-5 · system health AD-6 |

## 13. What Version 1 reuses, changes and adds

The brief asks not to rebuild existing functionality without need. Doc 02 §11 gives the verdict per component; this table gives the place each takes in the Version 1 containers and modules. "Reused" means the code is kept and called as it is. "Changed" means it is kept and modified as stated. None of the changes exists.

### 13.1 Existing code

| Existing component | Repository path | Version 1 | What changes | Container or module |
|---|---|---|---|---|
| Canonical JSON and SHA-256 hashing | `QWATT:protocol/evidence.js:31-54` | Changed | One canonicaliser instead of four (`QWATT:ingest/lib/normalize.js:239-244` is one of the permissive copies); specified as an integer-only profile; domain-separated tags for new objects; legacy objects are not hashed again (doc 09 §4.3, §5.1) | Protocol core |
| Merkle roots over intervals and raw samples | `QWATT:protocol/evidence.js:65-81` | Changed | Domain-separated tree with inclusion proofs for new objects; legacy roots stay checkable by the existing code (doc 09 §5.3) | Protocol core |
| Interval schema v1.1.0 | `QWATT:protocol/interval.schema.json:4-51` | Changed | Becomes a per-measurement-point interval with versions; a per-device reading schema is added in front of it (doc 06 §4.4, §4.10) | ingestion; reconciliation |
| Modbus TCP, HTTP and CSV adapters | `QWATT:ingest/adapters/modbus.js:37-90`; `QWATT:ingest/adapters/http.js:50-61`; `QWATT:ingest/adapters/csv.js:51-56` | Changed | Sender authentication, device time, idempotency keys, atomic handling, mandatory zone or offset (doc 06 §4.2) | Gateway agent; ingestion API |
| Modbus RTU adapter | `QWATT:ingest/adapters/modbus.js:94-108` | Changed | Finished and run on a device; never run on one today (doc 02 §4, EX-04) | Gateway agent |
| Register maps of two bench devices | `QWATT:ingest/maps/pzem-017.json:19`; `QWATT:ingest/maps/epever-tracer.json:20` | Changed | Become device profiles with register step, modulus and time convention (doc 06 §6) | ingestion |
| Interval builder | `QWATT:ingest/lib/normalize.js:187-228` | Redesigned | Register differences in integer arithmetic; no clamping of a negative difference (today `QWATT:ingest/lib/normalize.js:199`); explicit reset and rollover events (doc 06 §5.4) | reconciliation |
| Cross-adapter equivalence harness | `QWATT:ingest/harness.js:4-6` | Reused | Extended to the reading schema | Test suite of ingestion |
| Gate engine and specification, G0 to G3 | `QWATT:assets/qwatt-gates.js:102-202`; `QWATT:protocol/gates.spec.json:47-82` | Changed | Rules under `DQ-` identifiers with versions, per-site parameters and a quarantine outcome; the smaller-of-two-meters basis (`QWATT:protocol/gates.spec.json:18`) gives way to one authoritative source (doc 06a §2.6) | validation |
| Conformance cases and reason-code registry | `QWATT:protocol/conformance.test.js:4`; `QWATT:protocol/reasons.json:2` | Reused | Extended with the unit and adversarial tests of doc 06a | validation |
| Legacy validators V1 to V7 | `QWATT:mining-rig/validators.js:111-260` | Retired | Three ideas stay as rule candidates (doc 02 §11) | — |
| Hourly batch, hash chain, door checks, batch verifier | `QWATT:batch/assemble.js:217-269`; `QWATT:batch/verify.js:179-302` | Changed | The batch stays as the hourly grouping of intervals and is no longer the anchored unit; legacy feeds keep their verdicts (doc 09 §4.3, §6) | evidence log and checkpoints; offline verifier |
| Deterministic anchoring transaction | `QWATT:anchor/tx.js:86-102` | Changed | Format `cp1`: one `manage_data` entry with the checkpoint hash; the entry with a site's cumulative energy is dropped (doc 09 §5.6) | Proposer service |
| Proposer and verifier services; rebuild and compare | `QWATT:anchor/proposer.js:39-41`; `QWATT:anchor/tx.js:121-168` | Changed | The second service runs six checks on a checkpoint instead of re-deriving a batch; a refused tail is rebuilt, not skipped | Proposer service; second operator service |
| Signing through stellar-cli identities; refusal to run on the public network | `QWATT:anchor/signer.js:94-99` | Reused | Identity files encrypted or hardware-backed (doc 11 KC-06) | Zone A |
| Account policy 2/2/3 | `QWATT:anchor/tests-abcd.test.js:2` | Reused | A named external holder for the third key, and a succession procedure, are still needed (doc 09 §7.3; ADR-021) | Zone A |
| Relay | `QWATT:relay/accrual.js:100-223` | Off the critical path | Runs only while the testnet contract is kept (ADR-011) | — |
| Contract `qwatt-issuance` | `soroban:contracts/qwatt-issuance/src/lib.rs:236-482` | Off the critical path | Frozen testnet experiment; no new function, no site of live class (doc 09 §4.2, option B). Its code identifiers `accrue` and `retire` stay on testnet only | — |
| Reference model and differential tests | `soroban:model/model.mjs:3-5` | Reused as a method | Applied to the approved generation counter and its corrections | Test suite of lots and approvals |
| Statement format v1 | `soroban:statements/statements.mjs:59-66`; `QWATT:protocol/statements.js:105-107` | Changed | Becomes the evidence statement: lot references, production period, tier, signer roles; ownership wording dropped (doc 08 §B.7) | evidence export |
| Anchor reconciliation and contract reconciliation, engines and CLI | `QWATT:assets/qwatt-reconcile.js:380-382`; `QWATT:anchor/reconcile-cli.js:3`; `QWATT:ops/reconcile-v3.js:3` | Changed | Fixed titles (section 1.4); the simulated-input label stops being a pass condition; anchors judged against the signer set valid at their ledger (doc 11 KR-4) | Offline verifier; public pages |
| Recomputation of interval energy from raw samples | `QWATT:live/rederive.js:7-8` | Changed | Becomes a standard step of the verifier at depth D3; today it runs on no host (doc 02 §4, EX-11) | Offline verifier |
| Event archive; transaction archive | `QWATT:archive/events.js:46`; `QWATT:ops/archive-run.js:3-15` | Changed | The manifest-chain pattern is reused for the evidence log; anchor transactions are carried in packages (doc 09 §5.16) | evidence log and checkpoints |
| Simulator, fault schedule, expected-refusal list | `QWATT:live/simulator.js:4-6`; `QWATT:live/schedule.js:30-37` | Reused | It is `ENV-A`; output is always T0 | Test environments (doc 13) |
| Public dataset converter | `QWATT:batch/datasets/pvdaq.js:103-107` | Changed | Gains a test; seed of `ENV-B` | Test environments (doc 13) |
| Feed publication | `QWATT:ops/publish-feed.js:3` | Changed | Publishes log entries or body hashes, heads lists, checkpoints and packages; no raw samples of a real site | Proposer service; evidence export |
| Watchdog and outside check | `QWATT:ops/watch.js:37-48`; `QWATT:ops/outside-check.js:20` | Changed | Moved off the host they monitor; feed screen AD-6 | Operations (doc 05a) |
| Static site and verification pages | `QWATT:verificacion.html:352`; `QWATT:reconcile.html:65`; `QWATT:comprobar.html:66` | Changed | Extended to packages, logs, checkpoints, keys and methodology (section 12.6; doc 09 §9.1) | Public interface |
| Statement recording page | `QWATT:assets/pages/constancia.js:193` | Limited | Stays restricted to sites of simulated class while the contract is kept | Public site |
| Site claim linter | `QWATT:ops/site.test.js:330` | Reused | Extended to application strings, exports and statement templates (doc 08 L-7) | Test suite of every interface |
| August 2026 material: `mining-rig/`, `deployment.json`, `qwatt-wallet.js`, `set-home-domain.js`, the `issuance` block of the gate specification | `QWATT:mining-rig/miner.js:174-178`; `QWATT:protocol/gates.spec.json:12-20` | Retired | Removed from public surfaces; the gate specification needs a new version to drop the block (ADR-024; doc 02 §11) | — |

### 13.2 New in Version 1

Nothing in this list has code today.

| New element | Layer | Defined in |
|---|---|---|
| Gateway agent with a signed, hash-linked spool, back-fill and identity read-back | 2 | Doc 06 §4.3 |
| Reading schema `qwatt.reading` v2.0.0; raw evidence store under object lock; idempotency keys | 2 | Doc 06 §4.4 to §4.9 |
| Site, measurement-point and device registry; device profiles and device events | 1, 2 | Doc 06 §3.2, §3.8 |
| Rule catalogue beyond the four gates; decision records; statistical detectors that only quarantine | 3 | Doc 06a |
| Interval versions and holds; source reconciliation RC-1 to RC-5 | 4 | Doc 06 §5.2, §5.5 |
| Lots, approved generation counter, position dispositions, corrections, disputes | 4, 8 | Doc 06 §5.6 to §5.12 |
| Signature envelopes, key registry, evidence log, registry log, checkpoints | 5 | Doc 09 §5 |
| Evidence package in two variants; one offline verifier with a fixed verdict vocabulary | 11 | Doc 09 §9 |
| Identity and access: organisations, role assignments, relationship register, computed level and review status | 12 | Doc 11 |
| Eligibility assessments; certificate tracking records with holds and sync status | 6, 7 | Doc 08 |
| Registry port, `manual` adapter, confirmation intake, registry reconciliation | 13 | Doc 12 |
| Factor registry, calculation runs, consumption record sets, allocation ledger | 9, 10 | Doc 07 |
| Four authenticated interfaces and the application API | 14 | Section 12; doc 05a |
| PostgreSQL and object storage as the system of record | all | Doc 05a |

## 14. Non-goals, status and open points

### 14.1 Non-goals and deliberate omissions

Not built under Version 1, by decision:

1. **No certificate of QWATT's own, no registry, no account kept for others, no transfer or redemption function** (ADR-001, ADR-016). A certificate tracking record is a non-transferable mirror.
2. **No smart contract on the critical path, no per-site value on a ledger, nothing on mainnet** until the criteria of doc 09 §8.1 are met (ADR-010, ADR-011, ADR-022).
3. **No microservices, message broker, separate time-series database or container orchestration.** One codebase, one database, one object store (ADR-002, ADR-003, ADR-004). Doc 05a gives the conditions that would change this.
4. **No machine learning** (ADR-014).
5. **No registry API or file integration and no registry credentials at QWATT.** The `manual` adapter is the only one in scope (ADR-018).
6. **No threshold signatures and no zero-knowledge proofs.** Each signer stays visible as a separate envelope; withheld data is fixed by salted hashes, which cannot show a sum without disclosure (doc 09 §3.5, §5.5).
7. **No control of site equipment.** The gateway agent will send read requests only and will never write to a device register. This is a proposal of this document; doc 06 and doc 10 should confirm it. The rule binds QWATT's software and nothing else on the bus, since the manual of the DC meter module in the bench design documents an energy-reset command without authentication [R5:F3] (fetched; doc 03a §8).
8. **No estimated values in place of missing data**, in any interface or export.
9. **No public write API.** The public interface is static files and a discrepancy form.
10. **No visual design, mobile application or notification service** in this study.
11. **No pricing, billing, payment or unit of value** anywhere in the system.
12. **No wind, hydro or grid-scale storage model** beyond the measurement-point codes; these are phase 8 questions.
13. **No approved object for consumption** beyond the consumption record set (doc 06 TV06-18).

Specified here because the brief asks for all fourteen layers, and expected to wait or be cut by doc 15:

| Element | Why it can wait | What it depends on |
|---|---|---|
| Buyer interface (12.5); carbon and matching module | No buyer, no consumption data, no confirmed external certificate exists | Phase 4; doc 04 §7 (the gap hypothesis says nothing about buyers) |
| Registry adapters beyond recording a hand-over and an upload; screens SO-8 and AD-5 | No contact with any registry or issuer; the increment and tail rules decide whether a small site can request anything (doc 08 §B.2) | Phase 6; doc 12 §9.1 |
| Site-operator workspace as a separate interface | If the only site owner is a founder, the operations workspace covers the need | TV05-04; doc 11 TV11-02 |
| MQTT, SFTP and SCADA ingestion | One pilot site needs one gateway path and file upload | Doc 06 §6 |
| Eligibility and certificate tracking | As planned, the pilot kit reaches T1 (doc 06 §3.10) and no pilot energy would be assessed certificate-eligible (doc 08 §A.6) | Phase 6 |

The module dependency rule of section 6.2 is what makes these cuts possible without redesign: each removed element is at the end of the evidence order.

### 14.2 Status summary by layer

"Today" repeats doc 02 §10. "Ledger" answers, for this architecture, whether a public ledger is used by the layer; doc 01 gives the founders' answer to the brief's question on Stellar. "Outside party" names what QWATT cannot supply for itself.

| Layer | Today | Version 1 design | Ledger | Outside party needed |
|---|---|---|---|---|
| 1 Physical measurement | `Proposed`: nothing installed | `Proposed` | No | Installer; calibration laboratory (`Requires independent accreditation` for T3); distributor |
| 2 Ingestion | `Partially implemented` (simulator, files, one public dataset) | `Proposed` | No | Vendor and distributor for data access |
| 3 Validation | `Partially implemented` (four gates) | `Proposed` | No | None to build; thresholds need a real site |
| 4 Reconciliation and approved generation | `Partially implemented` (no lots, no corrections) | `Proposed` | No. Concurrent approvals are ordered by a database lock (doc 06 §5.3) | A reviewer outside QWATT for disputes both founders signed |
| 5 Cryptographic evidence | `Partially implemented` (per-batch anchors, no signatures below the anchor) | `Proposed` | Yes: one checkpoint hash per checkpoint period (proposed hourly, one day at most; doc 09 §5.6), two of three signatures | A named external holder for the third key |
| 6 Ownership and eligibility | `Proposed`: nothing | `Proposed` | No | Owners' declarations; counsel for legal questions |
| 7 Certificate tracking | `Requires regulatory or registry authorization` for any certificate | Mirror `Proposed` | No. A ledger copy of certificate states would read as a parallel registry (doc 09 §6) | Issuer and registry |
| 8 Double counting control | `Partially implemented` within one chain and one deployment | Within QWATT `Proposed`; across registries `Requires external integration` | No. A ledger cannot by itself resolve cross-registry duplicates (doc 08 §C.6) | Registries; declarants |
| 9 Carbon accounting | `Proposed`: nothing | `Proposed` | No | Factor publishers; a greenhouse-gas practitioner for review |
| 10 Matching | `Proposed`: nothing | `Proposed` | No | Consumers and their metering data |
| 11 Independent verification | `Implemented but not independently verified` | Package and toolkit `Proposed` | Read only: anchor inclusion and signer sets | Someone outside QWATT who actually runs it (doc 09 TV09-19) |
| 12 Governance, identity, permissions | `Partially implemented` (multisignature thresholds, key rules) | `Proposed` | Only the anchoring account's signers and thresholds are ledger state | Independent auditor; external anchor signer |
| 13 Registry interoperability | `Requires external integration`: nothing | `Proposed` (manual) | No | Issuer, registry, registrant |
| 14 Applications | `Partially implemented`: public static pages | `Proposed` | The public pages read the ledger | Real users for four of the five interfaces |

Read across, the table says what the architecture as a whole can and cannot be called. Every layer's design is `Proposed`. Nothing has been tested on a physical meter. Layers 1, 5, 7, 8, 11, 12 and 13 each depend on a party that has not been engaged. No layer, and no combination of layers, makes a QWATT record a certificate.

### 14.3 TO VERIFY items that affect the architecture

Items owned by other documents are cited by their identifiers and not repeated. Doc 17 consolidates all of them.

| ID | Question | Who can answer | What it changes here |
|---|---|---|---|
| TV05-01 | Does production serve commit `78e8e3c` of the site? | Founders | The description of the existing public interface (12.1) |
| TV05-02 | Which hosts will exist, and who operates each? In particular: does the proposer signing service share a machine with the application, and does the second operator service stay on a founder's own computer (doc 02 §12, rank 11)? Doc 05a §11.3 and §11.5 answer as a requirement, not as a fact: the proposer shares the server host under a dedicated user, and the second service moves to an always-on host at another provider, administered by the other operator person. The founders have not decided either point | Founders | Zones C and A (5.2, 5.3); boundary TB-07 |
| TV05-03 | Will a party other than QWATT hold a second copy of the public feed (doc 11 OC-07)? Today the record sits in one GitHub organisation | Founders; a prospective custodian | Zone P; whether withholding by QWATT is detectable |
| TV05-04 | Who are the first real users of each interface: is there a site owner who is not a founder, a buyer, an auditor, a registrant? | Founders; doc 13 | Which interfaces of section 12 are built at all (14.1) |
| TV05-05 | Which keys can a site owner, a buyer and an auditor realistically hold and use: a hardware security key, a wallet, a file? Can a hardware key sign the envelope of doc 09 §5.4 at all (doc 05a TV05a-04), and will a person outside QWATT install a command-line tool to sign, or is a wallet the only workable route (doc 09 TV09-15)? | Engineering trial; hardware documentation; the first external users | Rule UX-3 and boundary TB-04; whether any level above `two-party` is reachable in practice |
| TV05-06 | Which gateway hardware, and does it have a secure element (doc 09 TV09-22; doc 11 TV11-17)? | Founders; supplier | Boundary TB-02; what a gateway signature is worth |
| TV05-07 | What may a public page or package show for a household site with consent, and what follows when consent is withdrawn (doc 11 TV11-12; doc 09 TV09-18)? | Chilean data-protection counsel | Rule UX-11; screens PU-1, PU-2, SO-6 |
| TV05-08 | Does the registry offer a public route to check a certificate or a redemption statement, and what can an account holder export (doc 12 TV12-06)? | The Issuer; the registry operator | Screens PU-3, EB-2, EB-4, AD-5; boundary TB-10 |
| TV05-09 | Will an issuer, a registry, an auditor or a buyer read a QWATT package, and in what form (doc 09 TV09-19)? | Those parties | Evidence export; screens VA-6 and PU-1 |
| TV05-10 | Doc 05a §2.5 has confirmed four points: lots and approvals as owner of the position-claim relation; the site and device registry grouped with ingestion, as a schema the ingestion process cannot write; the ingestion API as a separate process and database login; evidence export as a component apart from the log. Still to confirm there: that validation is called by the owner of the subject and changes no interval state itself; the owner of the quarantine resolution (I-5, I-6) and of the holds set on a key revocation; the lock order counter, position claims, log head; and the measured cost of serialising appends per site log (6.2, rules 1, 4 and 5) | Doc 05a owner; the `ENV-A` load test of doc 05a TV05a-01 | Section 6 |
| TV05-11 | What is the approved object for consumption, and which module owns it (doc 06 TV06-18)? | Doc 15 | The entity overview; screen EB-3 |
| TV05-12 | In which languages will the interfaces and the fixed labels of doc 08 §B.7 be written, and who confirms the Spanish wording of the disclaimers? | Founders; counsel | Rule UX-13; every screen |
| TV05-13 | Can distributor interval data or the system operator's measurement data be obtained for a small site, and on what terms (doc 06 TV06-03) [R1:S39]? | The distributor; the Coordinador | The third reference in 7.1; whether tier T4 is reachable; screen SO-5 |
| TV05-14 | Raw evidence objects of a household site can hold personal data. Object lock (ADR-004) makes them undeletable for its retention period, while doc 09 §6 requires that erasure stay possible. Which lock mode and retention period reconcile the two, and does deleting the object and its salt while the commitment stays public answer an erasure request (doc 05a TV05a-07; doc 09 TV09-18; doc 11 TV11-12)? | Chilean data-protection counsel; the storage provider's documentation (doc 05a TV05a-03) | Boundary TB-05; zone C; what "stored before parsing" may contain for a household site |
| TV05-15 | May the external anchor signer stand in for a checkpoint that the second operator service refused, or only where that service published no decision? Who checks, and what does the verifier report (11.3)? Doc 09 §5.6 says a refused checkpoint is not anchored later and names no control | Owners of docs 09, 10 and 11; founders; the external holder once named | Zone A; boundary TB-09; sequence 11.3 |
