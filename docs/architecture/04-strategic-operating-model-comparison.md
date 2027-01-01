# 04 · Strategic Operating Model Comparison

| | |
|---|---|
| Document type | Analysis |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Analysis, not a design. Reviewed in doc 14; where doc 15 differs, doc 15 prevails. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

## 1. The question and the evidence base

The founders' brief (§4) asks which of five operating models QWATT should adopt, on ten criteria, without assuming that issuing certificates is the answer. This document answers for Chile, the first market.

- **Repositories.** Read on disk at the basis commits; cited as `QWATT:path:line` and `soroban:path:line`. Testnet records are the team's own.
- **Website.** Reviewed from repository source at `78e8e3c`. The live site `https://www.qwatt.org` could not be opened on the study date. On 2026-12-31 the files it served were compared with that commit and had its content (doc 02 §9); which commit the hosting service built from is TO VERIFY (founders).
- **Research.** Streams r1 to r8, each fact-checked: 666 registered sources, 531 seen only as search-result snippets, 117 fetched, 18 from memory (doc 19; the register file also holds eight note entries that are not sources). The primary sites of I-TRACK, GHG Protocol, ISO, IEC, the Coordinador, CNE, SEC, the Diario Oficial, EnergyTag and AIB could not be opened.

"Fetched" means the text was read, sometimes from a third-party mirror. Every other external fact is snippet-level and TO VERIFY at its primary source; the qualifier appears on first use or at the head of the table or paragraph. "[inference]" marks the authors' reasoning. Sources are quoted only where fetched.

Three repository facts (implemented today) bound every model.

1. **No physical measurement.** All input is simulated or replayed (`QWATT:docs/ARCHITECTURE-FREEZE-v3.md:346-349`). The pilot is "planned, not installed" (`QWATT:piloto.html:62`). Every record so far is measurement evidence tier T0 (old alias A0).
2. **No organisational independence.** The co-signing verifier is "independent in code and data, not in organization" (`QWATT:CHANGELOG.md:359`). The founders hold both relay keys and two of three governance keys (`soroban:docs/TOKEN-POLICY.md:71`). The third signer is identified by a public key, not by name (`QWATT:docs/KEY-MANAGEMENT.md:85`).
3. **No recognition and no registry link.** The site says it is not registered with any regulator (`QWATT:terminos.html:92`). Certificates of origin and environmental attributes are out of scope (`QWATT:instaward-2.html:182`). Neither repository names a registry or holds registry integration code [R8:F5].

## 2. The five models, concretely, for QWATT in Chile

Repository statuses follow doc 02, which prevails.

### 2.1 Roles outside QWATT (research found)

All rows are snippet-level, TO VERIFY. No role here has been granted to QWATT or requested by it.

|Role|Granted by|What the research reports|Position for QWATT|
|---|---|---|---|
|I-REC(E) Issuer for a country|I-TRACK Foundation (accreditation)|Registers facilities, checks the data submitted and processes issue requests. Reported for Chile: SCX (Santiago Climate Exchange), on the registry run by Evident under the Xpansiv brand [R3:S8] [R2:S47] [R2:S57]|Held by another body. `Requires regulatory or registry authorization`|
|Registrant, or its service provider|Contract with the Issuer|Only the Registrant registers a device and requests issuance [R3:S6]|Open as service provider; confers no status|
|Production Auditor|Nomination under the I-REC Code [R3:S17]|Independent of the Registrant; verifies the measured volume of an issue request [R2:S51]. Who acts in Chile: TO VERIFY (the Issuer)|Excluded while QWATT supplies the evidence (§4)|
|Labelling Authority with a Verification Label|I-TRACK Foundation Board (approval, not accreditation)|Third-party verification of production output for facilities that cannot supply settlement metering data, such as distributed energy resources. First approved label: REDEX Group Pte Ltd, also a Platform Operator, for devices under 250 kW [R8:S19] [R8:S19b] [R8:S19c]. Criteria, fees, steps and whether a holder must be a Platform Operator: TO VERIFY (I-TRACK secretariat)|Possible in principle; no requirement read|
|Platform Operator|I-TRACK Foundation (accreditation)|A platform offered to other users, downstream of issuance. Fee reported as EUR 15,000 in year one, then EUR 5,000 a year (reported, not read at the source, TO VERIFY); not an endorsement of quality [R3:S3] [R8:S04]. Not needed for API use on a registry user's own account [R8:S02]|Not needed for B or C|
|RENOVA operator|Coordinador Eléctrico Nacional (CEN)|Sole operator; no third-party issuer or evidence-provider role found [R2:S1] [R2:S3]|No role found|
|Validation or verification body|Accreditation body (in Chile, INN) under ISO 14065:2020 and ISO/IEC 17029:2019 [R4:S37] [R4:S38]|The SMA authorises external auditors for the green-tax offset system and reportedly requires that accreditation [R4:S45]. HuellaChile recognises verification entities [R4:S46]. Neither scope covers renewable-electricity evidence [inference]. Has INN accredited any such body? TO VERIFY (INN directory)|`Requires independent accreditation`; excluded for QWATT's own evidence (§4)|
|EnergyTag Accredited GC Issuer|EnergyTag, through an approved assessor [R4:S50]|Accreditation is for use of EnergyTag's label; three issuers are listed [R4:S51]. Configuration 3 certificates exist only against cancelled underlying certificates [R4:S58]|`Requires independent accreditation` and registry access|

### 2.2 Model A: independent certificate issuer

**QWATT would** write scheme rules, register devices, create, transfer and cancel certificates in its own registry, settle disputes and win acceptance from the programmes under which buyers report (own scheme); or hold the Issuer role in an existing scheme.

**Authorisation or recognition** (snippet-level, TO VERIFY). Own scheme: the frameworks reviewed show no licence requirement and no statute on ownership of voluntary attributes; neither is a finding of absence (doc 03 §2): TO VERIFY (energy counsel). Recognition would come programme by programme. HuellaChile guidance of 2023 lists I-REC, Green-e and contracts registered in RENOVA or in Pulse, a transmission company's platform; whether that list still stands is TO VERIFY (HuellaChile) [R2:S34]. The Scope 2 quality criteria call for instruments tracked and redeemed for the claimant (from memory, TO VERIFY) [R4:M1]. Existing scheme: I-TRACK accreditation as Issuer, reported as held for Chile.

**Depends on** acceptance by buyers and programmes, an independent audit function, a legal opinion and permanent registry operations.

**In the repositories.** Only a claimed-once rule for a site's watt-hour range (contract function `retire`), `Implemented and tested` on test vectors and testnet. It holds within one deployment (`soroban:docs/TOKEN-POLICY.md:48`), and the policy says a claimed range "conveys no certificate, credit or environmental attribute" (`soroban:docs/TOKEN-POLICY.md:31`). **New.** The whole institution; `Requires regulatory or registry authorization`.

**Hazard** (snippet-level, TO VERIFY in the Code). I-REC(E) is reported to refuse issuance where another certificate or similar instrument exists for the same unit [R8:S07]. A certificate created under Model A could cost a site owner access to the recognised scheme [inference].

### 2.3 Model B: evidence infrastructure

**QWATT would** collect readings from a class-declared generation meter installed by an external `meter_operator`, keep raw evidence objects, apply versioned validation rules, approve energy lots, and deliver evidence statements and evidence packages to a Registrant and its Issuer, a Production Auditor, a verification body, or the site owner for its own reporting. Certificate tracking records would mirror what an external scheme does (ADR-016). QWATT would issue nothing.

**Authorisation or recognition** (snippet-level, TO VERIFY). None found to operate, with the caveat of §2.2. For the evidence to count towards I-REC(E) issuance, either the Issuer accepts it as other independent evidence of similar or greater quality than settlement metering data, with an independent Production Auditor [R3:S17] [R3:S19], or a Labelling Authority's Verification Label covers it. QWATT, the Registrant's paid service provider in this model, is not that independent party: independence comes from the Production Auditor, and whether QWATT's evidence qualifies is for the Issuer to decide. RENOVA offers no route (§2.1). A generating installation is declared to SEC on form TE4 by an authorised installer [R1:S7]; whether adding a generation meter needs a new declaration is TO VERIFY (an SEC-authorised installer). INN is reported to accredit calibration laboratories under NCh-ISO/IEC 17025 [R1:S40].

**Depends on** a site owner, the Issuer's decision, an independent auditor, reference data held by the distributor and, for a household, Ley 19.628 on personal data (fetched mirror) [R1:F7]. With each issue request the requesting party reportedly declares that the electricity has not been and will not be submitted under any other energy attribute tracking system [R2:S44]. Does a QWATT record conflict with that? TO VERIFY (the Issuer; wording in the Chile country report).

**In the repositories.** Schema, gates G0 to G3, hashing, adapters, hash-chained batches and 2-of-3 anchoring (`QWATT:protocol/`, `QWATT:ingest/`, `QWATT:batch/`, `QWATT:anchor/`): `Implemented and tested` on test vectors, a simulator, one public historical dataset and testnet. **New.** The physical measurement chain and a reviewer independent of the founders (`Requires external integration`); device and calibration records; signed readings and batches; corrections; the evidence package; certificate tracking records; a manual registry adapter (docs 06, 08, 09, 12).

### 2.4 Model C: independent verification infrastructure

Two different things carry this name.

**C as tooling. QWATT would** publish an evidence package format, an offline verifier, rule sets and conformance vectors, so that an auditor, buyer, regulator or registry could check QWATT evidence without QWATT's servers or consent. Such tools show integrity, rule conformance, signatures and anchoring, not that a meter was accurate or attached to the stated array: "A signature says a published batch re-derives under the published rules, not that a meter measured it" (`QWATT:docs/ARCHITECTURE-FREEZE-v3.md:234-235`). No authorisation requirement was found.

**Depends on** outside parties running the tools and on public inputs. No outside run is recorded: a first reproduction of three proofs by one outside person is planned for 4 to 12 January 2027 (`soroban:docs/TOKEN-POLICY.md:83-85`, `QWATT:instaward-2.html:148`). The contract repository was "still private" on 19 December 2026 (`QWATT:instaward-2.html:100`) and on the study date (doc 02), so outsiders cannot read or rebuild the contract.

**In the repositories.** The batch verifier and `QWATT:batch/verify-cli.js` are `Implemented and tested` on a sample feed; the in-browser pages are `Implemented but not independently verified`; recomputing energy from raw readings is `Partially implemented`: the verifier does not do it (`QWATT:CHANGELOG.md:134`) and the script that does "runs on no host" (`QWATT:live/rederive.js:24`). **New.** The evidence package, a verifier that recomputes energy, and a published list of what each check shows and does not show (doc 09).

**C′, QWATT as verifier.** QWATT itself would state that generation or a claim is verified. That is the work of a Production Auditor under the I-REC Code, or of a validation or verification body accredited under ISO 14065 and ISO/IEC 17029, which covers the competence, consistent operation and impartiality of such bodies (snippet-level, TO VERIFY) [R4:S38]. It would need that nomination or accreditation and access to other parties' sites and raw data; the repositories offer only the checks of C, run so far by the team on its own data. QWATT cannot hold the role for evidence it produced (§4).

### 2.5 Model D: carbon and energy intelligence

**QWATT would** combine approved lots with consumption data and emission factors into matching views, location-based and market-based emission figures, avoided-emission estimates and reports.

**Authorisation or recognition** (snippet-level, TO VERIFY). None found to calculate. Use in a corporate inventory is governed by others: the 2015 Scope 2 Guidance remains operative and its revision is undecided [R4:S01] [R4:S10]; a market-based claim needs recognised instruments, which QWATT records are not; no official hourly factor was found for Chile (doc 07); avoided emissions are reported apart from inventories [R4:S62]. An hourly match is not a granular certificate: under EnergyTag's label that needs an Accredited GC Issuer (§2.1).

**Depends on** lots above T0 from B, consumption data from buyers, and recognised certificates for any market-based claim.

**In the repositories.** Statement types `allocation`, `billing_check` and `self_generation` (`soroban:statements/statements.mjs:114-138`), `Implemented and tested` on test vectors. No emission factor, consumption data or matching code exists. **New.** Everything else, `Proposed` (doc 07).

### 2.6 Model E: hybrid

E is a structure, not an activity. It fixes which modules exist, which are active, what each may state, and which roles one organisation may not combine. It needs no authorisation of its own: each active module carries the requirements above. Its cost is that of its active modules plus the discipline of keeping them apart. The repositories already separate protocol, ingestion, batching, anchoring and the contract. Role separation (doc 11), certificate tracking records (doc 08) and registry adapters (doc 12) are `Proposed`.

## 3. Comparison on the ten criteria

The ratings are structured judgement by the study team: ordinal, not measurements, and not to be added up. Each is for QWATT as it stands (§1). For criteria named as burdens (complexity, requirements, exposure) a higher step means a lighter burden. The steps mean:

- **5** No obstacle found; within QWATT's own control with existing components.
- **4** Bounded new work, or one external input ordinarily available on commercial terms.
- **3** Substantial new work, or dependence on one external party's discretionary decision.
- **2** Dependence on several external decisions, or on a formal status whose requirements have not been read.
- **1** Contradicted by a reported rule or by QWATT's present structure, or out of reach in the planning horizon (Phases 0 to 7).

|Criterion|A|B|C tooling|C′ verifier|D|E as recommended|
|---|---|---|---|---|---|---|
|Technical feasibility|3|4|4|3|3|4|
|Regulatory complexity|1|3|4|1|3|3|
|Independence requirements|1|3|4|1|2|3|
|Interoperability|1|3|4|2|3|3|
|Operational complexity|1|3|4|1|3|3|
|Data requirements|2|3|4|3|2|3|
|Fraud exposure|1|3|4|2|2|3|
|Credibility|1|3|4|1|2|3|
|Scalability|2|3|5|2|3|3|
|Suitability for two founders|1|3|4|1|2|3|

E as recommended (B and C tooling active) takes the lower rating of its active modules on each criterion. Its own contribution is to exclude the combinations of §4. With A and D also active, E would take the lowest rating in each row: 1 on seven of the ten criteria.

Reasoning for the cells that are not obvious:

- **Technical feasibility.** A rates 3, not lower: registry software is known technology, although the existing contract has no transfer or upgrade function (`soroban:docs/ARCHITECTURE.md:77`). B rates 4, not 5: no meter has been read, and the planned pilot kit complicates metering (§7.4). C tooling rates 4 for the bounded work listed in §2.4. D rates 3: nothing exists, and any hourly factor would be a QWATT estimate.
- **Regulatory complexity.** A rates 1: no programme found recognises an own instrument, and the hazard of §2.2 applies. B rates 3, not 4: use of its evidence turns on the Issuer's decision or a Board approval. C tooling rates 4, not 5: personal data limits what a public package may hold (ADR-020). D rates 3: its figures enter an inventory only if the reporting company's verifier accepts them.
- **Independence requirements.** A and C′ require the organisation itself to be independent of production; the founders hold the keys and are the responsible party of each registered site (`soroban:docs/OPERATIONS.md:63-64`). B may supply evidence without being independent but must obtain independence from others: installer, laboratory, auditor, third signer. C tooling rates 4, not 5: tools written by the party they check need an outside reproduction. D rates 2: a report sold to a buyer about generators QWATT attests carries a self-interest [inference].
- **Interoperability.** A rates 1: no registry reviewed accepts a third party's ledger as the source of an attribute [inference]; M-RETS imports only from compatible tracking systems under cooperative agreements (fetched) [R8:F1]. B rates 3: evidence can follow the Issuer's forms, but acceptance is unproven and no API is assumed (ADR-018). C tooling rates 4: an open format that no registry or verifier has asked for. D rates 3: its inputs come in other parties' formats.
- **Data requirements.** A rates 2: an issuer needs device, ownership and measurement data from every registrant. B controls its own meter data, but the reference meter belongs to the distributor's network (LGSE art. 139 bis, fetched mirror) [R1:F6]. C tooling needs only what B publishes. D needs buyers' consumption intervals and certificate data held by registries.
- **Fraud exposure.** A rates 1: an issuer answers for false devices and double issuance, while the repository records that the founders "could accrue invented energy" (`soroban:docs/THREAT-MODEL.md:36`). B rates 3: false readings enter here, but an Issuer and an auditor stand between the evidence and any attribute. C tooling's residual risk is unwarranted comfort from a passing check. D's figures are the outputs most open to misuse in claims.
- **Credibility.** A and C′ rate 1: a team with no independence, physical data or outside review would not be relied on as issuer or verifier [inference]. B is credible only after a physical site above T0 and an outside review. C tooling rates 4, not 5: the checks can be re-run now, but on synthetic data, for integrity only, and not for the contract while its source is private (§2.4). D rates 2: its figures would rest on T0 lots and estimated factors.
- **Scalability.** C tooling rates 5: cost does not grow with the number of people verifying. B rates 3: each site needs a meter, commissioning and an auditor, each country has its own Issuer (doc 03), and small devices are uneconomic one by one (§7). A rates 2: recognition is won programme by programme. D rates 3: each country needs its own factor sources and each user its own consumption data.
- **Operational complexity and suitability for two founders.** A and C′ carry permanent duties (accounts, disputes, audits, a management system) and separations two people cannot staff. B rates 3: every site adds hardware and data operations. D adds a second product and customer group before the first is proven.
- **C′ column.** It shares A's rating except on data, where the checks already exist, and on fraud and interoperability, where a verifier, creating no units, is less exposed.

## 4. Conflicts of interest between the models

External bases are snippet-level, TO VERIFY, unless marked.

|Combination|Why one organisation cannot hold both|Basis found|In QWATT today|Rule proposed|
|---|---|---|---|---|
|Producing evidence and verifying it (B with C′)|The verifier would assess its own work|I-REC Code: Production Auditor independent of the Registrant [R3:S17]. ISO/IEC 17029: impartiality of verification bodies [R4:S38]. M-RETS (fetched): a Qualified Reporting Entity contracts with the registry and is "not affiliated with the owner of the Generator", or duties are segregated; certificates from self-reporting generators are marked self-reported [R3:S52]|The team runs the co-signing verifier, and two team keys can anchor without the third signer (`QWATT:docs/ARCHITECTURE-FREEZE-v3.md:224-226`)|QWATT review is labelled `internally reviewed`; no founder holds `independent_auditor`; a named external third signer (ADR-021)|
|Issuing and auditing (A with C′)|An issuer's checks before issuing are part of issuing; as auditor it would review certificates it created|Schemes place review of the issuer outside it: the I-TRACK Board accredits Issuers [R3:S4]; AIB audits an issuing body before it joins the hub [R8:S59b]. Under EECS a body authorised by the Competent Authority determines measured output, and the Production Auditor is an approved body appointed by the Issuing Body [R3:S43] [R3:S47]. No clause read states the incompatibility in terms: TO VERIFY (I-TRACK Standard; EECS Rules)|Not applicable|A rejected; C′ excluded|
|Issuing and producing, trading or supplying (A with B, or with a marketplace)|The issuer gains from the volume issued|Directive (EU) 2018/2001 art. 19(5): designated bodies independent of production, trade and supply [R3:S31]. No effect in Chile; the clearest statement of the principle found|Founders are the responsible party of each registered site|A rejected; QWATT holds no `attribute_owner` or `energy_buyer` role at a site it attests|
|Selling reports to buyers while attesting generators (D with B)|Buyer revenue depends on the generator evidence being accepted|No clause found for this pair; ISO/IEC 17029 would apply only if QWATT presented itself as verifier [inference]|Not present|D reads approved lots and cannot change them (ADR-019); its output is labelled a QWATT calculation, never a verified statement|

B with C tooling is compatible: publishing the means to check one's own evidence creates no conflict and reduces one.

Two conflicts inside B itself are handled in doc 11 §8: the Registrant would pay QWATT (§2.3), and a founder may own the planned pilot home, which would make operator, site owner and data provider one interested party. Who owns it? TO VERIFY (founders).

## 5. Prior art

Rows are snippet-level, TO VERIFY, unless marked fetched. Vendor claims are labelled.

|Project|What it attempted|What was found|
|---|---|---|
|Energy Web Origin|Open-source toolkit for certificates on a public chain, with a client for the I-REC registry API|Fetched: its documentation reads "Origin has been replaced by Green Proofs" (commit of 10 Aug 2026; the previous commit is dated 14 Feb 2023). The registry client last changed in April 2022 [R8:F3] [R8:F3b]|
|Powerledger TraceX; Flexidao; Granular Energy|Commercial software attached to existing schemes|Powerledger: linked to M-RETS accounts (vendor claim) [R8:S68], its stack reported to have moved to another chain [R8:S68b]. Flexidao and Granular Energy: listed as EnergyTag-accredited issuers, Configuration 3 [R8:S61] [R8:S61b]|
|WePower (2018 pilot), SolarCoin|Own tradable digital units for grid data or solar generation|WePower's unit was delisted from one exchange on 26 Mar 2021 [R8:S83]; its corporate outcome is TO VERIFY (company registry). SolarCoin is still listed, with thin trading [R8:S87]. No registry or reporting framework was found to recognise either [inference]|
|Transelec Pulse (2021)|Private Chilean platform tracing renewable origin with meters and a ledger; the closest analogue found [inference]|Listed in HuellaChile's 2023 guidance (§2.2). Present status: TO VERIFY (Transelec) [R8:S39]|
|Cero Trade (Chile)|Platform for trading and redeeming I-REC(E)|Accredited Platform Operator on 31 Jul 2025, with custody in accounts inside the registry [R8:S17] [R8:S18]. Which ledger it uses and what it writes there: TO VERIFY (its I-TRACK platform report)|
|Project Origin (Energinet and partners)|Open-source federated registry for granular certificates|Fetched: active in December 2026 [R8:F4]. Its registry README says, of interval data for 300 million European meters, "Using blockchains for this would be infeasible as no blockchain can handle this amount of transactions" [R4:S60c]|
|RENOVA (CEN)|National voluntary traceability registry, described as blockchain-based|Operating; 23,033 GWh traced in 2025 according to trade press [R2:S8]|

What those still operating have in common [inference from the table]:

1. They attach to a recognised registry, are run by the issuing body (CEN for RENOVA), or hold an accreditation under an assessed standard. Standing came from that, never from the technology.
2. The registry stays the system of record; the ledger proved replaceable.
3. Projects that created their own unit obtained no recognition from any registry or reporting framework found.

An Oxford Institute for Energy Studies paper of December 2026 is reported to find that none of sixteen peer-to-peer or local-market startups mapped in 2021 reached scale, mostly for commercial rather than regulatory reasons (snippet-level; the fact-check did not search for it) [R8:S75]. The commercial test of §7 therefore comes before engineering.

## 6. Recommendation

**Model E as the structure, with Model B and Model C as tooling active. Model D later, as a separate read-only module. Model A rejected for the planning horizon, meaning roadmap Phases 0 to 7.** This is ADR-001, `Proposed`. QWATT is proposed to be a supplier of measured, checkable generation evidence and of the tools to check it. It is not an issuer, registry, verifier or claimant.

Reasons:

1. Recognition cannot be built in software: no framework reviewed lets a technology platform issue recognised certificates (docs 03, 03a).
2. Independence cannot be self-declared, and QWATT has none today (§1).
3. B is where the implemented work is strongest and where a gap may exist (§7).
4. C tooling is cheap, partly built, and lets a party that does not trust QWATT check its evidence.
5. D depends on B and on recognised instruments, adds a conflict (§4) and has no code.
6. The prior art still operating took the same position (§5).

```mermaid
flowchart LR
  subgraph SITE["Site, external parties"]
    MTR["Class-declared meter<br/>meter_operator"]
    OWN["site_owner<br/>attribute_owner by contract"]
  end
  subgraph QW["QWATT, platform_operator"]
    B["Module B<br/>evidence infrastructure<br/>active"]
    C["Module C<br/>verification tooling<br/>active"]
    D["Module D<br/>carbon and matching<br/>later, read-only"]
    A["Model A<br/>own certificates<br/>rejected"]
  end
  subgraph EXT["Recognised scheme, external"]
    REG["Registrant"]
    ISS["Issuer<br/>certificate_issuer"]
    RGY["Registry<br/>registry_administrator"]
  end
  AUD["independent_auditor"]
  BUY["energy_buyer"]
  MTR --> B
  OWN --> B
  B -->|"evidence package"| REG
  B -->|"evidence package"| AUD
  C -->|"open tools"| AUD
  C -->|"open tools"| BUY
  REG --> ISS
  AUD -->|"signed review"| ISS
  ISS --> RGY
  RGY -->|"external confirmation"| B
  B -.->|"approved lots, read-only"| D
  D -.-> BUY
```

The diagram shows proposed relationships. No external party in it has been engaged.

**What "C" means for QWATT** (proposed). Tools for others to verify, not QWATT verifying itself.

- QWATT will publish the evidence package format, the offline verifier, the rule sets, the conformance vectors and the source of everything a check depends on. Anyone must be able to run them without QWATT (ADR-023).
- A tool result will state that the bytes have not changed since anchoring, who signed, and that the published rules re-derive the published result. It will state nothing about meter accuracy, attribute ownership or renewable origin.
- QWATT's own checks will carry review status `internally reviewed`. A review signed by a party organisationally independent of QWATT and of the site will be `externally reviewed (non-accredited)`; `verified by accredited body` cannot be self-declared.

|Module|May state|May not state|
|---|---|---|
|B evidence, active from Phase 1|What was measured, by which device, at which tier, under which rules, signed by whom|That a record is a certificate or an attribute, or that it shows ownership|
|C tooling, active from Phase 2|That anyone can re-run the checks, and what the checks cover|That QWATT is an independent verifier|
|D carbon and matching, not before Phase 4|A labelled QWATT calculation with factor and method versions|A verified emission figure, a credit, or a granular certificate|

## 7. The gap hypothesis

### 7.1 Statement

Hypothesis, not fact: solar generation that no settlement meter measures (behind-the-meter and small distributed solar: generation self-consumed at net-billing and non-injecting sites) lacks evidence that recognised schemes and verifiers can accept at a cost in proportion to its volume, and a third party with a class-declared meter, preserved raw data and open verification tools could supply it. Distribution-connected plants outside net billing (PMGD) are not in the gap: they are coordinados (LGSE art. 72-2, fetched mirror) [R1:F6] and reported as I-REC(E) devices (snippet-level, TO VERIFY) [R2:S65]; see doc 03 §5.1. For plants already in CEN settlement and RENOVA, QWATT adds little beyond an independent cross-check.

### 7.2 Evidence for

Snippet-level, TO VERIFY, unless marked.

- Under net billing the distributor's bidirectional meter measures injection and withdrawal at the connection point; no regulated meter measures self-consumed generation [inference from the 2019 low-voltage norm] [R5:S69].
- Since Ley 21.505 a net-billing user may inject stored energy, so injection data alone does not show renewable origin (fetched mirror) [R1:F14] [R1:F6].
- I-REC(E) expects settlement metering data for grid-connected plants and leaves other evidence to the Issuer (§2.3). I-TRACK created the Verification Label for this class of facility (§2.1), which suggests the scheme owner sees the same gap [inference].
- The segment exists: 466.7 MW in 39,636 net-billing installations (press report of 9 April 2026 citing SEC data) [R1:S9], about 12 kW each [inference].
- RENOVA's reported participants are generators injecting into the national system and free customers; no rule on net billing or small distributed plants was found in either direction [R2:S1] [R2:S3].
- A company that consumes its own solar reports it as activity data, and its verifier must examine evidence of the quantity [inference]. That use needs no certificate Issuer. CMF rule NCG 519 asks companies that issue securities whether a third party verified their sustainability information (fetched) [R2:F2].

### 7.3 Evidence against

Snippet-level, TO VERIFY, unless marked.

- **Value per site.** Chilean I-REC(E) prices were assessed at 44 and 65 US cents per MWh (vintages 2024 and 2025) on 5 August 2025 [R8:S18]. At an assumed 20% capacity factor the planned 4.4 kWp pilot home (`QWATT:piloto.html:69`) yields about 8 MWh a year (6.6 MWh by the page's own estimate, `QWATT:piloto.html:299`), worth USD 3 to 5. A 300 kW plant, the net-billing limit (fetched mirror) [R1:F6], yields about 526 MWh, worth USD 230 to 340 [inference]. A registration fee of EUR 300 for plants under 1 MW is reported for Chile but was not reproduced by the fact-check [R2:S62]; I-TRACK's default issuer is reported to waive registration for devices under 250 kW with digital meter access [R8:S08c]. What the Chile Issuer charges: TO VERIFY (the Issuer); no fee figure enters this reasoning. The certificate values above, which rest on one price article that was not re-checked, are unlikely to pay for a meter, its commissioning and an auditor [inference].
- **Aggregation does not rescue the value.** A Production Group is reported as limited to 5 MW and 50 facilities, and Issuers need not support groups [R2:S51] [R3:S20]; one fact-check reproduced the two limits in search text for Code v1.13 and another did not (doc 03 §3.11, VA-14). If they stand, at the segment's average size the count binds first: 50 installations total about 0.59 MW and 1,030 MWh a year at the same capacity factor, worth USD 450 to 670 for the group [inference]. Does the Chile Issuer support groups? TO VERIFY (the Issuer).
- **A route may already exist.** The Issuer's FAQ is reported to quote a separate issuance rate for self-consumption and, for an on-site plant serving mainly one client, to ask for sales invoices and the client contract [R2:S62]. If billing records suffice, QWATT evidence adds cost and unlocks nothing [inference]. One Verification Label holder and one accredited Chilean Platform Operator are already placed (§2.1, §5).
- **No scarcity, and demand sits elsewhere.** Recognised ERNC injections of 3,369 GWh were reported against an obligation of 1,188 GWh for September 2026 [R1:S1]. Net-billing injections already carry a statutory certificate from the distributor (art. 149 quáter, fetched mirror) [R1:F6]. Mining is reported as 83.4% of the energy traced in RENOVA in 2025 [R2:S8]. No buyer of small-site attributes was identified.
- **The gap may be closed by rule.** Bill 14755-08, as approved by the Chamber on 3 April 2023, would oblige CEN to keep traceability systems. Senate status: TO VERIFY (Senate bill tracker) [R2:S22] [R1:S3].

Position before testing: the gap is technically plausible and economically weak at the scale of one small site. The decisive unknowns are the Issuer's practice and whether any reporting user needs the evidence.

### 7.4 Cheapest tests

No engagement below has started. Documents come first: they cost only time, on a network that can open the primary sites.

|#|Test|Settles|Kills the hypothesis if|
|---|---|---|---|
|1|Read the Chile Country Assessment Report v2.0 [R2:S44], the I-REC Code for Electricity v1.13 [R8:S07] and forms SF-02 and SF-04 [R3:S20] [R3:S19] (versions snippet-level, TO VERIFY), the Labelling Authority page and the fee schedule; then ask the I-TRACK secretariat what they leave open|Evidence required without settlement data; label criteria, fees and steps; whether a QWATT record conflicts with the declaration|Only settlement data is admitted, or the label requires Platform Operator accreditation or a comparable fee|
|2|Read the RENOVA terms of use and user guide (snippet-level, TO VERIFY) [R2:S3] [R2:S2], LGSE arts. 149 bis, 149 quáter and 150 bis in the official text, and the status of bill 14755-08; then ask the Coordinador's RENOVA team|Whether small sites are in RENOVA's scope, now or by a pending rule|They are, at no cost, or extension is planned|
|3|Ask the I-REC(E) Issuer for Chile|Evidence accepted today for self-consumed generation; acceptance of third-party evidence; who acts as Production Auditor; Production Groups; fees|It already issues on existing records, or declines third-party evidence|
|4|Ask the distribution company serving a candidate site, and an SEC-authorised installer|Whether interval data from the bidirectional meter is obtainable; cost and procedure for a sealed class-declared generation meter|No reference data, or a cost many times the value in §7.3 with no other payer|
|5|Ask a verification body (an SMA-authorised auditor or a HuellaChile-recognised entity)|Whether it would rely on a QWATT evidence package for self-generation, and on what conditions|It relies on inverter portals and sees no need|
|6|Ask owners of commercial rooftop plants of 100 to 300 kW and companies that report on-site solar|What evidence their verifier or buyer requests; whether they would pay|Nobody is asked for more than they have|
|7|Ask Chilean energy counsel|Who owns the attribute of self-consumed generation; whether an evidence statement could be treated as an attribute instrument|Statements are treated as instruments|

The hypothesis is confirmed only if test 3 or 5 returns a need that existing records do not meet, test 4 returns obtainable reference data, and test 6 returns a payer.

The planned pilot is not one of these tests: the home is designed not to export (`QWATT:piloto.html:310`), so the distributor's meter will record no injection to reconcile against, and with its DC-coupled battery an AC meter at the inverter output would not measure solar generation (doc 06 §3.10). It tests method, not the gap and not demand.

## 8. What would change the recommendation, and stop conditions

1. **The Issuer declines third-party evidence.** B's certificate-facing path closes in Chile. Narrow B to evidence for self-generation reporting. If test 5 or 6 also fails, stop the market path and keep C tooling as open software.
2. **RENOVA extends to net-billing or small distributed sites at no cost, or a statute assigns attribute traceability to the Coordinador.** The gap closes for attribute tracing; QWATT's remaining role is an independent cross-check. Stop attribute-facing work in Chile unless CEN defines an intake for third-party data.
3. **The Verification Label requires Platform Operator accreditation or a comparable fee.** Drop the label route; remain a service provider to Registrants.
4. **The Issuer reads the per-request declaration as covering a QWATT record.** For a site that seeks I-REC(E), QWATT then supplies measurement evidence only, with no public evidence statement and no range marked as claimed for that energy. If the Issuer objects to that as well, condition 1 applies. Eligibility must fail closed (ADR-017).
5. **No independent auditor, installer or third signer can be engaged within the pilot budget.** No claim of independence; work stays in `ENV-A` and `ENV-B`.
6. **In the pilot the generation meter and the reference disagree beyond tolerance without explanation.** Redesign measurement (doc 06) before any external approach.
7. **Counsel finds that evidence statements are regulated instruments, or that the site owner does not own the attribute.** Suspend public statements and redesign.
8. **The Scope 2 revision makes hourly matching a requirement.** D gains value, but only through recognised granular certificates. Consider supplying an accredited issuer; do not revisit A.
9. **The outside reproduction fails or cannot be completed from public material.** Withdraw the statement that anyone can re-run the checks until the cause is fixed and the reproduction repeated.

A would be reconsidered only in the Phase 7 assessment, and only if all of these hold: a recognised scheme invites the role, an entity organisationally separate from evidence production exists to hold it, operations have passed an external audit, and counsel has given an opinion. D will be activated only when B has one site above T0 with an external review and a user supplies consumption data.

## 9. Decisions the founders must take

Numbers are provisional; doc 17 holds the register and prevails. Doc 11 cites study FD-05: keep that number.

- **study FD-01.** Adopt ADR-001: E as structure, B and C tooling active, D later, A rejected through Phase 7. Before any engineering.
- **study FD-02.** Remove issuing vocabulary from the repositories and public material ("1 QWATT = 1 MWh" stands in `soroban:README.md:64` and, in the public repository, in `QWATT:mining-rig/README.md:5`), stop calling the team-run co-signing service an independent verifier (`QWATT:whitepaper.html:215`; website reviewed from repository source, production state TO VERIFY), and decide whether the contract `qwatt-issuance` stays as a testnet experiment or is withdrawn (ADR-011, ADR-024). Before Phase 1.
- **study FD-03.** Choose the first user of evidence to test: a Registrant and Issuer, or a company and its verifier reporting self-generation. This sets the pilot site type: the planned home tests method only (§7.4); a commercial rooftop also tests the gap. Before pilot design (doc 13).
- **study FD-04.** Authorise the tests of §7.4: who holds each conversation, by when, and the thresholds that decide tests 3, 5 and 6, set before the conversations. Before Phase 0 exit.
- **study FD-05.** Name and engage an external third signer, or reword the 2-of-3 claim; confirm that no founder acts as `independent_auditor` (ADR-021). Before Phase 2.
- **study FD-06.** Set a budget for external parties: installer, calibration, one outside review, one legal opinion. Before Phase 3.
- **study FD-07.** Decide whether to seek any I-TRACK status. Not before Phase 6.
- **study FD-08.** Accept that D is never sold to a buyer as a verified statement, and that any D output about a site QWATT attests discloses that fact. Before Phase 4.
- **study FD-09.** Accept the triggers of §8 as binding points for review. Before Phase 0 exit.
- **study FD-10.** Decide which legal person holds `platform_operator` and signs with site owners and external parties (doc 11, TV11-03); corporate structuring is "named in the plan, not done" (`QWATT:instaward-2.html:185`). Before any external agreement.
- **study FD-11.** Publish the contract repository and every source a check depends on, or stop describing the checks as open to anyone (ADR-023). Before Phase 2.

## 10. TO VERIFY

Each item below is stated where it arises, with its question and who can answer it. This list collects them under local identifiers; doc 17 consolidates them as open questions and prevails on numbering. Items owned by docs 03 and 03a are cited by their identifiers.

| ID | Question | Who can answer | Where it arises |
|---|---|---|---|
| TV04-01 | Does production serve commit `78e8e3c` of the website? | Founders | §1; study FD-02 |
| TV04-02 | Who acts as Production Auditor in Chile, and does the Issuer for Chile accept evidence other than settlement data for self-consumed generation (doc 03 VA-14)? | The Issuer for Chile; I-TRACK secretariat | §2.1; §2.3; §7.4 |
| TV04-03 | Verification Label: criteria, fees, application steps, and whether a holder must also be an I-TRACK Platform Operator (doc 03a VB-01) | I-TRACK secretariat | §2.1; §8 |
| TV04-04 | Has INN accredited any validation or verification body under ISO 14065 and ISO/IEC 17029, and for which scope? | INN directory | §2.1; §2.4 |
| TV04-05 | Is a licence or authorisation required to provide evidence of renewable generation, and who owns a voluntary attribute where a contract is silent (doc 03 VA-17)? No search was made for such a rule | Chilean energy counsel | §2.2; §2.3 |
| TV04-06 | Does HuellaChile's list of accepted instruments still stand as in its 2023 guidance? | HuellaChile | §2.2 |
| TV04-07 | Wording of the Scope 2 quality criteria, cited from memory | The published Scope 2 Guidance | §2.2 |
| TV04-08 | Wording of the I-REC(E) rule on another certificate or similar instrument, and of the per-request declaration in the Chile country report; does a QWATT record conflict with either (doc 03 VA-13)? | The Issuer for Chile; the Code and the country report; counsel | §2.2; §2.3; §8 |
| TV04-09 | Does adding a generation meter behind the customer's meter need a new TE4 declaration? | An SEC-authorised installer; SEC | §2.3 |
| TV04-10 | Does any clause of the I-TRACK Standard or the EECS Rules state that the issuing and the auditing roles are incompatible? | I-TRACK Standard; EECS Rules | §4 |
| TV04-11 | Does a founder own or live at the planned pilot home (doc 11 TV11-02)? | Founders | §4 |
| TV04-12 | Prior art: corporate outcome of WePower; present status of Transelec Pulse; which ledger Cero Trade uses and what it writes there | Company registry; Transelec; the I-TRACK platform report | §5 |
| TV04-13 | What the Issuer for Chile charges for registration and issuance, and whether it supports Production Groups and within what limits. Reported figures are not reproduced and are used in no cost conclusion | The Issuer for Chile | §7.3 |
| TV04-14 | Senate status of bill 14755-08, which would oblige CEN to keep traceability systems; RENOVA's scope for net-billing and small distributed sites | Senate bill tracker; the Coordinador | §7.3; §7.4 |
| TV04-15 | Current versions of the documents test 1 and test 2 of §7.4 start from: the Chile Country Assessment Report, the I-REC Code for Electricity, forms SF-02 and SF-04, the RENOVA terms of use and user guide | I-TRACK; the Coordinador | §7.4 |
