# 01 · Executive Summary

| | |
|---|---|
| Document type | Summary |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Not applicable (summary). It adds no fact, design or number of its own. Where it differs from a document it cites, that document prevails. It reports Version 2 as doc 15 stands after the amendments of its section 13, and the auditor-role reading as it finally stands in doc 15 §A.7. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

Written for the two founders and for a reader who will open no other document. Every statement points to the document that carries it. QWATT claims no regulatory recognition, no accreditation and no authority to issue recognised certificates (doc 03 §5.3).

Five facts frame everything below. QWATT issues no certificate of any kind. It has no pilot site and no installed hardware (doc 02 §3). It has no external auditor, reviewer or verifier, and no relationship with any scheme, registry, Issuer or authority (doc 18 §1.2). No legal person is named as operator (doc 15 §A.3). Every design in this study is a proposal, and none of the corrections it recommends has been carried out (`README.md`, header and section 1).

## 1. What was asked and what was delivered

The founders' brief asked for nineteen deliverables: an assessment of the existing work, research, a comparison of operating models, a reference design, a review of it in the role of an independent auditor, a revised design, a plan and a list of what is open (`README.md`, section 3). Three were split in two; the second part carries the suffix `a`.

| No. | Document | What it establishes |
|---|---|---|
| 01 | Executive summary | This document: the conclusions and the twelve final-decision questions |
| 02 | Existing capability assessment | What the two repositories contain, with `path:line` evidence; no physical meter has been read (doc 02 §3) |
| 03, 03a | Regulatory and standards research | Where recognised instruments come from and what a technology provider can do; mostly seen as search summaries only (doc 03 §1.1) |
| 04 | Strategic operating model comparison | Five models on ten criteria; QWATT as issuer is rejected (doc 04 §6) |
| 05, 05a | System architecture and engineering specification, Version 1 | The brief's fourteen layers as a reference design |
| 06, 06a | Energy data and validation specification; rule catalogue | Measurement, ingestion, evidence tiers; rules DQ-001 to DQ-032, detectors SA-001 to SA-005 |
| 07 | Carbon accounting methodology | Calculation methods and what may not be claimed from them |
| 08 | Environmental attribute and certificate specification | Attribute ownership, certificate tracking records, limits of double-counting control |
| 09 | Cryptographic evidence and verification architecture | Hashing, signing, anchoring, and what a ledger does not show |
| 10 | Security threat model | Threats, controls and adversarial tests |
| 11 | Governance and responsibility matrix | Roles, separation of duties, key custody |
| 12 | Registry interoperability specification | What could be exchanged with a recognised registry; what QWATT cannot observe |
| 13 | Pilot implementation plan | Environments, gates and pass rule of Version 1 |
| 14 | Independent auditor report: an auditor-role review of Version 1 | Ninety findings and five suitability verdicts. The title is the brief's; the document is an internal adversarial review, not an external audit (doc 14 §0) |
| 15 | Revised system architecture, Version 2 | The response to each finding, the reduced design, the smallest pilot, the evidence gates; three readings of it in Annex A |
| 16 | Roadmap and prioritized engineering backlog | Phase 0 to Phase 8, 91 capabilities, the backlog, the first 30, 60 and 90 days |
| 17 | Open questions and unresolved dependencies | 21 founder decisions, 89 numbered questions of which 87 are open, 21 external dependencies (doc 17 §1.5) |
| 18 | Architecture decision records | 36 records, all proposals; none is signed (doc 18 §6) |
| 19 | References and source verification register | 666 sources with how each was retrieved, and the fact-check results (doc 19 §2.1) |

Version 1 is docs 05 to 13. Version 2 is doc 15 and is the study's recommendation; where the two differ, doc 15 prevails (`README.md`, section 4).

## 2. Limits of this study

These limits apply to every answer below.

1. **No physical meter has ever been read.** Every interval QWATT has batched, anchored or accrued came from a simulator, a typed file or one public historical dataset (doc 02 §3).
2. **Everything ran on a test network.** All ledger activity is on Stellar testnet; nothing is on the public network and no production system exists (doc 02 §1, §8).
3. **Most external sources were not opened.** Of 666 registered sources, 117 were fetched, 531 were seen only as summaries written by a web-search tool and 18 come from memory. Of the fetched ones, 62 are QWATT's own files, a working note, or ledger and time-stamping documentation. None of the 234 registered sources on the sites of the certificate scheme, the registry operator, the reported Issuer, the Chilean energy authorities or the standards bodies was fetched (doc 19 §2.1). Statements about what those bodies require are leads to re-read at the publisher (doc 19 §2.3).
4. **The fact-check does not repair this.** A second pass of the same process checked 182 selected claims: 41 were corrected, 35 confirmed against an opened text, 23 confirmed only by a second search summary and 83 could not be verified (doc 19 §4.1).
5. **The live website was checked for content only, one day after the study date.** The site was read from its source in the repository. On 2026-12-31 the study's editor compared the files served at `https://qwatt.org` with the basis commit: of the 209 files that a deployment of that commit would serve, 208 were served with the commit's content, none with a different content, and one, `package.json`, was not served. Which commit the hosting service built from is TO VERIFY (the founders, from the hosting record). No page was rendered in a browser, and the result says nothing about a later day (doc 02 §9).
6. **No external party was contacted.** No site, installer, laboratory, reviewer, counsel, registry or Issuer relationship exists (doc 18 §1.2).
7. **Doc 14 is an internal adversarial review, not third-party assurance.** The same holds for the readings of Version 2 in doc 15 Annex A (doc 14 §0; doc 15 §A.7).
8. **The study was prepared with an AI system.** It has not been reviewed by a lawyer, a metrologist or an accredited verifier, or by any person outside QWATT, and it is not legal, tax or regulatory advice (`README.md`, section 1). One AI-assisted process wrote the assessment, the research, the designs, the review and the response, and an AI system of the same family is named in the commit history as author or co-author of most of QWATT's code (doc 14 §0). Doc 15 lists this among the risks that remain (doc 15 §12.1).
9. **Effort figures are untested estimates** made by the same process (doc 16 §5.6).

After the review, the study's editor ran three checks. Two were run on 2026-12-30 on separate copies: the complete `npm test` chain exits 0 on a full-history clone under the Node version that continuous integration pins, and the 168 published batches of the seven-day run equal an offline replay except in `clock_skew_s` and the hashes derived from it. The third, on 2026-12-31, is the comparison of the live site with the basis commit (limit 5). All three concern the existing prototype, all are the study's own checks, and none is evidence for a pilot (doc 02 §5, §6, §9; doc 15 §9.3). They are three of the four checks that finding AF-41 of the review asks for. The fourth is not done: no counsel has been consulted on the legacy testnet assets. The finding stays partly answered (doc 15 §3).

## 3. What exists today

QWATT today is a public repository with a static site of 22 pages and a Node.js pipeline, and a private repository with one Soroban contract (doc 02 §2). The pipeline checks simulated solar readings with deterministic rules, groups them in hash-chained batches and anchors one transaction per batch on Stellar testnet. A seven-day run produced 168 batches and 168 anchors; a 14-day run was in progress at the study date, and an outage in it broke the project's own two-hour rule (doc 02 §6). The project's own suites pass: 719 cases in the public repository, none failed. `main` is not protected and continuous integration is advisory (doc 02 §5). No hardware is installed; the pilot on the project's site is a plan (doc 02 §3).

`Implemented and tested` means tested by the project's own suites on the stated input; no capability has been checked by a party outside the project (doc 02 §4). A passing test on simulated input or a successful testnet transaction is not production readiness (doc 02 §1). Each layer carries the status class of its defining capability (doc 02 §10):

| Status today | Layers |
|---|---|
| `Implemented but not independently verified` | 11 Independent verification |
| `Partially implemented` | 2 Ingestion; 3 Validation; 4 Reconciliation; 5 Cryptographic evidence; 8 Double counting; 12 Governance; 14 Applications |
| `Proposed` | 1 Physical measurement; 6 Attribute ownership; 9 Carbon accounting; 10 Hourly matching |
| `Requires external integration` | 13 Registry interoperability |
| `Requires regulatory or registry authorization` | 7 Certificate lifecycle |

`Requires independent accreditation` is the class of no whole layer; it applies to parts, such as calibration of a meter by an accredited laboratory, and QWATT cannot declare it for itself (doc 02 §10). Of the 91 capabilities doc 16 counts, three are `Implemented and tested`: the simulator and two things Version 2 does not keep. Nothing the pilot depends on has that status (doc 16 §3.4).

Three points of today's state matter more than the code (doc 02 §7, §8, §9):

- **Independence.** The two founders hold two of three keys on the anchoring and governance accounts and both relay keys, and the "verifier" is the other founder's computer. A third signer signed two drill transactions on throwaway accounts on 6 November and 18 December 2026 and no anchor of a counted run; the third governance key is a different key and has signed nothing; its holder is unnamed. Of 377 non-merge commits in the public repository, 372 name an AI assistant as author or co-author.
- **Legacy units.** Six QWATT-coded testnet assets exist; two issuers each have 42,700,000 units outstanding, and one holding sits under a lost key.
- **Public wording.** Footer disclaimers are consistent; page text is not always. Doc 02 lists thirteen items, such as "Two independent signatures".

Doc 02 ranks sixteen weaknesses. The first three: no physical measurement, no organisational independence, no authenticity of origin for the data (doc 02 §12).

## 4. What the research found

What was read: the electricity statute on two third-party mirrors, and ten official Chilean summaries and documents. Everything else in this section rests on search summaries, including every statement about the certificate scheme, its Issuer, RENOVA and the international standards (doc 03 §1.1). Unless stated, each finding is therefore (snippet-level, TO VERIFY): the question is what the primary text says, and the publisher's own document answers it (doc 17 §6).

**Where recognised instruments come from in Chile.** Four routes were found (doc 03 §5.1). The renewable quota and its registry sit with the Coordinador Eléctrico Nacional under the electricity statute, which the study read on third-party mirrors only (doc 03 §1.1, §3.6). In the same mirror text, the distributor gives a net-billing customer a certificate of its injections, usable for that quota; it covers the injected part only, and no statutory instrument was found for generation consumed on site (doc 03 §3.9). RENOVA is the Coordinador's voluntary registry for renewable attributes of electricity injected into the national system, with the Coordinador as sole operator [R2:S1] (snippet-level, TO VERIFY); no channel for third-party data, verifier role or net-billing rule was found (doc 03 §3.10). I-REC(E) certificates are issued by an accredited Issuer into a central registry; the Issuer for Chile is reported to be SCX [R2:S47] (snippet-level, TO VERIFY), which QWATT has not contacted (doc 03 §3.11). A registrant is reported to have to choose between I-REC(E) and RENOVA for the same generation and to sign a declaration with each issue request [R2:S44] (snippet-level, TO VERIFY). No statute was found that defines who owns a voluntary attribute; a negative search result is not proof of absence, and the question is for Chilean energy counsel (doc 03 §3.13).

**Internationally** the pattern is the same: in every scheme reviewed that creates a recognised attribute, the attribute comes from a designated or accredited issuer or registry (doc 03 §2.2). No framework reviewed lets a technology platform issue recognised certificates (doc 04 §6). The greenhouse-gas accounting standards reviewed create no attribute (doc 03 §2.2), and an energy attribute certificate, a carbon credit and an avoided-emission estimate are three different things (doc 03a §7).

**What is open to a technology provider.** Supplying data and evidence to a Registrant as its service provider, which needs no scheme status and gives none; applying to be an I-TRACK Platform Operator (an accredited role QWATT does not hold), which sits downstream of issuance; applying for Board approval of a Verification Label [R8:S19] (snippet-level, TO VERIFY); giving a verifier a re-computable evidence trail (doc 03a §11). None has been requested or granted (doc 03 §3.11).

**What is not open.** Issuing or representing certificates; deciding whether an Issuer accepts evidence; acting as Production Auditor for a party it is not independent of; calling its own checks verification in the ISO sense; stating that anyone's scope 2 figure is reduced (doc 03a §11).

**The possible gap.** No regulated meter measures gross generation consumed behind the customer's meter. QWATT evidence might serve an Issuer or auditor there. This is an untested hypothesis: acceptance is the Issuer's decision, and the evidence reported as asked for on-site plants today is commercial documents, not a meter record (doc 03 §5.1). Doc 04 calls it "technically plausible and economically weak at the scale of one small site" (doc 04 §7.3).

## 5. The recommended operating model

Doc 04 compared five models: A, QWATT as certificate issuer; B, evidence infrastructure; C, verification tooling for others; D, carbon and energy intelligence; E, a hybrid (doc 04 §3). It recommended E as the structure with B and C tooling active, D later and A rejected (doc 04 §6). Version 2 narrows this after the review (doc 15 §2):

| Model | Version 2 position | Why |
|---|---|---|
| C tooling | Build | Cheap, partly built, and lets a party that does not trust QWATT check its evidence (doc 04 §6) |
| B1, measurement evidence for a site's own self-generation reporting | Build | Where the implemented work is strongest (doc 04 §6), and it depends on no role that nobody has offered; it may still have no payer (doc 15 §4, CH-01) |
| B2, evidence for a certificate Issuer or registrant | Hypothesis; no build before EG-2 and EG-8 | Nobody has been asked whether such evidence is accepted or paid for (doc 15 §10) |
| D | Not built | Depends on B and on recognised instruments, adds a conflict of interest, has no code (doc 04 §4, §6) |
| A | Not built | Recognition cannot be built in software, and independence cannot be self-declared (doc 04 §6). A QWATT instrument could also cost a site owner access to the recognised scheme: the scheme is reported to refuse issuance where another instrument exists for the same energy [R8:S07] (snippet-level, TO VERIFY) (doc 04 §2.2) |

A variant with QWATT itself as verifier of its own evidence was excluded: the verifier would assess its own work (doc 04 §4). Doc 04 also states what would change the recommendation, for example the Issuer declining third-party evidence (doc 04 §8). The gates EG-1 to EG-9 named here and below are listed in section 6.

## 6. Version 1, the review and Version 2

**Version 1** (docs 05 to 13) specifies all fourteen layers of the brief at implementation level (doc 15 §1): sixteen modules, 79 tabulated database tables, 32 rules with five detectors, eleven roles and eight calculation methods (doc 15 §5.7). With the assessment, the research and the source register, the text put under review holds 313,593 words in 16 files (doc 14 §1.1). Nothing of it is built.

**The review** (doc 14) merged 105 specialist findings into 90: 1 Critical, 33 High, 49 Medium and 7 Low (doc 14 §1.4). Its opinion has two parts. As a statement of what QWATT must not claim, Version 1 is sound. As a design to build and a pilot to run, it is not ready (doc 14 §2). Five things stand between Version 1 and a credible physical pilot. The design contains the instrument it says it will not create, a record that assigns generation to a named consumer with no external certificate: this is AF-01, the one Critical finding. The physical measurement cannot yet support the tier it targets. A passed pilot would not be evidence an outsider could rely on, because every physical failure route in the pass rule has an exit held by the founders. The external basis is unread and the legal basis is absent. The specification is far larger than two founders can build and operate (doc 14 §2). The risk the review ranks first is that a scheme treats a QWATT record as another instrument for the same energy, so that the site owner's declaration to the Issuer is false or cannot be signed (doc 14 §4).

The five verdicts, as doc 14 §8 gives them. "Not suitable" means that meeting the conditions amounts to replacing part of the plan, or that a precondition outside QWATT's control is unmet (doc 14 §8).

| Use | Verdict |
|---|---|
| Synthetic testing | Suitable with conditions |
| Controlled physical pilot | Not suitable as written |
| External assurance | Not suitable |
| Recognised registry integration | Not suitable |
| Commercial certificate issuance | Not suitable |

For the last verdict the review states no conditions: no set of corrective actions leads to that use (doc 14 §8.5).

The five weakest assumptions, ranked by how much of the design falls if the assumption is false. The highest severity among the findings behind each is High (doc 14 §3):

1. that an evidence-provider role exists beside the recognised scheme: an Issuer accepts the evidence, someone audits it, and someone pays;
2. that a class-declared sub-meter behind the customer's meter, read through an owner-controlled gateway, yields a quantity an outside party will accept as generation;
3. that two founders working through one AI assistant, plus outside parties they select and pay, provide separation of duties and independence;
4. that a public test network and trust roots published by QWATT give an outside time bound and a single history;
5. that the specified system can be built and operated by two people before the pilot.

A caution on these numbers: no finding was rejected at the review's own challenge step, and the challenger was the same kind of process as the reviewers (doc 14 §1.4).

**Version 2** (doc 15) accepts 74 findings in full and 16 in part, and rejects none. "Accepted" means that the criticised element is changed or removed in the design; it does not mean that the correction is carried out (doc 15 §3). The first physical pilot is to test one hypothesis (doc 15 §2):

> On one photovoltaic site owned by neither founder, the totals QWATT records from a class-declared meter equal the totals the meter's own display shows, and a party outside QWATT recomputes those totals from the delivered evidence and the published format without QWATT's software deciding the answer.

**What changed.** The build is cut to five modules, 19 tables, 14 rules, six roles and five keys, or three keys if the ledger anchor is dropped (doc 15 §5.7). It extends the existing pipeline and does not replace it (doc 15 §4, CH-13). The site is owned by neither founder, the pilot's pass is decided by an outside reviewer's opinion on criteria fixed before commissioning, and delivery is private by default (doc 15 §4, CH-03, CH-08). Evidence gates replace the Version 1 schedule (doc 15 §10).

**What was removed** (doc 15 §2): any record that assigns an attribute; public statements denominated in energy; any figure that multiplies generation by a grid emission factor; the Soroban contract, its relay and its units; the third anchoring signer. **What was deferred behind a gate, with no work before it:** everything facing a scheme or a registry, matching, every remaining carbon method and the web application. Section 7.6 gives the list. The auditors' unverified estimate of the software effort falls from 150 to 300 person-weeks to 30 to 60 (doc 15 §5.7).

A gate is passed when the listed evidence exists and the named party has confirmed it, never on the founders' statement alone (doc 15 §10). None is passed today.

| Gate | Evidence, in brief | Stands before |
|---|---|---|
| EG-1 | (a) Public record corrected, legacy units retired. (b) Controls on the founders' own work. (c) Primary texts read | Any enquiry to an outside party other than counsel; the core build |
| EG-2 | The Issuer's written answers to five questions, or a record of no answer; confirmed notes from one verification body and at least three possible payers | Any work on B2 |
| EG-3 | A legal person; counsel's written opinion | Any data from a site |
| EG-4 | The fix-first list done; tests on synthetic and historical data against a sealed vector set written by an outside author; one bench meter read | Purchase of pilot hardware; commissioning |
| EG-5 | (a) Four procurement documents. (b) Signed engagements of the outside parties | Any pilot purchase other than the bench meter; commissioning |
| EG-6 | The reviewer's signed opinion; the holder's receipts | Any statement about the pilot result; a second site |
| EG-7 | Outside technical and security review | "Externally reviewed" about software |
| EG-8 | EG-2 with a stated need, EG-6 and EG-7; a written statement of what an issuer, registry or verification body would accept | Any scheme-facing code; any public statement denominated in energy; any emission figure |
| EG-9 | EG-6; counsel's opinion; both founders' signed authorisation | Any mainnet transaction. Mainnet is not proposed |

Nothing of Version 2 exists as described.

```mermaid
flowchart LR
  subgraph SITE["Site owned by neither founder, not identified"]
    MTR["Meter with own display<br/>proposed"]
    GW["Gateway agent<br/>proposed"]
  end
  subgraph QW["QWATT, two founders"]
    CORE["Evidence pipeline<br/>partly exists"]
    VER["Offline verifier<br/>partly exists"]
  end
  subgraph OUT["Outside parties, none engaged"]
    OWN["Site owner"]
    WIT["Commissioning witness"]
    ADV["Criteria adviser"]
    REV["Reviewer"]
    HOLD["Trust-root holder"]
  end
  TS["Second anchor<br/>proposed"]
  LEDGER["Stellar testnet<br/>exists, kept for the pilot<br/>only by a signed criterion"]
  MTR --> GW
  GW -->|"signed segments"| CORE
  CORE -->|"daily checkpoint hash"| TS
  CORE -.->|"same hash"| LEDGER
  CORE -->|"same hash, daily"| HOLD
  CORE -->|"confidential package"| OWN
  WIT -->|"commissioning record, display readings"| CORE
  ADV -->|"criteria hash, before commissioning"| HOLD
  OWN -->|"package"| REV
  VER -.-> REV
  REV -->|"recomputation and opinion"| OWN
```

The diagram simplifies doc 15 §5.1. It is proposed design: no party in it has been approached, and no issuer, registry or buyer appears in it because none is in the Version 2 context.

**The reading of Version 2.** The review read Version 2 three times, the second and third time after doc 15 had been amended in answer to it (doc 15 §13, §A.3, §A.6, §A.7). These readings are the work of the same AI-assisted process, they are readings of text, and they are not an independent audit (doc 15 §A.1). As they finally stand, none of the five verdicts changes:

| Use | Verdict for Version 2 as designed (doc 15 §A.7) | Ground |
|---|---|---|
| Synthetic testing | Suitable with conditions. Unchanged | Of six remaining conditions one is met in the text and the others are unmet in fact; no tagged revision exists |
| Controlled physical pilot | Not suitable. Unchanged | The design is now the reduced pilot that doc 14 §8.2 said would be suitable with conditions, and the ground of the verdict has moved from the plan to the evidence (doc 15 §A.3). Of the four kinds of evidence doc 14 §8.2 names, only the first exists, in part, as an unsigned draft plan. There is no procurement document, no answer from counsel, no legal person and no bench reading |
| External assurance | Not suitable. Unchanged | No measured population, no legal person, no period of operated controls |
| Recognised registry integration | Not suitable. Unchanged | No scheme text has been read and no party asked |
| Commercial certificate issuance | Not suitable. Unchanged and settled | No set of corrective actions leads to this use |

Doc 15 §A.6 lists the conditions that remain for each. In the reading's words, the verdict on the pilot "moves when the evidence exists" (doc 15 §A.3).

Final counts (doc 15 §A.7). Of the 83 findings rated Critical, High or Medium, 65 are answered in design and 15 are partly answered: AF-10, AF-13, AF-15, AF-19, AF-21, AF-23, AF-29, AF-41, AF-55, AF-57, AF-59, AF-61, AF-63, AF-68 and AF-69. Three cannot be answered by any design and need outside evidence: AF-06, AF-26 and AF-47, which concern texts nobody has read and a question only a scheme can answer. Of the seven Low findings, six are answered in design and one partly. "Answered in design" describes text. Nothing it describes is built, signed or engaged, and no finding is closed by evidence from outside the study.

The first reading also found ten new weaknesses in Version 2 itself, and the second raised eleven further points (doc 15 §A.4, §A.6). After the amendments, the last reading holds eight of the ten weaknesses, ten of the eleven points and four minor points closed in design (doc 15 §A.6, §A.7). A row marked "closed in design" is not a closed finding.

**What remains unresolved.** Open in the design after the last reading (doc 15 §A.7; doc 17 §3.10):

- Partly closed (point 5): the trust-root holder's receipts are weekly, so a day on which a hash did not arrive is seen up to a week late, and counsel may still hold three functions at once.
- Partly closed (weakness NW-6): the inventory and an effort figure for each anchoring branch do not exist, the funding programme's statements of work have not been supplied, and the question of the public network is not put to the founders.
- Partly closed (weakness NW-10): no decision record is signed, no effort ceiling is set and the short specification that is to replace the study set does not exist. Docs 16, 17 and 18 state that they now follow the amended doc 15 (doc 16 §1.1; doc 17 §1.1; doc 18 §1.1); the review has not read them again.
- Not closed at the last reading, and corrected since: two contradictions of wording, on the word "visit" and on how a lot reaches tier T3. The study's editor corrected both after the last reading (doc 15 §13.3); the review has not read the corrections.

Open in fact: nothing of Version 2 is built, no gate is passed, no outside party is engaged, counsel is unconsulted, and the legacy units and wording are still public (doc 15 §A.7). The last reading also listed the live site as unopened. Its files were compared with the basis commit on 2026-12-31 and confirm that on that day the wording was served as doc 02 describes it; the hosting record is unread, and the comparison has to be repeated once the corrections are deployed (doc 02 §9; doc 15 §10). A "risk accepted" in doc 15 §13.1 or §13.2 is a proposal to the founders, not their decision.

Doc 15 ranks fifteen risks that no design removes. The first five: nobody needs the evidence or will pay for it; the meter is wrong, mis-wired or manipulated and every reference shares the error; the two founders can together sign anything; the founders pay the outside parties and, unless a body nominates them, choose them; one AI-assisted process wrote the code, its tests, the study, the review and the response (doc 15 §12.1).

## 7. Final decision: the twelve questions

### 7.1 "What should QWATT actually become?"

A maker of tooling that records what one electricity meter measured, keeps the record so that later changes are detectable, and hands a third party everything needed to recompute the result without QWATT. Not an issuer, a registry, a verifier or a claimant: a QWATT record is an internal evidence record, is not an environmental attribute instrument and transfers nothing (doc 15 §2). In the terms of the brief this is Model C as tooling for others, with Model B1, measurement evidence that a site owner hands to whoever checks the owner's own reporting (doc 15 §4, CH-01). Whether it also becomes a supplier of evidence to a certificate Issuer or registrant cannot be decided by design. TO VERIFY: is such evidence accepted, and does anyone pay? The Issuer for Chile in writing, one verification body and at least three possible payers can answer, at EG-2 (doc 15 §10). If the answer is no, the founders choose between stopping, with the tooling left as open software, and running the pilot as a method test only (doc 17 §2.7). B1 may have no payer either, and QWATT may remain tooling without a market (doc 15 §4, CH-01).

### 7.2 "What problem can QWATT solve independently today?"

A narrow one, and smaller today than it would be if Version 2 were built.

**Today, on simulated input only** (doc 02 §3): the prototype checks readings with deterministic rules, groups them in hash-chained batches and anchors each batch hash on Stellar testnet with the two founders' keys. The published checks can be run again on the published data, except those that depend on the private contract repository (doc 15 §9.1). A range is counted once within one contract deployment and one site chain (doc 02 §10). What the prototype does not do today: its verification stops short of the raw data, nothing is signed at the origin, so whoever controls the proposer host can publish a fabricated feed that passes every check, and an error found later cannot be corrected in the record (doc 02 §12).

**If the Version 2 core is built** (proposed): a record of meter readings whose totals a third party recomputes from the raw evidence without QWATT's software, and a slot counted once within one QWATT record set (doc 15 §2, §6.1). Of the 54 capabilities marked BUILD NOW or gate evidence, the founders can complete 38 alone (doc 16 §3.4). Even then the statement that a change after anchoring would be detected by a party outside QWATT needs an outside holder with receipts for the whole period (doc 15 §8).

Neither says anything about whether a meter was right, whether the energy is renewable in a legal sense, or who holds its attribute (doc 14 §2).

### 7.3 "What problems require external institutional cooperation?"

Everything that would make the evidence worth relying on.

- **A recognised instrument** needs the device owner as Registrant, the Issuer, the registry and, without settlement data, a Production Auditor; or the Coordinador for RENOVA (doc 03 §5.4).
- **Measurement at a real site** needs a site owner who is not a founder, an installer authorised by the Superintendencia de Electricidad y Combustibles (SEC) and an accredited calibration laboratory. The laboratory's certificate is a condition of tier T3, the tier of a calibrated and commissioned meter (doc 15 §7).
- **Independence** needs a commissioning witness, a criteria adviser, a reviewer, a trust-root holder and an author of sealed test vectors. With the owner, installer, laboratory and Chilean counsel that is nine functions and, with two single acts (witnessing the signature attempt and repeating the synthetic-test gate run), seven to eleven distinct parties. None is identified and no engagement has started (doc 15 §2).
- **Knowing whether the evidence has a use** needs the Issuer's written answers, a verification body and possible payers, none of whom owes QWATT a reply (doc 15 §10, EG-2).
- **Assurance** needs an accredited verification body; **legal standing** needs Chilean counsel and a legal person (doc 17 §4).
- **The controls on the founders' own work** need one outside person: the attempt to obtain a signature through the AI assistant must be made before a witness who signs the record. This is the first point at which the plan depends on a party outside QWATT, and without it the core build does not start (doc 17 §2.1).

Doc 16 counts 16 capabilities that need a third party, all unstarted, and 8 that need registry or regulatory authorization, none planned for building now (doc 16 §3.4). Doc 17 lists 21 external dependencies; the engagement status of every one is "not started", and no fee or lead time is known for any (doc 17 §4; doc 16 §2.12).

### 7.4 "Which existing QWATT components should be retained?"

Doc 02 recommends keeping 15 of 20 components, 2 unchanged and 13 with changes; none of the changes exists (doc 02 §11). Unchanged: the reference model with differential testing, and the simulator with its fault schedule. With changes: integer-only energy accounting and canonical serialization; the interval schema; the Modbus, HTTP and CSV adapters; the gate engine, its vectors and reason registry; the batch and hash chain; the proposer and verifier split; the reconciliation tools; the event archive; the public-dataset run; the host packages; the site linter. Two of the thirteen do not survive Version 2: the statement format, because Version 2 has no statement object (doc 15 §5.8), and the three-key account policy (section 7.5). Version 2 adopts the incremental path: the existing services and feed stay, six defects are to be fixed first, and five modules are then added (doc 15 §4, CH-13).

### 7.5 "Which components should be redesigned?"

- The interval builder: it integrates polled power and clamps silently; energy must come from differences of the meter's cumulative register (doc 02 §11).
- Ingestion: no sender authentication, signature or offline spool exists; Version 2 adds a gateway agent that sends signed, hash-linked segments (doc 02 §10; doc 15 §2).
- Anchoring: one daily checkpoint hash instead of one transaction per batch, with a mandatory second anchor that does not depend on Stellar testnet and a copy to an outside holder (doc 15 §2).
- Verification: recomputation from raw evidence by someone else (doc 15 §4, CH-09).
- Approval: lots by period signed by two persons with personal keys, corrected by supersession (doc 15 §2).
- The 2/2/3 account policy: the third key has no function in Version 2. Where a ledger anchor is kept, the account holds two founder keys and is described as founder-controlled (doc 15 §8, §11).

Doc 02 left the Soroban contract as "redesign or retire" (doc 02 §11). Version 2 retires it and does not redesign it (doc 15 §6.2).

### 7.6 "Which proposed features should not be built?"

The main ones, from doc 16 §6.1:

- any record that assigns generation or its attributes to a named party;
- certificate issuance by QWATT and any new on-chain unit, asset or contract denominated in energy; the existing contract and relay are to be retired;
- avoided-emission estimates, a QWATT hourly grid factor and any figure that multiplies generation by a grid emission factor;
- a public feed of site data and public statements denominated in energy for the pilot;
- a third anchoring signer, stand-in anchors and voiding of checkpoints;
- tier T4; a founder's home as the pilot site; a storage lock longer than counsel has approved;
- any label with "independent" for an act of the founders or their code, and the label `verified by accredited body`;
- citing the study, its review or its fact-check as independent or third-party assurance;
- any statement outside QWATT that rests on a fact seen only as a search summary;
- investment material, a sale of units, revenue projections.

Certificate tracking records, the eligibility engine, registry adapters, the matching engine, every emission calculation and the web application wait behind EG-8, with no work before it. Battery and hybrid sites, a second site and the eighteen deferred rules wait behind EG-6, and mainnet anchoring behind EG-9 (doc 16 §6.2).

### 7.7 "Is Stellar necessary, beneficial or unnecessary for each architectural layer?"

Necessary for none (doc 15 §6.1).

| Layer | Stellar is | Reason |
|---|---|---|
| 1 Physical measurement | Unnecessary | A ledger measures nothing |
| 2 Ingestion | Unnecessary | Bytes are kept privately |
| 3 Validation | Unnecessary | Rules are deterministic functions anyone can run again |
| 4 Reconciliation and approved generation | Unnecessary | Counting a slot once is a property of one database |
| 5 Cryptographic evidence | Beneficial, not necessary | Gives an order and a latest-possible time QWATT cannot change afterwards; ledger close time is not an accredited time-stamp [R7:M1] (from memory, TO VERIFY), and a testnet reset removes the history [R7:D2] |
| 6 Ownership and eligibility | Unnecessary, and harmful if it carries a unit | A unit on a ledger looks like an instrument |
| 7 Certificate tracking | Unnecessary | The external registry is the record |
| 8 Double counting | Unnecessary | A QWATT ledger entry cannot see another registry |
| 9 Carbon engine | Unnecessary | A calculation needs no ledger |
| 10 Matching engine | Unnecessary | As Layer 9 |
| 11 Independent verification | Beneficial | An anchor can be checked without asking QWATT while history is served; the hosted history service keeps one year [R7:D11] |
| 12 Governance | Unnecessary in Version 2 | Account thresholds showed that two keys signed, not that two independent parties agreed |
| 13 Registry interoperability | Unnecessary | No registry reads a QWATT ledger entry |
| 14 Applications | Unnecessary | Pages only read |

For Layers 5 and 11 the alternative is checkpoint hashes with an outside holder plus a public time-stamp, by default OpenTimestamps [R7:T1]. Version 2 makes that second anchor mandatory. The Stellar testnet anchor is kept for the pilot only if the second anchor fails a criterion that both founders sign before the second anchor is tried. Neither the existence of the anchoring code nor any condition of the funding programme is a criterion. The contract and the legacy assets are to be retired, by steps the founders must authorise and send; mainnet is not proposed (doc 15 §6.2). A disclosure: the work so far ran as sprints of a funding programme that appears to belong to this ledger's ecosystem; its terms were not available to the study (doc 15 §6.1).

### 7.8 "What is the smallest credible physical pilot?"

One photovoltaic-only installation owned by neither founder nor a relative or household member of one, non-residential unless counsel has answered for a home; one type-tested AC meter with a declared class, its own cumulative register and a display; the site's inverter as second source; one gateway in a sealed enclosure (doc 15 §7). It runs 15 to 26 weeks after commissioning, with two complete billing periods and at least four display readings by the witness or the reviewer, one at an inspection without notice to QWATT. The independent reference is the meter's own display, read and photographed by a person who is not a founder; it is independent of the gateway, the pipeline and the founders, not of the meter. Seven acceptance criteria must all hold, and each depends on something the founders do not control. Any one of seven failure criteria fails the pilot, and only the reviewer's written opinion can find otherwise (doc 15 §7). No hardware other than a bench meter is bought before the legal gate and the synthetic-test gate are passed and four procurement documents are on file: the meter's type-test document and register map, an accredited laboratory's quotation, an authorised installer's written agreement and a signed agreement with a named site (doc 15 §10, EG-5).

It is small in hardware and not in people. It needs nine outside functions and two single acts, held by seven to eleven distinct parties, each paid by the founders except the owner. No site is identified, no party has been approached, no fee is known, and nothing shows that any is available at a cost the founders accept (doc 15 §2). If an outside function cannot be filled, there is no pilot in this sense: at most a field trial, capped at tier T2 and reported as internally reviewed (doc 15 §10, EG-5).

The pilot will not show that the meter is accurate beyond its own documents, that the energy is renewable in a legal sense, that any scheme or buyer would accept the evidence, or anything about emissions (doc 15 §7).

### 7.9 "What would convince an independent auditor that QWATT's evidence is reliable?"

Evidence, not design text. The review names what would move its pilot verdict: a revised plan carrying its corrective actions, the procurement gate closed in writing, counsel's written answers with a named legal person, and bench readings from one physical meter; no single item suffices (doc 14 §8.2). After a pilot, the auditor-role reading names three things to check first (doc 15 §A.5):

1. the display readings, recomputed from the photographs and the raw intervals without QWATT's verifier;
2. the holder's records, obtained from the holder and not from QWATT;
3. who chose, paid and helped each outside party, and whether each signature was a person's act.

For formal assurance the evidence is an engagement letter from a verification body naming subject, criteria and assurance level after it has seen pilot data; reasonable assurance is not in sight (doc 14 §8.3). One limit remains whatever is done: the founders pay the outside parties and, unless a body nominates them, choose them (doc 15 §12.1).

### 7.10 "What would prevent QWATT from making misleading environmental claims?"

Nothing prevents it completely: a founder can still copy a number and a third party can still misquote (doc 14 §4.1). Five measures reduce the risk.

1. Not building what produces a claim: no attribute assignment, no public energy-denominated statement, no emission figure before EG-8, and the legacy units to be retired (doc 15 §2).
2. A fixed table of what may be stated at each stage (doc 15 §9.1; section 8 below).
3. Seventeen corrections to the public site and the repositories, and a wording test that fails on the old text (doc 15 §9.2; doc 16 §4.3).
4. The list of what QWATT must not claim, including recognition by any authority (doc 03 §5.3).
5. Two rules on the study itself: it is not cited as independent assurance, and no statement outside QWATT rests on a fact seen only as a search summary (doc 14 §9.4).

None of the corrections has been made: the legacy units and wording are still public (doc 15 §A.7).

### 7.11 "What should the two founders build over the next 30, 60 and 90 days?"

Mostly not software. Day 0 is the day both founders record the hours each commits; no calendar date is promised, and the plan assumes 20 to 40 hours a week per founder (doc 16 §1.4, §4.1).

| Window | Work | Outside contact |
|---|---|---|
| Days 1 to 30 | Controls first: an answer on each host, a signed assistant policy, `main` protected, change records. The reading of the primary texts and the CI item start on day 1. Corrections to the public record; the retirement transactions once the current run has ended (the repository gives 7 January 2027, 03:00 UTC, `QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:97`) (doc 16 §4.2) | Chilean counsel only, for scope and a fee quotation |
| Days 31 to 60 | EG-1 completed in its three parts; a signature attempt witnessed by a person outside QWATT; then four fix-first items in the existing code; then the EG-2 enquiries (doc 16 §4.3) | A witness; meter suppliers for documents; an engineer with no stake in QWATT, asked to challenge the effort sizes; the Issuer for Chile in writing, one verification body, at least three possible payers |
| Days 61 to 90 | The EG-2 result set against thresholds signed beforehand. Only if EG-1 is met: two spikes, one bench meter bought and read, the second-anchor spike, the first half of the specification (doc 16 §4.4) | Counsel engaged; nomination requests to two bodies the founders do not control; a calibration laboratory, an installer and candidate authors of the sealed test vectors asked, none engaged |

At day 90, if the plan holds, the modules of the core build have not started, no site exists, and the only pilot money spent is one bench meter, whose reading would be the project's first of a physical meter. The three windows sum to 70 to 192 person-days against an assumed capacity of 64 to 129; if they do not fit, the order stands and the windows stretch (doc 16 §4.5). Whether and when a person outside QWATT witnesses the signature attempt is not in the founders' hands; if no witness is found, the fix-first work and the core build do not start (doc 16 §4.3).

By the plan's own unverified sizes, the core build then takes 22 to 53 person-weeks, between about 3 and 12 months at the assumed capacity (doc 16 §2.12). All the sized work of the plan, up to and including the pilot, sums to 205 to 528 person-days: between 5 and 24 calendar months of the founders' work at the assumed capacity, before any waiting for outside parties, and with no slack. The pilot's 15 to 26 weeks are elapsed time and lie inside that span only if the legal and procurement work runs beside the build (doc 16 §5.6). No fee or lead time of any outside party is in these figures (doc 16 §2.12).

### 7.12 "What decisions must the founders make before engineering begins?"

Twelve of the 21 founder decisions, in three groups (doc 17 §2.1). None is recorded as taken.

1. **First, before any change to the existing code other than the CI item:** the assistant policy, who administers which host, and branch protection (study FD-14).
2. **Before any enquiry to an outside party other than counsel:** authorising and sending the retirement transactions (study FD-12); the corrections to the public site and repositories (study FD-02); the wording on the third signer (study FD-05); publishing the contract repository as an archive or changing the wording (study FD-11).
3. **Before the core build:** adopting the study by a signed statement of what each founder read, and signing the decision records (study FD-16); the operating model (study FD-01); the gates and stop conditions as binding (study FD-09); an effort and money ceiling (study FD-13); the criterion for the ledger anchor (study FD-17); no emission figure before EG-8 (study FD-08); rulings on the amendments and proposed risks of doc 15 (study FD-19).

Two things need no decision and may start at once: the reading of the primary texts and the CI item (doc 17 §2.1). Two further decisions are not conditions of the build and are still asked for in the first 30 days, because other steps wait on them: the thresholds for "a need" and "a payer", signed before the first EG-2 conversation (study FD-04), and the legal person (study FD-10) (doc 16 §4.2).

For four of the twelve (study FD-08, study FD-14, study FD-17 and study FD-19) doc 15 already writes one answer into the design. That answer is a proposal; the founders have signed nothing (doc 17 §2).

## 8. What QWATT may and may not say today

From doc 15 §9.1, row "Today". Later stages are tabulated there.

| | Wording |
|---|---|
| May state | A testnet prototype checks simulated solar readings with deterministic rules and anchors batch hashes on Stellar testnet with the two founders' keys. The published checks can be run again on the published data, except those that depend on the private contract repository. No hardware is installed. The code and its tests were written with an AI assistant and tested only by the project |
| May not state | "Counted once" or "no double counting" without "within one QWATT record set". "Independent" signatures or verifier. "2-of-3" as an outside check. Anything about a physical meter, renewable origin, certificates or emissions. Continuity of operation. "External review" |
| Excluded at every stage | Calling a QWATT record a certificate or a credit; "immutable"; "guarantee"; any price, investment or sale content |
