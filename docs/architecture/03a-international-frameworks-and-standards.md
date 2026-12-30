# 03a · Regulatory and Standards Research — Part B: International Frameworks and Metering Standards

| | |
|---|---|
| Document type | Research |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Not applicable (research document). Open items go to doc 17; sources to doc 19. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

## 1. How to read this document

- **Scope.** International attribute-tracking frameworks, GHG accounting and verification standards, buyer-side criteria, and metering, protocol and time-stamping standards. Doc 03 owns the method (doc 03 §1), the summary matrix, and Chile and Latin America. Chilean rules appear here only as cross-references. Three Chile points are stated in one line each because the international blocks need them: the reported I-REC(E) Issuer, Green-e's approved tracking systems for Chile, and who may verify in Chile. Doc 03 owns them and prevails if its wording differs. Doc 03 §2.2 indexes the sections below by number.
- **Method and evidence levels.** Searches ran on 2026-12-30. Most publishers' sites could not be opened, so most statements rest on search-result text. An adversarial second pass re-tested selected claims; every correction it made is applied here. *Fetched*: the document was opened and read; only fetched text appears in quotation marks. *Snippet-level*: seen only as search-result text, including claims that the second pass reproduced without opening the source. *From memory*: recalled by the researcher, not retrieved. Every external statement not tagged fetched is TO VERIFY; it is snippet-level unless tagged from memory. Before any external use, each such fact must be re-read at the primary source (doc 03 §1.5).
- **Notation.** `[R3:S17]` is research stream R3, register ID S17 (doc 19). `QWATT:path:line` and `soroban:path:line` cite the repositories. "Fact-check R3 row 16" cites the adversarial check of that stream where the evidence has no register ID (VB-21). `VB-07a` marks a TO VERIFY item and points to §16, which gives the question and who can settle it.
- **Blocks.** Each framework has the nine fields fixed for docs 03 and 03a. Where a group shares an answer, the field is stated once at the head of the group.
- **Statement kinds.** Repository facts carry file and line. Research findings carry source citations. Proposals use "will", "must" or "is proposed"; they are collected in §13 and none exists today.

**Baseline in the repositories (implemented today; all input simulated).** QWATT emits 5-minute interval records in integer milliwatt-hours with UTC start and end (`QWATT:README.md:36`, `QWATT:protocol/interval.schema.json:49`, `QWATT:protocol/interval.schema.json:16`). The meter object has no serial number, accuracy class, calibration reference or registry reference (`QWATT:protocol/interval.schema.json:42`). Both shipped register maps integrate polled power at the gateway (`QWATT:ingest/maps/pzem-017.json:19`, `QWATT:ingest/maps/epever-tracer.json:20`). The project states "Today the protocol sits at **A0**" (`QWATT:docs/VERIFICATION-MODEL.md:193`), which this study calls measurement evidence tier T0 (ADR-015), and that its units are not a REC or a carbon credit (`QWATT:README.md:73`, `soroban:README.md:9`).

**Findings in brief.** Items 2 to 6 rest on snippet-level or memory-level evidence unless a block says otherwise. Each is TO VERIFY at the source named in §16.

1. No attribute-tracking, GHG accounting, verification or buyer-side framework reviewed applies to QWATT directly, and none lets a technology provider create a market-recognised attribute. Issuance always rests on an issuer and a registry (inference from the blocks below). Among the technical standards, the only one that binds QWATT's own software today is the protocol its adapters implement, Modbus (§8.8); the others bind the meters, laboratories and bodies QWATT would rely on.
2. Under the I-TRACK Standard the places reported as open to a technology firm are service provider to a Registrant, accredited Platform Operator, and Labelling Authority with a Board-approved Verification Label (snippet-level, TO VERIFY). QWATT holds none, and the repositories record no application for any.
3. I-REC(E) is reported to expect settlement metering data for grid-connected plants. An Issuer may accept other independent evidence of similar or greater quality, and an independent party must validate the evidence (snippet-level, TO VERIFY).
4. Hourly certificates have several routes: EnergyTag (the only cross-registry voluntary standard found), registry features in the United States, and an option in EU law (snippet-level except M-RETS).
5. The 2015 Scope 2 Guidance is the operative GHG Protocol text: no adoption of a revision was found as of 2026-12-30, and the publisher's page was not opened. Hourly matching, deliverability and incrementality are proposals.
6. *Verification*, *validation* and *calibrated* have defined meanings in ISO 14064-3, ISO 14065, ISO/IEC 17029 and ISO/IEC 17025 (content from memory; the texts are paywalled). An accuracy class belongs to a type-tested meter's own energy register (inference from the standards' scope); inverter data is treated as indicative.

## 2. Attribute-tracking frameworks

### 2.1 I-TRACK Foundation — International Attribute Tracking Standard

- **Purpose.** Governance standard of the I-TRACK Foundation (formerly the International REC Standard Foundation; renamed December 2023) [R3:S14] [R8:S06b]. It sets how attribute-tracking markets are run and how market facilitators are accredited. Products are defined in Product Codes, each with a Code Manager: I-REC(E) for electricity (Evident), and codes for gas, hydrogen and carbon removal [R3:S2] [R3:S7] [R3:S13].
- **Geographic applicability.** Countries where the Foundation has authorised issuance; I-TRACK pages give different counts (VB-01f) [R3:S15].
- **Current status and version.** Version 1.1, revision date 1 April 2025; version 1.0 was dated 1 April 2021; no later version was found (snippet-level, TO VERIFY VB-01a) [R3:S1] [R3:S2] [R8:S06].
- **Mandatory or voluntary.** Voluntary private standard, binding by contract on accredited entities and registry users.
- **Applies to QWATT directly?** No. QWATT holds none of the roles.
- **Requires an accredited or authorised organization?** Yes. The Foundation Board accredits Code Managers, Registry Operators, Issuers and Platform Operators [R3:S4] [R3:S5]. A Labelling Authority needs Board approval, which is not accreditation [R8:S19b].
- **Creates market-recognized environmental attributes?** Not itself. Certificates issued under an accredited Product Code do.
- **Technical requirements QWATT should implement.** None are imposed. Alignment proposed in §13: separate identities for owner, registrant, data provider and independent verifier; UTC timestamps, which the electricity code is reported to define as the time standard for core records [R3:S17] [R3:S18].
- **Enacted versus proposed.** In force: version 1.1. Draft under review: a cross-border electricity trade framework [R3:S16b].

| Role | Function as reported (snippet-level) | Status needed | Source |
|---|---|---|---|
| Code Manager | Implements the Standard into services for one Product Code | Accreditation | [R3:S7] |
| Registry Operator | Maintains core records and infrastructure. For I-REC(E): Evident, under the Xpansiv brand (acquisition announced November 2025; closing date not found) | Accreditation | [R3:S4] [R3:S25] [R8:S20] [R8:S20b] |
| Issuer | Independent; processes facility registrations and issue requests and verifies the data. GCC is the default issuer where no local one exists | Accreditation | [R3:S2] [R3:S8] |
| Registrant | The only party that registers a production device with the local Issuer and requests issuance | Registry account; Issuer contract | [R3:S6] |
| Participant | Holds trade or redemption accounts | Registry account | [R3:S22] |
| Production Auditor | Verifies the measured volume of eligible production stated in an issue request | Nomination, not accreditation; independent of the Registrant. Who nominates, and whether per facility or per request, is VB-02b | [R3:S2] [R3:S17] |
| Platform Operator | Optional. Operates a platform that extends registry functions, downstream of issuance | Accreditation | [R3:S3] [R8:S04] [R8:S06] |
| Labelling Authority | Holds a Verification Label (below) | Board approval, not accreditation | [R8:S19] [R8:S19b] |

**Name collision.** The study's role identifier `platform_operator` means QWATT as platform operator of its own system (doc 11). It is unrelated to the I-TRACK Platform Operator, an accredited role QWATT does not hold. In this document "Platform Operator" with capitals always means the I-TRACK role.

**Platform Operator accreditation (snippet-level, TO VERIFY VB-01d).** Route: a Preliminary Report Form to the secretariat, an accreditation agreement and a published report on integration with the registry. Fees as reported, from 1 January 2026: EUR 15,000 in year 1, then EUR 5,000 per year, excluding taxes; the 2026 fee schedule is reported to add a platform redemption surcharge of EUR 0.02 or USD 0.03 per MWh [R3:S3] [R8:S04] [R3:S24]. These figures were reproduced in search-result text only and were not read at the source (reported, TO VERIFY); no cost reasoning in this study rests on them. The terms of the accreditation agreement were not found. Accreditation is reported as confirmation of compliance with the Standard, not an endorsement of quality, and it can be revoked. Another I-TRACK product code is reported to state that platforms are not a primary record [R8:S06c]. At least thirteen operator names appear in search results, among them Cero Trade (accredited 31 July 2025; custody, trading and redemption), Gaiaswap and Xpansiv itself; no closed list is printed here [R3:S5] [R8:S05] [R8:S18].

**Verification Label (VB-01b).** As paraphrased in search summaries of two I-TRACK pages (snippet-level, TO VERIFY): a labelling scheme that gives supplementary or separate third-party verification of production output, usable by Registrants as evidence for issuance. It is aimed at facilities that cannot supply settlement metering data, such as distributed energy resources. The first approved label is reported to belong to REDEX Group Pte Ltd, also an accredited Platform Operator, and to cover devices under 250 kW; approved labels are reported to let Issuers approve requests in bulk [R8:S19] [R8:S19b] [R8:S19c]. Criteria, fees, application steps and whether a holder must also be a Platform Operator are unknown. This is the only defined upstream evidence role found.

**Tokenisation (VB-01c).** I-TRACK platform reports are reported to carry template wording that creating another tradable instrument on a certificate, for example by tokenisation, is forbidden by default unless agreed with the Foundation. The same sources describe an accredited platform that reflects I-REC(E) on a blockchain while the certificates stay in the registry's custody account [R3:S11] [R3:S5]. The registry's Participant terms are reported to restrict tradable products created from trade or redemption without the operator's permission; that wording is unread and was not reproduced (VB-02h) [R8:S16]. QWATT's non-transferable, unpriced units rest on QWATT's own policy (`soroban:docs/TOKEN-POLICY.md:30`), not on an absolute I-TRACK ban.

**API routes.** Two are reported: accredited Platform Operator; or a registry user that integrates its own systems by API, with a separate key per user function [R8:S01] [R8:S02] [R8:S03] [R3:S10]. The 2026 guidance is summarised as reserving the Encumbrance Account for accredited Platform Operators [R8:S02]. A sentence attributed to the Code, that every platform connected with the registry must be accredited, was not reproduced (VB-02f) [R3:S17]. Neither route makes the API user a source of issuance evidence (inference). A term *Data Verifier* and a 2027 fee memo with API prices were reported by one stream and reproduced by none of three checks; they are not used here (VB-01e, VB-02g) [R3:S23] [R8:S09].

```mermaid
flowchart LR
  FAC["Production facility<br/>meters and data"]
  PRV["Technology or evidence provider<br/>no defined role of its own"]
  REG["Registrant"]
  AUD["Production Auditor<br/>independent of the Registrant"]
  LAB["Labelling Authority<br/>Verification Label, Board approval"]
  ISS["Issuer<br/>accredited"]
  RGY["Registry Operator<br/>accredited"]
  PAR["Participant<br/>trade and redemption accounts"]
  PLT["Platform Operator<br/>accredited, optional"]
  FAC --> REG
  PRV -.->|"evidence pack"| REG
  PRV -.->|"data for review"| AUD
  REG -->|"registration and issue request"| ISS
  AUD -->|"validated measurement evidence"| ISS
  LAB -.->|"label evidence, where approved"| ISS
  ISS -->|"issues into"| RGY
  RGY --> PAR
  PLT -.->|"extends registry functions"| RGY
```

### 2.2 I-REC(E) Product Code — I-REC Code for Electricity

- **Purpose.** Operating rules for registering production facilities and for issuing, transferring and redeeming I-REC(E) certificates [R3:S17] [R8:S07].
- **Geographic applicability.** Countries authorised for issuance, including Chile, where the Issuer is reported as Santiago Climate Exchange (VB-03; doc 03) [R3:S8] [R3:S27].
- **Current status and version.** Version 1.13, release date 12 June 2025; owner Evident Ev Limited, authoriser I-TRACK Foundation; no later version was found (snippet-level, TO VERIFY VB-02a) [R3:S17] [R8:S07]. Forms: SF-02 Production Facility Registration v1.4.1; SF-04 Issue Request v1.2.1 (21 November 2025) [R3:S19] [R3:S20] [R8:S13]. SD-02 Technologies and Fuels v3.0 (header release date 01 March 2022; last updated 20 November 2025; fact-check R3 row 3; VB-02i).
- **Mandatory or voluntary.** Voluntary; binding by contract on Registrants, Participants, Issuers and platforms.
- **Applies to QWATT directly?** No, unless QWATT takes a role.
- **Requires an accredited or authorised organization?** Yes: an accredited Issuer and the accredited registry. Measurement evidence must be validated by a party independent of the Registrant.
- **Creates market-recognized environmental attributes?** Yes: I-REC(E).
- **Technical requirements QWATT should implement.** None are imposed. To serve as supporting evidence for a Registrant, QWATT records will need the fields in §13 rows 1 to 8.
- **Enacted versus proposed.** In force: version 1.13, the forms, the 2026 fee schedule. Unconfirmed: a 2027 fee memo (VB-02g). No consultation was found.

| Topic | Finding (snippet-level) | Source | Open |
|---|---|---|---|
| Device registration | By a Registrant with the local Issuer; the Registrant need not own the facility but documents its authority. Valid five years, renewable. Reported attachments: Registrant's and Owner's declarations, single-line diagram, photographs, commissioning date, capacity, energy source, meter identifiers, public funding received | [R3:S17] [R3:S20] [R3:S26] [R8:S12] [R8:S24] | VB-02e |
| Production Groups | Group registration lists a meter ID and meter type per installation; names and meter IDs on issue requests must match it. Limits of 50 facilities and of 5 MW in total are reported inconsistently for version 1.13. Issuers need not support groups | [R3:S17] [R3:S19] | VB-02c |
| Evidence requirements | For a facility connected to a national network, settlement metering data is expected; an Issuer may accept other independent evidence of similar or greater quality. Evidence for each production period must be gathered and validated by an independent party, nominated as Production Auditor; with settlement data the settlement system operator is deemed the Production Auditor (v1.11 wording). SF-04 lists three evidence types (settlement metering data, non-settlement metering data, measured volume transfer documentation) and an auditor declaration. A meter calibration report is reported as required with non-settlement metering | [R3:S17] [R3:S18] [R3:S19] [R8:S14] [R8:S24] | VB-02b |
| Issuance period | Per production period; periods of one device may not overlap; a request should not span more than one calendar month unless data exists only that way. Search-result text shows production periods stated as dates and UTC as the time standard for core records. Which calendar bounds a period, UTC or the facility's local time, was not found | [R3:S17] [R3:S18] [R3:S21] | VB-02k |
| Issuance deadlines | January–June production by 31 May of the following year; July–December by 30 September. This is the rolling Residual Mix Deadline, a Foundation Board decision shown on I-TRACK and issuer pages; the fact-checks did not find the dates in the Code or in the Registrant guide | Fact-check R3 row 9; fact-check R8 row 8 | VB-01g |
| Precision | SF-04 takes the quantity in MWh with up to six decimal places (0.000001 MWh is 1 Wh). Whether that is the registry's issue increment is not confirmed | [R3:S19] [R8:S13] | VB-02e |
| Hourly time-stamping | No native hourly issuance found. Third parties offer hourly claims on cancelled certificates (§5; an Xpansiv and Granular Energy product, April 2026) | [R3:S28] [R8:S64] | VB-02j |
| Storage | Reported for section 8.5.2 (sentences seen for v1.11 only): storage devices are not registered as production facilities; no I-REC(E) for discharge; I-REC(E) may be redeemed to cover storage losses | [R3:S17] [R3:S18] | VB-02d |
| Uniqueness | No I-REC(E) where another certificate or similar instrument exists for the same attributes of the same electricity. Redemption is irreversible and names a beneficiary | [R8:S07] [R8:S15] | — |
| Fees | Listed per issuer. A tariff for the Chilean Issuer is reported, not reproduced, TO VERIFY; doc 03 §3.11 carries the figures with that label and this document repeats none. Under the study's rule such figures may be quoted only with that label and are never used in cost reasoning | [R8:S08] | VB-03 |

### 2.3 European Guarantees of Origin — Directive (EU) 2018/2001 Article 19 as amended, and EN 16325:2025

- **Purpose.** Statutory instrument for disclosing the origin of energy: a supplier shows its renewable share with Guarantees of Origin (GOs) [R3:S31]. EN 16325 standardises the registration of account holders and production devices and the issuing, transfer and cancellation of GOs [R3:S39].
- **Geographic applicability.** EU Member States; the Directive's status outside the EU was not checked. Chile is a third country.
- **Current status and version.** Article 19 as amended by Directive (EU) 2023/2413: in force 20 November 2023; transposition was due 21 May 2025 and is incomplete (five or six Member States reported by June 2026); a corrigendum of 10 January 2025 was not read (snippet-level, TO VERIFY VB-04a, VB-04b) [R3:S30] [R3:S31] [R3:S32] [R3:S38]. EN 16325:2025: published mid-2025; it replaces EN 16325:2013+A1:2015 and extends the scope to electricity from all sources, gases, hydrogen, heating and cooling; the text was not read (VB-05) [R3:S39] [R3:S41].
- **Mandatory or voluntary.** Mandatory for Member States and for supplier disclosure; corporate purchase is voluntary; sub-daily time stamps are optional. EN 16325 binds competent bodies through Article 19(6).
- **Applies to QWATT directly?** No.
- **Requires an accredited or authorised organization?** Yes: bodies designated by Member States, independent of production, trade and supply (Article 19(5)).
- **Creates market-recognized environmental attributes?** GOs: yes. The standard itself: no.
- **Technical requirements QWATT should implement.** None apply. Reference points: 1 Wh granularity, interval start and end, alignment with the imbalance settlement period. QWATT must not claim conformity with EN 16325.
- **Enacted versus proposed.** Enacted: the Directive as amended. Published: EN 16325:2025. Other instruments are in the table.

Article 19 as reported (wording not opened, VB-04a): standard size 1 MWh, divisible where appropriate into fractions that are a multiple of 1 Wh; simplified registration and reduced fees under 50 kW; validity for transactions of 12 months after production and expiry at 18 months; start and end of production may be specified at hourly or sub-hourly level, or by imbalance settlement period for electricity (19(7)(a)); third-country GOs are not recognised without a Union agreement and direct import or export (19(11)) [R3:S30] [R3:S31] [R3:S32].

| Related instrument | Status | Source |
|---|---|---|
| Commission Recommendation (EU) 2026/917 of 22 April 2026: GOs issuable and transferable with granularity down to the market time unit | Non-binding | [R3:S33] [R3:S34b] |
| Energy Community Ministerial Council decision of 30 November 2026 (number VB-04c): framework for mutual recognition of GOs with the Contracting Parties | Adopted; entry into force not established; no recognised country confirmed | [R3:S35] [R3:S36] |
| Delegated Regulation on a rating scheme for data centres, reported adopted 21 September 2026. Whether the adopted text sets a time-matching requirement for GOs was not confirmed (VB-04e) | Adopted; subject to a scrutiny period; text not read | [R3:S34] |
| Draft amendments to the hydrogen delegated act, 22 December 2026: hourly correlation moved from 2030 to 2035 and additionality from 2028 to 2030; feedback open to 1 February 2027 (VB-04d) | Draft | [R3:S37] |
| Revision of EN 16325 | In the 2026 CEN-CENELEC work programme | [R3:S40] |

### 2.4 Association of Issuing Bodies (AIB) and the EECS Rules

- **Purpose.** AIB groups issuing bodies appointed by governments. The EECS Rules harmonise their operation, and the AIB Hub transfers certificates between registries [R3:S45].
- **Geographic applicability.** 42 members from 36 European countries (June 2026) [R3:S45].
- **Current status and version.** EECS Rules Release 8. The version in force is TO VERIFY (VB-06a): the rules page reports v1.12 effective 24 November 2026; a PDF is headed v1.13 of 25 November 2026; v1.10 was dated 22 May 2025 (snippet-level) [R3:S42] [R3:S43] [R8:S55].
- **Mandatory or voluntary.** Binding on members by association rules.
- **Applies to QWATT directly?** No.
- **Requires an accredited or authorised organization?** Yes. Measured output comes from an Authorised Measurement Body; a Production Auditor is an Approved Body appointed by the Issuing Body. In Austria and Czechia the measurement bodies are reported to be network operators [R3:S43] [R3:S47].
- **Creates market-recognized environmental attributes?** Yes: EECS GOs.
- **Technical requirements QWATT should implement.** None apply. Reference: Fact Sheet 25 (13 February 2025) is reported to allow, from 1 November 2026, only production periods of 1 month, 1 day, 1 hour, 30 minutes or 15 minutes, in the local time of the issuing domain [R3:S44]. I-REC(E) core records and EnergyTag intervals are reported in UTC (§2.2, §5), so the time base differs between schemes (§13 row 2). A face value of 1 MWh by default with 1 Wh possible was reported and not reproduced (VB-06b).
- **Enacted versus proposed.** In force: Release 8 and Fact Sheet 25. Position paper only: AIB's 2026 response recommending harmonised temporal matching [R3:S48].

AIB publishes European residual mixes each year (2025 results dated 26 May 2026) [R8:S56]. In 2023 it suspended exports of Icelandic GOs over suspected double claiming and lifted the suspension conditionally [R8:S58] [R8:S58b]. The case concerned double claiming and was handled through governance and residual-mix accounting (inference).

### 2.5 United States RECs — legal basis, tracking systems, Green-e, FTC Green Guides, hourly developments

- **Purpose.** Renewable energy certificates (RECs) track and assign the attributes of renewable generation for state compliance programmes and voluntary claims. Green-e (Center for Resource Solutions, CRS) certifies voluntary renewable electricity products. The FTC Green Guides (16 CFR Part 260) are guidance on environmental marketing claims.
- **Geographic applicability.** United States, state by state; registries are regional and overlap. Green-e also has a Chile standard and an International standard.
- **Current status and version.** Snippet-level except the M-RETS rows.
  - *Legal basis.* State law (CRS, v2.0, April 2023). 27 states plus the District of Columbia have renewable portfolio standards (LBNL, June 2026). No federal REC statute was found [R3:S50] [R3:S49] [R3:S77]. The 45V hydrogen credit regulations of January 2025 require hourly matching from 2030 (date from memory, TO VERIFY VB-07e) [R3:S69]; the 2025 budget law is reported to limit the credit to facilities that begin construction before 1 January 2028 (fact-check R3, supplementary checks).
  - *Green-e.* US and Canada standard v4.6 (date VB-07c); Chile standard v1.0, dated 5 August 2019; International standard v1.0, 18 September 2023 [R3:S64] [R3:S65] [R3:S86] [R3:S66].
  - *Green Guides.* 2012 text; review opened December 2022; no revision reported as of late 2026 (VB-07d) [R3:S67] [R3:S68].
- **Mandatory or voluntary.** RECs: mandatory where a state standard applies, with a parallel voluntary market; registry rules bind account holders by contract. Green-e: voluntary. Green Guides: agency guidance; their legal force was not researched.
- **Applies to QWATT directly?** No. The Green Guides would matter only if QWATT or its users made claims in US commerce (inference).
- **Requires an accredited or authorised organization?** Only the registry issues the certificates it tracks; each state programme decides which registry counts (inference). Generation data comes from defined reporting roles. Green-e: CRS certifies; supply must be tracked in a tracking system it has approved, with an annual verification audit [R3:S64].
- **Creates market-recognized environmental attributes?** RECs: yes. Green-e and the Green Guides: no.
- **Technical requirements QWATT should implement.** None apply. Reference practices from M-RETS (fetched): hourly data with complete coverage, one reporting entity per generator, a flag on self-reported data, one registry per unit [R3:S52] [R8:F2]. For Chile, Green-e's approved tracking systems are reported as RENOVA and the I-REC Registry, and I-REC(E) must come from generation that kept the rights to emission-reduction certificates or offsets and is not counted toward the ERNC requirement (fact-check R3 row 19) [R3:S65]. The data model therefore needs a registry field and a carbon-instrument declaration (§13 row 6).
- **Enacted versus proposed.** Operating: hourly features of PJM-GATS, NEPOOL-GIS and NAR. Approved, not yet reported as an operating market: the ERCOT programme. In testing: M-RETS granular certificates. Pending without a date: a Green Guides revision.

| Registry | Who supplies generation data | Hourly status on the study date | Evidence |
|---|---|---|---|
| M-RETS (organisation rebranded as CleanCounts, effective May 2025; the registry keeps the MRETS service name) | Control Area Operators, Qualified Reporting Entities (QRE) and Self-Reporting Generators. A QRE is an independent third-party meter reader not affiliated with the generator owner, or an affiliated control area operator or interconnecting utility with segregated duties | Hourly upload is optional; certificates are created in MWh only; an hourly claim can be made at retirement; granular certificate functions are documented as "not yet publicly available" | fetched [R3:S52] [R3:S53] [R8:F1] [R8:F2] |
| PJM-GATS | PJM settlement system; otherwise the account holder or a third-party reporter | Hourly time-stamped certificates since March 2023, by conversion at retirement | snippet-level [R3:S56] [R3:S57] [R3:S81]; VB-07b |
| NEPOOL-GIS | Not retrieved | Hourly tracking released 2 July 2025 | snippet-level [R3:S58] [R3:S59]; VB-07b |
| NAR (Xpansiv) | QRE, or self-reporting for small opted-in sites | Hourly issuance since 2022; first Texas hourly RECs announced July 2026 | snippet-level [R3:S60] [R3:S61]; VB-07b |
| WREGIS | QRE | Not confirmed; the newest rulebook found is dated October 2022 | snippet-level [R3:S62]; VB-07b |
| ERCOT | Not retrieved | Mandatory RPS retired 1 September 2025 (NPRR1250, HB 1500); the voluntary REC programme continues; a new energy attribute certificate programme with hourly capability was approved in July 2026 (NPRR1264: approved 9 July 2026, Phase 1 effective 1 August 2026, technology-neutral, third-party administrator, Phase 2 given a 2027 priority) and is not yet reported as an operating market | snippet-level; fact-check R3 row 16 (evidence not in the register; [R3:S63] is a 2023 document); VB-07a |

Further M-RETS statements (fetched) [R3:S52] [R5:F4] [R8:F1]:

- "As of January 1, 2020, M-RETS no longer requires Generators use a revenue quality meter"; certificates from self-reporting generators are marked as self-reported.
- "Inverter data, PVWatts estimates, or calculations are not accepted sources of data".
- The registrant "must attest that this Unit is not registered in any other Registry".
- Generators outside North America need Board approval; imports come only from a compatible tracking system under a cooperative agreement.

Section 260.15 of the Green Guides, in paraphrase: it is deceptive to misrepresent that a product is made with, or a service uses, renewable energy; a marketer that generates renewable electricity but sells the certificates for all of it cannot claim to use renewable energy [R3:S67].

An EPA report of January 2025 found that most US tracking systems did not then issue certificates with hourly information [R3:S51]. Xpansiv's TIGR registry is reported to accept project registrations from all countries; its relevance for Chile is VB-07b [R3:S73].

## 3. GHG Protocol

Fields shared by both documents. **Geographic applicability:** global. **Mandatory or voluntary:** voluntary; binding only where a law, programme or contract cites the document. RE100 and SBTi refer to the Scope 2 Guidance. **Applies to QWATT directly?** No; both bind the organisation that reports an inventory. **Creates market-recognized environmental attributes?** No.

### 3.1 Corporate Accounting and Reporting Standard

- **Purpose.** Rules for a company GHG inventory: boundaries, scopes 1 to 3, base year, reporting (from memory, TO VERIFY).
- **Current status and version.** Revised edition, 2004, the latest published edition according to GHG Protocol's development plan of July 2026 (snippet-level, TO VERIFY VB-08e) [R4:S18].
- **Requires an accredited or authorised organization?** No. Verification is optional (from memory).
- **Technical requirements QWATT should implement.** None directly. Generation data must stay traceable to site, meter, interval and method, so that a user can cite it as activity data (inference).
- **Enacted versus proposed.** Enacted: the 2004 edition. Proposed: a third edition, to be merged with Scope 2, Scope 3, the Actions and Market Instruments work and ISO 14064-1 into one co-branded GHG Protocol and ISO standard (partnership announced 9 September 2025; consolidated consultation planned for Q2 2027; publication reported for Q4 2028, a date the fact-check could not read in full and that one digest gives as 2027, VB-08e) [R4:S18] [R4:S19] [R4:S20] [R4:S21].

### 3.2 Scope 2 Guidance (2015)

- **Purpose.** Amends the Corporate Standard for purchased electricity, steam, heat and cooling.
- **Current status and version.** First and only edition, January 2015. No adoption of a revision was found as of 2026-12-30 (search digests; publisher page not opened). A third-party summary page, fetched, says the same; it is not a publisher source (TO VERIFY VB-08a) [R4:S01] [R4:S02] [R4:S70].
- **Requires an accredited or authorised organization?** None is named. Criterion 3 requires tracking and retirement, normally in a certificate registry (from memory) [R4:M1].
- **Technical requirements QWATT should implement.** A QWATT record must never be presented as a contractual instrument. The record will carry what a reporter needs to test the criteria: generator identity, market, technology, interval, meter provenance, and whether an EAC exists for the same MWh (§13).
- **Enacted versus proposed.** Enacted: dual reporting, the eight quality criteria, the residual-mix rule. Proposed: every row of the revision table.

**Dual reporting** (from memory, consistent with [R4:S24] [R4:S70]). A company with operations in markets that offer contractual instruments reports two scope 2 totals. The location-based total uses grid-average emission factors for the place of consumption. The market-based total uses factors from contractual instruments, in this order: EACs; direct contracts such as power purchase agreements; supplier or utility rates; residual mix; other grid average. A renewable purchase enters as an emission rate of zero, not as avoided emissions [R4:S24].

**Scope 2 Quality Criteria.** The list is a paraphrase from memory [R4:M1]. Neither research pass opened the Guidance; items 6 and 7 are condensed; nothing here is a quotation (VB-08a). Search digests confirm only the count of eight [R4:S01] [R4:S03]. Instruments used in the market-based method must:

1. convey the direct GHG emission rate attribute of the unit of electricity produced;
2. be the only instrument that carries that attribute claim for that quantity of generation;
3. be tracked and redeemed, retired or cancelled by or on behalf of the reporting entity;
4. be issued and redeemed as close as possible to the period of consumption (vintage);
5. come from the same market as the consuming operations (market boundary).

Three further criteria apply by case:

6. a utility-specific emission factor is calculated on delivered electricity and includes the certificates retired on behalf of customers;
7. for direct purchases and on-site generation, the instruments that convey the claim go to the reporting entity only, and the facility's output carries the claim for no other user;
8. a residual mix is available for consumers' calculations, or its absence is disclosed.

**Residual mix.** A company without qualifying instruments uses the residual mix. Where none is published it discloses that and uses a grid average (from memory) [R4:S03] [R4:M1]. For Chile an official residual factor is reported (Ministerio de Energía, Resolución Exenta 61 of 2026; snippet-level, TO VERIFY; doc 03 §3.18) [R8:S37].

**Status of the revision as of 2026-12-30.** Every row is a proposal or a process step (snippet-level; VB-08b to VB-08f).

| Date | Event | Source |
|---|---|---|
| 14 July 2025 | The Independent Standards Board (ISB) approves the market-based and location-based revisions for consultation, and votes 7 to 4 against taking the marginal impact method into it | [R4:S06] [R4:S07] |
| 20 October 2025 to 31 January 2026 | Public consultation. Market-based proposals: hourly matching, a deliverable grid region, an exemption threshold, a legacy clause, standard supply service, phase-in. Nearly 1,100 responses from 56 countries | [R4:S04] [R4:S05] |
| 14 July 2026 | ISB direction: majority support for two market-based methods; an interim transition communication is approved | [R4:S16] |
| 29 July 2026, revised 25 August 2026 | Summary of feedback. Secondary sources report that 70% of 909 respondents gave little or no support to hourly matching and 22% were in favour, and that 59% opposed deliverability (base not confirmed; the revision changed respondent counts) | [R4:S08] [R4:S29] [R8:S86] |
| 21 and 22 September 2026 | ISB draft: location-based reporting required; the status of market-based reporting left open; the 2015 method usable for a transition period whose end year is not set | [R4:S17] |
| 6 and 16 October 2026 | Market-based Method Update. Method 1: hourly matching, deliverability, incrementality. Method 2: the 2015 requirements, usable until a date to be determined | [R4:S10] [R4:S11] [R4:S14a] |
| 30 October to 18 November 2026 | Workshop outcomes, labelled draft. Two digests read them differently: an hourly-based method that may become mandatory where a registry issues hourly, deliverable certificates; or a recommended method with required disclosure of the incremental share of procurement. ISB pulse checks show supermajority support for the outcomes presented | [R4:S12] [R4:S13] [R4:S15] |
| About 15 December 2026 | ISB vote planned. Outcome not found | [R4:S14] [R4:S28] |
| Q2 2027; Q4 2028 | Consolidated consultation; joint standard (the Q4 2028 date is not confirmed, VB-08e). The end date of the 2015 method is not set | [R4:S19] |

Consequence for the design (inference). Until an adopted text is read at the publisher, no QWATT document may treat hourly matching, deliverability or incrementality as a requirement, and none may treat them as rejected. The data model keeps what either outcome would need: hourly quantities, a grid-region tag and the commissioning date (§13 rows 2 and 10).

## 4. ISO standards on GHG quantification, verification, claims and energy management

Fields shared by all eight standards. **Geographic applicability:** global. **Mandatory or voluntary:** voluntary; binding only where a law, programme or contract cites the standard. **Applies to QWATT directly?** No. **Creates market-recognized environmental attributes?** No. **Evidence level:** editions and review stages up to 2 June 2025 were read by the fact-check in a fetched mirror of the ISO catalogue (fact-check R4 row 5); later events are snippet-level; statements about content are from memory because the texts are paywalled.

| Standard and purpose | Current status and version | Requires an accredited or authorised organization? | Technical requirements QWATT should implement | Enacted versus proposed |
|---|---|---|---|---|
| **ISO 14064-1:2018.** Quantification and reporting of an organisation's GHG emissions and removals | Edition 2 (December 2018); confirmed 2024; marked to be revised from October 2024. Guidance ISO/TS 14064-4:2025: published record not seen [R4:S32] [R4:S33] | No. Verification, if sought, follows ISO 14064-3 | None. Annex E requires a location-based electricity figure and allows a market-based one (from memory; VB-09d) [R4:M2] | Enacted: 2018 edition. Proposed: third edition at working-draft stage. A draft amendment, ISO 14064-1:2018/DAmd 1 (reported purpose: a definition of avoided emission), is reported cancelled and replaced by the revision (VB-09a) |
| **ISO 14064-2:2019.** Project-level quantification, monitoring and reporting of emission reductions or removals | Edition 2 (April 2019); to be revised since October 2024 [R4:S36] | No. Credits need a crediting programme and its validation and verification bodies (from memory) | None now. Relevant only if someone quantifies a project with QWATT data as monitoring evidence | Enacted: 2019 edition. Proposed: revision at an early stage (VB-09c) |
| **ISO 14064-3:2019.** Requirements for verifying and validating GHG statements | Edition 2 (April 2019); confirmed 2024. Companion ISO 14064-5:2026 on remote techniques [R4:S35] [R4:S34] | Not by itself. Programmes usually require a verifier accredited to ISO 14065 | None. An engagement works to an agreed level of assurance (reasonable or limited), a materiality threshold and an evidence-gathering plan, and the verifier traces figures to source data (from memory). A re-computable QWATT evidence trail could feed that work; it is not a verification in this sense, and a measurement evidence tier is not a level of assurance | Enacted (VB-09b) |
| **ISO 14065:2020.** Requirements for bodies that validate and verify environmental information; the sector application of ISO/IEC 17029 | Edition 3 (December 2020); reported confirmed in 2026 [R4:S37] | Yes in effect: conformity is shown through accreditation by a national accreditation body | None. QWATT does not propose to become a verification body | Enacted (VB-09b) |
| **ISO/IEC 17029:2019.** Competence, consistent operation and impartiality of validation and verification bodies in any sector | Edition 1 (October 2019); confirmed 2025 [R4:S38] | It is the accreditation criterion itself | None. Definitions to adopt: validation asks whether a claim is plausible for an intended future use; verification asks whether a claim is truthfully stated | Enacted |
| **ISO 14067:2018.** Carbon footprint of products | Edition 1 (August 2018); to be revised; working draft ISO/WD 14067.2 [R4:S39] [R4:S40] | No | None. Supplier-specific electricity counts only with contractual instruments that meet uniqueness and tracking conditions (from memory; VB-09d) [R4:M2] | Enacted: 2018 edition. Proposed: second edition at working-draft stage (VB-09c) |
| **ISO 50001:2018.** Energy management system requirements | Edition 2 (August 2018) with Amd 1:2024 on climate action changes; a preliminary work item of 29 September 2026 is unconfirmed [R4:S41] [R4:S41b] | Only for certification: bodies accredited to ISO/IEC 17021-1 with ISO 50003 (from memory) [R4:M3] | None. Users with a certified system need metering data of known accuracy (inference) | Enacted. Revision at preliminary stage, unconfirmed (VB-09c) |
| **ISO 14068:2026** (formerly ISO 14068-1:2023). Requirements for carbon-neutrality claims; reductions and removals in the value chain come before offsetting | ISO 14068-1:2023 replaced by ISO 14068:2026 (September 2026); ISO reports that only the title and number changed [R4:S42] | No | None. QWATT data cannot support a carbon-neutrality claim | Enacted: ISO 14068:2026. Proposed: ISO/DIS 14060 on net zero, consultation launched June 2026 [R4:S44] [R4:S44b] (VB-09c) |

**Accreditation chain.** ISO/IEC 17029 and ISO 14065 take effect through accreditation bodies and their mutual recognition; the International Accreditation Forum (IAF) extended its multilateral arrangement to ISO/IEC 17029 in 2019 [R4:S38b]. IAF is reported to have ceased operations on 1 January 2026: IAF and ILAC combined into Global Accreditation Cooperation Incorporated, one arrangement replaces the IAF MLA and the ILAC MRA, and existing accreditations stay valid (snippet-level; fact-check R4 row 8; TO VERIFY VB-10a). A reference to an IAF MLA signatory written before that date must be read against the successor body's list.

**Chile, cross-reference only.** Doc 03 owns who may verify in Chile. In short (snippet-level): the green-tax offset system requires an external auditor authorised by the Superintendencia del Medio Ambiente, for which accreditation under ISO/IEC 17029:2019 and ISO 14065:2020 is reported as a condition; HuellaChile recognises verification entities [R4:S45] [R4:S45b] [R4:S46] [R4:S46b]. A review of the regulation behind the auditor rules is reported opened on 18 December 2026 [R2:S37] (doc 03 §3.17). Neither regime covers renewable-electricity evidence as such (inference; fact-check R4 row 10).

**Consequence.** QWATT is not an accreditation body, a verification body or a GHG programme. A `technical_verifier` reviews under QWATT's own method; only an `independent_auditor`, ideally an accredited body, gives an external opinion (doc 11; ADR-021).

## 5. EnergyTag — Granular Certificate Scheme Standard and Matching Standard

- **Purpose.** Voluntary standards for granular certificates (GCs), which cover a production interval of at most one hour in UTC, and for matching claims built on them [R4:S48] [R4:S53] [R3:S70].
- **Geographic applicability.** Global. A GC scheme operates per domain, on or beside an existing EAC scheme [R4:S53].
- **Current status and version.** Granular Certificate Scheme Standard Version 2 and Granular Certificate Matching Standard V1, launched March 2024 (official dates VB-11a); no Version 3 was found (snippet-level) [R4:S48] [R4:S49] [R4:S54] [R4:S56] [R8:S60]. A GC Registry API Specification Version 2 exists; its contents were not seen (VB-11e) [R8:S63].
- **Mandatory or voluntary.** Voluntary.
- **Applies to QWATT directly?** No. It addresses GC issuers, registry operators, production registrars, measurement bodies and account holders; the Matching Standard adds matchers and claim verifiers [R4:S53] [R4:S49].
- **Requires an accredited or authorised organization?** Yes, for the label: an assessor approved by EnergyTag assesses the applicant, who becomes an EnergyTag Accredited GC Issuer [R4:S50] [R8:S62]. Three are reported as listed (VB-11b): Energinet DataHub A/S (Configuration 1, Denmark), Flexidao SES S.L.U. (Configuration 3) and Granular Energy (Configuration 3) [R4:S51] [R4:S52] [R3:S71] [R8:S61] [R8:S61b]. The first two were announced on 25 June 2025; Granular Energy's accreditation date is not known. Accreditation is not a precondition for hourly certificates, which PJM-GATS, NAR and NEPOOL-GIS provide under their own rules (§2.5). A process for claim verifiers is described as being finalised on an undated page [R4:S53b].
- **Creates market-recognized environmental attributes?** Partly (inference). A GC from an accredited issuer is a voluntary-market instrument. No statute found recognises it. Under the 2015 Scope 2 Guidance the claim still rests on the underlying EAC.
- **Technical requirements QWATT should implement.** None are imposed. Reference fields for an hourly export are in §13 rows 2 and 10. EnergyTag's requirements for measurement data were not retrieved (VB-11d).
- **Enacted versus proposed.** The standards are published and voluntary. The use of hourly certificates in GHG Protocol accounting is proposed (§3.2).

**Relation to the underlying certificate (snippet-level)** [R4:S53] [R4:S52] [R4:S58] [R3:S28].

| Configuration | Who issues the GC | Relation to the EAC |
|---|---|---|
| 1 | The EAC issuing body itself | GCs are issued directly; nothing is cancelled. EnergyTag's preferred long-term model |
| 2 | Approved third parties under the rules and oversight of the EAC issuing body | The GC scheme extends the EAC scheme |
| 3 | A GC issuer acting where the EAC issuing body does not coordinate | GCs are issued only against EACs already cancelled; the GC beneficiary must match the beneficiary of the cancelled EAC. Such GCs are reported as barred from transfer (reported requirement 1.2.48) and as cancelled at issuance (VB-11c) |

So a GC replaces the EAC (Configuration 1), extends it (Configuration 2) or rests on a cancelled one (Configuration 3). Only the third involves cancellation. One Configuration 3 approval is reported to cover GCs built from existing monthly certificates combined with hourly production data [R4:S52]. The GC issuer is reported as responsible for avoiding double counting; the standard is reported to list six double-counting risks, which were not seen (VB-11f) [R4:S53].

**What makes a GC usable in a claim (inference).** Three conditions must hold together: the issuer holds EnergyTag accreditation or is a registry that issues hourly certificates under its own rules; the underlying certificate comes from the tracking system accepted in that market; and the buyer's framework accepts the claim. No other route was found. Hourly measurement data, however well evidenced, meets none of the three by itself. In every configuration the hourly quantities come from a measurement body or the registry's own data source. Where a technology provider's hourly data would enter, and under what conditions, is not known (VB-11d).

**Matching Standard.** Beyond its roles (matchers and claim verifiers) the content of the Granular Certificate Matching Standard V1 was not retrieved (VB-11a). Doc 07 must not present QWATT's internal matching view as conforming to it.

An I-TRACK page endorses EnergyTag's Scheme Standard; the page is undated and may concern the first version (VB-01h) [R4:S55] [R3:S15b].

**Reference data model (fetched).** Project-Origin is an open-source registry project (Apache-2.0) whose founding partnership includes Energinet. Its documentation names EnergyTag compliance as a goal, which is not accreditation of the software [R4:S60b] [R4:S60c] [R8:F4]. Each GC carries a registry name and UUID, a grid area, a period ("Start is considered inclusive and End exclusive"), a quantity that is "a whole number in **Wh**" and is hidden behind a Pedersen commitment, AIB technology and fuel codes and an asset ID [R4:S60] [R3:S74]. A Project-Origin GC "can describe either a **production or consumption** of energy at a meter", whereas "In the EnergyTag scheme a GC only relates to the production of energy" [R4:S60b]. The registry README states that using blockchains for this volume "would be infeasible" (fact-check R4 row 13) [R4:S60c].

## 6. Buyer-side criteria

Fields shared by the three rows. **Geographic applicability:** global, applied per market. **Mandatory or voluntary:** voluntary; binding on members or on companies that seek validation. **Applies to QWATT directly?** No; they apply to companies that buy or generate electricity. **Requires an accredited or authorised organization?** None is named; claims rest on instruments from tracking systems. **Creates market-recognized environmental attributes?** No. **Evidence level:** snippet-level throughout.

| Framework and purpose | Current status and version | Requirements that bear on evidence | Technical requirements QWATT should implement | Enacted versus proposed |
|---|---|---|---|---|
| **RE100 technical criteria** (Climate Group, with CDP). What counts toward a member's 100% renewable electricity commitment | Published 24 March 2025 (file dated 15 April 2025; version 5.0 according to secondary sources). Documents dated July 2026 are reporting and accountability guidance, not new criteria [R4:S65] [R4:S66] [R4:S67] [R4:S69b] | Certificates tracked, redeemed and cancelled by or on behalf of the claimant (reported). Procurement matched to consumption by market, in general a country. From 1 January 2024 a fifteen-year limit on commissioning or re-powering, with a 15% allowance and reported exemptions that include self-generation [R4:S65] [R4:S66] [R4:S68] | Commissioning and re-powering dates, technology, country and grid; a reference to cancellation evidence | In force for members; reviewed about every two years [R4:S69]. Reported and unconfirmed: cancellation in official registries required from the 2027 CDP cycle (VB-12a) |
| **CDP.** Disclosure system; the reporting channel for RE100 | Technical note on accounting of scope 2 emissions, 2026 version; content not read (VB-12b) [R4:S71] [R4:S71b] | Follows the 2015 Scope 2 Guidance until that changes (inference) | Nothing beyond §3.2 and the RE100 row | In force |
| **SBTi Corporate Net-Zero Standard.** Criteria for validated corporate targets | Version 2.0 published 11 June 2026; reported in effect 31 January 2027; validation against it from 1 February 2027; the previous version usable until 31 January 2028 [R4:S72] [R4:S74] | Category A companies must calculate and report the share of scope 2 electricity matched hourly in activity pools of 10 GWh per year or more (assurance criterion CNZS-C32.4). Hourly matching is not a requirement for target compliance. The 50%, 75% and 90% levels belong to an optional recognition programme (CNZS-C33). Geographic matching by deliverability regions is required (fact-check R4 row 19; VB-12c) [R4:S72] [R4:S72b] | Hourly data, a grid-region tag, the commissioning date | Published. Draft: interpretations of the electricity criteria, published 5 November 2026 for comment; outcome not found [R4:S73] |

Related and not re-checked: the technical criteria of the Climate Group's 24/7 Carbon-Free Coalition (version 1 of 29 May 2025; latest seen 1.03) are reported to require hourly matching (snippet-level; VB-12d) [R4:S75]. Which instruments they accept was not retrieved.

## 7. Avoided-emissions guidance; EACs, offsets and credits

- **Purpose.** Estimate the difference between emissions with and without a product, project or action.
- **Geographic applicability.** Global.
- **Current status and version.** Several documents, snippet-level unless tagged: the Scope 2 Guidance (2015), under which avoided emissions may be calculated and are reported separately [R4:S24]; a WRI working paper of January 2019, under which comparative impacts should not be used to adjust scope 1, 2 or 3 [R4:S23]; WBCSD Guidance on Avoided Emissions v2.0, 24 July 2025 [R4:S62]; IEC 63372:2026, 20 January 2026 (fact-check R4 row 16) [R4:S47]; ISO 14064-2:2019 for projects (§4); GHG Protocol project-accounting documents of 2005 and 2007 (from memory) [R4:M4].
- **Mandatory or voluntary.** Voluntary.
- **Applies to QWATT directly?** Only if QWATT publishes an avoided-emissions figure.
- **Requires an accredited or authorised organization?** No; assurance is optional. Credits differ: they need a crediting programme with validation and verification bodies.
- **Creates market-recognized environmental attributes?** No. An avoided-emissions estimate is neither an EAC nor a credit.
- **Technical requirements QWATT should implement.** None in the evidence layer. A figure, if ever shown, must state its baseline, factor source and year and its method, and must stay apart from any inventory or instrument claim (doc 07; ADR-019).
- **Enacted versus proposed.** Published: the documents above. Proposed: GHG Protocol's consequential electricity-sector method (consultation closed 31 January 2026), which feeds the Actions and Market Instruments standard (exposure draft planned for Q2 2027) [R4:S09] [R4:S22]; the ISO 14064-1 draft definition of avoided emission, reported cancelled (VB-09a).

**Credit integrity bodies (context; snippet-level; VB-13).** The ICVCM Governing Board decided in 2024 that eight renewable-energy methodologies do not meet its additionality requirements. On 30 April 2026 it gave conditional approval to Verra VMR0017 v1.0 for grid-connected renewables, with no historical issuance approved [R4:S63] [R4:S63b] [R4:S63c]. VCMI Claims Code v3.1 (August 2025) was not checked [R4:S64].

**The three things kept apart** (from memory, consistent with [R4:S23] [R4:S24]). An offset is a use of credits, not a separate instrument.

| | Energy attribute certificate | Carbon credit | Avoided-emission estimate |
|---|---|---|---|
| Unit | 1 MWh of generation with its attributes | 1 tCO2e reduced or removed against a baseline | tCO2e, calculated |
| Created by | An issuer in a tracking system | A crediting programme, after validation and verification | Whoever calculates it |
| Use | Market-based scope 2; renewable electricity use claims | Compensation or contribution claims; never adjusts scopes 1 to 3 | Reported apart from the inventory |
| Tests | Unique claim, tracking and retirement, vintage, market boundary | Additionality, baseline, validation and verification | Stated baseline, factor and method |

One facility can be the source of both an EAC and a carbon credit. How the Scope 2 Guidance treats that case was not retrieved (VB-08g). Green-e's Chile standard is reported to accept I-REC(E) only from generation that kept the rights to emission-reduction certificates or offsets (§2.5), which is why §13 row 6 carries a declaration on carbon instruments.

## 8. Metering, calibration and data-protocol standards

Defaults for §8.1 to §8.13, unless a block says otherwise. **Geographic applicability:** international. **Mandatory or voluntary:** voluntary; binding where a law, grid code or contract cites the standard. **Applies to QWATT directly?** No: the standards apply to the meters, transformers, sensors, protocols and laboratories that QWATT selects or relies on. **Requires an accredited or authorised organization?** None for QWATT. **Creates market-recognized environmental attributes?** No. **Enacted versus proposed:** published. **Evidence level:** editions and dates are snippet-level, because the IEC, ISO, ANSI, OIML, EU and NIST pages were not opened; clause-level content such as error-limit tables was not retrievable; fetched items are tagged. Chilean metering rules are in doc 03.

### 8.1 IEC 62052-11 and IEC 62053-21, -22, -23, -24, -41 (electricity meters)

- **Purpose.** Type-test requirements and accuracy classes. 62052-11: general requirements, AC and DC. 62053-21: static AC active-energy meters, classes 0,5, 1 and 2. 62053-22: transformer-operated meters, classes 0,1 S, 0,2 S and 0,5 S. 62053-23 and -24: reactive energy. 62053-41: static DC meters, classes 0,5 and 1 [R5:S01] [R5:S02] [R5:S03] [R5:S04] [R5:S05] [R5:S07].
- **Current status and version.** Edition 2.0, June 2020; 62053-41 Edition 1.0, June 2021; no IEC amendment found; European amendments exist [R5:S06]. IEC's abstract of 62053-23 is reported to say that the part will be withdrawn and should not be used for new meter designs. One search extract shows a withdrawal date of 6 November 2026 and three show none, so its status on the study date is unknown [R5:S03] (fact-check R5 row A2). That status and a reported second edition of 62053-41 are VB-14a.
- **Requires an accredited or authorised organization?** A test laboratory for type tests.
- **Technical requirements QWATT should implement.** Record per meter the declared class, the standard with its edition, and the certificate identifier. The class is a property of the meter's own energy register under type-test conditions (inference from the standards' scope; class index as percentage error limit from memory [R5:M2]). Energy that a gateway integrates from polled power does not carry it. This is the basis of tiers T1 and T2 and of ADR-006.

**What a class index does not say** (from memory, TO VERIFY VB-14a) [R5:M2]. The index is the percentage error limit of the meter alone, at reference conditions and over a stated current range. The limits at low load and the allowances for influence quantities are in tables that were not retrieved. A class index is therefore not the uncertainty of an interval value or of a monthly total, and it leaves out transformer and installation errors (§8.5). QWATT must not turn a class into an uncertainty figure.

**Register resolution** (inference). An interval computed as the difference of two register readings carries a quantisation error of up to one register step, whatever the interval's energy. The error does not accumulate when every delta is taken from the same cumulative register. The bench register map integrates power for this reason: the counter resolves 1 Wh and a five-minute interval at 150 Wp is about 12 Wh, so one step is about 8% (`QWATT:ingest/maps/pzem-017.json:22`). Register resolution will be recorded per device, and interval-level checks must allow for it (doc 06).

### 8.2 ANSI C12.1, C12.20 and C12.32

- **Purpose.** US accuracy classes for electricity meters (0.1, 0.2, 0.5); C12.32 covers DC meters [R5:S11] [R5:S12] [R5:S13] [R5:S14]. United States; quoted on datasheets worldwide.
- **Current status and version.** C12.20-2015 is historical: its content was merged into ANSI C12.1 with the 2022 edition. The ANSI webstore lists C12.1-2026 as revising C12.1-2024 (fact-check R5 row A3; publication date VB-15a). C12.32-2021 was not re-checked.
- **Technical requirements QWATT should implement.** The declared-standard field will hold standard and edition, because a meter may now be declared against C12.1 and not C12.20. An ANSI class is not equated with an IEC or MID class without evidence.

### 8.3 EU Measuring Instruments Directive 2014/32/EU, EN 50470-3 and -4, Directive (EU) 2026/706

- **Purpose.** Legal metrology for active electrical energy meters placed on the EU market (Annex V, MI-003), with class indices A, B and C [R5:S15]. EU and EEA; mandatory there for meters in scope; no legal effect in Chile.
- **Current status and version.** Directive 2014/32/EU is in force. EN 50470-3:2022 (AC) and EN 50470-4:2023 (DC); harmonisation status VB-15c [R5:S19]. Directive (EU) 2026/706 (in force 9 April 2026; transposition by 10 April 2028; application from 10 October 2028) adds electric-vehicle supply equipment and adjusts Annex V for smart meters and direct-current measurement; its text was not read [R5:S16] [R5:S17] [R5:S18]. Also reported and unread: transitional rules with the dates 10 April 2030 and 10 April 2038, and a Council document of 8 May 2026 (8587/26) described as a corrigendum to annex text on gas and electricity meters (fact-check R5 row A4; VB-15c).
- **Requires an accredited or authorised organization?** Yes: notified bodies (from memory) [R5:M2].
- **Technical requirements QWATT should implement.** An MID marking with class and certificate number will be accepted as type-approval evidence, and the number recorded. "MID" must not be written where no certificate was seen. Example: the vendor page of an IoT meter named in QWATT's design documents (`QWATT:docs/VERIFICATION-MODEL.md:50`) states accuracy class B against IEC 62053-21, with 1% accuracy based on the vendor's internal validation [R5:S58]. Class B is a class index of EN 50470 and the MID, while IEC 62053-21 uses numeric classes, so the wording mixes two systems (inference; fact-check R5 row B9). No MID certificate was found, so the device is unclassed until one is produced.

### 8.4 OIML R 46

- **Purpose.** International recommendation for active electrical energy meters; a model for national legal metrology [R5:S20]. Chile's OIML status was not checked (VB-15b).
- **Current status and version.** R 46-1 and R 46-2 of 2012, R 46-3 of 2013; a revision is at committee-draft stage (proposed) [R5:S20] [R5:S21] [R5:S22].
- **Requires an accredited or authorised organization?** OIML-CS issuing authorities, for certificates (from memory) [R5:M2].
- **Technical requirements QWATT should implement.** An OIML R 46 certificate is one more accepted value of approval evidence.

### 8.5 IEC 61869 (instrument transformers)

- **Purpose.** Accuracy classes of the current and voltage transformers that feed transformer-operated meters.
- **Current status and version.** IEC 61869-1:2023, Edition 2.0; IEC 61869-2:2012 for current transformers, including classes 0,2 S and 0,5 S [R5:S09] [R5:S10].
- **Technical requirements QWATT should implement.** The chain error is meter plus transformer plus installation (orientation, phase assignment). Transformer model, ratio, rated current, class and serial will be recorded per channel; a direct-connected meter is proposed where the current allows (doc 06). Clamp-on transformers sold with IoT meters often carry no IEC 61869 class statement (from memory, TO VERIFY on the datasheet) [R5:M4].
- **Sizing check on the planned kit** (inference). The kit lists a current meter with 120 A current transformers for generation, battery and consumption, and a 5 kW hybrid inverter (`QWATT:piloto.html:234`, `QWATT:piloto.html:227`). On an assumed 220 V single-phase supply, 5 kW is about 23 A, about 19% of the transformers' rating, and output is lower for most of the day: 1 kW is about 4.5 A, under 4% of rating, and 250 W is about 1.1 A, under 1%. Whether a transformer's class holds at those fractions of rated current, and below which fraction the standard states no limit at all, must be read from the limits table of IEC 61869-2, which was not retrieved (VB-14d). The design consequence does not wait for that table: a transformer must be chosen so that the plant's normal output falls inside the current range over which its class is stated, and the kit as listed does not show that. In this kit the PV input and the 48 V battery are direct-current circuits (`QWATT:piloto.html:228`). An inductive current transformer measures alternating current only, so those two channels need DC meters or AC-side measurement points (doc 06). Supply voltage, phase count and sensor type are to be confirmed (VB-16d).

### 8.6 IEC 61724-1:2021 and ISO 9060:2018 (PV monitoring; irradiance sensors)

- **Purpose.** IEC 61724-1 defines equipment, methods and classes for PV performance monitoring. ISO 9060 classifies pyranometers in classes A, B and C [R5:S23] [R5:S24] [R5:S26] [R5:S27].
- **Current status and version.** IEC 61724-1 Edition 2.0, July 2021; it replaces the 2017 edition and removes Class C, leaving A and B. ISO 9060:2018 replaced the 1990 edition [R5:S25].
- **Requires an accredited or authorised organization?** None; conformity is self-declared. Sensors are calibrated by ISO/IEC 17025 laboratories.
- **Technical requirements QWATT should implement.** A QWATT node must not be described as Class A or B. The energy-meter class required per monitoring class was not retrievable, and the values the researcher remembered are not used (VB-14b) [R5:M1]. Irradiance sensors and reference cells are plausibility evidence only, never a quantity source.

### 8.7 IEC 62056 DLMS/COSEM

- **Purpose.** Data model and application layer for meter data exchange, with security suites; common for utility smart meters [R5:S28] [R5:S30].
- **Current status and version.** IEC 62056-5-3:2023 (Edition 4.0); DLMS UA Green Book Edition 12 (28 May 2025) [R5:S29]. Security suites as described by third-party sources (VB-14c): suite 0 uses AES-GCM-128; suite 1 adds ECDSA and ECDH on P-256 with SHA-256; suite 2 uses AES-GCM-256 with P-384 and SHA-384 [R5:S31].
- **Requires an accredited or authorised organization?** DLMS UA conformance certification applies to meter vendors.
- **Technical requirements QWATT should implement.** Roadmap only. A DLMS/COSEM adapter is the route to utility meters and to signatures that originate in the meter. Suite 0 authenticates only to holders of the shared key, so a third party cannot check it (inference); suite 1 signing support must be checked per meter model (VB-16c). Whether such a signature covers only a message exchange, or can be exported and kept as a lasting signature over a register value, must also be checked per model; the texts were not read. QWATT has no DLMS adapter today (`QWATT:protocol/interval.schema.json:35`).

### 8.8 Modbus RTU and TCP; Modbus/TCP Security

- **Purpose.** Register-based fieldbus protocol used by QWATT's existing adapters (`QWATT:protocol/interval.schema.json:35`); a de facto standard of the Modbus Organization. **Applies to QWATT directly?** Yes, as implementer of the adapters.
- **Current status and version.** The base protocol has no authentication, confidentiality or cryptographic integrity. Modbus/TCP Security v3.6 (30 July 2021) adds TLS with X.509 mutual authentication (VB-16a) [R5:S32] [R5:S33]. Serial-link security exists only as an individual IETF draft, now version -07 (August 2026; fact-check R5 row A8); it is a proposal [R5:S34].
- **Technical requirements QWATT should implement.** The threat model (doc 10) must state that any device on the bus can read, spoof or reset the meter. The manual of the DC meter module in QWATT's bench design (fetched) states a measurement accuracy of 1%, cites no metering standard or class, and documents an energy-reset command without authentication and a calibration command with a default password [R5:F3]. A gateway signature therefore attests what the gateway read, not what the meter measured (inference). The same manual gives a voltage range of 0.05 to 300 V and an energy register of 0 to 9,999 kWh in 1 Wh steps. If the same module were used on the rooftop, two things follow (inference): one string of the eight planned panels would sit near 336 V at Vmp (8 × 42 V; `QWATT:piloto.html:226`), above that range, unless the array is split; and 9,999 kWh is about 2,270 hours of output at the 4.4 kW nameplate (`QWATT:protocol/gates.spec.json:69`), so the register would reach its stated maximum after roughly one to two and a half years at an illustrative capacity factor of 25% to 10% (arithmetic on an assumed range, not a site estimate), that is, several times in the plant's life. What the register does at that point (wrap to zero or stop) is not stated in the manual; rollover handling must be specified from a test on the device, not assumed (DQ-012; doc 06 §5.4, rule N-6).

### 8.9 SunSpec Modbus

- **Purpose.** Standard Modbus information models for inverters, meters and sensors (SunSpec Alliance). IEEE 1547-2018 names SunSpec Modbus among the interfaces a distributed energy resource may offer; a Sandia report describes the security requirements for those protocols as not comprehensive (VB-16e) [R5:S36].
- **Current status and version.** Models read in the public repository (fetched) [R5:F2]: model 1 carries manufacturer, model, version and serial number; model 203 (three-phase wye meter; model 201, read in the same repository, is its single-phase counterpart) carries electrical quantities and energy counters and has no point for accuracy class, calibration, timestamp or signature; models 3 and 4 define a Secure Dataset Read, a value computed by the device over a set of registers, with the algorithms none, AES-GMAC-64 and ECC-256 listed; models 8 and 9 carry X.509 certificates. Of those algorithms only the elliptic-curve one would let a third party check a value without holding the device's secret key (inference). Secure SunSpec Modbus requirements were approved on 10 December 2025 [R5:S35]. Their conformance test procedures are reported at TEST status since 13 May 2026, with public review closed on 1 August 2026; a certification press release of 21 October 2026 was not read (fact-check R5 row A9; VB-16b).
- **Requires an accredited or authorised organization?** SunSpec certification is for device vendors.
- **Technical requirements QWATT should implement.** A SunSpec register map that reads model 1 identity and the cumulative energy points gives vendor-neutral identity and counters for the inverter source. Whether fielded devices implement models 3, 4 and 8 is unknown (VB-16b).

### 8.10 IEC 61850, IEC 60870-5-104, IEC 62351 and OPC UA

- **Purpose.** Utility automation and telecontrol protocols with their security series. OPC UA is an industrial data-exchange standard with message security modes None, Sign and SignAndEncrypt [R5:S40]. Grid operators require these protocols for telecontrol.
- **Current status and version.** IEC 61850-7-420:2021; IEC 62351-3:2023; IEC TS 60870-5-7:2025; the current OPC UA version was not established (VB-14e) [R5:S37] [R5:S38] [R5:S39].
- **Technical requirements QWATT should implement.** Nothing for a minimum pilot. For utility-scale plants, data will be taken through the plant's existing interface. These protocols carry operational telemetry; settlement energy comes from the revenue-meter chain (inference). Channel signing protects a session; it is not a lasting signature on a datum.

### 8.11 IEC 62443 and NIST guidance for gateways

- **Purpose.** Design references for the gateway: IEC 62443 (security of industrial automation and control systems; 62443-4-2 component requirements); NIST SP 800-82 (operational technology); NIST IR 8259A (baseline capabilities of IoT devices); NIST IR 8498 (smart inverters); IEEE 1547.3-2023 (cybersecurity of distributed energy resources).
- **Current status and version.** IEC 62443-4-2:2019; IEC PAS 62443-2-2:2025, with ISA-TR62443-2-2-2025 as its ISA counterpart [R5:S41] [R5:S42]. NIST SP 800-82 Rev. 3 (28 September 2023); Rev. 4 is an initial public draft (21 September 2026) and must not be cited as final. IR 8259A (29 May 2020); IR 8498 (20 December 2024); IEEE 1547.3-2023 (11 December 2023) (VB-17a) [R5:S43] [R5:S44] [R5:S45] [R5:S46] [R5:S47].
- **Requires an accredited or authorised organization?** Only if a certificate of conformity were sought.
- **Technical requirements QWATT should implement.** The foundational requirements of 62443-4-2 and the capabilities of IR 8259A will serve as the gateway checklist: unique identity, authenticated access, software integrity, least functionality, audit log, protected keys, no default credentials, an update path (list partly from memory). The wording is "designed with reference to", never a statement of conformity, absent an assessment.

### 8.12 ISO/IEC 17025:2017 (calibration laboratories)

- **Purpose.** Competence of testing and calibration laboratories. A calibration certificate reports results with measurement uncertainty and metrological traceability, and states conformity only under a stated decision rule [R5:S48] [R5:S49] [R5:S50]. Regulators and contracts require it.
- **Current status and version.** 2017 edition, confirmed 2023. ILAC P10:07/2020 is the traceability policy [R5:S51]; the ILAC arrangement is reported to have passed to the successor body named in §4 (VB-10a).
- **Requires an accredited or authorised organization?** Yes: a laboratory accredited for the quantity and range by a signatory accreditation body; in Chile, INN (doc 03).
- **Technical requirements QWATT should implement.** *Calibrated* will mean a certificate from such a laboratory for the specific serial number, with uncertainty, date and accreditation number. Its hash will be stored at device registration and a recalibration policy will be published (VB-18). This is the calibration element of tier T3. A calibration certificate reports results on one date; whether and how such a certificate may state a validity period or a recalibration interval was not retrieved (VB-18). The word "current" in tier T3 must therefore be defined by QWATT's published interval, or by a regulation or scheme rule where one applies, and the rule that tests it (doc 06a) must name that interval and its source. A calibration certificate reports the errors of one instrument on one date. It confers no type approval and no legal-metrology status, and it does not cover transformers or installation unless they were calibrated with the meter (inference).

### 8.13 Time-synchronisation requirements (cross-cutting)

- **Purpose.** Bind an energy quantity to an interval. Mandatory inside each parent regime.
- **Current status and version.** OCMF carries a synchronisation status per reading (fetched) [R5:F1]. The Chilean transfer-metering annex is reported to require settlement meters synchronised with the official time; the means and the tolerance were not retrieved (fact-check R5 row B19; doc 03) [R5:S64]. For Chilean plants up to 1.5 MW, doc 03 §3.8 reports a meter clock fixed at UTC-3 all year, within three minutes. PTB-A 50.8 covers German smart meter gateways [R5:S60].
- **Technical requirements QWATT should implement.** Each reading will record its observation time and a synchronisation state, the gateway record will name its time source (network time, satellite time, or real-time clock only), and an interval-boundary tolerance will be published (doc 06 §3.7). The 7,500 s limit in the profile (`QWATT:protocol/gates.spec.json:54`) bounds the difference between an interval's reported end and the gateway's receive time (`QWATT:protocol/gates.spec.json:26`). It is a liveness bound, not a timing-accuracy control (DQ-005): it equals 25 five-minute intervals. Three effects follow, all inference:
  - *Clock offset.* An offset moves energy between neighbouring intervals without changing the total. An offset of 60 s shifts 20% of a 5-minute interval's span into its neighbour, 6.7% of a 15-minute interval's and 1.7% of an hour's (offset divided by interval length). At constant power the interval's energy is unchanged; the error is the offset multiplied by the difference in power between the two ends of the interval, so it is largest on ramps and at cloud edges.
  - *Read latency.* With register-delta accounting (ADR-006) the same effect arises when the boundary register is read late: a read 5 s after the boundary at 4.4 kW books about 6 Wh of the next interval into the current one (4,400 W × 5 s ÷ 3,600). That is several register steps on a 1 Wh register. The time of each register read must therefore be recorded, and the agreement checks between two instruments must allow for it.
  - *Fixed-offset meter clocks.* A meter clock fixed at UTC-3 all year agrees with civil time in `America/Santiago` only while that zone is at the same offset. That the zone changes offset during the year is stated here from memory and must be read from the tzdata version in use (DQ-007); the rule below does not depend on it. A timestamp without an offset from such a meter, read as civil or host time, is misplaced by the difference between the two offsets for part of the year. Today the CSV adapter passes such a timestamp to the runtime's date parser, which reads it in the host's time zone (`QWATT:ingest/adapters/csv.js:53`). Each data source must therefore declare its offset or zone, and an undeclared one must be refused (DQ-006; doc 06 §4.2).

  The published tolerance must be set against the shortest interval that a statement or an hourly export relies on.

### 8.14 Statements found on revenue metering and inverter data

| Source | Statement | Evidence |
|---|---|---|
| M-RETS help page | "Inverter data, PVWatts estimates, or calculations are not accepted sources of data" | fetched [R5:F4] |
| SMA and Fronius manuals (third-party copies) | Inverter display values must not be used for invoicing; the display is not a calibrated measuring device | snippet-level [R5:S52] [R5:S53] |
| California PUC, historical programme rules | ±5% metering for expected-performance incentives, with inverter-integrated meters accepted under 10 kW; ±2% for performance-based payments | snippet-level [R5:S54] |
| NREL preprint (Marion, Smith) using Enphase microinverter data | Reference meter ±0.2% against microinverter AC power ±2.5% | snippet-level [R5:S56] |
| Enphase gateway datasheet (third-party hosted copy) | Separates production metering to ANSI C12.20 (±0.5%) from consumption metering at ±2.5% (VB-20) | snippet-level [R5:S59] |
| Clean Energy Regulator, Australia | Points measuring more than 750 MWh per year should use pattern-approved revenue metering for certificate entitlements; inverter data may support eligibility temporarily (VB-20) | snippet-level [R5:S57] |

Reading (inference): inverter registers are treated as indicative. The inverter-side figures found are ±2.5% and ±5%, against ±0.2% to ±2% for dedicated meters, and at least one registry excludes inverter data.

QWATT's agreement gate is a consistency check between instruments, not an accuracy statement (inference from the gate rules):

- In the bench profile two meters may differ by the larger of 5% of the higher reading and a 2 W deadband taken over the interval, about 0.17 Wh for five minutes (`QWATT:protocol/gates.spec.json:58`, `QWATT:protocol/gates.spec.json:111`).
- In the rooftop profile the ratio of AC to DC energy may lie anywhere from 0.88 to 1.0 (`QWATT:protocol/gates.spec.json:76`). For an illustrative conversion efficiency of 0.96, an AC reading about 4% high or about 8% low still passes.
- A bias common to both instruments, or smaller than the band, is not detected (DQ-015).
- `min(A,B)` (`QWATT:protocol/gates.spec.json:18`) is a conservative accounting basis, not a measurement result. Which meter's reading an Issuer takes where two exist is VB-03.

## 9. Signed-metering precedents (prior art)

Fields shared by the three blocks. **Applies to QWATT directly?** No. **Creates market-recognized environmental attributes?** No. They are design precedents only.

### 9.1 OCMF (Open Charge Metering Format) and German calibration law

- **Purpose.** Data format for meter readings from charging stations "that are relevant under calibration law", checked by independent transparency software (fetched) [R5:F1].
- **Geographic applicability; mandatory or voluntary.** The legal regime is German and mandatory there for billing (statutes from memory, VB-17b) [R5:M3]. The format is voluntary and used more widely in electric-vehicle charging [R5:S61].
- **Current status and version; enacted versus proposed.** OCMF v1.4.1, 15 January 2025 (fetched); a published specification [R5:F1].
- **Requires an accredited or authorised organization?** Conformity assessment under German law (from memory).
- **Technical requirements QWATT should implement.** Precedent (fetched). The record is `OCMF|<payload>|<signature>`. The payload has fields for meter serial, a pagination counter, a timestamp with a synchronisation status, an OBIS register identifier, an explicit unit, error flags and a meter status. The default algorithm is ECDSA on secp256r1 with SHA-256. Public keys are distributed out of band, "e.g. via a central register". The meter status values include MANIPULATED and EXCHANGED, the second for a serial number that no longer matches the last known one; they correspond to DQ-018 and DQ-020. A further value, SUBSTITUTE ("A substitute value was formed"), corresponds to DQ-022 on estimated readings. QWATT's reading schema will adopt this field set (doc 06). The signature will be the gateway's and must be labelled so.

### 9.2 BSI Smart Meter Gateway

- **Purpose.** Certified gateway between meters and market participants, with a separate security module, signed and encrypted content data and legal-time synchronisation.
- **Geographic applicability; mandatory or voluntary.** Germany; mandatory there for intelligent metering systems (statute from memory) [R5:M3].
- **Current status and version; enacted versus proposed.** Enacted in Germany. BSI TR-03109-1 Version 2.0 (13 December 2024), reported as to be implemented from 1 January 2027 at the next certification; Version 1.1 is reported valid until 31 December 2027 (fact-check R5 row A11; VB-17b). Protection profile BSI-CC-PP-0073; PTB-A 50.8 (snippet-level) [R5:S60] [R5:S62] [R5:S85].
- **Requires an accredited or authorised organization?** Yes: Common Criteria certification and metrological type examination.
- **Technical requirements QWATT should implement.** Two precedents: the gateway key lives in a hardware security module, and the gateway is itself an approved part of the measuring system. A general-purpose computer that signs with a file-based key is a different trust level and must be described as such; the planned kit lists a Raspberry Pi 4 gateway (`QWATT:piloto.html:235`).

### 9.3 IETF individual draft on energy attestation

- **Purpose.** draft-chursin-rats-energy-attestation-01 proposes a format in which a secure element beside a kWh meter signs energy delta, timestamp and device identity (VB-17c) [R5:S63] [R8:S67].
- **Geographic applicability; mandatory or voluntary.** None; no adoption; no standing.
- **Current status and version; enacted versus proposed.** A proposal: version -01, 30 October 2026, expiring 3 May 2027; version -00 was dated 27 July 2026. It is an individual Internet-Draft, not a working-group document. Its Standards Track label is the author's intended status, not an IETF decision (snippet-level; fact-check R5 row A12).
- **Requires an accredited or authorised organization?** None.
- **Technical requirements QWATT should implement.** None; monitor only. It shows that an architecture similar to QWATT's has been proposed for standardisation, not that a standard exists.

## 10. Trusted time-stamping

### 10.1 RFC 3161 Time-Stamp Protocol

- **Purpose.** A Time Stamping Authority signs the hash of a datum together with a time, so that a third party can later check that the datum existed no later than that time (from memory). It shows nothing about when the underlying measurement was taken, who produced the datum or whether it is accurate.
- **Geographic applicability.** Global. Legal weight depends on national law and on the status of the authority.
- **Current status and version.** IETF Proposed Standard, August 2001, updated by RFC 5816 (snippet-level and from memory; TO VERIFY VB-17d) [R7:T7].
- **Mandatory or voluntary.** Voluntary.
- **Applies to QWATT directly?** No.
- **Requires an accredited or authorised organization?** The protocol itself names none (from memory). Legal recognition may require one: a time-stamp is as strong as the authority that issues it. For Chile see §10.2.
- **Creates market-recognized environmental attributes?** No.
- **Technical requirements QWATT should implement.** It is proposed that Version 1 treat an RFC 3161 time-stamp over each checkpoint as an optional second anchor (doc 09). Long-lived records need renewal before certificates or algorithms expire (from memory) [R7:M1].
- **Enacted versus proposed.** Published.

A ledger close time is not an accredited time-stamp. Stellar's documentation (fetched) says the close time depends on the clock of the validator that proposes the ledger and may lag a few seconds or run up to 60 seconds ahead [R7:D16] [R7:X2]. Doc 09 compares other anchoring techniques, among them OpenTimestamps and transparency logs (RFC 9162) [R7:T1] [R7:T8].

### 10.2 Note on Chile's electronic-signature law

Ley 19.799, Article 5 N° 2, was read in a third-party Git mirror of the official text, not in the official source (fact-check R7 row 19) [R7:T11]. As mirrored, private instruments signed with an advanced electronic signature have the stated evidentiary value but do not prove their date unless it is recorded through "un fechado electrónico otorgado por un prestador acreditado". Article 2 defines the electronic date and names the accrediting body. As mirrored, the last paragraph of Article 5 gives private instruments signed with a simple electronic signature the evidentiary value that follows from the general rules. Which of the two categories the signatures proposed in doc 09 (ADR-012) would fall into is a question for counsel. A bill that would amend the law (Boletín 18286-03) is reported; it is not law.

Open (VB-19): the official consolidated wording; the accrediting body's present name; whether any accredited provider offers time-stamping; and whether the rule touches QWATT's records at all. The point is recorded here because it bears on the choice of a second anchor (doc 09).

## 11. What each framework lets a technology provider like QWATT do, and not do

Research finding with inference. "Can" means the framework has a defined place for it; no such place has been requested or granted.

| Framework | A provider like QWATT can | It cannot | Depends on |
|---|---|---|---|
| I-TRACK Standard | Supply data and evidence packs to a Registrant as its service provider. Apply for Platform Operator accreditation (functions downstream of issuance). Apply for Board approval of a Verification Label. Integrate by API in a registry user function | Issue or represent certificates. Create a tradable instrument on certificates without the Foundation's agreement and Platform Operator accreditation. Present accreditation or approval as an endorsement of quality | I-TRACK Foundation Board; registry operator contracts |
| I-REC(E) Code | Prepare the evidence behind a Registrant's registration and issue request. Offer non-settlement metering evidence for the Issuer's assessment | Decide acceptance. Treat its own data as a substitute for settlement metering data: other evidence counts only where the Issuer judges it of similar or greater quality. Act as Production Auditor for a Registrant it is not independent of. Produce anything that could pass for a registry redemption statement | The Issuer; an independent Production Auditor |
| EU GOs, EN 16325, AIB and EECS | Use Wh granularity, period lengths and data fields as design references | Obtain or support EU GOs for Chilean generation. Supply measured values without authorisation as a measurement body. Claim conformity with EN 16325 | Member State-designated bodies |
| US registries; Green-e; FTC Green Guides | Study the QRE model: an independent meter reader under agreement, or segregation of duties. Test claim wording against Section 260.15 | Have its records treated as certificates. Report inverter data where a registry excludes it. Describe any output as Green-e certified or eligible. Support a claim of using renewable energy with QWATT records alone | Registry agreements; CRS; the claimant |
| GHG Protocol; RE100, CDP, SBTi | Provide activity data, facility attributes and the facts a reporter needs to test the quality criteria | Create a contractual instrument. State that data meet the quality criteria, reduce anyone's scope 2 or qualify under buyer criteria | The reporting company and its verifier |
| ISO 14064-3, ISO 14065, ISO/IEC 17029 | Give a verifier a re-computable evidence trail | Call its own checks verification or validation in the ISO sense. Act as an accredited body. Equate measurement evidence tiers with levels of assurance | An accredited verification body |
| ISO 14064-1, 14064-2, 14067, 14068, 50001 | Supply measured energy data that an organisation or a project proponent may use as an input | State conformity with any of them. Present a QWATT figure as an inventory result, a project emission reduction, a product footprint or a carbon-neutrality claim | The reporting organisation or project proponent; its verifier or certification body |
| EnergyTag | Supply hourly measurement data to an accredited GC issuer or a production registrar | Call hourly records granular certificates. Use the EnergyTag label | An accredited GC issuer and the EAC issuer |
| Avoided-emissions guidance | Publish a labelled estimate with method and factors, apart from inventory claims | Present the estimate as a credit, an offset or a scope reduction | Doc 07 methodology |
| Meter standards, MID, OIML R 46, ISO/IEC 17025 | Select type-tested meters, record their evidence, commission calibration | Write a class, an approval or "calibrated" without the certificate. Attach a meter's class to gateway-integrated energy | Manufacturer certificates; an accredited laboratory |
| DLMS/COSEM, Modbus, SunSpec | Read meters and inverters through open protocols. Record device identity and cumulative registers | Treat an unauthenticated Modbus reading as authenticated at the source. Describe a gateway signature as a meter signature. State protocol conformance or certification for the gateway | Device vendors; DLMS UA and SunSpec certification, which apply to devices |
| IEC 62443, NIST, OCMF, BSI gateway | Use them as design checklists and field-set precedents | State conformity without an assessment. Imply legal-metrology status | An assessor, if a statement is wanted |
| RFC 3161 | Add an external time-stamp to checkpoints | Present a ledger close time as an accredited time-stamp | A Time Stamping Authority; Chilean counsel |

## 12. Enacted versus proposed

Consolidated view of the ninth field of every block. The retrieval caveats of the blocks apply.

| Area | Law or regulation in force | Private rules and published standards in force (voluntary unless cited) | Non-binding guidance | Proposed, draft, pending or unconfirmed |
|---|---|---|---|---|
| I-TRACK and I-REC(E) | — | Standard v1.1; Code for Electricity v1.13; forms SF-02 and SF-04; 2026 fee schedule; Residual Mix Deadline | — | Cross-border electricity trade framework (draft); 2027 fee memo (unconfirmed) |
| European Union | Directive (EU) 2018/2001 Article 19 as amended | EN 16325:2025; EECS Rules Release 8; Fact Sheet 25 | Commission Recommendation (EU) 2026/917; AIB position paper | Energy Community decision of 30 November 2026 (adopted; entry into force not established); data-centre rating Delegated Regulation (reported adopted; scrutiny period; text not read); hydrogen delegated-act amendments (draft); EN 16325 revision (work programme) |
| United States | State portfolio standards; 45V final regulations | Registry operating rules; hourly features of PJM-GATS, NEPOOL-GIS and NAR; Green-e standards | FTC Green Guides (2012 text) | ERCOT NPRR1264 programme (approved, not yet an operating market); M-RETS granular certificates (testing); Green Guides revision (no date); construction-start cut-off for the 45V credit (reported as enacted, unconfirmed) |
| GHG Protocol | — | Corporate Standard 2004; Scope 2 Guidance 2015 | — | Hourly matching, deliverability, incrementality, two-method structure, phase-in; joint GHG Protocol and ISO standard; consequential method |
| ISO | — | ISO 14064-1:2018, 14064-2:2019, 14064-3:2019, 14064-5:2026, 14065:2020, ISO/IEC 17029:2019, 14067:2018, 50001:2018 with Amd 1:2024, 14068:2026 | — | ISO 14064-1 third edition; ISO 14064-2 and 14067 revisions; ISO/DIS 14060; ISO 50001 preliminary work item (unconfirmed) |
| EnergyTag and buyer side | — | EnergyTag Scheme Standard Version 2 and Matching Standard V1; RE100 criteria (March 2025); SBTi Net-Zero Standard V2.0 | CDP technical note 2026 | SBTi draft interpretations (5 November 2026); RE100 cancellation rule from the 2027 CDP cycle (reported) |
| Avoided emissions | — | WBCSD guidance v2.0; IEC 63372:2026; ISO 14064-2:2019 | WRI working paper 2019 | GHG Protocol consequential method; Actions and Market Instruments standard |
| Meters and calibration | MID 2014/32/EU; Directive (EU) 2026/706, applying from 10 October 2028 (both EU only) | IEC 62052-11 and 62053 series; ANSI C12.1; OIML R 46:2012; IEC 61869; IEC 61724-1:2021; ISO 9060:2018; ISO/IEC 17025:2017 | — | OIML R 46 revision; second edition of IEC 62053-41 (reported); withdrawal of IEC 62053-23 (status unknown) |
| Protocols, security, time | German calibration law and smart meter gateway rules (Germany only); Ley 19.799 (Chile) | IEC 62056-5-3:2023; Modbus/TCP Security v3.6; SunSpec models; IEC 62443-4-2:2019; IEEE 1547.3-2023; OCMF v1.4.1; RFC 3161 | NIST SP 800-82 Rev. 3; NIST IR 8259A; NIST IR 8498 | Modbus serial-link security (individual draft); Secure SunSpec Modbus test procedures (final status unknown); NIST SP 800-82 Rev. 4 (draft); energy-attestation draft; bill amending Ley 19.799 |

## 13. Implications for QWATT's data model and claims

Everything in the "Proposed" column is a proposal. The owning documents define it; this table records why the frameworks point to it.

| # | Proposed | Basis in the frameworks | Today in the repositories | Status | Owner |
|---|---|---|---|---|---|
| 1 | Integer Wh as the accounting unit of lots, statements and CTRs; MWh only as an exact six-decimal export string. An issuance candidate takes whole MWh, and the remainder stays as the unused tail of the counter (docs 08 and 12 own the rule); whether an Issuer accepts fractions is VB-02e | SF-04 six decimals; EU fractions of 1 Wh; Project-Origin whole Wh; M-RETS one Certificate per whole MWh (fetched) [R8:F1] | Intervals in integer mWh (`QWATT:protocol/interval.schema.json:49`); the contract floors to whole Wh (`soroban:docs/TOKEN-POLICY.md:38`); no MWh export | `Partially implemented` (integer accounting tested on simulated data; export `Proposed`) | Doc 06; ADR-005 |
| 2 | UTC intervals, half-open `[start, end)`, with deterministic roll-ups to 15 minutes, 60 minutes, day and calendar month. Day and month roll-ups are computed from the UTC intervals for a stated calendar: the site's IANA time zone with its tzdata version, or UTC. Local time is never used for alignment or uniqueness | I-REC(E) UTC core records and calendar-month requests; EnergyTag intervals of at most one hour; Fact Sheet 25 period lengths; Project-Origin start inclusive, end exclusive | UTC start and end on a 5-minute grid (`QWATT:protocol/interval.schema.json:16`); no roll-ups | `Partially implemented` | Doc 06 |
| 3 | Evidence class per reading and per period (settlement metering data, non-settlement metering data, other), measurement evidence tier T0–T4, energy derivation method (register delta or gateway-integrated) and a self-reported flag | SF-04 evidence types; M-RETS self-reported flag and exclusion of inverter data; scope of a meter's class (§8.1) | No such fields; both shipped maps integrate power at the gateway (`QWATT:ingest/README.md:90`) | `Proposed` | Doc 06; ADR-006, ADR-015 |
| 4 | Meter provenance per device: manufacturer, model, serial, firmware; declared class with standard and edition; register resolution; approval certificate identifier; calibration certificate hash, laboratory, accreditation number and date; transformer details; seal identifiers; time source and synchronisation status; meter status and error flags | IEC 62053; MID; OIML R 46; ISO/IEC 17025; IEC 61869; OCMF field set | None (`QWATT:protocol/interval.schema.json:42`) | `Proposed` | Doc 06 |
| 5 | Measurement point declared per channel; an AC generation meter required in any profile meant to support a certificate request; auxiliary consumption (`AUX`) metered or declared, so that a net figure can be derived if an Issuer asks for one; register resets and rollovers detected and flagged | I-REC(E) evidence rules (measurement point the Issuer accepts: VB-03) | `class` is `dc` or `ac`; the rooftop profile passes on the DC meter alone (`QWATT:protocol/gates.spec.json:76`); counted energy is `min(A,B)` (`QWATT:protocol/gates.spec.json:18`); negative register deltas are clamped to zero without a flag (`QWATT:ingest/lib/normalize.js:199`) | `Proposed` | Doc 06; DQ-011, DQ-012 |
| 6 | Registry cross-reference fields per device and per lot: tracking system, registry device ID, installation name and meter ID exactly as registered, registration validity dates, certificate serial range, redemption or cancellation reference, beneficiary; a field "EAC issued for this generation: yes, no, unknown"; a declaration on carbon instruments; a flag for generation counted toward the ERNC obligation. Doc 12 holds these as registry bindings, declarations and external confirmations (`rbind_`, `decl_`, `xconf_`) and as the fields `device_claim_status` and `period_claim_status` (doc 12 §7.2); the three-valued question maps to a scheme value, `NONE_DECLARED` or `UNKNOWN` | SF-02 and SF-04; Scope 2 criterion 2; RE100 cancellation; Green-e approved tracking systems and Chile conditions (§2.5) | None; neither repository names a registry (fact-check R8 row 20) | `Proposed` | Docs 08 and 12; ADR-016, ADR-017, ADR-018 |
| 7 | Owner's declaration per production period that the period is not submitted to another tracking system; no overlapping periods per device | I-REC(E) uniqueness rule; M-RETS one-registry attestation | Within one contract deployment a watt-hour of a site can be claimed once (`soroban:docs/TOKEN-POLICY.md:48`); nothing across systems | `Partially implemented`: the contract's claim-once rule on counter ranges is tested on simulated data, natively, as Wasm and on testnet. The exclusion of overlapping production periods and the declarations are `Proposed` | Docs 08 and 12 |
| 8 | Storage metered separately (`BESS_CHARGE`, `BESS_DISCHARGE`); storage discharge never counted as new generation; with a DC-coupled battery behind a hybrid inverter, AC output is not treated as PV generation | I-REC(E) storage rules (VB-02d) | Not handled; the planned kit has a hybrid inverter and batteries (`QWATT:piloto.html:227`, `QWATT:piloto.html:228`) | `Proposed` | Doc 06; DQ-024, DQ-025 |
| 9 | Role separation: `site_owner`, `attribute_owner`, `meter_operator`, `data_provider`, `technical_verifier` and `independent_auditor` as distinct identities, with independence or segregation of duties recorded; the Registrant of an external scheme recorded as a separate field | Production Auditor independence; QRE definition; ISO/IEC 17029 impartiality; Article 19(5) | The verifier service is run by the project's own team: "independent in code and data, not in organization" (`QWATT:CHANGELOG.md:359`) | `Proposed` | Doc 11; ADR-021 |
| 10 | Static facility record: technology and fuel code, capacity, commissioning and re-powering dates, country, grid area, public support received | Project-Origin attributes; RE100 fifteen-year limit; SBTi deliverability regions; SF-02 | `site_id` in the interval record; coordinates, time zone and nameplate in the profile (`QWATT:protocol/gates.spec.json:50`, `QWATT:protocol/gates.spec.json:51`) | `Proposed` | Docs 06 and 08 |
| 11 | Evidence package exportable for an Issuer, a Production Auditor or a verifier; a half-year package ready well before the Residual Mix Deadline | I-REC(E) deadlines; ISO 14064-3 evidence trail | Browser verification pages and a command-line tool (doc 02) | `Proposed` | Doc 09; ADR-023 |
| 12 | No emission factors and no avoided-emission figures in the evidence layer | Scope 2 Guidance; avoided-emissions guidance | None found in either repository; a site test screens public copy for carbon wording (`QWATT:ops/site.test.js:373`) | `Proposed` | Doc 07; ADR-019 |
| 13 | Optional external time-stamp on checkpoints; a ledger close time never described as accredited time | RFC 3161; Ley 19.799 note | Anchors on Stellar testnet only; no external time-stamp | `Proposed`; its legal weight in Chile is `To verify` (VB-19) | Doc 09 |

Notes on the table:

- Row 2. The schemes do not share a time base (all as reported): UTC for I-REC(E) core records and EnergyTag intervals; the local time of the issuing domain under Fact Sheet 25; a meter clock fixed at UTC-3 for Chilean plants up to 1.5 MW (doc 03 §3.8). The calendar that bounds an I-REC(E) production period was not found (VB-02k). A local day has 23 or 25 hours when the zone's offset changes, so day and month totals depend on the calendar chosen (doc 06 §5.4; doc 12 §6.4; DQ-006, DQ-007). Two points bound the problem (inference). First, where the local offset is a whole number of hours, as with a clock fixed at UTC-3, UTC hour and quarter-hour boundaries coincide with local ones: hourly and 15-minute values need no re-slicing, and only day and month totals depend on the calendar. Second, 00:00 UTC is 21:00 at UTC-3, so for PV the two calendars differ by the evening residue of one day at each end of the period, which is small or zero except on long summer evenings at high latitude; for wind, hydro and storage they differ by about three hours of output at each end. An export must therefore state its calendar in the file, and a period total must never be compared with a registry or settlement figure computed on the other calendar. Fact Sheet 25 also allows 30-minute periods. A 30-minute roll-up is not proposed, because no framework that applies to Chilean generation asks for it.
- Row 5. Whether issuers certify net AC output only was stated from memory by the research and not checked (VB-03).
- Row 6. If certificates are issued and sold for generation that the site consumes itself, the site can no longer claim that attribute (Scope 2 criterion 7 and Section 260.15, both in paraphrase; inference). A statement for such a period must say so.
- Row 7. QWATT cannot see another registry. The declaration stays an attestation and the eligibility status fails closed (ADR-017).
- Row 8. With a DC-coupled battery, the inverter's AC output over a period is PV generation minus the energy sent to the battery plus the energy drawn from it, less conversion losses (inference). It can also include grid energy stored earlier: the planned inverter lists an AC charger (`QWATT:piloto.html:227`; DQ-025). PV generation therefore cannot be read at the AC terminals of such an inverter. Two options are a DC meter with a declared class on the PV input (IEC 62053-41 [R5:S07]), or a first site without DC-coupled storage. The standards reviewed do not settle which quantity a scheme would accept (VB-03). The rooftop profile's AC/DC ratio gate also assumes no storage between its two meters (`QWATT:protocol/gates.spec.json:76`, `QWATT:protocol/gates.spec.json:111`). With the planned inverter that assumption fails in three ways (inference, with an illustrative conversion efficiency of 0.96): while the battery charges from PV, the ratio falls below 0.88 once more than about 8% of the DC energy goes to the battery (0.88 ÷ 0.96 ≈ 0.92); while the battery discharges during generation, the ratio exceeds 1.0 once the discharge is more than about 4% of the PV input (1 ÷ 0.96 ≈ 1.04); and when the battery discharges with no PV input, the rule "if A ≤ 0 then B must be ≤ 0" rejects every interval, because AC output is positive while DC input is zero. The gate would therefore reject valid intervals, and would pass intervals in which the AC figure contains stored energy, unless it is redefined around separately metered battery flows (doc 06).

**Vocabulary that the frameworks make risky.**

| Existing wording | Where | Why it must change | Replacement |
|---|---|---|---|
| `retire`, and a unit "counted as 1 MWh" | `soroban:docs/TOKEN-POLICY.md:28`, `soroban:docs/TOKEN-POLICY.md:29` | Reads like the retirement of an EAC | "Mark as claimed" for QWATT actions; contract function names only as code identifiers |
| Assurance A0 to A4; A4 as "The level a corporate ESG buyer can rely on" | `QWATT:docs/VERIFICATION-MODEL.md:191` | Collides with levels of assurance in ISO 14064-3 and makes a reliance statement that no framework here supports | Measurement evidence tiers T0–T4 (ADR-015) |
| "unless and until formally homologated" | `QWATT:docs/VERIFICATION-MODEL.md:175` | No homologation procedure for a standalone instrument was found in these frameworks. In Chile the word is reported in regulatory use for a different instrument, emission-reduction certificates (snippet-level; fact-check R4, other observations; doc 03) | Remove |
| "hourly-matched, physics-checked generation records are what 24/7 carbon-free accounting actually requires" | `QWATT:docs/VERIFICATION-MODEL.md:206`, `QWATT:docs/VERIFICATION-MODEL.md:207` | Hourly records are not granular certificates (§5). The buyer criteria reviewed rest on tracked certificates (§6), and hourly matching is not a requirement of the operative GHG Protocol text (§3.2) | Remove, or restate as measurement input that an accredited GC issuer or a registry may use |
| The host "is invoiced on measurements they can independently verify" | `QWATT:docs/VERIFICATION-MODEL.md:204` | Billing use brings legal-metrology rules: the MID in the EU (§8.3); certification of billing meters reported for Chile (doc 03 §3.15) | State that QWATT records are not billing-meter data unless the meter holds the approval its jurisdiction requires |

## 14. What QWATT must not claim

1. That any QWATT record, statement, unit or *constancia* (`QWATT:README.md:1`) is an I-REC(E), GO, REC, EAC, granular certificate, carbon credit or offset, or carries an environmental attribute.
2. That QWATT is accredited, approved or recognised by, or compatible or compliant with, I-TRACK, I-REC(E), EnergyTag, AIB, Green-e, any registry or any ISO standard.
3. That any Issuer accepts QWATT evidence. Acceptance is the Issuer's decision and no Issuer has been asked.
4. That QWATT data meet the Scope 2 Quality Criteria, reduce anyone's scope 2, or qualify under RE100, CDP or SBTi. That hourly matching is a current GHG Protocol requirement.
5. That an hourly record is a granular certificate, or that internal matching is recognised hourly matching.
6. Avoided emissions, CO2 reductions or carbon neutrality, other than a labelled estimate; never a credit.
7. "ISO 14064 verified", *verified* in the ISO sense, or any equivalence between tiers T0–T4 (formerly A0–A4) and levels of assurance.
8. "Revenue grade", "calibrated", "certified", "MID", "IEC 61724-1 Class A", "ISO 9060" or "IEC 62443" for any device or node without the certificate in hand.
9. That passing the gates establishes accuracy; that `min(A,B)` is a metrological result; that a gateway signature shows what the meter measured; that inverter data meet registry measurement requirements.
10. That QWATT prevents double counting across registries. Its duplicate control works within QWATT only.
11. That a ledger anchor is an accredited or legal time-stamp, or that anchored records cannot be changed by anyone. The accurate description is append-only and tamper-evident.
12. Any partner, pilot site, auditor, issuer relationship or recognition. None is evidenced in the repositories or in the research.
13. That a QWATT statement or public page is a registry redemption, cancellation or retirement statement; no QWATT page may resemble one.
14. That an accreditation, a Verification Label, an Issuer's acceptance or any recognition will be obtained, or by when. The repositories record no application.
15. Any equivalence between a QWATT record and settlement or billing meter data.
16. Any measurement evidence tier above T0 for the records produced so far. Every run has used a simulator or a replayed public dataset; the project's own text places it at A0 (`QWATT:docs/VERIFICATION-MODEL.md:193`). A tier is claimed per measurement point and period, only with the documents the tier requires in hand.
17. A single accuracy percentage for a site, or an uncertainty derived from a meter's class index (§8.1, §8.5).
18. That hourly matching, deliverability or incrementality has been adopted, or rejected, in GHG Protocol accounting (§3.2).

Doc 03 §5.3 lists the claims that the Chilean frameworks exclude.

## 15. What needs an external party

No engagement below has started. No party is named unless the research names it as the holder of a role.

```mermaid
flowchart LR
  subgraph QW["QWATT scope, proposed"]
    QA["Readings and raw evidence"] --> QB["Validated intervals and energy lots"]
    QB --> QC["Evidence package"]
  end
  subgraph EX["External parties"]
    XA["Meter approval and calibration laboratory"]
    XB["Production Auditor or accredited verifier"]
    XC["Issuer and registry"]
    XD["Reporting company and its verifier"]
    XE["Distributor or system operator"]
  end
  XA -->|"certificates for the meter"| QA
  XE -->|"settlement or billing data"| QB
  QC --> XB
  XB -->|"validated evidence"| XC
  XC -->|"certificate and cancellation record"| XD
```

| Need | External party (role) | Basis | Status |
|---|---|---|---|
| A recognised certificate for generation in Chile | A Registrant; the I-REC(E) Issuer for Chile and the registry (`certificate_issuer` and `registry_administrator` in doc 11); or RENOVA, run by the Coordinador Eléctrico Nacional | §2.1, §2.2; doc 03 | `Requires regulatory or registry authorization` |
| Validation of non-settlement measurement evidence | A Production Auditor independent of the Registrant, accepted by the Issuer; who acts in this role in Chile is VB-03. Under this study's rules neither a QWATT `technical_verifier` nor a founder is put forward for it, because QWATT produces the evidence under review (doc 11; ADR-021) | §2.2 | `Requires external integration` |
| A bulk route for small devices | A Labelling Authority with a Board-approved Verification Label: an existing holder, or QWATT's own application | §2.1 | `To verify` (criteria unknown, VB-01b) |
| Registry-connected custody, transfer or redemption | Platform Operator accreditation by the I-TRACK Foundation | §2.1 | `Requires regulatory or registry authorization` (not proposed in Version 1) |
| Any on-chain representation tied to a certificate | The Foundation's agreement and the registry operator's permission, as reported | §2.1 | `Requires regulatory or registry authorization` (not proposed; VB-01c, VB-02h) |
| Hourly certificates | An EnergyTag-accredited GC issuer, or a registry with its own hourly feature | §2.5, §5 | `Requires independent accreditation` (of the issuer) |
| A verification opinion on a GHG statement | A verification body working to ISO 14064-3, accredited where a programme requires it; in Chile an auditor authorised by the Superintendencia del Medio Ambiente or an entity recognised by HuellaChile (doc 03) | §4 | `Requires independent accreditation` |
| The claim itself, the residual mix and the deliverability region | The reporting company, under GHG Protocol, RE100, CDP or SBTi; factors and regions are published by others (docs 03 and 07) | §3, §6 | `Requires external integration` for published factors and regions; the claim is the reporter's act, outside QWATT |
| Settlement or billing data to reconcile a period (tier T4) | `data_provider`: the distributor or the system operator; the access routes in Chile are in doc 03 | §2.2, §8.14 | `Requires external integration` |
| A type-tested meter with approval evidence | Meter manufacturer; notified body or national approval authority | §8.1 to §8.4 | `Requires external integration` |
| A calibration certificate | A laboratory accredited to ISO/IEC 17025 for the quantity and range; in Chile accredited by INN (doc 03) | §8.12 | `Requires external integration` |
| Installation, seals, commissioning record | `meter_operator`: a qualified external installer; an independent commissioning party | §8.5, §8.12; doc 11 | `Requires external integration` |
| An accredited time-stamp | A Time Stamping Authority; in Chile an accredited provider under Ley 19.799, if one offers the service | §10 | `To verify` (VB-19) |
| A legal reading of Ley 19.799 for QWATT's signatures and time-stamps | Chilean counsel | §10.2 | `To verify` (VB-19) |

## 16. TO VERIFY

Local identifiers; doc 17 assigns the open-question numbers. Each row names the questions and who or what can settle them. Opening the primary document settles most rows; the publishers' sites were not reachable from the study environment.

| ID | Question | Who or what settles it |
|---|---|---|
| VB-01 | I-TRACK Standard and Foundation. (a) Title-page date of v1.1; any later version. (b) Verification Label: criteria, fees, application steps, scope of the first label, whether a holder must be a Platform Operator. (c) Tokenisation default: exact text and the document that carries it. (d) Platform Operator Accreditation Agreement terms; current list of operators. (e) Text of the 2026 guidance on API use; whether any user function exists for a data or evidence provider; the term *Data Verifier*. (f) Number of countries and accredited Issuers. (g) Current Residual Mix Deadline dates and where they are set. (h) Which version of the EnergyTag Scheme Standard the endorsement concerns | I-TRACK Foundation secretariat; trackingstandard.org (the Standard v1.1, the Labelling Authority and platform-operator pages, the 2026 API guidance) |
| VB-02 | I-REC Code for Electricity and registry documents. (a) Any version after v1.13 or taking effect on 1 January 2027. (b) v1.13 wording on the evidence hierarchy and on Production Auditor independence and criteria. (c) Production Group limits (50 facilities; 5 MW). (d) Storage section wording in v1.13. (e) Six decimals as the registry's issue increment; current SF-02 fields. (f) Whether all platforms connected with the registry must be accredited. (g) Fee schedule in force for 2026; existence and content of a 2027 fee memo. (h) Participant terms on creating tradable products. (i) Release date of SD-02 v3.0. (j) Native hourly issuance. (k) Which calendar bounds a production period on an issue request: UTC or the facility's local time | Evident (Xpansiv) as Code Manager and Registry Operator; the Code v1.13 PDF, forms SF-02 and SF-04, user guides, fee documents, Participant standard terms |
| VB-03 | I-REC(E) in Chile (doc 03 owns these): Issuer identity and start year; Issuer fees; documents and evidence accepted for plants without settlement metering; who acts as Production Auditor; measurement point accepted for issuance (net AC output or other), including for a plant with DC-coupled storage; which meter's reading counts where two exist; the calendar of a production period (with VB-02k) | The I-REC(E) Issuer for Chile (reported: SCX); the I-TRACK issuers page |
| VB-04 | EU. (a) Article 19 wording in the current consolidated text; content of the corrigendum of 10 January 2025. (b) Number of Member States that have transposed. (c) Number and entry into force of the Energy Community decision; whether any Contracting Party is recognised. (d) Status of the hydrogen delegated-act amendments. (e) Data-centre rating Delegated Regulation: publication in the Official Journal, outcome of the scrutiny period, any time-matching wording for GOs | EUR-Lex; European Commission DG ENER; Energy Community Secretariat |
| VB-05 | EN 16325:2025: date of availability; content on time granularity and measurement; scope and timing of the revision | A national standards body (purchase); CEN-CENELEC JTC 14 secretariat |
| VB-06 | AIB. (a) EECS Rules version in force (v1.12 or v1.13). (b) Wording of the face-value rule | AIB secretariat; aib-net.org |
| VB-07 | United States. (a) ERCOT NPRR1264: approved protocol text, whether hourly issuance is default or optional, administrator, start date. (b) NEPOOL-GIS, PJM-GATS, NAR and WREGIS: reporting roles and hourly rules in force; general availability of M-RETS granular certificates; whether the TIGR registry is usable in Chile. (c) Green-e v4.6 version date. (d) Status of the FTC Green Guides review; verbatim Section 260.15. (e) Start date of hourly matching under the 45V regulations; the construction-start cut-off reported for the credit | ercot.com; each registry administrator; CRS (Green-e); ftc.gov and ecfr.gov; Federal Register |
| VB-08 | GHG Protocol. (a) Status of the Scope 2 Guidance on the study date; verbatim text of the eight criteria (table number 7.1 is from memory); accepted means of tracking under criterion 3. (b) Whether the ISB voted in December 2026 and what it decided. (c) Content of the workshop outcomes of 30 October 2026. (d) Consultation percentages in the revised summary. (e) Latest published edition of the Corporate Standard; publication date of the joint standard; end date of the 2015 method. (f) Text of the interim transition communication of 14 July 2026. (g) Treatment of a facility that is the source of both EACs and carbon credits | ghgprotocol.org: the Guidance PDF, ISB minutes, the Standard Development Plan, the Summary of Feedback |
| VB-09 | ISO. (a) Outcome of ISO 14064-1:2018/DAmd 1; stage of the third edition. (b) Published records of ISO/TS 14064-4:2025, ISO 14064-5:2026 and ISO 14068:2026; confirmation of ISO 14065:2020 in 2026. (c) Stages of the ISO 14064-2 and ISO 14067 revisions; ISO/PWI 50001; ISO/DIS 14060 dates. (d) Annex E of ISO 14064-1 and the electricity clause of ISO 14067 | iso.org project pages; ISO/TC 207/SC 7; the purchased standards |
| VB-10 | Accreditation. (a) Name and signatory list of the arrangement that replaced the IAF MLA and the ILAC MRA. (b) Whether INN holds recognition for validation and verification bodies (doc 03) | Global Accreditation Cooperation Incorporated; INN |
| VB-11 | EnergyTag. (a) Official dates of Scheme Standard Version 2 and Matching Standard V1; any newer version; the content of the Matching Standard. (b) Current accredited issuers, dates, assessors, cost and validity. (c) The transfer and cancellation rules for Configuration 3. (d) Requirements for measurement data, and whether a third party's hourly data can enter a scheme and through which role. (e) Content of the GC Registry API Specification. (f) The six double-counting risks; status of the process for claim verifiers | EnergyTag; energytag.org |
| VB-12 | Buyer side. (a) RE100: cancellation wording of the 2025 criteria; whether cancellation in official registries becomes mandatory from the 2027 CDP cycle; market boundary for Chile; exemptions from the fifteen-year limit. (b) Content of the CDP 2026 technical note. (c) SBTi V2.0 criteria C32 and C33 as published; deliverability regions including Chile; outcome of the November 2026 interpretations. (d) 24/7 Carbon-Free Coalition technical criteria: current version, content, instruments accepted | Climate Group (RE100 and the Coalition); CDP; SBTi |
| VB-13 | Content of WBCSD guidance v2.0; dates and conditions of the ICVCM decisions; version and date of the VCMI Claims Code | wbcsd.org; icvcm.org; verra.org; vcmintegrity.org |
| VB-14 | IEC. (a) Status of IEC 62053-23:2020, including the withdrawal date of 6 November 2026 shown in one extract; any amendment to the 2020 editions; the reported second edition of 62053-41; error-limit tables, including the limits at low load. (b) IEC 61724-1:2021: energy-meter class per monitoring class; recording interval; timestamp rules. (c) DLMS/COSEM security-suite table. (d) Edition of IEC 61869-3; error limits of IEC 61869-2 by fraction of rated current. (e) Current OPC UA version; editions of IEC 62443 parts other than 4-2 | IEC webstore; the purchased standards; DLMS User Association; OPC Foundation |
| VB-15 | (a) Publication date of ANSI C12.1-2026; status of C12.32-2021. (b) Outcome of the OIML R 46 revision; Chile's OIML status. (c) Operative text, transitional dates and corrigendum of Directive (EU) 2026/706; harmonisation status of EN 50470-3:2022 and EN 50470-4:2023 | ANSI or NEMA webstore; OIML; EUR-Lex and the Commission's list of harmonised standards |
| VB-16 | Protocols and devices. (a) Port and role extension of Modbus/TCP Security. (b) Final status of the Secure SunSpec Modbus test procedures; content of the certification press release of 21 October 2026; whether fielded devices implement SunSpec models 3, 4 and 8. (c) Whether a candidate meter supports DLMS suite 1 signing, and whether the signature can be exported and kept. (d) Type-approval evidence, register resolution, and transformer class and rating against the plant's output, for any candidate meter. (e) Wording of IEEE 1547-2018 on security | Modbus Organization; SunSpec Alliance; meter and inverter vendors (certificates, not datasheets); IEEE |
| VB-17 | (a) Date of NIST SP 800-82 Rev. 3; a final Rev. 4. (b) Transition dates of BSI TR-03109-1 v2.0; German statutes behind calibration law and the gateway. (c) Feature set of draft-chursin-rats-energy-attestation-01. (d) Status of RFC 3161 and RFC 5816 | csrc.nist.gov; bsi.bund.de and PTB; IETF datatracker; rfc-editor.org |
| VB-18 | A recalibration interval suited to tier T3; the current edition of ILAC P10 | An accredited calibration laboratory; the meter manufacturer |
| VB-19 | Ley 19.799: official consolidated wording of Article 5 N° 2 and Article 2; present name of the accrediting body; register of accredited providers and whether any offers time-stamping; whether the rule touches QWATT's records; whether the signatures proposed in doc 09 would count as simple or advanced electronic signatures; status of Boletín 18286-03 | Biblioteca del Congreso Nacional (consolidated text); the accrediting body's register; Chilean counsel |
| VB-20 | Enphase datasheet figures from an Enphase-hosted copy; the Clean Energy Regulator's wording on temporary use of inverter data; number and date of the California PUC decision | Enphase; cer.gov.au; California PUC |
| VB-21 | Evidence found only by the fact-checks. Statements cited in the form "fact-check R3 row 16" rest on URLs that appear only in the fact-check files and have no register ID: R3 rows 3, 9, 16 and 19 and its supplementary checks; R4 rows 5, 8, 10, 13, 16 and 19 and its "other observations"; R5 rows A2, A3, A4, A8, A9, A11, A12, B9 and B19; R7 row 19; R8 rows 8 and 20. Each needs a register entry and a read at the source before it can carry a normal citation. Doc 03 §1.6 lists the equivalent facts of Part A | The editor of doc 19 (source register); then the publishers named in the rows above |
| VB-22 | Points on which the research streams differ, kept open until one wording is used across documents. (a) EECS Rules version: v1.10 in one stream, v1.12 and v1.13 in another (VB-06a). (b) Production Group cap of 5 MW: a v1.13 rule in one stream, a v1.11 rule of unknown status in another (VB-02c). (c) Source of the Residual Mix Deadline dates: I-TRACK and issuer pages, not the Code or the Registrant guide (VB-01g). Three earlier points are settled by the study's editorial rules and need no further action here: reported fee figures carry the label "reported, not reproduced, TO VERIFY" and are never used in cost reasoning; cancellation of the underlying certificate applies under EnergyTag Configuration 3 only, and accreditation is needed for the EnergyTag label, not for hourly certificates as such (§5); independent validation of measurement evidence is reported as required for every production period, with the settlement system operator treated as the independent party where settlement data is used (§2.2) | The sources named in VB-01, VB-02 and VB-06; the editors of docs 03, 12 and 13 for one common wording on points (a) to (c) |
