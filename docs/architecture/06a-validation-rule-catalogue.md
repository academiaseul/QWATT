# 06a · Validation Rule Catalogue

| | |
|---|---|
| Document type | Proposed design, Version 1 |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Reviewed in doc 14 and revised in doc 15. Where they differ, doc 15 prevails. |
| Version 2 disposition | Engine design and the cards of fourteen rules are normative (doc 15 §5.4). The other eighteen rules and five detectors are deferred behind EG-6. Thresholds are defaults until fitted. See doc 15. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

## Contents

| Section | Title |
|---|---|
| 1 | [Purpose and scope](#1-purpose-and-scope) |
| 2 | [Rule engine design](#2-rule-engine-design) |
| 3 | [Rule template](#3-rule-template) |
| 4 | [Rules DQ-001 to DQ-013](#4-rules-dq-001-to-dq-013) |
| 5 | [Rules DQ-014 to DQ-025](#5-rules-dq-014-to-dq-025) |
| 6 | [Additional deterministic rules DQ-026 to DQ-032](#6-additional-deterministic-rules-dq-026-to-dq-032) |
| 7 | [Statistical anomaly detectors SA-001 to SA-005](#7-statistical-anomaly-detectors-sa-001-to-sa-005) |
| 8 | [Coverage matrix](#8-coverage-matrix) |
| 9 | [What validation cannot detect](#9-what-validation-cannot-detect) |
| 10 | [TO VERIFY list](#10-to-verify-list) |
| 11 | [Points for other documents](#11-points-for-other-documents) |

Rules and detectors. `DQ-001` to `DQ-032` are deterministic rules; `SA-001` to `SA-005` are statistical anomaly detectors.

| Rule ID | Title | Section |
|---|---|---|
| `DQ-001` | Missing intervals | [4.1](#41-dq-001-missing-intervals) |
| `DQ-002` | Duplicate readings | [4.2](#42-dq-002-duplicate-readings) |
| `DQ-003` | Out-of-order readings | [4.3](#43-dq-003-out-of-order-readings) |
| `DQ-004` | Incorrect units | [4.4](#44-dq-004-incorrect-units) |
| `DQ-005` | Clock drift | [4.5](#45-dq-005-clock-drift) |
| `DQ-006` | Time zone errors | [4.6](#46-dq-006-time-zone-errors) |
| `DQ-007` | Daylight saving transitions | [4.7](#47-dq-007-daylight-saving-transitions) |
| `DQ-008` | Impossible power levels | [4.8](#48-dq-008-impossible-power-levels) |
| `DQ-009` | Negative generation | [4.9](#49-dq-009-negative-generation) |
| `DQ-010` | Solar generation at night | [4.10](#410-dq-010-solar-generation-at-night) |
| `DQ-011` | Meter resets | [4.11](#411-dq-011-meter-resets) |
| `DQ-012` | Counter rollover | [4.12](#412-dq-012-counter-rollover) |
| `DQ-013` | Stuck readings | [4.13](#413-dq-013-stuck-readings) |
| `DQ-014` | Sudden unexplained changes | [5.1](#51-dq-014-sudden-unexplained-changes) |
| `DQ-015` | Meter and inverter disagreement | [5.2](#52-dq-015-meter-and-inverter-disagreement) |
| `DQ-016` | Energy and power inconsistency | [5.3](#53-dq-016-energy-and-power-inconsistency) |
| `DQ-017` | Capacity violations | [5.4](#54-dq-017-capacity-violations) |
| `DQ-018` | Sensor manipulation | [5.5](#55-dq-018-sensor-manipulation) |
| `DQ-019` | Replayed data | [5.6](#56-dq-019-replayed-data) |
| `DQ-020` | Unauthorized device substitution | [5.7](#57-dq-020-unauthorized-device-substitution) |
| `DQ-021` | Firmware changes | [5.8](#58-dq-021-firmware-changes) |
| `DQ-022` | Estimated readings | [5.9](#59-dq-022-estimated-readings) |
| `DQ-023` | Retroactive corrections | [5.10](#510-dq-023-retroactive-corrections) |
| `DQ-024` | Battery-related double counting | [5.11](#511-dq-024-battery-related-double-counting) |
| `DQ-025` | Grid electricity classified as renewable generation | [5.12](#512-dq-025-grid-electricity-classified-as-renewable-generation) |
| `DQ-026` | Schema or canonical-form violation | [6.1](#61-dq-026-schema-or-canonical-form-violation) |
| `DQ-027` | Signature or authentication failure | [6.2](#62-dq-027-signature-or-authentication-failure) |
| `DQ-028` | Interval misalignment or partial coverage | [6.3](#63-dq-028-interval-misalignment-or-partial-coverage) |
| `DQ-029` | Expired or missing calibration reference | [6.4](#64-dq-029-expired-or-missing-calibration-reference) |
| `DQ-030` | Delivery lag and late data | [6.5](#65-dq-030-delivery-lag-and-late-data) |
| `DQ-031` | Quantity above the method its tier permits | [6.6](#66-dq-031-quantity-above-the-method-its-tier-permits) |
| `DQ-032` | Measurement-point configuration change | [6.7](#67-dq-032-measurement-point-configuration-change) |
| `SA-001` | Irradiance envelope and performance-ratio band | [7.2](#72-sa-001-irradiance-envelope-and-performance-ratio-band) |
| `SA-002` | Drift of the meter-to-second-source ratio | [7.3](#73-sa-002-drift-of-the-meter-to-second-source-ratio) |
| `SA-003` | Day-shape correlation against irradiance | [7.4](#74-sa-003-day-shape-correlation-against-irradiance) |
| `SA-004` | Implausibly smooth or noise-free data | [7.5](#75-sa-004-implausibly-smooth-or-noise-free-data) |
| `SA-005` | Deviation from peers or from the site's own history | [7.6](#76-sa-005-deviation-from-peers-or-from-the-sites-own-history) |

## 1. Purpose and scope

This document specifies Layer 3: the rule engine that decides whether an interval of doc 06 becomes `VALIDATED`, `QUARANTINED` or `REJECTED`, and its rules. Section 2 holds the engine design and section 3 the rule template and notation. Sections 4 and 5 hold the rules for the twenty-five topics of the brief, `DQ-001` to `DQ-025`; section 6 the additional deterministic rules `DQ-026` to `DQ-032`; section 7 the statistical detectors `SA-001` to `SA-005`. Section 8 is the coverage matrix, section 9 the limits of validation, section 10 the TO VERIFY list and section 11 the points this document raises for other documents.

Four kinds of statement are kept apart:

- **Today**: repository content, cited `QWATT:path:line`.
- **Research**: external facts, cited `[R<n>:<ID>]` with the retrieval status at first use. Publishers' sites (IEC, ISO, CNE, SEC, Coordinador) could not be opened during the research. A fact seen only as a search snippet carries "(snippet-level, TO VERIFY)"; "fetched" means the text was read, in several cases from a third party's copy and not from the publisher. No clause number or limit value of a standard is asserted from a snippet.
- **Study experiment** and **study computation**: behaviour observed by running unmodified repository code in a scratch directory (doc 02 §1), and numbers computed for this study from repository files or from the tz database of the study environment. Neither is a registered source, and the scripts are not preserved.
- **Proposed**: everything else, written with "will" or "must". Rule cards, pseudocode and JSON specify the proposal; they do not describe software.

Limits of this layer:

- A rule tests consistency with the declared site, the declared device and physics. Passing every rule does not show that an interval is correct, or where its energy came from (section 9).
- No rule has run on data from a physical meter read by QWATT (`QWATT:ingest/README.md:115-116`).
- Every threshold is a provisional default. None is validated.

Today gates G0 to G3 are `Implemented and tested` on simulator input, declared files and one public historical dataset. Of the twenty-five topics, doc 02 §10.2 finds seven covered, six partial and twelve absent; of the thirteen topics of section 4, four covered, four partial and five absent (section 8).

## 2. Rule engine design

### 2.1 Inputs

The engine will be a pure function: `decisions = evaluate(rule_set, parameter_set, inputs)`. It will read no clock, no network and no random source; `received_at` is an input field, never the time of evaluation. All comparisons will be on integers (ADR-005). The one transcendental computation, solar elevation, will be quantised and guarded (`DQ-010`).

|Input|Defined in|Used by|
|---|---|---|
|Reading `ACCEPTED`, with ingestion flags (`key_conflict`, `value_conflict`, sequence gap or regression). `register_mwh` is a digit string in the reading (doc 06, RS-05); the engine reads it as an integer|doc 06 §4.4, §4.9|reading-level rules|
|Interval `NORMALIZED`, with `energy_method`, `boundary_readings`, `events`, `flags`|doc 06 §5.4|interval rules|
|Context: earlier readings and intervals of the channel; the paired source's intervals for the same slots|evidence store|order, register, run-length and cross-source rules|
|Site configuration: coordinates, IANA zone, DC nameplate, inverter AC rating, export limit, storage topology, slot length|site registry|physical bounds|
|Device profile: unit, scale, register step and modulus, signedness, time convention, measuring range, sentinel values|device registry; hash in `source.profile`|unit, register and time rules|
|Device events (`qwatt.device_event`: identity, firmware and parameter read-backs, status words, tamper inputs, clock sets, commissioning, seal changes, replacement) and registry records (outage, curtailment, work orders)|doc 06 §3.8|applicability; evidence; `DQ-018`, `DQ-020`, `DQ-021`, `DQ-032`|
|Reference data: tz database version; solar-position algorithm ID with its stated accuracy and test vectors (4.10); irradiance and clear-sky values as stored integers (7.2)|rule set; raw evidence|`DQ-006`, `DQ-007`, `DQ-010`, `SA-001`, `SA-003`|

Every input will be content-addressed. A rule may use the decision record of an earlier stage as an input; it is then listed like any other input. Nothing else couples rules.

### 2.2 Evaluation order

|Stage|Question|Rules of section 4|Rules of sections 5 to 7, placed by subject|
|---|---|---|---|
|1 Schema and authentication|Is this a well-formed record from a bound, authenticated sender with a registered device and configuration?|`DQ-007` for source rows in local time|`DQ-026`, `DQ-027` (RS-01 to RS-15 of doc 06 §4.7); `DQ-020`, `DQ-021`, `DQ-022`, `DQ-029`, `DQ-032`|
|2 Time|Is each value attached to the right instant and slot?|`DQ-001`, `DQ-002`, `DQ-003`, `DQ-005`, `DQ-006`, `DQ-007`|`DQ-019`, `DQ-023`, `DQ-028`, `DQ-030`|
|3 Register arithmetic|Does the cumulative register behave as a counter?|`DQ-011`, `DQ-012`; register part of `DQ-013`|`DQ-031`; series part of `DQ-016`|
|4 Physical plausibility|Could this site have produced this quantity then?|`DQ-004`, `DQ-008`, `DQ-009`, `DQ-010`, `DQ-013`|`DQ-014`, `DQ-016`, `DQ-017`|
|5 Cross-source|Do independent sources agree?|factor part of `DQ-004`; twin part of `DQ-002`|`DQ-015`, `DQ-018`, `DQ-024`, `DQ-025`|
|6 Statistical|Does the data depart from the site's own history?|none|`SA-001` to `SA-005`|

The order is chosen so that each stage protects the next: a night test on a wrong timestamp, or a capacity test on a wrong unit, gives a wrong decision under a correct-looking reason code.

```mermaid
flowchart TD
    RCV["Reading RECEIVED"] --> ST1["Stage 1<br/>schema and authentication"]
    ST1 -->|"REJECT"| RRJ["Reading REJECTED_SCHEMA<br/>or REJECTED_AUTH"]
    ST1 -->|"pass"| ST2["Stage 2<br/>time"]
    ST2 --> ST3["Stage 3<br/>register arithmetic"]
    ST3 --> ST4["Stage 4<br/>physical plausibility"]
    ST4 --> ST5["Stage 5<br/>cross-source"]
    ST5 --> ST6["Stage 6<br/>statistical detectors"]
    ST6 --> CMB["Highest severity<br/>over all decisions"]
    CMB -->|"REJECT"| REJ["Interval REJECTED"]
    CMB -->|"QUARANTINE"| QUA["Interval QUARANTINED"]
    CMB -->|"INFO or WARN only"| VAL["Interval VALIDATED"]
    QUA -->|"evidence, I-5"| VAL
    QUA -->|"I-6"| REJ
```

1. Within a stage every rule will run. Rules do not modify data, so their order inside a stage does not matter.
2. A `REJECT` will stop later stages for that subject. Later rules record `SKIPPED` with `skipped.upstream`, as today after a non-finite field (`QWATT:assets/qwatt-gates.js:115-121`).
3. A `QUARANTINE` will not stop evaluation, so that the reviewer sees every finding at once. Today every failing gate is reported (`QWATT:protocol/conformance/cases.json:164-169`).
4. Stage 1 and the reading-level rules will run at ingestion. Normalisation follows (doc 06 §5.4). Interval rules will run on `NORMALIZED` intervals, and rules with a day or night scope when that day or night closes. The rule run of transitions I-2 to I-4 is complete for an interval only then, which is the trigger doc 06 §5.3 gives for I-2.
5. Because a `QUARANTINE` does not stop evaluation, a later rule can meet an input that an earlier stage has put in doubt. A rule whose decision depends on the time or the scale of a value must not reject on it while a finding of stage 2 on that time (`DQ-003`, `DQ-005`, `DQ-006`, `DQ-007`, `DQ-030`), or a finding of `DQ-004` or `DQ-032` on that scale or configuration, is open for the same subject. Its result is recorded with the class it found, its severity is limited to `QUARANTINE`, and the decision record names the earlier decision in `depends_on`. This applies to `NIGHT` of `DQ-010`, `HARD` of `DQ-017` and `SAMPLE_HARD` of `DQ-008`. Without this rule a night test on a wrong timestamp would give a final `REJECT` under a correct-looking reason code, which is the failure the stage order is meant to prevent.

### 2.3 Severity

|Severity|Effect|
|---|---|
|`INFO`|Recorded|
|`WARN`|Recorded, counted, shown to the operator and flagged for lot review; may carry a tier cap|
|`QUARANTINE`|Interval becomes `QUARANTINED` (I-3): outside reconciliation and lots until released (I-5) or rejected (I-6)|
|`REJECT`|Reading becomes `REJECTED_SCHEMA` or `REJECTED_AUTH` at stage 1; interval becomes `REJECTED` (I-4). Final for that version; corrected data is a new version (doc 06 §5.2)|

Severities will combine as follows:

1. An interval takes the highest severity among its decisions, in the order `INFO`, `WARN`, `QUARANTINE`, `REJECT`. Every decision is stored.
2. `VALIDATED` means only that nothing quarantined or rejected. No outcome approves, and no rule lowers a severity set by another.
3. A reading-level finding applies to every interval that names the reading in `boundary_readings`. A channel-level finding (unit, zone, polarity) applies to every interval of the channel from the first affected reading until it is resolved.
4. A finding that arrives after an interval is `VALIDATED` cannot move it back: doc 06 §5.2 has no such edge. Where a rule card writes "quarantine from time t", or quarantine of a channel, a day or a window, it means transition I-3 for intervals not yet validated and the hold `LATE_FINDING` for the others (doc 06 §5.2). That hold blocks I-7 and L-1; for a slot in an approved lot it sets `CORRECTION_PENDING` on the lot, and doc 06 §5.8 applies. Where a card writes "hold on the day" or "hold on the period" for a failed comparison between sources (`DQ-015` `DAY_BAND`, `DQ-024`, `DQ-025`), the hold is `RECONCILIATION_FAILED` of doc 06 §5.2.
5. A finding on the second source does not quarantine the primary interval. It removes the second source from reconciliation for those slots, which doc 06 §5.5 treats as single-source.
6. Statistical detectors raise at most `QUARANTINE`. They never reject and never release.
7. A rule may be stricter from T2 upward (measurement evidence tiers T0 to T4; A0 to A4 in the repository). A rule may also set a tier cap: an interval's tier is the lower of its evidence tier (doc 06 §3.9) and every cap. A tier cap changes neither the interval's state nor its energy.
8. Not evaluated is not passed. Outcomes are `PASS`, `FIRED`, `SKIPPED`, `NOT_APPLICABLE` and `INSUFFICIENT_DATA`. `NOT_APPLICABLE` requires a profile that declares the input does not exist; where a tier requires the input, its absence is a finding. Today an absent `clock_skew_s` counts as zero and passes (`QWATT:assets/qwatt-gates.js:126`). `NOT_EVALUABLE` in `DQ-016` and `DQ-025` and `NO_SECOND_SOURCE` in `DQ-015` are result classes of those rules: the missing comparison is recorded as a finding at the severity the card states.
9. A release adds a resolution record. The original decisions stay.
10. The subject of a decision is a reading, an interval, a window of one channel (a day, a night, a number of days), a configuration version or a lot draft. The four severities keep their meaning on each subject. On a reading or an interval they are the transitions of the table above. On a window, `QUARANTINE` is applied to the intervals of the window as item 4 states. On a configuration version or a lot draft, `REJECT` means the object is refused: the version is not activated, or the draft is not proposed (L-2), and no interval changes state. Rule cards that write "refused" for a configuration or a lot draft mean this.

Two terms recur in the rule cards:

- **Automatic resolution** never moves a quarantined interval to `VALIDATED`. The service builds a superseding interval version from other accepted readings, typically one coarse interval between two trusted register readings (doc 06 §5.4, N-3), and that version is evaluated afresh. Time resolution is lost; energy is not.
- **Manual resolution** is I-5 or I-6: an operator proposal with the evidence the rule names, signed by a `technical_verifier` who is a different person and did not supply the data (doc 11 §4).

### 2.4 Rule-set versioning

- A rule set will be one canonical JSON object (ADR-013): rule definitions and versions, parameter names and types, provisional defaults, the reason-code registry, the tz database version and the solar-algorithm ID. It will be identified by a semantic version and by `SHA-256("QWATT/rule-set/v1" || 0x00 || canonical_bytes)`.
- Each site and device profile will have a signed parameter set with its own version and hash. A parameter carries `value`, `unit`, `kind` (`fact` or `tolerance`), `threshold_status` (`provisional` or `fitted`) and `basis` (the content ID of a document or dataset).
- Patch: no decision changes on the replay sets. Minor: a new or stricter rule. Major: any change that can turn a `QUARANTINE` or `REJECT` into a pass (doc 11 §9.1).
- Before release, the unit and adversarial tests of every rule card must exist as conformance vectors, as the 31 pinned cases do today, and the rule set must be replayed over `ENV-A` and `ENV-B` with a published diff of decisions. Doc 11 §9.1 sets the approval (two operator persons), the notice period (14 days) and the one exception: one person may tighten a rule in an emergency, co-signed within 72 hours.
- Reference algorithms are part of the rule set and are tested like rules. The solar-position algorithm will be named by ID together with its stated accuracy and with test vectors spread over a full year. The existing function does not qualify as it stands (4.10, field 5).
- Nothing will be retroactive. Stored decisions keep their versions. Re-evaluation creates new decision records, and doc 06 §5.8 applies where an approved lot is affected.
- Today three version numbers stand side by side: specification 1.0.0 (`QWATT:protocol/gates.spec.json:2`), engine 1.2.0 (`QWATT:assets/qwatt-gates.js:23`), reason registry 1.1.0 (`QWATT:protocol/reasons.json:2`). The interval names only the first. The rule set will bind all three.
- Today gate arithmetic is binary floating point with a relative tolerance (`QWATT:protocol/gates.spec.json:8`). Integer comparisons will let a second implementation be checked decision by decision.

### 2.5 Decision record

One record per rule and subject is proposed. The example is a pinned case of 4.10.

```json
{
  "schema": "qwatt.rule-decision",
  "schema_version": "<semver>",
  "rule_id": "DQ-010",
  "rule_version": "<semver>",
  "rule_set_version": "<semver>",
  "rule_set_hash": "sha256:<64 hex>",
  "param_set_hash": "sha256:<64 hex>",
  "subject": { "kind": "interval", "id": "sha256:<64 hex>" },
  "inputs": ["sha256:<64 hex>", "sha256:<64 hex>"],
  "inputs_hash": "sha256:<64 hex>",
  "outcome": "FIRED",
  "severity": "REJECT",
  "reason_code": "dq.010.night",
  "observed": { "energy_mwh": 8000, "el_max_mdeg": -41111 },
  "threshold": { "el_night_mdeg": -2000, "el_guard_mdeg": 100, "el_acc_mdeg": 50, "floor_mwh": 62 },
  "threshold_status": "provisional",
  "tier_cap": null,
  "depends_on": [],
  "evidence_refs": []
}
```

- `inputs` lists, in a fixed order, the content IDs of everything the rule read. `inputs_hash` is `SHA-256("QWATT/rule-inputs/v1" || 0x00 || canonical(inputs))`. Whoever holds the inputs can recompute the decision.
- `observed` and `threshold` hold the integers compared, so that a reviewer can check by hand. The quantised solar elevation is stored here because it is the one value that comes from floating-point arithmetic; a second implementation must reproduce it within the tolerance the rule set states, and then decides on the stored integer (4.10).
- `subject.kind` is `reading`, `interval`, `channel_window`, `configuration_version` or `lot_draft` (2.3, item 10). `depends_on` lists the earlier decisions that limit this one (2.2, item 5).
- The record has no time and no actor: the same inputs give the same record and content ID. Time, actor key and signature are in the evidence-log event that carries it (doc 06 §5.3, doc 09).
- A resolution record (`qwatt.rule-resolution`) names the decisions resolved, the outcome (`RELEASED`, `REJECTED`, `SUPERSEDED`), evidence IDs covering field 8 of the rule, the reason, and the key IDs of proposer and verifier.
- Reason codes are `dq.<rule number>.<class>` and `sa.<number>.<class>`, where the class is the capitalised name in the rule card, written in lower case. Where a card reports a schema constraint of doc 06 §4.7 in place of a class (`DQ-026`, `DQ-027`), the constraint identifier takes the place of the class. Codes are registered in the rule set. An emitted code that is not registered must fail the test suite, as today (`QWATT:protocol/reasons.json:3`).

### 2.6 Existing gates, validators and reason codes

The pairing of gates and legacy validators is declared in `QWATT:protocol/gates.spec.json:85-142`. The active engine runs G0 to G3 only; the legacy validators V1 to V7 work on an older record shape, outside the pipeline (doc 02 §4, §11). Existing codes will remain as aliases of the new ones (doc 06 §4.10). The coverage matrix of section 8 gives the reverse view, from topic to rule.

|Existing check|Where|Codes today|Proposed|Change|
|---|---|---|---|---|
|Door: schema, integers|`QWATT:batch/assemble.js:144-146`|`ingest.schema_invalid`, `ingest.not_integer`|`DQ-026`|Kept|
|Door: specification version|`QWATT:batch/assemble.js:147-148`|`ingest.spec_mismatch`|Engine precondition: the rule-set hash is known|Kept|
|Door: site and node|`QWATT:batch/assemble.js:149-150`|`ingest.site_mismatch`|`DQ-027` (RS-02)|Binding authenticated|
|Door: grid|`QWATT:batch/assemble.js:151-153`|`ingest.off_grid`|`DQ-026` (RS-09)|Kept|
|Door: repeated slot|`QWATT:batch/assemble.js:154-155`|`ingest.duplicate_interval`|`DQ-002`, `DQ-019`|Extended to readings|
|Door: order|`QWATT:batch/assemble.js:156-157`|`ingest.out_of_order`|`DQ-003`, `DQ-030`|Late data placed, not refused|
|Door: overlap|`QWATT:batch/assemble.js:158-160`|`ingest.overlap`|`DQ-028`|Kept|
|Door: raw payloads|`QWATT:batch/assemble.js:161-165`|`ingest.raw_missing`, `ingest.raw_mismatch`|`DQ-026` (RS-14)|Kept|
|G0 plausibility (V6)|`QWATT:assets/qwatt-gates.js:103-147`|`plausibility.nonfinite`, `.order`, `.dt_mismatch`, `.dt`, `.skew`, `.energy_power`|`DQ-026`; `DQ-009`; `DQ-028`; `DQ-005`, `DQ-030`; `DQ-016`|Split|
|G1 nameplate (V1)|`QWATT:assets/qwatt-gates.js:153-156`, `QWATT:mining-rig/validators.js:111-120`|`nameplate.over`|`DQ-017`; `DQ-008` for samples|Extended|
|G2 elevation (V2)|`QWATT:assets/qwatt-gates.js:159-171`, `QWATT:mining-rig/validators.js:123-140`|`elevation.night`, `.idle`, `.ok`|`DQ-010`|Extended; the solar-position function is replaced (4.10)|
|G3 agreement (V3)|`QWATT:assets/qwatt-gates.js:174-200`, `QWATT:mining-rig/validators.js:143-160`|`agreement.*`|`DQ-015`; RC-1 of doc 06 §5.5|Primary meter authoritative; the lower of two meters is no longer counted|
|G4 sun witness (V4)|`QWATT:mining-rig/validators.js:167-196`|None registered|`SA-001`, `SA-003`, `DQ-018`|Not in the pipeline today|
|G5 ramp and variance (V5)|`QWATT:mining-rig/validators.js:203-223`|None registered|`DQ-014`; `SA-004`; `DQ-013`|Not in the pipeline today|
|Chain and clock (V6)|`QWATT:mining-rig/validators.js:226-247`|None registered|`DQ-005`; `DQ-003`, `DQ-019`; hash chain in doc 09|Not in the pipeline today|
|G6 integrity (V7)|`QWATT:mining-rig/validators.js:250-260`|None registered|`DQ-001` (gaps); `DQ-018` (tamper flag)|Not in the pipeline today|

Fault injection so far. The live schedule plans eight faults over a seven-day run, four kinds twice each, and is published before the run (`QWATT:live/schedule.js:60-69`, `QWATT:live/schedule.js:22`), with the expected refusal written beside each kind (`QWATT:live/schedule.js:32-37`). Input: the repository's simulator. Status: `Implemented and tested` on simulator input only.

|Injected fault|Refused today by|Catalogue rule that would judge it|Remark|
|---|---|---|---|
|`shaded_sensor`: second meter reads 40 % low|`agreement.diverge`|`DQ-015`|Outcome becomes `QUARANTINE`|
|`disconnected_meter`: second meter silent|`agreement.diverge`, `agreement.missing_meter`|`DQ-015` (`NO_SECOND_SOURCE`); `DQ-001`|Outcome becomes `WARN` with tier cap T1: the primary is not at fault|
|`night_injection`: 80 W for 15 minutes at or near the solar minimum|`elevation.night`|`DQ-010`|Unchanged in outcome|
|`implausible_ramp`: 0 to 400 W within one sample on the 150 W fixture|`nameplate.over`|`DQ-008` (`SAMPLE_HARD`); `DQ-017`|No ramp rule refused it; the ramp gate is deferred (`QWATT:live/schedule.js:18-20`). `DQ-014` would not add to it under its provisional default (5.1)|

The four kinds touch meter disagreement, a silent second source, night generation and the capacity ceiling. No other topic of the brief has been injected in a live run: units, clock drift, time zone, daylight saving, resets, rollover, stuck values, replay, substitution, firmware, estimates, corrections, battery and grid paths among them. The adversarial tests of the rule cards are therefore specifications of tests to be written, not reports of tests run.

An alias keeps the code, not the outcome. Some of today's refusals become `QUARANTINE` under the catalogue: the pinned case `bench-over-nameplate` (22,000 mWh on the bench fixture, refused today as `nameplate.over`, `QWATT:protocol/conformance/cases.json:59`) lies below the hard bound of `DQ-017` and is `SOFT` there, a quarantine and not a rejection. The regression set built from the pinned cases (doc 06 §4.10) must therefore record the severity expected under the rule set for each case (section 11, item 9).

### 2.7 Thresholds: configuration and fitting

Parameters will be of two kinds.

- **Facts** describe the installation and the device: coordinates, zone, DC nameplate, inverter AC rating, export limit, storage topology, register step, modulus, scale, time convention. They come from a nameplate, datasheet, commissioning record or connection document, entered with its content ID. A fact is never changed to make data pass.
- **Tolerances** absorb measurement noise and model error. Each has a provisional default in the rule set and may be overridden per site or device profile.

Three rules of construction will apply:

1. Every relative tolerance has an absolute floor of at least one resolution or register step. A simulated week showed why: five dawn and dusk intervals of 0 to 11 mWh were refused by a purely relative 10 % test (`QWATT:live/README.md:51-54`).
2. A threshold derived from statistics does not make a rule statistical: the fitted number is frozen in the parameter set and compared deterministically.
3. A threshold is not tuned until refusals disappear, as the repository already holds (`QWATT:datasets/README.md:45-49`).

What the brief calls calibrating a threshold is called fitting here; "calibration" is kept for meters (doc 06 §3.9). The method on `ENV-B` will be:

1. Register each dataset with its hash, instruments, resolution, time base and known faults. Fault labels come from the publisher's documentation or maintenance logs. Seeded faults are kept apart from native ones.
2. Split by time: fit on the earlier part, report on the later part, which is fixed before it is examined.
3. Replay the data with the rule recording its statistic and deciding nothing. On intervals labelled normal, set the tolerance at a stated quantile plus a margin, bounded below by rule 1 (a floor from physics or from the declared accuracy of the instruments) and above by the physical fact, and freeze it in the parameter set with `threshold_status` `fitted`.
4. Report per rule and dataset: firings on normal data, seeded faults missed, quarantines per site-month.
5. Repeat on the first 30 days of a site in `ENV-C` and after any device, transformer or firmware change (doc 06 §5.5). Deterministic rules act on provisional defaults from the first day. A component fitted from the site's own data (the phase baseline of `DQ-006`) and every statistical detector only record until fitted (7.1).

Limits. Seeded faults come from the code base that also judges them, with the expected refusals written beside the injections (`QWATT:live/schedule.js:32-37`); that shows regression safety, not detection of faults nobody planned. The one public dataset in the repository is 1-minute power from an inverter's DC measurement and a separate AC meter at one site for one month (`QWATT:datasets/README.md:9-12`). It can fit only some rules of section 4:

|Rules|Fit possible on that dataset|Reason|
|---|---|---|
|`DQ-006`, `DQ-008`, `DQ-010`|Yes|Two instruments, documented coordinates and nameplate|
|`DQ-001`, `DQ-004`, `DQ-013`|Partly|22 missing minutes; two series for the factor test; runs of power values. No register, no raw frames|
|`DQ-009`|Only from the source files|The converter writes negatives as zero|
|`DQ-002`, `DQ-003`, `DQ-005`|No|No sequence numbers, no retransmissions, one timestamp per row|
|`DQ-007`|No|Fixed standard time|
|`DQ-011`, `DQ-012`|No|No cumulative register|

For the rules of sections 5 to 7 the same dataset, from a 270.7 kWp plant, has no cumulative register, device event, battery or grid-exchange channel. A rule that needs one waits for another dataset or for `ENV-C`.

`ENV-B` therefore needs at least one dataset with cumulative registers and one recorded in local civil time. TO VERIFY: which public datasets carry them, and under which licence (technical verifier; doc 13; TV06a-01).

### 2.8 Deterministic rules, statistical detectors and machine learning

||Deterministic rule|Statistical detector|
|---|---|---|
|Decision depends on|Named inputs of bounded scope and frozen parameters|A distribution estimated from the site's history or a peer group|
|Reproduced from|The inputs, by integer arithmetic|The inputs and the baseline window, pinned by content ID|
|Explains itself by|A reason code and the numbers compared|A score, the baseline and the features|
|Strongest outcome|`REJECT`|`QUARANTINE`|
|Can release or approve|No|No|
|Identifier|`DQ-…`|`SA-…`|

The thirteen rules of section 4 are deterministic. Two hold a component fitted from the site's own data, the solar-phase baseline of `DQ-006` and the run-length default of `DQ-013`; those components are limited to `QUARANTINE`. The rules of sections 5 and 6 are deterministic as well. The five detectors of section 7 are statistical, under the limits of 7.1.

Version 1 will use no machine learning (ADR-014):

1. No labelled data from a QWATT site exists. A model trained on simulator output learns the simulator's assumptions.
2. A reviewer must be able to recompute a decision from its record. A reason code and two integers allow that; model weights do not.
3. Agreement between implementations needs integer arithmetic. A learned model brings floating point, library versions and weights into the trust base.
4. A baseline that adapts can be trained by the party it watches: a slow ramp moves it. The same holds for statistical detectors, which is why they only quarantine and their baselines are frozen.
5. Most faults in the brief's list are defined by arithmetic and physics.
6. Change control for a model (training data, features, weights) is more than two people can run beside the rest (doc 11 §9.1).

A learned model would be justified only if all of the following hold:

- A labelled `ENV-B` set exists whose fault labels were not produced by QWATT code.
- On a later, held-out part of it the model shows a demonstrable advantage over the best deterministic rule plus simple statistical detector, for a named fault class, on a metric and margin fixed before the comparison (for example faults missed at an equal number of quarantines per site-month), with an interval estimate, at more than one site.
- Its decisions are reproducible: weights and feature definitions pinned by hash, inputs recorded.
- It stays limited to `QUARANTINE` and names the features behind each alert.
- The change passes doc 11 §9.1 as a major version and ADR-014 is revised in doc 18.

TO VERIFY: the metric and margin that count as demonstrable (founders with the technical verifier; doc 17; TV06a-14).

## 3. Rule template

Sections 4 to 7 are proposed design. Nothing in them runs today unless a rule's classification line says so. Field names, constraints RS-01 to RS-15, rules N-1 to N-8, checks RC-1 to RC-5 and transitions I-1 to I-7 are those of doc 06 (§4.4, §4.7, §5.3 to §5.5).

Each rule has a heading, a classification line and eleven numbered fields. The classification line gives the type (deterministic or statistical), the relation to a gate (G0 to G3), a legacy validator (V1 to V7, outside the pipeline: doc 02 §11) or "new", and the status class with its test input. Where a classification line writes "tested" without a test input, it means `Implemented and tested` on simulator input, pinned vectors and the public dataset of 2.7, with the limit 2.7 states for the live runs: one code base injected the faults, predicted the refusals and judged them (`QWATT:live/schedule.js:32-37`), which is evidence of determinism and not of detecting unplanned faults.

|#|Field|Content|
|---|---|---|
|1|Rule ID|`DQ-nnn` or `SA-nnn`|
|2|Description|The fault in physical terms; the boundary with neighbouring rules|
|3|Input requirements|Reading and interval fields, profile parameters, context|
|4|Detection logic|Pseudocode over those fields, integers only; each capitalised name is a result class|
|5|Threshold methodology|Derivation; provisional default; how it is fitted on `ENV-B`, and what `ENV-B` cannot fit|
|6|Severity|Per class; differences by tier|
|7|False-positive risk|Concrete legitimate causes|
|8|Required supporting evidence|What releases a quarantined interval or confirms the fault|
|9|Automatic or manual resolution|In the sense of 2.3|
|10|Unit test|Given, when, then, with numbers|
|11|Adversarial test|How a motivated party would evade the rule; what the test asserts, including the rule's limit|

Notation in sections 4 to 7:

- Times are Unix seconds. `slot_s` is the slot length of the grid (300 s or 900 s; doc 06 §5.4, N-1). `dt_s` is the length of an interval, a multiple of `slot_s` when the interval is coarse.
- `r` is a reading and `r.x` its field `x`. `E` is an interval's `energy_mwh`, `p` a sample's `power_mw`, `B` a reading's `register_mwh` read as an integer (the reading carries it as a digit string of at most 19 digits, doc 06 §4.4 and RS-05). `step_mwh` is the register step of the device profile (0 where energy is integrated from power).
- In `DQ-015`, `DQ-021`, `SA-002` and `SA-004` the pair `A` and `B` stands for the slot energies of the primary meter and the second source, as in RC-1 of doc 06 §5.5. Everywhere else `B` is a register reading. `d` is the deadband of `DQ-015`: the larger of the power deadband over the period and the sum of the two sources' register steps.
- `limit_mw` is the capacity limit of the measurement point as `DQ-017` defines it: the registered ratings multiplied by their allowance factors. `cap(s) = limit_mw × s / 3600` is the most energy the point can deliver in `s` seconds. `cap_mw` is the rated power registered for the point, without the allowance factor.
- `P.x` is parameter `x` of the rule in the site's signed parameter set (2.4; doc 06 §5.5; doc 11 §9.1).
- Arithmetic is on integers only: mWh, mW and seconds. Fractions and ratios are integers in parts per million (ppm). `/` is floor division. Inequalities are cross-multiplied before anything is divided; `3600 × E` and `p × dt_s` are both in mW·s. A bound written with a floor division (`cap(s)`, `d`, the night floor) is an integer defined by that division; tested with `>` or `≤` against an integer it gives the same result as the cross-multiplied form. A ratio written with `/` and then stored (`ratio_ppm`, `x_d`) is a recorded statistic, floor-divided once; no decision compares two such quotients where a cross-multiplied form exists. Products need integers wider than 53 bits, beyond the safe-integer range of the existing path (`QWATT:protocol/evidence.js:38`); today's gates compute in floating-point Wh (`QWATT:assets/qwatt-gates.js:149`).
- Fixtures are the repository's two profiles, both at latitude −33.45, longitude −70.65: "bench", 150 W DC nameplate, `limit_mw` 172,500, `cap(300)` 14,375 mWh (`QWATT:protocol/gates.spec.json:47-57`); and "rooftop", 4,400 W, `limit_mw` 5,060,000, `cap(300)` 421,666 mWh (`QWATT:protocol/gates.spec.json:65-75`). They are test fixtures, not sites.

## 4. Rules DQ-001 to DQ-013

Three time faults look alike in one reading and differ over time. `DQ-005` to `DQ-007` separate them by these signatures:

|Fault|Offset from reference time|Size|Begins|
|---|---|---|---|
|Clock drift (`DQ-005`)|Grows or shrinks slowly; returns to zero at each synchronisation|Seconds to minutes|Any time|
|Time zone error (`DQ-006`)|Constant|A multiple of 900 s; for `America/Santiago` 10,800 s or 14,400 s, or 3,600 s between the two|At commissioning or a configuration change|
|Daylight saving fault (`DQ-007`)|Steps once|3,600 s|At a transition instant of the tz database, or of an out-of-date rule|

### 4.1 DQ-001 Missing intervals

Deterministic. Relation: extends the builder's dropout rule (`QWATT:ingest/lib/normalize.js:146-150`) and the gap count of legacy V7 (`QWATT:mining-rig/validators.js:255-258`), which is outside the pipeline. Status: `Partially implemented` (nothing is booked for a sample gap; tested on simulator input and one public dataset. No slot is reported as missing today).

1. **Rule ID.** `DQ-001`.
2. **Description.** Reports grid slots for which no energy was recorded, and sequence gaps that were never filled. Missing data is not wrong data: the rule changes no quantity and quarantines nothing. It keeps a period total from being read as complete when it is not. Data that exist but are incomplete (partial sample coverage, an over-long coarse interval) belong to `DQ-028`.
3. **Input requirements.** The slot grid of the measurement point from commissioning; interval versions with `dt_s` and the flag `coarse`; open sequence gaps (doc 06 §4.9); declared outages; the settling window (doc 06 §4.3).
4. **Detection logic.**

    ```text
    after slot_end + P.settle_s:
    SLOT_MISSING   no interval version covers the slot
    COARSE         the covering interval has dt_s > slot_s      # N-3: one register difference over several slots
    SEQUENCE_GAP   a gap in the channel's sequence was never back-filled
    AVAILABILITY   missing_s × 10^6 > period_s × P.max_missing_ppm, over a moving 12 months
    ```

5. **Threshold methodology.** What a gap costs depends on the energy method. With `register_delta` the coarse interval carries the whole register difference: energy is kept, time resolution is lost. With `integrated_power` the energy of the gap is lost. `settle_s`: 259,200 (doc 06 §4.3, provisional). `max_missing_ppm`: 30,000, borrowed from a third-party summary that reports availability of 97 % or more over a moving 12 months for the meters of small distributed generators of up to 1.5 MW connected at medium voltage [R1:F20] (fetched, third party; the fact-check could not confirm the value or its article in the norm, and the same summary says low-voltage plants do not follow that chapter. TO VERIFY: does the norm say so, and for which plants? CNE; TV06a-07). It is a borrowed benchmark for reporting: not a requirement on a QWATT site and not a physical threshold. Fit: the gap-length distribution of `ENV-C` gateway logs. The public dataset lacks 22 of 43,200 minutes (`QWATT:datasets/README.md:10`).
6. **Severity.** `COARSE`: `INFO`. `SLOT_MISSING`, `SEQUENCE_GAP`, `AVAILABILITY`: `WARN`; `INFO` for a slot inside a declared outage. The same at every tier.
7. **False-positive risk.** An outage or maintenance that was not declared; a gateway offline while the meter kept counting, which back-fill resolves inside the settling window; a 15-minute source evaluated on a 5-minute grid.
8. **Required supporting evidence.** Nothing is quarantined. To explain a gap: the outage record, the gateway log, the spool segment chain. To recover it: the meter's own load profile, entered as new readings.
9. **Automatic or manual resolution.** Automatic: back-fill creates new interval versions and the finding closes. A missing slot is never filled by interpolation; an estimate is a declared reading at T1 (`DQ-022`).
10. **Unit test.** Given the rooftop fixture, `slot_s` 300 and register readings of 1,250,000 mWh at 15:00:00Z and 5,450,000 mWh at 16:10:00Z with none between; when the settling window closes; then one coarse interval of 4,200 s carries 4,200,000 mWh, `COARSE` is recorded and none of its 14 slots is `SLOT_MISSING`. With no reading after 15:00:00Z the 14 slots are `SLOT_MISSING` and carry no energy. With the window shortened to 30 days for the fixture, 1,320 s missing of 2,592,000 s passes `AVAILABILITY`: 1.32 × 10^9 is not above 2,592,000 × 30,000 = 7.776 × 10^10 (509 ppm).
11. **Adversarial test.** A party omits the readings of the slots that would fail another rule: the night slots in which other energy passed through the meter. The test asserts that the energy does not vanish with the readings: the register difference lands in one coarse interval across the night, which `DQ-010` quarantines (`NIGHT_SPAN`). With `integrated_power` the omitted slots carry no energy at all.

### 4.2 DQ-002 Duplicate readings

Deterministic. Relation: extends the door's slot-level refusal `ingest.duplicate_interval` (`QWATT:batch/assemble.js:154-155`). Status: `Partially implemented` (slot uniqueness is `Implemented and tested` on simulator input; the reading level is `Proposed`).

1. **Rule ID.** `DQ-002`.
2. **Description.** The same observation arrives more than once, two values claim one channel and instant, or one physical quantity is registered under two measurement points at once. An exact re-delivery is harmless. Data delivered again as if new (a reused sequence number, an earlier profile under new timestamps) belong to `DQ-019`.
3. **Input requirements.** Idempotency key and content hash (doc 06 §4.9); the flags `key_conflict` and `value_conflict`; `DUPLICATE` counts per channel; slot energies of every generation point of the site.
4. **Detection logic.**

    ```text
    EXACT           same key, same content: the reading is DUPLICATE
    KEY_CONFLICT    the reading carries the flag key_conflict            # also reported by DQ-019
    VALUE_CONFLICT  same channel and reading time, another value         # a declared revision is DQ-023
    RATE            duplicates × 10^6 > readings × P.dup_rate_ppm, per channel over 24 h
    TWIN_SERIES     points q, r of one site with the same code, over P.twin_slots consecutive slots with
                    E_q > floor (DQ-010) and E_q ≥ P.twin_steps × step_mwh:  abs(E_q − E_r) ≤ step_mwh in each
    ```

5. **Threshold methodology.** Exact duplicates need no threshold. `dup_rate_ppm`: 50,000 (provisional); at-least-once delivery produces some duplicates, and a higher rate points to a gateway fault. Fit: transport logs of `ENV-C`; `ENV-B` files hold no retransmissions. `twin_slots` 12 and `twin_steps` 100 (provisional) make one register step at most 1 % of the value compared. Fit: count how often two different real systems in `ENV-B` meet the condition; the expected count is zero.
6. **Severity.** `EXACT`: `INFO`. `RATE`: `WARN`. `KEY_CONFLICT`: `QUARANTINE` of every slot that uses the observation as a boundary or a value. `VALUE_CONFLICT` on an interval value or a power sample: `QUARANTINE` of the slot. `VALUE_CONFLICT` on a register: neither value bounds a slot; normalisation joins the nearest undisputed readings into one coarse interval, which keeps the total (doc 06 §4.9), and the finding is `WARN` on that interval. `TWIN_SERIES`: `QUARANTINE` of both points from the first matching slot. The same at every tier.
7. **False-positive risk.** Retries after a timeout; a vendor API that returns one sample under two timestamps; the repeated local hour at the end of daylight saving (`DQ-007` decides first); two inverters on identical strings read at coarse resolution.
8. **Required supporting evidence.** Both raw evidence objects. For a value conflict: the source's revision record, or a third reading of the register. For a twin: commissioning records and photographs showing two devices with two serial numbers.
9. **Automatic or manual resolution.** `EXACT`: automatic, nothing changes. Conflicts: an automatic coarse interval across the conflicting reading where both neighbours are trusted; otherwise manual. `TWIN_SERIES`: manual.
10. **Unit test.** Given a register reading with `device_ts` 2027-01-10T15:00:00Z and `register_mwh` 1,250,000; when the same bytes arrive again; then the second is `DUPLICATE` and no interval changes. When the same channel and time carry 1,251,000; then the reading is `ACCEPTED` with `value_conflict`, neither value bounds a slot, and one coarse interval from 14:55 to 15:05 carries the difference of the undisputed readings at its ends, with the finding at `WARN`. A vector from a study experiment: one repeated timestamp at 900 W among 100 W samples gave 9,444 mWh where 8,333 mWh was due; that slot must be quarantined.
11. **Adversarial test.** A party submits one meter's readings a second time under a new `dev_…` and `mp_…`, which changes every idempotency key. The test asserts `TWIN_SERIES` at the twelfth matching slot and quarantine of both points, also with one register step of noise added. With more noise the rule is silent; what remains is the commissioning record that binds each serial number to one device (doc 06 §3.8; `DQ-020`).

### 4.3 DQ-003 Out-of-order readings

Deterministic. Relation: replaces the door refusal `ingest.out_of_order` (`QWATT:batch/assemble.js:156-157`) and the builder's refusal of an out-of-order sample (`QWATT:ingest/lib/normalize.js:125`); legacy V6 compares sequence numbers (`QWATT:mining-rig/validators.js:235-238`) outside the pipeline. Status: `Partially implemented` (refusal of late data is `Implemented and tested` on simulator input; placement by time is `Proposed`).

1. **Rule ID.** `DQ-003`.
2. **Description.** Readings of one channel are numbered in an order that differs from their time order, or their time order contradicts the cumulative register. Arrival order alone is not a fault: late data is placed by its reading time (doc 06 §4.3), and its lag is classified by `DQ-030`.
3. **Input requirements.** Per channel: `sequence`, reading time `rt` (doc 06 §4.9), `register_mwh`, the sequence numbers held. The rule covers `energy_register` and `power_sample` readings; `energy_interval` readings carry their own bounds and may be read newest first.
4. **Detection logic.**

    ```text
    TIME_REGRESSION   readings i, j with seq_j > seq_i and rt_j < rt_i ;  back_s = rt_i − rt_j
    SEQ_REGRESSION    a sequence number below the last accepted one and not held     # held with another key: DQ-019
    REGISTER_ORDER    register readings a, b with rt_a < rt_b, B_b < B_a and seq_b < seq_a
    ```

    The register only counts upward, so it witnesses physical order. Where sequence order and register order agree and time order does not, the time is wrong and the energy is not.

5. **Threshold methodology.** Order has no tolerance, and nothing is fitted. `ENV-B` files are already sorted; `ENV-A` supplies shuffled and delayed replays.
6. **Severity.** `TIME_REGRESSION` with `back_s` below `slot_s` and no `REGISTER_ORDER`: `WARN`. Otherwise all three: `QUARANTINE` of the slots between the two reading times and of every slot that either reading bounds (2.3, item 3). The same at every tier.
7. **False-positive risk.** A gateway that lost its counter on restart, as the builder's counter does today (`QWATT:ingest/lib/normalize.js:68`); two gateways polling one device; a device clock set back (`DQ-005`, `DQ-007`).
8. **Required supporting evidence.** Gateway restart log; the spool segment chain, which shows the true order; the logged clock-set event.
9. **Automatic or manual resolution.** An automatic coarse interval between the nearest readings whose sequence, time and register orders agree; otherwise manual.
10. **Unit test.** Given sequence 101 at 15:00:00Z with 1,250,000 mWh, 102 at 15:05:00Z with 1,275,000 and 103 at 15:03:20Z with 1,290,000; then `TIME_REGRESSION` with `back_s` 100 and `REGISTER_ORDER`; slots 15:00 to 15:05 and 15:05 to 15:10 are `QUARANTINED`. The sequence 5, 5, 1, accepted today (study experiment), gives `SEQ_REUSE` under `DQ-019` and `SEQ_REGRESSION` here.
11. **Adversarial test.** Today the door refuses anything older than its watermark, and with `clock_skew_s` absent it accepted an interval dated 2031 (study experiment). One forged future record would then put every later honest record out of order. The test submits a reading dated four years ahead, then honest readings, and asserts that the forged one is quarantined (`FUTURE`, `DQ-030`), that no watermark moves, and that the honest readings are accepted and normalised.

### 4.4 DQ-004 Incorrect units

Deterministic. Relation: new; a kilowatt value sent in a watt field is accepted today (study experiment). Status: `Proposed`.

1. **Rule ID.** `DQ-004`.
2. **Description.** A value is scaled by a wrong factor: a decimal prefix (W for kW, Wh for kWh), a wrong register scale or scale factor, energy per interval taken for mean power, swapped register words, or a missing transformer ratio. The declared unit is checked at the door (RS-06, RS-07; `DQ-026`), and a register value off its step by `DQ-031`. This rule finds a scale error behind a correct-looking declaration.
3. **Input requirements.** Device profile: unit, scale, word order, transformer ratio; `limit_mw`; day totals `own` of the source and `ref` of its paired source, with the pair's agreement band (`DQ-015`).
4. **Detection logic.**

    ```text
    SCALE_HIGH   P.over_count or more slots of one local day exceed the capacity limit of DQ-017
    SCALE_LOW    in P.low_days days no slot reaches cap(dt_s) / 100
    agree(x, y)  := P.pair_min_ppm × y ≤ x × 10^6 ≤ P.pair_max_ppm × y
    FACTOR       for F in {10, 100, 1000, 10^6, 3600 / slot_s, 65,536, transformer ratio}:
                 not agree(own, ref), and agree(own × F, ref) or agree(own, ref × F)
    ```

5. **Threshold methodology.** The factor set comes from the encodings, not from data: decimal prefixes; 3,600/`slot_s` between energy per slot and mean power (12 at 300 s, 4 at 900 s; at 3,600 s kWh and mean kW are numerically equal and the signature does not exist); 65,536 for swapped 16-bit words of a 32-bit value whose high word is zero, the layout of both shipped maps (`QWATT:ingest/maps/pzem-017.json:14-15`, `QWATT:ingest/maps/epever-tracer.json:17-18`); the transformer ratio where one is installed. Open device models hold the scale in a separate scale-factor point beside each value [R5:F2] (fetched), so a misread scale factor is a power-of-ten error. The factor test adds no tolerance of its own: it reuses the pair's band, provisionally today's values (`QWATT:protocol/gates.spec.json:58`, `QWATT:protocol/gates.spec.json:76`). `over_count` 3 and `low_days` 30 are provisional. Fit on `ENV-B`: scale one of two real series by each factor, confirm detection, and confirm silence on the unscaled data.
6. **Severity.** `SCALE_LOW`: `WARN`. `SCALE_HIGH`, `FACTOR`: `QUARANTINE` of every interval of the channel from the first affected reading, because a unit fault belongs to the channel, not to a slot. The same at every tier.
7. **False-positive risk.** `FACTOR`: a paired source that measures a different point. `SCALE_HIGH`: a registered capacity that is out of date (`DQ-032`). `SCALE_LOW`: a site partly commissioned, curtailed or shaded for a month.
8. **Required supporting evidence.** The register map checked against the device on site (doc 06 §3.6); a photograph of the meter display with the raw frame of the same instant; the commissioning parameter read-back; a test with a known load.
9. **Automatic or manual resolution.** Manual only. Stored readings are never rescaled. A corrected device profile is a new signed version (`DQ-032`); the raw evidence is parsed again under it (RS-14) into new readings, and doc 06 §5.8 applies where a lot was approved.
10. **Unit test.** Given a pair at one point with band 950,000 to 1,050,000 ppm and day totals `own` 20,000 mWh and `ref` 19,600,000 mWh; then `agree(own, ref)` is false and `agree(own × 1000, ref)` is true (2.000 × 10^13 lies between 1.862 × 10^13 and 2.058 × 10^13): `FACTOR` with F = 1000, and the channel is quarantined.
11. **Adversarial test.** A party uploads a 15-minute file whose column is mean kW and declares it as kWh per interval, a fourfold gain. On the rooftop fixture every slot with true mean power up to 1,265 W stays under the capacity limit. The test asserts that the midday slots fail `DQ-017`, that `SCALE_HIGH` quarantines the channel's day at the third such slot, and that `FACTOR` with F = 4 fires where a paired source exists. Limit: a single-source site whose power never passes a quarter of its limit is not detected here; the performance-ratio band of `SA-001` remains.

### 4.5 DQ-005 Clock drift

Deterministic. Relation: extends the `clock_skew_s` test of G0 (`QWATT:assets/qwatt-gates.js:126-135`) and the clock check of legacy V6 (`QWATT:mining-rig/validators.js:227-230`). Status: `Partially implemented` (one optional number with a limit of 7,500 s, tested on simulator input).

1. **Rule ID.** `DQ-005`.
2. **Description.** The clock that timed a reading departs from reference time by a small, slowly changing amount, is not synchronised, or steps. The rule judges the device clock against the gateway clock. The distance between reading time and `received_at`, including readings from the future, belongs to `DQ-030`, whose `future_s` is set against this rule's allowance (TV06a-16).
3. **Input requirements.** `device_ts`, `observed_at`, `clock_status`; the gateway's time source, the time of its last synchronisation and its estimated offset from the spool segment header; the clock difference recorded at each session with a device that has its own clock; logged clock-set events (doc 06 §3.7, §3.8, §4.3).
4. **Detection logic.**

    ```text
    off = device_ts − observed_at                   # seconds; positive: device clock ahead
          defined only where device_ts is the device clock read in the same poll as the value
          (energy_register, power_sample). For energy_interval entries read later from a stored
          load profile, device_ts − observed_at is retrieval delay, not clock error: off is then
          the clock difference the session recorded as a device event
    UNSYNCHRONISED   clock_status ≠ synchronised
                     # the gateway reports synchronised only while its last successful synchronisation
                     # is no older than P.sync_age_max_s and its estimated offset is within P.drift_warn_s
    OFFSET_WARN      abs(off) > P.drift_warn_s
    OFFSET_MAX       abs(off) > P.drift_max_s
    RATE             reads i, j at least 86,400 s apart with no clock-set event between:
                     abs(off_j − off_i) × 10^6 > P.rate_max_ppm × (t_j − t_i)
    STEP             consecutive reads: abs(off_j − off_i) > P.step_tol_s with no clock-set event
    an off near a non-zero multiple of 900 s is not drift: DQ-006, DQ-007
    ```

5. **Threshold methodology.** A clock error of δ seconds moves at most δ/`slot_s` of a slot's energy into its neighbour, and leaves totals unchanged where energy is a register difference (doc 06 §3.7). The thresholds are therefore fractions of the slot. `drift_warn_s`: 60, the repository's phase-2 figure (`QWATT:protocol/gates.spec.json:62`). `drift_max_s`: 180, the deviation the third-party summary reports for meters with 15-minute integration [R1:F20] (TO VERIFY as in 4.1). Each is 20 % of the slot it was stated for. `rate_max_ppm` 100 and `step_tol_s` 5 are engineering assumptions without a source (TO VERIFY: what do the datasheets of the pilot meter and gateway clock state? founders; TV06a-15). `sync_age_max_s`: provisional 86,400, derived from that assumption: a free-running clock at 100 ppm moves at most 8.64 s in a day, well inside `drift_warn_s`. Doc 06 lists this value as still to be fitted (doc 06 §7, TV06-13). Offsets have a resolution of one second, so `RATE` is evaluated only over spans of a day or more. Today's 7,500 s is a liveness bound and passes a one-hour error (study experiment). `ENV-B` cannot fit these values: the public dataset has one timestamp per row. Fit: the gateway's offset log in the first 30 days of `ENV-C`.
6. **Severity.** `UNSYNCHRONISED`: `WARN` with tier cap T1 (doc 06 §3.9). `OFFSET_WARN`, `RATE`: `WARN`. `OFFSET_MAX`, `STEP`: `QUARANTINE` of the slots bounded by the affected readings. Where the device has no clock the offset tests are `NOT_APPLICABLE` and the reading time is the gateway's.
7. **False-positive risk.** A clock-set event that was not logged; a vendor API that stamps the query time, not the measurement time; a gateway whose own clock is wrong while the device is right.
8. **Required supporting evidence.** The gateway's time-source and offset logs; the clock-set event; register readings before and after the fault whose times are trusted.
9. **Automatic or manual resolution.** Automatic: one coarse interval between trusted readings replaces the affected slots, and the energy is kept. One open metering format likewise marks time and energy as unusable separately [R5:F1] (fetched). Manual release needs the offset log.
10. **Unit test.** Given `observed_at` 2027-01-10T15:00:00Z and `device_ts` 14:58:50Z; then `off` is −70: `OFFSET_WARN`. One day later `off` is −80: 10 × 10^6 > 100 × 86,400, `RATE`. At −181: `OFFSET_MAX`, and the slots bounded by that reading are quarantined.
11. **Adversarial test.** A party that controls device and gateway shifts both clocks by three hours, so that `off` stays 0 and battery discharge in the dark carries daylight timestamps. The test asserts the limit: this rule passes. It then asserts that `DQ-030` classifies live readings as `FUTURE` or `LATE_UNCHAINED`, and that `DQ-006` quarantines the days by solar phase.

### 4.6 DQ-006 Time zone errors

Deterministic; the solar-phase test compares with a baseline fitted at commissioning and only quarantines. Relation: new; `site.tz` is declared and never read (`QWATT:protocol/gates.spec.json:50`), and a bare CSV timestamp is read in the host's zone (`QWATT:ingest/adapters/csv.js:51-56`). Status: `Proposed`.

1. **Rule ID.** `DQ-006`.
2. **Description.** Timestamps are displaced by a constant number of quarter hours because local time was taken for UTC, a wrong zone or offset was applied, or the host's zone entered the parsing. A source time with no offset and no declared convention is refused at the door (RS-08, RS-11; `DQ-026`). This rule finds a declared convention that is wrong. `DQ-030` and `SA-003` hand whole-hour offsets to it.
3. **Input requirements.** The device's declared time convention (`utc`, `fixed_offset` or `iana_zone`); site coordinates; `off` of `DQ-005`; slot energies of a PV generation point by day; `phase_base_s` from commissioning.
4. **Detection logic.**

    ```text
    DEVICE_ZONE   q = the multiple of 900 nearest to off ;
                  q ≠ 0 and abs(off − q) ≤ P.zone_tol_s in P.n_reads consecutive reads
    SOLAR_PHASE   on = start of the day's first slot with E > floor (DQ-010) ;  end = end of its last
                  phase_s = (on + end) / 2 − solar_noon(site, day) − phase_base_s
                  m = median of phase_s over the last P.n_days days ;  abs(m) > P.phase_tol_s
                  reported with the multiple of 900 nearest to m
    ```

5. **Threshold methodology.** Zone errors are multiples of 900 s: in the tz database of the study environment all 418 zones have a current offset that is a multiple of 900 s (study computation). `zone_tol_s`: 180, equal to `whole_hour_s` of `DQ-030`; `n_reads` 12 (provisional). The solar test uses the edges of the day, not its energy centre. First look (study computation on the public dataset of 2.7; AC meter, 30 days): the midpoint between the first and the last generating slot had a five-day median within 278 s of the month's median, while the energy-weighted centre moved by up to 2,346 s with cloud. A shift of 3,600 s applied to the data moved the median by 3,600 s. Provisional `phase_tol_s` 1,800 and `n_days` 5. One site and one month are not a fit. `solar_noon` must come from the algorithm pinned under `DQ-010`. The first-look figures above used the existing function; recomputed with the reference formula of 4.10 (study computation) the five-day figure is of the same size, about 260 s. Over a year the choice matters: at the fixture coordinates the noon of the existing function departs from the reference by −595 s to +600 s (study computation, 4.10), so a baseline taken at commissioning could be off by up to about 1,200 s a few months later, two thirds of `phase_tol_s`, with no fault present. Fit on every `ENV-B` dataset with a documented time base. Where a site's own spread exceeds half the tolerance (east-west arrays, shading on one side) the test is `NOT_APPLICABLE` there, not loosened. The repository settled one zone question in this way by hand (`QWATT:batch/datasets/pvdaq.js:19-23`).
6. **Severity.** Both: `QUARANTINE` of the channel from the first affected day, and the hold of 2.3 for intervals validated before detection. The same at every tier.
7. **False-positive risk.** Wrong coordinates in the site configuration; a tracker or east-west array without a fitted baseline; days under snow or heavy overcast; curtailment in the morning or the evening.
8. **Required supporting evidence.** Read-back of the device configuration showing its time convention; adapter and profile versions; a commissioning check that pairs a register reading with a reference clock.
9. **Automatic or manual resolution.** Manual. Stored readings are not shifted. A corrected time convention is a new signed device-profile version (`DQ-032`), and the raw evidence is parsed again under it (RS-14).
10. **Unit test.** Given the fixture coordinates and solar noon of 2027-01-10 from the pinned algorithm (16:50:05Z by the reference formula of 4.10; the existing function gives 16:43:27Z, 398 s earlier), `phase_base_s` 0, and five days symmetric about solar noon whose local timestamps (UTC−3) were stored as UTC; then `phase_s` is −10,800 within 150 s each day: `SOLAR_PHASE` (−10,800). A vector from a study experiment: `2026-09-20T15:00:00` is read today as 15:00Z or as 18:00Z, depending on the host's zone.
11. **Adversarial test.** A party declares a device convention twelve hours from the true one, so that night-time battery or grid energy carries daytime timestamps. Every format check passes. The test asserts quarantine by `SOLAR_PHASE` within five days, and the limit: a shift below 1,800 s is not detected by this rule.

### 4.7 DQ-007 Daylight saving transitions

Deterministic. Relation: new; time inside the pipeline is UTC, and the input boundary and local roll-ups are untested (doc 02 §10.2). Status: `Proposed`.

1. **Rule ID.** `DQ-007`.
2. **Description.** A one-hour error that begins or ends at a daylight-saving transition: a device or file in local time, a library with out-of-date rules, or a local-day total summed over the wrong number of slots. Intervals are stored in UTC, so the fault can enter only at the input boundary, at the device, or in local roll-ups (doc 06 §5.4, N-1).
3. **Input requirements.** Site zone and device time convention; the tz database version pinned in the rule set; source rows in local time; the `off` series of `DQ-005` and the results of `DQ-006`; local-day roll-ups.
4. **Detection logic.**

    ```text
    T = transition instants of the site zone and of the device zone in the pinned tz database
    DAY_LENGTH          a total of local day D not summed over (midnight(D+1) − midnight(D)) / slot_s slots
    NONEXISTENT_LOCAL   a source row in local time without offset, inside a skipped hour
    AMBIGUOUS_LOCAL     such a row inside a repeated hour
    a step of 3,600 s (in off, within P.step_tol_s; or SOLAR_PHASE ±3,600 of DQ-006), by its first affected reading or day:
    STEP_AT_TRANSITION  within P.dst_window_s after an instant in T
    STALE_RULE          at a transition instant of an earlier rule that is not in T
                        (at any other instant the step is not this rule: DQ-005, DQ-006)
    TZDATA_CHANGED      a roll-up was made with a tz version other than the pinned one
    ```

5. **Threshold methodology.** Nothing is fitted; the tz database drives the rule, so its version is an input. Study observation (system tz files of the study environment, version 2026f; the Node runtime on the same machine carried 2026e): `America/Santiago` goes from −03 to −04 at 2026-04-05T03:00:00Z and back at 2026-09-06T04:00:00Z, so local day 2026-04-04 has 300 five-minute slots and 2026-09-06 has 276. Both transitions fall at local midnight, when a PV-only point produces nothing; battery, load, import and export points are exposed. The database's rule lines for Chile change in 2015 (no transition that year), 2016, 2019, 2022 and 2023. `America/Punta_Arenas` and `America/Coyhaique` stay at −03 since 2016-12-04 and 2025-03-20. The legal instruments behind these entries were not retrieved (TO VERIFY: which decree fixes the current dates, and until when? Ministerio de Energía; Diario Oficial; TV06a-08). The third-party summary reports that meters of small distributed generators keep UTC−3 all year [R1:F20] (TO VERIFY as in 4.1); such a meter read with the site's zone would be one hour wrong from April to September. `dst_window_s`: 86,400 (provisional). `ENV-B` data in UTC or fixed standard time hold no transition (`QWATT:datasets/README.md:21`); `ENV-A` must synthesise both transition days for each supported zone.
6. **Severity.** `NONEXISTENT_LOCAL`: `REJECT` of the reading (`REJECTED_SCHEMA`). `TZDATA_CHANGED`: `WARN`; local roll-ups are recomputed and UTC intervals are unaffected. The others: `QUARANTINE` of the hour, the roll-up, or the channel from the transition. The same at every tier.
7. **False-positive risk.** A device that correctly keeps a fixed offset all year but is declared with a zone; an outage that begins at a transition; a file exported twice across the repeated hour.
8. **Required supporting evidence.** The device's time convention from commissioning read-back; the zone setting and tz version of the system that produced the local times; register readings on both sides of the transition.
9. **Automatic or manual resolution.** Automatic for the repeated hour where register readings bracket it: one coarse interval. Roll-ups are recomputed automatically from UTC intervals. Otherwise manual, through a corrected device profile and a new parse.
10. **Unit test.** Given `America/Santiago` and the pinned tz version; then the total for local day 2026-04-04 sums 300 slots from 2026-04-04T03:00:00Z to 2026-04-05T04:00:00Z, and a total over 288 slots is `DAY_LENGTH`. Given a local-time file for 2026-09-06 with a row at 00:30; then `NONEXISTENT_LOCAL`.
11. **Adversarial test.** A party shifts its timestamps by 3,600 s from 2026-06-15 and, when challenged, calls it a daylight-saving artefact. The test asserts that a step outside `T` is never classified under `DQ-007`, stays quarantined under `DQ-005` or `DQ-006`, and has no automatic resolution. A second vector applies the 2019 to 2021 rule in 2022: the step at 2022-09-04T04:00:00Z, one week before the database's transition at 2022-09-11T04:00:00Z, is `STALE_RULE`.

### 4.8 DQ-008 Impossible power levels

Deterministic. Relation: new at sample level. Today G1 bounds interval energy by the nameplate ceiling (`QWATT:assets/qwatt-gates.js:153-156`); that test continues as `DQ-017`. Status: `Proposed`.

1. **Rule ID.** `DQ-008`.
2. **Description.** A power value that the device cannot report or the equipment cannot carry: a sample above the rating by more than irradiance and metering allow, a value outside the device's measuring range, or a raw value that is the device's marker for "no data" or overflow. The rule judges samples and raw values. Slot energy against registered capacity belongs to `DQ-017`.
3. **Input requirements.** `power_sample` readings with `reported_value` and raw bytes; `limit_mw` and the ratings behind it; device profile: measuring range and sentinel values; the slot's `energy_method`.
4. **Detection logic.**

    ```text
    SENTINEL       the raw value equals a sentinel of the device profile
    DEVICE_RANGE   p lies outside the measuring range declared in the device profile
    SAMPLE_OVER    p × 10^6 > limit_mw × P.sample_ceiling_ppm
    SAMPLE_HARD    p > 2 × max(dc_nameplate_mw, ac_rating_mw)          # the hard factor of DQ-017
    ```

5. **Threshold methodology.** Ratings and device range are facts from nameplate and datasheets. `sample_ceiling_ppm`: 1,100,000 for samples of 60 s or less, above the slot limit because cloud-edge enhancement is larger over seconds than over a slot; an engineering assumption (TO VERIFY against measured data: technical verifier; TV06a-17). First look (study computation, the public dataset of 2.7, 1-minute samples): inverter-reported DC power peaked at 1.053 of nameplate, and at 1.017 as a 5-minute mean; the AC meter peaked at 0.946 of nameplate, below the 260 kW inverter rating (`QWATT:datasets/README.md:9`). The dataset holds no samples of seconds. Whether an inverter model allows a short AC overload is TO VERIFY (vendor datasheet; TV06a-18). Which raw values a pilot device uses for "not implemented" or overflow is TO VERIFY (vendor documentation; bench test; TV06a-18). Fit: the highest sample-to-rating ratio per sample period across `ENV-B` and `ENV-C`, plus a margin.
6. **Severity.** `SAMPLE_HARD`: `REJECT` of an interval integrated from the sample; `WARN` on the channel where energy is a register difference. `SAMPLE_OVER`, `DEVICE_RANGE`: `QUARANTINE` where the slot's energy is `integrated_power` (T1); `WARN` where it is a register difference. `SENTINEL`: `WARN`; the reading stays stored and flagged, the builder does not integrate it, and `DQ-028` judges the coverage that remains.
7. **False-positive risk.** A nameplate not updated after strings were added (`DQ-032`); several inverters behind one point with one rating declared; cloud-edge peaks in short samples; a sentinel value that is a legitimate reading on another model.
8. **Required supporting evidence.** Commissioning record and datasheets with serial numbers; the as-built single-line diagram; raw frames; the second source for the same slot.
9. **Automatic or manual resolution.** `SAMPLE_HARD` is final for that interval version; where the registered rating was wrong, a signed configuration version (`DQ-032`) produces new versions. `SENTINEL`: automatic. The others: manual.
10. **Unit test.** Bench fixture, `limit_mw` 172,500: a sample of 185,000 mW passes (1.850 × 10^11 ≤ 1.8975 × 10^11); 190,000 mW is `SAMPLE_OVER`; 400,000 mW, the fault injected by the live schedule (`QWATT:live/schedule.js:18-20`), exceeds 2 × 150,000 and is `SAMPLE_HARD`. A raw 0xFFFF declared as a sentinel in a fixture profile is `SENTINEL` and never becomes a value of 65,535.
11. **Adversarial test.** A party feeds the measurement point from another source at just under the limit during daylight. The rule passes it: it bounds a value and does not attribute it. The test asserts that limit and names what remains: the second source (`DQ-015`), the energy balance (`DQ-024`, `DQ-025`) and the irradiance envelope (`SA-001`). A second vector hides a burst by sending the mean of every ten samples; the test asserts that the slot energy is unchanged and still bounded by `DQ-017`.

### 4.9 DQ-009 Negative generation

Deterministic. Relation: changes G0, which refuses a negative interval energy as `plausibility.nonfinite` (`QWATT:assets/qwatt-gates.js:108-109`), and removes the silent clamp of the builder (`QWATT:ingest/lib/normalize.js:196`). Status: `Partially implemented` (the refusal is `Implemented and tested` on simulator input and declared files; the handling below is `Proposed`).

1. **Rule ID.** `DQ-009`.
2. **Description.** A generation point reports negative power or energy: standby draw at night, a reversed sensor, a bidirectional port measured as one direction, noise around zero, or a signedness error. A negative value is kept and examined, never clamped or sign-flipped (doc 06 §3.2). Network energy that appears as positive generation belongs to `DQ-025`.
3. **Input requirements.** Signed `power_mw` and `energy_mwh`; device profile: signedness, `standby_mw`, resolution; the raw bytes through `raw_ref`.
4. **Detection logic.**

    ```text
    a sample with p < 0:
    STANDBY            −p ≤ standby_mw
    NEGATIVE_POWER     −p > standby_mw
    neg = Σ max(0, −p_i) × sample_s / 3600            # mWh; never netted against the positive part
    NEGATIVE_INTERVAL  neg > standby_mw × dt_s / 3600 + step_mwh
    NEGATIVE_ENERGY    an energy_interval reading with E < 0
    REVERSED_POLARITY  neg_day × 10^6 > P.mirror_ppm × pos_day, with the negative part in daylight
    CLAMP_SUSPECTED    a signed channel with standby_mw above its resolution shows no negative sample in P.n_nights nights
    ```

    The generation of an interval is its positive part. The negative part is consumption and belongs to an `AUX` point (doc 06 §3.2).

5. **Threshold methodology.** `standby_mw` is a fact from the inverter datasheet, never set below two resolution steps of the device: 200 mW for a module with 0.1 W power resolution [R5:F3] (fetched, a third-party copy of the manual). `mirror_ppm` 500,000 and `n_nights` 30 are provisional. Fit on `ENV-B` from the source files of the public dataset: they hold 923 negative values, which the converter writes as zero (`QWATT:datasets/pvdaq-4902-2017-09/provenance.json:28`, `QWATT:batch/datasets/pvdaq.js:25-26`). Their size and time of day give the standby band of a real inverter. The converter must stop clamping before that dataset serves this rule. One open model defines active power as positive for generation and negative for absorption [R5:F2], so the sign carries meaning and must survive ingestion.
6. **Severity.** `STANDBY`: `INFO`. `CLAMP_SUSPECTED`: `WARN`. `NEGATIVE_POWER`, `NEGATIVE_INTERVAL`, `NEGATIVE_ENERGY`: `QUARANTINE` of the interval. `REVERSED_POLARITY`: `QUARANTINE` of the channel from the first affected day. The same at every tier. A negative `register_mwh` never reaches the rule; the schema refuses it (doc 06 §4.4).
7. **False-positive risk.** Standby draw above the datasheet value; a hybrid inverter charging its battery from the network through the AC port, which is a real import (`DQ-024`, `DQ-025`); the offset error of a current sensor.
8. **Required supporting evidence.** Wiring photographs and transformer orientation; the commissioning load test with its direction; the inverter datasheet; the event log for battery charging.
9. **Automatic or manual resolution.** `STANDBY`: automatic; the negative part is recorded and not counted as generation. Reversed polarity is corrected physically, with a record; later data are released manually.
10. **Unit test.** Given `standby_mw` 5,000 (a fixture value) and night samples of −3,000 mW for 300 s; then `STANDBY`, generation is 0 mWh and 250 mWh is recorded as consumption. Given both sources at −100,000 mW for 300 s (study experiment: today the result is 0 mWh, accepted); then `NEGATIVE_POWER`, `neg` is 8,333 mWh and the interval is `QUARANTINED`.
11. **Adversarial test.** A party's exporter sets negative values to zero before upload. This hides night-time charging of a battery from the network, whose later discharge would count as generation. The rule cannot see what was removed upstream. The test asserts two things: a reading whose integer is 0 while its raw bytes decode to a negative number is refused under RS-14, and a signed channel with no negative sample in 30 nights is `CLAMP_SUSPECTED`.

### 4.10 DQ-010 Solar generation at night

Deterministic. Relation: extends G2 (`QWATT:assets/qwatt-gates.js:159-171`) and legacy V2 (`QWATT:mining-rig/validators.js:123-140`). Status: `Partially implemented` (the elevation test is `Implemented and tested` on simulator input, declared files and one public dataset, with a solar-position function that has not been compared with an ephemeris and that departs from the standard formula by up to about 2° near the horizon on some dates (field 5); the pinned algorithm, integer form, guard band, night cap and coarse intervals are `Proposed`).

1. **Rule ID.** `DQ-010`.
2. **Description.** A PV generation point reports energy while the sun is below the horizon margin, or a coarse interval hides the night inside it. Night output at a point that includes storage is a different question and belongs to `DQ-024` and `DQ-025`.
3. **Input requirements.** Interval `E`, `dt_s` and bounds; site coordinates, horizon margin and storage topology; `dc_nameplate_mw`; `step_mwh`; the solar-position algorithm ID.
4. **Detection logic.**

    ```text
    applies to GEN_DC, and to GEN_AC of an inverter with no storage on its DC side
    el(t)  = round(1000 × elevation_deg(lat, lon, t))       # millidegrees; pinned algorithm; stored in the decision
    el_max = highest el at the start, midpoint and end of the interval, and at every slot boundary inside a coarse one
    floor  = max(dc_nameplate_mw × dt_s × P.night_tol_ppm / (3600 × 10^6), P.night_steps × step_mwh)
    band   = P.el_guard + el_acc                            # el_acc: accuracy bound stated for the pinned algorithm
    the first match decides:
    IDLE         E ≤ floor                                   # PASS
    NIGHT        el_max < P.el_night − band
    GUARD_BAND   el_max < P.el_night + band
    separately:
    NIGHT_SPAN   a coarse interval with E > floor contains a slot that lies wholly below P.el_night − band
    NIGHT_SUM    over one night, Σ E of the slots below P.el_night − band
                 > max(P.night_cap_steps × step_mwh, floor of one slot)
    WRONG_POINT  GEN_AC of an inverter with storage on its DC side is declared as the generation basis
    ```

5. **Threshold methodology.** The repository takes −0.833° as geometric sunset including refraction and adds a margin to −2.0° for horizon and diffuse twilight on the bench profile; the rooftop profile uses −0.833° (`QWATT:protocol/gates.spec.json:27`, `QWATT:protocol/gates.spec.json:55`, `QWATT:protocol/gates.spec.json:73`). Provisional `el_night`: −2,000 millidegrees until a site's horizon is documented. `el_guard`: 100. The conformance suite pins elevation within ±0.05° between implementations (`QWATT:protocol/conformance/cases.json:3`), so two conforming implementations can differ by 0.1°. The guard is as wide as that difference, so it cannot turn a `REJECT` into a pass. At the edges of the band two implementations can still differ between `REJECT` and `QUARANTINE`, or between `QUARANTINE` and pass. The decision record therefore stores `el_max`, and a second implementation that reproduces it within 50 millidegrees decides on the stored integer (2.5).

    Agreement between implementations is not accuracy, which is why the band also holds `el_acc`. The existing function (`QWATT:assets/qwatt-gates.js:41-58`) is described in its source as accurate to about 0.1° (`QWATT:assets/qwatt-gates.js:37`). Its time correction holds only a term in the mean anomaly, the effect of the orbit's eccentricity (`QWATT:assets/qwatt-gates.js:51`); the term that comes from the tilt of the Earth's axis is absent (reading of the code; the astronomy is from memory and no source for it is in this study's register, TO VERIFY under TV06a-20). Study computation (the existing function against a low-precision formula that takes the hour angle from sidereal time and right ascension, written from memory; fixture coordinates, year 2026, one-minute steps; scratch script, not preserved): the solar time of the existing function is off by up to 600 s, and by more than 300 s on 240 days of the year; its elevation near the horizon is off by up to about 2°. In the worst case found, at dawn on 8 November, it gives −2.10° where the reference gives −0.16°: `NIGHT` would reject generation while part of the sun's disc is above the horizon. At the opposite phase of the error it passes energy with the sun about 4° down. The 31 pinned cases cannot show this. Their dates are 25 and 26 August and 20 and 21 September 2026 and they pin the function's own output; at the two pinned night and twilight instants of September the two computations differ by 0.11° and 0.15°. The simulator and the fault schedule use the same function (`QWATT:live/schedule.js:39`, `QWATT:live/simulator.js:58`), so the live runs could not show it either. No comparison with an independent ephemeris exists in the repository (TO VERIFY: the error figures above, against an independent ephemeris; founders, technical verifier; TV06a-20).

    The rule set will therefore pin an algorithm that includes the full equation of time, with an accuracy bound `el_acc` stated against an independent ephemeris for elevations within 5° of the horizon (target: 50 millidegrees) and with test vectors for every month at each supported latitude (2.4). For the existing function `el_acc` would have to be about 2,000, which widens the guard band to more than 4° around the threshold: the function is to be replaced, not accommodated. `NIGHT` is not released at `REJECT` before that is done.

    `night_tol_ppm`: 5,000, today's value (`QWATT:protocol/gates.spec.json:56`). `night_steps`: 1, because a relative floor below one register step would reject a single count: on the bench fixture the relative floor is 62 mWh and one register step of the module is 1,000 mWh (`QWATT:ingest/maps/pzem-017.json:15`). `night_cap_steps`: 2. No ceiling is set for twilight above `el_night`; it depends on array geometry and needs data. First look (study computation, the public dataset of 2.7, a site at 39.13° N): the AC meter never exceeded the floor with the sun below 0° at the end of a slot. With the existing function, the inverter-reported DC power did so after sunset in 14 five-minute slots by slot mean (the pipeline reports 13 refusals, `QWATT:datasets/README.md:41`), with `el_max` from −0.84° to −2.76°, three of them below −2.0°. With the reference formula the same data give 8 such slots, the lowest at −1.87° and none below −2.0°: in September 2017 the existing function ran up to 380 s ahead of the reference at that site. Part of the apparent dusk tail, and all of it below −2.0°, is the algorithm's error and not the inverter's. One month at one site does not validate −2.0°; it removes the evidence that seemed to speak against it. Fit on `ENV-B` per instrument type, with the pinned algorithm: the lowest elevation at which each type reports energy above the floor on days with no known fault, and the night totals of each type.
6. **Severity.** `NIGHT`: `REJECT`, under an algorithm pinned with its accuracy bound (field 5) and subject to 2.2, item 5; `QUARANTINE` until then. `GUARD_BAND`, `NIGHT_SPAN`, `NIGHT_SUM`: `QUARANTINE`. `WRONG_POINT`: `QUARANTINE` of the point's intervals as a generation basis; the basis lies at `GEN_DC` (doc 06 §3.5). The same at every tier.
7. **False-positive risk.** Wrong coordinates or a time fault, which stages 1 and 2 examine first; a site high above its horizon; an inverter that reports DC power after it has stopped, the dusk tail seen above; register creep of a meter at no load; the zero offset of a power sensor where energy is integrated.
8. **Required supporting evidence.** `GUARD_BAND`: the second source's value for the slot and the site's documented horizon. `NIGHT_SPAN`: the meter's load profile or the second source's series across the night. `NIGHT_SUM`: the meter's no-load test record or a zero check of the sensor. `WRONG_POINT`: the as-built single-line diagram.
9. **Automatic or manual resolution.** `NIGHT` is final for that interval version. The others are manual. A `NIGHT_SPAN` interval is released only with evidence that its night slots carried nothing, and never with more than the capacity limit of `DQ-017` over its sunlit seconds.
10. **Unit test.** The repository's pinned cases in integer form, bench fixture, `step_mwh` 0, `el_guard` 100 and `el_acc` 50, so that `NIGHT` lies below −2,150 and the guard band ends at −1,850. Elevations are given as the existing function computes them, with the reference formula in brackets; the classes are the same under both. Slot from 2026-09-21T02:00:00Z, `E` 8,000 mWh: `el_max` −41,111 (−40,998), `NIGHT` (`QWATT:protocol/conformance/cases.json:66-71`). Same slot, `E` 30: at or below the floor of 62, `IDLE` (`QWATT:protocol/conformance/cases.json:45-50`). Slot from 2026-09-20T22:38:00Z, `E` 500: `el_max` −1,037 (−891), above −1,850, pass (`QWATT:protocol/conformance/cases.json:52-57`). New vectors, by the reference formula and to be regenerated with the pinned algorithm: a slot from 2027-01-21T00:00:00Z with `E` above the floor has `el_max` −2,019 and is `GUARD_BAND` (the existing function gives −3,679 there and would reject it); a coarse interval from 2026-12-21T22:00:00Z to 2026-12-22T11:00:00Z with `E` above the floor holds 112 slots wholly below −2,150 and is `NIGHT_SPAN`.
11. **Adversarial test.** A party passes other energy through the meter all night and keeps every slot just under the floor. On the rooftop fixture the relative floor is 1,833 mWh per slot: about 203 Wh over the shortest night of the year and 302 Wh over the longest (111 and 165 slots wholly below −2,150 millidegrees; study computation with the reference formula). The test asserts that `NIGHT_SUM` quarantines the night at the third register step. A second vector declares storage on the DC side to switch the rule off; the test asserts `WRONG_POINT`, so that the `GEN_AC` point carries no generation basis.

### 4.11 DQ-011 Meter resets

Deterministic. Relation: new as a rule; today a negative register difference becomes zero without a flag (`QWATT:ingest/lib/normalize.js:199`), in a mode no shipped map uses. `DQ-020` hands a decreasing register to this rule. Status: `Proposed`.

1. **Rule ID.** `DQ-011`.
2. **Description.** A cumulative register decreases and the decrease is not a rollover (`DQ-012`): a reset to zero, a restart from an older saved value, a corrupted read, or another device. The difference is never clamped; the energy of the affected slots is undefined until evidence arrives (doc 06 §5.4, N-6).
3. **Input requirements.** Consecutive register readings of one channel; `limit_mw`, `step_mwh`; device profile: reset schedule; the gateway's bus log; device event records.
4. **Detection logic.**

    ```text
    readings a, b in time order with B_b < B_a, not a rollover:
    event REGISTER_REGRESSION(a, b); the energy of the slots between t_a and t_b is undefined
    TRANSIENT        a later reading c has 0 ≤ B_c − B_a ≤ cap(t_c − t_a) + 2 × step_mwh     # only b is bad
    RESET_TO_ZERO    B_b ≤ cap(t_b − t_a) + 2 × step_mwh
    UNRELATED_VALUE  neither
    SCHEDULED_RESET  the profile declares a reset schedule for the register: never an energy source
    ```

5. **Threshold methodology.** The classes use the capacity bound and add only two register steps for quantisation. Nothing is fitted on `ENV-B`, since the public dataset has no register. The rule is exercised in `ENV-A` with injected resets and on a bench device: one bench module accepts an energy-reset command without authentication [R5:F3]. A daily counter exists in a shipped map (`QWATT:ingest/maps/epever-tracer.json:17`). TO VERIFY per model: does the register restart from an older saved value after a power loss, and how old? (vendor documentation, or a power-cycle test on the bench; TV06a-19).
6. **Severity.** `QUARANTINE` for every class at every tier; the class guides the review. From T2 upward a regression also sets tier cap T1 on later intervals of the channel until the review closes, because a register that ran backwards puts the device record in doubt (`DQ-018`, `DQ-020`).
7. **False-positive risk.** A two-word register read while a carry passes between the words (`TRANSIENT`); a gateway that swapped channels after a restart; a planned meter replacement entered late (doc 06 §5.4, N-7).
8. **Required supporting evidence.** For the cause: the bus log of the single master, device event flags (one open meter model defines a power-failure flag [R5:F2]), a maintenance record. For the quantity: the last value before the reset `F` and the first after it `I`, from a device log or dated photographs of the display; the second source's energy for the same slots.
9. **Automatic or manual resolution.** `TRANSIENT`: automatic; reading `b` is excluded and a coarse interval joins `a` and `c`. The others are manual. Released energy is `(F − B_a) + (B_b − I)`; where `F` is unknown only `B_b − I` is counted and the interval is flagged. In no case does it exceed `cap(t_b − t_a)`.
10. **Unit test.** A vector from a study experiment: 1,000,000, 1,008,000, 1,016,000, 3,000 and 11,000 mWh at 300 s spacing, rooftop fixture, `step_mwh` 1,000, no modulus declared. Then slots 1, 2 and 4 carry 8,000 mWh each. Slot 3 has a `REGISTER_REGRESSION` event, class `RESET_TO_ZERO` (3,000 is below 423,666), undefined energy and state `QUARANTINED`. Today the same input gives 0 mWh for that slot and names no reset; in the experiment the zero intervals were refused only under the energy/power code.
11. **Adversarial test.** A party resets the meter during an outage and asks for release with an inflated final value `F` of its own. The test asserts that release fails without evidence from someone other than the releaser, that released energy is capped by `cap` over the elapsed time, and that from T2 the second source must agree within the band of RC-1 (doc 06 §5.5).

### 4.12 DQ-012 Counter rollover

Deterministic. Relation: new; the register-map format has no field for width or modulus. Status: `Proposed`.

1. **Rule ID.** `DQ-012`.
2. **Description.** A cumulative register reaches the top of its range and continues from zero. The energy is real; only the number wrapped.
3. **Input requirements.** Consecutive register readings; `register_modulus_mwh` of the device profile; `limit_mw`, `step_mwh`; the time of the channel's last rollover.
4. **Detection logic.**

    ```text
    M = register_modulus_mwh        # declared from device documentation or a bench test; never inferred from word width
    ABOVE_MODULUS   a reading with B ≥ M
    readings a, b in time order with B_b < B_a:
    M not declared: not a rollover, DQ-011
    wrapped = B_b − B_a + M                           # equals (B_b − B_a) mod M
    ROLLOVER        wrapped ≤ cap(t_b − t_a) + 2 × step_mwh
                    and t_b − t_a ≤ P.max_coarse_s
                    and, where an earlier rollover exists, (t_b − t_last) × limit_mw ≥ M × 3600
                    then: event REGISTER_ROLLOVER, energy = wrapped
    NOT_PLAUSIBLE   otherwise: REGISTER_REGRESSION, DQ-011
    ```

    `wrapped` is at least `M − B_a`, so the first condition also requires the earlier value to have been within reach of the top.

5. **Threshold methodology.** The modulus is a fact and need not be a power of two. Width and modulus differ: the manual of a bench module gives a 32-bit energy field in steps of 1 Wh and a measuring range of 0 to 9,999 kWh [R5:F3]. What the register does at the top is not stated (TO VERIFY: does it wrap at 10,000 kWh, stop, or run on to 2^32 Wh? manufacturer, or a bench test; TV06a-19). Open models type meter energy as a 32-bit accumulator with a scale factor and, in a newer model, as a 64-bit value [R5:F2]; the wrap point of the 32-bit type was not read in those files (TO VERIFY: SunSpec specification text; TV06a-19). Why the bound matters: at a continuous 4,400 W a register of 2^32 Wh wraps after 111 years, so an apparent wrap on it is a fault; a range of 10,000 kWh wraps after 95 days at that power and after 7.6 years at 150 W. `max_coarse_s` is that of `DQ-028`. Nothing is fitted. `ENV-A` generates wraps for each declared modulus, and a bench test sets the modulus of each pilot device.
6. **Severity.** `ROLLOVER`: `INFO`; the interval proceeds with the wrapped difference. `ABOVE_MODULUS`: `QUARANTINE` of the channel, since the profile is wrong. `NOT_PLAUSIBLE`: handled as `DQ-011`. The same at every tier.
7. **False-positive risk.** A real wrap during a gap longer than `max_coarse_s` is refused and needs manual release. A modulus declared from word width, where the device wraps at a decimal limit, turns each real wrap into a refused regression.
8. **Required supporting evidence.** Device documentation or a bench record stating the modulus. For a refused wrap: the meter's load profile or display photographs across the wrap, and the second source's energy.
9. **Automatic or manual resolution.** Automatic when all conditions hold. Manual otherwise, as `DQ-011`.
10. **Unit test.** Given `M` 10,000,000,000 mWh, `step_mwh` 1,000 and the rooftop fixture, with `B_a` 9,999,900,000 at 15:00:00Z and `B_b` 150,000 at 15:05:00Z; then `wrapped` is 250,000, below 423,666: a `REGISTER_ROLLOVER` event is recorded and the slot carries 250,000 mWh.
11. **Adversarial test.** A party sends the reset command when the register stands at 6,000,000,000 mWh and presents the regression as a rollover worth 4,000 kWh. Five minutes later `B_b` is 2,000, so `wrapped` is 4,000,002,000, far above 423,666: `NOT_PLAUSIBLE`, and `DQ-011` quarantines. Waiting until the register is within one slot of the top gains at most `cap(slot_s)`, once per rollover period (at least 7,114,625 s, about 82 days, on this fixture). A second vector declares a false modulus of 100 kWh; the test asserts `ABOVE_MODULUS` at the first reading at or above it.

### 4.13 DQ-013 Stuck readings

Deterministic: run length and register consistency. Relation: new in the pipeline; constant values are accepted today (study experiment). The variance test of legacy V5 (`QWATT:mining-rig/validators.js:216-219`) is statistical and continues as `SA-004`, which hands runs of identical values to this rule. Status: `Proposed`.

1. **Rule ID.** `DQ-013`.
2. **Description.** A value stops changing while the quantity it measures goes on changing: a frozen sensor, a cache that repeats the last good frame, or a register that no longer counts.
3. **Input requirements.** Power samples as `reported_value`; register readings; the point's rating; declared limits and set-points (inverter AC limit, export limit, curtailment); raw frames; the paired source; solar elevation.
4. **Detection logic.**

    ```text
    active(p)        p × 10^6 > P.active_ppm × rating, and p is not within P.clip_band_mw of a declared limit or set-point
    POWER_FROZEN     a run of identical reported_value among active samples lasts P.stuck_power_s or more
    REGISTER_FROZEN  B does not change over a window W while
                     the smaller of those available (own power integrated over W, paired source energy over W)
                     ≥ P.stuck_steps × step_mwh           # neither available: INSUFFICIENT_DATA
    FRAME_REPEAT     P.n_frames consecutive polls return byte-identical raw frames while active
    zero output at night is IDLE (DQ-010); zero output in daylight is not this rule (DQ-001, DQ-015)
    ```

5. **Threshold methodology.** A run must outlast the time the true signal can stay inside one resolution step. Near solar noon under a clear sky that can be minutes, so the default is long: `stuck_power_s` 900 (provisional). First look (study computation, the public dataset of 2.7, 1-minute samples): above 2 % of nameplate the longest run of identical values was 5 samples on the AC meter and 3 on the inverter's DC value. With the sun above 10°, 92 of 18,980 AC samples were zero, so zero in daylight is not by itself a stuck value. `active_ppm`: 20,000, the legacy literal (`QWATT:mining-rig/validators.js:216`). `stuck_steps`: 3, for quantisation: at 150 W a 5-minute slot is about 12 register steps of 1 Wh (`QWATT:ingest/maps/pzem-017.json:22`). Fit `stuck_power_s` on `ENV-B` as the 99.9th percentile of active run duration per sample period, plus a margin. `clip_band_mw` and `n_frames` are fitted on a bench device in `ENV-C`; no `ENV-B` file holds raw frames.
6. **Severity.** `POWER_FROZEN`: `QUARANTINE` where `energy_method` is `integrated_power` (T1); `WARN` where energy is a register difference and the register advances. `REGISTER_FROZEN`, `FRAME_REPEAT`: `QUARANTINE` at every tier.
7. **False-positive risk.** Clipping at the inverter limit or an export limit; curtailment to a set-point (one open model reports throttled and clipped states [R5:F2]); coarse resolution at low power; a register step larger than the slot's energy.
8. **Required supporting evidence.** The device state or alarm log for the window; raw frames before and after; the paired source's series; for clipping, the inverter rating and the set-point record.
9. **Automatic or manual resolution.** `REGISTER_FROZEN`: when the register resumes, the catch-up difference is assigned automatically to one coarse interval over the frozen window, which `DQ-028` and `DQ-017` then judge. `POWER_FROZEN` at T1: manual; the slots are rejected or entered again as estimates (`DQ-022`).
10. **Unit test.** Bench fixture, samples every 10 s. Thirty identical samples of 100.0 W (a vector from a study experiment): 300 s, below 900 s, pass with the run length recorded. Ninety identical samples: 900 s, `POWER_FROZEN`. Register unchanged for 900 s while power averages 120 W: the integral is 30,000 mWh, 30 steps, `REGISTER_FROZEN`.
11. **Adversarial test.** A party holds a high value through a cloud passage and adds one resolution step of dither every 14 minutes, so that no run reaches 900 s. The test asserts the limit: the run test is silent. It then asserts what bounds the gain: where energy is a register difference a frozen power value changes no quantity; where energy is integrated from power the interval stays at T1 and is quarantined when the paired source differs beyond the band of RC-1 (`DQ-015`), and `SA-004` tests the noise of the series.

## 5. Rules DQ-014 to DQ-025

### 5.1 DQ-014 Sudden unexplained changes

Deterministic. Relation: legacy V5 ramp test (`QWATT:mining-rig/validators.js:208-215`) and deferred gate G5 (`QWATT:protocol/gates.spec.json:122-128`). Status: `Proposed`.

1. **Rule ID.** `DQ-014`.
2. **Description.** Flags a power step between samples, or a one-slot energy spike, beyond the site's ramp bound and without a recorded explanation. Today a step from 0 to 140 W is accepted (doc 02 §10.2); the injected "implausible ramp" is refused only by the nameplate ceiling (`QWATT:live/schedule.js:18-20`).
3. **Input requirements.** `power_sample` readings in time order; three consecutive slots of equal `dt_s`; the second source's slots; device event records (start, trip, set-point change, grid loss).
4. **Detection logic.**

    ```text
    g = t_i − t_(i−1) ≤ P.max_gap_s
    STEP  if abs(p_i − p_(i−1)) > min(cap_mw, P.ramp_mw_per_s × g) + P.step_floor_mw
    a, b, c = E of slots k−1, k, k+1 ;  J = P.jump_ppm × (cap_mw × dt_s / 3600) / 10^6
    SPIKE if b − max(a, c) > J
    explained if a device event lies in those slots, or the second source shows b' − max(a', c') ≥ J / 2
    ```

5. **Threshold methodology.** A cloud edge can move a small array across most of its range in seconds (engineering judgement, to be measured), so no tight ramp bound exists. Provisional `ramp_mw_per_s`: `cap_mw` per second, the legacy default where null means nameplate (`QWATT:protocol/gates.spec.json:39`); `jump_ppm` 500,000. Under that default `STEP` is close to empty: the bound is `cap_mw` plus the floor for any gap of a second or more, and a step that large needs a sample that `DQ-008` already refuses. The step from 0 to 140 W on the 150 W fixture still passes. `STEP` becomes a test only when a site has a fitted ramp bound; until then `SPIKE` and the capacity rules carry the topic, and the coverage matrix says so. Fit: 99.9th percentile plus 10 % of `abs(Δp) / g` and of `b − max(a, c)` over capacity energy, per sampling period and slot length; a rooftop site is fitted on its own `ENV-C` data.
6. **Severity.** `STEP`: `QUARANTINE`. `SPIKE` explained: `INFO`; unexplained: `QUARANTINE` where a second source stayed flat, `WARN` where none exists (T1). A one-slot dip is `INFO`.
7. **False-positive risk.** Broken cloud over a small array; an inverter restart; a late poll moving energy between slots (`DQ-028`).
8. **Required supporting evidence.** Raw frames of both sources for the three slots; the inverter event log.
9. **Automatic or manual resolution.** Automatic when explained; otherwise manual.
10. **Unit test.** Given `cap_mw` 5,000,000 and `dt_s` 300 (`J` 208,333 mWh) and primary slots of 40,000, 300,000 and 45,000; when the second source reads 41,000, 43,000 and 44,000; then `SPIKE` (255,000 > 208,333), unexplained: `QUARANTINE`. With 41,000, 296,000 and 44,000: `INFO`.
11. **Adversarial test.** Output is raised on both channels by 200,000 mWh per slot, below `J`. The test asserts that `DQ-014` stays silent (documented limit) and that `DQ-017` or `SA-001` fires once capacity or the clear-sky ceiling is passed. A second vector records the limit of `STEP` under the default: samples of 0 and then 140,000 mW on the bench fixture, 10 s apart, pass.

### 5.2 DQ-015 Meter and inverter disagreement

Deterministic. Relation: extends G3 (`QWATT:assets/qwatt-gates.js:174-200`) and legacy V3 (`QWATT:mining-rig/validators.js:143-160`). Status: `Partially implemented`: G3 is tested; the primary-authoritative basis, per-site bands and the quarantine outcome are `Proposed`.

1. **Rule ID.** `DQ-015`.
2. **Description.** RC-1 of doc 06 at slot and day level: `A` against `B`, as a difference and as a ratio. The primary stays authoritative and nothing is settled by taking the lower value (doc 06 §3.1); this replaces today's basis `min(A, B)` (`QWATT:assets/qwatt-gates.js:202`).
3. **Input requirements.** Two intervals of one slot from distinct devices and distinct raw evidence objects; the configured mode: `same_point` (both at `GEN_AC`), `dc_ac` (`GEN_DC` meter against inverter AC output, no storage) or `hybrid` (`B` must be the inverter's PV-input energy; otherwise the rule is not evaluable and `DQ-024` applies).
4. **Detection logic.**

    ```text
    d = max(P.deadband_mw × dt_s / 3600, step_mwh of A + step_mwh of B)      # RC-1, doc 06 §5.5
    NO_SECOND_SOURCE if B is absent
    same_point: DIVERGE   if abs(A − B) > max(P.f_ppm × max(A, B) / 10^6, d)
    dc_ac:      AC_NO_DC  if A ≤ d and B > d
                AC_OVER   if B × 10^6 > P.hi_ppm × A + d × 10^6
                EFF_FLOOR if B × 10^6 < P.lo_ppm × A − d × 10^6
    ratio_ppm = B × 10^6 / A where A > 10 × d                  # kept for SA-002
    DAY_BAND    if abs(ΣB × 10^6 − P.r0_ppm × ΣA) > P.day_band_ppm × ΣA       # sums over the local day
    a slot failure becomes WARN if the test passes on the sums of its UTC hour
    ```

5. **Threshold methodology.** Floor: the declared limits of both sources. An inverter declares none; one comparison reports ±2.5 % for microinverter AC power against a ±0.2 % reference meter [R5:S56] (snippet-level, TO VERIFY). `d` is never below the sum of the two register steps, as RC-1 of doc 06 §5.5 now states: a 1 Wh counter at 150 Wp gives ±8 % on a five-minute slot (`QWATT:ingest/maps/pzem-017.json:22`). Provisional: today's `f_ppm` 50,000 and 2.0 W (`QWATT:protocol/gates.spec.json:58`), `lo_ppm` 880,000 and `hi_ppm` 1,000,000 (`QWATT:protocol/gates.spec.json:76`); `day_band_ppm` 20,000. They are not validated: on the public dataset the 0.88 floor refused 1,942 intervals of a central inverter metered after its transformer (`QWATT:datasets/README.md:38`, `QWATT:datasets/README.md:45-51`). Fit: the ratio distribution per load bin, band from the 0.5th to the 99.5th percentile plus margin; `r0_ppm` from the first 30 days.
6. **Severity.** Slot failure: `QUARANTINE`. `DAY_BAND`: `QUARANTINE` on the day, applied as the hold `RECONCILIATION_FAILED` (2.3, item 4). `NO_SECOND_SOURCE`: `WARN`, tier cap T1. Never `REJECT`: the rule does not show which source is wrong. All tiers.
7. **False-positive risk.** Efficiency falling at partial load; register quantisation; a clock offset between the sources on a ramp; transformer losses between the two points.
8. **Required supporting evidence.** Raw frames, event logs and clock-offset log of both devices; for persistence, a reference-meter comparison on site. The verifier signs one of the outcomes of doc 06 §5.5.
9. **Automatic or manual resolution.** Automatic for the hour rule, which leaves hourly quantities unchanged; otherwise manual.
10. **Unit test.** Given `same_point`, `dt_s` 300, a deadband of 2,000 mW and both energies integrated (steps 0), so `d` is 166 mWh; when `A` is 250,000 and `B` 236,000; then `DIVERGE` (14,000 > 12,500). `B` 238,000 passes. At dawn `A` 120 and `B` 0 pass on the deadband. With two 1 Wh registers `d` is 2,000, and `A` 12,000 against `B` 10,000 passes where the relative term alone (600) would not.
11. **Adversarial test.** The gateway operator derives `B` as `A` × 0.97. The test asserts that `DQ-015` passes, that the engine refuses two sources sharing a raw evidence object, and that `SA-004` flags the constant ratio. If `A` is inflated by 4 % overnight, `DAY_BAND` holds the day.

### 5.3 DQ-016 Energy and power inconsistency

Deterministic. Relation: extends the energy/power test of G0 (`QWATT:assets/qwatt-gates.js:137-146`). Status: `Partially implemented` (the G0 test is tested).

1. **Rule ID.** `DQ-016`.
2. **Description.** (a) Register energy of a slot against its power samples. (b) A device's interval series against the bracketing register difference (N-4). (c) Independence: where energy was integrated from the same samples, as in both shipped maps (`QWATT:ingest/maps/pzem-017.json:19`, `QWATT:ingest/maps/epever-tracer.json:20`), the comparison shows nothing.
3. **Input requirements.** `energy_method`; samples `(t_i, p_i)` of the slot from a channel other than the register's; `step_mwh`; the coverage result of `DQ-028`.
4. **Detection logic.**

    ```text
    NOT_INDEPENDENT if energy_method = integrated_power
    NOT_EVALUABLE   if DQ-028 reports partial coverage
    X  = 3600 × E ;  I2 = Σ (p_i + p_(i+1)) × (t_(i+1) − t_i)     # mW·s ; I2 is twice the trapezoid integral
    Q  = 3600 × step_mwh + P.floor_mw × dt_s                       # mW·s
    INTEGRAL if abs(2 × X − I2) > max(P.f_ppm × max(2 × X, I2) / 10^6, 2 × Q)
    BOUNDS   if X + Q < p_min × dt_s or X − Q > p_max × dt_s
    SERIES   if abs(Σ e_j − (B_end − B_start)) > step_mwh         # e_j: device interval values
    ```

5. **Threshold methodology.** The absolute term `Q` covers one register step plus a power floor: a purely relative tolerance refused five dusk and dawn intervals of 0 to 11 mWh in the simulated week (`QWATT:live/README.md:51-54`). Provisional: `f_ppm` 100,000, today's value, marked provisional in the specification (`QWATT:protocol/gates.spec.json:29`); `floor_mw` 0.5 % of `cap_mw`. Fit: the distribution of `abs(2X − I2)` on a dataset with a register and independent samples; the public dataset has power only. The cause of 306 refusals under this code there (`QWATT:datasets/README.md:39`) is TO VERIFY (founders, by a re-run with coverage logged).
6. **Severity.** `INTEGRAL`, `BOUNDS`, `SERIES`: `QUARANTINE`; for `SERIES`, all slots between the bracketing reads. The other two: `INFO`. All tiers.
7. **False-positive risk.** Sparse samples on a fast ramp; a register updated late or in coarse steps; a power register that holds an average.
8. **Required supporting evidence.** Raw frames of both registers; the device document on register resolution and update period; a later register read.
9. **Automatic or manual resolution.** Automatic downgrade to `WARN` when the test passes over the UTC hour; otherwise manual.
10. **Unit test.** Given `dt_s` 300, `step_mwh` 1,000 and `floor_mw` 22,000 (`Q` 10,200,000, `2 × Q` 20,400,000); when `E` is 300,000 and the samples are constant at 3,000,000 mW; then `2 × X` 2,160,000,000 and `I2` 1,800,000,000 differ by 360,000,000 > 216,000,000: `INTEGRAL`. At dawn `E` 1,000 with samples at 2,000 mW differs by 6,000,000 < `2 × Q`: pass, where today's rule refuses.
11. **Adversarial test.** Power samples are suppressed. The test asserts that `NOT_EVALUABLE` is stored, that the silence of a declared power channel is a gap under `DQ-001`, and that the interval cannot exceed T1. A fabricated register with matching samples passes (section 9).

### 5.4 DQ-017 Capacity violations

Deterministic. Relation: extends G1 (`QWATT:assets/qwatt-gates.js:153-156`) and legacy V1 (`QWATT:mining-rig/validators.js:111-120`). Status: `Partially implemented`: G1 is tested; capacity is a profile constant today.

1. **Rule ID.** `DQ-017`.
2. **Description.** Slot energy must not exceed what the registered plant can deliver at the point: DC nameplate at `GEN_DC`, inverter AC rating at `GEN_AC`, authorised export at `POC_EXPORT`. `DQ-008` bounds samples by device range.
3. **Input requirements.** The interval (a coarse one with its own `dt_s`); `dc_nameplate_mw`, `ac_rating_mw` and `export_limit_mw` from the configuration version, each with its evidence document.
4. **Detection logic.**

    ```text
    limit_mw = GEN_DC:     dc_nameplate_mw × P.k_dc_ppm / 10^6
               GEN_AC:     min(ac_rating_mw × P.k_ac_ppm, dc_nameplate_mw × P.k_dc_ppm) / 10^6
               POC_EXPORT: export_limit_mw × P.k_x_ppm / 10^6
    SOFT if 3600 × (E − step_mwh) > limit_mw × dt_s
    HARD if 3600 × E > 2 × max(dc_nameplate_mw, ac_rating_mw) × dt_s
    ```

5. **Threshold methodology.** `k_dc` allows irradiance above standard test conditions: provisional 1,150,000, today's `ceiling_k` (`QWATT:protocol/gates.spec.json:52`). `k_ac` and `k_x`: provisional 1,020,000, for meter error. The factor 2 is a design choice. Fit: 99.99th percentile of `3600 × E / (capacity × dt_s)` on `ENV-B`, per slot length; shorter slots need a larger `k_dc`.
6. **Severity.** `SOFT`: `QUARANTINE`. `HARD`: `REJECT`. All tiers. A site set not to export, as the pilot plan states (`QWATT:piloto.html:310`), has `export_limit_mw` 0.
7. **False-positive risk.** Capacity out of date after modules were added (`DQ-032`); cold clear days; an inverter overload rating missing from the registry.
8. **Required supporting evidence.** Commissioning record with module count and ratings; inverter data sheet; the connection document (TV06a-10).
9. **Automatic or manual resolution.** `HARD` automatic and final for that interval version; `SOFT` manual.
10. **Unit test.** Given `GEN_DC`, nameplate 4,400,000, AC rating 5,000,000, `dt_s` 300 and step 0 (limits 421,666 and 833,333 mWh); when `E` is 420,000, 430,000 or 900,000; then pass, `SOFT`, `HARD`.
11. **Adversarial test.** Boundary reads are withheld so that an excess spreads over a coarse hour. The test asserts that the coarse interval is judged on its own `dt_s`, flagged by `DQ-028` and bound by the daily test of `SA-001`.

### 5.5 DQ-018 Sensor manipulation

Deterministic. Relation: legacy V7 tamper flag (`QWATT:mining-rig/validators.js:252`) and V4 dark-witness test (`QWATT:mining-rig/validators.js:174-178`); in the pipeline only two-meter agreement (doc 02 §10.2). Status: `Proposed`.

1. **Rule ID.** `DQ-018`.
2. **Description.** Collects indicators of interference with an instrument or its wiring and quarantines from the last clean check until an inspection closes the case. Software sees indicators, not the act.
3. **Input requirements.** Device event records built by the gateway from status words and read-backs, bound to raw frames; the seal register and work orders (doc 06 §3.8); `dev.param_hash`, the hash of the parameter block (transformer ratio, scaling) at commissioning. One open metering format defines meter-status values for a manipulated and an exchanged meter [R5:F1] (fetched). The reading schema has no field for these (section 11, item 6).
4. **Detection logic.**

    ```text
    TAMPER_FLAG       a status bit the profile maps to tampering (cover, terminal, magnetic field)
    PARAM_CHANGE      hash(parameter block read back) ≠ dev.param_hash
    FOREIGN_WRITE     a write or vendor function code on the meter bus that the gateway did not send
    SEAL_EVENT        a seal recorded broken or replaced with no open work order
    UNLOGGED_RESTART  uptime or power-cycle counter went back with no outage record
    fire on every interval with interval_end > t_ok, the last clean check of that kind,
    until an inspection record closes the case
    ```

5. **Threshold methodology.** None: the indicators are binary. The read-back period (provisional: session start and daily, doc 06 §3.8) bounds the window in doubt. `ENV-B` has no device events; the mapping is tested in `ENV-A` with injected events, and each indicator's false-alarm rate is measured on the bench and in `ENV-C`.
6. **Severity.** `TAMPER_FLAG`, `PARAM_CHANGE`, `FOREIGN_WRITE`: `QUARANTINE`, all tiers. `SEAL_EVENT`, `UNLOGGED_RESTART`: `QUARANTINE` from T3, where seals are required; below, `WARN` and tier cap T2.
7. **False-positive risk.** Maintenance without a work order; a supply interruption; a firmware update that changes the parameter layout (`DQ-021`); noise frames on RS-485.
8. **Required supporting evidence.** Inspection record by the `meter_operator`: photographs of seals and wiring, parameter read-back, register values, new seal numbers, a load test or reference-meter comparison; from T3 signed by the commissioning party.
9. **Automatic or manual resolution.** Manual.
10. **Unit test.** Given `param_hash` H1, read back at 2026-03-01T12:00:00Z; when the read-back of 2026-03-02T12:00:00Z gives H2 with no work order; then `PARAM_CHANGE`: the 288 slots of 300 s between them and all later slots are quarantined.
11. **Adversarial test.** One bench module accepts an energy reset without authentication and a calibration command behind a default password [R5:F3] (fetched). The gateway is disconnected for 30 s and the command is sent from a second master. The test asserts a gap under `DQ-001` and, if the device exposes the changed state (TO VERIFY: bench test), `PARAM_CHANGE`; otherwise only `DQ-015` `DAY_BAND` and `SA-002` see the effect, and such a device stays at T1.

### 5.6 DQ-019 Replayed data

Deterministic. Relation: extends the slot-level refusal `ingest.duplicate_interval` (`QWATT:batch/assemble.js:154-155`); legacy V6 compares sequence, window and previous hash (`QWATT:mining-rig/validators.js:235-245`). `seq` is declared (`QWATT:protocol/interval.schema.json:15`) and never compared: the sequence 5, 5, 1 was accepted (doc 02 §10.2). Status: `Partially implemented` (slot uniqueness is tested).

1. **Rule ID.** `DQ-019`.
2. **Description.** Detects data delivered again as if new: a reused sequence number, a conflicting key, a forked spool, an earlier profile under new timestamps. An exact re-delivery is `DUPLICATE` and, with register differences, adds zero. An old register value sent with a new time falls below the channel's last value (monotone register, doc 06 §4.9) and becomes a regression under `DQ-011`.
3. **Input requirements.** Idempotency key and flags (doc 06 §4.9); the last `sequence` per source and channel; spool segment numbers and hashes; slot energies; a fingerprint index per environment.
4. **Detection logic.**

    ```text
    KEY_CONFLICT    r carries the flag key_conflict
    SEQ_REUSE       (source_id, channel, sequence) is held with a different key ; a lower unused number is DQ-003
    SPOOL_FORK      a segment arrives under a held number with a different hash
    PROFILE_REPEAT  for each window of P.w consecutive slots with ≥ P.m distinct non-zero energies:
                    F = SHA-256("QWATT/dq019-window/v1" || 0x00 || canonical([e_1, …, e_w]))
                    fire if F is indexed for an earlier, non-overlapping window of any measurement point
    ```

5. **Threshold methodology.** `w` and `m` are set so that measured data do not repeat by chance at the device's register step. Provisional `w` 24, `m` 8. Fit: quantise `ENV-B` series to candidate steps (1, 10, 100 Wh), count natural matches, take the smallest `w` with none plus margin. `synthetic` readings use a separate index: a replayed dataset repeats by design.
6. **Severity.** `KEY_CONFLICT`, `SEQ_REUSE`, `PROFILE_REPEAT`: `QUARANTINE` of the slots. `SPOOL_FORK`: `QUARANTINE` from the last common segment; the gateway key is suspended (doc 06 §4.3). `DUPLICATE`: `INFO`. All tiers.
7. **False-positive risk.** A gateway that lost its sequence counter; a coarse register on a small array; clipping at one value (hence `m`); a logger back-filling with unmarked copies.
8. **Required supporting evidence.** The spool chain; raw frames of both readings; the device's load profile for both periods; the second source.
9. **Automatic or manual resolution.** `DUPLICATE` automatic; the others manual; a fork needs key re-enrolment (doc 11 §7).
10. **Unit test.** Given last sequence 5 with key K5; when sequence 5 arrives with key K6; then `SEQ_REUSE`. Given 24 afternoon slot energies, 21 distinct; when the same values arrive three days later on a continuing register; then `PROFILE_REPEAT`.
11. **Adversarial test.** The afternoon is replayed with 1 mWh added to one slot. The test asserts that the fingerprint misses (documented limit) and that `NEAR_REPLAY` of `SA-005` fires on a variable-sky day. A cloned key used while the real gateway is off makes no fork: fabrication, not replay (doc 06 §4.9).

### 5.7 DQ-020 Unauthorized device substitution

Deterministic. Relation: new. The door compares only `site_id` and `node_id` (`QWATT:batch/assemble.js:149-150`); other meter identifiers were accepted in the audit (doc 02 §10.2). Status: `Proposed`.

1. **Rule ID.** `DQ-020`.
2. **Description.** Detects a measuring device other than the registered one, unless a replacement record exists (N-7).
3. **Input requirements.** Identity read-back at session start and daily: manufacturer, model, serial number, as the SunSpec common model carries [R5:F2] (fetched); `r.meter_serial`; `r.source.profile`; consecutive register readings; replacement records with their evidence-log time.
4. **Detection logic.**

    ```text
    want = device bound to the measurement point at time t
    IDENTITY_MISMATCH  read-back (manufacturer, model, serial) or r.meter_serial ≠ want     # bytes, spaces trimmed
    PROFILE_MISMATCH   r.source.profile ≠ want.register_map_hash
    REGISTER_JUMP      B1 − B0 > cap(t1 − t0) + step_mwh                                    # B1 < B0 is DQ-011
    pass if a replacement record was logged before the new device's first reading
    the window in doubt starts at the last matching read-back
    ```

5. **Threshold methodology.** Only the allowance factors of `DQ-017`, through `limit_mw`. The identity tests are binary; `ENV-B` has no identity data, so they are tested in `ENV-A` with injected substitutions and on the bench.
6. **Severity.** Any of the three: `QUARANTINE` from the window start; the readings stay `ACCEPTED` (RS-03). No readable identity: `INFO`, tier cap T1.
7. **False-positive risk.** A replacement made before its record; a replaced communication module answering with its own serial; a model string changed by firmware.
8. **Required supporting evidence.** Replacement record: photographs of both nameplates, final and initial registers, seal numbers, `meter_operator` signature; from T3 a calibration certificate for the new serial number.
9. **Automatic or manual resolution.** Automatic only with a record logged beforehand; otherwise manual.
10. **Unit test.** Given a rating of 5,000,000 mW with an allowance of 1,150,000 ppm (`limit_mw` 5,750,000), `step_mwh` 1,000 and a register of 5,000,000,000 mWh; when the read 600 s later gives 5,000,600,000; then `cap(600)` is 958,333 and the bound 959,333: pass. When it gives 5,002,000,000: `REGISTER_JUMP`.
11. **Adversarial test.** Plain Modbus has no authentication [R5:S32] (snippet-level, TO VERIFY), so an emulator can answer with the registered serial and continue the register (inference). The test asserts that `DQ-020` passes and that seals (`DQ-018`), the second source (`DQ-015`) and the limit of doc 06 §3.8 remain.

### 5.8 DQ-021 Firmware changes

Deterministic. Relation: new; today's record has no firmware field (`QWATT:protocol/interval.schema.json:42-52`). Status: `Proposed`.

1. **Rule ID.** `DQ-021`.
2. **Description.** A firmware change of a measuring device needs a record and a comparison period, because firmware can change how energy is computed.
3. **Input requirements.** `r.firmware_version` and the daily read-back; `dev.firmware_version`; change records (who, versions, reason) with their evidence-log time; the ratios of `DQ-015`.
4. **Detection logic.**

    ```text
    on fw ≠ null and fw ≠ dev.firmware_version (exact string):
       UNANNOUNCED if no change record for fw was logged before this reading ; else ANNOUNCED
       both open a comparison period of P.n_slots qualifying slots and at least P.min_days: tier cap T1
       the review passes if DAY_BAND of DQ-015 held against the earlier r0_ppm, the register continued
       (no result of DQ-011 or DQ-020) and the parameter hash of DQ-018 was read again
    NOT_READABLE if no version is reported: INFO, tier cap T1
    ```

5. **Threshold methodology.** The period must show a shift of the size of `day_band_ppm` across the load range. Provisional: 1,000 slots with `A` above 10 % of rating, and 14 days. Fit: from the day-ratio variance of two-instrument `ENV-B` data, the days needed to detect a 1 % shift at the false-alarm rate of `SA-002`.
6. **Severity.** `UNANNOUNCED`: `QUARANTINE` from the last read-back with the old version at T2 and above, `WARN` at T1. `ANNOUNCED`: `INFO` with the cap.
7. **False-positive risk.** A device reporting the version of its communication card; a failed read returning an empty string; remote vendor updates (TO VERIFY for the pilot devices: vendors).
8. **Required supporting evidence.** Change record; comparison report; the vendor's release note. Whether a firmware change affects a type approval or a calibration certificate is TO VERIFY (manufacturer, laboratory).
9. **Automatic or manual resolution.** The period opens automatically; a `technical_verifier` signs its close. Intervals inside keep the cap.
10. **Unit test.** Given registry version "2.4.1", read back at 03:00:00Z; when a reading at 10:00:00Z carries "2.5.0" and no record exists; then `UNANNOUNCED`, 84 slots of 300 s in doubt. With a record logged the day before: `ANNOUNCED`, tier cap T1.
11. **Adversarial test.** A change record is filed afterwards with an earlier declared time. The test asserts that the evidence-log time decides: `UNANNOUNCED`. Firmware that reports the old version string passes (section 9).

### 5.9 DQ-022 Estimated readings

Deterministic. Relation: new; today's record has no status flag (doc 02 §10.2). Status: `Proposed`.

1. **Rule ID.** `DQ-022`.
2. **Description.** Keeps estimated, substituted and manual values visible from reading to lot, limits their tier, and looks for undeclared estimates.
3. **Input requirements.** `r.status`; the profile's mapping of device or SCADA quality codes to `status` (doc 06 §4.2); the boundary and contributing readings of each interval.
4. **Detection logic.**

    ```text
    a boundary or contributing reading has status ∈ {estimated, substituted, manual} → flag estimated, tier cap T1
    an unmapped or unreadable quality code yields status estimated (fail closed)
    SYNTHETIC_IN_LIVE  status = synthetic at a site in ENV-C
    SHARE_HIGH         Σ E(estimated) × 10^6 > P.max_share_ppm × Σ E over a lot's period
    UNDECLARED_INTERP  ≥ P.n consecutive measured slots with E_(k+1) − E_k = E_k − E_(k−1) ≠ 0     # exact linear ramp
    ```

5. **Threshold methodology.** `n` is the shortest exact linear run never seen in measured data at the device's register step: provisional 6; fit: the longest natural run in `ENV-B` series quantised to that step, plus 2. `max_share_ppm`: provisional 50,000, a review trigger; the share an issuer or auditor accepts is TO VERIFY (I-REC(E) Issuer; production auditor).
6. **Severity.** Declared: `INFO` with the cap. `SHARE_HIGH`: `WARN`. `UNDECLARED_INTERP`: `QUARANTINE`. `SYNTHETIC_IN_LIVE`: `REJECT`. Operator and distributor data keep their flags at every tier.
7. **False-positive risk.** A coarse register on a smooth clear-sky ramp; curtailment along a linear set-point ramp.
8. **Required supporting evidence.** The source's quality-code documentation; the photograph for a manual reading; for `UNDECLARED_INTERP`, raw frames showing a distinct register read at each boundary.
9. **Automatic or manual resolution.** Flags and caps automatic; `UNDECLARED_INTERP` manual. Slots sharing an estimated boundary may be merged into one coarse interval (N-3): its total is measured, only the split is not.
10. **Unit test.** Given register reads of 1,000,000, 1,020,000 and 1,041,000 mWh at 10:00, 10:05 and 10:10; when their status is measured, estimated, measured; then both slots (20,000 and 21,000) are capped at T1, and the merged interval of 41,000 has measured boundaries.
11. **Adversarial test.** A provider strips the flag from a gap filled by interpolation: eight slots rising by exactly 1,500 mWh. The test asserts `UNDECLARED_INTERP`. With ±1 mWh of noise the test misses; `SA-004` is then the only detector.

### 5.10 DQ-023 Retroactive corrections

Deterministic. Relation: new. A judged slot cannot be submitted again (`QWATT:batch/assemble.js:154-155`) and no correction path exists (doc 02 §10.2). Status: `Proposed`.

1. **Rule ID.** `DQ-023`.
2. **Description.** Classifies every change to the energy of a slot that already has an interval version, so that a change after approval goes through the correction procedure of doc 06 §5.8 and never edits a lot.
3. **Input requirements.** The new interval version and the one it supersedes; the flags `value_conflict` and late; lot membership and position dispositions; the correction record `corr_…`.
4. **Detection logic.**

    ```text
    delta = E(v+1) − E(v)
    ROUNDING_ONLY     the reported values differ in resolution and agree when the finer is rounded: keep v
    NOT_IN_LOT        slot in no approved lot: v+1 follows the normal path
    REFINEMENT        finer slots inside a coarse interval, same total: annex
    IN_APPROVED_LOT   slot in an APPROVED lot: v+1 waits for corr_… with cause and evidence
    IN_CLAIMED_RANGE  as above, with claimed positions on the lot's range: also a hold on its free positions
    UPWARD_PATTERN    more than P.max_up corrections with delta > 0 on one measurement point in 30 days
    LATE_REVIEW       v+1 arrives more than P.review_age_days after the slot: outside review (doc 11 §9.2)
    ```

5. **Threshold methodology.** The settling windows of doc 06 §4.3 (72 h; 7 days for operator data; provisional) decide how often this rule meets a lot; one open-source parser notes that values for small distributed generators keep arriving for about six days [R1:F19] (fetched, third party, TO VERIFY). `max_up` 3 and `review_age_days` 90 are provisional governance choices (doc 17), not fitted. `ENV-B` shows revisions only if successive downloads of a period are kept.
6. **Severity.** The first three: `INFO`. `IN_APPROVED_LOT`, `IN_CLAIMED_RANGE`, `LATE_REVIEW`: `QUARANTINE` of the new version. `UPWARD_PATTERN`: `WARN` and a hold on new lots for the point. All tiers.
7. **False-positive risk.** A re-export with other rounding; a vendor API that re-aggregates; a file sent twice with another declared offset (`DQ-006`).
8. **Required supporting evidence.** The revised file or statement as a raw evidence object; both interval versions; a test report for a meter fault.
9. **Automatic or manual resolution.** `INFO` classes automatic; otherwise manual, ending in a correcting lot (L-7) or a rejection (I-6).
10. **Unit test.** Given a slot of 250,000 mWh in an approved lot; when a re-read gives 262,500; then `IN_APPROVED_LOT`, delta +12,500: the new version is quarantined and the lot unchanged. 12.34 kWh sent again as 12.344 kWh: `ROUNDING_ONLY`.
11. **Adversarial test.** Forty upward revisions of 2,000 mWh follow approval, each below a supposed materiality line. The test asserts that no materiality exemption exists inside a lot, that the fourth raises `UPWARD_PATTERN`, and that version 1 with its raw evidence object still verifies by content identifier.

### 5.11 DQ-024 Battery-related double counting

Deterministic. Relation: new. One map reads battery registers that nothing uses (`QWATT:ingest/maps/epever-tracer.json:15-16`); the planned kit has a hybrid inverter and a 9.6 kWh battery (`QWATT:piloto.html:227-228`). Status: `Proposed`.

1. **Rule ID.** `DQ-024`.
2. **Description.** Keeps stored energy from being counted as generation a second time within QWATT. The control is structural: the generation basis lies upstream of storage (doc 06 §3.5) and discharge never forms a lot (doc 08, IC-06). The rule checks that configuration and the energy balance at the measurement points, so that an undeclared or mismeasured battery path shows.
3. **Input requirements.** Configuration version: `storage` (`none`, `dc_coupled`, `ac_coupled`), basis point, topology. Daily sums in mWh: `G` (basis), `C` (`BESS_CHARGE`), `D` (`BESS_DISCHARGE`), `A_out` and `A_in` (AC port of a hybrid inverter). `bess_capacity_mwh`. The night test of `DQ-010`.
4. **Detection logic.**

    ```text
    CONFIG  storage ≠ none and the basis point is downstream of a battery port,
            or an AGC exists on BESS_DISCHARGE, or on POC_EXPORT beside a GEN basis
    dc_coupled, per local day:  IN = G + D + A_in ;  OUT = A_out + C
                                tol = P.tol_ppm × IN / 10^6 + P.tol_abs_mwh
       OUTPUT_EXCEEDS_INPUT      OUT > IN + tol
       LOSS_HIGH                 IN − OUT > P.loss_max_ppm × IN / 10^6 + tol
    any window w of 1 to 30 days:
       DISCHARGE_EXCEEDS_CHARGE  D_w − C_w > bess_capacity_mwh + P.tol_ppm × max(D_w, C_w) / 10^6
    night slot:  NIGHT_OUTPUT    A_out > D + d
    UNDECLARED_STORAGE           storage = none and E(GEN_AC) > d in night slots on ≥ 3 of 7 days
    ```

5. **Threshold methodology.** `tol_ppm`: the summed declared limits of the instruments in the balance; with unclassed inverter or battery values, provisional 50,000. `loss_max_ppm`: provisional 250,000. `bess_capacity_mwh` from the data sheet. Fit: a dataset with PV, battery and AC channels, or the first 30 days of `ENV-C`. Whether the pilot inverter exposes separate registers is TO VERIFY (doc 06 §7, TV06-10).
6. **Severity.** `CONFIG`: `REJECT` of the configuration version, which is not activated (2.3, item 10). `LOSS_HIGH`: `WARN`. The others: `QUARANTINE`, applied as the hold `RECONCILIATION_FAILED` on the period (RC-2; 2.3, item 4); at T1 `WARN`, the battery values being unclassed.
7. **False-positive risk.** Drifting battery-management values; inverter standby consumption; an unmetered DC load or MPPT input; differing device clocks (hence daily sums).
8. **Required supporting evidence.** Single-line diagram signed at commissioning (doc 08, DC-11); the inverter's configuration export; raw registers of every port; a clamp measurement on site.
9. **Automatic or manual resolution.** Manual; a refused configuration needs a new signed version.
10. **Unit test.** Given `G` 20,000,000, `D` 6,000,000, `A_in` 1,000,000, `C` 5,000,000, `tol_ppm` 50,000 and `tol_abs_mwh` 50,000; when `A_out` is 21,000,000; then `IN` 27,000,000 and `OUT` 26,000,000: pass. When `A_out` is 24,500,000, `OUT` 29,500,000 > 28,400,000: `OUTPUT_EXCEEDS_INPUT`.
11. **Adversarial test.** An owner declares no storage, meters a hybrid inverter's AC output as `GEN_AC`, charges from the grid at night and discharges only by day. The test asserts that this rule stays silent, that `SA-001` flags days above the irradiance band, and that the case falls to third-party commissioning (section 9).

### 5.12 DQ-025 Grid electricity classified as renewable generation

Deterministic. Relation: new; a grid meter exists only as a design item (`QWATT:docs/VERIFICATION-MODEL.md:50`). Status: `Proposed`; slot-level distributor data `Requires external integration`.

1. **Rule ID.** `DQ-025`.
2. **Description.** Detects network energy recorded at a generation point: a swapped channel, reverse flow through a register that ignores direction, a grid-charged battery behind the basis point, or network energy looped through the generation meter. Under net billing the distributor's meter is reported to measure injection and withdrawal, not generation [R5:S69] (snippet-level, TO VERIFY), and the net-billing article of the electricity law, as amended to include storage, lets users inject energy they generated or stored [R1:F6] [R1:F14] (fetched, third-party mirrors of the law; TO VERIFY against the official text), so an injection alone does not show renewable origin.
3. **Input requirements.** Slot energies on a common grid: `G` (basis), `I` (`POC_IMPORT`), `X` (`POC_EXPORT`), `C`, `D`; `load_cap_mw` (contracted capacity or main-breaker rating); the profile's `register_kind`; the night test of `DQ-010`.
4. **Detection logic.**

    ```text
    CONFIG                  basis code ∉ {GEN_AC, GEN_DC, POC_EXPORT}, or direction ≠ export (RS-11),
                            or register_kind ≠ export_only where reverse flow is possible
    import and export are never netted: two registers, two measurement points
    EXPORT_EXCEEDS_SOURCES  X > G + D + d
    L = G + I + D − X − C                                      # implied consumption; G, D, C on the AC side
    dc_coupled hybrid (G, D, C on the DC side): the AC port replaces them:
                            EXPORT_EXCEEDS_SOURCES  X > A_out + d ;  L = A_out − A_in + I − X
    BALANCE_NEGATIVE        L < −tol
    LOAD_OVER_CAPACITY      3600 × (L − tol) > load_cap_mw × dt_s
    IMPORT_AS_GENERATION    on ≥ P.n night slots: E(basis) > floor and abs(E(basis) − I) ≤ d
    grid charge: where A_in > d and C > d, C_grid = min(C, A_in) ; discharge is attributed to it first (doc 08, IC-07)
    ```

5. **Threshold methodology.** `d` and `tol` as in `DQ-015` and `DQ-024`; `load_cap_mw` from connection documents (TV06a-10); `n` provisional 6. Fit: a dataset with generation, import and export channels, or `ENV-C`. Without distributor interval data only the monthly bound RC-3 runs; access is TO VERIFY (doc 06 §7, TV06-03).
6. **Severity.** `CONFIG`: `REJECT` of the configuration version (2.3, item 10). `EXPORT_EXCEEDS_SOURCES`, `BALANCE_NEGATIVE`: `QUARANTINE`, applied as the hold `RECONCILIATION_FAILED` on the period. `LOAD_OVER_CAPACITY`, `IMPORT_AS_GENERATION`: `QUARANTINE` of the basis-point slots. Without `POC` data: `NOT_EVALUABLE` (`INFO`), stated in the evidence statement; T4 is out of reach.
7. **False-positive risk.** Another slot length at the distributor's meter (sums use the coarser grid); per-phase registering on three-phase meters (TO VERIFY: distributor; doc 06 §7, TV06-16); an unmetered generator.
8. **Required supporting evidence.** Distributor interval data or bills; single-line diagram; photographs of the wiring between inverter, generation meter and board; the inverter's charger and export settings.
9. **Automatic or manual resolution.** Manual.
10. **Unit test.** Given `dt_s` 900, `load_cap_mw` 10,000,000 (2,500,000 mWh per slot) and `tol` 0; when `G` is 1,000,000, `I` 50,000 and `X` 600,000; then `L` 450,000: pass. When `I` is 3,200,000 and `X` 100,000, `L` 4,100,000: `LOAD_OVER_CAPACITY`.
11. **Adversarial test.** Network energy is looped through the generation meter by day, adding 20 % to `G` and `I` while `L` stays plausible. The test asserts that this rule passes and that `DQ-015` quarantines, the inverter not having seen the added energy. With the second source falsified too, section 9 applies.

## 6. Additional deterministic rules DQ-026 to DQ-032

These rules complete the catalogue beyond the brief's list. `DQ-026` and `DQ-027` report the schema constraints of doc 06 §4.7. Every constraint has a rule that reports it or judges its flag:

|Constraint of doc 06 §4.7|Failure there|Reported or judged by|
|---|---|---|
|RS-01, RS-04, RS-05, RS-06, RS-09, RS-12, RS-14|`REJECTED_SCHEMA`|`DQ-026`|
|RS-07 (unit)|`REJECTED_SCHEMA`|`DQ-026`; a scale error behind a correct declaration is `DQ-004`|
|RS-08 (time without offset or zone)|`REJECTED_SCHEMA`|`DQ-026`; a wrong but declared zone is `DQ-006`|
|RS-11 (direction, zone)|`REJECTED_SCHEMA`|`DQ-026`; the configuration behind it is `DQ-025` and `DQ-032`|
|RS-02, RS-15|`REJECTED_AUTH`|`DQ-027`|
|RS-03 (serial number, firmware)|accepted, flagged|`DQ-020`, `DQ-021`|
|RS-10 (reading time after receipt)|accepted, flagged|`DQ-030`, class `FUTURE`|
|RS-13 (calibration reference)|accepted, flagged|`DQ-029`|

### 6.1 DQ-026 Schema or canonical-form violation

Deterministic. Relation: extends the door refusals `ingest.schema_invalid`, `ingest.not_integer`, `ingest.spec_mismatch`, `ingest.raw_missing` and `ingest.raw_mismatch` (`QWATT:batch/assemble.js:144-165`, `QWATT:protocol/reasons.json:10-14`) and the canonical form (`QWATT:protocol/evidence.js:31-54`). Status: `Partially implemented` (door refusals tested); the gate engine alone accepts a record with an unknown field (`QWATT:protocol/conformance/cases.json:171`).

1. **Rule ID.** `DQ-026`.
2. **Description.** Reports each failed schema constraint with its own code: RS-01, RS-04 to RS-09, RS-11, RS-12, RS-14.
3. **Input requirements.** The stored raw evidence object; adapter version and profile; schema version.
4. **Detection logic.**

    ```text
    store the raw bytes, then parse
    refuse before reading any field: a duplicate key; a number with a fraction or exponent, or outside the
       safe-integer range; register_mwh not a string of 1 to 19 decimal digits without sign or leading zero;
       invalid UTF-8; a missing key where null is required
    for c in RS-01, RS-05, RS-04, RS-06, RS-07, RS-08, RS-09, RS-11, RS-12, RS-14:
       first failure → (DQ-026, c), reading REJECTED_SCHEMA
    RS-06: v = reported_value × 10^k in decimal arithmetic, k set by reported_unit (kWh to mWh: 6)
           v whole:      the canonical integer must equal v
           v not whole:  the canonical integer must equal v under the rounding rule the device profile declares
                         (truncation toward zero for a cumulative register; round-half-to-even for interval
                         and power values) ; no declared rule → refused
    a canonical form supplied by the sender must equal the platform's canonical bytes (ADR-013, doc 09)
    ```

5. **Threshold methodology.** None: binary tests. On `ENV-B` the refusals per constraint are counted when a dataset is loaded; a constraint refusing a whole dataset points to the adapter. The existing converter clamps negative values and rounds to 0.1 W before the door (`QWATT:batch/datasets/pvdaq.js:105-107`); under RS-06 an adapter carries the source value unchanged in `reported_value`, and the only rounding is the one rule the device profile declares.
6. **Severity.** `REJECT` (`REJECTED_SCHEMA`), all tiers.
7. **False-positive risk.** Version skew between gateway and platform; a device resolution finer than 1 mWh in a profile that declares no rounding rule; a leap-second timestamp.
8. **Required supporting evidence.** None releases a refused reading; the raw object and the error list are kept.
9. **Automatic or manual resolution.** Automatic. A corrected adapter or profile (doc 11 §9.1) parses the same raw object into a new reading.
10. **Unit test.** Given `reported_unit` kWh and a register reading whose `reported_value` is "12.3456789" (12,345,678.9 mWh). When the profile declares no rounding rule: `REJECTED_SCHEMA`, code RS-06, nothing rounded. When the profile declares truncation: `register_mwh` "12345678" is accepted and "12345679" is refused under RS-06. For an interval value under round-half-to-even, 2.5 mWh gives 2 and 3.5 mWh gives 4.
11. **Adversarial test.** A sender submits `{"energy_mwh":1000,"energy_mwh":900000}` so that signature check and accounting read different values. The test asserts refusal on the duplicate key, and of `1e3` and `1000.0`.

### 6.2 DQ-027 Signature or authentication failure

Deterministic. Relation: new for readings. Nothing is signed at ingestion today, and the HTTP adapter has no authentication and listens on the loopback address (`QWATT:ingest/adapters/http.js:134`). Status: `Proposed`.

1. **Rule ID.** `DQ-027`.
2. **Description.** Reports failures of RS-02 and RS-15, of transport authentication and of the spool chain.
3. **Input requirements.** Transport credentials; `r.signature`; the key registry with state and binding per `key_…`; segment headers (doc 06 §4.3).
4. **Detection logic.**

    ```text
    transport: client certificate, or signed request with time within ±P.fresh_s and an unused nonce ; else refused
    RS-02:     site_id, device_id, measurement_point_id bound to each other at the reading time ; else REJECTED_AUTH
    RS-15:     required signature absent → REJECTED_AUTH
               key = registry[key_id], bound to this gateway or device ; alg = the key's registered algorithm
               gateway: Ed25519 over the domain-separated hash of canonical(r without signature and received_at)
               device:  over the raw bytes named by raw_ref
    key state is tested at received_at, never at a time written inside the signed reading (doc 06 §4.3):
               suspended or revoked at received_at → REJECTED_AUTH, whatever times the reading carries
               revoked later: readings already ACCEPTED keep their state ; where they were first anchored at or
                  after the recorded compromise time, their intervals receive the hold KEY_REVOKED
                  (doc 06 §4.3, §5.2; doc 11, KR-1, KR-2)
               replaced by rotation: see field 7
    spool:     number and previous-segment hash continue the held chain (a fork is DQ-019)
    ```

5. **Threshold methodology.** `fresh_s` provisional 300 (doc 06 §4.9): the clock allowance of `DQ-005` plus network delay (which value of `DQ-005` is meant is open, TV06a-16); fitted on the gateway clock-offset log in `ENV-C`. `ENV-B` has no transport.
6. **Severity.** `REJECT` (`REJECTED_AUTH`). Where no signature is required, absence is `INFO` with tier cap T1.
7. **False-positive risk.** A key rotated on the gateway before the registry; an expired certificate; a canonicalisation difference between versions. Spool segments signed with a key that was valid when they were written and delivered after a routine rotation: doc 06 §4.3 and doc 05a §7.2 require the spool to be drained before a rotation, because under doc 09 §7.2 the earlier key is not valid for a segment delivered after it; a rotation made without draining loses the time resolution of that back-fill, and the quantity is recovered from the register (TV06a-21).
8. **Required supporting evidence.** None releases a refused reading; the attempt, key ID and raw object are kept, and the gateway sends again once the cause is fixed.
9. **Automatic or manual resolution.** Automatic; key enrolment and revocation are manual (doc 11 §7).
10. **Unit test.** Given a reading signed by an active key; when `register_mwh` is changed from "1000000" to "1000001" after signing; then `REJECTED_AUTH`. The same when a valid signature comes from a key bound to another site's gateway. Given a key revoked at 2026-08-10T12:00:00Z; when a segment arrives at 12:05:00Z whose readings are dated 9 August; then `REJECTED_AUTH`: the dates inside the segment do not count.
11. **Adversarial test.** A holder of a valid key for one site sends readings naming another site's device. The test asserts that the binding chain of key, source, site and device refuses them; likewise a stripped signature and a switched `alg`.

### 6.3 DQ-028 Interval misalignment or partial coverage

Deterministic. Relation: extends `ingest.off_grid` and `ingest.overlap` (`QWATT:batch/assemble.js:151-153`, `QWATT:batch/assemble.js:158-160`), the `dt_s` tests of G0 (`QWATT:assets/qwatt-gates.js:128-133`) and the builder's dropout rule (`QWATT:ingest/lib/normalize.js:146-150`). Status: `Partially implemented` (tested).

1. **Rule ID.** `DQ-028`.
2. **Description.** Reports an interval that overlaps another, has boundary readings far from its boundaries, is only partly covered by samples, is a coarse interval that crosses an hour boundary, or is a coarse interval too long for its use.
3. **Input requirements.** Reading times; slot length; poll period; samples per slot; the flag `coarse` (N-3).
4. **Detection logic.**

    ```text
    OVERLAP           two ACCEPTED energy_interval readings of one channel share time and differ in key
                      (bounds off the grid are refused earlier: RS-09)
    BOUNDARY_SKEW     register_delta slot [s, e) with boundary reading times ts, te:
                      max(s − ts, e − te) > P.max_skew_s ; energy moved to a neighbour ≤ cap_mw × skew / 3600
    PARTIAL_COVERAGE  a sample gap > P.max_gap_s, or first sample after s + P.max_gap_s, or last before e − P.max_gap_s
                      coverage_ppm = covered seconds × 10^6 / dt_s
    CROSSES_HOUR      coarse interval [s, e) with s / 3600 ≠ (e − 1) / 3600        # no hourly resolution (doc 07, HQ-2)
    COARSE_TOO_LONG   coarse interval with dt_s > P.max_coarse_s
    ```

5. **Threshold methodology.** Provisional: `max_skew_s` one poll period or `dt_s / 30`, whichever is larger; `max_gap_s` three sample periods, as today (`QWATT:ingest/lib/normalize.js:83`); `max_coarse_s` 3,600, today's longest interval (`QWATT:protocol/gates.spec.json:71`). `ENV-B` fits coverage only (the dataset lacks 22 minutes, `QWATT:datasets/README.md:10`); poll jitter is measured in `ENV-C`.
6. **Severity.** `OVERLAP`: `QUARANTINE` of both. `BOUNDARY_SKEW`: `WARN`. `PARTIAL_COVERAGE`: `QUARANTINE` for `integrated_power` energy, `INFO` where samples only support `DQ-016`. `CROSSES_HOUR`: `INFO`, with the flag doc 07 reads: under its rule HQ-2 a coarse interval that crosses an hour boundary has no hourly resolution, whatever its length, and counts in period totals only. `COARSE_TOO_LONG`: `WARN`; it enters a lot only if the completeness report names the evidence of device continuity over the gap (doc 06 §5.4, N-3). A coarse interval that contains night slots is also judged by `DQ-010` (`NIGHT_SPAN`, `QUARANTINE`), and the higher severity applies (2.3).
7. **False-positive risk.** Poll jitter under load; a gateway restart; a load profile aligned to a local clock.
8. **Required supporting evidence.** Gateway poll log; raw frames with their times; the outage record.
9. **Automatic or manual resolution.** Flags automatic; `OVERLAP` manual.
10. **Unit test.** Given `dt_s` 300, a sample period of 10 s and `max_gap_s` 30; when 22 samples arrive from `s` to `s` + 210 s and none after; then coverage is 700,000 ppm: `PARTIAL_COVERAGE`. Today such edge slots are refused under the energy/power code (repository audit, experiment N; doc 02 §1).
11. **Adversarial test.** Every boundary is shifted by 150 s to move energy into a neighbouring hour. The test asserts that off-grid interval readings are refused (RS-09), that register reads show `BOUNDARY_SKEW`, and that withheld boundary reads end as a coarse interval flagged `CROSSES_HOUR`, outside hourly use, and as `COARSE_TOO_LONG` beyond 3,600 s. A coarse interval from 10:55 to 11:05 is `CROSSES_HOUR` at 600 s; one from 10:00 to 11:00 is not.

### 6.4 DQ-029 Expired or missing calibration reference

Deterministic. Relation: new; the repository holds no calibration data. Status: `Proposed`; the certificates `Requires external integration`.

1. **Rule ID.** `DQ-029`.
2. **Description.** An interval offered at T3 or above must rest on a calibration record valid for that meter at that time (RS-13; doc 06 §3.9). The result lowers the tier, never the energy.
3. **Input requirements.** `calibration_ref` of the boundary readings; the record: serial number, laboratory, accreditation number, results, uncertainty, document hash, `valid_from`, `valid_until`; the events of `DQ-018`, `DQ-021` and `DQ-032`.
4. **Detection logic.**

    ```text
    MISSING       calibration_ref null, or no record on file
    SERIAL        record.serial ≠ dev.serial
    NOT_YET       interval_start < valid_from
    EXPIRED       interval_end > valid_until
    UNDETERMINED  no validity stated and no policy value set
    VOIDED        a later seal, firmware, repair or relocation event is unreviewed
    REUSED        the document hash is bound to another dev_…
    any of these → tier cap T2 ;  EXPIRING: valid_until − interval_end < P.notice_days × 86,400
                                  # judged at the interval's own time: the engine reads no clock (2.1)
    validity dates are local: valid_until is the end of that day in the site zone,
    converted with the stored tzdata version
    ```

5. **Threshold methodology.** No general recalibration interval was found (doc 06 §3.9): `valid_until` comes from the certificate, the auditor's or issuer's requirement, or a policy value the founders must set (TO VERIFY: laboratory, production auditor); until then the result is `UNDETERMINED`. `notice_days` provisional 60. Nothing is fitted on `ENV-B`.
6. **Severity.** `INFO` with the cap; `EXPIRING`: `WARN`. A record later found invalid leads to re-assessment of the lots approved on it (doc 06 §5.8).
7. **False-positive risk.** A serial number printed with a prefix; a date read in the wrong zone.
8. **Required supporting evidence.** Certificate file and hash; laboratory and accreditation number; results with uncertainty and traceability [R5:S50] [R5:S51] (snippet-level, TO VERIFY).
9. **Automatic or manual resolution.** The cap is automatic; a new record is filed by the `meter_operator` and checked by the verifier.
10. **Unit test.** Given `valid_until` 2027-01-14 and a stored tzdata version giving UTC−3 for that date (last valid instant 2027-01-15T03:00:00Z); when slots end at 03:00:00Z and 03:05:00Z; then the first keeps T3 and the second is `EXPIRED`: T2.
11. **Adversarial test.** The certificate of another meter of the same model is filed. The test asserts `SERIAL` against the read-back and `REUSED` on the hash. A forged document passes (section 9).

### 6.5 DQ-030 Delivery lag and late data

Deterministic. Relation: extends the `clock_skew_s` test of G0 (`QWATT:assets/qwatt-gates.js:134-135`): one optional number, limit 7,500 s (`QWATT:protocol/gates.spec.json:54`), absent counted as zero (`QWATT:assets/qwatt-gates.js:126`). Status: `Partially implemented` (tested).

1. **Rule ID.** `DQ-030`.
2. **Description.** Classifies the distance between a reading's own time and `received_at`. Today one number mixes clock error with delivery delay: a feed more than 7,500 s behind is refused whole (`QWATT:live/README.md:63-65`), and an interval dated 2031 without the number was accepted (repository audit, experiment M; doc 02 §1). `DQ-005` judges the device clock against the gateway clock; this rule judges lag.
3. **Input requirements.** `interval_end`, `device_ts`, `observed_at`, `received_at`; delivery in a verified spool segment or a declared back-fill; the device profile's own UTC offset.
4. **Detection logic.**

    ```text
    t = interval_end, else device_ts, else observed_at ;  lag = received_at − t      # seconds
    FUTURE          lag < −P.future_s
    ON_TIME         −P.future_s ≤ lag ≤ P.live_s
    LATE            P.live_s < lag ≤ settle_s, in a verified spool segment or a declared back-fill
    LATE_UNCHAINED  lag > P.live_s otherwise
    AFTER_SETTLING  lag > settle_s                                                   # DQ-023 if the slot is in a lot
    off as DQ-005 defines it (same-poll clock reading, or the session's recorded clock difference):
    WHOLE_HOUR      abs(off) ≥ 1800 and off within P.whole_hour_s of a multiple of 3600 → DQ-006, DQ-007
                    otherwise off is the input of DQ-005
    ```

5. **Threshold methodology.** Provisional: `future_s` 120, set against the clock allowance of `DQ-005`: it lies between `drift_warn_s` 60 and `drift_max_s` 180, and which of the two it should follow is open (TV06a-16); `live_s` 900; `settle_s` 259,200 for gateway data and 604,800 for operator data (doc 06 §4.3); `whole_hour_s` 180, borrowed from a reported rule: a third-party summary of the 2026 connection norm for medium-voltage small distributed generators gives a meter clock at UTC−3 all year with at most three minutes' deviation [R1:F20] (fetched, third party; not verified in the norm, TO VERIFY: CNE) [R1:S12] (snippet-level). Such a meter differs from the site zone whenever the zone is not at UTC−3: the device profile declares the device's own offset, and `device_ts` is never converted with the site zone. Fit: the lag distribution of `ENV-C` gateway logs; `ENV-B` files carry no receive time.
6. **Severity.** `FUTURE`: `QUARANTINE`. `LATE`, `AFTER_SETTLING`: `INFO`, flagged late. `LATE_UNCHAINED`: `WARN` at T1, `QUARANTINE` from T2. `WHOLE_HOUR`: `WARN` and hand-over.
7. **False-positive risk.** Back-fill after a long outage; a platform outage; a gateway clock reset to its epoch after power loss.
8. **Required supporting evidence.** The spool chain; gateway clock-offset log; outage record.
9. **Automatic or manual resolution.** The classes are automatic; `FUTURE` and `LATE_UNCHAINED` are manual.
10. **Unit test.** Given reading time 2026-08-01T12:00:00Z; when it is received at 12:00:20Z; then `ON_TIME`. Received at 2026-08-02T18:00:00Z in a verified segment: `LATE` (108,000 s ≤ 259,200). A reading dated 2031: `FUTURE`. `off` −3,598 s: `WHOLE_HOUR`.
11. **Adversarial test.** Data are held back until the day's weather is known, then delivered fabricated as a back-fill. The test asserts that they are `LATE`, never `ON_TIME`, and that `SA-003` marks them as received after the reference was public.

### 6.6 DQ-031 Quantity above the method its tier permits

Deterministic. Relation: new. Both shipped maps integrate power at the gateway (`QWATT:ingest/maps/pzem-017.json:19`, `QWATT:ingest/maps/epever-tracer.json:20`); today's record has no tier or method field. Status: `Proposed`.

1. **Rule ID.** `DQ-031`.
2. **Description.** A tier from T2 requires energy from the meter's own register (ADR-006; doc 06 §3.9). The rule derives the tier a method permits and detects integrated power presented as register energy. One registry's help page does not accept inverter data, estimates or calculations as data sources [R5:F4] (fetched).
3. **Input requirements.** `energy_method`, `measurement_type`, `status`; the profile's register address and `step_mwh`; register readings; power samples; the tier claimed by a site profile or a lot proposal.
4. **Detection logic.**

    ```text
    from T2: energy_method ∈ {register_delta, device_interval}, readings measured,
             device_interval bracketed by register reads (N-4)
    METHOD_ABOVE_TIER  claimed tier > the tier the method permits
    OFF_STEP           (B_i − B_(i−1)) mod step_mwh ≠ 0
    EQUALS_INTEGRAL    register differences equal the integer integral of the samples (N-5)
                       in ≥ P.n consecutive slots with E > 0
    ADDRESS            the raw frame named by raw_ref does not hold the profile's register address
    ```

5. **Threshold methodology.** `step_mwh` from the device document: the bench maps record 1 Wh and 10 Wh (`QWATT:ingest/maps/pzem-017.json:22`, `QWATT:ingest/maps/epever-tracer.json:23`). `n` provisional 12: an independent register and a sample integral do not agree exactly slot after slot. Fit: the longest natural run of equality on a dataset with both channels, plus margin.
6. **Severity.** The derived tier always applies (`INFO`). `METHOD_ABOVE_TIER`: `REJECT` of the lot draft, which is not proposed (2.3, item 10). The others: `QUARANTINE`.
7. **False-positive risk.** A register step that changes with firmware or a scale-factor register; an adapter conversion that leaves non-multiples.
8. **Required supporting evidence.** The device document stating register resolution; raw frames; the profile hash.
9. **Automatic or manual resolution.** Tier derivation automatic; quarantines manual.
10. **Unit test.** Given `step_mwh` 1,000; when the register reads 5,000,000, 5,012,000 and 5,024,417; then 12,417 leaves 417: `OFF_STEP`. Given `integrated_power` intervals; when a lot is proposed at T2; then `METHOD_ABOVE_TIER`.
11. **Adversarial test.** A gateway integrates power, rounds to the step and writes `register_mwh`. The test asserts `EQUALS_INTEGRAL` when samples are sent, the T1 cap of `DQ-016` when they are withheld, and `ADDRESS` or RS-14 when the raw frames lack the register. Forged raw frames are the fabrication case of section 9.

### 6.7 DQ-032 Measurement-point configuration change

Deterministic. Relation: new. Capacity, coordinates and thresholds are constants of two profiles (`QWATT:protocol/gates.spec.json:47-82`). Status: `Proposed`.

1. **Rule ID.** `DQ-032`.
2. **Description.** Any change to what a measurement point measures must arrive as a signed configuration version before the data it governs: device binding, point code, transformer ratio, register map, unit, slot length, capacity, topology, coordinates, tilt, azimuth, zone.
3. **Input requirements.** Configuration versions with `effective_from` and evidence-log time; readings; open comparison periods.
4. **Detection logic.**

    ```text
    CONFIG_MISMATCH  r.source.profile, r.reported_unit, r.measurement_point or r.direction ≠ the version effective at t
    BACKDATED        a version logged later than its effective_from
    STRADDLES        a slot containing effective_from
    on activation:   a comparison period as in DQ-021 ; the baselines of DQ-015, SA-001, SA-002 and SA-005 are reset
                     by signed parameter change ; after a capacity or topology change DQ-024 and DQ-025 run again
                     and eligibility is flagged for re-assessment (doc 08)
    fields without metrological effect are exempt by a fixed list
    ```

5. **Threshold methodology.** None for the events; the comparison period is that of `DQ-021`. Nothing is fitted on `ENV-B`.
6. **Severity.** `CONFIG_MISMATCH`: `REJECT` of the reading (`REJECTED_SCHEMA`) where RS-07 or RS-11 says so, otherwise `QUARANTINE`. `BACKDATED`: `QUARANTINE` between `effective_from` and the log time. `STRADDLES`: `QUARANTINE` of the slot. A change logged in time: `INFO`, tier cap T1 for the period.
7. **False-positive risk.** A clerical correction; a change made on site while the gateway was offline.
8. **Required supporting evidence.** Work order; photographs; a new single-line diagram; a new commissioning record for a meter or transformer change. Whether a capacity change needs a new installation declaration is TO VERIFY (SEC; authorised installer); the declaration procedure is described at [R1:S7] (snippet-level, TO VERIFY).
9. **Automatic or manual resolution.** Manual release.
10. **Unit test.** Given a transformer-ratio change with `effective_from` 2026-07-01T15:00:00Z; when it is logged at 2026-07-03T12:00:00Z; then `BACKDATED`: 540 slots of 300 s are quarantined.
11. **Adversarial test.** Registered capacity is doubled just before inflated data, so that `DQ-017` passes. The test asserts that the version is not activated without commissioning evidence and the signatures its tier requires. A false record signed by a colluding installer passes (section 9).

## 7. Statistical anomaly detectors SA-001 to SA-005

### 7.1 Limits common to all detectors

A detector is statistical when its decision depends on a distribution estimated from data, not only on a physical or registered bound (2.8).

- **Outcome ceiling.** `INFO`, `WARN` or `QUARANTINE` for review (I-3, or a hold). A detector never rejects and never approves; a `technical_verifier` signs the release or rejection (I-5, I-6).
- **No machine learning** (ADR-014). Each detector is a fixed formula with few parameters. Baselines are estimated once on a stated window, frozen in the signed parameter set and changed only by a signed re-baseline, so each decision can be recomputed. Nothing learns online.
- **Integers.** Correlations are compared as squares by cross-multiplication; a standard deviation uses the integer square root.
- **Shadow period.** Until its thresholds are fitted and signed, a detector records at `INFO` only. Deterministic rules differ: they act on provisional defaults.
- **Alarm budget.** Thresholds are fitted to a false-alarm target the founders must set (provisional: one quarantined day per site in 200 days per detector); detection is measured on faults seeded into `ENV-B` data.
- **Persistence.** Doc 06 treats the irradiance comparison RC-5 as advisory, never a hold alone; `SA-001`, `SA-003` and `SA-005` quarantine only on persistence or coincidence.

### 7.2 SA-001 Irradiance envelope and performance-ratio band

Statistical; the clear-sky ceiling is geometric but rests on a model and shares the outcome ceiling. Relation: legacy V4 sun witness (`QWATT:mining-rig/validators.js:167-196`), deferred gate G4 (`QWATT:protocol/gates.spec.json:115-121`), RC-5 of doc 06. Status: `Proposed`; the irradiance feed `Requires external integration`.

1. **Rule ID.** `SA-001`.
2. **Description.** A slot must not exceed what a clear sky could deliver to the registered array; a day's performance ratio must lie in the band fitted for the site.
3. **Input requirements.** Coordinates, tilt, azimuth, `dc_nameplate_mw`; slot energies at the basis point; a named clear-sky model giving plane-of-array irradiance `G_cs`, rounded to whole W/m² and stored with the decision, because the model is floating-point arithmetic and the rule is not; reference irradiation `H_d` (whole Wh/m² per local day) from satellite or reanalysis data kept as raw evidence (provider TO VERIFY: doc 06 §7, TV06-12). Local days use the site zone and the stored tzdata version.
4. **Detection logic.**

    ```text
    slot, sun elevation > P.el_min:
       ABOVE_CLEAR_SKY if E × 3600 × 1000 × 10^6 > P.k_cs_ppm × dc_nameplate_mw × G_cs × dt_s
    day:  PR_HIGH if E_day × 1000 × 10^6 > P.pr_hi_ppm × dc_nameplate_mw × H_d
          PR_LOW  if E_day × 1000 × 10^6 < P.pr_lo_ppm × dc_nameplate_mw × H_d
          recorded: E_exp = dc_nameplate_mw × H_d / 1000 ;  PR_ppm = E_day × 10^6 / E_exp
    ```

5. **Threshold methodology.** `k_cs` covers model error and cloud enhancement: provisional 1,250,000, with `el_min` 10°. Provisional band 0.40 to 1.28: the legacy witness band of 0.5 to 1.6 after its derate of 0.8 (`QWATT:protocol/gates.spec.json:60`). Fit: the daily ratio per calendar month on `ENV-B` sites with a reference series; 1st to 99th percentile, widened by the provider's stated daily uncertainty.
6. **Severity.** `ABOVE_CLEAR_SKY`: `QUARANTINE` for review. `PR_HIGH`: `WARN` on one day; `QUARANTINE` for review on 3 days in 7, or together with another result at `WARN` or above that day. `PR_LOW`: `INFO`. All tiers.
7. **False-positive risk.** Reference error under broken cloud or fog; cold clear days; wrong tilt, azimuth or capacity in the registry; trackers on a fixed-tilt model.
8. **Required supporting evidence.** The provider's data as raw evidence; the second source; maintenance records; a site inspection for persistence.
9. **Automatic or manual resolution.** Manual.
10. **Unit test.** Given `dc_nameplate_mw` 4,400,000, `dt_s` 300 and `k_cs_ppm` 1,250,000; when `G_cs` is 400 W/m² (ceiling 183,333 mWh); then `E` 180,000 passes and 220,000 is `ABOVE_CLEAR_SKY`. Given `H_d` 6,200 Wh/m² (`E_exp` 27,280,000) and a fixture `pr_hi_ppm` of 950,000; when `E_day` is 31,000,000; then 3.1 × 10^16 > 2.5916 × 10^16 (1,136,363 ppm): `PR_HIGH`. Under the provisional 1,280,000 the same day passes; `E_day` 35,000,000 (1,282,991 ppm) does not.
11. **Adversarial test.** A fabricated stream follows the clear-sky curve at 80 % daily. Replayed against 30 days of `ENV-B` irradiance with five overcast days, the test asserts `PR_HIGH` on those days. A stream modulated with the same public irradiance passes (section 9).

### 7.3 SA-002 Drift of the meter-to-second-source ratio

Statistical. Relation: new; it complements G3, whose fixed band cannot see drift inside it. Status: `Proposed`.

1. **Rule ID.** `SA-002`.
2. **Description.** A cumulative-sum control chart on the daily ratio of second source to primary meter, to find a small sustained shift that `DQ-015` passes.
3. **Input requirements.** Daily sums of `A` and `B` over slots with `A` between 30 % and 80 % of rating, which limits the effect of load on efficiency; baseline mean `mu` and standard deviation `sigma` from the first 30 qualifying days after commissioning or a signed re-baseline.
4. **Detection logic.**

    ```text
    x_d = ΣB × 10^6 / ΣA ;  z = x_d − mu ;  K = P.k × sigma ;  H = P.h × sigma
    C_up = max(0, C_up + z − K) ;  C_down = max(0, C_down − z − K)
    DRIFT_DOWN if C_down > H        # B/A falling: the primary reads more against the second source
    DRIFT_UP   if C_up > H
    change point = the day after the last day on which the firing sum was 0
    ```

5. **Threshold methodology.** `K` is half the smallest shift worth finding; `H` sets the false-alarm rate. Provisional `k` 0.5 and `h` 5: design defaults. Fit: replay two-instrument `ENV-B` data, count alarms per site-year for candidate `h`, take the smallest within the alarm budget; measure the delay on seeded shifts of 0.5 %, 1 % and 2 %. One month of public data is too short (TV06a-01).
6. **Severity.** An alarm: `QUARANTINE` for review from the change point, a hold where intervals are validated. An alarm inside a comparison period of `DQ-021` or `DQ-032` is attributed to that event. All tiers with a second source.
7. **False-positive risk.** Seasonal temperature and load mix; inverter derating; a firmware update of the second source.
8. **Required supporting evidence.** A reference-meter comparison on site or a calibration check; firmware and event history of both devices.
9. **Automatic or manual resolution.** Manual. The baseline is never re-estimated automatically, or a slow drift would be absorbed.
10. **Unit test.** Given `mu` 962,000, `sigma` 2,000, `K` 1,000 and `H` 10,000; when the daily ratios are 961,500, 960,800, 959,900, 959,000, 958,400, 958,000 and 957,600; then `C_down` is 0, 200, 1,300, 3,300, 5,900, 8,900 and 12,300: `DRIFT_DOWN` on day 7, change point day 2, every day inside the `DQ-015` band.
11. **Adversarial test.** With the parameters of the unit test, the primary is inflated by a sustained 0.3 %: the ratio falls to 959,122 (z = −2,878), the sum grows by 1,878 a day, and the test asserts an alarm on day 6 (11,268 > 10,000). At 0.08 % (ratio 961,231, z = −769, below `K`): no alarm in 400 days, the chart's documented blind zone. Both sources inflated alike give no signal (section 9).

### 7.4 SA-003 Day-shape correlation against irradiance

Statistical. Relation: new; it has the aim of legacy V4. Status: `Proposed`; the irradiance feed `Requires external integration`.

1. **Rule ID.** `SA-003`.
2. **Description.** On variable-sky days the generation profile should follow the reference irradiance; a stream that ignores the weather does not.
3. **Input requirements.** Per daylight slot at the reference's resolution, the clear-sky indices `x_i = E_i × 10^6 / E_cs,i` and `y_i = G_ref,i × 10^6 / G_cs,i`; at least `P.n_min` slots.
4. **Detection logic.**

    ```text
    cov = n × Sxy − Sx × Sy ;  vx = n × Sxx − Sx^2 ;  vy = n × Syy − Sy^2      # sums over the day
    NOT_DISCRIMINATING if vy < P.var_min × n^2         # clear or uniformly overcast day: no test
    SHAPE_MISMATCH     if cov ≤ 0 or cov^2 × 10^6 < P.r2_min_ppm × vx × vy
    LAG_3600           if the test fails at lag 0 and passes with x shifted by ±3600 s → DQ-006, DQ-007
    ```

5. **Threshold methodology.** The reachable correlation depends on the reference's resolution and error. Provisional `r2_min_ppm` 250,000 and `n_min` 8. Fit: the squared correlation on variable days for `ENV-B` sites with a reference; 1st percentile.
6. **Severity.** One day: `WARN`. Three evaluated days in 14: `QUARANTINE` for review. `LAG_3600`: `WARN` and hand-over. All tiers.
7. **False-positive risk.** Reference error at cloud edges; local shading; clipping or export limiting; an inverter outage.
8. **Required supporting evidence.** Reference data as raw evidence; a horizon and shading description; the inverter event log.
9. **Automatic or manual resolution.** Manual.
10. **Unit test.** Given y = 950,000, 970,000, 350,000, 300,000, 920,000, 960,000; when x is 800,000, 820,000, 300,000, 250,000, 780,000, 810,000; then the squared correlation is 999,877 ppm: pass. When x is constant at 800,000, `vx` and `cov` are 0: `SHAPE_MISMATCH`.
11. **Adversarial test.** The stream is modulated with the same public reference. The test asserts a pass (documented limit). Data logged as received before the reference was published cannot have been built from it; the test asserts that late deliveries (`DQ-030`) are marked as lacking this property. The publication delay is TO VERIFY (provider).

### 7.5 SA-004 Implausibly smooth or noise-free data

Statistical. Relation: legacy V5 smoothness test, a floor of 0.005 on the coefficient of variation of samples above 2 % of nameplate (`QWATT:mining-rig/validators.js:216-221`, `QWATT:protocol/gates.spec.json:40`, value at `QWATT:protocol/gates.spec.json:61`); constant values are accepted today (doc 02 §10.2). Status: `Proposed`.

1. **Rule ID.** `SA-004`.
2. **Description.** Measured power carries noise and quantisation; a generated or copied series often does not. Tests: zero second differences, a constant ratio between two sources, last-digit preference. Identical values are `DQ-013`.
3. **Input requirements.** Windows of `P.n` consecutive `power_sample` readings (`P.n_digits` for the digit test) between 2 % of rating and 98 % of the AC rating or export limit (clipping excluded); `ratio_ppm` per slot from `DQ-015`; the device model's own baseline for each statistic.
4. **Detection logic.**

    ```text
    d2_i = p_(i+1) − 2 × p_i + p_(i−1)
    SMOOTH         if count(d2_i = 0) × 10^6 > P.zero_max_ppm × (n − 2)
    DERIVED_RATIO  if max(ratio_ppm) − min(ratio_ppm) ≤ P.ratio_span_ppm over P.m consecutive slots with A > 10 × d
    DIGITS         over n = P.n_digits samples, o_j = count of last digit j of reported_value ;
                   fire if Σ_j (10 × o_j − n)^2 > P.chi2_max × 10 × n and the device baseline lies below it
                   # the chi-square statistic against ten equally likely digits, cross-multiplied
    ```

5. **Threshold methodology.** All three depend on resolution relative to signal; no universal value exists. Provisional: `n` 32, `zero_max_ppm` 800,000, `ratio_span_ppm` 100 over `m` 12, `chi2_max` 30, `n_digits` 200. The digit test needs its own, longer window: with 32 samples each digit is expected 3.2 times, too few for a chi-square statistic, and with 200 it is expected 20 times. For ten equally likely digits (nine degrees of freedom) a statistic above 30 has a probability of about 0.0004 (study computation). Real devices do not give equally likely digits, which is why the device baseline enters the test. Fit: 99th percentile of each statistic on `ENV-B` series quantised to the device's step, confirmed on the bench. `ENV-A` cannot fit it: the simulator's noise is a chosen uniform ±0.3 % and ±0.2 % (`QWATT:live/simulator.js:71-72`).
6. **Severity.** One window: `WARN`. `SMOOTH` or `DIGITS` in more than `P.w` windows of a day, or `DERIVED_RATIO` once: `QUARANTINE` for review. T0 data: `INFO`.
7. **False-positive risk.** A clear noon on a coarse register; internal averaging; a logger re-sampling one-minute means; a fixed set-point.
8. **Required supporting evidence.** Raw frames; the device's documentation on averaging; a short higher-rate capture on site.
9. **Automatic or manual resolution.** Manual.
10. **Unit test.** Given `n` 32 and `zero_max_ppm` 800,000; when 3 of 30 second differences are zero; then 100,000 ppm: pass. When the series is the audit's constant 100.0 W, 30 of 30: `SMOOTH`. A rounded clear-sky curve with 28 of 30: 933,333 ppm: `SMOOTH`. Digit test with `n_digits` 200: counts of 20 for every digit give 0; a series ending only in 0 or 5, 100 times each, gives a sum of 1,600,000 against a bound of 60,000 (statistic 800): `DIGITS`, where the device baseline is below the bound.
11. **Adversarial test.** The fabricator adds uniform noise, as the repository's simulator does. The test asserts that all three tests pass (documented limit); `SA-003` and the second source remain.

### 7.6 SA-005 Deviation from peers or from the site's own history

Statistical. Relation: new. Status: `Proposed`.

1. **Rule ID.** `SA-005`.
2. **Description.** Compares a day's specific yield with the site's own history and, given enough comparable sites, with peers; and looks for a day that nearly duplicates an earlier one.
3. **Input requirements.** `y_d = E_day × 1000 / dc_nameplate_mw` (mWh per W); the trailing 30 days and the same 31-day window of earlier years; at least 5 peers within `P.radius_km` of the same mounting class, as aggregates only (ADR-020); slot vectors of earlier days.
4. **Detection logic.**

    ```text
    OWN_HIGH     y_d × 10^6 > (10^6 + P.margin_ppm) × max(history)
    PEER_HIGH    y_d − median(peers) > P.k_mad × MAD(peers)                 # median absolute deviation
    NEAR_REPLAY  on a day SA-003 rates as variable: squared correlation of the day's clear-sky-index vector
                 with an earlier day's ≥ P.r2_dup_ppm, with ≥ P.m distinct values
    ```

5. **Threshold methodology.** Provisional: `margin_ppm` 100,000, `k_mad` 5, `r2_dup_ppm` 999,800, `m` 8. Fit: the repository's dataset note says several years of the same system are published (`QWATT:datasets/README.md:19`), enough for `OWN_HIGH` and `NEAR_REPLAY`; the peer test needs clustered sites (TV06a-01) and is inactive with one pilot site.
6. **Severity.** `OWN_HIGH`, `PEER_HIGH`: `WARN`; `QUARANTINE` for review when `SA-001` gives `PR_HIGH` that day. `NEAR_REPLAY`: `QUARANTINE` for review. All tiers.
7. **False-positive risk.** The first clear day after rain; added modules (`DQ-032`); a removed obstruction; peers with another tilt or microclimate.
8. **Required supporting evidence.** The irradiance reference; maintenance log; photographs; peer aggregates.
9. **Automatic or manual resolution.** Manual.
10. **Unit test.** Given a 30-day maximum of 5,900 mWh/W and `margin_ppm` 100,000; when a day yields 6,800; then 6,800 > 6,490: `OWN_HIGH`, `WARN`; with `PR_HIGH` that day: `QUARANTINE` for review.
11. **Adversarial test.** Generation is inflated by a constant 8 % from the first day. The test asserts no result: the history is inflated too, and 8 % lies inside peer spread (section 9, consistent bias).

## 8. Coverage matrix

"Today" is the verdict of doc 02 §10.2 on existing behaviour. The status class is that of the primary catalogue rule: `Partially implemented` means a precursor of the rule's own logic runs in today's pipeline and is tested in the sense of section 3; the rest of the rule is `Proposed`. No rule has run on data from a physical meter. The classes of `DQ-026` to `DQ-032` and `SA-001` to `SA-005` are in their classification lines.

| # | Topic of the brief | Rules, primary first | Existing gate or validator | Today | Status class |
|---|---|---|---|---|---|
| 1 | Missing intervals | `DQ-001`; `DQ-028` | Builder dropout rule; legacy V7 | Partial | `Partially implemented` |
| 2 | Duplicate readings | `DQ-002`; `DQ-019` | Door `ingest.duplicate_interval` | Covered | `Partially implemented` |
| 3 | Out-of-order readings | `DQ-003`; `DQ-019`; `DQ-030` | Door `ingest.out_of_order` | Covered | `Partially implemented` |
| 4 | Incorrect units | `DQ-004`; `DQ-026`; `DQ-031` | New | Absent | `Proposed` |
| 5 | Clock drift | `DQ-005`; `DQ-030` | G0 `clock_skew_s`; legacy V6 | Partial | `Partially implemented` |
| 6 | Time zone errors | `DQ-006`; `DQ-026`; `DQ-030`; `SA-003` | New | Absent | `Proposed` |
| 7 | Daylight saving transitions | `DQ-007`; `DQ-029`; `DQ-030`; `SA-003` | New | Absent | `Proposed` |
| 8 | Impossible power levels | `DQ-008`; `DQ-017` | G1, on interval energy | Covered | `Proposed` for `DQ-008`, which is new at sample level; the G1 test continues under `DQ-017` (`Partially implemented`) |
| 9 | Negative generation | `DQ-009` | G0; the builder clamps first | Partial | `Partially implemented` |
| 10 | Solar generation at night | `DQ-010`; `DQ-024`; `DQ-025`; `SA-001` | G2; legacy V2 | Covered | `Partially implemented` |
| 11 | Meter resets | `DQ-011`; `DQ-018`; `DQ-020` | New; negative difference clamped | Partial | `Proposed` |
| 12 | Counter rollover | `DQ-012` | New | Absent | `Proposed` |
| 13 | Stuck readings | `DQ-013`; `SA-004` | New | Absent | `Proposed` |
| 14 | Sudden unexplained changes | `DQ-014`; `SA-005` | Legacy V5; deferred G5 | Absent | `Proposed` |
| 15 | Meter and inverter disagreement | `DQ-015`; `SA-002` | G3; legacy V3 | Covered | `Partially implemented` |
| 16 | Energy and power inconsistency | `DQ-016`; `DQ-031` | G0 | Covered | `Partially implemented` |
| 17 | Capacity violations | `DQ-017`; `DQ-032` | G1; legacy V1 | Covered | `Partially implemented` |
| 18 | Sensor manipulation | `DQ-018`; `DQ-015`; `SA-002`; `SA-004` | Legacy V7, V4; deferred G6, G4 | Partial | `Proposed` |
| 19 | Replayed data | `DQ-019`; `DQ-027`; `SA-005` | Door slot check; legacy V6 | Partial | `Partially implemented` |
| 20 | Unauthorized device substitution | `DQ-020`; `DQ-027`; `DQ-032` | New | Absent | `Proposed` |
| 21 | Firmware changes | `DQ-021` | New | Absent | `Proposed` |
| 22 | Estimated readings | `DQ-022`; `DQ-031` | New | Absent | `Proposed` |
| 23 | Retroactive corrections | `DQ-023`; `DQ-030` | New | Absent | `Proposed` |
| 24 | Battery-related double counting | `DQ-024` | New | Absent | `Proposed` |
| 25 | Grid electricity classified as renewable generation | `DQ-025`; `DQ-024` | New | Absent | `Proposed`; distributor data `Requires external integration` |

The rules beyond the brief's list, for completeness:

| Rule | Subject | Existing gate, validator or refusal | Status class |
|---|---|---|---|
| `DQ-026` | Schema and canonical form | Door refusals `ingest.schema_invalid`, `.not_integer`, `.spec_mismatch`, `.raw_missing`, `.raw_mismatch` | `Partially implemented` |
| `DQ-027` | Signature and authentication | New | `Proposed` |
| `DQ-028` | Misalignment and partial coverage | Door `ingest.off_grid`, `ingest.overlap`; G0 `dt_s` tests; builder dropout rule | `Partially implemented` |
| `DQ-029` | Calibration reference | New | `Proposed`; certificates `Requires external integration` |
| `DQ-030` | Delivery lag and late data | G0 `clock_skew_s` | `Partially implemented` |
| `DQ-031` | Method above tier | New | `Proposed` |
| `DQ-032` | Configuration change | New | `Proposed` |
| `SA-001` | Irradiance envelope, performance ratio | Legacy V4; deferred G4 | `Proposed`; irradiance feed `Requires external integration` |
| `SA-002` | Ratio drift | New | `Proposed` |
| `SA-003` | Day shape against irradiance | New (aim of legacy V4) | `Proposed`; irradiance feed `Requires external integration` |
| `SA-004` | Smooth or noise-free data | Legacy V5 smoothness test | `Proposed` |
| `SA-005` | Peers and own history | New | `Proposed` |

Three limits of the matrix. Row 10 is rated covered by doc 02 because the night test runs and is tested; the accuracy of the solar function under it is a separate finding (4.10, field 5). Row 14 has a rule whose `STEP` class is close to empty under its provisional default (5.1). A status class says what runs in the repository on simulator input, declared files or one public dataset; none says a rule has been validated.

Where the rules of sections 5 to 7 act:

```mermaid
flowchart LR
    RD["Reading<br/>DQ-026, DQ-027, DQ-030"] --> IV["Interval<br/>DQ-014 to DQ-017, DQ-019,<br/>DQ-022, DQ-028, DQ-031"]
    EV["Device and configuration events<br/>DQ-018, DQ-020, DQ-021,<br/>DQ-029, DQ-032"] --> IV
    IV --> DY["Day and window<br/>DQ-024, DQ-025,<br/>SA-001 to SA-005"]
    DY --> LT["Lot<br/>DQ-023, tier caps, holds"]
```

## 9. What validation cannot detect

Rules compare data with data, with registered facts and with physics. They cannot establish a fact that no data in the system contradicts. The repository says so of its own model: binding an instrument to an installation is a physical commissioning act, and the model is not unforgeable by an operator with physical access (`QWATT:docs/VERIFICATION-MODEL.md:169-171`, `QWATT:docs/VERIFICATION-MODEL.md:176-178`).

| Case | Why the rules pass | Non-software control | What remains |
|---|---|---|---|
| A fabricated stream that obeys physics: built from public irradiance data with realistic noise, a consistent register and second source, signed with a valid gateway key | Capacity, night, ratio, balance, shape and noise tests hold by construction (adversarial tests of `DQ-016`, `DQ-020`, `SA-001`, `SA-003`, `SA-004`) | A measurement the fabricator does not control: distributor or system-operator data for the period (RC-3, RC-4; T4). Commissioning by a party independent of QWATT and of the owner. Unannounced visits by the independent auditor with a reference meter. Sealed enclosure; a gateway key held in hardware where available. Different persons as `site_owner`, `meter_operator` and `data_provider` (doc 11 §6) | Behind the meter the distributor's data bound generation without measuring it (doc 06 §3.9). Collusion of owner and installer |
| A consistent bias: meter, transformer ratio or scale factor wrong by a constant factor from the first day, or an error both sources share | Ratios and baselines are fitted on biased data (`DQ-015`, `SA-002`, `SA-005`); a bias inside the `DQ-015` band cannot be told from accuracy | A calibration certificate for that serial number from a laboratory accredited to ISO/IEC 17025, with results, uncertainty and traceability [R5:S50] [R5:S51] (snippet-level, TO VERIFY). A load test against a portable reference meter at commissioning. A witnessed parameter read-back. Periodic re-verification | A certificate concerns one instrument on one date, not its wiring. In 2026 the SEC is reported to have charged a distributor over more than 56,000 billing meters of one model, and then the bodies that certified it; no final sanction was found [R5:S76] [R5:S77] [R5:S78] (snippet-level, TO VERIFY) |
| A meter attached to a different array: a larger one, a neighbour's, or one array reported by two sites | The meter measures real solar energy correctly; nothing in its data names the array | A commissioning record binding serial numbers to the installation, with photographs and the installer's signature; from T3 a third-party signature (doc 06 §3.8). Site inspection against the single-line diagram. Owner declarations and registry checks for the asset (doc 08) | A false record signed by a colluding installer. The same array registered in a system QWATT cannot query |

Also outside validation: a stolen gateway key producing fresh readings (doc 10; doc 11 §7); whether a declared accuracy class is true (doc 06 §3.6); ownership and eligibility (doc 08); firmware reporting an old version (`DQ-021`); a forged calibration document (`DQ-029`).

Two consequences. No tier and no rule result makes a QWATT record a certificate (ADR-001). An evidence statement must list, per period, which rules ran, on which thresholds (`provisional` or `fitted`), which were not evaluable, and which controls of this section were in place (doc 09).

## 10. TO VERIFY list

Local identifiers are `TV06a-nn`; doc 17 consolidates them as `OQ-nn`. Section references name where the point arises.

| ID | Question | Who can answer |
|---|---|---|
| TV06a-01 | Which public datasets can serve `ENV-B` with (a) a cumulative register and independent power samples, (b) PV, battery and grid-exchange channels, (c) small rooftop arrays in central Chile, (d) several years of two-instrument data, (e) clustered sites for peers, (f) timestamps recorded in local civil time (2.7)? Under which licence? | Founders, by search; technical verifier (doc 13); dataset publishers; Coordinador |
| TV06a-02 | Provider, licence, resolution, stated daily uncertainty and publication delay of the irradiance reference (`SA-001`, `SA-003`) | Provider |
| TV06a-03 | Do the pilot meter and inverter expose status or tamper bits, a readable parameter block, serial number, firmware version, and separate PV, battery and grid registers? Is the calibration state of the bench module readable? Register width, step and update period? | Vendor documentation; bench test |
| TV06a-04 | Can the gateway's serial interface observe frames sent by another master on RS-485 (`FOREIGN_WRITE`)? | Bench test (founders) |
| TV06a-05 | Does a firmware change affect a type approval or a calibration certificate? Do the vendors update devices remotely? | Manufacturers; laboratory; production auditor |
| TV06a-06 | Validity period of a calibration certificate for QWATT's purposes (`DQ-029`) | Laboratory; I-REC(E) Issuer; production auditor; founders (doc 17) |
| TV06a-07 | Text of the PMGD connection norm on the meter clock: UTC−3 all year, three minutes, scope [R1:F20] [R1:S12]. Does the norm state 97 % availability for the meters of small distributed generators, and for which plants (4.1)? | CNE; Coordinador |
| TV06a-08 | History and announced changes of the daylight-saving rules for `America/Santiago`; which decree fixes the current transition dates, and until when (4.7). No registered source was retrieved: the dates in 4.7 are read from the tz database of the study environment and serve as test vectors, and no rule here depends on a specific date | The tz database; Ministerio de Energía; Diario Oficial |
| TV06a-09 | Slot-level access to distributor data for `POC_IMPORT` and `POC_EXPORT`; registering mode of three-phase meters (`DQ-025`) | Distributor; SEC; meter documentation |
| TV06a-10 | Authorised export and contracted capacity as stated in connection documents (`DQ-017`, `DQ-025`); whether a capacity change needs a new installation declaration (`DQ-032`) | Distributor; SEC; authorised installer |
| TV06a-11 | False-alarm targets, and confirmation or replacement of every provisional default in sections 4 to 7 | Founders (doc 17); `ENV-B` and `ENV-C` results |
| TV06a-12 | Cause of the 306 `plausibility.energy_power` refusals on the public dataset | Founders, by a re-run with coverage logged |
| TV06a-13 | Share of estimated data an issuer or auditor accepts in a production period (`DQ-022`) | I-REC(E) Issuer; production auditor |
| TV06a-14 | The metric and margin that count as a demonstrable advantage of a learned model over deterministic rules and simple detectors (2.8) | Founders with the technical verifier (doc 17) |
| TV06a-15 | What the datasheets of the pilot meter and of the gateway clock state on drift rate and clock steps; `rate_max_ppm` 100 and `step_tol_s` 5 are assumptions without a source (4.5) | Founders; vendor datasheets |
| TV06a-16 | Which value of `DQ-005` the allowances of `DQ-030` (`future_s` 120) and `DQ-027` (`fresh_s` 300) follow: `drift_warn_s` 60 or `drift_max_s` 180 (4.5, 6.2, 6.5) | Founders with the technical verifier; `ENV-C` clock-offset logs |
| TV06a-17 | Does measured data support a sample ceiling of 1.10 times the limit for samples of 60 s or less (4.8)? | Technical verifier; `ENV-B` and `ENV-C` data |
| TV06a-18 | Does the pilot inverter model allow a short AC overload? Which raw values do the pilot devices use for "not implemented" or overflow (4.8)? | Vendor datasheet and documentation; bench test |
| TV06a-19 | Register behaviour at the top of its range: does the bench module wrap at 10,000 kWh, stop, or run on to 2^32 Wh; where does the 32-bit accumulator type of the open models wrap; does a register restart from an older saved value after a power loss, and how old (4.11, 4.12)? | Manufacturer; SunSpec specification text; bench test |
| TV06a-20 | Accuracy of the existing solar-position function (`QWATT:assets/qwatt-gates.js:41-58`) against an independent ephemeris over a full year at the pilot latitude and at the latitude of the public dataset. This review's figures (solar time off by up to 600 s, elevation near the horizon by up to about 2°) come from a comparison with a standard low-precision formula in a scratch script, not from an ephemeris (4.10). Which algorithm is pinned in its place, with which accuracy bound | Founders; technical verifier; a committed comparison script (doc 16) |
| TV06a-21 | Is a spool segment signed with a gateway key that was valid when the segment was written accepted after a routine rotation of that key (not a revocation)? Settled for Version 1: no; the spool is drained before the rotation event is signed (doc 06 §4.3; doc 05a §7.2; doc 09 §7.2). Remaining: whether a grace period for the earlier key is wanted instead (6.2) | Founders; doc 15 |
| TV06a-22 | Maximum age of the gateway's last synchronisation for `clock_status` `synchronised`: `sync_age_max_s` 86,400 follows from an assumed drift of 100 ppm (4.5); doc 06 lists the value as open (TV06-13) | `ENV-C` clock logs; gateway clock datasheet |

## 11. Points for other documents

These points arise in this catalogue and belong to other documents, which should carry or confirm them.

1. **Doc 06, points now carried there.** Doc 06 in its current text carries what this catalogue needs from it: the trigger of I-2 waits for the day or night scope (§5.3); the hold `LATE_FINDING` for a finding after validation (§5.2); the tier cap (§3.9); the device profile fields for time convention, measuring range, sentinel values, `standby_mw`, `step_mwh`, `register_modulus_mwh` and the rounding rule (§3.8); the device event record `qwatt.device_event` for identity, firmware and parameter read-backs, status words and tamper inputs (§3.8); the proposer and the verifier of a quarantine release (I-5, AS-3), as doc 11 §4 requires. Doc 05a §4.2 carries the device event record in the storage model (`device_event`) and doc 09 §5.6 routes it to the site's evidence log.
2. **Doc 06 §5.4, N-6.** `DQ-011` and `DQ-012` refine N-6 with two further rollover conditions and a release formula for resets (4.11, 4.12); doc 06 refers to them.
3. **Doc 06 §5.4 and §5.5.** The rule doc 06 requests under N-4, for a load-profile series that does not sum to its bracketing register difference, is class `SERIES` of `DQ-016`. `DQ-015` states that the primary meter is authoritative and uses the deadband of RC-1 with its register-step term. RC-5 stays advisory: `SA-001` on a single day is `WARN`.
4. **Doc 06 §4.9.** For a `value_conflict` on a register doc 06 uses neither value and forms one coarse interval; `DQ-002` follows it and reports at `WARN`. For a conflict on an interval value doc 06 quarantines the slot; `DQ-002` does the same and treats a power sample alike, which doc 06 does not name.
5. **Docs 06 and 11.** Doc 06 §4.3 now states the rule for a spool segment signed before a routine key rotation: the spool is drained first, and a segment delivered after the rotation is not accepted on the earlier key (TV06a-21). `DQ-027` applies that rule.
6. **Docs 02, 14 and 16: the solar-position function.** The existing G2 gate rests on a function that omits one term of the equation of time (4.10, field 5). By this review's computation its solar time is off by up to 600 s and its elevation near the horizon by up to about 2° on some dates, against a stated accuracy of about 0.1°; the pinned conformance cases and the live runs cannot show it, because their dates lie near an equinox and the simulator uses the same function. Consequences outside this catalogue: doc 02 should record the finding beside G2 and its "Covered" verdict for night generation; with the rooftop profile's threshold of −0.833° (`QWATT:protocol/gates.spec.json:73`) the existing gate can refuse real generation at dawn or dusk on the dates where the function runs behind, and pass energy after sunset where it runs ahead; doc 14 should list it as a gap; doc 16 should carry the replacement, the comparison with an ephemeris and test vectors over a full year (TV06a-20). The time-zone and daylight-saving tests of `DQ-006` and `DQ-007` and the phase baseline depend on the same replacement.
7. **Doc 07.** `DQ-028` now sets the flag `CROSSES_HOUR` for the coarse intervals that HQ-2 leaves without hourly resolution; `COARSE_TOO_LONG` is a separate class at `WARN` with no effect on hourly use beyond HQ-2. Doc 07 §8.2 (HQ-2) reads the flag by this name.
8. **Docs 05, 05a and 09.** The decision record gains `depends_on` and `subject.kind` (2.5); a decision on a configuration version or a lot draft uses the same record (2.3, item 10).
9. **Docs 06 §4.10 and 05a.** The regression set built from the 31 pinned cases must record the severity expected under the rule set for each case: some of today's refusals become `QUARANTINE` (2.6).
10. **Docs 05 and 06 §3.5.** For a DC-coupled hybrid inverter the generation basis is `GEN_DC` (`DQ-010` class `WRONG_POINT`; `DQ-024`), as in doc 06 §3.5. The Version 1 position for Layer 1 names an AC meter at the inverter output.
11. **Docs 19 and 03.** The daylight-saving facts of 4.7 come from the tz database of the study environment, which is not a registered source. Doc 19 may register the IANA tz database, and doc 03 the decree in force (TV06a-08).
12. **Doc 16.** The first-look figures in 4.6, 4.8, 4.10 and 4.13, and the solar-algorithm comparison of 4.10, were computed with scratch scripts that are not preserved. A backlog item should reproduce them with a committed script before any figure is relied on.
13. **Doc 13.** Deterministic rules act on provisional defaults from the first day; statistical detectors only record until fitted (2.7, 7.1). The pilot plan should say whether the pilot accepts this asymmetry.
14. **Doc 09.** Evidence statements must carry `threshold_status` (`provisional` or `fitted`) for the rules that ran in a period (section 9).
15. **Docs 16 and 18.** Doc 02 reports that the frozen gate specification still carries an `issuance` block (`QWATT:protocol/gates.spec.json:12-20`) and assigns it to docs 06a, 16 and 18 under ADR-024. This catalogue defines no rule on that block.
