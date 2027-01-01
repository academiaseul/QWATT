# r1-chile-market — Chilean electricity market and regulation relevant to a renewable-generation evidence platform (QWATT)

Research step r1. Prepared 2026-12-30 (UTC). No repository was modified and no Stellar transaction was sent.

## 0. Retrieval limits and how to read this file

Only `www.bcn.cl` (some JSON services), `github.com` and `raw.githubusercontent.com` could be opened from this container. The official hosts of most primary sources (coordinador.cl, cne.cl, sec.cl, energia.gob.cl, diariooficial.interior.gob.cl, inn.cl, senado.cl) were unreachable, and BCN's consolidated-law service requires an API key.

- **FETCHED** = text opened and read. For statutes: BCN's "Balance Legislativo" and "Ley Fácil" services and **third-party Git mirrors of BCN LeyChile**, which are not official and must be re-checked at BCN.
- **SNIPPET** = seen only in a web-search summary. This covers nearly all decrees, technical norms, CEN, CNE and SEC documents and 2026 events.
- **MEMORY** = model knowledge, not re-confirmed.
- "Reported" marks snippet-level statements; "inference" marks my reasoning.

Local observation: QWATT turns solar meter readings into "constancias" on Stellar testnet and states that it is not a REC or carbon credit [L1]. Its interval schema has canonical UTC timestamps, a `site_id` "hash or slug", and per instrument only `id`, `class` (meaning `dc` or `ac`), energy, mean power and sample count; that schema has no accuracy-class, serial or certificate field [L2]. Other repository files were not reviewed for this step.

## 1. Market structure (context)

- **Spot market.** Energy transfers between electric companies are valued at instantaneous marginal cost, calculated by the Coordinador (LGSE Art. 149) [F6].
- **Small scale.** Generation or storage with surplus power up to 9,000 kW has access to price stabilisation and, on distribution networks, a right to connect (Art. 149). Units connected to distribution and not under Art. 149 bis are "pequeños medios de generación distribuida" (PMGD) and are coordinados (Art. 72-2) [F6]. PMG is the transmission-connected class [M1].
- **Customers.** Supply to end users up to 5,000 kW is price-regulated; users above 500 kW may opt for free pricing; the Ministry may lower that limit after a TDLC report (Art. 147) [F6]. Reported: lowered to 300 kW by a resolution published 9 December 2024 [S34].
- **Distribution.** "El empalme y el medidor son parte de la red de distribución y, por tanto, de propiedad y responsabilidad de la concesionaria" (Art. 139 bis) [F6].
- **Net billing.** Regulated end users may inject surpluses from ERNC, storage or efficient cogeneration, up to 300 kW per property (Art. 149 bis) [F6].
- **Scale (reported, unreconciled).** Installed capacity 39,199 MW; ERNC 53.1% of capacity and 44% of 2025 generation [S20]; PMGD about 3,688 MW at end-2025 [S14]; net billing 466.7 MW in 39,636 installations in April 2026 [S9], or 498.2 MW per the Ruta Energética [S10].

## 2. Framework blocks

### 2.1 LGSE (DFL 4/20.018)
- **Purpose:** general electricity statute: coordination, pricing, small-scale generation, net billing, ERNC quota.
- **Geographic applicability:** Chile; many provisions apply only to the Sistema Eléctrico Nacional (SEN).
- **Status / version (date):** in force. The mirror shows 48 versions, the latest in force from 2026-07-31 [F6][F9], matching Ley 21.833 [S35].
- **Mandatory or voluntary:** mandatory.
- **Applies to QWATT directly?** No. QWATT is not an empresa eléctrica, coordinado, concessionaire or generating end user; the statute governs the sites it would instrument.
- **Accredited/authorised organisation required?** Not by the statute itself.
- **Creates market-recognised environmental attributes?** Yes, through Arts. 149 quáter, 150 bis and 150 ter (2.7, 2.8).
- **Technical requirements QWATT should implement:** use statutory categories as controlled vocabulary: technology per Art. 225 aa) (hydro only below 20,000 kW) [F6]; regime (net billing, PMGD, PMG, other); system (SEN, sistema mediano, isolated).
- **Enacted vs proposed:** enacted. Proposed amendment: 2.11.

### 2.2 Coordinador Eléctrico Nacional (CEN)
- **Purpose:** "organismo técnico e independiente" coordinating SEN operation, which "no forma parte de la Administración del Estado" (Art. 212-1). It determines economic transfers (Art. 72-3), runs public information systems (Art. 72-8), may audit information from coordinados and request "la certificación de la información proporcionada o de sus procesos" (Art. 72-2) [F6].
- **Geographic applicability:** SEN.
- **Status / version (date):** created by Ley 20.936, published 20 July 2016 [F16].
- **Mandatory or voluntary:** mandatory for coordinados.
- **Applies to QWATT directly?** No. A PMGD or PMG owner is a coordinado; QWATT would be its supplier.
- **Accredited/authorised organisation required?** CEN is the statutory body; no delegation to third parties was found.
- **Creates market-recognised environmental attributes?** Yes: the ERNC registry (2.7) and RENOVA (2.5).
- **Technical requirements QWATT should implement:** store CEN plant and measurement-point identifiers for coordinado sites; never present a QWATT record as CEN-validated.
- **Enacted vs proposed:** enacted.

### 2.3 CEN measurement system for economic transfers (AT-SMTE, PRMTE)
- **Purpose:** metering used for CEN balances and settlement; PRMTE = "Plataforma de Recepción de Medidas de Transferencias Económicas" [S18].
- **Geographic applicability:** SEN coordinados.
- **Status / version (date):** CNE technical annex "Sistemas de Medidas para Transferencias Económicas", 2019 [S15]; CEN technical document, 2021 [S16]. Later amendments: TO VERIFY.
- **Mandatory or voluntary:** mandatory for coordinados.
- **Applies to QWATT directly?** No. It defines "billing-grade" in the SEN.
- **Accredited/authorised organisation required?** Reported: per measurement point CEN asks for a factory certificate and a "certificado de exactitud de medidor emitido por laboratorio autorizado por la SEC" [S13].
- **Creates market-recognised environmental attributes?** No; it supplies the data for the ERNC balance and RENOVA.
- **Technical requirements QWATT should implement:** reported values: static meters class 0,2 % (IEC 62053-22, 62052-11); instrument transformers class 0,2 %; 15-minute integration; time synchronisation by GPS or equivalent; read-only remote interrogation [S15][S16]. QWATT: derive 15-minute and hourly aggregates on UTC quarter-hour boundaries; record meter make, model, serial, accuracy class, transformer ratios and certificate references; state the assurance level when the instrument is not of this class.
- **Enacted vs proposed:** enacted.

### 2.4 CEN public data and APIs (SIP, Medidas)
- **Purpose:** publication duty of Art. 72-8, which includes real generation per plant and makes CEN responsible for the "completitud, calidad, exactitud y oportunidad" of what it publishes [F6].
- **Geographic applicability:** SEN.
- **Status / version (date):** official SIP API guide v2.0 [S19]; a developer portal documents a Medidas service [S39]. A third-party catalogue "checked with real requests on 2026-12-27" lists hosts `sipub.api.coordinador.cl` and `medidas.api.coordinador.cl`, a `user_key` parameter, v2 resources whose data end in April–June 2026, a default of 60 requests per hour, hourly generation per plant, and 15-minute kWh per measurement point (6,945 points) [F18]. An open-source parser notes that PMGD values keep arriving for about six days [F19].
- **Mandatory or voluntary:** voluntary to consume.
- **Applies to QWATT directly?** Only as a data user under CEN's terms (licence, key eligibility for non-coordinados, redistribution: TO VERIFY).
- **Accredited/authorised organisation required?** No.
- **Creates market-recognised environmental attributes?** No.
- **Technical requirements QWATT should implement:** a reconciliation job comparing QWATT sums with CEN values for the same plant or measurement point; store query time, API version and response hash; treat PMGD data as provisional for seven days; do not republish operator names present in some resources [F18].
- **Enacted vs proposed:** the duty is enacted; the API is an operational service.

### 2.5 RENOVA (CEN)
- **Purpose:** CEN registry of the voluntary market for renewable energy attributes in the SEN; traces renewable supply from generators to free customers and issues certificates of renewable consumption [S21][S22].
- **Geographic applicability:** SEN.
- **Status / version (date):** launch reported in April 2021 [S23]; user guide dated 2023-05-18 [S21]; CEN presentation dated 4 March 2026 [S22]. 2025–2026 rules and results: TO VERIFY.
- **Mandatory or voluntary:** voluntary; reported as free of charge.
- **Applies to QWATT directly?** No. Participants are generators and free customers whose contracts both sides accept.
- **Accredited/authorised organisation required?** CEN operates it; no third-party issuer or verifier role was found (TO VERIFY).
- **Creates market-recognised environmental attributes?** Yes, in Chile's voluntary market: one attribute per MWh injected, distinguishing conventional renewable from ERNC, fed by the annual ERNC balance; described as blockchain-based [S21]. A June 2026 press note reports a generator certifying customers with I-REC and RENOVA [S24]; the double-counting rule between them is TO VERIFY.
- **Technical requirements QWATT should implement:** none today. A QWATT record may reference, never replace, a RENOVA certificate; do not model records as transferable units.
- **Enacted vs proposed:** operational voluntary scheme, not a statute; the bill in 2.11 would add a statutory traceability duty.

### 2.6 CNE and Energía Abierta
- **Purpose:** the Commission "fijará, mediante resolución exenta, las normas técnicas" (Art. 72-19) and determines "other" ERNC technologies (Art. 225 aa 7) [F6]; it publishes a monthly ERNC report [S1]. Energía Abierta is its open-data portal; an API portal was announced in September 2018 [S26], and in February 2018 CNE announced blockchain certification of its open data [S25].
- **Geographic applicability:** national.
- **Status / version (date):** active; founding decree-law [M2].
- **Mandatory or voluntary:** its norms bind regulated parties; its data is free to use.
- **Applies to QWATT directly?** No.
- **Accredited/authorised organisation required?** Not applicable.
- **Creates market-recognised environmental attributes?** No. Its report shows the quota surplus: September 2026 obligation 1,188 GWh against 3,369 GWh of recognised ERNC injection [S1].
- **Technical requirements QWATT should implement:** monitor CNE norm changes. The CNE precedent concerns integrity of published data, not issuance of energy attributes.
- **Enacted vs proposed:** enacted.

### 2.7 ERNC quota: Ley 20.257 and Ley 20.698 (LGSE Arts. 150 bis, 150 ter)
- **Purpose:** each electric company withdrawing energy from the SEN to sell to distributors or end customers "deberá acreditar ante el Coordinador" that energy equal to 20% of its annual withdrawals was injected by ERNC means, own or contracted [F6].
- **Geographic applicability:** SEN.
- **Status / version (date):** Ley 20.257 published 1 April 2008 [F10]; Ley 20.698 published 22 October 2013, replacing "10%" with "20%" and adding Art. 150 ter [F11]. Transitional rules: for contracts signed after 1 July 2013 the quota reaches 20% in 2025; only ERNC plant interconnected, or capacity added, after 1 January 2007 counts; the obligation "regirá por 25 años a contar del 1 de enero del año 2010" [F10].
- **Mandatory or voluntary:** mandatory for withdrawing companies.
- **Applies to QWATT directly?** No.
- **Accredited/authorised organisation required?** Accreditation is before CEN only. CEN keeps "un registro público único de las obligaciones, inyecciones y traspasos" and a public register of "las transferencias y valores de los certificados de energías renovables no convencionales emitidos" [F6], and publishes ERNC balances [S2].
- **Creates market-recognised environmental attributes?** Yes, a statutory compliance attribute. A company in surplus "podrá convenir el traspaso de sus excedentes a otra empresa eléctrica", lodging an authorised copy with CEN; Art. 150 ter refers to "certificados de energías renovables no convencionales emitidos por el Coordinador"; a deficit costs 0,4 UTM per MWh (0,6 on repetition); prior-year injections count only if not already accredited [F6]. It moves only between electric companies inside this regime. Inference: with reported compliance near 280% [S1], it has little scarcity.
- **Technical requirements QWATT should implement:** none. Do not use "certificado de energía renovable no convencional", "acreditación ERNC" or "excedente ERNC" for QWATT outputs.
- **Enacted vs proposed:** enacted; proposed increase in 2.11.

### 2.8 Net billing: Ley 20.571, Ley 21.118, LGSE Arts. 149 bis–quinquies, DS 57/2019, SEC TE4
- **Purpose:** right of regulated end users to self-generate and inject surpluses, valued at the energy price the distributor passes to regulated customers and discounted from the bill [F6][F5].
- **Geographic applicability:** distribution networks nationwide.
- **Status / version (date):** Ley 20.571 published 22 March 2012 [F12]; Ley 21.118 published 17 November 2018, with the 300 kW limit [F13]; storage added by Ley 21.505 [F14]. Reported: DS 57/2019 published 24 September 2020 [S5]; CNE "Norma Técnica Netbilling 2019" [S6]; SEC instructions amended by Resolución Exenta 29.787 [S8].
- **Mandatory or voluntary:** mandatory for participating users and distributors.
- **Applies to QWATT directly?** No. The billing meter belongs to the distributor (Art. 139 bis) [F6]; inference: a QWATT sensor is a non-billing sub-meter.
- **Accredited/authorised organisation required?** Reported: commissioning is declared to SEC on form TE4 by an SEC-authorised installer [S7].
- **Creates market-recognised environmental attributes?** Yes, narrowly. Annually and on request the distributor sends the customer "un certificado que dé cuenta de las inyecciones", copied to CEN; it "constituirá título suficiente para acreditar inyecciones" for the quota, and the customer may agree its transfer to any withdrawing company "directamente, a través de la distribuidora o por otro tercero" (Art. 149 quáter) [F6]. Practical use: TO VERIFY.
- **Technical requirements QWATT should implement:** keep the TE4 reference, distributor and injection certificate as off-chain attachments; treat gross generation (QWATT) and net injection (bill) as different quantities; never label a QWATT record as the Art. 149 quáter certificate.
- **Enacted vs proposed:** enacted.

### 2.9 Ley 21.505 (storage and electromobility)
- **Purpose:** inserts storage systems into the LGSE: coordinados, spot transfers, the 9,000 kW regime and net billing [F14][F6].
- **Geographic applicability:** national.
- **Status / version (date):** published 21 November 2022; regulations due within one year [F14]; reported implementation for small-scale plant through DS 1/2026 (2.12).
- **Mandatory or voluntary:** mandatory.
- **Applies to QWATT directly?** No.
- **Accredited/authorised organisation required?** No.
- **Creates market-recognised environmental attributes?** No. Net-billing users may inject energy "que de esta forma generen o almacenen" [F6], so an injection alone does not prove renewable origin.
- **Technical requirements QWATT should implement:** measure generation upstream of any battery; record storage charge, discharge and grid export as separate channels; flag sites with storage.
- **Enacted vs proposed:** enacted.

### 2.10 Enacted changes 2024–2026 (Leyes 21.667, 21.721, 21.804, 21.833)
- **Purpose:** tariff stabilisation (Ley 21.667) [F4]; transmission reform, "Ley de transición energética" (Ley 21.721) [F2]; sistemas medianos and a new categorisation of electric systems (Ley 21.804) [F3][F15]; "Ley de Protección Tarifaria Eléctrica" (Ley 21.833) [F9][S35].
- **Geographic applicability:** national.
- **Status / version (date):** published 30 April 2024, 27 December 2024, 13 February 2026 and 31 July 2026 respectively. The "Ruta Energética 2026–2030" is a policy document that reportedly targets 1 GW of net billing by 2030 [S10].
- **Mandatory or voluntary:** laws mandatory; the Ruta is policy.
- **Applies to QWATT directly?** No.
- **Accredited/authorised organisation required?** No.
- **Creates market-recognised environmental attributes?** None found in BCN's summaries of 21.667, 21.721 and 21.804 [F2][F3][F4]; Ley 21.833 was not read (TO VERIFY).
- **Technical requirements QWATT should implement:** keep a `system` field, because CEN data, the quota and RENOVA cover the SEN only.
- **Enacted vs proposed:** enacted.

### 2.11 PROPOSED — bill to raise renewable participation (reported as Boletín 14755-08)
- **Purpose:** reported: higher renewable targets (60% by 2030), a system to trace the renewable character of electricity, and incentives for distributed generation [S3][S4].
- **Geographic applicability:** national if enacted.
- **Status / version (date):** approved by the Cámara de Diputados on 3 April 2023 and sent to the Senate [S3][S4]. Status on 2026-12-30: TO VERIFY.
- **Mandatory or voluntary:** not in force; no obligations.
- **Applies to QWATT directly?** Not today. If enacted it would define who keeps the authoritative origin register.
- **Accredited/authorised organisation required?** TO VERIFY in the bill text.
- **Creates market-recognised environmental attributes?** Possibly; TO VERIFY.
- **Technical requirements QWATT should implement:** none; monitor.
- **Enacted vs proposed:** proposed only.

### 2.12 PMGD regime: DS 88/2019 as amended by DS 1/2026
- **Purpose:** regulation of small-scale generation: connection, self-dispatch, stabilised price, information duties.
- **Geographic applicability:** SEN distribution and transmission connections.
- **Status / version (date):** reported: DS 88 dated 8 October 2020; DS 1/2026 published 13 June 2026, adding storage, changing stabilised-price treatment after plant modifications and adding an article on injection limits [S11].
- **Mandatory or voluntary:** mandatory.
- **Applies to QWATT directly?** No; it binds plant owners and distributors.
- **Accredited/authorised organisation required?** Reported: annual inspection by an installer holding an SEC class A licence [F20]; accuracy certificate from an SEC-authorised laboratory [S13].
- **Creates market-recognised environmental attributes?** No.
- **Technical requirements QWATT should implement:** reported: PMGD are self-dispatched and send CEN a monthly operation report by day 25 with hourly surplus projections [F20]. QWATT: keep CEN identifiers so records can be joined to CEN data.
- **Enacted vs proposed:** enacted.

### 2.13 NTSyCS (Norma Técnica de Seguridad y Calidad de Servicio)
- **Purpose:** CNE norm on security and quality of service; contains the metering title for economic transfers to which PMGD are referred [S13][F20].
- **Geographic applicability:** SEN.
- **Status / version (date):** reported: text approved by Resolución Exenta CNE 45 of 28 January 2026 [S17]. Any later 2026 modification: TO VERIFY.
- **Mandatory or voluntary:** mandatory for coordinados.
- **Applies to QWATT directly?** No.
- **Accredited/authorised organisation required?** See 2.3 and 2.17.
- **Creates market-recognised environmental attributes?** No.
- **Technical requirements QWATT should implement:** as 2.3.
- **Enacted vs proposed:** enacted.

### 2.14 NTCO PMGD (Norma Técnica de Conexión y Operación de PMGD)
- **Purpose:** connection and operation requirements for PMGD.
- **Geographic applicability:** SEN distribution networks.
- **Status / version (date):** Resolución Exenta CNE 69 of 6 February 2026, Diario Oficial 19 February 2026 [S12][F20].
- **Mandatory or voluntary:** mandatory.
- **Applies to QWATT directly?** No.
- **Accredited/authorised organisation required?** As 2.12.
- **Creates market-recognised environmental attributes?** No.
- **Technical requirements QWATT should implement:** from a third-party summary dated 11 December 2026 [F20], to be verified in the norm. Art. 7-15: metering that delivers to the PRMTE, polyphase meters of NTSyCS class, two hours of backup supply. Art. 7-16, PMGD up to 1.5 MW: 15-minute integration; at least four channels stored for 40 days; meter clock at UTC-3 all year with at most three minutes' deviation; availability of 97% or more over a moving 12 months. QWATT: adopt comparable clock-skew and availability gates, labelled as borrowed benchmarks; record the meter's fixed-offset convention.
- **Enacted vs proposed:** enacted.

### 2.15 NTCSD and technical annex SMMC (distribution metering)
- **Purpose:** distribution service-quality norm and annex on "Sistemas de Medición, Monitoreo y Control" (smart meters), including use of and access to their data.
- **Geographic applicability:** distribution concessions.
- **Status / version (date):** reported: 2024 texts [S27][S28]; resolution number TO VERIFY.
- **Mandatory or voluntary:** mandatory for distributors.
- **Applies to QWATT directly?** No. It conditions access to customers' interval data. Reported: a 2019 CNE consultation response said use of SMMC data is governed by Ley 19.628 and the annex; whether the 2024 text says the same is TO VERIFY.
- **Accredited/authorised organisation required?** TO VERIFY.
- **Creates market-recognised environmental attributes?** No.
- **Technical requirements QWATT should implement:** ingest distributor meter data only with the customer's documented authorisation; treat it as personal data.
- **Enacted vs proposed:** enacted.

### 2.16 SEC (Superintendencia de Electricidad y Combustibles)
- **Purpose:** sector supervision; product certification; authorisation of certification bodies, test laboratories and inspection bodies [S31]; installation declarations such as TE4 [S7]; resolution of net-billing disputes between users and distributors (Art. 149 bis) [F6].
- **Geographic applicability:** national.
- **Status / version (date):** Ley 18.410 [S29]; the mirror index dates its latest version 2025-09-29 [F9]. Meter protocol PE N°4/13 of 2019 for electronic meters class 1 and 2 [S30].
- **Mandatory or voluntary:** mandatory.
- **Applies to QWATT directly?** Only if QWATT places electrical products, such as a metering device, on the Chilean market (inference; product categories TO VERIFY).
- **Accredited/authorised organisation required?** Yes; reported: only SEC-authorised bodies issue approval certificates [S31].
- **Creates market-recognised environmental attributes?** No.
- **Technical requirements QWATT should implement:** record each instrument's SEC approval reference and the installer declaration; never describe hardware as SEC-approved without the certificate.
- **Enacted vs proposed:** enacted.

### 2.17 Metrology of electricity meters (SEC-authorised laboratories, INN, Red Nacional de Metrología)
- **Purpose:** accuracy assurance. No general legal-metrology statute for electricity meters was found; control appears sectoral (SEC certification, CNE norms) — TO VERIFY.
- **Geographic applicability:** national.
- **Status / version (date):** INN administers the Red Nacional de Metrología under a regulation with a 2026 edition [S33]; INN accreditation of calibration laboratories under NCh-ISO/IEC 17025 and a designated laboratory for electrical quantities at the Universidad de Concepción are reported [S40].
- **Mandatory or voluntary:** certification is mandatory for meters placed on the market, and accuracy certificates for CEN measurement points [S30][S13]; INN accreditation is voluntary unless a rule requires it.
- **Applies to QWATT directly?** No, unless it supplies meters.
- **Accredited/authorised organisation required?** Yes for any claim of certified or traceable accuracy.
- **Creates market-recognised environmental attributes?** No.
- **Technical requirements QWATT should implement:** per instrument: accuracy class, calibration certificate (laboratory, accreditation code, date, uncertainty), seal evidence. Reported 2026 case: SEC charged a distributor over about 56,000 meters that registered consumption without load [S41] and charged two certification bodies [S32]. Inference: a certificate is not proof of correct measurement, so independent cross-checks have evidential value.
- **Enacted vs proposed:** enacted.

### 2.18 Personal data: Ley 19.628 (in force), Ley 21.719 (enacted, not in force), Ley 21.855 (postponement)
- **Purpose:** protection of personal data of natural persons.
- **Geographic applicability:** Chile; the new Art. 1 bis also reaches controllers abroad that offer goods or services to, or monitor, people in Chile [F17].
- **Status / version (date):** Ley 19.628 in force (mirror: latest in-force version 2023-05-09) [F7]. Ley 21.719 published 13 December 2024; its first transitional article set entry into force on the first day of the 24th month after publication [F1][F17]. Reported by concordant secondary sources: Ley 21.855, Diario Oficial 23 November 2026, moved that date to 15 October 2027 and enlarged the Agency's council to five; the council was still to be appointed in December 2026 [S36][S37][S38]. Official text not opened: TO VERIFY.
- **Mandatory or voluntary:** mandatory.
- **Applies to QWATT directly?** Yes, whenever a record relates to an identifiable natural person (household generator, installer, operator). Current law: processing only if a law authorises it or the person consents expressly and in writing (Art. 4); deletion when there is no legal basis (Art. 6); rights of information, modification, deletion and blocking (Art. 12); damages (Art. 23) [F7]. Amended law: lawful bases including contract and legitimate interest (Art. 13) [F17]; suppression and portability rights; impact assessment for "tratamiento masivo de datos o a gran escala" (Art. 15 ter); conditions for international transfers (Arts. 27–28); fines up to 20,000 UTM, or 2% or 4% of annual income for larger repeat offenders (Art. 35) [F8].
- **Accredited/authorised organisation required?** No; the regulator will be the Agencia de Protección de Datos Personales (Art. 30) [F8].
- **Creates market-recognised environmental attributes?** No.
- **Technical requirements QWATT should implement:** inference: 5-minute generation profiles tied to a household are personal data; no Chilean guidance on meter data or blockchain was found. Keep names, RUT, addresses, customer numbers and exact coordinates off-chain in an erasable store; anchor only salted commitments; derive `site_id` with a key kept off-chain; treat hashed identifiers as pseudonymised, since anonymisation is defined as irreversible [F8]; document the lawful basis; define deletion as destruction of the off-chain link and salt.
- **Enacted vs proposed:** 19.628 enacted and in force; 21.719 enacted and not yet in force; implementing regulations not located (TO VERIFY).

## 3. Source register

| ID | Title | Publisher | URL | Publication/version date | Date verified (2026-12-30) | Retrieval status |
|---|---|---|---|---|---|---|
| L1 | QWATT README, lines 3, 15, 36 | QWATT repository (local) | QWATT:README.md | working copy | 2026-12-30 | FETCHED (local file) |
| L2 | QWATT interval record schema, lines 8–52 | QWATT repository (local) | QWATT:protocol/interval.schema.json | working copy | 2026-12-30 | FETCHED (local file) |
| F1 | Balance Legislativo, Ley 21.719 | Biblioteca del Congreso Nacional (BCN) | https://www.bcn.cl/balance-legislativo/detalle/ficha_LEY_21719_2024-12-13 | law 2024-12-13 | 2026-12-30 | FETCHED (through the page's data service) |
| F2 | Balance Legislativo, Ley 21.721 | BCN | https://www.bcn.cl/api-servicios-hfc/servicio/ObtenerInformePublicadoPorUriFrontend?uri=ficha_LEY_21721_2024-12-27 | law 2024-12-27 | 2026-12-30 | FETCHED |
| F3 | Balance Legislativo, Ley 21.804 | BCN | https://www.bcn.cl/api-servicios-hfc/servicio/ObtenerInformePublicadoPorUriFrontend?uri=ficha_LEY_21804_2026-02-13 | law 2026-02-13 | 2026-12-30 | FETCHED |
| F4 | Balance Legislativo, Ley 21.667 | BCN | https://www.bcn.cl/api-servicios-hfc/servicio/ObtenerInformePublicadoPorUriFrontend?uri=ficha_LEY_21667_2024-04-30 | law 2024-04-30 | 2026-12-30 | FETCHED |
| F5 | Ley Fácil guide on residential renewable generation | BCN | https://www.bcn.cl/api-leyfacil/servicio/ObtenerGuiaPublicadaHTML?uri=incentivos-a-la-generacion-electrica-residencial-a-partir-de-energias-renovables-no-convencionales | TO VERIFY | 2026-12-30 | FETCHED |
| F6 | LGSE article files 72-2, 72-3, 72-8, 72-19, 139 bis, 147, 149, 149 bis to quinquies, 150 bis, 150 ter, 212-1, 225 (same folder) | lexifina/chile-law on GitHub; third-party mirror of BCN LeyChile idNorma 258171 | https://raw.githubusercontent.com/lexifina/chile-law/main/otras/ley-general-servicios-electricos/art-150-bis.md | mirror: latest in force 2026-07-31 | 2026-12-30 | FETCHED (third-party mirror) |
| F7 | Ley 19.628, current text, arts. 2, 4, 6, 12, 23 | lexifina/chile-law; mirror of BCN idNorma 141599 | https://raw.githubusercontent.com/lexifina/chile-law/main/leyes/ley-19628/art-002.md | mirror: latest in force 2023-05-09 | 2026-12-30 | FETCHED (third-party mirror) |
| F8 | Ley 19.628 as amended by Ley 21.719, arts. 2, 7, 15 ter, 27, 28, 30, 35 | lexifina/chile-law, branch "futuro" | https://raw.githubusercontent.com/lexifina/chile-law/futuro/leyes/ley-19628/art-035.md | version labelled 2026-12-01, generated before Ley 21.855 | 2026-12-30 | FETCHED (third-party mirror) |
| F9 | Index of laws and version dates (versions.json and laws.csv) | lexifina/chile-law | https://raw.githubusercontent.com/lexifina/chile-law/main/data/versions.json | undated | 2026-12-30 | FETCHED (third-party mirror) |
| F10 | Ley 20.257 | legalize-dev/legalize-cl on GitHub; mirror of BCN idNorma 270212 | https://raw.githubusercontent.com/legalize-dev/legalize-cl/main/cl/CL-270212.md | 2008-04-01 | 2026-12-30 | FETCHED (third-party mirror) |
| F11 | Ley 20.698 | legalize-dev/legalize-cl | https://raw.githubusercontent.com/legalize-dev/legalize-cl/main/cl/CL-1055402.md | 2013-10-22 | 2026-12-30 | FETCHED (third-party mirror) |
| F12 | Ley 20.571 | legalize-dev/legalize-cl | https://raw.githubusercontent.com/legalize-dev/legalize-cl/main/cl/CL-1038211.md | 2012-03-22 | 2026-12-30 | FETCHED (third-party mirror) |
| F13 | Ley 21.118 | legalize-dev/legalize-cl | https://raw.githubusercontent.com/legalize-dev/legalize-cl/main/cl/CL-1125560.md | 2018-11-17 | 2026-12-30 | FETCHED (third-party mirror) |
| F14 | Ley 21.505 | legalize-dev/legalize-cl | https://raw.githubusercontent.com/legalize-dev/legalize-cl/main/cl/CL-1184572.md | 2022-11-21 | 2026-12-30 | FETCHED (third-party mirror) |
| F15 | Ley 21.804 | legalize-dev/legalize-cl | https://raw.githubusercontent.com/legalize-dev/legalize-cl/main/cl/CL-1221363.md | 2026-02-13 | 2026-12-30 | FETCHED (third-party mirror) |
| F16 | Ley 20.936 | legalize-dev/legalize-cl | https://raw.githubusercontent.com/legalize-dev/legalize-cl/main/cl/CL-1092695.md | 2016-07-20 | 2026-12-30 | FETCHED (third-party mirror) |
| F17 | Ley 21.719, original text (copy lacks the Agency and sanction articles) | legalize-dev/legalize-cl | https://raw.githubusercontent.com/legalize-dev/legalize-cl/main/cl/CL-1209272.md | 2024-12-13 | 2026-12-30 | FETCHED (third-party mirror, incomplete) |
| F18 | Catalogue of CEN APIs | Schuchhardt/curtailment-cl on GitHub (third party) | https://raw.githubusercontent.com/Schuchhardt/curtailment-cl/main/docs/API_CATALOGUE.md | states checks made 2026-12-27 | 2026-12-30 | FETCHED (third party) |
| F19 | Chile parser for the CEN SIP API | electricitymaps-contrib on GitHub (third party) | https://raw.githubusercontent.com/electricitymaps/electricitymaps-contrib/master/electricitymap/contrib/parsers/CL.py | undated | 2026-12-30 | FETCHED (third party) |
| F20 | "Obligaciones de un PMGD ante el Coordinador" | Just Dev It, blog source on GitHub (third party) | https://raw.githubusercontent.com/macanepa/Just-Dev-It-Landing-Page/main/blog/obligaciones-informacion-pmgd-coordinador/index.html | 2026-12-11 | 2026-12-30 | FETCHED (third party) |
| S1 | Reporte Mensual ERNC, November 2026 | CNE | https://www.cne.cl/wp-content/uploads/2026/11/RMensual_ERNC_v202611.pdf | 2026-11 | 2026-12-30 | SNIPPET |
| S2 | Balance ERNC documents | CEN | https://www.coordinador.cl/mercados/documentos/balance-ernc/ | ongoing | 2026-12-30 | SNIPPET |
| S3 | News: renewable participation bill approved | Cámara de Diputadas y Diputados | https://www.camara.cl/cms/2023/04/03/participacion-de-las-energias-renovables-en-la-matriz-energetica-llegara-a-un-60-al-2030/ | 2023-04-03 | 2026-12-30 | SNIPPET |
| S4 | News: bill sent to the Senate | Ministerio de Energía | https://energia.gob.cl/node/23456 | 2023 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S5 | DS 57/2019, distributed generation for self-consumption | BCN LeyChile | https://www.bcn.cl/leychile/navegar?idNorma=1149788 | DO 2020-09-24 | 2026-12-30 | SNIPPET |
| S6 | Norma Técnica Netbilling 2019 | CNE | https://www.cne.cl/wp-content/uploads/2020/08/Norma-Técnica-Netbilling-2019.pdf | 2019 | 2026-12-30 | SNIPPET |
| S7 | TE4 declaration procedure | ChileAtiende | https://www.chileatiende.gob.cl/fichas/48597-declaracion-de-puesta-en-servicio-de-generadoras-residenciales-te4 | TO VERIFY | 2026-12-30 | SNIPPET |
| S8 | SEC Resolución Exenta 29.787 | BCN LeyChile | https://www.bcn.cl/leychile/navegar?idNorma=1211260 | DO 2025-02-20 (reported) | 2026-12-30 | SNIPPET |
| S9 | Net billing reaches 466 MW | Reporte Minero | https://www.reporteminero.cl/noticia/energias-limpias/2026/04/net-billing-chile-466-mw-crecimiento | 2026-04 | 2026-12-30 | SNIPPET |
| S10 | Ruta Energética 2026–2030 (Resolución 45 exenta) | BCN LeyChile | https://www.bcn.cl/leychile/navegar?idNorma=1225701 | DO 2026-07-02 | 2026-12-30 | SNIPPET |
| S11 | DS 1/2026 amending DS 88 | Ministerio de Energía | https://energia.gob.cl/sites/default/files/dec_1_2026_publicado.pdf | DO 2026-06-13 | 2026-12-30 | SNIPPET |
| S12 | Resolución Exenta CNE 69 (NTCO PMGD) | Diario Oficial | https://www.diariooficial.interior.gob.cl/publicaciones/2026/02/19/44380/01/2768142.pdf | 2026-02-19 | 2026-12-30 | SNIPPET |
| S13 | Anexo N°1, Requerimientos para Interconexión de PMGD | CEN | https://www.coordinador.cl/wp-content/uploads/2024/02/Anexo-N%C2%B01-Requerimientos-para-Interconexion-de-PMGD-1.pdf | 2024 | 2026-12-30 | SNIPPET |
| S14 | Informe de Monitoreo de la Competencia 2025 | CEN | https://www.coordinador.cl/wp-content/uploads/2026/04/Informe-Monitoreo-2025.pdf | 2026-04 | 2026-12-30 | SNIPPET |
| S15 | Anexo Técnico Sistemas de Medidas para Transferencias Económicas | CNE | https://www.cne.cl/wp-content/uploads/2019/12/SISTEMAS-DE-MEDIDAS-PARA-TRANSFERENCIAS-ECONÓMICAS.pdf | 2019 | 2026-12-30 | SNIPPET |
| S16 | Documento Técnico Sistema de Medidas de Energía | CEN | https://medidas.coordinador.cl/public/DOCUMENTACION/NORMATIVA/Documento%20T%C3%A9cnico%20Sistema%20de%20Medidas%20de%20Energ%C3%ADa%202021.pdf | 2021 | 2026-12-30 | SNIPPET |
| S17 | NTSyCS, Resolución Exenta 45 | CNE | https://www.cne.cl/wp-content/uploads/2026/02/2026.01.28_NTSyCS_RES45.pdf | 2026-01-28 | 2026-12-30 | SNIPPET |
| S18 | Norma Técnica de Coordinación y Operación del SEN | CNE | https://www.cne.cl/wp-content/uploads/2021/08/NT-de-Coordinacion-y-Operacion-del-SEN.pdf | 2021 | 2026-12-30 | SNIPPET |
| S19 | Uso API SIP v2.0 | CEN | https://www.coordinador.cl/wp-content/uploads/2023/11/Uso_Api_SIP__Sistema_Informacion_Publica_-v2.0.pdf | 2023 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S20 | Press on CEN's 2025 public account | Redimin | https://www.redimin.cl/coordinador-electrico-reporta-531-de-capacidad-ernc-y-record-de-303-conexiones-aprobadas-en-2025 | 2026-05 | 2026-12-30 | SNIPPET |
| S21 | Guía del usuario RENOVA | CEN | https://www.coordinador.cl/wp-content/uploads/2024/03/B43-DIN-GUA10-Guia-del-usuario-RENOVA-2023-05-18.pdf | 2023-05-18 | 2026-12-30 | SNIPPET |
| S22 | Transición energética y el rol de RENOVA | CEN | https://www.coordinador.cl/wp-content/uploads/2026/03/2026-03-04-TRANSICION-ENERGETICA-Y-TRAZABILIDAD-DE-LA-ENERGIA-RENOVABLE.pdf | 2026-03-04 | 2026-12-30 | SNIPPET |
| S23 | Press on RENOVA launch | Minería Chilena (MCH) | https://www.mch.cl/coordinador-electrico-puso-en-marcha-al-registro-nacional-de-energias-renovables/ | 2021-04 | 2026-12-30 | SNIPPET |
| S24 | Press on a generator certifying with I-REC and RENOVA | Reporte Minero | https://www.reporteminero.cl/noticia/noticias/2026/06/empresas-certifican-energia-renovable-colbun-crecen-45-por-ciento-dos-anos | 2026-06 | 2026-12-30 | SNIPPET |
| S25 | Announcement of blockchain use for open data | CNE | https://www.cne.cl/?p=15996 | 2018-02-26 | 2026-12-30 | SNIPPET |
| S26 | Launch of the "Energía Desarrolladores" API portal | CNE | https://www.cne.cl/prensa/prensa-2018/09-septiembre-2018/comision-nacional-de-energia-lanza-nuevo-portal-energia-desarrolladores | 2018-09 | 2026-12-30 | SNIPPET |
| S27 | NTCSD 2024 | CNE | https://www.cne.cl/wp-content/uploads/2024/05/NTCSDx2024-1.pdf | 2024 | 2026-12-30 | SNIPPET |
| S28 | Anexo Técnico SMMC 2024 | CNE | https://www.cne.cl/wp-content/uploads/2024/05/Anexo-Tecnico-SMMC-2024.pdf | 2024 | 2026-12-30 | SNIPPET |
| S29 | Ley 18.410 | BCN LeyChile | https://www.bcn.cl/leychile/navegar?idNorma=29819 | 1985 | 2026-12-30 | SNIPPET |
| S30 | Protocolo PE N°4/13, electronic meters class 1 and 2 | SEC | https://www.sec.cl/sitio-web/wp-content/uploads/2019/12/Protocolo-PE4-13-Medidores-electronicos-clase-1-y-2-para-anexo-tecnico-Vers0.pdf | 2019 | 2026-12-30 | SNIPPET |
| S31 | Authorisation to act as certifier, test laboratory or inspector | ChileAtiende | https://www.chileatiende.gob.cl/fichas/2653-autorizacion-para-actuar-como-certificador-laboratorio-de-ensayos-o-inspector-de-productos-electricos-de-gas-yo-combustibles-liquidos | TO VERIFY | 2026-12-30 | SNIPPET |
| S32 | SEC charges against two meter certification bodies | SEC | https://www.sec.cl/sec-formula-cargos-a-certpro-y-underfire-por-eventuales-incumplimientos-en-la-certificacion-de-medidores/ | 2026 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S33 | Reglamento de la Red Nacional de Metrología | INN | https://www.inn.cl/media/s3jhinyy/reglamento-281-rnm-2026-v-ucs.pdf | 2026 | 2026-12-30 | SNIPPET |
| S34 | Resolution lowering the free-customer threshold | BCN LeyChile | https://www.bcn.cl/leychile/navegar?idNorma=1209158 | DO 2024-12-09 | 2026-12-30 | SNIPPET |
| S35 | Ley 21.833 | BCN LeyChile | https://www.bcn.cl/leychile/navegar?idLey=21833 | 2026-07-31 | 2026-12-30 | SNIPPET |
| S36 | Ley 21.855 | BCN LeyChile | https://www.bcn.cl/leychile/navegar?idLey=21855 | 2026-11-23 | 2026-12-30 | SNIPPET |
| S37 | Note on the postponement to October 2027 | Garrigues | https://www.garrigues.com/es_ES/noticia/chile-aplaza-octubre-2027-entrada-vigencia-nueva-ley-proteccion-datos-personales-modifica | 2026-11 | 2026-12-30 | SNIPPET |
| S38 | Note on the proposal of five councillors | Garrigues | https://www.garrigues.com/es_ES/noticia/chile-presidente-republica-propone-senado-cinco-primeros-consejeros-agencia-proteccion | 2026-12 | 2026-12-30 | SNIPPET |
| S39 | API portal, Medidas service documentation (link seen in F20; page not opened) | CEN | https://portal.api.coordinador.cl/documentacion?service=medidas | TO VERIFY | 2026-12-30 | SNIPPET |
| M1 | PMG as the transmission-connected small-scale class | model knowledge | none | — | 2026-12-30 | MEMORY (TO VERIFY in DS 88) |
| M2 | CNE founding decree-law, DL 2.224 of 1978 | model knowledge | none | — | 2026-12-30 | MEMORY (TO VERIFY) |
| S40 | INN accreditation under NCh-ISO/IEC 17025; designated laboratory for electrical quantities at Universidad de Concepción | INN documents named in a search summary | not recorded | — | 2026-12-30 | SNIPPET (source URL not recorded; TO VERIFY at INN) |
| S41 | SEC charges against a distributor over meters | Emol | https://www.emol.com/noticias/Economia/2026/09/14/1211440/sec-formula-cargo-enel.html | 2026-09-14 | 2026-12-30 | SNIPPET |

## 4. Implications for QWATT

**What to implement**

1. **Time base.** Keep the canonical UTC 5-minute record [L2] and add deterministic 15-minute and hourly aggregates, matching CEN billing measures and public generation data [F18][S16]. Record each meter's clock convention and measured skew.
2. **Instrument evidence record**, off-chain and committed by hash: make, model, serial, accuracy class, transformer ratios, SEC approval reference, accuracy or calibration certificate, installer declaration, seal photographs. The existing `class` field means DC or AC [L2]; name the accuracy field differently.
3. **Assurance levels tied to documents**, for example: simulated input; uncertified sensor; certified meter not used for billing; copy of a billing-meter reading from the distributor or CEN.
4. **Regime metadata:** system, regime, technology, presence of storage, and CEN identifiers for coordinados.
5. **Reconciliation:** PMGD and PMG sites against CEN hourly generation and, if access is permitted, 15-minute Medidas data; net-billing sites against billed injections. Publish the difference and the tolerance.
6. **Double-claim declaration:** whether the same energy is counted in CEN's ERNC balance, registered in RENOVA, issued as I-REC or covered by an Art. 149 quáter certificate, with a fixed statement that the QWATT record conveys no attribute.
7. **Data protection by design** as in 2.18, with a plan for the amended law's reported start on 15 October 2027.

**What QWATT must not claim**

- That a constancia is a "certificado de energía renovable no convencional", an ERNC accreditation, an Art. 149 quáter certificate, a RENOVA attribute or certificate, an I-REC or REC, or that it supports quota compliance.
- That measurements are billing-grade, certified, calibrated, SEC-approved or metrologically traceable unless that instrument holds the document; or that QWATT is an SEC-authorised body or INN-accredited laboratory.
- That CEN, CNE, SEC or the Ministry recognise, validate or use QWATT. "Reconciled with CEN data" may be said only with the result attached.
- That hashing makes personal data anonymous, or that the platform "complies with Ley 21.719".
- That QWATT figures are the official generation of a PMGD; official values are those in CEN's balances.

**What needs an external party**

- **CEN:** API terms and key eligibility; whether RENOVA accepts third-party evidence; treatment of PMGD and net-billing energy; double-counting policy.
- **SEC-authorised certification bodies and laboratories:** approval of any device QWATT supplies; accuracy certificates.
- **INN-accredited calibration laboratory:** traceable calibration of reference instruments.
- **Distributors and site owners:** billing data and injection certificates under the customer's authorisation; licensed installers for TE4.
- **Chilean counsel:** lawful basis and controller or processor role; use of the word "certificado".

## 5. TO VERIFY

1. Do the LGSE and Ley 19.628 quotations from Git mirrors match the official consolidated texts? — BCN LeyChile (idNorma 258171, 141599).
2. Entry-into-force date set by Ley 21.855, and whether the Agency's council has been appointed — Diario Oficial of 23 November 2026; Senado.
3. Current AT-SMTE version, exact accuracy-class designation and time-synchronisation rule; any NTSyCS change after January 2026 — CNE.
4. Wording of NTCO PMGD 2026 arts. 7-15 and 7-16 — CNE, Resolución Exenta 69 of 2026.
5. CEN API licence, rate limits, redistribution rights, and whether the Medidas API is open to non-coordinados — CEN.
6. RENOVA 2025–2026 rules: eligibility of PMGD and net-billing energy, any verifier role, relation to I-REC — CEN.
7. How Art. 149 quáter certificates are issued and transferred in practice; status of the DS 57 revision — distributors, SEC, Ministerio de Energía.
8. Text and effective date of the 300 kW free-customer threshold — Ministerio de Energía.
9. Number, status and traceability provisions of the bill in 2.11 — Senado.
10. Meter certification protocol now applicable, authorised bodies and laboratories, periodic verification of meters in service — SEC.
11. Laboratories accredited for electrical energy calibration; whether any general legal-metrology statute covers electricity meters — INN, Ministerio de Economía.
12. Whether household generation interval data is personal data, the lawful basis, and how suppression applies to hash commitments on a public ledger — the Agency once constituted; counsel.
13. Content of Ley 21.833 relevant to metering or billing — BCN.
14. Market figures (net billing 466.7 vs 498.2 MW; PMGD capacity) — SEC and CEN reports.
15. Resolution number of the 2024 NTCSD and its SMMC data-access rules — CNE.
16. Definition of PMG; DS 88 publication date — DS 88 at BCN.
17. Whether CEN has procedures for the "certificación de la información" of Art. 72-2, and who may certify — CEN.
