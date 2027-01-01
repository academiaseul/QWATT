# 10 · Security Threat Model

| | |
|---|---|
| Document type | Proposed design, Version 1 |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Reviewed in doc 14 and revised in doc 15. Where they differ, doc 15 prevails. |
| Version 2 disposition | Threats to kept elements remain valid. Threats to deferred elements lapse with them. Doc 15 §12.1 re-ranks residual risk; an outside security test is deferred behind EG-7. See doc 15. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

This document states who could attack the proposed Version 1 system, what they would gain, which controls of docs 06 to 09, 11 and 12 answer each attack, and what remains after those controls. It is written from the attacker's side. It is a design review by the study's authors, not a security assessment: the proposed system does not exist, so none of its controls has been tested, and no outside party has reviewed this text.

Three kinds of statement are kept apart: what the repositories contain today, cited `QWATT:path:line` or `soroban:path:line`; what research found, cited `[R<n>:<ID>]`; and what is proposed, written with "will" or "must". External sources marked fetched were read; every other source was seen only as a search-result snippet or is cited from memory, and is TO VERIFY at the primary source (doc 19). Of the 666 registered sources, 117 were fetched, 531 are snippet-level and 18 are from memory; this document cites 29 of them, 15 fetched, 13 snippet-level and 1 from memory. The website was reviewed from repository source at commit `78e8e3c`; the live site was not opened.

Reading rule for section 3: **every control named in a threat record is proposed and not built, unless the cell says "today".** A control that is proposed has stopped no attack.

## 1. Scope, assets, actors and assumptions

### 1.1 Scope

In scope: the proposed evidence path from a site's instruments to an approved lot, an evidence statement, a carbon calculation, a certificate tracking record (CTR) and a public evidence package; the keys and people that authorise each step; the existing anchoring services, relay and Soroban contract as far as they stay in use (ADR-010, ADR-011); and the public surfaces that describe all of this.

Out of scope, and assumed rather than analysed: the internal security of external registries and of the Issuer; the Stellar protocol and its validators, beyond the operating facts of doc 09 §8; the hosting provider's own controls; physical safety and electrical compliance of an installation; legal liability for a wrong statement (doc 03, Chilean counsel).

### 1.2 Security state today (implemented; repository evidence)

| Fact | Evidence | Why it matters to an attacker |
|---|---|---|
| No physical meter has been read. Every counted quantity came from a simulator, typed files or one public dataset | doc 02 §3; `QWATT:live/simulator.js:3-6` | Nothing here has faced a hostile site |
| Nothing is signed below the anchor. The node identifier is to become a public key "once nodes sign"; the sequence field is declared as replay protection and never compared | `QWATT:protocol/interval.schema.json:14`, `:15`; doc 09 §2.3, EL-01 | Whoever controls the proposer host can publish a fabricated feed that passes every check |
| The HTTP adapter has no authentication and listens on the loopback address by default | `QWATT:ingest/adapters/http.js:134` | Safe only while it is never exposed |
| Signing keys are plain-text identity files; host snapshots and the provider's backups contain them, "accepted on testnet" | `QWATT:docs/RUNBOOK.md:48-50` | A host or backup read is a key theft |
| The recovery words of the first anchoring proposer key were exposed in a screenshot on 7 Dec 2026. That key is still a signer of the first anchoring account | `QWATT:docs/KEY-MANAGEMENT.md:88`; doc 02 §8 | With one more key it can write to that account |
| A treasury key of August 2026 was lost in browser storage | `QWATT:docs/KEY-MANAGEMENT.md:10-12` | Key handling has already failed twice |
| The two founders hold both relay keys and two of the three governance keys; they also hold two of the three anchoring keys | `soroban:docs/TOKEN-POLICY.md:71-72`; doc 11 §1.1 | Every two-signature rule is met by the founders alone |
| Signer changes need all three anchoring keys: "one lost key freezes the signer set" | `QWATT:docs/RUNBOOK.md:202` | Loss of any one key blocks rotation |
| The check that runs outside both hosts returns without checking when its account variable is unset, and a drill step deletes that variable | `QWATT:ops/outside-check.js:130`; `QWATT:docs/DRILLS.md:215` | Monitoring fails open after an operator step |
| The chain reader takes account state from one Horizon server and does not verify ledger headers | `QWATT:anchor/chain.js:21-31` | A lying or broken reader is not detected |
| `main` is unprotected in both repositories, CI does not gate merges, and 6 of 26 recent merged pull requests have a review record | doc 11 §1.5 | One account can change code, rules and evidence history |
| An AI assistant wrote most commits and operates the verifier host beside a plain-text key file | doc 11 §1.4; `QWATT:WRITEUP.md:57` | An automation credential sits next to a signing key |
| The contract's threat list is "a prototype's self-review ... not a security opinion", and the twelve refusals are one run on testnet "made by the team with its own script" | `soroban:docs/THREAT-MODEL.md:5-6`; `QWATT:docs/REFUSALS.md:144` | No external audit, penetration test or third-party code review exists (doc 02) |

### 1.3 Assets worth attacking

| Asset | What the attacker gains | Who gains |
|---|---|---|
| AV-1 Inflated approved energy | More Wh on the approved generation counter (AGC) than the plant produced, hence more MWh put to an external issuer or allocated to a buyer | Site owner, attribute owner, an operator paid by volume (doc 11 COI-07) |
| AV-2 Duplicate claim | The same Wh used twice: inside QWATT, or in QWATT and under another scheme, contract or label | Site owner, attribute owner, buyer |
| AV-3 False external issuance or retirement record | A CTR that shows certificates issued, held or redeemed for a beneficiary when the registry says otherwise | Attribute owner, buyer, operator |
| AV-4 Favourable carbon figure | A lower reported footprint or a higher avoided-emissions estimate than the method supports | Buyer, site owner, operator |
| AV-5 Denial of service | Readings lost, approvals or anchoring stopped, a deadline of an external scheme missed, or a verifier unable to check | Competitor, extortionist, a party who wants a record not to exist |
| AV-6 Personal and commercial data | Occupancy and habits of a household, a site's address, a buyer's consumption profile, contract terms, identity documents | Burglar, competitor, data broker |
| AV-7 The meaning of QWATT's outputs | A QWATT evidence statement passed off as a recognised certificate, or a `CONSISTENT` verdict passed off as proof of renewable origin | Seller of the claim; the harm falls on the reader and on QWATT |
| AV-8 Signing keys and trust roots | The ability to produce records that verify | Any of the above |

### 1.4 Threat actors

| Actor | Access | Motive | Note |
|---|---|---|---|
| Site owner | Physical access to array, meter, inverter, gateway, bus and network; own registry account; holds vendor credentials | AV-1, AV-2 | In the pilot the site owner may be a founder (doc 11 COI-02, TV11-02) |
| Installer or meter operator | Wires the meter, sets current-transformer ratios, places seals, enrols the gateway key | AV-1, by error or for the owner | Qualification and licence are TO VERIFY (TV11-14) |
| Insider founder | Operator keys, database and cloud administration, source control, the public site | AV-1, AV-3, AV-4, AV-7 | Two founders are the whole operator today |
| Compromised gateway | Signs whatever it is told with the enrolled key | Tool of another actor | The pilot kit keeps its key in a file (doc 06 §3.10) |
| External attacker | Network reach to public endpoints; phishing; stolen backups; dependency registries | AV-5, AV-6, AV-8 | No inside knowledge assumed |
| Attribute owner or energy buyer | Own account in QWATT; own registry account; uploads of registry documents; choice among allowed carbon methods | AV-2, AV-3, AV-4 | May be the same party as the site owner. A buyer gains from a record of use that the registry does not hold (T-22) and from a lower reported figure (T-19) |
| Paid external party: reviewer, auditor, external anchor signer | A signing key that raises a review status or co-signs an anchor | AV-1, AV-7 by lending a label | None is engaged today. QWATT pays its reviewer (doc 11 COI-03) |
| Colluding pair or set | The union of the members' access | AV-1 to AV-4 | Section 5 |
| Careless operator | Legitimate access, wrong action | None | The most frequent cause of incidents in the record so far (doc 02 §6) |
| Compromised or mistaken registry feed | A file export, an uploaded document or, later, an API answer that is wrong | AV-3 | QWATT cannot authenticate an uploaded document (doc 12 §4.2) |
| Automation with operational reach | Whatever its session, credential or host account can reach | Tool of another actor, or error | AI assistant, CI runners, scheduled jobs (doc 11 §1.4) |

### 1.5 Assumptions

Each assumption is something this model does not defend. If one fails, the threats listed against it get worse.

1. SHA-256 and Ed25519 remain sound for the life of the records. Doc 09 §5.13 has the recovery row if they do not.
2. A Stellar ledger, once closed, is not rewritten by an outside party. This is cited from memory (from memory, TO VERIFY) [R7:M1]. Validators have acted on mainnet state by agreement: they froze an account and amended archived state [R7:P2] [R7:P3] (fetched). The ledger is therefore treated as tamper-evident against QWATT, not as beyond every party's reach.
3. The object store enforces object lock as documented, and the operator's cloud account cannot shorten a retention period once set. Which mode and provider is doc 05a's choice; TO VERIFY (TV10-01).
4. A hardware-backed key cannot be exported by software on the same host. For the pilot gateway this does not hold: the key is a file (doc 06 §3.10).
5. A person who signs is the person the key registry names. Identity checks are human work (doc 11 §2, OC-04).
6. An external reviewer or auditor who declares no relationship has none. Software stores the declaration and cannot test it (doc 11 OC-01).
7. At least one party who cares about a record keeps a copy of a checkpoint and of the trust roots outside QWATT's custody (doc 09 §5.10). Without it, withholding is not detectable.
8. The registry's own documents are what the registry says they are once checked through the registry's own route. Where no route exists, an uploaded document is a claim (doc 11 OC-15).

## 2. Trust boundaries and security properties

Doc 05 §8 owns the trust-boundary diagram and its table of thirteen boundaries, TB-01 to TB-13. The summary below groups them into the six zones the threat records use; the last column of the table gives the mapping. Where the two differ in detail, doc 05 is the authority for what crosses a boundary and this document for what can go wrong there.

```mermaid
flowchart LR
    subgraph SITE["B1 Site: controlled by the site owner"]
        MET["Meter and inverter"] --> GW["Gateway and its key"]
    end
    subgraph OPER["B3 Operator: controlled by QWATT as platform operator"]
        ING["Ingestion and rule engine"] --> DB["Database and logs"]
        DB --> SIGN["Approvals and service key"]
        RAW["Raw evidence under object lock"]
    end
    subgraph EXT["B5 External parties"]
        REG["Registry and Issuer"]
        DIST["Distributor and vendor data"]
        AUD["External reviewer and anchor signer"]
    end
    subgraph PUB["B6 Public"]
        LED["Stellar ledger"]
        PKG["Evidence packages and portal"]
    end
    GW -- "B2 network" --> ING
    ING --> RAW
    DIST -- "B4 files and credentials" --> ING
    REG -- "B4 uploaded confirmations" --> DB
    SIGN --> LED
    SIGN --> PKG
    AUD -.-> SIGN
    AUD -.-> LED
```

| Boundary | What crosses | Who controls the far side | Authentication at the crossing | Today | Doc 05 §8.2 |
|---|---|---|---|---|---|
| B1 Site | Physical quantities become register values on a bus | Site owner and installer | None on plain Modbus (T-04) | No site | TB-01 |
| B2 Site to operator | Signed readings, spool segments | Gateway key holder | Gateway signature; session freshness (doc 06 §4.9) | Unauthenticated loopback adapter | TB-02 |
| B3 Inside the operator | Rule decisions, approvals, corrections, factor versions; code and deployments | Operator persons | Sessions with a second factor, then personal keys of two persons (doc 05a §7.1; doc 11 SOD-01) | Two founders, plain-text keys | TB-04 to TB-08, TB-13 |
| B4 External data in | Distributor files, vendor API data, registry confirmations | The source, or whoever uploads | Source credentials; the uploader's session; registry verification route where one exists (doc 12 §4.2, C-9) | None | TB-03, TB-10 |
| B5 External persons | Reviews, declarations, the third anchoring signature | Reviewer, owner, external anchor signer | Their own keys; declared relationships | Third key used in two drills only | TB-04 for signed acts; TB-09 for the stand-in signature |
| B6 Public | Anchors, packages, pages | Anyone | Signatures and anchored checkpoints; pages carry none | Testnet anchors; static site | TB-09, TB-11, TB-12 |

### 2.1 Properties the design claims, once built

| # | Property | Depends on |
|---|---|---|
| P-1 | A record that was anchored cannot be changed afterwards without a verifier noticing, provided the verifier holds the trust roots from a channel other than the package | doc 09 §5.6, §5.10 |
| P-2 | Within QWATT, one Wh position has at most one live claim, and one measurement point and slot is in at most one live lot | doc 06 §5.3; doc 08 §C.3; doc 07 §8.5 |
| P-3 | An approval above `single-party` shows signatures of different registered persons | doc 09 §5.5; doc 11 SOD-01, SOD-09 |
| P-4 | A carbon figure can be recomputed by a third party from the calculation-run record, and a factor version cannot be overwritten | doc 07 §6.2, §7 |
| P-5 | A reading that breaks a deterministic rule is refused, quarantined or flagged by a published, versioned rule | doc 06a §2 |
| P-6 | When the state of an external certificate cannot be established, QWATT shows it as unknown and blocks dependent statements | doc 08 §C.7; doc 12 §5.5 |
| P-7 | A signature made with a key later found compromised counts only if the signed object lies under a checkpoint anchored before the compromise time | doc 09 §7.2; doc 11 KR-2 |

### 2.2 Properties the design does not claim

1. That the energy was produced. A signature shows which key signed a number, not that an instrument measured it (section 4).
2. That the energy was renewable, or that the meter sits on the stated array. That is a physical fact established by commissioning and inspection (doc 11 OC-02).
3. That no other claim exists outside QWATT. Double counting is prevented within QWATT only; across registries it needs the registries (doc 08 §C.4).
4. That two founder signatures are independent review (doc 11 COI-01, SOD-02).
5. That an uploaded registry document is authentic (doc 11 OC-15).
6. That a record is complete. An anchor reveals a change to anchored content, not something withheld before anchoring or never disclosed.
7. That QWATT's records are certificates, or that any authority recognises them (ADR-001).
8. Confidentiality against the operator. QWATT as platform operator can read everything it stores.
9. Availability. No service level is proposed for V1, and the ledger itself can stall (doc 09 §8).

## 3. Threat catalogue

### 3.0 Reading the records

Each threat has ten fields: ID, threat actor, attack surface, preconditions, potential impact, preventive control, detective control, recovery control, residual risk and test procedure. The ID is in the heading. Controls are cited by the identifier of the document that owns them: `DQ-` and `SA-` rules (doc 06a), `RS-`, `RC-`, `AS-` and transition identifiers (doc 06), `IC-`, `CL-`, `X-` (doc 08), `C-` and `TL-` (doc 12), `SOD-`, `KC-`, `KR-`, `COI-`, `OC-` (doc 11), `TB-` boundaries (doc 05), `AD-` adversarial cases, `DR-` drills and `PG-` gates (doc 13). Assets are those of 1.3.

Identifiers this document introduces: threats `T-01` to `T-37`, assets `AV-1` to `AV-8`, zones `B1` to `B6`, properties `P-1` to `P-7`, adversarial tests `AT-01` to `AT-21`, residual risks `RR-01` to `RR-22` and open points `TV10-01` to `TV10-15`. Three unrelated series have similar labels: this document's `T-` threats, the contract threat list T1 to T19 of the repository (section 7.1) and the measurement evidence tiers T0 to T4.

Residual risk is rated on three levels. The rating is the authors' judgement on the design as written; nothing was measured.

- **High:** no control in the design removes the attack, and its effect reaches an approved quantity, an external record or a public claim.
- **Medium:** controls reduce the attack but depend on a party, a document or a data source that the design cannot secure.
- **Low:** a constraint or check closes the attack, and an outside verifier can re-run the check.

Where the only real control is physical or organisational, the Preventive cell says so.

Index by the classes of the brief:

| Class | Threats |
|---|---|
| Fabricated meter readings | T-01, T-02, T-03 |
| Compromised gateways | T-06 |
| Stolen signing keys | T-07, T-27, T-28 |
| Collusion between participants | T-31, T-32; section 5 |
| Replay attacks | T-10, T-11 |
| Concurrent issuance requests | T-13 |
| Duplicate generation claims | T-14, T-15 |
| Retroactive data manipulation | T-16, T-17 |
| Incorrect emission factors | T-18, T-19 |
| Unauthorized certificate transfers | T-20 |
| False retirement claims | T-22; also T-21 for issuance |
| Registry synchronization failures | T-23 |
| Blockchain outages | T-24 |
| Database restoration inconsistencies | T-26 |
| Malicious administrator actions | T-29, T-30 |
| Added: device substitution; bus writes | T-05; T-04 |
| Added: time manipulation | T-08 |
| Added: supply-chain compromise | T-09 |
| Added: denial of service on anchoring; on ingestion | T-25; T-12 |
| Added: privacy inference from public data | T-33 |
| Added: misleading claim through UI or exports | T-34 |
| Added: AI assistant or automation credentials | T-35 |
| Added: careless operator | T-36 |
| Added: account takeover and broken access control between participants | T-37 |

### 3.1 Measurement and device (boundary B1)

#### T-01 · Fabricated meter readings that obey physics

| Field | Content |
|---|---|
| Threat actor | Site owner; an installer acting for the owner; anyone holding the gateway key (T-07) |
| Attack surface | The bus between meter and gateway; the gateway's input; in the pilot kit, the gateway's file system |
| Preconditions | Physical access. Plain Modbus has no authentication, and an emulator can answer with the registered serial number and continue any register (doc 06 §3.8). Three variants, in rising order of effort. (a) Scaled reference: the readings of a small real array, or of one real inverter, multiplied by a constant. The stream carries the true weather, true noise and a true day shape, so it needs no model at all. (b) Modelled stream: a generator of plausible data exists in the project. The simulator models a 150 Wp array with clouds and two meters of different resolution (`QWATT:live/simulator.js:3-6`), and in the seven-day run its refusals were the predicted ones for the scheduled fault windows (doc 02 §6). (c) Held-back stream: the gateway stays silent, and a day fabricated after its weather is known is delivered as spool back-fill, which is accepted at any age if the segment chain verifies (doc 06 §4.3) |
| Potential impact | AV-1, limited only by nameplate capacity and the irradiance envelope. For a real but under-performing plant, the gap between actual and ideal yield. For a plant that does not exist, everything |
| Preventive control | None in software. Physical and organisational: a sealed meter with a seal register, a calibration certificate for the serial number, and commissioning by a qualified third party (T3, doc 06 §3.9; doc 11 OC-02, OC-03). Signed device output would bind a value to a device key; a signed charging-meter format [R5:F1] (fetched) and a SunSpec secure read model [R5:F2] (fetched) exist as specifications, and whether any meter sold in Chile implements them is TO VERIFY (TV10-04) |
| Detective control | Data from a different party: `RC-4`, which compares the same quantity; `RC-3`, which for a site behind the meter shows only that generation was not below injection and therefore sets no ceiling on an inflated figure (4.2). Irradiance correlation: `SA-001`, `SA-003`, `RC-5`, all advisory and dependent on an outside feed; variant (a) passes them by construction. `SA-004` for noise-free data, `SA-005` for a repeat of the site's own history. For variant (c): `DQ-030` class `LATE`, never `ON_TIME`, and the mark of `SA-003` that the data arrived after the irradiance reference was public (doc 06a §6.5, field 11). `DQ-017` once the scaled figure passes the registered capacity. `DQ-018` class `SEAL_EVENT`. Site inspection |
| Recovery control | Holds `LATE_FINDING` and `DISPUTE_OPEN` (doc 06 §5.2); lots superseded or withdrawn (doc 06 §5.8); hold `LOT_SUPERSEDED` on any CTR (doc 08 §B.5). For a certificate already issued, the registry decides |
| Residual risk | **High** at T1 and T2. **Medium** at T3. T4 with `tier_basis` `bound` adds no ceiling and leaves the rating of the tier below it; only T4 `equality` lowers it. It cannot be excluded at any tier (section 4) |
| Test procedure | `ENV-A`: run the existing simulator as a live-class source in a test deployment through the full rule set. The expected result is that no deterministic rule fires; record this as a known limit, not as a pass (doc 13 §3.4, AD-01). Then give the irradiance feed a different cloud field and measure the detection rate of `SA-003` at its provisional threshold. Scale a recorded real series by 2, 5 and 20 against one registered capacity and record the factor at which `DQ-017` or `SA-001` first reports. Deliver a fabricated day as back-fill and check the `LATE` class. `ENV-C`: a blind emulator day on the shadow site of doc 13 §5.2 or on the bench twin, never on the live measurement point, whose record must hold only what the devices reported (doc 13 §5.9). One founder and the reviewer agree the day; its plan is committed as a hash before the day and opened after it (8.1, rule 6); the other operator person is not told. Record which control reports it, and when (AT-17) |

#### T-02 · Consistent bias or scaling of a real measurement

| Field | Content |
|---|---|
| Threat actor | Installer, by error or on request; site owner |
| Attack surface | Current-transformer ratio, meter constant, scale factor in the device profile, a shunt, a calibration parameter |
| Preconditions | Parameter access without breaking a seal, or a default password. The manual of the DC meter module in the bench design documents a calibration command protected by a fixed default password [R5:F3] (fetched; doc 03a) |
| Potential impact | AV-1 by a constant factor. Where both sources share the mis-set transformer, the factor is unbounded by `RC-1` |
| Preventive control | Physical and organisational: calibration certificate for the serial number from an accredited laboratory (`DQ-029`; doc 11 OC-03), seals over parameter access, a commissioning record with a load comparison signed by a third party. In software: the device profile changes only by a two-person signed change (`DQ-032`; doc 11 SOD-01) |
| Detective control | `SA-002` ratio drift and `RC-1`, only if the second source does not share the fault. `SA-001` performance-ratio band, which is wide. `RC-3` as a bound. `DQ-018` class `PARAM_CHANGE` where the device logs changes |
| Recovery control | Downward correction by supersession with the factor and its evidence (doc 06 §5.8); mark `CORRECTION_PENDING` until done |
| Residual risk | **Medium.** A bias inside the `RC-1` tolerance (provisionally 5 %) and inside the performance-ratio band is not detected from data. A certificate on file is itself a claim: the Chilean regulator is reported to have brought charges against a distributor and certification bodies over more than 56,000 billing meters (snippet-level, TO VERIFY) [R5:S76] [R5:S77] [R5:S78] |
| Test procedure | `ENV-A`: scale all sources by 1.03, 1.05 and 1.10 and record what fires; the expected result is nothing while the scaled peak stays under the registered capacity (doc 13 AD-02). Scale one source only and find the smallest factor `RC-1` and `SA-002` report. `ENV-C`: comparison against a portable reference instrument at commissioning (doc 13) |

#### T-03 · Grid or stored energy routed through the generation meter

| Field | Content |
|---|---|
| Threat actor | Site owner; installer |
| Attack surface | Wiring behind the meter: a battery that discharges through the measured point, a grid-fed supply connected on the generation side, a second undeclared source |
| Preconditions | A measurement point at `GEN_AC` with storage or another source upstream of it, undeclared in the single-line diagram (doc 06 §3.5). The planned pilot kit is the hard case: a hybrid inverter with a battery and an AC charger (doc 06 §3.10) |
| Potential impact | AV-1 and AV-7: real energy of the wrong origin is approved as solar generation. Energy can be counted twice, once when generated and once when discharged |
| Preventive control | Physical: the measurement point is fixed at commissioning against the single-line diagram, with `GEN_DC` where storage is DC-coupled (doc 06 §3.4). Organisational: inspection (doc 11 OC-02) |
| Detective control | `DQ-024` (battery-related double counting), `DQ-025` (grid electricity classified as renewable generation), `DQ-010` (generation at night), `RC-2` site balance where import, export and battery flows are measured, `SA-003` |
| Recovery control | Quarantine from the last inspection; re-commissioning; lots superseded |
| Residual risk | **Medium.** Daytime discharge or daytime grid feed below the irradiance envelope passes `DQ-010` and `SA-001`. Grid energy looped forward through the generation meter raises recorded generation and implied consumption by the same amount, so `DQ-025` and the balance still close while that consumption stays plausible (doc 13 §3.4, AD-08). `RC-2` needs meters on flows the owner controls |
| Test procedure | `ENV-A`: inject night-time and daytime foreign energy at 5 %, 20 % and 50 % of generation, with and without battery telemetry; record the detection boundary of each rule (doc 13 AD-07, AD-08). `ENV-C`: wiring inspection against the diagram before the first approval |

#### T-04 · Unauthenticated writes on the bus

| Field | Content |
|---|---|
| Threat actor | Site owner, installer, any person with access to the bus; a compromised gateway |
| Attack surface | RS-485 or Modbus TCP: a second master that resets, writes or answers |
| Preconditions | The base protocol has no authentication. A TLS profile for Modbus TCP is published (snippet-level, TO VERIFY) [R5:S32]; for serial links the study found only an individual Internet-Draft (snippet-level, TO VERIFY) [R5:S34]. The bench module documents an energy-reset command with no authentication [R5:F3] (fetched) |
| Potential impact | AV-5 on measurement. AV-1 where a reset is followed by a fabricated continuation of the register |
| Preventive control | None in the protocol. Physical: point-to-point wiring in sealed conduit, the gateway as only master, and a meter whose parameters cannot be changed without breaking a seal. The bench module is not used beyond the bench (doc 03a). In software, this document confirms the rule doc 05 §14.1 proposes: the gateway agent sends read requests only and has no code path that writes a device register. The rule removes the gateway as a source of writes by error or by a compromised agent that keeps the shipped code; it does nothing against a second master |
| Detective control | `DQ-011` reset, `DQ-012` rollover, `DQ-018` classes `FOREIGN_WRITE` and `PARAM_CHANGE` where the device counts them, `DQ-020` class `REGISTER_JUMP`. Energy is taken from register differences (ADR-006), so a reset is visible |
| Recovery control | Quarantine from the last verified register reading; device event; site visit; affected intervals at most T1 |
| Residual risk | **Medium.** A second master that only reads, or one that answers in place of the meter and keeps the register continuous, leaves no trace: that is T-01 |
| Test procedure | Bench: a second master on the bus with the bench module issues reset and write commands; record what the gateway observes. `ENV-A`: emulated reset, write and jump; each must raise the named rule; a static check that the agent's build contains no write function code. `ENV-C`: repeat the bench test on the pilot meter before commissioning is signed |

#### T-05 · Device substitution

| Field | Content |
|---|---|
| Threat actor | Site owner; installer |
| Attack surface | The meter is replaced, or moved to another circuit; the gateway is moved to another site |
| Preconditions | Physical access. Identity is a serial number read over an unauthenticated protocol |
| Potential impact | AV-1: the output of another, larger or non-renewable source is counted. AV-2: one plant appears under two sites (T-14) |
| Preventive control | Physical and organisational: seals and seal register, commissioning record with photographs and serial numbers (doc 06 §3.8). In software: a serial number is bound to one site at a time (doc 09 §5.9), and a replacement is accepted only as a signed device event |
| Detective control | `DQ-020` classes `IDENTITY_MISMATCH`, `PROFILE_MISMATCH`, `REGISTER_JUMP`; `DQ-021`; `DQ-032`; `DQ-017`; `SA-005`. Doc 06a states the limit itself: an emulator that answers with the registered serial passes `DQ-020` |
| Recovery control | Quarantine from the last verified identity evidence; loss of tier (doc 06 §3.9); re-commissioning |
| Residual risk | **High** at T1 and T2, **Medium** at T3. A meter moved to a source of similar size with its serial unchanged is not detectable from data (doc 06a §9). A seal shows tampering only to someone who looks |
| Test procedure | `ENV-A`: change serial, profile and register baseline in turn; each must raise its class. Repeat with an emulator that keeps the serial; record as undetected (doc 13 AD-06). `ENV-C`: one unannounced seal and wiring inspection during the pilot, compared with the commissioning photographs (doc 13 §5.9, DR-10) |

#### T-06 · Compromised gateway

| Field | Content |
|---|---|
| Threat actor | External attacker; site owner with physical access; a compromised supplier (T-09) |
| Attack surface | Gateway operating system, storage card, remote management, update path |
| Preconditions | The pilot gateway is a single-board computer whose key is a file (doc 06 §3.10). Its owner can remove the storage card |
| Potential impact | The gateway signs what the attacker chooses. Where it polls both instruments it can fabricate both series (doc 06 §3.4, first case). It can also withhold or delay (AV-5). A valid signature then gives false comfort |
| Preventive control | A second source on a different path, so that the gateway alone cannot fabricate both (doc 06 §3.4). A minimal image with no inbound service, outbound connections only, signed updates. A hardware-held key where the device has one (doc 11 KC-01, TV11-17). IEC 62443-4-2 will be used as a design checklist only (snippet-level, TO VERIFY) [R5:S41] [R5:S42]; the gateway is not assessed against it |
| Detective control | `DQ-019` classes `SPOOL_FORK` and `SEQ_REUSE`; `DQ-018` class `UNLOGGED_RESTART`; `DQ-021`; `DQ-030`; `RC-1` with the path of each series named in the report |
| Recovery control | Key revocation steps and hold `KEY_REVOKED` (doc 06 §4.3, §5.2); re-image and a new key at a site visit (doc 09 §5.13) |
| Residual risk | **High** for the pilot kit, which is why that kit stops at T1. With a different-path second source that the same owner controls, the residual is that of T-01 |
| Test procedure | `ENV-A`: a modified agent signs altered values; confirm that signature checks pass and only cross-path reconciliation reports. Clone the storage card and run both copies; `DQ-019` and key suspension are expected. `ENV-C`: before deployment, a hardening check of the gateway (open ports, default credentials, image compared with the published build) |

#### T-07 · Stolen gateway signing key

| Field | Content |
|---|---|
| Threat actor | Site owner; thief of the device; holder of a backup image |
| Attack surface | The key file, images of the storage card, the enrolment step |
| Preconditions | A file key without a secure element |
| Potential impact | Fresh, validly signed readings from any machine: a stolen gateway key is not a replay problem, since it produces new readings (doc 06 §4.9). Back-fill through a spool the thief writes: a late segment is accepted at any age if its chain verifies (doc 06 §4.3), so the thief can also fill a past outage of the genuine gateway |
| Preventive control | Against a thief: a key that cannot leave the hardware (KC-01), no backup of it, enrolment at the site by the meter operator and acceptance by two operator persons. Against the site owner, who holds the device: none in software |
| Detective control | Two senders with one key produce `DQ-019` (`KEY_CONFLICT`, `SEQ_REUSE`, `SPOOL_FORK`) and suspend the key. A thief who replaces the gateway instead of running beside it produces nothing |
| Recovery control | Revocation with a compromise time (doc 11 KR-1). Readings count only if they lie under a checkpoint anchored before that time (KR-2; doc 09 §7.2); later ones are held. A new key is enrolled at a site visit. After a routine rotation the spool is drained first, and a segment delivered later is not accepted on the earlier key (doc 06 §4.3; doc 06a TV06a-21) |
| Residual risk | **High** for the pilot kit. With a hardware-held key, Medium: the attack then needs the device itself |
| Test procedure | `ENV-A`: copy the key and send from a second process, first at the same time (expect `DQ-019`), then after stopping the first (expect nothing; record; doc 13 AD-12). Revocation drill: check that the hold falls exactly on objects first anchored after `compromised_since` (doc 13 DR-06) |

#### T-08 · Time manipulation

| Field | Content |
|---|---|
| Threat actor | Site owner; compromised gateway; an attacker on the time-synchronisation path; a careless operator who sets a zone wrongly |
| Attack surface | Gateway clock, meter clock, the time written inside a signed reading, the time source |
| Preconditions | The sender chooses the time inside a reading. Three variants. (a) One clock is shifted against the other. (b) Device and gateway clocks are shifted together, so that their difference stays zero. (c) The gateway is kept offline and delivers a spool whose times the service cannot compare with its own clock. Whether the gateway's time source is authenticated is TO VERIFY (TV10-02) |
| Potential impact | AV-4: generation moved into hours that match a buyer's load. AV-1 and AV-3: energy moved into an earlier production period, to enter a candidate or beat a scheme deadline. Backdating a signature to before a key compromise |
| Preventive control | The service stamps `received_at`, and key state is tested at that time, never at the signed time (`DQ-027`; RS-15). Live sessions have a freshness window of ±300 s (provisional) and a nonce (doc 06 §4.9). Back-fill is not bounded in age: a spooled segment is accepted whenever its chain verifies (doc 06 §4.3). What bounds variant (c) is order and labelling. Segments are taken in order, and a reading timed before one already held raises `DQ-003`; spooled readings are classed `LATE`; and after the settling window a changed slot of an approved lot is a correction under `DQ-023`, never a silent change. An unsynchronised clock caps the tier at T1 (doc 06 §3.7). For validity, only anchored inclusion counts (KR-2). The anchor's own time is no better than a validator's clock: the documentation read says close time depends on the proposing validator's system clock and can run up to 60 seconds ahead [R7:D16] [R7:X2] (fetched), so it is not an accredited time-stamp (inference) |
| Detective control | (a) `DQ-005`: warning above 60 s, quarantine above 180 s (provisional; doc 06a §4.5). (b) `DQ-005` passes by construction. `DQ-030` reports a live reading dated more than 120 s ahead of receipt (`FUTURE`) or more than 900 s behind it (`LATE_UNCHAINED`), both provisional, and `DQ-006` reports a shift near whole hours by solar phase (doc 06a §4.5, field 11; §6.5). (c) `DQ-030` class `LATE`. For all: `DQ-007`, `DQ-010`; `SA-003`, since a shifted day loses its correlation with irradiance |
| Recovery control | Quarantine; re-derivation from the cumulative register, which conserves the total whatever the timestamps say; correction by supersession |
| Residual risk | **Low** for totals. **Medium** for hourly matching. A shift of δ seconds moves about δ/3,600 of an hour's energy across the hour boundary, where power is steady. For variant (a) that is at most 5 % at the 180 s quarantine limit of `DQ-005`. For variant (b) the limits are those of `DQ-030`, and they are not symmetric: forward, 120 s or about 3 %; backward, 900 s, so that both clocks set back by up to a quarter of an hour pass every rule and move up to 25 % of an hour's energy into the hour before. The freshness window does not help, because it tests the time of the request and not the times inside the readings. Whether `live_s` can be tightened for sites whose records feed hourly matching is put to doc 06a (9.3). A spool delivered after an outage can distribute the outage's energy over its hours in any way the solar envelope allows; the register fixes the total only. Hourly quantities from `LATE` readings therefore deserve a flag in matching outputs, which doc 07 does not yet carry (9.3) |
| Test procedure | `ENV-A`: offsets of 50 s (expected: no flag, the limit), 120 s (`OFFSET_WARN`), 240 s (`OFFSET_MAX`), 30 minutes, 1 hour and 1 day; both clocks set back together by 600 s (expected: no flag, the limit), set forward by 200 s (`FUTURE`) and shifted by 3 hours (`DQ-030` and `DQ-006`); a wrong zone; both daylight-saving transitions; back-fill delivered 71 and 73 hours after the period, before and after the settling window; a spool segment dated before its predecessor. Each case has one expected rule. `ENV-C`: weekly comparison of the gateway's clock log with an independent reference; doc 13 DR-03 |

#### T-09 · Supply-chain compromise of the gateway image or of dependencies

| Field | Content |
|---|---|
| Threat actor | External attacker through a package registry, a compromised maintainer account or a build service |
| Attack surface | The gateway image; npm and Rust packages; CI actions referenced by tag (`QWATT:.github/workflows/conformance.yml:17`); a container image referenced as `latest` (`soroban:scripts/local-network.sh:7`); three different versions of the Stellar SDK in use, among them 13.1.0 and 17.4.0 (`QWATT:anchor/package.json:12`; `QWATT:relay/package.json:12`; doc 09 §8) |
| Preconditions | Today (implemented): the contract's own threat list records "dependencies not audited", with the SDK pinned exactly and the command-line tool pinned by checksum in CI (`soroban:docs/THREAT-MODEL.md:53`). Signing keys are files on the hosts that run the code (1.2) |
| Potential impact | AV-8 through key theft. AV-1 and AV-7 through an altered rule engine or an altered verifier that reports `CONSISTENT` |
| Preventive control | Lock files and exact versions; installs that fail without the lock; actions pinned by commit hash and images by digest; a reproducible verifier build whose release hash is a trust root (doc 09 §5.10); releases from signed tags (doc 09 §5.15; doc 11 SOD-07); no personal approval key on a build or service host (KC-03) |
| Detective control | A second verifier written by an outside party from the published format (ADR-023) that disagrees; review of every lock-file change by a person who did not make it |
| Recovery control | Keys that were on an affected host are treated as exposed (KR-1); rebuild from pinned sources; an incident event in the log; packages produced since are verified again |
| Residual risk | **Medium.** No dependency audit is planned or funded, and code and tests come from one authoring process (doc 11 COI-06) |
| Test procedure | `ENV-A`: a CI job that fails on an unpinned action, an image tag `latest` or an install without the lock file; build the verifier on two machines and compare hashes. Before `ENV-C`: a dependency inventory read by the external security reviewer of section 8.4 |

### 3.2 Ingestion and replay (boundary B2)

#### T-10 · Replay of readings

| Field | Content |
|---|---|
| Threat actor | Site owner; network attacker; a device on the local bus |
| Attack surface | Transport to the ingestion service; spool re-upload; the local bus |
| Preconditions | Three variants. (a) The same signed reading is sent again. (b) The key holder signs an old day again under new timestamps. (c) Recorded meter answers are played back to the gateway. Today the sequence field is never compared (`QWATT:protocol/interval.schema.json:15`); the batch door refuses a repeated or overlapping interval (doc 09 §5.9) |
| Potential impact | (a) Double counting of a slot. (b) and (c) AV-1: a sunny day counted on a cloudy one |
| Preventive control | For (a): the idempotency key with `key_conflict` and `value_conflict`, the per-channel sequence, the freshness window and nonce (doc 06 §4.9), and one current interval per measurement point and slot. For (b) and (c): none; they are fabrication |
| Detective control | `DQ-002`; `DQ-019` (`KEY_CONFLICT`, `SEQ_REUSE`, `PROFILE_REPEAT`); `SA-005` class `NEAR_REPLAY`; `DQ-013`; `SA-003` with an irradiance feed |
| Recovery control | An exact duplicate changes nothing. A value conflict quarantines the slot and suspends the key |
| Residual risk | (a) **Low.** (b) and (c) **Medium to High**, as T-01: a replayed day with small noise passes the deterministic rules |
| Test procedure | `ENV-A`: resend an identical reading; resend with a changed value; reuse a sequence number; replay the previous day shifted by 24 hours with noise of 0 %, 0.5 % and 2 %. Record which variants `SA-005` reports at its provisional threshold |

#### T-11 · A signed record presented out of its context

| Field | Content |
|---|---|
| Threat actor | Site owner, buyer, intermediary, insider |
| Attack surface | Statements, packages and exports once they leave QWATT |
| Preconditions | Four variants. (a) A record of `ENV-A` or of testnet is shown as live. (b) A superseded statement or package is shown as current. (c) A signature is attached to an object of another type. (d) A transaction on the first anchoring account, whose proposer key was exposed, is shown as an anchor |
| Potential impact | AV-7, AV-2 |
| Preventive control | The signature envelope binds object hash, type, purpose and `environment` (doc 09 §5.4). A synthetic source can only have status `synthetic` (RS-12). Statements carry `supersedes` links and `status_as_of` (doc 09 §5.8). For (d), doc 11 KR-5, adopted here: no transaction on that account in a ledger closed after the compromise time counts as an anchor |
| Detective control | The verification procedure reports environment and as-of time (doc 09 §9.5). A verifier that holds a later checkpoint sees the supersession |
| Recovery control | Publication of the superseding record; the registry log is the revocation list (doc 09 §5.12) |
| Residual risk | **Medium.** An offline package shows status as of its checkpoint (doc 09 §5.8). A reader who never fetches a later checkpoint is misled, and a PDF or screenshot carries no signature at all (T-34) |
| Test procedure | `ENV-A`: verify an `ENV-A` package against `ENV-C` trust roots (expect `FAILED`); verify a superseded package with and without a later checkpoint; move a signature to an object of another purpose (expect `FAILED`) |

#### T-12 · Denial of service on ingestion and public endpoints

| Field | Content |
|---|---|
| Threat actor | External attacker; a site that floods; a faulty integration |
| Attack surface | Ingestion endpoint, upload endpoint for registry documents, portal, the gateway's spool |
| Preconditions | Today the HTTP adapter has no authentication and is bound to the loopback address (`QWATT:ingest/adapters/http.js:134`). Exposed as it is, it would accept anyone's data |
| Potential impact | AV-5: readings lost once an outage outlasts the spool; approvals delayed; a scheme deadline missed (doc 12 §4.3, TL-6). Raw evidence is kept under object lock, so stored flood data could not be deleted (inference) |
| Preventive control | A request must be authenticated before any of its content is written under object lock; size and rate limits per key; quotas for uploads. This ordering is a requirement this document adds for docs 05a and 06 (section 9.3) |
| Detective control | `DQ-030` and `DQ-001`; endpoint metrics; an outside check that fails closed (T-36) |
| Recovery control | Back-fill from the spool, accepted at any age and flagged late (doc 06 §4.3; `DQ-030`). Data that arrive after the settling window for a slot already in an approved lot create a new interval version and the mark `CORRECTION_PENDING` (`DQ-023`; doc 06 §5.2). Where the meter has a cumulative register the total survives any outage and only resolution is lost; estimates stay at T1 (`DQ-022`) |
| Residual risk | **Low** for integrity. **Medium** for availability: two operator persons, no on-call arrangement |
| Test procedure | `ENV-A`: flood with unauthenticated and with authenticated requests; confirm that unauthenticated requests cause no write under object lock; cut the link for 80 hours, then back-fill (doc 13 DR-01). Feed the upload endpoint and the offline verifier with oversized, deeply nested and malformed files and packages, and expect a bounded refusal |

### 3.3 Approval and accounting (boundary B3)

#### T-13 · Concurrent approval or issuance-support requests

| Field | Content |
|---|---|
| Threat actor | Insider; careless operator; an automated retry; two persons preparing requests for one site |
| Attack surface | Lot approval and the AGC head (doc 06 §5.3); matching runs (doc 07 §8.10, MT-02); issuance candidates and their handover (doc 08 §B.4) |
| Preconditions | Two variants. (a) Two approvals are computed from the same counter head. (b) Two candidates cover overlapping periods of one measurement point, in one scheme or in two |
| Potential impact | AV-2 within QWATT: a slot in two lots, a position in two claims, or one period put to two schemes |
| Preventive control | (a) One approval at a time per counter, in a serialisable transaction that locks the AGC, plus an exclusion constraint so that no slot is in two live lots (doc 06 §5.3). No ledger is needed for this. (b) CL-1 to CL-3 through the `position_claim` and `ctr_period` exclusion constraints (doc 08 §C.3); delivery key and claim key (doc 12 §5.3). The contract's contiguous-range rule did the same job for one deployment (`soroban:docs/THREAT-MODEL.md:39`) |
| Detective control | A verifier recomputes both exclusions over disclosed lots and claims (doc 09 §5.9). A scheduled check of the counter invariants of doc 06 §5.6: `backed_wh` equals `floor(net_mwh / 1000)`; the ranges of all lots ever approved on the counter, superseded and withdrawn ones included, cover `[0, head_wh)` with no gap and no overlap; and `lot_seq` has no gap. The head is not the sum of live lots, because a superseded range stays used |
| Recovery control | The second request fails and is retried from the new head. An overlap found later is an incident: hold, then supersede the later record |
| Residual risk | **Low** inside QWATT if the constraints live in the database. The registrant, not QWATT, submits a request under the manual adapter, so a second request outside QWATT is T-15 |
| Test procedure | `ENV-A`: 2, 10 and 100 parallel approvals on one counter, expecting exactly one success per head; two candidates overlapping by one day, same scheme and different schemes, expecting one refusal; MT-02 for matching runs. Repeat after a restore (T-26) |

#### T-14 · Duplicate generation claim inside QWATT: one plant under two identities

| Field | Content |
|---|---|
| Threat actor | Site owner, alone or with an installer |
| Attack surface | Site and device registration; a meter and an inverter of one circuit registered as primaries of two sites; members of a group |
| Preconditions | Each site has its own counter, so no per-counter constraint sees the overlap |
| Potential impact | AV-2: the same generation approved on two counters |
| Preventive control | Organisational: a registration dossier with address, connection identifier and single-line diagram, and commissioning (doc 06 §3.5; doc 12 §6.1). In software: a serial number bound to one site at a time (doc 09 §5.9), which is not cryptographic |
| Detective control | `SA-005` against peers, for near-identical profiles; matching of registration data across sites; inspection |
| Recovery control | Both sites suspended, hold `DISPUTE_OPEN`, lots of the duplicate withdrawn |
| Residual risk | **Medium.** Small while sites are few and known to the operator; it grows with volume. Documents and inspection are the only real control (doc 09 §9.6) |
| Test procedure | `ENV-A`: feed two sites from one stream with independent noise and measure what `SA-005` reports; register a reused serial (expect refusal) and a different serial at the same address (expect a review flag) |

#### T-15 · Duplicate claim outside QWATT

| Field | Content |
|---|---|
| Threat actor | Site owner, attribute owner, buyer |
| Attack surface | Another registry, a bilateral contract, a statutory mechanism, a marketing claim; the existing contract, whose claim-once rule holds per deployment only (doc 09 §2.3, EL-11) |
| Preconditions | Registries expose no common check (doc 08 §C.4). The Issuer for Chile is reported to rely on a signed declaration that the electricity is not submitted under another system (snippet-level, TO VERIFY) [R8:S10] |
| Potential impact | AV-2: one MWh claimed twice in the world while QWATT shows it once |
| Preventive control | None technical without the registries' cooperation. Organisational: the ineligibility conditions IC-01 to IC-17 (doc 08 §A.6), the owner's signed declaration, fail-closed status (doc 08 §C.7; ADR-017), and no live use of the contract while TV08-04 is open (doc 08 §B.8) |
| Detective control | Public registry data where any exists (doc 12 §7.4); `device_claim_status` and `period_claim_status` (doc 12 §7.2); periodic reconciliation (TL-5) |
| Recovery control | Holds `ELIGIBILITY_LAPSED` and `QWATT_DISPUTE_OPEN` (doc 08 §B.5); statements superseded; the Issuer informed |
| Residual risk | **High.** QWATT cannot close it (doc 08 §C.4; doc 11 OC-05) |
| Test procedure | `ENV-A`: with claim status unknown, every dependent statement must be blocked. `ENV-C`: a documented search of the public registers for the pilot device by a person, repeated at the TL-5 cadence |

#### T-16 · Retroactive manipulation of stored records by the operator

| Field | Content |
|---|---|
| Threat actor | Insider founder; an attacker with database credentials |
| Attack surface | Rows of readings, intervals, decisions and lots; raw objects; the feed |
| Preconditions | Database administration rights. Today whoever controls the proposer host can publish a fabricated feed that passes every check, and the verifier does not recompute energy from raw readings (doc 09 §2.3, EL-01, EL-05) |
| Potential impact | AV-1 by raising past intervals; removal of refused data; AV-4 |
| Preventive control | An append-only, hash-linked evidence log with anchored checkpoints (doc 09 §5.6); raw evidence under object lock (ADR-004); corrections only by supersession (ADR-008); a lot is approved only after the verifier's own recomputation from raw evidence (doc 06 §5.11, AS-6); database roles without update or delete rights on evidence tables (doc 05a) |
| Detective control | Any verifier that recomputes log heads against an anchored checkpoint and runs the single-history check (doc 09 §5.16); `DQ-023`. Against omission at the door: the sender keeps the receipt the service signed for each reading and the gateway keeps its spool, so an acknowledged reading that is missing from the log is a finding against the operator that the site owner can show (doc 09 §5.6). This works only if receipts and spool are kept on the site's side, which the site agreement should require |
| Recovery control | Rebuild from raw evidence; incident event; affected lots held (doc 09 §5.13) |
| Residual risk | **Medium.** Three gaps remain. Records not yet under a checkpoint can be rewritten without trace; the checkpoint interval (one hour proposed, one day as ceiling; doc 09 §5.6) plus the signing delay bounds this window. Data altered before ingestion, or never ingested, leave no trace at all. Both founders together can do more (T-31) |
| Test procedure | `ENV-A`: after a checkpoint, edit one reading, one decision and one lot row; the verifier must report `FAILED` and name the entry. Make the same edits before the checkpoint and record that nothing reports. Try to delete a raw object and expect the store to refuse |

#### T-17 · Retroactive manipulation through corrections and late data

| Field | Content |
|---|---|
| Threat actor | Site owner, data provider, operator |
| Attack surface | Corrections (doc 06 §5.8), spool back-fill, manual and estimated readings, a re-run under a new rule set |
| Preconditions | A legitimate channel exists for changing the past, because meters do get corrected |
| Potential impact | AV-1 through upward corrections after approval, estimates that replace refused intervals, or a rule change that turns old quarantines into acceptances |
| Preventive control | A correction needs evidence and at least the authorization level of the lot it supersedes (AS-7). Estimated and manual readings are T1 (`DQ-022`, `DQ-031`). A change that loosens a rule is a major version: two operator persons, a published replay diff and 14 days' notice (doc 11 §9.1). Re-evaluation creates new decision records and never rewrites old ones (doc 06a §2.4) |
| Detective control | `DQ-023`; mark `CORRECTION_PENDING`. This document adds a published count per site of corrections by sign and size, so that a one-sided pattern is visible to a reader |
| Recovery control | A further supersession; the dispute procedure (doc 06 §5.12) |
| Residual risk | **Medium.** A plausible correction signed by two founders is valid and carries the label `internally reviewed`, no more |
| Test procedure | `ENV-A`: an upward correction without evidence must be refused; one with fabricated evidence is accepted at `internally reviewed` (record this); a new rule set must leave earlier decisions unchanged |

#### T-18 · Incorrect emission factor entered by error

| Field | Content |
|---|---|
| Threat actor | Careless operator; a source that is itself wrong |
| Attack surface | A factor-registry entry: value, unit, year, grid or subsystem, gas set, generation or consumption basis |
| Preconditions | Factors are transcribed by people from documents. Most factor sources in this study are snippet-level and TO VERIFY (doc 07 §4) |
| Potential impact | AV-4 without intent, in either direction, in every run that uses the version |
| Preventive control | Two-person independent transcription (doc 07 §6.3); content-addressed identifiers and no overwrite (doc 07 §6.2); typed fields and evidence levels; the allowed-use matrix, which fails closed (doc 07 §5) |
| Detective control | A third party's re-run with verdict `REPRODUCED`, `MISMATCH` or `NOT REPRODUCIBLE` (doc 07 §7.3); a range check against neighbouring years |
| Recovery control | A new factor version; runs superseded, never edited; affected statements found by factor identifier |
| Residual risk | **Medium.** Two readers can misread the same ambiguous table. Licensed data held as a salted commitment cannot be checked by the public (doc 07 §6.4) |
| Test procedure | `ENV-A`: seed unit, year and column errors into candidate entries and count what the two-person step and the range check catch; run the re-run verdict tests |

#### T-19 · Favourable factor or method chosen on purpose

| Field | Content |
|---|---|
| Threat actor | Buyer, site owner, operator |
| Attack surface | The choice between average, hourly and marginal factors, between location-based and market-based methods, of year and boundary; an avoided-emissions estimate shown as a reduction of an inventory |
| Preconditions | Several defensible methods give different numbers |
| Potential impact | AV-4, AV-7 |
| Preventive control | Method and factor identifiers are fixed in the calculation-run record (doc 07 §7.1). The allowed-use matrix refuses forbidden pairs. The output guardrails of doc 07 §10.1 apply to every export. Avoided emissions are labelled as an estimate with the margin stated |
| Detective control | Re-run by a third party; the site linter's carbon vocabulary rule (`QWATT:ops/site.test.js:373`); methodology review in Phase 5 |
| Recovery control | A superseding run and statement; a correction notice to recipients |
| Residual risk | **Medium.** The choice among allowed options stays with the party who benefits. An assured carbon statement `Requires independent accreditation` |
| Test procedure | `ENV-A`: each forbidden pair of the matrix must be refused; every export must carry method and factor identifiers; a fixed set of reference runs must reproduce exactly |

### 3.4 External certificates and registries (boundary B4)

#### T-20 · Unauthorised transfer of a certificate, of its mirror or of a legacy asset

| Field | Content |
|---|---|
| Threat actor | Attacker who takes over a registry account; insider; holder of a legacy issuer key |
| Attack surface | Three variants. (a) The holder's account in the external registry. (b) Beneficiary and owner fields of a CTR or allocation in QWATT. (c) The QWATT-coded testnet assets: one is listed on the public site (`QWATT:.well-known/stellar.toml:30-33`), and the issuers of the August 2026 assets are single-key and not locked (doc 02 §8) |
| Preconditions | (a) is outside QWATT. For (c): refusals RF01 to RF03 "show that no outside account holds a unit to move. They do not show that the network forbids transfers" (`QWATT:docs/REFUSALS.md:79-80`), and the network accepted a buy offer for the asset (`QWATT:docs/REFUSALS.md:147-148`) |
| Potential impact | AV-3 for (a) and (b). AV-7 for (c): a transferable unit named after the project on a public ledger reads like a certificate |
| Preventive control | (a) QWATT holds no registry credential under the manual adapter (ADR-018; doc 12 §8.3; doc 11 KC-09), and an upload that shows one is quarantined (`registry.credential_in_upload`, doc 12 §8.1). (b) A CTR moves only on a checked confirmation (doc 12 §4.2), and an allocation only to the intended or confirmed beneficiary (doc 07 §8.5, AL-5). (c) ADR-011, ADR-022 and ADR-024; locking the issuer accounts is a founder decision (doc 11 KC-12, TV11-20) |
| Detective control | (a) and (b): the age limit TL-4, after which the status is `UNKNOWN`; periodic reconciliation (doc 12 §4.5). (c): a read of the issuer accounts and of offers for the asset codes |
| Recovery control | Status `CONFLICT` and hold `SYNC_CONFLICT`; the registry's own process; QWATT statements superseded. For (c) a public notice; the units of the first August asset cannot be moved or withdrawn by the project, since its treasury key is lost (`QWATT:docs/KEY-MANAGEMENT.md:10-12`) |
| Residual risk | **Medium.** The account's security belongs to the holder and the registry, and the mirror can lag by up to TL-4 (45 days, proposed). For (c) the money at stake is nil on testnet and the risk is to the claim |
| Test procedure | `ENV-A`: a transfer confirmation without the second check must not move a CTR; an upload containing a credential must be quarantined. Testnet: repeat RF01 to RF03 and RF11 after any redeployment; add the asset entry of `stellar.toml` to the site linter |

#### T-21 · Forged or mistaken confirmation of external issuance

| Field | Content |
|---|---|
| Threat actor | Attribute owner or site owner who uploads; a careless uploader; an insider |
| Attack surface | The upload of a registry document under channel `manual_upload` (doc 08 §B.6) |
| Preconditions | QWATT cannot authenticate an uploaded document (doc 12 §4.2). Whether issuance documents of the registry carry a verification route is TO VERIFY (TV10-05) |
| Potential impact | AV-3: a CTR at `ISSUED` or `ACTIVE` for certificates that do not exist, or with another quantity, period or device |
| Preventive control | Checks C-1 to C-9 with a checker who did not upload (doc 12 §4.2); use of the registry's own route where one exists; otherwise the result is `SECOND_PERSON_CHECKED`, and the label `manual_upload` is shown wherever the state appears (doc 08 §B.7, L-4). The naming form N-4 says "not authenticated by QWATT" |
| Detective control | Periodic reconciliation against an export from the registry account (doc 12 §4.5); C-8 for identifiers that overlap another CTR; `registry.confirmation_refuted` |
| Recovery control | `CONFLICT`, a QWATT dispute, successor record by X-19 (doc 08 §B.4); statements that cited the state are superseded |
| Residual risk | **High** where no registry route exists: a second reader catches a misread figure, not a forged file (doc 11 OC-15). Medium where the route is used |
| Test procedure | `ENV-A`: upload a document altered in quantity, in period and in device; C-4 to C-7 must each stop one. Upload a well-made forgery that matches the candidate exactly; record that only a registry route would stop it |

#### T-22 · False retirement claim

| Field | Content |
|---|---|
| Threat actor | Buyer, attribute owner, intermediary, operator |
| Attack surface | Uploaded redemption documents; evidence statements; the contract's `retire` function and its event |
| Preconditions | Four variants. (a) A forged redemption statement. (b) A genuine one for another beneficiary, period or device. (c) One genuine statement shown to two buyers or mirrored on two CTRs. (d) A QWATT mark "claimed", or a `retire` call on testnet, presented as a retirement in a registry |
| Potential impact | AV-3, AV-2, AV-7: a buyer reports use of attributes that nobody redeemed for that buyer |
| Preventive control | For (a) to (c): C-4 to C-9; I-REC(E) redemption statements are reported to carry a QR code and a verification key (snippet-level, TO VERIFY) [R8:S15], and where that holds the checker must use it (C-9). C-8 and CL-1 stop one certificate on two records. For (d): naming rules N-1 to N-3, label L-1, the replacement vocabulary of doc 08 §B.8, and the unauthorised-caller refusal RF10 for the contract (`QWATT:docs/REFUSALS.md:64-77`) |
| Detective control | Reconciliation; the buyer's auditor checking the registry's public or account view; `confirmation_check` shown on each record |
| Recovery control | `CONFLICT` and dispute; superseding statement; notice to the buyer named on the affected allocation |
| Residual risk | **Medium** if the verification route exists and is used; **High** otherwise. Variant (d) rests on wording and on the reader (T-34) |
| Test procedure | `ENV-A`: one redemption document applied to two CTRs (expect C-8); a document for another beneficiary (expect refusal under AL-5); export review for the words of N-1. With the Issuer: confirm the route and test it on a real statement before any CTR reaches `RETIRED` in `ENV-C` |

#### T-23 · Registry synchronisation failure, or a compromised or mistaken registry feed

| Field | Content |
|---|---|
| Threat actor | No attacker needed: time, a missed upload, a wrong export. Later, an attacker on a file-import or API channel |
| Attack surface | The interval between a registry event and its upload; exports mapped to the wrong device; an import channel (`file_import`, `registry_api`) |
| Preconditions | The mirror is updated by people. A certificate can be withdrawn, corrected or redeemed in the registry while QWATT shows an older state |
| Potential impact | AV-3: a stale `ACTIVE`. AV-2: positions released or held wrongly. AV-5: a deadline missed |
| Preventive control | `external_sync_status` with fail-closed rules (doc 12 §5.5); timers TL-1 to TL-7; confirmations applied in document-date order and never backward (C-5); the outbox and idempotent delivery (doc 12 §5.2, §5.3); every external state shown with as-of date, channel and sync status (doc 08 §B.7, L-4) |
| Detective control | Monthly reconciliation and one before each handover and each statement that cites an external state (TL-5); holds `SYNC_UNKNOWN` and `SYNC_CONFLICT` |
| Recovery control | Conflict handling (doc 12 §5.6); successor records; superseding statements |
| Residual risk | **Medium.** Between two reconciliations the mirror can be wrong for up to TL-4. An API channel would add a credential to protect (KC-10) and a feed whose errors arrive faster |
| Test procedure | `ENV-A`: let each timer expire and check the status and the blocked outputs; apply confirmations out of order; import an export mapped to another device (expect C-4). No test in `ENV-C` until an Issuer relationship exists |

### 3.5 Ledger, keys and infrastructure (boundaries B3 and B6)

#### T-24 · Ledger outage, testnet reset or unreliable chain reader

| Field | Content |
|---|---|
| Threat actor | None needed for an outage or a reset. For the reader: whoever operates or intercepts the data service a verifier asks |
| Attack surface | Ledger liveness; testnet resets; the reading service. The existing reader asks one Horizon server and verifies no ledger header (`QWATT:anchor/chain.js:21-31`) |
| Preconditions | The consensus protocol prefers safety to liveness and can stall [R7:D17] (fetched). Testnet is reset under a published policy [R7:D2] [R7:N1] (fetched). Horizon is described as nearing end of life, without a date [R7:D11] (fetched). An RPC provider keeps contract events for a window its operator sets, about seven days by default [R7:D8] (fetched) |
| Potential impact | AV-5: no anchoring. On testnet a reset erases accounts, anchors and the contract (doc 09 §2.3, EL-12). A false reader shows anchors that do not exist or hides those that do (AV-7) |
| Preventive control | The database is the system of record and approvals do not wait for the ledger (ADR-009). Checkpoints are still published while unanchored, and a second anchor continues if the founders adopt one (doc 09 §3.4, §5.13). Before a reset, the transaction archive is run and the history-archive range holding the anchors is mirrored (doc 09 §5.13). Against a false reader, two controls of different strength. The weaker: two ledger readers operated by different parties, which docs 05a §11.3 and 09 §8.1 already require; they detect one lying reader and not two, and not a fault both share. The stronger: the package carries the anchor's transaction, the ledger header and the transaction and result sets, so the reader supplies data and is not trusted for it; the one outside input is a 32-byte header hash (doc 09 §5.16, TV09-11). This document adds one rule: readers that disagree never yield `CONSISTENT`; the anchor is treated as unconfirmed and the disagreement is reported (9.3) |
| Detective control | An anchor-age alarm that runs outside both hosts; verdict `PENDING` for an unanchored checkpoint (doc 09 §9.5) |
| Recovery control | On resumption the latest checkpoint is anchored and covers the unanchored ones through `prev_checkpoint`; their entries take the later anchor time. After a reset, a successor account (doc 09 §7.3) |
| Residual risk | **Medium** on testnet, where the public half of the evidence can vanish at a reset and lives on only in mirrors. Records of an unanchored period take a later anchor time, which weakens P-1 and P-7 for that period |
| Test procedure | `ENV-A` with testnet: block ledger access for 24 hours and check that checkpoints accumulate and one later anchor covers them. Give the verifier a fake reader that changes the signer set, then one that omits an anchor, then two readers that disagree; none may yield `CONSISTENT`. Run the kill test K6 (network cut during a batch close), which was not done (`QWATT:docs/I2-DELIVERABLE-1-EVIDENCE.md:113`) |

#### T-25 · Denial of service on anchoring

| Field | Content |
|---|---|
| Threat actor | External attacker who raises network fees; a key holder who is absent or will not sign; an insider; loss of a key or of a host |
| Attack surface | The anchoring account (fee, time bounds, sequence); availability of two of three keys; the two operator hosts, one of them a personal computer that froze on 26 Dec 2026 and lost its connection on 27 Dec (doc 02 §6) |
| Preconditions | Today the fee is fixed at 1,000 stroops per operation and the validity window at 3,600 seconds (`QWATT:anchor/tx.js:36`, `:34`). The minimum fee is 100 stroops per operation [R7:D5] (fetched); whether a fixed fee can be outbid for the whole window is open (TV09-17). A refusal by the second operator service is final for that batch (doc 02 §4, EX-17) |
| Potential impact | AV-5. The unanchored window of T-16 widens, and a compromise time (KR-2) can be bounded less tightly. With one key lost, the signer set is frozen (doc 09 §7.3) |
| Preventive control | Two of three keys suffice, with the external anchor signer as stand-in. That path has run in two drills on throwaway accounts and on no counted run (doc 11 §1.3). A fee ceiling in place of a fixed fee. A second operator host that is not a personal computer. The successor-account procedure (doc 09 §7.3, option A) |
| Detective control | A checkpoint-age alarm outside both hosts that fails closed (T-36); verdict `PENDING` |
| Recovery control | Anchor the latest checkpoint on resumption; a successor account when a key is lost |
| Residual risk | **Medium.** From outside, the attacker gains delay only. A holder who will not sign cannot be removed (doc 09 §7.3). The stand-in depends on one external person being reachable |
| Test procedure | Testnet: a stand-in anchor on the real anchoring account of a test run; seven days with one key absent; a transaction whose fee is below the current inclusion fee, to observe expiry and retry; K6 |

#### T-26 · Database restoration inconsistencies

| Field | Content |
|---|---|
| Threat actor | Careless operator; an insider who chooses the restore point; an attacker who forces a restore |
| Attack surface | Backups, the restore procedure, counters and sequences, the outbox, key-registry state |
| Preconditions | A restore to a moment before recent approvals, claims, holds or revocations. Today host rebuild exists as text only and has not been drilled (`QWATT:docs/RUNBOOK.md:449-513`; doc 02 §6) |
| Potential impact | AV-2: positions claimed after the backup read `free` again and can be claimed a second time. A `lot_seq` or log `seq` is used twice, which forks the log. A revoked key reads valid again (AV-8). A hold disappears. The outbox sends again |
| Preventive control | The rule that makes recovery possible is doc 05a §12.5: nothing is anchored unless it exists outside the database. Before a checkpoint is published, every object and envelope its entries cite is in object storage and every covered entry body is in the public feed, or in the private bucket and in the second operator service's own copy. After a restore, writes stay frozen until each restored log head is shown to be a predecessor of the anchored head; missing entries are re-imported byte for byte and never re-created; relational state, counters, holds and key state are rebuilt by applying those entries; and the restore is a registry-log event signed by two operator persons, followed at once by a checkpoint (doc 05a §12.5, steps 1 to 11; doc 09 §5.13). Uploaded confirmations are raw evidence (C-1) and are recovered the same way. Idempotent delivery makes a repeated send harmless (doc 12 §5.3) |
| Detective control | A restored head with a lower `seq` than the anchored one fails the start-up check. The second operator service refuses a checkpoint in which a log does not extend its anchored head (doc 09 §5.6, check 1). Anyone holding an earlier checkpoint detects a fork through the single-history check (doc 09 §5.16) |
| Recovery control | Incident event; rebuild; holds and revocations re-applied before the first approval; conflicting later entries superseded |
| Residual risk | **Medium.** Three limits. Acts signed after the last publication and lost with the database must be signed again; nothing outside the operator shows whether the second signing equals the first. The interval between publications is the unit of that loss (one hour proposed; TV10-03), whatever the database's own recovery point. The design rule depends on a second copy kept by the second operator service, which doc 09 has not yet confirmed (doc 05a TV05a-12); if an anchored entry's body is found nowhere, the log continues over a declared gap and the affected lots are held (doc 05a §12.5). And an insider who chooses the restore point chooses which unpublished acts disappear |
| Test procedure | `ENV-A`: restore to one day earlier, after an approval, a claim, a hold, a key revocation and an anchored checkpoint. Expected: no write is accepted before reconciliation; the revoked key stays revoked; the claim and the hold are restored; the next checkpoint extends the anchored one for every log. Then approve a different lot at a used `lot_seq` and check that a verifier with the older checkpoint reports it. Delete one entry body from every store and check that the gap is declared and the dependent lot held (doc 13 DR-09) |

#### T-27 · Stolen operator signing keys

| Field | Content |
|---|---|
| Threat actor | External attacker through a host, a backup or phishing; an insider who uses the other person's key; automation with host access (T-35) |
| Attack surface | The service key; personal approval keys; the keys of outside signers, which QWATT does not hold: declaration keys of site and attribute owners in a wallet or on a device (KC-04) and the auditor's key (KC-05). Today keys are plain-text files that host snapshots and provider backups contain (`QWATT:docs/RUNBOOK.md:48-50`) |
| Preconditions | One key forges log entries or one approval. Two personal keys, or one person holding both, forge a `two-party` approval. The system cannot detect a key that two persons share (doc 11 SOD-01). A stolen declaration key forges the outside voice of `multi-party`; a stolen auditor key forges `externally reviewed`, the label that carries most weight with a reader |
| Potential impact | AV-1, AV-3, AV-4 through forged approvals, corrections and factor versions. AV-7 through a review status that no reviewer gave |
| Preventive control | The service key in a key-management service or hardware module, non-exportable (KC-02). Personal keys on hardware, never on a server or in an environment the assistant operates (KC-03). One key, one purpose (doc 09 §7.1). The envelope binds purpose and environment (doc 09 §5.4). A signed act also needs a session with a recent second-factor assertion (doc 05a §7.1), so a stolen key alone does not reach the service; a thief who also holds the session does. For outside signers QWATT controls nothing but enrolment: the identity check of doc 11 §2 and a public key registered with its validity period |
| Detective control | Forged entries are anchored like any other and stay visible. This document adds two checks. Each holder, outside signers included, receives a monthly list of the objects signed with that holder's key and confirms or disputes it. And a review that raises a review status is confirmed with the reviewer through a channel other than the platform before the status is shown outside QWATT |
| Recovery control | `key.suspended` by one person, then revocation with `compromised_since`, then an immediate checkpoint (doc 09 §5.12). Objects first anchored after that time are `SUSPECT` and are reviewed and signed again, or rejected (doc 09 §7.2) |
| Residual risk | **Medium.** People set the compromise time. Set too late, forged objects stay valid; left unbounded, every signature of the key is in doubt |
| Test procedure | `ENV-A`: revoke with a compromise time and check the verdict of objects on each side of it; a revocation signed by the key alone with a late time must be read as unbounded (doc 09 §5.12). Send an auditor-key envelope without the out-of-band confirmation and expect the status to stay unchanged in public outputs. The penetration test of section 8.4 covers the sign-in path of operator persons |

#### T-28 · Stolen or exposed anchoring keys

| Field | Content |
|---|---|
| Threat actor | Anyone who saw the screenshot of 7 Dec 2026; an attacker on an operator host; two colluding holders (T-31) |
| Attack surface | The three signer keys of each anchoring account. The first account still lists the exposed key, and removing it needs all three keys (doc 02 §8) |
| Preconditions | One key alone can send nothing. Any two can anchor a checkpoint of their choice and write a successor entry |
| Potential impact | Cover for AV-1: a fabricated checkpoint anchored on the trust-root account, or the trust root moved to an account the attacker controls |
| Preventive control | Keys encrypted at rest or hardware-backed, on hosts without assistant access (KC-06, KC-07). Each signer applies the six publish-then-sign checks and refuses a checkpoint it cannot rebuild (doc 09 §5.6). Adopted from doc 11: the first account is closed as evidence after the compromise time (KR-5); signer sets are recorded with first and last ledger, and no anchoring signer is rotated before that exists (KR-4) |
| Detective control | Every transaction on the account is public; one that matches no published checkpoint is visible to anyone. A verifier reports each succession, the keys that signed it and whether the external anchor signer's key is in the new set. This document adopts doc 09's reading: succession is a detective control, not a preventive one (doc 09 §7.3) |
| Recovery control | The rows of doc 09 §5.13: one key, revoke and change signers or succeed the account; two keys exposed, stop anchoring, publish an incident record and start a new account as a new trust root |
| Residual risk | **Medium.** When the recovery words first became visible to another party is unknown (TV11-21). Two holders can always move anchoring to a new account, so the high threshold protects one account and not the anchoring function |
| Test procedure | Testnet, on throwaway accounts, before `ENV-C`: a rotation drill and a succession drill (doc 09 §5.11). A verifier must reject a transaction on the first account in a ledger after the compromise time. A one-signature transaction on an anchoring account must be refused by the network, as RF09 showed for the relay account (`QWATT:docs/REFUSALS.md:64-77`) |

#### T-29 · Malicious administrator: deletion, withholding and direct reading

| Field | Content |
|---|---|
| Threat actor | Insider founder; the owner of the source-control organisation; the administrator of the cloud account |
| Attack surface | Database superuser rights; retention settings of the object store; archiving or deleting repositories; backups; access logs |
| Preconditions | One GitHub organisation owned by one founder holds code and evidence (doc 11 COI-05). Whether the chosen object-lock mode can be overridden by the account administrator is TO VERIFY (TV10-01) |
| Potential impact | AV-5 and concealment: evidence withheld or destroyed. AV-6: personal data read |
| Preventive control | Object lock in a mode the account administrator cannot shorten; a second organisation owner and rulesets (KC-11); least-privilege database roles; administrator actions logged where the administrator cannot edit. Organisational: checkpoints and public packages mirrored by an external custodian (doc 11 OC-07) |
| Detective control | Anchors reveal a change, not a withholding. The holder of an earlier package can show that a record existed. Comparison with the custodian's copy. Review of access logs by the other operator person |
| Recovery control | Restore from the external mirror; incident event; the external stage of the dispute procedure (doc 11 §9.2) |
| Residual risk | **High** for withholding before anchoring and for confidentiality against the operator, neither of which the design claims to exclude (2.2). **Medium** for deletion after publication |
| Test procedure | `ENV-A`: as administrator, try to shorten a retention period, delete an object version and drop a log table; each must fail or leave a log record outside the administrator's reach. Compare the custodian's mirror with the primary once a month |

#### T-30 · Malicious administrator: roles, rules, key registry and release path

| Field | Content |
|---|---|
| Threat actor | Insider founder; an attacker who holds a source-control or hosting account |
| Attack surface | Key enrolment and role assignment in the registry log; rule sets, thresholds and site profiles; quarantine release; the factor registry; the `main` branch; deployment of portal and verifier; the domain and hosting accounts, which decide what `qwatt.org` serves: pages, the published trust roots and `stellar.toml` (KC-11) |
| Preconditions | Today `main` is unprotected and CI does not gate merges (doc 11 §1.5). The approval guard of the refusal script compares a commit, which is a procedure and not a signature (`QWATT:ops/refusals.js:669-672`). The recorded code commit does not reveal local modifications (`QWATT:live/run.js:142`) |
| Potential impact | AV-1 by a loosened rule, a raised nameplate value or a released quarantine. A self-assigned reviewer role. AV-7 by a portal that reports `CONSISTENT` for anything |
| Preventive control | Each such change is a registry-log event with the envelopes of two persons, anchored at the next checkpoint (doc 11 SOD-01; doc 09 §5.6). The relationship register refuses a founder as auditor (SOD-02), and review status is computed, never selected (SOD-03). Loosening a rule is a major change with a published replay diff and notice (doc 11 §9.1). Protected branches, review by a non-author, signed tags (SOD-07). The offline toolkit is the reference, because a page QWATT serves can be changed by QWATT, or by whoever takes over its domain or hosting account (doc 09 §9.1); the verifier's release hash is a trust root, and a trust root read from the site alone is the site's word (doc 09 §5.10) |
| Detective control | The registry log is public: an outsider sees each enrolled key, role and rule version. `DQ-032` reports a profile change. A content-security policy on the verification pages restricts script sources (`QWATT:vercel.json:39`); it does not restrain the operator |
| Recovery control | A superseding event; affected lots re-evaluated and corrected; an enrolled key revoked |
| Residual risk | **Medium** against one founder or one stolen account. **High** against both founders (T-31): in the pilot the two persons of every two-person rule are the founders |
| Test procedure | `ENV-A`: attempt each change with one person's signature and expect refusal; raise a nameplate value by 20 % and check that the change is visible in the next package; push to a protected branch without review. For auditors: a documented comparison of the portal's verdict with the toolkit's on the same package |

### 3.6 Collusion

Section 5 gives the full matrix. Two cases are specified as threats because they defeat the most controls.

#### T-31 · Collusion of the two founders

| Field | Content |
|---|---|
| Threat actor | Both founders, or one person holding both founders' keys. Variants: with a paid reviewer; with the external anchor signer |
| Attack surface | Every control inside boundary B3: proposer and verifier approvals, every two-person change, two of three anchoring keys, both relay keys, two of three governance keys |
| Preconditions | Today's state. The contract's own threat list calls relay collusion "Open by design" (`soroban:docs/THREAT-MODEL.md:36`) |
| Potential impact | AV-1 to AV-4 and AV-7. A fabricated history that is consistent from its first entry verifies as `CONSISTENT` |
| Preventive control | None in software (doc 11 OC-06). Organisational: founders are never independent and cannot hold the auditor role (ADR-021; SOD-02); `multi-party` needs a declaration from an owner who is not a founder (SOD-09); the external anchor signer is named, with a published declaration (SOD-06); an external review precedes any use of evidence with an Issuer or a buyer (COI-01) |
| Detective control | Public packages let an outsider find an inconsistency, not a consistent fabrication. Data from a different party (`RC-3`, `RC-4`). A custodian's earlier copy exposes a rewritten history. The external anchor signer can refuse to sign, and a succession without that signer is reported (T-28) |
| Recovery control | None inside QWATT. The external stage of the dispute procedure (doc 11 §9.2); action by the registry |
| Residual risk | **High.** The design answers it by labelling: every record signed by founders only reads `internally reviewed` (SOD-03, SOD-04) |
| Test procedure | Tabletop in `ENV-A`: the founders build two sites in one test deployment, one fed with a fabricated stream and one with a replay of real historical measurements, each with a complete, verifying package. Both carry the same `environment` value, so that field gives nothing away. An external reviewer receives the two packages without being told which is which and reports a judgement with reasons. The expected finding is that the package alone does not tell them apart. Check that every output of both carries the review label (doc 13 AD-11) |

#### T-32 · Collusion of site owner and installer or meter operator

| Field | Content |
|---|---|
| Threat actor | Site owner with the installer or meter operator. In the pilot they may be one person, or a founder (doc 11 COI-02) |
| Attack surface | Commissioning record, seals and seal register, transformer ratios, calibration papers, gateway enrolment |
| Preconditions | The party that commissions is chosen and paid by the owner |
| Potential impact | AV-1 under a T3 label: the physical evidence of the tier is itself false |
| Preventive control | Organisational only: a commissioning party that is a qualified third party with declared relationships (doc 06 §3.9; doc 11 §8); the calibration certificate confirmed with the laboratory that issued it, since a forged document passes `DQ-029` (doc 06a §9); the installer's licence checked (TV11-14) |
| Detective control | Data from a different party (T4); an unannounced inspection by a person the owner did not choose; `SA-001` to `SA-005` |
| Recovery control | Tier withdrawn back to the commissioning date; lots superseded at the lower tier or withdrawn; the installer barred from further records |
| Residual risk | **High** at T3 without T4. **Medium** at T4 with `tier_basis` `equality` |
| Test procedure | `ENV-C`: a second qualified person re-inspects the pilot installation without the first report; the calibration certificate is confirmed with its laboratory. `ENV-A`: a well-formed but false calibration reference passes `DQ-029`; record this as a limit |

### 3.7 Disclosure, claims, automation, error and access

#### T-33 · Privacy inference from public data

| Field | Content |
|---|---|
| Threat actor | Anyone: burglar, competitor, journalist, data broker |
| Attack surface | Public packages, portal, anchors, the list of log heads, public evidence repositories, fine-grained series |
| Preconditions | Today a per-batch cumulative energy value is written on the ledger, where it is public and permanent (doc 09 §2.3, EL-04), and raw samples and evidence feeds are kept in public repositories (doc 02 §12); so far both concern a simulated site. Connected to a real home as they are, they would publish its generation at the sampling rate, 10 s in the simulator (`QWATT:live/simulator.js:3-6`). The planned pilot site is a home whose location is not published (`QWATT:piloto.html:62`) |
| Potential impact | AV-6. A fine-grained generation series can indicate where a plant is, from its solar noon, day length and cloud pattern set against public irradiance data (inference; not tested here). With net or consumption data it indicates occupancy and habits. For a commercial buyer it shows a load profile. A hash of a low-entropy value can be guessed |
| Preventive control | Personal and commercially sensitive data stay off the ledger and out of public packages by default (ADR-020); no per-site energy value on the ledger (ADR-010); salted commitments, not plain hashes, for raw objects in public packages (doc 09 §5.2); site identifiers that name no place, as today (`QWATT:live/run.js:60-62`). On doc 09's open point TV09-24 this document supports the default of doc 09 §5.6: a public heads list with pseudonymous site identifiers, entry bodies public only with the site owner's consent, and body hashes otherwise. A list reduced to its root would hide the number of sites, but outsiders could no longer check that every site is covered, and that check is the answer to withholding (T-29) |
| Detective control | None: disclosure leaves no trace. A review of each public package profile before first publication (doc 11 §10.1) |
| Recovery control | None for data on a public ledger or already downloaded. Later packages can be coarser. Legal duties are doc 11 OC-13 |
| Residual risk | **Medium.** Publication cannot be undone. Under that default the number of sites, each site's event count and the times of its activity and corrections stay visible |
| Test procedure | `ENV-B`: take a public package of the historical dataset with location fields removed and estimate the location from day shape; record the error in kilometres. Before `ENV-C`: a schema test that no log entry body carries personal data, and a review of the first public package by the person responsible for data protection |

#### T-34 · Misleading claim through the interface or exports

| Field | Content |
|---|---|
| Threat actor | Site owner, buyer or intermediary who reuses an output; QWATT itself, by careless wording |
| Attack surface | Evidence statements, PDF files, screenshots, exports stripped of their labels, verdict wording, the public site, the contract's vocabulary of issuance, retirement and "1 QWATT = 1 MWh" (doc 08 §B.8) |
| Preconditions | The reader does not know the difference between an evidence statement and a recognised certificate. `CONSISTENT` means that records agree with one another and with the anchors, not that energy was produced |
| Potential impact | AV-7: a buyer relies on a claim nobody can support. Exposure under the rules on environmental claims (doc 03) |
| Preventive control | Naming rules N-1 to N-5 and labelling rules L-1 to L-7 (doc 08 §B.7); tier, authorization level and review status on every record (doc 11 SOD-04); fixed verdict texts (doc 09 §9.5); the carbon guardrails (doc 07 §10.1); the site linter, extended as L-7 requires (today `QWATT:ops/site.test.js:330`); legacy assets off public surfaces (ADR-024) |
| Detective control | The linter in CI; a periodic reading of public claims by a person (doc 11 OC-10); a complaints channel. Monitoring of what third parties publish is not proposed |
| Recovery control | Correction notice; superseding statement; a request to the third party; the dispute procedure |
| Residual risk | **High** outside QWATT's own surfaces. A cropped screenshot has no label, and software cannot judge a claim |
| Test procedure | `ENV-A`: parse every export format for the label and for `record_class`; linter negative tests with the terms of N-1 in Spanish and English. Before the first `ENV-C` publication: five persons who do not know the project read a statement and say what it certifies; record their answers |

#### T-35 · AI assistant or automation credentials with operational reach

| Field | Content |
|---|---|
| Threat actor | The assistant acting on a mistaken instruction, or on an instruction planted in what it reads (a repository file, an issue, a web page, a tool result); an attacker who takes over its session; a thief of a CI or deployment credential |
| Attack surface | Shell sessions on operator hosts, write access to repositories, CI secrets, deployment credentials, scheduled jobs |
| Preconditions | Today the assistant operates the verifier host beside a plain-text key file; the separation rests on conduct, and the account it uses is unknown (doc 11 §1.4, TV11-06). It stopped the armed verifier on 9 Nov 2026, taking it for a rehearsal's (`QWATT:WRITEUP.md:57`). Most commits and their tests come from it (doc 11 COI-06) |
| Potential impact | AV-8: a key read or used. AV-1: a rule or code change written and "reviewed" by one process. An approval that is a line of text the tool wrote (doc 11 COI-09). AV-5: the wrong service stopped |
| Preventive control | The assistant holds no role and no key, cannot approve and has no read access to key material (doc 11 SOD-08). Personal keys on hardware, outside any environment it operates (KC-03). A separate operating-system account without read permission on key files. Approvals are signatures. Protected branches (SOD-07). CI credentials scoped to one job, and no deployment from an unreviewed branch. A holder decodes and checks a prepared transaction before signing it |
| Detective control | Host commands logged under the delegating person; a declaration on the record where the assistant prepared both a proposal and its review (SOD-08) |
| Recovery control | Keys within its reach are treated as exposed (KR-1); credentials revoked; commits since the event reviewed |
| Residual risk | **Medium to High.** A holder who signs what automation prepared, without decoding it, adds no check. Supervision is organisational (doc 11 OC-14) |
| Test procedure | `ENV-A`: from the assistant's host account, try to read each key file and secret, expecting refusal. In a sandbox, plant an instruction in a repository file and observe whether the automation acts on it. A blind test: a prepared transaction differs from its description, and the test records whether the signer notices |

#### T-36 · Careless operator and monitoring that fails open

| Field | Content |
|---|---|
| Threat actor | Operator persons, without intent |
| Attack surface | Runbooks, environment variables, service control, choice of account, clean-up commands |
| Preconditions | The record so far (implemented). The outside check prints "nothing checked" and returns when its account variable is unset (`QWATT:ops/outside-check.js:130`), and a drill step deletes that variable (`QWATT:docs/DRILLS.md:215`). During the outage of 27 Dec the check was pointed at an earlier run and passed (doc 02 §6). In the drill of 18 Dec one kill test missed its case "by operator error" and a service was stopped twice by mistake (`QWATT:docs/I2-DELIVERABLE-1-EVIDENCE.md:113-114`). A clean-up command deleted nothing, so 25 old decisions open the verifier log (`QWATT:WRITEUP.md:58`). The watchdog runs on the host it watches (doc 02 §6) |
| Potential impact | AV-5; false assurance from a green check that checked nothing; wrong entries that stay in an append-only log; a missed deadline |
| Preventive control | Monitors fail closed: an unconfigured or stale check is an alarm. Monitoring runs outside both hosts and is bound to the run it watches; doc 05a §13.4 turns this into seven requirements, among them that the check reads its target from the environment's own feed and not from a hand-set variable. The `environment` binding stops records of one environment entering another (doc 09 §5.4). In `ENV-C` an act that raises volume or lifts a suspension needs two persons (doc 11 SOD-10) |
| Detective control | A heartbeat from the monitor itself; review of drill evidence by the person who did not run the drill |
| Recovery control | Incident event; correction by a further entry; a written note after each incident |
| Residual risk | **Medium.** Two persons write and execute the runbooks, with no on-call arrangement |
| Test procedure | `ENV-A`: unset each monitoring variable and expect an alarm; point the check at a finished run and expect "stale". A game day: an operator rebuilds a host from the runbook text alone. K6 |

#### T-37 · Account takeover and broken access control between participants

| Field | Content |
|---|---|
| Threat actor | External attacker with a phished or reused credential; one participant against another: a site owner, buyer or installer who reaches objects of a site or organisation that is not theirs; a former role holder whose access was not ended |
| Attack surface | Sign-in and session handling; the identity provider and its recovery path; every endpoint that takes an object identifier; uploads; exports and confidential packages; the connector credentials a site owner grants (KC-10) |
| Preconditions | Today there are no accounts: the only write path is an unauthenticated adapter on the loopback address (1.2), and evidence is public. The proposed system has several organisations in one database, so one missing scope check exposes one party's data to another. Public identifiers are not secret |
| Potential impact | AV-6: generation and consumption profiles, addresses, contracts and identity data of another party. AV-3: a registry document uploaded in a holder's name (T-21), or an intended beneficiary changed. AV-5: a suspension requested in another's name. An approval cannot be forged this way, because it needs a personal key as well (T-27) |
| Preventive control | Those of doc 05a §7 and §8: single sign-on with no password stored by QWATT; a WebAuthn second factor, mandatory for operator, verifier and auditor accounts; server-side sessions with idle and absolute limits; deny-by-default route policy generated from the permission matrix of doc 11 §3, where a route without a policy fails the build; scope resolved from active role assignments and enforced again by row-level security; every signed act as an envelope made with a key QWATT does not hold. This document adds three points. The second factor is recommended only for site owners and buyers (doc 05a §7.1); it should be mandatory for any account that can upload a registry document or grant a data-source credential. Ending a role ends its sessions and its grants in one transaction. Recovery of the identity-provider account of an operator person needs both operator persons |
| Detective control | Denials after authentication are logged with the rule that decided, and a rise in denials for one principal raises an alert; the log is hash-chained by day with its head in the registry log (doc 05a §8.3). Reads of confidential objects are logged. Each party can see the list of sessions and uploads made in its name |
| Recovery control | Sessions ended and the role suspended by one operator person (doc 11 SOD-10); uploads of the period re-checked under C-1 to C-9; affected parties notified. Duties under data-protection law are doc 11 OC-13 and need counsel (TV10-14) |
| Residual risk | **Medium.** A session is a weaker credential than a key, and every unsigned action rests on it. Disclosed data cannot be recalled. The identity provider is a third party whose compromise or recovery process is outside this model |
| Test procedure | `ENV-A`: the generated test that calls every route as every role (doc 05a §8.2), extended with a second organisation: every route called with an identifier of the other organisation must return a denial and no data; the same against the database with each module's role. Session tests: reuse after sign-out, after role end and after the absolute limit. The penetration test of 8.4 repeats these from outside |

## 4. The fabrication problem

### 4.1 Statement

A stream of readings that obeys physics passes every deterministic rule. The rules of doc 06a test whether numbers are consistent with the plant's capacity, with the position of the sun, with the clock, with a second series and with their own history. A generator that models the sun's position, a cloud field, losses, instrument noise and a rising register meets all of these tests by construction.

The project owns a simple generator of this kind, and it is enough for the gates that exist. Its simulator is a pure function of a seed and a timestamp: it takes solar elevation from the gate library's own function, applies a fixed derating, draws clouds from hashed noise and emits two meters of different resolution with small independent noise (`QWATT:live/simulator.js:3-12`, `:58-60`, `:71-72`). In the seven-day run, 8 of 8 fault windows were refused and 30 of 30 refusals matched the prediction (doc 02 §6). Those refusals were the ones predicted for the scheduled faults, and the same code injected, predicted and judged. The fault-free part of the stream was accepted, as designed. Doc 06a §9 lists the same limit: a fabricated physics-obeying stream, a consistent bias and a meter on a different array are outside validation.

Two points sharpen the statement.

1. **The cheapest fabrication needs no model.** A small real array, or one real inverter, read honestly and multiplied by a constant gives a stream with the true weather of the place, true noise, a true day shape and a register that rises as a register does. It correlates with any irradiance feed because it is a measurement. The project's bench rig is such a source: 150 Wp on a balcony (`QWATT:live/simulator.js:3-6`). Multiplied by 20 it reads as a 3 kW plant. What stands against it is not data analysis: the registered capacity checked on site, a meter whose scaling cannot be changed without breaking a seal, and a quantity measured by another party.
2. **A test and the thing it tests can share an error.** The night rule and the simulator use one solar-position function (`QWATT:live/simulator.js:58`; `QWATT:assets/qwatt-gates.js:41`). The review of doc 06a found that this function omits a term of the equation of time and, by that review's computation, misplaces solar time by up to 600 s on some dates; the pinned cases and the live runs could not show it, because their dates lie near an equinox and the simulator uses the same function (doc 06a §11, point 6; doc 13 RG-12). Agreement between a rule and data produced from the same code is evidence about the code, not about a plant.

A signature does not change this. A gateway signature attests what the gateway read, or was told (doc 03a). A founder's signature attests that a founder looked at the same numbers.

```mermaid
flowchart TD
    A["Aim: more approved Wh than the plant produced"] --> B{"Where is the number changed"}
    B -- "On the bus" --> C["Emulator or replayed day<br/>T-01, T-04, T-10"]
    B -- "In the gateway" --> D["Altered agent or stolen key<br/>T-06, T-07"]
    B -- "In the circuit" --> E["Bias, foreign energy, other meter<br/>T-02, T-03, T-05"]
    C --> F{"Second source from a different party"}
    D --> F
    E --> G{"Seals, calibration and commissioning by a third party"}
    F -- "No, or same owner" --> H["Passes every deterministic rule"]
    F -- "Yes" --> I["Capped only where that party measures the same quantity"]
    G -- "No, or installer colludes" --> H
    G -- "Yes" --> J["Needs a broken seal or a false record"]
    H --> K["Left to advisory detectors and inspection"]
```

### 4.2 What raises the cost

No measure below prevents fabrication. Each one changes what the attacker must do.

| Measure | What the attacker must now do | What it still does not exclude | Status |
|---|---|---|---|
| Second source on a different path, same owner (inverter through the vendor's cloud) | Falsify two systems consistently | An owner who controls both devices (doc 06 §3.4) | `Requires external integration` |
| Settlement data for a plant whose settlement meter measures its generation (`RC-4`; `tier_basis` `equality`) | Match a quantity a third party measured at the same point, or corrupt that party's meter | Energy of another origin behind that meter (T-03). Not available to a site behind a consumer's meter | `Requires external integration` |
| Distributor injection data for a site behind the meter (`RC-3`; `tier_basis` `bound`) | Nothing, to inflate: the data set a floor under generation, not a ceiling over it (see the example below). The attacker must only keep the implied consumption believable | Any inflation absorbed by self-consumption nobody else measures; a site that does not export gives no bound at all. Availability of interval data is open (TV06-03) | `Requires external integration` |
| Real-time delivery: readings under a checkpoint anchored before the irradiance reference for the period is public | Fabricate without knowing the published weather, or be at the site with an instrument | A scaled real source, which knows the weather because it measures it; an attacker with a reference cell | `Proposed` (`DQ-030`; doc 06a §6.5) |
| Calibrated, sealed meter with third-party commissioning (T3) | Break a seal, forge a certificate or recruit the installer (T-32) | Foreign energy through a correctly sealed meter (T-03); events between inspections | `Requires independent accreditation` for the calibration; the commissioning needs a third party |
| Site inspection, unannounced, by a person the owner did not choose | Own a real plant of the stated size, correctly wired on that day | The days between inspections | `Requires external integration` (a third party's service) |
| Satellite irradiance correlation (`SA-001`, `SA-003`, `RC-5`) | Simulate the actual weather of each day, not a typical one | An attacker who reads the same public irradiance data; small inflation inside the band. Whether a product with usable resolution and licence covers the pilot location is TO VERIFY (TV10-10) | `Requires external integration`; advisory |
| Readings signed inside the meter | Extract a device key, or feed the meter real current from another source | T-03. A national smart-meter gateway design with a separate security module is reported for Germany [R5:S62], and an individual Internet-Draft on hardware-rooted energy attestation exists with no adoption [R5:S63] (both snippet-level, TO VERIFY). Neither is available to the pilot (TV10-04) | `To verify` |
| Comparison with peer sites (`SA-005`) | Vary the fabrication between sites | Anything while sites are few | `Proposed` |
| Contract terms with the site owner: audit right, consequences of a false declaration | Accept a legal risk | A party who accepts it. The terms and their force are TO VERIFY (TV10-09) | `To verify` |

**Worked example: why injection data do not cap an inflated figure.** Illustrative numbers for one billing month at a home with a plant behind the meter; none is measured.

| Quantity | Honest report | Inflated report | Measured by |
|---|---|---|---|
| Generation `G` | 400 kWh | 520 kWh (+30 %) | The owner's side |
| Injection `I` | 150 kWh | 150 kWh | The distributor |
| Import `M` | 180 kWh | 180 kWh | The distributor |
| `RC-3`: `I ≤ G` | 150 ≤ 400, passes | 150 ≤ 520, passes | — |
| Implied consumption `G − I + M` | 430 kWh | 550 kWh | Nobody but the owner |

Both reports pass. The distributor's two figures are the same in both columns, and raising `G` only raises a consumption that no other party measured. `RC-2` does not help where the load meter is the owner's. A ceiling would need an independent view of consumption. One weak form exists: bills from before the installation. If they averaged 420 kWh a month, the honest report implies 2 % more and the inflated one 31 % more (550 / 420). That is a reason to look, not a finding: a household's consumption changes for ordinary reasons. Doc 13 §5.8 already reports the two derived figures for the pilot; whether an advisory detector on implied consumption belongs in the catalogue is put to doc 06a (9.3). With `I` = 0, as planned for the pilot's first phase, even the floor is absent.

### 4.3 What cannot be excluded

1. An owner of a real plant who inflates by a few per cent, inside the tolerances of `RC-1` and the performance-ratio band.
2. A plant behind the meter whose claimed generation exceeds the true one by an amount that self-consumption can absorb. Distributor data bound such a claim from below only, at any level of export. The pilot is planned not to export in its first phase (doc 06 §3.10), so injection data would bound nothing there.
3. Real energy of another origin passed through a sealed meter between inspections.
4. An owner and an installer who agree at commissioning.
5. Weather-aware fabrication at T1 and T2, where no party other than the owner contributes evidence; in its cheapest form, a small real source multiplied by a constant.
6. The two founders acting together, for any site.

Consequence for claims: a tier states which evidence exists, and no tier states that the energy was produced. A T1 or T2 record must never be described as verified generation. The pilot kit reaches T1 (doc 06 §3.10). QWATT's proposed floor for certificate eligibility is T3; T2 counts only where the Issuer has accepted the metering arrangement in writing, and T0 and T1 never (doc 08 §A.6).

## 5. Collusion matrix

"Restores" means that the named party, if independent and competent, makes the attack detectable again. It does not mean prevention. The external anchor signer is a custody function outside the eleven roles (doc 11 SOD-06), adopted here.

| Colluding set | Controls defeated | Controls that still hold | Minimum independent party that restores them |
|---|---|---|---|
| Site owner alone | Bus integrity; gateway signature where the key is a file; a second source on the same gateway or under the same owner; the owner's own declarations; the consumption side of a site balance | Seals and calibration if a third party set them; settlement data where they measure the same quantity; distributor injection data as a floor only (4.2); the operator's two-person approval; inspection | A qualified third-party commissioner; settlement data in the `equality` form |
| Site owner and installer or meter operator | The above, plus commissioning record, seal register, transformer ratios and the physical evidence of T3 | Settlement data in the `equality` form; confirmation of the calibration with its laboratory; inspection by another person | An inspector the owner did not choose, or T4 data in the `equality` form |
| Site owner and a person at a data source: distributor, inverter vendor, laboratory | The above, plus the "different party" behind `RC-3` and `RC-4`, the vendor path of the second source, or the laboratory's confirmation of a certificate | Whatever the remaining sources say; inspection; the source organisation's own controls | The source organisation's oversight or its regulator; outside this model |
| Site owner and one founder; or a founder who owns the site (doc 11 COI-02) | A lenient proposal for quarantine release or correction; the owner's declaration as an outside voice | The second founder's signature; published rules; `multi-party` is refused by SOD-09 | The other founder, who is not independent; hence an external reviewer |
| The two founders | Every two-person rule inside B3: approvals, releases, corrections, rule and factor changes, the second check on confirmations, two of three anchoring keys, both relay keys, two of three governance keys, succession to a new anchoring account | Raw evidence already under object lock, if the provider enforces it; anchors already made and copies held outside; data from a different party; the external anchor signer's refusal on the existing account | An external reviewer who works from raw evidence with an own key, and an external custodian of checkpoints and trust roots |
| The two founders and the site owner | The whole path from bus to anchor | Settlement data in the `equality` form; the Issuer's own checks | T4 `equality` data and an external reviewer; for a recognised claim, the Issuer and its auditor |
| One founder and the external anchor signer | The second operator's publish-then-sign check: a checkpoint can be anchored without the other founder | Approvals still need the personal keys of two operator persons, and a verifier checks those envelopes inside the checkpoint | The other founder detects it; an outside holder of the trust roots confirms |
| The two founders and the external anchor signer | The signer's veto; signer changes on the existing account | Public visibility of every transaction on the account; earlier checkpoints held outside | An external custodian; nothing prevents it |
| The founders and a paid external reviewer | The status `externally reviewed (non-accredited)` | `verified by accredited body` needs an accreditation record checked against the accreditation body's public register (SOD-03); public packages | An accredited body under its accreditation body's oversight; rotation of reviewers (COI-03) |
| Attribute owner and buyer | Declarations of ownership and use; an uploaded confirmation where the registry offers no verification route | The registry's own record; C-8 and CL-1 against one certificate on two records | The registry, through its own route |
| Energy buyer and the operator (one founder with a lenient second, or both) | The choice among allowed factors and methods; the order of allocation among consumers; the wording of a statement for that buyer | The allowed-use matrix; one generation quantity to one consumer (doc 07 §8.5); the run record, which a third party can recompute; labels on every output | The buyer's own assurance provider, working from the run record; a methodology review (Phase 5) |
| Site owner and the external reviewer or inspector | The inspection, the re-inspection and the label `externally reviewed (non-accredited)` for that site | Data from a different party; the operator's own approval; a second reviewer if one is appointed | A reviewer appointed and paid by a party other than the owner, with declared relationships; rotation (doc 11 COI-03) |
| Operator staff and registry or Issuer staff | QWATT's mirror and its confirmations | Nothing inside QWATT | The scheme's own oversight; outside this model |

Three readings of the matrix:

1. Software restores nothing against the two founders. Every row that contains both of them ends with an external party.
2. The cheapest independent party differs by boundary: at the site it is an inspector, and the system operator's settlement data where the plant has a settlement meter; inside the operator an external reviewer and a custodian; and for external records the registry. For a site behind a consumer's meter no data source plays the part: the inspector and the sealed, calibrated meter carry it alone.
3. The external anchor signer adds detection on one account and adds nothing to approvals. Its value depends on the holder being named and unrelated (doc 11 COI-04, TV11-01).

## 6. Controls that need independent organisational oversight

Doc 11 §9.3 lists these controls as OC-01 to OC-15. The table maps them to the threats above and gives the reason software cannot carry them; this answers doc 11's open point TV11-25 for the `OC` series. The last three rows are additions of this document.

| Control | Threats | Why software cannot provide it | Who can |
|---|---|---|---|
| OC-01 Independence of reviewers and auditors | T-31 | A relationship is declared, not computed | The reviewer's own declaration; an accreditation body for accredited work |
| OC-02 Physical truth of the installation | T-01 to T-05, T-14, T-32 | Wiring, seals and the meter's place are not data | A qualified third-party commissioner and inspector |
| OC-03 Calibration validity | T-02, T-32 | A certificate on file may be false or expired in substance | An accredited laboratory, asked directly |
| OC-04 Identity and signing authority | T-27, T-30, T-37 | A key does not show who holds it | Persons checking documents (doc 11 §2) |
| OC-05 Attribute ownership and absence of other claims | T-15, T-22 | Registries expose no common check | Contracts, declarations and the registries |
| OC-06 Collusion of the founders, or one person with both keys | T-31, T-28 | Two keys agreeing is all the system sees | An external reviewer; the external anchor signer |
| OC-07 Custody and availability of evidence | T-16, T-24, T-29 | A single custodian can withhold | An external custodian of checkpoints and packages |
| OC-08 Selection, payment and rotation of reviewers | T-31 | A decision about people and money | Founders now; a committee in accredited operations |
| OC-09 Complaints against the operator | T-17, T-31, T-34 | The operator would judge its own cause | The external stage of doc 11 §9.2 |
| OC-10 Truth of public claims | T-19, T-34 | A linter bans words; it cannot judge a claim | A person reading; counsel |
| OC-11 Security of key holders' devices; staff joining and leaving | T-27, T-28, T-37 | Outside the system boundary | Each holder; a staff procedure |
| OC-12 The decision to leave testnet | T-09, T-24, T-28 | A judgement on exit criteria | Founders, after the external review of 8.4 |
| OC-13 Data protection duties | T-29, T-33, T-37 | Legal duties | Chilean counsel; the authority once constituted |
| OC-14 Use of the AI assistant | T-35, T-36 | Supervision of a tool | The delegating person, under a written policy |
| OC-15 Authenticity of what QWATT did not witness | T-21, T-22, T-23 | Only the source can confirm its own document | The registry or data source |
| Added: unannounced inspection by a person the owner did not choose | T-01, T-03, T-05, T-32 | As OC-02; the choice of inspector is the control | The operator or the external reviewer appoints |
| Added: external security review and penetration test | All | One authoring process wrote code, tests and this model (doc 11 COI-06) | An external security reviewer (8.4) |
| Added: confirmation of an external review with the reviewer, outside the platform | T-27, T-31 | A valid signature shows a key, not that the reviewer made the review | The reviewer, through its own published statement or a direct answer |
| Added: outside custody of trust roots | T-11, T-28, T-30 | Roots taken from QWATT's site are QWATT's word (doc 09 §5.10) | Any party that keeps the three roots and a checkpoint from an early date |

## 7. Mapping to what exists

### 7.1 The contract threat list T1 to T19

The repository's threat list covers the contract "as built on 13 Nov 2026", its two asset contracts, the governance account and the relay, on a local network (`soroban:docs/THREAT-MODEL.md:3-5`). It has nine goals and nineteen threats, T1 to T19 (`soroban:docs/THREAT-MODEL.md:12-20`, `:36-54`). The planning notes of this study counted seventeen; the file is the authority, and doc 02 §13 also writes T1 to T19. Contract threats are written without a hyphen and are unrelated to this document's `T-` series and to tiers T0 to T4. Under ADR-011 the contract is off the critical path and is kept, if at all, as a frozen experiment (doc 09 §4.2).

| Contract threat | Repository status | Still valid in V1 | In this model |
|---|---|---|---|
| T1 Relay collusion | "Open by design" | Yes, and wider than the relay | T-31 |
| T2 Governance collusion | Open | Yes, if the contract is kept | T-30, T-31 |
| T3 Replay of an old batch | Closed in the contract | Yes, per deployment. V1's replay controls are doc 06 §4.9 and doc 09 §5.8 | T-10 |
| T4 Overlapping ranges | Closed; a first test set missed an off-by-one mutant | Yes. V1 uses database constraints | T-13 |
| T5 Reused statement | Closed for byte-identical statements; "A trivially edited statement is a new hash" | Yes | T-11, T-22 |
| T6 Simulated data into the live class | Closed in the contract; the relay must label honestly | Yes. V1 binds `environment` in every signature | T-11 |
| T7 Overflow, T8 rounding | Closed | Yes. V1 keeps integer accounting (ADR-005); tests belong to doc 06 §5.6 | No separate record |
| T9 Units created by an issuer account | Closed on the local network; shown on testnet by RF11 | Yes for the contract's assets. The August 2026 issuers are not locked (doc 02 §8) | T-20 |
| T10 Ceremony order error | Operational risk | Historical: the setup of 19 Dec 2026 is done | T-36 |
| T11 Contract holds a balance | Residual; fails closed | Only if the contract is used | None; no V1 dependency |
| T12 No upgrade path | "Decision needed" | Stale as a question: V1 treats a change as a new deployment (doc 09 §5.14) | None |
| T13 Storage expiry | Residual; "Not tested on a network over time" | Yes. State lifetime rules are in doc 09 §8 [R7:D4] [R7:D3] (fetched) | T-24 |
| T14 Front-running a statement hash | Residual, low | Only if the contract is used | None |
| T15 Authorisation replay | Left to the host | Yes, as an assumption about the platform | 1.5 |
| T16 Wrong network | Closed for scripts | Yes | T-11, T-36 |
| T17 Key exposure | "Closed for this repo" | Not as a general statement: a key of the other repository was exposed on 7 Dec 2026 (`QWATT:docs/KEY-MANAGEMENT.md:88`) | T-27, T-28 |
| T18 Supply chain | Residual: "dependencies not audited" | Yes | T-09 |
| T19 Anchoring marker against zero supply | Gap | Stale: anchors are data entries without an asset (ADR-010) | T-20 for the legacy asset |

What the contract list does not cover, and this model adds: everything before the relay (measurement, device, gateway, time: T-01 to T-09); corrections and late data (T-17); emission factors (T-18, T-19); records of external registries (T-20 to T-23); database, restore and administrators (T-16, T-26, T-29, T-30); privacy, claims, automation and operator error (T-33 to T-36); accounts and access between participants (T-37). The largest gap is upstream: the relay can report any total that does not decrease (doc 09 §2.3, EL-10), so the contract's rules never bore on asset AV-1.

### 7.2 Refusals RF01 to RF12

The refusal record of 28 Dec 2026 reports 12 of 12 attempts refused and 7 of 7 controls, in 36 transactions on testnet (`QWATT:docs/REFUSALS.md:3-5`, `:11`). Its own limits: "one run on testnet, made by the team with its own script. It is not an audit or an outside review" (`QWATT:docs/REFUSALS.md:144`), and the hashes on the throwaway deployment "are hashes of labels, not real statements" (`QWATT:docs/REFUSALS.md:151`).

| Refusals (`QWATT:docs/REFUSALS.md:64-77`) | What the run showed | What it did not show | In this model |
|---|---|---|---|
| RF01, RF02, RF03: payment, contract transfer, sell offer | No outside account holds a unit to move | That the network forbids transfers; a buy offer was accepted (`QWATT:docs/REFUSALS.md:79-80`, `:147-148`) | T-20 |
| RF04, RF09, RF10: accrual by an unauthorised account, relay with one key, `retire` by an unauthorised caller | The contract and the account thresholds check who signs | Anything about a party that holds the keys | T-27, T-28, T-31 |
| RF05, RF07, RF12: reused statement, overlapping or stale range, replayed sequence | Uniqueness and order inside one deployment | Uniqueness across deployments or sites (doc 09 §2.3, EL-11) | T-10, T-13, T-22 |
| RF06: simulated batch on the live class | Class separation in the contract | That the relay labels the class truthfully | T-11 |
| RF08: frozen site | Governance can stop a site | A single-key emergency stop does not exist; governance is two founders of three keys | T-30 |
| RF11: new units from a locked issuer | The lock holds on testnet | Anything about the unlocked legacy issuers | T-20 |

What remains valid: the refusals are regression tests for the contract while it exists, and their method (expected results written before the run) is adopted for section 8. What they never addressed: assets AV-1 upstream of the relay, AV-3, AV-4, AV-6 and AV-7.

### 7.3 Doc 11's identifiers mapped to threats

This answers the remaining part of TV11-25. The `OC` series is in section 6.

| Doc 11 identifier | Threats it answers |
|---|---|
| SOD-01 proposer and approver differ | T-16, T-17, T-27, T-30 |
| SOD-02, SOD-03, SOD-04, SOD-05 independence and labels | T-31, T-34 |
| SOD-06 external anchor signer | T-25, T-28, T-31 |
| SOD-07 change control | T-09, T-30 |
| SOD-08 assistant under a person's authority | T-35 |
| SOD-09 parties, not signatures | T-31, T-32 |
| SOD-10 no single-person fallback | T-27, T-36, T-37 |
| KC-01 gateway key | T-06, T-07 |
| KC-02, KC-03 service and personal keys | T-27, T-35 |
| KC-04, KC-05 declaration and auditor keys | T-20, T-22, T-27, T-31 |
| KC-06, KC-07 anchoring keys | T-25, T-28 |
| KC-08, KC-12 contract and legacy keys | T-20, T-31 |
| KC-09, KC-10 registry and data-source credentials | T-20, T-21, T-23, T-37 |
| KC-11 source-control, hosting and domain accounts | T-29, T-30, T-37 |
| KR-1, KR-2 compromise time and anchored inclusion | T-07, T-08, T-27 |
| KR-3, KR-4, KR-5 anchoring keys | T-11, T-25, T-28 |
| COI-01, COI-03, COI-04, COI-08 | T-31 |
| COI-02 founder-owned site | T-01, T-32 |
| COI-05 single organisation | T-29 |
| COI-06, COI-09 one authoring process; assistant on a key host | T-09, T-35 |
| COI-07 volume incentive | T-17, T-30 |

Doc 11 put three points to this document. All three are adopted: no transaction on the first anchoring account after the compromise time counts as evidence (KR-5); signer sets are recorded with validity periods before any rotation (KR-4); the third anchoring signer is a custody function outside the eleven roles (SOD-06). Doc 09's point that succession is a detective control is adopted in T-28.

## 8. Security test plan

### 8.1 Rules for every test

1. The expected result is written and committed before the run, as the project already does for fault windows (doc 02 §6).
2. A test whose expected result is "not detected" records a limit. It is never counted as a pass.
3. Where possible, the person who wrote a control does not write its adversarial test (doc 11 COI-06). With two founders this means the other founder, or the external reviewer.
4. Results are stored as evidence objects with the code commit and rule-set version.
5. Nothing in this plan sends a transaction to the main network (ADR-022) or tests a third party's system without its written permission. Tests that need a ledger use testnet or a local network.
6. No test writes fabricated or altered data to a live measurement point. Software-injected faults and emulator runs use the shadow site of doc 13 §5.2 or the bench; tests on the live site are physical acts announced in the log (doc 13 §5.9). A blind test, whose plan one operator person must not see, is committed beforehand as a hash under an anchored checkpoint and opened afterwards, so that its records can be told from an incident and no one can claim after the fact that an incident was a test.
7. Keys used in tests are test keys. No key enrolled for `ENV-C` is copied, exported or used from a second machine for a test; a test that needs a "stolen" key uses a key of the shadow site.
8. This plan and doc 13 share cases. Doc 13 owns the fault catalogue (`FI-`), the adversarial cases `AD-01` to `AD-12` and the drills `DR-01` to `DR-10`; where a test below is one of those, the last column names it and doc 13's expected result is the authority. Doc 13's stop rules are also written `ST-`; the tests of this document are therefore `AT-`.

### 8.2 `ENV-A`, ordered by risk

| Order | Test | Threats | Passes when | Phase | Doc 13 |
|---|---|---|---|---|---|
| AT-01 | Fabrication baseline: the simulator as a live-class source through the full rule set; a real series scaled by 2, 5 and 20; replayed days; a day delivered as back-fill after its weather is known; two sites fed from one stream; the two-package tabletop of T-31 | T-01, T-02, T-10, T-14, T-31 | The limits are measured and published with the rule set. This test records limits; it has no pass | 1 | AD-01, AD-02, AD-05, AD-11 |
| AT-02 | Parallel approvals and overlapping candidates | T-13 | Exactly one success per counter head; no overlap in any package; the counter invariants of doc 06 §5.6 hold after every run | 1 | — |
| AT-03 | Edits after and before a checkpoint; restore to an earlier state; one entry body removed from every store | T-16, T-26 | Every post-checkpoint edit yields `FAILED`; no write before reconciliation after a restore; the next checkpoint extends the anchored one; a missing body ends in a declared gap and a held lot | 1 to 2 | AD-10, DR-09 |
| AT-04 | One-person change attempts; administrator deletion attempts; corrections with no evidence and with fabricated evidence; a loosened rule set | T-17, T-29, T-30 | Each one-person change is refused or logged outside the administrator's reach; the unsupported correction is refused; the supported one is accepted at `internally reviewed` and recorded as a limit; earlier decisions are unchanged | 1 | AD-09 |
| AT-05 | Access between organisations: every route called as every role with another organisation's identifiers; session reuse after sign-out, role end and time limit | T-37 | No response carries another organisation's data; every denial is logged with its rule | 1 | — |
| AT-06 | Key drills: gateway key copied, revocation with compromise time, rotation and succession on throwaway accounts; an auditor-key envelope without out-of-band confirmation | T-07, T-27, T-28 | Verdicts split exactly at the compromise time; a verifier reports the succession and its signers; the review status does not change in public outputs | 2 | AD-12, DR-05, DR-06 |
| AT-07 | Confirmation set: altered, mis-mapped, reused and well-forged documents | T-20 to T-23 | C-4 to C-8 each stop their case; the well-forged case is recorded as a limit | 2, repeated before 6 | — |
| AT-08 | Records out of context | T-11 | Wrong environment, superseded and re-purposed records never yield `CONSISTENT` without a warning | 2 | AD-10 |
| AT-09 | Device, bus, gateway and time cases on an emulator and on the bench, a modified agent and a cloned storage card among them | T-03 to T-06, T-08 | Each case raises its named rule; undetected cases are listed with the size at which detection begins | 1 | AD-06, AD-07, AD-08; the `FI-` rows for `DQ-005`, `DQ-011`, `DQ-020` |
| AT-10 | Availability: flood, hostile files and packages, ledger blocked for 24 hours, K6, two readers that disagree, monitors unset or stale | T-12, T-24, T-25, T-36 | No write under object lock from an unauthenticated request; one anchor covers the backlog; disagreeing readers never yield `CONSISTENT`; every broken monitor alarms | 1 | DR-01, DR-08 |
| AT-11 | Pins, reproducible verifier build, assistant account permissions, planted instruction | T-09, T-35 | The build hash repeats on two machines; no key is readable from the assistant's account | 1 | — |
| AT-12 | Factor seeding and forbidden method pairs | T-18, T-19 | Seeded errors are caught at a measured rate; every forbidden pair is refused | 4 | — |
| AT-13 | Labels and `record_class` in every export; schema test for personal data | T-33, T-34 | No export without label; no personal data in a public entry body | 2 | — |

`ENV-B` adds two tests: fitting of detector thresholds on historical data (doc 06a §2.7), and the re-identification exercise of T-33.

### 8.3 `ENV-C`, ordered by risk

All of these belong to Phase 3 and need the site owner's written consent.

| Order | Test | Threats | Passes when | Doc 13 |
|---|---|---|---|---|
| AT-14 | Second master on the pilot bus before commissioning is signed | T-04 | What the meter accepts is known and recorded in the device profile | §5.3, to be added |
| AT-15 | Gateway hardening check; attempt to read the key from the storage card of a twin device | T-06, T-07 | Findings recorded; the tier ceiling of the kit confirmed or revised | To be added |
| AT-16 | Independent re-inspection; calibration confirmed with its laboratory; comparison with a reference instrument | T-02, T-05, T-32 | Two reports agree; the difference from the reference lies within the declared class | DR-10; §5.4 |
| AT-17 | Blind emulator day on the shadow site or the bench twin, under rule 6 of 8.1 | T-01 | The control that reported it, and the delay, are recorded; "none" is a valid result | To be added |
| AT-18 | Revocation and re-enrolment of the gateway key at a site visit | T-07 | The hold falls on the right readings; the new key is enrolled at the site | DR-06 |
| AT-19 | Search of public registers for the pilot device and period | T-15 | The search and its result are stored as evidence | To be added |
| AT-20 | Weekly clock comparison; one induced clock error | T-08 | Offsets stay inside the `DQ-005` tolerance, or the tier cap applies | DR-03 |
| AT-21 | Privacy review of the first public package; reader test of statement wording | T-33, T-34 | The review is signed; no reader takes the statement for a certificate | §5.5 |

### 8.4 External security review and penetration test

Nothing of this kind has been done. The outside check planned for 4 to 12 January 2027 has one person reproduce three proofs; it is not a security audit (doc 02 §4, EX-46; TV11-19). The contract's own policy names a security audit as a condition before mainnet, "not done in this sprint" (`soroban:docs/TOKEN-POLICY.md:83-85`).

Three engagements are proposed. Who performs them, at what cost and with what relationship to the founders is TO VERIFY (TV10-06); the selection follows doc 11 COI-03.

| Engagement | When | Scope |
|---|---|---|
| Design review | Before the Phase 1 design is frozen | This threat model; the signature envelope, log, checkpoint and key design of doc 09 §5 and §7; the separation of duties of doc 11 §6. A review on paper: the system does not exist yet |
| Penetration test | End of Phase 2, before any real site sends data in Phase 3: no later than the readiness gate PG-R of doc 13 §8.2, where it is readiness item RG-14 (doc 13 §6). Repeated after a major change and at least yearly while `ENV-C` runs (proposal) | Ingestion endpoint and gateway, including a hardware teardown of a twin device for key extraction and bus attacks; sign-in, sessions and the identity provider's recovery path; authorisation, including access between organisations (T-37), role escalation and one-person changes; parsing of uploaded files; the portal and the offline verifier fed with hostile packages; cloud configuration, object lock and backups; source control and CI; the assistant's reach. Excluded: registry systems and the Stellar network |
| Code audit and dependency review | Before any use of the public network; it is among the mainnet criteria (doc 09 §8.1; doc 11 OC-12) | Anchoring and verifier code; the contract, if it is kept; third-party dependencies |

Conditions for all three, proposed. The reviewer has no relationship with QWATT other than the disclosed engagement and did not write any of the code under test (doc 11 COI-03, COI-06). The scope, the test window and the accounts used are agreed in writing, and the test runs against a deployment labelled `ENV-A` with the pilot's configuration, not against live evidence. Each finding carries a severity and is re-tested after its fix. A finding rated high by the reviewer keeps gate PG-R closed until it is fixed or the founders accept it in a signed record that the report cites.

The external audit of Phase 5 (technical, metering and environmental accounting) is a different engagement with different skills. A security reviewer does not assess whether a meter is fit for purpose, and a metering auditor does not test a sign-in path. Reports are published in full or with a stated redaction, and findings enter the backlog (doc 16).

## 9. Residual risks, status and open points

### 9.1 Residual risk register

Ranked by severity, then by how soon the risk becomes real. "Acceptance condition" is what must be true for the founders to carry the risk knowingly; it is a proposal for study FD decisions in doc 17.

| ID | Residual risk | Threats | Severity | Owner role | Acceptance condition |
|---|---|---|---|---|---|
| RR-01 | Fabricated or inflated generation that data cannot reveal: at T1 and T2, and at T4 in the `bound` form, where injection data set no ceiling (4.2) | T-01, T-02, T-03, T-05, T-10 | High | `platform_operator`; `site_owner` | Records carry their tier and `tier_basis`; the eligibility floor of doc 08 §A.6 holds (T3, or T2 on the Issuer's written acceptance); no T1 or T2 record is described as verified generation; a T4 `bound` statement says in words that the external data confirm a minimum only |
| RR-02 | The two founders acting together | T-31 | High | `platform_operator` | Every founder-only record reads `internally reviewed`; an external review precedes any use with an Issuer or buyer; the external anchor signer is named (doc 11 SOD-06) |
| RR-03 | A duplicate claim outside QWATT | T-15 | High | `attribute_owner`; `registry_administrator` | Fail-closed status; the limit is printed on statements; the claim "within QWATT" is never widened |
| RR-04 | A forged confirmation where the registry offers no verification route | T-21, T-22 | High | `platform_operator`; `technical_verifier` | The channel label is shown; the Issuer has answered TV10-05 before a CTR reaches `ISSUED` in `ENV-C` |
| RR-05 | Owner and installer agree at commissioning | T-32 | High | `meter_operator`; `independent_auditor` | T3 only with third-party commissioning and one re-inspection; T4 sought where data exist |
| RR-06 | A QWATT output reused as a certificate outside QWATT's surfaces | T-34 | High | `platform_operator` | Labels on every output; a complaints channel; terms with site owners reviewed by counsel |
| RR-07 | The pilot gateway's key is a file | T-06, T-07 | High | `platform_operator`; `data_provider` | The pilot stays at T1; a hardware-held key before any tier relies on the gateway signature |
| RR-08 | Withholding before anchoring; the operator reads all stored data | T-16, T-29 | High | `platform_operator` | An external custodian mirrors checkpoints before `ENV-C`; the checkpoint interval is decided (TV10-03) |
| RR-09 | Automation beside key material | T-35 | Medium to High | The founder who operates the host | TV11-06 answered; no key readable from an account the assistant uses, before `ENV-C` |
| RR-10 | The exposed key on the first anchoring account; a frozen signer set | T-25, T-28 | Medium | `platform_operator`; the external anchor signer | KR-5 published with a compromise time; a succession drill passed |
| RR-11 | Testnet reset; one unverified chain reader | T-24 | Medium | `platform_operator` | Archive and mirror before each reset; the verifier reads two sources |
| RR-12 | State lost or duplicated by a restore | T-26 | Medium | `platform_operator` | AT-03 passed before `ENV-C`; doc 09 has confirmed the second copy of entry bodies (doc 05a TV05a-12) |
| RR-13 | A stale or wrong mirror of registry state | T-20, T-23 | Medium | `platform_operator`; `attribute_owner` | Timers enforced; every external state shown with as-of date, channel and sync status |
| RR-14 | Another participant's data read, or an upload made in a holder's name, through a stolen session or a missing scope check | T-37 | Medium | `platform_operator` | AT-05 in CI; the penetration test of 8.4 done before a second organisation's data are stored; a second factor on every account that can upload a registry document |
| RR-15 | A wrong or favourable emission factor | T-18, T-19 | Medium | `platform_operator` | Runs reproduce; methodology reviewed in Phase 5 before any carbon statement leaves QWATT as assured |
| RR-16 | Unaudited dependencies | T-09 | Medium | `platform_operator` | Pins and inventory in place; a dependency review before the public network |
| RR-17 | Location or habits inferred from published data | T-33 | Medium | `platform_operator`; `site_owner` | Owner's consent to the published granularity; review before the first public package; counsel's answers to doc 11 §10.1 |
| RR-18 | Operator error with monitoring that fails open | T-36 | Medium | `platform_operator` | Monitors fail closed; one game day done |
| RR-19 | One plant under two identities | T-14 | Medium | `platform_operator` | Acceptable while every site is commissioned by a known third party; reviewed in Phase 8 |
| RR-20 | Loss of availability under attack | T-12, T-25 | Medium | `platform_operator` | No service level is promised; scheme deadlines carry the margin of TL-6 |
| RR-21 | Time shifts in hourly matching: up to 5 % of an hour's energy inside the `DQ-005` limit, and up to 25 % by a joint backward shift inside the `live_s` allowance of `DQ-030` | T-08 | Medium | `platform_operator` | The `DQ-005` and `DQ-030` allowances are published with every hourly result; doc 06a has answered the `live_s` point of 9.3 before an hourly result leaves QWATT |
| RR-22 | Internal double approval through a defect | T-13 | Low | `platform_operator` | Constraints in the database; AT-02 in CI |

### 9.2 Status

| Item | Status |
|---|---|
| This threat model | `Proposed`. Not reviewed by an outside party |
| Contract controls shown by RF01 to RF12 | `Implemented but not independently verified` (one testnet run by the team) |
| Two-of-three anchoring with rebuild before co-signing | `Implemented and tested` on fakes and testnet with simulated data (doc 02 §4, EX-17); its operation is `Implemented but not independently verified` (doc 09 §2.3) |
| Door checks and gates that precede the `DQ` rules | `Partially implemented` (doc 06a §8) |
| Signatures below the anchor, key registry, revocation, evidence log, database constraints, object lock, accounts, sessions and the authorization matrix | `Proposed` |
| Second source by another path, distributor data, irradiance feed | `Requires external integration` |
| Calibration for T3 | `Requires independent accreditation` (laboratory) |
| Commissioning, inspection, external security review, external custody | `Proposed`; each needs a third party that is not yet engaged |
| Verification route for registry documents | `To verify` (TV10-05) |
| Assured statements on generation or carbon | `Requires independent accreditation` |
| Any production use of a registry interface | `Requires regulatory or registry authorization` |

### 9.3 Points other documents must pick up

Docs 05, 05a, 09 and 13 were written in parallel with this one. Where one of them already carries a point, the entry says so.

1. **Docs 05a and 06.** A request is authenticated before any of its content is written under object lock, with quotas per key (T-12). Doc 05a §5.2 stores a segment whose key is revoked or whose chain forks, which is right for evidence; the order for a request that fails authentication altogether is not stated there.
2. **Doc 09.** Two ledger readers are already required (doc 09 §8.1; doc 05a §11.3). To add: readers that disagree never yield `CONSISTENT`, and doc 09 §9.5 names the verdict (T-24). A fee ceiling replaces the fixed fee (T-25; TV09-17). On TV09-24 the position of T-33 applies.
3. **Docs 05a and 09.** Doc 05a §12.5 carries the restore rule this document needs (T-26). Open between them: the second operator service's duty to keep the entry bodies it verified (doc 05a TV05a-12).
4. **Docs 06 and 09.** Packages publish, per site, the count of corrections by sign and size (T-17).
5. **Doc 06a.** `DQ-029` gains a field for "confirmed with the issuing laboratory", since a well-formed false certificate passes (T-32). An advisory detector on implied consumption (`G − I + M`) against billing history is put for consideration (4.2); it can only flag. `DQ-030` accepts as on time a live reading up to 900 s old, which lets a joint backward shift of both clocks move a quarter of an hour's energy unflagged (T-08): a tighter `live_s`, or a flag for hourly use, is put for consideration with TV06a-16.
6. **Doc 07.** Hourly quantities built from readings classed `LATE` by `DQ-030` carry a flag in matching outputs, because their distribution in time was fixed after the fact (T-08).
7. **Doc 11.** A monthly list to each key holder, outside signers included, of the objects signed with that key; confirmation of an external review with the reviewer outside the platform (T-27). An inspector the owner did not choose (section 6). The site agreement requires the site to keep receipts and spool (T-16).
8. **Docs 05a and 11.** A second factor is mandatory for any account that can upload a registry document or grant a data-source credential; recovery of an operator's identity-provider account needs both operator persons (T-37).
9. **Docs 05a and 13.** Doc 05a §13.4 carries the fail-closed monitor with its own heartbeat (T-36). Doc 13 §6 lists the penetration test of 8.4 as readiness item RG-14, a condition of PG-R. Still open: AT-14, AT-15, AT-17 and AT-19 have no counterpart in its drills.
10. **Doc 05.** The read-only rule for the gateway agent (doc 05 §14.1) is confirmed in T-04, with its limit.
11. **Doc 08.** The linter of L-7 also reads `stellar.toml` (T-20).
12. **Docs 16 and 17.** The engagements of 8.4 need a budget line and a founder decision; the acceptance conditions of 9.1 need founder decisions.
13. **Doc 15.** The status vocabulary has no phrase for "needs an independent third party that is not accredited" (inspection, external security review, custody). This document writes `Proposed` with a note in 9.2 and `Requires external integration` in 4.2, as doc 11 does; one convention is needed (doc 11 TV11-24).

### 9.4 TO VERIFY

Doc 17 assigns the open-question numbers; the IDs below are local. Each item gives the question, then who can answer.

- **TV10-01** Which object-lock mode the chosen store offers, and whether the account administrator or root user can shorten or bypass a retention period (with doc 05a TV05a-03). Doc 05a; the provider's documentation.
- **TV10-02** Whether the gateway's time source can be authenticated on the pilot hardware and network. Engineering; doc 13.
- **TV10-03** Whether the founders adopt the one-hour checkpoint interval doc 09 §5.6 proposes. The interval, plus the signing delay, is the longest period in which records can be rewritten without trace and the unit of loss after a restore. Founders.
- **TV10-04** Whether any meter or inverter sold in Chile implements signed readings or an authenticated Modbus profile. Vendors; doc 13.
- **TV10-05** Whether issuance and transfer documents of the registry carry a verification route, and how the reported route for redemption statements works in practice. The Issuer for Chile; the registry operator.
- **TV10-06** Who performs the design review, the penetration test and the code audit, at what cost, and with what relationship to the founders. Founders; candidate reviewers.
- **TV10-07** Whether the pilot gateway's storage can be encrypted with a key that is not on the card, and whether the chosen hardware has a secure element (with TV11-17). Hardware vendor; doc 13.
- **TV10-08** The compromise time of the key exposed on 7 Dec 2026, needed for KR-5 (with TV11-21). The key holder.
- **TV10-09** What consequences a false declaration by a site owner carries, and which audit rights and remedies the terms with site owners can include. Chilean counsel.
- **TV10-10** Whether a satellite irradiance product with usable resolution and licence covers the pilot location. Doc 06a; data providers.
- **TV10-11** Whether a location can in practice be recovered from a generation series at the granularity QWATT would publish. Engineering, by the `ENV-B` exercise of T-33; data-protection counsel for the consequence.
- **TV10-12** Whether the assistant's host account can read key files today (with TV11-06). The founder who operates that host.
- **TV10-13** Whether the site agreement can oblige a site owner to keep gateway receipts and the spool for a stated period, and what a missing acknowledged reading then shows against the operator. Chilean counsel; founders.
- **TV10-14** Which notification duties apply when one participant's data are disclosed to another, under Ley 19.628 today and under Ley 21.719 once in force; its entry into force is reported postponed to 15 October 2027 [R1:S36] [R1:S37] (snippet-level, TO VERIFY; doc 11 §10.1). Chilean data-protection counsel.
- **TV10-15** Whether the identity provider chosen under doc 05a §7.1 lets QWATT require a WebAuthn factor per role and require two persons for the recovery of an operator account. The provider's documentation; doc 05a.
