# 06 · Energy Data and Validation Specification — physical measurement, ingestion, reconciliation

| | |
|---|---|
| Document type | Proposed design, Version 1 |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Reviewed in doc 14 and revised in doc 15. Where they differ, doc 15 prevails. |
| Version 2 disposition | Normative for register-difference energy, integer accounting and tiers T0 to T3 as amended by doc 15 CH-07. Tier T4, hybrid sites and counter-range lots are withdrawn or deferred. See doc 15. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

## 1. Scope and reading rules

This document specifies Layer 1 (physical measurement), Layer 2 (ingestion and the canonical reading schema) and Layer 4 (reconciliation, energy lots, integer accounting, corrections). Layer 3 is doc 06a; its rules are referenced by ID (`DQ-001` to `DQ-025` from the brief, `DQ-026` to `DQ-032` and the detectors `SA-001` to `SA-005` added by doc 06a) and not defined here. Identifiers defined here: constraints `RS-01` to `RS-15`, normalisation rules `N-1` to `N-8`, reconciliation checks `RC-1` to `RC-5`, transitions `R-`, `I-`, `L-`, `E-`, approval steps `AS-1` to `AS-9`, and open points `TV06-01` onward (section 7).

- **Today** marks what the repositories contain, cited `QWATT:path:line` or `soroban:path:line`.
- **Research** facts are cited `[R<n>:<ID>]`. Publishers' sites (IEC, ISO, CNE, SEC, Coordinador, I-TRACK) could not be opened. A fact seen only as a search snippet carries "(snippet-level, TO VERIFY)" on first use; one from memory carries "(from memory, TO VERIFY)". No clause number or error-limit table of a standard was retrieved.
- Everything else in sections 3 to 5 is **proposed**. Rules are written with "will" or "must", or in the present tense of a specification ("a lot is …"); neither form means the thing exists. Section 6 says what exists. Schemas, JSON and formulas are specification, not code.

No physical meter has been read by QWATT (`QWATT:ingest/README.md:115-116`); nothing here has been tested on hardware. `piloto.html` was read from the repository at commit `78e8e3c`. On 2026-12-31 the live site served it with the content of that commit (doc 02 §9); which commit the hosting service built from is TO VERIFY (founders). Tiers T0 to T4 replace the repository's levels A0 to A4 (`QWATT:docs/VERIFICATION-MODEL.md:185-191`; ADR-015).

## 2. What exists today

Doc 02 holds the assessment and section 6 the status of each capability. In short: an interval record v1.1.0 holding a pair of meters in integer mWh (`QWATT:protocol/interval.schema.json:4-51`), adapters tested on a simulator and on files, raw payloads bound to the interval by hash, gates that count the lower of two meters, and a contract counter floored to Wh with ranges claimed once (`soroban:contracts/qwatt-issuance/src/lib.rs:344-354`, `soroban:contracts/qwatt-issuance/src/lib.rs:402-416`). The record has no field for serial number, accuracy class, calibration, firmware, direction, reading status or signature (`QWATT:protocol/interval.schema.json:8-53`). Neither repository has a lot, correction or dispute object.

## 3. Layer 1 — Physical measurement

### 3.1 Principles

1. The energy quantity comes from a meter's own cumulative register (ADR-006). Power samples support checks only.
2. Each quantity has one authoritative source. Other sources confirm it or trigger quarantine; they never replace it silently. This changes today's rule of counting the lower of two meters (`QWATT:protocol/gates.spec.json:18`): summed over a period, the lower of a classed meter and an unclassed inverter is a quantity no instrument measured.
3. Every measurement point has a commissioning record binding the instrument to the installation.
4. A tier is derived from recorded evidence, interval by interval, never asserted.
5. Signatures and hashes protect a record after capture. They say nothing about whether the meter was right or attached to the right array.

### 3.2 Measurement points and direction convention

A measurement point (`mp_…`) is one code at one electrical location of one site. At any time it is bound to one **primary** device channel, the only one that can feed a counter, and optionally to **secondary** channels at the same location: a second source (for example the inverter's own energy value at `GEN_AC`) or an external reference (the distributor's data at `POC_EXPORT`). The role of a channel is fixed in the site configuration version, not in the reading. Several points of one code may exist, for example one `GEN_DC` per MPPT input. The codes are technology-neutral; a wind or hydro plant uses the same points, and only the solar-specific rules of doc 06a (such as `DQ-010`) do not apply.

| Code | Location | Quantity counted |
|---|---|---|
| `GEN_AC` | AC terminals of a PV inverter, before any load or battery connection | energy leaving the inverter |
| `GEN_DC` | PV input of an inverter or charge controller | energy leaving the array |
| `POC_EXPORT` | point of connection to the network | energy leaving the site (injection) |
| `POC_IMPORT` | same | energy entering the site (withdrawal) |
| `BESS_CHARGE` | battery terminals (DC) or battery-inverter terminals (AC) | energy entering the battery |
| `BESS_DISCHARGE` | same | energy leaving the battery |
| `AUX` | supply to the plant's own equipment, including reverse flow into an inverter | energy consumed |
| `LOAD` | site consumption | energy consumed |

Direction: `export` is energy leaving the asset behind the point (array, inverter, battery, site); `import` is energy entering it. Each code has one direction, so a bidirectional meter supplies two measurement points from two registers. Quantities are non-negative by convention. A negative value from a device is kept, flagged and examined (`DQ-009`), never sign-flipped; a reversed current transformer is corrected physically, with a record.

An approved generation counter (AGC) exists only on a generation point: `GEN_AC`; `GEN_DC` where `GEN_AC` cannot isolate PV (3.5); `POC_EXPORT` for a plant whose settlement meter measures its generation. A site has one generation basis at a time, fixed in its configuration version: the point or points of one code whose quantities cannot contain one another, such as one `GEN_DC` per MPPT input. The same energy is never counted on two AGCs, for example at `GEN_AC` and at `POC_EXPORT` (doc 08, E-12).

### 3.3 Sources of measurement

| Source | Measures | Accuracy basis | Read by | Evidence of | Limits | Hierarchy |
|---|---|---|---|---|---|---|
| Revenue-grade electricity meter (settlement or billing) | Active energy per direction at the connection point; load profile | Type-tested class: IEC 62053-21 (classes 0,5, 1, 2) [R5:S01]; IEC 62053-22 (0,1 S, 0,2 S, 0,5 S) [R5:S02] (snippet-level, TO VERIFY). Chilean settlement meters are reported as static meters of class 0,2 %, read remotely into the Coordinador's platform [R5:S64] [R5:S66], with 15-minute integration [R1:S15] [R1:S16] (all snippet-level, TO VERIFY). A third-party summary of the 2026 connection norm for medium-voltage small distributed generators reports at least four channels stored for 40 days [R1:F20] (fetched, third party; not verified in the norm and not shown to apply to low-voltage sites, TO VERIFY) | Owner's system, bill, operator API | Energy crossing that point | Not QWATT's to seal or configure; under net billing it sees injection and withdrawal, not generation [R5:S69] (snippet-level, TO VERIFY) | Level 1 |
| Inverter | DC and AC power, a cumulative energy value, fault codes | Internal measurement, no class. Two vendor manuals, seen only as snippets of third-party copies, are reported to say that displayed values must not be used as a basis for invoicing [R5:S52] and that the inverter display is not a calibrated measuring device [R5:S53] (snippet-level, TO VERIFY); one registry's help page does not accept inverter data [R5:F4] (fetched) | Modbus; SunSpec models [R5:F2] (fetched); vendor API | Operating state; a second estimate of generation | Firmware can change the computation; a hybrid's AC output mixes sources (3.5) | Level 3, supporting |
| SCADA system | Plant telemetry: power, status, set-points, alarms | None of its own | Historian export; IEC 61850 or OPC UA links [R5:S39] [R5:S40] (snippet-level, TO VERIFY) are outside Version 1 | Operating context: curtailment, outages | Values may be scaled, averaged or substituted; exports are editable | Level 4 |
| Data logger | Copies of values polled from other devices | None of its own | HTTP or MQTT push; file | Continuity through outages | An intermediary that can alter or drop data | Level 4 |
| IoT gateway | Nothing; it polls, timestamps, keeps raw frames, signs and spools | Not applicable; its clock matters (3.7) | Pushes to QWATT | What was read from which address and when, unchanged since signing | Attests what it read, not what the meter measured. The base Modbus protocol has no authentication, which a separate TLS profile for Modbus TCP was specified to add [R5:S32] (snippet-level, TO VERIFY); a plain Modbus answer therefore gives no proof of device identity (inference) | Custody, not a source |
| Independent reference meter | The primary meter's quantity, in parallel or in an on-site test | Own class and a calibration certificate from an ISO/IEC 17025-accredited laboratory [R5:S48] (snippet-level, TO VERIFY) | Register reads; test report | In-service accuracy of the primary meter | Cost; independent only if held by another party | Commissioning and T3 checks |
| Solar irradiance sensor | Plane-of-array irradiance | ISO 9060:2018 pyranometer classes [R5:S26]; IEC 61724-1:2021 monitoring classes A and B [R5:S23] (snippet-level, TO VERIFY). A reference cell is a proxy, not a pyranometer | Logger or Modbus | Plausible shape and size of generation | Soiling, shading, misalignment | Level 5, plausibility only |
| Weather information | Satellite or reanalysis irradiance, temperature, cloud | Provider's validation (provider TO VERIFY) | API pull kept as raw evidence | A reference the site cannot influence | Coarse in space and time | Level 5 |
| Grid connection point | `POC_IMPORT`, `POC_EXPORT` | Billing or settlement meter; connection and meter belong to the distributor (LGSE Art. 139 bis, third-party mirror, TO VERIFY at BCN) [R1:F6] | Bill; distributor or operator data | Net exchange with the network | Says nothing about generation behind it | Level 1 |
| Behind-the-meter generation | `GEN_AC` | No regulated meter measures it under net billing (inference from [R5:S69]); QWATT's generation meter | Gateway register read | Gross generation | Unregulated: its weight comes only from class evidence, calibration, commissioning and outside review | Level 2 |
| Grid imports and exports | The connection-point meter's two registers | As the connection point | Monthly bill; interval data only if the distributor releases them: access to smart-meter data is reported to be governed by a distribution-metering annex and the personal-data law [R1:S28] (snippet-level; TO VERIFY: distributor, SEC) | A bound: injection cannot exceed generation plus storage discharge | Net-billing users may inject stored energy, so injection alone does not show renewable origin [R1:F6] [R1:F14] (fetched from third-party mirrors, TO VERIFY at BCN) | Level 1 |
| Battery charging and discharging | `BESS_CHARGE`, `BESS_DISCHARGE` | Inverter or BMS values, unclassed; IEC 62053-41 defines DC meter classes 0,5 and 1 [R5:S07] (snippet-level, TO VERIFY) | Inverter registers; DC meter | Whether output came from the battery (`DQ-024`) or the battery from the grid (`DQ-025`) | Losses; storage is reported as not registrable as a production facility under I-REC(E) [R3:S18] (snippet-level, superseded version, TO VERIFY) | Supporting; mandatory where storage exists |
| Auxiliary consumption | `AUX` | Reverse register of the generation meter | Same read as generation | Gross against net generation | Whether a scheme counts gross or net is TO VERIFY (issuer) | Supporting |

### 3.4 Measurement hierarchy

1. Settlement or billing meter at the point of connection: authoritative for energy exchanged with the network, and for the generation of a plant whose settlement meter measures it.
2. Dedicated class-declared generation meter, read from its cumulative register: authoritative for gross generation behind the meter, at `GEN_AC` for a PV inverter without DC-coupled storage and at `GEN_DC` with it (3.5).
3. Inverter: supporting evidence and second source; alone it supports T1 only.
4. Data logger and SCADA: carriers. A value inherits the tier of the device it reports only if the export names that device's serial number and carries its cumulative register; otherwise it is T1.
5. Irradiance and weather data: plausibility evidence only, never a quantity.

Battery flows and auxiliary consumption take a dedicated meter where fitted, otherwise inverter or BMS values at T1. The distributor's injection data give a lower bound for generation plus battery discharge; they do not measure generation.

Independence of paths. A second source confirms the primary only as far as it is independent of it. Three cases must be told apart, and each reconciliation report will name the one that applies:

| Case | Example | What agreement shows | What it does not show |
|---|---|---|---|
| Same gateway, different instrument | Meter and inverter both polled by the QWATT gateway | The two instruments agree: wiring, scaling and register-map faults are unlikely | Nothing about a compromised or cloned gateway, which can fabricate both series |
| Different path, same owner | Meter through the gateway; inverter through the vendor's cloud, pulled by QWATT with the owner's credentials | As above, and the gateway alone cannot fabricate both | Nothing about a site owner who controls both devices |
| Different path, different party | Meter through the gateway; injection or settlement data from the distributor or the system operator | A quantity the site and QWATT do not control bounds or equals the claim (T4) | Behind the meter it bounds generation and does not measure it (5.5) |

The pilot configuration therefore prefers the vendor-API route for the second source where the inverter offers one (3.10, item 2), and keeps the local Modbus read of the inverter as supporting data.

### 3.5 Single-line diagrams

(i) Rooftop PV behind the meter under net billing. The distributor's meter sees only the difference between generation and consumption; the generation meter is the only instrument measuring what the array produced.

```mermaid
flowchart LR
    PV["PV array"] -->|DC| INV["PV inverter"]
    INV -->|AC| MG["Generation meter<br/>GEN_AC, and AUX on its reverse register"]
    MG --> BUS["Site AC bus"]
    BUS --> LD["Site loads<br/>LOAD"]
    BUS --- MD["Distributor meter<br/>POC_IMPORT and POC_EXPORT"]
    MD --- NET["Distribution network"]
    MG -. "register read" .-> GW["Gateway"]
    INV -. "second source" .-> GW
    GW -. "signed readings" .-> QW["QWATT ingestion"]
    MD -. "bill or meter data, third reference" .-> QW
```

(ii) The same site with a battery on a DC-coupled hybrid inverter. PV, battery and the AC port meet on one DC bus inside the inverter. The AC output in any interval may be PV energy, battery energy stored earlier, or both; with an AC charger the battery may also hold grid energy. An AC meter on the inverter output therefore does not measure PV generation, and counting it would risk `DQ-024` and `DQ-025`. The measurement that removes the ambiguity is a meter on the PV input (`GEN_DC`): the battery never feeds through it. Battery and AC-side measurements stay as supporting evidence, to close the balance: PV input plus battery discharge plus AC input is never less than AC output plus battery charge.

```mermaid
flowchart LR
    PV["PV array"] -->|DC| MDC["DC meter<br/>GEN_DC"]
    MDC --> HYB["Hybrid inverter<br/>shared DC bus"]
    BAT["Battery"] <-->|DC| MB["Battery measurement<br/>BESS_CHARGE and BESS_DISCHARGE"]
    MB <--> HYB
    HYB <-->|"AC, both directions"| MAC["AC meter<br/>mixed flow, not GEN_AC"]
    MAC <--> BUS["Site AC bus"]
    BUS --> LD["Site loads<br/>LOAD"]
    BUS --- MD["Distributor meter<br/>POC_IMPORT and POC_EXPORT"]
    MD --- NET["Distribution network"]
    MDC -. "register read" .-> GW["Gateway"]
    MB -. "supporting" .-> GW
    MAC -. "supporting" .-> GW
```

Three consequences. First, `GEN_DC` is energy before conversion losses, so it is larger than the AC energy the site could use or inject; whether a recognised scheme accepts a DC-side quantity is TO VERIFY (the I-REC(E) Issuer for Chile; a production auditor), and until it is answered such lots must not be assessed as certificate-eligible (5.10; doc 08, IC-14). Second, the alternative of computing PV energy on the AC side as AC output minus battery discharge plus battery charge, each scaled by an assumed conversion efficiency, is a calculation and not a measurement: it will not form generation intervals or feed a counter, and appears only inside the balance check RC-2 (5.5). Third, the ambiguity belongs to DC coupling. With an AC-coupled battery (its own inverter on the site AC bus) a meter between the PV inverter and the bus still measures PV generation at `GEN_AC`, as in diagram (i); the battery flows are then measured separately only to check `DQ-024` and `DQ-025`.

The existing `rooftop` profile also needs attention: it holds an AC meter between 0.88 and 1.0 of a DC meter (`QWATT:protocol/gates.spec.json:67`, `QWATT:protocol/gates.spec.json:76`) and cannot be used unchanged, because a battery on the DC bus moves the ratio out of that band in any interval in which it charges or discharges (inference).

(iii) A grid-connected plant with a settlement meter. The settlement meter and its instrument transformers are the authoritative chain; QWATT measures nothing itself and adds a cross-check.

```mermaid
flowchart LR
    PV["PV arrays"] -->|DC| INVS["Inverters"]
    INVS -->|AC| COL["Plant collection bus"]
    COL --- AUXL["Auxiliary loads<br/>AUX"]
    COL --> TR["Step-up transformer"]
    TR --> IT["Instrument transformers"]
    IT --> SM["Settlement meter<br/>POC_EXPORT and POC_IMPORT"]
    SM --> NET["Network"]
    SM -. "remote reading" .-> OPR["System operator<br/>measurement platform"]
    INVS -. "telemetry" .-> SC["Plant SCADA"]
    OPR -. "authoritative quantity" .-> QW["QWATT ingestion"]
    SC -. "supporting export" .-> QW
```

### 3.6 Chain of accuracy

An accuracy class belongs to the type-tested meter's own energy register under the conditions of its standard (inference from [R5:S01] [R5:S02]; reading the class index as a percentage limit is from memory, TO VERIFY [R5:M2]). It does not cover what surrounds the meter.

| Element | What it can add | What must be recorded |
|---|---|---|
| Meter | Error up to its declared class | Standard and edition, class as printed, type-approval reference, serial number |
| Current and voltage transformers | Ratio and phase error; IEC 61869-2 defines classes such as 0,2 S and 0,5 S [R5:S10] (snippet-level, TO VERIFY). Clamp-on transformers sold with IoT meters often carry no class statement (from memory, TO VERIFY [R5:M4]) | Model, ratio, class, serial, burden, orientation and phase per channel |
| Installation | Reversed transformer, wrong phase, wrong ratio parameter, wrong conductor | Wiring photographs, parameter read-back, a load test at commissioning |
| Register map and scaling | A wrong address, word order or scale gives a consistent wrong number | Map file hash; map checked against the device on site. Today both maps were checked only against third-party copies of manufacturer documents (`QWATT:ingest/README.md:194-197`) |
| Meter multiplier | A transformer-operated meter may count secondary-side energy that must be multiplied by the transformer ratios, or primary-side energy with the ratios programmed in. Applying the multiplier twice, or not at all, gives a consistent wrong number | Whether the register is in primary or secondary quantities; the programmed ratios read back; the multiplier in the device profile; the load test |
| Register resolution | The register advances in steps. A slot's energy is known only to within one step at each boundary, so short slots at low power are dominated by quantisation; totals over long periods are not affected. The repository records the effect: 1 Wh steps on a 150 W bench give about ±8 % on a 5-minute interval, and a 10 Wh step is called useless for 5-minute intervals (`QWATT:ingest/maps/pzem-017.json:22`, `QWATT:ingest/maps/epever-tracer.json:23`) | Register step (`step_mwh`) and data type in the device profile (3.8); the slot length chosen for the point (5.4, N-2) |
| Register data type | A register exposed as a 32-bit binary floating-point number has a 24-bit significand: above 2^24 counts of its unit the step is larger than one unit and keeps growing with the total (arithmetic, not a sourced claim about any device). The existing decoder accepts such registers and applies scale factors in binary floating point (`QWATT:ingest/lib/registermap.js:79-87`) | Data type and effective step in the device profile; an integer register preferred when the device offers both |
| Clock | Moves energy between intervals; leaves totals unchanged | 3.7 |

- A direct-connected meter is preferred wherever the current rating allows; it removes the transformer row.
- QWATT will state no single accuracy percentage for a site. It will report each element's declared class and calibration results; a combined uncertainty is for a laboratory or auditor to state.
- The existing ±5 % agreement gate (`QWATT:protocol/gates.spec.json:58`) is a consistency check, not an accuracy statement.

### 3.7 Time synchronisation

- The gateway will keep UTC from a network or satellite time source, with a real-time clock for holdover. Each reading records the observation time and the synchronisation state. One open metering format carries a time-status flag per reading [R5:F1] (fetched); the design follows it.
- `clock_status` will be `synchronised` only while the gateway's last successful synchronisation is recent and its measured offset is small; otherwise `unsynchronised`, and `unknown` for a clock QWATT cannot observe (a vendor cloud, a file). The limits are parameters of `DQ-005`: doc 06a proposes a warning at 60 s and a quarantine at 180 s of offset, both provisional, and a maximum age of the last synchronisation that is still to be fitted. The gateway records its time source, the time of the last synchronisation and its estimated offset in every spool segment header (4.3) and in a device event at each change (3.8).
- Where a meter has its own clock, each session records the difference between meter clock and gateway clock. QWATT never sets a meter clock without a logged event. A device's time convention (UTC, a fixed offset all year, or local time with daylight saving) is a field of its device profile, separate from the site's `time_zone`; `device_ts` is converted with the device's convention, never with the site zone.
- Which clock matters depends on the method. For a register difference read by polling it is the gateway's clock, because the gateway stamps the read. For a load profile it is the meter's clock, because the meter closes the interval.
- Chilean settlement meters are reported to be kept synchronised with official time [R5:S64]; the means and the tolerance were not retrieved (TO VERIFY: CNE).
- Today `clock_skew_s` is optional, its limit is 7,500 s and an absent value counts as zero (`QWATT:protocol/gates.spec.json:54`, `QWATT:assets/qwatt-gates.js:126`): a liveness bound, not a timing control. Doc 06a sets thresholds under `DQ-005`; Layer 1 supplies the recorded values.
- Because the quantity is a register difference, a clock error shifts energy between adjacent intervals and leaves period totals unchanged. Timing matters for hourly matching (doc 07), not for lot totals.

### 3.8 Device identity and anti-substitution

Each device has a registry record (`dev_…`): kind, manufacturer, model, serial number, firmware version, declared class and standard, type-approval reference, calibration record, transformer details, bus address, register-map hash, seal numbers, installer, and hashes of photographs. Photographs and location of a home are personal data and stay private (ADR-020).

| Control | Mechanism | Rules informed |
|---|---|---|
| Serial and firmware read-back | At session start and daily, the gateway reads the device identification where the device exposes one (SunSpec model 1 carries manufacturer, model, version and serial number [R5:F2], fetched) and compares it with the registry | `DQ-020`, `DQ-021` |
| Register continuity | A substituted or reset meter shows a register that does not continue from the last value | `DQ-011`, `DQ-020` |
| Seals and seal register | Numbered seals on meter terminals, transformer links and the enclosure holding meter, gateway and the cable between them; each recorded with date, person and photograph | `DQ-018` |
| Photographs | Nameplate, wiring and seals at commissioning and every visit | `DQ-018`, `DQ-020` |
| Commissioning record | Signed statement binding serial numbers to the installation, with initial register values, transformer data, parameter read-back and load-test result | T2 upward; third-party signature from T3 |
| Firmware change | Announced, recorded with old and new version, followed by a comparison period against the second source | `DQ-021` |
| Single bus master | Only the gateway may write on the meter's bus. The manual of one bench module documents an energy-reset command that needs no password and a calibration command protected only by a fixed default password [R5:F3] (fetched) | `DQ-018` |

Limit: plain Modbus has no authentication, so an emulator on the bus can answer with any serial number and continue any register (inference). A TLS profile for Modbus TCP [R5:S32] (snippet-level, TO VERIFY) and signed SunSpec read models [R5:F2] (fetched) exist as specifications; whether devices sold in Chile implement them is TO VERIFY (vendors). Until then identity rests on physical controls and the second source, as the repository already states (`QWATT:docs/VERIFICATION-MODEL.md:169-171`); doc 10 assesses the residual risk.

Device profile. The existing register map (`QWATT:ingest/maps/pzem-017.json:1-23`) will grow into a signed, versioned device profile, identified by its content hash and named by every reading (`source.profile`). Doc 06a's rules read it. Per channel it will declare:

| Field | Content | Used by |
|---|---|---|
| Address, function, word order, data type | Where and how the value is read; integer or 32-bit float | Adapter; RS-14 |
| Unit and decimal scale | The unit of the raw value and a power-of-ten scale, as exact decimals; no binary scale factor | RS-06, RS-07, `DQ-004` |
| `step_mwh` | The register step in mWh; for a float register, the largest step over the register's expected range | N-2, RC-1, `DQ-012`, `DQ-031` |
| `register_modulus_mwh` | The value at which the register wraps, from the device documentation or a bench test; absent if unknown | N-6, `DQ-012` |
| Signedness, measuring range, sentinel values, `standby_mw` | What the device can report and what it reports when it has no value | `DQ-008`, `DQ-009` |
| Rounding rule | How a raw value finer than 1 mWh or 1 mW becomes an integer (RS-06) | RS-06 |
| Native interval | Poll period, or the load-profile interval length | N-1, RS-09 |
| Time convention | UTC, fixed offset, or local time with daylight saving; whether the device has a clock at all | 3.7, `DQ-005` to `DQ-007` |
| Quality-code map | Device, vendor or SCADA quality codes mapped to `status` | `DQ-022` |
| Reset behaviour | Whether the register can be reset, by which command, and any scheduled reset | `DQ-011` |

Device event record. Identity read-backs, firmware reads, status words, tamper inputs, parameter read-backs, clock sets and time-source changes are not energy readings and have no place in `qwatt.reading`. The gateway will write them as device events in the same signed spool, and the platform will store them in the evidence log. Specification sketch of the record, `qwatt.device_event` v1.0.0: `site_id`, `device_id`, `event_type` (`identity_readback`, `firmware_readback`, `parameter_readback`, `status_word`, `tamper_input`, `clock_set`, `time_source_change`, `bus_error`, `commissioning`, `seal_change`, `replacement`), `observed_at`, `value` (object, per type), `sequence`, `source`, `signature`, `raw_ref`. Events entered by a person (seal change, commissioning, replacement) carry that person's signature and document hashes. Doc 06a's rules `DQ-018`, `DQ-020`, `DQ-021` and `DQ-032` take these records as input; doc 05a §4.2 owns the table and doc 09 §5.6 the log entry.

### 3.9 What each tier requires

| Tier | Source and energy method | Identity evidence | Accuracy evidence | Installation and time | Cross-check |
|---|---|---|---|---|---|
| T0 Synthetic | Simulator or replayed dataset | None | None | None | None |
| T1 Device-reported | Inverter, charge controller, logger value or unclassed sensor; any method, including integrated power and estimates | Device record | Manufacturer statement, if any | Gateway clock, state recorded | Optional |
| T2 Class-declared meter | Type-tested meter with a declared class; difference of its own cumulative register | Serial and firmware registered and read back where the protocol allows | Type-test or type-approval document naming standard, edition and class | Installer's record, photographs; synchronisation state per reading | A second source is available |
| T3 Calibrated and commissioned | As T2 | Plus seals and seal register | Plus a current calibration certificate for that serial number from an ISO/IEC 17025-accredited laboratory, with results, uncertainty and traceability [R5:S50] [R5:S51] (snippet-level, TO VERIFY) | Commissioning record signed by a qualified third party; clock offset log | As T2 |
| T4 Settlement-reconciled | As T3, or settlement meter data | As T3 | As T3 | As T3 | Plus reconciliation for the period against distributor or system-operator data inside the stated tolerance (5.5) |

- The tier is assigned per interval from evidence valid at that time. A lot takes the lowest tier among its intervals.
- A rule of doc 06a may set a tier cap (for example T1 while the clock is unsynchronised). An interval's tier is the lower of its evidence tier and every cap; a cap changes neither state nor energy.
- An estimated, substituted or manual reading, or an interval from integrated power, is T1.
- A tier is lost from the moment a requirement lapses: certificate past validity, seal broken, clock unsynchronised, firmware change unreviewed, second source absent.
- No general recalibration interval was found; validity will come from the certificate or the auditor's requirement (TO VERIFY: laboratory, production auditor).
- For a behind-the-meter site T4 is a bound and a balance, not an equality (5.5). Every T4 interval and lot therefore carries `tier_basis`: `equality` where the external data measure the same quantity at the same point, `bound` where they only limit it. Doc 09 carries the field into statements, and a T4 statement must say which form applies. A `bound` is weak evidence when most generation is consumed on site: it confirms only that generation was not less than injection.
- No tier makes a QWATT record a certificate (ADR-001).

### 3.10 Minimum viable pilot configuration

The configuration adds two devices, a meter and a gateway, to a site that already has an inverter and a distributor's meter. No price, brand or supplier is proposed.

| # | Function | Requirement | New or existing | Needed from |
|---|---|---|---|---|
| 1 | Generation meter | Type-tested static meter with a declared class, its own cumulative register, a documented register map, readable serial and firmware. AC and direct-connected for a PV-only inverter; DC at the PV input for a DC-coupled hybrid. Target class 1 or more accurate: a design choice to review with the production auditor. Register step small against a slot's energy: as a provisional rule, one step no larger than 1 % of the energy of one slot at rated power, which for a 5 kW inverter is about 4 Wh on 5-minute slots and 12 Wh on 15-minute slots; a meter with a coarser register is read on 15-minute slots or not used as the primary meter (5.4, N-2). At low power quantisation dominates whatever the step, and the absolute term of RC-1 allows for it (5.5). An integer register is preferred to a floating-point one (3.6). Whether such a sub-meter needs SEC product certification is TO VERIFY (SEC, installer) | New | T2 |
| 2 | Second source | The site's inverter. Preferred route: the vendor's API, pulled by QWATT, so that the second series does not pass through the gateway (3.4); the inverter's local port is the fallback | Existing | T2 |
| 3 | Third reference | The distributor's bill or meter data; as fallback, the site owner's photographs of its registers, recorded as manual readings | Existing; access TO VERIFY | T4 |
| 4 | Gateway | One small computer: interfaces to 1 and 2, durable spool storage, clock with holdover, uplink, signing key | New; planned (`QWATT:piloto.html:235`) | T1 |
| 5 | Enclosure and seals | Sealed enclosure for meter, gateway and cable; numbered seals; seal register | New | T3 |
| 6 | Calibration | Certificate for the meter's serial number from an accredited laboratory; INN is reported as a signatory of the ILAC arrangement [R5:S79] (snippet-level, TO VERIFY) | External, not engaged | T3 |
| 7 | Installation and commissioning | Electrical work by an SEC-authorised installer, as the repository plan requires (`QWATT:piloto.html:309`); commissioning record signed by a party independent of QWATT | External, not engaged | T1; T3 for the independent signature |
| 8 | Plausibility data | Satellite or reanalysis irradiance; no sensor | External, provider TO VERIFY | Optional |

Devices the repository names:

| Device | Where named | Reachable tier | Reason |
|---|---|---|---|
| Bench kit: PZEM-017 DC module, EPEver Tracer charge controller | `QWATT:piloto.html:241` | T1 | The module's manual gives a measurement accuracy of 1 % and names no metering standard or class [R5:F3]; the controller is not a meter; both shipped maps integrate power (`QWATT:ingest/maps/pzem-017.json:19`, `QWATT:ingest/maps/epever-tracer.json:20`) |
| Hybrid inverter, 5 kW, Modbus | `QWATT:piloto.html:227` | T1, supporting | No class; AC output mixes PV and battery; it has an AC charger |
| Current meter with 120 A transformers for generation, battery and consumption | `QWATT:piloto.html:234` | T1 as specified | No model or class named. PV and battery conductors on this inverter carry direct current, which inductive current transformers do not measure (engineering inference; TO VERIFY against the datasheet: founders) |
| Shelly Pro 3EM | `QWATT:docs/VERIFICATION-MODEL.md:50` | T1 | Vendor page mixes class schemes; no type-examination certificate found [R5:S58] (snippet-level, TO VERIFY) |
| Reference cell | `QWATT:docs/VERIFICATION-MODEL.md:51` | None | Irradiance proxy; plausibility only |
| Raspberry Pi 4 gateway with its own key | `QWATT:piloto.html:235`, `QWATT:piloto.html:239` | None of its own | Signs what it read; where its key is a file on the device, anyone with access to the device can copy it. In the German smart-meter-gateway scheme the gateway has a separate security module and is itself a certified part of the measuring system [R5:S62] (snippet-level, TO VERIFY): a different trust level (inference) |

Assessment. The planned kit is the hard case of diagram (ii): a 48 V hybrid inverter with a 9.6 kWh battery, an AC charger and a 500 V MPPT input (`QWATT:piloto.html:227-228`; DC coupling is inferred from the 48 V battery port), set not to export in its first phase (`QWATT:piloto.html:310`). As planned it reaches T1, matching the page's own statement that the pilot would move from A0 to A1 (`QWATT:piloto.html:113`). T2 needs item 1 as a DC meter at the PV input; whether a class-declared DC meter rated for a string voltage of up to 500 V can be bought in Chile is TO VERIFY (suppliers). With no export the distributor records no injection, so T4 is out of reach in that phase. A first site with a PV-only inverter would need only a direct-connected AC meter. The choice belongs to doc 13 and the founders. Two consequences follow for other documents: doc 08 sets a floor of T3 for certificate eligibility (T2 only with the Issuer's recorded acceptance; doc 08 §A.6), so as planned no pilot energy would be assessed certificate-eligible; and if the pilot home belongs to a founder, the owner's declaration does not raise the authorization level (doc 11, COI-02). `ENV-A` and `ENV-B` are T0: a replayed dataset is T0 whatever instrument produced it.

## 4. Layer 2 — Ingestion

### 4.1 Common path

Every method ends in the same seven steps:

1. Receive bytes over an authenticated channel. A sender that fails transport authentication is refused before anything is stored and creates no reading record; only the refusal is logged, under size and rate limits.
2. Store them as a raw evidence object before any parsing (4.8).
3. Parse with a named, versioned adapter and device profile.
4. Validate against `qwatt.reading` v2.0.0 (4.7). Failure gives `REJECTED_SCHEMA`.
5. Check that the sender is bound to the site and device, and verify signatures. Failure gives `REJECTED_AUTH`.
6. Compute the idempotency key (4.9). A known key with identical content gives `DUPLICATE`.
7. Store the reading as `ACCEPTED`, write the evidence-log event (doc 09 §5.6) and return a receipt naming reading IDs and the raw object ID.

Each reading is handled atomically, so a request can be resent whole. Today `POST /samples` applies a body sample by sample, and a request refused part-way stays partly applied (`QWATT:ingest/adapters/http.js:95-106`). Transport never raises a tier: the tier comes from the source device and its evidence (3.9), and each method has a ceiling. Doc 05a specifies endpoints and credentials.

### 4.2 Methods

| Method | Transport | Authentication | Idempotency | Failure handling | Highest tier |
|---|---|---|---|---|---|
| REST API | HTTPS push of readings or of one spool segment | Mutual TLS, or a request signed with a registered key (`key_…`). Today none; loopback only (`QWATT:ingest/adapters/http.js:134`) | Per-reading key; request `Idempotency-Key` | 4xx is final; 5xx and timeouts are retried with backoff; the reply gives a result per reading | That of the source |
| MQTT | MQTT over TLS to a QWATT broker, QoS 1 | Per-device credentials; topics limited to the device's own site | Per-reading key; a redelivery becomes `DUPLICATE` | The gateway spool, not the broker session, is the store of record | That of the source |
| Modbus TCP | Gateway polls the device on a local segment | None in the protocol [R5:S32]; segment isolation, identity read-back, register continuity (3.8) | Gateway assigns `sequence`; key built from the observation | Retry within the poll period; after repeated failures reconnect (today after five, `QWATT:ingest/adapters/modbus.js:181`) and record a gap; no value is synthesised | T3; T4 with reconciliation |
| Modbus RTU | RS-485 serial, direct or through a protocol converter, as the repository recommends (`QWATT:ingest/README.md:111-114`) | None; serial-link security exists only as an individual Internet-Draft [R5:S34] (snippet-level, TO VERIFY). Short sealed cable, single master | As Modbus TCP | A frame failing its checksum fails the read, as today (`QWATT:ingest/adapters/modbus.js:128`), and is counted | As Modbus TCP |
| CSV upload | HTTPS upload by a logged-in user | Session of a `data_provider`, `meter_operator` or `site_owner` | File hash, then per-row keys | The whole file is validated first; all rows are accepted or none. A declared zone or offset is mandatory; today a bare timestamp is read in the host's zone (`QWATT:ingest/adapters/csv.js:51-56`) | T0 for datasets; T1 for site files; T2 only for a meter operator's export bracketed by register reads (5.4) |
| SFTP | File drop over SSH | Public key per provider; isolated folder | As CSV | Upload under a temporary name, rename when complete; unparseable files are set aside and reported | As CSV |
| Manufacturer API | HTTPS pull by a QWATT connector | Credentials delegated by the site owner, kept in the secret store (doc 05a §11.4) | Key from device, channel, vendor timestamp and value | Rate limits respected; back-fill by cursor; a value the vendor later changes becomes a new reading flagged for `DQ-023` | T1 |
| SCADA export | File by CSV upload or SFTP, with a tag-mapping template | As the carrying method | As CSV | Quality codes mapped to `status`; unmapped tags rejected | T1; the source's tier only under the rule of 3.4 |
| Offline gateway | Local signed spool, sent later by REST or MQTT | Gateway key | Segment chain and per-reading keys | 4.3 | That of the source |

Reference data from a distributor or the system operator enters by the same path, as readings at `POC_EXPORT` or `POC_IMPORT`, each response kept as raw evidence with its query time. A third-party catalogue reports a Coordinador measurement API with 15-minute values per measurement point [R1:F18] (fetched, third party); official documentation and access conditions are TO VERIFY (Coordinador) [R1:S39]. Utility meters commonly speak DLMS/COSEM, which has its own security suites [R5:S29] [R5:S30] (snippet-level, TO VERIFY); QWATT has no such adapter and adds one only if a pilot meter needs it.

### 4.3 Offline gateways, back-fill and late data

Spool:

- The gateway writes every reading, every device event (3.8) and the raw frames to a local append-only journal, in segments. Each segment carries the gateway ID, a segment number, the hash of the previous segment, its creation time, the gateway's time source with the time of its last synchronisation and estimated offset (3.7), and an Ed25519 signature (ADR-012).
- The platform takes segments in order and replies with the next number expected. A segment already held is a duplicate. A different segment under a held number is stored, raises `DQ-019` and suspends the gateway key pending review.
- A segment is deleted locally only after a receipt and a minimum retention. The repository plans a 72-hour buffer (`QWATT:piloto.html:297`); the proposal is at least 30 days (provisional, to be sized from measured volume).

Back-fill:

- A late segment is accepted whatever its age if the chain verifies. Lateness is recorded and flagged.
- After an outage the first register read gives the full energy difference (5.4, N-3). Where the meter keeps a load profile, the gateway reads the missed entries as `energy_interval` readings.
- Back-filled data never overwrites. Today gaps are "never backfilled" (`QWATT:live/run.js:43-45`), which suits a simulator with no register to return to.
- What back-fill can recover depends on the device. A meter with a cumulative register loses no energy in an outage of the gateway or the link, only time resolution. A meter with a load profile also recovers the resolution, as far back as its memory reaches. A device without an energy register, read by integrating power, loses the energy of every period the gateway did not sample; a gateway outage at such a site is a gap that nothing fills.

Gateway key revocation. Doc 11 (KR-1, KR-2) fixes the principle: a time written inside a signed object proves nothing once the key may be in other hands, so a signature counts only if the signed object lies under a checkpoint anchored before the recorded compromise time. Applied to spooled data:

1. A segment received after the revocation is logged is stored as raw evidence and its readings are `REJECTED_AUTH` (RS-15), whatever times they carry.
2. Readings already `ACCEPTED` and included in a checkpoint anchored before the compromise time are unaffected.
3. Readings `ACCEPTED` but first anchored at or after the compromise time receive the hold `KEY_REVOKED` (5.2) on their intervals. No lot may be drafted on them; if a lot was already approved on them, the operator opens a dispute on it (doc 11, KR-2).
4. Recovery of the quantity does not rest on the revoked key. After the meter operator has enrolled a new key on site, inspected the seals and read back the device identity, the first register reading under the new key gives the whole register difference since the last unaffected reading as one coarse interval (5.4, N-3). That interval is quarantined until a `technical_verifier` has the site-visit record and a second or third source for the period; it is then assessed on its evidence like any other.
5. The rejected or held detail may be attached to that interval as an annex showing the distribution in time, labelled as unauthenticated. It never changes the total and gives no hourly resolution for matching (doc 07).
6. For a device without an energy register there is no step 4: the energy of the held period stays outside every lot unless the held readings are admitted after review under doc 11's rule, at T1.

Routine rotation of a gateway key (not a revocation). Under doc 09 §7.2 a signature counts only if its anchor point lies inside the key's validity window, and the anchor point of a spooled segment is that of its delivery. The rotation procedure will therefore drain the spool first: the gateway delivers every segment and receives the receipts before the rotation event is signed (doc 05a §7.2). A segment signed with the earlier key that still arrives after the rotation is stored as raw evidence and is not accepted on that signature (RS-15); the quantity is then recovered from the register as in step 4. This answers doc 06a TV06a-21 for Version 1.

Late data and approved lots:

- A lot is proposed only after a settling window: provisionally 72 hours after the period end for gateway data, and 7 days where system-operator data enters the reconciliation, because an open-source parser notes that values for small distributed generators keep arriving for about six days [R1:F19] (fetched, third party, TO VERIFY).
- Late readings for slots in no lot follow the normal path and form a later lot.
- Late readings that change the energy of a slot in an approved lot never change that lot: they create a new interval version, `DQ-023` flags it, and 5.8 applies.
- Late readings that only refine a coarse interval (same total, finer slots) are attached to the lot as an annex; its energy and range do not change.

### 4.4 Canonical reading schema `qwatt.reading` v2.0.0

A reading is one observation from one device channel. All 28 keys are always present; a key that does not apply is `null`. Timestamps are RFC 3339 in UTC with `Z`, second resolution. The canonical form is the integer-only JSON profile of doc 09 (ADR-013). "R" is required and non-null; "C" is conditional.

| Field | Type | Unit | Req. | Constraint | Meaning |
|---|---|---|---|---|---|
| `schema` | string | — | R | `qwatt.reading` | Schema name |
| `schema_version` | string | — | R | `2.0.0` | Schema version |
| `site_id` | string | — | R | `site_` + ULID | Site ID |
| `device_id` | string | — | R | `dev_` + ULID, bound to the site | Device ID of the measuring device |
| `meter_serial` | string or null | — | C: from T2 | equals the registry | Meter serial number as printed |
| `measurement_point_id` | string | — | R | `mp_` + ULID; device assigned to it at that time | Measurement point |
| `measurement_point` | enum | — | R | a code of 3.2, equal to the registry | Point code |
| `measurement_type` | enum | — | R | `energy_register`, `energy_interval`, `power_sample` | Measurement type |
| `direction` | enum | — | R | `export`, `import`; fixed by the code | Import/export direction |
| `interval_start` | timestamp or null | UTC | C: `energy_interval` | on the grid; before `interval_end` | Interval start, inclusive |
| `interval_end` | timestamp or null | UTC | C: `energy_interval` | on the grid | Interval end, exclusive |
| `device_ts` | timestamp or null | UTC | C: devices with a clock | converted with a declared offset | Device timestamp |
| `clock_status` | enum | — | R | `synchronised`, `unsynchronised`, `unknown` | State of the clock that gave the reading time: the device's if `device_ts` is set, otherwise the gateway's |
| `observed_at` | timestamp or null | UTC | C: polled sources | — | Gateway or connector clock at the read |
| `received_at` | timestamp | UTC | R | set by the platform; outside any sender signature | Received-at timestamp |
| `time_zone` | string | — | R | IANA name of the site | Time zone, for local reporting only |
| `energy_mwh` | integer or null | mWh | C: `energy_interval` | signed; a negative value is accepted and flagged (`DQ-009`) | Energy value |
| `power_mw` | integer or null | mW | C: `power_sample` | signed, as `energy_mwh` | Power value |
| `register_mwh` | digit string or null | mWh | C: `energy_register` | 0 or more; decimal digits without sign or leading zero | Cumulative register. A digit string, not a JSON number (doc 09, C-5): a register expressed in mWh can pass 2^53 − 1 at utility scale, and a field is typed once |
| `reported_value` | decimal string | as `reported_unit` | R | digits with optional sign and fraction; no exponent | The value as the source gave it, before conversion to mWh or mW: the text of a file or API field, unchanged; for a binary integer register, the integer times the profile's power-of-ten scale, written exactly; for a float register, the shortest decimal string that reads back to the same 32 bits |
| `reported_unit` | enum | — | R | `mWh`, `Wh`, `kWh`, `MWh`, `mW`, `W`, `kW`, `MW`; from the device profile | Unit |
| `sequence` | integer | — | R | plus one per reading per channel; assigned and persisted by the gateway or connector; never reset by a restart | Sequence number |
| `status` | enum | — | R | `measured`, `estimated`, `substituted`, `manual`, `synthetic` | Reading status |
| `calibration_ref` | content ID or null | — | C: from T3 | calibration record valid at the reading time | Calibration reference |
| `source` | object | — | R | `adapter`, `source_id` (gateway, connector or upload), `channel` (register address, column or tag), `profile` (hash of the register map or template) | Source identifier |
| `firmware_version` | string or null | — | C: when the device reports it | equals the registry | Firmware version |
| `signature` | object or null | — | C: gateway readings from T2 | `signer`, `alg`, `key_id`, `value` | Digital signature, where available |
| `raw_ref` | object | bytes | R | `object` (content ID), `offset`, `length` | Raw evidence reference |

A gateway signature covers the domain-separated hash of the canonical reading without `signature` and `received_at`. A device signature is verified over the raw bytes named by `raw_ref`, in the device's own format; one open metering format signs each record with ECDSA on curve P-256 by default [R5:F1] (fetched). No device planned for the pilot signs its own data.

`signature` holds one signature: the device's where the device signs, otherwise the gateway's. A device-signed reading forwarded through the gateway is still covered by the gateway's signature on the spool segment, which is the raw evidence object (4.8). The per-reading gateway signature exists so that one reading can be checked in an evidence package without the whole segment (doc 09 §9.4).

The reading does not carry the role of its channel (primary or secondary, 3.2), the tier or any judgement: those belong to the site configuration version and to the interval. Two integers never appear in the same reading: a meter that reports a register and a power value in one poll yields two readings from two channels with the same `observed_at` and adjacent byte ranges of the same raw object.

### 4.5 JSON Schema sketch

Specification sketch, JSON Schema draft 2020-12. The four examples of 4.6 were checked against it with a schema validator during this study, and each fails when a required member is removed. The schema expresses the structural constraints only: RS-02, RS-03, RS-06 to RS-11 and RS-13 to RS-15 need the registry, the device profile or the raw bytes (4.7). A register or power reading must carry a reading time, so one of `device_ts` and `observed_at` is a string.

```json
{
"$schema":"https://json-schema.org/draft/2020-12/schema",
"$id":"urn:qwatt:schema:reading:2.0.0",
"type":"object",
"additionalProperties":false,
"required":["schema","schema_version","site_id","device_id","meter_serial","measurement_point_id",
  "measurement_point","measurement_type","direction","interval_start","interval_end","device_ts",
  "clock_status","observed_at","received_at","time_zone","energy_mwh","power_mw","register_mwh",
  "reported_value","reported_unit","sequence","status","calibration_ref","source","firmware_version",
  "signature","raw_ref"],
"$defs":{
  "ts":{"type":"string","pattern":"^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z$"},
  "ts_or_null":{"anyOf":[{"$ref":"#/$defs/ts"},{"type":"null"}]},
  "cid":{"type":"string","pattern":"^sha256:[0-9a-f]{64}$"},
  "qty":{"type":"integer","minimum":0,"maximum":9007199254740991},
  "intstring":{"type":"string","pattern":"^(0|[1-9][0-9]{0,18})$"},
  "signed_or_null":{"anyOf":[{"type":"integer","minimum":-9007199254740991,"maximum":9007199254740991},{"type":"null"}]}},
"properties":{
  "schema":{"const":"qwatt.reading"},
  "schema_version":{"const":"2.0.0"},
  "site_id":{"type":"string","pattern":"^site_[0-9A-HJKMNP-TV-Z]{26}$"},
  "device_id":{"type":"string","pattern":"^dev_[0-9A-HJKMNP-TV-Z]{26}$"},
  "meter_serial":{"type":["string","null"],"minLength":1,"maxLength":64},
  "measurement_point_id":{"type":"string","pattern":"^mp_[0-9A-HJKMNP-TV-Z]{26}$"},
  "measurement_point":{"enum":["GEN_AC","GEN_DC","POC_EXPORT","POC_IMPORT","BESS_CHARGE","BESS_DISCHARGE","AUX","LOAD"]},
  "measurement_type":{"enum":["energy_register","energy_interval","power_sample"]},
  "direction":{"enum":["export","import"]},
  "interval_start":{"$ref":"#/$defs/ts_or_null"},
  "interval_end":{"$ref":"#/$defs/ts_or_null"},
  "device_ts":{"$ref":"#/$defs/ts_or_null"},
  "clock_status":{"enum":["synchronised","unsynchronised","unknown"]},
  "observed_at":{"$ref":"#/$defs/ts_or_null"},
  "received_at":{"$ref":"#/$defs/ts"},
  "time_zone":{"type":"string","pattern":"^[A-Za-z_]+(/[A-Za-z0-9_+-]+)+$"},
  "energy_mwh":{"$ref":"#/$defs/signed_or_null"},
  "power_mw":{"$ref":"#/$defs/signed_or_null"},
  "register_mwh":{"anyOf":[{"$ref":"#/$defs/intstring"},{"type":"null"}]},
  "reported_value":{"type":"string","pattern":"^-?(0|[1-9][0-9]*)(\\.[0-9]+)?$"},
  "reported_unit":{"enum":["mWh","Wh","kWh","MWh","mW","W","kW","MW"]},
  "sequence":{"$ref":"#/$defs/qty"},
  "status":{"enum":["measured","estimated","substituted","manual","synthetic"]},
  "calibration_ref":{"anyOf":[{"$ref":"#/$defs/cid"},{"type":"null"}]},
  "source":{"type":"object","additionalProperties":false,
    "required":["adapter","source_id","channel","profile"],
    "properties":{
      "adapter":{"enum":["modbus-tcp","modbus-rtu","http-json","mqtt","csv","sftp","vendor-api","scada-export","replay","simulator","demo"]},
      "source_id":{"type":"string","minLength":1,"maxLength":128},
      "channel":{"type":"string","minLength":1,"maxLength":128},
      "profile":{"$ref":"#/$defs/cid"}}},
  "firmware_version":{"type":["string","null"],"maxLength":64},
  "signature":{"anyOf":[{"type":"null"},{"type":"object","additionalProperties":false,
    "required":["signer","alg","key_id","value"],
    "properties":{
      "signer":{"enum":["device","gateway"]},
      "alg":{"enum":["ed25519","ecdsa-p256-sha256"]},
      "key_id":{"type":"string","pattern":"^key_[0-9A-HJKMNP-TV-Z]{26}$"},
      "value":{"type":"string","pattern":"^[A-Za-z0-9+/]+={0,2}$"}}}]},
  "raw_ref":{"type":"object","additionalProperties":false,
    "required":["object","offset","length"],
    "properties":{
      "object":{"$ref":"#/$defs/cid"},
      "offset":{"$ref":"#/$defs/qty"},
      "length":{"type":"integer","minimum":1}}}},
"allOf":[
  {"if":{"properties":{"measurement_type":{"const":"energy_register"}}},
   "then":{"properties":{"register_mwh":{"type":"string"},"energy_mwh":{"type":"null"},"power_mw":{"type":"null"},
     "interval_start":{"type":"null"},"interval_end":{"type":"null"}},
     "anyOf":[{"properties":{"device_ts":{"type":"string"}}},{"properties":{"observed_at":{"type":"string"}}}]}},
  {"if":{"properties":{"measurement_type":{"const":"energy_interval"}}},
   "then":{"properties":{"energy_mwh":{"type":"integer"},"register_mwh":{"type":"null"},"power_mw":{"type":"null"},
     "interval_start":{"type":"string"},"interval_end":{"type":"string"}}}},
  {"if":{"properties":{"measurement_type":{"const":"power_sample"}}},
   "then":{"properties":{"power_mw":{"type":"integer"},"energy_mwh":{"type":"null"},"register_mwh":{"type":"null"},
     "interval_start":{"type":"null"},"interval_end":{"type":"null"}},
     "anyOf":[{"properties":{"device_ts":{"type":"string"}}},{"properties":{"observed_at":{"type":"string"}}}]}},
  {"if":{"properties":{"source":{"properties":{"adapter":{"enum":["replay","simulator","demo"]}}}}},
   "then":{"properties":{"status":{"const":"synthetic"}}}}]
}
```

### 4.6 Examples

The values are illustrative: no such reading exists, and identifiers, hashes and signature values are strings of the right shape. One exception: the raw object hash in example B is the real SHA-256 of the two-line file shown with it.

A. Cumulative register read from a class-declared meter by the gateway, signed by the gateway. The meter has no clock, so `device_ts` is `null` and the gateway's `observed_at` is the reading time. The register is an unsigned 32-bit integer counting watt-hours; the profile's scale of 0.001 gives `1234.567` kWh, and the conversion to 1,234,567,000 mWh is exact. The raw object holds the poll as sent and received: a 12-byte Modbus TCP request followed by the 13-byte response (7 bytes of header, function code, byte count, 4 data bytes), so the reading is bound to bytes 12 to 24.

```json
{
  "schema": "qwatt.reading", "schema_version": "2.0.0",
  "site_id": "site_01JQ0000000000000000000001",
  "device_id": "dev_01JQ0000000000000000000011", "meter_serial": "EX-0001",
  "measurement_point_id": "mp_01JQ0000000000000000000101", "measurement_point": "GEN_AC",
  "measurement_type": "energy_register", "direction": "export",
  "interval_start": null, "interval_end": null,
  "device_ts": null, "clock_status": "synchronised",
  "observed_at": "2027-03-14T15:00:02Z", "received_at": "2027-03-14T15:00:09Z",
  "time_zone": "America/Santiago",
  "energy_mwh": null, "power_mw": null, "register_mwh": "1234567000",
  "reported_value": "1234.567", "reported_unit": "kWh",
  "sequence": 48211, "status": "measured",
  "calibration_ref": "sha256:cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
  "source": { "adapter": "modbus-tcp", "source_id": "dev_01JQ0000000000000000000020",
    "channel": "holding:0x0100:u32:hi_lo",
    "profile": "sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
  "firmware_version": "1.04",
  "signature": { "signer": "gateway", "alg": "ed25519", "key_id": "key_01JQ0000000000000000000201",
    "value": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==" },
  "raw_ref": { "object": "sha256:1111111111111111111111111111111111111111111111111111111111111111",
    "offset": 12, "length": 13 }
}
```

B. A 15-minute load-profile value from a meter operator's CSV export. The raw object is this file, each line ending in a line feed:

```text
meter_serial,interval_start_utc,interval_end_utc,export_kwh,quality
EX-0001,2027-03-14T15:00:00Z,2027-03-14T15:15:00Z,0.8125,measured
```

```json
{
  "schema": "qwatt.reading", "schema_version": "2.0.0",
  "site_id": "site_01JQ0000000000000000000001",
  "device_id": "dev_01JQ0000000000000000000011", "meter_serial": "EX-0001",
  "measurement_point_id": "mp_01JQ0000000000000000000101", "measurement_point": "GEN_AC",
  "measurement_type": "energy_interval", "direction": "export",
  "interval_start": "2027-03-14T15:00:00Z", "interval_end": "2027-03-14T15:15:00Z",
  "device_ts": "2027-03-14T15:15:00Z", "clock_status": "synchronised",
  "observed_at": null, "received_at": "2027-03-15T13:02:44Z",
  "time_zone": "America/Santiago",
  "energy_mwh": 812500, "power_mw": null, "register_mwh": null,
  "reported_value": "0.8125", "reported_unit": "kWh",
  "sequence": 60, "status": "measured",
  "calibration_ref": "sha256:cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
  "source": { "adapter": "csv", "source_id": "upload_2027-03-15_meter-operator",
    "channel": "column:export_kwh",
    "profile": "sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb" },
  "firmware_version": "1.04", "signature": null,
  "raw_ref": { "object": "sha256:9f42d90967cbc37dc9fc86b37792931a8b59e705271b637f60e20dc007b65a9b",
    "offset": 68, "length": 66 }
}
```

C. An hourly value from a vendor API that the vendor marks as estimated. It is kept, flagged, and capped at T1 (`DQ-022`). The inverter is a secondary channel at the generation point (3.2), so this reading can enter RC-1 and never a counter.

```json
{
  "schema": "qwatt.reading", "schema_version": "2.0.0",
  "site_id": "site_01JQ0000000000000000000001",
  "device_id": "dev_01JQ0000000000000000000012", "meter_serial": null,
  "measurement_point_id": "mp_01JQ0000000000000000000101", "measurement_point": "GEN_AC",
  "measurement_type": "energy_interval", "direction": "export",
  "interval_start": "2027-03-14T16:00:00Z", "interval_end": "2027-03-14T17:00:00Z",
  "device_ts": "2027-03-14T17:00:00Z", "clock_status": "unknown",
  "observed_at": "2027-03-14T21:10:31Z", "received_at": "2027-03-14T21:10:32Z",
  "time_zone": "America/Santiago",
  "energy_mwh": 2950000, "power_mw": null, "register_mwh": null,
  "reported_value": "2.95", "reported_unit": "kWh",
  "sequence": 7, "status": "estimated",
  "calibration_ref": null,
  "source": { "adapter": "vendor-api", "source_id": "connector_inverter-cloud",
    "channel": "energy_hourly",
    "profile": "sha256:dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd" },
  "firmware_version": null, "signature": null,
  "raw_ref": { "object": "sha256:2222222222222222222222222222222222222222222222222222222222222222",
    "offset": 412, "length": 96 }
}
```

D. A register value signed by the measuring device itself, forwarded by the gateway. The shape is reserved for a meter that signs its own records; it is shown on a second generation point of the same site, with its own meter.

```json
{
  "schema": "qwatt.reading", "schema_version": "2.0.0",
  "site_id": "site_01JQ0000000000000000000001",
  "device_id": "dev_01JQ0000000000000000000013", "meter_serial": "EX-0002",
  "measurement_point_id": "mp_01JQ0000000000000000000102", "measurement_point": "GEN_AC",
  "measurement_type": "energy_register", "direction": "export",
  "interval_start": null, "interval_end": null,
  "device_ts": "2027-03-14T15:05:00Z", "clock_status": "synchronised",
  "observed_at": "2027-03-14T15:05:01Z", "received_at": "2027-03-14T18:40:12Z",
  "time_zone": "America/Santiago",
  "energy_mwh": null, "power_mw": null, "register_mwh": "1234872000",
  "reported_value": "1234872", "reported_unit": "Wh",
  "sequence": 48241, "status": "measured",
  "calibration_ref": "sha256:eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
  "source": { "adapter": "http-json", "source_id": "dev_01JQ0000000000000000000020",
    "channel": "signed-record:total-export",
    "profile": "sha256:ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff" },
  "firmware_version": "2.1.0",
  "signature": { "signer": "device", "alg": "ecdsa-p256-sha256", "key_id": "key_01JQ0000000000000000000202",
    "value": "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBA==" },
  "raw_ref": { "object": "sha256:3333333333333333333333333333333333333333333333333333333333333333",
    "offset": 0, "length": 412 }
}
```

In D the reading was received more than three hours after it was observed: it travelled through the spool.

### 4.7 Field-level validation rules

These are schema and binding constraints, identified `RS-01` to `RS-15`. Doc 06a's catalogue reports them through `DQ-026` (schema or canonical-form violation) and `DQ-027` (signature or authentication failure). A failure marked "accepted, flagged" does not stop the reading: it stores a flag that the named rule of doc 06a evaluates.

| ID | Constraint | Failure |
|---|---|---|
| RS-01 | The record validates against the schema of 4.5; unknown keys are refused, as today (`QWATT:protocol/interval.schema.json:9`) | `REJECTED_SCHEMA` |
| RS-02 | `site_id`, `device_id` and `measurement_point_id` exist and were bound to each other at the reading time | `REJECTED_AUTH` |
| RS-03 | `meter_serial` and `firmware_version` equal the registry | accepted, flagged for `DQ-020`, `DQ-021` |
| RS-04 | Exactly one of `register_mwh`, `energy_mwh`, `power_mw` is set, the one `measurement_type` names; interval bounds are set only for `energy_interval` | `REJECTED_SCHEMA` |
| RS-05 | Every JSON number is an integer within the safe range (2^53 − 1); `register_mwh` is a digit string of at most 19 digits and of value no greater than 9,223,372,036,854,775,807 (the bound of the 64-bit column in doc 05a §4.3); no JSON float appears anywhere | `REJECTED_SCHEMA` |
| RS-06 | The integer equals `reported_value` scaled by `reported_unit`, computed in decimal arithmetic. Where the result is a whole number of mWh or mW it must match exactly. Where the source is finer than 1 mWh or 1 mW (a float register, a file with many decimals), the integer must equal the result under the one rounding rule the device profile declares: truncation toward zero for a cumulative register, so that the stored register never runs ahead of the device, and round-half-to-even for interval and power values. A finer value with no declared rule is refused, never rounded ad hoc. Truncating a register changes any register difference by less than 1 mWh, and the error does not accumulate | `REJECTED_SCHEMA` |
| RS-07 | `reported_unit` equals the unit in the device profile; it is never guessed from magnitude | `REJECTED_SCHEMA` (`DQ-004`) |
| RS-08 | Timestamps are UTC with `Z`; a source time without a declared offset or zone is refused | `REJECTED_SCHEMA` (`DQ-006`) |
| RS-09 | `interval_end` is after `interval_start`; both lie on the grid of the profile's interval length | `REJECTED_SCHEMA` |
| RS-10 | The reading time is not later than `received_at` beyond the allowance of `DQ-005` | accepted, flagged |
| RS-11 | `direction` matches the point code; `time_zone` equals the site's | `REJECTED_SCHEMA` |
| RS-12 | A source with adapter `replay`, `simulator` or `demo` has `status` `synthetic` | `REJECTED_SCHEMA` |
| RS-13 | `calibration_ref`, when set, names a calibration record on file for this serial number | accepted, flagged; the tier rule of 3.9 applies |
| RS-14 | The bytes named by `raw_ref` exist and parse again to this reading under the named adapter and profile | `REJECTED_SCHEMA` |
| RS-15 | A signature, when present, verifies with a registered key that is bound to this gateway or device and is neither suspended nor revoked at `received_at`; the time inside the signed reading is not used for this test (4.3). Where the site profile requires a signature, absence is a failure | `REJECTED_AUTH` |

### 4.8 Raw evidence objects

- A raw evidence object is the byte-exact payload as received: the Modbus request and response frames of a poll, an HTTP body, an MQTT message, an uploaded file, an API response with its request line and time, or a signed spool segment.
- Its identifier is `sha256:` followed by the SHA-256 of its bytes, with no domain-separation tag, so any standard tool reproduces it. This is a deliberate exception to the rule that new hashes are domain-separated: the bytes are not QWATT's to frame. Doc 09 §5.2 records the same exception. It is written before parsing to private object storage with versioning and object lock (ADR-004, ADR-020), and is never modified.
- Parsing is repeatable, not unique. If a device profile is later found wrong, the raw objects are parsed again under the corrected profile into new readings; the earlier readings stay, and where a lot was approved on them 5.8 applies. The stored bytes are what allows this.
- `raw_ref` binds a reading to the exact byte range it was parsed from, and RS-14 makes the binding testable: anyone holding the object, the adapter version and the profile recomputes the reading, then the interval, then the lot energy. Today a script that re-derives interval energy from published samples exists but runs on no host (doc 02, EX-11).
- A public evidence package carries neither a raw object nor its plain hash wherever the object holds personal or commercial data: it carries a salted commitment to the object, opened by disclosing the object and its salt (doc 09 §5.2, §9.4).

### 4.9 Idempotent ingestion and replay protection

The idempotency key of a reading is

```text
SHA-256("QWATT/reading-key/v2" || 0x00 || canonical([device_id, measurement_point_id, measurement_type, source.channel, interval_start, reading_time, value]))
```

where `reading_time` is `interval_end`, else `device_ts`, else `observed_at`; `interval_start` is `null` except for interval values, so that two device intervals of different length ending at the same instant do not share a key; and `value` is the one quantity that RS-04 requires. This is the study's baseline key (device, channel, device timestamp, register value) made explicit. The key identifies an observation. It does not include `sequence`, `status`, firmware or signature, so the same observation delivered twice with different metadata is detected as a conflict and not stored as two observations.

- **Idempotency key.** Computed by the platform; a client may send it, and it must match.
- **Same key, same content.** `DUPLICATE`. The reply returns the first receipt; nothing changes.
- **Same key, different content.** `ACCEPTED` with flag `key_conflict`; both kept; `DQ-002` and `DQ-019` decide; every slot that uses the observation as a boundary or a value is quarantined.
- **Same channel and time, different value.** A different key. `ACCEPTED` with flag `value_conflict`; `DQ-002`, or `DQ-023` when the source revised its value. Normalisation uses neither value until one is chosen: for a register, the slots on both sides of that boundary merge into one coarse interval between the nearest undisputed readings (5.4, N-3), so the total is kept; for an interval value, the slot is quarantined. A revision by the source after the settling window becomes a new interval version (4.3).
- **Sequence numbers.** The platform keeps the last `sequence` per source and channel. A gap is flagged and back-fill is expected (`DQ-001` if it never comes). A number at or below the last, with an unseen key, is flagged for `DQ-003` and `DQ-019`. Today `seq` is declared (`QWATT:protocol/interval.schema.json:15`) and never compared (doc 02).
- **Monotone register.** For one channel in time order, `register_mwh` must not decrease. A decrease is never corrected at ingestion; it becomes an explicit event in normalisation (5.4, N-6).
- **Replay on the local bus.** The key and the signature protect the path from the gateway onward. A device placed between meter and gateway that replays earlier Modbus answers gives the gateway old values with fresh observation times, hence fresh keys and valid signatures. Such a replay shows as a register that falls back (N-6), stops advancing (`DQ-013`) or departs from the second source (`DQ-015`); a replay that continues the register plausibly is fabrication, and only physical control of the bus (3.8) and an independent path (3.4) address it.
- **Freshness.** The transport session shows the sender is live: mutual TLS, or a signed request with a timestamp inside ±300 s (provisional) and a single-use nonce. Content signatures and the segment chain show the signing key and the order, whenever delivery happens. A captured signed reading can therefore only be delivered again as a `DUPLICATE`.
- **Spool chain.** A forked or re-numbered segment is evidence of a compromised or cloned gateway (4.3).

A stolen gateway key is not a replay problem: it lets an attacker produce fresh readings (doc 10).

### 4.10 Mapping from `interval.schema.json` v1.1.0

The v1.1.0 record is an aggregate of a pair of meters. Version 2 puts a per-reading record beneath it and makes the interval a record per measurement point. Line numbers refer to `QWATT:protocol/interval.schema.json`.

| v1.1.0 field (line) | Disposition | In version 2 |
|---|---|---|
| `spec_version` (11) | renamed | interval `rule_set_version`; readings are not judged and do not carry it |
| `schema_version` (12) | kept | both records |
| `site_id` (13) | kept, format tightened | `site_` + ULID; the old slug stays as an alias in the site registry |
| `node_id` (14) | renamed | `source.source_id`, the gateway's `dev_…` |
| `seq` (15) | kept and enforced | interval `seq` per measurement point; reading `sequence` per channel |
| `ts_start`, `ts_end` (16-17) | renamed | `interval_start`, `interval_end`; second resolution in place of today's millisecond spelling, so a converted record has different canonical bytes and a new hash |
| `dt_s` (18) | kept | interval `dt_s` |
| `clock_skew_s` (19) | replaced | `device_ts`, `observed_at`, `received_at`; no longer optional |
| `meters.a`, `meters.b` (20-29) | split | one interval record per measurement point and device channel; the pairing of primary and secondary moves to the reconciliation report (5.5) |
| meter `id` (47) | renamed | `device_id` |
| meter `class` (48) | replaced | `measurement_point` code |
| meter `mwh` (49) | kept | `energy_mwh`: 0 or more in an interval, as today; signed in a reading, where a negative value is kept and flagged |
| meter `mw_mean` (50) | kept | interval `mean_power_mw`; reading `power_mw` for samples |
| meter `samples` (51) | kept | interval `reading_count` |
| `source.adapter` (35) | kept, enum extended | adds `mqtt`, `sftp`, `vendor-api`, `scada-export` |
| `source.register_map` (36) | renamed, hashed | `source.profile` |
| `source.raw_sha256` (37) | generalised | `raw_ref` with a byte range |
| — | added to the reading | `schema`, `meter_serial`, `measurement_point_id`, `measurement_type`, `direction`, `clock_status`, `time_zone`, `register_mwh`, `reported_value`, `reported_unit`, `status`, `calibration_ref`, `firmware_version`, `signature` |
| — | added to the interval | `measurement_point_id`, `device_id`, `channel_role` (`primary` or `secondary`), `energy_method`, `boundary_readings`, `version`, `supersedes`, `events`, `flags`, `holds`, `tier`, `tier_basis`, `state` |

A v1.1.0 record converts to one version 2 interval per meter, so the existing conformance vectors remain a regression set: the converted inputs must give the same energies, while hashes and some verdicts change by design: for example, a refusal for exceeding nameplate becomes a quarantine under `DQ-017` (doc 06a §2.6 holds the mapping). Existing reason codes stay as aliases. The interval builder (`QWATT:ingest/lib/normalize.js:57-236`) and the canonical JSON helper (`QWATT:protocol/evidence.js:31-54`) are the parts to adapt.

## 5. Layer 4 — From raw measurement to approved quantity

### 5.1 Stages

| Stage in the brief | Object and state | Where |
|---|---|---|
| Raw readings | Raw evidence object; reading `RECEIVED` | 4.8 |
| Normalised readings | Reading `ACCEPTED`, in canonical units and UTC; interval `NORMALIZED` | 5.4 |
| Validated intervals | Interval `VALIDATED` | doc 06a |
| Quarantined intervals | Interval `QUARANTINED`; it never enters a lot | doc 06a §5.3 |
| Reconciled generation | Interval `RECONCILED` | 5.5 |
| Approved energy lots | Lot `APPROVED`, a range on the AGC | 5.6 |
| Corrected energy lots | Correcting lot `APPROVED`; earlier lot `SUPERSEDED` | 5.8 |
| Environmental attribute eligibility | `attribute_eligibility` assessment on the lot | 5.10, doc 08 |
| Certificate eligibility | `certificate_eligibility` assessment on the lot | 5.10, doc 08 |

### 5.2 Energy approval state machine

State names are those fixed for the study. Labels are the transition IDs of 5.3.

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

The fixed state list gives an interval no way back from `VALIDATED` or `RECONCILED`. Two mechanisms replace a backward edge.

- **Versions.** A changed value is a new interval version that starts again at `NORMALIZED`; the earlier version keeps its state and gains a `superseded_by` attribute. At most one version per measurement point, channel and slot is current.
- **Holds.** A hold is an attribute on an interval or a lot, set and lifted by logged events. It changes no state and blocks the next step. A hold is never lifted by the person whose act caused it.

| Hold | On | Set when | Blocks | Lifted by |
|---|---|---|---|---|
| `RECONCILIATION_FAILED` | `VALIDATED` intervals of a period | A check of 5.5 fails | I-7, and so L-1 | A signed outcome of 5.5 |
| `LATE_FINDING` | `VALIDATED` or `RECONCILED` interval | A rule of doc 06a fires after validation (doc 06a §2.3) | I-7 and L-1; if the slot is in an approved lot, sets `CORRECTION_PENDING` on the lot | A new interval version, or a signed finding that the rule does not apply |
| `KEY_REVOKED` | Intervals built on readings of a revoked key | 4.3 | I-7 and L-1; opens a dispute on an approved lot | Review under doc 11, KR-2 |
| `DISPUTE_OPEN` | Intervals, readings | A dispute on a reading, interval or reconciliation result (5.12) | L-1 for the affected slots | Closure of the dispute |
| `CORRECTION_PENDING` | `APPROVED` lot | A current interval version of one of its slots differs from the version in the lot, or carries a hold | New statements, allocations and candidates on the lot's free positions; L-8 is still allowed | L-7 (correcting lot approved), or the new version is withdrawn as an error |

A lot is **live** while it is `PENDING_APPROVAL`, `APPROVED` or `DISPUTED`. A `DRAFT` reserves nothing: it holds no range and no exclusive right to its slots, and a draft that is not proposed is closed with a reason and stays in `DRAFT`. A `REJECTED` lot releases its slots.

### 5.3 Transition tables

Every transition writes one event to the site's evidence log (doc 09 §5.6): event type, object content ID, states before and after, actor key ID and signature, rule-set version, inputs hash, time. "Service" is the platform service acting for `platform_operator` under a service key.

| ID | From | To | Trigger | Actor role | Guard | Evidence | Audit record |
|---|---|---|---|---|---|---|---|
| R-1 | — | `RECEIVED` | Bytes arrive | `data_provider`; service | Transport authentication passed; size and rate limits | Raw evidence object | `reading.received` |
| R-2 | `RECEIVED` | `ACCEPTED` | Checks pass | Service | No rejecting constraint of RS-01 to RS-15 fails; the key is unseen, or seen with different content (flag `key_conflict`, 4.9) | Raw object, key ID, flags | `reading.accepted` |
| R-3 | `RECEIVED` | `REJECTED_SCHEMA` | Parse or schema failure | Service | A schema constraint fails | Raw object, error list | `reading.rejected_schema` |
| R-4 | `RECEIVED` | `REJECTED_AUTH` | Binding or signature failure | Service | RS-02 or RS-15 fails, or the segment chain is broken | Raw object, key ID | `reading.rejected_auth` |
| R-5 | `RECEIVED` | `DUPLICATE` | Known key, identical content | Service | Content hashes equal | First reading's ID | `reading.duplicate` |
| I-1 | — | `NORMALIZED` | Boundary readings present, or settling timer | Service | Readings `ACCEPTED`; N-1 to N-8 | Reading IDs, method, events | `interval.normalized` |
| I-2 | `NORMALIZED` | `VALIDATED` | Rule run complete: reading-level and interval rules, and the rules with a day or night scope once that local day or night has closed (doc 06a §2.2) | Service | No `QUARANTINE` or `REJECT` rule fired; no rule left unevaluated for lack of input that the tier requires | Rule results, rule-set version, inputs hash | `interval.validated` |
| I-3 | `NORMALIZED` | `QUARANTINED` | Rule run | Service | A `QUARANTINE` rule or a statistical detector fired | Same | `interval.quarantined` |
| I-4 | `NORMALIZED` | `REJECTED` | Rule run | Service | A `REJECT` rule fired | Same | `interval.rejected` |
| I-5 | `QUARANTINED` | `VALIDATED` | Manual release | `platform_operator` proposes; `technical_verifier` signs | The evidence the rule requires is attached; the verifier is a different person from the proposer and did not supply the data (doc 11 §4); the released energy respects any cap the rule sets | Evidence IDs, reason, both signatures | `interval.released` |
| I-6 | `QUARANTINED` | `REJECTED` | Manual decision | `platform_operator` proposes; `technical_verifier` signs | Reason recorded | Same | `interval.rejected` |
| I-7 | `VALIDATED` | `RECONCILED` | Reconciliation run | Service; `technical_verifier` for an exception | Checks of 5.5 pass, or an exception is signed; no hold on the interval | Reconciliation report naming basis, tolerance set and path independence (3.4) | `interval.reconciled` |
| L-1 | — | `DRAFT` | Period closed, settling window elapsed | Service or `platform_operator` | Every included interval is the current version, `RECONCILED`, from the primary channel of one generation measurement point, without a hold | Interval list with versions, energy sum, and a completeness report listing every slot of the period as included, quarantined, rejected, on hold or missing | `lot.drafted` |
| L-2 | `DRAFT` | `PENDING_APPROVAL` | Proposer signs | `platform_operator` | No hold or open dispute; no slot of the draft is in another live lot (5.2). For a correcting lot (L-7, 5.8) the one lot it supersedes is excepted, and a lot has at most one pending correcting lot (doc 05a §4.5, LS-1 to LS-3) | Proposer's signature | `lot.proposed` |
| L-3 | `PENDING_APPROVAL` | `APPROVED` | Required signatures complete | `technical_verifier`; `site_owner` and `independent_auditor` for higher levels | Recomputation equals the proposal; tier evidence valid; signers distinct as the level requires (5.11); the guards of L-1 and L-2 still hold at the moment of approval; the counter update of 5.6 is made in the same transaction under a lock on that AGC | Signatures, recomputation report | `lot.approved`, with the AGC range and the AGC values before and after |
| L-4 | `PENDING_APPROVAL` | `REJECTED` | Verifier refuses | `technical_verifier` | Reason recorded | Reason, signature | `lot.rejected` |
| L-5 | `APPROVED` | `DISPUTED` | Dispute opened | A role holder with standing over the lot (5.12); `platform_operator` where a rule obliges it (4.3) | `disp_…` complete | Dispute record | `lot.disputed` |
| L-6 | `DISPUTED` | `APPROVED` | Dispute closed | Reviewer of 5.12 | Outcome signed | Outcome record | `lot.dispute_closed` |
| L-7 | `APPROVED` | `SUPERSEDED` | Correcting lot approved | As L-2 and L-3 | `corr_…` complete; same slots at newer versions | Correction record | `lot.superseded` |
| L-8 | `APPROVED` | `WITHDRAWN` | Withdrawal signed | `platform_operator` and `technical_verifier` | Never referenced by a statement, allocation or CTR, so none of its positions is claimed | Reason | `lot.withdrawn`, with the AGC values before and after |
| E-1 | `NOT_ASSESSED` | `ELIGIBLE`, `INELIGIBLE` or `UNDETERMINED` | Assessment recorded | Assessor named in doc 08 | Lot `APPROVED`; criteria of doc 08 | Assessment record | `lot.eligibility_assessed` |

A dispute upheld is L-6 followed in the same transaction by L-7 or L-8. A re-assessment of eligibility is a new assessment record that supersedes the earlier one.

Three properties follow from the guards and will be tested as invariants:

1. **No slot in two live lots.** L-2 and L-3 test it, and the store enforces it with an exclusion constraint on measurement point and slot over live lots (doc 05a §4.5), so two proposals racing for the same slot cannot both succeed.
2. **One approval at a time per counter.** L-3, L-7 and L-8 change an AGC; each runs in one serialisable transaction that locks that counter, so two approvals cannot be given the same head. This is the control for concurrent approval requests; it needs no ledger.
3. **An approved lot never contains a slot whose current version it does not name without a visible mark.** When that happens the lot carries `CORRECTION_PENDING` from the same transaction that created the newer version (5.2), until L-7 replaces it.

### 5.4 Normalisation rules

- **N-1 Grid.** Slots are `[k·dt, (k+1)·dt)` from the Unix epoch in UTC, as today (`QWATT:ingest/lib/normalize.js:95`); `dt` is 300 s for a polled device and 900 s for a 15-minute load profile; a point whose register step is too coarse for 300 s (N-2) is configured with 900 s, and a register too coarse for 900 s does not meet the requirement of 3.10, item 1. A source whose native interval is longer, such as an hourly vendor value, gives intervals of that length, flagged `coarse`; they are compared at their own length and never split. Roll-ups to 15 and 60 minutes, local day and local month are plain sums; local boundaries come from the site zone and the stored tzdata version (`DQ-007`), so a local day at a daylight-saving change has 23 or 25 hours of slots.
- **N-2 Register delta.** Slot energy is `B(end) − B(start)`, where `B(t)` is the value of the last accepted `energy_register` reading at or before `t`, no older than the profile's maximum gap. Slot energies then sum exactly to the register difference over any period. `energy_method` is `register_delta`. Three limits are stated, not hidden:
    - *Boundary lag.* The energy between the last read before a boundary and the boundary itself is booked in the next slot. With a poll period `p` the misplaced energy is at most the power at the boundary times `p`; the gateway schedules one read as close after each boundary as it can, and doc 06a (`DQ-028`) reports a boundary reading that is too far from its boundary. No interpolation is applied: an interpolated boundary value would be a number the meter never showed.
    - *Register step.* Each boundary value is known to one register step, so a slot's energy carries up to one step of quantisation at each end. Slot energies are multiples of `step_mwh`; totals are unaffected. The slot length of a point is chosen so that one step is small against a slot's energy at rated power (3.10, item 1). This is the reason the repository integrates power on its bench devices today (3.6); the answer proposed here is a longer slot or a finer register, not a different energy method.
    - *Zero is a value.* A slot in which the register did not advance has energy 0 and is an interval like any other; whether a flat register is plausible is for `DQ-013`.
- **N-3 Gaps.** If a boundary value is missing, the slots between the two nearest known boundaries merge into one coarse interval carrying the whole difference, flagged `coarse`. No energy is invented, dropped or pushed into one slot. Today outage energy is booked where the meter returns (`QWATT:ingest/README.md:88-90`). A coarse interval keeps its tier for the quantity but has no resolution finer than its own span: doc 07 allocates it only in a period that contains it whole. It belongs to one lot and is never split, so a coarse interval that crosses a period boundary makes the lot's production period the span of its intervals; where that span crosses a calendar month the lot is flagged, because a registry may not accept such a period (5.7). A coarse interval longer than the limit doc 06a sets (`max_coarse_s`) is reported under `DQ-028`; it enters a lot only if the lot's completeness report names the evidence of device continuity over the gap (identity read-back before and after, seal record).
- **N-4 Device interval values.** A load-profile value is taken as reported (`device_interval`). Where register reads bracket the series, its sum must equal the register difference within one register step at each end; otherwise the series is quarantined (doc 06a, `DQ-016`, outcome `SERIES`). A load-profile series with no bracketing register reads is capped at T1 (doc 06a, `DQ-031`).
- **N-5 Integrated power.** Only where the device has no usable energy register. Exact integer arithmetic: for consecutive samples `(t_i, p_i)` in milliseconds and milliwatts, the trapezoid sum `Σ (p_i + p_(i+1)) × (t_(i+1) − t_i)` is divided by 7,200,000 to give mWh, split exactly at slot boundaries, with the remainder of the division carried to the next slot. No energy is booked across a gap longer than three sample periods, as today (`QWATT:ingest/README.md:74-76`). `energy_method` is `integrated_power` and the interval is T1. Today's trapezoid uses binary floats (`QWATT:ingest/lib/normalize.js:111`), and both shipped maps integrate (`QWATT:ingest/maps/pzem-017.json:19`, `QWATT:ingest/maps/epever-tracer.json:20`).
- **N-6 Resets and rollovers.** A negative difference is never clamped; today it becomes zero without a flag (`QWATT:ingest/lib/normalize.js:199`). If the device profile declares a register modulus and the wrapped difference fits the nameplate bound for the elapsed time, a `REGISTER_ROLLOVER` event is recorded and the wrapped difference used (`DQ-012`). Otherwise a `REGISTER_REGRESSION` event is recorded and the interval is quarantined (`DQ-011`); its energy stays undefined until evidence is attached: a replacement record with final and initial register values, or a reset log. Doc 06a holds the complete conditions (a reading at or above the modulus, the time limit for a rollover, the cap on energy released after a reset); they refine this rule and do not replace it. A modulus is declared from device documentation or a bench test, never inferred from the word width.
- **N-7 Device replacement.** A new `dev_…`, with its initial register read at commissioning. The measurement point and its AGC continue.
- **N-8 No silent edits.** Negative power, repeated timestamps and out-of-order readings are kept and flagged for doc 06a (`DQ-009`, `DQ-002`, `DQ-003`). Normalisation never drops or alters a reading.

An interval record names its boundary readings, method, events, flags, tier and rule-set version, and carries a `version` with `supersedes`.

### 5.5 Reconciliation

Reconciliation compares the authoritative quantity with other sources. It never changes the quantity.

| Check | Compared | Period | Pass condition | Provisional tolerance | On failure |
|---|---|---|---|---|---|
| RC-1 | Primary meter (A) against the second source (B) at the same point | Slot, UTC hour and local day | `abs(A − B) ≤ max(f × max(A, B), d)` | `f` = 0.05; `d` = the larger of 2.0 W times the period length and the sum of the two sources' register steps (`step_mwh`). The first two are today's bench values (`QWATT:protocol/gates.spec.json:58`, formula at `QWATT:assets/qwatt-gates.js:181`), kept as a starting point; the step term is new, because a difference smaller than the two registers can resolve is not a disagreement | Slot: `DQ-015` decides (a slot failure that passes on its hour is a warning). Day: hold |
| RC-2 | Site balance where the points are measured: generation, import and battery discharge against export, battery charge, load and auxiliary | Local day | Absolute residual within tolerance | To be set from pilot data; never tighter than the summed declared limits of the instruments in the balance | Hold; `DQ-024` and `DQ-025` examined |
| RC-3 | The distributor's recorded injection against QWATT's generation plus battery discharge | Billing period | Injection is not greater | One day of generation at each end, where the bill gives reading dates without times | Hold |
| RC-4 | The operator's published values against the plant owner's export from the same settlement meter | Each value, and month | Equal up to the rounding of the coarser source | Rounding step times the number of values | Hold |
| RC-5 | Daily energy against satellite or reanalysis irradiance | Local day | Ratio inside a band | To be set; advisory | Flag for doc 06a; never a hold alone |

Method to set the tolerances:

1. A floor from declared accuracy: no tolerance is tighter than the declared limits of both sources. An inverter declares none; one NREL preprint that uses microinverter data gives ±2.5 % for the microinverters' AC power against ±0.2 % for its reference meter [R5:S56] (snippet-level, TO VERIFY). The register steps of both sources are a second floor (RC-1).
2. A baseline from data: over `ENV-B` data and the first 30 days of `ENV-C` (provisional), record slot and daily differences; set `f` at the 99th percentile plus a margin, and `d` so that dawn and dusk slots pass. A simulated week already showed why: five dusk and dawn intervals were refused by a purely relative tolerance (`QWATT:live/README.md:51-54`).
3. Fix the parameter set per site, version it and name it in every reconciliation report; it changes only by a signed change (doc 11).
4. Repeat after any device, transformer or firmware change.

Three cautions on these checks:

- RC-1 between two series that both pass through the gateway detects instrument, wiring and scaling faults; it does not detect a gateway that fabricates both (3.4). The reconciliation report names the path of each series.
- RC-2 mixes instruments of different owners and methods. A three-phase meter can be built to register import and export on the sum of the phases or phase by phase (general metering practice; no source in this study's register); the two methods give different import and export registers for the same site when one phase exports while another imports. Which method the distributor's meter uses is TO VERIFY (distributor; TV06-16). It changes RC-2, not RC-3: under either method recorded injection cannot exceed generation plus discharge.
- RC-3 uses billing periods whose reading times are often unknown to the hour; the tolerance of one day of generation at each end makes it a coarse bound. Interval data from the distributor, if obtainable (TV06-03), would turn it into a daily or hourly bound.

Disagreement produces the hold `RECONCILIATION_FAILED` (5.2): the period's intervals stay `VALIDATED` and no lot can be drafted. Nothing is settled by taking the lower value. A `technical_verifier` signs one of three outcomes:

- The second source was at fault: the intervals become `RECONCILED` with basis `primary_after_review`, at T1 unless RC-3 or RC-4 covers the period.
- The primary was at fault: new interval versions are created, marked estimated or rejected.
- Unresolved: the hold stays.

With one source only, intervals are `RECONCILED` with basis `single_source` and are T1. Each reconciled interval records its `reconciliation_basis`: `two_source` (RC-1 passed), `primary_after_review`, or `single_source`.

T4 takes two forms, recorded as `tier_basis` (3.9):

| `tier_basis` | Site | Checks required for the period | What the external data establish |
|---|---|---|---|
| `equality` | Plant whose settlement meter measures its generation | RC-4 | The same quantity at the same point, from the system operator's copy |
| `bound` | Behind-the-meter site | RC-3, and RC-2 where the points are measured | Generation plus discharge was not less than recorded injection, and the site balance closes within tolerance. The distributor's data bound the generation without measuring it |

A period with no recorded injection (a site set not to export, as the planned pilot is in its first phase) cannot reach T4 in the `bound` form: there is nothing to bound against.

### 5.6 Integer accounting and the approved generation counter

- Intervals carry integer mWh. Lots, statements, allocations and CTRs carry integer Wh (ADR-005). MWh appears only in display and export, as an exact six-decimal string: 1,234,567 Wh is `1.234567`. Integer Wh and half-open periods match one open granular-certificate implementation, whose documentation is not a standard [R3:S74] (fetched); I-REC(E) volumes are reported to be recordable to six decimal places of a MWh, that is to the Wh [R3:S21] (snippet-level; the fact-check reproduced the six decimals from the issue-request form [R3:S19] and not from the user guide; TO VERIFY).
- A lot is a set of `RECONCILED` intervals of one measurement point over a production period, their sum `energy_mwh`, and one range `[start_wh, end_wh)` assigned at approval (ADR-007). It is never edited. Its production period is the half-open UTC span from the start of its first interval to the end of its last. The default period is one local calendar day of the site, converted to UTC instants with the stored tzdata version; local time is used only to choose the boundaries, never for alignment or uniqueness, which rest on UTC slots. For a solar site in Chile the local day boundary falls at night, so the choice moves no energy. Lots never span a local calendar month unless a coarse interval forces it (5.4, N-3). Which calendar a registry applies to a production period is TO VERIFY (TV06-15).
- Approved lots of one AGC are numbered `lot_seq` 1, 2, 3 … in approval order, and each names the content ID of the preceding one (`prev_lot`; doc 09 §5.7). `(measurement_point_id, lot_seq)` is unique for every approved lot, including one with an empty range.
- Each AGC holds three integers: `head_wh`, the next unused position, which never decreases; `net_mwh`, the summed `energy_mwh` of its approved, non-superseded lots; and `backed_wh`, the number of positions those lots hold, `void` ones excluded.
- Approval of lot X with energy `E`, superseding lot S with energy `E_S` and `w_S` backed positions (both zero when nothing is superseded):

```text
r0         = (net_mwh − E_S) − 1000 × (backed_wh − w_S)
n          = floor((r0 + E) / 1000)
X.range    = [head_wh, head_wh + n)
head_wh'   = head_wh + n
net_mwh'   = net_mwh − E_S + E
backed_wh' = backed_wh − w_S + n
```

- Invariant: after every approval `backed_wh` equals `floor(net_mwh / 1000)`. Proof: `backed_wh' = (backed_wh − w_S) + floor(((net_mwh − E_S) − 1000 × (backed_wh − w_S) + E) / 1000) = floor((net_mwh − E_S + E) / 1000)`, because a whole number of thousands can be moved inside the floor. `r0` is what the other live lots have left unbacked. Without a supersession it is the residual below 1 Wh, between 0 and 999 mWh, and it reaches this lot as in the contract (`soroban:contracts/qwatt-issuance/src/lib.rs:354`). When a lot is superseded `r0` also absorbs the rounding the superseded lot had taken, so it can be negative or exceed 999: in example 2 it is 666, −224 and 1,321.
- The lot records `r0`. The counter position after its k-th interval is `start_wh + floor((r0 + e_1 + … + e_k) / 1000)`, never below `start_wh`; doc 07 derives hourly slices from these positions.
- `floor` rounds toward minus infinity. If `n` is negative, which needs a correction that leaves almost no energy together with a negative `r0`, the lot gets an empty range and `−n` free positions of that AGC, lowest first, become `void`; if fewer are free, the shortfall is a deficit handled as in 5.8, step 6. A withdrawal (L-8) makes the lot's positions `void` and subtracts its energy and its positions from `net_mwh` and `backed_wh`; the invariant can then be off by one until the next approval, whose formula restores it.
- Uniqueness: `(measurement_point_id, start_wh, end_wh)` is unique among non-empty ranges, which cannot overlap because each starts at the head. A lot without energy has an empty range and is identified by `lot_seq`. No slot belongs to two approved, non-superseded lots of one measurement point: this is how the study's rule against overlap in production time is read, since two lots overlap in time exactly when they share a slot. A coarse interval counts as every slot it spans.
- Every position has one disposition: `free`, `claimed` by one record, `carried`, `reserved` or `void` (5.8). The claiming record is a live certificate tracking record (doc 08 §B.2) or a non-reversed `ATTRIBUTE_ASSIGNED` allocation record (doc 07 §8.4); both kinds are held in one position-claim relation with one exclusion constraint on measurement point and range (doc 05a §4.5), so a matching run and the cutting of a candidate cannot take the same position. A claimed position on a superseded lot's range is not counted in `backed_wh`; a `carried` or `reserved` position stands behind it. "Claimed" here means only this disposition; it is not the claim status across schemes of doc 12, nor the existing contract's consumed range.
- An issuance candidate takes the lowest free positions of eligible lots, in a whole number of MWh. What remains, less than 1 MWh, is not an object: it is the free tail of the counter.
- Counters are stored as 64-bit integers. The existing JavaScript path accepts only safe integers (`QWATT:protocol/evidence.js:38`): 2^53 − 1 mWh is about 9 TWh, which a 100 MW plant at full output would pass in roughly ten years. In canonical documents the cumulative quantities in mWh (`net_mwh`, `register_mwh`) therefore travel as digit strings (doc 09, C-5); positions in Wh, interval energies and lot energies stay JSON integers.
- Consumption points (`LOAD`, `POC_IMPORT`) follow the same path as far as `RECONCILED`. This document defines no approved object for consumption. Doc 07 specifies a consumption record set and a consumption counter with its own evidence tier (doc 07 §8.2); its name, life cycle and owner are for doc 15 to settle (TV06-18).

### 5.7 Worked example 1: accumulation and whole-MWh candidates

Illustrative numbers: a site producing 1.0 to 1.4 MWh a day, daily lots, a candidate cut after each approval. No such site exists.

| Day | Lot energy (mWh) | `net_mwh` after | Lot range (Wh) | Range length | Below 1 Wh, carried | Free before cut | Candidate | Free after |
|---|---|---|---|---|---|---|---|---|
| 1 | 1,234,567,890 | 1,234,567,890 | Lot 1 `[0, 1234567)` | 1,234,567 | 890 mWh | 1,234,567 | K1 `[0, 1000000)` | 234,567 |
| 2 | 1,301,000,455 | 2,535,568,345 | Lot 2 `[1234567, 2535568)` | 1,301,001 | 345 mWh | 1,535,568 | K2 `[1000000, 2000000)` | 535,568 |
| 3 | 987,654,321 | 3,523,222,666 | Lot 3 `[2535568, 3523222)` | 987,654 | 666 mWh | 1,523,222 | K3 `[2000000, 3000000)` | 523,222 |
| 4 | 1,410,222,334 | 4,933,445,000 | Lot 4 `[3523222, 4933445)` | 1,410,223 | 0 mWh | 1,933,445 | K4 `[3000000, 4000000)` | 933,445 |

- Fractions accumulate without loss. Lot 2 is 1,301,001 Wh long although its own intervals sum to 1,301,000.455 Wh: it absorbs the 0.890 Wh left by day 1 and leaves 0.345 Wh. The four ranges total 4,933,445 Wh, which is `floor(4,933,445,000 / 1000)`.
- Candidates are whole MWh. K2 covers the last 234,567 Wh of Lot 1 and the first 765,433 Wh of Lot 2, so its production period spans both days.
- The residual is carried without overlap. After day 4 the free tail is `[4000000, 4933445)`, 0.933445 MWh. It belongs to no candidate and cannot be claimed twice, because the next candidate can only start at position 4,000,000.
- Registry rules may limit this. An I-REC(E) issue request is reported to cover a production period that should not span more than one calendar month unless data are only available that way, with periods for one device not overlapping [R3:S17] [R3:S21] (snippet-level, TO VERIFY). A whole-MWh candidate cut by counter position can therefore contain up to 999,999 Wh produced before its declared period; doc 08 records that quantity on the CTR as `tail_in_wh`. Whether the Issuer accepts such an earlier-period tail, a fractional volume, or neither is not known (TV06-02). One North American registry's procedures issue whole certificates and roll a fractional remainder over to the next month of generation [R8:F1] (fetched); that is a precedent for a carried remainder, not evidence about I-REC(E). Whole-MWh candidates remain the Version 1 rule (doc 08 §B.2); denomination, smallest increment and tail rule are parameters of the registry adapter (doc 12 §3.4).

### 5.8 Corrections

1. Trigger. Any change to the energy of a slot inside an approved, non-superseded lot: late data, a re-read, reclassification as estimated, a corrected parameter, a dispute outcome. `DQ-023` flags it. A correction record (`corr_…`) names the cause, the evidence, and the old and new interval versions (ADR-008).
2. Pending. From the transaction that creates the newer interval version, the approved lot carries the hold `CORRECTION_PENDING` (5.2): its free positions can be taken by no new statement, allocation or candidate. Existing claims are untouched until step 3 completes.
3. Correcting lot. It covers the same slots as the lot it replaces, each at its current version, passes L-1 to L-3 at the authorization level of the lot it replaces or higher, and receives a fresh range at the head by the formula of 5.6. The earlier lot becomes `SUPERSEDED` in the same transaction. A slot whose current version is `REJECTED` contributes zero and is listed as excluded. A slot whose current version is still `NORMALIZED`, `QUARANTINED`, or on hold blocks the correcting lot: the correction waits, with `CORRECTION_PENDING` in force, until every slot is `RECONCILED` or `REJECTED`. A correction is never approved on a partial view.
4. Closed range. In the superseded lot's range, claimed positions stay recorded as claimed; free positions become `void`. No position is reused.
5. Carry. A claimed position at offset `o` from the start of the closed range is backed by the position at the same offset `o` in the correcting lot, which is marked `carried` for that claim. The carry therefore keeps the order of the claims and, as far as the energy of earlier intervals is unchanged, their place in time. Positions of the correcting lot at offsets that were not claimed are `free`.
6. Deficit. A claimed position whose offset lies beyond the end of the correcting lot has no counterpart: these positions are the deficit, and they are always the highest offsets, so the record that holds them is identified. The same number of free positions on that AGC, lowest first, become `reserved` for that record; if none are free, the next ones approved. No candidate or allocation may use them until the deficit is resolved.
7. Resolving a deficit. Three outcomes are possible, each a logged event: (a) the claim is reduced, because an allocation is reversed, a candidate not yet filed is re-cut, or an external confirmation shows the certificate volume cancelled or reduced; the uncovered claimed positions become `void` and the `reserved` positions `free`; (b) an external confirmation shows that the registry accepts later production against the earlier certificate; the `reserved` positions become `carried` for it; (c) neither is established; the positions stay `reserved` and the CTR keeps its hold. QWATT never chooses (b) by itself.
8. Release. When a claim on a closed range ends (a candidate abandoned before filing, an allocation record reversed by doc 07's correcting run, a CTR closed without external issuance), its positions on the closed range become `void`, and the `carried` and `reserved` positions that stood behind it become `free` in the same transaction.
9. Not a correction. Slots that were in no lot (late intervals, released quarantine) form a new lot.
10. Downstream. Statements (doc 09 §5.1), allocations and calculations (doc 07) and CTRs (doc 08) that reference the superseded lot are flagged for re-derivation; a CTR receives the hold `LOT_SUPERSEDED` and keeps its state (doc 08 §B.5). Tier and eligibility are assessed again for the correcting lot: a correcting lot at a lower tier, or one no longer eligible, backs existing claims in quantity only, and the affected records show it.
11. Chains. A correcting lot can itself be corrected; the rules apply unchanged, with `carried` and `reserved` positions treated as claimed by the record they stand behind.

What the mechanism does and does not do. It keeps three facts true at once: no approved lot is ever edited; no counter position is ever given to two records; and after any sequence of corrections the positions held by live lots equal the corrected energy, floored to the watt-hour. It does not make an external certificate right again: after a downward correction the registry still shows the volume it issued, and only the registry can change that (5.9).

### 5.9 Worked example 2: corrections after approval and after external issuance

Start from the end of example 1. Assume, for illustration only, that a registry has confirmed certificates for K1, K2 and K3, and that K4 is still pending. Each step applies the formula of 5.6; the values of `r0` are 666 mWh in step A, −224 mWh in step B and 1,321 mWh in step C.

| Step | Illustrative cause | Lot energy (mWh) | `net_mwh` after | Correcting range (Wh) | Claimed on closed range | Carried | Result |
|---|---|---|---|---|---|---|---|
| A: downward, candidate not yet issued | Two hours of day 4 were estimates entered as measured | Lot 4 1,410,222,334 → Lot 4′ 1,400,000,000 | 4,923,222,666 | `[4933445, 6333445)`, length 1,400,000 | 476,778 (K4) | `[4933445, 5410223)` | Free 923,222; was 933,445 |
| B: upward, certificates issued | A scale error on day 1 | Lot 1 1,234,567,890 → Lot 1′ 1,236,568,000 | 4,925,222,776 | `[6333445, 7570012)`, length 1,236,567 | 1,234,567 (K1 1,000,000; K2 234,567) | `[6333445, 7568012)` | 2,000 Wh more free: 925,222 |
| C: downward, certificates issued | Day 2 was over-stated | Lot 2 1,301,000,455 → Lot 2′ 1,250,000,000 | 4,874,222,321 | `[7570012, 8820013)`, length 1,250,001 | 1,301,001 (K2 765,433; K3 535,568) | all of it | Deficit 51,000 Wh; `[5410223, 5461223)` reserved; free 874,222 |

Reading the steps:

- Step A. `n = floor((666 + 1,400,000,000) / 1000) = 1,400,000`. K4 held offsets 0 to 476,777 of Lot 4; the same offsets of Lot 4′ are carried for it. The 933,445 free positions of Lot 4 become `void`; Lot 4′ has 923,222 free. The correction removed 10,222.334 Wh and the free quantity fell by 10,223 Wh: the 0.666 Wh difference is the residual that Lot 4 had absorbed from day 3 and that now waits in the counter again.
- Step B. `n = floor((−224 + 1,236,568,000) / 1000) = 1,236,567`. Every position of Lot 1 was claimed, so offsets 0 to 1,234,566 of Lot 1′ are carried (K1 the first 1,000,000, K2 the rest) and its last 2,000 positions are free.
- Step C. `n = floor((1,321 + 1,250,000,000) / 1000) = 1,250,001`. Every position of Lot 2 was claimed: offsets 0 to 765,432 by K2 and 765,433 to 1,301,000 by K3. Lot 2′ has 1,250,001 positions, all carried. The 51,000 highest offsets have no counterpart, and they belong to K3: K3's certificate is under-backed by 51,000 Wh for day 2. The 51,000 lowest free positions of the counter, `[5410223, 5461223)` in Lot 4′, are reserved for K3.

Check after step C: the ranges of live lots are 1,236,567 + 1,250,001 + 987,654 + 1,400,000 = 4,874,222 Wh = `floor(4,874,222,321 / 1000)`. Claimed stays 4,000,000 Wh, backed by 476,778 + 1,234,567 + 1,250,001 carried positions, 987,654 positions of Lot 3 that were never disturbed, and 51,000 reserved: 4,000,000 in all. Free is 874,222 Wh. The reserved positions are day-4 production standing behind a day-2 certificate; whether a registry would accept that is exactly the open question of outcome (b) in 5.8, step 7.

| Situation | QWATT can do alone | Depends on the registry or issuer (TO VERIFY: issuer, registry operator) |
|---|---|---|
| A: before the candidate is confirmed | Everything: supersede, carry, re-sign statements, keep or re-cut the candidate | Only if an issue request is already filed: whether it can be amended or must be withdrawn |
| B: upward after issuance | Supersede and carry; the 2,000 Wh become free | Whether more volume can be requested for a production period that already has a certificate; periods for one device are reported not to overlap [R3:S17] [R3:S21] |
| C: downward after issuance | Supersede; record the deficit; reserve free positions; flag the CTRs; notify registrant, issuer and any known holder; publish the corrected evidence | Any change to the issued certificates; whether a deficit may be netted against a later request; what happens if a certificate was transferred or redeemed; time limits for reporting errors |

QWATT's records then show both what was issued externally and what the corrected evidence supports. A CTR's external state changes only on an external confirmation (doc 08); QWATT-side conditions are holds on the record, here `LOT_SUPERSEDED`.

What research found on registry practice. No error, correction or withdrawal provision of the I-REC(E) Code or of RENOVA was retrieved for this study (TV06-02). The operating procedures of one North American registry, read in the copy stored with this study's research files, describe two cases: if the certificates are still in the account they were issued to, the registry rolls the issuance back and the data can be uploaded again; if they are not, a prior-period adjustment is posted as a credit or debit to the generation reported in the current month and takes effect at the next issuance [R8:F1] (fetched; section 4.4.5 of the procedures; not summarised in the research file). That is a precedent for both outcomes (a) and (b) of 5.8, step 7, in one registry. It says nothing about what the Issuer for Chile would do.

### 5.10 Eligibility hand-off

For each approved lot Layer 4 gives doc 08: tier and `tier_basis`, authorization level, review status, energy methods used, share of coarse and estimated energy, reconciliation basis and result with the independence of the paths compared (3.4), device and calibration references, whether storage or an AC charger is present, and the origin of the primary data, `data_origin`: `site_reported` (read by a gateway at the site, whoever operates it), `third_party_meter_export` (an export supplied by an external meter operator), `distributor_data` or `system_operator_data`. These are values of a field, not roles. The origin is carried because registries distinguish self-reported data; one marks certificates from generators that report for themselves as self-reported (doc 12, REG-4) [R8:F1] (fetched). The two assessments are recorded apart from approval, and `UNDETERMINED` counts as ineligible (ADR-017). On the energy side a lot must not be assessed `ELIGIBLE` while:

- its counter is the AC output of a hybrid inverter with DC-coupled storage;
- its counter is `GEN_DC` and the scheme's position on DC-side measurement is unknown (doc 08, IC-14);
- the lot is `DISPUTED`, carries `CORRECTION_PENDING`, or any of its intervals carries a hold; or
- its tier is below the floor doc 08 sets (A.6) or below the minimum the scheme accepts, which is TO VERIFY (issuer).

### 5.11 Approval steps

A lot's authorization level is computed from its valid signatures, never asserted (doc 09 §5.5): `single-party` (proposer only), `two-party` (plus a verifier who is a different person from the proposer), `multi-party` (plus a declaration by a site owner or attribute owner who is not QWATT, a founder, staff or a person with a declared family or household tie to one of them; doc 11, SOD-09), `externally reviewed` (plus a signed review by a holder of `independent_auditor`). A founder's declaration for the founder's own site is recorded and shown and does not raise the level (doc 11, COI-02). The level counts parties, not signatures, and says who authorised the record; it says nothing about the accuracy of the measurement, which is the tier's subject. In `ENV-C` a lot needs at least two-party approval; single-party lots are allowed in `ENV-A` and `ENV-B`, labelled so. With two founders, two-party approval is one founder proposing and the other verifying, and its review status is `internally reviewed`.

| Step | Responsible party | Required evidence | Signature requirements | Validation criteria | Rejection conditions | Audit trail | Dispute procedure |
|---|---|---|---|---|---|---|---|
| AS-1 Reading acceptance (R-2) | Service; the sender is a `data_provider` | Raw evidence object; device and key registry | Gateway signature per reading from T2; device signature where one exists; service key on the receipt | RS-01 to RS-15 | R-3, R-4, R-5 | `reading.*` events | The sender contests with the receipt; `platform_operator` decides; resending is harmless |
| AS-2 Interval validation (I-2 to I-4) | Service (rule engine) | Accepted readings, site profile, rule set | Service key on the decision record | Rules of doc 06a | A `REJECT` rule | `interval.*` events with rule-set version and inputs hash | `site_owner` or `data_provider` asks for review; a re-run under the same rule set must reproduce the result |
| AS-3 Quarantine release (I-5, I-6) | `platform_operator` proposes; `technical_verifier` decides | The evidence the rule names in doc 06a | Proposer's and verifier's personal keys, two different persons; the verifier did not supply the data. Between the two founders the result is labelled internally reviewed | The evidence addresses the cause; no other rule is open; any cap the rule sets on released energy is respected | Evidence missing or inconclusive; statistical detectors never release by themselves | `interval.released` or `interval.rejected`; the original decisions stay | 5.12 |
| AS-4 Reconciliation (I-7) | Service; `technical_verifier` for exceptions | Second-source intervals; reference data as raw evidence; tolerance set | Service key on the report; verifier's key on an exception | RC-1 to RC-4 | Tolerance exceeded without an accepted explanation | `reconciliation.report`, `interval.reconciled` | 5.12; the provider of reference data may be asked to confirm |
| AS-5 Lot proposal (L-1, L-2) | `platform_operator` as proposer | Interval list with versions, energy sum, tier evidence | Proposer's personal key | Guards of L-1 and L-2 | A guard fails | `lot.drafted`, `lot.proposed` | Objections go to the verifier before approval |
| AS-6 Lot approval (L-3, L-4) | `technical_verifier`; `site_owner` and `independent_auditor` for higher levels | The proposal; the verifier's own recomputation from raw evidence | Those of the level sought, each with a personal key | Recomputed `energy_mwh` equals the proposal exactly; tier evidence valid for the whole period | Mismatch, lapsed evidence, open hold | `lot.approved` with range, levels and signatures; anchored through the checkpoint (doc 09 §5.6) | 5.12 |
| AS-7 Correction or withdrawal (L-7, L-8) | As AS-5 and AS-6 | `corr_…` with cause, evidence, interval versions | As AS-6, at least the level of the superseded lot | Rules of 5.8 | Correction unsupported by evidence; withdrawal of a referenced lot | `correction.recorded`, `lot.superseded`, `lot.withdrawn` | 5.12; external holders are notified where a CTR is affected |
| AS-8 Attribute eligibility (E-1) | Assessor of doc 08; `attribute_owner` declares | Lot; ownership documents | Assessor's key; owner's signed declaration | Doc 08; conditions of 5.10 | Fail closed | `lot.eligibility_assessed` | Doc 08 |
| AS-9 Certificate eligibility (E-1) | Assessor of doc 08; the `certificate_issuer` decides externally | Lot; scheme rules; registration evidence | Assessor's key; no QWATT signature binds the issuer | Docs 08 and 12; conditions of 5.10 | Fail closed | Same | Doc 08; the issuer's own procedure |

The signatures that authorise an anchor attest that the anchor was authorised, not that the data are accurate (doc 09 §5.5).

### 5.12 Dispute procedure

Stages, handlers and time limits are those of doc 11 §9.2. For the energy objects of this document:

1. Opening. A role holder with standing over the object may open a dispute (`disp_…`) against a reading rejection, an interval decision, a reconciliation result or a lot; a report from a `public_observer`, or a filing without standing, is logged and changes no state before triage (doc 11 §9.2). The operator must open one itself where a rule obliges it (4.3). The record carries the object ID, grounds, evidence by hash, requested outcome and the claimant's signature.
2. Effect. A disputed lot is `DISPUTED` (L-5). No new statement, allocation or candidate may reference it; existing references are flagged, and a linked CTR receives the hold `QWATT_DISPUTE_OPEN` without a change of state (doc 08 §B.5). A dispute about a reading or an interval puts the hold `DISPUTE_OPEN` on the affected slots.
3. Handler. Someone who signed neither the disputed proposal nor its approval. With two founders nobody may qualify; the dispute then waits for an outside reviewer, as it does wherever doc 11 makes the external stage mandatory. No such reviewer is engaged, so until one is, such a dispute stays open.
4. Outcome. Rejected: L-6, the lot returns to `APPROVED`. Upheld: L-6 followed by a correction (5.8) or a withdrawal. Reasons are signed, every step is an evidence-log event, and a dispute is never deleted.

## 6. Status table

Status classes are the eight fixed for the study. "Tested" always names its input: no row rests on a physical meter.

| Capability | Status | Phase |
|---|---|---|
| Interval record v1.1.0, hash-bound raw payloads, gates G0 to G3; Modbus TCP, HTTP and CSV adapters without sender authentication. Test input: simulator, declared files, one public historical dataset | Implemented and tested | 0 |
| Cumulative counter floored to Wh and single-use ranges in the contract. Test input: synthetic sequences, testnet | Implemented and tested | 0 |
| Modbus RTU adapter. Test input: an in-memory serial port; never run on a device | Partially implemented | 3 |
| Energy from the cumulative register: the mode exists and is unit-tested; no shipped map uses it; it clamps negative differences and computes in binary floating point | Partially implemented | 1 |
| Register maps for two bench devices, checked against third-party copies of manufacturer documents only | Implemented but not independently verified | 0 |
| Reading a physical meter; class-declared generation meter with a second source (T2) | Proposed | 3 |
| Calibration certificate from an accredited laboratory, seals, third-party commissioning (T3) | Requires external integration | 3 |
| Reconciliation against distributor or system-operator data (T4), in the `equality` or the `bound` form | Requires external integration | 3, 6 |
| Access to distributor interval data and to the operator's measurement API | To verify | 3 |
| Measurement-point model with primary and secondary channels, direction convention, device registry | Proposed | 1 |
| Device profile (step, modulus, rounding rule, time convention) and device event record | Proposed | 1 |
| `qwatt.reading` v2.0.0, constraints RS-01 to RS-15, raw evidence store with `raw_ref` binding | Proposed | 1 |
| REST ingestion with authentication, idempotency keys and atomic handling | Proposed | 1 |
| Gateway agent: signed spool, back-fill, identity read-back, time-source record | Proposed | 1, 3 |
| Handling of spooled data after a gateway key is revoked | Proposed | 1, 2 |
| MQTT, SFTP and SCADA export ingestion | Proposed | 1, 8 |
| Manufacturer API connector | Requires external integration | 3 |
| Explicit reset and rollover events; interval version 2 with versions and holds | Proposed | 1 |
| Reconciliation checks RC-1 to RC-5 with a path-independence statement | Proposed | 1, 3 |
| Tolerance values, settling windows, slot length per point | To verify | 3 |
| AGC, lots, approval signatures, recomputation by the verifier, per-counter serialisation | Proposed | 1, 2 |
| Corrections by supersession with offset carry, deficit, release and void; dispute handling for energy objects | Proposed | 1 |
| Outside reviewer for disputes and for externally reviewed lots | Requires external integration | 5 |
| Review of QWATT's measurement method by a body accredited for that scope | Requires independent accreditation | 5, 7 |
| Eligibility assessments on lots | Proposed | 6 |
| Issuance candidates leading to external certificates; any change to an issued certificate after a correction | Requires regulatory or registry authorization | 6 |

## 7. TO VERIFY list

Items keep the numbers other documents cite (items 1 to 14); doc 17 consolidates them as OQ entries.

| ID | Question | Who can answer |
|---|---|---|
| TV06-01 | Does a recognised issuer accept a non-settlement, class-declared generation meter as independent evidence, and from which tier? Gross or net of auxiliary consumption? Is a DC-side quantity (`GEN_DC`) acceptable for a DC-coupled hybrid site? | I-REC(E) Issuer for Chile; a production auditor |
| TV06-02 | Registry rules on corrections after issuance, on added volume for a period that already has a certificate, on netting a deficit against later production, on Wh-level volumes, earlier-period tails and remainders, and on the longest production period | Issuer; registry operator; the I-REC(E) Code text |
| TV06-03 | Can a customer or an authorised third party obtain interval data from the distributor's net-billing meter, and in what form? | Distributor; SEC |
| TV06-04 | Access conditions, official documentation and data latency of the Coordinador measurement API | Coordinador |
| TV06-05 | Error limits and clause numbers of IEC 62053-21, -22 and -41 and IEC 61869-2; whether the class index is a percentage limit under reference conditions | The standards (IEC, INN) |
| TV06-06 | Current text of the settlement-metering annex: class wording, integration period, memory depth, means and tolerance of time synchronisation; which of the reported metering values for small distributed generators are in the 2026 norm and whether any applies at low voltage | CNE; Coordinador |
| TV06-07 | Which accredited laboratories in Chile calibrate AC and DC energy meters of the chosen class, and the recalibration interval | INN directory; laboratories |
| TV06-08 | Does a non-billing sub-meter installed behind the customer's meter need SEC product certification? | SEC; an authorised installer |
| TV06-09 | Availability in Chile of a class-declared DC meter for a string voltage of up to 500 V, with a readable cumulative register | Suppliers |
| TV06-10 | Model, class and sensor type of the planned current meter; whether the hybrid inverter exposes separate PV, battery and grid energy registers; load-profile memory of the pilot meter | Founders; vendor documentation |
| TV06-11 | Do devices on the market implement Modbus TCP security or signed SunSpec read models? | Vendors |
| TV06-12 | Provider, licence and resolution of irradiance data | Provider |
| TV06-13 | Values of `f` and `d`, settling windows, spool size, maximum age of a clock synchronisation | Pilot data from `ENV-B` and `ENV-C` |
| TV06-14 | Does the live site serve commit `78e8e3c`? | Founders |
| TV06-15 | Which calendar and time zone does a registry apply to a production period and to "calendar month": UTC, the site's local time or the registry's? | Issuer; registry user guide |
| TV06-16 | Does the distributor's meter register import and export on the sum of the phases or phase by phase? | Distributor |
| TV06-17 | Register step, data type (integer or floating point), modulus and reset commands of the pilot generation meter and of the inverter's energy registers | Vendor documentation; a bench test by the founders |
| TV06-18 | Name, life cycle and owner of the approved object for consumption (doc 07's consumption record set and counter) | Doc 15 |
| TV06-19 | Does the pilot inverter's vendor offer an API that QWATT may pull with the owner's consent, and under what terms? | Vendor; site owner |
| TV06-20 | Is the pilot home owned by a founder? If so the limits of doc 11, COI-02 apply to every lot | Founders |
