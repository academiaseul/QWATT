# r3 — International energy attribute certificate frameworks: findings for QWATT

Research date: 2026-12-30 (UTC). Scope: I-TRACK Standard, I-REC(E), EU Guarantees of Origin, EN 16325, AIB/EECS, US RECs (state RPS, tracking systems, Green-e, FTC Green Guides), hourly developments.

## 0. Method and evidence limits (read first)

- WebSearch worked. WebFetch could not open primary pages: `www.trackingstandard.org` and `www.xpansiv.com` failed with `getaddrinfo ENOTFOUND` (hosts outside this session's network allowlist). Following the tool's guidance, no further hosts were probed. `www.bcn.cl` returned only a page shell; its data endpoints returned HTTP 401.
- Consequence: **every web source below is SNIPPET-level** (text of the indexed page as returned by the search tool), not a reading of the page. Quoted wording is as it appeared in search-result text; it may be truncated and was not compared with the primary page.
- Exceptions read on disk (FETCHED, relevant sections): the M-RETS/CleanCounts documentation repositories and the Project Origin docs repository, cloned from github.com (allowlisted host) and kept in `study-workspace/findings/r3-evidence/`.
- Disclosure: the clones were first downloaded to a scratch directory outside the findings directory, which the task named as the only write location. They were then moved to the evidence folder above and the scratch directory was removed. They hold downloaded reference text only.
- Self-check run before delivery: every direct quotation before the source register and every register URL was matched by script against this session's search-result text or the files on disk; version numbers and dates were spot-checked the same way.
- Tags: `[OBS path:line]` = file read on disk (relative paths are under the evidence folder; a bare `index.md` means `mrets-ops/index.md`); `[S#]` = source register ID; `[INF]` = my inference; `TO VERIFY (V#)` = unresolved, see section 4.
- To upgrade SNIPPET to FETCHED, the session network must allow at least: www.trackingstandard.org, www.xpansiv.com, evident.app, www.scx.cl, eur-lex.europa.eu, www.aib-net.org, www.cencenelec.eu, www.green-e.org, www.ecfr.gov, www.pjm-eis.com, nepoolgis.com, www.wecc.org, energytag.org.
- Nothing was modified in either repository; no transaction was sent to any network.

QWATT baseline on disk: 5-minute interval records `[OBS QWATT:README.md:36]`; "not a renewable energy certificate (REC), and not a carbon credit" `[OBS QWATT:README.md:73]`; units with "no price, no holder and no transfer path" whose retirement "conveys no certificate, credit or environmental attribute" `[OBS soroban:README.md:9-10]` `[OBS soroban:docs/TOKEN-POLICY.md:31]`.

## 1. Summary

| Framework | Nature | Current version (date) | Applies to QWATT directly | Evidence from a third-party technology platform |
|---|---|---|---|---|
| I-TRACK Standard | Private governance standard | v1.1 (rev. 1 Apr 2025) | No | No defined upstream role found; downstream "Platform Operator" needs accreditation |
| I-REC(E) Product Code | Private product code (Evident/Xpansiv) | v1.13 (12 Jun 2025) | No | Only at the Issuer's discretion, with independent verification |
| EU GO, Dir. 2018/2001 Art. 19 (as amended by 2023/2413) | EU law | Amending directive published Oct 2023; transposition due 21 May 2025 | No (Chile is a third country) | No: issuing bodies designated by Member States |
| EN 16325 | European standard | EN 16325:2025 (published mid-2025) | No | Not applicable |
| AIB / EECS Rules | Association rules | Release 8, v1.12 or v1.13 (24/25 Nov 2026) — conflict | No | No: Authorised Measurement Body only |
| US RECs (state RPS) | State law | 27 states + DC (2026) | No | Only through registry-defined reporting roles |
| US tracking systems | Registry operating rules | Per registry | No | Yes in defined roles (QRE, Third-Party Reporter), by agreement |
| Green-e | Voluntary certification | US/Canada v4.6 (11 Aug 2026); Chile v1.0 (5 Aug 2019) | No | No: approved tracking systems plus annual audit |
| FTC Green Guides | US federal guidance | 2012 text; review open since Dec 2022 | Only if claims are made in US commerce | Not applicable |

## 2. Fixed blocks

### A. I-TRACK Foundation — International Attribute Tracking Standard

- **Purpose.** Governance document owned by the I-TRACK Foundation (formerly International REC Standard Foundation; rename effective December 2023 [S14]). It sets how attribute-tracking markets are run and how "market facilitators" are accredited. It does not define products; Product Codes do [S2, S7].
- **Structure** [S2, S4, S5, S7, S9, S13]:
  1. The Standard (principles, roles, accreditation, change management).
  2. Product Codes, each with a Code Manager: I-REC(E) electricity (Evident); I-TRACK(G) biogas (Global Gas Tracking; Chile approved 30 Nov 2026 [S16]); I-TRACK(HX) hydrogen (Avance Lab); I-TRACK(CDR) (C-Capsule). I-TRACK(E) labels electricity certificates from non-renewable sources [S13].
  3. Accreditation by the Foundation Board of Code Managers, Registry Operators, Issuers and Platform Operators [S4, S5].
- **Roles** (as worded in retrieved text):
  - Code Manager: implements the Standard into services for a Product Code [S7].
  - Registry Operator: "maintains the core records and technical infrastructure"; appointed by the Code Manager [S4].
  - Issuer: independent; "responsible for processing Production Facility registrations, as well as Issue Requests"; verifies data [S2, S8]. GCC is the default issuer where no local one exists [S8].
  - Platform Operator: "An Entity responsible for providing and operating a Platform"; an "optional organization that enable visualization, trading, market, or other facilitation infrastructure to market players" [S2, S4].
  - Registrant: "the only party that can register a production device with the local Issuer and requests the issuance of I-REC(E)" [S6].
  - Participant: holds trade or redemption accounts in the registry [S6, S22].
  - Production Auditor: "An Entity whose role it is to verify the measured volume of eligible production stated in an Issue Request" [S2].
- **Geographic applicability.** Countries where the Foundation has authorised issuance; I-REC(E) "operational in 75 countries with 28 active ... Accredited Issuers" [S15].
- **Current status and version.** v1.0 dated 1 April 2021; v1.1 "Revision Date: 1 April 2025", release announced 2 April 2025 after a consultation closed 30 November 2023 [S1, S2]. Searches found no later version or open consultation (negative result; TO VERIFY V1).
- **Mandatory or voluntary.** Voluntary private standard; binding by contract on accredited entities and registry users.
- **Applies to QWATT directly?** No. QWATT holds none of the roles.
- **Requires an accredited/authorized organization?** Yes for Code Manager, Registry Operator, Issuer and Platform Operator. The electricity code states "All Platforms connected with the Registry must be Accredited to the Standard" [S17].
- **Creates market-recognized environmental attributes?** Not itself; certificates issued under an accredited Product Code do.
- **What "accredited platform" means** [S3, S4, S11, S23, S24]:
  - Process: Preliminary Report Form to the secretariat; Platform Operator Accreditation Agreement; a published disclosure report on integration with the registry.
  - Fees from 1 January 2026: EUR 15,000 initial (year 1) and EUR 5,000 annual from year 2, excluding taxes [S3]. Platform redemption surcharge EUR 0.02 / USD 0.03 per MWh [S24]; the 2027 memo adds API pricing options including a EUR 10,000 flat annual subscription [S23].
  - Effect: the platform is "in direct connection with the Accredited Product Registry". Accreditation "does not constitute an endorsement or guarantee of the quality of the Platform Operator's products or services"; it is reviewed periodically and can be revoked [S3].
  - Scope: platform functions sit downstream of issuance [INF from the role definition]. One published platform report states: "The creation of another tradable instrument (by tokenization, for example) is, by default, forbidden" [S11].
- **Third-party platform evidence (can a technology provider connect?).** Two documented routes: (i) accredited Platform Operator; (ii) a Participant integrating its own systems through the registry API (API onboarding fee; separate fee structure for "Participant API users") [S23]. A Foundation "Guidance on API use and Platform Accreditation" (updated 30-01-2026) exists; its text was not retrieved [S10] (TO VERIFY V7). Neither route makes the provider a source of issuance evidence [INF]. No retrieved document defines an accredited role for an upstream metering or evidence provider (TO VERIFY V2).
- **QWATT could:** seek Platform Operator accreditation, or serve a Participant through the API, if it ever handled certificates. **Could not:** issue, tokenize, or present accreditation as endorsement. Regional precedent: the accredited-entities page lists Cero Trade, a "digital platform for the custody, trading and redemption of renewable energy certificates (I-REC(E)) from Latin America" [S5]; see the sibling file r2-renova-irec-latam.md.
- **Technical requirements QWATT should implement.** None are imposed. Alignment: separate roles in the data model (owner, registrant, independent verifier, data provider); UTC timestamps, since the code defines UTC as "a time standard by which the Core Records are to be timestamped" [S17, S18].
- **Enacted vs proposed/consultation/voluntary guidance.** In force: Standard v1.1. Draft, under review: cross-border electricity trade (CBET) framework [S16b]. Nothing else found in consultation.

### B. I-REC(E) Product Code — "I-REC Code for Electricity"

- **Purpose.** Operating rules for registration of production facilities, issuance, transfer and redemption of I-REC(E) certificates.
- **Geographic applicability.** Authorised issuance countries, including Chile. Issuer for Chile: Santiago Climate Exchange (SCX), since 2018 [S8, S27].
- **Current status and version.** v1.13, released 12 June 2025; owner and Code Manager Evident Ev Limited [S17]. Xpansiv acquired Evident in November 2025; forms now say "Xpansiv I-REC Registry" [S19, S25]. Subsidiary documents: SF-02 Production Facility Registration v1.4.1 and SF-04 Issue Request v1.2.1 (both 21 November 2025); SD-02 Technologies and Fuels v3.0 (20 November 2025) [S19, S20]. No v1.14 found (TO VERIFY V1).
- **Device registration** [S17, S20, S21, S26]:
  - Done by a Registrant with the local Issuer; the Registrant need not own the facility but must document authority.
  - Valid five years; the Issuer may set an earlier expiry. An eligible production period may not end after the registration end date (secondary commentary on v1.13).
  - Production Groups: at most 50 facilities, one technology (v1.13). v1.11 capped a group at 5 MW; whether that cap remains is TO VERIFY (V3). Issuers are not obliged to support groups.
  - Group registration lists a meter ID and meter type per installation; names and meter IDs on issue requests "must match" the registration [S19].
- **Issuance evidence** [S17, S18, S19]:
  - For a facility connected to a national grid, settlement metering data is the expected evidence.
  - Metering data not validated through settlement "may be accepted at the discretion of the Issuer".
  - Otherwise the Issuer may agree an alternative independent verification with the Registrant.
  - "measurement evidence ... for a Production Period must be gathered and validated by an independent party"; "An independent party must be nominated to act as Production Auditor". Where settlement data is used, the settlement system operator is deemed the Production Auditor (v1.11 wording).
  - SF-04 evidence types: settlement metering data, non-settlement metering data, measured volume transfer documentation; it has a Production Auditor section.
  - Who attests: the Registrant submits and declares; the Issuer verifies. In Chile the counterparty signs that the electricity "has not been, and will not be, submitted under any other energy attribute tracking" [S12].
- **Issuance frequency** [S17, S21]: no minimum or maximum frequency found. Requests are per Production Period (start date, end date); periods for one device cannot overlap; a request should not span more than one calendar month unless data is only available that way. Deadlines: January–June production by 31 May of the following year; July–December by 30 September of the following year (issuer windows may be tighter; TO VERIFY V6).
- **Hourly or sub-hourly time-stamping.** Not found as native issuance. Retrieved text shows date-level production periods, UTC-stamped core records, and volumes recordable "using six decimal places to allow recording amounts to the Wh level" [S21]. Hourly claims are offered as a layer by third parties: EnergyTag says the I-REC Standard is "enabling hourly Granular Certificates in over 50 countries"; Granular Energy's scheme protocol lists Evident I-REC under EnergyTag "Config 3" (granular certificates based on cancelled certificates) [S28, S29]. The Foundation endorsed EnergyTag's scheme standard [S15b]. TO VERIFY (V4).
- **Storage rules** [S17 §8.5.2]: storage devices "will not be registered as Production Facilities"; no I-REC(E) for discharge; I-REC(E) may be redeemed to cover storage losses; conversion losses into another product must be covered by redeemed I-REC(E).
- **Chile specifics** [S12, S26]: voluntary market, "no specific regulations limiting the issuance of I-RECs"; no country-specific exclusions; issuance "separated from legal compliance instruments". The report names RENOVA, the Coordinador Eléctrico Nacional's registry, as the local initiative and mentions a planned national metaregistry. One search summary reads the report as requiring a choice between I-REC(E) and RENOVA for the same generation; the sentence was truncated elsewhere (TO VERIFY V5). SCX FAQ: an I-REC "cannot be issued without including avoided emissions, carbon offsets or a similar MBI".
- **Mandatory or voluntary.** Voluntary.
- **Applies to QWATT directly?** No. It binds Registrants, Participants, Issuers and Platforms.
- **Requires an accredited/authorized organization?** Yes: accredited Issuer (SCX) and accredited registry.
- **Creates market-recognized environmental attributes?** Yes: I-REC(E).
- **Third-party platform evidence.** No standing recognition. For grid-connected plants the expected evidence is settlement data, so QWATT's meter-side 5-minute records would be corroborating, not primary [INF]. For non-settlement metering, acceptance is the Issuer's decision and needs independent verification. The 2027 fee memo lists "Access to digital meter readings via API or similar data service" at no cost and says "Device and Metering data must be provided via API or similar data service" [S23]; whose data service qualifies, and under what agreement, was not retrieved (TO VERIFY V2).
- **QWATT could:** produce evidence packs a Registrant hands to SCX. **Could not:** issue, represent or tokenize I-REC(E); call itself accredited.
- **Technical requirements QWATT should implement** (to be usable as supporting evidence): registry device ID, installation name and meter ID exactly as registered; production period start/end; calendar-month roll-ups; Wh base unit with MWh six-decimal export; evidence class per reading (settlement, non-settlement meter, other); non-overlap checks per device.
- **Enacted vs proposed/consultation/voluntary guidance.** In force: v1.13 and forms; fee structures 2026 (v2.4) and 2027 (v1.3) published. Nothing in consultation found.

### C1. EU Guarantees of Origin — Directive (EU) 2018/2001 Art. 19, as amended by Directive (EU) 2023/2413

- **Purpose.** Statutory tracking instrument for energy-origin disclosure: a supplier that must show its renewable share under the energy-mix disclosure rules does so using GOs, with listed exceptions such as the residual mix (Art. 19(8), paraphrased from the retrieved summary) [S31].
- **Geographic applicability.** EU Member States. AIB membership spans "EU, EEA and Energy Community member states" [S45]; legal status of the amended Directive outside the EU was not checked.
- **Current status and version.** Amending directive published 31 October 2023 (date from one secondary source); transposition due 21 May 2025; letters of formal notice to 26 Member States reported for mid-2025; a June 2026 secondary update says only five Member States had transposed [S30, S38] (TO VERIFY V8).
- **Article 19 content** [S30, S31, S32]:
  - Member States may refrain from issuing GOs for production that received support; GOs may be issued for non-renewable sources.
  - Standard size 1 MWh; "where appropriate" divisible into fractions that are a multiple of 1 Wh.
  - Simplified registration and reduced fees for installations under 50 kW and renewable energy communities.
  - Valid for transactions for 12 months after production; cancellation at the latest six months after validity ends.
  - Art. 19(5): designated bodies "shall not have overlapping geographical responsibilities, and shall be independent of production, trade and supply activities". Art. 19(6): requirements comply with EN 16325.
  - Art. 19(7)(a): start and end dates of production "may be specified" at hourly or sub-hourly interval for renewable gas, heating and cooling, and "in accordance with the imbalance settlement period" for electricity. Optional.
  - Art. 19(11): third-country GOs are not recognised unless the Union has a mutual recognition agreement and energy is directly imported or exported.
- **National issuing bodies** (examples only): CNMC (Spain), ILR (Luxembourg), CREG (Belgium), OTE (Czechia) and EEX (France, gas) appear in AIB domain-protocol document titles [S87]; Energinet (Denmark) and VNR (Flanders) on the AIB home page [S45]. The full member list was not retrieved.
- **Mandatory or voluntary.** Mandatory for Member States; mandatory for supplier disclosure; corporate purchase voluntary; granular time-stamps optional.
- **Applies to QWATT directly?** No.
- **Requires an accredited/authorized organization?** Yes: Member State-designated competent bodies only.
- **Creates market-recognized environmental attributes?** Yes.
- **Third-party platform evidence.** No route found: issuance rests with designated bodies, measurement with bodies they authorise (see D).
- **QWATT could:** use it as a design reference. **Could not:** obtain or support EU GOs for Chilean generation.
- **Technical requirements QWATT should implement.** None apply. Reference points: Wh fractions; interval start/end; settlement-period alignment.
- **Enacted vs proposed/consultation/voluntary guidance:**
  - Enacted: the Directive as amended. Energy Community Decision 2026/15/MC-EnC (30 Nov 2026) sets a conditional framework for mutual recognition; no country recognised yet [S35, S36].
  - Non-binding guidance: Commission Recommendation (EU) 2026/917 of 22 April 2026 (C(2026) 2676): competent bodies should allow GOs "to be issued and transferred with time granularity down to market time unit"; a trade-press summary adds that GOs should be issuable for storage discharge [S33, S34b].
  - Adopted, text not read: data-centre rating Delegated Regulation (adopted 21 Sep 2026). Adoption is reported by [S34]. A search summary, whose source page was not identified, says the consultation draft would have required 15-minute GOs from the same bidding zone where available; what the adopted text requires was not confirmed (TO VERIFY V9).
  - Draft only: amendments to Delegated Regulation (EU) 2023/1184 that would extend the hourly-matching transition for hydrogen to 2035 [S37].
  - Not found: the Commission's Art. 19 assessment (due 30 June 2025) and green-label report (due 31 December 2025) (TO VERIFY V8).

### C2. EN 16325 — Guarantees of origin related to energy

- **Purpose.** Rules for registering account holders and production devices, issuing, transferring and cancelling GOs [S39].
- **Geographic applicability.** CEN/CENELEC members; referenced by Art. 19(6).
- **Current status and version.** EN 16325:2025 published (CEN-CENELEC news 14 August 2025; one catalogue shows 2 July 2025), replacing EN 16325:2013+A1:2015; scope extended to electricity from all sources, gaseous hydrocarbons, hydrogen, heating and cooling [S39, S41]. The 2026 CEN-CENELEC work programme says JTC 14 "will start the revision of EN 16325" [S40]; status of that work TO VERIFY (V10).
- **Mandatory or voluntary.** A standard; binding on competent bodies' requirements through Art. 19(6).
- **Applies to QWATT directly?** No. **Requires an accredited/authorized organization?** Addressed to issuing bodies. **Creates market-recognized environmental attributes?** No.
- **Third-party platform evidence.** Not established; the text was not read. **QWATT could:** read it for vocabulary and data fields. **Could not:** claim conformity.
- **Technical requirements QWATT should implement.** Text is sold by national standards bodies and was not read (TO VERIFY V10).
- **Enacted vs proposed/consultation/voluntary guidance.** Published: 2025 edition. Work-programme stage: new revision.

### D. Association of Issuing Bodies (AIB), EECS Rules, AIB Hub

- **Purpose.** AIB groups issuing bodies appointed by governments; the EECS Rules harmonise their operation; the Hub moves certificates between registries.
- **Geographic applicability.** 42 members from 36 European countries (June 2026); 30 in the Electricity Scheme Group; 19 Gas Scheme Group members at end 2026 [S45]. The Hub carried about 72,966 transfers (over 1,160 TWh) in 2025 [S45, S46].
- **Current status and version.** EECS Rules Release 8. Conflict: a PDF is headed "Release 8 v1.13 | 25 November 2026"; the AIB rules page says v1.12 was approved and effective 24 November 2026 [S42, S43]. Earlier: v1.11 (21 May 2026), v1.10 (22 May 2025). TO VERIFY (V11).
- **Provisions retrieved:**
  - N4.1.1: face value "shall be default 1MWh, but may be 1Wh" [S43].
  - Fact Sheet 25, Production Period Identifiers, Release 1.0 (13 Feb 2025): periods at most one month, at least the Domain's imbalance settlement period; "From 1 November 2026 onwards" only 1 month, 1 day, 1 hour, 30 minutes or 15 minutes; expressed in the local time of the Domain of issuance [S44].
  - Authorised Measurement Body: authorised or appointed by the Competent Authority "to collect and determine measured Output". Production Auditor: an Approved Body appointed by the Issuing Body [S43, S47]. In Austria and Czechia the measurement bodies are network operators (search-summary text of the national domain protocols).
- **Mandatory or voluntary.** Binding on members by association rules.
- **Applies to QWATT directly?** No. **Requires an accredited/authorized organization?** Yes; members are government-appointed issuing bodies. **Creates market-recognized environmental attributes?** Yes (EECS GOs).
- **Third-party platform evidence.** No route: measured values must come from an Authorised or Approved Measurement Body. **QWATT could:** mirror the permitted period lengths. **Could not:** supply measured values for GO issuance without that authorisation.
- **Technical requirements QWATT should implement.** None apply. Reference: the five permitted period lengths; local-time convention (I-REC and EnergyTag use UTC).
- **Enacted vs proposed/consultation/voluntary guidance.** In force: Release 8 and FS25. Position only: AIB's 2026 response recommending harmonised temporal matching [S48].

### E1. United States RECs — legal basis

- **Purpose.** Track and assign renewable attributes for state compliance and voluntary claims.
- **Geographic applicability.** United States, state by state.
- **Current status and version.** No single instrument or version. State law: "State law underpins the legal basis for RECs" (secondary summary of the CRS report, v2.0, April 2023) [S50]. 27 states plus DC have mandatory RPS policies (LBNL, June 2026; DSIRE, May 2026) [S49, S77]. No federal REC statute was found; federal touchpoints are FTC guidance and the 45V hydrogen credit rules [S67, S69].
- **Mandatory or voluntary.** Mandatory where a state RPS applies; a voluntary market runs in parallel (see Green-e).
- **Applies to QWATT directly?** No. **Requires an accredited/authorized organization?** Certificates are created by the tracking systems; which system counts for compliance is set by each state programme [INF; state rules not reviewed]. **Creates market-recognized environmental attributes?** Yes.
- **Third-party platform evidence.** Decided by each registry's rules (see E2). **QWATT could / Could not:** see E2.
- **Technical requirements QWATT should implement.** None apply.
- **Enacted vs proposed/consultation/voluntary guidance.** Enacted state law; Arizona and Ohio changes reported in 2026 (TO VERIFY V15).

### E2. United States tracking systems and hourly developments

- **Purpose.** Registries that register generators, issue certificates from reported generation, and record transfers and retirements.
- **Geographic applicability.** Regional and overlapping. An older EPA guide lists ERCOT, M-RETS, MIRECS, NAR, NC-RETS, NEPOOL-GIS, NYGATS, PJM-GATS and WREGIS; the CRS legal-basis paper adds NVTREC [S50, S85]. M-RETS accepts any generator delivering into North America, others only with M-RETS Board approval `[OBS mrets-ops/index.md:559-562]`.
- **Current status and version.** Per registry. Documents seen: M-RETS Operating Procedures (repository commit 2 Nov 2026) [S52]; NEPOOL GIS Operating Rules effective 1 July 2025 [S59]; WREGIS Operating Rules October 2022 (a newer version is listed but was not retrieved) [S62]; NAR Operating Procedures (date TO VERIFY) [S61]; PJM-GATS rule version not retrieved. EPA's January 2025 report says most US tracking systems "do not currently issue certificates with hourly information" [S51].

| Registry | Who supplies generation data | Hourly status at research date |
|---|---|---|
| M-RETS (operator CleanCounts; rename date TO VERIFY V18 [S55]) | Control Area Operators, Qualified Reporting Entities, Self-Reporting Generators `[OBS mrets-ops/index.md:1090]` | Hourly data optional, certificates still MWh; hourly claim at retirement for intact batches `[OBS mrets-help/hourly_data_make_an_hourly_claim.md:6-8]`; granular certificates "not yet publicly available" `[OBS mrets-ops/api-docs/overview-content/granular.md:3]` |
| PJM-GATS | PJM settlement system; for non-PJM units the account holder or a "Third-Party Reporter" [S57] | Hourly, time-stamped certificates since March 2023 by converting monthly certificates at retirement; irreversible [S56]; trading functionality for hourly RECs "since August", per a September 2024 report [S81] |
| NEPOOL-GIS | Not retrieved in detail (TO VERIFY V12) | Hourly tracking released 2 July 2025; "Hourly Claim Certificates" in rules effective 1 July 2025 [S58, S59] |
| NAR (Xpansiv) | QRE, or self-reporting for opted-in sites under 1 MW [S61] | Hourly REC issuance since 2022; first Texas hourly RECs July 2026 (trade press) [S60] |
| WREGIS (WECC) | QRE; DG groups above 360 kW need one [S62] | Not confirmed (TO VERIFY V12) |
| ERCOT | Not retrieved (TO VERIFY V12) | Mandatory requirements ended 1 Sept 2025; voluntary programme continues; no hourly feature found [S63] |

M-RETS detail read on disk [S52, S53] (repository commit 2026-11-02; help commit 2026-12-03):

- QRE: "the control area operator, interconnecting utility, scheduling coordinator, or an independent third-party meter reader ... not affiliated with the owner of the Generator"; it "must enter into an agreement with M-RETS" `[OBS mrets-ops/index.md:228]`.
- "As of January 1, 2020, M-RETS no longer requires Generators use a revenue quality meter" `[OBS index.md:2067]`. "All Certificates from Self-Reporting Generators will be indicated as self-reported" `[OBS index.md:2071]`.
- "Uploading by hour or minute is optional"; "Certificates are still only created in MWh" `[OBS index.md:1058, 1065]`.
- The user "must attest that this Unit is not registered in any other Registry" `[OBS index.md:594-595]`.
- "Granular Certificate and Granular Certificate Group functionality is not yet publicly available. These features are currently in testing" `[OBS mrets-ops/api-docs/overview-content/granular.md:3]`.
- The API covers "Submitting generation data and issuing RECs" for organisations with a General Subscription `[OBS mrets-ops/api-docs/getting-started.md:13, 20]`.

- **Mandatory or voluntary.** Registry rules bind account holders by contract. Registration does not confer compliance eligibility: "Registration with M-RETS does not imply or confer acceptance into or eligibility for any state's Renewable Portfolio Standard program" `[OBS index.md:635-636]`.
- **Applies to QWATT directly?** No. **Requires an accredited/authorized organization?** Only the registry issues the certificates it tracks; footprints overlap, so a unit must be registered in one registry only `[OBS index.md:594-595]`. **Creates market-recognized environmental attributes?** Yes.
- **Third-party platform evidence.** Yes, but only in a contracted role with independence conditions (QRE, Third-Party Reporter); self-reported data is flagged or limited to small units.
- **QWATT could:** [INF] study the QRE model as the closest existing analogue of an independent meter-data provider. **Could not:** have its records treated as certificates.
- **Technical requirements QWATT should implement.** None apply. Reference: per-hour kWh with complete hour coverage; one reporting entity per generator; self-reported flag.
- **Enacted vs proposed/consultation/voluntary guidance.** Operating: PJM-GATS, NEPOOL-GIS and NAR hourly features. In testing: M-RETS granular certificates (CleanCounts announced them on 17 Sept 2026 [S54]). A US granular-certificate marketplace (LevelTen/ICE on PJM-GATS) launched October 2025 [S78]. 45V final rules require hourly matching from 2030 [S69].

### E3. Green-e (Center for Resource Solutions)

- **Purpose.** Voluntary certification of renewable electricity products and claims.
- **Geographic applicability.** United States and Canada; Chile under its own standard; other markets through market appendices of the International standard.
- **Current status and version.** Canada/US standard v4.6 (programme page: updated 11 August 2026) [S64]. Chile standard v1.0, dated 5 August 2019, announced 29 June 2020 [S65, S86]. International standard v1.0 (18 September 2023), applied through market appendices; its scope excludes the US, Canada, Chile, Singapore and Taiwan [S66].
- **Requirements retrieved.** Certified products "must be supplied and substantiated by renewable MWh tracked in a renewable energy tracking system approved by Green-e Energy" in all but a few cases; annual third-party verification audit [S64]. Chile: generators must register in a tracking system approved for Chile; I-REC(E) used must carry all carbon attributes [S65].
- **Mandatory or voluntary.** Voluntary. **Applies to QWATT directly?** No. **Requires an accredited/authorized organization?** CRS certifies; tracking systems must be approved. **Creates market-recognized environmental attributes?** No; it certifies products built on certificates.
- **Third-party platform evidence.** None found outside approved tracking systems (TO VERIFY V13). **QWATT could:** nothing directly. **Could not:** describe any output as Green-e certified or eligible.
- **Technical requirements QWATT should implement.** None apply. **Enacted vs proposed/consultation/voluntary guidance.** In force as listed.

### E4. FTC Green Guides (16 CFR Part 260)

- **Purpose.** FTC guidance on environmental marketing claims. § 260.15 covers renewable energy claims: it is deceptive to misrepresent that a product is made with, or a service uses, renewable energy; a marketer that generates renewable electricity but sells certificates for all of it cannot claim to use renewable energy [S67].
- **Geographic applicability.** United States.
- **Current status and version.** 2012 text; review opened December 2022; secondary sources report no revision as of November 2026 [S68] (TO VERIFY V14).
- **Mandatory or voluntary.** Agency guidance, not a certification scheme; its legal force was not researched here (TO VERIFY V14). **Applies to QWATT directly?** Only if QWATT or its users make claims in US commerce [INF]. **Requires an accredited/authorized organization?** No. **Creates market-recognized environmental attributes?** No.
- **Third-party platform evidence.** Not applicable: this is claims guidance. **QWATT could:** test any US-facing wording against § 260.15. **Could not:** support a "uses renewable energy" claim with QWATT records alone [INF].
- **Technical requirements QWATT should implement.** None. **Enacted vs proposed/consultation/voluntary guidance.** Existing guidance; revision pending without a date.

### F. Adjacent items (outside the fixed scope)

Sibling files in this directory treat these in depth: r2-renova-irec-latam.md (RENOVA, I-REC in Latin America) and r4-ghg-iso-energytag.md (GHG Protocol, ISO, EnergyTag).

- EnergyTag Granular Certificate Scheme Standard V2: intervals of at most one hour in UTC; EnergyTag does not issue certificates itself; its accredited-organisations page lists Flexidao and Granular Energy as issuers under Config 3, and a press release names Energy Track & Trace (Energinet DataHub) as an accredited registry [S70, S71]. Publication date TO VERIFY (V16).
- Project Origin (Energinet, open source) data model, read on disk: period as start/end Unix timestamps, start inclusive and end exclusive; quantity "a whole number in Wh"; grid area; asset ID [S74] `[OBS project-origin-docs/doc/concept/granular-certificates/attributes.md:34-47]`. Implementation documentation, not a standard.
- Xpansiv TIGR registry "accepts project registrations from all countries" [S73]; relevance for Chile TO VERIFY (V17).

## 3. Implications for QWATT

### 3.1 What to implement (design alignment; none of this is a legal obligation on QWATT today)

1. **Canonical quantity in integer Wh**, with MWh six-decimal export. This matches I-REC registry precision, the EECS 1 Wh face value and the EU Wh fraction rule.
2. **Interval model**: UTC start (inclusive) and end (exclusive), plus the local time zone. Deterministic roll-ups from 5-minute records to 15 and 30 minutes, 1 hour, 1 day and calendar month.
3. **Evidence-class field per reading**: settlement meter, revenue meter, inverter or Modbus, file import; plus a self-reported flag. Registries treat these classes differently.
4. **Registry cross-reference fields per device**: external device ID, installation name and meter ID exactly as registered; registration validity dates; which tracking systems the device is registered in.
5. **Double-use controls**: store the owner's declaration that a period is not submitted to another tracking system; refuse overlapping periods per device. QWATT cannot see other registries, so this stays an attestation.
6. **Role separation**: owner, registrant, independent verifier and data provider as distinct identities. If QWATT ever seeks a verifier or QRE-like role, independence from the generator owner is a condition in every framework read.
7. **Storage**: meter generation and storage separately; never count storage discharge as new generation.
8. **Exportable evidence pack** for an Issuer or Production Auditor: readings, hashes, anchor references, meter metadata, gaps and corrections.
9. **Keep units non-transferable and unpriced**, as the repository already states. A tradable token representing certificates is "by default, forbidden" for I-REC-connected platforms.

### 3.2 What QWATT must not claim

- That a QWATT record, unit or retirement is an I-REC(E), GO, REC, EAC or "certificate" carrying an environmental attribute.
- That QWATT is accredited, recognised, compatible or "compliant" with I-TRACK, I-REC(E), EnergyTag, AIB/EECS, Green-e or any registry.
- That any Issuer accepts QWATT evidence. Acceptance is discretionary and unverified.
- That QWATT records substantiate "uses renewable energy", Scope 2 market-based, RE100, hourly-matched or 24/7 claims.
- That QWATT prevents double counting across registries.
- Wording risk [INF]: "issuance" and "retire" are registry terms; the Spanish "constancia" `[OBS QWATT:README.md:1]` must stay clearly distinct from "certificado".

### 3.3 What needs an external party

- Any recognised certificate in Chile: a Registrant, the accredited Issuer (SCX), the Evident/Xpansiv registry, and an independent Production Auditor when evidence is not settlement data. The national alternative is RENOVA (Coordinador Eléctrico Nacional).
- Registry-connected custody, transfer or redemption: Platform Operator accreditation by the I-TRACK Foundation (agreement, EUR 15,000 then EUR 5,000 per year).
- Hourly certificates: an EnergyTag-accredited issuer; under Config 3 these still rest on cancelled underlying certificates.
- EU GOs: Member State-designated issuing bodies only. US RECs: state-recognised registries and their reporting-entity agreements. Green-e: CRS certification.
- Where QWATT evidence could matter most [INF]: plants without settlement metering (self-consumption, small or off-grid), where I-REC(E) acceptance is at the Issuer's discretion and an independent Production Auditor is still needed. Confirming this needs SCX.
- Before any external citation: re-read section numbers and quotations in the primary PDFs; all I-TRACK, I-REC(E), EU and AIB statements here rest on search-result text.

## 4. TO VERIFY

| ID | Question | Who or what settles it |
|---|---|---|
| V1 | Is there a Standard version after v1.1, or an I-REC Code for Electricity after v1.13, as of 2026-12-30? | I-TRACK "The Standard" and product-code pages; Xpansiv documents page; I-TRACK secretariat |
| V2 | Is any upstream data or technology provider role recognised (Production Auditor criteria; "digital meter readings via API")? | Code v1.13 section 8 and the 2027 fee memo in full; ask Evident and SCX |
| V3 | Exact v1.13 wording on evidence hierarchy, auditor independence and Production Group limits (5 MW cap removed?) | Read the v1.13 PDF |
| V4 | Does the Evident/Xpansiv registry issue or store hourly I-REC(E) natively? | Ask Evident; EnergyTag accredited list |
| V5 | Chile: exact text on RENOVA versus I-REC(E) exclusivity and the national metaregistry | Country Assessment Report v2.0 PDF; ask SCX and the Coordinador Eléctrico Nacional |
| V6 | Chile: SCX issuing windows, fees, documents for non-settlement or self-consumption plants | Ask the I-REC(E) issuer for Chile (SCX) |
| V7 | Text of the API and platform guidance (30-01-2026); which Standard clause sets the tokenisation default | I-TRACK secretariat |
| V8 | Verbatim Art. 19(2), (7), (8), (11) in the current consolidated text; entry-into-force date of 2023/2413; whether the Art. 19 assessment and green-label report were published; transposition status | EUR-Lex; DG ENER |
| V9 | Official Journal status and GO time-matching wording of the data-centre rating regulation; status of the hydrogen delegated-act amendment | EUR-Lex |
| V10 | EN 16325:2025 content on time granularity and measurement; scope and timing of the new revision | Purchase from a national standards body; CEN-CLC/JTC 14 secretariat |
| V11 | Which EECS Rules version is in force (v1.12 or v1.13); full N4.1.1 and Fact Sheet 25 | AIB secretariat; aib-net.org |
| V12 | WREGIS current rules (page lists a version modified 2026-12-01) and hourly status; PJM-GATS current hourly rules; general-availability date of M-RETS granular certificates; who may report generation data to NEPOOL-GIS and ERCOT | WECC; PJM EIS; CleanCounts; NEPOOL GIS administrator; ERCOT |
| V13 | Green-e v4.6 effective date and changes; tracking systems approved for Chile | CRS / Green-e |
| V14 | FTC Green Guides review status; verbatim § 260.15 | ftc.gov; ecfr.gov |
| V15 | 2026 status of Arizona and Ohio RPS | LBNL 2026 data update |
| V16 | EnergyTag Scheme Standard V2 publication date and requirements | energytag.org |
| V17 | Whether TIGR is used or usable in Chile and how it relates to I-REC(E) and RENOVA | Xpansiv |
| V18 | Date of the M-RETS to CleanCounts rename | mrets.org announcement |

## 5. Source register

Status values: FETCHED = opened and read in this session; SNIPPET = seen only as search-result text (TO VERIFY against the primary page); MEMORY = recalled, not retrieved. No row is MEMORY: nothing in this file relies on a memory-only source. Every URL below appeared in a search result of this session or was cloned from it. "Secondary source" in a title marks press, blog or law-firm summaries.

| ID | Title | Publisher | URL | Publication/version date | Date verified (2026-12-30) | Retrieval status |
|---|---|---|---|---|---|---|
| S1 | Release of version 1.1 of the International Attribute Tracking Standard | I-TRACK Foundation | https://www.trackingstandard.org/release-of-version-1-1-of-the-international-attribute-tracking-standard/ | 2 Apr 2025 | 2026-12-30 | SNIPPET |
| S2 | The International Attribute Tracking Standard v1.1 | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/The-International-Attribute-Tracking-Standard-version1.1.pdf | Rev. 1 Apr 2025 | 2026-12-30 | SNIPPET |
| S3 | Platform Operators | I-TRACK Foundation | https://www.trackingstandard.org/platform-operators/ | Fees effective 1 Jan 2026 | 2026-12-30 | SNIPPET |
| S4 | Accreditation Process | I-TRACK Foundation | https://www.trackingstandard.org/accreditation-process/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S5 | Accredited Entities | I-TRACK Foundation | https://www.trackingstandard.org/accredited-entities/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S6 | Product Code for Electricity | I-TRACK Foundation | https://www.trackingstandard.org/product-code/electricity/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S7 | FAQ | I-TRACK Foundation | https://www.trackingstandard.org/faq/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S8 | Issuers | I-TRACK Foundation | https://www.trackingstandard.org/issuers/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S9 | I-TRACK Foundation Newsletter 2026 Q3 | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/The-I-TRACK-Foundation-Newsletter-2026-Q3.pdf | Q3 2026 | 2026-12-30 | SNIPPET |
| S10 | Guidance on API use and Platform Accreditation (only title and date seen) | I-TRACK Foundation | https://www.trackingstandard.org/resource/guidance-on-api-use-and-platform-accreditation/ | Updated 30 Jan 2026 | 2026-12-30 | SNIPPET |
| S11 | Preliminary report for integration with Evident Registry (GaiaSwap) | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/GaiaSwap-Report-for-Platforms-and-Platform-Operators-Oct-2025-Public.pdf | Oct 2025 | 2026-12-30 | SNIPPET |
| S12 | Country Assessment Report, Republic of Chile, v2.0 | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/ITSF_CountryAssessmentReport_Chile_2026_PUBLIC.pdf | 2026 (month TO VERIFY) | 2026-12-30 | SNIPPET |
| S13 | I-REC and I-TRACK Certificates: Understanding the difference | I-TRACK Foundation | https://www.trackingstandard.org/i-rec-and-i-track-certificates-understanding-the-difference/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S14 | Expanding our mandate beyond electricity (rename) | I-TRACK Foundation | https://www.trackingstandard.org/expanding-our-mandate-beyond-electricity-the-international-rec-standard-foundation-becomes-the-international-tracking-standard-foundation/ | Rename effective Dec 2023 | 2026-12-30 | SNIPPET |
| S15 | I-TRACK home page | I-TRACK Foundation | https://www.trackingstandard.org/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S15b | The I-REC Standard endorses EnergyTag's Granular Certificates Scheme Standard | I-TRACK Foundation | https://www.trackingstandard.org/the-i-rec-standard-supports-energytags-new-granual-certificates-scheme-standard/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S16 | Chile approved for I-TRACK(G) issuance | I-TRACK Foundation | https://www.trackingstandard.org/chile-approved-for-i-trackg-issuance/ | 30 Nov 2026 | 2026-12-30 | SNIPPET |
| S16b | I-TRACK's new framework could unlock cross-border clean power trade (secondary source) | Ecohz | https://www.ecohz.com/blog/itrak-cross-border-electricity-trade | TO VERIFY | 2026-12-30 | SNIPPET |
| S17 | I-REC Code for Electricity v1.13 | Evident Ev Limited (Xpansiv) | https://www.xpansiv.com/wp-content/uploads/2026/07/Evident-I-RECCodeForElectricity-v1.13.pdf | 12 Jun 2025 | 2026-12-30 | SNIPPET |
| S18 | I-REC Code for Electricity v1.11 (superseded) | Evident | https://www.trackingstandard.org/wp-content/uploads/Evident-I-RECCodeForElectricity-v1.11-2.pdf | 10 Oct 2022 | 2026-12-30 | SNIPPET |
| S19 | SF-04 Issue Request v1.2.1 | Evident / Xpansiv | https://www.xpansiv.com/wp-content/uploads/2026/10/SF-04-Issue-Request.pdf | 21 Nov 2025 | 2026-12-30 | SNIPPET |
| S20 | SF-02 Production Facility Registration v1.4.1 | Evident / Xpansiv | https://www.xpansiv.com/wp-content/uploads/2026/10/SF-02-Production-Facility-Registration.pdf | 21 Nov 2025 | 2026-12-30 | SNIPPET |
| S21 | Registry User Guide UG-03 Registrant (EV.4.0.2) | Evident | https://evident.app/pdfs/UG-03-Registrant-EV.4.0.2.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S22 | Registry User Guide UG-04 Participant v4.0.0 | Evident / Xpansiv | https://www.xpansiv.com/wp-content/uploads/2026/07/UG-04-Participant-EV.4.0.0.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S23 | Fee Structure I-REC(E) 2027, v1.3 | Evident / Xpansiv | https://www.xpansiv.com/wp-content/uploads/2026/10/Fee-structure-2027_v1.3.pdf | TO VERIFY (2026) | 2026-12-30 | SNIPPET |
| S24 | Fee Structure I-REC(E) 2026, v2.4 | Evident | https://www.trackingstandard.org/wp-content/uploads/Fee-structure-2026_v2.4.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S25 | Xpansiv Announces Acquisition of Evident | Xpansiv | https://www.xpansiv.com/news/xpansiv-announces-acquisition-of-evident-to-strengthen-global-renewable-energy-markets | Nov 2025 | 2026-12-30 | SNIPPET |
| S26 | I-REC FAQ | Santiago Climate Exchange (SCX) | https://www.scx.cl/web/en/faq-irec/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S27 | IREC Internacional | SCX | https://www.scx.cl/web/en/irec-international-standard-2/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S28 | Granular Energy GC Scheme Protocol | Granular Energy (hosted by EnergyTag) | https://energytag.org/wp-content/uploads/2026/08/260708_Granular-Energy-GC-Scheme-Protocol.pdf | 2026 | 2026-12-30 | SNIPPET |
| S29 | FAQ | EnergyTag | https://energytag.org/faq/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S30 | Directive (EU) 2023/2413 | EUR-Lex | https://eur-lex.europa.eu/eli/dir/2023/2413/oj/eng | 31 Oct 2023 (per one secondary source) | 2026-12-30 | SNIPPET |
| S31 | Consolidated Directive (EU) 2018/2001 | EUR-Lex | https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A02018L2001-20240716 | Consolidated 16 Jul 2024 | 2026-12-30 | SNIPPET |
| S32 | RED III — main changes for GOs (AIB-2023-EECSU-06) | AIB | https://www.aib-net.org/sites/default/files/assets/news-events/Other%20news/AIB-2023-EECSU-06%20final%20RED%20III%20-%20main%20changes%20for%20GOs%20.pdf | 11 Oct 2023 | 2026-12-30 | SNIPPET |
| S33 | Commission Recommendation (EU) 2026/917 | EUR-Lex | https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32026H0917 | 22 Apr 2026 | 2026-12-30 | SNIPPET |
| S34 | EU Commission adopts Sustainability Rating Label for Data Centres (secondary source) | Lexology | https://www.lexology.com/library/detail.aspx?g=b4dcfd9b-56b8-4d9a-b36c-51197187893d | TO VERIFY | 2026-12-30 | SNIPPET |
| S34b | EC recommends shorter GO time units for PPAs (secondary source) | Montel | https://montelnews.com/news/e72c8c6c-3ea9-4ad2-ae30-e550f5dc8ff0/ec-recommends-shorter-go-time-units-for-ppas | Apr 2026 | 2026-12-30 | SNIPPET |
| S35 | Energy Community Ministerial Council opens EU market to region's clean power | Energy Community | https://www.energy-community.org/news/Energy-Community-News/2026/11/30.html | 30 Nov 2026 | 2026-12-30 | SNIPPET |
| S36 | Proposal COM(2026) 464 | EUR-Lex | https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A52026PC0464 | 2026 | 2026-12-30 | SNIPPET |
| S37 | EU renewable hydrogen rules: More flexibility on the horizon (secondary source) | Lexology | https://www.lexology.com/library/detail.aspx?g=eb743d3b-addd-416b-9adf-3c407f6289e5 | Dec 2026 | 2026-12-30 | SNIPPET |
| S38 | Commission action on transposition, key decisions on energy | European Commission | https://energy.ec.europa.eu/news/commission-takes-action-ensure-complete-and-timely-transposition-eu-directives-key-decisions-energy-2025-07-24_en | 24 Jul 2025 | 2026-12-30 | SNIPPET |
| S39 | New standard increases transparency on energy origin for consumers | CEN-CENELEC | https://www.cencenelec.eu/news-events/news/2025/eninthespotlight/2025-08-14_en16325_energyorigin/ | 14 Aug 2025 | 2026-12-30 | SNIPPET |
| S40 | Work Programme 2026, Energy and Utilities | CEN-CENELEC | https://wp2026.cencenelec.eu/sectors-list/energy-and-utilities/ | 2026 | 2026-12-30 | SNIPPET |
| S41 | SS-EN 16325:2025 catalogue entry | SIS | https://www.sis.se/en/produkter/energy-and-heat-transfer-engineering/general/ss-en-163252025 | 2025 | 2026-12-30 | SNIPPET |
| S42 | EECS Rules page | AIB | https://www.aib-net.org/eecs/eecsr-rules | States v1.12, 24 Nov 2026 | 2026-12-30 | SNIPPET |
| S43 | EECS Rules Release 8 v1.13 (clean) | AIB | https://www.aib-net.org/sites/default/files/assets/EECS%20Rules%20Release%208%20v1.13%20Clean.pdf | 25 Nov 2026 | 2026-12-30 | SNIPPET |
| S44 | EECS Rules Fact Sheet 25, Production Period Identifiers, Release 1.0 | AIB | https://www.aib-net.org/sites/default/files/assets/eecs/facts-sheets/AIB-2025-EECSFS-25%20EECS%20Rules%20Fact%20Sheet%2025%20-%20Production%20Period%20Identifiers%20-%20Release%201.0.pdf | 13 Feb 2025 | 2026-12-30 | SNIPPET |
| S45 | AIB home page | AIB | https://www.aib-net.org/ | 2026 | 2026-12-30 | SNIPPET |
| S46 | AIB Annual Report 2025 | AIB | https://www.aib-net.org/sites/default/files/assets/aib/AIB%20Annual%20Report%20full%20version%202025%20Final_June%202026.pdf | Jun 2026 | 2026-12-30 | SNIPPET |
| S47 | EECS SD04 Members' Agents and Measurement Bodies, Release 2.1 | AIB | https://www.aib-net.org/sites/default/files/assets/eecs/subsidiary-documents/2024/AIB-EECS-SD04%20Members%20Agents%20Measurement%20Bodies%20-%20Release%202.1.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S48 | AIB response to Call for Evidence on the EU Energy Framework from 2030 | AIB | https://www.aib-net.org/sites/default/files/assets/aib/consultation/AIB-2026%20Response%20to%20Call%20for%20Evidence%20on%20the%20EU%20Energy%20Framework%20from%202030.pdf | 2026 | 2026-12-30 | SNIPPET |
| S49 | U.S. State Electricity Resource Standards: 2026 Data Update | LBNL | https://emp.lbl.gov/sites/default/files/2026-06/State%20Electricity%20Resource%20Standards-2026%20Data%20Update.pdf | Jun 2026 | 2026-12-30 | SNIPPET |
| S50 | The Legal Basis for Renewable Energy Certificates, v2.0 | Center for Resource Solutions | https://resource-solutions.org/document/the-legal-basis-for-renewable-energy-certificates/ | Apr 2023 | 2026-12-30 | SNIPPET |
| S51 | Status and Trends Report on U.S. Energy Attribute Tracking Systems | US EPA | https://www.epa.gov/system/files/documents/2025-01/status_and_trends_report_us_energy_attribute_tracking_systems.pdf | Jan 2025 | 2026-12-30 | SNIPPET |
| S52 | M-RETS Operating Procedures and API docs (repository, cloned and read on disk) | CleanCounts / M-RETS | https://github.com/mrets/Operating-Procedures.git | Commit ea8025f, 2 Nov 2026 | 2026-12-30 | FETCHED |
| S53 | M-RETS Help (repository, cloned and read on disk) | CleanCounts / M-RETS | https://github.com/mrets/Help.git | Commit 7217ea6, 3 Dec 2026 | 2026-12-30 | FETCHED |
| S54 | CleanCounts Highlights Capabilities Including Hourly Tracking | CleanCounts (GlobeNewswire) | https://www.globenewswire.com/news-release/2026/09/17/3364096/0/en/cleancounts-highlights-capabilities-including-hourly-tracking-for-renewable-energy-projects-in-north-america-additional-enhanced-energy-attribute-certificates.html | 17 Sep 2026 | 2026-12-30 | SNIPPET |
| S55 | M-RETS Rebrands to CleanCounts | M-RETS | https://www.mrets.org/blog/cleancounts | TO VERIFY | 2026-12-30 | SNIPPET |
| S56 | GATS Hourly Certificate info sheet | PJM EIS | https://www.pjm-eis.com/-/media/DotCom/pjm-eis/rec-creation/hourly-certification-info-sheet.pdf | 2023 (TO VERIFY) | 2026-12-30 | SNIPPET |
| S57 | FAQs | PJM EIS | https://www.pjm-eis.com/getting-started/faq.aspx | TO VERIFY | 2026-12-30 | SNIPPET |
| S58 | NEPOOL Hourly Tracking Released to NEPOOL GIS | NEPOOL GIS | https://nepoolgis.com/2025/07/03/nepool-hourly-tracking-released-to-nepool-gis/ | 3 Jul 2025 | 2026-12-30 | SNIPPET |
| S59 | GIS Operating Rules effective 7/1/25 | NEPOOL | http://nepoolgis.com/wp-content/uploads/sites/3/2025/07/GIS-Operating-Rules-Effective-7-1-25.pdf | 1 Jul 2025 | 2026-12-30 | SNIPPET |
| S60 | Xpansiv begins hourly REC tracking in Texas (secondary source) | pv magazine USA | https://pv-magazine-usa.com/2026/07/06/xpansiv-begins-hourly-rec-tracking-in-texas/ | 6 Jul 2026 | 2026-12-30 | SNIPPET |
| S61 | NAR Operating Procedures | APX / Xpansiv | https://www.xpansiv.com/wp-content/uploads/2026/03/NAR_OperatingProcedures.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S62 | WREGIS Operating Rules, October 2022 | WECC | https://www.wecc.org/sites/default/files/documents/program/2024/WREGIS%20Operating%20Rules%20October%202022%20Final.pdf | Oct 2022 (newer version TO VERIFY) | 2026-12-30 | SNIPPET |
| S63 | 88th Legislative Session, ERCOT status | ERCOT | https://www.ercot.com/files/docs/2023/09/01/88th-Legislative-Session-ERCOT-Status.pdf | 2023 | 2026-12-30 | SNIPPET |
| S64 | Renewable Electricity Certification (programme page; lists standard v4.6) | Green-e / CRS | https://www.green-e.org/what-we-do/certification-programs/green-e-energy | Updated 11 Aug 2026 | 2026-12-30 | SNIPPET |
| S65 | Green-e Renewable Energy Standard for Chile v1.0 | Green-e / CRS | https://www.green-e.org/wp-content/uploads/2025/07/Green-e-Standard-for-Chile-v1-Eng.pdf | 5 Aug 2019 | 2026-12-30 | SNIPPET |
| S66 | Green-e Renewable Electricity Standard for International Certification v1.0 | Green-e / CRS | https://www.green-e.org/international | 18 Sep 2023 | 2026-12-30 | SNIPPET |
| S67 | 16 CFR 260.15 | eCFR | https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-260/section-260.15 | 2012 text | 2026-12-30 | SNIPPET |
| S68 | FTC Green Guides: What Fashion Brands Can Still Say About Sustainability (secondary source) | Fashion Law Journal | https://fashionlawjournal.com/ftc-green-guides-fashion-sustainability-claims/ | Nov 2026 | 2026-12-30 | SNIPPET |
| S69 | Credit for Production of Clean Hydrogen and Energy Credit (final regulations) | Federal Register | https://www.federalregister.gov/documents/2025/01/10/2024-31513/credit-for-production-of-clean-hydrogen-and-energy-credit | 10 Jan 2025 | 2026-12-30 | SNIPPET |
| S70 | Granular Certificate Scheme Standard Version 2 | EnergyTag | https://energytag.org/wp-content/uploads/2024/12/EnergyTag_Granular-Certificate-Scheme-Standard-V2.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S71 | Accredited Organizations | EnergyTag | https://energytag.org/accredited-organizations/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S73 | TIGR Registry Project Registration Requirements | Xpansiv | https://www.xpansiv.com/wp-content/uploads/2025/12/TIGR-Registry-Project-Registration-Requirements.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S74 | Project Origin documentation (repository, cloned and read on disk) | Project Origin / Energinet | https://github.com/project-origin/docs.git | Commit 9577736, 13 Dec 2024 | 2026-12-30 | FETCHED |
| S77 | Renewable and Clean Energy Standards map | DSIRE / NC Clean Energy Technology Center | https://ncsolarcen-prod.s3.amazonaws.com/wp-content/uploads/2026/05/RPS-CES-May2026.pdf | May 2026 | 2026-12-30 | SNIPPET |
| S78 | GC Marketplace | LevelTen Energy | https://www.leveltenenergy.com/platform/gc | TO VERIFY | 2026-12-30 | SNIPPET |
| S81 | US REC tracking systems inch towards hourly trading (secondary source) | S&P Global | https://www.spglobal.com/energy/en/news-research/latest-news/energy-transition/091724-us-rec-tracking-systems-inch-towards-hourly-trading | Sep 2024 | 2026-12-30 | SNIPPET |
| S85 | Energy Attribute Tracking Systems | US EPA | https://www.epa.gov/green-power-markets/energy-attribute-tracking-systems | TO VERIFY | 2026-12-30 | SNIPPET |
| S86 | Green-e Renewable Energy Standard for Chile Released by CRS | Green-e / CRS | https://www.green-e.org/news/green-e-renewable-energy-standard-for-chile-released-by-crs | 29 Jun 2020 | 2026-12-30 | SNIPPET |
| S87 | Domain Protocol, Spain (CNMC); one of several AIB domain-protocol PDFs whose titles were seen (ILR Luxembourg, CREG Belgium, OTE Czech Republic, EEX gas France) | AIB | https://www.aib-net.org/sites/default/files/assets/facts/domain-protocols/AIB-2026-DPES-Domain%20Protocol_CNMC_Spain_25_Aug_2026_%20clean.pdf | 25 Aug 2026 | 2026-12-30 | SNIPPET |
| R1 | QWATT repository README | QWATT (on disk) | QWATT:README.md | Working copy | 2026-12-30 | FETCHED |
| R2 | qwatt-soroban README and TOKEN-POLICY | QWATT (on disk) | soroban:README.md; soroban:docs/TOKEN-POLICY.md | Working copy | 2026-12-30 | FETCHED |

Local copies of the FETCHED repositories: `study-workspace/findings/r3-evidence/mrets-ops`, `study-workspace/findings/r3-evidence/mrets-help`, `study-workspace/findings/r3-evidence/project-origin-docs`.
