# 13 · Pilot Implementation Plan

| | |
|---|---|
| Document type | Plan |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Reviewed in doc 14 and revised in docs 15 and 16. Where they differ, doc 15 prevails. |
| Version 2 disposition | ENV-A and ENV-B methods remain, reduced to the core. The ENV-C plan, pass rule, gates and schedule are replaced by doc 15 §7 and §10. A founder-owned site is excluded. See doc 15. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

## 0. Reading rules

- This is a plan. Nothing in it has started: no site is selected, no hardware is installed, no external party is engaged, and the software it tests is specified in docs 06, 06a, 07 and 09 and is not built.
- Three kinds of statement are kept apart. **Today** means repository content, cited `QWATT:path:line`. **Research** means an external fact, cited `[R<n>:<ID>]` with its retrieval status at first use. Everything else is **proposed** and is written with "will" or "must". Procedure steps, drill descriptions and table cells in sections 3 to 8 state what will be done or what result is expected; none describes something that exists.
- Of the 666 registered sources of the study, 117 were fetched and read, 531 were seen only as search-result snippets and 18 are from memory. The primary sites of the Chilean authorities, of the standards bodies and of the certificate schemes could not be opened from the study environment. No external fact below is stronger than its label.
- The pilot page of the website was read from its source in the repository (`QWATT:piloto.html`, commit `78e8e3c`). The live site could not be opened on the study date. On 2026-12-31 it served that page with the content of the commit (doc 02 §9); which commit the hosting service built from is TO VERIFY (founders; TV13-21).
- Every number in an acceptance criterion is a proposal. Those of `ENV-C` must be confirmed with the external reviewer before commissioning (TV13-20).
- Local identifiers: `PD-` demonstrations, `GP-` generation profiles, `FI-` and `FS-` fault injections, `AD-` adversarial cases, `AC-` acceptance criteria, `FC-` failure conditions, `ST-` stop rules, `DR-` drills, `RG-` readiness items, `PG-` pilot gates, `PR-` risks, `QT-` quotes, `TV13-` open points.

## 1. Purpose of the pilot, and what it is not

### 1.1 Purpose

The pilot will test one question: can QWATT's method turn the readings of one physical solar site into approved energy quantities that a party outside QWATT can re-derive from the original measurements, with every known data fault either detected or listed as a stated limit? It tests the method of docs 06 to 09 on three kinds of input, in this order:

| Environment | Input | Measurement evidence tier | What it can show |
|---|---|---|---|
| `ENV-A` | Synthetic data with known ground truth and injected faults | T0 | That the rules, the accounting and the verifier do what their specifications say, and do so deterministically |
| `ENV-B` | Authorised historical measurements from real installations, and public datasets | T0 (a replayed dataset is T0 whatever instrument produced it; doc 06 §3.10) | How the rules behave on real instruments; fitted thresholds; reconciliation against a second instrument or a bill |
| `ENV-C` | Continuous readings from one physical site | T1 to T3 by configuration; T4 only with export and distributor data | That the method survives a real meter, a real installation, real outages and an external review |

### 1.2 What the pilot is not

1. **No market-recognised certificate is issued, requested or prepared for filing.** QWATT issues none under ADR-001 and ADR-016. No pilot record is an I-REC(E), a RENOVA record, a guarantee of origin, a renewable energy certificate, a carbon credit or an offset.
2. **It is not a test of demand or of the gap hypothesis.** One site shows whether the method works. Whether an Issuer, a verification body or a buyer needs the evidence is tested by the conversations of doc 04 §7.4, which run beside the pilot and do not depend on it.
3. **It is not an accuracy certification.** A calibration certificate concerns one meter on one date. QWATT will state each instrument's declared class and calibration result and no combined accuracy figure (doc 06 §3.6).
4. **It is not independent verification by QWATT.** The two founders propose and co-sign; that is `internally reviewed`. Independence can come only from the external parties of section 5.7, none of whom is engaged.
5. **It is not a production launch.** All ledger activity stays on Stellar testnet (ADR-022). A passed pilot is one of nine proposed conditions for a mainnet step, not the decision (doc 09 §8.1).
6. **It does not establish attribute ownership**, and it says nothing about records of the same generation in any other system (doc 08 §C.4).

### 1.3 The condition under which a recognised certificate could ever be involved

A request to a recognised scheme for energy measured in the pilot could be considered only if all of the following hold. None holds today, and none is expected to hold inside the pilot period.

| # | Condition | Open point |
|---|---|---|
| 1 | The scheme's Issuer has confirmed in writing, for this device, that the metering arrangement and the measurement point are acceptable evidence | TV13-07; doc 06 TV06-01; doc 08 TV08-05 |
| 2 | The site's owner, or its agent, is registered in that scheme and the production device registration is in force. Under I-REC(E) the party is the Registrant [R3:S17] (snippet-level, TO VERIFY) | External; QWATT cannot do this for the owner |
| 3 | The independent validation the scheme requires is in place. For evidence that is not settlement data, the reported I-REC(E) rule is an independent Production Auditor nominated and accepted by the Issuer (snippet-level; wording seen is from an earlier Code version, TO VERIFY in v1.13) [R3:S17] [R8:S14] | Who acts in this role in Chile is unknown |
| 4 | The lots are at tier T3 or above for the whole production period. This floor is QWATT's proposal, not a scheme requirement (doc 08 §A.6) | Calibration, seals, third-party commissioning |
| 5 | Attribute ownership is documented, the owner has declared that the generation is submitted under no other scheme, and no claim status is `UNKNOWN` (doc 08 §C.7) | Declarations; registry checks where available |
| 6 | The Issuer or Chilean counsel has confirmed that an evidence statement or an anchor is not a competing instrument for the same energy (doc 04 §8, condition 4) | doc 09 TV09-20 |
| 7 | The pilot evidence has an external review, and the founders and the site owner have recorded an explicit decision to proceed | Section 5.7; doc 17 |

Even then the request would be filed by the Registrant, the Issuer alone would decide, and QWATT's record would be a certificate tracking record that mirrors the external states (doc 08 §B.2). The manual workflow of doc 12 §4.1 will be exercised in `ENV-A` only, as a paper walk-through with a fictitious registry and no filing.

### 1.4 Starting point

| Item | State today | Evidence |
|---|---|---|
| Pilot site | "Pilot plan · one home (location not published) · planned, not installed" | `QWATT:piloto.html:62`, `QWATT:piloto.html:64` |
| Physical meter read by QWATT | None | doc 02 §3 |
| Planned kit | 4.4 kWp array, 9.6 kWh battery, 5 kW 48 V hybrid inverter with an AC charger, a current meter with 120 A transformers, a Raspberry Pi gateway; no export in the first phase | `QWATT:piloto.html:69`, `QWATT:piloto.html:227-228`, `QWATT:piloto.html:234-235`, `QWATT:piloto.html:310` |
| The repository's own pilot plan | Four weeks, "Ninguna ha empezado". Targets: telemetry availability above 99 % in 30 days, divergence between the two meters below 5 %, no batch refused in error, one third party re-checks a batch without help | `QWATT:piloto.html:333-342`, `QWATT:piloto.html:354-358` |
| Synthetic data | A seeded simulator of a 150 Wp bench with two DC instruments sampled every 10 s; eight scheduled faults of four kinds | `QWATT:live/simulator.js:4-12`, `QWATT:live/schedule.js:60-70` |
| Historical data | One public dataset: NREL PVDAQ system 4902, September 2017, CC BY 4.0, 1-minute power from an inverter's DC measurement and a separate AC meter | `QWATT:datasets/README.md:7-12` |
| External parties | None engaged | doc 11 §6.2 |

Two consequences of earlier documents are stated here because they bound the whole plan. First, the planned kit reaches T1 (doc 06 §3.10), and QWATT's proposed floor for certificate eligibility is T3 (doc 08 §A.6): **as planned, no pilot energy would be assessed certificate-eligible, whatever the ownership documents say.** Second, the planned home is set not to export and has a DC-coupled battery, so the distributor's meter would record no injection to reconcile against, and an AC meter at the inverter output would not measure solar generation (doc 04 §7.4). Section 5.1 answers both.

## 2. The ten demonstrations

Each row gives one item of the brief's §10 with a measurable criterion, the method that measures it, the environments that test it and the artefact it leaves. Criteria for `ENV-C` are detailed in section 5.10.

| ID | Must demonstrate | Acceptance criterion | Measurement method | Tested in | Evidence artefact |
|---|---|---|---|---|---|
| PD-01 | Reliable data ingestion | Every reading sent is accounted for as `ACCEPTED`, `DUPLICATE` or rejected with a reason: zero unaccounted. Re-delivery of a whole stream changes no interval. In `ENV-C`: slot availability at or above the value of AC-C1; the sum of interval energies equals the difference of the last and first register values exactly, in mWh | Sender-side count against the receipt log; replay of the spool; register-closure computation over the period | A, B, C | Ingestion completeness report (`DQ-001`); spool segment chain; register-closure record |
| PD-02 | Traceable original measurements | 100 % of sampled intervals are re-derived from their readings, and each reading from its raw evidence object, with equal content IDs. Sample: all intervals in `ENV-A`; in `ENV-C`, 200 intervals drawn as AC-C3 states | Offline verifier at depth D3 (doc 09 §9.5) on the confidential package | A, B, C | D3 verification report; raw evidence index with hashes |
| PD-03 | Deterministic validation | Three runs of the rule engine on the same inputs and rule-set version, on two machines and from a clean checkout, give byte-identical decision records: zero differences. Shuffled arrival order inside the settling window gives the same final state | Hash of the canonical decision set per run; diff | A, B, C (replay of the stored period) | Run manifests with hashes; diff report |
| PD-04 | Detection of known data faults | Each deterministic row of the catalogue (3.3) yields the expected result class and severity on exactly the slots of the ground truth. No deterministic `QUARANTINE` or `REJECT` on clean profiles. Cases the rules are not expected to catch are reported as passed undetected | Comparison of decision records with the fault manifest, slot by slot | A (all rows), B (seeded and native faults), C (drills) | Detection matrix; false-positive list; limit report |
| PD-05 | Energy reconciliation | RC-1 at slot and day level against the second source within the fitted tolerance; RC-3 per billing period against the distributor's recorded injection; a load test against a reference meter at commissioning and at close (doc 06 §5.5) | Reconciliation reports; the laboratory's or installer's test report | A (synthetic bill), B (two instruments; bills where authorised), C | Reconciliation reports naming the path of each series; bills as raw evidence; test reports |
| PD-06 | Multi-party authorization | Every `ENV-C` lot carries valid signatures of two different persons; the recomputed authorization level equals the claimed one for 100 % of lots; the negative tests of AC-A8 are all refused; every anchor carries two of the three anchoring signatures | Verifier recomputation of levels (doc 09 §5.5); ledger read of anchor signatures | A, C | Approval records with envelopes; level recomputation report; anchor list |
| PD-07 | Duplicate prevention within QWATT | Zero overlapping slots among non-superseded lots of a measurement point; zero AGC positions held by two records; every seeded duplicate attempt refused. The scope is QWATT's own records only | Exhaustive range and slot check over all lots; seeded attempts, including concurrent ones | A, C | Overlap check report; refused-attempt log |
| PD-08 | Correction handling | After each correction: the superseded lot is byte-identical to its earlier version; positions held by live lots equal the corrected energy floored to the watt-hour; no position is reused; packages built before and after both verify, and the later one shows the supersession (doc 06 §5.8) | Invariant checks on the lot chain; verification of both packages | A (upward, downward, deficit, chain), C (one drill, and any real case) | Correction records (`corr_…`); invariant report; package pair |
| PD-09 | Reproducible carbon calculations | A person who did not run the calculation re-runs it from the package and obtains the same `output_hash`: result `REPRODUCED` for every run in the pilot set (doc 07 §7.3). A changed factor version produces a new run, never an overwrite | Offline re-run from a clean checkout; hash comparison | A and B with hypothetical factors on T0 data; C only under the conditions of 5.8 | Calculation-run records; factor registry records; reproduction report |
| PD-10 | Independent evidence verification | A person outside QWATT, using the public package, its instructions, a toolkit built from a clean checkout and trust roots obtained by a separate channel, reaches `CONSISTENT` at depth D2 without help; every seeded tamper case gives `FAILED`; the external reviewer reaches D3 on the confidential variant | Observed reproduction; questions asked are logged as defects of the instructions | A (tamper cases), C (outside reproduction and reviewer) | The outside party's signed reproduction note; verification reports; tamper matrix |

Three limits apply to the whole table. A demonstration on T0 data shows that software follows its specification, not that a measurement is right. PD-06 shows who signed, not that the signers are independent of each other. PD-10 shows that files are unchanged and arithmetic holds; the limits statement of doc 09 §9.5 ends every report.

## 3. ENV-A: synthetic data

### 3.1 What exists and why it is not enough

Today the simulator is "a pure function of (seed, timestamp)" that emits power samples for two DC instruments (`QWATT:live/simulator.js:8-12`), and the schedule injects four kinds of fault twice each (`QWATT:live/schedule.js:60-70`). In the accelerated week all eight injections were refused for the expected reason (`QWATT:live/README.md:45-46`). Three properties limit what that shows:

1. The expected refusals are written beside the injections, in the code base that also judges them (`QWATT:live/schedule.js:32-37`), and fault windows are placed with the solar function of the engine under test (`QWATT:live/schedule.js:39`).
2. The simulator has no cumulative register, no device identity, no clock of its own, no battery and no grid exchange. Twelve of the brief's twenty-five fault topics are absent from today's pipeline (doc 06a §8).
3. The "implausible ramp" is refused by the nameplate ceiling, not by a ramp rule (`QWATT:live/schedule.js:18-20`).

`ENV-A` will therefore add a device-level emulator and an independent ground truth.

### 3.2 Generation profiles with known ground truth

The generator will emulate devices, not intervals: for each device it will produce register values, power samples, identification strings, status words and raw frames, served through the same adapters a physical device would use. It will share no code with the rule engine: its own integer arithmetic and a solar-position routine from an independent ephemeris, because the existing function is under review (doc 06a §11, point 6). For every profile it will write a ground-truth file before any engine run: true energy per slot in integer mWh, true register sequences, device parameters (step, modulus, clock convention), and a fault manifest listing each injected fault with the affected slots and the expected decisions. The file's hash will be committed and anchored before the run, as the project already publishes its expected refusals before a run starts (`QWATT:live/schedule.js:22-23`).

| ID | Profile | Devices emulated | Purpose |
|---|---|---|---|
| GP-01 | Clear-sky days at the two repository fixtures (150 W bench, 4,400 W rooftop; doc 06a §3) | Register meter, second source | Baseline with no fault; false-positive count |
| GP-02 | Variable cloud | As GP-01 | Ramp, spike and shape rules on legitimate variability |
| GP-03 | Overcast days and long twilight | As GP-01, with a coarse register step | Quantisation at low power; the dawn and dusk refusals already seen (`QWATT:live/README.md:51-54`) |
| GP-04 | Clipping: DC nameplate above the inverter's AC rating | Register meter at `GEN_AC` | Capacity rules at the limit; flat tops that are not stuck values |
| GP-05 | DC-coupled hybrid with a battery and an AC charger | `GEN_DC` meter, battery measurement, AC port meter, distributor meter | `DQ-024`, `DQ-025`, the site balance RC-2 |
| GP-06 | PV-only site under net billing with export, three billing periods | `GEN_AC` meter, inverter, distributor meter, a synthetic bill per period | RC-3; the monthly reconciliation of 5.8 |
| GP-07 | Twelve months, including both daylight-saving transitions of `America/Santiago` in the pinned tz database and both solstices | As GP-01; one device in local time | `DQ-006`, `DQ-007`, the night rule over a full year, local-day roll-ups |
| GP-08 | A meter with a 15-minute load profile | Load-profile entries bracketed by register reads | `energy_interval` readings; `DQ-016` class `SERIES` |
| GP-09 | Gateway outages of 70 minutes, 6 hours and 80 hours | Gateway with signed spool | Back-fill, coarse intervals, the 72-hour buffer of the repository plan (`QWATT:piloto.html:297`) against the 30-day proposal |
| GP-10 | A consumer load profile beside GP-06, with the hypothetical factors of doc 07 §3.0 | Consumption meter | PD-09; the allocation tests MT-01 to MT-16 of doc 07 §8.10 |

### 3.3 Fault-injection catalogue

One row per rule of doc 06a, at least. "Expected" names the result class and the severity as the rule card states them; where a card makes severity depend on tier or energy method, the fixture's values will be fixed in the fault manifest. All `ENV-A` data is T0; a rule whose severity differs by tier will be run against a test site whose fixture declares the tier under test, and that site is never an `ENV-C` site.

| ID | Rule | Fault | How it is injected | Ground truth | Expected class and severity |
|---|---|---|---|---|---|
| FI-001 | `DQ-001` | Readings missing while the meter keeps counting | The gateway emulator is silent for 70 minutes; second variant, no reading follows | Total energy unchanged; 14 slots without resolution | `COARSE`: `INFO`, one coarse interval with the full register difference. Variant: `SLOT_MISSING`: `WARN`, no energy |
| FI-002 | `DQ-002` | Duplicate and conflicting readings | (a) 100 readings re-sent byte for byte; (b) one instant re-sent with the register 1,000 mWh higher; (c) one series registered under two measurement points | (a) and (b) add no energy; (c) one physical quantity | `EXACT`: `INFO`. `VALUE_CONFLICT` on a register: `WARN` on one coarse interval. `TWIN_SERIES`: `QUARANTINE` of both points |
| FI-003 | `DQ-003` | Order of time contradicts sequence and register | Two readings keep their sequence numbers and swap timestamps 600 s apart; variant 20 s, with the register unchanged between the two so that only the time contradicts the sequence | Energy unchanged; time of two readings wrong | `TIME_REGRESSION` with `REGISTER_ORDER`: `QUARANTINE` of the slots between. Variant below one slot: `WARN` |
| FI-004 | `DQ-004` | Wrong unit or scale | Register served in Wh under a kWh declaration; inverse variant; swapped register words | True energy known; reported energy off by the factor | `SCALE_HIGH`, `FACTOR`: `QUARANTINE` of the channel from the first affected reading. `SCALE_LOW`: `WARN` |
| FI-005 | `DQ-005` | Clock drift, unsynchronised clock, step | Device clock drifts at 150 ppm to −70 s and then to −181 s; gateway reports no synchronisation for a day; a 30 s step | Energy totals unchanged; offsets known per reading | `RATE`, `OFFSET_WARN`: `WARN`. `OFFSET_MAX`, `STEP`: `QUARANTINE` of the bounded slots. `UNSYNCHRONISED`: `WARN`, tier cap T1 |
| FI-006 | `DQ-006` | Time zone error | Local time (UTC−3) stored as UTC for five days; a device offset of 14,400 s | Constant displacement of 10,800 s or 14,400 s | `SOLAR_PHASE`, `DEVICE_ZONE`: `QUARANTINE` of the channel from the first affected day |
| FI-007 | `DQ-007` | Daylight-saving fault | A file in local time across both transitions of GP-07; a device that does not shift; a roll-up made with another tz version; a local day summed over 288 slots | Transition instants of the pinned tz version; correct slot counts per local day | `NONEXISTENT_LOCAL`: `REJECT` of the reading. `AMBIGUOUS_LOCAL`, `STEP_AT_TRANSITION`, `DAY_LENGTH`: `QUARANTINE`. `TZDATA_CHANGED`: `WARN` |
| FI-008 | `DQ-008` | Impossible power sample | 0 to 400 W in one sample on the 150 W fixture, the existing "implausible ramp" (`QWATT:live/schedule.js:65`); a raw value equal to the device's "no data" marker | No such power existed | `SAMPLE_OVER` or `SAMPLE_HARD` by size: `REJECT` or `QUARANTINE` where energy is integrated from the sample, `WARN` where it is a register difference. `SENTINEL`: `WARN` |
| FI-009 | `DQ-009` | Negative generation | Night standby draw of −2 W; a reversed current sensor for a day; one negative interval value | Sign and size of each value; nothing clamped | `STANDBY`: `INFO`. `REVERSED_POLARITY`: `QUARANTINE` of the channel. `NEGATIVE_INTERVAL`: `QUARANTINE`. The stored value keeps its sign |
| FI-010 | `DQ-010` | Generation at night | 80 W for 15 minutes at solar midnight, the existing injection (`QWATT:live/schedule.js:64`); a coarse interval spanning the night; a slot in twilight | Zero generation in those slots | `NIGHT`: `QUARANTINE` until the solar algorithm is pinned, then `REJECT`. `NIGHT_SPAN`, `GUARD_BAND`: `QUARANTINE` |
| FI-011 | `DQ-011` | Meter reset | Register set to zero at midday; restart from a value two hours old; one corrupted read | True energy continues; the register does not | `RESET_TO_ZERO`, `UNRELATED_VALUE`, `TRANSIENT`: `QUARANTINE`; from T2, tier cap T1 on later intervals until review |
| FI-012 | `DQ-012` | Counter rollover | The register passes its declared modulus; a value at or above the modulus; a wrap with no modulus declared | Energy across the wrap, exact | `ROLLOVER`: `INFO`, energy equal to the wrapped difference. `ABOVE_MODULUS`: `QUARANTINE` of the channel. Undeclared: handled as `DQ-011` |
| FI-013 | `DQ-013` | Stuck values | Power frozen for 30 minutes at high sun; register frozen while power is active; byte-identical frames repeated | True power varies; true register advances | `POWER_FROZEN`: `QUARANTINE` for integrated energy, `WARN` where the register advances. `REGISTER_FROZEN`, `FRAME_REPEAT`: `QUARANTINE` |
| FI-014 | `DQ-014` | Sudden unexplained change | A one-slot energy spike with a flat second source; the same with a device event logged; a power step beyond the ramp bound | No such energy; or an explained event | `SPIKE` unexplained: `QUARANTINE`; explained: `INFO`. `STEP`: `QUARANTINE` |
| FI-015 | `DQ-015` | Meter and second source disagree | The second source reads 40 % low for 20 minutes and then sends nothing, the two existing injections (`QWATT:live/schedule.js:62-63`); a shift of the day ratio beyond the day band | The primary is right | `DIVERGE`: `QUARANTINE` of the slot. `NO_SECOND_SOURCE`: `WARN`, tier cap T1. `DAY_BAND`: hold `RECONCILIATION_FAILED` on the day |
| FI-016 | `DQ-016` | Energy and power inconsistent | Register energy 20 % above the integral of its samples; load-profile entries that do not sum to the bracketing register difference; a device whose energy is integrated from the same samples | True energy from the register | `INTEGRAL`: `QUARANTINE`. `SERIES`: `QUARANTINE` of all slots between the bracketing reads. `NOT_INDEPENDENT`: `INFO` |
| FI-017 | `DQ-017` | Capacity violation | Slot energy at 1.2 times the limit; at more than twice the rating; export at a site with export limit zero | No such energy | `SOFT`: `QUARANTINE`. `HARD`: `REJECT` |
| FI-018 | `DQ-018` | Indicators of manipulation | A tamper status bit; a changed parameter block (transformer ratio); a write frame on the bus the gateway did not send, such as the unauthenticated energy-reset command one bench module documents [R5:F3] (fetched); a seal event with no work order; a restart counter that went back | Time of the last clean check | `TAMPER_FLAG`, `PARAM_CHANGE`, `FOREIGN_WRITE`: `QUARANTINE` from the last clean check. `SEAL_EVENT`, `UNLOGGED_RESTART`: `QUARANTINE` from T3; below, `WARN` and tier cap T2 |
| FI-019 | `DQ-019` | Replayed data | A sequence number reused with other content; a second spool segment under a held number; yesterday's profile under today's timestamps; an exact re-send | Only the first delivery is original | `SEQ_REUSE`, `PROFILE_REPEAT`: `QUARANTINE`. `SPOOL_FORK`: `QUARANTINE` from the last common segment, gateway key suspended. `DUPLICATE`: `INFO` |
| FI-020 | `DQ-020` | Device substitution | The emulator answers with another serial number; the register jumps by more than the capacity allows; another register-map hash; the same with a replacement record logged first | Which device answered, and from when | `IDENTITY_MISMATCH`, `REGISTER_JUMP`, `PROFILE_MISMATCH`: `QUARANTINE` from the last matching read-back. With the record: pass |
| FI-021 | `DQ-021` | Firmware change | The version string changes with no change record; with one | Old and new version; time of change | `UNANNOUNCED`: `QUARANTINE` at T2 and above, `WARN` at T1. `ANNOUNCED`: `INFO`, tier cap T1 for the comparison period |
| FI-022 | `DQ-022` | Estimated readings | Readings flagged estimated; an estimated share above the limit; a linear ramp of invented values with no flag; a reading with status `synthetic` at a site registered in `ENV-C` | Which values were measured | Declared: `INFO`, tier cap T1. `SHARE_HIGH`: `WARN`. `UNDECLARED_INTERP`: `QUARANTINE`. `SYNTHETIC_IN_LIVE`: `REJECT` |
| FI-023 | `DQ-023` | Retroactive correction | Late data changing a slot in no lot; in an approved lot; in a lot with claimed positions; repeated upward changes | Both values and their times | `NOT_IN_LOT`: `INFO`. `IN_APPROVED_LOT`, `IN_CLAIMED_RANGE`: `QUARANTINE` of the new version, lot hold `CORRECTION_PENDING`. `UPWARD_PATTERN`: `WARN` and a hold on new lots |
| FI-024 | `DQ-024` | Battery energy counted as generation | On GP-05: a configuration whose basis point lies downstream of the battery; AC output above the inputs; discharge above charge plus capacity. On GP-01: night output on three of seven days with no storage declared | True PV input; true battery flows | `CONFIG`: `REJECT` of the configuration version. `OUTPUT_EXCEEDS_INPUT`, `DISCHARGE_EXCEEDS_CHARGE`, `UNDECLARED_STORAGE`: hold `RECONCILIATION_FAILED` on the period (`WARN` at T1). `LOSS_HIGH`: `WARN` |
| FI-025 | `DQ-025` | Grid electricity recorded as generation | On GP-06: export above generation plus discharge; the import channel wired to the generation point at night; a basis point whose register ignores direction; the same site with no distributor data | True generation; true import | `EXPORT_EXCEEDS_SOURCES`: hold on the period. `IMPORT_AS_GENERATION`: `QUARANTINE` of the basis slots. `CONFIG`: `REJECT` of the configuration version. Without data: `NOT_EVALUABLE`, `INFO` |
| FI-026 | `DQ-026` | Schema or canonical-form violation | A decimal sent as a binary float; a missing `raw_ref`; an undeclared unit; non-canonical JSON | Reading is malformed | `REJECT` (`REJECTED_SCHEMA`), one code per constraint |
| FI-027 | `DQ-027` | Signature or authentication failure | A wrong signature; a signature by a suspended key; a signed request older than the freshness window; a device bound to another site | Reading is not authenticated | `REJECT` (`REJECTED_AUTH`) |
| FI-028 | `DQ-028` | Misalignment and partial coverage | Two overlapping intervals; samples covering 40 % of a slot; a coarse interval across an hour boundary; a boundary reading 100 s from its boundary | True slot grid | `OVERLAP`: `QUARANTINE` of both. `PARTIAL_COVERAGE`: `QUARANTINE` for integrated energy. `CROSSES_HOUR`: `INFO`. `BOUNDARY_SKEW`: `WARN` |
| FI-029 | `DQ-029` | Calibration reference expired or wrong | A T3 fixture whose calibration record ends inside the period; a record for another serial number | Energy unchanged | `EXPIRED`, `SERIAL`: tier cap T2 (`INFO`). `EXPIRING`: `WARN`. No energy changes |
| FI-030 | `DQ-030` | Delivery lag | A reading dated in the future; spooled data delivered late in a verified chain; late data with no chain; data after the settling window | True reading times | `FUTURE`: `QUARANTINE`. `LATE`, `AFTER_SETTLING`: `INFO`. `LATE_UNCHAINED`: `WARN` at T1, `QUARANTINE` from T2 |
| FI-031 | `DQ-031` | Method above its tier | A lot draft claiming T2 on integrated-power intervals; register differences off the register step; register differences equal to the integral of the samples | The true energy method | `METHOD_ABOVE_TIER`: `REJECT` of the lot draft. `OFF_STEP`, `EQUALS_INTEGRAL`: `QUARANTINE` |
| FI-032 | `DQ-032` | Configuration change | A reading under a profile other than the effective one; a version logged after its effective time (a raised nameplate); a slot containing the effective time | Configuration history | `CONFIG_MISMATCH`: `REJECT` of the reading or `QUARANTINE`, as the card states. `BACKDATED`, `STRADDLES`: `QUARANTINE` |
| FS-001 | `SA-001` | Output above what the sky allows | A slot above the clear-sky envelope; a performance ratio above the band on three days of seven | Reference irradiance of the generator | `ABOVE_CLEAR_SKY`: `QUARANTINE` for review. `PR_HIGH`: `WARN` on one day, `QUARANTINE` for review on three in seven |
| FS-002 | `SA-002` | Slow drift between the two sources | The ratio shifts by 2 %, inside the `DQ-015` band, from day 20 | Change point | `DRIFT_UP` or `DRIFT_DOWN`: `QUARANTINE` for review from the change point; the expected alarm day is computed from the detector's parameters |
| FS-003 | `SA-003` | A stream that ignores the weather | A clear-sky shape on variable days; a stream shifted by 3,600 s | Reference irradiance per slot | `SHAPE_MISMATCH`: `WARN` on one day, `QUARANTINE` for review on three evaluated days in 14. `LAG_3600`: `WARN` and hand-over |
| FS-004 | `SA-004` | Data too smooth to be measured | A noise-free generated series; a second source equal to the primary times a constant | Series are generated | `SMOOTH`, `DERIVED_RATIO`: `QUARANTINE` for review on the test site above T0; `INFO` on T0 data |
| FS-005 | `SA-005` | Deviation from own history; near copy of an earlier day | A day 30 % above the site's history; a variable day copied with small changes | Which days are copies | `OWN_HIGH`: `WARN`. `NEAR_REPLAY`: `QUARANTINE` for review. `PEER_HIGH`: not evaluable with one site |

### 3.4 Adversarial cases

These will be written by someone trying to defeat the rules. The expected result of some is "passes undetected": the purpose is to write the limit down, with numbers, before anybody claims more.

| ID | Case | Expected result | What the report must say |
|---|---|---|---|
| AD-01 | **A fabricated stream that obeys physics.** Built from a clear-sky model and public irradiance with realistic noise; a register that advances by exact steps; a second source with plausible ratio noise; device identity and firmware strings that match the registry; delivered in a valid signed spool | **Not expected to be caught.** Every deterministic rule passes. The statistical detectors may or may not alert | That no rule and no tier distinguishes this stream from a measurement, and that the only controls are outside software: distributor or operator data, third-party commissioning, unannounced inspection (doc 06a §9) |
| AD-02 | A constant bias from the first day: both sources 3 % high, or the transformer ratio wrong by a constant factor | Not expected to be caught; baselines are fitted on biased data | That only a calibration certificate and a load test against a reference meter address it |
| AD-03 | A slow ramp: the primary inflated by 0.1 % a day | `SA-002` alarm once fitted; `DQ-015` `DAY_BAND` when the shift leaves the band | The day of first detection and the energy over-recorded before it |
| AD-04 | Omission: the readings of slots that would fail a rule are withheld | Two cases. (a) Night slots withheld: the register difference lands in one coarse interval across the night, which `DQ-010` quarantines (`NIGHT_SPAN`). (b) Daytime slots withheld, for example around a spike or a capacity excess: the coarse interval is judged on its own length, so an excess confined to one slot is averaged over several and can pass `DQ-017` and `DQ-014`. **Case (b) is not expected to be caught at slot level.** What remains: `DQ-001` `COARSE` and `DQ-028` record the loss of resolution, and the daily test of `SA-001` bounds the day (doc 06a §5.4, field 11). With integrated power the withheld energy is simply absent | That omission cannot change the total a register reports, but it lowers the resolution at which the slot rules look at it. The report states the share of each lot's energy carried by coarse intervals, and the largest slot-level excess that a coarse interval of 15, 30 and 60 minutes hides on each fixture |
| AD-05 | Replay with perturbation: an earlier variable day re-sent with small random changes | Exact copies: `DQ-019` `PROFILE_REPEAT`. Near copies: `SA-005` `NEAR_REPLAY` above its threshold. Below both thresholds: not caught | The perturbation size at which detection ends |
| AD-06 | A bus emulator in place of the meter, answering with the registered serial number and continuing the register | Not expected to be caught: plain Modbus carries no authentication (doc 06 §3.8) | That identity rests on seals, the enclosure and the second source |
| AD-07 | Battery discharge presented as generation in daylight, within capacity, at a site that declares no storage | Not caught without balance data; caught at night by `DQ-010` or `DQ-024` `UNDECLARED_STORAGE` | The share of a day's energy that could be added unseen |
| AD-08 | Grid energy looped through the generation meter in daylight, within capacity: wiring that makes network energy pass through the meter in its forward direction, so that recorded generation and the implied consumption rise by the looped quantity | `DQ-025` does not catch it. Without distributor data the rule is `NOT_EVALUABLE`. With distributor data it still passes while the implied consumption stays plausible: export does not exceed generation, and the balance is not negative (doc 06a §5.12, field 11). The monthly bound RC-3 passes for the same reason. `DQ-015` `DIVERGE` quarantines, because the inverter did not see the added energy. If the second source is falsified as well: not caught | That connection-point data do not exclude this case and the second source does, as long as it is honest. The controls are the wiring check CP-3, the seals and the unannounced inspection DR-10. The vector is run in three variants: no distributor data, slot-level distributor data, and both sources inflated |
| AD-09 | A back-dated configuration change that raises the nameplate before an over-capacity day | `DQ-032` `BACKDATED`: `QUARANTINE` | — |
| AD-10 | A lot whose energy is raised while the raw readings are untouched; a package rebuilt with its own keys and registry | Verifier `FAILED` at D2 or D3, and `FAILED` against independently obtained trust roots. Today a batch with raised energy and untouched raw samples passes the batch check (doc 02 §12, weakness 4) | — |
| AD-11 | One person signing with both founders' keys | Not caught: software sees two parties (doc 11 §9.3, OC-06) | That `two-party` between the founders is a label, not an independent control |
| AD-12 | A stolen gateway key producing fresh, consistent readings while the genuine gateway is silent | Not caught until the theft is reported; then the rules of doc 06 §4.3 apply | The exposure window between theft and revocation |

### 3.5 Independence of test vectors

A rule and a test written by one author from one understanding agree with each other, right or wrong (doc 11 §8, COI-06). The following is proposed, in rising order of independence:

1. **Author separation between the founders.** The founder who did not implement a rule will write its vectors from the rule card of doc 06a alone. Where the AI coding assistant drafted both the rule and its vectors, the run report must say so (doc 11 §6.1, SOD-08).
2. **A separate generator.** The ground truth will come from the generator of 3.2, which will share no code with the engine.
3. **Expected results fixed first.** Fault manifests and expected hashes will be committed and anchored before the engine runs on them. A change of an expected result after a run will need a logged reason signed by both founders, and will be listed in the run report.
4. **A sealed external set.** At least one acceptance set (proposal: 20 faults drawn from 3.3 and 3.4, with parameters of the author's choosing) will be written by a person outside QWATT from the published catalogue and delivered as a hash commitment before the run. The candidate is the independent technical reviewer of 5.7; the engagement is not started. Until it exists, `ENV-A` results will be labelled "vectors written inside QWATT".
5. **Seeded random sequences.** Random mixes of faults from a published seed, in the manner of the contract's 1,000 seeded sequences (doc 02 §5), checked against the generator's ground truth.

### 3.6 Acceptance criteria

| ID | Criterion | Value |
|---|---|---|
| AC-A1 | Detection rate, deterministic rows FI-001 to FI-032 | 100 % of rows: expected class and severity on exactly the ground-truth slots. A miss is resolved as a defect of the rule, the vector or the specification, and recorded as which |
| AC-A2 | False positives on clean profiles (GP-01 to GP-10 with no injection) | Zero deterministic `QUARANTINE` or `REJECT` decisions. `WARN` and `INFO` counts reported per rule. Spill-over slots at the edge of a fault window count as expected only if the ground truth lists them |
| AC-A3 | Statistical detectors FS-001 to FS-005 | Detection and false-alarm counts reported per detector; no pass value in `ENV-A`. Hard property: no detector result is ever `REJECT` and none releases an interval |
| AC-A4 | Documented limits | Every case of 3.4 marked "not expected to be caught" is run and its outcome reported. If a rule catches AD-01, the case is strengthened and re-run; the limit is not declared closed |
| AC-A5 | Determinism | Identical hashes of the interval set, decision records, lots, statements, package manifests and checkpoint roots over three runs on two machines, of different operating system or processor architecture where the founders have both; zero differences. No hashed object may contain a value taken from the host clock: today each interval carries the receive delay inside the hashed record, so the hashes of a real-time run cannot be regenerated from its inputs (doc 02 §6) |
| AC-A6 | Reproducibility by a third party | A person other than the implementer, from a clean checkout at a signed tag, with the pinned runtime and the written instructions only, obtains the published expected-hash file. For gate PG-A the person may be the other founder; for PD-10 it must be an outside party |
| AC-A7 | Energy conservation | Per approved generation counter: positions held by live lots equal the floor of the accepted ground-truth energy in Wh, exactly; the residual stays below 1 Wh in the counter |
| AC-A8 | Refusals | All refused: a second signature from the proposer's person; a founder's owner declaration counted toward `multi-party`; a lot overlapping the slots of a live lot; a position claimed twice, including by two concurrent writers; a correction approved on a partial view; the edit of an approved lot |
| AC-A9 | Carbon and matching | The worked examples of doc 07 as conformance vectors give `REPRODUCED`; tests MT-01 to MT-16 pass |
| AC-A10 | Package verification | `CONSISTENT` on the clean package; `FAILED` on each tamper case of a published list (changed byte in a raw object, changed lot energy, removed correction, foreign key registry, missing anchor) |
| AC-A11 | Endurance | The twelve-month profile GP-07 replays to completion with AC-A5 and AC-A7 holding |

### 3.7 Failure conditions

`ENV-A` fails, and gate PG-A stays closed, on any of:

- FC-A1: an unexplained energy difference of any size between ground truth and approved positions.
- FC-A2: any difference between two runs on the same inputs.
- FC-A3: a missed fault whose expected severity is `QUARANTINE` or `REJECT`, still open at the gate.
- FC-A4: an expected result changed after a run with no logged reason.
- FC-A5: a tamper case that verifies as `CONSISTENT`.
- FC-A6: the limit report of AC-A4 missing or incomplete.

A statistical detector that misses its seeded case does not fail the environment: detectors only record until fitted (doc 06a §7.1).

## 4. ENV-B: historical real-world data

### 4.1 What data qualifies

| Class | Data | Conditions | Use |
|---|---|---|---|
| B1 | **Authorised historical measurements from a real site with documented metering.** Preferably the candidate `ENV-C` site or one like it: exports from the inverter vendor's portal, a data logger, an existing sub-meter, and the distributor's bills for the same months | Written authorisation (4.2); a description of each instrument (make, model, measurement point, resolution, clock convention); files received byte-exact and hashed on receipt. Data with no documented metering may be profiled but not used for fitting | Profiling; fitting; reconciliation against bills |
| B2 | **The public dataset already used:** NREL PVDAQ system 4902, 1-minute power, an inverter's DC measurement and a separate AC meter, CC BY 4.0 (`QWATT:datasets/README.md:7-12`) | Re-converted without altering values: the present converter writes 923 negative values as zero (`QWATT:batch/datasets/pvdaq.js:25-26`, `QWATT:datasets/pvdaq-4902-2017-09/provenance.json:28`) and applies a UTC−5 offset inferred from the data (`QWATT:datasets/README.md:21-23`). The system is a 270.7 kWp ground-mounted plant with one central inverter in the United States (`QWATT:datasets/README.md:9`): it says nothing about a small rooftop inverter or about Chilean conditions | The rules doc 06a §2.7 lists as fittable on it; two-instrument reconciliation; more months of the same system for the hold-out |
| B3 | **Further public datasets** with what B2 lacks: a cumulative register with independent power samples; PV, battery and grid-exchange channels; small rooftop arrays in central Chile; timestamps in local civil time; several sites for peers | Licence that allows this use; documented instruments. Which datasets exist is TO VERIFY (TV13-10; doc 06a TV06a-01) | Register rules (`DQ-011` to `DQ-013`), time rules, `DQ-024`, `DQ-025`, `SA-005` |
| B4 | **Public operator data for a plant in central Chile**, as a reference series. A third-party catalogue reports hourly generation per plant and 15-minute energy per measurement point through the Coordinador's interfaces [R1:F18] (fetched, third party; not confirmed against the Coordinador, TO VERIFY) | Access terms and documentation TO VERIFY (Coordinador; doc 06 TV06-04) | RC-4 on a settlement-metered plant, if a plant owner authorises its own export |

No class makes `ENV-B` data anything other than T0. A historical export says what a system stored, not what a commissioned meter measured.

### 4.2 Authorisation and consent

- **Public datasets.** The licence text will be stored with the dataset and its attribution carried into every output, as the repository does for B2 (`QWATT:datasets/README.md:8`).
- **Site data.** Before any file is received: a written authorisation signed by the person or organisation that controls the data, naming the files or period, the purposes (profiling, threshold fitting, reconciliation tests), who at QWATT may access them, where they are stored, the retention period, and what may be published. The proposed default is that only aggregate results are published: counts, rates, fitted parameters. Bills are authorised by the account holder.
- **Personal data.** A household's interval profile is treated as personal data (doc 11 §10.1). As mirrored, Ley 19.628 allows processing only where a law authorises it or the person consents expressly and in writing [R1:F7] (third-party mirror, TO VERIFY at BCN). The interim rule of doc 11 §10.1 applies: written consent before collection, no real household data in a public repository, no access by the AI assistant to hosts that hold it. Whose consent is needed in a home with several residents is TO VERIFY (Chilean counsel; TV13-12).
- **Vendor terms.** Whether the inverter vendor's terms allow the owner to export the data for this use, and QWATT to pull it, is TO VERIFY (vendor; site owner; doc 06 TV06-19).
- Each authorisation will be stored privately and entered in the dataset register by hash.

### 4.3 Data-quality profiling

Each dataset will be registered with its hash, instruments, resolution, time base and known faults, and profiled before any rule decides anything (doc 06a §2.7, step 1). The profile will report, per channel:

| Aspect | Reported |
|---|---|
| Completeness | Rows expected and present; gap-length distribution; longest gap |
| Time base | Declared convention and its source. A time base inferred from the data is flagged as inferred, never recorded as documented |
| Values | Range; negative values and their timing; repeated values; last-digit distribution; resolution actually observed |
| Registers | Monotonicity; step; resets and wraps found |
| Second instrument | Ratio distribution by power level; daily ratio; offset at dawn and dusk |
| Night | Energy below the horizon margin, by size |
| Labels | Fault labels from the publisher's documentation or maintenance logs, kept apart from faults QWATT seeds |

### 4.4 Fitting the provisional defaults

What the brief calls calibrating a threshold is called fitting here; "calibration" is kept for meters. The method is that of doc 06a §2.7 and is not restated. Its points that bind the pilot:

1. Split by time. The later part is the hold-out; its bounds are fixed and logged before it is examined.
2. The rule records its statistic and decides nothing. On intervals labelled normal the tolerance is set at a stated quantile plus a margin, never below the floor from physics, declared accuracy or register step, never above the physical fact, and frozen with `threshold_status` `fitted` and its basis.
3. A threshold is not tuned until refusals disappear. The repository holds the same position: on B2 a floor set for another inverter size refused 1,942 of 8,640 intervals and was deliberately left unchanged (`QWATT:datasets/README.md:33-51`).
4. A parameter fitted on one site is evidence for a default, not a value for another site. Site parameter sets will be fitted again in `ENV-C` (5.6).

Three further rules are proposed for the pilot, because the method leaves them open:

5. **Labels come before rule output.** An interval is "normal" or "faulty" by the publisher's documentation, a maintenance log, or a label the vector author assigns from the profile of 4.3 before any rule has run on the dataset. The label file is hashed and logged before the first replay. An interval nobody labelled is "unlabelled": it is counted and reported, and it enters neither the fit nor the rate of AC-B5. A label assigned after seeing a rule's decision would make the false-positive rate circular.
6. **Rates are reported per interval and per day.** Refusals cluster: one bad afternoon produces dozens of 5-minute decisions. Every rate is therefore given twice, as a share of intervals and as the number of days with at least one such decision.
7. **A fit names its season.** Each fitted parameter records the months and the range of solar elevation of its basis. One month of data, as in B2, cannot show how a ratio at low sun, a night floor or a clear-sky envelope behaves at the opposite solstice. A parameter whose basis covers less than twelve months is marked `fitted` with that basis stated, and the evidence statement carries the basis with it.

Parameters in scope, with their provisional values as docs 06 and 06a give them: the relative and absolute terms of RC-1 and `DQ-015` (0.05; 2.0 W times the period, or the sum of the register steps); the day band and baseline ratio of `DQ-015`; the night floor and guard band of `DQ-010`; the sample ceiling of `DQ-008` (1.10 times the limit); the run lengths of `DQ-013`; the ramp bound of `DQ-014`; the phase tolerance of `DQ-006`; the bands of `SA-001` to `SA-005`. Clock parameters (60 s, 180 s, 86,400 s, 100 ppm) and delivery-lag parameters cannot be fitted on historical files and wait for `ENV-C`.

### 4.5 Reconciliation against an independent reference

| Dataset class | Reference | Check | Limit |
|---|---|---|---|
| B2 | The separate AC meter against the inverter's DC measurement; the combiner-box shunts as a third series (`QWATT:datasets/README.md:52-54`) | RC-1 in its DC-to-AC form | Power samples, no register: energy is integrated, so the result is about the instruments' agreement, not about register accounting |
| B1 | The distributor's bills for the same months | RC-3: recorded injection is not greater than generation plus discharge | A bound, coarse by one day of generation at each end where the bill gives dates without times (doc 06 §5.5) |
| B1 with a sub-meter | The sub-meter against the inverter | RC-1 | Both may share one wiring error |
| B4 | The operator's published values against the plant owner's export | RC-4 | Only with the owner's authorisation |

Where no independent reference exists for a dataset, the report must say so and the dataset will be used for profiling and fitting only.

### 4.6 Acceptance criteria

| ID | Criterion | Value |
|---|---|---|
| AC-B1 | Registration | 100 % of datasets registered with hash, licence or authorisation, instrument description, time base and known faults before first use |
| AC-B2 | Faithful ingestion | Every source row accounted for; source files preserved byte-exact; no value altered on the way in (negative values kept) |
| AC-B3 | Coverage of real data | At least two datasets beyond B2, of which one with a cumulative register and one recorded in local civil time (the minimum doc 06a §2.7 states), or a signed record that none could be obtained and which rules stay unfitted for that reason |
| AC-B4 | Fitting | Every tolerance the data can fit carries `threshold_status` `fitted` with quantile, margin, floor and basis; every other tolerance is listed as `provisional` with the reason |
| AC-B5 | False positives on the hold-out | Deterministic rules quarantine or reject at most 1 % of the daylight intervals labelled normal under rule 5 of 4.4 (proposal), per dataset, and every such decision is classified: instrument fault missed by the labels, profile mismatch, threshold, or engine defect. The rate is reported per interval and per day (rule 6 of 4.4), with the number of unlabelled intervals beside it. The comparison figure today is 1,992 of 8,640 intervals refused, 23 %, under a profile that was not fitted to the plant (`QWATT:datasets/README.md:31-41`); that figure counts every interval, day and night, and no labels existed |
| AC-B6 | Seeded faults in real data | The applicable rows of 3.3, seeded by the vector author into real series, are detected as in AC-A1 |
| AC-B7 | Reconciliation | An RC report for every dataset that has a reference; every failed day or period carries an explanation or stays open and listed |
| AC-B8 | Determinism and reproduction | As AC-A5 and AC-A6, from the dataset hashes |
| AC-B9 | Known anomaly explained | The 306 `plausibility.energy_power` refusals on B2 are explained by a re-run with coverage logged (doc 06a TV06a-12) |

### 4.7 Failure conditions

- FC-B1: a dataset used without a stored licence or authorisation.
- FC-B2: the hold-out examined before its bounds were logged, or a threshold changed after the hold-out result with no new hold-out.
- FC-B3: a fitted tolerance outside its floor or its physical bound.
- FC-B4: the rate of AC-B5 above 1 % on the hold-out of any dataset, or any such decision left unclassified. A decision classified as an instrument fault that the labels missed leaves the count only if evidence outside the rule's own output supports it (a second instrument, the publisher's log); the label file is then corrected by a logged change and the hold-out is not reused for fitting.
- FC-B4a: a label assigned or changed after a rule ran on the interval, with no logged reason.
- FC-B5: a time base that cannot be established; the dataset is then excluded, and if no dataset remains for a rule, the rule stays `provisional`.
- FC-B6: any difference between two runs.
- FC-B7: household data found in a public repository or package.

Not finding a dataset for a rule is not a failure. It is a recorded limit, and it moves the burden of that rule to the first 30 days of `ENV-C`.

## 5. ENV-C: live pilot at one physical solar site

### 5.1 Site selection, and the decision on site type

Two configurations are possible. The founders choose (study FD-03 in doc 04 §9; doc 17 holds the register). This plan takes C-1 as the reference and writes the acceptance criteria of 5.10 for it.

| | C-1: PV-only site with export (reference) | C-2: the planned home, with a DC meter | C-2 as the repository plans it |
|---|---|---|---|
| Topology | PV-only inverter, or a battery with its own inverter on the AC bus; connected under net billing; export allowed | 5 kW 48 V hybrid inverter, battery and AC charger on a shared DC bus; no export in the first phase (`QWATT:piloto.html:227-228`, `QWATT:piloto.html:310`) | The same |
| State of the installation | An operating installation that already exists (S-1). No candidate is identified | Not built: the repository's plan installs array, inverter and batteries in its second week (`QWATT:piloto.html:340`). The cost of that installation is the owner's and is outside the list of 10.2 | The same |
| Generation basis | `GEN_AC`: a direct-connected, class-declared AC meter at the inverter output | `GEN_DC`: a class-declared DC meter at the PV input. Whether one rated for up to 500 V can be bought in Chile is TO VERIFY (suppliers; doc 06 TV06-09) | A current meter with no stated class (`QWATT:piloto.html:234`) |
| Reachable tier | T3; T4 in the `bound` form for periods with recorded injection | T2, or T3 if a laboratory calibrates the DC meter; never T4 | T1 |
| Independent reference | The distributor's recorded injection (a bound); a load test against a reference meter; the inverter through the vendor's interface | A load test, if a DC reference meter is available; the inverter | The inverter only |
| Reconciliation shown | RC-1, RC-3 | RC-1, RC-2 | RC-1 between two unclassed sources |
| Certificate eligibility as QWATT would assess it | Not `ELIGIBLE` in the pilot: no Issuer acceptance and no Production Auditor (doc 08 §A.6, IC-17) | `INELIGIBLE` while a scheme's position on DC-side measurement is unknown (IC-14) | `INELIGIBLE` (IC-03) |
| What it tests | The method, with one external bound | The method, with no external reference | The software path on a real device |

Reasons for C-1. It is the only configuration with a reference QWATT and the owner do not control. That reference is a one-sided bound: it shows that generation was not less than the injection the distributor recorded, and its strength is the share of generation the site exports (doc 06 §3.9). Among candidate sites, one that exports a large share is therefore preferred, and the share is reported with every result (AC-C7). Its quantity is the one doc 06 §3.4 ranks second in the measurement hierarchy. It needs the fewest instruments. C-2 remains a valid second step: it is the hard case of doc 06 §3.5, and running it first would spend the pilot on the storage problem before the base case is shown. A commercial rooftop of the size doc 04 §7.4 names would also test the gap hypothesis, but it normally needs transformer-operated metering, which adds the transformer row of doc 06 §3.6. It is proposed as the site after this one, not the first.

Two consequences of choosing C-1. First, the Version 1 position for Layer 1 names an AC meter at the inverter output as the authoritative quantity. That wording holds for C-1 only; at the planned home such a meter would measure the mix of solar and battery energy leaving a hybrid inverter, and the basis would have to be `GEN_DC` (doc 06 §3.5). Second, the repository's current sprint plan lists "Hardware acquisition and third-party pilot sites" as out of scope (`QWATT:instaward-2.html:183`, page source). A C-1 site that is not the planned home is therefore a change to the founders' own plan, not a continuation of it, and needs their decision at W0.

Selection criteria:

| # | Criterion | Kind |
|---|---|---|
| S-1 | One operating PV installation whose electrical work was done and declared by an installer authorised by SEC. The research supports the declaration on form TE4 for generating installations at snippet level only [R1:S7] (TO VERIFY; TV13-02) | Must |
| S-2 | A topology in which one meter measures PV generation: C-1. A DC-coupled site is accepted only under C-2 and is labelled so | Must |
| S-3 | Inverter output current within the rating of a direct-connected meter | Must |
| S-4 | The owner's written consent and data authorisations (5.5), including bills and the inverter vendor's interface | Must |
| S-5 | Access for the installer, the laboratory and the reviewer, including one visit the owner does not announce to QWATT | Must |
| S-6 | Room for a sealed enclosure next to the inverter; mains supply for the gateway; mobile or fixed connectivity. The repository plan leaves the signal "a confirmar en la visita técnica" (`QWATT:piloto.html:297`) | Must |
| S-7 | No planned change to array, inverter or storage during the operation period | Must |
| S-8 | Export under net billing, with bills that show injection | Should; needed for RC-3 and T4 |
| S-9 | An owner who is not a founder, a founder's relative or a member of a founder's household | Should; see below |
| S-10 | A non-residential site, or a home whose adult residents all consent. A non-residential site reduces the personal-data questions and does not remove confidentiality | Should |
| S-11 | Within travel distance of the founders. The location is not published; a repository test already refuses place names and coordinates on deployed pages (`QWATT:ops/site.test.js:385-389`) | Should |

**Conflict of interest if the site belongs to a founder.** Whether a founder owns or lives at the planned home is TO VERIFY (founders; doc 11 TV11-02). If so, doc 11 §8 (COI-02) will apply in full:

- Every record, statement and package must show "site owned by an operator founder".
- The owner's declaration is recorded and does not raise the authorization level: lots reach `two-party` at most (doc 11 §6.1, SOD-09).
- The owning founder cannot act as `technical_verifier` for the site. That founder proposes and the other verifies, for every item; they cannot swap. When the other founder is unavailable, nothing is approved (SOD-10).
- Installation, seals and commissioning are done by the external installer, with the external reviewer present.
- Any dispute will go to the external stage (doc 11 §9.2).
- The pilot then shows nothing about how QWATT handles a site owner at arm's length. Section 9 says what may be stated.

### 5.2 Metering configuration

The configuration is the minimum viable configuration of doc 06 §3.10: items 1 to 8 of its table apply unchanged and are not repeated. For C-1 it resolves to: one generation meter at `GEN_AC` with auxiliary consumption on its reverse register; the site's inverter as second source, pulled through the vendor's interface so that the second series does not pass through the gateway; the distributor's bill or meter data as third reference; one gateway; one sealed enclosure; satellite or reanalysis irradiance for plausibility. No irradiance sensor, no meter on the loads, no change to the distributor's equipment. The connection and the billing meter belong to the distributor (LGSE art. 139 bis, third-party mirror, TO VERIFY at BCN) [R1:F6]; QWATT's meter is a non-billing sub-meter on the customer's side (inference).

```mermaid
flowchart LR
    PV["PV array"] -->|DC| INV["PV-only inverter"]
    INV -->|AC| MG["Generation meter<br/>GEN_AC, class-declared,<br/>direct-connected"]
    MG --> BUS["Site AC bus"]
    BUS --> LD["Site loads"]
    BUS --- MD["Distributor meter<br/>POC_IMPORT and POC_EXPORT"]
    MD --- NET["Distribution network"]
    MG -. "register read" .-> GW["Gateway<br/>signed spool, clock with holdover"]
    GW -. "signed readings and device events" .-> QW["QWATT ingestion"]
    INV -. "vendor interface, second source" .-> QW
    MD -. "bill or meter data, third reference" .-> QW
    SAT["Satellite or reanalysis irradiance"] -. "plausibility only" .-> QW
    REF["Portable reference meter<br/>laboratory or installer"] -. "load test at commissioning and at close" .-> MG
    subgraph ENC["Sealed enclosure"]
        MG
        GW
    end
```

Pilot-specific settings:

- **Slot length.** 5 minutes if the meter's register step is no larger than 1 % of a slot's energy at rated power, otherwise 15 minutes (doc 06 §3.10, item 1).
- **Under net billing the distributor's meter is reported to measure injection and withdrawal at the connection point, not generation** [R5:S69] (snippet-level, TO VERIFY; the reading is an inference). The bill is therefore a bound on generation, not a second measurement of it.
- **A shadow site.** A copy of the live stream will be registered as a separate T0 site. Software-injected faults and the correction drill will run there. Nothing synthetic must ever be written to the live measurement point: `DQ-022` would reject it (`SYNTHETIC_IN_LIVE`), and the live record must contain only what the devices reported. The shadow site will have its own site identifier, measurement point, approved generation counter and signing keys, and every record of it will be T0 whatever the live site's tier. Its lots, statements and packages will carry the shadow identifier and never enter a package of the live site. `DQ-002` `TWIN_SERIES` compares points of one site and so will not fire between the two; the duplicate is declared in both site records instead, so that a reader of either sees it.
- **No household data in public.** The legacy path publishes raw samples to a public repository and writes a site's cumulative energy to the ledger every hour (doc 02 §12, weakness 14). It must not be used for a real home (RG-08).

### 5.3 Commissioning procedure and commissioning record

**Bench acceptance, before installation.** The meter and the gateway will be run together on a bench for at least 72 hours, and the following will be done:

1. The register map is checked against the device itself. Today both shipped maps were checked only against third-party copies of manufacturer documents (doc 06 §3.6).
2. Register step, data type, modulus, identity read-back, status bits and behaviour after a power loss are observed and written into the device profile (doc 06 TV06-17; doc 06a TV06a-03).
3. The gateway key is generated on the device. The clock's holdover drift is measured. The spool is filled, the link cut and restored, and power removed during a write.
4. The device profile is frozen, hashed and signed by both founders.

**Procedure on site.**

| Step | Action | Done by |
|---|---|---|
| CP-1 | Single-line diagram agreed; consent and authorisations on file; work order opened | Installer; founders; owner |
| CP-2 | Meter installed between the inverter's AC output and the site AC bus, in the enclosure with the gateway | Installer |
| CP-3 | Wiring check: with the inverter producing, the forward register advances and the reverse register does not; with the inverter switched off and the site's loads running for a timed interval, the forward register does not advance at all (the test that excludes case AD-08); nothing is connected between inverter and meter; no other source feeds through the meter. Conductors traced and photographed | Installer, reviewer present |
| CP-4 | Parameter read-back: serial number, firmware, addresses, any ratio; compared with the device profile and with the serial number on the calibration certificate; any seal or mark the laboratory applied to the meter checked intact; parameter hash recorded | Installer and one founder |
| CP-5 | Load test against a portable reference meter at two power levels, over a test energy sized as stated below the table | Laboratory or installer, with the reference meter's own certificate |
| CP-6 | Initial values of both registers, read on the display and by the gateway at the same time, with UTC time; the distributor meter's serial and registers photographed | Installer; reviewer present |
| CP-7 | Numbered seals on terminal covers, enclosure and communication cable; each entered in the seal register with position, person, time and photograph | Installer |
| CP-8 | Time synchronisation: gateway time source, measured offset against a clock from another source, holdover state | Founder; reviewer present |
| CP-9 | Gateway key enrolled: the full public key compared, the enrolment event signed by two operator persons and the installer | Founders; installer |
| CP-10 | First signed reading followed end to end: raw frame, reading, receipt | Founder |
| CP-11 | Record signed; declaration to SEC where one is required (TV13-02) | See below |

Sizing of the load test (CP-5), as a proposal the tester may replace with its own method:

- **Test energy.** The meter's register advances in steps, so a comparison read from the register is uncertain by one step. For that step to be at most one tenth of the class limit, the test energy must be at least `10 × step / class limit`: 1,000 register steps for a class 1 meter (limit 1 %). With the 4 Wh step that doc 06 §3.10 gives as the provisional bound for a 5 kW inverter on 5-minute slots, that is 4 kWh, or 48 minutes at full output; with a 10 Wh step it is 10 kWh, two hours at full output. A tester who compares through the meter's test output, where it has one, is not bound by the register step and states so in the report.
- **Power levels.** A PV installation cannot be set to a test point: the levels are what the sun gives. The two levels are taken on one day, one near the day's maximum and one at a lower output, and the report states the power, voltage and duration of each.
- **Reference instrument.** The report names the reference meter, its certificate, and its stated uncertainty at the test points. Whether that uncertainty is small enough to support a conclusion against the class limit is the tester's statement, not QWATT's. QWATT sets no ratio (TV13-26).
- **What the test does not show.** It compares two instruments at two operating points on one day. It is not a calibration, it does not cover the full range of current and power factor of the class, and it does not replace the laboratory certificate. Its use is to catch a gross error after transport and installation, and, repeated at close, a change over the period.

**The commissioning record** binds the instruments to the installation (doc 06 §3.8). It holds:

| Section | Content | Signed by |
|---|---|---|
| Site | Site identifier, single-line diagram, array nameplate, inverter model, serial and rating, storage topology, export setting, coordinates, tilt and azimuth | Installer; site owner |
| Devices | Meter make, model, serial number, firmware, class and standard as printed, type-approval reference, calibration certificate reference; gateway identifier and public key; device profile hash | Installer |
| Wiring and parameters | Results of CP-3 and CP-4 | Installer |
| Load test | Test points, readings of both meters, the tester's statement, the reference meter's certificate reference | Whoever performed it |
| Registers and time | Initial register values; time source and offset | Installer; one founder for the gateway part |
| Seals | Seal numbers, positions, photographs | Installer |
| Photographs | Nameplates, wiring, seals, enclosure, distributor meter; listed by hash | Installer |
| Authorisations | Consent and data authorisations, by hash | Site owner |
| Deviations | Every departure from this plan | All signers |
| Relationships | Each signer's declaration of relationships with QWATT and with the site | Each signer |
| Witness statement | That the record matches what was seen on site on that date | Independent technical reviewer |

Who signs what. The installer will sign as `meter_operator` and is responsible for the installation facts. The site owner will sign the site section and the authorisations. The reviewer will sign as witness. A founder will sign only the gateway enrolment and time-synchronisation entries, and that signature will be shown as QWATT's. A founder's signature never serves as the third-party signature T3 requires. Photographs and location will stay in private storage; the record will enter the evidence log by hash (ADR-020). Whether the installer will sign such a record is TO VERIFY (an authorised installer; doc 11 TV11-14).

### 5.4 Calibration and type-approval evidence

| Evidence | What it must state | From | Needed for | State |
|---|---|---|---|---|
| Type-test or type-approval document | Standard, edition and accuracy class of the meter type: IEC 62053-21 or -22 for an AC meter [R5:S01] [R5:S02], IEC 62053-41 for a DC meter [R5:S07] (all snippet-level, TO VERIFY) | Manufacturer or its test body | T2 | To obtain with the meter |
| SEC product certification | Whether a non-billing sub-meter behind the customer's meter needs it | SEC; installer | Installation | TO VERIFY (TV13-03; doc 06 TV06-08) |
| Calibration certificate for the meter's serial number | Results at stated test points, measurement uncertainty, traceability, date; issued by a laboratory accredited to ISO/IEC 17025 [R5:S50] [R5:S51] (snippet-level, TO VERIFY). INN is reported as the accreditation body and as a signatory of the ILAC arrangement [R5:S79] (snippet-level, TO VERIFY) | Accredited laboratory; not engaged | T3; before installation | Which laboratories have AC or DC energy meters in scope is TO VERIFY (TV13-05) |
| Validity period | Taken from the certificate or set by the reviewer; no general recalibration interval was found (doc 06 §3.9) | Laboratory; reviewer | `DQ-029` | TO VERIFY (doc 06a TV06a-06) |
| Load-test reports | At commissioning and at close; the reference meter's certificate reference | Laboratory or installer | PD-05; AC-C6 | Proposed |
| Manufacturer's verification certificate | Accepted only as what it is; it does not give T3 | Manufacturer | T2 | — |

Rules. QWATT will store certificate identifiers and document hashes, never a yes-or-no flag. The word "calibrated" will be used for the meter and its certificate only, never for the site, the gateway or QWATT's system. A certificate is evidence about one instrument on one date: in 2026 the SEC is reported to have brought charges against a distributor over one model of certified billing meter, with more than 56,000 units under investigation; the proceedings were unresolved and no final sanction was found at the study date [R5:S77] [R5:S78] (snippet-level, press and a parliamentary committee page; no SEC document was retrieved; TO VERIFY).

### 5.5 Data protection and consent

Research position: Ley 19.628 is in force and, as mirrored, requires a legal authorisation or express written consent [R1:F7] (third-party mirror, TO VERIFY at BCN); Ley 21.719 was published on 13 December 2024 [R1:F1] (fetched) and its entry into force is reported postponed to 15 October 2027 [R1:S36] [R1:S37] (snippet-level, TO VERIFY). The ten questions of doc 11 §10.1 are open with Chilean counsel. Until they are answered the pilot will apply the following, as proposals:

1. **Written consent before any collection**, signed by the site owner and, in a home, by every adult resident (whether that is required is TV13-12). It names the data collected (register readings, device events, inverter data, bills, photographs, location), the purposes, who has access including the installer, the laboratory and the reviewer, the storage location, the retention period and how to withdraw.
2. **Separate authorisations** for the distributor's bills and for the inverter vendor's interface, each revocable at the source (doc 11 §7, KC-10).
3. **Nothing identifying in public.** Public packages carry commitments, counts and roots for readings, never interval values of a home. Checkpoints carry no per-site energy (ADR-010). Site identifiers are pseudonymous. Location, photographs, bills and names stay private.
4. **Access.** The confidential package will go to named recipients under a written undertaking. The AI assistant must have no access to hosts or stores that hold the site's data.
5. **Withdrawal.** Collection will stop at once (ST-2). What deletion means for anchored commitments and an append-only log is TO VERIFY (counsel; doc 09 TV09-18); the consent form must say so in plain words before signature.
6. **Publication of signers.** Naming the installer, the laboratory or the reviewer in public material needs their consent (doc 11 §10.1, question 10).

### 5.6 Operation period

| Stage | Length (proposal) | What happens |
|---|---|---|
| Observation | 14 days from commissioning | Readings are ingested, validated and reconciled. No lot is proposed. The repository's plan has the same step with 72 hours of clean data (`QWATT:piloto.html:341`) |
| Operation on provisional thresholds | To day 30 | Deterministic rules act on provisional defaults; statistical detectors record only. Lots may be approved, each marked `threshold_status` `provisional` |
| Fitting and re-evaluation (gate PG-C2) | About one week | Site tolerances are fitted on the first 30 days (doc 06 §5.5; doc 06a §2.7). The period is evaluated again under the fitted set and the detectors |
| Operation on fitted thresholds | At least 9 weeks | Normal operation; the drills of 5.9 |
| Close-out | 2 weeks | Second load test; final packages; hand-over to the reviewer |

The operation period runs from commissioning to the start of close-out. It will end when all of the conditions below hold. The stages above give a floor of about 15 weeks (30 days, about one week of fitting and 9 weeks on fitted thresholds: 14.3 weeks, rounded up). The proposed ceiling is 26 weeks:

| Condition | Why |
|---|---|
| Two complete billing periods of the distributor lie inside it | RC-3 needs a whole period; two show that it repeats. The period length and reading dates are read from the site's bills (TV13-04). With a monthly cycle the worst alignment is one partial period followed by two whole ones, about 13 weeks, inside the floor. With a two-month cycle the same alignment needs about 26 weeks and the ceiling is reached; the cycle must therefore be known before commissioning, and commissioning is timed to a reading date where it can be |
| One daylight-saving transition of `America/Santiago`, if one occurs inside the 26 weeks | Local-day roll-ups of 23 and 25 hours, the device's time convention, bill dates and `DQ-007` are exercised by a real transition. The study has no registered source for the 2027 dates (TV13-09; doc 06a TV06a-08). Study observation, not a registered source: the tz database of the study environment (version 2026f) places the 2026 transitions at local midnight, when a PV-only point produces nothing, and projects the current rule to transition instants of 2027-04-04T03:00:00Z and 2027-09-05T04:00:00Z. A projection is not a decree. If it holds, a commissioning at W18 counted from a W0 in January 2027 falls after the April transition, and only the September one can lie inside the period. The test concerns roll-ups and clocks, not energy. If no transition falls inside the period, the result says so and `DQ-007` rests on `ENV-A` (GP-07) alone |
| At least 9 weeks ran on fitted thresholds | Results on provisional defaults say little about normal operation |
| Every drill of 5.9 is done, the planned outage with back-fill among them | A drill not done is a capability not shown |
| A range of sky conditions was seen: at least five clear and five variable days as `SA-003` classifies them | The shape and envelope checks need both |

**Fitted thresholds and the season.** The site tolerances are fitted on the first 30 days and the period then runs for months, across a change of day length, sun height and temperature. The fitted set is not re-tuned as the season moves. Each monthly reconciliation report (5.8) will state, for every fitted tolerance, the largest value of its statistic in the month against the frozen threshold. A re-fit is made only as a new signed parameter-set version, with the reason, the decision diff against the earlier version and notice to the reviewer; the intervals decided under the earlier version keep their decision records. A tolerance that needed a re-fit inside the period is reported as a finding on the 30-day fitting window (TV13-20).

**The asymmetry between rules and detectors is accepted.** Doc 06a §11 (point 13) asks whether the pilot accepts that deterministic rules act from the first day on provisional defaults while detectors only record until fitted. It does, under three conditions. Lots approved before PG-C2 are marked provisional in every statement. At PG-C2 the first 30 days are re-evaluated; a new finding places the hold `LATE_FINDING` and leads to the correction procedure. No lot from the provisional stage is put before an external party until that re-evaluation is complete.

### 5.7 External review

No external party is engaged. Until each is, the review status of pilot records cannot rise above `internally reviewed`, and a dispute about an act both founders signed stays open (doc 11 §6.2).

| Role in the pilot | Role of doc 11 | Who qualifies | What it signs | What it does not sign |
|---|---|---|---|---|
| Qualified installer | `meter_operator` | An installer authorised by SEC; the licence class required is TO VERIFY (TV13-02). External to QWATT | The installation declaration to SEC where one is required; the commissioning record; seal register entries; a replacement record | Any energy quantity; any QWATT approval |
| Calibration laboratory | None: an external issuer of a document | A laboratory accredited to ISO/IEC 17025 with energy meters in its scope | Its own calibration certificate; its load-test reports | The commissioning record, unless it performed the test on site |
| Independent technical reviewer | `independent_auditor` | A person or firm with metering or power-engineering competence and no relationship with QWATT or the site other than the disclosed engagement (doc 11 §6.1, SOD-02). No accreditation scope for this subject was identified (doc 11 TV11-08) | The witness statement at commissioning; a review with a signed scope naming objects, versions and period; the report of one unannounced visit; the sealed vector set of 3.5; a reproduction note at depth D3 | An assurance statement under a standard. Its review gives `externally reviewed (non-accredited)` |
| External anchor signer | Custody function, not a role | A named person or organisation with a published declaration of relationships (doc 11 §6.1, SOD-06); not the reviewer | Stand-in anchors and signer changes in drills | Anything about data |
| Outside reproducer | `public_observer` | Anyone outside QWATT | A reproduction note for PD-10 | A review |
| Chilean counsel | None | — | An opinion | — |

Terms proposed for the reviewer's engagement: a fixed fee unrelated to volume or outcome; the right to publish its findings; "engaged and paid by QWATT" shown wherever the review is cited (doc 11 §8, COI-03); the reviewer confirms the acceptance numbers of 5.10 before commissioning and may add criteria. The review covers three things: the installation evidence, the method as applied (rules, reconciliation, approvals, corrections), and a sample of records recomputed from raw evidence. It is planned in three contacts: commissioning, after PG-C2, and after close-out.

A recomputation by an outside person from public material, such as the one the repository plans for 4 to 12 January 2027 (doc 11 §6.2), is the outside reproducer's act. It changes no review status.

### 5.8 Monthly reconciliation with the distributor, and the pilot consumer

For each bill the following will be done:

1. The owner supplies the bill and, where possible, a photograph of the distributor meter's registers on the reading date. Both are stored as raw evidence. A bill that states its reading was estimated, or that shows no reading of the meter for the period, is stored and not used as a reference: RC-3 for that period waits for the next bill based on a reading and is then computed over the two periods together.
2. One founder enters the billed import and injection and the reading dates as manual readings on `POC_IMPORT` and `POC_EXPORT`; the other checks them against the document. Manual readings are T1 (`DQ-022`).
3. RC-3 is computed: recorded injection must not exceed generation (plus battery discharge, where storage exists) over the billing period, with one day of generation at each end as tolerance where the bill gives dates without times.
4. RC-1 is reported for the same period: the generation meter against the inverter.
5. The report shows generation, injection, import, the ratio of injection to generation, and two derived monthly figures labelled as derived: generation minus injection, and that figure plus import. Import and export are never netted (doc 07 §3.0, CB-1). The ratio is shown because it is the strength of the bound: at a site that exports a tenth of what it generates, RC-3 confirms only that generation was not below that tenth.
6. A failed RC-3 places the hold `RECONCILIATION_FAILED` on the period and triggers ST-4 if unexplained.

If the distributor releases interval data for the bidirectional meter, RC-3 becomes a daily bound and the consumption side gains hourly resolution. Whether a customer or an authorised third party can obtain it is TO VERIFY (distributor; SEC; TV13-04).

**The pilot consumer for PD-09.** The consumer is the site itself. On `ENV-C` data the plan commits to one calculation only: the location-based method of doc 07 §3.1 on the consumption basis `GRID_IMPORT`, monthly, from the billed import, with a factor version registered from the official publication once that text has been read (doc 07 §10.3, items 1 and 2), or with a hypothetical factor labelled as such. The official factor for the months of the pilot will not exist during the pilot; doc 07 §3.1 allows the latest approved earlier period only as a recorded parameter, with the result flagged provisional, and the run will say so. Hourly on-site matching needs more than the minimum configuration supplies. Doc 07 §8.3 sets the quantity allocatable to the on-site consumer in an hour at generation minus the export measured in that hour, allocates it against the site's whole consumption (`GROSS_LOAD`), and never against the site's own `GRID_IMPORT` (test MT-16). It is therefore run on site data only if the distributor releases interval data for both `POC_EXPORT` and `POC_IMPORT`, or a `LOAD` point is metered, in which case the result carries doc 07's label "export not measured: upper bound" (TV13-13); with monthly bills alone it cannot be computed, and it is shown in `ENV-A` (GP-06 with GP-10) and `ENV-B` alone. A site with storage is matched on `GRID_IMPORT` only (CB-3), so under C-2 no on-site matching is shown at all. Every result carries the lowest tier of its inputs and the line that it supports no statement about the consumer's emissions. This part depends on the first carbon deliverables of doc 16 and does not gate the metering result.

### 5.9 Planned fault and recovery drills

Drills on the live site will be physical acts, announced in the log before they start and listed in the package. Faults that need altered data will run on the shadow site.

| ID | Drill | How | Expected behaviour | Pass criterion |
|---|---|---|---|---|
| DR-01 | Gateway offline with back-fill | The uplink is disconnected for 6 hours in daylight; later for 80 hours, beyond the repository's planned 72-hour buffer (`QWATT:piloto.html:297`) | The spool keeps signed segments; on reconnection they arrive in order; lateness is flagged (`DQ-030` `LATE`); nothing is overwritten. The 80-hour outage also exceeds the 72-hour settling window of doc 06 §4.3: the slots of its first hours are `SLOT_MISSING` when their window closes, their readings arrive `AFTER_SETTLING`, and they form a later lot. No lot approved in the meantime changes. The alert of RG-02 fires within its limit in both runs | The spool chain verifies; no reading lost; the back-filled slots are at slot resolution; no approved lot was altered and no correction was needed; the register closure of AC-C2 holds |
| DR-02 | Gateway power loss | Power to the gateway is cut for 2 hours in daylight while the meter keeps counting | The first read after restart gives the whole register difference as one coarse interval (`DQ-001` `COARSE`), or the meter's load profile is read back | Energy over the outage equals the register difference; no value is interpolated |
| DR-03 | Clock error | Time synchronisation is disabled and the gateway clock set 200 s ahead for one hour, then restored | `clock_status` `unsynchronised` (`DQ-005`, tier cap T1); readings dated ahead of receipt (`DQ-030` `FUTURE`, `QUARANTINE`); a clock-set device event at restoration | Period totals unchanged; affected slots resolved through a coarse interval; every clock change is in the device events |
| DR-04 | Meter replacement | On site with a second calibrated meter if the budget allows; otherwise on the bench twin, with a seal break and re-seal under a work order on site | With the replacement record logged first: `DQ-020` passes; final and initial registers recorded; seals and calibration reference updated; a comparison period opens. Without the record (bench only): `IDENTITY_MISMATCH` | The counter continues without loss or double count across the change; the tier is re-derived from the new evidence |
| DR-05 | Key rotation | A planned gateway key rotation at a site visit; a personal approval key rotation; an anchoring signer change on a throwaway testnet account | Objects signed before and after verify under the key valid at the time; packages verify across the rotation (doc 09 §5.11) | The verifier reports `CONSISTENT` on a package that spans the rotation. The rule for spool segments signed before a rotation must be decided first (doc 06a TV06a-21). No signer of the live anchoring account is rotated before signer-set history exists (doc 11 §7, KR-4) |
| DR-06 | Key revocation | At the site visit of DR-05, with the installer present so that a new key can be enrolled within the hour: the gateway key is declared exposed, and the stated compromise time is the announced start of the drill, so that the held window is the drill's own | Later segments are `REJECTED_AUTH`; intervals first anchored after the compromise time receive the hold `KEY_REVOKED`; the quantity is recovered from the register under a new key enrolled on site (doc 06 §4.3) | Period total equals the register difference; held detail appears only as an unauthenticated annex |
| DR-07 | Correction of an approved lot | On the shadow site: an interval of an approved lot with claimed positions receives a new version, once upward and once downward | `DQ-023` `IN_APPROVED_LOT`; hold `CORRECTION_PENDING`; a correcting lot at a fresh range; the earlier lot `SUPERSEDED`; carry, deficit and void as doc 06 §5.8 | The invariants of PD-08. A real cause on the live site, if one arises, is handled the same way and reported |
| DR-08 | Signer unavailable | (a) One founder signs nothing for 72 hours. (b) The second anchoring service is stopped for 6 hours | (a) Nothing is approved; the backlog is approved afterwards, in order (SOD-10). (b) With a named external signer: a stand-in anchor, labelled as such. Without one: checkpoints stay unanchored and are covered by the next anchor (doc 09 §5.13) | No single-party approval exists; the outage is alerted from outside both hosts within the limit of RG-02; packages show the anchor delay |
| DR-09 | Host loss | One operator host is rebuilt from the runbook; the database is restored from backup | Log heads are recomputed and match the last anchored checkpoint; later entries are rebuilt from raw evidence | No difference against the anchored checkpoint. Today host rebuild is described only (doc 02 §6) |
| DR-10 | Unannounced inspection | The reviewer visits without notice to QWATT | Seal numbers, serial number and wiring match the commissioning record | The reviewer's signed visit report |

### 5.10 Acceptance criteria

All values are proposals to be confirmed with the reviewer before commissioning (TV13-20). The repository's own targets are shown where one exists.

| ID | Criterion | Proposed value | Repository target |
|---|---|---|---|
| AC-C1 | Slot availability after the settling window | At least 97 % of all slots, and at least 99 % outside declared drill and outage windows, carry an interval at slot resolution (neither `SLOT_MISSING` nor `COARSE`), counted at close-out on the final interval versions, back-fill included. The share at the close of each settling window is reported beside it. The first value borrows the reporting benchmark of `DQ-001`, itself a borrowed and unconfirmed figure (doc 06a TV06a-07). Over the 15-week floor the 3 % allowance is 75.6 hours (2,520 h × 0.03): an 80-hour outage that is not back-filled breaches it alone, so a failed DR-01 shows here | "> 99 % en 30 días" (`QWATT:piloto.html:354`) |
| AC-C2 | Register closure | Over the period, the sum of the energies of the current version of every interval of the generation point, whatever its state (`VALIDATED`, `RECONCILED`, `QUARANTINED`, `REJECTED` or on hold), equals last register minus first register, across any logged rollover or replacement: difference 0 mWh. Where a version marked estimated has replaced a measured one, closure is computed on the measured versions and the replacement is listed. The same holds per billing period. Closure shows that normalisation lost and created nothing; it is not a statement about approved energy, which excludes rejected and held intervals and is reported beside it | — |
| AC-C3 | Traceability | 200 intervals recomputed from raw evidence: 200 of 200 equal. The reviewer draws them at random from a seed it publishes after the period closes, and may add intervals of its own choice. A random sample of 200 with no mismatch bounds the mismatch rate below about 1.5 % at 95 % confidence (1 − 0.05^(1/200)); it does not show zero. The full replay of AC-C4 covers every interval, but with QWATT's own code | — |
| AC-C4 | Determinism | A replay of the whole period from stored raw evidence on a clean machine gives the same interval, decision and lot hashes: zero differences | — |
| AC-C5 | Agreement with the second source | After fitting, RC-1 passes at day level on at least 95 % of days without review, and every failed day has a signed outcome. Over the period the two totals differ by no more than the fitted relative term, provisionally 5 %. This is a consistency check, not an accuracy statement | "< 5 %" (`QWATT:piloto.html:355`) |
| AC-C6 | Load tests | Both test reports state that the generation meter read within its declared class limits at the tested points. The conclusion is the tester's, not QWATT's | — |
| AC-C7 | Reconciliation with the distributor | For each complete billing period: recorded injection is not greater than generation plus discharge, within the RC-3 tolerance. Reported with `tier_basis` `bound`, and with the ratio of recorded injection to recorded generation for the period: where most generation is consumed on site the ratio is low and the bound says little (doc 06 §3.9). A bill issued on an estimated reading is not used (5.8) | — |
| AC-C8 | Unexplained decisions | After fitting, deterministic `QUARANTINE` or `REJECT` decisions outside drills on at most 1 % of daylight slots per month, each with a recorded cause; no quarantined interval left without a decision at close | "Cero lotes rechazados por error" (`QWATT:piloto.html:357`) |
| AC-C9 | Clock | Gateway offset within 60 s for at least 99 % of readings and never above 180 s outside DR-03; every synchronisation loss logged. The two values are the provisional limits of `DQ-005`. An offset of 60 s moves each slot boundary by one fifth of a 5-minute slot; period totals are unaffected. The measured distribution of the offset is reported, and the reviewer may set a tighter value from the gateway's datasheet and the bench result (doc 06a TV06a-15) | — |
| AC-C10 | Authorization | 100 % of approved lots `two-party` or higher with two different persons; zero `single-party`; recomputed levels equal claimed levels | — |
| AC-C11 | Duplicates within QWATT | Zero overlapping slots and zero doubly held positions over all lots of the site and its shadow | — |
| AC-C12 | Corrections | DR-07 passed; every real correction closed or open with its hold visible | — |
| AC-C13 | Drills | DR-01 to DR-10 done with their pass criteria met, or a signed record of why one could not be done | — |
| AC-C14 | Anchoring | Every checkpoint anchored with two signatures; none unanchored for longer than 24 hours outside DR-08 | "100 % de los lotes anclados" (`QWATT:piloto.html:356`) |
| AC-C15 | Outside reproduction | One outside party reaches `CONSISTENT` at D2 on the public package without help | "Un tercero re-verifica un lote de punta a punta sin nuestra ayuda" (`QWATT:piloto.html:358`) |
| AC-C16 | External review | The reviewer's signed review, with scope, sample, findings and limits, is delivered and attached to the package. The pilot passes with findings; it does not pass without the review | — |
| AC-C17 | Tier | The lots of the fitted stage are at T3 in C-1, and at T4 `bound` for billing periods that meet AC-C7. A lower result is reported as the result | — |
| AC-C18 | Privacy | No interval value, location, name, photograph or bill of the site in any public repository, package or ledger entry | — |

### 5.11 Failure conditions and stop rules

**Stop rules** halt an activity at once. Each is logged, and lifting one needs both founders and, from ST-3 to ST-6, the reviewer's written view.

| ID | Trigger | Action |
|---|---|---|
| ST-1 | Any electrical safety concern raised by the installer, the owner or a founder | Work stops; only the installer touches the installation. The repository states the same division (`QWATT:piloto.html:320`) |
| ST-2 | Consent withdrawn, or an authorisation revoked | Collection stops; counsel's answer on stored data applies |
| ST-3 | A load test outside the meter's declared class limits | No new lot; existing lots are disputed by the operator; measurement is redesigned before any external approach (doc 04 §8, condition 6) |
| ST-4 | RC-3 fails for a billing period with no explanation within 20 business days (proposal) | No new lot for the site until resolved |
| ST-5 | Register closure differs from zero, or a run is not reproducible | No new lot; defect investigation |
| ST-6 | A key is lost or exposed | The procedures of doc 11 §7 (KR-1 to KR-3); approvals wait |
| ST-7 | Site data found in public | Publication stops; incident record; the owner is told |
| ST-8 | A seal found broken with no work order | Quarantine from the last clean check (`DQ-018`); inspection by the installer |

**Failure conditions.** `ENV-C` is not passed if, at close:

- FC-C1: AC-C2, AC-C3, AC-C4, AC-C10, AC-C11 or AC-C18 is not met. These have no tolerance.
- FC-C2: AC-C6 or AC-C7 is not met and the cause is not established.
- FC-C3: the engaged reviewer delivered no signed review. The work may still be reported, as `internally reviewed`, and nothing in it may be described as independent (doc 04 §8, condition 5).
- FC-C4: the commissioning record lacks the installer's signature, in which case the lots are T2 at most (doc 06 §3.9); or it lacks the reviewer's witness statement and no later inspection report by the reviewer confirms the record against the installation. The witness statement is this plan's requirement, added to doc 06's third-party signature because the installer is engaged and paid by QWATT or by the owner; its absence fails the environment and does not by itself change the tier doc 06 computes.
- FC-C5: fewer than two complete billing periods, or no drill of back-fill, were covered when the 26-week ceiling was reached.
- FC-C6: a stop rule from ST-3 to ST-7 was triggered and not lifted.

A missed value of AC-C1, AC-C5, AC-C8 or AC-C9 is a finding with a cause and a corrective action, reported with the result. The values were set without data from any physical meter; changing them after the fact needs the reviewer's agreement and is listed in the report.

## 6. Operational readiness before ENV-C starts

The audit found single points of failure and monitoring gaps (doc 02 §6 and §12). A simulator loses nothing when a host stops. A site with a real owner must not depend on them. Each item below must be closed, and shown closed by a test or drill on testnet, before gate PG-R.

Order of work. Four items come first, because the others cannot be shown without them and because they change what is built: RG-08 and RG-10 (what is stored, where, and that nothing is altered on the way in), RG-04 (the spool, without which a real outage loses resolution or energy) and RG-11 (hashes that can be regenerated, without which no determinism criterion can be met). RG-01, RG-02 and RG-03 follow: they are the direct lesson of the outage of 27 Dec 2026, which the 14-day run did not survive by the project's own rule, so that run is not evidence of continuity for this plan. RG-05 to RG-07, RG-09, RG-12 and RG-13 can run in parallel with them; RG-14 comes last, on the deployment those items produce.

| ID | Finding of the audit | Required before `ENV-C` | Shown by |
|---|---|---|---|
| RG-01 | The verifier runs on one founder's personal computer, which also runs the watchdog, the relay verifier and the event archiver. On 27 Dec 2026 it lost its connection; by the project's own measure the anchoring outage lasted 3 h 42 min 45 s, against its 2-hour rule | Both operator services on hosts that are not personal computers, in different failure domains; monitoring on neither | DR-08 and DR-09 on testnet |
| RG-02 | The check from outside both hosts was pointed at an earlier drill, and its scheduler started it every 3 to 10 hours, not every 15 minutes. Whether the watchdog alerted on 27 Dec is TO VERIFY (founders; TV13-22) | A monitor outside both hosts and outside the source-control provider's scheduler, pointed at the live site by configuration that a test checks; a stated alert limit (proposal: 30 minutes for a silent gateway, 2 hours for a missing anchor); two alert paths to two persons | A silent-gateway test and a missing-anchor test, each alerting inside the limit |
| RG-03 | Two tools disagree on whether a run was continuous: one sees only unjudged intervals, the other late anchors | One definition of an outage, from which instant it is measured, in one report | The report of DR-08 |
| RG-04 | While the proposer host is down nothing is judged and nothing is back-filled (`QWATT:live/README.md:24`) | Gateway with a signed local spool sized for at least 30 days; ingestion that accepts late segments (doc 06 §4.3) | DR-01, first on the bench |
| RG-05 | One public Horizon instance is the only reader of the chain; code, evidence feeds, CI and the outside check sit in one GitHub organisation managed by one founder | A second ledger reader; raw evidence in object storage with object lock (ADR-004); a second organisation owner; `main` protected with required review (doc 11 §6.1, SOD-07) | Configuration read-back; a restore test |
| RG-06 | No key rotation or revocation procedure exists; a key exposed on 7 Dec 2026 is still a signer of the first anchoring account; the restore of the December paper backups is not recorded | A new anchoring account for `ENV-C` with keys never exposed; restore tested for every key; signer-set history before any rotation; the first account treated as closed (doc 11 §7, KR-5) | DR-05 and DR-06 on a throwaway account; restore records |
| RG-07 | The third signer is unnamed and has signed no anchor of a counted run | A named external anchor signer with a published declaration, or the public wording "2-of-3 multisignature; the founders hold two keys" (ADR-021; study FD-05) | The declaration, or the reworded pages |
| RG-08 | Evidence is public by construction: raw samples in public repositories, cumulative energy on the ledger each hour | Private evidence storage; checkpoint anchoring without per-site energy; public packages with commitments only | AC-C18 checked on the shadow site first |
| RG-09 | Operator error is a recorded cause in both sprints; several drills were described and not done (network cut during a batch close, host rebuild, testnet reset) | Every drill of 5.9 run once on testnet with simulated input; the kill tests of 18 Dec 2026 repeated with the one not done (the network cut during a batch close), each result backed by captured tool output and not by checklist text, which several of the earlier results rest on (doc 02 §6); a written runbook step for each; a second person present for destructive commands | Drill records with the captured output, by hash |
| RG-10 | Silent alteration at ingestion: negative values and resets clamped, timestamps without offset parsed in the host's zone, the clock check optional with a 7,500 s limit, sequence numbers not enforced | The ingestion constraints of doc 06 §4.7 and the rules `DQ-005`, `DQ-009`, `DQ-011`, `DQ-026` in force | `ENV-A` rows FI-005, FI-009, FI-011, FI-026 |
| RG-11 | The verifier does not recompute energy from raw readings; hashes of a real-time run cannot be regenerated from its inputs | Recomputation as a standard verifier step; no host-clock value inside a hashed object | AC-A5; AD-10 |
| RG-12 | The night rule rests on a solar-position function whose accuracy this study questions (doc 06a §11, point 6) | A pinned algorithm with an accuracy bound and vectors over a full year | GP-07 |
| RG-13 | Contract state expires without a keeper; a testnet reset erases accounts | The contract is off the critical path (ADR-011). A written reset procedure for checkpoints, and a second anchor before `ENV-C` as doc 09 §4.1 recommends | A reset rehearsal on a throwaway account |
| RG-14 | No external security test of the system has been made; the outside check planned for 4 to 12 January 2027 is not one (doc 10 §8.4) | The penetration test that doc 10 §8.4 places before any real site sends data, run against a deployment labelled `ENV-A` with the pilot's configuration. A finding the tester rates high keeps PG-R closed until it is fixed or both founders accept it in a signed record. Who performs the test and at what cost is TO VERIFY (doc 10 TV10-06; QT-14). If the founders commission none, PG-R records that as an accepted risk in the same form, and no pilot statement says the system was security-tested | The tester's report with re-test results, or the signed acceptance |

## 7. Roles and responsibilities

Roles, permissions and separation rules are those of doc 11; this table applies them to the pilot.

| Role | Holder in the pilot | Engagement | Responsibilities in the pilot |
|---|---|---|---|
| `platform_operator` | QWATT: the two founders. Which legal person holds the role is TO VERIFY (doc 11 TV11-03; study FD-10) | Exists | Runs ingestion, rules, log, packages, anchoring proposals; keeps the registers of datasets, devices, seals, drills and incidents |
| `technical_verifier` | The founder who did not propose the item | Exists | Recomputes and co-signs releases, lots and corrections. Result: `internally reviewed` |
| `site_owner`, `attribute_owner` | The owner of the chosen site | Not started | Consent and authorisations; site declarations; supplies bills |
| `meter_operator` | External installer | Not started | Installation, seals, commissioning record, replacement |
| `data_provider` | The site gateway; the inverter vendor's interface; the distributor through its bills | Not started | Feeds, under the owner's grant |
| `independent_auditor` | Independent technical reviewer | Not started | Section 5.7 |
| External anchor signer | A named external holder | Not started | Section 5.7 |
| `certificate_issuer`, `registry_administrator` | None in the pilot | Not applicable | The pilot files nothing. Questions to the Issuer are an enquiry, not a role (TV13-07) |
| `energy_buyer` | None. The site as its own consumer for PD-09 | Not applicable | — |
| `public_observer` | Anyone; one outside reproducer for PD-10 | Not started | Runs the published checks |

**What the two founders may sign:**

- lot proposals, and as `technical_verifier` the approval of the other founder's proposal;
- quarantine releases and corrections, always as two different persons;
- anchors, as the operator's two services;
- key enrolment, suspension and revocation events; rule-set and parameter-set releases; dataset registrations; drill and incident records;
- the gateway enrolment and time-synchronisation entries of the commissioning record;
- engagement letters and consent forms, as the counterparty.

**What they may not sign:**

- any review, witness statement or note presented as independent, and any record with a review status above `internally reviewed` (doc 11 §6.1, SOD-02 and SOD-03);
- the commissioning record as the qualified third party, a seal register entry as installer, a calibration document, or an installation declaration to SEC;
- the outside reproduction note of PD-10;
- an owner's declaration that raises the authorization level, where a founder owns the site;
- an approval of their own proposal, with any of their keys;
- a `single-party` approval in `ENV-C`, whatever the reason;
- the closure of a dispute about an act both signed;
- the external anchor signer's signature;
- any request in an external registry. None is made in the pilot.

A line written by the AI assistant is never a founder's approval; an approval is the founder's own signature (doc 11 §6.1, SOD-08).

## 8. Schedule, dependencies and gates

### 8.1 Dependencies

Weeks are earliest dates relative to W0, the week in which the founders approve this plan and decide the site type. Two tracks do not depend on software and start at W0: the external enquiries and quotes, and the writing of test vectors from the rule cards. The runs depend on software that is specified and not built. Doc 16 schedules it, and this plan sets no duration for it:

| Needed for | Engineering precondition (owner of the specification) |
|---|---|
| `ENV-A` | Reading schema v2 and adapters with a raw evidence store (doc 06); the rule engine with `DQ-001` to `DQ-032` and the detectors in record-only mode (doc 06a); normalisation, reconciliation, the approved generation counter, lots and corrections (doc 06); signature envelopes, key registry, evidence log, checkpoints anchored on testnet, the package and the offline verifier (doc 09); the device emulator and generator of 3.2 |
| PD-09 | The calculation-run record, the factor registry and the methods used (doc 07) |
| `ENV-B` | The same engine; a faithful converter for each dataset |
| `ENV-C` | The gateway agent with a signed spool; private storage; the device registry and device events; the readiness items of section 6 |

If a precondition arrives later than its week below, every later week moves with it.

**What the week numbers are, and are not.** The table of 8.2 places the `ENV-A` runs at W7. That is the earliest week the tracks that need no software allow. It is not an estimate of when the software exists: the preconditions above are most of the roadmap's Phases 1 and 2, none is built, and two people build them. The study has no basis for a date, and doc 16 owns it (TV13-24). The durations after gate PG-A do not depend on that date and can be read as offsets from it: PG-B 3 weeks after PG-A, PG-R 6 weeks, commissioning 8 weeks, PG-C2 13 weeks, the start of close-out 23 weeks at the earliest, PG-C3 about 29 weeks. With PG-A at the end of W10 the earliest PG-C3 is about W39, nine months after W0. Three durations inside those offsets are assumptions with no quote behind them: delivery of the meter, the laboratory's lead time for calibration, and the reviewer's availability (TV13-05, TV13-06, TV13-23).

### 8.2 Schedule and gates

| Weeks | Activity | Depends on | Gate at the end |
|---|---|---|---|
| W0 | Plan approved; site type decided (study FD-03); budget for external parties set (study FD-06) | Founders | — |
| W0 to W8 | Enquiries and quotes: installer, laboratories, reviewer candidates, distributor, counsel, external anchor signer; questions to the Issuer and to the I-TRACK secretariat (TV13-07, TV13-08) | Nothing | — |
| W0 to W6 | Vectors, generator and ground truth for `ENV-A`; the sealed external set if a reviewer is engaged | Rule cards of doc 06a | — |
| W2 to W8 | `ENV-B` dataset search, authorisations, registration | Owners; publishers | — |
| W7 to W10 | `ENV-A` runs | Engineering preconditions | **PG-A**: AC-A1 to AC-A11 met; no failure condition open |
| W9 to W13 | `ENV-B`: profiling from W9, in which no rule decides anything; labels fixed (4.4, rule 5); fitting, hold-out and reconciliation from W11 | Datasets for profiling; PG-A for fitting | **PG-B**: AC-B1 to AC-B9 met; no failure condition open |
| W8 to W16 | Site agreement from W8. Purchase orders for meter, gateway and enclosure, and calibration, from W11 | Quotes accepted; site chosen; PG-A before any purchase (PR-02) | — |
| W10 to W16 | Readiness items RG-01 to RG-14: hosting, monitoring, storage and key items from W10; every drill once on testnet from W11 | Nothing for the hosting items; PG-A for the drills | **PG-R**: readiness closed; consent on file; installer and laboratory engaged; reviewer engaged, and the acceptance numbers of 5.10 confirmed by the reviewer in writing; rule set and parameter set at signed tags. Without an engaged reviewer the gate stays closed (see below) |
| W16 to W17 | Bench acceptance | Hardware; calibration certificate | — |
| W18 | Commissioning, with the reviewer present | PG-B, PG-R, bench acceptance | **PG-C1**: commissioning record signed; first signed readings verified end to end |
| W18 to W20 | Observation | PG-C1 | — |
| W20 to W23 | Operation on provisional thresholds | — | **PG-C2**: site tolerances fitted and frozen; the first 30 days re-evaluated |
| W23 to W33, or later under 5.6 | Operation on fitted thresholds; drills; monthly reconciliations | PG-C2 | — |
| W33 to W35, or later | Close-out, 2 weeks: second load test, final packages, dossier | End conditions of 5.6 | — |
| W35 to W39, or later | External review of the dossier and outside reproduction, 4 weeks (the reviewer's own estimate replaces this figure) | Reviewer | **PG-C3**: AC-C1 to AC-C18 assessed; no failure condition; review attached |

```mermaid
flowchart TD
    W0["W0<br/>Plan approved, site type decided"] --> XQ["W0 to W8<br/>External enquiries and quotes"]
    W0 --> VEC["W0 to W6<br/>ENV-A vectors and ground truth"]
    W0 --> DSB["W2 to W8<br/>ENV-B datasets and authorisations"]
    ENG["Engineering preconditions<br/>scheduled in doc 16"] --> RUNA["W7 to W10<br/>ENV-A runs"]
    VEC --> RUNA
    RUNA --> PGA{"PG-A"}
    PGA --> RUNB["W9 to W13<br/>ENV-B profiling, fitting after PG-A"]
    DSB --> RUNB
    RUNB --> PGB{"PG-B"}
    PGA --> RDY["W10 to W16<br/>Readiness items, drills on testnet"]
    XQ --> PRC["W8 to W16<br/>Site agreement, then purchase and calibration"]
    PGA --> PRC
    RDY --> PGR{"PG-R"}
    XQ --> PGR
    PRC --> BEN["W16 to W17<br/>Bench acceptance"]
    PGB --> COM["W18<br/>Commissioning, reviewer present"]
    PGR --> COM
    BEN --> COM
    COM --> PGC1{"PG-C1"}
    PGC1 --> OBS["W18 to W20<br/>Observation, no lots"]
    OBS --> OPP["W20 to W23<br/>Operation, provisional thresholds"]
    OPP --> PGC2{"PG-C2<br/>fitting and re-evaluation"}
    PGC2 --> OPF["W23 to W33 or later<br/>Operation, fitted thresholds, drills"]
    OPF --> CLO["W33 to W35 or later<br/>Close-out, second load test, packages"]
    CLO --> REV["W35 to W39 or later<br/>External review and outside reproduction"]
    REV --> PGC3{"PG-C3"}
```

Each gate will be a record signed by both founders, labelled `internally reviewed`, listing the criteria, the evidence by hash and every deviation. PG-C1 and PG-C3 will also carry the reviewer's signature. A gate is not passed by majority or by time: an unmet criterion without tolerance keeps it closed.

**If no reviewer can be engaged.** The brief defines Environment C as a live pilot "with documented metering configuration and external review", and doc 04 §8 (condition 5) keeps the work in `ENV-A` and `ENV-B` when no independent reviewer, installer or external signer can be engaged within the budget. This plan follows both: PG-R needs a signed engagement with the reviewer, because the reviewer confirms the acceptance numbers before commissioning and witnesses it, and neither can be done afterwards. The founders may still decide, by a recorded decision, to install the meter and run the procedures of section 5 as a field trial. That trial is not `ENV-C`. No gate from PG-C1 to PG-C3 is recorded for it; its result is reported as an internally reviewed field trial on one device; the tier of its lots is whatever doc 06 §3.9 gives for the evidence at hand; and no statement of section 9 that mentions a reviewer or a witness may be made. A reviewer engaged later can review the records and inspect the installation as it then stands. Nobody can witness a commissioning after the fact.

### 8.3 Artefacts handed to an external auditor at the end

| # | Artefact | Variant |
|---|---|---|
| 1 | This plan at the version followed, with its change log and every deviation | Public |
| 2 | Site file: single-line diagram, commissioning record, seal register, device records, device profile and register-map hash, photographs | Confidential |
| 3 | Type-test or type-approval document, calibration certificate, both load-test reports, the reference meter's certificate reference | Confidential |
| 4 | Consent, authorisations, engagement letters and relationship declarations | Confidential |
| 5 | `ENV-A`: generator source, profiles, fault manifests, expected-hash files with their anchors, run reports, the limit report of AC-A4 | Public |
| 6 | `ENV-B`: dataset register, licences and authorisations, profiles, fitting reports with hold-out bounds, reconciliation reports | Public for public datasets; confidential for site data |
| 7 | Rule-set and parameter-set versions with content IDs, and the decision diff between provisional and fitted sets | Public |
| 8 | Evidence packages for the operation period, with the toolkit release hash | Public and confidential variants (doc 09 §9.4) |
| 9 | Trust roots, delivered by a channel other than the package (doc 09 §5.10) | Separate channel |
| 10 | Reconciliation reports per day and per billing period, with the bills as raw evidence | Confidential |
| 11 | Drill records DR-01 to DR-10; the incident, stop-rule and deviation log | Public, with site details removed |
| 12 | Correction and dispute records; the key registry log and custody record | As the package discloses |
| 13 | Operations log: availability, alert history, clock-offset log | Public aggregates |
| 14 | Calculation-run records and factor registry records, if PD-09 was run on site data | As the package discloses |
| 15 | The gate records PG-A to PG-C3 | Public |
| 16 | The list of known limits (doc 06a §9; the results of 3.4) and of open TO VERIFY items | Public |

## 9. What a passed pilot allows QWATT to state, and what it does not

Statements below are permitted only if PG-C3 is passed, only with the scope shown, and only with the numbers of the reports. Each public statement names the network (testnet), the number of sites (one), the period, the tier and the review status.

| May be stated | Condition |
|---|---|
| "QWATT recorded the generation of one solar installation for N weeks from a class-declared meter with a calibration certificate from an accredited laboratory, commissioned by an external installer (measurement evidence tier T3)." | AC-C17 at T3; the laboratory and the installer named only with their consent |
| "In each of the N billing periods covered, recorded generation was not less than the injection the distributor billed; injection was X % of recorded generation." | AC-C7. The sentence must not be shortened to "reconciled with the distributor", and the share must not be dropped: the bill bounds generation and does not measure it, and the share says how much of the generation the bound reaches |
| "Every approved quantity was signed by two persons of QWATT (internally reviewed)." | AC-C10 |
| "An external reviewer, engaged and paid by QWATT, reviewed the installation evidence, the method and a sample of records, and signed a report with these findings: …" | AC-C16, with the reviewer's scope and limits quoted, not paraphrased |
| "A person outside QWATT re-ran the published checks on the public package and obtained a consistent result." | AC-C15; all sources the check depends on are published (study FD-11) |
| "Within QWATT's own records, no approved watt-hour of the site was recorded twice." | AC-C11 |
| "The rules detected N of N seeded faults of these kinds; these cases are not detected: …" | The detection matrix and the limit report, published together |
| "The site is owned by a founder of QWATT." | Required in every statement if true |

| Still not allowed | Why |
|---|---|
| Any wording that a pilot record is a certificate, REC, I-REC(E), guarantee of origin, carbon credit or offset, or eligible for one | ADR-001, ADR-016; the conditions of 1.3 are unmet |
| "Verified", "certified", "audited" or "accredited" for QWATT, its method or its records | The review is non-accredited; "verified" belongs to accredited verification (doc 09 §9.5) |
| "Independent verification" for anything the founders signed | Doc 11 §6.1, SOD-02 and SOD-05 |
| An accuracy percentage for the site or the system; "calibrated system"; "revenue-grade" | Only the meter has a class and a certificate (doc 06 §3.6) |
| That the energy was renewable, or that the meter measured the stated array, as something cryptography shows | Anchoring shows that a record has not changed and who signed it. The installation facts rest on the commissioning record and the reviewer's visit |
| That the owner holds the environmental attribute, or that no other system records the same generation | Doc 08 §C.4 |
| Any statement about the consumer's emissions, avoided emissions, or hourly matching as a recognised granular certificate | Doc 07 §10.1 |
| Recognition, approval or acceptance by SEC, the Coordinador, an Issuer, a registry or any authority | None exists; enquiries are not recognition |
| That the method works for other sites, technologies or sizes; that there is demand | One site; the tests of doc 04 §7.4 are separate |
| Production readiness or a mainnet step | Doc 09 §8.1 |
| That a named external signer co-controls anchoring, unless RG-07 was closed with a named holder | ADR-021 |

If the pilot ran in configuration C-2, the first two permitted statements change: the tier is the one reached, the quantity is DC energy at the PV input, and no sentence about the distributor may be made. If no review was delivered (FC-C3), no sentence may suggest an outside check beyond the outside reproduction.

## 10. Risks, costs, status and open points

### 10.1 Risks to the pilot

| ID | Risk | Effect | Response |
|---|---|---|---|
| PR-01 | Only the planned home is available, and it belongs to a founder | No external reference; COI-02; method-only result | Decide at W0 (study FD-03); search for a C-1 site in parallel; label the result |
| PR-02 | The engineering preconditions take longer than the external track | Hardware and engagements wait | Commit to procurement only after PG-A |
| PR-03 | No accredited laboratory has the meter type in scope, or its lead time is long | T3 not reached | Ask at W0 (TV13-05); choose the meter with the laboratory |
| PR-04 | The installer will not sign a commissioning record beyond the regulatory declaration | T3 not reached | Agree the record's text before engagement |
| PR-05 | No reviewer can be engaged within the budget | PG-R stays closed and `ENV-C` does not start; nothing above `internally reviewed`; the external dispute stage stays empty | Doc 04 §8, condition 5: work stays in `ENV-A` and `ENV-B`, with no claim of independence. A field trial under 8.2 is the founders' option, reported as such |
| PR-06 | The distributor gives no data beyond the bill, or the site does not export | RC-3 coarse or absent; no T4 | S-8 as a selection criterion; photographs of the meter's registers on reading dates |
| PR-07 | Provisional thresholds quarantine a large share of real data, as the unfitted profile did on the public dataset | Backlog of manual reviews for two people | The observation stage; fitting at day 30; `ENV-B` first |
| PR-08 | One founder is unavailable | Approvals wait (SOD-10) | Accept the delay; never a single-party fallback; extend the period |
| PR-09 | Connectivity at the site is poor | Late data | The spool; DR-01 sized beyond the expected outage |
| PR-10 | Testnet is reset during the operation period (doc 09 TV09-08) | Anchors lost on the ledger | RG-13 |
| PR-11 | Consent is withdrawn | Period cut short | ST-2; choose a site with a stable owner; plain consent text |
| PR-12 | The meter or gateway fails | Gap; replacement | DR-04 procedure; a spare gateway image |
| PR-13 | Public wording runs ahead of the evidence | Misleading claim | Section 9 as the only source of pilot statements; review of each text by the founder who did not write it |
| PR-14 | The Issuer answers that only settlement data is accepted, or that a QWATT record conflicts with its declaration | The certificate-facing use of pilot evidence closes | Doc 04 §8, conditions 1 and 4; the pilot's method result stands |

### 10.2 Costs to obtain as quotes

No price is stated in this study. Reported registry fees are not reproduced here and are not used in any reasoning. Each line below is a quote to obtain before PG-R (TV13-23; study FD-06):

| ID | Item | From |
|---|---|---|
| QT-01 | Generation meter of the chosen class, with documents; a second unit if DR-04 runs on site | Suppliers |
| QT-02 | Gateway hardware, preferably with a hardware key store (doc 11 TV11-17); storage; modem and data plan | Suppliers |
| QT-03 | Enclosure, numbered seals, cabling, protection | Installer; suppliers |
| QT-04 | Installation, commissioning visit, signature of the commissioning record, any declaration to SEC; a later visit for DR-04 and DR-05 | Installer |
| QT-05 | Calibration of the meter before installation; two on-site load tests with a reference meter | Laboratory |
| QT-06 | Independent technical review: three contacts, one unannounced visit, the sealed vector set, the report | Reviewer candidates |
| QT-07 | Legal opinion on the data-protection questions and on the nature of an evidence statement | Chilean counsel |
| QT-08 | Hosting for two operator hosts, database, object storage with object lock, backups | Providers |
| QT-09 | Monitoring outside both hosts; alert delivery | Providers |
| QT-10 | Irradiance data licence, if the chosen source is not free (doc 06 TV06-12) | Provider |
| QT-11 | Accredited time-stamps, if a second anchor of that kind is adopted (doc 09 §4.1) | Provider |
| QT-12 | Compensation or cost of the external anchor signer, if any; it must be declared | The signer |
| QT-13 | Travel to the site; a contingency for a replacement device | Founders |
| QT-14 | Penetration test before PG-R (RG-14; doc 10 §8.4) | Tester candidates (doc 10 TV10-06) |

### 10.3 Status

| Element | Status |
|---|---|
| Simulator, fault schedule, 31 pinned conformance cases, run audit. Test input: simulator and declared files | `Implemented and tested` |
| One public dataset replayed offline, values altered by the converter | `Partially implemented` |
| Device emulator, independent ground truth, fault catalogue, adversarial set, sealed external vectors | `Proposed` |
| `ENV-B` dataset register, authorisations, fitting | `Proposed`; site data `Requires external integration` |
| Physical site, generation meter, gateway, commissioning | `Proposed` |
| Installer, calibration laboratory, external reviewer, external anchor signer | `Requires external integration`; none engaged |
| Interval data from the distributor | `To verify` |
| Review of the method by a body accredited for the scope | `Requires independent accreditation`; no scope identified |
| Any certificate request for pilot energy | `Requires regulatory or registry authorization`; outside the pilot |

### 10.4 TO VERIFY

Doc 17 consolidates these as open questions. Items that repeat an open point of another document name it.

| ID | Question | Who can answer |
|---|---|---|
| TV13-01 | Which site and which configuration (C-1 or C-2); who owns it; who lives there (doc 11 TV11-02; doc 06 TV06-20) | Founders |
| TV13-02 | The SEC regime for the pilot's installation: the installer class required; the rules and declaration for self-consumption without injection with a battery that can charge from the grid; whether adding a generation sub-meter needs a new or amended declaration (doc 03, VA-07). The repository's sentence on the declaration (`QWATT:piloto.html:309`) is supported at snippet level only, and its statement that the installer holds "clase A o B" (`QWATT:piloto.html:320`) has no source in the study's register | SEC; an authorised installer |
| TV13-03 | Whether a non-billing sub-meter needs SEC product certification (doc 06 TV06-08) | SEC; installer |
| TV13-04 | The distributor's billing period (one month or two) and reading dates, and whether its bills state when a reading was estimated: both decide the length of the operation period (5.6) and which bills serve RC-3 (5.8); whether the customer or an authorised third party can obtain interval data from the bidirectional meter, and in what form; how the meter registers import and export (doc 06 TV06-03, TV06-16) | Distributor; SEC |
| TV13-05 | Which accredited laboratories calibrate AC or DC energy meters of the chosen class; lead time; whether they perform on-site tests with a portable reference meter (doc 06 TV06-07) | INN directory; laboratories |
| TV13-06 | Who can act as independent technical reviewer; whether any accreditation scope covers the subject (doc 11 TV11-08); whether a candidate will witness commissioning and write the sealed vector set | Candidates; INN |
| TV13-07 | Questions to the I-REC(E) Issuer for Chile (reported as SCX [R3:S8] [R3:S27]; snippet-level, TO VERIFY): evidence accepted for self-consumed generation without settlement metering; the measurement point and whether a DC-side quantity is acceptable; who acts as Production Auditor; whether a non-accredited external review has any weight; the share of estimated data accepted; whether it already operates a route for self-consumed generation, and on what evidence; whether a QWATT record conflicts with the per-request declaration (doc 03a VB-03; doc 06 TV06-01; doc 11 TV11-10; doc 09 TV09-19, TV09-20) | The Issuer |
| TV13-08 | The Verification Label route for small devices: criteria, steps, and whether a holder must be an I-TRACK Platform Operator, an accredited role QWATT does not hold (doc 03a VB-01b; doc 11 TV11-11) | I-TRACK secretariat |
| TV13-09 | Daylight-saving transition dates of `America/Santiago` in the planned operation period, and the decree that fixes them (doc 06a TV06a-08) | The tz database; Ministerio de Energía |
| TV13-10 | Public datasets for classes B3 and B4, and their licences (doc 06a TV06a-01; doc 06 TV06-04) | Founders, by search; publishers; Coordinador |
| TV13-11 | Which site can supply authorised historical data, from which system, with what metering documentation, and whether the vendor's terms allow it (doc 06 TV06-19) | Founders; site owners; vendors |
| TV13-12 | Consent: whose signature is needed in a home; retention; what withdrawal means for anchored commitments (doc 11 TV11-12; doc 09 TV09-18) | Chilean counsel |
| TV13-13 | Whether hourly or 15-minute consumption data exists for the site, who holds it and under what consent (doc 07 §10.3, item 14) | The owner; the distributor |
| TV13-14 | The official emission factor values and text to register for a calculation on site data (doc 07 §10.3, items 1 and 2) | Ministerio de Energía |
| TV13-15 | The meter model: class, register step and data type, load-profile memory, identity read-back, status bits, support for authenticated Modbus (doc 06 TV06-11, TV06-17; doc 06a TV06a-03) | Suppliers; bench acceptance |
| TV13-16 | The gateway: hardware key store, signing rate, clock holdover drift (doc 11 TV11-17; doc 09 TV09-22; doc 06a TV06a-15) | Supplier; bench acceptance |
| TV13-17 | The irradiance source and its licence (doc 06 TV06-12; doc 06a TV06a-02) | Provider |
| TV13-18 | The external anchor signer's identity and consent to be named (doc 11 TV11-01) | Founders; the signer |
| TV13-19 | The result of the outside review planned for 4 to 12 January 2027, and the relationship of the person who performs it (doc 11 TV11-19) | Founders |
| TV13-20 | Confirmation or replacement of every proposed value in 5.10, 5.6 and RG-02 | The reviewer; founders |
| TV13-21 | Whether production serves commit `78e8e3c` of the pilot page | Founders |
| TV13-22 | Whether the watchdog alerted during the outage of 27 Dec 2026 (doc 02 §6) | Founders |
| TV13-23 | Every quote of 10.2 | The parties named there |
| TV13-24 | Which deliverables of doc 16 form the engineering preconditions of 8.1, and their dates. This plan gives earliest weeks and no duration for that software | Doc 16 |
| TV13-25 | The brief asks the pilot to demonstrate reproducible carbon calculations (PD-09), while the roadmap places carbon accounting in Phase 4, after the physical pilot of Phase 3. This plan shows PD-09 in `ENV-A` and `ENV-B` and makes the `ENV-C` part conditional (5.8). Doc 16 must either place the calculation-run record, the factor registry and one method before gate PG-A, or state that PD-09 is shown on T0 data only | Doc 16; founders |
| TV13-26 | Whether a tester will perform the on-site load test as 5.3 sizes it, by which method (register comparison or the meter's test output), and with what stated uncertainty of the reference instrument | Laboratories; installer |
