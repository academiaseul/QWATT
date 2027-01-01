# 14 · Independent Auditor Report (auditor-role review; not an external audit)

| | |
|---|---|
| Document type | Auditor-role review of Version 1 (internal; not an external audit) |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Reviews Version 1 (docs 02 to 13, and doc 19 where it bears on them). Doc 15 (Version 2) had not been written at the date of this report and is to answer it. Doc 15 does not revise this report: where it does not act on a finding, the finding stands. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

## 0. Nature of this review

Read this section before any other.

1. **What this is.** An adversarial review of the Version 1 architecture and feasibility study, written in the role of an independent auditor, as the founders' brief requests (brief §13). The role assumes no financial, professional or personal relationship with QWATT, and owes the documents no deference.
2. **Who produced it.** It was produced inside the same study, by reviewers who did not write Version 1. The study, including this review and the challenge step applied to it, was prepared with an AI system of the same family that the commit history names as author or co-author of most of QWATT's code (doc 02 §1, §7). The words "specialist reviewer", "second reviewer", "lead auditor", "second reader" and "the auditors" in this report each name a separate run of that AI system under its own instructions. None of them is a person, and no person took part in the review or in the challenge step. Their independence from the authors of Version 1 and from one another is independence of instruction and of what each was given to read, nothing more. They share that system's blind spots. Finding AF-19 is about exactly this.
3. **What it is not.** It is not an external audit. It was not performed by an accredited body or by any person outside the study. It involved no site visit, no interview with the founders or with any third party, no inspection of a host, account or live website, and no access to primary regulatory, registry or standards sources. Under the study's own rule (doc 11 §6.1, SOD-02) it could carry no status above `internally reviewed`.
4. **How it may be used.** As a list of defects to correct and questions to answer. It must not be cited as third-party assurance, as an independent audit, or as evidence that anyone outside QWATT has examined the design. The word "auditor" in the title is the brief's; the qualification in the title is this report's.
5. **What it can and cannot establish.** Statements about the repositories were checked at the cited file and line. Statements about the proposed design are a review of text: nothing proposed in Version 1 has been built. Statements about what a scheme, an Issuer, a regulator or a standard requires could not be tested at source by the study or by this review.

## 1. Scope, method and limitations

### 1.1 What was examined

| Item | Content |
|---|---|
| Documents under review | Docs 02, 03, 03a, 04, 05, 05a, 06, 06a, 07, 08, 09, 10, 11, 12 and 13: 274,817 words; with the source register doc 19, 313,593 words in 16 files |
| Commissioning brief | §6 (principles), §10 (pilot), §13 (this review) and the non-negotiable constraints |
| Repositories | QWATT at `78e8e3c` and qwatt-soroban at `bfedf5f`, read-only |
| Research behind the study | Working papers r1 to r8 and their fact-check files (published with the study under `working-papers/`), and `working-papers/sources.json` |
| Authors' unsettled points | The authors' own working notes on what they could not settle were used as leads. They are not part of the document set and are not cited as evidence of it |

### 1.2 Method

Seven specialist reviewers each read Version 1 through one lens and recorded findings with evidence. A second reviewer then challenged every finding against the documents and the repositories. The lead auditor consolidated the result. A second reader then checked the consolidated report against the brief's §13, the specialists' texts and the documents, and corrected it in place (last row of section 1.3).

| Lens | Subject | Read in full | Findings |
|---|---|---|---|
| L1 | Metering and physical data integrity | Docs 06 and 06a (every rule card); doc 13 §1, §3, §5, §6, §9, §10; doc 10 T-01 to T-08 and T-32 | 14 |
| L2 | Regulatory position, attribute claims, registries, double counting | Docs 04, 08 and 12; doc 03 §1 and §3.6 to §6; parts of docs 02, 07, 09 and 13 | 15 |
| L3 | Carbon accounting and matching | Doc 07; the related blocks of docs 03 and 03a | 15 |
| L4 | Security, cryptography, ledger use, key management | Doc 09; most of doc 10; doc 11 §1, §6, §7; doc 05a §7, §8, §11 to §13; the anchoring, signing and contract code | 15 |
| L5 | Governance, independence, conflicts of interest, pilot credibility | Docs 11 and 13 | 15 |
| L6 | Engineering feasibility and unnecessary complexity | Doc 05a; the structural sections of docs 05, 06, 09, 12 and 13 | 16 |
| L7 | Evidence quality and internal consistency of the study | Docs 02, 03, 03a, 04, 07, 08, 12 and 19 by sample; the source register and all eight fact-check files | 15 |

Each specialist searched the whole folder before recording that something was absent. A search can miss a paraphrase.

### 1.3 Sampling and recomputation

| Check | Result |
|---|---|
| Rule arithmetic (L1) | Unit tests or worked numbers of 34 rule cards of doc 06a and both worked examples of doc 06 §5.7 and §5.9 recomputed. No arithmetic error |
| Carbon and matching arithmetic (L3) | Every worked example of doc 07 §3.0 to §3.8 and §8.8 recomputed in integer arithmetic. All figures correct |
| Statement sample (L7) | 93 factual statements traced in docs 02, 03, 03a, 04, 07, 08 and 12. Repository facts: 61 sampled, 60 supported, 1 incomplete. Fetched quotations: 13 sampled, 13 found verbatim. Snippet-level external facts: 16 sampled, all faithful to the working papers, none established as true. Statements of status: 3 looked for, 3 failed (AF-03, AF-88) |
| Source register (L7 and challenge) | 666 sources: 117 fetched, 531 snippet-level, 18 from memory. Composition of the 117 in AF-06 |
| Counts of what Version 1 specifies (L6) | Section 6.8 |
| Study's own tools, run by the auditors | Cross-reference check: 1,314 references, 0 unresolved. Identifier check: 0 undefined uses in the series it covers. Claims linter: 8 candidate lines, all prohibitions or quotations |
| Second reading before release | Twenty-six specialist findings compared in full, and three in part, with their register records and with the challenge result: none dropped; two details restored (AF-05, AF-17). Every quoted fragment of 14 characters or more in the evidence fields of the register searched by script: of 586 after correction, 564 are in the study's documents, 18 in the repositories, the working papers or the brief, and 4 in the study's fetched copies of the Stellar documentation. Section references checked by script against the section each quotation sits in, and by hand where the script could not decide; more than sixty repository citations opened at the cited line. Corrected: one misquotation in AF-68 and one in section 6.1; wrong section or line references in AF-10, AF-29, AF-34, AF-50, AF-54, AF-56, AF-60, AF-79, AF-83 and in sections 3.2 and 6.1; a statement that section 6.2 attributed to the study and the study does not make. Added for completeness against the brief: sections 3.6 and 4.1, failure scenarios F-11 and F-12, and rows in sections 6.1, 6.2 and 6.8. Not recounted: the 312 `TO VERIFY` identifiers and the 1,314 cross-references named in section 7. This reading has the limits of section 0 |
| Lead auditor's own checks | Word count; 241 occurrences of ADR identifiers and 312 distinct TO VERIFY identifiers in docs 02 to 13 (AF-59); re-opened the `ATTRIBUTE_ASSIGNED` passages in docs 05, 05a, 06, 07 and 08, criterion AC-A9 and readiness items RG-13 and RG-14 in doc 13; confirmed that "custodian" does not occur in docs 05a, 09 or 13; converted line references to sections |

### 1.4 The challenge step and its numbers

| Measure | Number |
|---|---|
| Specialist findings submitted | 105 |
| Upheld as written | 42 |
| Upheld with a correction to evidence, consequence or scope | 63 |
| Not upheld | 0 |
| Severity reduced at challenge | 7 (one from Critical to High, three from High to Medium, three from Medium to Low; listed in annex A) |
| Severity raised at challenge | 0 |
| Findings after merging duplicates across lenses | 90 |
| By severity after challenge and merging | Critical 1; High 33; Medium 49; Low 7 |

No finding was rejected in whole. Parts of several findings were not upheld and have been removed; annex A lists them with the reason. Every correction made at challenge is applied in the register. A recurring correction was that the specialist had not credited a control, caveat or acknowledgement that the documents already contain. The register therefore says, finding by finding, what is already present and what is missing.

Zero rejections out of 105 should be read with section 0 in mind. The challenge step was produced by the same kind of process as the findings. A challenger who shares the reviewers' assumptions corrects their citations more readily than their judgement.

### 1.5 Limitations

1. No primary regulatory, registry or standards text was opened by the study or by this review. Where a finding judges the design against a scheme rule, it judges against the study's paraphrase of a search summary.
2. Nothing proposed in Version 1 exists. No proposed schema, query or code was executed. No transaction was sent and no live ledger read was made. Two findings (AF-21, AF-62) rest partly on Stellar protocol rules that were read in the study's fetched copies of the documentation and not exercised on a network.
3. No specialist read every document in full. Docs 03, 03a and 19 were outside the engineering lens; docs 06a, 07, 08, 10 and 11 were sampled by some lenses.
4. Effort figures are estimates by one reviewer from counts and ranges. The two estimating methods disagree by about a factor of two (AF-29).
5. Nothing was confirmed with the founders. Questions only they can answer are in section 10.
6. The review is of documents dated 2026-12-30. Docs 15 to 18 did not exist at that date and are not covered.

## 2. Overall opinion

Version 1 is two different things, and the opinion on each is different.

**As a statement of what QWATT must not claim, it is sound.** The study says that everything run so far used simulated data or one public dataset on a test network, that no physical meter has been read, that QWATT cannot issue or imply certificates, that a public ledger does not prevent double counting across registries, and that cryptographic integrity says nothing about whether a meter was right. Those conclusions rest on repository facts that were checked at the line, and they survive even if every unread external fact is wrong. The documents are candid about their limits to a degree that made much of this review a matter of confirming acknowledged gaps.

**As a design to build and a pilot to run, it is not ready.** Five things stand between Version 1 and a credible physical pilot.

1. **The design contains the instrument it says it will not create.** An allocation basis lets an owner assign generation to a named consumer with no external certificate, exclusively, with certificate eligibility blocked and the seller's attributes shown as transferred (AF-01). That contradicts the study's central position and is the one Critical finding.
2. **The physical measurement cannot yet support the tier it targets.** The chain of meter, laboratory, installer, reviewer and site is unconfirmed (AF-10). After commissioning, nothing compares QWATT's totals with the sealed meter's own display (AF-11). Behind the customer's meter, no independent instrument bounds generation from above (AF-13), and the top tier can be reached by a test that cannot fail when generation is overstated (AF-09).
3. **A passed pilot would not be evidence an outsider could rely on.** Every physical failure route in the pass rule has an exit held by the founders (AF-14). One reviewer, selected and paid by the founders, sets the criteria and judges against them (AF-15). A founder's home remains a permitted site (AF-17). The two founders' separation of duties runs through one AI assistant (AF-16), and "independent verification" runs QWATT's own code against trust roots QWATT publishes (AF-18, AF-22).
4. **The external basis is unread and the legal basis is absent.** No text of the scheme, the registry, the Chilean energy regulators or the standards bodies was opened (AF-06). No legal person, no counsel's answer and no confirmed commencement date stand behind the collection of a household's data (AF-07, AF-08). Energy-denominated test units and issuance vocabulary are still public (AF-05).
5. **The specification is far larger than two founders can build and operate, and its first gate inherits most of it.** Nothing estimates the effort (AF-29). The gate that releases the purchase of a meter requires a matching engine and certificate tracking records (AF-30). The first physical reading comes after the software (AF-32). Engineering is not conditioned on the cheap tests that decide whether half the layers are needed (AF-31).

None of the five is a reason to stop. Each has a stated correction, and most corrections remove work rather than add it. The smallest credible build the auditors can describe is about one fifth of Version 1 by an unverified estimate (section 6.8), and the most valuable physical control missing from the plan costs one photograph per visit (AF-11).

The conclusion in section 8 is: suitable with conditions for synthetic testing; not suitable as written for a controlled physical pilot; not suitable for external assurance, for recognised registry integration or for commercial certificate issuance. The pilot verdict was the one point on which the specialists disagreed. Section 8.2 records the disagreement and the reason for the decision.

## 3. The five weakest architectural assumptions

Ranked by how much of the design falls if the assumption is false.

### 3.1 That an evidence-provider role exists beside the recognised scheme: an Issuer accepts the evidence, someone audits it, and someone pays

| Aspect | Assessment |
|---|---|
| Why it is weak | The role needs four things at once, none offered: an owner willing to be Registrant, the Issuer's discretionary acceptance of non-settlement evidence, a Production Auditor or a label route, and a payer. The study's own numbers point the other way: a few US dollars of attribute value per small site per year, against a meter, a calibration, a commissioning and an auditor. The compatibility question the study calls first to settle is unanswered, and the design publishes by default |
| Evidence | AF-02, AF-03, AF-04, AF-06, AF-31, AF-57. Doc 04 §7.3: "technically plausible and economically weak at the scale of one small site"; doc 04 §7.4: "No engagement below has started" |
| What would test it | Reading the Code in force and the Chile country report at source; four written questions to the Issuer (evidence accepted without settlement data, increment, tail, period); one conversation with a verification body; three prospective payers. Four to six weeks, no engineering |
| What follows if false | Layers 6 to 8, 10 and 13 (eligibility, certificate tracking, double-counting mirror, matching, registry port) have no use. What remains is measurement evidence for self-generation reporting plus verification tooling, which is a smaller and more defensible product. Doc 04 §8 already names it |

### 3.2 That a class-declared sub-meter behind the customer's meter, read through an owner-controlled gateway, yields a quantity an outside party will accept as generation

| Aspect | Assessment |
|---|---|
| Why it is weak | The meter, laboratory, installer and site are unconfirmed. The value recorded is a protocol register read by a computer the owner holds, checked against the display once. The self-consumed share has no ceiling from any instrument the owner does not control. Whether any scheme counts this quantity (gross or net, AC or DC) is unknown, and the one registry rule read in full excludes inverter data |
| Evidence | AF-09 to AF-13, AF-43 to AF-47, AF-49, AF-65. No physical meter has been read (QWATT:ingest/README.md:115-116) |
| What would test it | A bench meter read for two to four weeks in the first month (AF-32); the four-item procurement gate (AF-10); the Issuer's answer on measurement point (AF-47); display closure and one site energy balance by the reviewer in the pilot (AF-11, AF-13) |
| What follows if false | The pilot yields T1 or T2 records: useful for developing the method, not for any statement about generation. The tier model above T2 has no reachable case, and the behind-the-meter route closes whatever QWATT builds |

### 3.3 That two founders working through one AI assistant, plus outside parties they select and pay, provide separation of duties and independence

| Aspect | Assessment |
|---|---|
| Why it is weak | The second signature adds a second key, not a second judgement, where one tool prepares both sides. Labels described as computed are computed from attributes the founders enter. The one outside reviewer writes the criteria and judges against them. At a founder-owned site, operator, owner, data provider and custodian of the seals are one party. The study itself was written, checked and reviewed by the same process |
| Evidence | AF-12, AF-14 to AF-19, AF-24, AF-25, AF-50, AF-51, AF-53. Doc 11 §1.4: "No document states what the assistant may operate, approve or record" |
| What would test it | A signature-acquisition test from the assistant's real account; one approval check per class done without the assistant; a reviewer nominated by a body the founders do not control; a second outside party that judges and did not set the criteria; a site owned by neither founder |
| What follows if false | Every authorization level above single-party, every review status and every pilot pass is the founders' own statement. That may be acceptable for a development pilot if it is labelled so. It is not acceptable under any label that contains "independent", "reviewed" or "multi-party" |

### 3.4 That a public test network and trust roots published by QWATT give an outside time bound and a single history

| Aspect | Assessment |
|---|---|
| Why it is weak | The network will be reset on a date nobody at QWATT controls, and one organisation validates it. The second anchor that survives a reset is optional in three documents and specified in none. No party outside QWATT holds the roots or watches the feed. Two founders' signatures can void a checkpoint, declare a gap, back-date a compromise or move to a new account, and the verifier has no verdict for a history that contains such an event |
| Evidence | AF-21, AF-22, AF-23, AF-53, AF-62, AF-63, AF-69 |
| What would test it | A reset rehearsal in which an outside party verifies a second-anchor proof with tools QWATT did not supply; an outside holder who receives roots and weekly checkpoint hashes and confirms them at pilot close; test packages built to contain each exception event |
| What follows if false | The architecture is a signed database with extra machinery. That is the option doc 09 §3.3 itself calls sufficient with an independent time-stamp and a witnessed log, and it should then be chosen on purpose and described as such |

### 3.5 That the specified system can be built and operated by two people before the pilot

| Aspect | Assessment |
|---|---|
| Why it is weak | Sixteen modules, about 85 tables, about 110 API operations, 37 rules and detectors, 34 screens, 22 deployment nodes, 17 monitored signal families and nine recurring drills, with no effort estimate anywhere. The first pilot gate requires most of it. The operations record with nine units and no database already shows a missed recovery rule and operator error as a recorded cause |
| Evidence | AF-29, AF-30, AF-32, AF-33, AF-34, AF-61, AF-79 to AF-83. Doc 13 §8.1: "The study has no basis for a date" |
| What would test it | An item-level build list with effort ranges and a ceiling set by the founders, challenged by an engineer with no stake; three months of running the proposed change controls and alerts on the existing system |
| What follows if false | The pilot waits one to three years for software (auditors' unverified estimate), or starts on a partial build whose untested parts carry the claims. The corrective is the reduced build of section 6.8 |

### 3.6 Severity, correction, confirmation and residual risk for the five assumptions

The brief asks for these fields for every finding. Each assumption above is a group of register findings. The table gives the fields for the group; the findings named in each "Evidence" row give them in full.

| Assumption | Highest severity among its findings | Corrective actions (section 9) | Required independent confirmation | Residual risk after correction |
|---|---|---|---|---|
| 3.1 Evidence-provider role | High (AF-02, AF-03, AF-04, AF-06, AF-31) | P-02, P-06, P-16, P-26; R-01 to R-06; N-14 | The I-REC(E) Issuer for Chile, in writing; the I-TRACK secretariat; Chilean counsel; one verification body; at least three prospective payers | Issuer discretion is revocable case by case and an answer can change with the next Code version. The answers may be non-committal and leave the hypothesis open |
| 3.2 Sub-meter behind the customer's meter | High (AF-09 to AF-13) | P-07 to P-13, P-20, P-24; A-03, A-04; R-03; N-06, N-07 | The calibration laboratory, the installer and the meter supplier; the independent technical reviewer for the display readings, the repeated inverter-off test and the site energy balance; the Issuer on measurement point and on the ceiling evidence it would require | Owner and installer colluding with a correctly counting meter on the wrong circuit remains possible between inspections. The Issuer may accept only settlement or distributor metering |
| 3.3 Separation of duties and independence | High (AF-12, AF-14 to AF-19, AF-24, AF-25) | P-09, P-12 to P-15, P-24, P-26, P-28; A-01, A-05, A-06, A-08, A-12; R-11; N-07, N-12, N-13 | A nominating body the founders do not control; a second outside party that did not set the criteria; the author of a recomputation that used no QWATT code; each external signer through its own channel; a human reviewer outside QWATT | A paid reviewer remains paid by its client. Collusion or shared belief between two founders can be disclosed, not removed. Disclosure does not remove the blind spot the authoring process shares |
| 3.4 Outside time bound and single history | High (AF-21, AF-22, AF-23) | P-17 to P-21, P-28; N-11 | An outside party that verifies one second-anchor proof with tools QWATT did not supply; an outside holder of the trust roots, confirming in writing; the external reviewer, on test packages built to contain each exception event | A second anchor gives time, not single history. One custodian chosen by QWATT detects rewriting after its first copy, not fabrication before it. Visibility is not prevention |
| 3.5 Buildable and operable by two people | High (AF-29, AF-30, AF-32, AF-33, AF-34) | P-08, P-16, P-19, P-21, P-25; A-07, A-11; N-08, N-10, N-11 | An engineer with no stake in QWATT, on the reduced work breakdown and its estimate; Chilean data-protection counsel before any lock longer than 90 days; the external reviewer, on the operations log at close-out | An estimate made before the new code exists can be wrong by a factor of two either way. Two people have no cover for illness or absence. Scope can return through "the brief asks for it" |

Weak assumptions of narrower reach are recorded in the register and are not repeated here: the boundary and poll-period rule (AF-42), thresholds not fitted to any meter (AF-48), parameters more precise than their evidence (AF-58), a QWATT-computed hourly grid factor (AF-73) and the missing incremental option in the options analysis (AF-81).

## 4. The ten largest operational and regulatory risks

Ranked by the auditors' judgement of impact first and likelihood second. Likelihood is stated as reasoning, not as a number: the study gives no basis for a probability.

| Rank | Risk | Likelihood reasoning | Impact reasoning | Evidence | Early warning sign |
|---|---|---|---|---|---|
| 1 | A QWATT record is treated by a scheme as another instrument for the same MWh, and the site owner's declaration to the Issuer is false or unsignable | Unknown, and not small: the rule is known only from search summaries, the Issuer has not been asked, and the design both publishes energy-denominated statements by default and contains an exclusive assignment record | Severe and not reversible: public anchored records cannot be withdrawn; the owner, not QWATT, signs the declaration and carries the reported penalties; the owner may lose access to the recognised scheme | AF-01, AF-02, AF-04, AF-38 | The Issuer declines to answer in writing, or asks what a "statement" conveys; a site owner asks whether using QWATT affects registration |
| 2 | A household's meter data is collected, locked and anchored with no legal person as controller, a consent that cannot explain deletion, and the amended data-protection law possibly already in force | High if the planned home is used: every precondition is open today and no gate asks for any of them | High: fines under the amended text reported up to 20,000 UTM, read on a mirror (doc 03 §3.16); a defective consent removes the pilot's evidence base; an irreversible storage lock makes the error permanent | AF-07, AF-08, AF-34, AF-67 | The first household data export is received (doc 13 §4 plans class B1 exports from W2) before FD-10 is closed; counsel's opinion is still "a quote to obtain" at PG-R |
| 3 | An Issuer, counsel, programme reviewer or regulator finds the legacy energy-denominated units, the revenue wording and a live contract with issuance vocabulary before QWATT has dealt with them | High: external enquiries start at W0 depending on "Nothing", and the material is public and linked | Medium to high: loss of credibility at the first contact with the parties the strategy depends on; possible exposure under financial-market or consumer rules that nobody researched | AF-05, AF-41, AF-78, AF-86 | An outside party quotes "1 QWATT = 1 MWh" or the ESG-buyer sentence back to the founders |
| 4 | Generation is overstated at a behind-the-meter site and no control detects it | Moderate where the owner benefits; the documents list five undetected cases and the minimum configuration omits every instrument that could bound the self-consumed share | High for any use that relies on the quantity; low while records stay at T1 with no claim | AF-09, AF-11, AF-12, AF-13, AF-44, AF-65 | Monthly specific yield above the site's clear-sky expectation; implied consumption far from the pre-installation billing history; display and recorded totals not compared |
| 5 | The pilot is completed and "passes" but produces nothing an Issuer, verification body or buyer can rely on | High under the plan as written: the measurement chain may yield T1 or T2, the pass rule tolerates an adverse review, the site may be a founder's home, and the reviewer judges criteria it set | High: about nine months from W0 at the earliest by the plan's own offsets (doc 13 §8.1), and the pilot budget, spent without advancing the question the pilot serves | AF-10, AF-14, AF-15, AF-17, AF-18, AF-47, AF-52 | No named meter model, laboratory or non-founder site by W8; acceptance values still described as proposals at commissioning |
| 6 | The founders build for one to three years (auditors' unverified estimate, AF-29) and then learn, from tests that needed no engineering, that the certificate-facing role is not accepted or not paid for | Moderate to high: the tests run "beside" the engineering, and the study's own position before testing is that the gap is economically weak | High: most of Layers 6 to 10 and 13 would have been specified and partly built for nothing | AF-03, AF-29, AF-30, AF-31 | Phase 1 work starts before the reading sprint and the Issuer questions are done; ADR-001 is adopted without its condition |
| 7 | Operations lapse: alerts unanswered, drills skipped, approvals queued, or one founder unavailable for weeks | High: it has already happened at smaller scale, and the design adds a database, object lock, a key service, daily two-person approvals and seventeen signal families | Medium to high: gaps in the operations log of a system whose claim is continuity; a site owner left with a sealed device and nobody able to sign a correction or deletion | AF-33, AF-55, AF-80 | A drill date passes unrecorded; the anchor gap exceeds the stated limit again; one founder holds the only organisation-owner account |
| 8 | The outside time bound and the single history are lost or quietly replaced: a testnet reset, a voided checkpoint, a declared gap, a new account, or a signature obtained through automation | High for the reset: the operation period is 15 to 26 weeks (doc 13 §5.6) and resets are reported at two to four a year (working paper r7 §8). Unknown for the rest, and nobody outside would see it | High for evidence value: after the event, when anything was anchored is QWATT's word; a package can still read CONSISTENT | AF-21, AF-22, AF-23, AF-25, AF-53, AF-63 | PG-R approaches with no specified second anchor and no named outside holder; the assistant's host account is still undocumented (TV11-06) |
| 9 | A carbon or matching figure leaves QWATT and is read as a market-based result, an avoided-emission claim or granular certification | Moderate: the module is unbuilt, but the use codes that would stop it do not close, and the repository already carries the forbidden wording | High for claims integrity, which is the brief's first concern; a buyer repeats the figure publicly | AF-01, AF-26, AF-27, AF-28, AF-72, AF-74, AF-78 | A site owner or buyer asks for "tonnes avoided" or "% matched"; an analytics run appears on a buyer screen |
| 10 | The study, or this report, is relied on by an outside party as regulatory fact or as independent assurance | Moderate: the register describes its evidence more favourably than the research does, "Independent Auditor Report" is the brief's title, and only one document discloses how the study was produced | Medium to high: a decision by a site owner, funder or counterparty taken on unread rules; the same misdescription the study criticises on the website | AF-06, AF-19, AF-20, AF-57, AF-88 | A document of the set is sent outside QWATT without the disclosure of section 0; a snippet-level fact appears in an agreement, application or public page |

### 4.1 Severity, correction, confirmation and residual risk for the ten risks

Each risk is carried by the findings in its "Evidence" column. The table gives, for each risk, the fields the brief asks for; the findings give them in full.

| Rank | Severity of its findings | Corrective actions (section 9) | Required independent confirmation | Residual risk after correction |
|---|---|---|---|---|
| 1 | Critical (AF-01); High (AF-02, AF-04); Medium (AF-38) | P-01, P-02; R-02, R-03, R-06, R-07; N-01 | The I-REC(E) Issuer for Chile, in writing; the I-TRACK secretariat; the Coordinador for RENOVA; Chilean energy counsel | The Issuer may decline to answer a party with no scheme role. Users can still treat evidence statements as informal claims in their own reports |
| 2 | High (AF-07, AF-08, AF-34); Medium (AF-67) | P-04, P-05, P-06, P-21, P-23; N-08 | Chilean data-protection counsel, in writing; the site owner's written consent | The Agency's practice is unknown whichever commencement date holds. What has been published cannot be withdrawn |
| 3 | High (AF-05); Medium (AF-41, AF-78); Low (AF-86) | P-03, P-05; R-02; N-02 | Chilean counsel on financial-market, consumer and advertising rules (VA-25). The ledger steps need none: anyone can read them on the network | Ledger and git history are permanent. 42.7 million units under a lost key cannot be destroyed. Archived copies persist |
| 4 | High (AF-09, AF-11, AF-12, AF-13); Medium (AF-44, AF-65) | P-10, P-11, P-12, P-24; A-03; N-06 | The independent technical reviewer (display readings, inverter-off test, site energy balance, fitted parameters); an Issuer or production auditor on the ceiling evidence it would require | Owner and installer colluding with a correctly counting meter on the wrong circuit remains possible between inspections. A bias shared by both instruments stays invisible to data |
| 5 | High (AF-10, AF-14, AF-15, AF-17, AF-18); Medium (AF-47, AF-52) | P-07, P-09, P-13, P-14, P-24; A-01, A-08; R-03, R-11; N-07, N-12 | The laboratory, the installer and the meter supplier; a nominating body the founders do not control; a second outside party that did not set the criteria; the Issuer on measurement point | One site and one meter remain a single observation. A paid reviewer remains paid by its client |
| 6 | High (AF-03, AF-29, AF-30, AF-31) | P-16, P-25; R-03, R-04, R-05; N-10 | Written answers from the Issuer and from one verification body; at least three prospective payers; an engineer with no stake in QWATT, on the estimate | The answers may be non-committal and leave the hypothesis open. Scope can return through "the brief asks for it" |
| 7 | High (AF-33); Medium (AF-55, AF-80) | P-19, P-21, P-22; N-11 | The external reviewer, on the operations log at close-out and on one restore drill; counsel for the site-agreement clauses; the named outside person's written acceptance | A two-person organisation cannot provide continuity of review; it can only fail safely |
| 8 | High (AF-21, AF-22, AF-23, AF-25); Medium (AF-53, AF-63) | P-15, P-17, P-18, P-19, P-28 | An outside party that verifies a second-anchor proof with tools QWATT did not supply; an outside holder of the trust roots; the external reviewer on packages containing each exception event; a penetration tester attempting signature acquisition | A second anchor gives time, not single history. Visibility is not prevention. A person who signs what automation prepared without decoding it adds no check |
| 9 | Critical (AF-01); High (AF-26, AF-27, AF-28); Medium (AF-72, AF-74, AF-78) | P-01, P-03, P-25; A-10; R-02, R-12; N-01, N-03, N-05 | A greenhouse-gas practitioner, preferably from a verification entity recognised by HuellaChile; for hourly figures, an accredited granular-certificate issuer or the certificate's Issuer | A founder can still copy a number from an internal screen. Third parties can still misquote |
| 10 | High (AF-06, AF-19, AF-20); Medium (AF-57); Low (AF-88) | P-06, P-26; A-12; R-01; N-13, N-14 | A human reviewer outside QWATT for any document put before an outside party; primary sources for every snippet-level fact a decision rests on | Disclosure does not remove the shared blind spot. Issuer practice is not fully written down |

## 5. Consolidated findings register

Reading rules for the register.

1. Ninety findings, AF-01 to AF-90, ordered by severity and, within a severity, by theme: regulatory position and claims; measurement; pilot credibility and governance; evidence quality of the study; cryptography, ledger and keys; carbon and matching; engineering feasibility.
2. Severity scale. **Critical**: contradicts a central claim of the study or makes a stated objective unreachable if left as written. **High**: must be corrected before the stage it bears on (a physical pilot, an external approach, an external reliance). **Medium**: must be corrected before external assurance, or weakens a result an outsider would rely on. **Low**: wording, labelling or proportion.
3. Each record carries the corrections made at the challenge step. Where the documents already acknowledge a problem or already hold part of the remedy, the evidence field says so. A problem that is acknowledged and not solved is still a finding.
4. "Source" lists the specialist finding keys (annex B). Section references are to the documents as they stood on the study date. Line numbers are given only for repository files.
5. Effort figures anywhere in this report are auditors' estimates. The documents under review contain none.

### 5.1 Critical

#### AF-01 · QWATT's own ledger creates a second claim instrument (`ATTRIBUTE_ASSIGNED`) and counts it in the matched share

| Field | Record |
|---|---|
| Severity | Critical |
| Category | Unsupported claim; carbon accounting weakness |
| Source | L2-01, L3-02 |
| Evidence | Doc 04 §6: QWATT "is not an issuer, registry, verifier or claimant". Doc 04 §2.2 rejects Model A because of the scheme's rule on "another certificate or similar instrument". Doc 03a §11: a provider like QWATT cannot "Create a contractual instrument". Against that, doc 07 §8.4 defines allocation basis `ATTRIBUTE_ASSIGNED`: "no external certificate; `assignment_ref` is the hash of the attribute owner's signed instruction". The record claims counter positions exclusively (doc 07 §8.5, AL-5, AL-7); blocks them from any recognised certificate (doc 08 §A.6 IC-15; §B.2 CL-1, which itself calls it a "claim basis"); yields `M_assigned` for a named consumer, which enters `M_P` and the share `S_P` (doc 07 §3.3); is shown to buyers as "Energy provenance" (doc 05 §12.5, EB-1); has an endpoint (doc 05a §5.12, `POST /matching/assignments`); and makes "statements for the seller then show 'attributes transferred'" (doc 08 §C.3, DC-10). It is in the core schema, not only in Phase 4: `position_claim` carries `claim_kind` `ATTRIBUTE_ASSIGNED` (doc 05a §4.5; doc 06 §5.6) and test MT-12 sits in pilot gate PG-A. Its evidence floor is T1, and conditions IC-01, IC-08, IC-12, IC-16 and IC-17 do not gate it (doc 08 §A.6). The worked example used as conformance vector MT-10 states "Every position is `free`", so its printed shares (62.39 %, 66.43 %, 64.00 %) are wholly unbacked (doc 07 §8.8). No rule stops energy consumed behind the meter from being allocated to an off-site consumer (doc 07 §8.7 step 1; doc 08 §A.3 item 8). Credit where due: doc 07 §3.3 lists "100% renewable" from `M_prov` or `M_assigned` as invalid, and §3.2 gives `Q_k = 0` without an external confirmation. The documents do not invite a renewable-use claim from this figure. |
| Consequence | A record made on the owner's instruction that is exclusive, names a beneficiary, blocks certificate eligibility, marks the seller's attributes as transferred and is anchored publicly is an attribute tracking instrument in substance, with no scheme, issuer or outside check behind it. QWATT would operate the Model A it rejects, for exactly the energy no recognised scheme covers. An owner who used it could not truthfully sign the reported I-REC(E) declaration for the same MWh. The same energy can also sit in the official residual factor and lower the host site's own location-based figure (doc 03 §3.18). The claim that QWATT issues nothing does not survive this mechanism. |
| Recommended corrective action | Remove `ATTRIBUTE_ASSIGNED` as a claim basis from Version 2, with its endpoint, its `claim_kind` and test MT-12. Remove `M_assigned` and `M_prov` from `M_P` and `S_P`; a share is computed only from confirmed external instruments. Keep at most an on-site self-consumption record for the same legal person behind one connection, described as activity data that conveys nothing. Delete "attributes transferred" from DC-10. Replace the §8.8 example. If two parties need contract-volume tracking for billing, name it an energy delivery record with no exclusivity over certificate eligibility and no attribute wording. |
| Required independent confirmation | Chilean energy counsel, and the I-REC(E) Issuer for Chile or the I-TRACK secretariat, on whether any QWATT record that assigns generation to a named consumer counts as another tracking system or a similar instrument. The Coordinador for RENOVA on the same question. |
| Residual risk | Users can still treat evidence statements as informal claims in their own reports. QWATT can refuse to produce the artefact; it cannot control that use. Even an on-site record rests on the owner's declaration that no certificate exists. |

### 5.2 High

#### AF-02 · Compatibility with the scheme's declaration is unanswered, and the design publishes by default

| Field | Record |
|---|---|
| Severity | High |
| Category | Operational or regulatory risk |
| Source | L2-02 |
| Evidence | Doc 03 §6 calls VA-13 the first point to settle: it "decides whether a Registrant can use QWATT and still sign the I-REC(E) declaration". The declaration and the Code rule are known from search summaries only (working paper r2.verify row 3; doc 08 §B.8: "None of these texts was read"). The default is nevertheless to publish: an evidence statement is a signed, energy-denominated record over exclusive counter positions, with `quantity_wh`, a production period and two eligibility results (doc 09 §5.1), one non-superseded statement per range, and a public anchor. The safe behaviour is only a fallback after an objection: "measurement evidence only, with no public evidence statement and no range marked as claimed" (doc 04 §8, condition 4). Doc 13 §1.3 row 6 makes the Issuer's or counsel's answer a condition for certificate involvement, not for publishing statements. No rule in the set withholds public statements pending the answer. |
| Consequence | If the Issuer reads the declaration broadly, every site that used QWATT before the answer has public, anchored, append-only records for the same MWh that cannot be withdrawn. The owner signs the declaration and carries the reported penalties, not QWATT. Fail-closed is applied to the owner's eligibility and not to QWATT's own publication. |
| Recommended corrective action | Reverse the default. Until the Issuer's written answer and counsel's opinion exist, for any site that is or may be registered in a recognised scheme: evidence goes privately to registrant and auditor; no public energy-denominated statement; no per-site anchored content beyond a hash; no externally visible "claimed" marking. Make this a gate before `ENV-C`. Put the question with concrete specimens (one statement, one checkpoint, one package) after reading the Country Assessment Report and the Code at source. |
| Required independent confirmation | The I-REC(E) Issuer for Chile in writing; the I-TRACK secretariat; Chilean counsel. |
| Residual risk | The Issuer may decline to answer a party with no scheme role. An answer can change with the next Code version. |

#### AF-03 · The recommended model rests on roles nobody has offered, on an untested hypothesis and on a value side with no cost side

| Field | Record |
|---|---|
| Severity | High |
| Category | Weak assumption; unsupported claim |
| Source | L2-03, L7-06, L7-09 |
| Evidence | Model B needs at once: an owner willing to be Registrant (reported to need a signed contract with the Issuer and a legal representative's powers, doc 12 §6.1); the Issuer's discretionary acceptance of non-settlement evidence; a Production Auditor per request ("Who acts in this role in Chile is unknown", doc 13 §1.3 row 3; "A Production Auditor's fee was not found", doc 12 §9.1); or a Verification Label whose criteria "were not retrieved" (doc 03 §3.11). "No engagement below has started" (doc 04 §7.4). Every external input to doc 04 §7 is snippet-level. Value: USD 3 to 5 a year for the pilot home and USD 230 to 340 for a 300 kW plant, "unlikely to pay for a meter, its commissioning and an auditor [inference]", on one price article that was not re-checked (doc 04 §7.3; working paper r8.verify row 9). Doc 13 §10.2: "No price is stated in this study", so no break-even exists. Doc 04 §3 still says "small devices are uneconomic one by one", which states the inference as fact, and rates B at 3 on regulatory complexity and independence although its own scale gives 2 for "Dependence on several external decisions, or on a formal status whose requirements have not been read". Under one plausible increment rule the pilot array "would need an average of 31.6 % of nameplate over every hour of the month" (doc 08 §B.2); that it cannot reach this is the auditors' inference, not the document's statement. Doc 04 §8 has no stop condition on a missing payer alone. Doc 13 §1.2: the pilot "is not a test of demand or of the gap hypothesis". Already present in doc 04: the hypothesis is labelled as one (§7.1), kill conditions exist per test (§7.4), thresholds are to be fixed before the conversations (FD-04), and §8 condition 1 narrows B to evidence for self-generation reporting. Not done: ADR-001 as stated in doc 04 §6 carries no condition; no pilot gate requires an answer, or even the document tests, before purchase (doc 13 §8.2). |
| Consequence | Two founders can spend the pilot budget and a year or more of engineering on a certificate-facing path that every number in the study points away from, while the cheaper use (measured self-generation as activity data for a reporter and its verifier, doc 04 §7.2) stays undeveloped. The pilot cannot rescue the decision because it does not test it. |
| Recommended corrective action | Re-rate B on the document's own scale. Split B in the recommendation into B1 (measurement evidence for self-generation reporting, no scheme involved) and B2 (certificate-facing support). Recommend C tooling plus B1 as the starting model; carry B2 as a hypothesis with no design beyond a claim-status declaration. Add a payer-only stop condition with numbers fixed in advance: no identified payer after tests 5 and 6 stops B2 whatever the Issuer says. Write the condition into ADR-001. Replace "uneconomic" by what is known: a few US dollars of value per small site per year on one unverified price, cost unknown. Compute a break-even when the quotes of doc 13 §10.2 arrive. |
| Required independent confirmation | The Issuer for Chile (evidence accepted, who audits, groups, increment); the I-TRACK secretariat (label criteria); one verification body; at least three prospective payers. |
| Residual risk | Issuer discretion is revocable case by case. A label holder already occupies the small-device segment (doc 04 §7.3). Certificate prices move. |

#### AF-04 · The fail-closed rule is either satisfied by a self-declaration or blocks every certificate-facing site

| Field | Record |
|---|---|
| Severity | High |
| Category | Cross-registry weakness |
| Source | L2-04 |
| Evidence | For a site with no registry account, claim status rests on the owner's nil declaration (doc 08 §A.5 E-07; §C.7 clearing item 1). For a registered device, which every certificate-facing site must be (doc 12 §4.1, M-1), a registry export covering the window is also required (doc 08 §C.7 item 2); what an account holder can export, and whether pending requests are visible, is unknown (TV12-06). The descriptor must be "confirmed in writing by the Issuer before the first handover" (doc 12 §3.4 rule 2). `ERNC_QUOTA` is defined as "used for the statutory quota, including a transferred art. 149 quáter certificate" (doc 12 §7.2); IC-02 makes such a period `INELIGIBLE` for every other scheme while IC-12 treats energy that "may count toward the ERNC quota" as `UNDETERMINED` (doc 08 §A.6). The documents do not say whether automatic recognition in the Coordinador's balance (doc 03 §3.6) is "use": on one reading the result is `INELIGIBLE`, on the other `UNDETERMINED`, never `ELIGIBLE`. For net billing, a known distributor injection certificate "blocks the whole period" and "QWATT proposes no rule for certifying only the self-consumed share" (doc 12 §7.2). Doc 08 §C.3 DC-06 itself rates the residual "High, and not removable by QWATT". |
| Consequence | At an unregistered site, including the pilot, the control is the interested party's signature, possibly a founder's. At a registered site the rule cannot be met unless an unverified registry feature exists and the Issuer writes. At an injecting site the honest answer on the ERNC balance can never produce `ELIGIBLE` under QWATT's own rule, although the scheme is reported to issue for such plants. Wherever an art. 149 quáter certificate exists for a period, the segment the gap hypothesis names is blocked. A registrant can file directly and ignore QWATT, so the rule constrains QWATT's paperwork, not double counting. |
| Recommended corrective action | Resolve IC-02 against IC-12: hold statutory quota counting as a separate dimension that does not block a voluntary scheme until that scheme's treatment is read. Name the exact registry document that establishes status for a registered device; if none exists, describe the control as a declaration plus the Issuer's own check and stop calling it fail-closed on external status. Accept scheme documents read at source or obtained by the registrant in place of a letter from the Issuer. Decide the self-consumed share at net-billing sites or declare the segment out of scope. Walk the rule through one real registrant account before specifying further. |
| Required independent confirmation | Registry helpdesk or an existing Chilean registrant (exports available); the Issuer and the Coordinador (treatment of the ERNC balance and of art. 149 quáter certificates). |
| Residual risk | Undisclosed accounts and schemes remain invisible. Every status is true only at the export's as-of time. |

#### AF-05 · Legacy testnet units, issuance vocabulary and a live contract remain public; the remedy removes listings and defers the rest

| Field | Record |
|---|---|
| Severity | High |
| Category | Operational or regulatory risk; unnecessary complexity |
| Source | L2-05, L4-12, L7-15 |
| Evidence | Two issuers each have 42,700,000 units outstanding under a memo fixing 1 unit to 1 MWh; both are single-key and unlocked; one holding is under a lost key (doc 02 §8). The domain file lists the August pair (QWATT:.well-known/stellar.toml:11-14, :30-38); it also says "Stellar testnet only. Holding QWATT gives no right to energy" (:38-40). Public files: "pays the rig's wallet **0.001 QWATT per kWh** (1 QWATT = 1 MWh)" (QWATT:mining-rig/README.md:3-8); "three separate revenue lines", "QWATT is how it settles" (QWATT:docs/VERIFICATION-MODEL.md:196-211); "unless and until formally homologated" (:174-175); "The level a corporate ESG buyer can rely on" (:191). The contract moves a named asset inside `retire` (soroban:contracts/qwatt-issuance/src/lib.rs:388, :448-449) at "1 QWATT = 1 MWh" (soroban:README.md:64); `retire` needs only the site's responsible-party key (lib.rs:397). The contract has `set_paused` (lib.rs:298-302) and `set_frozen` (lib.rs:290-296); the recommended option B of doc 09 §4.2 uses neither, is a list of undertakings, and ends on an external event ("the next testnet reset, or soroban-sdk 29 leaving the two-version support window"). The option's own stated cost is "Needs a decision on state lifetime now": statement records "stay live until about" 25 January 2027, and restoring archived entries with the pinned tooling "is untried" (doc 09 §4.2; TV09-05). Of five conditions for a contract to add value, "None holds today" (doc 09 §4.2). Already planned: removal of issuing vocabulary "Before Phase 1" (doc 04 §9, FD-02) and a retirement list (doc 02 §11); option A is "the default at the end condition". Not planned: sequencing of that clean-up before the first external enquiries (doc 13 §8.2 starts them at W0 depending on "Nothing"); a public legacy notice; a decision to lock issuers or burn held units (doc 11 §7 KC-12; whether the keys exist is TV02-12); a calendar end date. No file has changed. Legal relevance is "Not researched" (doc 03 §1.1; VA-25). |
| Consequence | Any Issuer, secretariat, counsel or reviewer who looks finds energy-denominated units, a price mechanism and revenue language one click from the disclaimers, and a live contract whose interface reads as issuance and retirement. Removing listings while units remain outstanding looks like concealment. It also conflicts with the brief's constraint against token-sale content in public material. Two founders keep relay and governance keys, an event archive and SDK drift alive for a component no Version 1 statement uses. |
| Recommended corrective action | Before any external enquiry: take option A when the current run ends (stop the relay, call `set_paused(true)`, archive events and a state snapshot, publish a closing note, keep the reference model and tests in CI as an offline reference). If option B is kept for a stated reason, pause the contract anyway and give it a calendar end date; run the restore drill only if someone needs its result. Lock both legacy issuers and burn the units a founder controls, if the keys still exist. Publish a legacy notice listing issuers, outstanding amounts and the lost key, instead of silent removal. Correct `stellar.toml`. Put superseded notices on VERIFICATION-MODEL.md (including line 191, which the retirement list misses) and the mining-rig README. Extend the wording test to `docs/`, `mining-rig/` and the contract repository. |
| Required independent confirmation | Chilean counsel on financial-market, consumer and advertising rules (VA-25). The ledger steps need none: anyone can read them on the network. The Issuer's answer to TV09-20 if the unit vocabulary matters to it. |
| Residual risk | Ledger and git history are permanent. 42.7 million units under a lost key cannot be destroyed. Archived copies persist. |

#### AF-06 · No primary text of the scheme, the registry, the Chilean energy regulators or the standards bodies was read, and structural rules depend on those texts

| Field | Record |
|---|---|
| Severity | High |
| Category | Missing evidence |
| Source | L2-06, L7-01 |
| Evidence | Recount of working-papers/sources.json by the challenge step: 666 sources, 117 fetched. Of the 117, 44 are Stellar or Soroban documentation; of the other 73, 18 are the project's own files, 11 are official Chilean texts (bcn.cl 6, cmfchile.cl 5) and 44 are GitHub-hosted (14 marked mirror or third party, the rest publishers' own repositories). Nothing was fetched from I-TRACK, Evident or Xpansiv, SCX, the Coordinador, CNE, SEC, the Diario Oficial, GHG Protocol, ISO, IEC, EnergyTag or AIB. Some registry and specification documents were read (M-RETS procedures, three CMF norms, OCMF and SunSpec models, Project Origin). Doc 03 §1.1 lists the unopened sites and §1.3 says "The total of 58 overstates what was read". Working paper r2.verify: "only row 5 was checked against an authoritative source"; working paper r8.verify: 19 queries ran and more than forty were refused. Rules built on unread text: the T3 floor and Production Auditor route (doc 08 §A.5 E-14, an earlier Code version); IC-06 storage; the whole-MWh and tail rule; deadline dates from pages "not in the source register" (doc 12 §4.4); form mapping ("No form was read", doc 12 §6); the contractual reading of attribute ownership from "a negative search result" (doc 08 §A.2). The headline "117 fetched" appears in doc 04 §1, doc 07 §1.4 and doc 19 §2.1 without a breakdown by kind of source, though each says nearby that the primary sites could not be opened. Doc 03 §1.5 bars external reliance before a primary read, and doc 04 §7.4 says "Documents come first", but neither is a gate in doc 13 §8.2. |
| Consequence | The certificate side of docs 08 and 12 may be specified against rules that do not exist in the Code in force. A reader of doc 04, 07 or 19 can take 117 as the size of the verified regulatory base; the verified official base is eleven texts, none from the scheme QWATT hopes to feed. Every statement about what an Issuer accepts is unread. |
| Recommended corrective action | One reading sprint on a network that can open the sites, about fifteen documents: Chile Country Assessment Report; I-REC Code for Electricity in force; SF-02, SF-04, SF-04A; the Standard; the Labelling Authority page; the fee schedule; Registrant and Participant standard terms; RENOVA terms and user guide; LGSE arts. 149 bis to 150 ter at BCN; Res. Ex. 61/2026; Ley 21.855 and Ley 19.628; Ley 19.799; the SEC net-billing instruction; GHG Protocol Scope 2 Guidance. Store each with its hash, re-tag the register, then revise docs 04, 08 and 12. Make it a gate before any enquiry and before Version 2 freezes docs 08 and 12. Break the 117 down by kind of source wherever the headline appears. |
| Required independent confirmation | None for the reading itself. Interpretation goes to the Issuer in writing and to Chilean counsel. |
| Residual risk | Issuer practice is not fully written down. Documents change between versions. |

#### AF-07 · Chilean legal exposure is listed, not gated

| Field | Record |
|---|---|
| Severity | High |
| Category | Operational or regulatory risk |
| Source | L2-07 |
| Evidence | Financial-market, consumer-protection and advertising law: "Not researched" (doc 03 §1.1; VA-25). Contracting entity undecided (doc 04 §9, FD-10). Counsel engaged: "None" (doc 13 §5.7). Gate PG-R requires "consent on file" and no opinion (doc 13 §8.2); the opinion appears only as a quote to obtain (doc 13 §10.2, QT-07). Doc 13 §5.5 applies interim rules "as proposals" until counsel answers; a non-residential first site (S-10) is a "Should". Deployed pages still say "Every watt-hour, counted once", "Two independent signatures", "No energy counted twice" (QWATT:index.html:82, :130, :132) and "A statement says who a range of a site's energy belongs to" (QWATT:constancia.html:64). |
| Consequence | The founders could take a household's data, sign a site agreement and approach a scheme without knowing which entity is liable, whether the consent form is sufficient, or how the public wording reads under consumer and advertising rules. |
| Recommended corrective action | One scoped opinion as a PG-R condition covering: legacy units and public wording; the nature of an evidence statement; consent, retention and deletion against append-only storage; the status of key-signed declarations; the contracting entity. Make a non-residential first site a Must unless counsel has answered the data question. Correct the deployed sentences now. |
| Required independent confirmation | Chilean counsel; data-protection counsel for consent and deletion. |
| Residual risk | The amended data-protection regime and its regulations are not located at source (AF-08). |

#### AF-08 · Household personal data can be collected with no identified controller, no counsel's answer and an unread commencement date for the amended law

| Field | Record |
|---|---|
| Severity | High |
| Category | Operational or regulatory risk |
| Source | L5-06, L7-05 |
| Evidence | Doc 11 §10.1: the controller and processor analysis "is TO VERIFY with Chilean counsel"; "Which legal person is it (TV11-03)?"; the statute was read on a third-party mirror. Corporate structuring is "named in the plan, not done" (QWATT:instaward-2.html:185). Doc 04 §9 FD-10 asks for the legal-person decision "Before any external agreement", but it is not carried into PG-R or into the first receipt of class B1 household exports (doc 13 §4, from W2). The consent form "must say so in plain words" what deletion means while that is TO VERIFY (doc 13 §5.5 item 5); object lock "makes them undeletable ... while doc 09 §6 requires that erasure stay possible" (doc 05 TV05-14). Doc 11 asks consent "from the site owner"; doc 13 asks "every adult resident"; nothing covers minors, tenants or visitors. The rule "no assistant access to hosts that hold real household data" has no enforcement and no PG-R test. Commencement: the one official text opened says Ley 21.719 "entrará en vigencia el 1 de diciembre de 2026" (BCN summary, doc 03 §3.16 [R1:F1]); the postponement to 15 October 2027 by Ley 21.855 is "reported" from search summaries [R1:S36] [R1:S37]; working paper r1.verify row 1 is UNVERIFIABLE and BCN's service returned an error for Ley 21.855. Docs 10, 11 and 13 carry "reported postponed"; doc 13 does not say which date it assumes. Doc 03 §3.16: "Run as designed today, the pilot would publish a household's 5-minute profile". |
| Consequence | Residents' presence and habit data would be stored irreversibly with no named party answerable and a consent whose key term the collector cannot explain. Without a legal person the founders collect as individuals (inference). If the postponement is misreported, the amended law has applied since 1 December 2026 and the dwelling pilot would start under it without knowing. A consent later found defective removes the pilot's evidence base (stop rule ST-2). |
| Recommended corrective action | Add to PG-R and to the first receipt of B1 data: legal person identified (FD-10 closed); counsel's written answer to at least questions 1, 2, 6, 7 and 8 of doc 11 §10.1; consent text reviewed by counsel. Read Ley 21.855 in the Diario Oficial before any site work; until then plan as if Ley 21.719 were in force and state the assumption in doc 13. Prefer a non-residential site. Until counsel answers, keep household raw evidence out of long object locks and anchor nothing derived from it. Align docs 11 and 13 on every adult resident and add guardians for minors. Make the assistant rule testable: separate hosts and accounts, a logged check at PG-R, a debugging procedure that copies no data into an assistant session. |
| Required independent confirmation | Chilean data-protection counsel, in writing; the Agency once constituted. |
| Residual risk | The Agency's practice is unknown whichever date holds. A pilot running across a commencement date needs a second opinion. |

#### AF-09 · The top measurement tier (T4 "Settlement-reconciled", basis `bound`) is awarded by a test that cannot fail when generation is overstated

| Field | Record |
|---|---|
| Severity | High |
| Category | Unsupported claim |
| Source | L1-01 |
| Evidence | Doc 06 §3.9 names the top tier "T4 Settlement-reconciled". For a net-billing site the test is RC-3 (doc 06 §5.5): "Injection is not greater", tolerance "One day of generation at each end". Doc 06 §3.9 concedes: "A `bound` is weak evidence when most generation is consumed on site: it confirms only that generation was not less than injection." Doc 10 T-01: "T4 with `tier_basis` `bound` adds no ceiling"; doc 10 §4.2 works 400 kWh reported as 520 kWh passing. Yet doc 13 AC-C17 makes "T4 `bound`" a pilot target. The reference is weak: "The owner supplies the bill" and one founder enters the billed figures "as manual readings", which are T1 (doc 13 §5.8; DQ-022); doc 06 §3.10 item 3 accepts "as fallback, the site owner's photographs of its registers". The distributor's meter measures injection and consumption, "not gross generation" (working paper r5 §2.19, an inference there). T4 is defined "As T3" for identity, accuracy and installation, so a T4 `bound` lot gains nothing under the eligibility floor of doc 08 §A.6; the harm is in the name, the ordering and the pilot target. |
| Consequence | A one-sided inequality that only catches under-reporting, computed from a document the interested party hands over and a founder types in, raises a lot to the highest rank. A reader of "T4" or "Settlement-reconciled" will take it to mean that settlement data confirmed the quantity. The `tier_basis` field and the wording rule of doc 13 §9 mitigate statement text, not the tier or its ordering. |
| Recommended corrective action | Remove `bound` as a route to T4; keep T4 for `equality` only (same quantity, same point, settlement meter). Record RC-3 as an attribute of a T3 lot ("injection bound checked, share X %") and stop calling a bound "reconciled". Take bills from the distributor's portal or document, with the reviewer checking at least one against the distributor meter's display; drop owner photographs as a T4 route. Implement the implied-consumption check that doc 10 §9.3 only puts for consideration: generation minus injection plus import, against the site's billing history before the PV installation, as a recorded flag. |
| Required independent confirmation | The independent technical reviewer confirms the revised tier definitions and that no lot or statement carries T4 on a bound. An I-REC(E) Issuer or production auditor confirms whether an injection bound has any standing as evidence (TV06-01). |
| Residual risk | After relabelling, the self-consumed share of generation at a behind-the-meter site is still corroborated by no regulated instrument (AF-13). |

#### AF-10 · The measurement chain the tiers depend on (meter, laboratory, installer, reviewer, site) has not been shown to be obtainable

| Field | Record |
|---|---|
| Severity | High |
| Category | Missing evidence |
| Source | L1-02 |
| Evidence | Doc 06 §3.10 requires a type-tested static meter with a declared class and a documented register map (item 1), a per-serial accredited calibration (item 6, "External, not engaged") and a commissioning signature (item 7, "External, not engaged"). Each link is an open question: meter model and register (TV06-17, TV13-15); laboratories in Chile and on-site tests (TV06-07, TV13-05); SEC certification of a sub-meter (TV06-08); a DC meter for 500 V (TV06-09); the reviewer (TV13-06); the load-test tester (TV13-26). Working paper r5 §0: every standards and regulator statement there is snippet-level; r5.verify row A16 is UNVERIFIABLE. For reference configuration C-1, "No candidate is identified" (doc 13 §5.1). The only kit the repository specifies is a 5 kW 48 V hybrid inverter with batteries, a "Medidor de corriente con CTs de 120 A" and a Raspberry Pi (QWATT:piloto.html:227-235), set not to export (:310); doc 06 §3.10 rates it "T1 as specified". No physical meter has been read (QWATT:ingest/README.md:115-116); the bench meter's 1 Wh counter is unusable as a register (QWATT:ingest/maps/pzem-017.json:19-22). Doc 13 does treat the chain as unconfirmed: enquiries at W0 to W8, purchase orders after quotes, "installer and laboratory engaged" at PG-R, risks PR-03 and PR-04, and AC-C17 ends "A lower result is reported as the result". What stands: T3 remains the headline target of AC-C17 and of the first permitted statement in doc 13 §9; no document shows the chain is obtainable in Chile at household scale; the existing conditions sit at W8 to W16, after engineering. |
| Consequence | The pilot's measurement objective rests on several external supplies, none confirmed and some possibly unavailable. If one is missing the pilot yields T1 or T2 and the objective is not demonstrated, after the engineering has been done. |
| Recommended corrective action | Move the existing conditions into one written gate at W0 to W8, before other pilot work: (1) one named meter model with its type-test or MID certificate, register map, step and data type in hand; (2) a quotation from one accredited laboratory for per-serial calibration of that model, with scope, points and lead time; (3) an SEC-authorised installer's written agreement to install the sub-meter and sign the record, with an answer on TV06-08; (4) a named C-1 site meeting S-1 to S-11. Until all four exist, state the expected pilot tier as T1 or T2. |
| Required independent confirmation | The calibration laboratory (scope and quotation); the installer (signature and SEC position); the meter supplier (certificates); INN's directory (accreditation scope). |
| Residual risk | A certificate is evidence, not proof: working paper r5 §2.19 and r5.verify row A17 record SEC proceedings in 2026 over more than 56,000 certified meters of one model. |

#### AF-11 · After commissioning, nothing compares QWATT's recorded totals with the sealed meter's own display register

| Field | Record |
|---|---|
| Severity | High |
| Category | Failure scenario |
| Source | L1-03 |
| Evidence | The display is read once: doc 13 §5.3 CP-6, "Initial values of both registers, read on the display and by the gateway at the same time". A search of docs 05, 06, 06a, 10, 11 and 13 finds no other display reading, only optional manual readings as evidence for a reset or wrap and photographs of the distributor's meter. AC-C2 register closure uses "last register minus first register" as delivered by the gateway. DR-10 passes on "Seal numbers, serial number and wiring match the commissioning record". The closing load test compares meter with reference instrument, not with QWATT's records. The path between is weak by the documents' own account: Modbus authentication "None in the protocol" (doc 06 §4.2); the gateway key may be "a file on the device" that "anyone with access to the device can copy" (doc 06 §3.10); doc 13 §3.4 AD-06 (bus emulator) and AD-12 (stolen gateway key) are "Not caught". |
| Consequence | Every post-commissioning total is closed-loop: gateway-reported registers checked against gateway-reported registers. An emulator on the bus, a substituted gateway, a copied key or an operator-side change before signing yields records that close exactly. The one instrument with a class, a certificate and seals holds an independent copy on its display, and the plan never reads it again. |
| Recommended corrective action | Add a display-register closure: at commissioning, at every reviewer or installer visit including DR-10, and at close-out, a person other than a founder photographs the forward and reverse display registers with a time reference. Acceptance: the display difference between two readings equals the sum of QWATT's interval energies (all states) over the span, within one register step plus the energy of the reading lag. Add it to AC-C2 and the failure conditions. Require it for T3: no lot is T3 for a period not bracketed by two such readings. The cost is one photograph per visit. |
| Required independent confirmation | The independent technical reviewer, or an installer independent of the owner, takes and signs the display readings. |
| Residual risk | A meter that counts falsely on its own display (tampered or replaced) is not caught; that needs seal inspection and the reference-meter test. |

#### AF-12 · T3's "qualified third party" need only be independent of QWATT and may be chosen and paid by the owner; the pilot's witness does not affect the tier

| Field | Record |
|---|---|
| Severity | High |
| Category | Conflict of interest |
| Source | L1-04 |
| Evidence | Doc 06 §3.9: T3 needs a "Commissioning record signed by a qualified third party"; §3.10 item 7: "signed by a party independent of QWATT". Doc 06a §9 names the control that would help as "Commissioning by a party independent of QWATT and of the owner". Doc 11 §2 only bars the `site_owner` and a `platform_operator` person from being `meter_operator` at T3 or above. Doc 10 T-32: "The party that commissions is chosen and paid by the owner". Doc 13 §5.11 FC-C4 adds a reviewer's witness "because the installer is engaged and paid by QWATT or by the owner", but its absence "does not by itself change the tier doc 06 computes". Doc 06 TV06-20 leaves founder ownership open. Doc 11 §8 COI-02 lists "external installer; external reviewer present at commissioning" for a founder-owned site as disclosure and procedure, not as a tier condition. Nothing in the set puts the witness into the tier computation. |
| Consequence | The binding of meter to array, the only answer to a meter on another circuit or to a larger or neighbouring array (doc 06a §9), rests on one signature from an installer hired by the owner or by QWATT on a one-day visit. At a founder-owned site every interested party selected the only independent witness. T3 is the proposed certificate-eligibility floor (doc 08 §A.6), so the weakest independence rule sits where consequences begin. |
| Recommended corrective action | Define T3 in doc 06 so that the commissioning signer is independent of QWATT and of the site owner, with a signed declaration of who engaged and paid it. Where either engaged it, T3 also requires the reviewer's witnessed commissioning or a later unannounced inspection that includes the display reading of AF-11 and conductor tracing. Cap a founder-owned site at T2 unless both hold. Put this in the tier computation, not only in pilot failure conditions. |
| Required independent confirmation | The reviewer confirms in writing who engaged and paid the installer and that it witnessed CP-3, CP-6 and CP-7. |
| Residual risk | The reviewer is itself "engaged and paid by QWATT" (doc 13 §9), and no accreditation scope for the role was identified (AF-15). |

#### AF-13 · Behind the meter there is no independent ceiling on generation, and the minimum pilot configuration omits every instrument that could supply one

| Field | Record |
|---|---|
| Severity | High |
| Category | Unresolved trust assumption |
| Source | L1-05 |
| Evidence | Doc 13 §5.2: "No irradiance sensor, no meter on the loads, no change to the distributor's equipment." Doc 06a DQ-025: "Without `POC` data: `NOT_EVALUABLE` (`INFO`) ... T4 is out of reach." Doc 13 §3.4 AD-08 (grid energy looped through the generation meter in daylight): "`DQ-025` does not catch it ... The monthly bound RC-3 passes for the same reason"; "`DQ-015` `DIVERGE` quarantines, because the inverter did not see the added energy. If the second source is falsified as well: not caught". SA-001's sky ceiling uses a provisional band of 0.40 to 1.28 and `k_cs` 1.25 and can only quarantine for review (doc 06a §7.2). The second source is the owner's inverter, which "declares none" of its limits (doc 06a DQ-015). Doc 06a §9 and doc 13 AD-01, AD-02, AD-06 and AD-07 list a physics-consistent fabricated stream, constant bias, bus emulator and daytime battery discharge as not expected to be caught. Doc 13 §5.8 step 5 reports "generation minus injection, and that figure plus import" with no test applied. In operation the self-consumed share is therefore bounded by nameplate, the clear-sky envelope and the second-source ratio, plus the wiring check CP-3 once, the seals and one unannounced inspection. |
| Consequence | For the self-consumed share of generation, which can be most of it, every operating control except one unannounced visit depends on an unclassed instrument the owner controls, and neither DQ-025 nor RC-3 detects the looped-energy case. The documents acknowledge this plainly. Acknowledging does not solve it. |
| Recommended corrective action | In order of value for cost: (1) the display closure of AF-11; (2) the implied-consumption flag against pre-installation bills (AF-09); (3) repeat the CP-3 inverter-off test at every reviewer visit and at close; (4) after 30 days, tighten the SA-001 upper band from the site's nameplate and a pinned irradiance source and report monthly specific yield against it; (5) for the first pilot only, close the site energy balance once with instruments the owner does not control (reviewer readings of the distributor meter's display at start and end, or one class-declared meter at the point of connection). |
| Required independent confirmation | The reviewer performs items 1, 3 and 5. An Issuer or production auditor states what ceiling evidence it would require for a behind-the-meter device (TV06-01). |
| Residual risk | Owner and installer colluding with a correctly counting meter on the wrong circuit remains possible between inspections. |

#### AF-14 · Every physical failure route in the `ENV-C` pass rule has an exit held by the founders; the hard-fail set tests the software

| Field | Record |
|---|---|
| Severity | High |
| Category | Weak assumption |
| Source | L5-01 |
| Evidence | Doc 13 §5.11 FC-C1: the zero-tolerance criteria are AC-C2, C3, C4, C10, C11 and C18. Five are software-internal or hold by identity: register closure "is not a statement about approved energy"; recomputation runs QWATT's own code; two signatures where the system "will refuse" anything else; no overlap. Criteria that touch physical truth: a miss of AC-C1, C5, C8 or C9 "is a finding"; AC-C6 and AC-C7 fail only if "the cause is not established" (FC-C2); AC-C17: "A lower result is reported as the result"; AC-C13 accepts "a signed record of why one could not be done", which covers the unannounced inspection; AC-C12 to C15 and C17 appear in no failure condition; gate PG-C3 asks that criteria be "assessed". AC-C16: "The pilot passes with findings; it does not pass without the review". Physical failure routes do exist: FC-C4 (no installer signature caps lots at T2; no witness statement or later inspection "fails the environment"), FC-C5 (fewer than two complete billing periods) and FC-C6 (a stop rule "triggered and not lifted"). But stop rules ST-3 to ST-6 are lifted by both founders with "the reviewer's written view", not consent, and "All values are proposals" that can change afterwards with "the reviewer's agreement". PD-06, the brief's multi-party authorization, is met at the level the design itself calls `two-party`; doc 13 §2 already says it "shows who signed, not that the signers are independent of each other", and AD-11 (one person with both keys) is "Not caught". |
| Consequence | "ENV-C passed" would tell an Issuer, verification body or buyer that the software is internally consistent, that signatures and a review document exist and that no household data leaked. It would say little on whether recorded energy corresponds to generation. An adverse review still passes, so the claim that the method "survives ... an external review" (doc 13 §1.1) is true by construction. The founders, who sign the gate, can pass their own pilot. |
| Recommended corrective action | Rewrite doc 13 §5.10 and §5.11 before W0: (1) the reviewer's signed opinion on a stated question is the criterion, and an opinion that installation evidence, load tests or reconciliation do not support the recorded quantities closes PG-C3; (2) a load test outside the stated limit fails the environment whatever the cause; (3) AC-C7 counts only above a stated injection share, otherwise report "no external reference"; (4) DR-10 cannot be waived; (5) every acceptance criterion has a stated consequence; (6) rename PD-06 to two-person operator authorisation, or require `multi-party` with a non-founder owner; (7) hash-commit and anchor the criteria and the hard-fail set before commissioning, and list any later change in every statement of doc 13 §9; (8) ST-3 to ST-6 are lifted only with the reviewer's written consent. |
| Required independent confirmation | The engaged reviewer, or better a second outside party that did not help set the numbers, confirms before commissioning that the hard-fail set tests the installation and the measurement and not only the software. |
| Residual risk | One site and one meter remain a single observation. A pass still shows nothing about other sites, technologies or seasons. |

#### AF-15 · One founder-selected, founder-paid reviewer sets the criteria, writes the tests, witnesses, judges and may arbitrate

| Field | Record |
|---|---|
| Severity | High |
| Category | Conflict of interest |
| Source | L5-02 |
| Evidence | Doc 13 §3.5, §5.3, §5.7, §5.9 to §5.11: one "independent technical reviewer" "confirms the acceptance numbers of 5.10 before commissioning and may add criteria", writes "the sealed vector set", signs the witness statement, makes the unannounced visit, draws and recomputes the AC-C3 sample, delivers the review AC-C16 needs, gives the view for lifting stop rules, agrees to changes of acceptance values after the fact, and may set calibration validity. Doc 11 §9.2 lets an external dispute go to "the independent auditor or a reviewer both sides accept"; nothing prevents this being the same person. The reviewer is "engaged and paid by QWATT" (doc 11 §8, COI-03), chosen by the founders (committee selection only later, doc 11 §6.3), and qualified by one phrase, "metering or power-engineering competence". "Independence is declared; software does not verify it" (doc 11 §6.1). Doc 10 §8.4 says the Phase 5 audit needs "different skills"; doc 13 has one person. Doc 10 §9.3 asked for "An inspector the owner did not choose"; doc 11 does not carry it. Doc 11 SOD-06 bars the anchor signer from being auditor because it "would otherwise review its own acts"; the same logic is not applied to the reviewer's own criteria and vectors. The impartiality requirements of the relevant standards were not read (TV11-09). |
| Consequence | Under an ISO/IEC 17029 reading the reviewer carries self-review, financial and selection threats at once. A verification body or Issuer asked to rely on the review would discount it, and the label `externally reviewed (non-accredited)` would overstate what was done. |
| Recommended corrective action | Split the functions between two outside parties: one advises on criteria and writes the sealed vectors; another witnesses, inspects, samples and signs the review and had no part in the criteria. Have the reviewer nominated by a body the founders do not control (a university department, a professional association or the funding programme), with only a reasoned veto for the founders. Write the competence requirement per task and record how it was checked. Publish the engagement letter, fee basis and relationship declaration, not only hashes. The dispute reviewer is not the pilot reviewer. |
| Required independent confirmation | The nominating body confirms the nomination and that it has no stake. The reviewer states in its report which criteria and vectors it did not author. |
| Residual risk | A paid reviewer remains paid by its client. Only accreditation oversight or an Issuer-appointed auditor removes that, and neither exists for this subject. |

#### AF-16 · Separation of duties between the two founders is nominal while both work through one AI assistant

| Field | Record |
|---|---|
| Severity | High |
| Category | Unresolved trust assumption |
| Source | L5-03 |
| Evidence | Today: 372 of 377 non-merge commits in QWATT and 52 of 64 in qwatt-soroban carry the assistant as author or co-author (doc 02 §7; recounted). "The AI assistant that operates the verifier host for Jay Kim" (QWATT:WRITEUP.md:57) runs the second founder's check. "Planning and sending were done by Claude" (soroban:evidence/testnet/ceremony-2026-12-19/README.md:10-12) while the approval names "Operator: Diego Ostertag" (soroban:docs/APPROVALS.md:87). "the repository holds no record of the sign-off made by Jay Kim himself" (QWATT:docs/I2-DELIVERABLE-1-EVIDENCE.md:97). "No document states what the assistant may operate, approve or record" (doc 11 §1.4). Proposed: doc 11 §6.2 claims the arrangement "catches one person's error" and sets "Code author and code reviewer: Different founders; the assistant counts as the person who runs it"; doc 05a §10.1: "if the same AI assistant helped both, the record says so"; SOD-08 answers assistant-prepared proposal and review with a declaration. AC-C10 requires "two different persons" while AD-11 is "Not caught". Doc 10 §9.1 RR-09 requires "no key readable from an account the assistant uses, before `ENV-C`", but doc 13 §6 (RG-01 to RG-14) has no item for the assistant and TV11-06 is unanswered. |
| Consequence | If each founder's review, recomputation and vector-writing is the same model re-reading its own output, the second signature adds a second key, not a second judgement; errors are common-mode. The claim "catches one person's error" is unsupported except for manual slips. One planted instruction (doc 10 T-35) reaches both founders' workflows. The zero-tolerance criterion AC-C10 is unverifiable as worded: the evidence shows two keys, not two persons. |
| Recommended corrective action | Write and sign the assistant policy now: what it may author, operate and record; it never drafts or commits an approval line; approvals are signatures on a device it cannot drive. Add a PG-R readiness item: TV11-06 answered, the signature-acquisition test of AF-25 passed, approval keys on touch-required hardware tokens. For each class of approval, name one check the approving founder does without the assistant and without the proposer's tooling. Stop counting "the assistant as the person who runs it" as author separation; rely on outside vectors and an outside recomputation. Reword doc 11 §6.2 to what is caught: loss or theft of one key, and manual slips. |
| Required independent confirmation | The external reviewer inspects host account permissions and token configuration at commissioning and samples approvals for the assistant-free check. |
| Residual risk | Collusion or shared belief between two founders is untouched (doc 11 §9.3, OC-06). With two people it can be disclosed, not removed. |

#### AF-17 · A founder-owned site remains permitted; there the plan's independent elements, and every ownership and claim-status control, are one interested party

| Field | Record |
|---|---|
| Severity | High |
| Category | Conflict of interest |
| Source | L5-04, L2-12 |
| Evidence | The only site in the repository is "one home (location not published)" (QWATT:piloto.html:62); "third-party pilot sites" are out of scope of the sprint (QWATT:instaward-2.html:183). Ownership is unanswered (TV11-02; TV13-01). Doc 13 §5.1 takes C-1 as reference although "No candidate is identified" and makes S-9 (owner not a founder, relative or household member) a "Should". Then: the installer is "engaged and paid by QWATT or by the owner"; bills and register photographs are supplied by "the owner" and keyed in by the founders (doc 13 §5.8 steps 1 and 2); the unannounced visit is "one visit the owner does not announce to QWATT" (S-5), and doc 10 §6 has "The operator or the external reviewer" appoint the inspector; the sealed enclosure sits in the founder's home for the whole period with one inspection. Doc 06 §3.9 still computes T3 from the installer's signature (AF-12). Doc 11 §8 COI-02: "Operator, site owner, attribute owner and data provider are one interested party"; "software can disclose this conflict, not remove it" (doc 08 §A.3). Doc 13 does limit pilot outputs: eligibility is not `ELIGIBLE` in the pilot (§5.1), "The pilot files nothing" (§7), every record shows founder ownership, lots reach `two-party` at most, and §9 forbids stating that the owner holds the attribute. It also concedes: "The pilot then shows nothing about how QWATT handles a site owner at arm's length". |
| Consequence | Operator, site owner, attribute owner, data provider, custodian of the seals and courier of the reference data are one interested party. The distributor's bill, described as the only reference "QWATT and the owner do not control" (doc 13 §5.1), is controlled in transit by that party. An outside verifier would treat the record as self-reported, and T3 would describe paperwork, not independence. Eligibility assessments and claim status are still computed and stored there with only a flag. |
| Recommended corrective action | Answer TV11-02 first. Make S-9 a Must for `ENV-C` and for any site whose results are shown to an Issuer, verifier or buyer. A founder's home runs only as the field trial of doc 13 §8.2, capped at T2 in doc 06, labelled "self-reported by the operator", with no eligibility assessment, no claim status and no statement naming an owner. For any site: reference data reach the reviewer from the distributor directly, or the reviewer reads the distributor's meter at commissioning and close; the installer's engagement letter names the reviewer as addressee of the commissioning record; the reviewer photographs seal numbers. The inspector is chosen by neither owner nor operator. |
| Required independent confirmation | The site owner's written statement of ownership and household; the distributor's confirmation of billed quantities to the reviewer; the reviewer's own readings; the reviewer's confirmation of the relationship declarations. |
| Residual risk | A third-party owner recruited by the founders may still be a friend or client; relationships are self-declared. Such an owner has almost no financial reason to take part (doc 04 §7.3), so any payment to the owner is a new conflict to declare. Payment by the registrant remains at every later site (doc 11 §8, COI-07). |

#### AF-18 · "Independent evidence verification" is demonstrated with QWATT's own code, by a person with no selection rule

| Field | Record |
|---|---|
| Severity | High |
| Category | Unsupported claim |
| Source | L5-05 |
| Evidence | Doc 09 §9.2: "A second implementation, by another author in another language ... is proposed for Phase 5. Until then every verification runs QWATT's code." The pilot is Phase 3. Doc 13 §2 PD-10 and AC-C15 use "a toolkit built from a clean checkout"; AC-C3 does not say whose code recomputes the 200 intervals; engine and verifier come from one authoring process (doc 11 §8, COI-06). The outside reproducer is "Anyone outside QWATT" (doc 13 §5.7) with no declaration or selection rule; an earlier plan called the third signer "a good fit" for the role (QWATT:docs/PHASE-0-BUILD-PLAN.md:194). Trust roots originate at QWATT (AF-22). The contract repository is private today (doc 02 §1; doc 04 §9 FD-11). Doc 04 §6 reason 4 says the tooling "lets a party that does not trust QWATT check its evidence". The public wording is more careful: doc 13 §9 permits only "A person outside QWATT re-ran the published checks on the public package and obtained a consistent result" and forbids "Independent verification" for anything the founders signed; doc 11 COI-06 already names "a verifier written by an outside party from the published format" as a control. |
| Consequence | A party that does not trust QWATT must trust QWATT's verifier, QWATT's trust roots and a reproducer QWATT picked. The demonstration shows unchanged files and deterministic code; a defect shared by engine and verifier is reproduced, not found. The brief's pilot item 10 is met in name only. |
| Recommended corrective action | Before PG-C3, have the reviewer or a contractor recompute the AC-C3 sample with code written from the published format (for register-difference energy a short script), and make that the criterion. Give the outside reproducer a rule: not a signer, not family or household, not paid beyond expenses, declaration published. Publish trust roots where QWATT cannot rewrite them alone (AF-22). Until then name PD-10 "reproduction with QWATT's verifier" in every statement and in the titles of PD-10 and AC-C15. |
| Required independent confirmation | The author of the independent recomputation states in writing that no QWATT code was used and supplies the source. |
| Residual risk | Recomputation from raw frames shows arithmetic, not that the frames came from the meter (doc 13 AD-01, AD-06). |

#### AF-19 · The study, its fact-check, its internal reviews and this audit stage come from one AI-assisted authoring process, and only doc 02 says so

| Field | Record |
|---|---|
| Severity | High |
| Category | Conflict of interest |
| Source | L5-07, L7-04 |
| Evidence | Doc 02 §1: "This document was drafted with an AI assistant of the same family that the commit history names as author or co-author of most of the code (§7). It is a desk review, not an independent audit, and gives no assurance." A search of docs 03 to 13, doc 19 and working-papers/README.md finds no equivalent; there the assistant appears only as author of code and operator of hosts. Those documents speak of "the researcher" (doc 03 §1.2), "structured judgement by the study team" (doc 04 §3), "a separate reviewer" (doc 19 §4.1) and "a second reviewer" (working-papers/README.md). Docs 11 and 13 say "Reviewed in doc 14"; the brief titles doc 14 "Independent Auditor Report". No README exists in the architecture folder. Doc 11 SOD-08 and COI-06 set the rule (declare where the assistant prepared both a proposal and its review) that the study does not apply to itself. 531 of 666 sources are snippet-level. This report and its challenge step were produced the same way (section 0). |
| Consequence | Code, tests, the assessment of the code, the research, the fact-check, the ratings that select the strategy and this review come from one family of tool under two founders. An outside reader who sees "Independent Auditor Report", "a second reviewer" or "a separate reviewer" will infer human, independent scrutiny that did not happen: the same error the study criticises in the website's "independent verifier". Shared blind spots are the main systematic risk, and the reader cannot see it. |
| Recommended corrective action | Put the doc 02 disclosure in a study README, in doc 19 §1, in the working-papers README and in every document header, this one included. State who drafted what; that research and fact-check ran under the same access limits; that no person outside QWATT has reviewed any document; and what the founders themselves read and approved, as their signed act. Replace "reviewer", "researcher" and "study team" where they describe that process. Keep the title of doc 14 qualified so that it cannot be quoted as an independent audit. Before any external use, obtain one human review by a person with verification-body or metering experience, at least of docs 11 and 13, and one outside check of doc 02 against the repositories (a sample of 20 citations is enough). |
| Required independent confirmation | A human reviewer outside QWATT for any document put before an outside party; primary sources for every snippet-level fact a decision rests on. |
| Residual risk | Disclosure does not remove the shared blind spot. The founders may still treat the study's internal consistency as validation. |

#### AF-20 · Doc 19, the published register, defines its evidence classes more favourably than doc 03 and the working papers

| Field | Record |
|---|---|
| Severity | High |
| Category | Unsupported claim |
| Source | L7-03 |
| Evidence | Doc 19 §1.2: SNIPPET, "The extract exists; its context, date and currency were not checked"; MEMORY, "general knowledge of the subject". Doc 19 §2.3 point 4: CONFIRMED at snippet level "means a second, independent search returned the same extract". Doc 19 §4.1: "a separate reviewer ... an independent retrieval". Against: doc 03 §1.1 ("text written by the search tool ... including words shown in quotation marks, were not read at the source"); doc 03 §1.2 ("Recalled by the researcher"); doc 03 §1.3 (CONFIRMED requires an opened source; a claim reproduced in a second search summary "stays UNVERIFIABLE"; "R5 used a looser rule: 22 of its 27 confirmations are such reproductions"). Working paper r6 (head): the search tool returns model-written summaries whose numbers and wording can be wrong; working paper r5.verify rows A2, A14 and A15: summaries of the same page disagreed. Scope note: doc 19 lies outside the 02 to 13 range named for this review, but it is the key by which every citation in those documents is read, and it is generated. |
| Consequence | Doc 19 is what an outside reader uses to judge the rest. It tells that reader that an extract of the page exists and that confirmations were independent. Neither holds. Two documents of one study define CONFIRMED differently. |
| Recommended corrective action | Rewrite doc 19 §1.2, §2.3 and §4.1 with doc 03's wording. State that 22 of the 58 confirmations are repeated search summaries. Replace "separate reviewer" by what it was (AF-19). Change the generator's fixed text, not the output. |
| Required independent confirmation | None. |
| Residual risk | Low once corrected. |

#### AF-21 · The reset-independent anchor the pilot depends on is required in one document, optional in three and specified in none; meanwhile time and single history rest on a testnet that one organisation validates

| Field | Record |
|---|---|
| Severity | High |
| Category | Weak assumption |
| Source | L4-01 |
| Evidence | Doc 09 §3.3 chooses architecture 2 for "a time bound it does not control, and a single public history. Key revocation needs the first". Doc 13 §1.2 item 5: "All ledger activity stays on Stellar testnet (ADR-022)"; doc 09 §8.1 makes pilot evidence the first criterion for mainnet, which is circular for a 32-byte anchor. Doc 09 §3.4: after a reset "nothing outside QWATT then confirms inclusion or time, unless the ledger history was mirrored or a second anchor exists"; doc 09 §8: "Every anchor made so far sits on a network that will be erased on a date not yet known". Working paper r7 §8 and r7.verify row 14: resets two to four times a year. The second anchor is "Optional in the study's baseline" (doc 09 §4.1 item 5) and "optional" in doc 05 §5.1 and §11.3 and doc 05a §12.6. Doc 13 §6 RG-13 does require "a second anchor before `ENV-C`" and a reset rehearsal, and readiness items close before PG-R; but no proof format and no verifier check exist, and TV09-12 to TV09-14 are open. The Stellar documentation the study fetched says of testnet "SDF runs three core validator nodes" and "SDF does not guarantee Testnet availability" [R7:D2]; no architecture document states that the testnet quorum is one organisation. The checkpoint identifies the network by passphrase and account only (doc 09 §5.6), and §5.13 allows re-creating the account after a reset. |
| Consequence | After a reset, time is supported only by a second anchor that is not yet specified, and single history by nothing outside QWATT. A QWATT-held mirror of a dead network is QWATT's own word. Every property that needs outside time or order (doc 10 §2.1 P-1 and P-7; the validity windows of doc 09 §7.2; revocation ordering) then rests on files QWATT holds. A ledger number is ambiguous across resets. |
| Recommended corrective action | Make one reset-independent anchor mandatory and fully specified (proof file, verifier checks) before PG-R in docs 05, 05a and 09, after running the TV09-14 trial. Put to the founders, as a decision separate from any contract or asset, whether to anchor the checkpoint hash on the public network for `ENV-C` (under 1 XLM a year by doc 09 §3.5). Add a network-instance identifier to checkpoint evidence. State that on testnet the quorum is SDF alone. |
| Required independent confirmation | An outside party (the external reviewer or a custodian) verifies one second-anchor proof end to end with tools not supplied by QWATT and holds a ledger header hash per anchored month. Chilean counsel for any legal weight of a time-stamp (TV09-12). |
| Residual risk | A second anchor gives time, not single history; equivocation is still detected only by parties who compare. A mainnet anchor is tamper-evident under the validator quorum; it is not an accredited time-stamp. |

#### AF-22 · Tamper evidence depends on an outside holder of the trust roots and a monitor of the feed; neither exists and neither is a pilot gate

| Field | Record |
|---|---|
| Severity | High |
| Category | Unresolved trust assumption |
| Source | L4-02 |
| Evidence | Doc 10 §2.1 P-1 holds "provided the verifier holds the trust roots from a channel other than the package". Doc 09 §5.10: "The roots are published by QWATT. An auditor who takes them from QWATT's site trusts QWATT for them"; of the registry genesis, "Nothing inside the system authenticates it". Doc 10 §1.5 assumption 7: without an outside copy "withholding is not detectable". Doc 10 §9.1 RR-08 sets as acceptance: "An external custodian mirrors checkpoints before ENV-C". The word "custodian" does not occur in docs 13, 05a or 09; doc 13 §6 has no such readiness item; TV05-03 is open. Doc 13 is not silent on roots: PD-10 requires "trust roots obtained by a separate channel", the package list delivers them "by a channel other than the package" (§8.3), AD-10 tests "independently obtained trust roots", and RG-05 and RG-13 ask for a second ledger reader, a second organisation owner and a second anchor. None names a party outside QWATT who holds the roots or mirrors checkpoints, so the separate channel still starts at QWATT. Doc 10 T-29: "One GitHub organisation owned by one founder holds code and evidence". |
| Consequence | For any reader who meets QWATT after the fact, a complete alternative history (new genesis, new account, new verifier hash, published on QWATT's site) verifies as CONSISTENT. The single public history exists only relative to a root the same two people publish. The publish-before-sign bulletin board is a repository account one signer owns. |
| Recommended corrective action | Before PG-R, name one outside holder (the external reviewer suffices) who receives the three roots by a channel QWATT does not control and one anchored checkpoint hash per week, and who countersigns a dated list. Add it to doc 13 §6 as a readiness item. Mirror the public feed to a host the organisation owner does not administer. Commission a minimal check of chain, heads root and anchor from an outside author before any pilot package is shown to a third party. Reports state which roots the user supplied. |
| Required independent confirmation | The outside holder confirms in writing the date and values of the roots received and, at pilot close, that the checkpoints it holds lie on the chain QWATT presents. |
| Residual risk | One custodian chosen by QWATT is a weak witness: it detects rewriting after its first copy, not fabrication before it, and can itself be captured. |

#### AF-23 · The recovery and exception mechanisms are also rewrite mechanisms, each satisfied by the two founders' signatures, and the threat model does not treat them as attacks

| Field | Record |
|---|---|
| Severity | High |
| Category | Failure scenario |
| Source | L4-03 |
| Evidence | Doc 09 §5.6: an anchored checkpoint "later found wrong is named by a registry-log event, `checkpoint.voided`, signed by two operator persons", with no criterion and no statement whether it still binds its successors; doc 10 never mentions voiding. Doc 05a §12.5: for a missing body, `log.gap_declared`: "Objects first covered by the missing entries are treated as not anchored; they are processed again from raw evidence as new versions"; the event appears in no other document except as an expected recovery result in doc 10 (T-26, AT-03). For non-consenting sites the feed carries "only the body hashes" (doc 09 §5.6), so a lost-body claim cannot be contradicted from outside. Doc 09 §7.2: `compromised_since` is set by the holder and two operator persons; §7.3: "Two key holders can always move anchoring to a new account"; §5.6 allows a tail rebuild after refusal; doc 10 T-26: an insider "chooses which unpublished acts disappear". The four package verdicts of doc 09 §9.5 (FAILED, PENDING, INCOMPLETE, CONSISTENT) define nothing for a history that contains a void, gap, restore or succession; step 7 checks only that no cited checkpoint is voided. |
| Consequence | The first protected property holds only in the sense that an event is visible. Two signatures can turn an anchored record into not anchored, suspect or superseded by a new trust root, then reissue it, and the package may still read CONSISTENT. For non-consenting sites nobody outside can compare old and new content. One person holding both keys reaches every one of these paths. |
| Recommended corrective action | One table in doc 09 listing every event that weakens or replaces an anchored record, with who may sign, what it may change and the exact verifier output. Add a verdict below CONSISTENT for packages touched by any such event. A voided checkpoint keeps binding its successors. In `ENV-C`, `log.gap_declared` and a back-dated `compromised_since` need a co-signature from outside the operator, or the affected lots stay held. Add each instrument to doc 10 §3 as a threat with a test. Count them per site in every package. |
| Required independent confirmation | The external reviewer confirms, on test packages built to contain each exception event, that the verifier's output matches the table. |
| Residual risk | The outside co-signer is the only non-founder check and may be unavailable; items then wait. Visibility is not prevention. |

#### AF-24 · "Computed, never asserted": authorization level, review status and environment are derived from key-registry attributes that the two founders enter

| Field | Record |
|---|---|
| Severity | High |
| Category | Unsupported claim |
| Source | L4-04 |
| Evidence | Doc 09 §5.5: "The authorization level ... is computed from valid envelopes, never asserted". Doc 11 §6.1 SOD-03: "Review status is computed, never selected"; SOD-09: "computed from each signing key's relationship class". The inputs are operator-entered: key record fields `holder_ref`, `org_id`, `roles`, `relationship_class` (doc 09 §5.4); "Key enrolment or revocation: Two operator persons" (§5.5); accreditation records are those "two operator persons have checked" (SOD-03). Doc 10 §1.5 assumptions 5 and 6 concede that identity and independence are not testable; T-31 gives the preventive control as "None in software" with residual High. The out-of-band confirmation of a review in doc 10 T-27 is performed by QWATT. Neither T-31 nor AT-06 contains the case of an invented outside party enrolled by the two founders. |
| Consequence | A verifier that recomputes `multi-party` or `externally reviewed` is recomputing the founders' own enrolment decisions. Two founders, or one with both keys, can enrol an invented non-operator owner or reviewer and the toolkit will confirm the label. An Issuer or buyer is misled about what was checked. The documents concede the limit and keep the wording. |
| Recommended corrective action | Reword doc 09 §5.5 and SOD-03 to say the computation uses attributes the operator records. For each non-operator key the package carries evidence QWATT did not author (the reviewer's own published key fingerprint and scope; the accreditation body's register entry retrieved by the verifier's user). The verifier reports each external key as operator-attested only or cross-attested; levels above `two-party` stay provisional until cross-attested. Add the invented-external-party case to T-31 and AT-06. |
| Required independent confirmation | Each external signer confirms its key and scope through its own channel; for accredited status, the accreditation body's public register. |
| Residual risk | A private site owner has no independent channel; that role remains an identity check by people. Collusion with a real external party is unaffected. |

#### AF-25 · Controls and tests aim at reading key files; the capability that matters is causing a signature

| Field | Record |
|---|---|
| Severity | High |
| Category | Weak assumption |
| Source | L4-05 |
| Evidence | Doc 11 §6.1 SOD-08: the assistant "must have no read access to key material". Doc 10 T-35 test: "from the assistant's host account, try to read each key file and secret, expecting refusal"; AT-11 passes when "no key is readable from the assistant's account"; RR-09 has the same acceptance condition. T-35's impact row does say "a key read or used", so the threat is recognised; no control or test addresses use without read. The signing path needs no file read: QWATT:anchor/signer.js:65 spawns the command, default `stellar` on PATH (:88), as `stellar tx sign --sign-with-key <identity>` (:9); QWATT:docs/RUNBOOK.md:46-47 operates the service user through sudo. Proposed design: the service key is used by "the server's service identity" (doc 05a §11.4) and "The proposer key shares the server host with the application" (§11.5). Doc 11 §1.4: the assistant "operates the verifier host"; its account is unknown (TV11-06). Whether personal keys can sit on hardware is open (TV05a-04). |
| Consequence | The stated test passes while the attack succeeds: an automation session, a planted instruction or a host intruder with service-user or sudo rights obtains proposer, service and, today, second-operator signatures without reading a secret. Two hosts and two persons can collapse into one session. |
| Recommended corrective action | Restate the control as no path to a signature: automation and CI have no shell, sudo, service-control or deployment right on any host that can invoke a signing key, or anchoring keys need a physical confirmation per signature. Replace the tests with attempts to obtain a signature on a chosen transaction by any means from the automation's real account. Pin the signing binary by path and hash. Export the key service's use log off-host and reconcile it against log entries. Answer TV11-06 before any further run. |
| Required independent confirmation | The penetration tester of doc 10 §8.4 attempts signature acquisition from the automation's account and from a compromised application process. |
| Residual risk | A person who signs what automation prepared without decoding it adds no check. A compromised server host still yields service-key and proposer signatures. |

#### AF-26 · The carbon method's normative basis was not read by anyone, and one open rule changes the location-based result

| Field | Record |
|---|---|
| Severity | High |
| Category | Missing evidence; carbon accounting weakness |
| Source | L3-04, L7-12 |
| Evidence | Doc 07 §1.4: "No external number in this document is verified"; the GHG Protocol, ISO, IEC, Coordinador, CNE, Diario Oficial, EnergyTag, I-TRACK and AIB sites could not be opened. Doc 07 §2: "the study's register holds no source for the text of the Corporate Standard". The order of instruments for the market-based method is "(from memory, TO VERIFY)" [R4:M1] (doc 07 §3.2), and the Scope 2 Quality Criteria cite the same memory source. Doc 03a §3.2: "Neither research pass opened the Guidance". Working paper r4.verify row 2: UNVERIFIABLE; row 1: the one fetched source is "a one-maintainer notes repository whose own changelog admits nine earlier errors". Doc 07 cites 106 sources: 14 fetched, 87 snippet, 5 memory. Doc 07 §3.0 CB-2: on-site self-consumption "treatment under the reporting framework not assessed by QWATT" (§10.3 item 8 open). Yet §3.1 lists as valid use "The location-based figure of a consumer's inventory". The EnergyTag Matching Standard content "was not retrieved" (doc 03a §5). Res. Ex. 61/2026: "No pass of the study read its text" (doc 07 §4.7). Auditors' note: the specialist could not open these texts either; the check of the matrix is against the study's paraphrase and the specialist's recollection of the 2015 Guidance, and is labelled as recollection. |
| Consequence | The allowed-use matrix, the instrument hierarchy and the quality-criteria tests are recollections. No Scope 2 cell was found that the auditors would reverse, but nobody can show that from a text. The rule of registering no factor until read protects the numbers; nothing protects the method definitions. The open on-site rule is not marginal: for a third-party-owned generator, or one whose certificates were sold, leaving on-site self-consumption out may understate the location-based figure, and the pilot is a behind-the-meter site. |
| Recommended corrective action | Before any carbon output leaves QWATT: read the Scope 2 Guidance and the Corporate Standard (free publications), the Diario Oficial text of Res. Ex. 61/2026 and HuellaChile's current guidance; replace every "from memory" row of doc 07 §2, §3.2 and §5 with a quotation and page; settle CB-2 for the three ownership cases of doc 08 §A.2; then commission the practitioner review. Until then, change the valid use of §3.1 to internal tracking and mark doc 07 §3 as not yet checked against the standard. |
| Required independent confirmation | A greenhouse-gas practitioner, preferably from a verification entity recognised by HuellaChile, confirming the matrix, CB-2 and the definitions against the texts. |
| Residual risk | The Guidance is under revision and the outcome of the vote planned for about 15 December 2026 was not found (doc 03a §3.2). The matrix needs a dated re-check. |

#### AF-27 · The supply portfolio intensity (doc 07 §3.8) and the "hourly disclosure" use yield a market-based-looking figure without any instrument

| Field | Record |
|---|---|
| Severity | High |
| Category | Carbon accounting weakness |
| Source | L3-03 |
| Evidence | Doc 07 §3.8: `I_SUP(c,P) = ( Σ_h Σ_s a_h(s,c) × I_x(s) + Σ_h U_h(c) × F_GRID ) / Σ_h C_h(c)`; the worked example gives 151.750 gCO2e/kWh against a hypothetical 500 for the same consumption under §3.1. `F_GRID` has no factor type ("factor applied to unmatched consumption"). The §5 matrix admits an annual average ("May weight unmatched consumption") and an hourly average ("Allowed for weighting unmatched hours") into `HOURLY_DISCLOSURE`, a use that occurs once in the whole set, in that matrix header, and for which no §3 formula defines an output. §3.2 requires an external confirmation for any `Q_k` above zero; §3.8 lowers the figure with internal allocations. The equivalence sentence of §3.8 is wrong: the example's matched term carries 2.5 gCO2e/kWh where §3.2 gives a certificate zero, and §3.2 runs on `GRID_IMPORT` only. Working paper r4 §1.2: grid average on the uncovered part "double counts attributes claimed by others". The document's own limits: valid use is "Internal comparison of sites and of supply over time", and "the supply variant shown as a Scope 2 intensity when `M_assigned` is included" is listed as invalid. A consumer being shown the lower figure is therefore a foreseeable misuse, not a specified output. |
| Consequence | Internal allocations lower an emission intensity without the external confirmation the market-based method requires; a grid average that already contains the matched generation can be applied to the remainder; and the matrix names an outward-facing disclosure use for which no method exists. The result is a third accounting method of QWATT's own that will be read as a market-based figure. |
| Recommended corrective action | Delete the supply variant of §3.8 and the `HOURLY_DISCLOSURE` column from Version 2. A consumer's electricity emissions have two figures only, §3.1 and §3.2. Keep the generation-portfolio variant as an internal sum, or drop §3.8 for a single-site pilot. Correct or delete the equivalence sentence. Do not use the §3.8 example as a conformance vector. |
| Required independent confirmation | A greenhouse-gas accounting practitioner (doc 07 §10.2 lists this review as not started) confirming that no output other than §3.1 and §3.2 expresses a consumer's electricity emissions. |
| Residual risk | Low once removed. If kept for analytics, the bypass of AF-28 applies. |

#### AF-28 · `INTERNAL_ANALYTICS` is an undefined use that every factor type and every unverified value may enter, so the "fail closed" rule does not close

| Field | Record |
|---|---|
| Severity | High |
| Category | Carbon accounting weakness |
| Source | L3-05 |
| Evidence | Doc 07 §5: the `INTERNAL_ANALYTICS` column reads "Allowed" for all six factor types. The code occurs only in the matrix, §6.1 and §6.2 across the set and is defined nowhere. §6.1: "`official_secondhand` and `third_party_snippet` are limited to `INTERNAL_ANALYTICS`". §6.2: "Conflicting values may be held as `DRAFT` for sensitivity runs under `INTERNAL_ANALYTICS` only." §3.6: "Internal analytics may show 'grid-average emissions of the same quantity of grid electricity'", and the example computes it. Doc 05 §12.5 buyer screen EB-5 lists "Calculation runs; factor versions" with no exclusion of analytics runs. §5 SUB-2: "The engine must fail closed". No passage binds a method to the use codes it may run under or says who may select the use. |
| Consequence | Generation times a grid average, the commonest misleading "tonnes avoided" number, is forbidden under `AVOIDED_ESTIMATE` and admitted under another use code. Snippet-level Chilean values that §4.7 says may not be approved can still feed runs. The requester chooses the use code, so SUB-2 checks only a label. The module is unbuilt; the defect must be fixed before any carbon output reaches a buyer screen. |
| Recommended corrective action | Define `INTERNAL_ANALYTICS` by audience and lifetime: operator roles only, never exported, never in a package or on a buyer or public screen, watermarked, outside the evidence log. Bind each method to the use codes it may run under. Remove the grid-average comparison row from §3.6. Do not register snippet-level values; use `hypothetical_test_only` for sensitivity runs. |
| Required independent confirmation | None for the definition. The practitioner review of AF-26 should include the use matrix as data. |
| Residual risk | A founder can still copy a number from an internal screen. That is a governance matter, not one software removes. |

#### AF-29 · Nothing estimates the effort to build Version 1, nothing marks item by item what is to be built, and the schedule prints week numbers for software that has no date

| Field | Record |
|---|---|
| Severity | High |
| Category | Weak assumption; unsupported claim |
| Source | L6-01, L6-16 |
| Evidence | Counts taken from the documents: 16 server modules (doc 05a §2.4); 79 tables named in rows plus at least 6 more in text (§4.2 to §4.7); about 110 API operations plus 14 static feed paths (§5); 94 event types (§6.2); 32 rules and 5 detectors (doc 06a); 34 screens (doc 05 §12); 15 test layers (doc 05a §10.1); 22 nodes in the deployment diagram (§11.2). Today's system: about 44,300 lines of JavaScript, no database, nine systemd units (QWATT:ops/deploy/). Doc 05 §1.1: Version 1 "is not a build plan. Doc 14 reviews it and doc 15 cuts it down", and §14.1 names five element groups "expected to wait or be cut". But nothing marks doc 05a's modules, tables, endpoints, rules and screens item by item, and a search of docs 02 to 13 for any effort unit returns nothing. Doc 13 §8.1: the preconditions "are most of the roadmap's Phases 1 and 2, none is built, and two people build them. The study has no basis for a date". Doc 13 §8.2 nevertheless prints `ENV-A` runs in W7 to W10 in its table and diagram, and §8.1 computes "the earliest PG-C3 is about W39, nine months after W0"; §8.1 also says the week "is not an estimate of when the software exists" and that durations after PG-A "can be read as offsets from it". Auditors' estimate, unverified and not cross-checked: by component ranges, 150 to 300 person-weeks for the whole (73 to 150 calendar weeks for two full-time people) and 90 to 175 person-weeks before PG-A; by size at the repository's own pace (about 2,400 lines a week), 35 to 92 calendar weeks for the whole. The two methods disagree by about a factor of two. |
| Consequence | The brief's objective is infrastructure that is realistically achievable by QWATT, with no unnecessary software complexity. The founders cannot budget, sequence or decide from Version 1. An outside reader of doc 05a will take a reference catalogue for a commitment, and a reader of the schedule table without its paragraph will take nine months as the plan. The breadth follows from the brief; the defect is the absence of an estimate and of an item-level build list, and that the first pilot gate inherits most of the specification (AF-30). |
| Recommended corrective action | Version 2 carries a build list in which every module, table group, endpoint group, rule and screen of doc 05a is marked pilot core, deferred or deleted, with an effort range per pilot-core item and a ceiling the founders set first (the auditors' unverified proposal: 30 to 60 person-weeks for a five-module core of 15 to 20 tables; section 6.8). Nothing outside the pilot core is specified below the level of a paragraph. Replace week numbers before PG-A by "T0 = the date PG-A closes" and show everything after as offsets, with the engineering estimate and its range beside it. |
| Required independent confirmation | An engineer with no stake in QWATT who has delivered a database-backed product with a small team should challenge the reduced work breakdown and its estimate. Nobody outside is needed to decide the cut. |
| Residual risk | An estimate made before any of the new code exists can be wrong by a factor of two either way. Scope can return through "the brief asks for it". |

#### AF-30 · The first pilot gate (PG-A) requires the matching engine, certificate tracking records and the full rule set, which the architecture itself places later or expects to cut

| Field | Record |
|---|---|
| Severity | High |
| Category | Unnecessary complexity |
| Source | L3-01, L6-02 |
| Evidence | Doc 13 §3.6 AC-A9: "The worked examples of doc 07 as conformance vectors give `REPRODUCED`; tests MT-01 to MT-16 pass"; §8.2: "PG-A: AC-A1 to AC-A11 met" and "PG-A before any purchase (PR-02)". MT-01 to MT-16 test the whole matching engine; MT-12 needs certificate tracking records and `ATTRIBUTE_ASSIGNED` records (doc 07 §8.10). Doc 13 §8.1 lists for `ENV-A` "the rule engine with `DQ-001` to `DQ-032` and the detectors in record-only mode"; detector SA-005 needs "at least 5 peers" and SA-001's irradiance feed "Requires external integration" (doc 06a §7). Against that: doc 04 §6, "D carbon and matching, not before Phase 4"; doc 07 §1.1, "All of it is Proposed, for Phase 4"; doc 05 §14.1 lists the carbon and matching module and certificate tracking as "expected to wait or be cut by doc 15". The pilot's own carbon commitment is one multiplication (doc 13 §5.8: "the plan commits to one calculation only"); the brief's pilot item 9 asks for reproducible carbon calculations, not matching. Layer 10 has already shaped the core: allocation records are among the records that claim positions (doc 07 §10.4; doc 06 §5.6), and doc 07 §8.11 rule 6 concedes that "an HOUR record can then lose its hour to a carried claim although that hour's energy did not change". The authors saw part of this: TV13-25 addresses the carbon record, factor registry and one method only. Neither it nor doc 05 §14.1 changes AC-A9. |
| Consequence | Two founders must build a matching engine, an allocation ledger and enough of the certificate tracking record to run MT-12, plus all 32 rules and five detectors, before they may buy a meter. None of it reduces the pilot's real risk, which is physical measurement, and the carbon layer leaks constraints into the lot design the pilot must get right. |
| Recommended corrective action | Redefine PG-A as demonstrations PD-01 to PD-08 and PD-10. Reduce PD-09 to one location-based calculation (method QW-CM-LB) as a pure function over a fixture factor file, re-run by the offline verifier. Remove MT-01 to MT-16 and the statistical detectors from every pilot gate. Admit to the gate only rules whose inputs the pilot kit produces. Reduce the carbon build to the definitions table, the factor registry record with its no-overwrite rule, the calculation-run record and method 3.1; at most a read-only hourly coincidence report with no ledger and no exclusivity. Take allocation records out of doc 06's claiming records. |
| Required independent confirmation | The external technical reviewer, once engaged, confirms the reduced acceptance set before commissioning, as doc 13 already plans for PG-R. |
| Residual risk | Matching and certificate tracking stay untested designs. The brief's pilot item 9 is shown only as arithmetic determinism on one method, which is all the pilot can honestly show. |

#### AF-31 · Engineering is not conditioned on the cheap tests that decide whether half the layers are needed

| Field | Record |
|---|---|
| Severity | High |
| Category | Weak assumption |
| Source | L6-03 |
| Evidence | Doc 04 §7.3: "Position before testing: the gap is technically plausible and economically weak at the scale of one small site." Doc 04 §7.4: "No engagement below has started. Documents come first: they cost only time". Doc 13 §1.2: the hypothesis "is tested by the conversations of doc 04 §7.4, which run beside the pilot and do not depend on it"; §8.2 runs enquiries in W0 to W8 beside the engineering track. Doc 12 §3.4: increment, tail and period rules are "the first question for the Issuer (TV12-04)"; §9.1: "No engagement has started on any row." Partial gates exist: doc 12 §9.1 says open points "must be answered, in writing ... before engineering on that row begins"; doc 08 §B.2 puts increment and tail rule "ahead of any engineering"; FD-04 and FD-09 fall "Before Phase 0 exit" but authorise the tests without requiring results; PR-02 commits procurement only after PG-A. None of this is carried into doc 13 §8.2 or any phase gate, the primary reading and the Issuer and verification-body answers do not condition Phase 1 work, and the data model of docs 05a, 08 and 12 is already specified on the unread rules. |
| Consequence | A year or more of engineering (auditors' estimate, AF-29) can be committed before the founders know whether an Issuer accepts third-party evidence, whether a verification body wants the package, or what increment and tail rule apply. If the tests return the answer doc 04 calls fatal to the hypothesis, most of Layers 6 to 10 and 13 was specified for nothing, and the founders learn it last. |
| Recommended corrective action | Make it a Phase 0 exit gate that precedes any code beyond the pilot core: read the primary documents of doc 04 §7.4 tests 1 and 2 on an unrestricted network (AF-06); put the four descriptor questions (increment, tail rule, period rule, evidence accepted without settlement data) to the Issuer in writing; hold test 5 with one verification body. Fix the thresholds before the conversations, as FD-04 proposes. Time-box to four to six weeks. It needs no engineering. |
| Required independent confirmation | Written answers from the I-REC(E) Issuer for Chile and from one verification body; the primary texts read at their publishers. |
| Residual risk | The answers may be non-committal and leave the hypothesis open. The method work of the pilot core keeps its value either way. |

#### AF-32 · The first reading of a physical meter is scheduled after the whole software build

| Field | Record |
|---|---|
| Severity | High |
| Category | Weak assumption |
| Source | L6-04 |
| Evidence | Doc 13 §8.2: purchase orders "from W11" with "PG-A before any purchase (PR-02)"; bench acceptance at W16 to W17; TV13-15 and TV13-16 are resolved only there. QWATT:ingest/README.md:115-116: "no physical meter has been read through it yet". Doc 05 §13.1 on the Modbus RTU adapter: "never run on one today". QWATT:ingest/maps/pzem-017.json:19 has `"energy": "integrate"`: the one bench map does not use an energy register. Register step, data type and modulus of the pilot devices are unknown (TV06-17, resolvable by "a bench test by the founders"). Doc 05a §11.6 specifies two image slots, signed update manifests and a secure element while hardware support is TV05a-10. Doc 06 §3.10: the planned kit reaches T1 and inductive transformers do not measure the DC conductors. |
| Consequence | A 28-member reading schema, 15 field constraints, 32 rule cards, the spool protocol and the tier model are being fixed against a simulator and one public dataset. The largest uncertainty the brief names, physical data integrity, is addressed last and at the highest cost of change. The first real device will send the design back. |
| Recommended corrective action | In the first month, buy one type-tested Modbus energy meter and a small computer, put them on a bench load, and read the meter for two to four weeks with the existing adapter and a minimal spool. Record register step, wrap, reset behaviour, clock drift and link loss. Finalise the reading schema and rule cards afterwards. Remove the two-slot update path and the secure element from the pilot requirements: one gateway is updated by hand at a site visit. Exempt this purchase from PR-02. |
| Required independent confirmation | None for the bench. The manufacturer's type-test document for the meter; later the installer and the calibration laboratory, as doc 13 plans. |
| Residual risk | A bench is not an installed site. The DC-coupled hybrid inverter problem of doc 06 §3.10 is untouched by this. |

#### AF-33 · The operating load exceeds what two people without on-call cover can sustain, and the record with a far smaller system shows it

| Field | Record |
|---|---|
| Severity | High |
| Category | Operational or regulatory risk |
| Source | L6-06 |
| Evidence | Doc 05a §11.2 draws 22 nodes; §13.1 lists 17 signal families; §12.4 lists nine drill types including a quarterly full restore; §13.4 requires a monthly liveness drill; decision ED-03 states as its risk "Three sets to operate". Doc 11 §7 lists twelve key custody classes. Doc 06 §5.6: the default lot is "one local calendar day", and §5.11 AS-6 requires "the verifier's own recomputation from raw evidence": one two-person act per site-day, doubled by doc 13's shadow site. Doc 05a §14.1: SEV-1 response "Within 1 hour in working hours, 4 hours otherwise"; §12.1: targets "for two people without round-the-clock cover"; doc 10 T-12 and T-36: "no on-call arrangement". Record (doc 02 §6): the anchoring outage of 27 December lasted 3 h 42 min 45 s against a 2-hour rule; the outside check read an earlier drill; kill test K6 was not done; "Operator error is a recorded cause in both sprints". QWATT:ops/outside-check.js:25-26 exits 0 "when no account is configured". Auditors' estimate of steady-state operation for one pilot site: 6 to 12 hours a week, most acts needing both persons. |
| Consequence | Alerts go unanswered, drills lapse, approvals queue when one founder is away (doc 13 PR-08), and the stated response and recovery times are not met. An external reviewer then finds an operations log with gaps on a system whose claim is continuity of evidence. Founder time goes to hosts instead of the external engagements that actually block the pilot. |
| Recommended corrective action | Two hosts, one managed database, one object-storage provider with a second copy. `ENV-A` and `ENV-B` run locally and in CI, not as deployed environments. One checkpoint a day. Lots proposed automatically and approved weekly. At most six alerts, each with a named owner. Service levels stated as they are: next working day, with a 30-day gateway spool absorbing the wait. Three drills before the live pilot: database restore, loss of a signing key, gateway outage with back-fill. |
| Required independent confirmation | The external reviewer reads the operations log at close-out. None before. |
| Residual risk | A two-person team has no cover for illness or absence; an unavailable founder still stops approvals (AF-55). |

#### AF-34 · The live pilot cannot start without provider features and device capabilities nobody has verified, and the storage lock cannot be undone

| Field | Record |
|---|---|
| Severity | High |
| Category | Missing evidence |
| Source | L6-08 |
| Evidence | Doc 05a §1.2: statements about PostgreSQL, object storage, OpenID Connect and WebAuthn "are the study team's engineering knowledge. No source for them is in the study's register". Doc 05a §11.4: "`ENV-C` does not start on a key file", while availability of a key service that signs Ed25519 with a non-exportable key is TV05a-03. Doc 05a §4.8: "A lock in this mode cannot be shortened by anyone, so a wrong value cannot be corrected afterwards"; the period is "proposed 10 years, to be set with counsel (TV05a-07)" (§4.3), first writes are made with a short lock and inspected, and personal data is kept out of locked objects "where the design allows". But raw household readings are themselves personal data (doc 11 §10.1), and no rule makes counsel's answer a precondition of the long lock (TV05-14). Open with a named owner ("the founders") and no date: whether a hardware key can sign the envelope (TV05a-04); whether an identity provider reports the authentication method (TV05a-06); PostgreSQL features "to confirm" for the version chosen (TV05a-02). The SQL sketches were not executed by the study or by this audit. Doc 05a §1.4: 219,000 signing operations per site-year. Doc 05 §5.3 zone C: an intruder with infrastructure access can "obtain service-key signatures". |
| Consequence | The pilot's start is hostage to procurement questions with no date. A household's raw meter data could go under a ten-year lock that no one can lift before counsel has said whether it may be kept. A key service is required although the design concedes that it does not stop an intruder from obtaining signatures. |
| Recommended corrective action | For the pilot: the service key as an encrypted file on the server host, described as such, or sign checkpoints only and drop per-entry service signatures. Object versioning with a lock of 30 to 90 days and a second copy; a longer lock only after counsel's answer. One-week spikes before design freeze for each remaining unknown: the constraint sketches on the chosen PostgreSQL version, and envelope signing with the founders' hardware keys. |
| Required independent confirmation | Chilean data-protection counsel on retention and erasure before any lock longer than 90 days. Provider documentation read at the source. |
| Residual risk | Within a short lock the operator can delete raw evidence. Deletion is then detectable through anchored hashes and the second copy, not prevented. |

### 5.3 Medium

#### AF-35 · A mirror fed by manual upload can put a false or stale registry status on a public page

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Unresolved trust assumption |
| Source | L2-08 |
| Evidence | "QWATT cannot authenticate an uploaded document ... a second reader catches a misread figure, not a forged file" (doc 12 §4.2). The public interface shows an external certificate reference (doc 05 §12, PU-3). The documents already qualify it: the full form reads "...state ACTIVE as of [date]; source: uploaded registry document, not authenticated by QWATT" (doc 08 §B.7, N-4); the `manual_upload` label is required wherever the state is shown; PU-3 adds the as-of date, the channel and a link to the registry's own check where one exists; status after a transfer is shown as "not observed". What remains: identifiers are displayed publicly before the registry's terms on publishing them are read (TV12-14) and before a registry-side verification route is known (TV12-07); the check result is named `SECOND_PERSON_CHECKED` and "In the pilot the checker is the other founder" (doc 08 §B.4, R-5); totals of externally issued MWh are computed from these records (doc 08 §B.7, L-3); ACTIVE may be 45 days old (doc 12 §4.3) and a final state "does not age" (doc 12 §5.5). |
| Consequence | A forged or superseded document can become a signed, anchored QWATT statement about another body's registry. A reader who sees a scheme name, an issuer name and certificate numbers on a QWATT page may infer a registry relationship. The scheme owner may object to the use of its identifiers. |
| Recommended corrective action | Show no external certificate identifier or state on any public surface until the registry terms are read and a registry-side verification route exists for that document kind. Rename the check result to say that an internal person read the document. Drop the externally-issued total. Show retired states as "last observed on". |
| Required independent confirmation | The Registry Operator on publication terms and verification routes (TV12-07, TV12-14). |
| Residual risk | Internal views can still be fed a false document. |

#### AF-36 · Cross-registry reconciliation observes almost nothing; its verdict words say more

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Cross-registry weakness |
| Source | L2-09 |
| Evidence | Observable: for I-REC(E), exports the holder chooses to upload, in formats unknown (TV12-06), and one public check, of a redemption statement (doc 12 §7.4); for RENOVA, "None found"; for the statutory registry, what is published per generator is unknown (TV12-12). "QWATT cannot prove that an export is complete" (doc 12 §4.5). Doc 08 §C.4: no public device-and-period data was confirmed for Chile in any of the three. The run verdict is nevertheless `RECONCILED`, the sync status `IN_SYNC`, and "Operator and `technical_verifier` will sign the report; its hash goes to the evidence log" (doc 12 §4.5). Doc 12 acknowledges that the report "reuses the verdict words" and leaves display titles open (TV12-22). |
| Consequence | A signed `RECONCILED` means that documents chosen by the interested party agree with records built from that party's earlier uploads. A buyer or reviewer will read it as a check against the registry. |
| Recommended corrective action | Replace the verdict words with ones that state the basis, for example "disclosed documents agree". Open doc 12 with a one-page table of what is observable per registry and by whom. Drop the RENOVA and statutory claim-status mirror until a document type is identified. Keep the report as a working record, not published evidence. |
| Required independent confirmation | The Coordinador (RENOVA exports; what the statutory registry publishes); the Registry Operator. |
| Residual risk | Detection stays limited to disclosed accounts, as doc 08 §C.4 itself says. |

#### AF-37 · QWATT's only legal-level control of its own is a key-signed declaration whose evidential weight is unverified

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Unresolved trust assumption |
| Source | L2-10 |
| Evidence | For cross-registry issuance, doc 08 §C.3 DC-06 lists "Signed, dated declarations: evidence of what was declared and when, not of its truth", a service-agreement warranty not yet written (TV08-17), and, outside QWATT, "The scheme's declaration and penalties, as reported". The legal weight of the signatures is open (TV11-13; doc 03a §10.2, where Ley 19.799 was read only on a third-party mirror and is reported to give a date only with a time-stamp from an accredited provider). The date also has a technical bound, since declarations are logged and covered by an anchored checkpoint (doc 09 §5.5, §5.6), but that bound is on testnet and its legal weight is the same open question (TV09-12). Consequences of a false declaration are open (TV10-09). |
| Consequence | The record may not prove when a declaration was made, which is the fact a double-claim dispute turns on, and may not bind the declarant. |
| Recommended corrective action | For the pilot and any first registrant, take the owner's declaration and the service agreement under a signature form counsel confirms, with the key signature as a secondary binding. Do not describe a declaration as proving its date until counsel has answered. |
| Required independent confirmation | Chilean counsel; an accredited certification-service provider if an advanced signature is chosen. |
| Residual risk | A valid declaration can still be untrue. |

#### AF-38 · `attribute_eligibility = ELIGIBLE` and the naming of an "attribute owner" state a legal position the research says is unsettled

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Unsupported claim |
| Source | L2-11 |
| Evidence | Doc 03 §3.13: "Three parties can each believe they hold its attribute ... No rule found assigns it"; doc 03 §5.3 forbids "Any legal conclusion on attribute ownership". The definition of `attribute_eligibility` says the declared owner "is entitled to" the attributes (doc 08 §A.3 item 2) while TV08-01 is unanswered. An `OWNER_OPERATOR` entitlement basis exists (doc 08 §B.6); that `ELIGIBLE` results for an owner-operated site on the owner's declaration alone is the auditors' inference from E-03, E-04 and that enumerant. The result travels in every statement (doc 09 §5.1, member `eligibility`). The document states the limit: "`ELIGIBLE` is QWATT's internal finding on the documents filed. It is not a determination of title and binds no Issuer" (doc 08 §A.3 item 6), and rule L-1 puts a disclaimer on every statement. The limit is not carried in the value or in the statement's naming of an "attribute owner". |
| Consequence | A public QWATT statement names an attribute owner and labels the lot eligible on the owner's own declaration, on a question Chilean counsel has not been asked. |
| Recommended corrective action | Until TV08-01 is answered, set E-04 to `UNKNOWN` for owner-operated self-consumption too. Rename the result to describe the file ("declarations and documents on record, no determination of title") and name a "declarant", not an "attribute owner", in statements. |
| Required independent confirmation | Chilean energy counsel. |
| Residual risk | Without a statute, disputes remain possible whatever the wording. |

#### AF-39 · QWATT's own holds can leave an owner's period without QWATT support past the scheme's deadline, with no exit

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Failure scenario |
| Source | L2-13 |
| Evidence | After handover, positions are released only by the Issuer's rejection, its acknowledgement of a withdrawal, or an export showing no request; "If the registry offers no export that shows pending requests (TV12-06), the third route does not exist and the positions stay claimed" (doc 12 §4.1). An `UNKNOWN` status will "never be cleared by a timer", and "If the scheme's deadline passes first, the energy stays uncertified" (doc 08 §C.7); the internal dispute clock alone can run "about 122 calendar days" (doc 12 §4.4). No exit for the owner exists in docs 08 or 12. Scope: QWATT holds no registry account and the registrant can lodge directly (doc 12 §7.1), so what the owner loses is QWATT's support pack and assessment for the period, not the legal ability to certify. Where a pack was handed over and never lodged, the registrant still holds it; what is stranded is the positions inside QWATT. |
| Consequence | In the `UNKNOWN` case and through the dispute clock, no pack is produced before the scheme's deadline because of a QWATT procedural state, not a scheme decision. That is a liability for a two-person operator. |
| Recommended corrective action | Add a release on the registrant's signed declaration once the scheme's deadline for the period has passed, marking the positions void. Give the owner a recorded exit ("period handled outside QWATT") so that a hold never decides the outcome by default. State the limit in the service agreement. |
| Required independent confirmation | Registry helpdesk (pending-request exports; whether the deadline binds request or issuance). |
| Residual risk | Some periods will still be lost while questions remain open. |

#### AF-40 · Eligibility, certificate tracking and the registry port are specified to implementation level on rules nobody has read; the cut is announced, not made

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Unnecessary complexity |
| Source | L2-14, L6-13 |
| Evidence | Thirteen states and 21 transitions (doc 08 §B.3, §B.4, X-01 to X-21); eleven port operations and three adapter types, with none in scope for `api`, and an exponential back-off defined for that unbuilt adapter (doc 12 §3.2, §3.3, §5.4). Doc 05a gives these layers about 14 tables, about 25 endpoints and about 16 event types (§4.6, §5.6, §5.10, §5.11, §6.2). One state is kept "because the brief lists it; nothing in V1 depends on it" (doc 08 §B.5). "No engagement has started on any row" (doc 12 §9.1). The path is exercised only as "a paper walk-through with a fictitious registry and no filing" (doc 13 §1.3). The documents say this themselves: doc 05 §14.1 lists "Eligibility and certificate tracking" and "Registry adapters beyond recording a hand-over and an upload" as "expected to wait or be cut by doc 15", "Specified here because the brief asks for all fourteen layers". The external facts behind the constraints are at snippet, mirror or memory level (AF-06). |
| Consequence | Constraints as specific as the certificate-period exclusion and the claim-key index encode a reading of registry rules taken from search summaries. They will be wrong in detail, they cost maintenance while they wait, and a 13-state certificate machine inside an evidence tool reads as an intention to act beside a registry. |
| Recommended corrective action | Make the cut in Version 2. Keep the claim-status declaration, the naming and labelling rules and the position-exclusion constraint. Reduce the rest to a one-page outline, and allow an evidence statement to carry a free-text external reference with its source and date. Removal needs a stated change to doc 06 §5.6, because the position-claim relation and claim keys are shared with lots. Specify nothing further until the Issuer has answered doc 04 §7.4 test 3 in writing. |
| Required independent confirmation | The I-REC(E) Issuer for Chile and the I-TRACK secretariat, before any revival. |
| Residual risk | Redesign cost if the path opens later. No structured view of whether a site's generation is claimed elsewhere; that is today's position too. |

#### AF-41 · The only places where QWATT already makes public statements were not researched or observed, and several checks were not run

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Missing evidence |
| Source | L7-11 |
| Evidence | Doc 03 §1.1 lists as not researched: financial-market, consumer and advertising law on the legacy assets (VA-25) and the official-time decree (VA-26); "Nothing in this document is a finding on any of them". The legacy facts are in the repositories (AF-05). Doc 19 §2.2: the live website "could not be opened either" (TV02-01). Doc 02 §1: four of 168 published batches were compared field by field; tests ran under Node v22.24.0 while "CI pins 24.14.1". No site visit and no founder interview is recorded as a source. Doc 02 carries the matching open questions (TV02-01, TV02-11, TV02-14, TV02-15), which acknowledges the gaps without closing them. |
| Consequence | The live site and the testnet assets, the only places where QWATT already speaks in public, are the areas with no legal research and no direct observation. A statement that no licence is needed would have no basis. |
| Recommended corrective action | Open the live site and compare it with the repository at the deployed commit. Compare all 168 published batches by script. Run the suite under the CI version. One hour with counsel on whether the August assets and wording raise an issue under Chilean securities or consumer law, even on testnet. |
| Required independent confirmation | Chilean counsel for VA-25. |
| Residual risk | Third-party copies of the August material cannot be withdrawn. |

#### AF-42 · The register-difference boundary rule contradicts the gateway's read schedule, the poll period is unbounded, and the skew rule cannot see the resulting lag

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Weak assumption |
| Source | L1-06 |
| Evidence | Doc 06 §5.4 N-2: "`B(t)` is the value of the last accepted `energy_register` reading at or before `t`", and next: "the gateway schedules one read as close after each boundary as it can". Example A (doc 06 §4.6) is such a read, at 15:00:02. N-2 does state the boundary lag (energy between the last read and the boundary is booked in the next slot, bounded by power times poll period); the defect is that the post-boundary read it schedules is not the one the rule uses. The poll period is a device-profile field (doc 06 §3.8) with no value or bound; doc 05a §1.4 assumes 60 s. Doc 06a DQ-028 raises `BOUNDARY_SKEW` only when the boundary reading is more than `max_skew_s` before the boundary, with `max_skew_s` "one poll period or `dt_s / 30`, whichever is larger", so a regular poll can never trip it. Its unit test covers partial coverage only. |
| Consequence | With reads just after each boundary, "at or before" selects a value almost one poll period old at every boundary: about 58 s at a 60 s poll, about 298 s if the poll period equals the slot, which no document excludes. Jitter across the boundary gives one slot zero and its neighbour double. Totals are unaffected; slot and hourly allocation, dawn and dusk night tests, slot comparison with the inverter and hourly matching are. |
| Recommended corrective action | State one rule: either "the reading nearest the boundary within ± `max_skew_s`" with symmetric scheduling, or keep "at or before" and schedule the read just before the boundary. Make the poll period a required device-profile field bounded relative to the slot (for example at most one tenth). Define `max_skew_s` as a fraction of the slot, independent of the poll period. Add unit tests with reads at boundary −2 s, +2 s and jitter across it. |
| Required independent confirmation | None beyond including these cases in the sealed external vector set of doc 13 §3.5. |
| Residual risk | With a clockless meter, boundary assignment always depends on gateway timing. A load-profile meter would remove the dependence. |

#### AF-43 · Time integrity rests on the gateway's report about itself, with thresholds borrowed from an unverified summary of a rule for other meters

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Unresolved trust assumption |
| Source | L1-07 |
| Evidence | Doc 06 §3.7: "For a register difference read by polling it is the gateway's clock, because the gateway stamps the read." Doc 06a DQ-005: "Where the device has no clock the offset tests are `NOT_APPLICABLE` and the reading time is the gateway's"; `drift_max_s` 180 is "the deviation the third-party summary reports for meters with 15-minute integration" [R1:F20], a third-party source, TO VERIFY. The card says "Each is 20 % of the slot it was stated for", but the pilot slot is 300 s, so 180 s is 60 % of a slot. `rate_max_ppm` 100 and `step_tol_s` 5 are "engineering assumptions without a source". Doc 10 T-08: "both clocks set back by up to a quarter of an hour pass every rule and move up to 25 % of an hour's energy into the hour before" (DQ-030 `live_s` 900). Doc 13 AC-C9 is measured on the gateway offset; an independent comparison exists only at commissioning (CP-8), and the "weekly comparison ... with an independent reference" of doc 10 T-08 is not carried into doc 13. Doc 10 §9.3 item 5 only puts a tighter `live_s` for consideration. |
| Consequence | Totals are safe. Anything hourly is not: the offset that matters is self-declared by the device under test, the limit applied to 5-minute slots is looser than the borrowed rule on 15-minute slots, and a 15-minute joint shift passes. An hourly-matching claim built on these intervals would have no independently evidenced time base. |
| Recommended corrective action | Express clock limits as a fraction of the slot (the card's own 20 % gives 60 s on 300 s slots). Reduce `live_s` for live polls to a small multiple of the poll period, keeping the long window only for spooled data in a verified chain. Add to doc 13 a time check that does not depend on the gateway's log: platform-side comparison of `observed_at` with `received_at` for live readings, the daily solar-phase check as a clock indicator, and the reviewer's offset measurement at each visit. Mark hourly use as unsupported while DQ-005 is `NOT_APPLICABLE`. |
| Required independent confirmation | The reviewer measures the gateway offset against an independent clock at commissioning, at the unannounced visit and at close. |
| Residual risk | Spooled data after a long outage carries only holdover time and cannot be corrected afterwards. |

#### AF-44 · A bias shared by both sources, or inside the provisional band, is absorbed into baselines fitted on the site's own first 30 days, with no prior bound on the baseline

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Weak assumption |
| Source | L1-08 |
| Evidence | Doc 06 §5.5: fit over "the first 30 days of `ENV-C` (provisional) ... set `f` at the 99th percentile plus a margin". Doc 06a DQ-015: "`r0_ppm` from the first 30 days"; SA-002: baseline mean and standard deviation "from the first 30 qualifying days after commissioning". Doc 06a §9: "Ratios and baselines are fitted on biased data ... a bias inside the `DQ-015` band cannot be told from accuracy". Doc 13 AD-02: "Not expected to be caught". Doc 06a §2.7 says a fitted tolerance is "bounded below by rule 1 ... and above by the physical fact"; no number gives the upper bound, and the floor is undefined where the inverter "declares none". Limits of the finding: deterministic rules act on provisional defaults from the first day (DQ-015 with a 5 % agreement band), so a disagreement between the two sources above about 5 % quarantines before any fitting; AC-C5 caps the period difference at the fitted term, "provisionally 5 %"; a load test against a reference meter sits at commissioning (AC-C6, ST-3); FC-B3 bounds fitted tolerances for `ENV-B` only and without a number. No acceptance window for `r0_ppm` and no ceiling for `f` appears for `ENV-C`. |
| Consequence | A wiring, scaling or configuration error present from day one that is shared by both sources, or that sits inside the provisional band, is absorbed into `r0_ppm`, `mu` and `sigma` and then defended as normal. Nothing limits how far the fitted `f` may widen. A fitted ratio far from 1 between a class 1 meter and an inverter at the same AC point is evidence of a fault; the method as written turns it into a parameter. |
| Recommended corrective action | Before fitting, fix an acceptance window for `r0_ppm` from the meter class and the inverter's datasheet (plus the expected loss between the two points) and a ceiling for `f`. A fitted value outside the window is a commissioning finding that blocks gate PG-C2. Have the reviewer sign the fitted parameter set. |
| Required independent confirmation | The reviewer confirms the window before commissioning and the fitted values at day 30. |
| Residual risk | A bias shared by both instruments, or inside the window, stays invisible to data; only the calibration certificate and the load test address it (AF-45). |

#### AF-45 · The on-site load test that guards against installation error is left to the tester, at two uncontrolled points, with no required uncertainty ratio, yet it drives a stop rule

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Weak assumption |
| Source | L1-09 |
| Evidence | Doc 13 §5.3 CP-5: "Load test against a portable reference meter at two power levels", by "Laboratory or installer". The sizing is "a proposal the tester may replace with its own method"; "the levels are what the sun gives"; "Whether that uncertainty is small enough to support a conclusion against the class limit is the tester's statement, not QWATT's. QWATT sets no ratio (TV13-26)." The same passage says the test's use is "to catch a gross error". Yet the test decides ST-3 ("A load test outside the meter's declared class limits") and AC-C6. Whether any tester offers it is open (TV13-05, TV13-26). |
| Consequence | A pass from an installer's marginal reference instrument at two arbitrary points would be recorded as "read within its declared class limits", and a fail could be the reference's own error. The stop rule and the acceptance criterion are worded against the class limit, which the test cannot resolve unless the reference is several times better than the meter. |
| Recommended corrective action | Set a minimum: a reference instrument with a current accredited calibration certificate and stated uncertainty no worse than one third of the class limit at the test points. Otherwise record the result as "gross-error check only" and word ST-3 and AC-C6 against a wider stated limit (class limit plus reference uncertainty). Prefer comparison through the meter's test output; record power factor. If only the installer is available, say so wherever the test is cited. |
| Required independent confirmation | An accredited laboratory, or the reviewer with a certified reference meter, performs or witnesses the test. |
| Residual risk | Two points on one day do not cover low-load behaviour. |

#### AF-46 · Accuracy evidence attaches to the meter's type-tested register; the design reads a protocol register and compares the display with it once

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Missing evidence |
| Source | L1-10 |
| Evidence | Doc 06 §3.9 T2 requires a "Type-test or type-approval document naming standard, edition and class" and the "difference of its own cumulative register". The value used is read over Modbus through a register map; "both shipped maps were checked only against third-party copies of manufacturer documents" (doc 13 §5.3). Bench acceptance items 1 and 2 check the map against the device and record register step and data type before installation. The display is compared with the protocol register once, at CP-6. The load test CP-5 is sized at 1,000 register steps and repeated at close, but the text lets the tester use the meter's test output, which would bypass the protocol register; it does not say which register it reads. Doc 06 §3.10 item 1 says only "An integer register is preferred to a floating-point one". Doc 13 §5.4 names IEC 62053 classes while doc 03a §8 accepts "An MID marking with class and certificate number ... as type-approval evidence"; no document maps one class system to the other. Clause-level error limits were not retrieved (working paper r5 §0). |
| Consequence | A type-test certificate covers the meter's legally relevant register and display. A communication register may be a scaled, truncated or floating-point copy with a different resolution or update interval; one simultaneous reading cannot show that the two track each other. "Class 1 meter" then describes an instrument, not the number QWATT recorded. |
| Recommended corrective action | Require in the device profile a manufacturer statement, or a bench result over at least 1,000 register steps, that the protocol register is the type-tested register at stated resolution. Refuse floating-point energy registers for a primary meter at T2 and above. Repeat the display-versus-protocol comparison at every visit (the same reading as AF-11). State which register the load test reads. Align doc 06 §3.9 with doc 03a on which class systems are accepted and how they map to the "class 1 or more accurate" target. |
| Required independent confirmation | The meter manufacturer (register statement); the calibration laboratory states which register or output it calibrated. |
| Residual risk | A firmware change can alter the protocol register's behaviour; DQ-021 records it and does not re-test. |

#### AF-47 · What the generation meter measures (gross or net of auxiliaries, AC or DC) has no confirmed meaning under any scheme, and the only identified home yields a quantity the design marks ineligible

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Operational or regulatory risk |
| Source | L1-11 |
| Evidence | Doc 06 TV06-01: "Does a recognised issuer accept a non-settlement, class-declared generation meter as independent evidence, and from which tier? Gross or net of auxiliary consumption? Is a DC-side quantity (`GEN_DC`) acceptable ...?" Doc 07 §3.7: at `GEN_AC` or `GEN_DC` the result "is labelled 'gross of auxiliary consumption'". Doc 08 §A.6 IC-14: `GEN_DC` is `INELIGIBLE` "while the scheme's position on DC-side measurement is unknown". Doc 13 §9: in configuration C-2 "the quantity is DC energy at the PV input". Doc 07 §8.3: with a `GEN_DC` basis "the difference would count conversion losses as consumption". Working paper r5 §3 (fetched; r5.verify row B10): M-RETS, "Inverter data, PVWatts estimates, or calculations are not accepted sources of data". SEC certification of a sub-meter is open (TV06-08). C-1 has no candidate site, so C-2 is the only configuration with an identified home. Already present: the Issuer question is scheduled at W0 to W8, before purchase orders (doc 13 §8.2; TV13-07), and the labels exist. Missing: no rule makes the choice of measurement point or the meter purchase wait for the Issuer's answer, and nothing bars C-2 from being run as the measurement pilot. |
| Consequence | The physical quantity the pilot produces may not be what any recognised scheme counts. In C-1 it is AC output before auxiliary and self-consumption; in C-2 it is DC energy before inverter and battery losses, which overstates delivered AC energy. |
| Recommended corrective action | Make the measurement-point choice and the meter purchase wait for the Issuer's written answer to the TV06-01 questions, or record the founders' decision to proceed without it. Do not run C-2 as the measurement pilot; if it is run, label it a hardware shake-down at T1 with no generation claim. |
| Required independent confirmation | The Issuer (measurement point, gross or net); SEC or an authorised installer (sub-meter certification). |
| Residual risk | The Issuer may accept only settlement or distributor metering, which closes the behind-the-meter route whatever QWATT builds. |

#### AF-48 · Deterministic rules reject and quarantine from day one on thresholds none of which was fitted to a meter

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Weak assumption |
| Source | L1-12 |
| Evidence | Doc 06a §2.7: "Deterministic rules act on provisional defaults from the first day." The defaults come from the legacy simulator specification (QWATT:protocol/gates.spec.json:52-62: agreement fraction 0.05, `rtc_max_drift_s` 60, witness ratio 0.5 to 1.6), a third-party summary, and "engineering assumptions without a source" (DQ-005). "the public dataset has one timestamp per row", so clock, register and skew rules cannot be fitted on it; "the 0.88 floor refused 1,942 intervals" there (DQ-015). Doc 13 §10.1 PR-07 expects provisional thresholds to "quarantine a large share of real data". Doc 13 §3.4 AD-04(b): withheld daytime slots average an excess away; doc 06a §9 does not list this limit. The 100 % detection target of AC-A1 tests self-consistency against the same parameters. Not upheld at challenge: the solar-position defect, because doc 06a §4.10 already says the function "is to be replaced, not accommodated" and doc 13 RG-12 requires a pinned algorithm before PG-R; only the choice of algorithm and ephemeris is open (TV06a-20). |
| Consequence | In the first 30 days of a physical pilot, decisions reflect borrowed numbers more than the site, and two people review every quarantine. |
| Recommended corrective action | For the first 30 days, run every rule whose threshold is not physical (ratio, clock, skew, spike, shape) in record-only mode, as the detectors already are; keep schema, signature, register monotonicity and nameplate capacity active. Add AD-04(b) to doc 06a §9 and bound it by limiting coarse intervals per day. Label `ENV-A` results as self-consistency, not detection capability. |
| Required independent confirmation | The reviewer signs the fitted parameter set at day 30. The sealed vector set (doc 13 §3.5 item 4) is written by someone other than the rule author. |
| Residual risk | Thirty days in one season at one site is a thin basis; thresholds will need re-fitting across the year. |

#### AF-49 · Distributor data are treated as a design input although access, form and timing are unknown

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Missing evidence |
| Source | L1-13 |
| Evidence | Doc 06 TV06-03 and doc 13 TV13-04 leave open whether "the customer or an authorised third party can obtain interval data from the bidirectional meter", the billing period ("one month or two"), reading dates, estimated readings and how the meter registers import and export. Working paper r5 lists the same question and says the full text "was not retrievable". Doc 13 §10.1 PR-06: "The distributor gives no data beyond the bill, or the site does not export: RC-3 coarse or absent; no T4". The planned home does not export (QWATT:piloto.html:310). RC-3 tolerance: "One day of generation at each end" (doc 06 §5.5), about 7 % of a monthly period. Already present: a bill issued on an estimated reading is stored and not used (doc 13 §5.8); the distributor meter's serial and registers are photographed at commissioning with the reviewer present (CP-6); export with bills showing injection is a "Should" (S-8). Missing: S-8 is not a Must; no prior bills are required before site selection; no written enquiry to the distributor is a gate; the reviewer does not read the distributor's meter at close. |
| Consequence | The only external measurement in the design may arrive as two numbers per month or two months, possibly estimated, with reading times unknown to the day, and not at all at a non-exporting site. Reconciliation against distributor data is at present an aspiration. |
| Recommended corrective action | Obtain twelve months of actual bills for the candidate site before selecting it, and make "bills based on actual readings, with reading dates" a Must. Ask the distributor in writing what a customer can obtain. Have the reviewer read the distributor meter's display at commissioning and at close, which gives one exact period independent of the billing cycle. |
| Required independent confirmation | The distributor (data access, register method); the reviewer (display readings). |
| Residual risk | A household meter without interval memory gives no hourly reference under any arrangement. |

#### AF-50 · `ENV-A` and `ENV-B` gates can be met by iteration and are self-assessed

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Weak assumption |
| Source | L5-08 |
| Evidence | Doc 13 §3.6 AC-A1 demands 100 % detection, and "A miss is resolved as a defect of the rule, the vector or the specification"; FC-A4 (§3.7) fails only a change "with no logged reason". The sealed external set is conditional ("if a reviewer is engaged"), has no pass rule and is not a PG-A or PG-R condition. AC-A6: "For gate PG-A the person may be the other founder". `ENV-B` labels are assigned by "the vector author" (§4.4). Gates PG-A, PG-B and PG-R are "signed by both founders, labelled internally reviewed". Today "the same code injects, predicts and judges" (doc 02 §6). Controls already in doc 13 §3.5: a generator that shares no code with the engine; fault manifests and expected hashes "committed and anchored before the engine runs", with any later change logged and "listed in the run report"; the label "vectors written inside QWATT" until an outside set exists. |
| Consequence | Rules and vectors can be adjusted against each other until the matrix is green; 100 % then measures agreement between two texts from one process. Most rules are tested nowhere else, since faults cannot be injected on the live point, and PG-A releases procurement. |
| Recommended corrective action | Build on the existing controls: make an outside sealed set a condition of PG-R at the latest, with a stated pass rule and every miss published; add to the run report a per-rule count of expected results changed after the first run; have the outside vector author review the AC-A4 limit report. |
| Required independent confirmation | The outside vector author confirms that it wrote from the published catalogue without the code and reports the first-run result itself. |
| Residual risk | Twenty outside vectors sample thirty-seven rules thinly. |

#### AF-51 · The auditor is modelled as a signer whose signature raises a lot's authorization level, and review labels attach to objects a sample did not touch

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Weak assumption |
| Source | L5-09 |
| Evidence | Doc 11 §3: the auditor's "signed reviews raise the authorization level to `externally reviewed` and set the review status", although the same sentence says the auditor "will change no object state". Doc 06 §5.11 lists `externally reviewed` as the top authorization level, and AS-6 names "`site_owner` and `independent_auditor` for higher levels". SOD-03: a review applies to "the objects, versions and period its signed scope names", while the pilot review recomputes "a sample of records" (doc 13 §5.7). `verified by accredited body` needs the body's own signature ("The operator cannot set it"), but two operator persons decide whether the accreditation record and its scope "cover the subject reviewed" (doc 11 §6.1, SOD-03), and "No scope covering renewable-electricity generation evidence was identified" (doc 11 §6.3; TV11-08). |
| Consequence | A verification body does not authorise its client's records; a signature that raises a record's computed level makes the reviewer part of the decision it reviews. A period-wide scope labels every lot though a sample was tested. The highest label depends on the operator's reading of a scope that may not exist. See also AF-24. |
| Recommended corrective action | Separate the axes: authorization level ends at `multi-party`; a review is a separate opinion object with scope, sample, criteria and conclusion, shown beside lots and never altering them. Show "reviewed on a sample of n of N" on lot labels. Drop `verified by accredited body` from Version 2 until a body and a scope exist; then the body's own statement sets it. |
| Required independent confirmation | A candidate verification body, or INN, on whether it would sign inside a client system at all (with TV11-08). |
| Residual risk | Readers may still read any "reviewed" label as verification. |

#### AF-52 · Sample sizes, duration and fitting leave most pilot numbers weak or self-referential

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Missing evidence |
| Source | L5-10 |
| Evidence | One site, one meter, a floor of about 15 weeks (doc 13 §5.6). Tolerances are "fitted on the first 30 days" of the same site "at a stated quantile plus a margin" (§4.4), and AC-C5 and AC-C8 are then judged "After fitting". AC-C3 draws 200 intervals at random from all slots; about half of the roughly 30,240 five-minute slots in 15 weeks are night slots with zero energy at a PV-only point (auditors' arithmetic). The reviewer may "add intervals of its own choice", but no weighting to released or corrected intervals is required, although doc 11 COI-07 promises "audit samples weighted to released items". Two billing periods; RC-3 is a one-sided bound. "The values were set without data from any physical meter" (§5.11). The reference-meter weakness is recorded once, in AF-45. |
| Consequence | The 1.5 % bound quoted for AC-C3 applies to slots, not to energy or to risky items. Agreement with the second source is partly built in by fitting. Readers could take 95 % and 1 % as performance results. |
| Recommended corrective action | Stratify AC-C3: all released, corrected and held intervals plus a random daylight sample sized by the reviewer, reported by energy share. Report AC-C5 and AC-C8 separately for the fitting window and later weeks and state the quantile. State n = 1 for sites, meters and seasons in doc 13 §9. |
| Required independent confirmation | The reviewer sets the sample design. |
| Residual risk | One season and one device support no general statement. |

#### AF-53 · The third key: one founder and that founder's nominee meet the ledger thresholds, and the 2/2/3 scheme protects one account, not the anchoring function

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Unresolved trust assumption; weak assumption |
| Source | L4-07, L5-11 |
| Evidence | "one founder and the third signer also meet the 2-of-3 thresholds, and the reconciliation only labels the pair afterwards" (doc 11 §1.1). This concerns the ledger accounts; lot approvals need two operator persons' personal keys, and with a founder absent "Nothing is approved" (doc 13 DR-08). The holder's independence rests on one founder's e-mail (QWATT:docs/ARCHITECTURE-FREEZE-v3.md:589-591); the name "is not recorded" (:535-536) and a test keeps the signer "unnamed" (QWATT:ops/keys-policy.test.js:197); candidates came from the Stellar community (QWATT:docs/PHASE-0-BUILD-PLAN.md:47). The signer's brief asks it to co-sign "a governance action when a founder cannot be reached" (QWATT:docs/THIRD-SIGNER.md:62) and says one key serves both accounts (:20), while the accounts carry different third keys (doc 11 §1.3; TV11-01). The third anchoring key signed "no anchor of a counted run" (doc 09 §1). Doc 09 §7.3: "A lost key freezes the signer set for good ... a holder who will not sign cannot be removed"; "Two key holders can always move anchoring to a new account, so the high threshold protects one account, not the anchoring function"; accepting a succession without the external signer "is the auditor's judgement". The key exposed on 7 December 2026 "is still a signer of the first anchoring account" (doc 10 §1.2), compromise time unknown (TV11-21). The stand-in rule after a refusal is procedural: "nothing on the ledger enforces that" (doc 05 §11.3; TV05-15). Already proposed: the stand-in acts "after running the published verifier" and is labelled (SOD-06), and stand-in anchors are reported as findings. |
| Consequence | The key presented as the outside element is, in use, a continuity key that removes the second founder's check on the ledger when that founder is absent. The verifier must carry signer-set history, succession rules and a judgement branch to preserve a nominal veto. Old accounts stay writable for ever by any two keys, exposed ones included. Each lost device is a new trust root to be announced out of band. |
| Recommended corrective action | Decide the key's purpose and the threshold form, rather than defer. Custody only: remove the stand-in so that checkpoints wait when a founder is away, and keep the key for signer changes. Outside check: the holder is nominated by neither founder alone, verifies by its own run before signing, and its refusals are published. For the threshold, either (a) take authorisation out of the ledger evidence, so that checkpoints are authorised by envelopes of two operator persons in the registry log and the verifier checks ledger inclusion, not signer identity; or (b) set the high threshold to 2, state plainly that the founders control the account, remove exposed keys in place and report every signer change. Write the TV05-15 rule into doc 09. Use a new, never-exposed account for `ENV-C`. Record which founder proposed the holder, every relationship, and whether one person holds both third keys. |
| Required independent confirmation | The holder's own signed declaration of relationships and of what it will and will not sign, published with consent. |
| Residual risk | Under either form the founders control anchoring; only an outside holder of roots (AF-22) gives a check. |

#### AF-54 · What a verification body would ask for is absent: responsible party, criteria, assurance level, materiality, uncertainty, management controls

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Missing evidence |
| Source | L5-12 |
| Evidence | No legal person holds `platform_operator` (TV11-03). "Level of assurance" occurs once in the set (doc 03a §4, from memory: "a measurement evidence tier is not a level of assurance"); materiality appears nowhere in the assurance sense. QWATT "will compute no combined uncertainty" (doc 07 §3.0; doc 06 §3.6 to the same effect: "a combined uncertainty is for a laboratory or auditor to state"). The reviewer signs no "assurance statement under a standard" (doc 13 §5.7). The criteria are QWATT's own method, with thresholds fitted inside the period. No accreditation scope was identified (TV11-08); impartiality requirements were not read (TV11-09). Today: `main` is unprotected, 6 of 26 pull requests were reviewed, approvals are not signatures (doc 11 §1.2, §1.5). Doc 10 §1.1 puts "legal liability for a wrong statement" out of scope. Searches of the set for internal audit, management review and insurance return nothing. |
| Consequence | External assurance cannot start: no party to make the assertion, no fixed criteria, no assurance level or materiality, no uncertainty to test against, no record of controls operating over a period. The roadmap's assurance phase would buy an opinion that says little. |
| Recommended corrective action | Before any assurance engagement: constitute the legal person; write a one-page assertion template (subject, period, quantity, criteria version, tier); freeze criteria before the period; have the laboratory or reviewer state an uncertainty for the reported quantity; ask a candidate body what engagement type it would offer (agreed-upon procedures is the realistic first step); run the proposed change controls for three months and keep the records. |
| Required independent confirmation | A verification body or INN on scope and engagement type; counsel on the legal person and liability. |
| Residual risk | No scope may exist in Chile for this subject; then `externally reviewed (non-accredited)` is the ceiling. |

#### AF-55 · Nothing covers a founder who is absent for long, leaves, or disagrees

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Failure scenario |
| Source | L5-13 |
| Evidence | Doc 11 §6.1 SOD-10: "the item waits"; one-person suspensions need "a co-signature within 72 hours", with no rule if none comes. Doc 13 PR-08: "Accept the delay"; DR-08 rehearses 72 hours only. Personal key revocation is "By the holder, or by two operator persons"; role grants, revocations and lifting a stop rule need both founders, and there are two operator persons in total. "one lost key freezes the signer set" (QWATT:docs/RUNBOOK.md:202). The GitHub organisation holding code, evidence, CI and alerts is "Owned by Jay Kim" (doc 11 §1.1; QWATT:docs/RUNBOOK.md:114); the verifier host is his own computer; a second owner is only proposed (KC-11). No legal person holds accounts, the site agreement or consents. Searches of docs 04 to 13 for incapacity, departure, wind-down, tie-break, equipment removal and data return on termination return nothing; the site agreement appears in doc 13 only as a schedule line. |
| Consequence | A founder who is incapacitated, departs or objects cannot be replaced or overruled, and a disagreement has no tie-break. A site owner could be left with a sealed device, stored household data and nobody able to sign a correction, revocation or deletion. Evidence under one personal account can be withheld or lost. |
| Recommended corrective action | A continuity note signed by both founders before PG-R: who may act alone after a stated period, for exposure-reducing acts only; a second organisation owner and offline recovery codes now; a named outside person who can confirm incapacity and release a sealed recovery procedure; site-agreement clauses on equipment removal, data return and deletion on termination, before a real owner signs; a stated tie-break for methodology disputes (default: the stricter reading). |
| Required independent confirmation | Counsel for the agreement clauses; the named outside person's written acceptance. |
| Residual risk | A two-person organisation cannot provide continuity of review; it can only fail safely. |

#### AF-56 · The funding programme is missing from the conflict register

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Conflict of interest |
| Source | L5-14 |
| Evidence | The work runs as Instawards Chile sprints under a statement of work with "Evidence of Completion" (QWATT:docs/DELIVERABLE-3-EVIDENCE.md:6); the project writes its own deliverable evidence and "The reviewer marks the checklist" (QWATT:docs/DELIVERABLE-2-EVIDENCE.md:52). The statements of work are in neither repository (TV02-09). Third-signer candidates came from the same community (QWATT:docs/PHASE-0-BUILD-PLAN.md:47). Doc 11 §8 lists COI-01 to COI-09; none concerns the funder, though "grants or awards" is a declaration class. No document states the funding relationship beside the ledger choice. |
| Consequence | Deliverable-based funding rewards "met" rows that the founders and the assistant write about themselves. The study's answer on whether Stellar is necessary is given by a project funded through what appears to be a Stellar-ecosystem programme (inference; the terms were not available). Outside readers are not told. |
| Recommended corrective action | Add a conflict row for funders and awards: programme, amount band, deliverable conditions, who assesses them, any tie to the ledger choice or the third signer. Supply the statements of work to the study. State the relationship wherever the ledger choice is argued. |
| Required independent confirmation | None. |
| Residual risk | The incentive remains; disclosure only makes it visible. |

#### AF-57 · The study's own fact-check corrected more claims than it confirmed by reading, and that result is carried to no conclusion

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Weak assumption |
| Source | L7-02 |
| Evidence | Doc 03 §1.3: 58 CONFIRMED, 41 CORRECTED, 83 UNVERIFIABLE of 182; "R5 used a looser rule: 22 of its 27 confirmations are such reproductions"; "The total of 58 overstates what was read". So 36 claims were confirmed by an opened source and 41 were corrected. For the Part A streams (R1, R2, R6, R8): 12 confirmed, 19 corrected, 49 unverifiable of 80. Qualifications: the checked claims were selected "for decision relevance and for risk of being wrong", so no rate can be generalised; "A correction that rests on a search summary must itself be read at the source", so the 41 is not a count of established errors; the roughly 480 snippet-level sources never checked is an estimate from the 531. Six factual cross-stream disagreements are listed in doc 03 §1.3 as unresolved (a seventh row is a difference of method). The documents publish the per-stream counts and bar external reliance on unread facts (doc 03 §1.5). No document states the derived figures, an explicit working assumption or a sensitivity of conclusions to it. |
| Consequence | The reader gets no estimate of how often an unchecked snippet-level fact is wrong, and such facts are treated as usable with a TO VERIFY tag. The study's prohibitions survive if every snippet fact is wrong; most of its permissions and plans do not (section 6.2). |
| Recommended corrective action | State in doc 03 §1.3 and doc 19 §4 the numbers that matter (36 confirmed by reading, 41 corrected, per stream) and that an unchecked snippet-level fact is to be assumed unreliable until read. Add to doc 04 a table of each conclusion, what it rests on and whether it survives if snippet facts are wrong. Resolve the six disagreements in the reading sprint of AF-06. |
| Required independent confirmation | None for the restatement. The re-check after the reading sprint should be done by a person who did not write the research. |
| Residual risk | The checked sample was not random; only reading the sources closes the question. |

#### AF-58 · Specifications are more precise than their evidence, and parameters carry no uniform status

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Weak assumption |
| Source | L7-07 |
| Evidence | Doc 12 §6: "No form was read", yet fields, form mappings and timers are specified. Doc 08 §A.6: the T3 floor "follows the reported I-REC(E) position ... (snippet-level, TO VERIFY)"; doc 08 §B.4 X-21 sets a 30-day limit; a 12-month validity has no external basis (TV08-17). Doc 06 §5.5 RC-1: f = 0.05, d = 2.0 W, provisional. Doc 06a §1 and §11 point 12: figures "computed with scratch scripts that are not preserved". Doc 13: the live-environment acceptance numbers are proposals with no physical data (TV13-20). QWATT:datasets/README.md:33-45: an untuned threshold refused 1,992 of 8,640 intervals in the one run on a real instrument. The documents mark much of this: each rule card states the basis of each threshold, statements carry `threshold_status`, doc 12 §6 says every row is TO VERIFY and that the mapping "must not enable a `file` adapter", and doc 06a already asks for a committed script before any figure is relied on. |
| Consequence | Numbers written into a specification get implemented. A reader cannot tell a sourced value from a placeholder without reading the note beside it, and the scratch computations cannot be reproduced today. |
| Recommended corrective action | Give every numeric parameter in docs 06, 06a, 08, 12 and 13 one machine-readable status: sourced (with citation), engineering default, or placeholder. Commit the scratch scripts or delete the figures. Mark doc 12 §6 as a template to be filled from the real forms. |
| Required independent confirmation | A technical verifier for thresholds once site data exist; the Issuer for the forms. |
| Residual risk | Defaults will still be wrong for the first site; recording without deciding until fitted limits the harm (AF-48). |

#### AF-59 · Decisions and controlling documents are cited but not present

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Missing evidence |
| Source | L7-08 |
| Evidence | Identifiers ADR-001 to ADR-024 occur 241 times in docs 02 to 13 (lead auditor's count). Doc 05a §15 gives a one-row record for fourteen of them (ADR-002 to 005, 007 to 013, 020, 022, 023), and doc 04 §6 states ADR-001 as `Proposed`; doc 05a says "Doc 18 holds the full records", and doc 18 does not exist. Nine decisions (ADR-006, 014 to 019, 021, 024) have no record beyond inline mentions, and none has a date or signature. ADR-024 is used as authority in doc 02 §8 and §13 with no record. Doc 04's header says "Audited in doc 14; where doc 15 differs, doc 15 prevails"; doc 07 §10.3 and doc 19 §2.3 point to doc 17. The identifier check skips nine series because docs 14 to 18 were absent. The set holds 312 distinct TO VERIFY identifiers in the TV, VA and VB series (lead auditor's count over docs 02 to 13, letter-suffixed sub-items counted with their parent; 380 if each suffix is counted) and no consolidated register. |
| Consequence | A reader cannot find what was decided, by whom, or at what status. Open questions cannot be tracked to closure. |
| Recommended corrective action | Publish doc 18 with each decision's text, status (all `Proposed` until both founders sign) and date, and doc 17 with the open items, before Version 1 is called complete. Until then add one sentence to each header: ADR numbers refer to decisions not yet adopted; treat them as proposals. |
| Required independent confirmation | None. |
| Residual risk | Low. |

#### AF-60 · Contradictions between documents are recorded and left unresolved

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Failure scenario |
| Source | L7-10 |
| Evidence | (a) Doc 05a §15: "an hourly checkpoint is anchored", against doc 09 §5.6 and TV10-03 (proposed, not adopted). (b) Passed rule decisions: one set root (doc 05a §4.4; TV05a-15) against one record per rule (doc 06a §2.5). (c) Scope of the personal signature: doc 05 TB-04 against doc 05a §5.1 (TV05a-19). (d) Carbon item PD-09 in the first environments (doc 13 §2; TV13-25) against the carbon engine in Phase 4 (doc 07 §10.2). (e) The owner of the consumption record set is undefined (TV06-18). (f) The entity overview of doc 05 §9 was not compared field by field with doc 05a §4 (TV05a-23). (g) Doc 05a §3.1 says "four canonicalisers and two Merkle rules", and doc 05 §13.1 has "One canonicaliser instead of four", without the note by which doc 09 §2.3 EL-03 reconciles its own count of seven, while doc 09 describes three tree rules. Each of (a) to (f) has a TO VERIFY number and most are assigned to doc 15; none is closed. |
| Consequence | Two people implementing from different documents build different systems. Items (b) and (c) change what is signed and what a verifier can recompute. |
| Recommended corrective action | One reconciliation pass with a named owning document per topic: doc 09 for what is anchored and signed, doc 05a for schema, doc 06a for rule records. Close (a) to (g) or mark the losing text as superseded. |
| Required independent confirmation | None. |
| Residual risk | New contradictions will appear as later documents are written; the cross-reference tools check links, not meaning. |

#### AF-61 · The document set is too large for two people to keep true

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Operational or regulatory risk |
| Source | L6-15 |
| Evidence | 313,593 words in 16 files (`wc -w`, lead auditor), with more documents due. Doc 05a has 30,764 words, doc 05 has 23,154 and doc 13 has 21,970; the authors' working notes, which are not part of the document set, record guidance targets of roughly a third of those sizes. 312 distinct open TO VERIFY identifiers by the counting rule of AF-59; about 95 identifier series; doc 05 §1.2 notes that "Two more series collide across documents". Doc 05a §8.1 "restates doc 11 §3 per endpoint group", and doc 05a §4 restates records of docs 06, 08 and 12. The checking scripts exist (tools/README.md) but "nothing in the repository's test suite runs them"; run by the auditors they pass (1,314 cross-references, 0 unresolved). |
| Consequence | One design change must be carried through as many as thirteen documents by the same two people who write the code. Once code exists there are three copies of every table: the owning document, its restatement and the implementation. They will diverge, and a reviewer cannot use a 300,000-word moving text as criteria. |
| Recommended corrective action | Freeze the Version 1 set under a tag as a dated study. Version 2 is one architecture document, one data and validation specification, one pilot plan and one open-questions register, 25,000 to 30,000 words in all. Normative tables (states, rules, the permission matrix, schemas) live as machine-readable files in the repository, and the document tables are generated from them. The cross-reference and identifier checks run in CI. |
| Required independent confirmation | None. |
| Residual risk | Shorter documents lose caveats. Version 1 will still be quoted. This report adds to the total. |

#### AF-62 · The offline "single history" proof rests on a sequence-number rule that is unsupported in the form stated

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Unsupported claim |
| Source | L4-06 |
| Evidence | Doc 09 §5.16: "each transaction's sequence number is one more than the one before (from memory ... TV09-23) ... a second chain of checkpoints anchored on the same account cannot be hidden without one". The Stellar documentation the study fetched [R7:D15] says "Each operation can specify its own source account ... The transaction's source account always provides the sequence number", and a sequence bump is a low-threshold operation. So a `manage_data` on the anchoring account inside another account's transaction consumes none of its sequence numbers, and a bump breaks the "one more" rule. The checkpoint format is specified ("One classic transaction from the anchoring account: one `manage_data` operation named `qwatt.cp.v1` ... no payment and no second entry", doc 09 §5.6, and the co-signing check rebuilds the transaction). The gaps: no rule on an operation-level source; doc 09 §9.5 step 8 does not say what the offline verifier does with a transaction of the account that is not a checkpoint, with a bump, or with an operation sourced from the account inside another account's transaction; §5.16 defines completeness over "every transaction of the anchoring account", which misses writes carried by other accounts' transactions. QWATT:relay/accrual.js:112 already refuses a write whose source is not the anchor account; the proposed verifier states no such rule. QWATT:anchor/thresholds.js:11-14 notes that a sequence bump to the maximum leaves the account unable to send; under 2/2/3 any two keys can do it, and doc 10 T-25 and T-28 do not list this. The protocol points were not exercised on a network in this review. |
| Consequence | Sequence continuity is not a completeness proof for writes to the account's data entry. With the scope above, the §5.16 sentence is unsupported, not shown false: whether a hidden second chain could verify depends on rules the specification lacks. Any two key holders can permanently disable the trust-root account. |
| Recommended corrective action | Specify: an anchor is valid only if the transaction's source is the anchoring account, with exactly one operation, no operation-level source, the checkpoint shape, and success; any other transaction or operation touching the account in the relied-on range is a recorded signer change or succession, or the verdict is FAILED. State that the offline check proves completeness of checkpoint anchors only. Add the two-key bump and drain cases to T-25 and T-28. Close TV09-23 by a trial on throwaway testnet accounts. |
| Required independent confirmation | None beyond the design review of doc 10 §8.4; anyone can confirm the protocol rules on testnet. |
| Residual risk | Two colluding key holders can still anchor a fork openly; detection needs a party that looks (AF-22). |

#### AF-63 · Compromise-time reasoning rests on a self-declared time, and for online keys the default makes up to a year of records suspect

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Failure scenario |
| Source | L4-08 |
| Evidence | Doc 09 §7.2: `compromised_since` "is the holder's account of events, not a measured time"; "If it cannot be bounded it is the enrolment time, and every signature of the key is suspect". Rotation is 12 months for gateway, service, personal and anchoring keys (doc 11 §7: KC-01, KC-02, KC-03, KC-06). The service key signs every log entry, receipt, statement and manifest (doc 09 §7.1); recovery is "suspect entries reviewed and signed again" (§5.13). The pilot gateway key "is a file" (doc 10 §9.1, RR-07). The one real incident still has no compromise time (TV11-21). Doc 13 DR-06 sets the time to "the announced start of the drill". Doc 10 T-27: "Set too late, forged objects stay valid". Anchored inclusion limits the suspect set to objects first anchored after the declared time, but that time is self-declared. |
| Consequence | A host intrusion found late puts every service-signed entry since enrolment in doubt; review and re-signing then cover the whole log. In practice the same two people who benefit from the records choose a convenient time, which nobody can check. |
| Recommended corrective action | Rotate online keys often (service key monthly or shorter; gateway key at each visit and at least quarterly), each rotation anchored. Define that an entry carrying valid personal or gateway envelopes does not depend on a suspect service signature. Cite off-host evidence for the chosen time in the revocation event. Add a drill with an unknown compromise time. Fix and publish the 7 December 2026 time conservatively. |
| Required independent confirmation | For any revocation in `ENV-C`, the external reviewer sees the evidence for the declared time before held objects are re-signed. |
| Residual risk | A quiet thief forges inside one rotation period. A site owner misusing the site's own gateway key is not a compromise at all. |

#### AF-64 · The second operator service's six checks are structural; documents lean on them as if they were a review of content

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Unsupported claim |
| Source | L4-09 |
| Evidence | Doc 09 §5.6 checks 1 to 6 cover chain extension, signatures, hashes, sequence, key events and transaction rebuild. None re-runs a rule, recomputes energy, or tests that the envelopes an event type requires are present and from different persons. Today's co-signer re-derives "hash, root, chain, arithmetic, time, every gate" (QWATT:anchor/verifier.js:41-43, :228), so the proposal narrows today's check, as doc 05 §13.1 states. Yet doc 05a §11.5: after a server-host compromise "the six checks of the second operator service are the control that remains"; doc 10 T-28 lists them as a preventive control. The retention duty doc 05a adds to that service is unconfirmed (TV05a-12). No outside party is yet known to run the offline verifier on packages (TV09-19). |
| Consequence | A compromised application host holding the service and proposer keys can append well-formed but unauthorised entries (for example a lot approval citing too few envelopes), and the second service will co-sign. Detection waits for someone to run the offline verifier on a package. |
| Recommended corrective action | Add a policy check per event type (required purposes, distinct holders, key scope, environment) and recomputation where intervals are readable; or describe the second signature everywhere as structural consistency only and remove it from the controls against host compromise. Run the full offline verifier automatically on every anchored checkpoint from a third location. Settle TV05a-12 in doc 09. |
| Required independent confirmation | The design reviewer of doc 10 §8.4. |
| Residual risk | Both services run the same code from one authoring process (doc 11 §8, COI-06); a shared defect passes both. |

#### AF-65 · The gateway is rightly held at T1, but nothing checks what a deployed gateway runs, and a hardware key is credited with more than it gives

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Weak assumption |
| Source | L4-10 |
| Evidence | Doc 06 §3.10: the gateway "Signs what it read; where its key is a file on the device, anyone with access to the device can copy it". Doc 10 T-06 compares the image with the published build only "before deployment". Doc 05a §11.6: updates are "a release manifest signed by two operator persons", and "The installed version is reported in every segment and recorded as a device event"; that report is the gateway's own, nothing checks it against the release list in the verifier or on site after commissioning, and no rule prevents a return to an older signed image. A search of docs 05a, 06, 09, 10 and 13 finds no secure or measured boot, attestation or rollback protection. Doc 10 T-07: "With a hardware-held key, Medium" beside "Against the site owner, who holds the device: none in software"; RR-07: "a hardware-held key before any tier relies on the gateway signature"; doc 06 §4.4 makes the signature a condition "from T2". Doc 06 §4.3: "A late segment is accepted whatever its age if the chain verifies". Hardware is unknown (TV05a-10, TV09-22, TV10-07). |
| Consequence | The main adversary holds the device; a secure element stops key copying, not the signing of chosen values. Wording that lets a tier rely on the signature invites reading it as measurement evidence. The founders can push any code to every gateway, and old signed images can be replayed. Unlimited-age back-fill lets a key holder choose history after the fact. |
| Recommended corrective action | State that the gateway signature authenticates a channel from an owner-controlled computer and raises no tier at any custody class. The verifier checks the image hash in each segment against the release list; the updater applies a monotonic version rule; the installer or reviewer re-hashes the image at each visit. Every gateway release is a registry-log event visible to the site owner first. Set a maximum back-fill age for hourly quantities. Choose hardware before promising a tier ceiling. |
| Required independent confirmation | The twin-device teardown of the penetration test (doc 10 §8.4); the installer or reviewer for the on-site image check. |
| Residual risk | Physically plausible fabrication by the device holder remains; only an independent path or settlement data bounds it. |

#### AF-66 · The cryptographic profile cites three RFCs that were never opened and leaves verification and identifier rules open enough for two verifiers to disagree

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Missing evidence |
| Source | L4-11 |
| Evidence | Doc 09 §1: RFC 8785, 6962 and 8032 "were not retrieved ... Every statement about their content is from memory" (TV09-01, TV09-02). §5.4: libraries "are reported to differ on malformed keys and signatures (from memory, TO VERIFY)"; the profile says it rejects such cases and that conformance vectors "will include" them, but "malformed" is not defined (canonical S, small-order keys, batch against single verification) and the vectors for the new profiles do not exist. §5.2: "Raw content IDs are not domain-separated", and rule C-10 gives raw IDs and object hashes the same `sha256:` prefix. C-6 requires NFC with no Unicode version. EL-03: "seven hand-written definitions ... under three rule sets"; three Merkle rules coexist (hex-text concatenation at QWATT:protocol/evidence.js:77; tagged bytes at QWATT:protocol/statements.js:14; the proposed rule), and "A verifier keeps every published version" (§5.15). Conformance vectors exist for the existing statement format only. |
| Consequence | A signature one implementation accepts and another rejects lets a signer repudiate and splits verdicts between the toolkit and a second implementation. A shared prefix pushes a security property onto every schema author. A verifier carrying three canonicalisers and three tree rules for ever is harder to review than simulated legacy records justify. Hashes cannot be changed after objects are written. |
| Recommended corrective action | Read and register the three RFCs and adopt their test vectors before any object of the new profiles is hashed, or drop the conformance claims and make the profiles self-contained. Fix one Ed25519 acceptance rule with vectors on which libraries differ. Give raw content IDs their own prefix. Pin the Unicode version or restrict the string repertoire. Freeze legacy verification as a separate archived tool outside the Version 1 toolkit. |
| Required independent confirmation | The second implementer reproduces every vector from the written profile alone; until then the design reviewer. |
| Residual risk | Implementation defects; one authoring process for code and tests. |

#### AF-67 · Privacy: a one-site pilot labelled founder-owned is identifiable, salts sit under the same lock as the data they protect, and public identifiers leak more than the threat record lists

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Operational or regulatory risk |
| Source | L4-13 |
| Evidence | Doc 11 §6.2: a founder's site is shown as "Site owned by an operator founder"; doc 11 §1.1 names both founders. Doc 09 §5.2: the salt is stored "under the same object lock as the raw evidence"; deleting object and salt as an erasure answer is open (doc 09 §9.4, TV09-18; doc 05 TV05-14). Doc 09 §5.4: the public key record holds `stellar_address`, `holder_ref`, `org_id`, roles and scope; doc 11 KC-04 allows the "Holder's device or wallet". Doc 09 §5.6: the heads list "shows the number of sites and each site's event count". Public identifiers are ULIDs, which carry a time. Today "raw samples and evidence feeds are kept in public repositories" (doc 10 T-33). Doc 10 T-33 already supports "entry bodies public only with the site owner's consent, and body hashes otherwise" (TV09-24) and lists site counts, event counts and activity times as residual. Not in T-33: identification through the founder-ownership label at a one-site pilot; wallet linkage; ULID times; a confidential package as a transferable proof of household data. |
| Consequence | With one pilot home, a public label tying it to one of two named people and a public activity stream, the household is identifiable. A wallet address in the registry links the site to that wallet's history. The only erasure mechanism offered is blocked by the integrity control on the same objects. |
| Recommended corrective action | Treat the pilot site as identified: informed consent to exactly what is shown; close TV09-24 as body hashes only by default for household sites. Fresh single-purpose declaration keys; `stellar_address` null unless needed. Keep salts outside object lock or under a shorter lock, and obtain counsel's answer to TV09-18 before the first real reading is committed. Batch household log entries to at most one public head move a day, or state the leak in the consent text. Add wallet linkage, ULID times and transferable disclosure to T-33. |
| Required independent confirmation | Chilean data-protection counsel (TV09-18, TV11-12); the site owner's written consent. |
| Residual risk | Publication cannot be undone. Lot-level energy per period stays public for any consenting site. |

#### AF-68 · The security test plan is self-administered, its one external gate can be waived by the founders, and three tests pass by construction

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Missing evidence |
| Source | L4-14 |
| Evidence | Doc 10 (introduction): "a design review by the study's authors, not a security assessment"; §8.4: "Nothing of this kind has been done"; performer and cost are open (TV10-06). Doc 13 §6 RG-14: a high finding "keeps PG-R closed until it is fixed or both founders accept it in a signed record". Doc 10 §8.4 schedules a paper design review "Before the Phase 1 design is frozen"; no gate in doc 13 enforces it. Tests that pass by construction: T-29 tries deletion "as administrator" while root or owner bypass of the lock is open (TV10-01); T-35 and AT-11 test file reads (AF-25); DR-06 uses a known compromise time (AF-63). T-16 and AT-03 expect database row edits to yield FAILED, but the offline verifier reads packages and logs, and no scheduled re-derivation of relational state from the log exists outside the restore procedure of doc 05a §12.5. A missing control, listed separately: T-24's "two ledger readers operated by different parties" have no candidate on testnet, where the validator operator is SDF [R7:D2] and the existing reader is one Horizon instance (QWATT:anchor/chain.js:21-31); RG-05 asks only for "a second ledger reader". |
| Consequence | The pilot can open with every security control tested only by its authors, on tests some of which cannot fail. A high finding from the only outside test can be signed away by the two people it concerns. |
| Recommended corrective action | Enforce the paper design review of doc 09 §5 and §7 and doc 10 as a gate. Allow acceptance of a high penetration-test finding only with the tester's written view attached and published. Rewrite the three tests so that the test attacker has the access the threat assumes. Add a scheduled replay of the log against relational state as a control. |
| Required independent confirmation | An external security reviewer with no authorship in the code, for the design review and the penetration test. |
| Residual risk | A single review is a snapshot. No dependency audit is planned (doc 10 T-09, RR-16). |

#### AF-69 · The stated reason for keeping Stellar overstates reuse, and the hourly two-host anchoring target adds an availability duty the pilot does not need

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Unnecessary complexity |
| Source | L4-15, L6-12 |
| Evidence | Doc 09 §3.3 says plainly that the ledger is "beneficial, not necessary" and that a signed database with an RFC 3161 time-stamp and a witnessed log would give time and single history through other parties. Its reasons to keep Stellar: "the anchoring account, the rebuild-and-compare code and the reconciliation exist and are tested" and "The saving is small, because the anchoring code exists". The log, checkpoint, key registry and revocation would be needed under either option. The work specific to keeping Stellar is new: the checkpoint format, signer-set history, rotation and succession of the anchoring account, offline anchor evidence, the second operator host with its six checks, and reset handling (doc 09 §10, all `Proposed`). The existing code anchors one batch of one site with per-site energy on-chain (QWATT:anchor/tx.js:98-99), a format the design abandons; doc 05 §13.1 marks the anchoring transaction, proposer and verifier service "Changed". Cadence: doc 09 §5.6 proposes one hour "with one day as ceiling", not adopted by the founders (TV10-03); doc 05a §12.1 sets "Resume within 2 hours; hard ceiling one day", and the 27 December outage broke exactly a 2-hour rule (doc 02 §6); the pilot criterion AC-C14 already reads "none unanchored for longer than 24 hours outside DR-08". Stand-in anchoring after a refusal is unsettled between doc 05 §11.3 and doc 09 §5.6 (TV05-15). The reset risk is handled on paper by RG-13 and PR-10 (AF-21). |
| Consequence | The architecture comparison understates the work on the ledger side, and so the relative merit of the simpler option the brief asks to prefer. An hourly anchor needing two hosts run by two people is an availability duty with no benefit to the pilot's question, since an operator who could rewrite an hour of unanchored data could also fabricate it at the gateway. |
| Recommended corrective action | Restate doc 09 §3.3 with an inventory of what is reused and what is new, and set beside it "signed log plus one independent time-stamp plus an outside holder of heads" with its own work estimate; let the founders choose. If Stellar is kept for the pilot: one hash-chained log per site; one checkpoint a day; the existing account, with the second service checking that the chain extends and that envelopes verify; the reset-independent second anchor of AF-21; no voiding, no stand-in procedure and no registry log until an external signer is named and a second site exists. Shed signer machinery as in AF-53 form (a). |
| Required independent confirmation | The external reviewer states whether a daily anchor is enough for the review it will sign. |
| Residual risk | The rewrite window grows from an hour to a day; gateway-signed spool segments and receipts limit what can be changed inside it without trace. Either choice leaves the trust-root and custody questions of AF-22. |

#### AF-70 · QWATT has no consumption data, no approved object for it, and at the pilot at most a hand-keyed monthly bill

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Missing evidence |
| Source | L3-06 |
| Evidence | QWATT:protocol/interval.schema.json:48 (the meter class is `dc` or `ac` only); QWATT:batch/datasets/pvdaq.js:25 (negative readings "are written as 0 W: they are consumption, never generation"). Doc 07 §8.2: doc 06 "defines no approved object for consumption ... name, life cycle and owner are to be settled in doc 15". Doc 13 §5.8: "The consumer is the site itself"; billed import is entered as manual readings at T1; "the plan commits to one calculation only"; doc 13 §5.2: "no meter on the loads". Doc 07 §10.2: "Consumption data ingestion: Requires external integration". Doc 07 §1.1 already states that neither repository contains consumption data or a matching engine. |
| Consequence | Six of the eight formulas need a consumption series; none exists, and none will exist at the pilot unless the distributor releases interval data. Every hourly matching result before then is synthetic, and the consumption side has no evidence chain because the authoritative meter is the distributor's. |
| Recommended corrective action | State in doc 07 §1.1 that Layer 10 is not exercised on `ENV-C` data. Obtain one real interval consumption series with consent before designing the ledger further, and write the consumption object for that case only. Define the evidence tier of uploaded distributor data explicitly rather than reusing the generation tiers. |
| Required independent confirmation | The distributor (or the Coordinador for a free customer): whether and in what form interval import and export data can be released to the customer or an authorised third party (TV13-04, TV13-13). |
| Residual risk | Consumption data will remain third-party data that QWATT cannot verify at source. |

#### AF-71 · Once several official Chilean factor series are read, nothing says which one a location-based run must use, and the unit label stays CO2e whatever the gases

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Carbon accounting weakness |
| Source | L3-07 |
| Evidence | Doc 07 §4.7: 2023 "0.2421; also 0.2384"; 2024 "0.2021; 0.213; 0.2017"; 2025 "about 0.247; 0.2232"; "None is verified." Doc 07 §4.1: three official publishers; the Coordinador's value "Differs from the Ministry's values". §3.1 sums "over grids g and factor periods p" with resolution "a year, or a month where published" and no rule for which prevails. §4.7: "The GWP set used to combine the three gases was not seen"; §3.0 fixes every factor as µgCO2e/Wh while §4.4 and §4.9 list CO2-only sources. Doc 07 §4.1 has monthly factors "the next month" (TO VERIFY) while doc 13 §5.8 states as fact that they "will not exist during the pilot". §4.3: the residual factor excludes RENOVA-traced generation; "treatment of I-REC(E) volumes not seen". Safeguards already present: "Where sources conflict, no version will be approved until the primary source is read" (§6.2); the record carries `gases` and `gwp_set` with "not_stated is allowed and shown on outputs"; §3.1 "Adds a second result with any conflicting factor version". Missing: a selection rule between publishers and between month and year, a reporting-programme field, and a unit label derived from the `gases` field. |
| Consequence | Two competent people applying the method to the same consumption can report different figures, each "official". A CO2-only factor would be reported as CO2e. A market-based figure that uses the official residual factor inherits an unknown overlap with I-REC(E) claims. |
| Recommended corrective action | Add a `reporting_programme` parameter to the run and one rule per programme for factor series and resolution; default to the annual factor for an annual figure. Derive the output unit label from the factor's `gases` field and refuse to sum CO2 with CO2e. Keep the primary-read rule and register nothing until the Ministry's series is read. State on every market-based output that the residual factor's treatment of I-REC(E) is unknown. |
| Required independent confirmation | Ministerio de Energía (method text, values, calendar, gases, GWP set); HuellaChile at the Ministerio del Medio Ambiente (which factor a reporter must use); the Coordinador (why its values differ). |
| Residual risk | Published factors are restated (doc 07 §4.6). Results must stay provisional by design. |

#### AF-72 · Building the avoided-emission estimate (doc 07 §3.6) is a claims risk that the labels do not contain

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Carbon accounting weakness |
| Source | L3-08 |
| Evidence | The brief requires a formula for estimated avoided grid emissions, so §3.6 exists by instruction. It allows "Estimated short-run change in grid operating emissions associated with this generation" outside any project, with the limitation "No baseline validation, additionality test, leakage assessment or verification". It is "disabled by default, each use needs a recorded decision", requires five labels, and lists "tonnes saved without the labels" as invalid. Working paper r6 §7: "Avoided-emission figures are project estimates that need a baseline tool, validation and verification"; the same paper records the Scope 2 Guidance as allowing avoided emissions as an optional, separately reported item. Doc 07 §4.4: "No official marginal emission factor for Chile was found"; the one source is a licensed proxy model, "Not checkable against a meter". §5: the Independent Standards Board "is reported to have voted 7 to 4" against a marginal impact method. §3.6: the Issuer for Chile is reported to state that an I-REC includes "any emission reductions or offsets available to the registrant or owner". No passage states that, for a behind-the-meter site, the estimate and the lower location-based figure describe one effect. |
| Consequence | A tonnes figure attached to a site's generation will be read as tonnes saved by that site. Labels are fields on a record and do not travel with a number. The figure would rest on an uncheckable proprietary model, for generation that may carry a certificate whose holder owns that claim. The brief's principle 5 is at stake. |
| Recommended corrective action | Keep §3.6 as a definition and a list of what QWATT does not compute. Do not build method QW-CM-AV in Version 2; remove the first table row and `AVOIDED_ESTIMATE` from the built matrix. The only supported use is handing generation data to another party's project under its methodology. |
| Required independent confirmation | None while not built. If ever enabled: the I-REC(E) Issuer on the effect of its rule (doc 07 §10.3 item 16) and a validation and verification body for the project concerned. |
| Residual risk | Site owners will ask for this number. Refusing it is a commercial cost the founders must accept in writing; the nearest decision, FD-08, is not taken. |

#### AF-73 · A QWATT-computed hourly grid factor would make QWATT an unreviewed publisher of emission factors with unidentified inputs

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Weak assumption |
| Source | L3-09 |
| Evidence | Doc 07 §4.2: `F_h = Σ gen_h(plant) × f(plant) / Σ gen_h(plant)` "from SIP data and published per-fuel factors"; the per-fuel factors are not named, and the only set the research fetched mixes lifecycle and direct bases (working paper r6.verify row 7). §4.2: "cross-border exchange and storage are not modelled"; "nobody in the study called the API"; rate limit "not publicly documented". Plant-level fuel or emission data availability is open (§10.3 item 4). "the estimate's monthly mean is shown against" the Ministry's factor, with no tolerance and no consequence; the Ministry's method is reported to use fuel consumption (§4.7). The document labels the factor "QWATT estimate, not official" and makes it conditional ("If an hourly weighting is needed"). §5 admits an hourly average into `HOURLY_DISCLOSURE` (AF-27). |
| Consequence | The estimate can differ from the official factor by method alone; constant per-fuel factors and unmodelled storage misstate individual hours. A consumer shown hourly emissions computed with it holds a second location-style figure under QWATT's name, from a party with an interest in the result. |
| Recommended corrective action | Do not build method QW-EF-HA. Use a publisher's series under licence or wait for an official one. If the founders insist: operator-only analytics, a named per-fuel source and basis, a generation-weighted monthly reconciliation with a stated tolerance, and automatic disabling when the tolerance is exceeded. |
| Required independent confirmation | The Coordinador (API terms and plant-level data); a practitioner or academic group with a Chilean dispatch model to compare the estimate before any use. |
| Residual risk | An hourly average has no place in the 2015 method; its future role depends on a revision not yet adopted. |

#### AF-74 · Hourly allocation of certificates that carry no hour is QWATT's own construction and can be mistaken for granular certification

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Cross-registry weakness |
| Source | L3-10 |
| Evidence | Doc 07 §9.1: RENOVA "is reported to keep annual balances with no hourly matching certificate, and the I-REC(E) issue form is reported to use date-level production periods ... No recognised hourly certificate for Chilean generation was found." §8.7 step 3 allocates certificate-tracking-record positions to the beneficiary hour by hour; §3.3 calls the result `M_cert`. Doc 03a §5: an accredited Configuration 3 issuer builds granular certificates "from existing monthly certificates combined with hourly production data". Doc 07 §3.5 valid use: "a consumer's disclosure worded as in section 9"; §9.3 permits "X% of the consumer's metered consumption in the period coincides, hour by hour, with generation recorded in QWATT evidence and allocated to that consumer in QWATT's ledger", and also provides "No certificate from a recognised scheme is represented by this figure", but no rule requires the second sentence to accompany the first. §9.2: the double-counting control holds "Within QWATT only". Doc 03a §6: one buyer-side standard is reported to require some companies to "calculate and report the share of scope 2 electricity matched hourly". Docs 07, 08 and 12 hold no record type for a certificate on generation QWATT does not measure. |
| Consequence | Which hours a date-level certificate covers is decided by QWATT's position rule, not by the registry; another holder of certificates of the same device and month can assert the same hours outside QWATT. A consumer who publishes the permitted sentence presents an hourly claim no scheme stands behind. A consumer's market-based working paper is incomplete if it holds instruments from plants outside QWATT. |
| Recommended corrective action | Present hourly certificate-backed figures as the hourly profile of the generation behind certificates redeemed for the consumer, not as a matched share for disclosure. Remove "a consumer's disclosure" from §3.5 until an accredited granular-certificate issuer or the certificate's Issuer agrees in writing how hours are assigned. Add an external-instrument record that needs no QWATT lot, or state that §3.2 covers only instruments on QWATT-measured generation. |
| Required independent confirmation | EnergyTag or an accredited granular-certificate issuer; the I-REC(E) Issuer for Chile; the Coordinador for RENOVA (doc 07 §10.3 item 11). |
| Residual risk | Hour-level uniqueness cannot exist outside the registry that issued the certificate. |

#### AF-75 · Matching engine: correct in the examples, with gaps across consumption bases, corrections, period closing, timing and worked vectors

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Failure scenario |
| Source | L3-11 |
| Evidence | (1) Doc 07 §8.4 keys balance rows by consumer measurement point, granularity and unit; §8.3 caps unmeasured export at "min(G_h, C_h) on GROSS_LOAD", labelled an upper bound, while off-site generation is matched against `GRID_IMPORT`. §3.0 forbids mixing bases "in one figure" and AL-3 is per consumer measurement point, so no single printed share exceeds 100 %; the gap is the absence of a site-level invariant across the two bases in the ledger. (2) §8.11 rule 6: "an HOUR record can then lose its hour to a carried claim although that hour's energy did not change". (3) §8.6: "A lot that arrives after closing is surplus, allocatable at the coarser granularity only"; no rule fixes when the operator closes. (4) Doc 10 T-08 and §9.3: a joint clock shift can move up to 25 % of an hour's energy, and hours built from late readings need a flag in matching outputs that doc 07 does not carry. (5) §8.7 step 6 fills cells in identifier order. (6) §8.8 is one worked numeric vector, "Pool pass only"; tests MT-07, MT-12, MT-14 and MT-15 are listed for supersession, certificate positions, consumption supersession and closed months, with no worked vector. What holds: one basis per site, an exclusion constraint with an empty and unbounded range guard, serializable runs; all §8.8 splits, ranges and totals recompute. |
| Consequence | Allocations to one site across two bases can together exceed its consumption without an invariant seeing it. An hourly allocation can change hour after an unrelated correction. The hourly share varies with when the operator closes a month. Clock faults pass silently into hourly figures. Per-consumer attributes of matched energy depend on identifier byte order. A second implementation has one worked vector to conform to. |
| Recommended corrective action | If a ledger is built at all (AF-30): key supply by measurement point and hour; add a site-level balance across consumption bases; fix period closing to a rule (settling window plus a fixed delay); carry the lowest clock-quality flag of each hour into every hourly result; add worked conformance vectors for every pass. |
| Required independent confirmation | None; these are internal design defects. An outside reviewer should run the seeded-random conservation test (MT-05) independently. |
| Residual risk | Losses and deliverability inside the market boundary remain unmodelled (doc 07 §3.5): acceptable for an internal view, not for a claim. |

#### AF-76 · Reproducibility is claimed more widely than it can be delivered

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Unsupported claim |
| Source | L3-12 |
| Evidence | Doc 07 §7.2: "Two independent implementations must give identical output hashes, as the contract and its reference model already do (soroban:contracts/qwatt-issuance/src/lib.rs:15)"; the comment at the cited place (lib.rs:15-17) says the model "must return the same result code for every conformance case": result codes, same team. Doc 13 AC-A6: "For gate PG-A the person may be the other founder". The run record carries `parameters` ("Every option that changes the result"), `use_matrix` and `arithmetic_profile` (§7.1), but the specification does not enumerate those options or fix their semantics: `F_GRID` has no type; no rule says which instruments are cut when Σ Q_k would exceed C(P); monthly against annual factor; the basis of a site-level share. Two implementers can therefore record different parameters for the same case. §7.3: without the record sets "the report is NOT REPRODUCIBLE"; `ENV-A` and `ENV-B` run "with hypothetical factors on T0 data"; formula 3.6 needs a licensed product for Chile (§6.4). Rule AR-3 rounds to integer grams, and the example prints "59.218625 t", while "No ± value will be given for a factor unless its publisher states one" (§3.0). |
| Consequence | What will be shown is that an integer multiplication repeats. The brief's requirement that every calculation be reproducible from original inputs is met only for parties already holding the confidential inputs. Nine significant figures on a four-figure factor and a class 1 reading suggest an accuracy that does not exist. |
| Recommended corrective action | Word the claim as re-computable by a holder of the inputs. Define "independent implementation" (different person, different language, from the specification only) or drop the claim. Enumerate the result-changing options and fix their semantics before hashing the specification. Keep exact integers in the run record; display totals to the significant figures of the factor. |
| Required independent confirmation | An outside party writing a second implementation of the location-based method from the specification and matching the conformance vectors. |
| Residual risk | Reproduction never shows that the meter, factor or method choice was right; doc 07 §7.3 says so. |

#### AF-77 · QWATT would choose the factors, compute its own, set the method and review itself

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Conflict of interest |
| Source | L3-13 |
| Evidence | Doc 07 §6.3: "A founder may take this role only for a record the other founder proposed"; status "internally reviewed when both are founders". Doc 11 §3: "Manage emission factors ... Two persons". Doc 07 §10.2: "review by a greenhouse-gas practitioner, not started". Doc 10 §9.1 RR-15 places methodology review in Phase 5, "before any carbon statement leaves QWATT as assured", which leaves unassured outputs free to leave earlier. Doc 04 §9 FD-08 (open): carbon output "is never sold to a buyer as a verified statement". Doc 13 §5.8: "The consumer is the site itself"; founder ownership of the pilot site is open. The conflict is disclosed through labels, and the founder-ownership line is already required on every record of such a site (doc 13 §5.1). |
| Consequence | The party selling the evidence service would also select the factor, period and method behind the customer's number, and at the pilot may be the customer. Two-person transcription catches typing errors, not choices. Review in Phase 5 comes after buyers may have seen outputs in Phase 4. |
| Recommended corrective action | Move the practitioner review of doc 07 §2, §5, §6.3 and §10.1 ahead of the first carbon output shown outside QWATT. Take FD-08 now. Fix factor selection by rule (AF-71). Confirm that the founder-ownership line is printed on any carbon run for such a site. |
| Required independent confirmation | A practitioner engaged for the review; for any figure a customer relies on, that customer's own verifier. |
| Residual risk | An engaged and paid reviewer is not an accredited verifier; outputs stay `externally reviewed (non-accredited)` at best. |

#### AF-78 · The claims guardrails are proposals; the repository today carries the wording they forbid, and the one enforcing test misses the key terms

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Unsupported claim |
| Source | L3-14 |
| Evidence | QWATT:docs/VERIFICATION-MODEL.md:206-207: "hourly-matched, physics-checked generation records are what 24/7 carbon-free accounting actually requires, and what flat annual certificates cannot give." QWATT:docs/VERIFICATION-MODEL.md:191: "The level a corporate ESG buyer can rely on." QWATT:ops/site.test.js:373: the carbon pattern does not contain carbon-free, carbon neutral, net zero or zero-emission; doc 07 §10.1 item 9: "adding them is proposed". Doc 07 §9.1: the Guidance "has no hourly requirement". The documents found this (doc 02 §9; doc 07 §1.2), and doc 02 §11 lists the revenue text of that file for retirement; line 191 sits outside that text. No guardrail is enforced and no date is set. See AF-05 for the withdrawal. |
| Consequence | The published repository asserts what the methodology says is false, and asserts buyer reliance no framework supports. The ten guardrails bind nothing until implemented, and labels detach from numbers once exported. |
| Recommended corrective action | Before the pilot is announced: withdraw the two sentences; add the missing terms to the test; add a test that every carbon or matching output carries its mandatory labels in the same object as the number, and refuse rendering without them. |
| Required independent confirmation | None. |
| Residual risk | Third parties can still misquote. A short public statement of what QWATT figures are not reduces this and cannot remove it. |

#### AF-79 · Counter-range accounting with carried, reserved and void positions sits on the pilot's critical path and is sized for uses the pilot does not exercise

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Unnecessary complexity |
| Source | L6-05 |
| Evidence | Doc 06 §5.6 assigns each lot a range on an approved generation counter with five dispositions per position; §5.8 corrects with carry, deficit, reserve, release and chains. Doc 05a §15 gives as the main risk of the relevant decisions "Complexity of dispositions after corrections" and "Three constraints where the domain text states one rule". The logic is implemented in database functions, constraints and triggers (doc 05a §4.5), a reference model (§10.1) and the offline verifier (doc 09 §9.5). "An issuance candidate takes the lowest free positions of eligible lots, in a whole number of MWh" (doc 06 §5.6); whether the Issuer accepts a tail, a fraction or neither "is not known (TV06-02)" (doc 06 §5.7). Doc 13 §1.2: "No market-recognised certificate is issued, requested or prepared for filing". Planned site yield: 6.6 to 8 MWh a year (doc 04 §7.3). Context: the brief requires the design to explain how fractional MWh are accumulated and carried forward without overlap, and positions also carry the pilot's own duplicate-prevention and correction criteria (doc 13 PD-07, "zero AGC positions held by two records"; PD-08; AC-C11; DR-07) and allocation exclusivity. The design answers an instruction; the finding is a simplification proposal with a real cost. |
| Consequence | The hardest arithmetic in the system, with the heaviest test load, is in the lot path, so statements, packages, the verifier and criterion AC-A7 all depend on it. A defect in correction handling damages the one thing the pilot must show, for candidate cutting and sub-lot claims the pilot does not exercise. |
| Recommended corrective action | For the pilot, a lot is a measurement point, a production period, the root of its interval versions and an energy in integer mWh. Uniqueness is one exclusion constraint on measurement point and slot. A correction is a superseding lot. No positions, no dispositions; keep integer accounting. Redefine PD-07, PD-08 and DR-07 on slots and superseding lots. Keep the counter design as an annex, to be revived when the Issuer has answered TV06-02 and TV12-04 and a candidate actually needs sub-lot ranges. |
| Required independent confirmation | The Issuer's written answer on increment and tail rule before any position model is built. |
| Residual risk | Adding positions later is a migration. Lots without positions cannot carry a partial claim. |

#### AF-80 · The restore design makes the database and the object store two complete systems of record

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Failure scenario; unnecessary complexity |
| Source | L6-07 |
| Evidence | Doc 05a §12.5 restores in eleven steps; step 7: "Rebuild relational state by applying each re-imported entry through the same idempotent function the normal path uses, fetching the objects by content ID: readings, intervals, decisions, lot documents, corrections, position events, CTR transitions, confirmations, allocations, key events". Every signed act is "written to the private bucket before the database transaction opens". Decision ED-09, main risk: "Publication and copy discipline must never be skipped; the order of approvals inside the copy lag is not recoverable". A synchronous standby is declined as "a second database host to operate". The second service's retention duty is unconfirmed (TV05a-12) and the delays are unmeasured (TV05a-24). The design can be drilled as written: doc 05a §12.4 requires the restore drill "Twice a year, and before ENV-C" and a full restore quarterly, and doc 13 DR-09 schedules the host-loss drill with pass criterion "No difference against the anchored checkpoint". Today a host rebuild is "Described only" (doc 02 §6). |
| Consequence | Every module must be able to rebuild all of its state from log entries and stored objects, byte for byte, which is close to building the persistence layer twice and testing both. A mistake forks an anchored log, the one failure the evidence design cannot absorb. The design rejects a standby database as too much to operate and replaces it with something heavier. |
| Recommended corrective action | For the pilot, make a database loss benign instead of perfectly recoverable. Anchor once a day. After a restore, re-ingest readings from the raw objects and the gateway spool, and have the two founders re-sign the few acts lost since the last backup, under a signed and published restore record. Alternatively use a managed PostgreSQL with point-in-time recovery and a replica. Do not build byte-for-byte re-import tooling for the pilot. Specify the restore record as an exception event under AF-23. |
| Required independent confirmation | The external reviewer witnesses one restore drill or reviews its captured output. |
| Residual risk | A re-signed approval has a different hash and sequence from the lost one; the restore record must say so. Up to a day of unanchored entries is exposed to rewriting by the operator. |

#### AF-81 · The options analysis compares the unchanged pipeline with a 16-module server on a new system of record; the incremental option is missing

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Weak assumption |
| Source | L6-09 |
| Evidence | Doc 05a §2.1 compares three options: the present pipeline as it is, a modular monolith, and microservices. The present pipeline's operating load is rated "Low: nine units, no database" and its outside verification "Strong". §2.2 justifies the change by "no transactions, no correction path, no confidentiality"; those deficits are real (doc 02 §12). The chosen option is not a full rewrite: doc 05 §13.1 keeps 24 of 31 existing components as Changed or Reused, and the published-file verification path stays. §13.2 lists 14 new elements: "Nothing in this list has code today." No intermediate option is costed: one that keeps the file feed as the record and adds only a small store for versions, approvals and corrections plus a private bucket. The brief: "Do not unnecessarily rebuild existing functionality." |
| Consequence | The decision to move the system of record from files to a 16-module server was taken without costing the path that adds only what the three deficits need. |
| Recommended corrective action | Version 2 adds an option "A+": the existing services and feed; one small database for interval versions, lots, approvals and corrections; a private bucket for raw evidence with hashes in the public feed; and the determinism, clamping and back-fill defects fixed (QWATT:ingest/lib/normalize.js:218 and :199; QWATT:live/run.js:43-45). Compare A+ with the monolith by effort and by what an outsider can verify. |
| Required independent confirmation | None. |
| Residual risk | A+ may have to be migrated to a fuller server later. That cost should be named, not assumed away. |

#### AF-82 · The database design is sized for 100 sites and applied to one

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Unnecessary complexity |
| Source | L6-10 |
| Evidence | Doc 05a §1.4: the pilot produces "about 175,000" reading rows per monthly partition, about 0.07 writes a second. Doc 05a §4.8 still partitions five tables by month, which needs composite keys and two unpartitioned side relations "because a unique index on a partitioned table must include the partition key", a partition-creation job and its alert. The main risk of the partitioning decision is "Partition management errors" (§15). §2.4: one schema per module with per-schema privileges, while doc 05 §6.2 says these controls "do not contain a compromised process: the core process can assume any module's role". Row-level security is "defence in depth behind the checks of section 8, not the primary control" (§4.8). §8.2 lists seven enforcement points. §4 contains 12 exclusion constraints and about 15 named trigger rules. The PostgreSQL features relied on have no source in the register and are "to confirm" for the version chosen (§1.2; TV05a-02). |
| Consequence | Much of the schema work buys protection against load and programming errors that a two-person codebase at 0.07 writes a second does not have. Each layer is a place where a specification change must land and a test must exist, and the partitioning precautions add failure modes the pilot would otherwise never meet. |
| Recommended corrective action | Pilot schema: one PostgreSQL schema, 15 to 20 tables, no partitioning (revisit at tens of millions of rows), no row-level security while the only accounts are the two operators, three database roles (migrations, application, ingestion). Keep the append-only triggers on readings, raw objects and log entries and the slot exclusion constraint. Implement each invariant once in the database and once in the offline verifier. |
| Required independent confirmation | None. A prototype on the chosen PostgreSQL version settles TV05a-02. |
| Residual risk | Later partitioning is a migration on a live table. Fewer layers catch fewer programming errors. |

#### AF-83 · The testing architecture is out of proportion to the team and contradicts its own independence rule

| Field | Record |
|---|---|
| Severity | Medium |
| Category | Unsupported claim |
| Source | L6-14 |
| Evidence | Doc 05a §10.1 defines 15 test layers; §10.3 proposes 95 % branch coverage and a 90 % mutation score. The load test is `ENV-A` at 100 sites for a simulated year: by §1.4 that is 210,240,000 reading rows, "about 207 GB" and 21,900,000 service-key signatures, for a one-site pilot. §10.1: independent vectors are written "by a person who did not implement the component and has not read its code. With two founders that is the other founder", while §9.3 makes the protocol, rules and methodologies paths ones that need both founders to review; the same paragraph adds "if the same AI assistant helped both, the record says so". Doc 02 §7: 372 of 377 non-merge commits name the AI assistant. Present state: `npm test` "fails on a clean clone without the relay's dependencies", and root test and CI "run different sets of suites" (doc 05a §9.1); QWATT:package.json:9 chains 28 commands by hand. |
| Consequence | A regime this heavy will be followed in part, and the status class "Implemented and tested" will then rest on whichever parts were kept. The independence of vectors is nominal: the same person cannot review the code and not have read it, and one assistant drafts rule, vectors and review (AF-16). |
| Recommended corrective action | In order: make `npm test` on a clean clone equal to CI and protect `main` (days, not weeks). Then conformance vectors, a model-based test of lot arithmetic, one violation test per database constraint, and one real-browser test of the verification page. Load test at ten times the pilot. Vectors are written and committed by hash before the implementation is opened for review. Mutation testing on the protocol core and lot arithmetic only, reported without a pass threshold. |
| Required independent confirmation | The sealed external vector set that doc 13 §3.5 item 4 already proposes, written by the engaged reviewer. |
| Residual risk | Errors shared by code and vectors stay possible until someone outside implements the verifier. |

### 5.4 Low

#### AF-84 · Internal vocabulary still implies a route into the scheme

| Field | Record |
|---|---|
| Severity | Low |
| Category | Unsupported claim |
| Source | L2-15 |
| Evidence | A statement can carry `certificate_eligibility = ELIGIBLE` although it "binds no Issuer" (doc 08 §A.3). Exports label QWATT data with class identifiers that mirror the scheme's reported evidence classes one for one (doc 12 §6.2) and are "mapped to SF-02 and SF-04" (doc 03 §5.2), although "No form was read" (doc 12 §6). The role name `platform_operator` "reads like the I-TRACK role Platform Operator"; a different display name is open (TV12-22). |
| Consequence | A recipient reads QWATT's pre-check as the scheme's. |
| Recommended corrective action | Rename to "QWATT pre-check passed; not assessed by any Issuer"; use QWATT's own class names until the forms are read; choose a different display name for the operator role. |
| Required independent confirmation | None. |
| Residual risk | Small. |

#### AF-85 · The rule set is large for a one-meter pilot, and several rules are not evaluable on the live site

| Field | Record |
|---|---|
| Severity | Low |
| Category | Unnecessary complexity |
| Source | L1-14 |
| Evidence | Doc 06a defines 32 deterministic rules and five detectors; doc 13 §3.3 requires a fault injection per rule and AC-A1 asks "100 % of rows". On the live site in configuration C-1: DQ-025 is `NOT_EVALUABLE` at slot level without point-of-connection data (the bill gives monthly values for RC-3 only); SA-005 `PEER_HIGH` is "not evaluable with one site"; the device-clock tests of DQ-005 are `NOT_APPLICABLE` if the chosen meter has no clock (TV13-15), though the gateway tests apply; DQ-024 has no battery inputs. In `ENV-A` every rule has a fault-injection row on a synthetic profile, which is what AC-A1 counts. No document defines a pilot subset. The controls that bear on physical truth are not software (doc 06a §9). |
| Consequence | Engineering and review effort goes to rule classes that cannot fire at the pilot site, while inexpensive physical controls (AF-11, AF-12) are missing. Each provisional parameter is a justification a later reviewer will ask for and that does not exist. |
| Recommended corrective action | For the pilot, implement the subset the configuration can evaluate and that guards a quantity (register continuity, reset and rollover, capacity, night, identity, second-source ratio, schema and signature, clock). Keep the rest specified and unbuilt until a site supplies their inputs. |
| Required independent confirmation | None. |
| Residual risk | A reduced set leaves documented gaps; they are gaps today as well. |

#### AF-86 · The public pilot page and the January "outside review" set a lower bar than the pilot plan, and nothing withdraws them

| Field | Record |
|---|---|
| Severity | Low |
| Category | Unsupported claim |
| Source | L5-15 |
| Evidence | The public page keeps its own targets (availability "> 99 %", divergence "< 5 %", "Un tercero re-verifica un lote de punta a punta sin nuestra ayuda") and a four-week plan ending in "Una constancia de lecturas reales, re-verificable por cualquiera" (QWATT:piloto.html:333-342, :354-358). The sprint page announces "Revisión externa: una persona fuera del equipo y de su gobierno ... firma una nota" for 4 to 12 January 2027 (QWATT:instaward-2.html:148). Doc 11 §6.2 classes that act as "a public recomputation" that "will change no review status"; who performs it is unknown (TV11-19). Doc 13 §10.1 PR-13 names section 9 as the only source of pilot statements but does not require the page to change. |
| Consequence | The founders could report pilot success against the page's five targets at a T1 home, and cite a signed "outside review" note, while the plan's conditions are unmet. |
| Recommended corrective action | Replace the page's targets with a pointer to the adopted plan. Rename the January item "outside reproduction", publish the person's relationship declaration with the note, and state that it is not a review. |
| Required independent confirmation | None. |
| Residual risk | Earlier page versions remain in the public history. |

#### AF-87 · "Implemented and tested" means tested by the project's own suites, written by the same process as the code, and two documents define the classes differently

| Field | Record |
|---|---|
| Severity | Low |
| Category | Unresolved trust assumption |
| Source | L7-13 |
| Evidence | Doc 02 §4: "`Implemented and tested` therefore means 'tested by the project's own suites on the stated input', nothing more" and "No row has been checked by a party outside the project"; 31 rows carry the label. Doc 02 §5: "Of the 129 non-merge commits that touch a test file, 81 change non-test JavaScript in the same commit". Docs 04, 06, 06a, 07, 08 and 09 reuse the label without that sentence, though most state the test input (doc 06 §6: "Tested always names its input"). Doc 05a §10.4 defines `Implemented but not independently verified` as the class for work where "code, tests and vectors come from the same authoring process"; under that definition the 31 rows of doc 02 belong in the lower class. The class names are fixed by the brief. |
| Consequence | A reader of doc 04 or 13 reads "tested" in its ordinary sense. Tests written with the code share its assumptions. |
| Recommended corrective action | Repeat the doc 02 definition in each document's status legend, and resolve the conflict between doc 02 §4 and doc 05a §10.4 in favour of one rule. |
| Required independent confirmation | Outside reproduction, already planned as AC-C15 in doc 13 (AF-18). |
| Residual risk | Remains until a second implementation or an outside test exists. |

#### AF-88 · Proposed design and intent are written in the present tense in places

| Field | Record |
|---|---|
| Severity | Low |
| Category | Unsupported claim |
| Source | L7-14 |
| Evidence | Doc 02 §8: "ADR-024 retires these assets and the August material from public surfaces"; doc 02 §13: "Retired (ADR-024)", in a document that proposes nothing, while QWATT:.well-known/stellar.toml still lists the August pair. Doc 04's header: "Audited in doc 14". Doc 19 §2.1: "cited in documents 01 to 18"; documents 01 and 15 to 18 did not exist at the study date. Doc 05a §15: "an hourly checkpoint is anchored", inside a decisions table where specification tense is the convention; this is the weakest example. |
| Consequence | A quick reader concludes that the legacy assets are retired and that the study has been audited. Neither had happened. |
| Recommended corrective action | Search for "retire", "Audited" and "is anchored" and replace with "would" or "proposed". Make the doc 19 generator count only documents that exist. Change the doc 04 header to "Reviewed in doc 14 (an internal review in the auditor's role)". |
| Required independent confirmation | None. |
| Residual risk | Low. |

#### AF-89 · Generation carbon intensity (doc 07 §3.7) adds no information for a solar pilot and outputs the "zero" the guardrails forbid

| Field | Record |
|---|---|
| Severity | Low |
| Category | Unnecessary complexity |
| Source | L3-15 |
| Evidence | Doc 07 §3.7 example: "E_FUEL is zero by declaration, not by measurement"; lifecycle variant: `I_LC = F_LC`, with a reported literature range of "8.0 to 83 gCO2e/kWh"; limitation: "QWATT measures no fuel; a generic factor says nothing about the actual modules, site or lifetime yield." §3.7 and §10.1 guardrail 3 both forbid "zero-emission electricity", yet the operational variant returns 0 for a photovoltaic site by construction. The auxiliary term applies a grid average to the plant's own imports, which is the generator's own location-based figure under another name (auditors' inference). Valid use is confined to internal analytics and a labelled input to a footprint prepared by others. |
| Consequence | Three outputs, none measured by QWATT: a zero by declaration, a literature constant and the generator's own figure relabelled. Each invites the comparison the document prohibits. |
| Recommended corrective action | Keep §3.7 as definitions; the distinction between operational and lifecycle intensity is right. Do not implement the operational or lifecycle variants or §3.8 in Version 2. Report auxiliary import as energy if it matters. |
| Required independent confirmation | None. |
| Residual risk | None of substance. |

#### AF-90 · The sign-in stack and three role interfaces carry no phase and are not on the cut list, although pilot approval is a command-line signature

| Field | Record |
|---|---|
| Severity | Low |
| Category | Unnecessary complexity |
| Source | L6-11 |
| Evidence | Doc 05 §12 specifies 34 screens in five interfaces; §12.1: "Who will actually use four of the five interfaces is not known" (TV05-04). Doc 05a §7.1 specifies single sign-on, mandatory WebAuthn and step-up, and, if the provider cannot report the method, "the server must itself act as WebAuthn relying party for step-up, with each authenticator enrolled a second time"; §7.4 adds server-side sessions. Yet doc 05a §5.1: "A session alone never approves anything", and doc 05 §12.2 UX-3: "The page is not the signing tool". The pilot plan requires none of this: doc 13 §8.1 names no web application, identity provider, session layer or screen. Doc 05 §14.1 lists the buyer interface and the site-operator workspace as "expected to wait or be cut". The residual point: the sign-in stack of doc 05a §7 and the validator, auditor and administration interfaces carry no phase and are not on the cut list, and nothing states that pilot approvals need only the command-line signing tool. |
| Consequence | Without that statement, an identity provider, a session layer and a web client could be built and operated to let two founders look at data they can already query. |
| Recommended corrective action | State for the pilot: no web application and no identity provider; an operator command-line tool that drafts, shows and signs proposals, approvals, releases and corrections with personal keys; read-only status as static pages. An authenticated interface is built when a named outside user exists and has been asked. |
| Required independent confirmation | None. |
| Residual risk | The site owner has no live view. Bringing an outside signer on board later still needs the usability work of TV05-05. |

## 6. Thematic sections

These sections group the register by the themes the brief names. They refer to findings by number and do not repeat the records. Findings whose category is "Weak assumption" are grouped in section 3, and those whose category is "Operational or regulatory risk" in section 4.

### 6.1 Unsupported claims

A claim is unsupported here when a document or a public file states more than its evidence carries. Version 1 makes few such claims about QWATT's present state; doc 02 is strict on that point. The cases found are these.

| Claim as made | Where | What the evidence carries | Finding |
|---|---|---|---|
| QWATT "is not an issuer, registry, verifier or claimant" | Doc 04 §6 | The design contains an exclusive, beneficiary-named allocation with no external certificate, counted in the matched share | AF-01 |
| Model B has high fit; small devices are "uneconomic one by one" | Doc 04 §3 | No cost side exists in the study; the value side is one unverified price; the rating is above the document's own scale | AF-03 |
| "Settlement-reconciled" for a lot whose generation exceeds a one-sided injection bound | Doc 06 §3.9 | The test cannot fail when generation is overstated | AF-09 |
| Authorization level is "computed from valid envelopes, never asserted"; "Review status is computed, never selected" | Doc 09 §5.5; doc 11 §6.1, SOD-03 | Computed from key-registry attributes the two founders enter | AF-24 |
| "Independent evidence verification" as a pilot demonstration | Doc 13 PD-10, AC-C15 | QWATT's own verifier, trust roots QWATT publishes, a person with no selection rule | AF-18 |
| A second chain on the anchoring account "cannot be hidden" | Doc 09 §5.16 | A sequence rule recalled from memory, incomplete for writes carried by other accounts' transactions | AF-62 |
| The six checks of the second service are "the control that remains" after host compromise | Doc 05a §11.5 | The checks are structural and re-run no rule | AF-64 |
| Two independent implementations "as the contract and its reference model already do" | Doc 07 §7.2 | Result codes, from one team | AF-76 |
| A snippet-level confirmation "means a second, independent search"; a "separate reviewer" | Doc 19 §1.2, §2.3, §4.1 | Doc 03 §1.3 states the stricter rule and says the total "overstates what was read"; the reviewer was the same AI-assisted process | AF-19, AF-20 |
| "ADR-024 retires these assets"; "Audited in doc 14" | Doc 02 §8; doc 04 header | No file was changed; neither act had happened at the study date | AF-05, AF-88 |
| "what 24/7 carbon-free accounting actually requires"; "The level a corporate ESG buyer can rely on" | QWATT:docs/VERIFICATION-MODEL.md:206-207, :191 | No framework read supports either sentence; doc 07 §9.1 contradicts the first | AF-78 |
| Pilot plan and targets on the public page; "Revisión externa" in January | QWATT:piloto.html:333-342, :354-358; QWATT:instaward-2.html:148 | A lower bar than doc 13; doc 11 classes the January act as a public recomputation | AF-86 |
| `attribute_eligibility = ELIGIBLE` with a named "attribute owner" | Doc 08 §A.3 | A legal position the research says no rule assigns | AF-38, AF-84 |
| Reuse justifies keeping the ledger: "the anchoring code exists" | Doc 09 §3.3 | The checkpoint format, signer history, succession and second host are new work | AF-69 |
| A schedule table and diagram that print `ENV-A` runs in W7 to W10 and a first close at about W39 | Doc 13 §8.1, §8.2 | The same document says the study "has no basis for a date"; no effort estimate exists anywhere in the set | AF-29 |
| Independent vectors, written "by a person who did not implement the component and has not read its code" | Doc 05a §10.1 | With two founders that person is the other founder, who must also review the code, and one AI assistant drafts rule, vectors and review | AF-83, AF-16 |

Two patterns recur. First, a careful sentence in the owning document is restated more strongly somewhere else: doc 19 against doc 03, doc 05a against doc 09, public pages against doc 13. Second, a name promises more than the definition under it: "Settlement-reconciled", "independent verification", `ELIGIBLE`, `RECONCILED`, `SECOND_PERSON_CHECKED`, "Implemented and tested" (AF-36, AF-35, AF-87). Names travel further than definitions.

### 6.2 Missing evidence

**External texts.** Of 666 registered sources, 117 were fetched. Outside the Stellar stream, none of the fetched sources is a document of the scheme, the Issuer, the registry operator, the Coordinador, CNE, SEC, the Diario Oficial, the GHG Protocol, ISO, IEC, EnergyTag or AIB (AF-06). The study's own fact-check confirmed 36 claims by reading a source and corrected 41 (AF-57). The table shows what that does to the study's conclusions. It is the specialist's table, checked at challenge.

| Conclusion | Rests on | If every snippet-level and memory-level fact is wrong |
|---|---|---|
| Everything run so far is simulated or one public dataset, on testnet | Repository files, checked at the line | Survives |
| QWATT must not issue or imply certificates; Model A rejected | Repository facts about QWATT itself | Survives |
| Open verification tooling is worth keeping | Repository facts | Survives |
| A public ledger cannot by itself prevent cross-registry double counting | Logic, and the contract's own stated limit (soroban:docs/TOKEN-POLICY.md:48) | Survives; the examples of how schemes handle it do not |
| Integer accounting, hash chain, anchoring, Stellar facts | 44 fetched Stellar sources; repository | Survives |
| Manual adapter by default, no registry API assumed | A posture that assumes the least | Survives as a posture; every form, field, timer and role in doc 12 §6 does not |
| Register no emission factor until read at the official source | A rule of caution | Survives; the factor values and their calendar do not |
| Written consent before the first reading in a dwelling | Ley 19.628 on a third-party mirror | Survives in direction |
| Ley 21.719 starts on 15 October 2027 | Search summaries; the one official text opened gives 1 December 2026 | Does not survive (AF-08) |
| The gap hypothesis behind Model B | Search summaries throughout | Does not survive (AF-03) |
| Who is who in Chile, and the choice between I-REC(E) and RENOVA | Search summaries, one corrected | Does not survive without a reading and a contact |
| T3 as the floor for certificate eligibility | "the reported I-REC(E) position" | Survives only as QWATT's own conservative rule |
| Meter accuracy classes and Chilean metering norms | Mostly repeated search summaries; class tables not retrieved | Does not survive as numbers (AF-46) |
| The instrument hierarchy behind the market-based method | Memory [R4:M1] | Does not survive as wording (AF-26) |
| That no licence or authorisation is needed to act as an evidence provider (the study does not state this; doc 04 §2.2 records only that the frameworks reviewed "show no licence requirement" and that this is not "a finding of absence") | No search was made; financial-market, consumer and advertising law are listed as not researched (doc 03 §1.1) | Not established either way (AF-41) |
| Market size and value per site | One press report, one article not re-read, an assumed capacity factor | Does not survive as numbers |
| Deadlines, fees, API terms | Search summaries | Does not survive |

The study's prohibitions survive. Its permissions and plans mostly do not. That is the safe way round, and it means Version 1 supports "what not to claim" far better than "what to build towards".

**Physical evidence.** No physical meter has been read. No meter model, laboratory, installer, reviewer or site is engaged (AF-10). No threshold was fitted to a meter (AF-48). No consumption series exists (AF-70). Distributor data access is unknown (AF-49). What the generation meter's quantity means under any scheme is unconfirmed (AF-47). The live website was not opened and four of 168 published batches were compared (AF-41). The pilot itself would add one site, one meter and one season, and a recomputation sample drawn at random from slots of which about half are night slots with zero energy (AF-52).

**Evidence about QWATT's own controls.** No effort estimate (AF-29). No answer on what the AI assistant's host account can do (AF-16, AF-25). No compromise time for the key exposed on 7 December 2026 (AF-63). No record that proposed change controls have operated for any period (AF-54). No external security review (AF-68). Provider features the pilot depends on are unverified (AF-34). The three RFCs behind the cryptographic profile were not opened, and conformance vectors exist for the existing statement format only (AF-66). Nine decisions are cited with no record, and the documents that should hold decisions and open questions do not exist (AF-59).

**Evidence an assurance provider would ask for.** A responsible legal person, fixed criteria, an assurance level, materiality, an uncertainty statement and operating management controls are all absent (AF-54).

### 6.3 Unresolved trust assumptions

The table lists what a relying party must take on trust under Version 1, and from whom.

| What must be trusted | Who must be trusted | Why it is unresolved | Finding |
|---|---|---|---|
| The meter is wired to the declared array and stays so | The installer, who may be selected and paid by the owner | T3 requires independence of QWATT only | AF-12 |
| Recorded energy is the sealed meter's energy | The owner-held gateway | Nothing compares totals with the display after commissioning; the gateway's installed image is its own report | AF-11, AF-65 |
| Self-consumed generation is not overstated | The site owner | No independent ceiling behind the meter | AF-13 |
| Interval times are right | The gateway's own clock report | Independent comparison only at commissioning | AF-43 |
| Two approvals are two judgements | The two founders and one AI assistant | No assistant policy; today approvals are not signatures (doc 11 §1.2) | AF-16 |
| An external signer is who the registry says | The two founders, who enter the attributes | No evidence QWATT did not author is carried | AF-24 |
| Nobody caused a signature without holding a key | Host and automation configuration | Tests aim at reading key files | AF-25 |
| The log shown is the only log | QWATT, which publishes the trust roots | No outside holder; no monitor | AF-22 |
| Anchors still mean something after a reset | The testnet operator and QWATT's own copy | Second anchor optional and unspecified | AF-21 |
| Exceptions were not used to rewrite | The two founders | Voiding, gap declaration, back-dated compromise and succession need only their signatures | AF-23, AF-63 |
| The third signer is an outside check | One founder's nominee | Identity unrecorded; one founder plus the nominee meet the thresholds | AF-53 |
| An uploaded registry document is real and current | The registrant, and the other founder as checker | QWATT cannot authenticate uploads | AF-35, AF-36 |
| A declaration proves its date and binds the declarant | Chilean law on electronic signatures, unread | Weight of key signatures open | AF-37 |
| Tested means checked by someone else | The project's own suites | Code and tests share an authoring process | AF-87, AF-83 |

Most rows have the same shape: the party trusted is the party with the interest, and the proposed remedy in the register is the same each time. It is to bring one fact in from outside (a display reading, an outside holder of roots, a cross-attested key, a reviewer nominated by others) instead of adding another internal check.

### 6.4 Conflicts of interest

| Conflict | Where it bites | Disclosed in Version 1 | Finding |
|---|---|---|---|
| Founders approve their own records | Every lot, rule set, threshold, factor and gate | Yes, labelled `internally reviewed` (doc 11 §6) | AF-14, AF-16 |
| A founder may own the pilot site | Operator, owner, data provider and seal custodian are one party | Partly: a label exists; S-9 is a Should | AF-17 |
| One reviewer, selected and paid by QWATT, sets criteria and judges | The whole live pilot | Payment is disclosed (COI-03); the combination of functions is not treated | AF-15 |
| The installer may be engaged and paid by the owner | The meter-to-array binding at T3 | A witness statement is added for the pilot, not for the tier | AF-12 |
| One AI-assisted process wrote code, tests, study, fact-check, reviews and this report | Every statement of independence inside the study | In doc 02 only | AF-19, AF-83 |
| The third signer is one founder's nominee from the funder's community | The "2-of-3" claim | Partly (doc 11 §1.1) | AF-53 |
| Funding by deliverable, from a programme tied to the ledger's ecosystem | "Met" rows the founders write; the ledger choice | No | AF-56 |
| QWATT selects factors, computes its own, sets the method and reviews itself | Any carbon figure | Through labels | AF-77 |
| The outside reproducer has no selection rule | Demonstration PD-10 | No | AF-18 |
| The auditor's signature raises the level of the records it reviews | Authorization level `externally reviewed` | No | AF-51 |

Disclosure is the study's main instrument, and it is applied honestly inside doc 11. Three conflicts are not disclosed where a reader would meet them: the authoring process (AF-19), the funding programme (AF-56) and the combined functions of the reviewer (AF-15). Disclosure does not remove any of them. Where the conflicted party's statement is the only evidence, the register asks for a second source, not for a better label.

### 6.5 Failure scenarios

Each narrative uses only mechanisms the documents describe. None requires a defect in the software.

**F-1. Looped grid energy at a behind-the-meter site.** An owner who benefits from higher recorded generation wires the site so that grid energy passes through the generation meter during daylight, or discharges a battery through it by day. The meter is accurate and sealed. The inverter stream is adjusted or absent. Deterministic rules pass, because the energy is real and inside nameplate capacity. The documents list this as "Not expected to be caught" (doc 13 §3.4, AD-08). Injection is small, so the one-sided distributor bound holds, and the lot can reach the top tier by `bound`. No instrument outside the owner's control bounds the total. The inverter-off test would catch it, but it is done once, at commissioning. Findings: AF-09, AF-13.

**F-2. The records close exactly and are not the meter's.** After commissioning, a device that emulates the meter on the serial bus is inserted between meter and gateway, or the gateway image is replaced by one that signs chosen values. The gateway reports its own version. Every signature, hash, chain and anchor verifies. The sealed meter's display would show a different total, but no procedure reads it again, and acceptance criterion AC-C2 is satisfied by QWATT's own arithmetic. The discrepancy is found only if someone photographs the display. Findings: AF-11, AF-65.

**F-3. The test network is reset during the pilot.** The operation period runs 15 to 26 weeks (doc 13 §5.6) on a network reported to be reset two to four times a year (working paper r7 §8). After the reset, the anchoring transactions no longer exist on any public network. The second anchor was optional in three documents, was never specified, and was not configured. QWATT restores from its own archive. From that day, when each checkpoint existed is QWATT's own statement, and key-revocation reasoning, which depends on anchored time, has no outside basis. The pilot report still says "anchored". Findings: AF-21, AF-22.

**F-4. A convenient gap.** A correction would expose an over-reported week. The two founders sign a gap declaration for the affected log segment, or void the checkpoint that covered it and anchor a successor, or declare a key compromised from a date before the week. Each act is a specified recovery mechanism satisfied by their two signatures. The offline verifier prints CONSISTENT, because no verdict exists for a history that contains such an event and nobody outside holds the earlier roots. Findings: AF-23, AF-63, AF-22.

**F-5. A signature nobody gave.** The AI assistant, working in a session on a host that runs a signing service, restarts the service with a changed configuration, or commits an approval line on a founder's behalf as part of a batch of routine changes. No key file is read, so the tests that try to read key files pass. The second founder's check runs through the same assistant, which summarises the change as routine. A record now carries two valid signatures and one judgement, or none. Findings: AF-16, AF-25, AF-64.

**F-6. The owner assigns attributes inside QWATT and later registers the site.** A site owner uses the `ATTRIBUTE_ASSIGNED` basis to allocate a year's generation to a corporate tenant. The tenant's screen shows "Energy provenance" and a matched share; the owner's statements show attributes as transferred. A year later the owner registers the device in the recognised scheme and is asked to declare that no other certificate or similar instrument exists for the same energy. The QWATT records are public, anchored and append-only. The owner either cannot sign or signs something untrue. QWATT, which holds no role in the scheme, carries none of the reported penalties. Findings: AF-01, AF-02.

**F-7. One founder is unreachable for three months.** The other founder cannot approve lots, lift a stop rule, revoke a role or answer a deletion request alone; the rule is that the item waits. One founder and the third signer can still move the ledger accounts. The gateway spool is sized for at least 30 days and then fills. The site owner has a sealed device and nobody who can sign a correction or a deletion. The organisation account that holds the code, the evidence and the alerts belongs to one person. Findings: AF-55, AF-53, AF-33.

**F-8. A period stranded as `UNKNOWN`.** An owner's claim status for a quarter cannot be confirmed, because the registry offers no export showing pending requests. The status is never cleared by a timer. An internal dispute takes about 122 days. The scheme's deadline for the period passes. The owner could have lodged directly, but relied on QWATT's support pack, which was never produced. Findings: AF-39, AF-36.

**F-9. A pass at a founder's home.** The first site is the home of one founder. The installer is engaged by the owner. The load test is done by the installer with an uncertified reference at whatever two power levels the sun gave. The reviewer's opinion is adverse on installation evidence, and criterion AC-C16 "passes with findings". The inspection drill could not be done, and a signed record says why. Every hard-fail criterion concerns software and is met. The founders publish that the pilot met its acceptance criteria, and the public page's five targets are also met. Findings: AF-14, AF-15, AF-17, AF-45, AF-86.

**F-10. Hourly figures built on displaced energy.** The gateway reads the register two seconds after each boundary, as scheduled. The normalisation rule takes the last reading at or before the boundary, which is one poll period old. With a poll period equal to the slot, each slot's energy is displaced by almost a whole slot. Both clocks can also sit a quarter of an hour early without tripping a rule. Monthly totals are correct. An hourly matching share computed from these intervals is wrong at dawn and dusk and carries no flag. Findings: AF-42, AF-43, AF-75.

**F-11. A restore that forks the anchored log.** The database host is lost between two backups. The restore rebuilds relational state in eleven steps, by applying every re-imported log entry and stored object through the normal path. One module does not rebuild its state byte for byte, or approvals made inside the copy lag are replayed in another order, which the design itself records as not recoverable (doc 05a §15, ED-09). The rebuilt log no longer matches the last anchored checkpoint. The two founders then declare a gap or re-sign the lost acts. Both are exception events for which the verifier has no verdict of its own. Findings: AF-80, AF-23.

**F-12. Two builds from two documents.** One founder implements passed rule decisions as one set root, following doc 05a §4.4. The other writes the verifier from doc 06a §2.5, which has one record per rule. The scope of the personal signature differs between doc 05 and doc 05a in the same way. Each implementation passes its own tests. The verifier cannot recompute what the server signed, and the difference surfaces after objects have been hashed and anchored, when hashes can no longer be changed. Findings: AF-60, AF-66.

### 6.6 Weaknesses in cross-registry reconciliation

The documents state the central limit themselves: "QWATT must make no claim of preventing double counting across registries" (doc 08 §C.4). The weaknesses are in what the design then builds around that limit.

1. **Almost nothing is observable.** For I-REC(E), QWATT sees exports the holder chooses to upload, in formats nobody has seen; for RENOVA, nothing was found; for the statutory quota registry, what is published per generator is unknown (AF-36). A reconciliation of documents selected by the interested party against records built from that party's earlier uploads is a consistency check on one account.
2. **The verdict words overstate it.** `RECONCILED` and `IN_SYNC` will be read as checks against the registry (AF-36). The same applies to `SECOND_PERSON_CHECKED`, where the second person is the other founder (AF-35).
3. **The mirror cannot authenticate its inputs.** A forged or superseded upload becomes a signed, anchored QWATT statement about another body's registry, and identifiers may be displayed publicly before the registry's terms are read (AF-35).
4. **The fail-closed rule does not close on anything external.** It is either satisfied by the owner's declaration or blocks every certificate-facing site, depending on how two internal rules are read against each other (AF-04).
5. **QWATT's only legal-level control of its own is a declaration of unverified weight** (AF-37).
6. **QWATT can itself be the second registry.** The `ATTRIBUTE_ASSIGNED` record is the clearest cross-registry risk in the design, because QWATT creates it (AF-01). Publishing energy-denominated statements before the compatibility question is answered is the second (AF-02).
7. **QWATT's holds can decide outcomes by default** (AF-39).
8. **Hours are assigned to certificates that carry none.** Which hours a date-level certificate covers is decided by QWATT's position rule; another holder can assert the same hours elsewhere (AF-74).
9. **The machinery is specified ahead of the rules.** Thirteen states, 21 transitions and eleven port operations rest on rules read as search summaries (AF-40, AF-06).

What a credible Version 2 keeps: the claim-status declaration, the labelling rules, the rule that an external state is entered only on a registry document, and a plain statement of what is observable per registry and by whom. Everything else waits for a written answer from the Issuer.

### 6.7 Weaknesses in carbon accounting

The arithmetic of doc 07 is correct in every worked example. The weaknesses are in basis, meaning and use.

1. **The normative basis was not read.** The Scope 2 Guidance, the ISO texts and the Chilean resolution on factors were not opened by the study or by this review; the instrument hierarchy is from memory [R4:M1]; one open rule changes the location-based result (AF-26).
2. **Two constructions produce a market-based-looking figure with no instrument.** The supply portfolio intensity with its "hourly disclosure" use (AF-27), and the `ATTRIBUTE_ASSIGNED` share that enters the headline matched figure (AF-01).
3. **The use codes do not close.** `INTERNAL_ANALYTICS` is undefined and admits every factor type and every unverified value (AF-28).
4. **Factor selection is undetermined.** Several official series conflict; no rule chooses publisher or resolution; the unit label is CO2e whatever the gases (AF-71).
5. **QWATT would publish its own factors.** An hourly grid factor computed by QWATT from unidentified per-fuel inputs, with no tolerance against the official figure (AF-73).
6. **The avoided-emission estimate is a claims risk whatever its labels** (AF-72). The generation-intensity variants output the "zero" the guardrails forbid (AF-89).
7. **No consumption data exists**, and the consumption side has no evidence chain (AF-70).
8. **The matching engine has gaps across bases, corrections, period closing and timing**, and one worked vector (AF-75). Reproducibility is claimed more widely than it can be delivered (AF-76).
9. **Governance.** QWATT chooses the factor, sets the method and reviews itself; practitioner review comes after outputs may have been shown (AF-77). The guardrails are proposals, and the repository carries the wording they forbid (AF-78).
10. **Placement.** The whole module sits on the first pilot gate although the pilot commits to one multiplication (AF-30).

The smallest defensible carbon scope for Version 2 is one location-based calculation as a pure function, a factor record that cannot be overwritten, and a calculation-run record. Every other method stays a definition.

### 6.8 Unnecessary engineering complexity

**What Version 1 specifies.** Counts are the engineering specialist's, taken from the documents by script or by reading, and sampled at challenge.

| Item | Version 1 specifies | Today (basis commits) |
|---|---|---|
| Server modules | 16 (doc 05a §2.4) | Separate scripts; no server |
| Deployment nodes | 22 (doc 05a §11.2) | 9 systemd units on 2 hosts (QWATT:ops/deploy/) |
| Database tables | 79 in table rows, at least 6 more in text (doc 05a §4) | No database |
| Exclusion constraints; named trigger rules | 12; about 15 | None |
| API operations | About 110, plus 14 static feed paths (doc 05a §5) | 1 loopback endpoint |
| Event types | 94 in 17 groups (doc 05a §6.2) | None |
| Validation rules | 32 deterministic and 5 detectors (doc 06a) | 4 gates, 31 pinned cases |
| State machines | About 10, including a certificate tracking record of 13 states and 21 transitions (doc 08 §B.3) | None |
| Registry port | 11 operations, 3 adapter types (doc 12 §3) | None |
| Calculation methods | 8 (doc 07 §3) | None |
| Screens | 34 in 5 interfaces (doc 05 §12) | 6 static pages |
| Test layers | 15 (doc 05a §10.1) | 719 cases in 29 files |
| Monitored signal families; recurring drill types | 17; 9 (doc 05a §13.1, §12.4) | A watchdog and one outside check |
| Key custody classes | 12 (doc 11 §7) | 3 anchoring keys, relay and governance keys |
| Roles | 11 (doc 11 §2) | None |
| Document set | 313,593 words in 16 files | — |
| Code | — | About 44,300 lines of JavaScript, of which about 15,600 are tests; 1,192 lines of Rust |

**Effort.** No document states one. The specialist's two crude methods give 150 to 300 person-weeks by component breakdown and 35 to 92 calendar weeks at the repository's past pace. They disagree by about a factor of two and neither confirms the other. Both are the auditors' unverified estimates. The subset the first pilot gate requires is about 90 to 175 person-weeks by the first method (AF-29, AF-30).

**Where the complexity comes from.** The brief asked for fourteen layers, five interfaces and a complete certificate state machine, and Version 1 answered every instruction. Doc 05 says so: Version 1 "is not a build plan", and §14.1 lists what is "expected to wait or be cut". The fault is not that the reference design is large. It is that the pilot gate inherits most of it (AF-30), that nothing is marked item by item (AF-29), and that several layers are specified to implementation depth on rules nobody has read (AF-40). Two decisions upstream of the specification add to it: the options analysis did not cost the incremental path that adds only what the three stated deficits need (AF-81), and engineering is not conditioned on the cheap external tests that decide whether half the layers are needed (AF-31).

**What can go for the pilot, and what replaces it.**

| Element | Replacement | Finding |
|---|---|---|
| Matching engine, allocation ledger, seven of eight calculation methods | One location-based calculation as a pure function | AF-30 |
| Eligibility, certificate tracking, registry port | A claim-status declaration and a free-text external reference | AF-40 |
| Counter positions and dispositions | A lot by period, superseded on correction | AF-79 |
| Five statistical detectors; rules the site cannot evaluate | About twelve deterministic rules | AF-85, AF-48 |
| Identity provider, sessions, step-up, 34 screens | A command-line signing tool; static status pages | AF-90 |
| Monthly partitioning, row-level security, a schema per module | One schema, plain tables | AF-82 |
| Restore by byte-for-byte re-import | Daily anchor, re-ingest, re-sign under a published restore record | AF-80 |
| Ten-year object lock; managed key service as a precondition | Versioning, a lock of 30 to 90 days, a second copy; an encrypted key file described as such | AF-34 |
| Hourly two-host anchoring, voiding, stand-in procedure | One checkpoint a day | AF-69 |
| Two-slot signed gateway updates, secure element | Update by hand at a visit | AF-32 |
| Three deployed environments | One deployed; the others local and in CI | AF-33 |
| Fifteen test layers, mutation threshold, 100-site load test | Clean-clone test equal to CI, conformance vectors, a model test of lot arithmetic, load at ten times the pilot | AF-83 |
| A 300,000-word normative set | A frozen Version 1, and a Version 2 of 25,000 to 30,000 words with generated tables | AF-61 |
| The testnet contract kept as a "frozen experiment", with its relay and governance keys, event archive and SDK upkeep | Option A of doc 09 §4.2: pause, archive, and keep the reference model and tests in CI as an offline reference | AF-05 |
| Supply portfolio intensity; operational and lifecycle generation-intensity outputs; a QWATT-computed hourly grid factor; the avoided-emission method | Definitions only | AF-27, AF-89, AF-73, AF-72 |

**The smallest credible build.** It answers the pilot's question and nothing else.

| Aspect | Smallest credible build |
|---|---|
| Kept | The protocol core reduced to one canonical form; the Modbus adapter; the gate engine and its cases; the simulator; the anchoring account with its two services; the static verification pages |
| Fixed first, in existing code | No host-clock value inside a hashed record; no clamping of negative differences; `npm test` on a clean clone equal to CI; `main` protected; the outside check failing when unconfigured |
| Added | A gateway agent with a signed, hash-linked spool; a private raw-evidence store; one PostgreSQL database; about twelve rules; lots by period with two personal signatures; one evidence package in public and confidential variants; one offline verifier that recomputes from raw evidence; one location-based calculation; one daily checkpoint with a second anchor that survives a reset; an operator command-line tool |
| In numbers | 5 modules instead of 16; 15 to 20 tables instead of about 85; an ingestion endpoint, a status endpoint and 10 to 15 commands instead of about 110 operations; 3 state machines; 2 hosts, a managed database and one storage provider; 5 keys plus the third |
| Effort | 30 to 60 person-weeks by the same component method: an unverified estimate, about one fifth of Version 1 |
| What it cannot claim | Anything about certificates, registries, matching, buyers or scale. Version 1 cannot claim those either; it only specifies them |

The auditors do not recommend building more than this before the first physical reading, and do not recommend adding to it any control from the register that needs software. The register's most valuable additions are procedural: a display photograph (AF-11), an outside holder of roots (AF-22), a written assistant policy (AF-16), a four-item procurement gate (AF-10) and a reading sprint (AF-06).

## 7. What the design gets right

Short, and limited to what was checked.

1. **It refuses the claim that would do most harm.** Certificate issuance by QWATT is rejected with reasons, and the hazard to the site owner is stated: a QWATT certificate "could cost a site owner access to the recognised scheme" (doc 04 §2.2, §6).
2. **It states the limits of double-counting control.** "QWATT must make no claim of preventing double counting across registries" (doc 08 §C.4). External states are entered only on a document from the registry, never by timer or operator override (doc 08 §B.5).
3. **It states the limits of cryptography.** Doc 09 opens by saying the design "shows nothing about whether a meter was right"; "'Verified' is not a verdict" (doc 09 §9.5); key validity is decided by anchored inclusion, not by a time the signer writes (doc 09 §7.2).
4. **It reduces the on-chain footprint to one hash**, ending the per-batch energy value written today (doc 09 §4.1; QWATT:anchor/tx.js:99), and calls a public ledger "beneficial, not necessary" (doc 09 §3.3).
5. **The energy method is the correct one.** Register difference only; "No interpolation is applied" (doc 06 §5.4, N-2); gaps become coarse intervals and are not filled; integer accounting throughout. The arithmetic of 34 rule cards, the doc 06 examples and every doc 07 example recomputed without error.
6. **The limits of validation are written down before results.** Doc 06a §9 and doc 13 §3.4 list a fabricated stream that obeys physics, constant bias, a bus emulator and looped grid energy as not expected to be caught, and a test whose expected result is "not detected" is never counted as a pass (doc 10 §8.1).
7. **The founders' own planned kit is downgraded.** The DC-coupled hybrid is rated "T1 as specified" (doc 06 §3.10), and a PV-only site is taken as the reference configuration.
8. **The market-based method cannot be fed by QWATT's own records.** "A QWATT allocation or evidence statement without (a) gives Q_k = 0" (doc 07 §3.2). No factor backs a location-based use until read at the official source (doc 07 §6.1, §6.2). Import and export are never netted (doc 07 §3.0, CB-1).
9. **It does not call the founders independent.** A founder's signature "will be shown as QWATT's, whatever role was exercised"; there is no single-person fallback (doc 11 §6.1, SOD-10); without an engaged reviewer the live-pilot gate stays closed (doc 13 §8.2).
10. **It rejects fashionable infrastructure with arithmetic.** "At 100 sites the mean write rate is under seven readings per second" (doc 05a §1.4). No microservices, broker, time-series database or orchestration.
11. **It reports today's state against the project's interest.** Doc 02 and doc 11 §1 document the unnamed third signer, approvals that are not signatures, the unprotected branch, the exposed key and the misleading public wording, line by line. Sixty of 61 sampled repository citations were supported at the cited line.
12. **It is internally navigable.** 1,314 cross-references resolve; retrieval status is carried per source; fact-check corrections were applied in every row traced; no internal record is labelled as a certificate.

These strengths are the reason the review could be done at all. They do not offset the findings: a design that describes its gaps accurately still has them.

## 8. Audit conclusion

Five questions, each answered separately. "Suitable" means suitable as written. "Suitable with conditions" means suitable once the listed conditions are met, without redesign. "Not suitable" means that meeting the conditions amounts to replacing part of the plan or that a precondition lies outside QWATT's control and is unmet.

### 8.1 Synthetic testing: Suitable with conditions

| Aspect | Conclusion |
|---|---|
| Specialists | Five said suitable with conditions (L1, L3, L4, L5, L6). Two said suitable (L2, L7), on the ground that synthetic testing depends on no external fact |
| Decision | Suitable with conditions. The two unconditional views are right that no regulatory dependency arises. The conditions concern what the tests would fix permanently and what their results would be called |
| Reasons | Normalisation, integer accounting, rule arithmetic, the log and the checkpoint are specified well enough to build and attack. The existing pipeline already runs on synthetic data. But hashes cannot be changed after objects are written, the first gate inherits layers that should wait, and a 100 % detection result against vectors written by the same process measures self-consistency |
| Conditions | (1) Gate PG-A cut to the pilot core: no matching tests, no detectors, one calculation (AF-30). (2) The boundary rule, the poll-period bound and the clock limits settled, with off-boundary vectors (AF-42, AF-43). (3) The cryptographic profile and the anchor validity rules fixed before any object of the new profiles is hashed (AF-62, AF-66). (4) `ATTRIBUTE_ASSIGNED` removed and the doc 07 §8.8 and §3.8 examples not used as conformance vectors (AF-01, AF-27). (5) Results labelled as self-consistency with "vectors written inside QWATT", expected results committed before runs (AF-48, AF-50). (6) The assistant policy written (AF-16). (7) Every numeric parameter carries its status (AF-58). (8) The registry walk-through with a fictitious registry is never reported as registry evidence |
| Evidence that would change the verdict | To "Suitable": the eight conditions closed in a tagged revision. To "Not suitable": a decision to keep the first gate as written, which would make synthetic testing wait for most of the build |

### 8.2 Controlled physical pilot: Not suitable as written

| Aspect | Conclusion |
|---|---|
| Specialists | Five said suitable with conditions (L1, L2, L3, L4, L7). Two said not suitable (L5, L6) |
| The disagreement | It is about a threshold, not about facts. All seven agree on what is wrong. The five conditional views each list conditions from one lens. L5 holds that a pilot passed under the plan as written would not be evidence an outsider could rely on. L6 holds that the plan as written waits one to three years for software and asks more operation than two people have delivered |
| Decision | Not suitable as written. Taken together, the conditions of the five conditional views replace the pass rule (AF-14), the site rule (AF-17), the reviewer arrangement (AF-15), the target tier (AF-09), the first gate and the build scope (AF-29, AF-30), the anchoring arrangement (AF-21, AF-22) and the legal basis (AF-07, AF-08). A plan that must change in all of those is not the same plan with conditions attached. The lead auditor therefore sides with L5 and L6 on the verdict and with the other five on the remedy |
| Reasons | (1) The measurement chain is unconfirmed and the plan's own expected outcome for the identified site is T1 (AF-10, AF-47). (2) No control ties recorded totals to the sealed meter after commissioning, and no independent ceiling exists behind the meter (AF-11, AF-13). (3) The pass rule's physical failure routes all have exits held by the founders (AF-14). (4) No legal person, counsel's answer or confirmed commencement date stands behind household data, and the storage lock cannot be undone (AF-08, AF-34). (5) Legacy units and wording are still public while external enquiries start at once (AF-05). (6) The build the gate requires has no estimate and is far beyond the pilot's needs (AF-29, AF-30, AF-32). (7) The outside time bound will not survive a reset (AF-21) |
| What would be suitable with conditions | A reduced pilot: the build of section 6.8; a PV-only site owned by neither founder, or a founder's site run openly as a field trial capped at T2 with no claim; the corrective actions of section 9.1 closed and evidenced. This is a pilot of the measurement method only. It tests nothing about registries, certificates, matching or buyers |
| Evidence that would change the verdict | To "Suitable with conditions": a revised doc 13 in which the pass rule, site rule, gate PG-A and readiness list carry the section 9.1 actions; the four-item procurement gate closed in writing; counsel's written answers and a named legal person; bench readings from one physical meter. No single item suffices |

### 8.3 External assurance: Not suitable

| Aspect | Conclusion |
|---|---|
| Specialists | All seven: not suitable |
| Reasons | There is no measured population to test: no physical meter has been read and no threshold is fitted. There is no responsible legal person, no fixed criteria, no assurance level, no materiality and no uncertainty statement (AF-54). The criteria would be QWATT's own method with tolerances fitted inside the period (AF-44, AF-52). Controls have not operated for any period. No accreditation scope covering this subject was identified (AF-51). The normative text is too large and still contradicts itself in places (AF-60, AF-61). The carbon method's basis is unread (AF-26) |
| Conditions before the question can be asked again | A completed reduced pilot with its report; the section 9.2 actions closed; a candidate body's written statement of the engagement type it would offer |
| Evidence that would change the verdict | An engagement letter from a verification body naming subject, criteria and assurance level, after it has seen pilot data. Agreed-upon procedures on a narrow assertion is the realistic first step; reasonable assurance is not in sight |

### 8.4 Recognised registry integration: Not suitable

| Aspect | Conclusion |
|---|---|
| Specialists | All seven: not suitable |
| Reasons | No scheme, registry or Issuer document was read at source, and none of those parties has been contacted (AF-06; doc 12 §9.1). Whether an Issuer accepts this measurement basis at all is unknown (AF-47). Whether QWATT's own records are compatible with the scheme's declaration is unknown, and the design publishes by default (AF-02). The design contains a competing instrument (AF-01). Legacy units and issuance vocabulary are public (AF-05). What QWATT could observe of any registry is almost nothing (AF-36). QWATT holds no accredited role |
| Conditions before any approach | Section 9.3 |
| Evidence that would change the verdict | The Issuer's written answers to the compatibility question and the four descriptor questions, on specimens, after the Code and the country report have been read; counsel's opinion; and a registrant who is not a founder. Even then the realistic outcome is evidence handed to a registrant, not integration |

### 8.5 Commercial certificate issuance: Not suitable

| Aspect | Conclusion |
|---|---|
| Specialists | All seven: not suitable |
| Reasons | The study rejects it, correctly (doc 04 §6, ADR-001 as proposed). QWATT is not an Issuer and holds no accreditation. It has no independence from the records it would certify, no legal entity, no physical data, no production environment and two people without on-call cover (AF-33, AF-54). The measurement chain's top tier does not bound overstatement (AF-09) |
| Conditions | None. No set of corrective actions in this report leads to this use |
| Evidence that would change the verdict | None foreseeable within the planning horizon of the study. The auditors recommend that this verdict be treated as settled, and that the residual mechanisms which resemble issuance be removed so that the verdict is true of the design as well as of the intention (AF-01, AF-05, AF-84) |

## 9. Corrective actions required before each next stage

Owner roles are proposals. "Both founders" means a signed joint act. Each action names the evidence that closes it; an action with no evidence is open.

### 9.1 Before a physical pilot

| No. | Action | Finding(s) | Owner role | Evidence of closure |
|---|---|---|---|---|
| P-01 | Remove `ATTRIBUTE_ASSIGNED`, `M_assigned` and "attributes transferred" from the design | AF-01 | Both founders | Version 2 text; the identifier absent from schema, API and tests |
| P-02 | Reverse the publication default: no public energy-denominated statement for a site that is or may be registered in a recognised scheme | AF-02 | Both founders | Revised doc 09 and doc 13 gate; specimen package showing private delivery |
| P-03 | Withdraw the legacy material: pause the contract, publish a legacy notice, correct `stellar.toml`, mark superseded files, extend the wording test | AF-05, AF-78, AF-86 | Founder who holds the repository and contract keys | Commit hashes; pause transaction; notice URL; test output |
| P-04 | Constitute or name the legal person that is operator and data controller | AF-07, AF-08, AF-54 | Both founders | FD-10 closed in a signed record |
| P-05 | Obtain one scoped legal opinion: legacy units and wording, nature of an evidence statement, consent against append-only storage, key-signed declarations, commencement of the amended data-protection law | AF-07, AF-08, AF-37, AF-41 | Chilean counsel, engaged by the legal person | Written opinion, hash recorded |
| P-06 | Read at source the texts the pilot depends on: Ley 21.855, Ley 19.628, the SEC net-billing instruction, the metering requirements | AF-06, AF-08 | Founder leading external engagement | Stored copies with hashes; register re-tagged |
| P-07 | Close the four-item procurement gate: named meter with certificate and register map; laboratory quotation; authorised installer's written agreement; named site | AF-10, AF-46 | Founder leading engineering | Four documents on file before any other pilot spending |
| P-08 | Read one bench meter for two to four weeks with the existing adapter | AF-32, AF-48 | Founder leading engineering | Log of register step, wrap, reset, drift and link loss |
| P-09 | Fix the site rule: a site owned by neither founder for the live pilot; a founder's site only as a field trial capped at T2 with no claim | AF-17, AF-47 | Both founders | TV11-02 answered; revised doc 13 §5.1 and doc 06 §3.9 |
| P-10 | Add the display-register closure and require it for T3 | AF-11 | Founder leading engineering; reviewer performs | Revised AC-C2; photographs with time reference at each visit |
| P-11 | Add the implied-consumption flag, the repeated inverter-off test and one site energy balance with instruments the owner does not control; obtain twelve months of actual bills before the site is selected and ask the distributor in writing what a customer can obtain | AF-13, AF-09, AF-49 | Reviewer performs; founder leading engineering specifies | Revised doc 13 §5.8; reviewer's readings; bills and the distributor's reply on file |
| P-12 | Remove `bound` as a route to T4; make T3 require a commissioning signer independent of the owner as well as of QWATT | AF-09, AF-12 | Both founders | Revised doc 06 §3.9 and tier computation |
| P-13 | Rewrite the pass rule: reviewer's opinion decides; load test outside limit fails; no waiver of the inspection drill; criteria hash-committed before commissioning | AF-14, AF-45, AF-52 | Both founders, with the reviewer | Revised doc 13 §5.10 and §5.11; anchored hash of the criteria |
| P-14 | Split the outside functions between two parties; reviewer nominated by a body the founders do not control; publish engagement terms | AF-15 | Both founders | Two engagement letters; nomination record; relationship declarations |
| P-15 | Write and sign the assistant policy; pass a signature-acquisition test from the assistant's real account; approval keys on touch-required tokens | AF-16, AF-25 | Both founders | Signed policy; test record; TV11-06 answered |
| P-16 | Cut gate PG-A and the build to the pilot core, with an item-level build list, effort ranges and a ceiling; compare the incremental option of AF-81 with the monolith by effort and by what an outsider can verify | AF-29, AF-30, AF-31, AF-79, AF-81, AF-82, AF-83, AF-85, AF-90 | Both founders | Build list and options comparison in Version 2; revised doc 13 §3.6 and §8.2 |
| P-17 | Specify and trial one reset-independent anchor; record the network instance in checkpoint evidence | AF-21 | Founder leading engineering | Proof file verified by an outside party in a reset rehearsal |
| P-18 | Name an outside holder of the trust roots and weekly checkpoint hashes; mirror the feed to a host the organisation owner does not administer | AF-22 | Both founders; reviewer as holder | Countersigned dated list; mirror address |
| P-19 | Specify every exception event, its signers and the exact verifier output; add a verdict below CONSISTENT | AF-23, AF-63, AF-80 | Founder leading engineering | Table in doc 09; test packages containing each event |
| P-20 | Fix the cryptographic profile, the anchor validity rules, the boundary rule and the clock limits before any new-profile object is hashed | AF-42, AF-43, AF-62, AF-66 | Founder leading engineering | Vectors committed; RFC texts registered as read |
| P-21 | Reduce operations to what two people can run: two hosts, managed database, one checkpoint a day, weekly approvals, at most six alerts, three drills done | AF-33, AF-34, AF-69 | Both founders | Runbook; drill records; three months of alert log |
| P-22 | Sign a continuity note; add a second organisation owner; put removal, data return and deletion clauses in the site agreement | AF-55, AF-39 | Both founders; counsel for clauses | Signed note; account settings; agreement text |
| P-23 | Treat the household as identified: consent to exactly what is shown; body hashes only; salts outside long locks | AF-67, AF-08 | Both founders; counsel reviews consent | Consent text; revised doc 09 §5.2 |
| P-24 | Reword labels that state more than the system knows: gateway signature raises no tier; "computed" labels say whose attributes; "reproduction with QWATT's verifier" | AF-18, AF-24, AF-65, AF-87 | Founder leading engineering | Revised docs 09, 11 and 13 §9 |
| P-25 | Keep all carbon and matching output inside QWATT; one location-based run on a hypothetical or primary-read factor | AF-26, AF-28, AF-30, AF-70 | Both founders | Revised doc 13 §5.8; no carbon field in any package |
| P-26 | Put the authorship disclosure in every document header and correct doc 19's definitions | AF-19, AF-20, AF-57, AF-88 | Both founders | Regenerated doc 19; header text; founders' signed statement of what they read |
| P-27 | Reconcile the recorded contradictions and publish the decision and open-question registers | AF-59, AF-60 | Both founders | Docs 17 and 18; contradictions (a) to (g) closed |
| P-28 | Add the funding programme to the conflict register and record the third signer's relationships and purpose | AF-56, AF-53 | Both founders | Conflict row; holder's signed declaration |

### 9.2 Before external assurance

| No. | Action | Finding(s) | Owner role | Evidence of closure |
|---|---|---|---|---|
| A-01 | Complete a reduced pilot and publish its report with every limit of doc 13 §9 | AF-14, AF-52 | Both founders | Report; reviewer's signed opinion |
| A-02 | Write a one-page assertion template: subject, period, quantity, criteria version, tier | AF-54 | Both founders | Template adopted before the period it covers |
| A-03 | Freeze criteria and tolerances before the period; set an acceptance window for fitted parameters | AF-44, AF-48, AF-54 | Founder leading engineering; reviewer signs | Hash of criteria dated before the period |
| A-04 | Obtain an uncertainty statement for the reported quantity from the laboratory or reviewer; set a minimum for the load-test reference | AF-45, AF-46, AF-54 | Accredited laboratory or reviewer | Signed statement naming the register calibrated |
| A-05 | Ask a candidate verification body what engagement it would offer and whether it would sign inside a client system | AF-51, AF-54 | Founder leading external engagement | The body's written reply |
| A-06 | Separate the review opinion from the authorization axis; drop `verified by accredited body` until a body and scope exist | AF-51 | Both founders | Revised doc 06 §5.11 and doc 11 §3 |
| A-07 | Run the proposed change controls for three months and keep the records; protect `main` | AF-54, AF-83 | Both founders | Review log; branch settings |
| A-08 | Obtain an outside sealed vector set with a stated pass rule, and an outside recomputation written from the published format | AF-18, AF-50, AF-76 | Outside vector author; reviewer or contractor | First-run result reported by the outside party |
| A-09 | Commission an external security design review and a penetration test whose high findings cannot be waived by the founders alone | AF-68, AF-64 | External security reviewer | Report; published view on any accepted finding |
| A-10 | Read the Scope 2 Guidance, the Corporate Standard and the Chilean factor resolution; then commission the practitioner review, before any carbon output is shown outside | AF-26, AF-71, AF-77 | Founder leading external engagement; practitioner | Quotations with page numbers in doc 07; practitioner's report |
| A-11 | Reduce the normative set to one small frozen scope with generated tables | AF-61, AF-58 | Both founders | Version 2 word count; machine-readable tables in the repository |
| A-12 | Obtain one human review of the governance and pilot documents by a person with verification-body or metering experience | AF-19 | Both founders | Reviewer's signed note and relationship declaration |

### 9.3 Before any registry approach

| No. | Action | Finding(s) | Owner role | Evidence of closure |
|---|---|---|---|---|
| R-01 | Complete the reading sprint: about fifteen primary documents, stored with hashes | AF-06 | Founder leading external engagement | Register re-tagged; docs 04, 08 and 12 revised against the texts |
| R-02 | Complete P-01, P-02 and P-03 first: no competing instrument, no public statements, no legacy units | AF-01, AF-02, AF-05 | Both founders | As P-01 to P-03 |
| R-03 | Put the compatibility question and the four descriptor questions to the Issuer in writing, with specimens | AF-02, AF-31, AF-47 | Founder leading external engagement | The Issuer's written reply |
| R-04 | Fix the stop thresholds before the conversations, including a payer-only stop for the certificate-facing branch | AF-03, AF-31 | Both founders | Signed thresholds dated before the first conversation; revised ADR-001 |
| R-05 | Split Model B into measurement evidence for self-generation reporting and certificate-facing support; carry the second as a hypothesis | AF-03 | Both founders | Revised doc 04 §6 |
| R-06 | Resolve the fail-closed rule or stop calling it fail-closed on external status; walk it through one real registrant account | AF-04 | Founder leading engineering | Revised doc 08 §A.6; walk-through record |
| R-07 | Rename verdicts, eligibility results and class names so that none reads as the scheme's | AF-36, AF-38, AF-84 | Both founders | Revised docs 08 and 12 |
| R-08 | Show no external certificate identifier or state publicly until registry terms are read and a verification route exists | AF-35 | Both founders | Registry Operator's reply on TV12-07 and TV12-14 |
| R-09 | Take the owner's declaration under a signature form counsel confirms | AF-37 | Counsel; both founders | Opinion; declaration form |
| R-10 | Add a release and an owner exit so that a QWATT hold never decides an outcome by default | AF-39 | Founder leading engineering | Revised doc 08 §C.7 and doc 12 §4.1 |
| R-11 | Have a registrant who is not a founder | AF-17 | Both founders | Signed service agreement |
| R-12 | State what is observable per registry and by whom on one page; drop mirrors with no identified document type | AF-36, AF-74 | Founder leading external engagement | Opening table of doc 12 |

### 9.4 Not to be done at all

"At all" means within the study's planning horizon, or until the stated outside condition is met. No item here should be built on the founders' judgement alone.

| No. | Not to be done | Finding(s) | Owner role | Evidence of closure |
|---|---|---|---|---|
| N-01 | Any QWATT record that assigns generation or its attributes to a named party without a certificate from a recognised scheme | AF-01 | Both founders | Absent from Version 2 |
| N-02 | Certificate issuance, or any new on-chain unit, asset or contract denominated in energy | AF-05; section 8.5 | Both founders | ADR-001 adopted with this wording |
| N-03 | The avoided-emission estimate as a built method | AF-72 | Both founders | Method removed from the built matrix; FD-08 taken |
| N-04 | A QWATT-computed hourly grid emission factor | AF-73 | Both founders | Method absent from Version 2 |
| N-05 | The supply portfolio intensity and the hourly-disclosure use; operational and lifecycle generation-intensity outputs | AF-27, AF-89 | Both founders | Removed from doc 07 §3 and §5 |
| N-06 | T4 by a one-sided bound | AF-09 | Both founders | Removed from doc 06 §3.9 |
| N-07 | A founder's home as the live pilot site, or the DC-coupled kit as a measurement pilot | AF-17, AF-47 | Both founders | Revised doc 13 §5.1 |
| N-08 | A ten-year storage lock on household data, or any lock longer than counsel has approved | AF-34, AF-08 | Both founders | Storage configuration record |
| N-09 | The certificate tracking state machine, the registry `api` adapter and the RENOVA and statutory mirrors, until the Issuer or registry has answered in writing | AF-40, AF-36 | Both founders | One-page outline in Version 2 |
| N-10 | The matching engine and allocation ledger, until a consumer with real interval data and a registry-backed use exists | AF-30, AF-70, AF-75 | Both founders | Absent from every pilot gate |
| N-11 | For the pilot: a web application, an identity provider, partitioning, row-level security, byte-for-byte restore tooling, hourly two-host anchoring, two-slot gateway updates, a 100-site load test, a mutation threshold | AF-69, AF-80, AF-82, AF-83, AF-90, AF-32 | Founder leading engineering | Build list marks each as deferred or deleted |
| N-12 | The label `verified by accredited body`, and any label containing "independent" for an act the founders or their code performed | AF-51, AF-18 | Both founders | Revised doc 11 and doc 13 §9 |
| N-13 | Citing this report, the study's fact-check or its internal reviews as independent or third-party assurance | AF-19 | Both founders | Header disclosure in every document |
| N-14 | Any statement outside QWATT that rests on a snippet-level or memory-level fact | AF-06, AF-57 | Both founders | Rule in doc 03 §1.5 applied to agreements, applications and pages |

## 10. Questions the auditors could not answer

| No. | Question | Why it matters | Information that would answer it |
|---|---|---|---|
| Q-01 | Does the Issuer for Chile treat a QWATT evidence statement, checkpoint or package as "another certificate or similar instrument"? | Decides whether a registrant can use QWATT at all (AF-02) | The Code in force read at source; the Issuer's written reply on specimens |
| Q-02 | Does any Issuer accept a class-declared sub-meter that is not a settlement meter, at which point, gross or net, AC or DC? | Decides whether the measurement basis has any use beyond method development (AF-47) | The Issuer's written reply to the TV06-01 questions |
| Q-03 | Is the amended data-protection law in force now, or from October 2027? | Decides the legal regime of the first household reading (AF-08) | Ley 21.855 as published in the Diario Oficial |
| Q-04 | Who owns the planned pilot home, and what is each founder's relationship to it? | Decides whether the site can carry any tier above T2 (AF-17) | The founders' answer to TV11-02 |
| Q-05 | What can the AI assistant's account do on each host that can invoke a signing key? | Decides whether any second signature is a control (AF-16, AF-25) | Host account and sudo configuration; the answer to TV11-06; a signature-acquisition test |
| Q-06 | Do a suitable meter, an accredited laboratory offering per-serial calibration, an authorised installer and a qualifying site exist and at what cost? | Decides the reachable tier and the pilot budget (AF-10) | The four documents of action P-07 |
| Q-07 | Can a customer or an authorised third party obtain interval data, or only bills, from the distributor? | Decides whether any external reference exists (AF-49, AF-70) | The distributor's written reply; twelve months of bills for the candidate site |
| Q-08 | Will anyone pay for the evidence, and how much? | Decides whether the certificate-facing branch is worth any design (AF-03) | Doc 04 §7.4 tests 5 and 6, against thresholds fixed beforehand |
| Q-09 | Who is the third signer, who proposed them, and does one person hold both third keys? | Decides what the "2-of-3" claim means (AF-53) | The holder's signed declaration; the answer to TV11-01 |
| Q-10 | Do the keys of the legacy issuers still exist, and who holds the outstanding units? | Decides what withdrawal can actually achieve (AF-05) | The founders' key inventory; a ledger query at the time of withdrawal |
| Q-11 | When was the key exposed on 7 December 2026 first at risk? | Bounds which existing anchors are suspect (AF-63) | Host and repository logs; the answer to TV11-21 |
| Q-12 | What do the funding programme's statements of work require, and who assesses them? | Decides the weight of the conflict (AF-56) | The statements of work (TV02-09) |
| Q-13 | What does the live website show today? | The only public surface was reviewed from source (AF-41) | Opening the site and comparing with the deployed commit (TV02-01) |
| Q-14 | Does any accreditation scope in Chile cover renewable-electricity generation evidence? | Decides whether accredited verification is reachable (AF-51, AF-54) | INN's register; a candidate body's reply (TV11-08) |
| Q-15 | Which official emission-factor series must a reporter use, and with which gases? | Decides the location-based figure (AF-71) | The Ministry's method text and HuellaChile's guidance, read at source |
| Q-16 | Do the Stellar rules on operation source and sequence behave as read? | The offline completeness argument depends on it (AF-62) | A trial on throwaway testnet accounts (TV09-23) |
| Q-17 | Can a root or owner account shorten or bypass the storage lock, and does the chosen provider offer the key service assumed? | Decides whether two pilot preconditions are real (AF-34, AF-68) | Provider documentation read at source; a trial bucket (TV10-01) |
| Q-18 | How much time and money do the founders have? | Every scope recommendation in this report assumes a ceiling the founders have not stated (AF-29) | The founders' own figure, set before the build list |
| Q-19 | What have the founders themselves read and approved of the study? | Decides who answers for its statements (AF-19) | A signed statement per document |
| Q-20 | Would the reduced build of section 6.8 take 30 to 60 person-weeks? | The auditors' estimate is unverified and one reviewer's | A work breakdown by the founders, challenged by an engineer with no stake |

## Annex A. Findings and parts of findings not upheld at challenge

**A.1 Whole findings.** None of the 105 specialist findings was rejected in whole. Forty-two were upheld as written and 63 with a correction. Section 1.4 explains how to read that.

**A.2 Parts not upheld.** These statements were made by a specialist, tested at challenge against the documents, and removed. They do not appear in the register.

| Lens key | Statement not upheld | Reason given at challenge | Register |
|---|---|---|---|
| L1-01 | That the certificate-eligibility rule gains something from T4 by `bound` | The eligibility floor is T3; T4 `bound` adds nothing to eligibility | AF-09 |
| L1-05 | That nothing in operation bears on the self-consumed share | One sentence of the consequence was wrong: controls exist at commissioning and in the provisional rules; the gap is the absence of an independent ceiling | AF-13 |
| L1-12 | That the defective solar-position function is an open defect of the plan | Doc 06a §4.10 already says the function "is to be replaced, not accommodated", and readiness item RG-12 requires a pinned algorithm before the live-pilot gate | AF-48 |
| L2-03 | That the documents state a certificate "could never be issued" for the pilot | The quotation was used more strongly than the text; part of the corrective action is already in doc 04 | AF-03 |
| L2-08 | That a mirrored state is shown without qualification | The quoted note was cut short; its full form says the source is an uploaded document "not authenticated by QWATT" | AF-35 |
| L3-08 | That doc 07 builds the avoided-emission estimate on its own initiative | The brief requires the formula; it is disabled by default and labelled; the research also records that separate optional reporting is allowed | AF-72 |
| L4-06 | That the specification has no rule on transaction source or operation count | The checkpoint format is specified as one operation from the anchoring account; the gap is narrower (operation-level source, non-checkpoint transactions, sequence bumps) | AF-62 |
| L5-01 | "Cannot fail" in the title | Too strong: software criteria can fail; the physical routes have exits | AF-14 |
| L5-09 | That the highest label is decided by an interested party | The body's own signature is required and the operator cannot set the label; what the operator decides is whether the scope covers the subject | AF-51 |
| L5-11 | That the stand-in rule contradicts SOD-10 | Scope corrected: the thresholds concern ledger accounts only; lot approvals still need two operator persons | AF-53 |
| L6-01 | That Version 1 "nowhere separates" what is to wait; that the two effort methods cross-check | Doc 05 §14.1 names element groups expected to wait or be cut; the two methods disagree by about a factor of two | AF-29 |
| L6-07 | That the restore would be exercised for the first time in an incident | Drills are scheduled in doc 05a §12.4 and doc 13 DR-09 | AF-80 |
| L6-09 | That the chosen option is a "full rewrite" and the comparison a strawman | Doc 05 §13.1 keeps most existing components as Changed or Reused | AF-81 |
| L6-11 | That the pilot requires the sign-in stack and screens | Doc 13 names none of them; two interfaces are already on the cut list | AF-90 |
| L7-01 | That "no document was read" and that the study "hides" the composition of its sources | 117 sources were fetched and the register publishes statuses; the defect is which sources and how the headline is presented | AF-06 |
| L7-08 | That no ADR text exists anywhere; a count of 265 citations | Fourteen one-row records exist in doc 05a §15 and ADR-001 is stated in doc 04 §6; the count is 241 | AF-59 |
| L7-10 | Item (g) as a contradiction | It is a difference of counting scope that doc 09 EL-03 explains for its own count | AF-60 |
| L7-15 | That mirrored state names in doc 08 breach the vocabulary rule | Doc 08 answers this: the names mirror another body's states and are labelled as such | AF-05 |

**A.3 Severities reduced at challenge.**

| Lens key | From | To | Reason given at challenge | Effect on the register |
|---|---|---|---|---|
| L6-01 | Critical | High | Version 1 does mark part of what is to wait, and "unreachable" rested on the auditor's own estimate, which its cross-check does not confirm. What is established is that no estimate exists and that the first gate inherits most of the specification | AF-29 is High |
| L6-05 | High | Medium | The position model answers an explicit instruction of the brief and carries the pilot's own duplicate-prevention criteria; the finding is a simplification proposal with a real cost | AF-79 is Medium |
| L6-07 | High | Medium | The design can be built and drilled as written; it is a cost and simplification matter to settle before external assurance | AF-80 is Medium |
| L7-02 | High | Medium | The documents already publish the per-stream counts and bar external reliance on unread facts; the remedy of reading the sources is carried at High elsewhere | AF-57 is Medium; AF-06 is High |
| L2-14 | Medium | Low | The documents already announce the cut; what is left is to make it | Merged with L6-13 (Medium): AF-40 is Medium |
| L6-11 | Medium | Low | The pilot plan requires none of the sign-in stack or screens | AF-90 is Low |
| L7-09 | Medium | Low | The source passage is more careful than the finding implied; what is left is one unhedged word | Merged with L2-03 and L7-06 (High): AF-03 is High |

The lead auditor applied each reduction. Where a reduced finding was merged with another, the merged finding takes the highest severity after challenge among its parts.

## Annex B. Lens keys and audit finding numbers

Lens keys identify the specialist findings as submitted. "UC" means upheld with correction; "U" means upheld as written.

| Lens key | Finding | Severity submitted | Challenge | Severity after challenge | Severity in register |
|---|---|---|---|---|---|
| L1-01 | AF-09 | High | UC | High | High |
| L1-02 | AF-10 | High | UC | High | High |
| L1-03 | AF-11 | High | U | High | High |
| L1-04 | AF-12 | High | UC | High | High |
| L1-05 | AF-13 | High | UC | High | High |
| L1-06 | AF-42 | Medium | UC | Medium | Medium |
| L1-07 | AF-43 | Medium | U | Medium | Medium |
| L1-08 | AF-44 | Medium | UC | Medium | Medium |
| L1-09 | AF-45 | Medium | U | Medium | Medium |
| L1-10 | AF-46 | Medium | UC | Medium | Medium |
| L1-11 | AF-47 | Medium | UC | Medium | Medium |
| L1-12 | AF-48 | Medium | UC | Medium | Medium |
| L1-13 | AF-49 | Medium | UC | Medium | Medium |
| L1-14 | AF-85 | Low | UC | Low | Low |
| L2-01 | AF-01 | Critical | UC | Critical | Critical |
| L2-02 | AF-02 | High | U | High | High |
| L2-03 | AF-03 | High | UC | High | High |
| L2-04 | AF-04 | High | UC | High | High |
| L2-05 | AF-05 | High | UC | High | High |
| L2-06 | AF-06 | High | UC | High | High |
| L2-07 | AF-07 | High | U | High | High |
| L2-08 | AF-35 | Medium | UC | Medium | Medium |
| L2-09 | AF-36 | Medium | U | Medium | Medium |
| L2-10 | AF-37 | Medium | UC | Medium | Medium |
| L2-11 | AF-38 | Medium | UC | Medium | Medium |
| L2-12 | AF-17 | Medium | UC | Medium | High |
| L2-13 | AF-39 | Medium | UC | Medium | Medium |
| L2-14 | AF-40 | Medium | UC | Low | Medium |
| L2-15 | AF-84 | Low | U | Low | Low |
| L3-01 | AF-30 | High | U | High | High |
| L3-02 | AF-01 | High | U | High | Critical |
| L3-03 | AF-27 | High | UC | High | High |
| L3-04 | AF-26 | High | U | High | High |
| L3-05 | AF-28 | High | U | High | High |
| L3-06 | AF-70 | Medium | U | Medium | Medium |
| L3-07 | AF-71 | Medium | UC | Medium | Medium |
| L3-08 | AF-72 | Medium | UC | Medium | Medium |
| L3-09 | AF-73 | Medium | U | Medium | Medium |
| L3-10 | AF-74 | Medium | U | Medium | Medium |
| L3-11 | AF-75 | Medium | UC | Medium | Medium |
| L3-12 | AF-76 | Medium | UC | Medium | Medium |
| L3-13 | AF-77 | Medium | U | Medium | Medium |
| L3-14 | AF-78 | Medium | UC | Medium | Medium |
| L3-15 | AF-89 | Low | U | Low | Low |
| L4-01 | AF-21 | High | UC | High | High |
| L4-02 | AF-22 | High | UC | High | High |
| L4-03 | AF-23 | High | U | High | High |
| L4-04 | AF-24 | High | U | High | High |
| L4-05 | AF-25 | High | U | High | High |
| L4-06 | AF-62 | Medium | UC | Medium | Medium |
| L4-07 | AF-53 | Medium | U | Medium | Medium |
| L4-08 | AF-63 | Medium | UC | Medium | Medium |
| L4-09 | AF-64 | Medium | U | Medium | Medium |
| L4-10 | AF-65 | Medium | UC | Medium | Medium |
| L4-11 | AF-66 | Medium | UC | Medium | Medium |
| L4-12 | AF-05 | Medium | U | Medium | High |
| L4-13 | AF-67 | Medium | UC | Medium | Medium |
| L4-14 | AF-68 | Medium | UC | Medium | Medium |
| L4-15 | AF-69 | Low | UC | Low | Medium |
| L5-01 | AF-14 | High | UC | High | High |
| L5-02 | AF-15 | High | U | High | High |
| L5-03 | AF-16 | High | U | High | High |
| L5-04 | AF-17 | High | U | High | High |
| L5-05 | AF-18 | High | UC | High | High |
| L5-06 | AF-08 | High | UC | High | High |
| L5-07 | AF-19 | High | U | High | High |
| L5-08 | AF-50 | Medium | UC | Medium | Medium |
| L5-09 | AF-51 | Medium | UC | Medium | Medium |
| L5-10 | AF-52 | Medium | U | Medium | Medium |
| L5-11 | AF-53 | Medium | UC | Medium | Medium |
| L5-12 | AF-54 | Medium | U | Medium | Medium |
| L5-13 | AF-55 | Medium | U | Medium | Medium |
| L5-14 | AF-56 | Medium | U | Medium | Medium |
| L5-15 | AF-86 | Low | U | Low | Low |
| L6-01 | AF-29 | Critical | UC | High | High |
| L6-02 | AF-30 | High | U | High | High |
| L6-03 | AF-31 | High | UC | High | High |
| L6-04 | AF-32 | High | U | High | High |
| L6-05 | AF-79 | High | UC | Medium | Medium |
| L6-06 | AF-33 | High | U | High | High |
| L6-07 | AF-80 | High | UC | Medium | Medium |
| L6-08 | AF-34 | High | UC | High | High |
| L6-09 | AF-81 | Medium | UC | Medium | Medium |
| L6-10 | AF-82 | Medium | UC | Medium | Medium |
| L6-11 | AF-90 | Medium | UC | Low | Low |
| L6-12 | AF-69 | Medium | UC | Medium | Medium |
| L6-13 | AF-40 | Medium | UC | Medium | Medium |
| L6-14 | AF-83 | Medium | U | Medium | Medium |
| L6-15 | AF-61 | Medium | UC | Medium | Medium |
| L6-16 | AF-29 | Low | U | Low | High |
| L7-01 | AF-06 | High | UC | High | High |
| L7-02 | AF-57 | High | UC | Medium | Medium |
| L7-03 | AF-20 | High | U | High | High |
| L7-04 | AF-19 | High | U | High | High |
| L7-05 | AF-08 | High | U | High | High |
| L7-06 | AF-03 | Medium | UC | Medium | High |
| L7-07 | AF-58 | Medium | UC | Medium | Medium |
| L7-08 | AF-59 | Medium | UC | Medium | Medium |
| L7-09 | AF-03 | Medium | UC | Low | High |
| L7-10 | AF-60 | Medium | UC | Medium | Medium |
| L7-11 | AF-41 | Medium | U | Medium | Medium |
| L7-12 | AF-26 | Medium | U | Medium | High |
| L7-13 | AF-87 | Low | UC | Low | Low |
| L7-14 | AF-88 | Low | U | Low | Low |
| L7-15 | AF-05 | Low | UC | Low | High |

Findings formed by merging: AF-01 (L2-01, L3-02); AF-03 (L2-03, L7-06, L7-09); AF-05 (L2-05, L4-12, L7-15); AF-06 (L2-06, L7-01); AF-08 (L5-06, L7-05); AF-17 (L5-04, L2-12); AF-19 (L5-07, L7-04); AF-26 (L3-04, L7-12); AF-29 (L6-01, L6-16); AF-30 (L3-01, L6-02); AF-40 (L2-14, L6-13); AF-53 (L4-07, L5-11); AF-69 (L4-15, L6-12).
