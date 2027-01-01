# R6 — Emission factor sources for Chile and Latin America

Member: r6-emission-factors · Date verified: 2026-12-30 (UTC)

**Evidence tags.** **[F]** fetched and read by me · **[S]** seen only in a search result (the search tool returns model-written summaries of indexed pages; numbers and wording can be wrong) · **[M]** model memory, not re-confirmed · **[I]** my inference · **[L]** local repository file. IDs refer to the register in section 9. Everything tagged [S] or [M] is TO VERIFY against the publisher before use.

## 0. Limits of this research

- Of the hosts relevant here, only github.com, raw.githubusercontent.com and www.bcn.cl were reachable. WebFetch failed with DNS errors for energia.gob.cl and www.diariooficial.interior.gob.cl, and I stopped probing other hosts as the tool instructed. The Ley Chile page for Res. Ex. 61 returned a JavaScript loading shell and its service endpoints returned HTTP 401. One retry with a browser User-Agent was blocked by the session permission system and not pursued.
- Consequence: **no official Chilean, UNFCCC, IEA, GHG Protocol, IPCC, WattTime, Ember or I-TRACK page was read directly.** They are [S].
- Read directly [F]: raw files downloaded with curl and hashed (Electricity Maps zone config, parser and defaults; the Our World in Data energy dataset, a mirror of Ember data; the WattTime client README). Copies and SHA-256 hashes: `study-workspace/findings/r6-evidence/`. Three GitHub web pages (F8, F10, F11) were read through the WebFetch tool, which returns a model-written extract with quotations, not raw HTML.
- Before finalising, every URL in the register was checked against the session's tool results, and the [S] claims were re-read against the stored search output. That confirms what the search tool reported, not what the publisher's page says.
- Hosts to allow for a verification pass: energia.gob.cl, www.diariooficial.interior.gob.cl, huellachile.mma.gob.cl, www.coordinador.cl, portal.api.coordinador.cl, unfccc.int, cdm.unfccc.int, ghgprotocol.org, www.iea.org, ember-energy.org, watttime.org, electricitymaps.com, www.trackingstandard.org, www.ipcc.ch.

## 1. Findings in brief

1. **Chile has an enacted official method for an operational (average) factor and a residual factor:** Resolución Exenta 61 of the Ministerio de Energía, signed 17 Sep 2026, Diario Oficial 29 Sep 2026. The residual factor excludes renewable generation traced through RENOVA [S1][S2].
2. **No official hourly or marginal factor for Chile was found.** Hourly generation per plant is available from the Coordinador's SIP API [F5], so an unofficial hourly average can be computed.
3. **Reported annual SEN values disagree by publisher and vintage** (2024: 0.2017, 0.2021 and 0.213 tCO2e/MWh). None was read from its publisher.
4. **The only Chile series I read directly is Ember's, via OWID:** 259.87 gCO2e/kWh for 2024 and 289.49 for 2025. It is a lifecycle figure, not comparable with the official factor [F1][F2].
5. **Marginal factors:** WattTime covers Chile with a lower-rigour "proxy regression" model [S27]. Electricity Maps says it stopped offering marginal data in 2025 [S29]. Marginal factors are in neither Scope 2 hierarchy of the current GHG Protocol guidance [S33][S39].
6. **Two unrelated residual figures can exist for Chile:** the official one (RENOVA-based) and the I-TRACK dashboard for I-REC(E) countries [S51]. No official residual mix was found for Brazil, Mexico, Colombia or Argentina.
7. **Project baseline tools:** CDM TOOL07 v07.0 (2018); Article 6.4 tool A6.4-AMT-007 v02.0, in force 9 Oct 2026 [S13][S16]. Latest IFI default dataset listed: "2021 v3.2" [S18]. IEA Emission Factors 2026 carries a licence that restricts public use [S22][S24].
8. **QWATT has no emission-factor logic today**, and its site test flags carbon vocabulary (`QWATT:ops/site.test.js:373`, hint at line 324) [L].

## 2. Chile: numeric values

### 2a. Read directly [F] — not official Chilean factors

Ember Yearly Electricity Data (2026 release) as mirrored by OWID, column `carbon_intensity_elec`, titled "Lifecycle carbon intensity of electricity generation", gCO2e/kWh [F1][F2]:

| 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|---|---|
| 456.54 | 436.83 | 430.99 | 372.80 | 303.82 | 259.87 | 289.49 |

The OWID repository says its data was last updated on 27 Apr 2026 and that it was archived on 15 Dec 2026 [F3].

Electricity Maps zone config `CL-SEN` [F4]: factor for the aggregated thermal class ("unknown") for 2022 = 556.61 gCO2eq/kWh direct and 652.43 lifecycle, source label "Electricity Maps, CEN". 2024 average mix: hydro 31.7%, solar 21.7%, wind 13.0%, geothermal 0.4%, thermal 33.2%. [I] The 2022 thermal factor applied to the 2024 mix gives about 185 g/kWh direct, the same order as the values below. This is a plausibility check, not a factor.

### 2b. Reported in snippets or third-party pages — TO VERIFY (tCO2e/MWh)

| Year | SEN average, Ministry / Energía Abierta as cited | SEN average, Coordinador as cited | SEN residual (RENOVA) |
|---|---|---|---|
| 2021 | 0.3907 [S4] | — | 0.4328 [S6] |
| 2022 | 0.3006 [S4] | — | — |
| 2023 | 0.2421 [S5][S7] | 0.2384 [S9] | — |
| 2024 | 0.2021 (HuellaChile, Feb 2026) and 0.213 (current series), both as reported by [F10] | 0.2017 [S8][S11] | 0.2733 [S11] |
| 2025 | about 0.247, read off a chart by a third party, ±0.001 [F10] | 0.2232 [S11] | 0.3040 [S11] |

Regional systems, 2023: Los Lagos 0.6242; Magallanes 0.5928 (label match uncertain) [S5].

[I] Three values circulate for 2024. The reported residual is about 36% above the reported average. Ember's lifecycle series is 10–30% above the reported operational values. A factor without publisher, method, vintage and retrieval date cannot be used safely.

## 3. Factor types and valid use

| Type | What it measures | Chile source | Valid use | Not valid for |
|---|---|---|---|---|
| Average, operational (annual, monthly) | direct emissions per MWh generated in the system | Ministry operational factor; HuellaChile tables; Coordinador monthly report | location-based Scope 2 (hierarchy: regional or sub-national, then national) [S33] | market-based claims; avoided emissions |
| Hourly average | the same, per hour | none official found; computable from the SIP API; Electricity Maps | hourly location-based analysis; 24/7 matching scores. Hourly Scope 2 requirements are consultation proposals [S34][S36] | presentation as official; marginal impact |
| Marginal operating | emissions of the generation that responds to a change in load | WattTime (modelled) | load shifting; avoided-emission estimates reported separately from the inventory [S33] | Scope 2 inventory: not in either hierarchy [S33]; excluded from the location-based method per [S39] |
| Combined, operating, build margin | baseline for a new grid-connected project | CDM TOOL07; A6.4-AMT-007; IFI dataset | crediting baselines; project accounting by financial institutions | corporate inventories |
| Residual mix | emissions of generation not claimed through a tracking system | Ministry residual factor; I-TRACK dashboard | market-based Scope 2 for consumption without instruments [S33] | location-based; consumers holding instruments |
| Supplier-specific | emissions of a supplier's delivered product | none regulated found (TO VERIFY) | market-based, third level of the hierarchy [S33] | — |
| Lifecycle | cradle-to-grave emissions per technology | IPCC AR5 WGIII Annex III; UNECE; NREL; Ember totals | LCA, product footprints, technology comparison | Scope 2; comparison with operational factors |

## 4. Source profiles

| Source | Method | Temporal | Spatial | Update | Licence / terms | API | Main limitation |
|---|---|---|---|---|---|---|---|
| Ministerio de Energía, operational [S1] | fuel-based direct GHG ÷ net generation | month, year | SEN; each medium system | month+1; annual in February | public web page; licence TO VERIFY | TO VERIFY | no hourly; method changed in 2026 |
| Ministerio de Energía, residual [S1] | as above, excluding RENOVA-traced net generation | year | SEN | September of following year | same | — | about 9 months lag |
| HuellaChile tables [S5] | republishes Ministry factors | year | SEN; regional systems | versions 06/2024, 11/2024 | described as free for users [S65]; terms TO VERIFY | none found | lag; restated values |
| Coordinador SIP API [F5][F8] | measured hourly generation per plant (input, not a factor) | hour | about 1,400 plants | about 3 h late; small plants up to 6 days | TO VERIFY | yes, user key | no emissions field; large pages fail; rate-limited |
| Coordinador monthly report [S10] | estimated GHG ÷ total SEN generation | month | SEN | monthly PDF | TO VERIFY | no | differs from Ministry values |
| WattTime [F9][S27] | modelled marginal rate | 5 minutes | grid region | continuous | proprietary data licence | yes, v3 | cannot be checked against a meter |
| Electricity Maps [F4]–[F8] | hourly mix × technology factors | hour | zone CL-SEN | continuous | code AGPL-3.0; API commercial | yes | Chile gap May–Dec 2026; no marginal |
| I-TRACK residual mix [S51] | generation mix minus I-REC(E) issuance | year, 2020–2023 | country | yearly | TO VERIFY | dashboard | generic OWID factors |
| IPCC AR5 Annex III [S42] | literature medians per technology | static, 2014 | global | none | IPCC publication | no | dated |
| UNECE LCA [S44] | LCA model per technology | static, 2021 | TO VERIFY | none | UN publication | no | — |
| NREL harmonization [S45] | harmonised literature statistics | static, 2021 | literature | none | TO VERIFY | data download | — |
| CDM TOOL07 v07.0 [S13] | combined margin | project period | electricity system | unchanged since 2018 | public | no | needs plant data |
| A6.4-AMT-007 v02.0 [S16] | generation and consumption emissions; margins; defaults | per activity | electricity system | in force 9 Oct 2026 | public | no | new |
| IFI default grid factors [S18] | default combined margin | per release | country | none found after v3.2 | public | no | old vintage |
| IEA Emission Factors 2026 [S22] | country average per kWh | year; monthly and quarterly package | country | annual; quarterly | paid; internal use | TO VERIFY | public use restricted |
| Ember [S46][F1] | generation × IPCC emission factors; series labelled lifecycle by OWID | year, month | country | twice a month per snippet [S46] | CC-BY-4.0 [S50] | yes, free key [S49] | generic factors; lifecycle basis |

## 5. Framework blocks

### 5.1 Ministerio de Energía (Chile): Resolución Exenta 61/2026 and the Energía Abierta series

- **Purpose:** official method for the operational emission factor of the SEN and of each medium system, and for the residual emission factor of the SEN, calculated and published by the Ministry. The recitals link it to the Plan de Descarbonización and to correct use in Scope 2 accounting [S1][S2]. Definitions as quoted in snippets: operational, "Coeficiente que cuantifica las emisiones directas de gases de efecto invernadero asociadas a la generación de electricidad, por unidad de energía eléctrica generada neta"; residual adds "no asociada a generación de energía Renovable trazada a través del Registro Nacional de Energías Renovables (Renova)" [S2]. Inputs: net generation, fuel consumption, a fuel-equivalent factor and a gross-to-net calorific value conversion; the residual also uses net generation traced by Renova [S1].
- **Geographic applicability:** Chile. **Current status and version:** Res. Ex. N° 61, signed 17 Sep 2026, published 29 Sep 2026 (Diario Oficial No. 44.561, CVE 2875848; BCN idNorma 1228635) [S1][S2]. Calendar per snippets: monthly factor in the following month, annual in February, residual in September of the following year [S1]. The earlier series is the "Factores de Emisión" view of Energía Abierta (CNE) and a Ministry indicator page in kgCO2eq/MWh [S3]; a third party reports it was revised and that another method applies from 2026 [F10].
- **Mandatory or voluntary:** binds the Ministry's own calculation and publication; I saw no text obliging companies to use the factors (TO VERIFY). **Applies to QWATT directly?** No obligation identified; it is the authoritative Chilean source. **Requires an accredited/authorized organization?** No; the residual depends on RENOVA data held by the Coordinador. **Creates market-recognized attributes?** No.
- **Technical requirements for QWATT:** store operational and residual factors as different types, each with system, period, value, unit, publication date, norm reference and artefact hash. Treat the pre-2026 series as a different method version.
- **Enacted vs proposed:** enacted. Gases covered, GWP set, data providers, imports, losses, storage, and generation claimed through I-REC(E): not seen. TO VERIFY.

### 5.2 HuellaChile (Ministerio del Medio Ambiente)

- **Purpose:** collects and publishes emission factors that users may use freely, in the support-materials section of its site [S65]. Electricity factors come from Energía Abierta and are annual averages multiplied by annual kWh [S4][S5]. Guidance dated 1 Sep 2023 recommends the residual factor delivered by RENOVA and, if the inventory year's value is missing, the previous year's; it cites the Coordinador's "Guía de Metodología de Cálculo de Factores de Emisión en RENOVA" (April 2022) [S6].
- **Geographic applicability:** Chile. **Current status and version:** "Factores de emisión nivel básico" versions dated 04/06/2024, 26/11/2024 and 28/11/2024 (v3) [S5]. One search summary mentions factor databases for 2024 and 2025 and, per a third-party guide, yearly republication with restated earlier years; a second search could not confirm this. TO VERIFY.
- **Mandatory or voluntary:** voluntary programme [M]. **Applies to QWATT directly?** No; it determines what a Chilean reporting organisation applies. **Requires an accredited/authorized organization?** Not to read the tables. **Creates market-recognized attributes?** No.
- **Technical requirements for QWATT:** record which HuellaChile table version a figure follows.
- **Enacted vs proposed:** programme guidance, not regulation [M].

### 5.3 Coordinador Eléctrico Nacional: SIP API, monthly factor, RENOVA residual

- **Purpose:** public operational data. (a) SIP API: hourly generation per plant with technology and fuel subtype. Endpoint `https://sipub.api.coordinador.cl/generacion-real/v3/findByDate`; documentation `https://portal.api.coordinador.cl/documentacion?service=sipubv2`; fields `id_opreal`, `fecha_hora`, `gen_real_mw`, `tipo_tecnologia`, `subtipo_tecnologia`, `factor_ernc`; history to at least 2018; local time with 24 rows every day, including clock-change days; about 33,000 rows per day; hours arrive about 3 h late and small distributed plants (under 1% of energy) for about 6 more days; a user key in the query string; a gateway limit of about one request per 3–4 s, with HTTP 429 for the rest; pages of 15,000 rows fail with HTTP 502 [F5][F8]. The previous endpoint returned empty data after about 15 May 2026 [F8]. (b) A monthly factor in the "Reporte Energético", defined as estimated GHG from operation divided by total SEN generation [S10]. (c) RENOVA was the historical source of the residual factor [S6]; press reports 23,033 GWh traced in 2025 [S11].
- **Geographic applicability:** SEN. **Current status and version:** API path used in code merged on 8 Dec 2026 [F8][F11].
- **Mandatory or voluntary:** public data service; legal basis and terms of use not seen (TO VERIFY). **Applies to QWATT directly?** Only as a data source; a key must be requested. **Requires an accredited/authorized organization?** No. **Creates market-recognized attributes?** SIP data, no; RENOVA is covered in r2.
- **Technical requirements for QWATT:** mask the key in logs; deduplicate on (`id_opreal`, `fecha_hora`); re-fetch at least 7 days back; drop the clock-change placeholder hour; hash each daily snapshot.
- **Enacted vs proposed:** operating service. No emissions field, hourly factor or marginal factor was seen; marginal costs are a different quantity [M]. TO VERIFY with the Coordinador.

### 5.4 WattTime (marginal)

- **Purpose:** marginal operating emissions rate (`co2_moer`), plus `co2_aoer` and `health_damage`; forecasts at five-minute granularity; values in lbs CO2/MWh [F9]. Chile was added in a global expansion and uses a "proxy regression" model, described as less rigorous than the model used where grid data is richer; coverage stated as 342 regions in 210 countries and territories [S27][S28].
- **Geographic applicability:** global. **Current status and version:** API v3 [F9]; Chile region codes and model version TO VERIFY.
- **Mandatory or voluntary:** voluntary data product. **Applies to QWATT directly?** No. **Requires an accredited/authorized organization?** No. **Creates market-recognized attributes?** No.
- **Technical requirements for QWATT:** none now. If used: type `marginal_operating`, model version, unit conversion. Licence: "The data retrieved is not open-source, it is subject to a separate license with WattTime"; free registration gives only the CAISO_NORTH region [F9]. The full dataset is offered to partners under licence agreements [S27]. Prices not found.
- **Enacted vs proposed:** proprietary data, no regulatory status.

### 5.5 Electricity Maps (hourly average)

- **Purpose:** hourly mix and carbon intensity per zone. Zone `CL-SEN` is sourced from the SIP API [F4][F5]. Default factors: lifecycle coal 820, gas 490, biomass 230, solar 45, geothermal 38, hydro 24, nuclear 12, wind 11 gCO2eq/kWh, labelled "IPCC 2014"; direct coal 760, gas 370, oil 406 [F6].
- **Geographic applicability:** global. Zone files exist for Aysén, Magallanes and Easter Island without a parser entry (evidence folder). **Current status and version:** the Chile parser was replaced on 8 Dec 2026. Before that, thermal output was one "unknown" class, and CL-SEN production had been empty since about 15 May 2026 [F8]. The company's documentation says it stopped offering marginal data in 2025 [S29].
- **Mandatory or voluntary:** voluntary data product. **Applies to QWATT directly?** No. **Requires an accredited/authorized organization?** No. **Creates market-recognized attributes?** No.
- **Technical requirements for QWATT:** none now. If used: type `hourly_average` with flags for flow-traced, direct or lifecycle, estimated or measured.
- **Enacted vs proposed:** commercial service. Repository AGPL-3.0 since v1.5.0 [F7]. The Terms of Use describe the historical CSV database as ODbL [S30]. A help article says the dataset product was withdrawn for general users, kept for approved academic research, with no resale, redistribution or use in commercial products, and attribution required [S31]. Conflicting; TO VERIFY.

### 5.6 Residual mix: I-TRACK / NORSUS, and AIB as reference

- **Purpose:** residual mix is the generation mix minus tracked attributes. The I-TRACK Foundation publishes a dashboard for all I-REC(E) countries, 2020–2023, updated yearly, using an issuance-based method by NORSUS (report number OR 15.23 per the file name, 2023) with production data and per-source factors from OWID. A NORSUS case report (OR 16.23) computes Brazil, Chile and China for 2021 [S51][S52][S53]. Chile values were not retrieved.
- **Geographic applicability:** I-REC(E) issuing countries; the European equivalent is the AIB residual mix [S54], which does not cover Latin America. **Current status and version:** dashboard launched about Q4 2024 [S51]; a later notice titled "Release of ResidualMix.org" exists (title only) [S64].
- **Mandatory or voluntary:** voluntary. **Applies to QWATT directly?** No. **Requires an accredited/authorized organization?** None to use it. **Creates market-recognized attributes?** No.
- **Technical requirements for QWATT:** a `residual_mix` record must name the registry whose volumes were subtracted.
- **Enacted vs proposed:** voluntary publication. [I] The official Chilean residual subtracts RENOVA-traced generation; I-TRACK subtracts I-REC(E) issuance. Whether either accounts for the other was not established. TO VERIFY.

### 5.7 Supplier-specific factors

- **Purpose:** emission rate of a supplier's delivered product, third level of the market-based hierarchy (certificates, contracts, supplier or utility rates, residual mix, grid average) [S33].
- **Geographic applicability:** any; no regulated supplier disclosure with audited emission rates was found for Chile (TO VERIFY). **Current status and version:** none. RENOVA produces per-client results; a 2024 press note reports 168 companies with a zero factor [S12].
- **Mandatory or voluntary:** voluntary. **Applies to QWATT directly?** No; QWATT cannot produce one. **Requires an accredited/authorized organization?** The supplier and its verifier. **Creates market-recognized attributes?** No.
- **Technical requirements for QWATT:** fields for supplier, product, period and verifier reference.
- **Enacted vs proposed:** no Chilean rule found.

### 5.8 Lifecycle factors: IPCC AR5 WGIII Annex III, UNECE, NREL

- **Purpose:** technology-level lifecycle emissions. IPCC AR5 WGIII Annex III, Table A.III.2: medians coal 820, gas combined cycle 490, onshore wind 11, nuclear 12 gCO2eq/kWh [S42, via a secondary source]; hydro 24, geothermal 38, biomass 230 as reflected in [F6]; utility PV 48, rooftop PV 41 [M]. UNECE, "Life Cycle Assessment of Electricity Generation Options": coal 751–1095, gas combined cycle 403–513, nuclear 5.1–6.4, hydro 6–147, CSP 27–122, PV 8.0–83, onshore wind 7.8–16, offshore wind 12–23 [S44, via a secondary source]. NREL, "Life Cycle Greenhouse Gas Emissions from Electricity Generation: Update" (NREL/FS-6A50-80580), with downloadable quartile data; medians not retrieved [S45].
- **Geographic applicability:** global literature; UNECE regional scope TO VERIFY. **Current status and version:** IPCC 2014; UNECE 2021, updated 2022 per a secondary source; NREL 2021.
- **Mandatory or voluntary:** voluntary references. **Applies to QWATT directly?** No. **Requires an accredited/authorized organization?** No. **Creates market-recognized attributes?** No.
- **Technical requirements for QWATT:** type `lifecycle`, technology key, statistic, source table.
- **Enacted vs proposed:** published references. [I] Ember's use of lifecycle factors [S48][F2] is the likely reason for the gap between 2a and 2b.

### 5.9 UNFCCC CDM TOOL07 and Article 6.4 A6.4-AMT-007

- **Purpose:** baseline emission factor of an electricity system for crediting projects: a combined margin of an operating margin and a build margin.
- **Geographic applicability:** global. **Current status and version:** "Tool to calculate the emission factor for an electricity system", TOOL07 v07.0, EB 100 Annex 4, in force 31 Aug 2018 [S13][S14]. Article 6.4: "Emissions from electricity generation and consumption", A6.4-AMT-007, v01.0 valid from 20 Feb 2026 (Supervisory Body meeting 20); v02.0 in force 9 Oct 2026, valid to 8 Oct 2031, and described as using a combined margin [S15][S16]. The adoption date of v02.0 was not seen. The expert panel workplan (v04.0) still lists a revision of CDM TOOL07 as pending work [S17]. Operating-margin options and default weights: [M], TO VERIFY.
- **Mandatory or voluntary:** mandatory only inside CDM or Article 6.4 activities. **Applies to QWATT directly?** No, unless a crediting project is pursued. **Requires an accredited/authorized organization?** Yes for crediting: validation and verification bodies and host-country approval [M]. **Creates market-recognized attributes?** The mechanisms issue credits; the tool does not.
- **Technical requirements for QWATT:** none now; reserve the types `combined_margin`, `operating_margin`, `build_margin`.
- **Enacted vs proposed:** both tools adopted. A current official combined-margin factor for Chile was not found. TO VERIFY.

### 5.10 IFI Dataset of Default Grid Factors

- **Purpose:** harmonised default combined-margin factors for project GHG accounting by international financial institutions; method AHG-001 v01.1, January 2022 [S19].
- **Geographic applicability:** global, per country. **Current status and version:** the working group page hosted by UNFCCC lists "Harmonized IFI Default Grid Factors 2021 v3.2" as the current entry [S18]. Other snippets label the same version "2022 v3.2" or date it April 2022, so the year label is TO VERIFY. No newer release found. Chile's values not retrieved.
- **Mandatory or voluntary:** voluntary practice among financial institutions. **Applies to QWATT directly?** No. **Requires an accredited/authorized organization?** No. **Creates market-recognized attributes?** No.
- **Technical requirements for QWATT:** none.
- **Enacted vs proposed:** published guidance.

### 5.11 IEA Emission Factors

- **Purpose:** country electricity and heat emission factors for corporate reporting. "Emissions Factors 2026", with a corrigendum of 19 Nov 2026 revising provisional 2025 data; up to 150 countries and regions; a package adds monthly and quarterly factors, updated in April, June, September and December [S22][S25]. A "Real-Time Emissions Factors" product page says it can no longer be purchased or renewed [S26].
- **Geographic applicability:** global. **Current status and version:** 2026 edition [S22].
- **Mandatory or voluntary:** voluntary; paid. **Applies to QWATT directly?** No. **Requires an accredited/authorized organization?** No; a licence is required. **Creates market-recognized attributes?** No.
- **Technical requirements for QWATT:** licence flag `public_display=false`. Terms of Use for Non-CC Material (2 Dec 2026): non-exclusive, non-transferable, non-sublicensable, own or internal use. An earlier version (4 Mar 2025) says public use of Emissions Factors material, or of content relying on it, is not permitted except under enterprise licences [S24].
- **Enacted vs proposed:** commercial product. Method details TO VERIFY.

### 5.12 Ember, and the OWID mirror

- **Purpose:** open country electricity data: generation by source, emissions and emissions intensity, yearly and monthly. Ember's general methodology says emissions are calculated from IPCC emission factors [S47]. Its India methodology specifies IPCC AR5 Annex III factors intended to cover the full lifecycle, with coal 820 and gas 490 gCO2e/kWh [S48]. OWID labels the series "lifecycle" [F2]. That the global dataset uses the same table is [I].
- **Geographic applicability:** global, per country. **Current status and version:** Ember 2026 release, in OWID as of 27 Apr 2026 [F3]. A snippet says the data is updated twice a month; which dataset is TO VERIFY [S46].
- **Mandatory or voluntary:** voluntary. **Applies to QWATT directly?** No. **Requires an accredited/authorized organization?** No. **Creates market-recognized attributes?** No.
- **Technical requirements for QWATT:** usable as a redistributable cross-check with attribution: CC-BY-4.0 [S50]; API with a free key [S49] (base URL and API terms TO VERIFY). Label it lifecycle, generation-based, generic factors.
- **Enacted vs proposed:** open data from an NGO; not an official Chilean factor.

### 5.13 Climate Transparency

- **Purpose:** annual country profiles of G20 members, including power-sector emissions intensity from Enerdata data [S55].
- **Geographic applicability:** G20. Chile is not a member [M] and no Chile profile was found. The 2022 report is described as profiling all members [S55], which include Argentina, Brazil and Mexico [M]. **Current status and version:** latest edition found is 2022 (eighth, 20 Oct 2022) [S55]; whether the series ended is TO VERIFY.
- **Mandatory or voluntary:** voluntary NGO report. **Applies to QWATT directly?** No; not a factor source for Chile. **Requires an accredited/authorized organization?** No. **Creates market-recognized attributes?** No.
- **Technical requirements for QWATT:** none.
- **Enacted vs proposed:** report only.

### 5.14 GHG Protocol Scope 2 (the rule-set that decides valid use)

- **Purpose:** corporate accounting for purchased electricity: location-based and market-based methods, their factor hierarchies, and avoided emissions as an optional, separate item (section 6.9) [S33]. A Deloitte summary states that marginal factors shall not be used in the location-based calculation [S39].
- **Geographic applicability:** global. **Current status and version:** Scope 2 Guidance (2015) in force. Revision: consultation from 20 Oct 2025 to 31 Jan 2026, with a parallel consultation on consequential accounting for the electricity sector [S37]; feedback summary dated 29 Jul 2026 [S36]; in July 2026 the Independent Standards Board indicated majority support for developing two market-based methods; status update dated 6 Oct 2026 [S34][S35]. Nothing adopted. A May 2025 announcement gave a second consultation in 2026 and final publication in 2027; no date for the second consultation was found [S34].
- **Mandatory or voluntary:** voluntary standard, referenced by reporting rules (see r4). **Applies to QWATT directly?** No; it decides which factor a QWATT user may apply. **Requires an accredited/authorized organization?** No. **Creates market-recognized attributes?** No.
- **Technical requirements for QWATT:** hold the table in section 3 as data, versioned by standard edition.
- **Enacted vs proposed:** 2015 guidance in force; hourly matching, deliverability and dual market-based methods are proposals.

### 5.15 Other Latin American national factors

| Country | Publisher | Published | Latest seen | Status |
|---|---|---|---|---|
| Brazil | MCTI | monthly average factor for inventories; monthly operating margin; annual build margin | average 0.0289 tCO2/MWh for April 2025, per press [S58] | **Proposed:** MME consultation opened 16 Dec 2026 (Portaria SNTEP/MME nº 3.271), extended to 29 Jan 2027 per press; ONS would collect and calculate, MCTI verify and publish [S57] |
| Mexico | CRE earlier (some sources say with SEMARNAT); a SEMARNAT notice of 29 May 2026 is reported to place the task with the energy ministry | annual factor of the national electric system for emissions reporting | 0.444 tCO2e/MWh for 2024, to be used for the 2026 reporting period; the 2025 factor was not published at that date [S59] | in force |
| Colombia | UPME, under Resolución MME 91304 of 2014 | annual update of the factor of the national interconnected system; the 2024 UPME document describes a combined margin | Resolución 000085 of 23 Feb 2026; value not retrieved [S60] | in force; use is optional and developers may apply their own factor, per the snippet |
| Argentina | Secretaría de Energía | "Cálculo del Factor de Emisión de CO2 de la Red Argentina de Energía Eléctrica" | resource covering 2013–2023 [S61] | later years not seen |

- **Purpose:** national grid factors for inventories and project baselines. **Geographic applicability:** each country. **Current status and version:** as in the table. **Mandatory or voluntary:** varies; TO VERIFY per country. **Applies to QWATT directly?** Only on expansion. **Requires an accredited/authorized organization?** No. **Creates market-recognized attributes?** No. **Technical requirements for QWATT:** the registry must hold several factor types per country and publisher. **Enacted vs proposed:** Brazil's change is a consultation; the others are published factors.
- Peru, Uruguay, Costa Rica, Panama, Ecuador and the Dominican Republic were not researched to source level.

## 6. GWP sets (AR5 and AR6) and how to version them

- **Values, 100-year horizon.** AR5: CH4 28 [M], N2O 265, SF6 23,500. AR6: CH4 27 non-fossil and about 30 fossil (29.8 [M]), N2O 273, SF6 24,300 [S38][S43, via secondary sources].
- **Conventions.** Paris Agreement reporting uses AR5 values: decision 18/CMA.1, annex paragraph 37, and decision 5/CMA.3, paragraph 25 (AR5 Table 8.A.1, excluding the fossil methane value). Decision 7/CP.27 applies the same to Convention reporting from no later than 31 Dec 2024. A draft text says the values will be reconsidered no later than 2028. These were seen in drafts and secondary summaries [S40]. The GHG Protocol GWP table (v2.0, 7 Aug 2024) recommends AR6 [S38]. IFRS S2 requires the latest IPCC assessment at the reporting date; amendments issued 11 Dec 2025, effective 1 Jan 2027 with early application, allow values required by a jurisdiction or exchange [S41]. Chile's first biennial transparency report is reported to use AR5 [S56]. Which set the Ministry's factor and the HuellaChile tables use: TO VERIFY.
- **Effect on grid factors.** [I] Small, because combustion CO2 dominates [M]. It still has to be recorded.
- **Versioning rule.** Every CO2e value carries a `gwp_set` identifier, for example `IPCC-AR5-GWP100` or `IPCC-AR6-GWP100`. Keep per-gas masses where the publisher gives them. Never convert CO2e between sets without the gas breakdown. Inherit the publisher's set and state it.

## 7. Implications for QWATT

**What to implement**

1. **Keep emissions out of the evidence record.** The energy record (MWh, interval, device, location) is the fact. A CO2 figure is a derived view that can be recomputed or withdrawn [I]. Anchor at most a factor identifier and hash, never a CO2 amount.
2. **A versioned factor registry**, off-chain and content-addressed. Fields: factor ID; publisher; norm or method reference; type (`operational_average`, `hourly_average`, `residual_mix`, `supplier_specific`, `marginal_operating`, `combined_margin`, `lifecycle`); basis (generation or consumption, net or gross, direct or lifecycle, losses included or not); gases and `gwp_set`; system or zone; period with UTC bounds and source time zone; value as a decimal string with unit; publication date; retrieval time; source URL; SHA-256 of the artefact; licence flags; status (provisional, final, superseded) with a pointer to the version replaced.
3. **Never overwrite a factor.** Revisions are new versions. Evidence: three 2024 values for the SEN; the IEA corrigendum.
4. **Allowed-use rules as code.** Each type carries the claim kinds it may support, from section 3. A marginal or margin factor may only feed a separately labelled estimate.
5. **Chile defaults.** Operational factor for location-based views. Residual factor only for consumption without instruments. No zero factor on the strength of a QWATT record.
6. **Hourly view, if needed.** Compute an hourly average from SIP generation and published per-fuel factors, label it "QWATT estimate, not official", publish method, inputs and hashes, and reconcile monthly against the Ministry's factor, showing the difference.
7. **Time handling.** SIP hours are local with 24 rows per day; convert to UTC intervals and re-fetch late data.
8. **Licence gate.** Ember can be shown with attribution [S50]. Official Chilean factors are public, but the portal's reuse terms are TO VERIFY. IEA, WattTime and Electricity Maps API values need written permission before public or on-chain use.
9. **Keep the site vocabulary guard.** An emissions view belongs in a separate, labelled module until the project decides to change that policy [L].

**What QWATT must not claim**

- That a QWATT record avoids, reduces or offsets emissions, or equals a quantity of tCO2e. Avoided-emission figures are project estimates that need a baseline tool, validation and verification.
- That a consumer has zero-emission electricity because of a QWATT record. The Chilean residual factor recognises only RENOVA-traced generation [S2].
- That a factor computed by QWATT is official, certified or "the SEN factor".
- That an official hourly or marginal factor exists for Chile. None was found.
- That lifecycle figures (Ember, IPCC) and operational figures (Ministry) are comparable.
- That an hourly matching score is a Scope 2 result. The revision is not adopted.

**What needs an external party**

- Ministerio de Energía: published factors and the full method. Coordinador: SIP key and terms, RENOVA data. MMA HuellaChile: which factor to use per reporting year.
- WattTime, Electricity Maps, IEA: data licences.
- Any avoided-emission quantity intended for credits: the methodology owner, an accredited validation and verification body, and the host-country authority [M].
- An independent verifier for any emissions statement a QWATT user wants assured [M].
- Legal review of data licences before redistribution.

## 8. TO VERIFY

1. Full text of Res. Ex. 61/2026: formulas, gases, GWP set, data providers, imports, losses, storage, entry into force, and treatment of generation claimed through I-REC(E). Who: Ministerio de Energía; Diario Oficial CVE 2875848.
2. Official operational and residual values for 2021–2025, and whether the Energía Abierta series was restated. Who: Ministerio de Energía; CNE.
3. Why Coordinador and Ministry values differ (2023: 0.2384 against 0.2421; 2025: 0.2232 against about 0.247). Who: Coordinador; Ministerio de Energía.
4. Whether an hourly or marginal factor is published or planned. Who: Coordinador; Ministerio de Energía.
5. SIP API terms of use, key conditions, rate limits and redistribution rights. Who: Coordinador.
6. Plant-level emissions or heat-rate data for hourly factors, for example the SMA information system for thermal plants (Res. Ex. 1093/2016) [S62]. Who: SMA; Coordinador.
7. Current HuellaChile factor table or database (whether 2024 and 2025 editions exist and restate earlier years), its GWP set and its instruction after Res. Ex. 61. Who: MMA HuellaChile.
8. Energía Abierta licence and API [S63]. Who: CNE.
9. I-TRACK dashboard values for Chile, method version, licence, and relationship with RENOVA. Who: I-TRACK Foundation; the I-REC(E) issuer for Chile (r2 identifies SCX).
10. WattTime: Chile region codes, model version, commercial terms. Who: WattTime.
11. Electricity Maps: Chile data quality tier, dataset licence, API terms. Who: Electricity Maps.
12. IEA: current terms for emission factors, price, Chile in the monthly package, method. Who: IEA.
13. IFI dataset: confirm v3.2 is the latest and its year label (2021 or 2022); Chile values. Who: the IFI working group through the UNFCCC secretariat.
14. TOOL07 operating-margin options and default weights; A6.4-AMT-007 v02.0 adoption date and defaults; any current official combined-margin factor for Chile. Who: UNFCCC documents; Ministerio de Energía.
15. IPCC Annex III values for PV and hydro, UNECE regional scope and update date, NREL medians. Who: the source documents.
16. GWP values tagged [M]. Who: IPCC AR5 Table 8.A.1 and AR6 Table 7.15.
17. GHG Protocol Scope 2 schedule after October 2026. Who: GHG Protocol.
18. Whether a supplier disclosure rule with emission rates exists in Chile. Who: CNE; Ministerio de Energía.
19. Latin American country values and their legal status. Who: MCTI and MME (Brazil); SEMARNAT and SENER (Mexico); UPME (Colombia); Secretaría de Energía (Argentina).
20. Whether the Climate Transparency Report ended after 2022. Who: Climate Transparency.

## 9. Source register

| ID | Title | Publisher | URL | Publication/version date | Date verified | Retrieval status |
|---|---|---|---|---|---|---|
| F1 | owid-energy-data.csv (Chile rows) | Our World in Data | https://raw.githubusercontent.com/owid/energy-data/master/owid-energy-data.csv | data updated 2026-04-27 | 2026-12-30 | FETCHED |
| F2 | owid-energy-codebook.csv | Our World in Data | https://raw.githubusercontent.com/owid/energy-data/master/owid-energy-codebook.csv | TO VERIFY | 2026-12-30 | FETCHED |
| F3 | energy-data README | Our World in Data | https://raw.githubusercontent.com/owid/energy-data/master/README.md | archived 2026-12-15 | 2026-12-30 | FETCHED |
| F4 | config/zones/CL-SEN.yaml | Electricity Maps | https://raw.githubusercontent.com/electricitymaps/electricitymaps-contrib/master/config/zones/CL-SEN.yaml | master bb16db2; file date TO VERIFY | 2026-12-30 | FETCHED |
| F5 | parsers/CL.py | Electricity Maps | https://raw.githubusercontent.com/electricitymaps/electricitymaps-contrib/master/electricitymap/contrib/parsers/CL.py | 2026-12-08 | 2026-12-30 | FETCHED |
| F6 | config/defaults.yaml | Electricity Maps | https://raw.githubusercontent.com/electricitymaps/electricitymaps-contrib/master/config/defaults.yaml | master bb16db2; file date TO VERIFY | 2026-12-30 | FETCHED |
| F7 | README (licence statement) | Electricity Maps | https://raw.githubusercontent.com/electricitymaps/electricitymaps-contrib/master/README.md | TO VERIFY | 2026-12-30 | FETCHED |
| F8 | Pull request 8942, CL-SEN production from the SIP API | Electricity Maps | https://github.com/electricitymaps/electricitymaps-contrib/pull/8942 | opened 2026-11-09; merged 2026-12-08 | 2026-12-30 | FETCHED |
| F9 | watttime-python-client README | WattTime | https://raw.githubusercontent.com/WattTime/watttime-python-client/main/README.md | TO VERIFY | 2026-12-30 | FETCHED |
| F10 | Pull request 89, "Chile: factor de emisión del SEN 2025" (third party, secondary) | GitHub user repository | https://github.com/CarlosSalasMacias/CIRCULA/pull/89 | 2026-12-09 | 2026-12-30 | FETCHED |
| F11 | Commit history of parsers/CL.py | Electricity Maps | https://github.com/electricitymaps/electricitymaps-contrib/commits/master/electricitymap/contrib/parsers/CL.py | latest commit 2026-12-08 | 2026-12-30 | FETCHED |
| S1 | Resolución 61 Exenta, Ministerio de Energía (page opened; text did not render) | Biblioteca del Congreso Nacional | https://www.bcn.cl/leychile/navegar?idNorma=1228635 | signed 2026-09-17; published 2026-09-29 | 2026-12-30 | SNIPPET |
| S2 | Diario Oficial No. 44.561, CVE 2875848 | Diario Oficial de la República de Chile | https://www.diariooficial.interior.gob.cl/publicaciones/2026/09/29/44561/01/2875848.pdf | 2026-09-29 | 2026-12-30 | SNIPPET |
| S3 | Factor de emisiones GEI del Sistema Eléctrico Nacional | Ministerio de Energía | https://energia.gob.cl/node/20185 | TO VERIFY | 2026-12-30 | SNIPPET |
| S4 | Factores de emisión nivel básico (0624) | HuellaChile, MMA | https://huellachile.mma.gob.cl/wp-content/uploads/2024/07/HuellaChile-DCC-Factores-de-emision-nivel-basico_0624.pdf | 2024-06-04 | 2026-12-30 | SNIPPET |
| S5 | Factores de emisión nivel básico v3 | HuellaChile, MMA | https://huellachile.mma.gob.cl/wp-content/uploads/2024/11/HuellaChile-DCC-Factores-de-emision-nivel-basico_v3.pdf | 2024-11-28 | 2026-12-30 | SNIPPET |
| S6 | Contratos de energía renovable y emisiones por energía importada | HuellaChile, MMA | https://huellachile.mma.gob.cl/wp-content/uploads/2025/04/HuellaChile-Contratos-de-energia-renovable-y-emisiones-por-energia-importada-01092023.pdf | 2023-09-01 | 2026-12-30 | SNIPPET |
| S7 | Webinar presentation | HuellaChile, MMA | https://huellachile.mma.gob.cl/wp-content/uploads/2025/06/PPT-HuellaChile-Webinar-10062025.pdf | 2025-06-10 | 2026-12-30 | SNIPPET |
| S8 | Emisiones de GEI asociadas a la minería del cobre al año 2024 | Cochilco | https://www.cochilco.cl/web/download/991/2025/15305/emisiones-de-gases-de-efecto-invernadero-asociadas-a-la-mineria-del-cobre-al-ano-2024.pdf | 2025; TO VERIFY | 2026-12-30 | SNIPPET |
| S9 | Sistema eléctrico redujo 21% sus emisiones en 2023 | Coordinador Eléctrico Nacional | https://www.coordinador.cl/novedades/sistema-electrico-redujo-21-sus-emisiones-en-2023-y-se-espera-que-siga-creciendo-participacion-de-energia-renovable-variable/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S10 | Reporte Energético, diciembre 2025 | Coordinador Eléctrico Nacional | https://www.coordinador.cl/wp-content/uploads/2025/12/CEN_Reporte_Energetico_SEN_Dic25_v2.pdf | 2025-12 | 2026-12-30 | SNIPPET |
| S11 | RENOVA: energía renovable certificada alcanza 23.033 GWh (press) | electromineria.cl | https://electromineria.cl/plataforma-renova-energia-renovable-certificada-23033-gwh-mineria-2025/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S12 | Más de 200 empresas reciben reconocimiento RENOVA (press) | reporteminero.cl | https://www.reporteminero.cl/noticia/noticias/2024/10/mas-200-empresas-reciben-reconocimiento-renova | 2024-10 | 2026-12-30 | SNIPPET |
| S13 | TOOL07 v07.0, Tool to calculate the emission factor for an electricity system | UNFCCC CDM | https://cdm.unfccc.int/methodologies/PAmethodologies/tools/am-tool-07-v7.0.pdf | v07.0, 2018-08-31 | 2026-12-30 | SNIPPET |
| S14 | CDM tools reference list | UNFCCC CDM | https://cdm.unfccc.int/Reference/tools/index.html | TO VERIFY | 2026-12-30 | SNIPPET |
| S15 | A6.4-AMT-007 methodology page | UNFCCC | https://www.unfccc.int/process-and-meetings/the-paris-agreement/article-6/article-64-pacm/mechanism-process/methodologies/a64-amt-007-emissions-from-electricity-generation-and-consumption | v01.0 valid from 2026-02-20 | 2026-12-30 | SNIPPET |
| S16 | A6.4-AMT-007 v02.0 | UNFCCC | https://unfccc.int/sites/default/files/resource/A6.4-AMT-007-v02.0.pdf | v02.0, in force 2026-10-09 | 2026-12-30 | SNIPPET |
| S17 | Methodological Expert Panel workplan (A6.4-SBM023-A03) | UNFCCC | https://unfccc.int/sites/default/files/resource/A6.4-SBM023-A03_.pdf | v04.0; date TO VERIFY | 2026-12-30 | SNIPPET |
| S18 | IFI TWG list of methodologies | UNFCCC | https://unfccc.int/node/183488 | lists "2021 v3.2"; date TO VERIFY | 2026-12-30 | SNIPPET |
| S19 | Methodological approach for the common default grid emission factor dataset (AHG-001) | IFI TWG | https://unfccc.int/sites/default/files/resource/IFITWG_Methodological_approach_to_common_dataset.pdf | v01.1, 2022-01 | 2026-12-30 | SNIPPET |
| S22 | Emissions Factors 2026 product page | IEA | https://www.iea.org/data-and-statistics/data-product/emissions-factors-2026 | 2026 edition; corrigendum 2026-11-19 | 2026-12-30 | SNIPPET |
| S24 | Terms of Use for Non-CC Material | IEA | https://www.iea.org/files/26154335-04c9-4f70-9612-0bfbf8b9d09c/TermsofUseforNon-CCMaterial-2Dec2026.pdf | 2026-12-02 | 2026-12-30 | SNIPPET |
| S25 | Emissions Factors Package, subscription | IEA | https://www.iea.org/data-and-statistics/data-product/emissions-factors-package-subscription | TO VERIFY | 2026-12-30 | SNIPPET |
| S26 | Real-Time Emissions Factors product page | IEA | https://www.iea.org/data-and-statistics/data-product/real-time-emissions-factors | latest dataset 2026-04-28 | 2026-12-30 | SNIPPET |
| S27 | The methodology behind our latest global data expansion | WattTime | https://watttime.org/news-and-insights/the-methodology-behind-our-latest-global-data-expansion/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S28 | Release notes | WattTime | https://watttime.org/data-science/release-notes/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S29 | About marginal emissions (API documentation) | Electricity Maps | https://app.electricitymaps.com/docs/guides/about-marginal-emissions | TO VERIFY | 2026-12-30 | SNIPPET |
| S30 | Terms of Use | Electricity Maps | https://electricitymaps.com/terms-of-use | TO VERIFY | 2026-12-30 | SNIPPET |
| S31 | Academic data access and availability | Electricity Maps | https://help.electricitymaps.com/en/articles/13168512-academic-data-access-and-availability | TO VERIFY | 2026-12-30 | SNIPPET |
| S33 | GHG Protocol Scope 2 Guidance | GHG Protocol (WRI, WBCSD) | https://ghgprotocol.org/sites/default/files/2023-03/Scope 2 Guidance.pdf | 2015 | 2026-12-30 | SNIPPET |
| S34 | Scope 2 Market-based Method Update: From 2025-2026 Public Consultation to Current Status | GHG Protocol | https://ghgprotocol.org/blog/scope-2-market-based-method-update-2025-2026-public-consultation-current-status | 2026; TO VERIFY | 2026-12-30 | SNIPPET |
| S35 | S2 Market-Based Method Update | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-10/S2-Market-Based-Method-Update-20261006.pdf | 2026-10-06 | 2026-12-30 | SNIPPET |
| S36 | Scope 2 Public Consultation, Summary of Feedback, Executive Summary | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-07/S2-ExecutiveSummary-PublicConsultation%20ummaryofFeedback-2026.07.29.pdf | 2026-07-29 | 2026-12-30 | SNIPPET |
| S37 | Public consultations now open: Scope 2 and electricity sector consequential accounting | GHG Protocol | https://ghgprotocol.org/blog/release-ghg-protocol-opens-public-consultations-scope-2-and-electricity-sector-consequential | 2025-10; exact date TO VERIFY | 2026-12-30 | SNIPPET |
| S38 | IPCC Global Warming Potential Values | GHG Protocol | https://ghgprotocol.org/sites/default/files/2024-08/Global-Warming-Potential-Values %28August 2024%29.pdf | v2.0, 2024-08-07 | 2026-12-30 | SNIPPET |
| S39 | GHG Protocol reporting considerations, chapter 5 (section 5.6 listed in results; exact section TO VERIFY) | Deloitte | https://dart.deloitte.com/USDART/home/publications/deloitte/additional-deloitte-guidance/greenhouse-gas-protocol-reporting-considerations/chapter-5-ghg-protocol-scope-2/5-6-process-for-calculating-ghg | TO VERIFY | 2026-12-30 | SNIPPET |
| S40 | Common metrics | UNFCCC | https://unfccc.int/process-and-meetings/transparency-and-reporting/methods-for-climate-change-transparency/common-metrics | TO VERIFY | 2026-12-30 | SNIPPET |
| S41 | Amendments to Greenhouse Gas Emissions Disclosures (IFRS S2) | ISSB, IFRS Foundation | https://www.ifrs.org/content/dam/ifrs/publications/amendments/english/2025/issb-2025-1-amendments-ifrs-s2.pdf | 2025-12-11 | 2026-12-30 | SNIPPET |
| S42 | AR5 WGIII Annex III: Technology-specific cost and performance parameters | IPCC | https://www.ipcc.ch/site/assets/uploads/2018/02/ipcc_wg3_ar5_annex-iii.pdf | 2014 | 2026-12-30 | SNIPPET |
| S43 | AR6 WGI Chapter 7 Supplementary Material | IPCC | https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_Chapter07_SM.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S44 | Life Cycle Assessment of Electricity Generation Options | UNECE | https://www.un-ilibrary.org/content/books/9789210014854 | 2021; update TO VERIFY | 2026-12-30 | SNIPPET |
| S45 | Life Cycle Greenhouse Gas Emissions from Electricity Generation: Update (NREL/FS-6A50-80580) | NREL | https://www.nrel.gov:443/docs/fy21osti/80580.pdf | 2021 | 2026-12-30 | SNIPPET |
| S46 | Yearly Electricity Data | Ember | https://ember-energy.org/data-catalogue/yearly-electricity-data/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S47 | Ember electricity data methodology | Ember | https://files.ember-energy.org/public-downloads/ember_electricity_data_methodology.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S48 | Ember India data methodology | Ember | https://ember-energy.org/app/uploads/2024/11/Ember-India-Data-Methodology.pdf | 2024-11; TO VERIFY | 2026-12-30 | SNIPPET |
| S49 | Ember API | Ember | https://ember-energy.org/data/api | TO VERIFY | 2026-12-30 | SNIPPET |
| S50 | Creative Commons | Ember | https://ember-climate.org/creative-commons | TO VERIFY | 2026-12-30 | SNIPPET |
| S51 | Launch of the residual mix dashboard for all I-REC(E) markets | I-TRACK Foundation | https://www.trackingstandard.org/launch-of-the-residual-mix-dashboard-for-all-i-rece-markets/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S52 | Residual Mix methodology for I-REC issuing countries (OR.15.23) | NORSUS | https://www.trackingstandard.org/wp-content/uploads/NORSUS-Residual-Mix-Methodology_OR15.23.pdf | 2023 | 2026-12-30 | SNIPPET |
| S53 | Residual Mix calculation for three I-REC issuing countries (OR.16.23) | NORSUS | https://www.trackingstandard.org/wp-content/uploads/NORSUS_Country-cases_Residual-Mix_Open_OR16.23.pdf | 2023 | 2026-12-30 | SNIPPET |
| S54 | European Residual Mix calculation methodology V1.2 | AIB | https://www.aib-net.org/sites/default/files/assets/facts/residual-mix/2022/RM%20EAM%20IB%20Calculation%20Methodology%20V1_2.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S55 | Climate Transparency Report 2022 | Climate Transparency | https://www.climate-transparency.org/g20-climate-performance/g20report2022 | 2022-10-20 | 2026-12-30 | SNIPPET |
| S56 | Chile: assumptions | Climate Action Tracker | https://climateactiontracker.org/countries/chile/assumptions/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S57 | MME prorroga consulta pública sobre fatores de emissão de CO2 do setor elétrico (title taken from the URL) | Ministério de Minas e Energia (Brazil) | https://www.gov.br/mme/pt-br/assuntos/noticias/dezembro-26/mme-prorroga-consulta-publica-sobre-fatores-de-emissao-de-co2-do-setor-eletrico | 2026-12 | 2026-12-30 | SNIPPET |
| S58 | Brasil reduz intensidade de carbono na geração elétrica (press) | cenarioenergia.com.br | https://cenarioenergia.com.br/2025/06/13/brasil-reduz-intensidade-de-carbono-na-geracao-eletrica-com-inclusao-de-novas-renovaveis-na-base-de-calculo-oficial/ | 2025-06-13 | 2026-12-30 | SNIPPET |
| S59 | Aviso, factor de emisión eléctrico, COA 2026 (title taken from the file name) | Gobierno de México | https://www.gob.mx/cms/uploads/attachment/file/1081506/aviso_factor_de_emision_electrico_coa_2026.pdf | 2026-05-29 per snippet; TO VERIFY | 2026-12-30 | SNIPPET |
| S60 | Resolución 000085 de 2026 | UPME (Colombia) | https://docs.upme.gov.co/Normatividad/085_2026.pdf | 2026-02-23 | 2026-12-30 | SNIPPET |
| S61 | Cálculo del Factor de Emisión de CO2 de la Red Argentina de Energía Eléctrica | Secretaría de Energía (Argentina) | https://datos.gob.ar/ar/dataset/energia-calculo-factor-emision-co2-red-argentina-energia-electrica | TO VERIFY | 2026-12-30 | SNIPPET |
| S62 | Resolución Exenta 1093/2016, Sistema de Información Centrales Termoeléctricas | Superintendencia del Medio Ambiente | https://transparencia.sma.gob.cl/doc/resoluciones/RESOL_EXENTA_SMA_2016/RESOL%20EXENTA%20N%201093%20SMA.PDF | 2016 | 2026-12-30 | SNIPPET |
| S63 | Energía Abierta: datos abiertos para ideas ciudadanas | Ministerio de Energía | https://energia.gob.cl/node/19744 | TO VERIFY | 2026-12-30 | SNIPPET |
| S64 | Release of ResidualMix.org (title only) | I-TRACK Foundation | https://www.trackingstandard.org/?p=15369 | TO VERIFY | 2026-12-30 | SNIPPET |
| S65 | Recursos (material de apoyo) | HuellaChile, MMA | https://huellachile.mma.gob.cl/recursos-material-de-apoyo/ | TO VERIFY | 2026-12-30 | SNIPPET |
| M1 | G20 membership (Chile not a member) | — | — | TO VERIFY | 2026-12-30 | MEMORY |
| M2 | AR5 CH4 = 28; AR6 fossil CH4 = 29.8; PV 48 and 41 in IPCC Annex III | IPCC | — | TO VERIFY | 2026-12-30 | MEMORY |
| M3 | TOOL07 operating-margin options and weights; accreditation of validation and verification bodies for crediting | UNFCCC | — | TO VERIFY | 2026-12-30 | MEMORY |
| M4 | HuellaChile is a voluntary programme | MMA | — | TO VERIFY | 2026-12-30 | MEMORY |

Local evidence [L]: `QWATT:ops/site.test.js:324` and `:373` (carbon vocabulary rule); `QWATT:README.md:73` ("not a carbon credit"); `QWATT:docs/VERIFICATION-MODEL.md:174` and `:207`. A search of both repositories for emission, CO2, carbon and GWP terms outside dependencies found only disclaimers and that rule.
