# R8 — Registries: integration capabilities, issuer evidence, double-issuance controls, blockchain prior art

Research date 2026-12-30 (UTC). Nothing in `the QWATT repository` or `the qwatt-soroban repository` was modified; no Stellar transaction was sent.

## 0. Method and limits

- **Tags.** `[F]` fetched or read by me. `[S]` seen only as a WebSearch result summary: the wording, including text inside quotation marks, is the search tool's rendering of the page and must be re-read in the primary document before anyone relies on it. `[M]` memory, not re-confirmed. `[I]` my inference. IDs point to the Source Register (§9).
- **Network limit.** WebFetch could open GitHub only. `www.trackingstandard.org` and `www.coordinador.cl` failed with `ENOTFOUND`; after two failures I stopped probing other hosts. Those hosts, and xpansiv.com, evident.app, energytag.org, aib-net.org and pjm-eis.com, have to be allowed in the session's network settings before the primary documents can be opened. Consequence: every I-TRACK, Xpansiv/Evident, RENOVA, AIB, EnergyTag and PJM statement below is `[S]`.
- **BCN.** `curl` to `www.bcn.cl` returned HTTP 401 and WebFetch returned only the JavaScript shell. One retry with a browser User-Agent was blocked by the session's permission system and I did not pursue it. Resolución Exenta 61 (2026) is therefore `[S]`.
- **What is `[F]`.** The GitHub repositories of M-RETS, Energy Web Origin and Project Origin; the two QWATT repos; a sibling stream's local copy of Ley 20.257. My copies are in `study-workspace/findings/r8-evidence/`.

## 1. Bottom line

1. `[I]` In none of the registries reviewed did I find a rule that accepts a third party's ledger as the source of an attribute. Issuance rests on an issuer's verification and the registry's governance. Under the I-TRACK standard the roles open to a software or evidence provider are named ones: Registrant (or its service provider), accredited Platform Operator, Labelling Authority with a Board-approved Verification Label, and a "Data Verifier" that appears in the fee memos (definition TO VERIFY).
2. Documented public API: M-RETS (`[F]` F2) and NAR/TIGR (`[S]` S47). PJM-GATS offers API use under a signed consent form (`[S]` S46b). The Xpansiv (Evident) I-REC Registry has an API, and I-TRACK guidance on it was updated 30-01-2026, but I found no public endpoint reference; access depends on registry role, contracts and fees (`[S]` S01–S03, S08, S09). RENOVA: no API found. AIB hub, Grexel, CertiQ: unknown.
3. Chile has two voluntary systems: I-REC(E), issued by SCX, and RENOVA, run by the Coordinador Eléctrico Nacional (CEN). The I-TRACK Chile report (v2.0, March 2026) says registrants must choose one for the same generation and sign a declaration with each issue request (`[S]` S10). I found no evidence of a data cross-check between the two. TO VERIFY.
4. Double issuance across registries is controlled by declarations, contracts, issuer checks, registry-to-registry agreements and residual-mix accounting. The documented failures concern double claiming and overlapping schemes (Iceland 2023; China 2024–25). I found no adjudicated case of one MWh issued in two registries.
5. Prior art: the projects still operating attach to a recognized registry or are run by the issuing body (Powerledger on M-RETS; Cero Trade on the Evident registry; Flexidao and Granular Energy as EnergyTag-accredited issuers; Energinet's Project Origin). Energy Web Origin has been superseded (`[F]` F3). An Oxford Institute for Energy Studies paper (Dec 2026) reports that none of the peer-to-peer platforms it tracked reached scale (`[S]` S75).
6. QWATT's current public wording ("not a certificate, a REC or a carbon credit", `[F]` F5) is consistent with these findings.

## 2. Fixed blocks per framework

### 2.1 International Attribute Tracking Standard, I-REC(E) Code, Xpansiv (Evident) I-REC Registry

- **Purpose.** The I-TRACK Foundation (formerly the International REC Standard Foundation; rename effective December 2023, `[S]` S06b) owns the Standard and accredits the entities operating under it. The I-REC Code for Electricity governs issuing, transferring and redeeming I-REC(E) (`[S]` S07). Evident acts as Code Manager and Registry Operator (`[S]` S70, a third-party page). Xpansiv announced the acquisition of Evident in November 2025; a 29 Jul 2026 press release places the registry under the Xpansiv brand, with governance remaining with I-TRACK (`[S]` S20, S20b).
- **Geographic applicability.** Countries authorised after an I-TRACK country assessment. Chile: Country Assessment Report v2.0, March 2026; local issuer Santiago Climate Exchange (SCX), issuer since 2018 by its own account (`[S]` S10, S25). Contrast: issuance in China ended (stop date 31 March 2025, production to 31 Dec 2024) after the authorities made the domestic GEC the sole instrument (`[S]` S23, secondary sources).
- **Status and version.** Standard v1.1, revision date 1 April 2025 (S06). I-REC Code for Electricity v1.13, release 12 June 2025, the latest I found (S07). Forms SF-02 and SF-04 (v1.2.1) hosted by Xpansiv under an October 2026 upload path (S12, S13). Fee memos for 2026 (v2.4) and 2027 (v1.3, titled "I-TRACK(E)/I-REC(E)") (S08, S09). All `[S]`. Whether a Code revision takes effect on 1 Jan 2027: TO VERIFY.
- **Mandatory or voluntary.** Voluntary private standard. The Chile report describes "a voluntary market, with no specific regulations limiting the issuance of I-RECs" (`[S]` S10).
- **Applies to QWATT directly?** No, unless QWATT takes a role. Note: the Evident Participant terms (clause 7.1.6) restrict using I-REC(E) trade or redemption "to create digital currency or other tradable products" unless the company gives explicit permission (`[S]` S16; full text TO VERIFY).
- **Accredited/authorized organization required?** Yes for Code Manager, Registry Operator, Issuer and Platform Operator (`[S]` S07). The 2026 guidance names Code Manager, Issuer and Registry Operator as the three mandatory roles (`[S]` S02).
- **Creates market-recognized attributes?** Yes. HuellaChile (Ministry of Environment) accepts I-REC certificates (`[S]` S38). I-TRACK statistics to 1 Dec 2026 list Chile among countries with more than 10 million certificates issued (`[S]` S21).
- **Technical requirements QWATT should implement.** Data and documents that map to SF-02 and SF-04 (§4); volumes to 0.000001 MWh, the increment the registry accepts (`[S]` S14, S15); an evidence class per period (settlement, non-settlement, other); no document that could pass for a registry Redemption Statement (§3).
- **Enacted vs proposed.** Private rules, not law. In force: Standard v1.1, Code v1.13, 2026 fees. Announced: 2027 fee memo.

**Third-party roles under this framework**

- *Platform Operator.* Defined in the Standard as an entity providing and operating a Platform "that provides functions that extend the functionality of a Registry" (`[S]` S06). Another I-TRACK product code states that "Platforms do not constitute a primary record" (`[S]` S06c); whether the I-REC(E) Code uses the same words is TO VERIFY. Accreditation by I-TRACK is required, is "subject to periodic review" and can be revoked. Route: a Preliminary Report Form sent to the secretariat and a Platform Operator Accreditation Agreement. Fees from 1 Jan 2026: EUR 15,000 in year 1 and EUR 5,000 per year afterwards, excluding taxes (`[S]` S04). Certificates held in platform accounts "can only be managed via the third-party Platform" (`[S]` S15). Operators listed by I-TRACK per the search rendering: Astana International Exchange, Bravowhale, Cero Trade, FOTON, InterOpera, NetZero, REDEX, Sustainiam, UGT Platform (`[S]` S05; list TO VERIFY).
- *Verification Label.* "A Labelling Scheme that provides a supplementary or separate methodology used by Issuers as supporting evidence for Facility Verifiers or Production Auditors." Labelling Authorities and Schemes "do not need to undergo Accreditation" but need approval from the I-TRACK Board (`[S]` S19b). The first approved label belongs to REDEX and targets devices under 250 kW. I-TRACK's page says approved labels collect and verify data through a standardised methodology that issuers can use to approve requests in bulk; REDEX says the same of its own automated processes (`[S]` S19, S19c; the latter a vendor claim). Criteria, fees and approval date: TO VERIFY.
- *API user.* "Evident can accommodate API integration for all registry users" (`[S]` S03). "Each user function receives separate API keys", and the function determines the services, contracts and fee structure (`[S]` S01).

### 2.2 RENOVA (Coordinador Eléctrico Nacional, Chile)

- **Purpose.** CEN's registry of the voluntary market for renewable attributes in the national system. It traces supply contracts between generators and free (unregulated) customers; it works as an "electronic wallet" ("billetera electrónica"); each attribute is 1 MWh; generator and customer must agree the quantity transferred; CEN issues the customer a certificate and provides a residual emission factor (`[S]` S30, S31, S33, S34).
- **Geographic applicability.** Chile, Sistema Eléctrico Nacional.
- **Status and version.** Official launch April 2021 after a trial; one source says it began operating in 2019 (`[S]` S36, S35b). Sources call it blockchain-based and name no platform or vendor (`[S]` S30, S35b). User guide dated 18 May 2023; Terms of Use 2022 (S31, S32). 2023 balance: contracts of 206 companies, 19,991 GWh (`[S]` S35). No version numbering found.
- **Mandatory or voluntary.** Voluntary (`[S]` S35).
- **Applies to QWATT directly?** No. The users described are generators and free customers. Eligibility of small distributed generation, net-billing and regulated customers: TO VERIFY.
- **Accredited/authorized organization required?** No third-party issuer or operator role found. CEN operates it; the Terms of Use describe CEN as an autonomous public-law corporation governed by Ley 20.936 (`[S]` S32).
- **Creates market-recognized attributes?** Inside Chile, for the programme found: HuellaChile accepts contracts registered in RENOVA and recommends RENOVA's residual factor (`[S]` S38, S30). Recognition outside Chile: not established.
- **Technical requirements QWATT should implement.** None by integration: I found no API or third-party submission channel. Launch coverage says the platform has no cost to users (`[S]` S36, S36b). A sibling stream reports a separate CEN public data API, not checked by me (`study-workspace/findings/r2-renova-irec-latam.md:41`). QWATT should record, per device and interval, whether the generation is traced in RENOVA.
- **Enacted vs proposed.** RENOVA is a CEN platform; I found no statute creating it. Enacted and adjacent: Ministry of Energy Resolución Exenta 61 (Diario Oficial 44.561, 29 Sep 2026) sets the methodology for the operational and residual emission factors and mentions the commitment to strengthen RENOVA (`[S]` S37, S37b). Proposed, status unknown: a legislative committee report of about 2022 describes a bill that would require CEN to keep traceability information systems (`[S]` S42). Separate statutory instrument: Art. 150 bis LGSE (Ley 20.257, text as enacted in 2008) creates the ERNC quota, transfers of surpluses and a "registro público único" of obligations, injections and transfers (`[F]` F6); the current consolidated text belongs to the Chilean-law stream.

### 2.3 M-RETS (organization renamed CleanCounts)

- **Purpose.** Tracking system issuing one certificate per MWh, with transfers, retirements and imports/exports (`[F]` F1). The organization rebranded as CleanCounts; "M-RETS" remains the system's name (`[S]` S45b).
- **Geographic applicability.** North America. Generators elsewhere "may request to use M-RETS subject to the approval of the M-RETS Board" (`[F]` F1).
- **Status and version.** Operating Procedures on GitHub, repository updated 22 Dec 2026. REC API v1.3.0, 24 June 2020: "Our entire REC API is now available for full use in prod" (`[F]` F1, F2).
- **Mandatory or voluntary.** Use is by subscription; certificates serve compliance programmes and voluntary claims (`[F]` F1).
- **Applies to QWATT directly?** No. It is the best-documented reference design found.
- **Accredited/authorized organization required?** A registered organization with a General Subscription; generation data from a Control Area Operator, a Qualified Reporting Entity or a Self-Reporting Generator (`[F]` F1, F2).
- **Creates market-recognized attributes?** Yes in North America; not for Chile.
- **Technical requirements worth mirroring.** CSV layouts: monthly (generator ID, reporting unit ID, vintage MM/YYYY, start, end, total MWh) and hourly (date, hour 1–24, kWh; "All hours for the total reporting period must Accounted for or the file will be rejected" [sic]). Upload windows: 62 days above 150 kW, one year for 1–150 kW. Meter fields: revenue meter ID, manufacturer, type, last certification (`[F]` F1).
- **Enacted vs proposed.** Private operating procedures in force.

### 2.4 PJM-GATS

- **Purpose.** Generation Attribute Tracking System of PJM Environmental Information Services (`[S]` S46).
- **Geographic applicability.** PJM region; the rules also address non-PJM generators (`[S]` S46c). Not Chile.
- **Status and version.** Operating; Operating Rules revision and date TO VERIFY. Hourly certificates since 2023 per a third-party article (`[S]` S46e; PJM information sheet S46d).
- **Mandatory or voluntary.** Account-based; `[M]` used for state programmes and voluntary claims (M1).
- **Applies to QWATT directly?** No.
- **Accredited/authorized organization required?** A GATS account. API use needs the signed "Schedule H: Consent of Application Program Interface User" and testing in the GATS test environment (`[S]` S46b).
- **Creates market-recognized attributes?** Yes in its footprint.
- **Technical requirements worth mirroring.** CSV upload with no missing months and whole-number values; processed generation "cannot be updated" (`[S]` S46, S46c).
- **Enacted vs proposed.** Private operating rules in force.

### 2.5 AIB, EECS and national GO registries (Grexel, CertiQ and others)

- **Purpose.** European Energy Certificate System for guarantees of origin (GOs), with the AIB hub for transfers between national registries (`[S]` S55).
- **Geographic applicability.** Europe: an AIB presentation reports 30 countries connected and almost 23,000 account holders (`[S]` S59b). Not Chile.
- **Status and version.** EECS Rules Release 8 v1.10, 22 May 2025 (`[S]` S55); later release TO VERIFY. European Residual Mixes 2025, final results dated 26 May 2026 (`[S]` S56).
- **Mandatory or voluntary.** GOs are a statutory instrument (RED II, Directive 2018/2001, Art. 19, as cited by AIB; `[S]` S56b). EECS is the AIB's own scheme.
- **Applies to QWATT directly?** No.
- **Accredited/authorized organization required?** Yes: national issuing bodies. Joining the hub requires a participant agreement and an AIB audit (`[S]` S59b).
- **Creates market-recognized attributes?** Yes in Europe.
- **Technical requirements.** None for QWATT. Ireland's registry runs on Grexel's G-REX, where account holders log in (`[S]` S59); an account-holder API for G-REX or CertiQ was not found.
- **Enacted vs proposed.** EU directive and national law (enacted) plus AIB rules (private).

### 2.6 EnergyTag Granular Certificate (GC) Scheme Standard

- **Purpose.** Voluntary standard for hourly or sub-hourly certificates. The GC Issuer is the body that ensures avoidance of double counting. Three configurations: #1 the existing EAC issuing body becomes the GC issuer, #2 a GC scheme supplements an EAC scheme under its oversight, #3 an independent GC scheme (`[S]` S60).
- **Geographic applicability.** Global.
- **Status and version.** Version 2; a March 2024 article says EnergyTag had "just released" it; official date TO VERIFY (S60, S60b). Issuer accreditation process document "last reviewed 08-June-2026" (S62). GC Registry API Specification V2 published; contents not seen (S63). All `[S]`.
- **Mandatory or voluntary.** Voluntary.
- **Applies to QWATT directly?** Only if QWATT sought accreditation as a GC issuer.
- **Accredited/authorized organization required?** For accredited status, yes: independent assessment. Listed: Energinet DataHub A/S (Configuration 1, Denmark), Flexidao SES S.L.U and Granular Energy (Configuration 3) (`[S]` S61, S61b).
- **Creates market-recognized attributes?** Not by itself. Whether the Standard requires the underlying certificate to be cancelled or immobilised: `[M]` M1, TO VERIFY.
- **Technical requirements QWATT should implement.** Keep hourly or finer interval records with UTC bounds so that a later mapping to the GC API specification stays possible.
- **Enacted vs proposed.** Voluntary guidance. Related and unfinished: the GHG Protocol Scope 2 revision; the consultation summary of August 2026 reports low support for hourly matching and deliverability as proposed (`[S]` S86).

### 2.7 Vendors and projects (not standard-setters): what each is today

| Name | What it is today | Evidence |
|---|---|---|
| Granular Energy | Certificate-management software vendor; EnergyTag-accredited GC issuer (Configuration 3); joint matching product with Xpansiv, April 2026 | `[S]` S61, S64 (vendor claims) |
| Flexidao | Hourly matching and certificate software; EnergyTag-accredited GC issuer (Configuration 3); a 2026 trade article still titles it an "energy blockchain startup" | `[S]` S61, S69 |
| Energy Web | Origin SDK "has been replaced by Green Proofs" (docs commit 10 Aug 2026); previous commit 14 Feb 2023. A third-party review reports a 2025 move to "Energy Web X", a Polkadot parachain | `[F]` F3; `[S]` S65, S65b |
| LevelTen Energy | Funds registries through a "Registry Acceleration Fund" with the GC Trading Alliance; its press boilerplate says granular certificate trading will be added to its platform | `[S]` S50 (press release) |
| Project Origin (Energinet and partners) | Open-source federated registry, wallet and verifier for granular certificates, with a Pedersen-commitment library; repositories updated Dec 2026 | `[F]` F4 |
| RegistryOS | Proposal by Clean Incentive, Inc. to the LF Energy sandbox (10 March 2026) for open-source registry software | `[S]` S66 |
| Cero Trade (Santiago) | I-TRACK-accredited Platform Operator since 31 July 2025; custody in accounts within the Evident registry; hashes of selected transactions on Arbitrum as "audit trail, not for custody or value transfer" | `[S]` S17, S18 |
| REDEX (Singapore) | Accredited Platform Operator; holder of the first approved Verification Label | `[S]` S19, S19c |

## 3. (a) Integration capability matrix

| Registry | Public API | Access conditions | Bulk / CSV | Evidence accepted | Issuance request | Retirement record |
|---|---|---|---|---|---|---|
| Xpansiv (Evident) I-REC Registry | Exists; no public endpoint reference found. A third-party client last changed in April 2022 shows token, organisation, device, issue, file, beneficiary, transfer and redemption endpoints (`[F]` F3b); the current API may differ | Registry role and contracts. 2026 memo: charge per call above 10,000 calls a year. 2027 memo: option of a flat EUR 10,000 a year including 100,000 calls; "Data Verifier" one-time implementation fee EUR 50,000 (`[S]` S08, S09; extracted tables garbled) | None found for issue or redemption requests (forms in the registry UI). Production groups use template SF-02B (`[S]` S14, S15) | Settlement metering data preferred; other evidence needs a stated reason or prior approval, and an independent Production Auditor at the registrant's cost (`[S]` S07, S13) | Device approved → Issue Request with files, SF-04 and SF-04A → issuer review → credit to the nominated trade account. January–June production by 31 May of the next year, July–December by 30 September (`[S]` S14) | Registry-generated Redemption Statement with QR code and verification key. "Only Redemption Statements produced within the Registry are valid for disclosure purposes" (`[S]` S15) |
| RENOVA | None found | Generators and free customers (`[S]` S31) | Unknown | Not documented in what I could read. `[I]` CEN uses its own metering and settlement data | Generator and customer agree transfers inside the platform (`[S]` S31) | CEN certificate to the customer (`[S]` S33) |
| M-RETS | Yes: Swagger and Postman files; `X-Api-Key` header; 10 calls per 5 seconds (`[F]` F2) | General Subscription; sandbox on request (`[F]` F2) | Yes: CSV, monthly or hourly (`[F]` F1) | Reporting-entity data; M-RETS "reserves the right to audit" (`[F]` F1) | Upload → automatic validation → whole-MWh issuance, at most monthly per unit (`[F]` F1) | Retirement account and reason; the reason cannot be changed afterwards except by variance (`[F]` F1) |
| PJM-GATS | By consent form (`[S]` S46b) | Account; test environment first | Yes: CSV (`[S]` S46) | Not established | Not established | Retirement in account; conversion to hourly certificates at retirement (`[S]` S46e) |
| NAR / TIGR (Xpansiv) | Yes: public OpenAPI; OAuth2 password grant (`[S]` S47) | Credentials issued by the registry administrator | Not checked | Not checked | Not checked | Retirement endpoints listed |
| AIB hub / G-REX / CertiQ | Unknown | Account holder in a national registry | Unknown | National rules | National issuing body | Cancellation statement; certificates "Cancelled only once" (`[S]` S55) |

## 4. (d) Evidence an I-REC(E) issuer typically asks for

Device registration (form SF-02 plus attachments):

- Registrant's Declaration (SF-02A); Owner's Declaration (SF-02C) and proof of the owner where the registrant is not the owner; Production Group template (SF-02B) for grouped devices (`[S]` S12, S24).
- Single-line electrical diagram in standard notation covering every point of generation and consumption behind the common connection (`[S]` S07). One issuer-side FAQ asks that the diagram show the device name and preferably be in English (`[S]` S24b).
- Photographs, commissioning date, capacity in MW, energy source, meter or measurement IDs, number of generating units, and whether the facility ever received public funding (`[S]` S12, S12b, S24).
- Other SF-02 fields I recall (expected form of volume evidence, on-site consumers, other schemes the facility is registered under): `[M]` M1, TO VERIFY on the current form.
- Chile, per SCX's FAQ: signed contract adhering to the I-REC Standard, registration form, legal representative's powers no older than 30 days; for an on-site device serving one customer, sales invoices and the customer contract. The FAQ also says an I-REC cannot be issued without the avoided emissions, and the applicant confirms entitlement to them (`[S]` S25; page may be dated).

Issuance (form SF-04):

- Evidence class: settlement metering data, non-settlement metering data, or measured volume transfer documentation; the Production Auditor signs that there is no material reason to doubt the evidence (`[S]` S13).
- Issuing Declaration (SF-04A) with every request; a meter calibration report where non-settlement metering is used (`[S]` S14, S24).
- Chile: a signed declaration with each request that the electricity "has not been and will not be submitted under another attribute system" (`[S]` S10).
- Issuers can ask for more: in the Philippines, devices commissioned in or after 2009 need more than SF-02A and SF-02C (`[S]` S27).

Cost context (`[S]` S08; two search extractions disagree on whether the figure is a registration or a renewal fee): USD 117.70 for a single device under 250 kW, five-year validity; issuance USD 0.03 per MWh. Platts assessed Chilean I-RECs at 44 cents/MWh (vintage 2024) and 65 cents/MWh (vintage 2025) on 5 August 2025 (`[S]` S18). `[I]` If USD 117.70 is the registration fee, it equals the market value of about 180–270 MWh. With a 20% capacity factor (my assumption) a 10 kW device produces about 88 MWh in five years and would not recover the fee; a 250 kW device produces about 2,190 MWh and would. SCX's own tariff was not found. I-TRACK's default issuer made registration free for devices under 250 kW where there is access to digital meter information (`[S]` S08c; applicability in Chile TO VERIFY).

## 5. (c) How double issuance is prevented in practice

- **Rule in the product code.** No I-REC(E) may be issued where "another certificate or similar instrument relating to any attributes included within the I-REC(E) specification for the respective unit of electricity currently exists" (`[S]` S07).
- **Declarations and contracts.** SF-02A, SF-02C, SF-04A. In Chile, SCX's adherence agreement has double-counting clauses with penalties, and "from the prospecting phase onwards, companies are informed that they must choose between I-REC(E) certification and RENOVA" (`[S]` S10). M-RETS: the registrant "must attest that this Unit is not registered in any other Registry" (`[F]` F1).
- **Country-level exclusions.** The India assessment bars I-REC(E) for production under the domestic obligation and certificate schemes; issuance in China ended (`[S]` S10b, S23).
- **Registry-to-registry agreements.** M-RETS imports only from a "Compatible Certificate Tracking System", by conversion: the certificate is retired in the exporting system and re-created with a serial identifying its origin; "the cooperative agreements between the tracking systems handle how to prevent double counting"; extra attestations apply to NC-RETS and ERCOT (`[F]` F1). In Europe transfers pass through the AIB hub (`[S]` S55).
- **Residual mix.** AIB warns that tracking systems for which it has no statistics "cannot be reflected in the residual mix and are therefore likely to lead to double counting" (`[S]` S56). I-TRACK announced a residual-mix dashboard for I-REC(E) markets (`[S]` S22, title only). Chile: residual factor under the September 2026 ministerial methodology (S37). Whether that factor deducts I-REC(E)-certified generation: TO VERIFY.
- **Single final use.** Redemption or retirement is irreversible and names a beneficiary or reason (`[S]` S15; `[F]` F1).

Documented cases:

- **Iceland, 2023.** AIB suspended GO exports on 27 or 28 April 2023 over suspected double counting: large consumers had claimed renewable power while the GOs were exported. The suspension was lifted conditionally on 1–2 June 2023 with a report due by 1 October (`[S]` S58, S58b). Outcome of that report: TO VERIFY.
- **China, 2024–25.** Coexistence of GEC and I-REC was treated as a double-issuance risk (`[S]` S23).
- **"Hidden ex-domain cancellations".** AIB (2026) describes cancelling in one domain and disclosing in another as a high risk of double counting (`[S]` S57).
- **United States.** An FTC staff letter concerning Green Mountain Power describes double counting through multiple sales of one REC or through renewable claims on power whose RECs were sold (`[S]` S80). A law-review article notes that registries without agreements do not communicate, and that "little evidence exists" of one REC sold on two registries (`[S]` S79).

## 6. (b) Prior art and lessons

| Project | What it did | Status found | Lesson |
|---|---|---|---|
| Energy Web Origin → Green Proofs | Open-source toolkit for certificates, with a client for the I-REC registry API | Superseded (§2.7, `[F]` F3) | It integrated with the recognized registry and did not replace it; the client was last changed in April 2022 |
| Powerledger TraceX | REC marketplace linked to M-RETS accounts | Integration reported as live; operations moved to Solana per secondary sources (`[S]` S68, S68b) | The registry stays the system of record; the chain was replaceable |
| WePower | 2018 pilot tokenising Estonian grid data | Token delisted from Bitfinex on 26 March 2021 (`[S]` S83); corporate outcome TO VERIFY | Tokenised data without a registry or off-taker role |
| SolarCoin | Token rewarding solar generation | Still listed, thin trading, inconsistent price data (`[S]` S87); foundation status TO VERIFY | `[I]` No registry or reporting framework recognised it |
| Electron (UK) | `[M]` Early blockchain positioning (M1) | Flexibility-market platform used by SSEN (`[S]` S85); a search summary also reports SP Energy Networks moving to it in March 2026 | Continued by selling software to regulated network operators |
| LO3 Energy / Brooklyn Microgrid | Virtual peer-to-peer marketplace | A 12-month sandbox of December 2019 covered attribute trading only; a 2025 follow-up found the marketplace no longer operating (`[S]` S75 and secondary sources including S84) | Only utilities and retail providers could sell energy |
| CEN RENOVA; CNE "Energía Abierta" (2018); Transelec "Pulse" (2021) | Chilean blockchain-labelled traceability or notarisation | RENOVA operating, platform not named (§2.2). CNE used blockchain "como un notario digital". Pulse status TO VERIFY (`[S]` S30, S40, S39) | `[I]` RENOVA's standing comes from CEN's role and data |
| Hedera Guardian "iREC" policy | Demo policy for tokenising RECs "in accordance with the I-REC Standard" | Demo documentation; no I-TRACK endorsement found (`[S]` S70) | A methodology on a ledger is not an accreditation |

From §2.7: Flexidao and Granular Energy gained standing through an assessed standard; Cero Trade shows the pattern accepted for a Chilean operator, hashes as audit trail with custody in the registry.

Critiques and constraints:

- **Oracle problem.** A ledger preserves what was entered and does not establish that it is true. RECS International published an opinion paper on blockchain on 28 August 2019; a 2018 Energy Bar Association paper says "Blockchains are not a panacea" (`[S]` S77, S78; full texts not read). IRENA's 2019 brief and Andoni et al. (2019) are the standard surveys (`[S]` S76, S82; contents not re-read).
- **Registry terms.** Clause 7.1.6 (§2.1). An I-TRACK statement on tokenisation was not found.
- **Commercial outcome.** OIES Insight 185 (Dec 2026): of 239 startups mapped in 2021, sixteen aimed at peer-to-peer or local markets; none reached scale, one became insolvent, two survived by changing model; failures were mostly commercial rather than regulatory (`[S]` S75).
- **Emerging, not adopted.** An individual Internet-Draft (version -01, October 2026) defines hardware-rooted attestation tokens for electricity generation; it is not a working-group document (`[S]` S67).

## 7. Implications for QWATT

**Implement**

1. An evidence export an issuer can consume without re-keying: a device dossier following SF-02 (location, technology, capacity, commissioning date, meter make, serial and calibration date, single-line diagram, photographs, owner and registrant declarations, each stored with its hash) and per-period production with UTC bounds, an explicit evidence class and MWh to six decimals. The registry's smallest issue increment, 0.000001 MWh, equals QWATT's 1 Wh resolution (`[F]` `soroban:README.md:64-66`). Offer CSV in the monthly and hourly layouts M-RETS documents.
2. A claim-status field per device and interval (none, I-REC(E) requested or issued, RENOVA, other) with the signed declaration behind it, and a refusal rule: no QWATT retirement record for intervals claimed elsewhere. The contract's contiguous-range rule prevents double use inside QWATT only (`[F]` F5).
3. Keep public-chain use to hashes as an audit trail.
4. Keep interval data at hourly or finer resolution.
5. Write the verification methodology as a standalone document, so it can be put to an issuer as supporting evidence or submitted for a Verification Label.

**Must not claim**

- That a QWATT record is an I-REC, REC, GO, RENOVA attribute or any certificate, or that it can back a renewable-supply claim: HuellaChile lists I-REC, Green-e, RENOVA and Pulse (`[S]` S38), and Scope 2 market-based claims are covered by the GHG stream. `[I]` The unit definition "1 QWATT = 1 MWh" (`soroban:README.md:64`) mirrors the one-certificate-per-MWh convention, so the non-certificate wording has to stay next to every place the unit is shown.
- Recognition by, integration with or accreditation from I-TRACK, Xpansiv/Evident, SCX, CEN, HuellaChile or EnergyTag. Neither repo names a registry or contains registry integration code: a case-sensitive search for these names matched only a vendored SDK file (`[F]` F5).
- That anchoring prevents double counting across registries or proves that generation occurred; the relay trust gap is disclosed as open (`[F]` F5).
- That a QWATT statement is a redemption or retirement statement of any registry.
- That any accreditation or label will be granted.

**Needs an external party**

- Recognized attributes in Chile: the device owner as Registrant, SCX as issuer, the Xpansiv I-REC Registry, and a Production Auditor where the data is not settlement data; or CEN for RENOVA.
- Platform Operator accreditation or Verification Label approval: the I-TRACK Foundation Board.
- Any on-chain representation tied to I-REC(E) trade or redemption: explicit permission from the registry operator.
- Settlement-grade data: CEN or the distribution company.

## 8. TO VERIFY

1. Full text of the I-TRACK API and Platform Operator guidance (S01, S02): which user functions get API keys, contracts, sandbox, whether a service provider may act for a Registrant. I-TRACK secretariat; Xpansiv I-REC Registry helpdesk.
2. Fee memos 2026 and 2027: API pricing, the "Data Verifier" definition and tariff, whether device and metering data must arrive by API in that case, small-device and production-group fees, the "I-TRACK(E)" naming. Read S08 and S09; ask Xpansiv.
3. Verification Label: criteria, application form, fees, approval date and scope of the REDEX label. I-TRACK secretariat.
4. Exact wording of Participant terms clause 7.1.6, and whether a non-transferable on-chain record that references a redemption needs permission. Xpansiv (Evident) legal.
5. SCX: current device checklist; accepted production evidence for PMGD, net-billing and behind-the-meter devices; whether CEN settlement data is accepted directly; tariff; auditor requirements. Ask SCX.
6. RENOVA: API or third-party data submission, eligible participants, blockchain platform and vendor, legal basis, and whether CEN and SCX exchange data or rely on declarations only. Ask CEN's RENOVA team and SCX.
7. Resolución Exenta 61 (Diario Oficial 29-09-2026): full text; whether the residual factor deducts I-REC(E)-certified generation. Read S37; ask the Ministry of Energy.
8. Whether I-REC Code v1.13 is still current, and whether I-REC(E) supports hourly issuance in Chile (EnergyTag's FAQ says the I-REC Standard is "enabling hourly Granular Certificates in over 50 countries", `[S]` S61c). I-TRACK.
9. SF-02 fields marked `[M]`. Download the current form (S12).
10. EnergyTag: publication date of Standard V2, the rule on the underlying certificate, content of the API specification. EnergyTag.
11. AIB hub, Grexel and CertiQ account-holder APIs; current EECS Rules release. AIB and the registry operators.
12. PJM-GATS current Operating Rules revision and API specification. PJM EIS.
13. Corporate outcomes of WePower (Lithuanian Register of Legal Entities, code 304449091 per `[S]` S83b), LO3 Energy and the SolarCoin Foundation; Electron's blockchain history; the firms named in OIES Insight 185 (read S75).
14. Current status of Pulse (Transelec) and of the Energy Web X migration. Transelec; Energy Web.
15. Chile I-REC volumes and prices for 2026. I-TRACK monthly statistics; S&P Global Platts.
16. Outcome of the October 2023 Landsnet report to AIB. AIB.
17. Current consolidated Art. 150 bis LGSE and its interaction with voluntary attributes. Chilean-law stream; CEN.
18. Status of the bill on CEN traceability systems (S42). Cámara de Diputadas y Diputados.

## 9. Source register

All rows verified 2026-12-30. "TO VERIFY" in the date column means no date was established. Every S-row URL appeared in a search result of this session; F6's URL comes from the header of a local copy.

| ID | Title | Publisher | URL | Publication/version date | Date verified | Retrieval status |
|---|---|---|---|---|---|---|
| F1 | M-RETS Operating Procedures (`index.md`) | CleanCounts / M-RETS | https://github.com/mrets/Operating-Procedures | repository updated 2026-12-22 | 2026-12-30 | FETCHED |
| F2 | M-RETS API docs (`api-docs/`: getting-started, authentication, rate-limits, versioning, release_notes) | CleanCounts / M-RETS | https://github.com/mrets/Operating-Procedures/tree/master/api-docs | release notes to v1.3.0, 2020-06-24 | 2026-12-30 | FETCHED |
| F3 | Origin repository: README, commit log, commit 50d19b0 | Energy Web Foundation | https://github.com/energywebfoundation/origin | commits 2023-02-14 and 2026-08-10 | 2026-12-30 | FETCHED |
| F3b | `IRECAPIClient.ts` and its commit history | Energy Web Foundation | https://github.com/energywebfoundation/origin/commits/master/packages/traceability/issuer-irec-api-wrapper/src/IRECAPIClient.ts | 2021-02-03 to 2022-04-28 | 2026-12-30 | FETCHED |
| F4 | Project Origin organization page | Project Origin (Energinet and partners) | https://github.com/project-origin | repositories updated 2026-12 | 2026-12-30 | FETCHED |
| F5 | QWATT repos: `terminos.html:95`, `constancia.html:122`, `comprobar.html:148`; `qwatt-soroban/README.md:9-10,64-66`, `docs/THREAT-MODEL.md:36,39,40`; case-sensitive search of both repos for registry names | QWATT | local: the QWATT repository, the qwatt-soroban repository | as on disk | 2026-12-30 | FETCHED |
| F6 | Ley 20.257, Art. 150 bis: local copy made by sibling stream r1 (`findings/r1-evidence/CL-270212_ley20257.md:36-46`); BCN page not opened by me | Biblioteca del Congreso Nacional (per file header) | https://www.bcn.cl/leychile/navegar?idNorma=270212 | 2008-04-01 | 2026-12-30 | FETCHED (local copy only) |
| S01 | Guidance on API use and Platform Accreditation (resource page) | I-TRACK Foundation | https://www.trackingstandard.org/resource/guidance-on-api-use-and-platform-accreditation/ | updated 2026-01-30 | 2026-12-30 | SNIPPET |
| S02 | Guidance for API users and Platform Operators 2026 | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/Guidance-for-API-users-and-Platform-Operators_2026.pdf | 2026 | 2026-12-30 | SNIPPET |
| S03 | Guidance for API Integration with Evident Registry for I-REC(E) | I-TRACK Foundation | https://www.trackingstandard.org/guidance-for-api-integration-with-evident-registry-for-i-rece/ | June 2023 | 2026-12-30 | SNIPPET |
| S04 | Platform Operators | I-TRACK Foundation | https://www.trackingstandard.org/platform-operators/ | fees from 2026-01-01 | 2026-12-30 | SNIPPET |
| S05 | Accredited Entities | I-TRACK Foundation | https://www.trackingstandard.org/accredited-entities/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S06 | The International Attribute Tracking Standard v1.1 | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/The-International-Attribute-Tracking-Standard-version1.1.pdf | revision 2025-04-01 | 2026-12-30 | SNIPPET |
| S06b | The International REC Standard Foundation becomes the International Tracking Standard Foundation | I-TRACK Foundation | https://www.trackingstandard.org/expanding-our-mandate-beyond-electricity-the-international-rec-standard-foundation-becomes-the-international-tracking-standard-foundation/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S06c | I-REC (HX) Product Code V1.0 | I-TRACK Foundation (hosted) | https://www.trackingstandard.org/wp-content/uploads/Avance-I-REC-HX-Product-Code-V1.0-11NOV2023-PUBLIC-COPY-1.pdf | 2023-11-11 (from file name) | 2026-12-30 | SNIPPET |
| S07 | I-REC Code for Electricity v1.13 | Evident (hosted by Xpansiv) | https://www.xpansiv.com/wp-content/uploads/2026/07/Evident-I-RECCodeForElectricity-v1.13.pdf | 2025-06-12 | 2026-12-30 | SNIPPET |
| S08 | Fee Structure I-REC(E) 2026, v2.4 | I-TRACK / Evident | https://www.trackingstandard.org/wp-content/uploads/Fee-structure-2026_v2.4.pdf | 2026, exact date TO VERIFY | 2026-12-30 | SNIPPET |
| S08c | The I-REC Standard's Default Issuer, GCC, has updated their fee structure | I-TRACK Foundation | https://www.trackingstandard.org/the-i-rec-standards-default-issuer-gcc-has-updated-their-fee-structure | TO VERIFY | 2026-12-30 | SNIPPET |
| S09 | Fee Structure I-TRACK(E)/I-REC(E) 2027, v1.3 | Xpansiv | https://www.xpansiv.com/wp-content/uploads/2026/10/Fee-structure-2027_v1.3.pdf | 2026-10 or 2026-11 (two update dates seen) | 2026-12-30 | SNIPPET |
| S10 | Country Assessment Report, Republic of Chile, v2.0 | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/ITSF_CountryAssessmentReport_Chile_2026_PUBLIC.pdf | March 2026 | 2026-12-30 | SNIPPET |
| S10b | Country Assessment Report, India | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/ITSF_CountryAssessmentReport_India_2026_PUBLIC.pdf | 2025-11-28 | 2026-12-30 | SNIPPET |
| S12 | SF-02: Production Facility Registration | Evident (hosted by Xpansiv) | https://www.xpansiv.com/wp-content/uploads/2026/10/SF-02-Production-Facility-Registration.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S12b | SF-02 v1.3 (issuer-hosted copy) | Evident / EGAT | https://ppa.egat.co.th/pub/irec-issuer/document/SF-02-ProductionFacilityRegistration-v1.3.pdf | 2023-09-07 | 2026-12-30 | SNIPPET |
| S13 | SF-04: Issue Request v1.2.1 | Evident (hosted by Xpansiv) | https://www.xpansiv.com/wp-content/uploads/2026/10/SF-04-Issue-Request.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S14 | Registry User Guide UG-03: Registrant v4.0.2 | Evident | https://evident.app/pdfs/UG-03-Registrant-EV.4.0.2.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S15 | Registry User Guide UG-04: Participant v4.0.0 | Evident (hosted by Xpansiv) | https://www.xpansiv.com/wp-content/uploads/2026/07/UG-04-Participant-EV.4.0.0.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S16 | Standard Terms and Conditions, Participant (STC-EVIDENT-P2025) | Evident (hosted by Xpansiv) | https://www.xpansiv.com/wp-content/uploads/2026/07/STC-Participant_STC-EVIDENT-P2025_v1_Final.pdf | 2025, exact date TO VERIFY | 2026-12-30 | SNIPPET |
| S17 | Report for Platforms and Platform Operators: Cero Trade (public version) | I-TRACK Foundation | https://www.trackingstandard.org/wp-content/uploads/PublicCero-Trade_-Report-for-Platforms-and-Platform-Operators_version-2025_v2.docx.pdf | 2025 | 2026-12-30 | SNIPPET |
| S18 | Cero Trade approved as first Latin American I-REC platform operator | S&P Global | https://www.spglobal.com/energy/en/news-research/latest-news/energy-transition/080525-cero-trade-approved-as-first-latin-american-i-rec-platform-operator | 2025-08-05 | 2026-12-30 | SNIPPET |
| S19 | I-TRACK Foundation's First Approved Verification Label | I-TRACK Foundation | https://www.trackingstandard.org/i-track-foundations-first-approved-verification-label/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S19b | Labelling Authority | I-TRACK Foundation | https://www.trackingstandard.org/labelling-authority/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S19c | REDEX Earns 1st Approved Verification Label From I-TRACK (vendor) | REDEX | https://redex.eco/news/redex-earns-1st-approved-verification-label-from-i-track/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S20 | Xpansiv Announces Acquisition of Evident to Strengthen Global Renewable Energy Markets | Xpansiv | https://www.xpansiv.com/news/xpansiv-announces-acquisition-of-evident-to-strengthen-global-renewable-energy-markets | November 2025, day TO VERIFY | 2026-12-30 | SNIPPET |
| S20b | Xpansiv I-REC Registry Records One Billionth Redemption | Xpansiv | https://www.xpansiv.com/news/xpansiv-i-rec-registry-records-one-billionth-redemption | 2026-07-29 | 2026-12-30 | SNIPPET |
| S21 | 2026 Market Statistics to 1 December | I-TRACK Foundation | https://www.trackingstandard.org/2026-market-statistics-to-1-december/ | December 2026 | 2026-12-30 | SNIPPET |
| S22 | Launch of the residual mix dashboard for all I-REC(E) markets | I-TRACK Foundation | https://www.trackingstandard.org/launch-of-the-residual-mix-dashboard-for-all-i-rece-markets/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S23 | After I-REC's Exit: What's Next for Renewable Energy Procurement in China? | AFRY | https://afry.com/en/insight/after-i-recs-exit-whats-next-renewable-energy-procurement-in-china | TO VERIFY | 2026-12-30 | SNIPPET |
| S24 | Guidance: Registrant, Production Device, Issuance process (V14) | EGAT (I-REC issuer, Thailand) | https://ppa.egat.co.th/pub/irec-issuer/document/Guidance_Registrant-Production%20Device-Issuance%20process%20for%20Registrant_V14.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S24b | FAQ (single-line diagram requirements) | tverify.eco | https://tverify.eco/faq-general/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S25 | FAQ I-REC | SCX Santiago Climate Exchange | https://www.scx.cl/web/en/faq-irec/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S27 | Expanding Permission for I-REC(E) issuance in the Philippines Under a Trial Period | I-TRACK Foundation | https://trackingstandard.org/expanding-permission-for-i-rece-issuance-in-the-philippines-six-month-trial-to-run-21-january-to-24-july | TO VERIFY | 2026-12-30 | SNIPPET |
| S30 | RENOVA – Registro Nacional de Energías Renovables | Coordinador Eléctrico Nacional | https://www.coordinador.cl/renova/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S31 | Guía del usuario RENOVA (B43-DIN-GUA10) | Coordinador Eléctrico Nacional | https://www.coordinador.cl/wp-content/uploads/2024/03/B43-DIN-GUA10-Guia-del-usuario-RENOVA-2023-05-18.pdf | 2023-05-18 | 2026-12-30 | SNIPPET |
| S32 | Términos de Uso RENOVA | Coordinador Eléctrico Nacional | https://www.coordinador.cl/wp-content/uploads/2024/02/TDU-2022-RENOVA.pdf | 2022 | 2026-12-30 | SNIPPET |
| S33 | Transición energética y el rol de RENOVA | Coordinador Eléctrico Nacional | https://www.coordinador.cl/wp-content/uploads/2026/03/2026-03-04-TRANSICION-ENERGETICA-Y-TRAZABILIDAD-DE-LA-ENERGIA-RENOVABLE.pdf | 2026-03-04 | 2026-12-30 | SNIPPET |
| S34 | Trazabilidad de energías renovables en el mercado eléctrico | Coordinador Eléctrico Nacional | https://www.coordinador.cl/wp-content/uploads/2022/12/Trazabibilidad-de-energia-renovables.pdf | 2022 | 2026-12-30 | SNIPPET |
| S35 | Más de 200 empresas reciben reconocimiento de RENOVA | Reporte Minero | https://www.reporteminero.cl/noticia/noticias/2024/10/mas-200-empresas-reciben-reconocimiento-renova | October 2024 | 2026-12-30 | SNIPPET |
| S35b | RENOVA, caso de empresa | Pacto Global Chile | https://conecta.pactoglobal.cl/casos-de-empresas/renova-plataforma-nacional-de-trazabilidad-de-energias-renovables-2/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S36 | Coordinador Eléctrico Nacional lanza plataforma RENOVA | Portal Minero | https://www.portalminero.com/coordinador-electrico-nacional-lanza-plataforma-renova-primer-registro-nacional-de-energias-renovables-en-chile | April 2021 | 2026-12-30 | SNIPPET |
| S36b | Coordinador Eléctrico lanza plataforma que permitirá la trazabilidad de energías renovables | Diario Financiero | https://www.df.cl/empresas/energia/coordinador-electrico-lanza-plataforma-que-permitira-la-trazabilidad-de | 2021, exact date TO VERIFY | 2026-12-30 | SNIPPET |
| S37 | Resolución Exenta 61, Ministerio de Energía (Diario Oficial 44.561, CVE 2875848) | Diario Oficial de Chile | https://www.diariooficial.interior.gob.cl/publicaciones/2026/09/29/44561/01/2875848.pdf | 2026-09-29 | 2026-12-30 | SNIPPET |
| S37b | Resolución 61 EXENTA 29-SEP-2026 | BCN Ley Chile | https://www.bcn.cl/leychile/navegar?idNorma=1228635 | 2026-09-29 | 2026-12-30 | SNIPPET |
| S38 | Preguntas Frecuentes | HuellaChile, Ministerio del Medio Ambiente | https://huellachile.mma.gob.cl/preguntas-frecuentes/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S39 | Transelec lanza inédito servicio que traza y certifica el origen renovable de la energía | Portal Minero | https://www.portalminero.com/transelec-lanza-inedito-servicio-que-traza-y-certifica-el-origen-renovable-de-la-energia | January 2021 | 2026-12-30 | SNIPPET |
| S40 | Ministra Jiménez lanza tecnología Blockchain en datos del sector energético | Comisión Nacional de Energía | https://www.cne.cl/prensa/prensa-2018/04-abril-2018/ministra-jimenez-lanza-tecnologia-blockchain-en-datos-del-sector-energetico/ | 2018-04-05 | 2026-12-30 | SNIPPET |
| S42 | Informe de la Comisión de Minería y Energía (title truncated in search result) | Cámara de Diputadas y Diputados | https://camara.cl/verDoc.aspx?prmID=72139&prmTipo=INFORME_COMISION | about 2022, TO VERIFY | 2026-12-30 | SNIPPET |
| S45b | M-RETS Rebrands to CleanCounts | CleanCounts | https://www.mrets.org/blog/cleancounts | 2025, exact date TO VERIFY | 2026-12-30 | SNIPPET |
| S46 | PJM EIS FAQs | PJM EIS | https://www.pjm-eis.com/getting-started/faq.aspx | TO VERIFY | 2026-12-30 | SNIPPET |
| S46b | Schedule H: Consent of Application Program Interface User | PJM EIS | https://pjm-eis.com/-/media/pjm-eis/documents/schedule-h.ashx | TO VERIFY | 2026-12-30 | SNIPPET |
| S46c | GATS Operating Rules | PJM EIS | https://www.pjm-eis.com/-/media/DotCom/pjm-eis/documents/gats-operating-rules.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S46d | GATS Hourly Certificate information sheet | PJM EIS | https://www.pjm-eis.com/-/media/DotCom/pjm-eis/rec-creation/hourly-certification-info-sheet.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S46e | Beyond annual matching: the evolution of time-stamped RECs | Northmore Gordon | https://northmoregordon.com/articles/beyond-annual-matching-the-evolution-of-time-stamped-recs/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S47 | NAR Registry developer portal | Xpansiv | https://developer.xpansiv.com/developer-portal/nar-registry | TO VERIFY | 2026-12-30 | SNIPPET |
| S50 | CleanCounts Selected as an Awardee of LevelTen Energy's Registry Acceleration Fund | GlobeNewswire (press release) | https://www.globenewswire.com/news-release/2025/09/08/3146345/0/en/CleanCounts-Selected-as-an-Awardee-of-LevelTen-Energy-s-Registry-Acceleration-Fund.html | 2025-09-08 | 2026-12-30 | SNIPPET |
| S55 | EECS Rules Release 8 v1.10 | Association of Issuing Bodies | https://www.aib-net.org/sites/default/files/assets/eecs/EECS%20Rules%20Release%208%20v1.10%20Final.pdf | 2025-05-22 | 2026-12-30 | SNIPPET |
| S56 | European Residual Mixes 2025, final results | Association of Issuing Bodies | https://www.aib-net.org/sites/default/files/assets/eecs/Residual%20Mix/AIB_2025_Residual_Mix_Final%20Results_%2026052026.pdf | 2026-05-26 | 2026-12-30 | SNIPPET |
| S56b | European Residual Mixes 2024, final results | Association of Issuing Bodies | https://www.aib-net.org/sites/default/files/assets/eecs/Residual%20Mix/2024_Final%20_Residual%20mix%20calculation%20results_11082025.pdf | 2025-08-11 | 2026-12-30 | SNIPPET |
| S57 | AIB response to the Call for Evidence on the EU Energy Framework from 2030 | Association of Issuing Bodies | https://www.aib-net.org/sites/default/files/assets/aib/consultation/AIB-2026%20Response%20to%20Call%20for%20Evidence%20on%20the%20EU%20Energy%20Framework%20from%202030.pdf | 2026 | 2026-12-30 | SNIPPET |
| S58 | AIB suspends all exports of Icelandic GOs | Landsvirkjun (interested party) | https://www.landsvirkjun.com/news/aib-suspends-all-exports-of-icelandic-gos | 2023 | 2026-12-30 | SNIPPET |
| S58b | Germany lifts import ban on Icelandic GOs | Montel | https://montelnews.com/news/1512771/germany-lifts-import-ban-on-icelandic-gos- | 2023 | 2026-12-30 | SNIPPET |
| S59 | Guarantees of Origin (registry on G-REX) | SEMO (Ireland) | https://www.sem-o.com/markets/guarantees-of-origin | TO VERIFY | 2026-12-30 | SNIPPET |
| S59b | Guarantees of origin in the Energy Community: How AIB can assist | AIB / Energy Community | https://www.energy-community.org/dam/jcr:e208cfcb-3063-4500-89d0-c5b0a39e31f1/AIB-2025-SEC%20Workshop%20Energy%20Community%2020250610.pdf | 2025-06-10 (from file name) | 2026-12-30 | SNIPPET |
| S60 | Granular Certificate Scheme Standard Version 2 | EnergyTag | https://energytag.org/wp-content/uploads/2024/12/EnergyTag_Granular-Certificate-Scheme-Standard-V2.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S60b | EnergyTag & Quinbrook Track Carbon Intensity of Electricity Stored in Grid-Scale Batteries | CleanTechnica | https://cleantechnica.com/2024/03/19/energytag-quinbrook-track-carbon-intensity-of-electricity-stored-in-grid-scale-batteries/ | 2024-03-19 | 2026-12-30 | SNIPPET |
| S61 | Accredited Organizations | EnergyTag | https://energytag.org/accredited-organizations/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S61b | EnergyTag Accredits First Granular Certificate Issuers (press release) | EnergyTag | https://energytag.org/wp-content/uploads/2025/06/EnergyTag-Press-Release-June-25-2025_Publication.pdf | 2025-06-25 | 2026-12-30 | SNIPPET |
| S61c | FAQ | EnergyTag | https://energytag.org/faq/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S62 | GC Issuer Accreditation Process | EnergyTag | https://energytag.org/wp-content/uploads/2026/01/GC-Issuer-Accreditation-Process_June-2026.pdf | last reviewed 2026-06-08 | 2026-12-30 | SNIPPET |
| S63 | GC Registry API Specification Version 2 | EnergyTag | https://energytag.org/wp-content/uploads/2023/09/GC-Registry-API-Specification_V2.pdf | TO VERIFY | 2026-12-30 | SNIPPET |
| S64 | Xpansiv and Granular Energy Launch Integrated Clean Energy Matching Solution | Xpansiv (vendor) | https://www.xpansiv.com/news/xpansiv-and-granular-energy-launch-integrated-clean-energy-matching-solution | April 2026 | 2026-12-30 | SNIPPET |
| S65 | Green Proofs | Energy Web (vendor) | https://energyweb.org/green-proofs/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S65b | Energy Web Review, Features, Pricing & Pros and Cons (third party) | list.solar | https://list.solar/apps/tools/energy-web/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S66 | LF Energy RegistryOS TAC Sandbox Proposal | LF Energy TAC / Clean Incentive, Inc. | https://tac.lfenergy.org/meetings/2026/2026-03-10/LF%20Energy%20%20RegistryOS%20TAC%20Sandbox%20Proposal.pdf | 2026-03-10 | 2026-12-30 | SNIPPET |
| S67 | draft-chursin-rats-energy-attestation (individual Internet-Draft, version -01) | IETF Datatracker | https://datatracker.ietf.org/doc/draft-chursin-rats-energy-attestation/ | October 2026 | 2026-12-30 | SNIPPET |
| S68 | M-RETS, United States (case study) | Powerledger (vendor) | https://powerledger.io/clients/m-rets-united-states/ | TO VERIFY | 2026-12-30 | SNIPPET |
| S68b | Powerledger on Solana: Project Review, Programs, Token, Metrics (third party) | Solana Compass | https://solanacompass.com/projects/powerledger | TO VERIFY | 2026-12-30 | SNIPPET |
| S69 | Energy blockchain startup FlexiDAO secures Google and Microsoft backing | Enlit | https://www.enlit.world/library/energy-blockchain-startup-flexidao-secures-google-and-microsoft-backing | 03/06/2026 (day and month order ambiguous) | 2026-12-30 | SNIPPET |
| S70 | Introduction to International Renewable Energy Credit Standard (iREC), demo guide | Hedera Guardian | https://guardian.hedera.com/guardian/demo-guide/renewable-energy-credits/introduction-to-international-renewable-energy-credit-standard-irec | TO VERIFY | 2026-12-30 | SNIPPET |
| S75 | Energy Insight 185: Which electricity startups survived, and why? | Oxford Institute for Energy Studies | https://www.oxfordenergy.org/wpcms/wp-content/uploads/2026/12/Insight-185-Which-electricity-startups-survived.pdf | December 2026 | 2026-12-30 | SNIPPET |
| S76 | Innovation landscape brief: Blockchain | IRENA | https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2019/Feb/IRENA_Landscape_Blockchain_2019.pdf | 2019 | 2026-12-30 | SNIPPET |
| S77 | RECS publishes opinion paper on blockchain | RECS International | https://recs.org/news/recs-publishes-opinion-paper-on-blockchain/ | 2019-08-28 | 2026-12-30 | SNIPPET |
| S78 | Blockchain paper (PDF marked "FINAL 11/14/18", copyright 2018 Energy Bar Association) | Energy Bar Association | https://www.eba-net.org/wp-content/uploads/2023/02/14-197-232-Blockchain_FINAL.pdf | 2018 | 2026-12-30 | SNIPPET |
| S79 | Why the Renewable Energy Credit Market Needs Standardization | Washington Journal of Law, Technology & Arts | https://digitalcommons.law.uw.edu/cgi/viewcontent.cgi?article=1285&context=wjlta | TO VERIFY | 2026-12-30 | SNIPPET |
| S80 | Staff letter concerning Green Mountain Power | US Federal Trade Commission | https://www.ftc.gov/system/files/documents/public_statements/624571/150205gmpletter.pdf | 2015-02-05 (from file name), TO VERIFY | 2026-12-30 | SNIPPET |
| S82 | Andoni et al., Blockchain technology in the energy sector: a systematic review (RSER 100, 143–174) | Elsevier (index page) | https://ideas.repec.org/a/eee/rensus/v100y2019icp143-174.html | 2019 | 2026-12-30 | SNIPPET |
| S83 | WePower — Delisted | Bitfinex | https://support.bitfinex.com/hc/en-us/articles/360007497133-WePower-Delisted | trading ceased 2021-03-26 | 2026-12-30 | SNIPPET |
| S83b | Pre-sale results announcement (company registration code) | WePower (Medium) | https://medium.com/wepower/token-sale-presale-results-token-supply-hardcap-indvidual-caps-78cc57fff10e | 2017 | 2026-12-30 | SNIPPET |
| S84 | Microgrid-facilitated local energy markets advance, but innovation is needed | Microgrid Knowledge | https://www.microgridknowledge.com/community-microgrids/article/21439003/microgrid-facilitated-local-energy-markets-advance-but-innovation-is-needed | TO VERIFY | 2026-12-30 | SNIPPET |
| S85 | SSEN's new ElectronConnect Flexibility Market Platform goes live | SSEN | https://www.ssen.co.uk/news-views/2024/SSENs-new-ElectronConnect-Flexibility-Market-Platform-goes-live/ | 2024 | 2026-12-30 | SNIPPET |
| S86 | Scope 2 Public Consultation: Summary of Feedback | GHG Protocol | https://ghgprotocol.org/sites/default/files/2026-08/S2-PublicConsultationSummaryofFeedback-2026.08.25.pdf | 2026-08-25 | 2026-12-30 | SNIPPET |
| S87 | SolarCoin market listing | CoinGecko | https://www.coingecko.com/en/coins/solarcoin | TO VERIFY | 2026-12-30 | SNIPPET |
| M1 | SF-02 field names not confirmed by snippet; EnergyTag rule on the underlying certificate; Electron's early blockchain positioning; PJM-GATS use for state programmes | model memory | none | none | 2026-12-30 | MEMORY |
