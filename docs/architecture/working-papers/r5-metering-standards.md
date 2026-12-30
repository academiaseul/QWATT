# r5 — Metering, calibration and industrial-data standards relevant to trusting a generation measurement

Task r5-metering-standards. Date verified: 2026-12-30 (UTC). No repository was modified and no network transaction was sent. Fetched source documents and working files are in `study-workspace/findings/r5-evidence/`.

## 0. Method and evidence limits

Tags: **[OBS]** directly observed (repository path:line, or a document fetched in full, F1–F4). **[SNIP]** seen only as a web-search snippet or summary (S01–S85); the page was not read. **[MEM]** from memory; treat as TO VERIFY. **[INF]** inference.

Full-text retrieval worked only for GitHub-hosted documents. `webstore.iec.ch` and `www.cne.cl` failed DNS resolution from the fetch tool (hosts not allowed in this session's network settings); no further hosts were probed. The BCN Ley Chile XML endpoint returned HTTP 401 (API key required) and its web page returned only an application shell. Every IEC, ISO, ANSI, OIML, EU, NIST, CNE, SEC, INN and Coordinador statement below is therefore [SNIP] unless marked otherwise, and clause-level numbers (error-limit tables, time tolerances) were mostly not retrievable. IEC and ISO texts are paywalled.

No framework in this file creates a market-recognised environmental attribute; that field reads "No" in every block.

## 1. Repository observations the implications rest on [OBS]

1. Hardware is planned, not built; all input is simulated (A0): `QWATT:piloto.html:64`, `QWATT:whitepaper.html:363`, `QWATT:docs/VERIFICATION-MODEL.md:193`.
2. Measurement layer: M1 DC meter (PZEM-017 + shunt), M2 inverter Modbus register ("Vendor's own metering"), M3 Shelly Pro 3EM + CTs, M4 5 W reference cell + INA226, M5 RTC/tamper/watchdog (`docs/VERIFICATION-MODEL.md:48-52`). Pilot kit: 5 kW hybrid inverter over Modbus, a CT meter with 120 A CTs (generation, battery, consumption), a Raspberry Pi 4 gateway that signs each batch with its own key (`piloto.html:234-239`).
3. Both shipped register maps compute energy at the gateway by integrating polled power (`"energy": "integrate"`), not from the meter's register: `ingest/maps/pzem-017.json:19`, `ingest/maps/epever-tracer.json:20`. Stated reason: 1 Wh counter resolution gives ±8 % quantisation at bench scale (`pzem-017.json:22`). "No shipped register map uses counter mode; revisit this before one does" (`ingest/README.md:90`).
4. In counter mode a negative register delta (reset, rollover) is clamped to zero without a flag: `ingest/lib/normalize.js:199`.
5. The schema's meter object has only `id`, `class` (dc/ac), `mwh` (milliwatt-hours), `mw_mean`, `samples`, with `additionalProperties: false`: no serial number, accuracy class, approval or calibration reference, firmware version, time-sync status or device signature (`protocol/interval.schema.json:42-53`). Adapters: modbus-rtu, modbus-tcp, http-json, csv, replay, simulator, demo (line 35).
6. Thresholds: agreement ±5 % (`docs/GATES.md:39`), AC/DC ratio 0.88–1.0 (lines 41-42), `clock_max_skew_s` 7500 s (line 33), `rtc_max_drift_s` 60 s (line 49), basis `min(A,B)` (line 10); sampling every 10 s (`docs/VERIFICATION-MODEL.md:58`). A4 is "calibrated, sealed meters, third-party commissioning" (line 191); no calibration standard, seal register or commissioning party is named.
7. QWATT already states that it does not prove meter accuracy (`whitepaper.html:419`) and that binding a meter to an array is a physical commissioning act (`docs/VERIFICATION-MODEL.md:169-171`).
8. The PZEM manual whose hash QWATT records (sha256 `88838a84...fa40d`, matched) states "Measurement accuracy: 1%" for voltage, current, power and energy, cites no metering standard or class, and documents an unauthenticated energy-reset command (0x42) and a calibration command (0x41, default password 0x3721) on the same RS485 bus (F3).

## 2. Fixed blocks

Each block has the same nine fields: Purpose · Geography · Status (version, date) · Mandatory? · Direct to QWATT? · Accredited body needed? · Attributes? · Implement (hierarchy and pilot) · Enacted or proposed.

### 2.1 IEC 62052-11 and IEC 62053-21/-22/-23/-24/-41 (electricity meters)

- **Purpose:** type-test requirements and accuracy classes. 62052-11: general requirements, AC and DC. 62053-21: static AC active-energy meters, classes 0,5, 1 and 2. 62053-22: transformer-operated, classes 0,1 S, 0,2 S, 0,5 S. 62053-23 and -24: reactive energy. 62053-41: static DC meters, classes 0,5 and 1, with solar PV among the named applications. [SNIP S01–S05, S07]
- **Geography:** international; cited by Chilean rules (2.18).
- **Status:** Edition 2.0, June 2020, except 62053-41 (Ed. 1.0, 15 June 2021). No IEC amendment to the 2020 editions was found; a European amendment EN IEC 62052-11:2021/A11:2022 exists [SNIP S06]. TO VERIFY at the IEC webstore.
- **Mandatory?** Voluntary; binding where law, grid code or contract cites them.
- **Direct to QWATT?** No; it applies to the meters QWATT selects.
- **Accredited body needed?** A test laboratory for type tests; none for QWATT.
- **Attributes?** No.
- **Implement:** record per meter the declared class, the standard and the evidence (type-test or approval certificate id). Treat the class as a property of the meter's own energy register under type-test conditions [INF from the standards' scope]; energy the gateway computes from polled power does not carry it. Pilot: one class-declared meter read from its register is the minimum that supports any accuracy statement. Error-limit tables were not retrieved [MEM: the class index is the percentage error limit at reference conditions].
- **Enacted or proposed:** published. 62053-23 is reported as due for withdrawal in favour of -24 [SNIP S03].

### 2.2 ANSI C12.20, ANSI C12.1, ANSI C12.32

- **Purpose:** US accuracy classes for electricity meters (0.1, 0.2, 0.5); C12.32 covers DC meters. [SNIP S11–S14]
- **Geography:** United States; appears on datasheets worldwide. A Coordinador guide for PMGD asks for the meter class and standard as IEC 62053-22 or ANSI C12.20 [SNIP S83].
- **Status:** C12.20-2015 is listed as historical, its content incorporated in C12.1-2024; a snippet naming a 2026 edition was not confirmed. C12.32-2021 current.
- **Mandatory?** Voluntary unless a regulator or utility adopts it.
- **Direct to QWATT?** No.
- **Accredited body needed?** None for QWATT.
- **Attributes?** No.
- **Implement:** accept "ANSI C12.20 class x" as a declared-class value; do not equate it with an IEC or MID class without evidence.
- **Enacted or proposed:** published.

### 2.3 EU Measuring Instruments Directive 2014/32/EU, EN 50470-3/-4, Directive (EU) 2026/706

- **Purpose:** legal metrology for active electrical energy meters placed on the EU market (Annex V, MI-003); class indices A, B, C. [SNIP S15]
- **Geography:** EU/EEA; no legal effect in Chile.
- **Status:** 2014/32/EU in force. EN 50470-3:2022 (AC) [SNIP S19]; EN 50470-4:2023 (DC; harmonisation status not confirmed). Directive (EU) 2026/706 (OJ 20 March 2026) amends the MID: adds EV supply equipment and compressed-gas dispensers and adjusts Annex V for smart meters and direct-current measurement. Reported dates: in force 9 April 2026, transposition by 10 April 2028, application from 10 October 2028 [SNIP S16–S18]. Operative text not read: TO VERIFY.
- **Mandatory?** Yes in the EU for meters in scope.
- **Direct to QWATT?** No.
- **Accredited body needed?** Yes: notified bodies [MEM for module names].
- **Attributes?** No.
- **Implement:** treat an MID marking with class and certificate number as acceptable type-approval evidence and record the number. Do not write "MID" where no certificate was seen: Shelly states "Accuracy Class B (IEC 62053-21)" for the Pro 3EM and no MID certificate was found [SNIP S58]. Pilot: an MID-marked meter is one procurable way to obtain a type-examined device [INF]; it confers no status in Chile.
- **Enacted or proposed:** both directives enacted; the 2026 changes apply from a future date.

### 2.4 OIML R 46

- **Purpose:** international recommendation for active electrical energy meters, a model for national legal metrology.
- **Geography:** international. Chile's OIML status was not checked: TO VERIFY.
- **Status:** R 46-1/-2:2012 current; a revision is at committee-draft stage and a separate DC-metering project exists; no new edition found. [SNIP S20–S22]
- **Mandatory?** Voluntary.
- **Direct to QWATT?** No.
- **Accredited body needed?** OIML-CS issuing authorities for certificates [MEM].
- **Attributes?** No.
- **Implement:** an OIML R 46 certificate is one more acceptable approval-evidence value.
- **Enacted or proposed:** 2012 edition published; the revision is a draft.

### 2.5 IEC 61869 (instrument transformers)

- **Purpose:** accuracy classes of current and voltage transformers feeding transformer-operated meters.
- **Geography:** international.
- **Status:** IEC 61869-1:2023 Ed. 2.0 (general); IEC 61869-2:2012 (current transformers, including classes 0,2 S and 0,5 S); edition of 61869-3 not confirmed. [SNIP S09, S10]
- **Mandatory?** Voluntary; mandatory where cited (2.18).
- **Direct to QWATT?** No; relevant because the pilot uses a CT meter (`piloto.html:234`).
- **Accredited body needed?** None for QWATT.
- **Attributes?** No.
- **Implement:** the chain error is meter plus CT plus installation (orientation, phase assignment). Record CT model, ratio, class and serial per channel. Pilot: prefer a direct-connected meter where the current allows, so no external CT is in the chain [INF]. Clamp CTs shipped with IoT meters often carry no IEC 61869 class statement [MEM; check the datasheet].
- **Enacted or proposed:** published.

### 2.6 IEC 61724-1:2021 and ISO 9060:2018 (PV monitoring; irradiance sensors)

- **Purpose:** IEC 61724-1 defines equipment, methods and classes for PV performance monitoring. ISO 9060 classifies pyranometers (Class A, B, C, with optional "spectrally flat" and "fast response" properties). [SNIP S23–S27]
- **Geography:** international.
- **Status:** IEC 61724-1 Ed. 2.0, July 2021: replaces the 2017 edition, removes Class C (leaving A and B), references IEC 62053-22 for energy meters; no third edition found. ISO 9060:2018 replaced the 1990 edition.
- **Mandatory?** Voluntary; used in EPC, O&M and performance-guarantee contracts.
- **Direct to QWATT?** No.
- **Accredited body needed?** None; conformity is self-declared. Sensor calibration by ISO/IEC 17025 laboratories.
- **Attributes?** No.
- **Implement:** do not describe a QWATT node as Class A or B: the class depends on sensor specifications, maintenance and recalibration being met [SNIP S25]. M4 is a reference cell with a current monitor, not a pyranometer; keep calling it an irradiance proxy (`docs/VERIFICATION-MODEL.md:51`) and keep it as a plausibility check. Pilot: no pyranometer is needed. The energy-meter class per monitoring class [MEM: Class A 0.2 S, Class B 0.5 S], recording intervals and timestamp rules were not retrievable: TO VERIFY.
- **Enacted or proposed:** published.

### 2.7 IEC 62056 DLMS/COSEM

- **Purpose:** data model and application layer for meter data exchange, with security suites for authentication, encryption and, in the asymmetric suites, digital signatures.
- **Geography:** international; common for utility smart meters.
- **Status:** IEC 62056-5-3:2023; DLMS UA Green Book Ed. 12 (28 May 2025). Suite 0 is symmetric (AES-GCM-128); suite 1 adds ECDH/ECDSA on P-256 with SHA-256; suite 2 uses AES-GCM-256 and SHA-384. [SNIP S28–S31]
- **Mandatory?** Voluntary; mandatory where a utility or regulator specifies it.
- **Direct to QWATT?** No; QWATT has no DLMS adapter (section 1, item 5).
- **Accredited body needed?** DLMS UA conformance certification applies to meter vendors.
- **Attributes?** No.
- **Implement:** roadmap only: a DLMS/COSEM adapter is the route to utility-grade meters and to signatures originating in the meter. Suite 0 authenticates only to holders of the shared key, so it is not third-party verifiable [INF]; suite 1 signing support must be checked per meter model. Pilot: not needed unless the chosen meter speaks only DLMS.
- **Enacted or proposed:** published.

### 2.8 Modbus RTU/TCP and Modbus/TCP Security

- **Purpose:** register-based fieldbus protocol used by QWATT's M1 and M2 sources.
- **Geography:** international de facto standard (Modbus Organization).
- **Status:** the base protocol has no authentication, confidentiality or cryptographic integrity. Modbus/TCP Security v3.6 (2021-07-30) adds TLS with X.509 mutual authentication and role information, on port 802 [SNIP S32, S33]. Serial-link security exists only as an individual IETF draft (December 2025) [SNIP S34].
- **Mandatory?** Voluntary.
- **Direct to QWATT?** Yes, as implementer of the Modbus adapters.
- **Accredited body needed?** None.
- **Attributes?** No.
- **Implement:** state in the threat model that any device on the bus can read, spoof, reset or (for the PZEM) recalibrate the meter (F3). The gateway signature therefore attests what the gateway read, not what the meter measured [INF]. Pilot: short bus run inside a sealed enclosure, one bus per meter, no Modbus TCP outside an isolated segment, register-reset detection.
- **Enacted or proposed:** TLS profile published; serial-link security is a proposal.

### 2.9 SunSpec Modbus

- **Purpose:** standard Modbus information models for inverters, meters and sensors.
- **Geography:** international (SunSpec Alliance); one of the interfaces named by IEEE 1547-2018, which sets no normative security requirements for them [SNIP S36].
- **Status:** observed in the public model repository (F2) [OBS]: model 1 carries manufacturer, model, version and serial number; model 203 (three-phase meter) carries electrical quantities, energy counters and an event bitfield, but no accuracy-class, calibration, timestamp or signature point; models 701 and 714 carry DER AC and DC energy; models 3 and 4 define a "Secure Dataset Read" (a digital signature over a set of registers; algorithms NONE, AES-GMAC-64, ECC-256) and models 8 and 9 X.509 certificates. Publication dates of the models were not obtainable. "Secure SunSpec Modbus" (Modbus TCP over mutual TLS): requirements approved 10 December 2025; test procedures in public review during 2026 [SNIP S35].
- **Mandatory?** Voluntary.
- **Direct to QWATT?** Only if a SunSpec map is added.
- **Accredited body needed?** SunSpec certification is for device vendors.
- **Attributes?** No.
- **Implement:** a SunSpec map reading model 1 identity and the cumulative energy points gives vendor-neutral identity and counters for the inverter source. Whether fielded devices implement models 3, 4 and 8 is unknown: TO VERIFY with vendors.
- **Enacted or proposed:** models published; Secure SunSpec Modbus test procedures were at review stage.

### 2.10 IEC 61850, IEC 60870-5-104, IEC 62351, OPC UA

- **Purpose:** utility automation and telecontrol protocols with their security series; OPC UA is industrial data exchange with message security modes None, Sign and SignAndEncrypt [SNIP S40].
- **Geography:** international; used by grid operators, large plants and industry.
- **Status:** IEC 61850-7-420:2021 (DER models); IEC 62351-3:2023 (TLS profile); IEC TS 60870-5-7:2025 Ed. 2.0 (security extensions to 60870-5-101/-104) [SNIP S37–S39]. Current OPC UA version and IEC 62541 edition not established: TO VERIFY.
- **Mandatory?** Voluntary; required by grid operators for telecontrol.
- **Direct to QWATT?** No at pilot scale.
- **Accredited body needed?** None for QWATT.
- **Attributes?** No.
- **Implement:** nothing for a minimum pilot. For utility-scale plants, consume data through the plant's existing interface. These protocols carry operational telemetry; settlement energy comes from the revenue-meter chain (2.18) [INF]. Channel signing protects a session; it is not a persistent signature on a datum [INF].
- **Enacted or proposed:** published.

### 2.11 IEC 62443

- **Purpose:** security of industrial automation and control systems; 62443-4-2 sets component requirements by security level, 62443-4-1 the development lifecycle.
- **Geography:** international.
- **Status:** IEC 62443-4-2:2019 current, no second edition found; ISA announced a 62443-2-2 technical report in December 2025; editions of other parts not confirmed. [SNIP S41, S42]
- **Mandatory?** Voluntary; third-party certification schemes exist [MEM].
- **Direct to QWATT?** Only as a design reference for the gateway.
- **Accredited body needed?** Only if certification were sought.
- **Attributes?** No.
- **Implement:** use the 62443-4-2 foundational requirements as a gateway checklist (unique identity, authenticated access, software integrity, least functionality, audit log, protected keys). Write "designed with reference to", never "compliant", absent an assessment.
- **Enacted or proposed:** published.

### 2.12 NIST SP 800-82, NIST IR 8259A, NIST IR 8498, IEEE 1547.3-2023

- **Purpose:** guidance on OT security (SP 800-82), baseline IoT device capabilities (IR 8259A), cybersecurity of smart inverters in residential and light-commercial solar (IR 8498) and DER cybersecurity (IEEE 1547.3).
- **Geography:** United States; usable anywhere.
- **Status:** SP 800-82 Rev. 3 final (28 September 2023); Rev. 4 initial public draft (21 September 2026, comments to 30 November 2026); IR 8259A (May 2020); IR 8498 (December 2024); IEEE 1547.3-2023 (11 December 2023). [SNIP S43–S47]
- **Mandatory?** Voluntary.
- **Direct to QWATT?** Yes, as free design guidance.
- **Accredited body needed?** None.
- **Attributes?** No.
- **Implement:** IR 8259A device capabilities as the gateway baseline and IR 8498 practices for the inverter. Pilot: unique device identity, no default credentials, unused interfaces disabled, an update path, logs [list MEM].
- **Enacted or proposed:** Rev. 3 is final; Rev. 4 is a draft and must not be cited as final.

### 2.13 ISO/IEC 17025:2017 and ILAC arrangements

- **Purpose:** competence of testing and calibration laboratories. A calibration certificate reports results with measurement uncertainty and metrological traceability, and states conformity only under a stated decision rule. [SNIP S48–S50]
- **Geography:** international; accreditation bodies that sign the ILAC arrangement recognise each other's accredited laboratories. ILAC P10:07/2020 is the traceability policy [SNIP S51].
- **Status:** 2017 edition; reported as reviewed and confirmed in 2023; no revision found.
- **Mandatory?** Voluntary; required by regulators and contracts.
- **Direct to QWATT?** Not as a laboratory. It defines what "calibrated" should mean in A4.
- **Accredited body needed?** Yes: a laboratory accredited by an ILAC signatory with the quantity and range in its scope (INN in Chile, 2.20).
- **Attributes?** No.
- **Implement:** define "calibrated" as a certificate from such a laboratory for the specific serial number, with uncertainty, date and accreditation number; store its hash at site registration; publish a recalibration policy. Pilot: one certificate for the one basis meter. No universal recalibration interval was found: TO VERIFY.
- **Enacted or proposed:** published.

### 2.14 Time-synchronisation requirements (cross-cutting)

- **Purpose:** bind an energy quantity to an interval.
- **Geography:** per parent regime.
- **Status:** OCMF carries a time status per reading: U unknown or unsynchronised, I informative, S synchronised, R relative (F1:719-722) [OBS]. Chile's rules require settlement meters synchronised with the "Hora Oficial", by local GPS or remotely by NTP or IRIG-B [SNIP S64, S65]; the tolerance was not retrieved. PTB-A 50.8 covers German smart meter gateways, and a PTB article addresses gateway time synchronisation [SNIP S60, S85]. IEC 62054-21 covers time switches for tariff control [SNIP S08]; its accuracy value was not retrieved.
- **Mandatory?** Yes inside those regimes.
- **Direct to QWATT?** No.
- **Accredited body needed?** No.
- **Attributes?** No.
- **Implement:** record the time source (NTP, GNSS, RTC only) and a sync status with every batch. `clock_max_skew_s` of 7500 s is a liveness bound, not a timing-accuracy control [INF]; publish an explicit interval-boundary tolerance. Pilot: NTP with RTC holdover.
- **Enacted or proposed:** as per parent documents.

### 2.15 German Eichrecht and OCMF (signed meter values)

- **Purpose:** OCMF is a data format for meter readings from charging stations "that are relevant under calibration law", checked by independent transparency software (F1:42-49, 205) [OBS].
- **Geography:** Germany for the legal regime; OCMF is used in EV charging more widely. The Open Charge Alliance published an application note on signed meter values in OCPP (February 2025) [SNIP S61].
- **Status:** OCMF v1.4.1, 2025-01-15 (F1:23) [OBS]. Citations and dates of the underlying German law were not retrieved: TO VERIFY.
- **Mandatory?** The law is mandatory in Germany for billing; OCMF is voluntary.
- **Direct to QWATT?** No.
- **Accredited body needed?** Conformity assessment under German law [MEM].
- **Attributes?** No.
- **Implement (design precedent) [OBS]:** record structure `OCMF|<payload>|<signature>` (F1:238); payload fields for meter serial, a pagination counter, a timestamp with sync status, an OBIS register identifier, an explicit unit, error flags and a meter status that includes MANIPULATED and EXCHANGED (F1:572-586); default algorithm ECDSA secp256r1 with SHA-256 (F1:755); public keys distributed out of band, "e.g. via a central register" (F1:433). Pilot: adopt the field set; the signature will be the gateway's, and should be labelled so.
- **Enacted or proposed:** published specification.

### 2.16 BSI Smart Meter Gateway (TR-03109, PP-0073, PTB-A 50.8)

- **Purpose:** certified gateway between meters and market participants, with a separate security module, signed and encrypted content data and legal-time synchronisation.
- **Geography:** Germany.
- **Status:** TR-03109-1 v1.1; protection profile BSI-CC-PP-0073; PTB-A 50.8. [SNIP S60, S62]
- **Mandatory?** Yes in Germany for intelligent metering systems [MEM for the statute].
- **Direct to QWATT?** No.
- **Accredited body needed?** Yes: Common Criteria certification and metrological type examination.
- **Attributes?** No.
- **Implement:** two precedents: the gateway key lives in a hardware security module, and the gateway is itself an approved part of the measuring system. A Raspberry Pi signing with a file-based key is a different trust level and should be described as such [INF].
- **Enacted or proposed:** enacted.

### 2.17 IETF Internet-Draft draft-chursin-rats-energy-attestation-01 (proposal)

- **Purpose:** token format for hardware-rooted attestation of electricity generation: a secure element beside a kWh meter signs energy delta, timestamp and device identity, with a per-device hash chain and batched ledger anchoring. [SNIP S63]
- **Geography:** none; no adoption.
- **Status:** individual draft, version 01, October 2026; not a working-group document.
- **Mandatory?** No standing.
- **Direct to QWATT?** No.
- **Accredited body needed?** None.
- **Attributes?** No.
- **Implement:** monitor only. It shows that an architecture similar to QWATT's has been proposed for standardisation, not that a standard exists.
- **Enacted or proposed:** proposal.

### 2.18 Chile — Sistemas de Medidas para Transferencias Económicas (SMTE), NTSyCS, PMGD metering

- **Purpose:** metering for settlement of energy transfers in the Sistema Eléctrico Nacional, under CNE's Norma Técnica de Seguridad y Calidad de Servicio, administered by the Coordinador Eléctrico Nacional.
- **Geography:** Chile.
- **Status:** Anexo Técnico SMTE (CNE file under a 2019/12 path) [SNIP S64]; NTSyCS versions seen up to "Enero 2026" [SNIP S65], approving resolution reported inconsistently: TO VERIFY. Requirements seen: static meters "clase 0,2 % (IEC 62053-22 y 62052-11)"; remote reading into the Coordinador's platform (PRMTE) [SNIP S64, S66]. Class 0,2 instrument transformers (IEC 61869-2, -3/-5) were seen only as quoted in a third-party project filing. For distribution-connected PMGD, a distributor specification gives class 0.2 above 1.5 MW and class 0.5 at or below [SNIP S67]. The current NTCO PMGD (February 2024) metering clause was not read [S68]: TO VERIFY.
- **Mandatory?** Yes for coordinated companies.
- **Direct to QWATT?** No. It governs meters of coordinated plants whose evidence QWATT might record.
- **Accredited body needed?** Who may verify SMTE meters was not established: TO VERIFY with the Coordinador.
- **Attributes?** No.
- **Implement:** for a coordinated plant, treat SMTE data as the reference measurement and reconcile against it; a QWATT meter is corroboration, not a substitute. The access path to a plant's SMTE data is TO VERIFY. Pilot: not applicable to a rooftop net-billing site.
- **Enacted or proposed:** enacted.

### 2.19 Chile — net-billing meters and SEC meter certification

- **Purpose:** metering of distributed generation for self-consumption, and product certification of electricity meters.
- **Geography:** Chile.
- **Status:** Norma Técnica de Conexión y Operación de Equipamiento de Generación en Baja Tensión (2019) [SNIP S69]; Reglamento DS 57/2019 [SNIP S70]; SEC test protocols PE N°4/13:2019 (class 1 and 2) and PE N°4/14:2019 (class 0.2 S and 0.5 S) [SNIP S71, S72]; SEC Resolución Exenta 1981 of 2013 (approval certificate before commercialisation) [SNIP S73]; DS 327 art. 124 (meters installed only after being reviewed, calibrated, sealed and certified; control by SEC-authorised bodies) [SNIP S74]; Anexo Técnico SMMC 2024 [SNIP S75]. The net-billing norm requires a bidirectional meter with a "certificado de comercialización" and a "certificado de verificación primaria (exactitud de medida) en ambos sentidos" issued by a certification body [SNIP S69].
- **Mandatory?** Yes.
- **Direct to QWATT?** No. The distributor's meter measures injections and consumption at the connection point, not gross generation [INF from S69]: self-consumed generation is not measured by any regulated meter in a net-billing installation.
- **Accredited body needed?** Yes: SEC-authorised certification bodies and laboratories; SEC-authorised installers.
- **Attributes?** No.
- **Implement:** use the distributor's recorded injections as an independent bound (injections must not exceed QWATT-measured generation over the same period). Store certificate identifiers, not a boolean "certified". Pilot: monthly reconciliation against the bill.
- **Enacted or proposed:** enacted. Enforcement in 2026: SEC charged Enel over more than 56,000 Nansen N12U01 meters (14 September 2026) and then the certification bodies Certpro and Underfire over their certification of that model; a Chamber of Deputies committee heard on 26 November 2026 that 42,823 of 56,561 had been replaced; no final sanction was found [SNIP S76–S78]. A certificate is evidence, not proof.

### 2.20 Chile — INN accreditation and the Red Nacional de Metrología

- **Purpose:** accreditation of calibration laboratories and national measurement traceability.
- **Geography:** Chile.
- **Status:** INN accredits calibration laboratories under NCh-ISO/IEC 17025:2017, per quantity; INN has been a signatory of the ILAC arrangement since 2010 for testing, clinical and calibration laboratories [SNIP S79]; INN coordinates and supervises the designated laboratories of the Red Nacional de Metrología [SNIP S80]; the custodian laboratory for electrical quantities (LCPN-ME, Universidad de Concepción) runs proficiency rounds that include energy meters [SNIP S81, S82].
- **Mandatory?** Accreditation is voluntary unless regulation or contract requires it.
- **Direct to QWATT?** No.
- **Accredited body needed?** This is the accreditation system itself.
- **Attributes?** No.
- **Implement:** select the calibration laboratory from INN's directory with electrical energy in its scope and record its accreditation code.
- **Enacted or proposed:** enacted. TO VERIFY: whether INN is the only accreditation body operating in Chile; which accredited laboratories cover AC and DC energy; the current designation decree.

## 3. Revenue meter versus inverter accuracy: statements found

- M-RETS: "Inverter data, PVWatts estimates, or calculations are not accepted sources of data" (F4, line 36). [OBS]
- SMA manual (third-party mirror; official copy not checked): display values "may deviate from the actual values and must not be used as a basis for invoicing" [SNIP S52]. Fronius manual (third-party copy): the inverter display "is not a calibrated measuring device" [SNIP S53].
- California: a CPUC decision set ±5 % metering for expected-performance incentives (inverter-integrated meters acceptable under 10 kW) and ±2 % for performance-based payments [SNIP S54; historical programme rules]; the CEC equipment list rates one inverter at ±2 % only with its revenue-grade meter option, otherwise ±5 % [SNIP S55].
- NREL and Enphase paper: reference meter ±0.2 % against microinverter AC power ±2.5 % [SNIP S56].
- Australia's Clean Energy Regulator: sub-metering points measuring more than 750 MWh per year should use revenue-grade, pattern-approved metering for certificate entitlements [SNIP S57].
- An Enphase gateway datasheet separates "revenue-grade" production metering (ANSI C12.20 ±0.5 %) from ±2.5 % consumption metering [SNIP S59].

Reading [INF]: inverter registers are treated as indicative (figures of ±2 % to ±5 % recur) and at least one registry excludes them. QWATT's ±5 % agreement gate is a consistency check between instruments, not an accuracy statement.

## Implications for QWATT

### What to implement

1. **An explicit instrument hierarchy** [INF]. (T0) Regulated settlement or billing metering where it exists: SMTE data for coordinated plants; the distributor's bidirectional meter for net billing, which bounds but does not measure gross generation. (T1) Independently installed, type-approved meter with a declared class, read from its cumulative register, with an ISO/IEC 17025 calibration certificate and seals. (T2) The same without an individual calibration certificate. (T3) Unclassed sub-meters (PZEM-017; Shelly Pro 3EM unless a certificate is produced). (T4) Inverter and charge-controller registers. (T5) Witness sensors: plausibility only.
2. **Cap the assurance level by instrument tier.** An interval whose basis instrument is unclassed, or whose energy was integrated at the gateway, should not reach the top levels whatever the gates report.
3. **Use the meter's register for classed meters.** Record cumulative register start and end per interval so quantisation does not accumulate; keep gateway integration as the cross-check. Replace the clamp at `normalize.js:199` with reset and rollover detection and a flag.
4. **Extend the schema** (a version change, given `additionalProperties: false`): manufacturer, model, serial, firmware; declared class and standard; approval certificate id; calibration certificate hash, laboratory, accreditation code, date; CT/VT model, ratio, class; seal ids; measurement-point description; energy derivation method; time source and sync status; meter status and error flags. Carry an explicit unit in external exports (`mwh` means milliwatt-hours internally).
5. **Define A4 concretely:** the calibration evidence of 2.13, a seal register and a named commissioning role.
6. **Publish verification keys out of band** in a registry (OCMF precedent), and hold the gateway key in a hardware element once hardware exists.
7. **Gateway baseline:** NIST IR 8259A capabilities, isolated Modbus segment, no default credentials.

### Minimum-hardware pilot

- One type-approved AC energy meter with declared class and certificate, adequate register resolution and a documented protocol, at the generation measurement point; direct-connected if the current allows.
- The inverter register as the second, lower-tier source.
- A calibration certificate for that meter from an INN-accredited laboratory before installation, or the manufacturer's verification certificate labelled as such.
- Seals, photographs and installer signature at commissioning; seal ids in the registration record.
- NTP with RTC holdover; sync status recorded.
- Monthly reconciliation against the distributor's bill.
- Not needed at minimum: a pyranometer, IEC 61850/104, OPC UA, DLMS.
- Open design point [INF]: with a hybrid inverter and DC-coupled battery, AC output is not PV generation (it can include battery discharge). Either meter the PV input with a classed DC meter (IEC 62053-41) or choose a first site without DC-coupled storage. The standards reviewed do not settle this.

### What QWATT must not claim

- "Revenue grade", "calibrated", "certified", "MID", "SEC-certified", "IEC 61724-1 Class A/B", "ISO 9060" or "IEC 62443 compliant" for any device or node without the corresponding certificate in hand.
- That passing gates establishes accuracy, or that `min(A,B)` is a metrological result.
- That a gateway signature proves what the meter measured.
- That inverter data meets registry measurement requirements.
- Any equivalence between a QWATT record and SMTE or net-billing settlement data.

### What needs an external party

- An accredited calibration laboratory (INN directory) for calibration certificates.
- A SEC-authorised certification body, only if a QWATT-supplied meter were ever used for billing.
- The distributor for net-billing meter data; the Coordinador or the plant owner for SMTE data.
- A SEC-authorised installer for the generation installation.
- An independent commissioning party for A4.

## TO VERIFY

1. IEC 61724-1:2021: energy-meter class per monitoring class, recording intervals, timestamp rules. Who: the purchased standard; IEC TC 82.
2. Error-limit tables of IEC 62053-21/-22/-41 and MID Annex V; whether any amendment to the 2020 IEC editions exists. Who: IEC webstore; EUR-Lex.
3. Directive (EU) 2026/706: operative dates and the Annex V text on DC and smart meters. Who: EUR-Lex.
4. OIML R 46 revision outcome and Chile's OIML status. Who: OIML.
5. SMTE: time-synchronisation tolerance, who may verify meters, current annex version, instrument-transformer class, data access for third parties. Who: CNE; Coordinador Eléctrico Nacional.
6. Current NTSyCS approving resolution and date. Who: CNE.
7. NTCO PMGD (2024) metering clause and class by plant size. Who: CNE; distributor.
8. Net billing: current text of DS 57 (reported as under modification), of the 2019 norm and of SEC Resolución Exenta 29.787 of December 2024 [SNIP S84]; whether a customer can obtain interval data from the distributor's meter. Who: SEC; Ministerio de Energía; distributor. Full text was not retrievable (BCN API key required).
9. Outcome of the SEC proceedings against Enel, Certpro and Underfire. Who: SEC.
10. INN: whether it is the sole accreditation body in Chile; accredited laboratories with AC and DC energy in scope; designation and international recognition of the electrical-quantities laboratory. Who: INN; BIPM database.
11. Whether fielded inverters or meters implement SunSpec models 3, 4 and 8; status of Secure SunSpec Modbus test procedures. Who: SunSpec Alliance; vendors.
12. Whether a candidate meter supports DLMS security suite 1 signing; suite 2 parameters. Who: DLMS UA; vendor.
13. Type-approval status and CT class of the Shelly Pro 3EM and of any Eastron model considered (search results conflict on the SDM630 class). Who: vendor declarations and certificates.
14. German legal citations and PTB time-accuracy figures. Who: PTB.
15. Current OPC UA specification version; editions of IEC 62443 parts other than 4-2; publication date of UL 2941. Who: OPC Foundation; IEC; UL.
16. A recalibration interval appropriate to A4. Who: accredited laboratory; meter manufacturer.
17. Network: `webstore.iec.ch` and `www.cne.cl` have to be allowed in the session's network settings before [SNIP] items can be upgraded to fetched evidence.

## SOURCE REGISTER

| ID | Title | Publisher | URL | Publication/version date | Date verified | Retrieval status |
|---|---|---|---|---|---|---|
| F1 | OCMF – Open Charge Metering Format (English) | S.A.F.E. e.V. | https://raw.githubusercontent.com/SAFE-eV/OCMF-Open-Charge-Metering-Format/master/OCMF-en.md | v1.4.1, 2025-01-15 | 2026-12-30 | FETCHED |
| F2 | SunSpec information models (model_1, 3, 4, 8, 9, 203, 302, 701, 714) | SunSpec Alliance | https://raw.githubusercontent.com/sunspec/models/master/json/model_203.json | TO VERIFY | 2026-12-30 | FETCHED |
| F3 | PZEM-003/017 DC communication module manual | Manufacturer not named in the document (copy in a third-party repository) | https://raw.githubusercontent.com/vortigont/pzem-edl/main/docs/PZEM-003-Manual.pdf | undated | 2026-12-30 | FETCHED |
| F4 | Generation upload format (help page) | M-RETS | https://raw.githubusercontent.com/mrets/Help/master/generation_upload_format.md | undated | 2026-12-30 | FETCHED |
| S01 | IEC 62053-21:2020 | IEC | https://webstore.iec.ch/en/publication/28660 | 2020-06 | 2026-12-30 | SNIPPET |
| S02 | IEC 62053-22:2020 | IEC | https://webstore.iec.ch/en/publication/29987 | 2020 | 2026-12-30 | SNIPPET |
| S03 | IEC 62053-23:2020 | IEC | https://webstore.iec.ch/en/publication/29239 | 2020 | 2026-12-30 | SNIPPET |
| S04 | IEC 62053-24:2020 | IEC | https://webstore.iec.ch/en/publication/34533 | 2020-06 | 2026-12-30 | SNIPPET |
| S05 | IEC 62052-11:2020 | IEC | https://webstore.iec.ch/en/publication/28212 | 2020-06 | 2026-12-30 | SNIPPET |
| S06 | EVS-EN IEC 62052-11:2021+A11:2022 | EVS | https://www.evs.ee/en/evs-en-iec-62052-11-2021-a11-2022-consolidated | 2022 | 2026-12-30 | SNIPPET |
| S07 | IEC 62053-41:2021 | IEC | https://webstore.iec.ch/en/publication/32643 | 2021-06-15 | 2026-12-30 | SNIPPET |
| S08 | IEC 62054-21:2004 | IEC | https://webstore.iec.ch/publication/6390 | 2004 (+AMD1:2017) | 2026-12-30 | SNIPPET |
| S09 | IEC 61869-1:2023 | IEC | https://webstore.iec.ch/en/publication/34049 | 2023-06 | 2026-12-30 | SNIPPET |
| S10 | IEC 61869-2:2012 | IEC (iTeh listing) | https://standards.iteh.ai/catalog/standards/iec/22825143-3f87-4234-a841-e778bd57dbe9/iec-61869-2-2012 | 2012 | 2026-12-30 | SNIPPET |
| S11 | ANSI C12.20-2015 accuracy classes (blog) | ANSI | https://blog.ansi.org/ansi/ansi-c12-20-2015-electric-meters-accuracy-classes/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S12 | ANSI C12 standards listing | ANSI | https://webstore.ansi.org/industry/smartgrid/ANSI-C12 | TO VERIFY | 2026-12-30 | SNIPPET |
| S13 | ANSI C12.20 (encyclopedia entry) | Wikipedia | https://en.wikipedia.org/wiki/ANSI_C12.20 | TO VERIFY | 2026-12-30 | SNIPPET |
| S14 | ANSI C12.32-2021 | NEMA/ANSI | https://webstore.ansi.org/standards/nema/ansic12322021 | 2021 | 2026-12-30 | SNIPPET |
| S15 | Directive 2014/32/EU, Annex V | legislation.gov.uk copy | https://www.legislation.gov.uk/eudr/2014/32/annex/V/data.pdf | 2014 | 2026-12-30 | SNIPPET |
| S16 | Directive (EU) 2026/706 | EUR-Lex | https://eur-lex.europa.eu/eli/dir/2026/706/oj/eng | OJ 2026-03-20 | 2026-12-30 | SNIPPET |
| S17 | Directive (EU) 2026/706 scrutiny tracker | Northern Ireland Assembly | https://www.niassembly.gov.uk/assembly-business/brexit-and-beyond/eu-law-scrutiny-tracker/directive-eu-2026706 | 2026 | 2026-12-30 | SNIPPET |
| S18 | EEA-Lex entry 32026L0706 | EFTA | https://www.efta.int/eea-lex/32026l0706 | 2026 | 2026-12-30 | SNIPPET |
| S19 | EVS-EN 50470-3:2022 | EVS | https://www.evs.ee/en/evs-en-50470-3-2022 | 2022 | 2026-12-30 | SNIPPET |
| S20 | OIML R 46-1/-2:2012 | OIML | https://www.oiml.org/en/files/pdf_r/r046-p-e12.pdf | 2012 | 2026-12-30 | SNIPPET |
| S21 | OIML committee drafts | OIML | https://www.oiml.org/en/tc-sc-pg/committee-drafts | TO VERIFY | 2026-12-30 | SNIPPET |
| S22 | Electricity meters: comment on OIML R 46 | Australian Government consultation hub | https://consult.industry.gov.au/electricity-meters-comment-on-oiml-r-46 | closed 2025-02-12 | 2026-12-30 | SNIPPET |
| S23 | IEC 61724-1:2021 | AFNOR listing | https://www.boutique.afnor.org/en-gb/standard/iec-6172412021//xs139712/263956 | 2021-07 | 2026-12-30 | SNIPPET |
| S24 | IEC 61724-1:2021 RLV | IEC | https://webstore.iec.ch/publication/70170 | 2021-07 | 2026-12-30 | SNIPPET |
| S25 | IEC 61724-1:2021 version: what is new | Hukseflux | https://www.hukseflux.com/uploads/inline/iec_61724-1_2021_version-what_is_new_v2403_0.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S26 | ISO 9060:2018 | ISO (iTeh listing) | https://standards.iteh.ai/catalog/standards/iso/1ec73ab8-4e64-4e2e-91e4-7f9a0a2f3b43/iso-9060-2018 | 2018 | 2026-12-30 | SNIPPET |
| S27 | Spectral selectivity vs spectral error (ISO 9060) | Kipp & Zonen | https://www.kippzonen.com/blog/spectral-selectivity-vs-spectral-error-shedding-light-on-iso-9060 | TO VERIFY | 2026-12-30 | SNIPPET |
| S28 | Core specifications | DLMS User Association | https://www.dlms.com/core-specifications/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S29 | Excerpts, DLMS Green Book Ed. 12 | DLMS User Association | https://www.dlms.com/wp-content/uploads/2025/06/Excerpts-DLMS-Green-Book-Ed-12-v1.0.pdf | 2025 | 2026-12-30 | SNIPPET |
| S30 | IEC 62056-5-3:2023 | AFNOR listing | https://www.boutique.afnor.org/en-gb/standard/iec-62056532023//xs144259/351847 | 2023 | 2026-12-30 | SNIPPET |
| S31 | Gurux.DLMS.Secure | Gurux | https://www.gurux.fi/Gurux.DLMS.Secure | TO VERIFY | 2026-12-30 | SNIPPET |
| S32 | MODBUS/TCP Security v3.6 | Modbus Organization | https://www.modbus.org/docs/MB-TCP-Security-v36_2021-07-30.pdf | 2021-07-30 | 2026-12-30 | SNIPPET |
| S33 | Specifications and implementation guides | Modbus Organization | https://modbus.org/modbus-specifications | TO VERIFY | 2026-12-30 | SNIPPET |
| S34 | Security Protocol for Modbus Serial Link (individual draft -06) | IETF datatracker | https://datatracker.ietf.org/doc/html/draft-liu-iotops-modbus-seriallink-sec-spec-06 | 2025-12 | 2026-12-30 | SNIPPET |
| S35 | Secure SunSpec Modbus: a familiar interface ready for a new reality | SunSpec Alliance | https://sunspec.org/secure-sunspec-modbus-a-familiar-interface-ready-for-a-new-reality/ | 2026 | 2026-12-30 | SNIPPET |
| S36 | Recommendations for Data-in-Transit Requirements for Securing DER Communications | Sandia / OSTI | https://www.osti.gov/biblio/1813646 | TO VERIFY | 2026-12-30 | SNIPPET |
| S37 | IEC 62351-3:2023 | IEC | https://webstore.iec.ch/en/publication/68410 | 2023 | 2026-12-30 | SNIPPET |
| S38 | IEC TS 60870-5-7:2025 | IEC | https://webstore.iec.ch/en/publication/87773 | 2025-03 | 2026-12-30 | SNIPPET |
| S39 | IEC 61850-7-420:2021 | IEC | https://webstore.iec.ch/en/publication/34384 | 2021 | 2026-12-30 | SNIPPET |
| S40 | OPC UA Part 2, section 4.8 | OPC Foundation | https://reference.opcfoundation.org/Core/Part2/4.8 | TO VERIFY | 2026-12-30 | SNIPPET |
| S41 | IEC 62443-4-2 | IEC | https://webstore.iec.ch/en/publication/34421 | 2019 | 2026-12-30 | SNIPPET |
| S42 | Update to ISA/IEC 62443 series (press release) | ISA | https://www.isa.org/news-press-releases/2025/december/update-to-isa-iec-62443-series-includes-guidance-o | 2025-12 | 2026-12-30 | SNIPPET |
| S43 | NIST SP 800-82 Rev. 3 | NIST | https://csrc.nist.gov/pubs/sp/800/82/r3/final | 2023-09-28 | 2026-12-30 | SNIPPET |
| S44 | NIST SP 800-82 Rev. 4 (initial public draft) | NIST | https://csrc.nist.gov/pubs/sp/800/82/r4/ipd | 2026-09-21 | 2026-12-30 | SNIPPET |
| S45 | NIST IR 8259A | NIST | https://csrc.nist.gov/pubs/ir/8259/a/final | 2020-05 | 2026-12-30 | SNIPPET |
| S46 | NIST IR 8498 | NIST | https://csrc.nist.gov/pubs/ir/8498/final | 2024-12 | 2026-12-30 | SNIPPET |
| S47 | IEEE 1547.3-2023 | IEEE | https://standards.ieee.org/ieee/1547.3/10173/ | 2023-12 | 2026-12-30 | SNIPPET |
| S48 | New edition of ISO/IEC 17025 just published | ISO | https://www.iso.org/news/ref2250.html | 2017 | 2026-12-30 | SNIPPET |
| S49 | ISO/IEC 17025 crosswalk, 7.8 reporting of results | NIST | https://www.nist.gov/document/7-8-17025-crosswalk-reporting-results-20180201pdf | 2018 | 2026-12-30 | SNIPPET |
| S50 | LAB 5 Reporting calibration results | UKAS | https://www.ukas.com/wp-content/uploads/2021/11/LAB-5-Reporting-Calibration-Results.pdf | 2021 | 2026-12-30 | SNIPPET |
| S51 | Revised ILAC P10 published | ILAC | https://ilac.org/latest_ilac_news/revised-ilac-p10-published/ | 2020 | 2026-12-30 | SNIPPET |
| S52 | SMA Sunny Boy manual, display section (third-party mirror) | SMA (manuals.online) | https://manuals.online/sma/inverter/sunnu-boy-3000tl/user-manual/2a92c | TO VERIFY | 2026-12-30 | SNIPPET |
| S53 | Fronius Primo manual, page 21 (third-party copy) | Fronius (manualslib.fr) | https://manualslib.fr/manual/435976/Fronius-Primo-3-0-1.html?page=21 | TO VERIFY | 2026-12-30 | SNIPPET |
| S54 | CPUC decision text containing "Revised Table 9 - Modified CSI Metering and Monitoring Rules" (decision title not captured) | California PUC | https://docs.cpuc.ca.gov/published/FINAL_DECISION/70716-04.htm | TO VERIFY | 2026-12-30 | SNIPPET |
| S55 | Solar equipment lists: meters | California Energy Commission | https://solarequipment.energy.ca.gov/Home/MeterList?page=12 | TO VERIFY | 2026-12-30 | SNIPPET |
| S56 | The Holy Grail of Resource Assessment: Low Cost Ground-Based Measurements with Good Accuracy (Marion, Smith; IEEE PVSC paper) | NREL | https://nrel.gov/docs/fy18osti/67806.pdf | 2017 | 2026-12-30 | SNIPPET |
| S57 | Electricity meters (LGC entitlements) | Clean Energy Regulator, Australia | https://cer.gov.au/schemes/renewable-energy-target/large-scale-renewable-energy-target/large-scale-generation-certificates/calculate-large-scale-generation-certificate-entitlements/electricity-meters | TO VERIFY | 2026-12-30 | SNIPPET |
| S58 | Shelly Pro 3EM product page | Shelly | https://asia.shelly.com/products/shelly-pro-3em-1 | TO VERIFY | 2026-12-30 | SNIPPET |
| S59 | IQ Gateway datasheet DSH-00111-3.0 (third-party host) | Enphase | https://signaturesolar.com/content/documents/Enphase/Gateway/IQ%20Gateway-DSH-00111-3.0-EN-US-2023-12-20.pdf | 2023-12-20 | 2026-12-30 | SNIPPET |
| S60 | PTB-Anforderungen 50.8 | PTB | https://oar.ptb.de/files/download/510.20150728C.pdf | 2014-12 | 2026-12-30 | SNIPPET |
| S61 | Signed meter values in OCPP, v1.0 | Open Charge Alliance | https://openchargealliance.org/wp-content/uploads/2025/05/signed_meter_values-v10-1.pdf | 2025-02 | 2026-12-30 | SNIPPET |
| S62 | Overview of protection profiles and technical guidelines (smart metering) | BSI | https://www.bsi.bund.de/EN/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/Smart-metering/Uebersicht-Schutzprofile-und-TR/uebersicht-schutzprofile-und-tr_node.html | TO VERIFY | 2026-12-30 | SNIPPET |
| S63 | draft-chursin-rats-energy-attestation | IETF datatracker | https://datatracker.ietf.org/doc/draft-chursin-rats-energy-attestation/ | -01, 2026-10 | 2026-12-30 | SNIPPET |
| S64 | Anexo Técnico: Sistemas de Medidas para Transferencias Económicas | CNE | https://www.cne.cl/wp-content/uploads/2019/12/SISTEMAS-DE-MEDIDAS-PARA-TRANSFERENCIAS-ECON%C3%93MICAS.pdf | TO VERIFY (2019 path) | 2026-12-30 | SNIPPET |
| S65 | Norma Técnica de Seguridad y Calidad de Servicio, Enero 2026 | CNE | https://www.cne.cl/wp-content/uploads/2026/02/2026.01.28_NTSyCS_RES45.pdf | 2026-01 | 2026-12-30 | SNIPPET |
| S66 | Documento Técnico "Sistemas de Medidas de Energía" | Coordinador Eléctrico Nacional | https://medidas.coordinador.cl/public/DOCUMENTACION/NORMATIVA/Documento%20T%C3%A9cnico%20Sistema%20de%20Medidas%20de%20Energ%C3%ADa%202021.pdf | 2021-11 | 2026-12-30 | SNIPPET |
| S67 | ENG-09 Módulo de medida para empalmes PMGD | Enel Distribución Chile | https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/trabajos-en-empalmes/documentacion-de-empalmes/ENG-09_Modulo_de_medida_para_empalmes_PMGD.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S68 | NTCO PMGD, Febrero 2024 | CNE | https://www.cne.cl/wp-content/uploads/2024/02/NTCO-PMGD-Febrero-2024.pdf | 2024-02 | 2026-12-30 | SNIPPET |
| S69 | Norma Técnica de Conexión y Operación de Equipamiento de Generación en Baja Tensión | CNE (SEC copy) | https://www.sec.cl/sitio-web/wp-content/uploads/2019/09/NORMA-TECNICA-NETBILLING-2019.pdf | 2019 | 2026-12-30 | SNIPPET |
| S70 | Reglamento de generación distribuida para autoconsumo (DS 57/2019) | Ministerio de Energía (BCN Ley Chile) | https://www.bcn.cl/leychile/navegar?idNorma=1149788 | decree dated 2019-07-11; Diario Oficial 2020-09-24 | 2026-12-30 | SNIPPET (page fetched; shell only) |
| S71 | Protocolo PE N°4/13:2019 | SEC | https://www.sec.cl/sitio-web/wp-content/uploads/2019/12/Protocolo-PE4-13-Medidores-electronicos-clase-1-y-2-para-anexo-tecnico-Vers0.pdf | 2019 | 2026-12-30 | SNIPPET |
| S72 | Protocolo PE N°4/14:2019 | SEC | https://www.sec.cl/sitio-web/wp-content/uploads/2019/12/Protocolo-PE4-14-Medidores-electronicos-clase-0.2-y-0.5s-para-anexo-tecnico-Vers0.pdf | 2019 | 2026-12-30 | SNIPPET |
| S73 | Resolución 1981 Exenta, 20-NOV-2013 | SEC (BCN Ley Chile) | https://www.bcn.cl/leychile/navegar?idNorma=1056444 | 2013-11-20 | 2026-12-30 | SNIPPET |
| S74 | Decreto 327 (Reglamento de la Ley General de Servicios Eléctricos), copy | SEC | https://www.sec.cl/transparencia/docs2017/Decreto_327_act_2017.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S75 | Anexo Técnico SMMC 2024 | CNE | https://www.cne.cl/wp-content/uploads/2024/05/Anexo-Tecnico-SMMC-2024.pdf | 2024 | 2026-12-30 | SNIPPET |
| S76 | SEC charges certification bodies (news report) | T13 | https://www.t13.cl/noticia/reportajes-teletrece/exclusivo-cobros-fantasmas-luz-sec-ahora-acusa-certificadoras-les-da-15-dias-pa-21-9-2026 | 2026-09-21 | 2026-12-30 | SNIPPET |
| S77 | SEC formula cargo a Enel (news report) | Emol | https://www.emol.com/noticias/Economia/2026/09/14/1211440/sec-formula-cargo-enel.html | 2026-09-14 | 2026-12-30 | SNIPPET |
| S78 | Comisión analiza irregularidades en medidores eléctricos | Cámara de Diputadas y Diputados | https://www.camara.cl/cms/2026/11/26/comision-analiza-irregularidades-en-medidores-electricos/ | 2026-11-26 | 2026-12-30 | SNIPPET |
| S79 | Norm text describing INN's ILAC/IAAC status (title not captured; link between statement and this URL TO VERIFY) | BCN Ley Chile | https://www.bcn.cl/leychile/navegar?idNorma=1164004 | TO VERIFY | 2026-12-30 | SNIPPET |
| S80 | Norm on the Red Nacional de Metrología (title not captured; link between statement and this URL TO VERIFY) | BCN Ley Chile | https://www.bcn.cl/leychile/navegar?idNorma=1010961 | TO VERIFY | 2026-12-30 | SNIPPET |
| S81 | Protocolo ME-17 (intercomparison protocol) | INN / Red Nacional de Metrología | https://www.inn.cl/sites/default/files/metrologia/_documents/pean-2017/Protocolo-ME-17.pdf | 2017 | 2026-12-30 | SNIPPET |
| S82 | Informe Final ME-18-2 | INN / Red Nacional de Metrología | https://www.inn.cl/sites/default/files/metrologia/_documents/pean-2018/Informe_Final_ME-18-2_2018.pdf | 2018 | 2026-12-30 | SNIPPET |
| S83 | Guía de requisitos normativos de medidas para PMGD en media tensión | Coordinador Eléctrico Nacional | https://medidas.coordinador.cl/public/DOCUMENTACION/NORMATIVA/Material%20de%20Apoyo%20para%20PMGD.pdf | 2021 | 2026-12-30 | SNIPPET |
| S84 | Modifica instructivos técnicos en materia de generación distribuida para autoconsumo (SEC Resolución Exenta 29.787) | SEC (BCN Ley Chile) | https://www.bcn.cl/leychile/navegar?idNorma=1211260 | 2024-12 | 2026-12-30 | SNIPPET |
| S85 | PTB-Mitteilungen article on smart meter gateway time synchronisation (title not captured) | PTB | https://oar.ptb.de/files/download/310.20150399.pdf | 2015 | 2026-12-30 | SNIPPET |
| M1 | IEC 61724-1:2021 energy-meter class per monitoring class | (memory) | — | — | not verified | MEMORY |
| M2 | Meaning of class index as percentage error limit; MID conformity modules; OIML-CS | (memory) | — | — | not verified | MEMORY |
| M3 | German statutes behind Eichrecht and smart meter gateways; PTB time-accuracy figure | (memory) | — | — | not verified | MEMORY |
| M4 | Clamp-CT class statements; IEC 62443 certification schemes | (memory) | — | — | not verified | MEMORY |
