# 03 · Regulatory and Standards Research — Part A: method, summary, Chile and Latin America

| | |
|---|---|
| Document type | Research |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Not applicable. Research document; doc 03a is Part B. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

Scope: the Chile and Latin America list of the brief's §5, the method and limits of all the research, and a summary matrix of every framework in docs 03 and 03a. This is research, not legal advice. QWATT holds no regulatory recognition, accreditation or authority to issue recognised certificates.

Sections 1 to 4 report what the research found. Repository statements carry a `QWATT:path:line` or `soroban:path:line` reference and describe the basis commits. Section 5 and the "Implement" field of each block are proposals.

## 1. Method and limits of the research

### 1.1 What could and could not be opened

| | |
|---|---|
| Opened | `www.bcn.cl`, through its Balance Legislativo and Ley Fácil data services only; `github.com` and `raw.githubusercontent.com`; `www.cmfchile.cl` |
| Not opened | The sites of the Coordinador, CNE, SEC, Ministerio de Energía, Diario Oficial, INN, Senado, Ministerio del Medio Ambiente, SMA, I-TRACK Foundation, Xpansiv, SCX, GHG Protocol, ISO, IEC, EnergyTag and AIB. BCN's consolidated-law pages returned a script shell; its text export returned HTTP 401 |
| Official Chilean texts read for Part A | Ten: four BCN legislative summaries and BCN's Ley Fácil guide on residential generation [R1:F1] [R1:F2] [R1:F3] [R1:F4] [R1:F5], and five CMF documents [R2:F1] [R2:F2] [R2:F3] [R2:F4] [R2:F5] |
| Statute text | Two independently built Git mirrors of BCN LeyChile [R1:F6] [R1:F9], which agree verbatim on the LGSE passages quoted here. Leyes 20.257 and 20.698 and Ley 19.628 rest on one mirror. The mirror index ends at 2026-10-22. A mirror is not an official text |
| Everything else | Search summaries: text written by the search tool, plus URLs. Their wording and numbers, including words shown in quotation marks, were not read at the source |
| Not done | No Coordinador API was called, no RENOVA or I-REC registry account was opened and no body named here was contacted |
| Not researched | Topics outside the brief's list that still bear on QWATT in Chile: financial-market law as it may apply to the legacy testnet assets and the public token and revenue wording that doc 02 records (VA-25); consumer-protection and advertising rules on environmental claims (VA-25); the decree that fixes Chile's official time (VA-26); tax treatment. Nothing in this document is a finding on any of them |

The live site `https://www.qwatt.org` could not be opened on the study date. Repository statements describe commit `78e8e3c`. On 2026-12-31 the files served by the live site were compared with that commit and had its content (doc 02 §9); which commit the hosting service built from is TO VERIFY (founders).

### 1.2 Retrieval statuses and counts

| Status | Meaning | All streams | R1 | R2 | R6 | R8 |
|---|---|---|---|---|---|---|
| Fetched | Opened and read: official page, local repository file, third-party mirror or third-party repository | 117 | 22 | 11 | 11 | 7 |
| Snippet | Seen only in search-result text | 531 | 41 | 80 | 61 | 94 |
| Memory | Recalled by the researcher, not retrieved | 18 | 2 | 1 | 4 | 1 |
| Total | | 666 | 65 | 92 | 76 | 102 |

Part A uses streams R1 (Chilean market and law), R2 (RENOVA, I-REC(E), Latin America, greenhouse-gas reporting), R6 (emission factors) and R8 (registries), and the Chile-specific parts of R4 and R5.

### 1.3 The adversarial fact-check

A second pass, instructed to find errors, checked each research file. It selected 20 claims per file (42 in R5) for decision relevance and for risk of being wrong or out of date, searched for each independently and gave one verdict.

| Verdict | Rule | R1 | R2 | R6 | R8 | All eight streams |
|---|---|---|---|---|---|---|
| CONFIRMED | The check reproduced the claim. The rule was that an official or first-party source, or a local file, was opened and supports the claim; the limits below give the exceptions | 2 | 1 | 4 | 5 | 58 |
| CORRECTED | The evidence contradicts the claim or shows it incomplete or out of date | 5 | 6 | 5 | 3 | 41 |
| UNVERIFIABLE | Only mirrors, search summaries or third parties agree, or nothing was found | 13 | 13 | 11 | 12 | 83 |
| REFUTED | Shown false | 0 | 0 | 0 | 0 | 0 |

Limits. Under the rule, a claim reproduced only in a second search summary stays UNVERIFIABLE. The rule was not applied uniformly. R5 used a looser rule: 22 of its 27 confirmations are such reproductions. One of the four R6 confirmations (the identity of a resolution, not its content) also rests on a search summary. Counted from the retrieval status recorded for each check, 35 of the 58 confirmations name an opened text and 23 rest on search summaries only (doc 19 §4.1); an opened text was not always the publisher's own. An unchecked snippet-level statement should be assumed unreliable until it is read at the source. The shared search budget ran out during the check (in R8, 19 queries ran and more than 40 were refused), so "not reproduced" often means "not searched". A correction that rests on a search summary must itself be read at the source.

What the check changed in Part A. Every row is applied in this document.

| Topic | Research file said | Used here |
|---|---|---|
| Ley 21.719 sanctions | One ceiling | Full Art. 35 scale (§3.16) |
| DS 88 and the NTCO PMGD | Dated 8 October 2020; norm for all distribution networks; 2024 text current | DS 88 of 2019, amended 2022 and 2026; medium voltage only; 2026 text |
| Transfer metering | Instrument-transformer class, GPS, read-only access | Not found, except a class 0,2 % transformer core seen by one check |
| SEC meter case | About 56,000 meters misregistered | 56,561 under investigation; unresolved |
| RENOVA and I-REC(E) | No link | Signed declaration per issue request |
| Res. Ex. 61/2026 | Absent from R1 | Added; text unread |
| I-TRACK Platform Operator; other I-TRACK roles | Needed for any registry interface; no upstream evidence role | Needed to serve other users; Labelling Authority role added |
| I-REC(E) fees | Memo versions; a conflict between two fees | Versions TO VERIFY; conflict removed |
| Bill 14755-08 | 40% by 2030 | Chamber text: 60% plus 40% per time block |
| Latin America; Ley 21.455 art. 15 | Rows stale; all regulations pending | Corrected (§3.12, §3.17) |
| 2024 emission factor | 0.2017 from the Coordinador | As used by Cochilco |
| Verifiers | Accredited verifiers required; IAF current | SMA-authorised auditor; IAF reported closed |
| Unread wording | In quotation marks | Unquoted or dropped |

Points on which the checks disagree with each other or with a research file. None is settled here; each is carried as TO VERIFY.

| Point | Positions | Carried as |
|---|---|---|
| BCN identifier of Res. Ex. 61/2026 | idNorma 1228635 confirmed by the R6 check; doubted by the R2 and R8 checks, whose searches tied a neighbouring identifier to a 2025 resolution with the same number | VA-10; the Diario Oficial reference is used |
| NTCO PMGD text | R5 called the February 2024 text current; the R1 and R5 checks found a 2026 consolidated text | 2026 text used; VA-06 |
| Production Group limit (5 MW, 50 facilities) | Reproduced in search text for Code v1.13 by the R2 check; not reproduced by the R3 check | §3.11; VA-14 |
| I-REC(E) registration fee for Chile | R8 gave USD 117.70, not shown to be a Chilean fee; R2 gave EUR 300 below 1 MW, not reproduced | No cost conclusion is drawn; VA-15 |
| Current-transformer class in the transfer-metering annex | The R5 check saw a class 0,2 % core requirement in an extract; the R1 check found no instrument-transformer class | §3.7; VA-05 |
| Date of the I-TRACK Standard v1.1 | 1 April 2025 seen by the R3 check; not seen by the R2 check, which notes that v1.0 is dated 1 April 2021 | Doc 03a §2.1 |
| Meaning of CONFIRMED | Seven checks required an opened source, with one exception in R6; the R5 check also counted reproductions in search text | The total of 58 overstates what was read: 35 confirmations name an opened text (doc 19 §4.1) |

### 1.4 How to read citations

- `[R1:F6]` is stream R1, register ID F6. Doc 19 gives each ID's title, publisher, URL, publication date, verification date (2026-12-30 for all) and retrieval status. In streams R1, R2, R6 and R8 the ID letter gives the status: F and L fetched, S snippet, M memory.
- Each block in section 3 opens with an **Evidence** line that sets its default. Markers override it: "(mirror)" is statute text from a third-party mirror of BCN; "(fetched)" an official text opened; "(inference)" this study's reading.
- Spanish quotations are mirror text unless marked fetched. No other source is quoted.
- "Fact-check evidence, no register ID" marks a fact the second pass found at a URL that no register lists. §1.6 lists them so that doc 19 can register them.
- Two register tags are stricter than the evidence: `sources.json` tags [R1:M1] and [R1:M2] as memory, while the R1 check found the first reproduced in search text and read the second on a mirror. This document follows the register.
- `TO VERIFY` is followed by the question and by who can answer. Section 6 collects the items.

### 1.5 Before any external use

Every snippet-level, mirror-level or memory-level fact here must be re-read at the primary source before it is relied on externally: in a contract, a registry application, a filing, a public page or a funding document. Until then it supports internal design choices only.

Reported fee figures are quoted with their evidence label and are not used in any cost conclusion (§3.11).

### 1.6 Facts found by the fact-check without a register ID

Each of these appears in this document with the marker "fact-check evidence, no register ID". The URL is in the named `.verify.md` file. All are search-result text unless marked.

| Fact | Check and row | Used in |
|---|---|---|
| Net billing at 502.9 MW on 31 May 2026 | R1 row 19 | §3.1 |
| February 2025 amendment of the resolution lowering the free-customer threshold | R1 row 4 | §3.1 |
| DS 27 of 2022 amending DS 88 | R1 row 9 | §3.8 |
| CNE resolution of 14 August 2026 on NTCO PMGD Art. 10-5 | R1 row 10; R5 row A15 | §3.8 |
| CNE procedure of January 2026 on the distribution quality norm; bill boletín 17850 | R1 row 16 | §3.3, §3.4 |
| Residual Mix Deadline dates on I-TRACK and issuer pages | R8 row 8 | §3.11 |
| DS 32/2024 of the Ministerio del Medio Ambiente | R2 row 17 | §3.17 |
| End of IAF and its successor body | R4 row 8 | §3.15 |
| Mirror text of Ley 20.780 art. 8 and of Ley 21.455 arts. 30 and 47 (fetched mirror) | R4 row 10 | §3.17 |
| DS 4/2023 art. 27 and its use of the word homologation | R4, other observations | §5.3 |

## 2. Summary matrix of all frameworks

Column key. **M/V**: mandatory or voluntary. **Direct**: applies to QWATT directly. **Body**: needs an accredited or authorised organization. **Attr.**: creates market-recognised environmental attributes. **Ev.**: evidence level (F official or first-party text fetched; Mi third-party mirror of statute text; 3P other third-party document fetched; S snippet; Me memory). Part A rows are detailed in section 3. Part B rows point to the sections of doc 03a as drafted on the study date; if doc 03a is renumbered, or gives a different version, doc 03a prevails.

### 2.1 Part A: Chile and Latin America

| Framework | Geography | Status / version | M/V | Direct | Body | Attr. | Ev. | Where |
|---|---|---|---|---|---|---|---|---|
| LGSE (DFL 4/20.018) with Leyes 20.257, 20.698, 20.571, 21.118, 21.505 | Chile | In force; mirror version of 2026-07-31 | M | No | State bodies | Compliance only | Mi | §3.5 |
| ERNC quota (LGSE Arts. 150 bis, 150 ter) | SEN | In force; 20% reached in 2025 | M for withdrawing companies | No | CEN keeps the registry | Yes, compliance | Mi | §3.6 |
| Coordinador Eléctrico Nacional (CEN) | SEN | Statutory body, Ley 20.936 | n/a | No | Is the authorised body | Keeps two registries | Mi, S | §3.2 |
| Comisión Nacional de Energía (CNE) | Chile | Statutory body | n/a | No | Sets technical norms | No | Mi, S, Me | §3.3 |
| Superintendencia de Electricidad y Combustibles (SEC) | Chile | Statutory body, Ley 18.410 | n/a | Indirectly | Authorises installers, laboratories, certification bodies | No | S | §3.4 |
| Transfer metering (SMTE annex, NTSyCS); CEN public data | SEN | 2019 annex; NTSyCS text of 2026 | M for coordinados | No | SEC-authorised laboratory reported | No | S, 3P | §3.7 |
| PMGD regime (DS 88/2019 as amended; NTCO PMGD 2026) | Chile | In force | M for PMGD | No | SEC installer; CEN | No | S, 3P | §3.8 |
| Net billing (LGSE Arts. 149 bis to quinquies; DS 57/2019) | Chile | In force; 300 kW limit | M once a user opts in | No; binds a site that injects | SEC-authorised installer; distributor | Injection certificate, quota only | Mi, S | §3.9 |
| RENOVA | SEN | Operating since April 2021 | V | No | CEN is sole operator | Yes, Chilean voluntary market | S | §3.10 |
| Bill Boletín 14755-08 | Chile | In the Senate; status TO VERIFY | Not law | No | n/a | Would give CEN traceability a statutory basis | S | §3.10 |
| I-REC(E) in Chile | Chile | Operating; Code v1.13; country report v2.0 of March 2026 | V | No; QWATT holds no I-TRACK role | Yes: Issuer, Registry Operator, independent validation of each production period | Yes | S | §3.11 |
| Latin American issuers and national systems | Region | Varies | Varies | No | Yes, per scheme | Yes, per scheme | S | §3.12 |
| Attribute ownership; PPAs | Chile | No statute found | n/a | Design constraint | Legal counsel | n/a | S | §3.13, §3.14 |
| Meter control and calibration (SEC, INN, Red Nacional de Metrología) | Chile | In force; SEC protocol status TO VERIFY | M for billing meters; not established for an evidence-only meter | No; binds the meters used | Yes | No | S | §3.15 |
| Ley 19.628; Ley 21.719 as amended by Ley 21.855 | Chile | 19.628 in force; 21.719 reported to start 15 October 2027 | M | Yes, once a site relates to an identifiable person | None; an Agency will supervise | No | Mi, F, S | §3.16 |
| HuellaChile | Chile | Operating | V | No | Recognised verification entities | No | S | §3.17 |
| RETC; Ley 21.455 | Chile | In force; one regulation issued, others pending | M for obliged facilities | No | SMA for verifiers | Carbon certificates only | S | §3.17 |
| Green tax and offsets (Ley 20.780 art. 8; DS 4/2023) | Chile | In force; DS 4/2023 under review | M for taxed sources | No | SMA-authorised auditor | Offsets only | S | §3.17 |
| CMF NCG 461, 519, 572 | Chile, supervised issuers | In force; NIIF S1 and S2 from year 2027 | M for covered issuers | No | None mandated | No | F | §3.17 |
| Official emission factors (Res. Ex. 61/2026) | Chile | Published 29 September 2026 | Binds the Ministry's method | No | Ministry publishes | No | S | §3.18; doc 07 |
| Ley 19.799 (electronic documents, time-stamps) [R7:T11] | Chile | In force | n/a | TO VERIFY | Accredited time-stamp provider | No | S, Mi | doc 03a §10.2; doc 09 |

### 2.2 Part B: international frameworks and metering standards

Every row is snippet-level, TO VERIFY, unless the Ev. column says otherwise. Versions are as the research and its fact-check reported them.

| Framework | Geography | Status / version | M/V | Direct | Body | Attr. | Ev. | Where in doc 03a |
|---|---|---|---|---|---|---|---|---|
| I-TRACK International Attribute Tracking Standard | International | v1.1; date TO VERIFY [R3:S2] | V | No | Yes: Board-accredited roles | Through Product Codes | S | §2.1 |
| I-REC Code for Electricity (I-REC(E) Product Code) | Approved countries | v1.13, 12 June 2025 [R3:S17] | V | No | Yes: Issuer; Production Auditor | Yes | S | §2.2 |
| EU Guarantees of Origin (Directive (EU) 2018/2001 Art. 19, amended by (EU) 2023/2413) | EU | In force; transposition incomplete [R3:S30] | M for Member States | No | Yes: designated issuing bodies | Yes | S | §2.3 |
| EN 16325:2025 | Europe | Published 2025 [R3:S39] | Binding through Art. 19 | No | Issuing bodies | No | S | §2.3 |
| Association of Issuing Bodies; EECS Rules | Europe | Release 8; version TO VERIFY [R3:S42] | Binding on members | No | Yes: member issuing bodies | Yes | S | §2.4 |
| United States RECs (state law) | United States | 27 states and DC with mandatory standards [R3:S49] | M under state standards | No | State-named tracking system | Yes | S | §2.5 |
| US tracking systems (M-RETS, now CleanCounts; PJM-GATS; NEPOOL-GIS; NAR; WREGIS; ERCOT) | US regions | Per registry [R3:S51] | Contractual | No | Registry issues | Yes | S; F for M-RETS | §2.5 |
| Green-e (Center for Resource Solutions) | US, Canada, Chile, others | v4.6; Chile v1.0 of 2019 [R3:S64] [R3:S65] | V | No | CRS certifies products | No | S | §2.5 |
| FTC Green Guides (16 CFR 260) | United States | 2012 text; review open [R3:S67] | Guidance | Only for US claims | No | No | S | §2.5 |
| GHG Protocol Corporate Standard | International | Revised edition, 2004; revision in progress [R4:S18] | V | No | No | No | S | §3.1 |
| GHG Protocol Scope 2 Guidance | International | 2015; revision undecided [R4:S01] | V | No | No | No | S, Me | §3.2 |
| ISO 14064-1:2018 (guidance ISO/TS 14064-4:2025 reported) | International | Under revision [R4:S32] | V | No | No | No | S, Me | §4 |
| ISO 14064-2:2019 | International | To be revised [R4:S33] | V | No | No | No | S, Me | §4 |
| ISO 14064-3:2019 (companion ISO 14064-5:2026 reported [R4:S34]) | International | Confirmed 2024 [R4:S35] | V | No; binds the verifier | Usually an accredited verifier | No | S, Me | §4 |
| ISO 14065:2020 | International | Current [R4:S37] | V | No | Yes, in effect | No | S | §4 |
| ISO/IEC 17029:2019 | International | Current [R4:S38] | V | No | It is the accreditation criterion | No | S | §4 |
| ISO 14067:2018 | International | Under revision [R4:S39] | V | No | No | No | S, Me | §4 |
| ISO 50001:2018 with Amd 1:2024 | International | Current [R4:S41] | V | No | Only for certification | No | S, Me | §4 |
| ISO 14068:2026 | International | Replaces ISO 14068-1:2023 [R4:S42]; ISO/DIS 14060 on net zero is a draft [R4:S44] | V | No | No | No | S | §4 |
| EnergyTag Granular Certificate Scheme Standard V2; Matching Standard V1 | International | Launched March 2024, official dates TO VERIFY; three accredited issuers reported [R4:S48] [R4:S51] | V | No | Yes, to use the EnergyTag label; not for hourly certificates as such | Only through an issuing body: issued by the body that issues the underlying certificate, or resting on cancelled underlying certificates, depending on the configuration | S | §5 |
| Buyer criteria: RE100, CDP, SBTi Corporate Net-Zero Standard V2.0; 24/7 Carbon-Free Coalition criteria (not re-checked) | International | 2025 and 2026 texts [R4:S65] [R4:S71] [R4:S72] [R4:S75] | V | No | No | No | S | §6 |
| Avoided-emissions guidance (WRI 2019, WBCSD v2.0, IEC 63372:2026) | International | [R4:S23] [R4:S62] [R4:S47] | V | Only if QWATT publishes such a figure | No | No | S, Me | §7 |
| Carbon-credit integrity bodies (ICVCM, VCMI) | International | Context only [R4:S63] [R4:S64] | V | No | Crediting programmes | Credits, via programmes | S, Me | §7 |
| IEC 62052-11; IEC 62053-21, -22, -23, -24, -41 | International | 2020 editions; -41 of 2021 [R5:S02] [R5:S05] | V; binding where cited | No; binds meters | Type-test laboratory | No | S, Me | §8.1 |
| ANSI C12.1, C12.20, C12.32 | United States | C12.20 merged into C12.1; a 2026 edition of C12.1 is listed, date TO VERIFY [R5:S12] | V | No | No | No | S | §8.2 |
| EU MID 2014/32/EU; EN 50470-3, -4; Directive (EU) 2026/706 | EU and EEA | In force; 2026 amendment unread [R5:S15] [R5:S16] | M in the EU | No | Notified bodies | No | S | §8.3 |
| OIML R 46 | International | 2012 [R5:S20] | V | No | Issuing authorities | No | S | §8.4 |
| IEC 61869 (instrument transformers) | International | 61869-1:2023; 61869-2:2012 [R5:S09] [R5:S10] | V; binding where cited | No | No | No | S, Me | §8.5 |
| IEC 61724-1:2021; ISO 9060:2018 | International | Current [R5:S24] [R5:S26] | V | No | No | No | S, Me | §8.6 |
| IEC 62056 DLMS/COSEM | International | IEC 62056-5-3:2023 [R5:S30] | V | No | Vendor conformance scheme | No | S | §8.7 |
| Modbus RTU and TCP; Modbus/TCP Security | International | Base protocol unauthenticated; Security v3.6 of 2021 [R5:S32] | V | Yes, as adapter implementer | No | No | S | §8.8 |
| SunSpec Modbus | International | Public models read [R5:F2] | V | Only if a SunSpec map is added | Vendor certification | No | F, S | §8.9 |
| IEC 61850; IEC 60870-5-104; IEC 62351; OPC UA | International | [R5:S37] [R5:S38] [R5:S39] | V | No at pilot scale | No | No | S | §8.10 |
| IEC 62443 | International | 62443-4-2:2019 [R5:S41] | V | Design reference | Only for certification | No | S | §8.11 |
| NIST SP 800-82; NIST IR 8259A; NIST IR 8498; IEEE 1547.3-2023 | United States | SP 800-82 Rev. 3 [R5:S43] | V | Design guidance | No | No | S | §8.11 |
| ISO/IEC 17025:2017; ILAC arrangement | International | Current; the ILAC arrangement is reported to have passed to a successor body on 1 January 2026 [R5:S48] [R5:S51] | V; required by regulators and contracts | No; it defines the calibration evidence that tier T3 asks for | Yes: accredited laboratory | No | S | §8.12 |
| Time-synchronisation requirements | Per regime | [R5:F1] [R5:S64] | M inside each regime | No | No | No | F, S | §8.13 |
| German Eichrecht; OCMF | Germany | OCMF v1.4.1 read [R5:F1] | M in Germany | No | Conformity assessment | No | F, S | §9.1 |
| BSI Smart Meter Gateway (TR-03109) | Germany | TR-03109-1 v2.0 reported [R5:S62] | M in Germany | No | Yes | No | S | §9.2 |
| IETF draft-chursin-rats-energy-attestation-01 | None | Individual draft [R5:S63] | n/a | No | No | No | S | §9.3 |
| RFC 3161 Time-Stamp Protocol | International | IETF Proposed Standard, 2001, updated by RFC 5816 [R7:T7] | V | No | Depends on the status of the time-stamping authority | No | S, Me | §10.1 |

Reading across both tables (inference): in every scheme that creates a recognised attribute, the attribute comes from a designated or accredited issuer or registry. No row gives that function to a technology platform. No Part A framework reviewed requires a licence or authorisation for a provider that only records generation evidence and creates no attribute; no search was made for such a rule, so this is a reading of the frameworks reviewed and not a finding of absence (TO VERIFY, Chilean counsel).

## 3. Part A: what the research found

Each block uses the study's nine fixed fields under short labels: **Purpose**; **Geography**; **Status** (current status and version); **Mandatory?**; **Direct?** (applies to QWATT directly?); **Body?** (requires an accredited or authorised organization?); **Attributes?** (creates market-recognized environmental attributes?); **Implement** (technical requirements QWATT should implement, always a proposal); **Enacted / proposed**.

### 3.1 Chilean electricity market structure (context, not a framework)

**Evidence.** LGSE articles are mirror text [R1:F6]. Figures are (snippet-level, TO VERIFY).

| Segment | Rule | Consequence for evidence |
|---|---|---|
| Spot market of the Sistema Eléctrico Nacional (SEN) | Transfers between companies are valued at the marginal cost calculated by the Coordinador (Art. 149) | Plants in the transfer balance are metered under the Coordinador's rules (§3.7) |
| Small-scale generation | Units with surplus power up to 9,000 kW have a stabilised-price option and a right to connect to distribution (Art. 149). On distribution networks, outside net billing, they are PMGD and coordinados (Art. 72-2). PMG is the transmission-connected class (from memory, consistent with search summaries; TO VERIFY in DS 88 art. 2) [R1:M1] | PMGD have reporting and metering duties (§3.8) |
| Customers | Supply up to 5,000 kW is price-regulated; users above 500 kW may choose free pricing (Art. 147). The threshold is reported lowered to 300 kW from February 2025, by resolution and not in the statute: Resolución Exenta N° 58 of the Ministerio de Energía, Diario Oficial 9 December 2024 [R1:S34], amended in February 2025 (fact-check evidence, no register ID) | Free customers are RENOVA's users (§3.10) |
| Distribution | "El empalme y el medidor son parte de la red de distribución y, por tanto, de propiedad y responsabilidad de la concesionaria" (Art. 139 bis) | The billing meter is the distributor's; a QWATT sensor is a sub-meter (inference) |
| System categories | "Sistema Eléctrico Nacional, sistemas medianos, sistemas aislados para pequeños consumidores y sistemas para procesos productivos" (BCN summary of Ley 21.804, fetched) [R1:F3] | Values for a `system` field |

Reported scale: 39,199 MW installed, 53.1% ERNC [R1:S20]; PMGD 3,688 MW at the end of 2025 [R1:S14]; net billing 466.7 MW in 39,636 installations (press of 9 April 2026 citing SEC data) [R1:S9], and 502.9 MW at 31 May 2026 (fact-check evidence, no register ID).

Who measures differs by segment (inference): for generators and medium-voltage PMGD, a meter that the coordinado installs under the transfer-metering rules and whose measures the Coordinador receives (§3.7, §3.8); for net billing, the distributor's bidirectional meter, which registers injection and withdrawal at the connection; for gross generation behind the customer's meter, no regulated meter. Metering of low-voltage PMGD was not established.

### 3.2 Coordinador Eléctrico Nacional (CEN)

**Evidence.** Statute text is mirror [R1:F6]; the rest is (snippet-level, TO VERIFY).

- **Purpose.** Coordinates the SEN and determines economic transfers (Art. 72-3). Keeps public information systems and answers for their "completitud, calidad, exactitud y oportunidad" (Art. 72-8). May audit coordinados' information and request "la certificación de la información proporcionada o de sus procesos" (Art. 72-2).
- **Geography.** SEN. **Status.** Created by Ley 20.936 [R1:F16]; an "organismo técnico e independiente" that "no forma parte de la Administración del Estado" (Art. 212-1).
- **Mandatory?** Coordination binds coordinados. **Direct?** No; a PMGD using QWATT would be a coordinado.
- **Body?** It is the statutory body. Whether it has procedures for the Art. 72-2 certification, and who may certify, is TO VERIFY (CEN).
- **Attributes?** It keeps the ERNC registry (§3.6) and operates RENOVA (§3.10).
- **Implement.** Proposed: store CEN plant and measurement-point identifiers; reconcile against CEN data where access terms allow; never present a QWATT record as CEN data.
- **Enacted / proposed.** Enacted. Bill 14755-08 would add a traceability duty (§3.10).

### 3.3 Comisión Nacional de Energía (CNE)

**Evidence.** Statute text is mirror [R1:F6]; the rest is (snippet-level, TO VERIFY).

- **Purpose.** Sets technical norms by resolución exenta (Art. 72-19); may determine further ERNC technologies (Art. 225 aa); publishes the monthly ERNC report and the Energía Abierta portal.
- **Geography.** Chile. **Status.** Founded by DL 2.224 of 1978 (from memory in the research; the fact-check read it on a mirror; TO VERIFY at BCN) [R1:M2]. Its November 2026 report gives a September 2026 ERNC obligation of 1,188 GWh against 3,369 GWh recognised, 283.5% [R1:S1].
- **Mandatory?** Its norms bind the sector. **Direct?** No. **Body?** It is the norm-setter. **Attributes?** No.
- **Implement.** Proposed: keep the norms of §3.7 to §3.9 as versioned configuration, and name the issuer of every resolution: two resolutions numbered Resolución Exenta 45 of 2026 exist, CNE's on the NTSyCS [R1:S17] and the Ministerio de Energía's on the Ruta Energética 2026–2030 [R1:S10].
- **Enacted / proposed.** Enacted norms are in section 4. A January 2026 CNE procedure to modify the distribution quality norm is reported (fact-check evidence, no register ID).

### 3.4 Superintendencia de Electricidad y Combustibles (SEC)

**Evidence.** (snippet-level, TO VERIFY) unless marked.

- **Purpose.** Supervises electricity and fuels: product certification; authorisation of certification bodies, laboratories and inspection bodies [R1:S31]; installation declarations such as form TE4 [R1:S7]; net-billing disputes (Art. 149 bis, mirror) [R1:F6].
- **Geography.** Chile. **Status.** Ley 18.410 of 1985; latest version 2025-09-29 in the mirror index [R1:S29] [R1:F9]. **Mandatory?** Yes.
- **Direct?** Indirectly. The pilot page says that every fixed electrical installation is carried out and declared by an SEC-authorised installer under form TE4 (`QWATT:piloto.html:309`). The research supports that sentence at snippet level only, for the commissioning of generating installations [R1:S7]; the rule for an installation that does not inject was not researched (VA-07). The page also names installer classes A or B (`QWATT:piloto.html:320`) and puts form TE4 in the first week of its schedule (`QWATT:piloto.html:339`); the class required was not established, and one unopened lead points to an advanced class (VA-07). Whether a meter used for evidence only needs SEC product certification is TO VERIFY (SEC).
- **Body?** SEC authorises the bodies; QWATT holds no SEC authorisation. **Attributes?** No.
- **Implement.** Proposed: record the TE4 reference, the installer's identity and licence class and each meter's approval-certificate identifier as attachments, never as a yes/no flag.
- **Enacted / proposed.** Enacted. Pending: the 2026 meter proceedings (§3.15) and bill boletín 17850 on remote meters (fact-check evidence, no register ID).

### 3.5 Ley General de Servicios Eléctricos (LGSE) and the renewable legislation

**Evidence.** Mirror text and the mirror's version index [R1:F6] [R1:F9], except rows marked otherwise.

- **Purpose.** DFL 4/20.018 is the sector statute: coordination, pricing, small-scale generation, net billing and the ERNC quota.
- **Geography.** Chile; many provisions apply to the SEN only. **Status.** In force; 48 versions in the index, the latest dated 2026-07-31.
- **Mandatory?** Yes. **Direct?** No; it binds electricity companies, customers and the Coordinador. **Body?** Not applicable.
- **Attributes?** Only the two compliance instruments of §3.6 and §3.9. The words "certificad" and "atribut" do not occur in BCN's summaries of Leyes 21.667, 21.721 and 21.804 (fetched).
- **Implement.** Proposed: a `technology` vocabulary based on Art. 225 aa), under which hydro below 20,000 kW is ERNC; `regime` and `system` fields (§3.1). Eligibility for the quota is wider than that definition and depends on dates (§3.6), so the record must hold source, capacity and interconnection date and must not reduce them to one ERNC flag.
- **Enacted / proposed.** Laws found:

| Law | Published | Relevance and source |
|---|---|---|
| Ley 20.257 | 1 April 2008 | ERNC quota [R1:F10] |
| Ley 20.571 | 22 March 2012 | Net billing [R1:F12] |
| Ley 20.698 | 22 October 2013 | Quota raised to 20%; Art. 150 ter [R1:F11] |
| Ley 20.936 | 20 July 2016 | Created the Coordinador [R1:F16] |
| Ley 21.118 | 17 November 2018 | Net billing, 300 kW limit [R1:F13] |
| Ley 21.505 | 21 November 2022 | Storage, including in net billing [R1:F14] |
| Ley 21.667 | 30 April 2024 | Tariff stabilisation (fetched) [R1:F4] |
| Ley 21.721 | 27 December 2024 | Transmission (fetched) [R1:F2] |
| Ley 21.806 | 5 February 2026 | Listed with a blank title on the date of an LGSE version; a law-firm note reports a new customer-service duty for distributors. Law number and content TO VERIFY (BCN) [R1:F9] |
| Ley 21.804 | 13 February 2026 | Sistemas medianos (fetched) [R1:F3] |
| Ley 21.833 | 31 July 2026 | Tariff protection; nothing on meters or certificates seen (snippet-level, TO VERIFY) [R1:S35] |
| Ley 21.850 | 17 October 2026 | Content not examined; may touch the green tax (snippet-level, TO VERIFY) [R2:S41] |

### 3.6 ERNC quota, its registry and its certificates

**Evidence.** Mirror text of Arts. 150 bis and 150 ter and of the transitional articles [R1:F6] [R1:F10] [R1:F11].

- **Purpose.** Each company that withdraws energy from the SEN for sale "deberá acreditar ante el Coordinador" that ERNC sources injected energy equal to a share of its withdrawals.
- **Geography.** SEN. **Status.** 20% for contracts signed after 1 July 2013, reached in 2025; earlier contracts (after 31 August 2007) end at 10% in 2024. Only ERNC plant interconnected, or capacity added, after 1 January 2007 counts; hydro up to 40,000 kW counts with a reduction factor. The obligation "regirá por 25 años a contar del 1 de enero del año 2010", that is, to 31 December 2034 (inference).
- **Mandatory?** Yes, for withdrawing companies. **Direct?** No.
- **Body?** The Coordinador only. It keeps "un registro público único de las obligaciones, inyecciones y traspasos" and a public register of "las transferencias y valores de los certificados de energías renovables no convencionales emitidos".
- **Attributes?** Yes: a statutory compliance attribute. A company in surplus "podrá convenir el traspaso de sus excedentes a otra empresa eléctrica"; Art. 150 ter refers to "certificados de energías renovables no convencionales emitidos por el Coordinador". A company that has not accredited compliance by 1 March of the following year pays 0,4 UTM per MWh of shortfall, and 0,6 UTM on a repeat shortfall within three years. With recognised injections reported at 283.5% of the obligation for September 2026 (§3.3), the attribute has little scarcity (inference). Recognition in the Coordinador's ERNC balance follows from injection by eligible plant, so the same MWh can sit in that balance and also be traced in RENOVA or carry an I-REC(E); how the voluntary schemes treat that overlap is reported below and is not settled by statute (inference).
- **Implement.** Proposed: no technical requirement. QWATT records must not use the statutory terms (ERNC certificate, accreditation or surplus). The double-claim declaration (§5.2) must ask whether the same energy is counted in the Coordinador's ERNC balance.
- **Enacted / proposed.** Enacted; an increase is proposed in bill 14755-08. The I-TRACK country report is reported to keep these compliance attributes apart from voluntary claims [R2:S44] (snippet-level, TO VERIFY).

### 3.7 Renewable generation reporting and public data: the Coordinador's measurement system

**Evidence.** (snippet-level, TO VERIFY). API behaviour comes from third-party repositories that were fetched; none is Coordinador documentation.

- **Purpose.** Metering for the settlement of energy transfers, and public operating data.
- **Geography.** SEN. **Status.** CNE technical annex on Sistemas de Medidas para Transferencias Económicas, listed as its 2019 version [R1:S15] [R5:S64]; CEN technical document of November 2021 [R1:S16]. Measures arrive through the Plataforma de Recepción de Medidas de Transferencias Económicas (PRMTE) [R1:S18]. The NTSyCS was consolidated by Resolución Exenta CNE 45, published 3 February 2026 [R1:S17]; whether it changed the annex is not established.
  - Reported requirements: static meters of class 0,2 % under IEC 62053-22 and IEC 62052-11 (the annex's wording; IEC 62053-22 itself is reported to designate classes 0,1 S, 0,2 S and 0,5 S); 15-minute integration; memory for at least 12 channels and 40 days; an Ethernet port for remote reading; synchronisation with the official time; where a current transformer has several cores, connection to a core of class 0,2 % (seen by one fact-check only).
  - Found in no source: any other instrument-transformer requirement, the means and tolerance of time synchronisation, and read-only remote access.
  - Reading (inference): the class is the meter's own. The error of an installed measurement also depends on the instrument transformers and the wiring, for which one requirement only was seen. A QWATT record must therefore state the class of each element separately and must not describe a whole measurement chain by the meter's class.
  - Public data: an API guide v2.0 and a measures portal, neither opened [R1:S19] [R1:S39]. A third-party catalogue checked on 2026-12-27 reports a user key, hourly generation per plant and 15-minute energy for 6,945 measurement points; it quotes the manual's default of 60 requests per hour and saw one request every 8 seconds accepted [R1:F18] [R1:F19]. A parser and its pull request report local-time series, a delay of about 3 hours (about 6 days for small plants), a rate limit that is not publicly documented and an endpoint that went empty in May 2026 [R6:F5] [R6:F8].
- **Mandatory?** For coordinados. **Direct?** No. **Attributes?** No.
- **Body?** Who may verify settlement meters is TO VERIFY (CNE; CEN).
- **Implement.** Proposed: deterministic 15-minute and hourly roll-ups of the 5-minute record (`QWATT:README.md:36`); the Coordinador's measures as the reference for any coordinado (tier T4, doc 06); an adapter that tolerates late data, endpoint changes and local-time series and stores the API terms in force with each download. Each external series must carry its own time base: the sources seen use three (official time for settlement meters, a clock fixed at UTC-3 for the PMGD meters of §3.8, local time in the public API). The offsets seen are whole hours (UTC-3 for those meters; −03 and −04 for `America/Santiago` in the tz database that doc 06a used), so 15-minute and hourly intervals aligned in UTC map one to one; day, month and billing-period totals do not, and must be computed on the calendar of the source they are compared with (DQ-006 and DQ-007, doc 06a). The decree that fixes official time was not researched (VA-26). The adapter is `Requires external integration`: licence, key eligibility for non-coordinados and redistribution rights are TO VERIFY (CEN, in writing).
- **Enacted / proposed.** The norms are enacted. API terms are operator practice, not a norm.

### 3.8 PMGD regime and metering norms

**Evidence.** (snippet-level, TO VERIFY). Article-level values come from one third-party blog source that was fetched [R1:F20].

- **Purpose.** Connection, operation, reporting and pricing of small-scale generation on distribution networks.
- **Geography.** Chile. **Status.** DS 88 of 2019 of the Ministerio de Energía, published 8 October 2020, amended by DS 27 of 2022 (fact-check evidence, no register ID) and DS 1 of 2026 (published 13 June 2026) [R1:S11]. DS 1/2026 is reported to rename the regulation to cover small-scale storage systems, to change the stabilised-price regime (final wording not checked) and, in Art. 102, to let the Coordinador limit PMGD injections pro rata in contingencies or congestion. A plant so limited generates less than its resource allows, so a plausibility check based on irradiance must not treat a curtailed interval as a fault (inference; DQ-014, doc 06a).
  - Technical norm: the Norma Técnica de Conexión y Operación de PMGD en instalaciones de media tensión, consolidated text published 19 February 2026 (Resolución Exenta CNE 69; number and date TO VERIFY), replacing the 2024 text [R1:S12]. The third-party source says it applies to medium-voltage PMGD and that low-voltage PMGD follow the low-voltage norm and this norm without its chapter 7, so the metering articles below are not shown to apply to low-voltage sites.
  - Values from that source alone: measures sent to the PRMTE (Art. 7-15); for plants up to 1.5 MW, 15-minute integration, four channels kept for 40 days, a meter clock at UTC-3 all year within three minutes, and 97% availability over twelve months (Art. 7-16). In the 2024 text the regime for plants up to 1.5 MW was an option under other article numbers (snippet-level).
  - Reporting: a monthly operation report by day 25 to the Coordinador and the distributor, unless the plant is of non-significant impact (DS 88 art. 99), and an annual inspection by an SEC class A installer. CEN's Anexo N°1 on PMGD interconnection (14 February 2024) asks for a factory certificate and an accuracy certificate from an SEC-authorised laboratory [R1:S13].
- **Mandatory?** Yes, for PMGD. **Direct?** No.
- **Body?** SEC-authorised installers and laboratories; the Coordinador and the distributor receive the data.
- **Attributes?** No. PMGD plants appear as I-REC(E) devices [R2:S65].
- **Implement.** Proposed: a field for each meter's clock convention; an availability metric per measurement point; attachments for the monthly reports. The Art. 7-16 values may serve as benchmarks only after they are read in the norm.
- **Enacted / proposed.** Enacted. Open: the Art. 10-5 transitional regime (CNE resolution of 14 August 2026 reported; fact-check evidence, no register ID).

### 3.9 Net billing, distributed generation and self-consumption

**Evidence.** LGSE text is mirror [R1:F6]; regulations are (snippet-level, TO VERIFY).

- **Purpose.** Regulated end users may generate for their own use from ERNC, storage or efficient cogeneration, up to 300 kW per property, and inject surpluses, which are valued at the distributor's regulated energy price and discounted from the bill (Arts. 149 bis to quinquies) [R1:F5].
- **Geography.** Distribution networks nationwide. **Status.** Leyes 20.571, 21.118 and 21.505 (§3.5). DS 57/2019, Diario Oficial 24 September 2020, in force 6 November 2020 according to the Ministry [R1:S5]. CNE's low-voltage connection norm of 2019 [R1:S6]. Resolución Exenta 29.787 of 30 December 2024, published 20 February 2025, on technical instructions, reported as SEC's although one listing names the Ministerio de Energía as issuer [R1:S8].
- **Mandatory?** Opting in is voluntary; the rules then bind user and distributor.
- **Direct?** No. The pilot's phase 1 is planned without injection to the grid (`QWATT:piloto.html:310`); which SEC declaration and rules apply to that configuration was not researched: TO VERIFY (SEC; the installer). The planned site is a dwelling with a 5 kW hybrid inverter that has an AC charger, and 9.6 kWh of batteries (`QWATT:piloto.html:219`, `QWATT:piloto.html:227-228`). Two consequences follow (inference). The battery can be charged from the grid, so energy leaving the inverter's AC side is not solar generation as such. Storage separation therefore applies from the first day of the pilot, not only when a site injects.
- **Body?** Commissioning is declared to SEC on form TE4 by an authorised installer [R1:S7]; the installer class is TO VERIFY. The norm is reported to require a bidirectional meter with certificates from a certification body; the fact-check did not reproduce the certificate wording [R5:S69].
- **Attributes?** Yes, narrowly. Under Art. 149 quáter the distributor sends the customer, yearly and on request, "un certificado que dé cuenta de las inyecciones", copied to the Coordinador. It "constituirá título suficiente para acreditar inyecciones" for the ERNC quota and may be transferred "directamente, a través de la distribuidora o por otro tercero". It covers injections, not self-consumed generation: no statutory instrument was found for the self-consumed part, which is gross generation less injection where there is no storage. Its practical use is TO VERIFY (distributors; CEN).
- **Implement.** Proposed: treat gross generation (`GEN_AC`) and net injection (`POC_EXPORT`, the bill) as different quantities.
  - Without storage, injection must not exceed gross generation in any interval for which both are known, nor over a billing period, within the stated tolerance of the two meters. The billing period runs between the distributor's reading dates in local time, so the QWATT total must be cut on those dates.
  - With storage, that bound fails: a battery charged in one period can inject in the next, and a battery charged from the grid can inject energy that was never generated on site. The balance then has more terms (export = generation + battery discharge − battery charge − load + grid import). It must be checked interval by interval on the separate channels below; a bound on period totals no longer tests anything, and the solar share of what the battery discharges has to be attributed by a stated rule (doc 06 §3.5).
  - Users may inject energy "que de esta forma generen o almacenen", so an injection alone does not show renewable origin: generation must be measured before it mixes with stored or grid energy, with battery charge, battery discharge, grid import and export on separate channels (DQ-024 and DQ-025, doc 06a). In a hybrid inverter that point is the photovoltaic input on the DC side; a meter on the AC output cannot isolate it. Doc 06 §3.5 owns that case, including the open question whether a recognised scheme accepts a DC-side quantity.
  - Attach the TE4 reference, the bills and any injection certificate.
- **Enacted / proposed.** Enacted. Proposed: a 500 kW limit in bill 14755-08; a 1 GW target for 2030, seen in press about the Ruta Energética only [R1:S10]. Whether DS 57 or the 2019 norm is being modified is TO VERIFY (Ministerio de Energía; CNE).

### 3.10 RENOVA, Res. Ex. 61/2026 and the pending traceability bill

**Evidence.** (snippet-level, TO VERIFY) throughout. No pass read the RENOVA user guide or its terms of use.

- **Purpose.** RENOVA is the Coordinador's registry for the voluntary market in renewable attributes of electricity injected into the SEN. It traces renewable generation to customers under declared supply contracts and gives the customer a certificate [R2:S1] [R2:S2].
- **Geography.** SEN; reported not to include sistemas medianos [R2:S44].
- **Status.** Launched in April 2021 after a trial [R2:S6] [R2:S7]; operating, per a CEN presentation of 4 March 2026 [R2:S5]. User guide B43-DIN-GUA10 of 18 May 2023 and terms of use [R2:S2] [R2:S3]. A trade-press page reports 23,033 GWh traced in 2025, 83.4% for mining [R2:S8].
- **Mandatory?** Voluntary. That it costs users nothing is a 2021 press statement [R2:S7].
- **Direct?** No. Its users are generators injecting into the SEN and free customers with a renewable supply contract. No API, third-party submission channel, verifier role, PMGD rule or net-billing rule was found: negative results, TO VERIFY (CEN). The only relation to certifiers found is 2021 press coverage saying that certifying companies can use RENOVA as an information source for their seals. Generation that is not injected into the SEN has no place in the reported model, which creates attributes from hourly injections (inference).
- **Body?** The Coordinador is the sole operator.
- **Attributes?** Yes, in Chile's voluntary market. Reported model, TO VERIFY in the user guide: 1 MWh attributes, renewable or non-renewable, in wallet-style accounts, created from hourly injections, with contracts accredited annually [R2:S2] [R2:S4]. The terms are reported to place ownership with the generator or its contract counterparty and to leave disputes to the parties [R2:S3]. It is described as blockchain-based; no protocol or vendor is named. Recognition reported: HuellaChile [R2:S32]; a procurement criterion of the Ministerio del Medio Ambiente [R2:S13]; Green-e's Chile standard, which lists RENOVA and the I-REC Registry as approved tracking systems and excludes generation counted toward ERNC requirements [R2:S71] [R3:S65]. No I-TRACK, RE100 or CDP position on RENOVA was found.
- **Implement.** Proposed: a per-site field for RENOVA registration (yes, no, unknown) with its evidence; a `manual` registry adapter (doc 12, ADR-018); no reuse of RENOVA's terms for QWATT records.
- **Enacted / proposed.**
  - No statute names RENOVA (inference from §3.5).
  - Enacted: Resolución Exenta 61 of the Ministerio de Energía, signed 17 September 2026, Diario Oficial No. 44.561 of 29 September 2026, CVE 2875848 [R2:S17] [R6:S2] [R8:S37]. It is the first official norm found that refers to RENOVA. It sets the method for emission factors (§3.18) and is reported to describe RENOVA as the Coordinador's system in which renewable attributes and certificates are created, transferred and validated, and to exclude RENOVA-traced generation from the residual factor [R2:S16]. It is not a RENOVA rule. A different Resolución Exenta 61, of 2025, concerns the electricity subsidy.
  - Proposed: bill Boletín 14755-08. The 2021 message proposed 40% ERNC by 2030; the text approved by the Chamber on 3 April 2023 sets 60% by 2030 plus 40% in each intraday time block, would oblige the Coordinador to keep traceability systems and is reported to raise the net-billing limit to 500 kW. It is in the Senate; its status on 2026-12-30 is TO VERIFY (senado.cl) [R2:S22] [R2:S23] [R1:S3] [R8:S42].
  - Related: a hydrogen-certification role for RENOVA [R2:S9] [R2:S18]; Pulse, a Transelec traceability service of 2021, status TO VERIFY [R2:S72].

### 3.11 I-TRACK Foundation and I-REC(E) arrangements in Chile

**Evidence.** (snippet-level, TO VERIFY) throughout; the sites of I-TRACK, Xpansiv and SCX were not opened. Doc 03a describes the Standard and the Code; this block covers Chile.

- **Purpose.** I-REC(E) is the electricity certificate of the I-TRACK Foundation's standard: 1 MWh, issued by an accredited Issuer into a central registry, transferred and redeemed for a named beneficiary.
- **Geography.** Chile; country assessment report v2.0 of March 2026 [R2:S44] [R8:S10].
- **Status.** The I-TRACK Foundation is the name used since December 2023 by the former I-REC Standard foundation [R2:S49]. Standard v1.1 [R2:S50]; I-REC Code for Electricity v1.13 of 12 June 2025 [R2:S51].
  - Issuer: SCX Santiago Climate Exchange; its site says since 2018 [R2:S47] [R2:S63].
  - Registry: Evident, the accredited Registry Operator, under the Xpansiv brand since an acquisition announced in November 2025 [R2:S57] [R8:S20].
  - Cero Trade, a Chilean platform, is reported accredited as an I-TRACK Platform Operator from 31 July 2025, on one article [R2:S59].
  - No native hourly I-REC(E) issuance was found (negative result, TO VERIFY).
- **Mandatory?** Voluntary; the country report is reported to find no regulation limiting issuance.
- **Direct?** No. QWATT holds no I-TRACK role and has applied for none. Roles reported as open to a technology firm:
  - service provider to a Registrant, which needs no I-TRACK status and gives none;
  - I-TRACK Platform Operator (an accredited role QWATT does not hold), needed to offer a platform to other registry users. It sits downstream of issuance: the functions reported for one accredited platform are import, trading, custody and redemption. The fee is reported at EUR 15,000 in the first year and EUR 5,000 a year after (reproduced in search text only, not read at the source, TO VERIFY). API use by a registry user for its own account is reported as available without it. Accreditation is described as confirmation of compliance with the Standard, not as an endorsement of quality. Xpansiv, the group that owns the Registry Operator, is itself reported among the Platform Operators [R8:S01] [R8:S02] [R8:S04];
  - Labelling Authority with a Verification Label approved by the Foundation's Board (an approval, not an accreditation), which gives Issuers third-party verification of production where settlement data is unavailable; the first label is reported for devices under 250 kW. The label's criteria, fees and process were not retrieved (VA-15) [R8:S19] [R8:S19b].
  - This document writes "QWATT as platform operator" for QWATT's own role in the design (doc 11) and never uses that phrase for the I-TRACK role.
- **Body?** Yes: the accredited Issuer and Registry Operator.
  - Device registration, per SCX's FAQ (not reproduced by the fact-check): a contract with SCX, supporting documents and, where the registrant is not the owner, the owner's signed annex; five-year validity. A facility is registered with one Issuer at a time (Code v1.11 wording) [R2:S62] [R8:S25] [R2:S52].
  - Issuance evidence, per form SF-04: settlement metering data, non-settlement metering data, or measured volume transfer documentation, with a calibration report for non-settlement metering [R8:S13] [R8:S24].
  - Independent validation. The reported rule asks that measurement evidence for every production period be gathered and validated by a party independent of the Registrant. With settlement data the settlement system operator is treated as that party. Other evidence needs a nominated independent Production Auditor and the Issuer's acceptance. The wording seen is from an earlier Code version: TO VERIFY in v1.13 [R2:S51] [R2:S52]. Who acts as Production Auditor in Chile is TO VERIFY (SCX).
  - On-site plants. SCX's FAQ is reported to ask, for an on-site plant that mainly serves one client, for the sales invoices and the client contract as production evidence, and its tariff has a line for self-consumption [R2:S62]. So issuance for self-consumed generation is reported to exist, and the evidence reported for it is commercial documents, not an independent meter record. What SCX accepts where there is no sale, as in an owner-occupied dwelling, was not found (VA-14).
- **Attributes?** Yes.
  - Double claims: the country report is reported to say that registrants must choose between I-REC(E) and RENOVA for the same generation and that each issue request carries a signed declaration that the electricity has not been and will not be submitted under another attribute tracking system [R2:S44]. No technical interlock between the registries was found.
  - Small sites: a Production Group is reported limited to 5 MW and 50 facilities of substantially the same technology in one country or issuer region, and form SF-02 is reported to say that Issuers need not support groups. One fact-check reproduced the limits in search text for v1.13 and another did not (§1.3) [R2:S51] [R8:S12].
  - Fees (reported, not reproduced, TO VERIFY; not used in any cost conclusion). SCX's tariff: registration at EUR 300 below 1 MW, EUR 500 below 3 MW and EUR 1,000 above; issuance at EUR 0.025 per MWh, or 0.035 for self-consumption [R2:S62]. I-TRACK fee memo, versions TO VERIFY, figures seen in search text of the memo: a participant account at EUR 500 to open and EUR 2,000 a year; redemption at EUR 0.06 per MWh, plus EUR 0.02 on a Platform; an advance redemption fee where a vintage is still in a trade account after 30 September of the second following year [R2:S53] [R2:S54]. Another stream reported USD 117.70 for a device under 250 kW, which is not shown to be a Chilean fee.
  - Scale (arithmetic on an assumption, not a cost conclusion). A 10 kW device at an assumed 20% capacity factor produces 10 kW × 0.20 × 8,760 h = 17.52 MWh a year, 87.6 MWh in five years. Chilean I-RECs were reported assessed at 44 and 65 US cents per MWh on 5 August 2025 (one article, not re-checked) [R8:S18]; at those values 87.6 MWh is about USD 39 to 57. Whether any fixed per-device or per-account fee can be recovered at that scale cannot be judged until the Issuer's tariff is read (VA-15). The Production Group is the only mechanism found that spreads fixed costs over several small sites, and Issuers are reported free not to offer it.
  - Deadlines: under the rolling Residual Mix Deadline, a Board decision that can change, production of January to June must be issued by 31 May of the next year and production of July to December by 30 September (I-TRACK and issuer pages; fact-check evidence, no register ID).
- **Implement.** Proposed: evidence exports that map to forms SF-02 and SF-04 (the current SF-02 is reported as V1.4.1, so the field list must be rebuilt from that form); quantities as exact six-decimal MWh strings, the form's field (registry increment TO VERIFY) [R8:S13], while issuance candidates stay in whole MWh in Version 1 (doc 08); an evidence class per period; a calibration-report reference; a record of each declaration. QWATT must not create a transferable representation of any I-REC(E): a reported I-TRACK position and a reported clause of the registry's Participant terms to that effect were not reproduced and are kept as design constraints (inference) [R2:S80] [R8:S16].
- **Enacted / proposed.** Private scheme rules in force; whether a Code version after v1.13 exists is TO VERIFY (I-TRACK). No Chilean statute governs the scheme.

Consequence (inference): a Registrant who also records the same MWh in QWATT signs that declaration. Its wording, and QWATT's position that its records are neither certificates nor attributes, decide whether it stays true. This is the first question to put to SCX.

### 3.12 Certificate issuers and registries elsewhere in Latin America

**Evidence.** (snippet-level, TO VERIFY). The I-TRACK issuers page was not opened; every issuer must be checked there. None of these schemes applies to QWATT directly; each needs its own accredited or designated issuer and creates its own attribute.

| Country | I-REC(E) Issuer as reported | Other system found, and fact-check caveats | National system: mandatory or voluntary |
|---|---|---|---|
| Brazil | Instituto Totum [R2:S56] | CCEE certification platform launched 29 October 2024 [R2:S75]; the fuel regulator accepts I-REC as evidence in RenovaBio [R2:S81] | Voluntary; no mandating law found |
| Mexico | Normex, approved February 2022 [R2:S67] | Certificados de Energías Limpias, 13.9% for 2025 and 2026; the energy ministry sets the requirement and Mexico's own CNE issues [R2:S74] | Mandatory, compliance |
| Colombia | ECSIM [R2:S47] | EcoGox platform of the market operator, December 2020; status TO VERIFY [R2:S76] | Voluntary; no rule of the regulator found |
| Peru | AENOR Perú S.A.C. [R2:S69] | None found. Sole-issuer status was not reproduced | n/a |
| Argentina | IRAM [R2:S70] | Ley 27.191: tax stability reported extended to 2045, the 20% target not extended; number and date of the extension law TO VERIFY [R2:S78] | Target mandatory for large users to the end of 2025; not certificate-based as far as found |
| Ecuador | AENOR Ecuador [R2:S47] | None found | n/a |
| Dominican Republic | AENOR Dominicana [R2:S68] | None found. The specific page was not isolated | n/a |
| Uruguay | GCC, the default issuer [R2:S47] | SCER under Decreto 259/021, run by the industry and energy ministry; a later decree was not read [R2:S77] | Voluntary: companies opt in |
| Nicaragua | GCC [R2:S47] | None found | n/a |
| Guatemala, Honduras, Panama, El Salvador, Costa Rica | No named issuer found | Listed as issuance countries only | n/a |

I-REC(E) is voluntary in every row. No row was read at its publisher.

Also found: Green-e Renewable Energy Standard for Chile v1.0 of 5 August 2019 [R2:S71]; no Chilean activity for Xpansiv's TIGR registry [R2:S73]. Volume statistics reported for Chile were not reproduced and are not used [R2:S55] [R2:S64].

### 3.13 Environmental attribute ownership in Chile (finding, not a framework)

**Evidence.** (snippet-level, TO VERIFY). The main finding is a negative search result, which is not proof of absence.

- No statute was found that defines ownership of voluntary environmental attributes; statute covers the two compliance instruments only (§3.6, §3.9).
- The Chamber report in the history of Ley 20.571 is reported to treat the distributor's certificate as title to the ERNC generation attribute [R2:S19].
- RENOVA's terms are reported to place ownership with the generator or its contract counterparty [R2:S3].
- For I-REC(E) the registrant must be the owner or hold the owner's signed annex; SCX is reported to require that an I-REC carry any emission reductions or offsets available to the registrant [R2:S62].
- Reading (inference): ownership is contractual, and the plant, the electricity and the attributes can belong to three different parties. The repository already says that who owns the energy and who may claim it are contract questions (`QWATT:verificacion.html:354`).
- Self-consumed generation (inference). Three parties can each believe they hold its attribute: the owner of the plant, the occupant who consumes the energy, and the distributor's other customers through the grid averages. No rule found assigns it. Where the plant belongs to a third party, the contract must say who may claim.
- TO VERIFY (Chilean energy counsel): any statute, regulation or case law on voluntary attributes; the default where a contract is silent; systems owned by a third party under a lease or an energy-service contract.

### 3.14 Power purchase agreements and attributes

**Evidence.** (snippet-level, TO VERIFY).

- Suppliers market renewable supply backed by a RENOVA transfer or by delivery of I-RECs [R2:S15]; RENOVA itself works from supply contracts (§3.10).
- The Mesa de Certificados of 2018 to 2020 is reported to have recommended that certificates recognise attributes independently of the energy contract in force [R2:S12].
- No Chilean legal commentary or model clause on attributes was retrieved.
- The same MWh should not support both a quota transfer under Art. 149 quáter and a voluntary claim (inference).
- Proposed: QWATT will hold the contract facts as attachments with their hashes (parties, term, attribute clause, registry named) and must not derive ownership automatically. Doc 08 owns the eligibility checklist.

### 3.15 Legal metrology and calibration bodies

**Evidence.** (snippet-level, TO VERIFY) throughout.

- **Purpose.** Control of electricity meters and traceability of calibration.
- **Geography.** Chile. **Status.** No general legal-metrology statute for electricity meters was found (negative result, TO VERIFY with INN); control is sectoral, through SEC.
  - Meters are reported to be installable only after review, calibration, sealing and certification under SEC-authorised bodies (DS 327 art. 124) [R5:S74].
  - SEC test protocols PE N°4/13:2019 (classes 1 and 2) and PE N°4/14:2019 (classes 0,2 S and 0,5 S) exist as files; whether they are in force is TO VERIFY [R1:S30] [R5:S72].
  - INN accredits calibration laboratories under NCh-ISO/IEC 17025 and has signed the ILAC arrangement since 2010 [R5:S79]. ILAC and IAF are reported to have combined into one successor body on 1 January 2026, with existing accreditations still valid (below). INN administers the Red Nacional de Metrología under regulation INN-R281/2026 [R1:S33]. INN protocols of 2014 and 2021 name the designated laboratory for electrical quantities at the Universidad de Concepción; its 2026 designation and energy scope are not established [R1:S40] [R5:S82].
  - A 2026 case, from press, unresolved [R1:S41] [R5:S78]: in September 2026 SEC brought charges against a distributor, named in press as Enel Distribución, over a meter model reported to register consumption with nothing connected. The 56,561 meters are the population under investigation, not a count shown to misregister. The distributor is reported to have filed appeals for reconsideration. Charges against two certification bodies rest on one outlet [R1:S32] [R5:S76].
- **Mandatory?** SEC certification is mandatory for billing meters; laboratory accreditation is voluntary unless a regulation or contract requires it.
- **Direct?** No. It applies to the meters QWATT selects and the laboratories it uses. The pilot page plans the independent measurement as a current meter with 120 A current transformers for generation, battery and consumption (`QWATT:piloto.html:234`), and states no accuracy class, approval certificate or calibration for it. On what the page states, none of the documents below would exist for that instrument (inference; doc 06 assesses the tier).
- **Body?** Yes: SEC-authorised certification bodies and laboratories; INN-accredited calibration laboratories. IAF is reported to have ceased operating on 1 January 2026; IAF and ILAC are reported combined into Global Accreditation Cooperation Incorporated, with one arrangement replacing both earlier ones (fact-check evidence, no register ID). A rule written before that date that names an IAF or ILAC signatory must be read against the successor body's list: TO VERIFY (INN).
- **Attributes?** No.
- **Implement.** Proposed: store each certificate's identifier, laboratory, accreditation code, date and document hash; record the accuracy class exactly as the certificate states it; require a current calibration certificate for tier T3 (doc 06).
  - Three documents are involved and none replaces another (inference from the sources above): the approval certificate of a meter model, from an SEC-authorised certification body; the accuracy certificate of one unit, from an SEC-authorised laboratory, as the Coordinador's PMGD annex asks; and a calibration certificate with measured errors and uncertainty, from a laboratory accredited under ISO/IEC 17025. Each needs its own field.
  - A calibration certificate reports the errors of one unit at the test points on the test date. It says nothing about current transformers, wiring or later drift, so it supports tier T3 only together with the commissioning record and the seal register.
- **Enacted / proposed.** Enacted, with the caveats above. The case supports one inference only: a certificate did not prevent the alleged fault.

### 3.16 Personal-data law and meter data

**Evidence.** Ley 19.628 and the amended text are mirror, and the mirror predates Ley 21.855 [R1:F7] [R1:F8]. Ley 21.855 is (snippet-level, TO VERIFY).

- **Purpose.** Protection of personal data.
- **Geography.** Chile; the amended law adds extraterritorial reach (Art. 1 bis).
- **Status.** Ley 19.628 is in force. Ley 21.719 amends it extensively and creates an Agency; BCN's summary says it was "publicada en el Diario Oficial el 13 de diciembre de 2024 y entrará en vigencia el 1 de diciembre de 2026" (fetched) [R1:F1]. That summary predates Ley 21.855 (Diario Oficial 23 November 2026), which is reported to move the start to 15 October 2027 and to enlarge the Agency's council from three members to five [R1:S36] [R1:S37]. The council's appointment is not established [R1:S38].
- **Mandatory?** Yes. **Direct?** Yes, from the first site that relates to an identifiable person. Every run so far used simulated or public data. The pilot is planned in a dwelling, and its plan measures and publishes batches before anchoring (`QWATT:piloto.html:219`, `QWATT:piloto.html:341`); the present evidence feed is a public GitHub repository (`QWATT:docs/RUNBOOK.md:113-115`). Run as designed today, the pilot would publish a household's 5-minute profile.
- **Body?** None; the Agencia de Protección de Datos Personales (Art. 30) will supervise once it operates. **Attributes?** No.
- **Implement.** Proposed, in two steps, because the law in force and the amended law differ.
  - Under Ley 19.628 as in force (one mirror; TO VERIFY at BCN): personal data may be processed only where a law authorises it or the person consents expressly and in writing (Art. 4); data without a legal basis must be deleted (Art. 6); the person has rights of information, modification, deletion and blocking (Art. 12); damages are available (Art. 23). A pilot that starts before the amended law does therefore needs the written consent of the identifiable people at the site, stored as an attachment, before any reading is taken.
  - From the amended text: record a lawful basis for each processing purpose (contract or legitimate interest, Art. 13); be ready for an impact assessment in the case the law lists as "Tratamiento masivo de datos o a gran escala" (Art. 15 ter); follow the transfer rules (Arts. 27 and 28), which matter wherever storage, hosting or a public ledger is outside Chile.
  - The law defines anonymisation as irreversible, so hashed identifiers are pseudonymised, not anonymous. An interval record has few possible values and a public schema, so its bare hash can be reversed by trying candidates; a public commitment must be salted or must cover many records.
  - Deletion and an append-only log conflict unless personal data is kept apart. Proposed: names, national identity numbers, addresses, customer numbers and exact coordinates stay in an erasable store; only salted commitments are anchored; deletion destroys the stored data and the salt. Whether a remaining commitment still counts as personal data is TO VERIFY (data-protection counsel).
  - Household-level profiles must stay out of public evidence packages and off any public ledger (ADR-020).
  - Sanctions, Art. 35: a written warning or a fine up to 5,000 UTM (minor); fines up to 10,000 UTM (serious) and 20,000 UTM (very serious); a 50% surcharge if ordered remedies are not adopted within sixty days; up to triple on reincidence; for a reoffending company above small-enterprise size, the higher of the tripled amount or 2% (serious) or 4% (very serious) of annual income.
- **Enacted / proposed.** Ley 19.628 in force; Ley 21.719 enacted and not in force, its regulations not located. No Chilean guidance on meter data or public ledgers was found. That a household's generation profile is personal data is an inference (a 5-minute profile shows when a home is occupied): TO VERIFY (Chilean data-protection counsel).

### 3.17 National greenhouse-gas reporting frameworks

**Evidence.** (snippet-level, TO VERIFY), except the CMF block, which was fetched and confirmed.

**HuellaChile**

- **Purpose.** Voluntary programme of the Ministerio del Medio Ambiente to quantify, report and manage organisational emissions, with seals for quantification, reduction, neutralisation and excellence [R2:S32] [R2:S36].
- **Geography.** Chile. **Status.** Operating. Scope 2 is reported by the location method (mandatory) and the market method (informative; used for the neutralisation seal). Accepted market-method instruments: I-REC and Green-e certificates and contracts registered in RENOVA or Pulse. Certificates do not count as reduction actions [R2:S33] [R2:S34]. That guidance, of 1 September 2023, predates Res. Ex. 61; current acceptance is TO VERIFY (HuellaChile).
- **Mandatory?** Voluntary. **Direct?** No. **Attributes?** No.
- **Body?** The Ministry recognises verification entities under Resolución Exenta 6690 of 30 September 2025, a recognition framework; ISO 14065 accreditation is reported for the permanent regime of Ley 21.455 art. 30, not as this resolution's requirement. Counts of 27, 29 and 33 entities conflict [R4:S46] [R4:S46b].
- **Implement.** None imposed. A QWATT evidence statement is not an accepted instrument; it can only support a reporter's metering data (inference).
- **Enacted / proposed.** Programme rules. Ley 21.455 art. 30 creates a voluntary certification system; publication of its regulation is TO VERIFY [R2:S26].

**RETC and Ley 21.455**

- **Purpose.** The RETC is the pollutant release and transfer register (DS 1/2013). Ley 21.455, published 13 June 2022, is the climate framework law [R2:S25].
- **Geography.** Chile. **Status.** Art. 41 requires establishments that declare through the RETC's single window to report greenhouse gases yearly; a third party found no implementing regulation published as of 13 October 2026 [R2:S28] [R2:S29]. Under art. 15, DS 32/2024 on certificates under Article 6 of the Paris Agreement is reported issued; its publication date is given as 13 December 2024 in one document and 13 December 2025 in another (fact-check evidence, no register ID; TO VERIFY); the compensation regulation for emission norms is still a draft [R2:S27]. An emissions-trading pilot is reported for early 2027 [R2:S42].
- **Mandatory?** For obliged establishments. **Direct?** No.
- **Body?** The SMA accredits, authorises and controls verifying entities (arts. 30 and 47; mirror text read by the fact-check).
- **Attributes?** Carbon certificates, not energy attributes. **Implement.** None.
- **Enacted / proposed.** Statute enacted; regulations as stated above.

**Green tax and offsets**

- **Purpose.** Tax on emissions from stationary sources, with an offset option (Ley 20.780 art. 8).
- **Geography.** Chile. **Status.** Reported at USD 5 per tonne of CO2, for sources above 25,000 t of CO2 or 100 t of particulate matter a year [R2:S40] [R2:S43]. Whether Ley 21.850 changed the tax is not known, so USD 5 must not be presented as the rate from 2027 [R2:S41]. Offsets run under DS 4/2023, with six recognised certification programmes: CDM, VCS, Gold Standard, Cercarbono, BioCarbon Standard and Climate Action Reserve [R2:S38] [R2:S39].
- **Mandatory?** For taxed establishments. **Direct?** No.
- **Body?** Yes. Offset projects must be certified by an external auditor authorised by the SMA and entered in its public register (mirror text read by the fact-check). SMA Resolución Exenta 2540 of 13 November 2025 is reported to make accreditation under ISO/IEC 17029:2019 and ISO 14065:2020, by INN or a signatory of the IAF arrangement, a condition of that authorisation [R4:S45] [R4:S45b].
- **Attributes?** Offsets, not energy attributes. **Implement.** None; metered renewable generation is not an offset.
- **Enacted / proposed.** Enacted. A review of DS 4/2023 opened on 18 December 2026; submissions close on 21 January 2027 [R2:S37].

**CMF annual report rules**

- **Purpose.** Content of the annual report of securities issuers, including sustainability.
- **Geography.** Chile, issuers supervised by the CMF. **Status.** NCG 461 (12 November 2021) phased in industry indicators over year-ends 2022 to 2024 [R2:F1]. NCG 519 (28 October 2024) moved the last group to 31 December 2025, created section 9 (9.1 metrics; 9.2 a statement of whether a third party verified the sustainability information) and added NIIF S1 and S2 reporting with deferred effect [R2:F2]. NCG 572 (27 July 2026) moved that start to 31 December 2027, that is, to reports for year 2027 [R2:F3] [R2:F4].
- **Mandatory?** For covered issuers. **Direct?** No; QWATT is not a securities issuer.
- **Body?** None mandated; verification is disclosed, not required. **Attributes?** No.
- **Implement.** None. Reporters will need auditable electricity data, for which a QWATT record could be supporting data only (inference).
- **Enacted / proposed.** All three norms are enacted.

Neither the SMA's auditor regime nor HuellaChile's verifier regime covers renewable-electricity evidence as such (inference).

### 3.18 Official Chilean emission factors

**Evidence.** (snippet-level, TO VERIFY). No pass read Res. Ex. 61/2026 and no value below was read at its publisher. Doc 07 owns the detail.

- **Purpose.** Official grid emission factors for Scope 2 accounting.
- **Geography.** SEN (operational and residual factors); sistemas medianos (operational factor).
- **Status.** Res. Ex. 61/2026 of the Ministerio de Energía (identifiers in §3.10) sets the method; the Ministry calculates and publishes the factors on its website. The method is reported to define default factors for CO2, CH4 and N2O and to follow IPCC guidance; the GWP set was not seen. A publication calendar (monthly; annual in February; residual in September of the following year) was reported by the research and found by neither check: TO VERIFY [R6:S1] [R6:S2]. BCN idNorma 1228635 was confirmed by one fact-check and doubted by another: TO VERIFY. Earlier series: Energía Abierta and a Ministry page [R6:S3]; HuellaChile's factor tables, v3 of 28 November 2024 [R6:S5]; a monthly factor in the Coordinador's Reporte Energético [R6:S10].

| Year | Value, tCO2e/MWh | As reported by | Source |
|---|---|---|---|
| 2021 | 0.3907 average; 0.4328 residual | HuellaChile documents | [R6:S4] [R6:S6] |
| 2022 | 0.3006 | HuellaChile table | [R6:S4] |
| 2023 | 0.2421; 0.2384 | HuellaChile table; Coordinador press item | [R6:S5] [R6:S7] [R6:S9] |
| 2024 | 0.2021; 0.213; 0.2017 | A third party's note; the same party's chart reading; Cochilco, origin TO VERIFY | [R6:F10] [R6:S8] |
| 2025 | 0.2232 average; 0.3040 residual (2024 residual 0.2733) | One press page | [R6:S11] |

The 2021 to 2023 values were reproduced by an independent search of the same HuellaChile files. The values 0.2384, 0.2232, 0.2733 and 0.3040 were found by no independent query. The third party behind the 2024 note says the series appears to have been revised.

- **Mandatory?** The resolution binds the Ministry's method; whether a reporter must use the factors depends on the programme.
- **Direct?** No. **Body?** None; the Ministry publishes. **Attributes?** No.
- **Implement.** Proposed: factor-registry entries typed as operational or residual, each with norm, year, publisher and retrieval evidence (ADR-019). No value from a chart reading or a press page will be stored as a factor. No official hourly or marginal factor was found, so any hourly figure QWATT derives from the Coordinador's generation data is a QWATT estimate and must be labelled as one.
- **Enacted / proposed.** Enacted by publication; entry into force was not seen. Not known: how generation claimed through I-REC(E) is treated in the residual factor. If only RENOVA-traced generation is excluded, generation claimed through any other instrument stays inside the residual factor that other reporters use, and the two claims overlap (inference; TO VERIFY in the text). Generation consumed behind the meter is not injected, so it is presumably in neither factor's base: its effect already appears as lower withdrawal from the grid (inference; doc 07). Third-party series such as Ember's are not official [R6:F1]. Whether I-TRACK's residual-mix dashboard shows Chile is TO VERIFY [R6:S51].

## 4. Enacted versus proposed

All rows carry the evidence caveats of section 3.

| Class | Instruments |
|---|---|
| In force | LGSE, including Arts. 149 bis to quinquies, 150 bis and 150 ter. Ley 20.936. Ley 18.410. DS 88/2019 as amended by DS 27/2022 and DS 1/2026. The NTCO PMGD text of 19 February 2026. The NTSyCS text of 2026 and its metering annex. DS 57/2019, the 2019 low-voltage norm and Res. Ex. 29.787. The 300 kW free-customer threshold (Res. Ex. 58 of 2024 of the Ministerio de Energía, as amended). Ley 19.628. Ley 21.455; DS 1/2013; DS 32/2024 (publication date TO VERIFY). Ley 20.780 art. 8; DS 4/2023; SMA Res. Ex. 2540. CMF NCG 461, 519 and 572. INN-R281/2026. HuellaChile Res. Ex. 6690 |
| Enacted, start or first application pending or not confirmed | Ley 21.719: start reported for 15 October 2027. NIIF S1 and S2 reporting: reports for year 2027. Ley 21.455 art. 41 reporting duty: regulation pending. Ley 21.455 art. 30 certification system: regulation publication TO VERIFY. Res. Ex. 61/2026: published; entry into force and first factors under it not seen. Ley 21.850: content not examined |
| Existence seen, legal status not established | SEC test protocols PE N°4/13:2019 and PE N°4/14:2019 (the files look like drafts). DS 327 art. 124 as currently in force. The number and date of the resolution approving the 2026 NTCO PMGD text. Ley 21.806 (number and content). Whether Res. Ex. CNE 45/2026 changed the transfer-metering annex |
| Bill, consultation or open procedure | Bill Boletín 14755-08 (quota, time blocks, traceability, 500 kW). Bill boletín 17850 on remote meters. CNE procedure on the distribution quality norm. Review of DS 4/2023. Draft compensation regulation under Ley 21.455 art. 15. Emissions-trading pilot. SEC proceedings on the meter model. NTCO PMGD Art. 10-5 transitional regime. Possible modification of DS 57/2019: TO VERIFY |
| Policy document | Ruta Energética 2026–2030 (Res. Ex. 45 of the Ministerio de Energía, Diario Oficial 2 July 2026) |
| Voluntary scheme rules and guidance | RENOVA terms of use and user guide. I-TRACK Standard v1.1, I-REC Code v1.13, the Residual Mix Deadline (a Board decision), SCX's contract with registrants and the fee memos. HuellaChile guidance of 1 September 2023. Green-e's Chile standard. Pulse. Procurement criteria of the Ministerio del Medio Ambiente |

Rows of the first class are in force as far as the evidence shows; that evidence is a mirror or search text for every row except the three CMF norms, which were read.

## 5. Implications for QWATT

Everything in this section is proposed, except where a row cites a repository line.

### 5.1 Where QWATT evidence could be useful and where it adds little

```mermaid
flowchart LR
  PLANT["SEN plant with settlement metering"]
  PMGD["PMGD up to 9 MW"]
  NB["Net-billing site up to 300 kW"]
  BTM["Self-consumption without injection"]
  QUO["ERNC quota registry at CEN"]
  REN["RENOVA at CEN"]
  IREC["I-REC(E) through the Issuer"]
  CERT["Art. 149 quater injection certificate"]
  GAP["Gross generation that no regulated meter measures"]
  PLANT --> QUO
  PLANT --> REN
  PLANT --> IREC
  PMGD --> QUO
  PMGD --> IREC
  PMGD -. "no rule found" .-> REN
  NB --> CERT
  CERT --> QUO
  NB --> GAP
  BTM --> GAP
  GAP -. "other evidence and a Production Auditor" .-> IREC
```

| Segment | Regulated measurement | Recognised route | What QWATT evidence could add |
|---|---|---|---|
| SEN plant in settlement and in RENOVA | Settlement meter, 15-minute data | RENOVA; I-REC(E) with settlement data | Little: an independent cross-check |
| PMGD | Metering under the PMGD norm, reported for medium voltage; low voltage not established; monthly report | ERNC registry; I-REC(E); no RENOVA rule found | Little, unless the plant lacks an auditor-ready record |
| Net-billing site | Distributor's meter: injection and withdrawal, not gross generation | Injection certificate for the injected part; I-REC(E) reported possible with non-settlement evidence, a Production Auditor and the Issuer's acceptance | The measurement of gross generation, and of self-consumption as generation less injection, packaged for an Issuer or auditor. Hypothesis, untested |
| Self-consumption without injection (pilot phase 1) | None | I-REC(E) on the same conditions; the evidence SCX asks for where nothing is sold was not found | Same hypothesis. With a battery and an AC charger the evidence must also separate solar from stored and grid energy (§3.9) |
| Sistemas medianos and isolated systems | Outside the SEN and RENOVA | Not researched | Unknown |

The hypothesis has four open points, and none can be closed without the Issuer.

1. Scale. A rooftop site produces tens of MWh over a registration period (§3.11). Whether fixed fees can be recovered at that scale is not known; reported fee figures are not relied on.
2. Discretion. Acceptance of non-settlement evidence is the Issuer's decision, with an independent Production Auditor.
3. Present practice. For on-site plants SCX is reported to ask for sales invoices and the client contract (§3.11). An independent meter record may add nothing to what the Issuer already accepts where a sale exists.
4. Need. For generation consumed on site the main accounting effect needs no certificate: the site withdraws less from the grid, and a reporter's location-based figure falls with it. Evidence of gross generation matters in narrower cases (inference): the owner wants a recognised instrument; a third party owns the plant and bills the occupant on metered output; or a reporter must show that the attributes of self-consumed energy were not transferred to someone else. Doc 04 §7 states the hypothesis and its tests; doc 07 owns the accounting.

### 5.2 What to implement

| # | Capability | Basis | Status |
|---|---|---|---|
| 1 | Site metadata: `system` (the four categories of Ley 21.804), `regime` (generator, PMG, PMGD, net billing, self-consumption without injection, off-grid), `technology`, connection voltage level, storage present and whether it can charge from the grid, CEN identifiers | §3.1, §3.5, §3.8, §3.9 | `Proposed` |
| 2 | Instrument evidence record: make, model, serial, accuracy class as the certificate states it, approval and calibration certificates, installer declaration, seals. Today the meter object holds only `id`, `class` (DC or AC), energy, mean power and sample count (`QWATT:protocol/interval.schema.json:42-53`) | §3.4, §3.15 | `Proposed` |
| 3 | Deterministic 15-minute and hourly roll-ups of the 5-minute record | §3.7 | `Proposed` |
| 4 | Reconciliation: net-billing sites against billed injections, cut on the distributor's reading dates, with the storage-aware balance of §3.9; coordinados against CEN data. Each external series stored with its own time base | §3.7, §3.9 | `Requires external integration` |
| 5 | Double-claim declaration per energy lot: ERNC balance, RENOVA, I-REC(E), injection certificate, other. Unknown is treated as ineligible (ADR-017) | §3.6, §3.9 to §3.11 | `Proposed` |
| 6 | Evidence export mapped to SF-02 and SF-04, ready before each Residual Mix Deadline | §3.11 | `Proposed`; its use by an Issuer `Requires regulatory or registry authorization` |
| 7 | Typed emission-factor entries; no hourly factor labelled official | §3.18 | `Proposed` |
| 8 | Personal-data controls: written consent on file before the first reading at a site with identifiable people; lawful basis per purpose; erasable store for identifying data; salted commitments only; no household profile in public packages, public repositories or on a public ledger | §3.16 | `Proposed` |
| 9 | Norm register: issuer, number, version and effective date of each norm in section 4, with the copy that was read and its hash | §3.3 | `Proposed` |
| 10 | Disclaimers: a statement is not a certificate, a credit or an environmental attribute (`QWATT:constancia.html:122`); QWATT is not a REC or a carbon credit (`QWATT:README.md:73`, `QWATT:verificacion.html:355`); a site test rule rejects carbon and REC vocabulary (`QWATT:ops/site.test.js:324`); the contract repository says the same of its units (`soroban:README.md:9-10`, `soroban:docs/TOKEN-POLICY.md:31`) | Repositories | `Implemented but not independently verified`; test results are in doc 02. The page text is not always consistent with the footer disclaimers (doc 02 §9) |

Neither repository names RENOVA, I-REC, I-TRACK, SCX, the Coordinador Eléctrico, HuellaChile or PMGD as a word (search of both working trees at the basis commits, with and without case). The only Chilean regulatory references found are the SEC installer and form TE4 on the pilot page (`QWATT:piloto.html:309`, `QWATT:piloto.html:320`, `QWATT:piloto.html:339`) and net billing with Ley 21.118 in the legacy mining-rig README (`QWATT:mining-rig/README.md:65-67`).

None of rows 1 to 9 exists in the repositories at the basis commits. Row 5 does not prevent a double claim; it records who declared what, and it fails closed when the answer is unknown.

### 5.3 What QWATT must not claim

- That a QWATT record is, replaces or equals an ERNC certificate, the Art. 149 quáter certificate, a RENOVA attribute or certificate, an I-REC(E), an instrument accepted by HuellaChile, or an offset under DS 4/2023.
- That QWATT is recognised, authorised, accredited or approved by the Coordinador, CNE, SEC, either Ministry, the SMA, INN, SCX, Evident, Xpansiv or the I-TRACK Foundation. No such status exists and no engagement has started.
- That an I-TRACK accreditation or label, if one were ever obtained, endorses the quality of QWATT's data. Accreditation is described as confirmation of compliance with the Standard only.
- That a QWATT evidence statement entitles anyone to an I-REC(E), or that an Issuer accepts QWATT evidence. Acceptance is the Issuer's decision and has not been asked for.
- That its data equals the Coordinador's settlement data or a distributor's billing data, or that reconciliation against either makes a QWATT record official.
- That a meter is certified or calibrated without the certificate identifier in hand.
- That any hourly emission factor it computes is official.
- That it prevents double counting between RENOVA and I-REC(E). Those registries rely on declarations; QWATT can prevent duplicates only within QWATT.
- That hashing makes personal data anonymous, or that a published household profile is not personal data.
- That a calibration certificate, a seal or a signature shows that a meter was connected to the right array or measured only solar energy.
- Any legal conclusion on attribute ownership, including that no statute exists.

Two existing sentences need review; doc 02 owns it. The verification model says hourly-matched generation records are what 24/7 carbon-free accounting requires (`QWATT:docs/VERIFICATION-MODEL.md:206-207`); no framework reviewed gives a QWATT record that standing. It also calls the instrument voluntary "unless and until formally homologated" (`QWATT:docs/VERIFICATION-MODEL.md:175`); no homologation procedure for such an instrument was found, and in Chile the word is reported in regulatory use for a different instrument, emission-reduction certificates under DS 4/2023 art. 27 (snippet-level, TO VERIFY).

### 5.4 What needs an external party

No engagement below has started.

| Need | External party | Status |
|---|---|---|
| A recognised attribute for a site | The device owner as Registrant, SCX as Issuer, the I-REC registry and, without settlement data, a Production Auditor; or the Coordinador for RENOVA | `Requires regulatory or registry authorization` |
| Third-party verification of production for small devices under an I-TRACK label | A Labelling Authority holding a Board-approved Verification Label (a role QWATT does not hold; criteria not retrieved) | `Requires regulatory or registry authorization` |
| Serving other registry users through a platform | An I-TRACK Platform Operator (an accredited role QWATT does not hold); not needed for evidence packaging | `Requires regulatory or registry authorization` |
| Consent and contract terms at a household site | The site owner and the occupants; counsel for the wording | `To verify` |
| Calibration certificates | An INN-accredited calibration laboratory with electrical energy in its scope | `Requires independent accreditation` |
| Installation and its declaration | An SEC-authorised installer | `Requires external integration` |
| Billing data and injection certificates | The distributor, with the customer's authorisation | `Requires external integration` |
| CEN data | The Coordinador, for API terms | `To verify` |
| Verification of a user's greenhouse-gas report | A HuellaChile-recognised entity or an SMA-authorised auditor | `Requires independent accreditation` |
| Legal opinions: attribute clauses, the I-REC(E) declaration, personal data, Ley 19.799, the legacy testnet assets and public wording (VA-25) | Chilean counsel | `To verify` |
| Review of QWATT's own evidence process | An independent auditor, never a founder | `To verify` |

## 6. TO VERIFY list for Part A

Local identifiers; doc 17 assigns the open-question numbers. The first to settle is VA-13: it decides whether a Registrant can use QWATT and still sign the I-REC(E) declaration. VA-14 and VA-07 come next, because the pilot's design depends on them.

| ID | Question | Who can settle it |
|---|---|---|
| VA-01 | Official text of the LGSE articles quoted; amendments after 22 October 2026; content of Leyes 21.806, 21.833 and 21.850 | BCN LeyChile; energy counsel |
| VA-02 | Resolutions lowering the free-customer threshold to 300 kW | Ministerio de Energía; Diario Oficial |
| VA-03 | Procedures and eligible certifiers for the Art. 72-2 certification of information | Coordinador |
| VA-04 | Coordinador APIs: official manual, licence, key eligibility for non-coordinados, rate limits, redistribution | Coordinador, in writing |
| VA-05 | Metering annex in force; effect of Res. Ex. CNE 45/2026; class designation; instrument-transformer class; time synchronisation; who may verify meters; CNE's procedure on the distribution quality norm | CNE; Coordinador |
| VA-06 | DS 88 consolidated text (PMG definition, art. 99, Art. 102); NTCO PMGD 2026 (approving resolution, Arts. 7-15 and 7-16, low-voltage PMGD, Art. 10-5) | BCN; Ministerio de Energía; CNE |
| VA-07 | Net billing: current DS 57 and low-voltage norm; installer class for TE4; issuer of Res. Ex. 29.787; the meter-certificate requirement of the low-voltage norm; access to the distributor meter's interval data; rules and SEC declaration for self-consumption without injection, with a battery that can charge from the grid (the pilot's phase 1; doc 13) | SEC; Ministerio de Energía; the distributor; the installer |
| VA-08 | Art. 149 quáter certificate: whether distributors issue it, its format and use | Distributors; Coordinador |
| VA-09 | RENOVA: user guide and terms (attribute model, ownership rule, cost); PMGD and net-billing eligibility; API; any verifier role; balance figures | Coordinador |
| VA-10 | Res. Ex. 61/2026: full text, residual definition, calendar, entry into force, GWP set, treatment of I-REC(E) volumes, BCN identifier | Diario Oficial (CVE 2875848); Ministerio de Energía |
| VA-11 | Status of bills Boletín 14755-08 and 17850 | senado.cl; camara.cl |
| VA-12 | SCX as current Issuer; every Latin American issuer row | I-TRACK issuers page; SCX |
| VA-13 | Wording of the per-request declaration and of the choice between I-REC(E) and RENOVA; whether a QWATT evidence statement for the same MWh is compatible with it | I-TRACK country report; SCX; I-TRACK secretariat; counsel |
| VA-14 | Who acts as Production Auditor in Chile; acceptance of non-settlement metering, and of a DC-side quantity for a hybrid inverter; evidence required for on-site plants where nothing is sold; treatment of storage; whether SCX supports Production Groups for rooftop-scale sites, and the group limits in Code v1.13; wording of the independent-validation rule in v1.13 | SCX; I-TRACK secretariat |
| VA-15 | SCX tariff; fee memo versions; I-TRACK Platform Operator terms and fees; Verification Label criteria, fees and process | SCX; I-TRACK secretariat |
| VA-16 | I-TRACK position on further tradable instruments; the registry's Participant terms; any Code version after v1.13; whether the registry issues hourly certificates | I-TRACK; Evident |
| VA-17 | Statute, regulation or case law on ownership of voluntary attributes; usual PPA clauses; whether any licence or authorisation applies to an evidence provider that creates no attribute | Energy counsel |
| VA-18 | Status of SEC protocols PE N°4/13 and 4/14 and of DS 327 art. 124; outcome of the 2026 proceedings; whether an evidence-only meter needs SEC certification | SEC; BCN |
| VA-19 | Laboratories accredited for AC and DC energy; status of the Universidad de Concepción laboratory; whether a general legal-metrology statute exists; whether INN accredits validation and verification bodies; how references to IAF or ILAC signatories are read after 1 January 2026 | INN; BIPM database; the successor accreditation body |
| VA-20 | Text of Ley 21.855; the Agency's council; regulations of Ley 21.719; official text of Ley 19.628 arts. 4, 6, 12 and 23; whether household generation profiles are personal data; the consent a pilot needs before the amended law starts; hashes and salted commitments on a public ledger after a deletion request | Diario Oficial; BCN; data-protection counsel; the Agency |
| VA-21 | HuellaChile: instruments accepted after Res. Ex. 61/2026; requirements of Res. Ex. 6690 | Ministerio del Medio Ambiente |
| VA-22 | Ley 21.455: art. 41 and art. 30 regulations; DS 32/2024; green tax after Ley 21.850; review of DS 4/2023; text of SMA Res. Ex. 2540 | Ministerio del Medio Ambiente; SMA; Diario Oficial |
| VA-23 | Official factor values for 2024 and 2025 and the residual factors; whether Chile appears in I-TRACK's residual-mix dashboard | Ministerio de Energía; HuellaChile; I-TRACK |
| VA-24 | Whether production serves commit `78e8e3c`; whether Ley 19.799 art. 5 No. 2 applies to QWATT records (doc 09) | Founders; counsel |
| VA-25 | Not researched: whether Chilean financial-market, consumer-protection or advertising rules bear on the legacy testnet assets, on the token and revenue wording still public in the repository (doc 02), or on environmental claims made on the site | Chilean counsel; the regulators counsel names |
| VA-26 | Not researched: the decree in force on Chile's official time and its seasonal changes; the time base of distributor billing data and of each Coordinador series; the tolerance for settlement-meter synchronisation | Diario Oficial; BCN; the distributor; Coordinador; CNE |
| VA-27 | The ERNC balance and voluntary claims: whether generation recognised in the Coordinador's ERNC balance may also be traced in RENOVA or carry an I-REC(E), and how each scheme states it | Coordinador; I-TRACK country report; Green-e's Chile standard |
