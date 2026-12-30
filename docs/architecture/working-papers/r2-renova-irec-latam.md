# R2 — RENOVA, I-TRACK / I-REC(E), Latin American certificate systems, attribute ownership in Chile, Chilean GHG reporting

Research member: r2-renova-irec-latam · Research date: 2026-12-30 (UTC) · For: QWATT architecture and feasibility study

## 0. Method, access limits, evidence tags

- **[F]** fetched and read by me · **[S]** seen only in a search result (the search tool returns model-written summaries of indexed pages; wording and numbers can be wrong) · **[M]** model memory, not re-confirmed · **[I]** my inference · **[L]** local repository file read. IDs refer to the register in section 11.
- Network limits observed: `www.cmfchile.cl` PDFs were fetched and text-extracted. `www.bcn.cl/leychile` returned only its JavaScript loading shell to WebFetch and HTTP 401 to plain curl, so **no law text was read directly**. `www.trackingstandard.org` and `www.coordinador.cl` failed DNS resolution (outside the session allowlist).
- Consequence: everything about I-TRACK, SCX, Xpansiv/Evident, the Coordinador, the Ministries and BCN law texts is **[S]** and must be opened and read before the study relies on it. Only the CMF norms (F1-F5) and the local repository observations (L1-L5) are directly observed.
- Local evidence: the three CMF PDFs and their extracted text are in `study-workspace/findings/r2-evidence/` (`ncg461.txt` lines 1317-1325 and 1447-1466; `ncg519.txt` lines 153-185, 206-217, 277-297; `ncg572.txt` lines 24-29). All register URLs were checked mechanically against this session's search and fetch results (`r2-evidence/scripts/check_urls.py`).

## 1. Headline findings

1. **Chile has two parallel voluntary tracking systems for the same renewable MWh, and no link between them was found.** RENOVA (Coordinador Eléctrico Nacional, CEN) and I-REC(E) (issuer: SCX Santiago Climate Exchange). The I-TRACK country report for Chile (v2.0, March 2026) is reported to say generators are told to choose one or the other for the same generation [S44]. No technical interlock or mutual recognition was found. TO VERIFY.
2. **The I-REC(E) issuer for Chile today is SCX**, per the I-TRACK Foundation site ("The Santiago Climate Exchange (SCX) is the I-REC(E) Issuer in Chile") [S46][S47] and SCX's own site ("since 2018") [S63]. Registry operator: Evident, now branded Xpansiv ("Xpansiv I-REC Registry") [S57][S58].
3. **RENOVA is now referenced in an official instrument.** Ministry of Energy Resolución Exenta 61 (signed 17 Sep 2026, Diario Oficial 29 Sep 2026) sets the method for the SEN operational and **residual** emission factors; the residual factor excludes renewable generation traced in RENOVA [S16][S17]. Nothing found on how I-REC-claimed generation is treated. TO VERIFY.
4. **No Chilean statute was found that defines ownership of voluntary renewable attributes.** Statute covers only compliance accounting: the ERNC quota (LGSE art. 150 bis) and a distributor-issued certificate of net-billing ERNC injections usable for that quota (art. 149 quáter) [S19][S21]. Voluntary attributes are contractual [S3][I].
5. **CMF postponed mandatory IFRS S1/S2 reporting by one year.** NCG 572 (27 Jul 2026) moves the NCG 519 deferred section to annual reports for financial year 2027 [F3].
6. **I-TRACK's default position is that creating another tradable instrument on top of I-REC(E) (e.g. by tokenisation) is forbidden unless agreed**, and it is "critical towards unproven benefits such as the prevention of double counting" from decentralised databases (platform report template) [S80]. A Chilean platform, Cero Trade, was accredited as Platform Operator on 31 Jul 2025 [S59].
7. **QWATT already disclaims being a REC, credit or environmental attribute** [L1][L2][L3]. That position is consistent with everything found here and should be kept.

## 2. RENOVA (Registro Nacional de Energías Renovables) — task (a)

**Fixed block**
- **Purpose:** registry of the voluntary market of renewable energy attributes in the Sistema Eléctrico Nacional (SEN); stated aim is to avoid double counting, double sale and double proclamation, and let suppliers and end customers verify contractual renewable supply commitments [S1][S2].
- **Geographic applicability:** Chile, SEN only; the I-TRACK report notes it does not include the Sistemas Medianos [S44].
- **Current status and version (date):** operating (CEN presentation of 4 Mar 2026 [S5]). Trial ("marcha blanca") commitments announced January 2021 [S6]; press dated 21 April 2021 reports the official launch [S7]; one 2024 press item says the tool "was created in 2019" (conflict, TO VERIFY). 2025 balance: 23,033 GWh traced (2024: 21,835 GWh), 376 participants (2024: 248), mining 83.4% [S8]. A "Plataforma Renova 3.0" line appears in CEN's 2024 budget [S10]; current software version TO VERIFY.
- **Mandatory or voluntary:** voluntary, and reported as free of charge for users (2021 statement) [S7]. A 2021 bill (Boletín 14755-08) would oblige the CEN to keep traceability systems [S22][S23]; last status found is second constitutional stage in the Senate, 2023-2024 [S]. Not enacted as far as found.
- **Applies to QWATT directly?** No. Participants are generators that inject renewable energy into the SEN and customers holding a renewable supply contract with a generator (free customers at transmission and distribution level) [S1][S3]. QWATT is neither.
- **Requires an accredited/authorized organization?** The CEN is the sole operator; there is no third-party issuer role. Users are the generator and the customer; the counterparty must accept each declared contract [S2].
- **Creates market-recognized environmental attributes?** Domestically yes: it creates "Atributos de Energía Renovable" (AER = conventional AERC + non-conventional AERNC; 1 attribute = 1 MWh; non-renewable AENR also exist) held in wallet-style accounts and transferred from generator to consumer [S2][S3][S4]. The CEN issues a certificate that energy consumed by a customer comes from renewable sources, plus "certificados de cumplimiento", reports and emission factors [S2]. Recognised by HuellaChile [S32], by the MMA sustainable-procurement supplier criteria (RENOVA 100 points, I-REC 50) [S13], and by Res. Ex. 61/2026 [S16]. **It is not an I-REC(E) and no I-TRACK recognition of RENOVA was found.** RE100/CDP treatment: not found, TO VERIFY.
- **Technical requirements QWATT should implement:** none imposed. For compatibility [I]: hourly energy per device in MWh/kWh aligned to the settlement hour, the plant identifier used in CEN records when the device is a coordinated plant, and a field recording whether the device's generation is committed in RENOVA.
- **Enacted vs proposed:** enacted = administrative reference in Res. Ex. 61/2026 [S16]. Operating rules = CEN documents (Términos de Uso; user guide B43-DIN-GUA10 of 18 May 2023) [S2][S3], not law. Proposed = Boletín 14755-08 [S22]; role as base of a hydrogen certification system under the Plan de Acción de Hidrógeno Verde 2023-2030 (diagnosis milestone 2025, platform 2026-2030) [S9][S16][S18].

**Further detail**
- **Technology:** described as blockchain, developed and owned by the CEN [S1][S2]. No protocol or vendor named in any source found. TO VERIFY.
- **Data sources:** monthly injection and withdrawal balances, the annual ERNC balance, Infotécnica and REUC data; users add contract/transfer declarations; no financial contract data is requested [S2][S3][S4].
- **Ownership rule in the terms of use:** attributes belong to a company with generation facilities connected to the SEN or one holding a contract with a generator; disputes over ownership or transfer are stated to be outside the CEN's role [S3].
- **PMGD / distributed generation:** no source found. [I] PMGD (up to 9 MW [M1]) are settled in the CEN balances and could be in scope; net-billing systems (up to 300 kW [S]) are not, and probably are out of scope. TO VERIFY.
- **Hourly traceability:** attributes are created from hourly injections ("atributos renovables horarios") [S2]; contract accreditation and balances are annual [S1]. No hourly matching certificate found.
- **Public API:** none found for RENOVA; access is by login at renova.coordinador.cl [S2][S14]. Separately the CEN publishes an "API Pública del SIP" (API key, data with at least one day lag) [S11].

## 3. Statutory ERNC quota and net-billing injection certificate — tasks (c), (d)

- **Purpose:** oblige electricity companies withdrawing energy to accredit a share of non-conventional renewable (ERNC) injections; let net-billing customers' ERNC injections count.
- **Geographic applicability:** Chile (systems above the capacity threshold in the statute; the wording may have changed with Ley 21.804 of 13 Feb 2026 on Sistemas Medianos [S24], TO VERIFY).
- **Current status and version:** LGSE (DFL 4) art. 150 bis as amended by Ley 20.257 and Ley 20.698: 20% by 2025; deficit charge 0.4 UTM/MWh; surpluses transferable by agreement with a copy to the Coordinador, which keeps a single public registry [S21][S44]. Art. 149 quáter (Ley 20.571, amended by Ley 21.118 and later laws): the distributor issues, yearly or on request, a certificate of the customer's ERNC injections; it is "título suficiente" to accredit injections for art. 150 bis; the customer may agree to transfer them directly, via the distributor or a third party [S19][S20]. Current consolidated wording not read. TO VERIFY.
- **Mandatory or voluntary:** mandatory for obligated companies; optional for the net-billing customer.
- **Applies to QWATT directly?** No.
- **Accredited/authorized organization?** The Coordinador (registry) and the distribution concessionaire (certificate).
- **Creates market-recognized attributes?** Compliance-only attributes. The I-TRACK report states they exist exclusively for supplier quota compliance and must stay separate from voluntary consumer claims [S44].
- **Technical requirements for QWATT:** [I] record, per site and period, whether net-billing injections were certified and transferred for quota compliance, so a QWATT record is not used to support a second claim.
- **Enacted vs proposed:** enacted. Proposed increase to 40% ERNC by 2030 in Boletín 14755-08 [S22], not enacted as far as found.

## 4. Official SEN emission factors (Res. Ex. 61/2026, Ministerio de Energía)

- **Purpose:** method for the operational emission factor and the residual emission factor of the SEN, and the operational factor of the medium systems [S16][S17].
- **Geography:** Chile. **Status:** signed 17 Sep 2026, published 29 Sep 2026 (Diario Oficial No. 44.561, CVE 2875848) [S16][S17]. Annual operational factor published in February; residual factor in September of the following year [S16].
- **Mandatory or voluntary:** binds the Ministry's calculation; use by reporters is via programmes such as HuellaChile [S34].
- **Applies to QWATT directly?** No. **Accredited organization?** No (Ministry calculates; CEN supplies RENOVA-traced generation).
- **Creates attributes?** No; it defines the residual factor by excluding RENOVA-traced renewable generation [S16].
- **Technical requirements for QWATT:** [I] if QWATT ever displays CO2 figures, use the official factor, name which one (operational vs residual) and the year, and never present a result as an offset.
- **Enacted vs proposed:** enacted. Values are inconsistent across secondary sources (press: residual 0.3040 and average 0.2232 tCO2e/MWh for 2025 [S8]; a third-party GitHub note reads 0.247 for 2025 from Energía Abierta [F6]). TO VERIFY.

## 5. I-TRACK Foundation and I-REC(E) — task (b)

**Fixed block**
- **Purpose:** international standard-setter for attribute tracking; accredits Product Codes, Issuers, Registry Operators and Platform Operators. I-REC(E) is the electricity certificate (1 MWh) [S47][S49].
- **Geographic applicability:** countries approved for issuance; the site states 75 countries and 28 active accredited issuers [S].
- **Current status and version (date):** "International Tracking Standard Foundation" / "I-TRACK Foundation" are trade names of Stichting I-REC (Netherlands); rename announced 7 Dec 2023, effective December 2023 [S49]. International Attribute Tracking Standard v1.1, revision date 1 April 2025 [S50]. I-REC Code for Electricity v1.13, release date 12 June 2025 [S51] (whether a later version exists: TO VERIFY). Fee memo 2026 v2.4; a 2027 memo v1.3 exists [S53][S54].
- **Mandatory or voluntary:** voluntary everywhere in scope here.
- **Applies to QWATT directly?** No. It would apply only if QWATT sought accreditation (for example as Platform Operator) or acted as Registrant for device owners.
- **Requires an accredited/authorized organization?** Yes. Issuer per country, Registry Operator, and accredited Platform Operators for third-party interfaces [S48].
- **Creates market-recognized environmental attributes?** Yes. Accepted by HuellaChile [S32]; sources also cite RE100/CDP/GHG Protocol use [S].
- **Technical requirements QWATT should implement:** none imposed. To be usable as supporting evidence by a Registrant, see the evidence fields in section 9, item 2 [I].
- **Enacted vs proposed:** private standard in force. Chile approved for I-TRACK(G) (gas) issuance on 30 Nov 2026 with SCX as issuer [S46], outside electricity.

**Chile specifics**
- **Issuer:** SCX Santiago Climate Exchange [S44][S46][S47][S63]. **Registry:** Evident ("an Xpansiv company"); Xpansiv reports completing the brand transition on 29 Jul 2026 after acquiring Evident in 2025; governance by I-TRACK stated unchanged [S57].
- **Country report (v2.0, March 2026, signed by SCX 30 Mar 2026):** I-REC operates voluntarily; no specific regulation limits issuance; no country-specific exclusions by technology, product or participant; compliance (ERNC) attributes kept separate; choice between I-REC(E) and RENOVA for the same generation [S44][S45].
- **Scale:** Chile is in the top five countries by redemptions and above 10 million certificates redeemed from 1 Jan to 1 Dec 2026 [S55]. Press attributing SCX: 298 registered plants and more than 83,000 GWh issued cumulatively to December 2025 [S64]. PMGD plants do appear as I-REC devices (PMGD Lo Boza; PMGD Altos de Til Til) [S65].
- **Device registration (SCX FAQ):** signed contract with SCX; Annex B, plant registration form, commissioning letter, project photos, single-line diagram; signed Annex D when the registrant is not the owner; response within 15 business days; registration valid 5 years [S62]. Code v1.11 minimum evidence: unedited photos, sample metering evidence, single-line diagram; one facility with one issuer at a time [S52].
- **Issuance:** Annex C, issue form and production evidence; for an on-site plant serving mainly one client, sales invoices and the client contract [S62]. **Production Auditor** = entity independent of the Registrant that verifies the measured volume in an Issue Request; in some cases the settlement system operator is deemed the Production Auditor [S51][S52]. Who acts as Production Auditor in Chile: TO VERIFY.
- **Small devices:** a Production Group may not exceed 5 MW in total nor 50 facilities [S51]. SCX practice for rooftop-scale groups: TO VERIFY.
- **Fees:** Registrant registration free [S]. SCX "current rates 2024": device registration EUR 300 (< 1 MW), EUR 500 (1 to < 3 MW), EUR 1,000 (≥ 3 MW); issuance EUR 0.025/MWh, EUR 0.035/MWh for self-consumption [S62]. The 2026 fee memo v2.2 is reported with EUR 100 for < 1 MW (conflict with SCX's EUR 300) [S79]. Participant fees (EUR 500 opening, EUR 2,000 per year, EUR 0.06/MWh redemption) come from a secondary source, not from the memo [S]. TO VERIFY against [S53].
- **Attribute rules:** an I-REC is a single immutable statement; SCX states it cannot be issued without including any emission reductions, carbon offsets or similar instruments available to the registrant or owner (exact wording TO VERIFY) [S62]. Residual mix: I-TRACK publishes a dashboard per country [S66]; Chile values not retrieved.
- **Platform operators and tokenisation:** Cero Trade (Chile) accredited 31 Jul 2025 [S59]; its I-TRACK platform report describes blockchain as an audit trail, not custody or value transfer [S60], while its developer-forum post is titled "a tokenized IREC marketplace for LATAM" (conflict) [S61]. I-TRACK platform reports carry template wording that creating another tradable instrument (by tokenisation, for example) is, by default, forbidden unless agreed with the Foundation; the search summary quotes it from the Finbird report [S80].

**Issuers in Latin America (all [S]; verify each on the I-TRACK issuers page)**

| Country | I-REC(E) Issuer | Note |
|---|---|---|
| Chile | SCX Santiago Climate Exchange | since 2018 [S63] |
| Brazil | Instituto Totum | also named Registry Operator and issuer for Brazil in the Q3 2026 newsletter; scope (I-REC(E) vs I-TRACK(G)) TO VERIFY [S56] |
| Mexico | Normex | approved Feb 2022, replaced GCC [S67] |
| Colombia | ECSIM | [S47] |
| Peru | AENOR (AENOR Perú S.A.C.) | sole issuer; country report v2.0, 13 Feb 2026 [S69] |
| Argentina | IRAM | [S70] |
| Ecuador | AENOR Ecuador | [S47] |
| Dominican Republic | AENOR Dominicana | replaced GCC [S68] |
| Guatemala, Honduras, Nicaragua, Panama, Uruguay | GCC (default issuer) | reported in one search summary only; TO VERIFY [S47] |

## 6. Other certificate systems — task (c)

**Green-e Renewable Energy Standard for Chile (Center for Resource Solutions)**
- Purpose: certification of renewable energy products sold to customers. Geography: Chile. Status: v1.0, 5 Aug 2019; current version TO VERIFY [S71]. Voluntary. Applies to QWATT directly: no. Accredited organization: CRS certifies; generators must be registered in an approved tracking system (I-REC or RENOVA cited) [S71]. Creates attributes: no, it certifies products built on tracked attributes; accepted by HuellaChile [S32]. QWATT requirements: none. Enacted vs proposed: private standard in force.

**Pulse (Transelec)**
- Purpose: private platform to measure, trace and certify renewable origin using IoT meters and blockchain. Geography: Chile. Status: launched early 2021; current status TO VERIFY [S72]. Voluntary. Applies to QWATT directly: no (closest functional analogue found [I]). Accredited organization: none found. Creates attributes: contracts registered in Pulse are accepted by HuellaChile [S32]. QWATT requirements: none. Enacted vs proposed: private service.

**TIGR (APX / Xpansiv)**
- Purpose: registry for renewable certificates outside North America. Geography: mainly Asia and Central America (Guatemala listed in a 2023 guide) [S73]. No Chile or Colombia activity found. Voluntary. Applies to QWATT: no. Accredited organization: the registry operator; verification roles TO VERIFY. Creates attributes: yes where used. QWATT requirements: none. Enacted vs proposed: private.

**Other Latin American systems (all [S])**

None of these applies to QWATT directly, and none imposes a technical requirement on QWATT.

| System | Purpose | Geography | Status (date) | Mandatory / voluntary | Authorized organization | Recognized attributes? | Enacted vs proposed |
|---|---|---|---|---|---|---|---|
| Certificados de Energías Limpias (CEL) | clean-energy consumption obligation | Mexico | requirement 13.9% for 2025 and 2026 (DOF 17 Aug 2026); issued by CNE under the Ley del Sector Eléctrico [S74] | mandatory | CNE | yes, compliance | enacted; 2027-2029 requirements pending |
| I-REC(E) + REC Brazil label; CCEE certification platform ("CCEE Origem") | voluntary consumption claims | Brazil | Instituto Totum issuer; CCEE platform launched Oct 2024 [S75]; ANP accepts I-REC as evidence in RenovaBio (Jul 2026) [S81] | voluntary (no mandating law found) | Instituto Totum; CCEE | yes | in force |
| I-REC(E); XM EcoGox | voluntary claims | Colombia | ECSIM issuer; EcoGox launched Dec 2020 by XM, blockchain-based; current status TO VERIFY [S76] | voluntary; no CREG rule found | ECSIM; XM | yes (I-REC) | in force |
| I-REC(E) | voluntary claims | Peru | AENOR; no specific regulation enables or restricts [S69] | voluntary | AENOR | yes | in force |
| Ley 27.191 renewable consumption targets; I-REC(E) | consumption target for large users; voluntary claims | Argentina | 20% target to 31 Dec 2025; extension status TO VERIFY; IRAM issuer [S70][S78] | target mandatory (not certificate-based as far as found); I-REC voluntary | IRAM (I-REC); authority for the target TO VERIFY | I-REC yes | extension proposed, status unknown |
| Sistema de Certificación de Energía Renovable (SCER) | national renewable certificates | Uruguay | Decreto 259/021; MIEM administers; UTE platform on Energy Web Chain; operating since 2022 [S77] | TO VERIFY | MIEM (DNE) | national | enacted |

## 7. Environmental attribute ownership in Chile — task (d)

- **Statute:** none found that defines ownership of voluntary environmental attributes (negative search result, not proof of absence). Statute covers compliance only (section 3). The Chamber report in the history of Ley 20.571 described the distributor certificate as sufficient title for the "atributo de generación ERNC" [S19].
- **Administrative text:** Res. Ex. 61/2026 defines RENOVA as the system where attributes and certificates are created, transferred and validated [S16]. RENOVA's terms of use put ownership with the generator or its contract counterparty and leave disputes to the parties [S3].
- **PPAs:** [I] ownership is therefore contractual. Suppliers market "certified renewable" supply backed by a RENOVA transfer or by I-REC delivery (Colbún, Copec EMOAC, Statkraft pages) [S15][S]. The 2018-2020 Mesa de Certificados recommended that certificates recognise attributes independently of the energy purchase contract in force [S12]. No Chilean legal commentary on attribute clauses was retrieved. TO VERIFY with energy counsel.
- **Net billing and self-consumption:** I-REC issuance for self-consumption exists (SCX fee line) [S62]. When the registrant is not the device owner SCX requires the owner's signed annex [S62]. Net-billing injections have their own statutory compliance route (art. 149 quáter); [I] the same MWh should not support both a quota transfer and a voluntary claim. For third-party-owned systems (ESCO, leasing) the contract decides; QWATT already says ownership is a contract question [L2].

## 8. Chilean GHG reporting frameworks — task (e)

**HuellaChile (Ministerio del Medio Ambiente)**
- Purpose: voluntary programme to quantify, report and manage organisational GHG emissions; seals for quantification, reduction, neutralisation, excellence [S32][S36]. Geography: Chile. Status: operating; 2026 recognition cycle covers applications from 1 Sep 2025 to 31 Jul 2026 [S]. Voluntary. Applies to QWATT directly: no. Accredited organization: independent third-party verifiers for quantification, reduction and excellence seals [S36]. Creates attributes: no. Scope 2 is reported by location method and market method; the market method is informative in the inventory and used for the neutralisation seal; accepted instruments are I-REC and Green-e certificates and contracts registered in RENOVA or Pulse; the programme recommends RENOVA's residual factor; certificates do not count as reduction actions [S32][S33][S34]. QWATT requirement [I]: a QWATT record is not on the accepted list; it can only be supporting metering evidence for a verifier. Enacted vs proposed: Ley 21.455 art. 30 creates a voluntary certification system for GHG and water use; a decree approving its regulation exists as an MMA file dated March 2025; publication in the Diario Oficial TO VERIFY [S25][S26].

**RETC and Ley 21.455 art. 41**
- Purpose: pollutant release and transfer register with a single reporting window. Geography: Chile. Status: DS 1/2013 MMA in force; art. 41 of Ley 21.455 requires establishments obliged to declare through the Ventanilla Única to report GHG and short-lived climate forcers annually, with scope set by regulation; update approved by the Council of Ministers in August 2025; a third party found no publication as of 13 Oct 2026 [S25][S28][S29]. Mandatory for obligated establishments. Applies to QWATT: no. Accredited organization: none for reporting. Creates attributes: no. QWATT requirement: none. Enacted vs proposed: obligation enacted in statute; implementing regulation pending (TO VERIFY). Related: Res. Ex. 5,235 (Diario Oficial 30 Sep 2026) lists facilities with ≥ 50 t/yr PM or ≥ 12,500 t/yr CO2 for the emissions reporting regime [S30].

**Ley Marco de Cambio Climático 21.455**
- Purpose: climate framework; GHG neutrality by 2050 at the latest. Geography: Chile. Status: promulgated 30 May 2022, published 13 Jun 2022; last amended by Ley 21.755 (11 Jul 2025) [S25]. Mandatory framework. Applies to QWATT: no. Accredited organization: art. 15 foresees certificates of reduction or absorption from projects that are additional, measurable, verifiable and permanent, cancelled on use, with a public registry [S25][S27]. Creates attributes: carbon certificates for compliance with art. 14 emission norms, not energy attributes. QWATT requirement: none. Enacted vs proposed: law enacted; art. 15 regulation seen only as a draft "for signature"; HFC emission norm procedure opened (Res. Ex. 9634, published 17 Jan 2026); energy-sector ETS pilot reported for early 2027 [S27][S31][S42]. All three are proposed or in preparation.

**Impuesto verde and Sistema de Compensación de Emisiones (SCE)**
- Purpose: tax on stationary-source emissions with an offset option. Geography: Chile. Status: Ley 20.780 art. 8, amended by Ley 20.899 and Ley 21.210; USD 5/tCO2; thresholds 25,000 t/yr CO2 or 100 t/yr PM [S40][S43]; offsets under DS 4/2023 MMA; six recognised external certification programmes by July 2026 (CDM, VCS, Gold Standard partially recognised in 2023; Climate Action Reserve the sixth) [S38][S39]. Mandatory for taxed establishments. Applies to QWATT: no. Accredited organization: recognised certification programmes and their verifiers. Creates attributes: carbon offset certificates, not energy attributes. QWATT requirement: none; metered renewable generation is not an offset. Enacted vs proposed: enacted; review of DS 4/2023 opened by Res. Ex. 07244/2026 (Diario Oficial 18 Dec 2026), submissions until 21 Jan 2027 (consultation) [S37]. Whether Ley 21.850 (Diario Oficial 17 Oct 2026) changed the tax: no evidence found, TO VERIFY [S41].

**CMF integrated annual report (NCG 461, NCG 519, NCG 572) — directly read**
- Purpose: content of the annual report of securities issuers, including sustainability. Geography: Chile, CMF-supervised issuers. Status: NCG 461 (12 Nov 2021) introduced SASB industry indicators (its section 8.2), phased in from 31 Dec 2022 (open corporations above UF 20 million in total consolidated assets), 31 Dec 2023 (above UF 1 million) and 31 Dec 2024 (other issuers) [F1]. NCG 519 (28 Oct 2024) moved that last group to 31 Dec 2025; created section "9. Sostenibilidad" (9.1 SASB metrics; 9.2 a statement of whether a third party verified the sustainability information, which information and under which standard); exempted entities whose average consolidated assets over the two prior years do not exceed UF 1 million from section 9, among others; and added, with deferred effect, "9.1 Estándares NIIF" (report under NIIF S1 and NIIF S2) [F2]. NCG 572 (27 Jul 2026) moved that deferred entry into force from 31 Dec 2026 to 31 Dec 2027, i.e. reports for year 2027; voluntary earlier application remains [F2][F3][F4][F5]. Mandatory for covered issuers. Applies to QWATT: no (not a securities issuer). Accredited organization: none mandated; verification is disclosed, not required [F2]. Creates attributes: no. QWATT requirement [I]: reporters will need auditable electricity data for climate disclosures; a QWATT record could be supporting data only. Enacted vs proposed: all three enacted.

## 9. Implications for QWATT

**Implement**
1. A per-device, per-period **claim status** field: none / I-REC registered (issuer, device ID) / RENOVA / Green-e / Pulse / art. 149 quáter certificate transferred / carbon project. Show it in every statement and refuse silent defaults [I].
2. An **evidence package** aligned with what SCX asks of Registrants: device identity, capacity, technology, commissioning letter, photos, single-line diagram, sample metering evidence, owner vs operator, self-consumption vs injection split [S52][S62].
3. Keep interval data (QWATT emits 5-minute records [L5]) and export **hourly and monthly aggregates**, since RENOVA creates attributes from hourly injections [S2].
4. Vocabulary: QWATT's "retirement" of units counted as 1 MWh [L3] mirrors REC redemption language. Keep the existing no-transfer, no-price, no-attribute rules and consider a different verb to avoid confusion with I-REC redemption [I].
5. If emissions are ever shown: official Ministry factor, method named, no offset language (section 4).

**Must not claim**
- That a QWATT record is, replaces or is equivalent to an I-REC(E), a RENOVA attribute or certificate, a Green-e product, a CEL, an ERNC quota certificate or a carbon credit.
- That it supports a zero-emission Scope 2 market-based figure, a HuellaChile seal, RE100/CDP claims, green-tax offsets or CMF compliance.
- Any affiliation with I-TRACK, SCX, Xpansiv/Evident, the Coordinador or the Ministries.
- That an on-chain record prevents double counting across registries; I-TRACK treats that benefit as unproven [S80].
- Tokenising or mirroring I-REC(E)s without I-TRACK agreement [S80].

**Needs an external party**
- I-REC(E): a Registrant contract with SCX, a Production Auditor, a Participant account in the Xpansiv I-REC Registry to redeem; Platform Operator accreditation from I-TRACK for any registry interface.
- RENOVA: only the CEN, with the generator and customer as users.
- Quota certificate: the distribution company (art. 149 quáter).
- HuellaChile and CMF contexts: an independent verifier or assurance provider.
- Attribute ownership in PPA, ESCO and net-billing contracts: Chilean energy counsel.

## 10. TO VERIFY

1. Open and read the I-TRACK Chile Country Assessment Report v2.0 (ownership of attributes, RENOVA exclusivity mechanism, self-consumption and small-device rules). Who: I-TRACK Foundation site; SCX (irec.chile@scx.cl is the address reported on SCX's site [S]).
2. Confirm SCX as current issuer and the 2026/2027 SCX fee rows directly on the I-TRACK issuers page and fee memos. Who: I-TRACK; SCX.
3. Current version of the I-REC Code for Electricity and of the International Attribute Tracking Standard. Who: I-TRACK documents page.
4. Who acts as Production Auditor in Chile and whether CEN settlement data is used. Who: SCX.
5. Whether net-billing rooftop systems can be registered individually or as a Production Group in Chile, and at what cost. Who: SCX.
6. RENOVA: exact launch date; blockchain protocol; whether PMGD and regulated or net-billing customers can participate; whether any public query or API exists; current terms of use version. Who: renova@coordinador.cl [S].
7. Whether Res. Ex. 61/2026 deducts I-REC-claimed generation from the residual factor, and the published 2024 and 2025 factor values. Who: Ministerio de Energía; Diario Oficial CVE 2875848.
8. Current consolidated text of LGSE arts. 149 quáter and 150 bis after Ley 21.505 and Ley 21.804. Who: BCN LeyChile.
9. Status of Boletín 14755-08 in the Senate. Who: senado.cl.
10. Whether RE100 and CDP accept RENOVA-based claims. Who: RE100 technical criteria; CDP.
11. Publication status of the art. 30 voluntary certification regulation, the art. 15 offset regulation and the RETC regulation update. Who: Diario Oficial; MMA.
12. Whether Ley 21.850 modified the green tax; current list of the six recognised certification programmes. Who: BCN; MMA SCE portal.
13. Cero Trade's actual custody and tokenisation model. Who: I-TRACK platform report; Cero Trade.
14. LatAm rows: GCC default-issuer countries; Brazil registry operator scope; Uruguay SCER voluntary status; Argentina Ley 27.191 extension; Colombia EcoGox current status. Who: I-TRACK; national regulators.
15. Chilean legal analysis of attribute clauses in PPAs. Who: Chilean energy counsel.

## 11. Source register

Date verified for every row: 2026-12-30. "TO VERIFY" in the date column means the date was not established. FETCHED = opened and read in this session (F4 and F5 through the site's own redirect). SNIPPET = seen only in search results. Every URL below appeared in a search result or fetch of this session; none was reconstructed.

| ID | Title | Publisher | URL | Publication/version date | Date verified | Retrieval status |
|---|---|---|---|---|---|---|
| F1 | Norma de Carácter General N°461 | CMF Chile | https://www.cmfchile.cl/normativa/ncg_461_2021.pdf | 2021-11-12 | 2026-12-30 | FETCHED |
| F2 | Norma de Carácter General N°519 | CMF Chile | https://www.cmfchile.cl/normativa/ncg_519_2024.pdf | 2024-10-28 | 2026-12-30 | FETCHED |
| F3 | Norma de Carácter General N°572 | CMF Chile | https://www.cmfchile.cl/normativa/ncg_572_2026.pdf | 2026-07-27 | 2026-12-30 | FETCHED |
| F4 | CMF amplía plazo para que empresas reporten conforme a NIIF S1 y NIIF S2 | CMF Chile | https://www.cmfchile.cl/portal/prensa/625/w4-article-112141.html | 2026-07-27 | 2026-12-30 | FETCHED |
| F5 | Sostenibilidad (institutional page) | CMF Chile | https://www.cmfchile.cl/portal/principal/623/w4-propertyvalue-50301.html | TO VERIFY | 2026-12-30 | FETCHED |
| F6 | Pull request #89, "Chile: factor de emisión del SEN 2025" (third-party, secondary) | GitHub user repository | https://github.com/CarlosSalasMacias/CIRCULA/pull/89 | 2026-12-09 | 2026-12-30 | FETCHED |
| L1 | QWATT disclaimer (README.md line 15) | QWATT (local file) | QWATT:README.md | TO VERIFY | 2026-12-30 | FETCHED |
| L2 | "Lo que una constancia no prueba" (verificacion.html lines 351-355) | QWATT (local file) | QWATT:verificacion.html | TO VERIFY | 2026-12-30 | FETCHED |
| L3 | Token policy rules 1-4 (lines 28-31) | QWATT (local file) | soroban:docs/TOKEN-POLICY.md | TO VERIFY | 2026-12-30 | FETCHED |
| L4 | Mining rig README, netbilling note (lines 65-67) | QWATT (local file) | QWATT:mining-rig/README.md | TO VERIFY | 2026-12-30 | FETCHED |
| L5 | README, 5-minute interval record (line 36) | QWATT (local file) | QWATT:README.md | TO VERIFY | 2026-12-30 | FETCHED |
| S1 | RENOVA - Registro Nacional de Energías Renovables | Coordinador Eléctrico Nacional | https://www.coordinador.cl/renova/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S2 | Guía del usuario RENOVA (B43-DIN-GUA10) | Coordinador Eléctrico Nacional | https://www.coordinador.cl/wp-content/uploads/2024/03/B43-DIN-GUA10-Guia-del-usuario-RENOVA-2023-05-18.pdf | 2023-05-18 | 2026-12-30 | SNIPPET |
| S3 | Términos de Uso RENOVA | Coordinador Eléctrico Nacional | https://www.coordinador.cl/wp-content/uploads/2024/02/TDU-2022-RENOVA.pdf | TO VERIFY (file name 2022; snippet says 2021 version) | 2026-12-30 | SNIPPET |
| S4 | Trazabilidad de energías renovables en el mercado eléctrico | Coordinador Eléctrico Nacional | https://www.coordinador.cl/wp-content/uploads/2022/12/Trazabibilidad-de-energia-renovables.pdf | 2022 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S5 | Transición energética y el rol de RENOVA (presentation) | Coordinador Eléctrico Nacional | https://www.coordinador.cl/wp-content/uploads/2026/03/2026-03-04-TRANSICION-ENERGETICA-Y-TRAZABILIDAD-DE-LA-ENERGIA-RENOVABLE.pdf | 2026-03-04 | 2026-12-30 | SNIPPET |
| S6 | Compromiso para iniciar marcha blanca de Registro Nacional de Energías Renovables | Coordinador Eléctrico Nacional | https://www.coordinador.cl/novedades/coordinador-electrico-nacional-generadoras-y-mineras-asumen-compromiso-para-iniciar-marcha-blanca-de-registro-nacional-de-energias-renovables/ | 2021-01 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S7 | Coordinador Eléctrico Nacional lanza plataforma RENOVA | Portal Minero | https://www.portalminero.com/coordinador-electrico-nacional-lanza-plataforma-renova-primer-registro-nacional-de-energias-renovables-en-chile | 2021-04-21 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S8 | RENOVA: energía renovable certificada alcanza 23.033 GWh y minería concentra el 83,4% | Electrominería | https://electromineria.cl/plataforma-renova-energia-renovable-certificada-23033-gwh-mineria-2025/ | 2026 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S9 | Plataforma Renova permitirá certificar producción de hidrógeno verde | Coordinador Eléctrico Nacional | https://www.coordinador.cl/novedades/plataforma-renova-del-coordinador-electrico-nacional-permitira-certificar-produccion-de-hidrogeno-verde/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S10 | Presupuesto anual 2024 y plan quinquenal | Coordinador Eléctrico Nacional | https://www.coordinador.cl/wp-content/uploads/2024/02/Informe-Presupuesto-2024-y-PLan-Quinquenal.pdf | 2024 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S11 | API Pública del SIP | Coordinador Eléctrico Nacional | https://www.coordinador.cl/desarrollo/documentos/sistema-de-informacion-publica/api-publica-del-sip/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S12 | Certificados de energía renovable: resumen cierre Mesa de Certificados | EnergyLab (for Ministerio de Energía and GIZ) | https://energylab.cl/images/estudios/Resumen-Cierre-Mesa-de-Certificados_final.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S13 | Criterios Proveedores (compras públicas sustentables) | Ministerio del Medio Ambiente | https://ccps.mma.gob.cl/criterios-proveedores/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S14 | RENOVA platform landing page | Coordinador Eléctrico Nacional | https://renova.coordinador.cl/en | TO VERIFY | 2026-12-30 | SNIPPET |
| S15 | Copec EMOAC y el Coordinador reconocen a cerca de 40 empresas | Portal Innova | https://portalinnova.cl/copec-emoac-y-el-coordinador-electrico-nacional-reconocen-a-cerca-de-40-empresas-por-su-consumo-de-energia-limpia/ | 2026-10 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S16 | Resolución 61 Exenta, Ministerio de Energía (emission factor methodology) | BCN LeyChile | https://www.bcn.cl/leychile/navegar?idNorma=1228635 | signed 2026-09-17; published 2026-09-29 | 2026-12-30 | SNIPPET |
| S17 | Diario Oficial publication CVE 2875848 | Diario Oficial | https://www.diariooficial.interior.gob.cl/publicaciones/2026/09/29/44561/01/2875848.pdf | 2026-09-29 | 2026-12-30 | SNIPPET |
| S18 | Decreto 76, Ministerio de Energía (Plan de Acción de Hidrógeno Verde 2023-2030) | BCN LeyChile | https://www.bcn.cl/leychile/Navegar?idNorma=1224869&idVersion=2026-06-09 | published 2026-06-09 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S19 | Ley 20.571 (net billing) | BCN LeyChile | https://www.bcn.cl/leychile/navegar?idNorma=1038211 | TO VERIFY | 2026-12-30 | SNIPPET |
| S20 | DFL 4 Ley General de Servicios Eléctricos (consolidated) | BCN LeyChile | https://www.bcn.cl/leychile/navegar?idNorma=258171 | TO VERIFY | 2026-12-30 | SNIPPET |
| S21 | LGSE art. 150 bis (unofficial reproduction) | leyes-cl.com | https://leyes-cl.com/ley_general_de_servicios_electricos_en_materia_de_energia_electrica/150_bis.htm | TO VERIFY | 2026-12-30 | SNIPPET |
| S22 | Tramitación Boletín 14755-08 | Cámara de Diputadas y Diputados | https://www.camara.cl/legislacion/ProyectosDeLey/tramitacion.aspx?prmID=15246&prmBOLETIN=14755-08 | bill entered 2021-12-15 | 2026-12-30 | SNIPPET |
| S23 | Mensaje presidencial, Boletín 14755-08 | Diario Constitucional (copy) | https://www.diarioconstitucional.cl/documentos/cl-uploads/wp-content/uploads/2022/10/14755-08-boletin-energias-U8yC4wB9dCUw9rZT7shJco057tfFq7.pdf | 2021 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S24 | Ley 21.804, perfecciona los sistemas medianos | vLex Chile | https://vlex.cl/vid/ley-num-21804-publicada-1105696524 | 2026-02-13 | 2026-12-30 | SNIPPET |
| S25 | Ley 21.455 Ley Marco de Cambio Climático | BCN LeyChile | https://www.bcn.cl/leychile/navegar?idNorma=1177286 | published 2022-06-13 | 2026-12-30 | SNIPPET |
| S26 | Decreto que aprueba reglamento art. 30 Ley 21.455 (file) | Ministerio del Medio Ambiente | https://mma.gob.cl/wp-content/uploads/2025/03/DS-aprueba-Reglamento-Art.-30-Ley-21455.pdf | 2025-03 (file path; TO VERIFY) | 2026-12-30 | SNIPPET |
| S27 | Decreto reglamento art. 15 Ley 21.455, para firma | Ministerio del Medio Ambiente | https://mma.gob.cl/wp-content/uploads/2025/04/DS-aprueba-Reglamento-Art.-15-Ley-21455-para-firma-SEGPRES.pdf | 2025-04 (file path; TO VERIFY) | 2026-12-30 | SNIPPET |
| S28 | Decreto reglamento RETC, revision draft | Ministerio del Medio Ambiente | https://mma.gob.cl/wp-content/uploads/2025/08/DS-Reglamento-RETC-REV_DIJUR_FINAL-14-08-2025.pdf | 2025-08-14 | 2026-12-30 | SNIPPET |
| S29 | RETC Ventanilla Única: who declares and when | Grumbic | https://grumbic.com/en/guides/guide-retc | 2026-10-13 (review date in snippet) | 2026-12-30 | SNIPPET |
| S30 | Chile: Ministry of the Environment publishes annual list of facilities | DLA Piper | https://www.dlapiper.com/en-us/insights/publications/2026/10/chile-ministry-of-the-environment-emissions-reporting | 2026-10-05 | 2026-12-30 | SNIPPET |
| S31 | Resolución 9634 Exenta (HFC emission norm procedure) | BCN LeyChile | https://www.bcn.cl/leychile/navegar?idNorma=1220452 | published 2026-01-17 | 2026-12-30 | SNIPPET |
| S32 | Preguntas frecuentes HuellaChile | Ministerio del Medio Ambiente | https://huellachile.mma.gob.cl/preguntas-frecuentes/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S33 | Comunicado 2/2022, reportes organizacionales | Ministerio del Medio Ambiente | https://huellachile.mma.gob.cl/informacion-sobre-reportes-organizacionales-programa-huellachile/ | 2022 | 2026-12-30 | SNIPPET |
| S34 | Contratos de energía renovable y emisiones por energía importada | Ministerio del Medio Ambiente | https://huellachile.mma.gob.cl/wp-content/uploads/2025/04/HuellaChile-Contratos-de-energia-renovable-y-emisiones-por-energia-importada-01092023-1.pdf | 2023-09-01 | 2026-12-30 | SNIPPET |
| S36 | Ficha HuellaChile | ChileAtiende | https://www.chileatiende.gob.cl/fichas/77463/1/pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S37 | MMA inicia revisión del Reglamento del SCE | Ministerio del Medio Ambiente | https://portalcompensaciones.mma.gob.cl/ministerio-del-medio-ambiente-inicia-revision-del-reglamento-del-sistema-de-compensacion-de-emisiones/ | 2026-12 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S38 | Resolución 1420 Exenta (recognised certification programmes) | BCN LeyChile | https://www.bcn.cl/leychile/Navegar?idNorma=1199542&idVersion=2023-12-28 | 2023-12-28 | 2026-12-30 | SNIPPET |
| S39 | Chile adds Climate Action Reserve to recognised certification programmes | DLA Piper | https://www.dlapiper.com/es-la/insights/publications/2026/07/chile-adds-climate-action-reserve-to-green-tax-emissions-recognized-certification-programs | 2026-07 | 2026-12-30 | SNIPPET |
| S40 | Impuesto verde: mapa normativo | Andes Green | https://andesgreen.net/recursos/mapa-normativo/impuesto-verde | TO VERIFY | 2026-12-30 | SNIPPET |
| S41 | Se publica Ley para la Reconstrucción Nacional (Ley 21.850) | DOE Actualidad Jurídica | https://actualidadjuridica.doe.cl/se-publica-ley-para-la-reconstruccion-nacional-y-el-desarrollo-economico-y-social/ | 2026-10-17 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S42 | Chile's ETS pilot now slated for early 2027 | Carbon Pulse | https://carbon-pulse.com/559078/ | 2026-10 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S43 | Un impuesto verde reforzado para el proyecto de ley de reconstrucción nacional | DOE Actualidad Jurídica | https://actualidadjuridica.doe.cl/un-impuesto-verde-reforzado-para-el-proyecto-de-ley-de-reconstruccion-nacional/ | 2026 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S44 | Country Assessment Report, Republic of Chile, v2.0 | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/ITSF_CountryAssessmentReport_Chile_2026_PUBLIC.pdf | 2026-03 | 2026-12-30 | SNIPPET |
| S45 | I-REC(E) Country Assessment Report - Chile (resource page) | I-TRACK Foundation | https://www.trackingstandard.org/resource/i-rece-country-assessment-report-chile/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S46 | Chile approved for I-TRACK(G) issuance | I-TRACK Foundation | https://www.trackingstandard.org/chile-approved-for-i-trackg-issuance/ | 2026-11-30 | 2026-12-30 | SNIPPET |
| S47 | Issuers | I-TRACK Foundation | https://www.trackingstandard.org/issuers/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S48 | Accredited Entities | I-TRACK Foundation | https://www.trackingstandard.org/accredited-entities/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S49 | The International REC Standard Foundation becomes the International Tracking Standard Foundation | I-TRACK Foundation | https://www.trackingstandard.org/expanding-our-mandate-beyond-electricity-the-international-rec-standard-foundation-becomes-the-international-tracking-standard-foundation/ | 2023-12-07 | 2026-12-30 | SNIPPET |
| S50 | The International Attribute Tracking Standard, version 1.1 | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/The-International-Attribute-Tracking-Standard-version1.1.pdf | 2025-04-01 (revision date) | 2026-12-30 | SNIPPET |
| S51 | I-REC Code for Electricity v1.13 | Evident (hosted by Xpansiv) | https://www.xpansiv.com/wp-content/uploads/2026/07/Evident-I-RECCodeForElectricity-v1.13.pdf | 2025-06-12 | 2026-12-30 | SNIPPET |
| S52 | I-REC Code for Electricity v1.11 | Evident (hosted by I-TRACK) | https://www.trackingstandard.org/wp-content/uploads/Evident-I-RECCodeForElectricity-v1.11-2.pdf | 2022-10-10 | 2026-12-30 | SNIPPET |
| S53 | Fee Structure I-REC(E) 2026, v2.4 | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/Fee-structure-2026_v2.4.pdf | 2026 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S54 | Fee structure 2027, v1.3 | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/Fee-structure-2027_v1.3.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S55 | 2026 Market Statistics to 1 December | I-TRACK Foundation | https://www.trackingstandard.org/2026-market-statistics-to-1-december/ | 2026-12 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S56 | The I-TRACK Foundation Newsletter 2026 Q3 | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/The-I-TRACK-Foundation-Newsletter-2026-Q3.pdf | 2026 Q3 | 2026-12-30 | SNIPPET |
| S57 | Xpansiv I-REC Registry records one billionth redemption | Xpansiv | https://www.xpansiv.com/news/xpansiv-i-rec-registry-records-one-billionth-redemption | 2026-07-29 | 2026-12-30 | SNIPPET |
| S58 | Xpansiv I-REC Registry | Xpansiv | https://www.xpansiv.com/registries/irec | TO VERIFY | 2026-12-30 | SNIPPET |
| S59 | Cero Trade approved as first Latin American I-REC platform operator | S&P Global | https://www.spglobal.com/energy/en/news-research/latest-news/energy-transition/080525-cero-trade-approved-as-first-latin-american-i-rec-platform-operator | 2025-08-05 | 2026-12-30 | SNIPPET |
| S60 | Preliminary report for integration with Evident Registry (Cero Trade) | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/PublicCero-Trade_-Report-for-Platforms-and-Platform-Operators_version-2025_v2.docx.pdf | 2025 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S61 | Introducing Cero Trade: A tokenized IREC marketplace for LATAM (forum post) | Internet Computer Developer Forum | https://forum.dfinity.org/t/introducing-cero-trade-a-tokenized-irec-marketplace-for-latam/35204 | TO VERIFY | 2026-12-30 | SNIPPET |
| S62 | FAQ I-REC | SCX Santiago Climate Exchange | https://www.scx.cl/web/en/faq-irec/ | "current rates 2024" (TO VERIFY) | 2026-12-30 | SNIPPET |
| S63 | I-REC International Standard | SCX Santiago Climate Exchange | https://www.scx.cl/web/en/irec-international-standard-2/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S64 | Certificaciones energéticas: el valor estratégico para empresas sostenibles | Mundo en Línea | https://mundoenlinea.cl/2026/05/26/certificaciones-energeticas-el-valor-estrategico-para-empresas-sostenibles/ | 2026-05-26 | 2026-12-30 | SNIPPET |
| S65 | PTLA obtains international I-REC certification (PMGD example) | Grupo Azvi News | https://grupoazvinews.com/en/ptla-obtains-international-i-rec-certification-for-the-use-of-100-renewable-energy/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S66 | Launch of the residual mix dashboard for all I-REC(E) markets | I-TRACK Foundation | https://www.trackingstandard.org/launch-of-the-residual-mix-dashboard-for-all-i-rece-markets/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S67 | Normex is the newly approved I-REC(E) Issuer in Mexico | I-TRACK Foundation | https://www.trackingstandard.org/normex-is-the-newly-approved-i-rece-issuer-in-mexico/ | 2022-04-19 | 2026-12-30 | SNIPPET |
| S68 | AENOR Dominicana accredited as I-REC(E) Issuer | I-TRACK Foundation | https://www.trackingstandard.org/aenor-dominicana-accredited-as-i-rece-issuer-in-the-dominican-republic/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S69 | Country Assessment Report Peru, v2.0 | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/ITSF_CountryAssessmentReport_Peru_2026_PUBLIC_VERSION-ENGLISH.pdf | 2026-02-13 | 2026-12-30 | SNIPPET |
| S70 | Issuers (legacy domain; IRAM for Argentina) | I-TRACK Foundation | https://www.irecstandard.org/issuers/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S71 | Green-e Renewable Energy Standard for Chile v1.0 | Center for Resource Solutions | https://www.green-e.org/wp-content/uploads/2025/07/Green-e-Standard-for-Chile-v1-Eng.pdf | 2019-08-05 | 2026-12-30 | SNIPPET |
| S72 | Transelec lanza servicio que traza y certifica el origen renovable de la energía (Pulse) | Transelec | https://www.transelec.cl/transelec-lanza-inedito-servicio-que-traza-y-certifica-el-origen-renovable-de-la-energia/ | 2021 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S73 | Register, Track & Verify Environmental Commodities (TIGR) | Xpansiv | https://www.xpansiv.com/registries | TO VERIFY | 2026-12-30 | SNIPPET |
| S74 | Requisitos para la adquisición de CELs para los años 2025 y 2026 | Lexology | https://www.lexology.com/library/detail.aspx?g=eb75112e-4392-4662-9d87-b0e504bd9b2d | 2026-08 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S75 | CCEE lança plataforma de certificação de energia renovável | Brasil Energia | https://brasilenergia.com.br/energia/transicao-energetica/ccee-lanca-plataforma-de-certificacao-de-energia-renovavel | 2024-10 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S76 | Con EcoGox se dinamiza el mercado de energía renovable | XM (Colombia) | https://www.xm.com.co/noticias/con-ecogox-se-dinamiza-el-mercado-de-energia-renovable-en-colombia-y-latinoamerica | 2020-12 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S77 | Certificados de Energía Renovable - SCER | MIEM Uruguay | https://www.gub.uy/ministerio-industria-energia-mineria/node/6094 | TO VERIFY | 2026-12-30 | SNIPPET |
| S78 | Gobierno de Argentina respalda la prórroga de la ley de renovables | Energía Estratégica | https://www.energiaestrategica.com/energiaestrategica/es/notes/gobierno-de-argentina-respalda-la-prorroga-de-la-ley-de-renovables-pero-sin-ampliar-metas-ni-beneficios-fiscales | TO VERIFY | 2026-12-30 | SNIPPET |
| S79 | Fee Structure I-REC(E) 2026, v2.2 | I-TRACK Foundation (copy hosted by Xpansiv) | https://www.xpansiv.com/wp-content/uploads/2026/07/Fee-structure-2026_v2.2.pdf | 2026 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S80 | Preliminary report for integration with Evident Registry (Finbird Technologies); source of the platform report template wording | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/Platform-Report-Finbird-Technologies-Private-Limited-2025.pdf | 2025 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S81 | ANP incorpora I-REC para comprovação de energia renovável no RenovaBio | Instituto Totum | https://institutototum.com.br/anp-incorpora-i-rec-para-comprovacao-de-energia-renovavel-no-renovabio/ | 2026-07 (TO VERIFY) | 2026-12-30 | SNIPPET |
| M1 | PMGD capacity limit of 9 MW (Chilean distributed-generation regulation; confirm in the decree in force) | model knowledge | none | TO VERIFY | 2026-12-30 | MEMORY |

Statements tagged [S] without an ID come from search summaries where the specific page was not isolated; treat them as TO VERIFY.
