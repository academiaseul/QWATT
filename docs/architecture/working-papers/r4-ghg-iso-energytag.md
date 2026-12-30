# R4 — GHG Protocol, ISO 1406x / 17029 / 50001, EnergyTag and buyer-side claim criteria

Research task `r4-ghg-iso-energytag` · 2026-12-30 (UTC) · no repository file was modified; no Stellar transaction was sent.

## Key findings

1. No framework here binds QWATT, and none lets QWATT create a recognized environmental attribute. Recognition depends on outside roles: an EAC issuer and registry, an accredited verification body, and the buyer's reporting framework.
2. The 2015 Scope 2 Guidance is still in force. Hourly matching, deliverability and incrementality are proposals. An Independent Standards Board (ISB) vote was planned for about 15 Dec 2026; its outcome was not found. Consolidated consultation: Q2 2027. Joint GHG Protocol–ISO standard: Q4 2028.
3. EnergyTag's Granular Certificate Scheme Standard (Version 2) is the only hourly-certificate standard found. Its label requires accreditation as a certificate issuer; three organizations are listed. A granular certificate either replaces the EAC under the EAC issuer's control or derives from an EAC already cancelled.
4. In Chile, the two official programmes found require accredited verifiers. The SMA resolution on auditors of emission reductions names ISO/IEC 17029:2019 and ISO 14065:2020, with accreditation by INN or by a signatory of the IAF multilateral arrangement. HuellaChile names a national or international ISO 14065 scheme.
5. QWATT's interval record fits hourly schemes: UTC, intervals of one hour or less, integer energy. It lacks generator attributes, a grid-region field and any link to EACs for the same energy.
6. The evidence is thin: 84 of the 89 web sources were seen only as search digests (§0, §7).

## 0. Method and limits

- WebFetch to `ghgprotocol.org` and `www.iso.org` failed with `getaddrinfo ENOTFOUND` (hosts outside this session's allowed network domains); I stopped there. To close §7, these hosts must be allowed in the session's network settings: ghgprotocol.org, www.iso.org, energytag.org, www.theclimategroup.org, www.there100.org, sciencebasedtargets.org, www.cdp.net, www.inn.cl, transparencia.sma.gob.cl, www.trackingstandard.org.
- 101 web searches were run. Each returns result URLs and a tool-written digest with quoted fragments. The pages were not read: status SNIPPET. Digests sometimes conflict; each conflict is stated.
- FETCHED means: S60 and S60b read as raw text (copies in `study-workspace/findings/r4-evidence/`); S60c, S61 and S70 through WebFetch, which returns a processed answer about the page; L1–L8 read on disk.
- ISO texts are paywalled; statements about their content are from memory unless a source is cited. Everything dated after mid-2026 rests on digests alone.
- Labels: **[F]** fetched or read · **[S]** search digest · **[M]** memory, unconfirmed · **[I]** my inference. S, L and M numbers point to §8; V numbers to §7.
- Check run on 2026-12-30: every URL in §8 was matched against this session's stored search results and fetch commands.

## 1. GHG Protocol

### 1.1 Corporate Accounting and Reporting Standard

- **Purpose:** rules for a company GHG inventory: boundaries, scopes 1–3, base year, reporting [M].
- **Geographic applicability:** global.
- **Current status and version (with date):** Revised (second) edition, 2004, the most recently published edition according to GHG Protocol's July 2026 development plan [S: S18].
- **Mandatory or voluntary:** voluntary; binding only where a law, programme or contract cites it [M].
- **Applies to QWATT directly?** No. It applies to the organization that reports an inventory.
- **Requires an accredited/authorized organization?** No. Verification is optional [M].
- **Creates market-recognized environmental attributes?** No.
- **Technical requirements QWATT should implement:** none directly. [I] Keep generation data traceable to site, meter, interval and method, so a user can cite it as activity data.
- **Enacted vs proposed:** *Enacted:* 2004 edition. *Proposed:* a third edition [S: S20], to be merged with Scope 2, Scope 3, the Actions and Market Instruments (AMI) work and ISO 14064-1 into one co-branded GHG Protocol–ISO standard, working title "Corporate Accounting and Reporting Standard Version 3.0" [S: S18, S30]. The partnership was announced 9 Sep 2025 [S: S21]. Consolidated consultation Q2 2027; publication Q4 2028 [S: S19, S31]. An earlier mid-2026 draft date was dropped [S: S25]. No draft was found. Effective date and transition rules: V1.

### 1.2 Scope 2 Guidance (2015)

- **Purpose:** amends the Corporate Standard for purchased electricity, steam, heat and cooling [F: S70].
- **Geographic applicability:** global; the market-based method applies where contractual instruments exist [M1].
- **Current status and version (with date):** first and only edition, January 2015 [F: S70; S: S02]; the operative text on 2026-12-30. A revision is in progress; nothing has been adopted (table below).
- **Mandatory or voluntary:** voluntary. S70 says SBTi, ESRS E1, IFRS S2 and RE100 refer to it (not checked there).
- **Applies to QWATT directly?** No. It binds the reporting company. It is the test a buyer's auditor applies to any instrument the buyer uses.
- **Requires an accredited/authorized organization?** None is named. Criterion 3 requires tracking and retirement, normally in a certificate registry; other means such as contract audit are accepted [M1] (V2).
- **Creates market-recognized environmental attributes?** No. It sets the conditions under which existing instruments (EACs, PPAs, supplier rates) count.
- **Technical requirements QWATT should implement** [I]: never present a QWATT record as a contractual instrument; carry generator identity, market, technology, interval and meter provenance; record whether an EAC exists for the same MWh (criterion 2); keep hourly intervals and add a grid-region field. Detail in §6.
- **Enacted vs proposed:** *Enacted:* dual reporting, the eight Quality Criteria, the residual-mix rule. *Proposed or draft:* hourly matching, deliverability, incrementality, standard supply service, legacy clause, thresholds, phase-in.

**Location-based vs market-based** [M1; consistent with S70 and S24]. A company with operations in markets that offer contractual instruments reports two scope 2 totals. The location-based total uses grid-average emission factors for the place of consumption. The market-based total uses emission factors from contractual instruments, in this order of preference: EACs; direct contracts such as PPAs; supplier or utility rates; residual mix; other grid average. A renewable purchase enters as an emission rate of zero, not as "avoided emissions" [S: S24].

**Scope 2 Quality Criteria (Table 7.1).** The wording below is from memory [M1]. Digests confirm: eight criteria; the sentence requiring instruments to "meet the Scope 2 Quality Criteria specified in Table 7.1"; the wording of criteria 1 and 2; the substance of 4 and 5 ("same market", "as close as possible" in time); that criterion 6 concerns supplier-specific factors [S: S01, S02, S03]. Check verbatim before quoting (V2).

All contractual instruments used in the market-based method shall:
1. Convey the direct GHG emission rate attribute associated with the unit of electricity produced.
2. Be the only instruments that carry the GHG emission rate attribute claim associated with that quantity of electricity generation.
3. Be tracked and redeemed, retired, or canceled by or on behalf of the reporting entity.
4. Be issued and redeemed as close as possible to the period of energy consumption to which the instrument is applied (vintage).
5. Be sourced from the same market in which the reporting entity's electricity-consuming operations are located and to which the instrument is applied (market boundary).

Utility-specific emission factors shall in addition:
6. Be calculated on delivered electricity, incorporating certificates sourced and retired on behalf of customers; electricity whose attributes were sold off shall be characterized with the residual mix.

Companies buying directly from generators or consuming on-site generation shall in addition:
7. Ensure all contractual instruments conveying emission claims are transferred to the reporting entity only; no other instrument conveying that claim to another end user shall be issued for the contracted electricity.

For any contractual instrument to be used:
8. An adjusted, residual mix characterizing the GHG intensity of unclaimed or publicly shared electricity shall be made available for consumer scope 2 calculations, or its absence shall be disclosed by the reporting entity.

**Residual mix.** A company without instruments that meet the criteria uses the residual mix [S: S03]. Where none is published, the company discloses that and uses grid average, which double counts attributes claimed by others [M1]. Whether a residual mix is published for Chile: V3.

**Status of the Scope 2 revision as of 2026-12-30.** All rows are [S]; dates come from file names or digests.

| Date | Event | Status |
|---|---|---|
| 14 Jul 2025 | ISB approves the market-based and location-based revisions for consultation, 10 yes and 1 no each (S06, S07) | process step |
| 20 Oct 2025 – 31 Jan 2026 | Public consultation on Scope 2 (S04, S05) and on consequential electricity-sector impacts (S09). Market-based proposals: instruments count only if matched hourly and sourced from a deliverable grid region; exemption threshold for smaller organizations (value not found); load profiles; legacy clause; standard supply service; phase-in. Nearly 1,100 responses from 56 countries | closed |
| Apr; 14 Jul 2026 | ISB initial direction. In July: majority support for two market-based methods; more work requested from the Technical Working Group (TWG); "interim transition communication" approved unanimously (S11, S16). Its text: V4 | direction |
| 29 Jul 2026 (rev. 25 Aug) | Summary of feedback published (S08). A secondary source reports that 70% of 909 respondents gave little or no support to hourly matching (22% in favour) and that 59% of 875 opposed deliverability (S29); V5. Same day: timeline reset to Q2 2027 and Q4 2028 (S18, S19) | published; plan |
| 21–22 Sep 2026 | ISB draft: location-based reporting "shall"; market-based "[shall/should/may]"; 2015 method usable for a transition period; long-term direction includes hourly matching, deliverability, incrementality (S17) | draft |
| 6 and 16 Oct 2026 | "Market-based Method Update". Method 1: hourly matching, deliverability, incrementality. Method 2: the 2015 requirements, usable until a date to be determined, with disclosure of the method used (S10, S11). TWG minutes: Method 2 could remain as a separately reported procurement metric (S14a) | proposal |
| 20 Oct – 24 Nov 2026 | TWG workshop on 20 Oct (S12b); outcomes of 30 Oct (S12) and overview of 10 Nov (S13), labelled draft and indicative: hourly-based method; one option makes it mandatory where a registry issuing hourly, deliverable certificates exists; certificates not required for every hour of the year; phase-in schedule and thresholds open. One digest adds that phase-in starts with the largest energy users and the 2015 method stays for several years; another did not find this. ISB pulse checks on 18 Nov show supermajority support for the outcomes presented (S15). TWG memos on 23–24 Nov (S14b) | draft |
| about 15 Dec 2026 | ISB vote on the TWG outcomes: "around December 15" in the 6 Oct workplan (S14); a secondary piece of 14 Dec says 15 Dec (S28). **Outcome not found: V6** | unknown |
| Jan 2027; Q2 2027; Q4 2028 | TWG workshop; consolidated consultation; joint standard (S13, S14b, S19). End date for the 2015 method: not set | plan |

## 2. ISO standards

Three fields have the same answer for every ISO standard below and are stated once. **Geographic applicability:** global. **Mandatory or voluntary:** voluntary; binding only where a law, programme or contract cites the standard (Chilean cases in §2.9). **Creates market-recognized environmental attributes?** No.

### 2.1 ISO 14064-1:2018

- **Purpose:** quantification and reporting of an organization's GHG emissions and removals [M].
- **Current status and version (with date):** second edition, 2018 [M]; confirmed in a 2024 review according to a third-party tracker [S: S33]. Under revision: ISO/WD 14064-1.2 (third edition), comment period closed 12 May 2026 [S: S32]. It feeds the joint standard of §1.1 [S: S19]. Guidance: ISO/TS 14064-4:2025 [S: digest; page not identified].
- **Applies to QWATT directly?** No.
- **Requires an accredited/authorized organization?** No. Verification, if sought, follows ISO 14064-3.
- **Technical requirements QWATT should implement:** none. Annex E requires a location-based electricity figure and allows a market-based one under criteria close to the GHG Protocol's [M2] (V7).
- **Enacted vs proposed:** *Enacted:* 2018 edition. *Proposed:* third edition (working draft; no DIS found).

### 2.2 ISO 14064-2:2019

- **Purpose:** project-level quantification, monitoring and reporting of emission reductions or removals [M].
- **Current status and version (with date):** second edition, 2019; flagged "to be revised" (stage 90.92); revision at work-item or working-draft stage [S: S33, S36] (V8).
- **Applies to QWATT directly?** No. [I] Relevant only if someone quantifies a project's avoided emissions with QWATT data as monitoring evidence.
- **Requires an accredited/authorized organization?** No. Credits need a crediting programme and its validation and verification bodies [M].
- **Technical requirements QWATT should implement:** none now.
- **Enacted vs proposed:** *Enacted:* 2019 edition. *Proposed:* revision at an early stage.

### 2.3 ISO 14064-3:2019

- **Purpose:** requirements for verifying and validating GHG statements [M].
- **Current status and version (with date):** second edition, 2019; "last reviewed and confirmed in 2024" [S: S35]. Companion ISO 14064-5:2026 (Feb 2026): guidance on remote techniques [S: S34].
- **Applies to QWATT directly?** No. It binds the verifier.
- **Requires an accredited/authorized organization?** Not by itself. Programmes usually require a verifier accredited to ISO 14065; Chile does (§2.9).
- **Technical requirements QWATT should implement:** none. The verifier sets a level of assurance (reasonable or limited), materiality and an evidence plan, and traces figures to source data [M]. [I] QWATT's hash-chained batches [F: L8] and re-computable gates feed that trail. They are not a verification in this sense.
- **Enacted vs proposed:** *Enacted:* 2019 edition; ISO 14064-5:2026. *Proposed:* none listed as of Oct 2025 [S: S33]; one digest reports an undated ISO statement that ISO 14064-3 and ISO 14065 will be revised (V8).

### 2.4 ISO 14065:2020

- **Purpose:** requirements for bodies that validate and verify environmental information; the basis for their accreditation [M; S: S37].
- **Current status and version (with date):** third edition, 2020 [M]; "standard confirmed" 18 Mar 2026 according to a third-party aggregator [S: S37] (V9). Chilean adoption: NCh-ISO 14065:2021 [S: S46b].
- **Applies to QWATT directly?** No, unless QWATT sought to become a verification body.
- **Requires an accredited/authorized organization?** Yes in effect: conformity is shown through accreditation by a national accreditation body.
- **Technical requirements QWATT should implement:** none.
- **Enacted vs proposed:** *Enacted:* 2020 edition. *Proposed:* see §2.3.

### 2.5 ISO/IEC 17029:2019

- **Purpose:** general requirements for competence, consistent operation and impartiality of validation and verification bodies in any sector. Programme requirements are additional; ISO 14065 adds the environmental specifics [S: S38, S37].
- **Current status and version (with date):** first edition, 2019; "last reviewed and confirmed in 2025" [S: S38]. IAF resolved in 2019 to extend its multilateral arrangement to it [S: S38b].
- **Applies to QWATT directly?** No.
- **Requires an accredited/authorized organization?** It is the accreditation criterion itself.
- **Technical requirements QWATT should implement:** none. Useful definitions: validation asks whether a claim is plausible for an intended future use; verification asks whether a claim is truthfully stated [S: S38].
- **Enacted vs proposed:** *Enacted:* 2019 edition. Nothing proposed found.

### 2.6 ISO 14067:2018

- **Purpose:** quantification of the carbon footprint of products [M].
- **Current status and version (with date):** first edition, 2018 [M]. Revision started Oct 2024 [S: S40]. ISO/WD 14067.2 is a working draft, at stage 20.20 or 20.60 depending on the source [S: S39] (V8). A joint working group with GHG Protocol is to update the product carbon footprint standard [S: S21].
- **Applies to QWATT directly?** No.
- **Requires an accredited/authorized organization?** No.
- **Technical requirements QWATT should implement:** none. Supplier-specific electricity counts only with contractual instruments that meet uniqueness and tracking conditions [M2] (V7).
- **Enacted vs proposed:** *Enacted:* 2018 edition. *Proposed:* second edition (working draft).

### 2.7 ISO 50001:2018

- **Purpose:** energy management system requirements [M].
- **Current status and version (with date):** second edition, 2018, with Amd 1:2024 "Climate action changes" (Feb 2024) [S: S41]. A preliminary work item dated 29 Sep 2026 appears on a third-party aggregator [S: S41b] (V9).
- **Applies to QWATT directly?** No.
- **Requires an accredited/authorized organization?** Only for certification: bodies accredited to ISO/IEC 17021-1 with ISO 50003 [M3].
- **Technical requirements QWATT should implement:** none. [I] Users with a certified system need metering data of known accuracy.
- **Enacted vs proposed:** *Enacted:* 2018 edition and Amd 1:2024. *Proposed:* revision at preliminary stage, unconfirmed.

### 2.8 ISO 14068-1:2023, now ISO 14068:2026

- **Purpose:** requirements for carbon-neutrality claims. Reductions and removals in the value chain come before offsetting [S: S42].
- **Current status and version (with date):** ISO 14068-1:2023 (30 Nov 2023) is withdrawn and replaced by ISO 14068:2026 (Sep 2026). ISO states that only the title and number changed [S: S42]. Related draft: ISO/DIS 14060 (net zero aligned organizations): consultation launched June 2026 [S: S44]; DIS vote 17 Jun – 9 Sep 2026 [S: digest quoting the draft's cover page]; BSI expects publication in 2027 [S: S44b].
- **Applies to QWATT directly?** No.
- **Requires an accredited/authorized organization?** No.
- **Technical requirements QWATT should implement:** none. [I] QWATT data cannot support a "carbon neutral" claim.
- **Enacted vs proposed:** *Enacted:* ISO 14068:2026. *Proposed:* ISO 14060.

### 2.9 Accreditation chain in Chile (INN)

- INN (Instituto Nacional de Normalización) accredits conformity assessment bodies. Its accreditation regulation names NCh-ISO/IEC 17029 for validation and verification bodies [S: digest of INN documents; file not identified].
- Superintendencia del Medio Ambiente, Resolución Exenta N° 2540 of 13 Nov 2025 (Diario Oficial N° 44.311, 28 Nov 2025), under art. 8 of Ley 20.780 and DS 4/2023 of the Ministerio del Medio Ambiente: external auditors who verify reductions or absorptions of CO2 emissions need accreditation from INN, or from a signatory of the IAF multilateral arrangement, under ISO/IEC 17029:2019 and ISO 14065:2020. Verification follows NCh-ISO 14064/3:2019 [S: S45, S45b]. One digest of the Diario Oficial text did not show the ISO wording (V10).
- HuellaChile (Ministerio del Medio Ambiente, Resolución Exenta 6690/2025): verification entities accredited under a national or international ISO 14065 scheme; 29 recognized entities in Oct 2025, 33 in Mar 2026 [S: S46, S46b].
- Whether INN is an IAF MLA signatory for validation and verification, and INN's list of accredited bodies: V11.
- [I] QWATT is neither an accreditation body, nor a verification body, nor a GHG programme. Its word "verify" has no standing under these standards.

## 3. EnergyTag

- **Purpose:** voluntary standards for granular certificates (GCs), which cover a production interval of at most one hour, and for matching claims built on them [S: S48, S53, S59].
- **Geographic applicability:** global; a GC scheme operates per domain, on or beside an existing EAC scheme [S: S53].
- **Current status and version (with date):** Granular Certificate Scheme Standard Version 2 and Granular Certificate Matching Standard V1; launch webinar on 12 Mar 2024 [S: S54]. A user-edited wiki dates them 5 and 3 Mar 2024 [S: S56]; a URL in a regulator filing suggests a 2023 upload of Version 2 [S: S59] (V12). Version 1: Mar 2022 [S: S57]. "Use Case Guidelines", co-authored with the I-REC Standard Foundation [S: S55]: date and status V12. No Version 3 and no 2026 consultation were found. A registry API specification exists [S: S53b]; EnergyTag's GitHub organization has no public repository [F: S61].
- **Mandatory or voluntary:** voluntary.
- **Applies to QWATT directly?** No. It addresses GC issuers, registry operators, production registrars, measurement bodies and account holders [S: S53]; the Matching Standard adds matchers and claim verifiers [S: S49].
- **Requires an accredited/authorized organization?** Yes, for the label. An assessor approved by EnergyTag assesses the applicant, who becomes an "EnergyTag Accredited GC Issuer" [S: S50]. Three are listed: Flexidao SES S.L.U. (Configuration 3), Granular Energy (Configuration 3), Energinet DataHub A/S (Configuration 1) [S: S51]; Energinet and Flexidao were announced on 25 Jun 2025 [S: S52]. A process for claim verifiers was "being finalized" on an undated page [S: S53b]. Current list, assessors, cost, validity: V13.
- **Creates market-recognized environmental attributes?** Partly [I]. A GC from an accredited issuer is a voluntary-market instrument. No statute found recognizes it. Under the 2015 Scope 2 Guidance the claim still rests on the underlying EAC.
- **Technical requirements QWATT should implement:** see the gap paragraph below.
- **Enacted vs proposed:** the standards are published and voluntary. Use of hourly certificates in GHG Protocol accounting is proposed (§1.2), not enacted.

**Relation to the underlying EAC** [S: S53, S52, S58]. Configuration 1: the EAC issuing body becomes the GC issuer and issues GCs directly, without also issuing standard EACs; EnergyTag calls it the preferred long-term model. Configuration 2: the GC scheme extends the EAC scheme and is run by approved third parties under the rules and oversight of the EAC issuing body. Configuration 3: GCs are issued only against EACs already cancelled, where the EAC issuing body does not coordinate; the GC beneficiary must match the beneficiary of the cancelled EAC, and one accredited issuer's protocol describes such GCs as non-transferable. Flexidao's approval covers GCs built from existing monthly certificates combined with hourly production data. The GC issuer is responsible for avoiding double counting; the standard lists six double-counting risks (list not seen). The I-REC Standard Foundation endorsed the Scheme Standard and expects its accredited entities to comply [S: S55].

**What makes a GC "recognized"** [I]: (1) the issuer holds EnergyTag accreditation; (2) the parent EAC comes from the tracking system accepted in that market; (3) the buyer's framework accepts the claim. No other route was found.

**Reference data model** [F: S60, S60b]. Project-Origin is an open-source registry project (Apache-2.0 [F: S60c]) linked to Energy Track & Trace, a collaboration of grid operators that includes Energinet [S: digest]. Its documentation states EnergyTag compliance as a goal (S60b, line 9). Each GC carries a registry name plus UUID, a grid area, a period with start inclusive and end exclusive (S60, line 36), and a whole-number quantity in Wh (line 47). Optional attributes include AIB technology and fuel codes and an asset ID (lines 65–74).

**Gap against QWATT's interval record** [F: L1, L2]. Present: `ts_start` and `ts_end` in canonical UTC, `dt_s`, integer energy, `site_id`, meter ids; profile limits of 900 s and 3600 s. Absent: technology or fuel code, commissioning date, grid area or market, any EAC reference, a meter identity read from the device. [I] These are the fields a GC issuer or registrar would ask for. EnergyTag's requirements for measurement data: V13.

## 4. Avoided emissions; EACs, offsets and carbon credits

### 4.1 Avoided-emissions guidance (GHG Protocol, WBCSD, IEC, ISO)

- **Purpose:** estimate the difference between emissions with and without a product, project or action.
- **Geographic applicability:** global.
- **Current status and version (with date):** (a) Scope 2 Guidance 2015: avoided emissions may be calculated and are reported separately [S: S24]. (b) WRI working paper on comparative emissions impacts of products, Jan 2019: such impacts should not be used to adjust scope 1, 2 and 3 emissions [S: S23]. (c) WBCSD Guidance on Avoided Emissions v2.0, 24 Jul 2025: three eligibility gates; reporting apart from the inventory [S: S62]. (d) IEC 63372:2026 (20 Jan 2026), electric and electronic products [S: S47]. (e) ISO 14064-2 for projects (§2.2). (f) GHG Protocol project-accounting documents of 2005 and 2007 [M4].
- **Mandatory or voluntary:** voluntary.
- **Applies to QWATT directly?** Only if QWATT publishes an avoided-emissions number.
- **Requires an accredited/authorized organization?** No; assurance is optional.
- **Creates market-recognized environmental attributes?** No. An avoided-emissions estimate is neither an EAC nor a credit.
- **Technical requirements QWATT should implement** [I]: none in the protocol. If a figure is ever shown: stated baseline, emission-factor source and year, method reference, kept apart from any inventory or instrument claim.
- **Enacted vs proposed:** *Published:* (a) to (f). *Proposed:* GHG Protocol consequential electricity-sector method (consultation 20 Oct 2025 – 31 Jan 2026; feedback summary 29 Jul 2026), feeding the AMI standard. In the AMI request for information, 84% of respondents supported a multi-statement structure; exposure draft Q2 2027; final Q4 2028 [S: S09, S22].

### 4.2 Carbon-credit integrity bodies (ICVCM, VCMI), context only

- **Purpose:** ICVCM labels credit categories against its Core Carbon Principles (CCP). VCMI sets rules for corporate claims that use credits.
- **Geographic applicability · Mandatory or voluntary:** global voluntary carbon market · voluntary.
- **Current status and version (with date):** ICVCM decided in 2024 that eight renewable-energy methodologies do not meet CCP additionality requirements [S: S63; a digest says July, the announcement date is from memory M5]. In spring 2026 it gave conditional approval to Verra VMR0017 v1.0 for grid-connected renewables; no historical issuance is approved [S: S63b, S63c] (V14). VCMI Claims Code v3.1, Aug 2025 [S: S64].
- **Applies to QWATT directly?** No.
- **Requires an accredited/authorized organization?** Credits come from crediting programmes with validation and verification bodies [M].
- **Creates market-recognized environmental attributes?** The programmes create credits; these two bodies label them or govern their use.
- **Technical requirements QWATT should implement:** none.
- **Enacted vs proposed:** decisions as dated.

| | EAC (I-REC(E), GO, REC, granular certificate) | Carbon credit |
|---|---|---|
| Unit | 1 MWh of generation with its attributes | 1 tCO2e reduced or removed against a baseline |
| Use | market-based scope 2; renewable-electricity use claims | compensation or contribution claims; never adjusts scopes 1–3 |
| Tests | unique claim, tracking and retirement, vintage, market boundary | additionality, baseline, validation and verification in a crediting programme |

The table is from memory [M], consistent with S23 and S24. An "offset" is a use of credits, not a separate instrument. How the Scope 2 Guidance treats a facility that issues both: V15.

## 5. Buyer-side criteria

### 5.1 RE100 technical criteria (Climate Group, with CDP)

- **Purpose:** define what counts toward a member's 100% renewable-electricity commitment.
- **Geographic applicability:** global; applied per market.
- **Current status and version (with date):** technical criteria published 24 Mar 2025, file titled "technical criteria + appendices (15 April 2025)" [S: S65, S67]; secondary sources call it version 5.0. 2026 reporting guidance exists [S: S66]. Review about every two years [S: S69]. One site mentions a July 2026 release; no RE100 source confirms it (V16).
- **Mandatory or voluntary:** voluntary; binding on members.
- **Applies to QWATT directly?** No. It applies to member companies that buy or generate electricity.
- **Requires an accredited/authorized organization?** None is named. In almost all cases a claim needs a market-based instrument that gives the buyer the rights to the attributes [S: digest of RE100 documents].
- **Creates market-recognized environmental attributes?** No.
- **Technical requirements QWATT should implement** [I]: record commissioning and re-powering dates, technology, country and grid; keep a reference to cancellation evidence.
- **Enacted vs proposed:** in force for members. (i) *Market boundary:* procurement is matched to consumption by market, defined in Appendix B; in general a country is a market [S: S66]. A superseded 2019 note treated the European single market, and USA plus Canada, as single markets [S: S68]. [I] Consumption in Chile therefore needs instruments from Chile; current Appendix B text: V16. (ii) *Fifteen-year limit:* from 1 Jan 2024, purchased electricity must come from facilities commissioned or re-powered within fifteen years; up to 15% of consumption may come from older or undated facilities. Reported exemptions: self-generation, direct-line supply, long-term contracts as original off-taker, contracts operating before 1 Jan 2024 [S: S65 and secondary summaries] (V16). (iii) *2025 change:* co-firing with coal no longer counts [S: S67].
- Related: Climate Group 24/7 Carbon-Free Coalition technical criteria, version 1 of 29 May 2025, latest seen 1.03, require hourly matching [S: S75].

### 5.2 CDP

- **Purpose:** disclosure system; the reporting channel for RE100.
- **Geographic applicability · Mandatory or voluntary:** global · voluntary; requested by investors and customers.
- **Current status and version (with date):** technical note "Accounting of Scope 2 emissions", 2026 version [S: S71]; the 2026 questionnaire's energy questions were updated for the revised RE100 criteria [S: S71b]. Content not read (V17).
- **Applies to QWATT directly?** No.
- **Requires an accredited/authorized organization?** No.
- **Creates market-recognized environmental attributes?** No.
- **Technical requirements QWATT should implement:** none beyond §1.2 and §5.1.
- **Enacted vs proposed:** [I] it follows the 2015 Scope 2 Guidance until that changes.

### 5.3 SBTi Corporate Net-Zero Standard

- **Purpose:** criteria for validated corporate targets.
- **Geographic applicability:** global.
- **Current status and version (with date):** Version 2.0 published 11 Jun 2026; open for validation from 1 Feb 2027; the previous version stays usable until 31 Jan 2028 according to most sources, 31 Jan 2027 according to one [S: S72, S74] (V18).
- **Mandatory or voluntary:** voluntary; binding on companies that seek validation.
- **Applies to QWATT directly?** No.
- **Requires an accredited/authorized organization?** No.
- **Creates market-recognized environmental attributes?** No.
- **Technical requirements QWATT should implement** [I]: hourly data, a grid-region tag and the commissioning date are the inputs these criteria point to.
- **Enacted vs proposed:** *Published, usable from 1 Feb 2027* [S: digests of secondary commentary and S72b; SBTi text not read]: scope 2 targets anchored on the location-based inventory; a low-carbon-electricity route with geographic matching by "deliverability regions"; one summary reports a fifteen-year commissioning limit. Hourly accounting is described as required for significant electricity users by one source and as dropped from the final text by another; reported recognition levels for hourly matching are 50% until 2030, 75% until 2035 and 90% afterwards. *Draft:* interpretations of the electricity criteria, published 5 Nov 2026 for 30 days of comment (preliminary list of deliverability regions; grandfathering of contracts signed before 1 Feb 2027); outcome not found [S: S73] (V18).

## 6. Implications for QWATT

**Where QWATT fits** [I]. In these frameworks QWATT is a source of measured generation data and of tamper-evident records: activity data (GHG Protocol), evidence examined by a verifier (ISO 14064-3), measurement data supplied to a registrar or issuer (EnergyTag). It is not an issuer, registry, verifier or claimant.

**What to implement** [I]

1. **Static generator record** per site: technology and fuel code (AIB codes are one option), capacity, commissioning and re-powering dates, country, grid system or grid area, owner. Today the interval record carries `site_id` only [F: L1 line 13]; the profile carries coordinates, time zone and nameplate [F: L2 lines 50–51].
2. **Hourly export.** Keep intervals of one hour or less on the UTC grid (already so [F: L1 lines 16–18; L2 lines 53, 71]) and state the convention: start inclusive, end exclusive. Publish an hourly series per site in integer Wh; S60 is a workable reference shape.
3. **EAC linkage and exclusivity fields:** "EAC issued for this generation: yes / no / unknown"; registry, device registration id, certificate serial range, cancellation reference, beneficiary. The contract's range rule prevents double claiming inside one deployment [F: L4 line 48]. It cannot see a certificate issued elsewhere for the same energy.
4. **Meter provenance:** identity read from the device, accuracy class, calibration reference, meter operator, and whether the reading is DC or AC. The sibling audit reports that the meter id is a configuration string, that no serial field exists and that no physical meter has been read [F: L6 lines 25, 41, 131]. EAC schemes certify net AC output, so DC-side readings would not be the certified quantity [M] (V19).
5. **No emission factors or avoided-emission figures in the protocol layer.**
6. **Vocabulary.** `retire()` and "QWATT unit … counted as 1 MWh" [F: L4 lines 28–29] read like EAC retirement. "Assurance A0–A4" and "A4 · AUDITED … The level a corporate ESG buyer can rely on" [F: L3 line 191] read like ISO 14064-3 assurance and make a reliance statement that no framework here supports. Define each term where it is used, or rename. Keep the existing disclaimers [F: L3 line 174; L4 line 31; L5; L7].
7. **First use case to test:** evidence for self-generation or on-site consumption, where the reporting company owns the plant and needs metered data plus a declaration that no certificate was issued or sold for the same MWh (criterion 7). RE100 reportedly exempts self-generation from the fifteen-year limit (V16).
8. **Watch list:** ISB decision expected about 15 Dec 2026; Q2 2027 consolidated consultation; SBTi electricity interpretations; RE100 review; EnergyTag standard updates.

**What QWATT must not claim**

- That a QWATT record, statement, unit or "constancia" is an EAC, REC, I-REC, granular certificate, carbon credit or offset.
- That QWATT data "meet the Scope 2 Quality Criteria", reduce anyone's scope 2, or qualify for RE100, CDP or SBTi.
- "EnergyTag compliant" or "EnergyTag accredited"; "ISO 14064 verified"; "accredited"; any equivalence between A0–A4 and ISO levels of assurance.
- Avoided emissions, CO2 reductions or carbon neutrality.
- That hourly matching is a current GHG Protocol requirement. It is a proposal.
- "Formally homologated" [F: L3 lines 174–175] as a foreseeable status. No homologation procedure for a standalone instrument was found in the frameworks reviewed here; Chilean regulation is outside this file.

**What needs an external party**

- **EAC issuance:** the I-REC(E) issuer and registry for Chile. A 2026 I-TRACK country assessment names Santiago Climate Exchange as local issuer, citing a 2024 source [S: S76] (V19).
- **GC issuance:** an EnergyTag-accredited issuer (three listed), or QWATT's own assessment by an approved assessor together with an arrangement with the EAC issuer.
- **Verification opinion:** a verification body working to ISO 14064-3. The Chilean programmes found require accreditation under ISO 14065, and ISO/IEC 17029 in the SMA case, from INN or an IAF MLA signatory (§2.9).
- **The claim itself:** made by the reporting company in its own inventory, under whichever of GHG Protocol, RE100, CDP or SBTi applies.
- **Residual mix and deliverability region for Chile:** published by others, if at all (V3, V20).

## 7. TO VERIFY

Each item names who or what can settle it. "GHGP" = ghgprotocol.org.

- **V1** Effective date and transition rules of the joint corporate standard; validity of the 2004 and 2015 texts until then. GHGP: Standard Development Plan (S18), FAQ (S19).
- **V2** Verbatim Table 7.1, the dual-reporting requirement, accepted means of tracking under criterion 3. GHGP: Scope 2 Guidance PDF (S01).
- **V3** Is a residual mix published for Chile, and by whom? Coordinador Eléctrico Nacional; Ministerio de Energía; the I-REC(E) issuer for Chile.
- **V4** Text of the ISB "interim transition communication" of 14 Jul 2026. GHGP: ISB minutes (S16).
- **V5** Consultation percentages for hourly matching and deliverability. GHGP: Summary of Feedback (S08).
- **V6** Whether the ISB vote planned for about 15 Dec 2026 took place, and its outcome: Methods 1 and 2, "shall/should/may", transition date, thresholds, phase-in order. GHGP: ISB minutes or blog.
- **V7** ISO 14064-1:2018 Annex E and the electricity clause of ISO 14067:2018. The standards, from INN or the ISO store.
- **V8** ISO stage codes for the revisions of ISO 14064-1, 14064-2 and 14067; whether revisions of ISO 14064-3 and 14065 have started. iso.org project pages (S32, S36, S39); ISO/TC 207/SC 7 secretariat; INN mirror committee.
- **V9** Confirmation date of ISO 14065:2020; existence of ISO/PWI 50001. iso.org; ISO/TC 301.
- **V10** Full text of SMA Resolución Exenta N° 2540/2025 and of the regulation it cites (art. 33). S45, S45b; the Chile-regulation researcher.
- **V11** Is INN an IAF MLA signatory for validation and verification (ISO/IEC 17029, ISO 14065)? Which bodies has INN accredited for GHG verification? IAF signatory list; INN directory.
- **V12** Dates and status of EnergyTag Scheme Standard Version 2, Matching Standard V1 and the Use Case Guidelines; any Version 3 in preparation. energytag.org; EnergyTag secretariat.
- **V13** EnergyTag: current accredited issuers, approved assessors, cost, validity, the accreditation-process document named "June 2026", requirements for measurement bodies and data sources, claim-verifier process, registry API specification. EnergyTag secretariat.
- **V14** Dates and conditions of ICVCM's decisions on renewable-energy methodologies and on VMR0017 v1.0. icvcm.org.
- **V15** Scope 2 Guidance text on facilities that issue both EACs and carbon credits. GHGP (S01).
- **V16** RE100: current version and date; any 2026 revision; Appendix B wording that applies to Chile; exact fifteen-year rule and exemptions; whether evidence of certificate cancellation is required. RE100 technical guidance page (S69b); RE100 technical team.
- **V17** CDP 2026 technical note and questionnaire guidance: criteria for EACs. cdp.net (S71).
- **V18** SBTi Version 2.0 electricity criteria (C30, C31 and related): hourly accounting, deliverability regions including Chile, age limit; final interpretations after the Nov 2026 comment period; end of the transition. sciencebasedtargets.org.
- **V19** Who issues I-REC(E) for Chile in 2026 and who operates the registry? Is hourly or time-stamped issuance available? Which meter and measurement point does the issuer accept? The I-REC(E) issuer for Chile; I-TRACK Foundation; Coordinador Eléctrico Nacional.
- **V20** Deliverability or grid-region definition applicable to Chile under the GHG Protocol draft and the SBTi list. S12, S13, S73.

## 8. Source register

"Date verified" is the date of this session's search, fetch or read. For SNIPPET rows (seen only in web search output) and MEMORY rows the content itself is not confirmed. MEMORY rows have no URL because none was retrieved.

| ID | Title | Publisher | URL | Publication/version date | Date verified | Retrieval status |
|---|---|---|---|---|---|---|
| S01 | GHG Protocol Scope 2 Guidance (PDF) | WRI / WBCSD | https://ghgprotocol.org/sites/default/files/2023-03/Scope%202%20Guidance.pdf | 2015 | 2026-12-30 | SNIPPET |
| S02 | Scope 2 Guidance page | GHG Protocol | https://ghgprotocol.org/scope-2-guidance | TO VERIFY | 2026-12-30 | SNIPPET |
| S03 | Scope 2 Guidance executive summary | GHG Protocol | https://ghgprotocol.org/sites/default/files/Scope2_ExecSum_Final.pdf | 2015 | 2026-12-30 | SNIPPET |
| S04 | Scope 2 Public Consultation document | GHG Protocol | https://ghgprotocol.org/sites/default/files/2025-10/GHG-Protocol-Scope2-Public-Consultation.pdf | Oct 2025 | 2026-12-30 | SNIPPET |
| S05 | Blog: Upcoming Scope 2 Public Consultation: Hourly Matching and Deliverability | GHG Protocol | https://ghgprotocol.org/blog/upcoming-scope-2-public-consultation-hourly-matching-and-deliverability | 2025, TO VERIFY | 2026-12-30 | SNIPPET |
| S06 | Blog: Scope 2 Standard Advances: ISB Approves Consultation | GHG Protocol | https://ghgprotocol.org/blog/scope-2-standard-advances-isb-approves-consultation-market-and-location-based-revisions | 2025, TO VERIFY | 2026-12-30 | SNIPPET |
| S07 | ISB Meeting 12 minutes | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-07/ISB-Meeting12-Minutes-20250714.pdf | 14 Jul 2025 | 2026-12-30 | SNIPPET |
| S08 | Scope 2 Public Consultation Summary of Feedback (revised) | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-08/S2-PublicConsultationSummaryofFeedback-2026.08.25.pdf | 29 Jul 2026, rev. 25 Aug 2026 | 2026-12-30 | SNIPPET |
| S09 | Consequential Electricity-Sector Emissions Impacts: Summary of Feedback | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-07/Consequential-ElectricitySectorEmissionsImpacts-SummaryofFeedback-2026.07.29.pdf | 29 Jul 2026 | 2026-12-30 | SNIPPET |
| S10 | Scope 2 Market-based Method Update | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-10/S2-Market-Based-Method-Update-20261006.pdf | 6 Oct 2026 | 2026-12-30 | SNIPPET |
| S11 | Blog: Scope 2 Market-based Method Update: From 2025-2026 Public Consultation to Current Status | GHG Protocol | https://ghgprotocol.org/blog/scope-2-market-based-method-update-2025-2026-public-consultation-current-status | 16 Oct 2026 | 2026-12-30 | SNIPPET |
| S12 | Scope 2 Workshop Outcomes (Full) | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-11/Scope2-Workshop-Outcomes-Full-2026.10.30.pdf | 30 Oct 2026 | 2026-12-30 | SNIPPET |
| S12b | Scope 2 In-Person Meeting Summary | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-11/Scope2-InPersonMeeting-Summary-2026.10.20.pdf | 20 Oct 2026 | 2026-12-30 | SNIPPET |
| S13 | Scope 2 Workshop Outcomes Overview | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-11/Scope2-Workshop-Outcomes-Overview-2026.11.10.pdf | 10 Nov 2026 | 2026-12-30 | SNIPPET |
| S14 | Scope 2 TWG Meeting 23 presentation | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-10/S2-Meeting23-Presentation-20261006.pdf | 6 Oct 2026 | 2026-12-30 | SNIPPET |
| S14a | Scope 2 TWG Meeting 23 minutes | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-10/S2-Meeting23-Minutes-20261006.pdf | 6 Oct 2026 | 2026-12-30 | SNIPPET |
| S14b | Scope 2 TWG Meetings 25 and 26 minutes | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-12/S2-Meeting25%2626-Minutes-20261123.pdf | 23–24 Nov 2026 | 2026-12-30 | SNIPPET |
| S15 | ISB Meeting 25 minutes | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-12/ISB-Meeting25-Minutes-20261118.pdf | 18 Nov 2026 | 2026-12-30 | SNIPPET |
| S16 | ISB Meeting 23 minutes | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-07/ISB-Meeting23-Minutes-20260714.pdf | 14 Jul 2026 | 2026-12-30 | SNIPPET |
| S17 | ISB Meeting 24 minutes, day 2 | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-11/ISB-Meeting24-Minutes-Day2-20260922.pdf | 22 Sep 2026 | 2026-12-30 | SNIPPET |
| S18 | Consolidated Standard Development Plan | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-07/Consolidated-StandardDevelopmentPlan%28SDP%29-2026.07.29.pdf | 29 Jul 2026 | 2026-12-30 | SNIPPET |
| S19 | Blog: GHG Protocol announces key standard development updates (FAQ resource) | GHG Protocol | https://ghgprotocol.org/blog/ghg-protocol-announces-key-standard-development-updates-faq-resource | Jul 2026, TO VERIFY | 2026-12-30 | SNIPPET |
| S20 | Corporate Standard Phase 1 Progress Update | GHG Protocol | https://ghgprotocol.org/sites/default/files/2025-12/CS-Phase1-ProgressUpdate.pdf | Dec 2025 | 2026-12-30 | SNIPPET |
| S21 | ISO and GHG Protocol partnership announcement | ISO | https://www.iso.org/news/2025/09/iso-and-ghgp-partnership | 9 Sep 2025 | 2026-12-30 | SNIPPET |
| S22 | AMI Request for Information: Summary of Responses | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-09/AMI-Request-for-Information-Summary-of-Responses.pdf | 23 Sep 2026 | 2026-12-30 | SNIPPET |
| S23 | Estimating and Reporting the Comparative Emissions Impacts of Products | WRI | https://www.wri.org/research/estimating-and-reporting-comparative-emissions-impacts-products | Jan 2019 | 2026-12-30 | SNIPPET |
| S24 | Webinar slides on the Scope 2 Guidance (Sotos) | US EPA | https://www.epa.gov/sites/default/files/2016-02/documents/webinar_20151007_sotos.pdf | 7 Oct 2015 | 2026-12-30 | SNIPPET |
| S25 | GHG Protocol adjusts standards update timelines | Trellis | https://trellis.net/article/ghg-protocol-adjusts-standards-update-timelines/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S28 | EPA's delay and the Scope 2 vote: two changes to watch before 2027 | CSO Connect (Substack) | https://csoconnect.substack.com/p/epas-delay-and-the-scope-2-vote-two | 14 Dec 2026 | 2026-12-30 | SNIPPET |
| S29 | GHG Protocol Scope 2 Revision: What the Latest Consultation Feedback Means for Companies | OneStop ESG | https://onestopesg.com/esg-resources/ghg-protocol-scope-2-revision | 2026, TO VERIFY | 2026-12-30 | SNIPPET |
| S30 | GHG Protocol announces ISO partnership (client note) | Beveridge & Diamond | https://www.bdlaw.com/brook-detterman/publications/ghg-protocol-announces-iso-partnership-to-develop-unified-carbon-accounting-standards/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S31 | GHG Protocol, ISO combine carbon accounting standards | ESG Dive | https://www.esgdive.com/news/ghg-protocol-iso-combine-carbon-accounting-standards/826600/ | 2026, TO VERIFY | 2026-12-30 | SNIPPET |
| S32 | ISO/WD 14064-1 project page | ISO | https://www.iso.org/standard/90575.html | working draft, 2026 | 2026-12-30 | SNIPPET |
| S33 | ISO 14064 tracker | Net Zero Compare | https://netzerocompare.com/policies/iso-14064 | updated Feb 2026 | 2026-12-30 | SNIPPET |
| S34 | ISO 14064-5:2026 | ISO | https://www.iso.org/standard/87716.html | Feb 2026 | 2026-12-30 | SNIPPET |
| S35 | ISO 14064-3:2019 | ISO | https://www.iso.org/standard/66455.html | 2019 | 2026-12-30 | SNIPPET |
| S36 | ISO 14064-2 revision project page (identity inferred from digest) | ISO | https://www.iso.org/standard/90577.html | TO VERIFY | 2026-12-30 | SNIPPET |
| S37 | ISO 14065:2020 record | Genorma | https://genorma.com/en/standards/iso-14065-2020 | 2020; status note 18 Mar 2026 | 2026-12-30 | SNIPPET |
| S38 | ISO/IEC 17029:2019 | ISO | https://www.iso.org/standard/29352.html | 2019 | 2026-12-30 | SNIPPET |
| S38b | Technical Bulletin: ISO/IEC 17029 | UKAS | https://www.ukas.com/wp-content/uploads/2021/11/2019.11.20-Technical-Bulletin-ISO-IEC-17029.pdf | 20 Nov 2019 | 2026-12-30 | SNIPPET |
| S39 | ISO/WD 14067.2 project page | ISO | https://www.iso.org/standard/90578.html | working draft, 2026 | 2026-12-30 | SNIPPET |
| S40 | ISO/TC 207/SC 7 presentation hosted by WTO | ISO/TC 207/SC 7 | https://www.wto.org/library/events/event_resources/envir_0402202509/750_2304.pdf | Feb 2025 | 2026-12-30 | SNIPPET |
| S41 | ISO 50001:2018/Amd 1:2024 | ISO | https://www.iso.org/standard/88430.html | Feb 2024 | 2026-12-30 | SNIPPET |
| S41b | ISO/PWI 50001 record | Genorma | https://genorma.com/en/standards/iso-pwi-50001 | 29 Sep 2026, TO VERIFY | 2026-12-30 | SNIPPET |
| S42 | ISO 14068:2026 | ISO | https://www.iso.org/standard/94470.html | Sep 2026 | 2026-12-30 | SNIPPET |
| S44 | ISO launches public consultation on net zero standard (ISO/DIS 14060) | ISO | https://www.iso.org/news/2026/06/standard-for-net-zero-alignment | Jun 2026 | 2026-12-30 | SNIPPET |
| S44b | ISO 14060 Net Zero Standard for Organizations (one of several BSI pages returned; the page behind the 2027 statement was not identified) | BSI | https://www.bsigroup.com/en-IE/products-and-services/standards/iso-14060-net-zero-standard | TO VERIFY | 2026-12-30 | SNIPPET |
| S45 | Resolución Exenta N° 2540 | Superintendencia del Medio Ambiente (Chile) | https://transparencia.sma.gob.cl/doc/resoluciones/RESOL_EXENTA_SMA_2025/RESOL%20EXENTA%20N%202540%20SMA.PDF | 13 Nov 2025 | 2026-12-30 | SNIPPET |
| S45b | Diario Oficial N° 44.311, publication of Res. Ex. 2540 | Diario Oficial (Chile) | https://www.diariooficial.interior.gob.cl/publicaciones/2025/11/28/44311/01/2730664.pdf | 28 Nov 2025 | 2026-12-30 | SNIPPET |
| S46 | Resolución Exenta 6690/2025, verifiers of HuellaChile | Ministerio del Medio Ambiente (Chile) | https://huellachile.mma.gob.cl/wp-content/uploads/2025/10/REX-6690-2025-30092025-Verificadores-HuellaChile.pdf | 30 Sep 2025 | 2026-12-30 | SNIPPET |
| S46b | HuellaChile webinar for verification entities | Ministerio del Medio Ambiente (Chile) | https://huellachile.mma.gob.cl/wp-content/uploads/2026/03/PPT-HuellaChile-Webinar-ET-HCh-10032026.pdf | 10 Mar 2026 | 2026-12-30 | SNIPPET |
| S47 | IEC 63372:2026 | IEC | https://webstore.iec.ch/en/publication/67618 | 20 Jan 2026 | 2026-12-30 | SNIPPET |
| S48 | Granular Certificate Scheme Standard Version 2 (PDF) | EnergyTag | https://energytag.org/wp-content/uploads/2024/12/EnergyTag_Granular-Certificate-Scheme-Standard-V2.pdf | TO VERIFY (Mar 2024 or 2023) | 2026-12-30 | SNIPPET |
| S49 | Granular Certificate Matching Standard V1 (PDF); URL seen only inside a search digest, not as a result link | EnergyTag | https://energytag.org/wp-content/uploads/2024/03/Granular-Certificate-Matching-Standard_V1.pdf | Mar 2024, TO VERIFY | 2026-12-30 | SNIPPET |
| S50 | GC Issuer Accreditation Process | EnergyTag | https://energytag.org/wp-content/uploads/2026/01/GC-Issuer-Accreditation-Process_June-2026.pdf | TO VERIFY (file name: June 2026) | 2026-12-30 | SNIPPET |
| S51 | Accredited Organizations | EnergyTag | https://energytag.org/accredited-organizations/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S52 | EnergyTag Accredits First Granular Certificate Issuers | EnergyTag | https://energytag.org/energytag-accredits-first-granular-certificate-issuers-marking-a-major-milestone-for-hourly-clean-energy-tracking/ | 25 Jun 2025 | 2026-12-30 | SNIPPET |
| S53 | Knowledge base page on the Granular Certificate standards | EnergyTag (Confluence) | https://energytag.atlassian.net/wiki/x/QIDv | TO VERIFY | 2026-12-30 | SNIPPET |
| S53b | Working Group 1: Standard & Guidelines | EnergyTag (Confluence) | https://energytag.atlassian.net/wiki/x/7QBe | TO VERIFY | 2026-12-30 | SNIPPET |
| S54 | Event: EnergyTag launches its new standard (Version 2 launch webinar) | SEforALL | https://www.seforall.org/events/standards-granularity-and-equity-energytag-launches-its-new-standard-for-ensuring-verifiable | 12 Mar 2024 | 2026-12-30 | SNIPPET |
| S55 | The I-REC Standard endorses EnergyTag's Granular Certificates Scheme Standard | I-TRACK Foundation | https://www.trackingstandard.org/the-i-rec-standard-supports-energytags-new-granual-certificates-scheme-standard/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S56 | EnergyTag (user-edited wiki; low reliability) | EverybodyWiki | https://en.everybodywiki.com/EnergyTag | TO VERIFY | 2026-12-30 | SNIPPET |
| S57 | EnergyTag comment letter citing Scheme Standard Version 1 | US Department of Energy (host) | https://www.hydrogen.energy.gov/docs/hydrogenprogramlibraries/pdfs/chps/energytag.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S58 | Granular Energy GC Scheme Protocol (Configuration 3) | EnergyTag / Granular Energy | https://energytag.org/wp-content/uploads/2025/10/Granular-Energy_GC-Scheme-Protocol.pdf | 2025, TO VERIFY | 2026-12-30 | SNIPPET |
| S59 | EnergyTag response to a CRU consultation | Commission for Regulation of Utilities (Ireland) | https://consult.cru.ie/ga/system/files/materials/200/CRU202504u%20-%20EnergyTag_1.pdf | 2025, TO VERIFY | 2026-12-30 | SNIPPET |
| S60 | Project-Origin docs: Granular Certificate attributes | Project-Origin | https://raw.githubusercontent.com/project-origin/docs/main/doc/concept/granular-certificates/attributes.md | undated; branch main | 2026-12-30 | FETCHED |
| S60b | Project-Origin docs: Granular Certificate readme | Project-Origin | https://raw.githubusercontent.com/project-origin/docs/main/doc/concept/granular-certificates/readme.md | undated; branch main | 2026-12-30 | FETCHED |
| S60c | project-origin/registry repository page | Project-Origin (GitHub) | https://github.com/project-origin/registry | undated | 2026-12-30 | FETCHED |
| S61 | EnergyTag GitHub organization ("no public repositories") | GitHub | https://github.com/energytag | n/a | 2026-12-30 | FETCHED |
| S62 | Guidance on Avoided Emissions v2.0 | WBCSD | https://www.wbcsd.org/resources/guidance-on-avoided-emissions-helping-business-drive-innovations-and-scale-solutions-towards-net-zero/ | 24 Jul 2025 | 2026-12-30 | SNIPPET |
| S63 | Carbon credits from current renewable energy methodologies will not receive high-integrity CCP label | ICVCM | https://icvcm.org/?p=6158 | 2024, TO VERIFY | 2026-12-30 | SNIPPET |
| S63b | Assessment document M49, VCS VMR0017 v1.0 | ICVCM | https://icvcm.org/wp-content/uploads/2026/05/M49_VCS_VMR0017_v1.0_2026.pdf | 2026, TO VERIFY | 2026-12-30 | SNIPPET |
| S63c | Verra secures ICVCM approval for renewable energy and mine methane methodologies | Verra | https://verra.org/verra-secures-icvcm-approval-for-renewable-energy-and-mine-methane-methodologies/ | 2026, TO VERIFY | 2026-12-30 | SNIPPET |
| S64 | VCMI Claims Code, 2025 update | VCMI | https://vcmintegrity.org/wp-content/uploads/2025/08/VCMI-Claims-Code_2025_Update.pdf | Aug 2025 | 2026-12-30 | SNIPPET |
| S65 | RE100 technical criteria + appendices | Climate Group / RE100 | https://www.theclimategroup.org/hubfs/RE100/PDFs/RE100%20technical%20criteria%20+%20appendices%20(15%20April%202025).pdf | 24 Mar 2025; file dated 15 Apr 2025 | 2026-12-30 | SNIPPET |
| S66 | 2026 RE100 Reporting Guidance | Climate Group / RE100 | https://www.theclimategroup.org/hubfs/RE100/RE100%20Technical%20and%20FAQ/RE100%20Reporting%20Guidance%202026-2.pdf | 2026 | 2026-12-30 | SNIPPET |
| S67 | RE100 updates its technical criteria to accelerate corporate impact | RE100 | https://www.there100.org/our-work/news/re100-updates-its-technical-criteria-accelerate-corporate-impact | Mar 2025, TO VERIFY | 2026-12-30 | SNIPPET |
| S68 | Note on Market Boundaries (watermarked as superseded) | Climate Group / RE100 | https://www.theclimategroup.org/hubfs/RE100/PDFs/Note%20on%20Market%20Boundaries%20(watermarked).pdf?hsLang=en | 2019, TO VERIFY | 2026-12-30 | SNIPPET |
| S69 | Response from RE100 (consultation response) | Climate Group / RE100 | https://www.theclimategroup.org/hubfs/RE100/PDFs/Response%20from%20RE100%2020%20March%202025.pdf?hsLang=en | 20 Mar 2025 | 2026-12-30 | SNIPPET |
| S69b | Technical Guidance & FAQs | Climate Group / RE100 | https://www.theclimategroup.org/re100/technical-guidance | TO VERIFY | 2026-12-30 | SNIPPET |
| S70 | Third-party summary page of the Scope 2 Guidance (not a WRI/WBCSD publication) | greencalculus (GitHub) | https://github.com/greencalculus/greencalculus-standards/blob/main/ghg-protocol/scope-2-guidance.md | page says checked 18 Dec 2026 | 2026-12-30 | FETCHED |
| S71 | Technical Note: Accounting of Scope 2 emissions, 2026 | CDP | https://assets.ctfassets.net/v7uy4j80khf8/4qSgTErLHDUfJ8SqyBmp18/21090b27b45490f7d0a41aa7aa53189c/CDP_Technical_Note_-_Accounting_of_Scope_2_Emissions_2026.pdf | 2026 | 2026-12-30 | SNIPPET |
| S71b | CDP releases 2026 questionnaires | KPMG US | https://kpmg.com/us/en/frv/reference-library/2026/cdp-releases-2026-questionnaires-deadlines.html | 2026 | 2026-12-30 | SNIPPET |
| S72 | SBTi Corporate Net-Zero Standard Version 2.0 | SBTi | https://files.sciencebasedtargets.org/production/files/Corporate-Net-Zero-Standard-version-2.pdf | Jun 2026 | 2026-12-30 | SNIPPET |
| S72b | Blog: Understanding Scope 2 in the Updated Corporate Net-Zero Standard V2.0 | SBTi | https://sciencebasedtargets.org/blog/understanding-scope-2-in-the-updated-corporate-net-zero-standard-v2-0 | 2026, TO VERIFY | 2026-12-30 | SNIPPET |
| S73 | Blog: Clearer electricity rules for the Corporate Net-Zero Standard Version 2.0: SBTi opens public comment | SBTi | https://sciencebasedtargets.org/blog/clearer-electricity-rules-for-the-corporate-net-zero-standard-version-2-0-sbti-opens-public-comment | 5 Nov 2026 | 2026-12-30 | SNIPPET |
| S74 | SBTi releases finalised corporate net-zero standard version 2.0 | Grant Thornton | https://www.grantthornton.global/en/insights/articles/sbti-releases-finalised-corporate-net-zero-standard-version-2.0/ | 2026 | 2026-12-30 | SNIPPET |
| S75 | 24/7 Carbon-Free Coalition technical guidance | Climate Group | https://www.theclimategroup.org/247-technical-guidance | version 1: 29 May 2025; latest seen 1.03 | 2026-12-30 | SNIPPET |
| S76 | I-TRACK Country Assessment Report, Chile 2026 (public) | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/ITSF_CountryAssessmentReport_Chile_2026_PUBLIC.pdf | Mar 2026, TO VERIFY | 2026-12-30 | SNIPPET |
| L1 | QWATT interval schema, lines 8–49 | QWATT repository | QWATT:protocol/interval.schema.json | x-schema-version 1.1.0 | 2026-12-30 | FETCHED |
| L2 | QWATT gate spec, profiles `bench` and `rooftop`, lines 47–71 | QWATT repository | QWATT:protocol/gates.spec.json | as on disk | 2026-12-30 | FETCHED |
| L3 | Verification model, lines 163–193 | QWATT repository | QWATT:docs/VERIFICATION-MODEL.md | as on disk | 2026-12-30 | FETCHED |
| L4 | Token Policy v1, rules 1–4 and 11 (lines 28–31, 48) | qwatt-soroban repository | soroban:docs/TOKEN-POLICY.md | 14 Dec 2026, corrected 16 Dec 2026 | 2026-12-30 | FETCHED |
| L5 | README disclaimer, line 73 | QWATT repository | QWATT:README.md | as on disk | 2026-12-30 | FETCHED |
| L6 | Sibling audit A1, protocol and ingestion, lines 25, 41, 131 | this study | study-workspace/findings/a1-protocol-ingest.md | 2026-12-30 | 2026-12-30 | FETCHED |
| L7 | Pilot page statement on "constancia", line 114 | QWATT repository | QWATT:piloto.html | as on disk | 2026-12-30 | FETCHED |
| L8 | Batch schema, `prev_hash` (line 27) | QWATT repository | QWATT:protocol/batch.schema.json | as on disk | 2026-12-30 | FETCHED |
| M1 | Scope 2 Guidance: text of Table 7.1, method hierarchy, residual-mix fallback, tracking means | WRI / WBCSD | not retrieved (text not opened; see S01) | 2015 | 2026-12-30 | MEMORY |
| M2 | ISO 14064-1:2018 Annex E; ISO 14067:2018 electricity clause | ISO | not retrieved (paywalled) | 2018 | 2026-12-30 | MEMORY |
| M3 | ISO 50003 and ISO/IEC 17021-1 as requirements for bodies certifying energy management systems | ISO | not retrieved | TO VERIFY | 2026-12-30 | MEMORY |
| M4 | GHG Protocol for Project Accounting; Guidelines for Grid-Connected Electricity Projects | WRI / WBCSD | not retrieved | 2005; 2007, TO VERIFY | 2026-12-30 | MEMORY |
| M5 | Date of ICVCM's announcement on renewable-energy methodologies (6 Aug 2024) | ICVCM | not retrieved (see S63) | TO VERIFY | 2026-12-30 | MEMORY |
