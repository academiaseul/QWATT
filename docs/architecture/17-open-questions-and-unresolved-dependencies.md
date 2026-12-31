# 17 · Open Questions and Unresolved Dependencies

| | |
|---|---|
| Document type | Register |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Not applicable (register). It numbers the founder decisions, open questions and external dependencies that docs 02 to 15 raise, and decides none of them. The provisional list of doc 04 §9 is replaced by section 2. Where this register and doc 15 differ on a design position, doc 15 prevails. It follows doc 15 as amended by its section 13 and as last read in its Annex A.7. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

## 1. How to read this register

### 1.1 What the register holds

The study could not settle everything it met. Each document from 02 to 15 ends with a list of points marked TO VERIFY, and the audit (doc 14 §10) adds twenty questions of its own. This register merges those lists, removes duplicates and sorts what remains into four kinds. It answers the brief's question of which decisions the founders must take before engineering begins (section 2.1).

Doc 15 was amended twice after the auditor read it (doc 15 §13.1 and §13.2), and the auditor read the amendments twice (doc 15 §A.6 and §A.7; the second is the last reading within this study). This register follows the amended text. Where the last reading leaves a point partly closed or not closed, it is carried here (section 3.10). After that reading the study's editor corrected the two points it left not closed, and a few smaller points of wording (doc 15 §13.3); the auditor has not read the corrections. The questions they settle, OQ-88 and OQ-89, keep their numbers and are marked settled. Where it records a point as closed in design, the register does not list it as open: what remains of it is a detail to fix or a risk the founders are asked to accept (study FD-19). "Closed in design" describes a text. Nothing that such a row describes is built, signed or engaged.

| Kind | Definition | Section | Series |
|---|---|---|---|
| Founder decision | A choice only the founders can make. No reading, test or outside party can make it for them | 2 | study FD-01 onward |
| Open question | A fact the study could not establish. Each has a definite answer that a named publisher, body or test can give. Section 3.10 adds four points that the last reading found open in the design text itself; two are still open, and the founders or an engaged party answer those | 3 | OQ-01 onward |
| External dependency | A party outside QWATT without whom a step cannot be taken | 4 | DEP-01 onward |
| Assumption awaiting evidence | Something Version 2 assumes without proof, with the test that would confirm or refute it | 5 | Unnumbered |

Section 6 lists the primary documents to open first. Section 7 maps every local identifier of docs 02 to 15 to its number here, or records it as closed with the reason.

Nothing in this register is implemented, engaged or agreed. No site, installer, laboratory, witness, adviser, reviewer, holder, counsel, verification body or issuer relationship exists. QWATT claims no regulatory recognition, no accreditation and no authority to issue recognised certificates. Where a body is named, it is named as the publisher or administrator of a rule, or as the role-holder that research reports, never as a partner.

### 1.2 Identifiers

| Series | Owner | Use here |
|---|---|---|
| study FD-nn | This register | Founder decisions. Numbers 01 to 11 keep the subject they had in doc 04 §9, restated for Version 2, so that references in docs 08, 11, 13, 14, 15 and 18 stay valid. Numbers 12 to 21 are new and come from doc 15 §11 and doc 15 Annex A. The prefix "study" keeps the series apart from the unrelated FD-x series of the repository |
| OQ-nn | This register | Open questions, numbered by theme in the order of section 3 |
| DEP-nn | This register | External dependencies |
| TVnn-nn, VA-nn, VB-nn | The document named by the prefix | Local identifiers of TO VERIFY items. They are not renumbered; section 7 maps them. Doc 07 §10.3 numbers its items 1 to 17 without a prefix, and doc 14 §10 numbers its questions Q-01 to Q-20 |
| AF-nn, CH-nn, EG-n, ADR-nnn | Docs 14, 15, 15 and 18 | Cited, never defined here. EG-1 and EG-5 carry lettered sub-conditions, cited as EG-1 (a), EG-1 (b), EG-1 (c), EG-5 (a) and EG-5 (b) (doc 15 §10) |
| BL-nnn, CAP-nn | Doc 16 | Cited where a backlog item or capability matches exactly what a decision or question blocks |
| NW-n; "point n" | Doc 15 §A.4; doc 15 §A.6 | Labels of the auditor's readings of Version 2: ten weaknesses, and eleven numbered points raised by the second reading. They belong to that annex and are cited with it |
| DQ-nnn, SA-nnn | Doc 06a | Cited where a question bears on a rule |

This register names what a decision or question blocks by evidence gate and by roadmap phase (Phase 0 to Phase 8), and adds the backlog item of doc 16 where one matches exactly. Docs 16 and 18 were drafted before the amendments of doc 15 §13.1 and §13.2 and were revised afterwards; each states that it now follows the amended text (doc 16 §1.1; doc 18 §1.1), and the auditor has not read either again (doc 15 §A.7, NW-10). Where a backlog item or a decision record differs from doc 15, doc 15 prevails and the item number stays valid.

### 1.3 Priorities

| Priority | Meaning | Open questions |
|---|---|---|
| Blocks engineering now | The answer is needed for EG-1 (a), (b) or (c), for the core build, or for the bench and software work of EG-4 | 22 |
| Blocks the pilot | The answer is needed for EG-3, EG-5 (a) or (b), or EG-6 | 18 |
| Blocks external use | The answer is needed for EG-2, EG-7, EG-8 or EG-9: any use of evidence by a party outside QWATT and its pilot parties | 17 |
| Background | No element that Version 2 builds now depends on the answer. It is kept because a deferred layer or a later phase would need it | 30 |

The four counts sum to 87, the questions that are open. The other two of the 89 numbered questions, OQ-88 and OQ-89, are settled by doc 15 §13.3 and counted under no priority; before that OQ-88 blocked engineering and OQ-89 the pilot. A priority says when the answer is needed, not how hard it is to obtain. Several questions that block engineering are answered by a day of reading; several background questions may never be answered.

### 1.4 Status of external facts

The study registered 666 sources. 117 were opened and read, 531 were seen only as search extracts and 18 are recollections of the model with no retrieval (doc 19 §2.2 lists the hosts that could not be opened). Every external fact in this register is therefore snippet-level or from memory unless its row says that the text was opened, and the row "Found by the study" repeats that qualifier. A citation of the form [R<n>:<ID>] points to doc 19. A fact with no citation and no repository reference is stated as unknown.

Reported fees and prices are not reproduced in this register and enter no reasoning here. Durations are relative, and each states its assumption. No calendar date is promised for any decision or answer.

The study documents, the audit of doc 14 and the response of doc 15 were produced by one AI-assisted process. Doc 14 is an auditor-role review and not an external audit. Doc 15 Annex A holds the auditor's three readings of Version 2. It is not an independent audit either and must not be cited as one. Two scales are in use and are kept apart here:

| Scale | Source | Figures |
|---|---|---|
| The auditor's verdicts on the 83 findings rated Critical (1), High (33) or Medium (49) | Doc 15 §A.7, final counts | 65 answered in design; 15 partly answered; none not answered; 3 that cannot be answered by design and need external evidence (AF-06, AF-26, AF-47). The seven Low findings are outside the count: six answered in design, AF-88 partly answered |
| The architect's response to all 90 findings | Doc 15 §3 | 74 accepted in full; 16 accepted in part; none rejected in full |

The fifteen partly answered findings are AF-10, AF-13, AF-15, AF-19, AF-21, AF-23, AF-29, AF-41, AF-55, AF-57, AF-59, AF-61, AF-63, AF-68 and AF-69. "Answered in design" is a reading of text by the same AI-assisted process; no finding is closed by evidence from outside the study. The five suitability verdicts of doc 14 §8 are unchanged for Version 2 as amended (doc 15 §A.7): synthetic testing, suitable with conditions; controlled physical pilot, external assurance, recognised registry integration and commercial certificate issuance, not suitable. Where Annex A holds a finding partly answered, the row concerned here says so. Where doc 15 §13.1 and §13.2 writes "risk accepted", the acceptance is the architect's proposal: the founders have signed nothing (study FD-19).

### 1.5 Counts

| Item | Count |
|---|---|
| Founder decisions | 21 |
| Open questions, numbered OQ-01 to OQ-89 | 89 |
| of which from the TO VERIFY lists of docs 02 to 15 | 85 |
| of which points of the design left open by the auditor's last reading (section 3.10) | 4 |
| of which settled by doc 15 §13.3 and kept with their numbers (OQ-88, OQ-89) | 2 |
| of which open | 87 |
| External dependencies | 21 |
| Assumptions awaiting evidence | 22 |
| Primary sources to open first | 21 |
| Local identifiers mapped (docs 02 to 15, doc 07 items, doc 14 questions) | 433 |
| of which closed with a reason | 43 |

### 1.6 Decisions and dependencies by gate

The diagram places each founder decision and each external dependency at the gate it feeds. The gates and their order are those of doc 15 §10 as amended: the reading may start at once, and with it the one fix-first item that is itself a control (`npm test` on a clean clone made equal to CI; BL-008); the other fix-first work follows the first five items of EG-1 (b); no outside party other than counsel is approached before EG-1 (a); the core build starts after EG-1 (a), (b) and (c); nothing for the pilot other than the bench meter is bought before EG-5 (a), which needs EG-3 and EG-4. It is a reading aid; the tables of sections 2 and 4 hold the content.

```mermaid
flowchart TD
  S0["May start at once<br/>reading of EG-1 (c)<br/>the CI item, BL-008"] --> E1
  DB["Controls, EG-1 (b)<br/>study FD-14 first<br/>then study FD-13 and study FD-17"] --> E1["EG-1 Corrections, controls, reading"]
  XB["DEP-08<br/>witness of the signature attempt"] --> E1
  DA["Public record, EG-1 (a)<br/>study FD-12, study FD-02<br/>study FD-05, study FD-11"] --> E1
  DC["Adoption, with EG-1 (c)<br/>study FD-16, study FD-01, study FD-09<br/>study FD-08, study FD-19"] --> E1
  E1 --> BUILD["Core build"]
  E1 --> E2["EG-2 Hypothesis"]
  D2["study FD-04<br/>thresholds signed first"] --> E2
  X2["DEP-10 Issuer, DEP-13 system operator<br/>DEP-14 verification body, DEP-19 payers"] --> E2
  E1 --> E3["EG-3 Legal and data"]
  D3["study FD-10 legal person<br/>study FD-21 if counsel is to hold the trust roots"] --> E3
  X3["DEP-09 counsel"] --> E3
  BUILD --> E4["EG-4 Synthetic and historical"]
  X4["DEP-08 vector author and the person who repeats the run<br/>DEP-20 bench meter, DEP-21 infrastructure"] --> E4
  E2 --> D5["study FD-15<br/>method test or stop"]
  D5 --> E5A["EG-5 (a) Procurement"]
  E3 --> E5A
  E4 --> E5A
  D4["study FD-03, study FD-06"] --> E5A
  X5A["DEP-01 owner, DEP-02 installer<br/>DEP-03 laboratory, DEP-12 distributor, DEP-20 meter"] --> E5A
  E5A --> E5B["EG-5 (b) Readiness"]
  D4B["study FD-20, study FD-21"] --> E5B
  X5B["DEP-04 witness, DEP-05 adviser, DEP-06 reviewer<br/>DEP-07 holder, DEP-17 nominating bodies"] --> E5B
  E5B --> E6["EG-6 Pilot result"]
  E6 --> E7["EG-7 External technical review"]
  X7["DEP-08, DEP-14, DEP-15"] --> E7
  E7 --> E8["EG-8 Scheme-facing work"]
  E2 -.->|"a stated need is required"| E8
  X8["DEP-09, DEP-11 registry operator<br/>DEP-18 practitioner"] --> E8
  E8 --> D7["study FD-07<br/>any I-TRACK status"]
  E6 --> E9["EG-9 Mainnet anchoring"]
  D9["study FD-18<br/>authorisation"] --> E9
```

## 2. Founder decisions

The study has no record that any of these decisions has been taken. Each block gives the decision, why only the founders can take it, the options with their consequences, the study's recommendation with its source in doc 15, what the decision blocks and the latest point at which it can be taken. The recommendation is the study's; the decision is the founders'. For study FD-08, study FD-14, study FD-17 and study FD-19 the amended doc 15 now writes one answer into the design (doc 15 §13.1 and §13.2). That answer is a proposal. Every decision record is a proposal until both founders sign it (doc 15 §11), and a "risk accepted" in doc 15 §13.1 and §13.2 is not the founders' acceptance.

### 2.1 Order in which the decisions are needed

| When | Decision | Subject | Blocks |
|---|---|---|---|
| First: the controls of EG-1 (b), before any fix-first work other than the CI item | study FD-14 | Assistant policy, hosts and branch protection | The fix-first work of CH-13 other than BL-008; the core build |
| Owed for EG-1 (a), before any enquiry to an outside party other than counsel | study FD-12 | Authorise and send the retirement transactions | EG-1 (a); later EG-9 |
| Owed for EG-1 (a), before any enquiry to an outside party other than counsel | study FD-02 | Corrections to the public site and the repositories | EG-1 (a) |
| Owed for EG-1 (a), before any enquiry to an outside party other than counsel | study FD-05 | Wording on the third signer | EG-1 (a) |
| Owed for EG-1 (a), before any enquiry to an outside party other than counsel | study FD-11 | Contract repository: publish as an archive, or change the wording | EG-1 (a) |
| Owed for EG-1 (b) and (c), before the core build | study FD-16 | Adoption of the study | EG-1 (c) |
| Owed for EG-1 (b) and (c), before the core build | study FD-01 | Operating model | The core build; every later decision in this section |
| Owed for EG-1 (b) and (c), before the core build | study FD-09 | Gates and stop conditions as binding | The core build |
| Owed for EG-1 (b) and (c), before the core build | study FD-13 | Effort and money ceiling | EG-1 (b) |
| Owed for EG-1 (b) and (c), before the core build | study FD-17 | Anchoring mechanism: the criterion for the ledger anchor | EG-1 (b); the second-anchor spike of EG-4 |
| Owed for EG-1 (b) and (c), before the core build | study FD-08 | Carbon outputs: no emission figure before EG-8 | The scope of the core build and of the EG-4 run |
| Owed for EG-1 (b) and (c), before the core build | study FD-19 | Rulings on the auditor's weaknesses of Version 2 | EG-1 (c); the criteria file and the holder's terms |
| Before the first conversation of EG-2 | study FD-04 | Thresholds for "a need" and "a payer" | EG-2 |
| Before EG-3 and EG-5 | study FD-10 | Legal person | EG-3; every agreement with an outside party (section 4) |
| Before EG-3 and EG-5 | study FD-21 | Who holds the trust roots | The scope of counsel's opinion (EG-3); EG-5 (b) |
| Before EG-3 and EG-5 | study FD-03 | Pilot site rule and first user | The site search; EG-5 (a) |
| Before EG-3 and EG-5 | study FD-20 | Selection of the outside parties | EG-5 (b); EG-4 for the vector author; EG-1 (b) for the witness of the signature attempt |
| Before EG-3 and EG-5 | study FD-06 | Budget for outside parties and pilot hardware | EG-3 (counsel's fee); EG-5 (a) and (b) |
| At a gate result, or later | study FD-15 | Pilot as a method test if no need is found | EG-5 (a) |
| At a gate result, or later | study FD-07 | Whether to seek any I-TRACK status | Nothing before EG-8 |
| At a gate result, or later | study FD-18 | Mainnet anchoring | Any mainnet transaction |

The answer to the brief's question, which decisions come before engineering begins, is the first three groups: twelve decisions. One of them, study FD-14, comes before any change to the existing code other than the CI item. Two things need no decision and may start at once: the reading of EG-1 (c) and the CI item, `npm test` on a clean clone made equal to CI (BL-008).

Doc 15 §11 lists thirteen decisions the founders must take and leaves their numbering to this section. They are, in the order of that list: study FD-13, study FD-17, study FD-08, study FD-21, study FD-12, study FD-04, study FD-05, study FD-10, study FD-06, study FD-11, study FD-15, study FD-14 and study FD-02. The other eight decisions of this section come from doc 04 §9 (study FD-01, study FD-03, study FD-07), from doc 15 §10 and CH-20 (study FD-09, study FD-16), from doc 15 §10, EG-9 (study FD-18), from CH-08 (study FD-20) and from doc 15 §13.1 and §13.2 (study FD-19).

Three remarks on the order.

1. Doc 15 §10 fixes the order of the gates, not of the decisions inside EG-1. Study FD-14 is placed first here for a reason the auditor's last reading gives (doc 15 §A.7, point 11): the repository edits of EG-1 (a) (`stellar.toml`, the notices, the wording test) and the CI item are otherwise made through the assistant while `main` is unprotected and the policy unsigned, and the policy and the protection of `main` need no outside person. Doc 15 does not require this order. The register recommends it; the founders decide.
2. The signature attempt of EG-1 (b) must be made before an outside person who signs the record (DEP-08). This is the first point at which the plan depends on a party outside QWATT. If nobody outside will witness it, there is no fix-first work beyond the CI item and no core build (doc 15 §10, EG-1). No outside party other than counsel is approached before EG-1 (a), and the witness is an outside party: unless that person is counsel, the request is made after the retirement steps and the decisions on doc 15 §9.2 are done, so EG-1 (a) in practice also precedes the fix-first work other than the CI item. An earlier draft of this register marked that reading TO VERIFY; doc 15 §10 now states it (doc 15 §13.3).
3. The three points of order that the first draft of this register raised against doc 15 are overtaken by doc 15 §13. Study FD-08 is now on the list of doc 15 §11. The evidence for study FD-14 is now an item of EG-1 (b). Study FD-17 and study FD-19 no longer ask the founders to choose among open options: doc 15 proposes one answer to each, and the founders have signed none.

### 2.2 First: the controls of EG-1 (b), before any fix-first work other than the CI item

#### study FD-14 · Assistant policy, hosts and branch protection

| Field | Entry |
|---|---|
| Decision | Sign the assistant policy of CH-10, by hand at EG-1 (b) with a scan committed under its hash, and again with each personal key once that key is enrolled (doc 15 §13.3): the assistant holds no key and no role, may write code and documents, may not approve or write a person's approval, and has no shell, service-control or deployment right on host 1 or host 2 at any time, in both anchoring branches. Decide that each founder administers one host by hand and deploys there from a signed tag, which hosts exist and who operates each. Protect `main` in both repositories, with each change approved by the founder who did not request it, and keep change records from then on. |
| Why it cannot be delegated | The policy restricts the founders' own working method and costs their time, and each founder signs for a host only that founder controls. Doc 15 §11 lists the hand administration of one host by each founder among the decisions the founders must take. |
| Options and consequences | (a) Sign and apply as the first five items of EG-1 (b): the policy, protected `main`, the answer to OQ-70, the signature attempt on the existing signing paths made before an outside person who signs the record, and change records. The build's own record is then made under the controls it later relies on. (b) Sign later, at EG-5: no longer the design. Doc 15 §10 lets no fix-first work beyond the CI item and no core build start without these items, so the work waits. (c) Do not sign: no second signature is a control, every statement about approvals carries that reservation, and EG-1 is not passed. Under every option that keeps the policy, administering two hosts by hand is a recurring cost in the founders' time that no effort figure of the study covers (CH-10; CH-13). |
| Recommendation of the study | (a), which is the design as amended. Doc 15 CH-10 and §10 (EG-1 (b)); ADR-033 as amended. The auditor holds AF-16 answered in design and notes that none of it exists: the policy is unwritten, `main` is unprotected and an outside person must be found to witness the attempt (doc 15 §A.6). The policy and the protection of `main` need no outside person and can come first (doc 15 §A.7, point 11). The answer to OQ-70 is owed now, before any further run of the existing services (TV15-17). |
| Blocks | The fix-first work of CH-13 other than the CI item (BL-008); the core build; EG-1 (b). Backlog: BL-004, BL-005, BL-006. The signature attempt is BL-070: under doc 15 §10 as amended the first attempt, on the existing signing paths, belongs to EG-1 (b), and it is repeated on the hardware-key path at EG-5 (b). |
| Latest point | Before any change to the existing code other than the CI item. |
| Merges | TV05-02 |

### 2.3 Owed for EG-1 (a), before any enquiry to an outside party other than counsel

#### study FD-12 · Authorise and send the retirement transactions

| Field | Entry |
|---|---|
| Decision | Authorise and send the testnet transactions of CH-04: stop the relay when the current run ends, pause the contract with `set_paused` (`soroban:contracts/qwatt-issuance/src/lib.rs:298-302`), return held units where the holder's key exists, lock both issuer accounts if the issuer keys exist, and publish the closing note and the legacy notice. |
| Why it cannot be delegated | Only the founders hold the keys and may send a transaction. The study sent none. |
| Options and consequences | (a) Retire as recommended, each step confirmed by a Horizon read made by the founder who did not send it: the only artefacts that look like an energy-denominated unit leave operation. (b) Keep the contract as a frozen experiment, as doc 09 §4.2 proposed: the audit finding stands (AF-05). (c) Do nothing: the statement records stay readable until about 25 January 2027 and the units stay outstanding under unlocked issuers. In every case the units under the lost key cannot be removed. |
| Recommendation of the study | (a). Doc 15 CH-04 and §6.2. The repository gives 7 January 2027 as the end of the current run (`QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:97`). |
| Blocks | EG-1 (a); later EG-9. Backlog: BL-003, BL-011, BL-012. |
| Latest point | When the current run ends, and before any enquiry to an outside party other than counsel. |
| Merges | TV08-21 |

#### study FD-02 · Corrections to the public site and the repositories

| Field | Entry |
|---|---|
| Decision | Accept, amend or refuse each of the 17 rows of doc 15 §9.2 (wording of public pages, `stellar.toml`, the August files, the wording test, signing at service start, branch settings). Decide two residual points with them: a display name for `platform_operator` that cannot be read as the I-TRACK role, and whether the GPL-3.0 package bundled in an August file stays in the MIT repository (`QWATT:CHANGELOG.md:273`). |
| Why it cannot be delegated | They are the founders' public statements and repositories. The study changed none of these files. |
| Options and consequences | (a) Accept every row and deploy: the public statements then match what exists. (b) Accept in part: each refused row leaves in public a sentence the audit found inaccurate (AF-07, AF-78); the reason is recorded. (c) Defer: EG-1 (a) asks for the founders' written decision on each row and is not met without it, so no enquiry to an outside party other than counsel may follow. |
| Recommendation of the study | (a), row by row and in writing. Doc 15 §9.2 and CH-19. For the licence point, counsel's answer if the file stays. |
| Blocks | EG-1 (a). Backlog: BL-001 for the decision; BL-013 to BL-017 for the edits. |
| Latest point | Before any enquiry to an outside party other than counsel. |
| Merges | TV02-16, TV11-24, TV12-22 |

#### study FD-05 · Wording on the third signer

| Field | Entry |
|---|---|
| Decision | For the existing testnet accounts: name the holder of the third key with that person's consent, or reword every description as founder-controlled accounts, using the description of doc 15 §8. |
| Why it cannot be delegated | The founders wrote the present wording and the repository rule that keeps the holder unnamed (`QWATT:ops/keys-policy.test.js:197`; `QWATT:docs/THIRD-SIGNER.md:62`). |
| Options and consequences | (a) Reword and drop the rule: the description becomes accurate at no cost. (b) Name the holder with consent and a signed declaration of relationships (OQ-68): the wording must still say that the third anchoring key signed no anchor of a counted run and that the third governance key signed nothing. (c) Leave it: a key that signed nothing counted stays presented as an outside element (AF-53). |
| Recommendation of the study | (a), "reword". Doc 15 §8 and row 15 of doc 15 §9.2. The third key has no function in Version 2 anchoring (CH-12). |
| Blocks | EG-1 (a), through row 15 of doc 15 §9.2. Backlog: BL-003, BL-017. |
| Latest point | EG-1 (a). |

#### study FD-11 · Contract repository: publish as an archive, or change the wording

| Field | Entry |
|---|---|
| Decision | Publish the contract repository as a read-only archive with a closing note, or stop describing the checks as open to anyone. |
| Why it cannot be delegated | The repository and the wording are the founders'. |
| Options and consequences | (a) Publish as an archive with the note of row 6 of doc 15 §9.2: a reader can inspect what the public pages describe. (b) Keep it private and remove every statement that the checks can be repeated by anyone where they depend on it. (c) Leave both: a public statement points at sources a reader cannot open. |
| Recommendation of the study | (a). Doc 15 §11; the contract is retired (CH-04), so nothing in it is in operation. |
| Blocks | EG-1 (a) (the decision on the rows of doc 15 §9.2). Backlog: BL-003. |
| Latest point | EG-1 (a). |

### 2.4 Owed for EG-1 (b) and (c), before the core build

#### study FD-16 · Adoption of the study

| Field | Entry |
|---|---|
| Decision | Sign a statement, document by document, of what each founder has read of the study and approves (CH-20). Sign the decision records of doc 18. Name the documents that are maintained as the specification and the ones that become history. |
| Why it cannot be delegated | Doc 14 §10 (Q-19) asks what the founders have read and approved; nobody else can answer. A summary written by the AI assistant is not a reading (doc 15 CH-05). |
| Options and consequences | (a) Sign per document with the date and what was read: the study becomes a basis for work. (b) Adopt in bulk: the audit finding on unread documents stands (AF-59). (c) Do not adopt: the documents stay drafts and no gate that cites them can be passed. |
| Recommendation of the study | (a). Doc 15 CH-20 and §10 (EG-1 (c)). Docs 16, 17 and 18 now exist as unsigned drafts. The auditor's last reading holds weakness NW-10 partly closed and AF-29, AF-59 and AF-61 partly answered: no record is signed, no ceiling is set and no specification exists (doc 15 §A.7). Every decision record, old and new, is a proposal until both founders sign it (doc 15 §11). |
| Blocks | EG-1 (c), and with it the core build. Backlog: BL-001. |
| Latest point | EG-1 (c). |
| Merges | doc 14 §10 Q-19 |

#### study FD-01 · Operating model

| Field | Entry |
|---|---|
| Decision | Adopt, amend or reject the operating model of Version 2 (ADR-001 as amended by CH-01). Verification tooling (Model C) and measurement evidence that a site owner hands to whoever checks the owner's own reporting (B1) are built now. Evidence for an issuer or registrant (B2) is a hypothesis with no code, behind EG-2 and then EG-8. Models A and D are not built. |
| Why it cannot be delegated | It fixes what the organisation is and what its two people spend their time on. No outside party has standing to choose it. |
| Options and consequences | (a) Adopt as amended: a small build; B2 waits for other parties' answers. (b) Keep Model B undivided, as in doc 04 §6: the build serves a gap nobody has confirmed (AF-03). (c) Model C only: no site and no pilot; the lowest cost; nothing is learned about measurement. (d) Model A or D: docs 04 and 15 reject both; A needs an accredited role QWATT does not hold. |
| Recommendation of the study | (a). Doc 15 §2 and CH-01. |
| Blocks | The core build; every later decision in this section. Backlog: BL-001. |
| Latest point | Before the core build starts. Recorded with the signed statement of EG-1 (c). |

#### study FD-09 · Gates and stop conditions as binding

| Field | Entry |
|---|---|
| Decision | Accept evidence gates EG-1 to EG-9, the sub-conditions of EG-1 and EG-5 and their stop or redesign conditions as binding on the founders (ADR-034 as amended). Among them: the stop of the market path and the payer-only stop for B2 (CH-01); no fix-first work beyond the CI item and no core build if nobody outside witnesses the signature attempt; EG-4 not passed, and not waivable, without an outside author of the sealed vectors; nothing bought for the pilot other than the bench meter while a procurement document is missing; an inspection without notice that nobody can waive. |
| Why it cannot be delegated | A gate binds only those who accept it. No outside party enforces any of them. |
| Options and consequences | (a) Accept and sign: the order of work and the points at which it stops are fixed before results are known. Three of the stops depend on a person outside QWATT being found (doc 15 §12.1, rank 15); the founders accept that the work then waits. (b) Treat the gates as guidance: engineering again runs ahead of the cheap tests that decide whether half the layers are needed (AF-30, AF-31). (c) Accept with amendments: each amendment is recorded with its reason in a decision record. |
| Recommendation of the study | (a), with the gates as amended by doc 15 §13. Doc 15 §10 and CH-18. |
| Blocks | The core build. Backlog: BL-001. |
| Latest point | Before the core build starts; with the signed statement of EG-1 (c). |

#### study FD-13 · Effort and money ceiling

| Field | Entry |
|---|---|
| Decision | Sign the ceiling of founder time and money for the core build, and what happens when it is reached. The signed ceiling is an item of EG-1 (b). |
| Why it cannot be delegated | It is the founders' time and money (doc 14 §10, Q-18). The planning range of 30 to 60 person-weeks is the auditors' own unverified estimate; it covers software only and assumes two founders, AI-assisted authoring, one site, no web application and an external track running in parallel. Doc 16 §5 gives a size per item, made by the same process and equally unverified (CH-13). |
| Options and consequences | (a) Sign a ceiling inside or below the range, track actual effort against the item list of doc 16 §5, and treat passing it as a stop-and-review, not a reason to continue: an overrun is seen early. (b) Sign none: EG-1 (b) is not met and the core build does not start. (c) As (a), and have the breakdown challenged by an engineer with no stake in QWATT if one can be found. The challenge is not a condition of the build (doc 15 §3, AF-29, accepted in part); without it the build starts on an unverified estimate bounded only by the ceiling. |
| Recommendation of the study | (a), with (c) where such a person is found. Doc 15 CH-13 and §10 (EG-1 (b)). Reading, enquiries, procurement, engagements, counsel and the hand administration of the hosts are outside the range and have no estimate in doc 15; the ceiling should say whether it covers them. The auditor's last reading holds AF-29 partly answered until a ceiling is set (doc 15 §A.7, NW-10). |
| Blocks | EG-1 (b), and with it the core build. Backlog: BL-002. |
| Latest point | Before the core build starts. |
| Merges | doc 14 §10 Q-18 |

#### study FD-17 · Anchoring mechanism: the criterion for the ledger anchor

| Field | Entry |
|---|---|
| Decision | Sign, before the spike, the criterion that decides at EG-4 whether the ledger anchor is kept for `ENV-C` beside the second anchor and the trust-root holder. Doc 15 §6.2 words it: the spike time-stamps the SHA-256 of each UTC day's file of bench readings, which is not a checkpoint; the days are the first 14 consecutive UTC days of the bench read; each of the 14 hashes must have a complete proof within 48 hours of the end of its day (engineering default); the fallback is tried once, on the next 14 days; the person who repeats the gate run verifies the proofs at EG-4 with a tool QWATT did not supply. If all of this holds, the ledger anchor is dropped for `ENV-C` with its account, service keys, co-signing, validity rule, succession and reset drill. If not, both anchors are kept and the record says what failed. With the signature the founders also accept or refuse one consequence of the branch without the ledger anchor: no key signs a daily message there, and the two hosts' agreement is shown only after the fact, by the weekly receipt that both founders countersign. |
| Why it cannot be delegated | The decision is taken beside a funding relationship whose terms only the founders hold (OQ-73; AF-56). Doc 15 §6.2 excludes the existence of the code and any condition of the funding programme as criteria. Only the founders can show that this holds, by filling the funder row from the statements of work before they sign. |
| Options and consequences | (a) Sign the criterion as worded, with the inventory of reused and new parts and an effort figure for each branch attached (OQ-86): the choice is fixed before the result is known. If the criterion is met, QWATT holds three keys in two classes instead of five in three and runs three drills instead of four; the time bound of a checkpoint then rests on the second anchor and on the holder's copy alone (doc 15 §6.1), and no key signs the hosts' agreement. (b) Sign a changed criterion, with another delay or window: allowed before the spike and recorded with the reason. The 48-hour default is in any case confirmed or changed by the spike (OQ-60). (c) Keep the ledger anchor whatever the spike shows: two hosts' keys, co-signing, a reset drill and a succession drill remain for a time bound that doc 15 §6.1 says the other two elements already give, and the reason would be one that doc 15 §6.2 excludes. (d) Sign nothing: EG-1 (b) is not met and the core build does not start. |
| Recommendation of the study | (a). Doc 15 §6.2, CH-11 and §10 (EG-1 (b)); ADR-027 and ADR-028 as amended. The criterion exists in text and is unsigned, and nothing outside QWATT fixes the date of its signature (doc 15 §A.7, point 4). The inventory and the two effort figures are in neither doc 15 nor doc 16, so weakness NW-6 stays partly closed and AF-21 and AF-69 partly answered (doc 15 §A.7). The spike must not depend on the `evidence` module, which is built later. |
| Blocks | EG-1 (b), and with it the core build; the second-anchor spike (BL-030); the ledger-anchor part of the `evidence` module (BL-046) and its trial (BL-031). Backlog: BL-027, after BL-026. |
| Latest point | Before the spike starts, which is before the first day of the bench read (BL-032), and in any case before the core build. The funder row (OQ-73) and the inventory (OQ-86) come first. |

#### study FD-08 · Carbon outputs: no emission figure before EG-8

| Field | Entry |
|---|---|
| Decision | Sign that no emission calculation is built and no emission figure is computed or shown, inside or outside QWATT, before EG-8, and that QWATT states no avoided-emission figure. |
| Why it cannot be delegated | It is a decision about claims. Doc 15 §11 lists it among the decisions the founders must take. The amended CH-16 writes it into the design, and the auditor records that the founders have not taken it (doc 15 §A.6, NW-1). |
| Options and consequences | (a) Sign as designed. Nothing in the verifier, the command-line tool, the pilot or any package computes an emission figure. Method QW-CM-LB keeps the grid-import definition of doc 07 §3.1 and waits behind EG-8 with the other methods. The only carbon artefact is a file of conformance vectors with hypothetical inputs, which names who wrote the expected results, is marked "written before the source was read", is read by no pilot code and is no part of EG-4. The pilot shows nothing about emissions. (b) Build one calculation on grid import before EG-8: the site as designed has no grid-import input, the texts that define the method are unread until EG-8 and no practitioner has reviewed it. This would reopen weakness NW-1. (c) Compute any figure that multiplies generation by a grid emission factor: excluded at every stage. It is the figure a reader takes for avoided emissions (AF-28, AF-72). |
| Recommendation of the study | (a). Doc 15 CH-16, §2 and §10 (EG-8); ADR-019 as amended. On that text the auditor holds NW-1, AF-28, AF-72 and AF-77 closed in design, and names what remains: this decision, and docs 16 and 18 brought into line, so that the gate run of EG-4 holds no carbon function (doc 15 §A.6). Both documents now say so (doc 16 §2.7; doc 18, ADR-019); the auditor has not read them again. A founder can still multiply two numbers by hand; doc 15 §9.1 forbids stating the result. |
| Blocks | No build item: under (a) nothing carbon-related is built before EG-8, and BL-057 is the vector file only, a document that no gate needs (doc 16 §5.5). The decision fixes the scope of the core build and of the EG-4 run, and what any page or package may show. Behind EG-8: BL-083. |
| Latest point | With the signed statement of EG-1 (c), before the core build. |

#### study FD-19 · Rulings on the auditor's weaknesses of Version 2: the amendments of doc 15 §13.1 and §13.2 and the risks left with the founders

| Field | Entry |
|---|---|
| Decision | Accept, amend or refuse in writing (1) each amendment that doc 15 §13.1 and §13.2 made in answer to weaknesses NW-1 to NW-10 and to the eleven points of the second reading, and (2) each risk that doc 15 §3 and §13 propose to accept (table below). The amendments, by weakness: no emission calculation before EG-8 (NW-1; study FD-08); one inspection by the reviewer without notice to QWATT, as a condition of T3 and of a pass (NW-2); one load-test rule with a limit for each kind of reference (NW-3); "cross-attested" only on the outside party's own delivery, otherwise "operator-recorded" (NW-4); account succession as a fifth typed exception (NW-5); a mandatory second anchor and a criterion for the ledger anchor (NW-6; study FD-17); the sub-conditions of EG-1 and EG-5, and EG-4 not passed without an outside vector author (NW-7; study FD-09); a floor of 15 to 26 weeks, two complete billing periods and at least four display readings (NW-8); a holder who is neither adviser nor reviewer, with daily hashes (NW-9; study FD-21); references to docs 16 to 18 in place of promises (NW-10; study FD-16). The same record rules on (3) the editorial corrections of doc 15 §13.3, which were made after the last reading and which no reading has assessed. |
| Why it cannot be delegated | Doc 15 is offered as the response to the audit, and no founder has signed it. Where doc 15 §13.1 and §13.2 writes "risk accepted", the acceptance is the architect's proposal (doc 15 §A.6 and §A.7). Only the persons who bear a risk can accept it. |
| Options and consequences | (a) Accept the amendments as a whole and rule on each risk in a signed record: the design the auditor read is the design that is built. (b) Accept some: each refusal is recorded with its reason and shown to the adviser and the reviewer, and it reopens the weakness the amendment answered. Refusing the amendment for NW-2, NW-3 or NW-8 lowers the floor of pilot evidence that the auditor's reading presupposes. (c) Rule on nothing: doc 15 stays an unsigned draft, the signed statement of EG-1 (c) does not exist, and AF-59 stays partly answered. |
| Recommendation of the study | (a). Doc 15 §13.1, §13.2 and §11. The auditor's last reading holds NW-1 to NW-5 and NW-7 to NW-9 closed in design and NW-6 and NW-10 partly closed (doc 15 §A.6 and §A.7). Section 3.10 carries what that reading leaves open. |
| Blocks | EG-1 (c) (the signed statement). The criteria file (BL-066) for NW-2, NW-3 and NW-8. The holder's terms (BL-065, BL-067) for NW-4, NW-5 and NW-9. Backlog: BL-001. |
| Latest point | With the signed statement of EG-1 (c), before the core build. The rows that concern the pilot: at the latest before the criteria file is drafted. |

Risks that doc 15 proposes to accept. Each is the architect's proposal until the founders rule on it.

| Risk, as doc 15 states it | Where | Ruling needed by |
|---|---|---|
| Software may be built for a measurement chain that cannot be obtained: the core build precedes the four procurement documents | Doc 15 §3 (AF-10); doc 15 §A.7 (NW-7) | The core build |
| No automated plausibility ceiling on generation; the reviewer may run the comparison offline | Doc 15 §3 (AF-13) | The criteria file |
| If no body nominates, the founders choose and pay both adviser and reviewer, and the opinion says so. No outside stage for a dispute is added | Doc 15 §3 (AF-15); CH-08 | The engagements (study FD-20) |
| A ledger anchor kept for `ENV-C` rests on testnet alone; anchoring on the public network is not put to the founders before EG-9 | Doc 15 §3 (AF-21); doc 15 §13.1 (NW-6) | The signed criterion (study FD-17); study FD-18 |
| The holder's receipt fixes when an exception was notified, not whether it was justified; no outside party co-signs an exception | Doc 15 §3 (AF-23) | EG-5 (b) |
| The build starts on an unverified estimate, bounded only by the founders' ceiling | Doc 15 §3 (AF-29) | The ceiling (study FD-13) |
| With one founder incapacitated nothing is approved and anchoring stops; no named outside person releases a sealed recovery procedure | Doc 15 §3 (AF-55) | The continuity note, EG-5 (b) |
| A reader of doc 04 alone does not see what its ratings rest on | Doc 15 §3 (AF-57) | The signed statement, EG-1 (c) |
| The study set stays large until the specification replaces it; doc 15 stays longer than the specification it proposes | Doc 15 §3 (AF-61); doc 15 §13.1 (NW-10) | The commissioning of the specification (BL-033) |
| An anchoring service key lives as long as the pilot; each succession is a new trust root announced outside the ledger | Doc 15 §3 (AF-63); doc 15 §13.1 (NW-5) | The signed criterion (study FD-17) |
| The pilot runs with no outside security test | Doc 15 §3 (AF-68) | EG-5 (b) |
| A reader of a frozen Version 1 section may still take a proposal for a fact | Doc 15 §3 (AF-88) | The signed statement, EG-1 (c) |
| The smallest set of outside parties needs counsel to hold the trust roots | Doc 15 §13.1 (NW-9) | study FD-21 |
| Where the ledger anchor is dropped no key signs a daily message; until the countersigned weekly receipt the holder attributes a hash by its sender address alone | Doc 15 §13.2 (point 1); doc 15 §A.7 | The signed criterion (study FD-17) |
| A day not delivered to the holder is seen up to a week late. The auditor holds this point partly closed (OQ-87) | Doc 15 §13.2 (point 5); doc 15 §A.7 | The holder's terms, EG-5 (b): the founders and the holder |
| The gateway clock and the inverter-off test are never observed without notice | Doc 15 §13.2 (point 10); doc 15 §A.7 | The signing of the criteria file's hash |
| The CI item and the repository edits of EG-1 (a) are made before the controls of EG-1 (b) | Doc 15 §A.7 (point 11) | Avoided if study FD-14 is taken first (section 2.1) |

### 2.5 Before the first conversation of EG-2

#### study FD-04 · Thresholds for "a need" and "a payer"

| Field | Entry |
|---|---|
| Decision | Sign, before the first conversation, what counts as "a need that existing records do not meet" and as "a payer" (amount, form and degree of commitment), who holds each conversation, and the basis on which QWATT would charge. |
| Why it cannot be delegated | Only the founders can say which result would make them stop. A threshold set after the conversations would follow the answers. |
| Options and consequences | (a) Sign the thresholds first: the result of EG-2 can be decided. (b) Hold conversations first: EG-2 cannot be passed, because the gate requires thresholds dated before the first conversation. (c) Hold no conversations: B2 stays a hypothesis without end and a pilot can only be a method test. |
| Recommendation of the study | (a). Doc 15 §10 (EG-2) and CH-01; the tests of doc 04 §7.4. |
| Blocks | EG-2. Backlog: BL-022, before BL-023. |
| Latest point | Before the first conversation of EG-2. |
| Merges | TV11-15 |

### 2.6 Before EG-3 and EG-5

#### study FD-10 · Legal person

| Field | Entry |
|---|---|
| Decision | Decide which legal person operates QWATT, makes the assertion, signs the site agreement and is responsible for site data, and state its relationship with the organisation named in the August code. |
| Why it cannot be delegated | Only the founders can form or designate it. |
| Options and consequences | (a) Form or designate it before EG-3: counsel has a client, the site owner a counterparty, and site data a responsible party. (b) Proceed as two natural persons: the questions of AF-08 stay open and EG-3 cannot be passed. (c) Postpone: everything up to EG-4 can proceed; nothing with a site can. |
| Recommendation of the study | (a). Doc 15 CH-06 and §8. |
| Blocks | EG-3; every agreement with an outside party (section 4). Backlog: BL-058. |
| Latest point | Before counsel is instructed and before any agreement with an outside party is signed. |
| Merges | TV02-08, TV11-03 |

#### study FD-21 · Who holds the trust roots

| Field | Entry |
|---|---|
| Decision | Decide who is asked to act as trust-root holder. The design fixes that the holder is neither the criteria adviser nor the reviewer; it leaves open whether the holder is a separate party or Chilean counsel. With that choice the founders fix how many distinct outside parties the pilot has: at least seven and at most eleven (doc 15 §7). |
| Why it cannot be delegated | Doc 15 §11 lists it among the decisions the founders must take. The founders choose and pay the holder, and the choice decides whether one paid adviser to QWATT holds three functions. |
| Options and consequences | (a) A separate holder: eight or more distinct outside parties; one more party to find, engage and pay for a daily duty of 15 to 26 weeks; no concentration of functions. (b) Counsel holds the trust roots: seven distinct parties suffice if the vector author is the adviser and the two single acts are done by persons already engaged. Counsel then gives the opinion of EG-3, confirms the legal texts of EG-1 and holds the trust roots. It is allowed only if counsel answers the sixth question of CH-06 by confirming that counsel may confirm a receipt to a third party without QWATT's consent. (c) No holder: PC-6 and PC-7 cannot be met, there is no `ENV-C`, and the statement that changes after anchoring would be detectable by a party outside QWATT is not made. |
| Recommendation of the study | Doc 15 permits (a) and (b), proposes to accept the risk of (b) and does not choose (doc 15 §7; doc 15 §13.1, NW-9). The auditor's last reading keeps the point partly closed under (b) (doc 15 §A.7, point 5; OQ-87). This register reads the two together as: (a) where a candidate can be found at a cost the founders accept; (b) only after counsel's written answer to the sixth question, and stated in the package and in the opinion. CH-11 (item 5); ADR-027 and ADR-036 as amended. |
| Blocks | The scope of counsel's opinion at EG-3, since the sixth question is asked only if counsel is to hold the trust roots (BL-059); the holder's engagement at EG-5 (b) (BL-065, BL-067); PC-6 and PC-7. |
| Latest point | Before counsel is instructed, if (b) is considered. Otherwise before the holder is approached, and at the latest EG-5 (b). |

#### study FD-03 · Pilot site rule and first user

| Field | Entry |
|---|---|
| Decision | Confirm that `ENV-C` runs only on a PV-only site owned by neither founder nor a relative or household member of one, non-residential until counsel has answered, and that a founder's home may host a field trial only: capped at T2, labelled "self-reported by the operator", with no claim-status declaration and not counted as `ENV-C`. Confirm two conditions the site must accept: the owner admits the reviewer on a date the reviewer chooses and does not tell QWATT, and the billing cycle and reading dates are known before commissioning. Name the first real user of the evidence, if one exists. |
| Why it cannot be delegated | The founders have access to the planned home and decide where pilot money and time go. The rule binds them, so only they can accept it. |
| Options and consequences | (a) Confirm the rule: the search for a site may take long and may fail; an owner must accept an inspection the operator is not told of, and a two-month billing cycle can need the whole 26 weeks (doc 15 §7). (b) Add a field trial at a founder's home first: the hardware is learned cheaply; the result is method-only and reaches T1 or T2 (doc 13 §1.3). (c) Use a founder's home as the pilot: the pass would again rest on parties the founders control, which is what CH-08 removes. |
| Recommendation of the study | (a), with (b) allowed as preparation and labelled as such. Doc 15 §7 and CH-08. |
| Blocks | The site search; the fourth procurement document of EG-5 (a). Backlog: BL-063. |
| Latest point | Before the site search starts; at the latest EG-5 (a). |
| Merges | TV05-04, TV08-20 |

#### study FD-20 · Selection of the outside parties

| Field | Entry |
|---|---|
| Decision | Decide which bodies the founders do not control are asked to nominate the criteria adviser and the reviewer (at least two), and whether to proceed when none nominates. The funding programme is not asked (CH-08). Decide how the persons no body nominates are looked for: the commissioning witness, the author of the sealed vectors, the person who witnesses the signature attempt of EG-1 (b) and the person who repeats the gate run of EG-4. Who holds the trust roots is study FD-21. |
| Why it cannot be delegated | The founders send the requests and sign the engagements. Unless a body nominates, they also choose both parties, and in every case they pay them. |
| Options and consequences | (a) Ask, publish the requests and the replies, and engage only nominated candidates: the fourth-ranked risk of doc 15 §12.1 is reduced; a pilot may never start. (b) Ask and publish, and proceed with the founders' own choice if nobody nominates, saying so in the package and the opinion: this is what CH-08 permits, and AF-15 stays partly answered. (c) Do not ask: EG-5 cannot be passed. |
| Recommendation of the study | (b), the position of doc 15. Doc 15 CH-08; doc 15 §A.2 (AF-15). |
| Blocks | EG-5 (b); for the author of the sealed vectors and the person who repeats the run, EG-4; for the witness of the signature attempt, EG-1 (b). Backlog: BL-064, BL-065, BL-052, BL-053. |
| Latest point | Before any outside party is approached for an engagement, and not before EG-1 (a) is met. The witness of the signature attempt is needed first. |

#### study FD-06 · Budget for outside parties and pilot hardware

| Field | Entry |
|---|---|
| Decision | Set the money available for the parties of section 4 (counsel, laboratory, installer, witness, adviser, reviewer, holder, author of the sealed vectors; later a security tester and a verification body) and for the pilot hardware. The founders pay each outside party except the owner (doc 15 §2). |
| Why it cannot be delegated | It is the founders' money. The study holds no price it may use: reported fees are not reproduced and no quotation exists. |
| Options and consequences | (a) Set a ceiling per party after written quotations: the decision rests on figures. (b) Set it now without quotations: there is no basis for any number. (c) Set none: no `ENV-C`; the work ends at tooling tested on synthetic and historical data (EG-4) and the pilot verdict stays "not suitable". |
| Recommendation of the study | (a). Doc 15 §12.2 (TV15-19); the quotation list of doc 13 §10.2. EG-5 (a) allows no pilot spending before EG-3, EG-4 and the four procurement documents, except the bench meter and the fees for those documents and for outside parties. |
| Blocks | EG-3 (counsel's fee); EG-4 (the vector author's fee, if any); EG-5 (a) and (b). Backlog: BL-062. |
| Latest point | After the quotations of OQ-82; before any pilot spending beyond the bench meter. |

### 2.7 At a gate result, or later

#### study FD-15 · Pilot as a method test if no need is found

| Field | Entry |
|---|---|
| Decision | If EG-2 finds no need and no payer: stop before the pilot, or run it as a method test only. |
| Why it cannot be delegated | The gate makes this an explicit founder decision. It spends the founders' money on a result nobody has asked for. |
| Options and consequences | (a) Stop: the market path ends and the tooling stays open software; no pilot cost. (b) Run a method test: display closure and outside recomputation are learned; the result supports no statement that anyone needs or accepts the evidence. (c) Wait and repeat the conversations later: no cost, no progress. |
| Recommendation of the study | No recommendation before the answers exist. Doc 15 §10 states the condition: a pilot then runs only as a method test, by an explicit founder decision. |
| Blocks | EG-5 (a). Backlog: BL-062. |
| Latest point | At the result of EG-2. |

#### study FD-07 · Whether to seek any I-TRACK status

| Field | Entry |
|---|---|
| Decision | Whether QWATT ever applies for Platform Operator accreditation or a Verification Label. QWATT holds neither and claims neither. |
| Why it cannot be delegated | It would change what QWATT is and bind it to a scheme's terms. |
| Options and consequences | (a) Take no decision now and revisit in Phase 7, after EG-8, with the criteria read: nothing is lost. (b) Seek a status now: the criteria are unread (OQ-19), there is no product to assess, and EG-1 (a) and (c) stand before any scheme-related enquiry. (c) Decide never to seek one: an option is closed without information. |
| Recommendation of the study | (a). Doc 04 §9; doc 15 §10 (EG-8). |
| Blocks | Nothing before EG-8. Backlog: BL-084. |
| Latest point | Phase 7; not before EG-8. |

#### study FD-18 · Mainnet anchoring

| Field | Entry |
|---|---|
| Decision | Authorise, or not, any mainnet transaction. The authorisation is limited to checkpoint hashes and is recorded in a decision record signed by both founders, which states the funding programme's conditions and whether any payment depends on a mainnet step. |
| Why it cannot be delegated | EG-9 names it as the founders' own decision and the place where the funding relationship bears most directly. |
| Options and consequences | (a) Stay on testnet: nothing changes. (b) Authorise after every item of EG-9 exists. No other option is open: with any item missing, anchoring stays on testnet. |
| Recommendation of the study | No decision is needed now. Doc 15 §10 (EG-9); ADR-022 as amended. Doc 15 does not put anchoring on the public network to the founders as a decision for `ENV-C`, because the conditions of EG-9 cannot be met before `ENV-C` (doc 15 §3, AF-21, accepted in part). The auditor's last reading holds AF-21 partly answered for that reason (doc 15 §A.7, NW-6). The founders rule on that omission under study FD-19. |
| Blocks | Any mainnet transaction. Backlog: BL-085. |
| Latest point | Only at EG-9, after EG-6. |

## 3. Open questions

Each open question is marked TO VERIFY and is written so that it has a definite answer. "Who can answer" names a body only as the publisher or administrator of the rule, or a role; QWATT has approached none of them. "Merges" lists the local identifiers that the question replaces; a local identifier that covers several subjects appears under several questions.

### 3.1 Questions that block engineering now

| Question | Subject | Needed for |
|---|---|---|
| OQ-01 | Electricity-law articles on self-generation, later amendments and pending bills | EG-1 (c) reading log |
| OQ-03 | RENOVA terms, eligibility and roles | EG-1 (c) reading log; EG-2 (whether B2 has a gap to fill) |
| OQ-18 | Versions and dates of the scheme documents | EG-1 (c) |
| OQ-34 | Availability and register behaviour of the generation meter | EG-4 (bench read); EG-5 (a) (first procurement document) |
| OQ-40 | Gateway hardware properties | EG-4 |
| OQ-58 | Conformance to RFC 8785, RFC 6962 and RFC 8032 | EG-1 (c); the first hashed object of the new format |
| OQ-59 | Ledger sequence-number rule and finality | EG-1 (c); EG-4 where the ledger anchor is kept |
| OQ-60 | Second anchor | EG-1 (b) (the criterion); EG-4 (the spike) |
| OQ-63 | Hardware-key signing of the envelope | The command-line tool of the core build; EG-5 (b) |
| OQ-64 | Deployed commit of the public site. Answered for content on 2026-12-31; the hosting record and the repeat after the corrections are open | EG-1 (a); any enquiry to an outside party other than counsel |
| OQ-65 | Checks on existing work that are still not run | EG-4 |
| OQ-69 | Administrator rights and branch protection | EG-1 (b); the fix-first work |
| OQ-70 | Accounts of the AI assistant on each host | Any further run of the existing services; EG-1 (b) |
| OQ-71 | Compromise time of the exposed anchoring key | EG-1 (a) (legacy notice) |
| OQ-72 | Legacy issuer keys, master keys and backups | EG-1 (a) (retirement steps); EG-5 (b) (restore drill, from its paper backup, of each key held in a file) |
| OQ-73 | Funding-programme terms | EG-1 (b): the funder row, due before the criterion is signed |
| OQ-75 | Database features on the managed service | EG-4 |
| OQ-77 | Accuracy of the solar-position function | EG-4; activation of DQ-010 |
| OQ-78 | Effort estimate and work breakdown | study FD-13; EG-1 (b) |
| OQ-79 | Sources without a register entry and research conflicts | EG-1 (c) |
| OQ-85 | Historical datasets for `ENV-B` | EG-4 |
| OQ-86 | Inventory and effort of each anchoring branch | EG-1 (b): owed with the signed criterion |
| OQ-88 | How a lot reaches T3 | Settled by doc 15 §13.3 and no longer blocking; the row keeps the number |

The table has 22 open questions and the settled OQ-88. Most of these are answered by the reading of EG-1 (c) or by the founders from their own records. One depends on a person outside QWATT: the criterion of OQ-60 is judged at EG-4 on proofs verified by the person who repeats the gate run (DEP-08). The questions on the carbon texts (OQ-43, OQ-44, OQ-48) left this list when doc 15 moved those texts to EG-8 and removed the emission calculation from the build (CH-16).

### 3.2 Chilean regulation and registries

#### OQ-01 · Electricity-law articles on self-generation, later amendments and pending bills

| Field | Entry |
|---|---|
| Question | TO VERIFY: What do LGSE Arts. 149 bis, 149 quáter, 150 bis and 150 ter say in the official consolidated text; was the LGSE amended after 22 October 2026; what do Leyes 21.806, 21.833 and 21.850 and the resolutions on the 300 kW free-customer threshold change; what is the status of bills Boletín 14755-08 and 17850? |
| Why it matters | Every statement of the study on self-generation, net billing and the ERNC quota rests on these articles. EG-1 (c) lists the self-generation articles. Bill 14755-08 would oblige the Coordinador to keep traceability systems, which bears on the gap hypothesis. |
| Found by the study | Statute text was read on mirrors only; the consolidated pages of the official publisher returned a script shell (doc 03 §1.1). Snippet-level, TO VERIFY. |
| Who can answer | Biblioteca del Congreso Nacional (LeyChile); Diario Oficial; the Senate and Chamber bill trackers. |
| How to resolve | Open the consolidated text at the publisher, log it with its file hash (EG-1 (c)), and record each difference from doc 03 §3.5 and §3.6. |
| Blocks | EG-1 (c) reading log. Backlog: BL-021. |
| Priority | Blocks engineering now |
| Merges | VA-01, VA-02, VA-11, TV04-14, TV08-02 |

#### OQ-02 · ERNC quota certificate and voluntary claims

| Field | Entry |
|---|---|
| Question | TO VERIFY: Do distributors issue the Art. 149 quáter certificate for net-billing injections, in what form and where is it recorded; does use of generation for the ERNC quota, or transfer of that certificate, bar a voluntary certificate for the same MWh (and the reverse); what does the ERNC registry publish per generator? |
| Why it matters | Decides whether a net-billing or quota-counted site can carry any voluntary claim, and what a declarant must state under CH-02. |
| Found by the study | The quota, its registry and the certificate are reported. One voluntary standard for Chile is reported to exclude generation counted toward ERNC requirements [R2:S71] [R3:S65] (snippet-level, TO VERIFY). No rule on the interaction was read. |
| Who can answer | The Coordinador as keeper of the ERNC registry; distributors; the Issuer for Chile; Chilean energy counsel. |
| How to resolve | Read LGSE Art. 150 bis and the registry's published procedure; put the question in writing to the Coordinador after EG-1 (a). |
| Blocks | EG-8 (any registry-facing field). The wording of the claim-status declaration. |
| Priority | Blocks external use |
| Merges | VA-08, VA-27, TV08-02, TV08-03, TV12-12 |

#### OQ-03 · RENOVA terms, eligibility and roles

| Field | Entry |
|---|---|
| Question | TO VERIFY: What do the RENOVA terms of use and user guide state on the attribute model, the ownership rule, cost, eligibility of PMGD, net-billing and behind-the-meter generation, exports, any API, any verifier or third-party role, and the scope (SEN only); does the Coordinador check RENOVA against the ERNC registry? |
| Why it matters | Decides whether small self-generation is already served by a free official registry, which would remove the gap that Model B2 assumes (doc 04 §7). |
| Found by the study | RENOVA is reported as free to users and operated by the Coordinador [R2:S1] [R1:S21] [R8:S36] (snippet-level, TO VERIFY). Terms and guide were not opened. |
| Who can answer | Coordinador Eléctrico Nacional, as operator of RENOVA. |
| How to resolve | Open the terms and the user guide (list of EG-1 (c)); then one written question on eligibility of a behind-the-meter site. |
| Blocks | EG-1 (c) reading log (BL-021); EG-2 (whether B2 has a gap to fill). |
| Priority | Blocks engineering now |
| Merges | VA-09, TV04-14, TV04-15, TV08-08, TV12-11 |

#### OQ-04 · Choice between I-REC(E) and RENOVA

| Field | Entry |
|---|---|
| Question | TO VERIFY: At what granularity must a registrant choose between I-REC(E) and RENOVA (plant, period or MWh), and do the Coordinador and the Issuer exchange data to enforce the choice? |
| Why it matters | Decides what a claim-status declaration can truthfully say, and whether any cross-check exists outside QWATT. |
| Found by the study | Registrants are reported to choose by signed declaration, with no technical interlock found [R2:S44] (snippet-level, TO VERIFY). |
| Who can answer | The Issuer for Chile; the Coordinador. |
| How to resolve | Read the Chile Country Assessment Report; ask both bodies in writing at EG-2. |
| Blocks | EG-2; EG-8. |
| Priority | Blocks external use |
| Merges | VA-13, TV12-10 |

#### OQ-05 · Coordinador data services and Art. 72-2 certification

| Field | Entry |
|---|---|
| Question | TO VERIFY: On what terms may a party that is not a coordinated entity obtain a key for the Coordinador's public APIs (measurement and SIP services): official manual, licence, rate limits, redistribution rights, data latency, plant-level fuel or emission data; what are the procedures and eligible certifiers under LGSE Art. 72-2? |
| Why it matters | Version 2 builds no interface to the Coordinador. The answer is needed only if settlement data, an hourly factor or tier T4 returns. |
| Found by the study | An API portal is reported; the page was not opened [R1:S39] (snippet-level, TO VERIFY). Plant-level emission reporting to the environmental regulator is reported [R6:S62] (snippet-level, TO VERIFY). |
| Who can answer | Coordinador Eléctrico Nacional, in writing. |
| How to resolve | Open the portal documentation; request the terms in writing. |
| Blocks | EG-8 (matching, factor work); a second site type after EG-6. |
| Priority | Background |
| Merges | VA-03, VA-04, TV06-04, TV12-17, doc 07 §10.3 item 4 |

#### OQ-06 · PMGD metering rules

| Field | Entry |
|---|---|
| Question | TO VERIFY: What do DS 88 (consolidated) and the 2026 PMGD connection norm require on metering, the meter clock (reported as UTC−3 all year within three minutes), availability and reporting, and does any of it apply at low voltage? |
| Why it matters | Only if a PMGD site is considered. The first pilot site is a behind-the-meter PV-only installation. |
| Found by the study | Values come from a third-party text [R1:F20] and a resolution seen as a search summary [R1:S12] (snippet-level, TO VERIFY). |
| Who can answer | CNE; Ministerio de Energía; the Coordinador. |
| How to resolve | Open the norm and its approving resolution. |
| Blocks | Phase 8 (other site classes). |
| Priority | Background |
| Merges | VA-06, TV06a-07 |

#### OQ-07 · Settlement-metering annex

| Field | Entry |
|---|---|
| Question | TO VERIFY: What does the settlement-metering annex in force state on accuracy class wording, instrument-transformer class, integration period, memory depth, time synchronisation and who may verify meters; did Res. Ex. CNE 45/2026 change it? |
| Why it matters | Version 2 uses no settlement data and no tier T4. The text matters if a settlement-metered site or T4 returns. |
| Found by the study | Class 0.2 and 15-minute data are reported (snippet-level, TO VERIFY); the annex was not opened. |
| Who can answer | CNE; the Coordinador. |
| How to resolve | Open the annex at the publisher. |
| Blocks | EG-6 decision on further site types. |
| Priority | Background |
| Merges | VA-05, TV06-06 |

#### OQ-08 · Official time and the time base of bills

| Field | Entry |
|---|---|
| Question | TO VERIFY: Which decree fixes Chile's official time and its seasonal changes, until when; what time base do distributor bills and each Coordinador series use? |
| Why it matters | QWATT stores UTC, and rules DQ-006 and DQ-007 are deferred. The answer matters for reading bill dates in the reviewer's site energy balance and for any later local-time report. |
| Found by the study | Not researched. Transition dates in doc 06a §4 and doc 13 §5.6 come from the tz database of the study environment, which is not a registered source. |
| Who can answer | Diario Oficial; Ministerio de Energía; the distributor of the chosen site. |
| How to resolve | Open the decree; register the tz database version in doc 19; ask the distributor for the time base of its reading dates. |
| Blocks | Nothing in the build. The site energy balance at EG-6. |
| Priority | Background |
| Merges | VA-26, TV06a-08, TV13-09 |

#### OQ-09 · Climate-law instruments and offset auditors

| Field | Entry |
|---|---|
| Question | TO VERIFY: What do the regulations under Ley 21.455 (Arts. 30 and 41), DS 32/2024, the green tax after Ley 21.850, DS 4/2023 and SMA Res. Ex. 2540 require, in particular of external auditors of offset projects? |
| Why it matters | Fixes the boundary between an attribute record, a reported inventory and an offset, and whether any Chilean auditor category could ever read QWATT evidence. |
| Found by the study | Accreditation under ISO/IEC 17029 and ISO 14065 is reported as a condition for the offset auditors [R4:S45] (snippet-level, TO VERIFY). Texts not opened. |
| Who can answer | Ministerio del Medio Ambiente; Superintendencia del Medio Ambiente; Diario Oficial. |
| How to resolve | Open the resolution and the decrees. |
| Blocks | EG-8 (any carbon output outside QWATT). |
| Priority | Background |
| Merges | VA-22, doc 07 §10.3 item 15 |

#### OQ-10 · Accreditation scope in Chile for verification of generation evidence

| Field | Entry |
|---|---|
| Question | TO VERIFY: Does INN accredit validation and verification bodies under ISO 14065 and ISO/IEC 17029; does any accreditation scope in Chile cover evidence of renewable-electricity generation; what replaced the IAF and ILAC arrangements on 1 January 2026 and who are its signatories; what type of engagement would a verification body offer for this subject? |
| Why it matters | Decides whether accredited verification is reachable at all (AF-51, AF-54). Without a scope the ceiling stays `externally reviewed (non-accredited)` (EG-7). |
| Found by the study | INN is reported to accredit calibration laboratories under ISO/IEC 17025 and to have signed the ILAC arrangement [R5:S79] (snippet-level, TO VERIFY). Nothing was found on verification bodies. The successor arrangement appears only in fact-check evidence with no register entry. |
| Who can answer | INN, as national accreditation body; the successor accreditation cooperation; a candidate verification body (DEP-14). |
| How to resolve | Search INN's directory; then one conversation with a verification body (EG-2) and its written statement of the engagement type (EG-7). |
| Blocks | EG-2 (one conversation); EG-7; Phase 5 and Phase 7. |
| Priority | Blocks external use |
| Merges | VA-19, VB-10, VB-10a, TV04-04, TV11-08, TV13-06, TV15-14, doc 14 §10 Q-14, doc 07 §10.3 item 15 |

### 3.3 International schemes and roles

#### OQ-11 · A QWATT record against the scheme rule on other instruments

| Field | Entry |
|---|---|
| Question | TO VERIFY: Does the I-REC Code in force, or the per-request declaration a registrant signs in Chile, treat a QWATT evidence record, package, checkpoint anchor or public statement for the same energy as "another certificate or similar instrument"? |
| Why it matters | Decides whether a registrant can use QWATT at all (AF-02; doc 14 §10, Q-01). Under CH-03 nothing is public, so the question no longer blocks the pilot; it blocks Model B2 and any public statement denominated in energy. |
| Found by the study | The rule and the declaration are reported from search summaries of the Code [R8:S07] and the Chile Country Assessment Report [R2:S44] (snippet-level, TO VERIFY). Neither text was opened. The auditor holds AF-02 answered in design, with the remark that the compatibility question cannot be answered by design and that EG-2 puts it to the Issuer without the specimens the audit asked for (doc 15 §A.2). EG-1 (c) now also names the scheme's registrant and participant terms. |
| Who can answer | The Issuer for Chile; the scheme's secretariat; Chilean counsel for the reading. |
| How to resolve | Read both texts and the registrant terms (EG-1 (c)). Then put the question to the Issuer in writing with a specimen confidential package and a specimen checkpoint file, as the audit asked (doc 15 §A.2, AF-02; BL-023). |
| Blocks | EG-2; EG-8; study FD-01 for B2. |
| Priority | Blocks external use |
| Merges | VA-13, TV04-08, TV08-04, TV09-20, TV12-09, TV13-07, TV15-03, doc 14 §10 Q-01 |

#### OQ-12 · Identity of the I-REC(E) Issuer for Chile

| Field | Entry |
|---|---|
| Question | TO VERIFY: Which organisation is the accredited I-REC(E) Issuer for Chile on the study date and since when; which organisations are the Issuers in the other Latin American countries of doc 03 §3.12; what are the Chilean Issuer's device and issuance checklists and service times? |
| Why it matters | Every question of EG-2 is addressed to this body. |
| Found by the study | Reported as SCX (Santiago Climate Exchange) [R3:S8] [R3:S27] (snippet-level, TO VERIFY). The issuers page was not opened. |
| Who can answer | I-TRACK Foundation, as publisher of the list of Issuers. |
| How to resolve | Open the issuers page and log it with the reading of EG-1 (c). The page is not on the list of EG-1 (c); it is needed before the questions of EG-2 can be addressed. |
| Blocks | EG-2. |
| Priority | Blocks external use |
| Merges | VA-12, VB-03, TV12-01 |

#### OQ-13 · Evidence the Issuer accepts where no settlement meter measures

| Field | Entry |
|---|---|
| Question | TO VERIFY: For generation that no settlement meter measures, what evidence does the Issuer for Chile accept: a class-declared sub-meter that is not a settlement meter, at which measurement point, gross or net of auxiliary and site loads, AC or DC side, which meter counts where two exist, what share of estimated data, what ceiling evidence; who may act as Production Auditor, when and at whose cost; does a non-accredited outside review carry any weight; what does Code v1.13 say on the evidence hierarchy and on the auditor's independence? |
| Why it matters | Decides whether the measurement basis of Version 2 has any use beyond method development (AF-47; doc 14 §10, Q-02). It is the fourth and the fifth of the five questions of EG-2: the quantity the scheme means (gross or net of site loads, AC or DC), and the evidence accepted where no settlement meter measures. |
| Found by the study | "Other independent evidence of similar or greater quality" with an independent Production Auditor is reported [R3:S17] [R3:S19] (snippet-level, TO VERIFY); the wording seen is from an earlier Code version. The Issuer's FAQ is reported to ask, for an on-site plant that mainly serves one client, for sales invoices and the client contract as production evidence [R2:S62] (snippet-level, TO VERIFY). Who acts as Production Auditor in Chile is unknown. AF-47 is one of the three findings that cannot be answered by design (doc 15 §A.7). The question on gross or net, AC or DC, which the first reading found missing, is now in EG-2 (doc 15 §13.1); nobody has been asked. |
| Who can answer | The Issuer for Chile; the Code Manager for the text. |
| How to resolve | Read Code v1.13 (EG-1 (c)). Send the two questions in writing (EG-2; BL-023). The founders may instead record a decision to proceed without the reply (doc 15 §A.2, AF-47). |
| Blocks | EG-2; EG-8; whether the pilot is more than a method test (study FD-15). |
| Priority | Blocks external use |
| Merges | VA-14, VB-02b, VB-03, TV04-02, TV06-01, TV06a-13, TV08-05, TV11-10, TV12-02, TV13-07, TV15-03, doc 14 §10 Q-02 |

#### OQ-14 · Registry increment, remainder, period rule, deadlines and forms

| Field | Entry |
|---|---|
| Question | TO VERIFY: What is the registry's smallest issue increment; how is a remainder below it treated; may a request include a tail from an earlier period or add volume to a period that already has a certificate; which calendar and time zone bound a production period; how are corrections after issuance handled; which Residual Mix Deadline dates are in force, where are they set and do they bind the request or the issuance; what are the current versions and fields of forms SF-02 and SF-04? |
| Why it matters | These are the first three questions of EG-2. Version 2 holds lots by period in integer mWh and builds nothing on the answers; they decide the shape of any later hand-over. |
| Found by the study | An increment of six decimals of a MWh is reported, and deadline dates were found on pages that are in no source register (snippet-level, TO VERIFY). The research streams disagree on where the deadlines are set. |
| Who can answer | The Registry Operator and Code Manager; the Issuer for Chile. |
| How to resolve | Read the Code, the registry user guides and the forms (EG-1 (c)); then the written questions of EG-2. |
| Blocks | EG-2; EG-8. |
| Priority | Blocks external use |
| Merges | VB-01g, VB-02e, VB-02k, VB-22, TV04-15, TV06-02, TV06-15, TV08-06, TV12-03, TV12-04, TV12-08, TV12-23 |

#### OQ-15 · Production Groups

| Field | Entry |
|---|---|
| Question | TO VERIFY: What Production Group limits does the Code in force set; does the Issuer for Chile support groups for rooftop-scale sites; how is one issuance for a group identified? |
| Why it matters | Decides whether small sites could ever be handled together, which changes the cost per site in doc 04 §7.3. |
| Found by the study | Limits of 50 facilities and 5 MW are reported by one research stream for v1.13 and by another for an earlier version (snippet-level, TO VERIFY). |
| Who can answer | The Code Manager; the Issuer for Chile. |
| How to resolve | Read the Code (EG-1 (c)); ask the Issuer (EG-2). |
| Blocks | EG-2; the break-even of CH-01. |
| Priority | Blocks external use |
| Merges | VA-14, VB-02c, VB-22, TV04-13, TV08-18, TV12-13 |

#### OQ-16 · Storage and hybrid configurations in the Code

| Field | Entry |
|---|---|
| Question | TO VERIFY: What does the Code in force say on storage, on a hybrid inverter with DC-coupled storage and on a DC-side generation quantity; how are storage injections treated under net billing? |
| Why it matters | Battery, hybrid and DC-side sites are deferred behind EG-6. The answer decides whether they are worth re-opening. |
| Found by the study | The storage statement seen is from a superseded Code version (snippet-level, TO VERIFY). |
| Who can answer | The Code Manager; the Issuer for Chile; SEC for net billing. |
| How to resolve | Read the storage section of the Code in force. |
| Blocks | EG-6 decision on a second site type. |
| Priority | Background |
| Merges | VB-02d, TV08-11, TV08-23 |

#### OQ-17 · Scheme and Issuer fees

| Field | Entry |
|---|---|
| Question | TO VERIFY: What does the Issuer for Chile charge for registration and issuance, which fee schedule of the registry is in force, and what would a Production Auditor charge? |
| Why it matters | Input to the break-even of CH-01 and to study FD-04. Reported figures are quoted in docs 03, 04 and 12 only as "reported, not reproduced, TO VERIFY" and are used in no cost reasoning; this register repeats none. |
| Found by the study | Two reported registration figures disagree between research streams; a Production Auditor's fee was not found [R2:S62] [R2:S53] (snippet-level, TO VERIFY). |
| Who can answer | The Issuer for Chile; I-TRACK Foundation, as publisher of the fee schedule. |
| How to resolve | Open the fee schedule and the Issuer's tariff; ask for the rest at EG-2. |
| Blocks | EG-2; study FD-04. |
| Priority | Blocks external use |
| Merges | VA-15, VB-02g, TV04-13, TV12-24 |

#### OQ-18 · Versions and dates of the scheme documents

| Field | Entry |
|---|---|
| Question | TO VERIFY: Is there a version of the I-REC Code for Electricity after v1.13, or one that takes effect on 1 January 2027; what is the title-page date of the International Attribute Tracking Standard v1.1 and is there a later version; when was SD-02 v3.0 released; how many countries and accredited Issuers does the scheme list; which version of the EnergyTag Scheme Standard does its endorsement concern? |
| Why it matters | Every rule the study attributes to the scheme carries a version. A reading of the wrong version is not a reading. |
| Found by the study | v1.13 of 12 June 2025 is the latest found [R8:S07] [R3:S17] (snippet-level, TO VERIFY). |
| Who can answer | I-TRACK Foundation; the Code Manager. |
| How to resolve | Record version and date from each title page in the EG-1 (c) reading log. |
| Blocks | EG-1 (c). |
| Priority | Blocks engineering now |
| Merges | VA-16, VB-01a, VB-01f, VB-01h, VB-02a, VB-02i |

#### OQ-19 · Platform Operator accreditation and Verification Label

| Field | Entry |
|---|---|
| Question | TO VERIFY: What are the criteria, fees and steps for I-TRACK Platform Operator accreditation and for a Verification Label; what is the scope of the first approved label; must a label holder also be a Platform Operator; must every platform connected with the registry be accredited; is either status needed for the role Version 2 gives QWATT? |
| Why it matters | Input to study FD-07. Neither status is held or sought. |
| Found by the study | Both roles are reported [R8:S04] [R8:S19] [R8:S19b] (snippet-level, TO VERIFY). Criteria for the label were not retrieved. |
| Who can answer | I-TRACK Foundation secretariat. |
| How to resolve | Open the Labelling Authority and Platform Operator pages and the accreditation agreement. |
| Blocks | study FD-07; Phase 7. Nothing before EG-8. |
| Priority | Background |
| Merges | VA-15, VB-01b, VB-01d, VB-02f, TV04-03, TV11-11, TV12-15, TV13-08 |

#### OQ-20 · Rule on further tradable instruments and on publishing identifiers

| Field | Entry |
|---|---|
| Question | TO VERIFY: What is the exact text, and which document carries it, of the scheme's default rule on further tradable instruments and of the Participant terms on creating tradable products or publishing certificate identifiers? |
| Why it matters | Bears on the legacy testnet units, and on whether any later public page may show an external identifier. |
| Found by the study | A default prohibition is reported from platform reports (snippet-level, TO VERIFY). The registrant and participant terms, which the first reading found missing, are now on the list of EG-1 (c) (doc 15 §13.1); they are unread. |
| Who can answer | I-TRACK Foundation; the Registry Operator. |
| How to resolve | Read the registrant and participant terms (EG-1 (c)) and one current platform report. |
| Blocks | EG-1 (c); EG-8. |
| Priority | Blocks external use |
| Merges | VA-16, VB-01c, VB-02h, TV12-14 |

#### OQ-21 · Registry API and delegated access

| Field | Entry |
|---|---|
| Question | TO VERIFY: On what terms may a registry user reach its own account by API (functions, contract, fees, sandbox); may a service provider be a delegated or read-only user; does the 2026 API guidance define any function for a data or evidence provider? |
| Why it matters | Registry adapters are deferred behind EG-8 (CH-02). No API is assumed. |
| Found by the study | API access is reported as open to registry users, with one key per user function; no endpoint reference was found [R8:S02] [R8:S03] (snippet-level, TO VERIFY). |
| Who can answer | The Registry Operator; I-TRACK Foundation secretariat. |
| How to resolve | Open the 2026 guidance. |
| Blocks | EG-8. |
| Priority | Background |
| Merges | VB-01e, TV11-16, TV12-05 |

#### OQ-22 · What a registry user and a third party can see

| Field | Entry |
|---|---|
| Question | TO VERIFY: What can an account holder see and export from the registry (pending requests, reserved, suspended, withdrawn or corrected states); is there a public device or issuance list; how does a third party verify a Redemption Statement or an issuance confirmation; what form do certificate identifiers take; how long is a device registration valid and what do its forms ask on public funding and other schemes? |
| Why it matters | Decides what QWATT could ever observe of a claim made elsewhere. Today it can observe nothing (doc 15 §12.1, rank 7). |
| Found by the study | A verification route for redemption statements is reported; form fields are partly from memory [R8:M1] (from memory, TO VERIFY). |
| Who can answer | The Registry Operator; any registrant. |
| How to resolve | Read the registry user guides; ask one registrant to show an export. |
| Blocks | EG-8. The one-page table of what is observable per registry (doc 15 §A.2, AF-36). |
| Priority | Background |
| Merges | TV05-08, TV08-07, TV08-10, TV10-05, TV12-06, TV12-07, TV12-19 |

#### OQ-23 · Hourly issuance

| Field | Entry |
|---|---|
| Question | TO VERIFY: Does the I-REC registry issue certificates with an hourly production period, and does RENOVA record production periods finer than a day? |
| Why it matters | Hourly evidence from QWATT is not a recognised granular certificate; the answer shows whether any recognised hourly instrument exists in Chile. Version 2 states no hourly quantity from a meter without a clock (CH-07). |
| Found by the study | Not established (snippet-level, TO VERIFY). |
| Who can answer | The Registry Operator; the Coordinador. |
| How to resolve | Read the registry user guides and the RENOVA guide. |
| Blocks | EG-8 (matching). |
| Priority | Background |
| Merges | VA-16, VB-02j, doc 07 §10.3 item 11 |

#### OQ-24 · Impartiality and incompatible roles

| Field | Entry |
|---|---|
| Question | TO VERIFY: What do ISO/IEC 17029 and ISO 14065 require on impartiality as published; does any clause of the International Attribute Tracking Standard or of the EECS Rules make the issuing and the auditing roles incompatible? |
| Why it matters | Supports the rule that founders are never independent auditors (ADR-021) and the rejection of Model A. |
| Found by the study | Stated from summaries; the standards were not purchased (snippet-level, TO VERIFY). |
| Who can answer | ISO, through a national standards body; I-TRACK Foundation; AIB. |
| How to resolve | Purchase and read the two ISO standards before any assurance step (EG-7). |
| Blocks | EG-7. |
| Priority | Background |
| Merges | TV04-10, TV11-09 |

#### OQ-25 · European framework facts

| Field | Entry |
|---|---|
| Question | TO VERIFY: European framework: current wording of Article 19 and its 2025 corrigendum, transposition count, the Energy Community decision, the hydrogen and data-centre delegated acts, EN 16325:2025 (date, granularity, revision), the EECS Rules version in force and the wording of the face-value rule. |
| Why it matters | Context for doc 03a. No Version 2 element depends on it. |
| Found by the study | Snippet-level, TO VERIFY. The research streams give different EECS Rules versions. |
| Who can answer | EUR-Lex; the European Commission; a national standards body for EN 16325; AIB. |
| How to resolve | Open only if Phase 8 considers a European market. |
| Blocks | Phase 8. |
| Priority | Background |
| Merges | VB-04, VB-04a, VB-04b, VB-04c, VB-04d, VB-04e, VB-05, VB-06, VB-06a, VB-06b, VB-22 |

#### OQ-26 · United States and other registries

| Field | Entry |
|---|---|
| Question | TO VERIFY: United States and other registries: the approved text of ERCOT NPRR1264; reporting roles and hourly rules of NEPOOL-GIS, PJM-GATS, NAR, WREGIS and M-RETS; whether the TIGR registry is usable in Chile; Green-e version date; the FTC Green Guides review; hourly matching under the 45V rules; the unknown cells of the registry table of doc 12 §2. |
| Why it matters | Context only. |
| Found by the study | Snippet-level, TO VERIFY; none reproduced by the fact-check. |
| Who can answer | Each registry administrator; the Center for Resource Solutions; the FTC. |
| How to resolve | Open only if Phase 8 considers these markets. |
| Blocks | Phase 8. |
| Priority | Background |
| Merges | VB-07, VB-07a, VB-07b, VB-07c, VB-07d, VB-07e, TV12-26 |

#### OQ-27 · EnergyTag standards

| Field | Entry |
|---|---|
| Question | TO VERIFY: EnergyTag: official dates of Scheme Standard Version 2 and Matching Standard V1 and any newer version; accredited issuers and whether one operates in Chile; the transfer and cancellation rules of Configuration 3; the requirements for measurement data and the role through which a third party's hourly data could enter a scheme; the registry API specification; the six double-counting risks. |
| Why it matters | Matching is deferred behind EG-8. Internal hourly figures must never be presented as conforming to the Matching Standard, whose content was not retrieved. |
| Found by the study | Accreditation is reported as needed for the label [R4:S50] (snippet-level, TO VERIFY). |
| Who can answer | EnergyTag, as publisher. |
| How to resolve | Open the two standards and the list of accredited issuers. |
| Blocks | EG-8. |
| Priority | Background |
| Merges | VB-11, VB-11a, VB-11b, VB-11c, VB-11d, VB-11e, VB-11f, doc 07 §10.3 item 11 |

#### OQ-28 · Buyer-side criteria and market boundary

| Field | Entry |
|---|---|
| Question | TO VERIFY: Buyer-side criteria: RE100 cancellation wording and market boundary for Chile; the CDP 2026 technical note; SBTi Version 2.0 criteria on deliverability and hourly reporting; the 24/7 coalition's technical criteria; the list of Sistemas Medianos. |
| Why it matters | Shows what a corporate user of evidence would have to meet. No Version 2 element depends on it. |
| Found by the study | Snippet-level, TO VERIFY. |
| Who can answer | Climate Group; CDP; SBTi; Ministerio de Energía for the Sistemas Medianos. |
| How to resolve | Open before any conversation with a corporate payer cites them (EG-2). |
| Blocks | EG-2 conversations with possible payers; EG-8. |
| Priority | Background |
| Merges | VB-12, VB-12a, VB-12b, VB-12c, VB-12d, doc 07 §10.3 item 10 |

#### OQ-29 · Prior-art projects

| Field | Entry |
|---|---|
| Question | TO VERIFY: What became of the prior-art projects cited in doc 04 §5: the corporate outcome of WePower, the present status of Transelec Pulse, and which ledger Cero Trade uses and what it writes there? |
| Why it matters | Doc 04 §5 draws lessons from them. None enters the design. |
| Found by the study | Press and vendor material (snippet-level, TO VERIFY). |
| Who can answer | The company registries; the companies; the scheme's platform report for Cero Trade. |
| How to resolve | Read the platform report on the scheme's site. |
| Blocks | Nothing. |
| Priority | Background |
| Merges | TV04-12 |

### 3.4 Metering, calibration and installation

#### OQ-30 · SEC declaration and installer class for an added meter

| Field | Entry |
|---|---|
| Question | TO VERIFY: Under the rules in force (DS 57, the low-voltage generation connection norm, the SEC instruction reported as Res. Ex. 29.787), does adding a generation meter at the inverter output of an existing installation need a new or amended TE4 declaration; which installer class may do the work; which documents show that an installation is lawfully connected and commissioned; is the sentence on the public pilot page correct? |
| Why it matters | Decides who may install the pilot meter and what paperwork the site needs (EG-5 (a)). The page sentences at `QWATT:piloto.html:309` and `:320` have no source in the study's register. |
| Found by the study | Declaration on form TE4 by an authorised installer is reported [R1:S7] [R5:S69] (snippet-level, TO VERIFY). The installer class was not found. |
| Who can answer | Superintendencia de Electricidad y Combustibles (SEC), as publisher; an installer authorised by SEC (DEP-02). |
| How to resolve | Read the norm (EG-1 (c)); ask an authorised installer for a written answer with the clause it relies on (BL-061). |
| Blocks | EG-1 (c); EG-5 (a) (the installer's written agreement). The two page sentences are in no row of doc 15 §9.2: row 8 covers other lines of the same page, so the founders decide them with study FD-02. |
| Priority | Blocks the pilot |
| Merges | VA-07, TV02-10, TV04-09, TV06a-10, TV08-09, TV11-14, TV13-02, TV15-15 |

#### OQ-31 · Product certification of a non-billing sub-meter

| Field | Entry |
|---|---|
| Question | TO VERIFY: Does a non-billing sub-meter installed behind the customer's meter need SEC product certification; are SEC protocols PE N°4/13 and PE N°4/14 and DS 327 Art. 124 in force; what was the outcome of the 2026 proceedings on meter certification? |
| Why it matters | Decides which meter models may lawfully be installed for evidence only. |
| Found by the study | The protocols exist as files; whether they are in force is unknown [R1:S30] [R5:S72] (snippet-level, TO VERIFY). |
| Who can answer | SEC. |
| How to resolve | Written question to SEC, or the installer's written answer citing the rule. |
| Blocks | EG-5 (a) (meter purchase). |
| Priority | Blocks the pilot |
| Merges | VA-18, TV06-08, TV13-03 |

#### OQ-32 · Accredited calibration laboratories

| Field | Entry |
|---|---|
| Question | TO VERIFY: Which laboratories accredited by INN calibrate AC energy meters of the chosen class and type, per serial number; with what lead time; do they perform on-site tests with a portable reference meter; does a general legal-metrology statute exist in Chile? |
| Why it matters | A laboratory's written quotation for the meter type is one of the four procurement documents: without it nothing is bought for the pilot (EG-5 (a)). The certificate for the serial number is a condition of T3 only; without it lots are stated at T2 (doc 15 §7). |
| Found by the study | Calibration traceability through ISO/IEC 17025 laboratories is reported [R5:S79] (snippet-level, TO VERIFY). No laboratory was identified. The negative finding on a metrology statute is unverified. |
| Who can answer | INN, as publisher of the directory of accredited laboratories; the laboratories (DEP-03). |
| How to resolve | Search the directory; obtain one written quotation for the chosen meter type (BL-061). |
| Blocks | EG-5 (a) (second procurement document); the statement "measured at tier T3". |
| Priority | Blocks the pilot |
| Merges | VA-19, TV06-07, TV13-05, TV15-07, doc 14 §10 Q-06 |

#### OQ-33 · Calibration validity and firmware changes

| Field | Entry |
|---|---|
| Question | TO VERIFY: For how long does a calibration certificate support tier T3, on whose rule; does a firmware change affect a type approval or a calibration certificate, and do vendors update devices remotely? |
| Why it matters | T3 needs a "current" certificate. Rule DQ-029 and rule DQ-021 are deferred. For a pilot of 15 to 26 weeks the design relies on a certificate issued before installation; whether a laboratory states a validity that covers that period is part of this question, and it returns in any case with longer operation. |
| Found by the study | No interval was found. The edition of ILAC P10 is unverified. |
| Who can answer | The calibration laboratory; the meter manufacturer; a production auditor if one is ever involved. |
| How to resolve | Ask the laboratory with the quotation; ask the manufacturer in writing. |
| Blocks | EG-6 (re-opening of DQ-021 and DQ-029). |
| Priority | Background |
| Merges | VB-18, TV06a-05, TV06a-06 |

#### OQ-34 · Availability and register behaviour of the generation meter

| Field | Entry |
|---|---|
| Question | TO VERIFY: Is a type-tested AC meter with a declared class obtainable in Chile whose display shows the cumulative register that its protocol exposes, at a resolution small against a day's generation, with a published register map and a type-test document; what are its register step, data type, width, wrap and reset behaviour, load-profile memory, identity read-back and status bits; what does the site inverter report for overload and for "not implemented"? |
| Why it matters | The whole measurement chain of CH-07 rests on one such meter. A meter that exposes only a floating-point or derived register is refused. |
| Found by the study | No model has been chosen. The module in the existing bench kit has no declared class. No physical meter has been read. |
| Who can answer | The manufacturer or its distributor (DEP-20), by certificates and not datasheets; the founders' bench test. |
| How to resolve | Obtain the type-test document and register map before purchase; read the meter on a bench for at least two weeks, and four where the fallback window of the second anchor is used (EG-4). |
| Blocks | EG-4 (bench read; BL-032); EG-5 (a) (first procurement document). |
| Priority | Blocks engineering now |
| Merges | VB-16d, TV06-10, TV06-17, TV06a-03, TV06a-18, TV06a-19, TV13-15, TV15-06, doc 14 §10 Q-06 |

#### OQ-35 · IEC class limits and clause numbers

| Field | Entry |
|---|---|
| Question | TO VERIFY: What are the error limits, including at low load, and the clause numbers of IEC 62053-21, -22 and -41 and IEC 61869-2; is the class index a percentage limit under reference conditions; what is the status of IEC 62053-23:2020; which meter class does IEC 61724-1:2021 assign to each monitoring class? |
| Why it matters | The pilot's bound PC-1 and failure PF-3 use the meter's class limit. The mapping between class systems is not stated in Version 2 (doc 15 §A.2, AF-46). |
| Found by the study | No clause number or limit table was retrieved (snippet-level, TO VERIFY). |
| Who can answer | IEC, through its webstore or INN as national member. |
| How to resolve | Purchase the parts that apply to the chosen meter; the criteria adviser confirms the reading (EG-5 (b)). |
| Blocks | The criteria file (EG-5 (b); BL-066). |
| Priority | Blocks the pilot |
| Merges | VB-14, VB-14a, VB-14b, VB-14d, TV06-05 |

#### OQ-36 · Authenticated meter protocols

| Field | Entry |
|---|---|
| Question | TO VERIFY: Does any meter or inverter sold in Chile implement authenticated Modbus, signed SunSpec models or DLMS suite 1 signing with an exportable signature; what do the Modbus/TCP Security and Secure SunSpec specifications finally state? |
| Why it matters | The pilot bus is unauthenticated: another device could answer for the meter (doc 15 §5.3, step 2). A signing meter would remove that assumption. |
| Found by the study | Plain Modbus has no authentication. Device support was not found (snippet-level, TO VERIFY). |
| Who can answer | Meter and inverter vendors; the Modbus Organization; the SunSpec Alliance; the DLMS User Association. |
| How to resolve | Ask with the meter quotation. |
| Blocks | Nothing in the first pilot; the choice of a second meter after EG-6. |
| Priority | Background |
| Merges | VB-14c, VB-14e, VB-16, VB-16a, VB-16b, VB-16c, VB-16e, TV06-11, TV10-04 |

#### OQ-37 · Other standards facts of doc 03a

| Field | Entry |
|---|---|
| Question | TO VERIFY: Other standards facts cited in doc 03a §8 and §9: publication of ANSI C12.1-2026; the OIML R 46 revision and Chile's OIML status; the operative text of Directive (EU) 2026/706 and the status of EN 50470-3 and -4; the date of NIST SP 800-82 Rev. 3; transition dates of BSI TR-03109-1 v2.0; the feature set of the IETF energy-attestation draft; three vendor and regulator statements on inverter data. |
| Why it matters | Context. No Version 2 element depends on them. |
| Found by the study | Snippet-level, TO VERIFY. |
| Who can answer | The publishers named in doc 03a §16. |
| How to resolve | Open only where a later document cites the fact. |
| Blocks | Nothing. |
| Priority | Background |
| Merges | VB-15, VB-15a, VB-15b, VB-15c, VB-17, VB-17a, VB-17b, VB-17c, VB-20 |

#### OQ-38 · Distributor data, bills and meter registration

| Field | Entry |
|---|---|
| Question | TO VERIFY: What interval or billing data does the distributor of the chosen site give a customer, or a third party with the owner's consent; what is its billing period and are bills marked when a reading is estimated; does its meter register import and export on the sum of the phases or phase by phase; may the reviewer read the display of the distributor's meter? |
| Why it matters | The reviewer's site energy balance is the only reference outside the generation meter (CH-07, item 11). Twelve months of bills based on actual readings are a Must for site selection. The billing cycle and reading dates must be known before commissioning: the pilot needs two complete billing periods, and a two-month cycle can need the whole 26 weeks (doc 15 §7). |
| Found by the study | Not known for any distributor. The amended design has the reviewer read the display of the distributor's meter at the inspection and at close-out, or state in the opinion that the balance rests on the owner's bills alone (CH-07, item 11; EG-6). AF-13 stays partly answered (doc 15 §A.7). |
| Who can answer | The distributor of the chosen site (DEP-12); SEC for the customer's right. |
| How to resolve | The owner asks the distributor in writing before the site agreement is signed; twelve months of bills are collected (BL-063). |
| Blocks | EG-5 (a) (site selection); EG-6 (the balance and the reviewer's readings). |
| Priority | Blocks the pilot |
| Merges | VA-07, TV05-13, TV06-03, TV06-16, TV06a-09, TV13-04, TV13-13, TV15-20, doc 14 §10 Q-07, doc 07 §10.3 item 14 |

#### OQ-39 · DC metering and hybrid inverters

| Field | Entry |
|---|---|
| Question | TO VERIFY: Is a class-declared DC meter for string voltages up to 500 V with a readable cumulative register available in Chile; does a hybrid inverter expose separate PV, battery and grid energy registers; does the inverter vendor offer an API that may be read with the owner's consent? |
| Why it matters | Hybrid, battery and DC-side sites are excluded from the first pilot. The kit described on the public pilot page is of this kind and reaches T1 (doc 13 §1.3). |
| Found by the study | Not established. |
| Who can answer | Suppliers; inverter vendors. |
| How to resolve | Only after EG-6, if a second site type is decided. |
| Blocks | EG-6. |
| Priority | Background |
| Merges | TV06-09, TV06-10, TV06-19 |

#### OQ-40 · Gateway hardware properties

| Field | Entry |
|---|---|
| Question | TO VERIFY: For the gateway hardware chosen: clock holdover drift and steps; whether its time source can be authenticated; whether storage and the key file can be encrypted with a key not on the card; spool capacity for 30 days of reads; whether its serial interface can observe frames of another master on the bus. |
| Why it matters | Version 2 requires no secure element and no two-slot update (CH-07, item 10). The clock limit and the 30-day spool are requirements; the drift assumption of 100 ppm has no source. |
| Found by the study | No hardware chosen. All values are engineering defaults. |
| Who can answer | The hardware supplier's documentation; the founders' bench test. |
| How to resolve | Measure on the bench with the meter (EG-4). |
| Blocks | EG-4. |
| Priority | Blocks engineering now |
| Merges | TV05-06, TV05a-10, TV06a-04, TV06a-15, TV06a-22, TV09-22, TV10-02, TV10-07, TV11-17, TV13-16 |

#### OQ-41 · Load-test method and reference instrument

| Field | Entry |
|---|---|
| Question | TO VERIFY: Who will perform the on-site load test, by which method, with a reference instrument whose certificate states what uncertainty; may commissioning proceed where no instrument with a certificate is available? |
| Why it matters | The amended design has one rule (CH-07, item 9; PF-3): the test compares the reference with the register the gateway reads and with the display; the limit is the class limit with a qualifying reference (uncertainty at most one third of the class limit) and the class limit plus the stated uncertainty otherwise; a result outside the limit, with any reference, stops lot approvals and fails the pilot unless the reviewer's opinion finds otherwise. A comparison with a reference that has no certificate is not a load test. T3 needs a load test with a qualifying reference. |
| Found by the study | No tester or instrument identified. The auditor holds weakness NW-3 closed in design and notes two residues: PF-3 can be set aside by the reviewer's written opinion, and whether commissioning may proceed with no load test at all is not stated (doc 15 §A.6 and §A.7). |
| Who can answer | The calibration laboratory or the installer for the instrument; the criteria adviser, in the criteria file, for the case without a certificate. |
| How to resolve | Ask with the laboratory quotation; state the rule and the case without a certificate in the criteria file. |
| Blocks | EG-5 (b) (criteria file; BL-066); the statement "measured at tier T3". |
| Priority | Blocks the pilot |
| Merges | TV13-26 |

#### OQ-42 · Irradiance reference

| Field | Entry |
|---|---|
| Question | TO VERIFY: Which irradiance product covers the pilot location with usable resolution, stated uncertainty, publication delay and a licence that allows the use? |
| Why it matters | Detectors SA-001 to SA-005 are deferred and no irradiance feed is built (CH-15). Version 2 therefore has no automated ceiling on generation (AF-13, partly answered; a risk the founders are asked to accept under study FD-19); the reviewer may run the comparison offline. |
| Found by the study | No provider identified. |
| Who can answer | Data providers. |
| How to resolve | Only if the reviewer asks for it, or at EG-6. |
| Blocks | EG-6. |
| Priority | Background |
| Merges | TV06-12, TV06a-02, TV10-10, TV13-17 |

### 3.5 Emission factors and carbon accounting

#### OQ-43 · Text of Res. Ex. 61/2026

| Field | Entry |
|---|---|
| Question | TO VERIFY: What does the full text of Res. Ex. 61/2026 of the Ministerio de Energía state: formulas, gases covered, GWP set, imports, losses, storage, the residual-factor definition, whether I-REC(E)-certified generation is deducted as RENOVA-traced generation is, the publication calendar and entry into force? |
| Why it matters | Version 2 builds no emission calculation before EG-8 (CH-16). The text is needed there: no factor value may be used until it is opened, and the unit label of any later figure must name the gases. The conformance-vector file uses a factor labelled hypothetical and does not wait for it. |
| Found by the study | Reported as published in the Diario Oficial on 29 September 2026 [R8:S37] [R2:S17] (snippet-level, TO VERIFY). The text was not opened; two identifiers for it are reported. |
| Who can answer | Ministerio de Energía; Diario Oficial. |
| How to resolve | Open the published resolution; it is "the official emission-factor publication" that EG-8 requires in the reading log. |
| Blocks | EG-8: any emission calculation or figure. |
| Priority | Blocks external use |
| Merges | VA-10, TV08-15, TV12-16, doc 07 §10.3 item 1, doc 07 §10.3 item 13 |

#### OQ-44 · Official emission-factor series and values

| Field | Entry |
|---|---|
| Question | TO VERIFY: Which official emission-factor series, with which values for 2021 to 2025 and covering which gases, must a reporter use for a location-based figure in Chile; were earlier years restated; why do the Coordinador's values differ? |
| Why it matters | Decides the number in any later location-based calculation (AF-71; doc 14 §10, Q-15). No calculation is built before EG-8 (CH-16). |
| Found by the study | Values for 2024 and 2025 conflict between sources and none was read at its publisher (snippet-level, TO VERIFY). This register repeats no value. |
| Who can answer | Ministerio de Energía; HuellaChile; a greenhouse-gas accounting practitioner (DEP-18). |
| How to resolve | Read the Ministry's published series under the resolution; record value, unit, gases and date. |
| Blocks | EG-8: any emission calculation or figure (TV15-16 is owned by that gate). Backlog: BL-083. |
| Priority | Blocks external use |
| Merges | VA-23, TV13-14, TV15-16, doc 14 §10 Q-15, doc 07 §10.3 item 2 |

#### OQ-45 · Hourly, marginal and non-official factors, and GWP values

| Field | Entry |
|---|---|
| Question | TO VERIFY: Is an hourly or marginal factor published or planned for Chile; what are the licence, reuse terms and update frequency of each non-official factor source listed in doc 07 §4; what are the AR6 GWP values for SF6 and methane as published with errata? |
| Why it matters | A QWATT hourly factor and seven of eight methods are not built (CH-16). Needed only if the factor registry returns. |
| Found by the study | No official hourly or marginal factor was found (snippet-level, TO VERIFY). |
| Who can answer | The Coordinador; Ministerio de Energía; each publisher; the IPCC tables. |
| How to resolve | Only at EG-8. |
| Blocks | EG-8. |
| Priority | Background |
| Merges | doc 07 §10.3 item 3, doc 07 §10.3 item 5, doc 07 §10.3 item 13, doc 07 §10.3 item 17 |

#### OQ-46 · HuellaChile instructions

| Field | Entry |
|---|---|
| Question | TO VERIFY: Which factor does HuellaChile instruct after Res. Ex. 61/2026, which instruments does it accept in the market method, and how is a RENOVA per-client result to be used there; what does Res. Ex. 6690 require of verifiers? |
| Why it matters | Tells a site owner what its own reporting programme would accept, which is the use Model B1 aims at. |
| Found by the study | HuellaChile is reported to recognise RENOVA [R2:S32] and to recognise verification entities [R4:S46] (snippet-level, TO VERIFY). Its instruction after Res. Ex. 61/2026 was not found. |
| Who can answer | Ministerio del Medio Ambiente, as administrator of HuellaChile. |
| How to resolve | Open the current guidance. |
| Blocks | EG-2 (what a payer for B1 would need); EG-8. |
| Priority | Blocks external use |
| Merges | VA-21, TV04-06, doc 07 §10.3 item 6 |

#### OQ-47 · Residual-factor cross-accounting

| Field | Entry |
|---|---|
| Question | TO VERIFY: Do the official residual factor and the scheme's residual mix each account for the other system's volumes; does Chile appear in the scheme's residual-mix dashboard; does RENOVA's own residual factor continue? |
| Why it matters | Bears on double counting between systems, which QWATT cannot observe. |
| Found by the study | Not established (snippet-level, TO VERIFY). |
| Who can answer | Ministerio de Energía; the Coordinador; I-TRACK Foundation. |
| How to resolve | Read the resolution; open the dashboard. |
| Blocks | EG-8. |
| Priority | Background |
| Merges | VA-23, doc 07 §10.3 item 7 |

#### OQ-48 · GHG Protocol texts and status

| Field | Entry |
|---|---|
| Question | TO VERIFY: What is the status of the Scope 2 Guidance on the study date and the verbatim text of its quality criteria and instrument hierarchy; how are on-site generation consumed on site and generation whose certificates were sold to be treated; what did the standards board decide in December 2026; what does the Corporate Standard state in its current edition; how is Scope 3 category 3 defined? |
| Why it matters | Every wording of doc 07 on scopes and methods comes from memory. AF-26 is one of the three findings that cannot be answered by design (doc 15 §A.7). The amended doc 15 moves both texts, with the Corporate Standard added, from EG-1 to EG-8, where they must be in the reading log before any emission calculation or figure. The conformance-vector file of CH-16 is written before the source is read and is marked so. |
| Found by the study | The 2015 Guidance is taken as operative and the revisions as proposals [R4:M1] (from memory, TO VERIFY); a board vote of July 2025 on the scope of the consultation is reported [R4:S06] (snippet-level, TO VERIFY), and the outcome of the vote planned for about 15 December 2026 was not found. |
| Who can answer | GHG Protocol (WRI and WBCSD), as publisher; a practitioner (DEP-18). |
| How to resolve | Read the Guidance and the Corporate Standard (EG-8); quote with page numbers. |
| Blocks | EG-8. |
| Priority | Blocks external use |
| Merges | VB-08, VB-08a, VB-08b, VB-08e, VB-08f, VB-08g, TV04-07, TV08-16, doc 07 §10.3 item 8, doc 07 §10.3 item 9, doc 07 §10.3 item 12, doc 07 §10.3 item 17 |

#### OQ-49 · ISO standards and avoided-emission definitions

| Field | Entry |
|---|---|
| Question | TO VERIFY: What are the outcome of the draft amendment to ISO 14064-1:2018 and the stage of its revision; the published records of ISO/TS 14064-4, ISO 14064-5 and ISO 14068; the electricity clauses of ISO 14064-1 Annex E and ISO 14067; the definitions of avoided emissions, credits and offsets in ISO 14064-2, ISO 14068, the WBCSD guidance and the ICVCM and VCMI documents? |
| Why it matters | Supports the rule that an avoided-emission estimate is never a credit. Version 2 builds no avoided-emission figure. |
| Found by the study | One tracker reports the amendment cancelled [R4:S33] (snippet-level, TO VERIFY). |
| Who can answer | ISO project pages; the purchased standards; the publishers named. |
| How to resolve | Only at EG-8. |
| Blocks | EG-8. |
| Priority | Background |
| Merges | VB-09, VB-09a, VB-09b, VB-09c, VB-09d, VB-13, doc 07 §10.3 item 15 |

#### OQ-50 · I-REC rule on offsets available to the registrant

| Field | Entry |
|---|---|
| Question | TO VERIFY: What is the exact wording and effect of the reported rule that an I-REC cannot be issued without the emission reductions or offsets available to the registrant? |
| Why it matters | Bears on any emission figure computed for generation that carries a certificate. |
| Found by the study | Reported from the Issuer's FAQ [R2:S62] (snippet-level, TO VERIFY). |
| Who can answer | The Issuer for Chile; I-TRACK Foundation. |
| How to resolve | Read the FAQ and the Code clause behind it. |
| Blocks | EG-8. |
| Priority | Background |
| Merges | doc 07 §10.3 item 16 |

### 3.6 Legal questions

#### OQ-51 · Ownership of the environmental attribute

| Field | Entry |
|---|---|
| Question | TO VERIFY: Does any Chilean statute, regulation or decision define who owns a voluntary environmental attribute; what is the default where a contract is silent (lease, ESCO contract, net billing, power purchase agreement); do any subsidy terms assign or restrict attributes? |
| Why it matters | Renewable generation evidence does not establish who owns the attribute. Version 2 therefore names the signer "declarant" and computes no eligibility (CH-02). |
| Found by the study | No statute was found; ownership appears to be contractual (inference). No search of case law was made. |
| Who can answer | Chilean energy counsel (DEP-09); the funding body for a subsidised site. |
| How to resolve | A question to counsel when the opinion is extended at EG-8. |
| Blocks | EG-8. |
| Priority | Blocks external use |
| Merges | VA-17, TV04-05, TV08-01, TV08-12 |

#### OQ-52 · Regulated-instrument, licence, consumer and advertising exposure

| Field | Entry |
|---|---|
| Question | TO VERIFY: Could an evidence record or package be treated in Chile as a regulated instrument or an offer; does any licence or authorisation apply to a provider of generation evidence; what is the legal relevance of the energy-denominated testnet units and of the `stellar.toml` declaration; do financial-market, consumer-protection or advertising rules bear on the legacy wording, the deployed public sentences or environmental claims by sellers and buyers? |
| Why it matters | Questions 1 and 2 of the six that counsel's opinion answers (EG-3; CH-06). The audit asked that the opinion also cover the deployed public wording; the amended second question names it together with the legacy units (doc 15 §13.1). Counsel has not been consulted: of the four checks of AF-41 this is the one that has not been run (doc 15 §3). |
| Found by the study | Not researched: no search was made and no source is in the register (doc 03 §1.1). The frameworks reviewed show no licence requirement, which is not a finding of absence. |
| Who can answer | Chilean counsel (DEP-09); the regulators counsel names. |
| How to resolve | Scope the opinion as CH-06 words it; hand counsel doc 02 §8 and §9 and the deployed pages (BL-059). |
| Blocks | EG-3; EG-9. |
| Priority | Blocks the pilot |
| Merges | VA-17, VA-25, TV02-11, TV04-05, TV08-13 |

#### OQ-53 · Data-protection regime and its commencement date

| Field | Entry |
|---|---|
| Question | TO VERIFY: On what date does Ley 21.719 take effect; what does Ley 21.855 say as published; is the Agency constituted; what do Arts. 4, 6, 12 and 23 of Ley 19.628 say in the official text? |
| Why it matters | Decides the legal regime of the first reading from a site (AF-08; doc 14 §10, Q-03). Version 2 plans as if the amended law were in force. |
| Found by the study | The one official summary opened gives 1 December 2026 [R1:F1]. A postponement to 15 October 2027 by Ley 21.855 is reported [R1:S36] [R1:S37] (snippet-level, TO VERIFY). Ley 19.628 was read on one mirror [R1:F7] (opened on a third-party mirror, TO VERIFY); it is now on the list of EG-1 (c) (doc 15 §13.1). |
| Who can answer | Diario Oficial; Biblioteca del Congreso Nacional; Chilean data-protection counsel. |
| How to resolve | Open Ley 21.855 in the Diario Oficial and Ley 19.628 at the publisher (EG-1 (c)); counsel confirms the texts read are those in force (EG-3). |
| Blocks | EG-1 (c); EG-3. |
| Priority | Blocks the pilot |
| Merges | VA-20, TV08-14, TV15-05, doc 14 §10 Q-03 |

#### OQ-54 · Personal data, role, legal basis and consent

| Field | Entry |
|---|---|
| Question | TO VERIFY: Are generation profiles of a site personal data, for a home and for a business; what is QWATT's role (responsible party or processor) and legal basis; whose consent is needed in a home; what may be shown publicly with consent; which notification duties apply; can a location be recovered from a generation series at the granularity delivered? |
| Why it matters | Question 3 of the six that counsel's opinion answers. Until it is answered the site is non-residential and nothing about it is public (CH-06). |
| Found by the study | Household generation profiles are treated as personal data in substance (doc 03 §3.16); the ten questions of doc 11 §10.1 are unanswered. Re-identification was not tested. |
| Who can answer | Chilean data-protection counsel (DEP-09); the Agency once constituted. |
| How to resolve | Counsel's written opinion (EG-3); consent text read by counsel before any home is considered. |
| Blocks | EG-3; a residential site. |
| Priority | Blocks the pilot |
| Merges | VA-20, TV05-07, TV05a-08, TV08-14, TV10-11, TV10-14, TV11-12, TV12-18, TV13-12 |

#### OQ-55 · Erasure against append-only records, lock and retention

| Field | Entry |
|---|---|
| Question | TO VERIFY: Is a salted commitment or a checkpoint hash derived from a site's data personal data once the data and the salt are deleted, and does that deletion answer an erasure request; what is the minimum period evidence and dispute records must be kept and the maximum for personal data; which storage-lock period follows; may erased data remain in backups until they age out? |
| Why it matters | Question 5 of the six that counsel's opinion answers. Until answered the lock is at most 90 days (engineering default 30) and salts are held apart from the locked evidence (CH-03, CH-06). |
| Found by the study | Unanswered. Doc 15 §5.8 gives the interim rule only. |
| Who can answer | Chilean data-protection counsel. |
| How to resolve | Counsel's written opinion (EG-3); then the storage configuration record. |
| Blocks | EG-3; any lock longer than 90 days. |
| Priority | Blocks the pilot |
| Merges | VA-20, TV05-14, TV05a-07, TV09-18, TV11-18, TV15-22 |

#### OQ-56 · Electronic signatures and time-stamping

| Field | Entry |
|---|---|
| Question | TO VERIFY: What do Arts. 2 and 5 No. 2 of Ley 19.799 say in the official consolidated text; are role holders' self-generated key signatures simple electronic signatures only; which acts (owner declaration, approval, review opinion) need an advanced signature or a time-stamp from an accredited provider to prove their date; which body accredits providers, which offer time-stamping and at what cost; what is the status of Boletín 18286-03? |
| Why it matters | Question 4 of the six that counsel's opinion answers: the signature form of the declarations that outside parties sign (CH-06, AF-37). Also decides whether a time-stamp from a provider accredited under that law is added as a further anchor (doc 15 §6.2). The second anchor of Version 2 is described as a time-stamp from a public service, never as an accredited one. |
| Found by the study | Read on a third-party mirror only [R7:T11] (snippet-level, TO VERIFY). Ledger close time is not an accredited time-stamp [R7:M1] (from memory, TO VERIFY). |
| Who can answer | Biblioteca del Congreso Nacional; the accrediting body's register; Chilean counsel. |
| How to resolve | Open the law (EG-1 (c)); counsel's opinion (EG-3). |
| Blocks | EG-1 (c); EG-3; the declaration form. |
| Priority | Blocks the pilot |
| Merges | VA-24, VB-19, TV09-12, TV11-13 |

#### OQ-57 · Site agreement and declarations

| Field | Entry |
|---|---|
| Question | TO VERIFY: What may the site agreement lawfully contain and what follows from it: consequences of a false declaration by the owner; audit rights; the owner's duty to admit the reviewer on a date the reviewer chooses without telling QWATT; the duty to keep bills; the dispute clause; validity periods of declarations; export of the owner's data, equipment removal and deletion on termination; who confirms the Spanish wording? |
| Why it matters | The site agreement and the assertion template must exist and be read by counsel before `ENV-C` (EG-3). It is not drafted (doc 15 §3, AF-39). |
| Found by the study | Nothing drafted. Periods proposed in doc 08 have no external basis. |
| Who can answer | Chilean counsel; the founders for the commercial terms. |
| How to resolve | Draft from the clause lists of CH-06 and CH-07 (item 2); counsel reads it (BL-060). |
| Blocks | EG-3; EG-5 (a) (signed agreement with a named site). |
| Priority | Blocks the pilot |
| Merges | TV05-12, TV08-17, TV10-09, TV10-13, TV11-18 |

### 3.7 Ledger and cryptography

#### OQ-58 · Conformance to RFC 8785, RFC 6962 and RFC 8032

| Field | Entry |
|---|---|
| Question | TO VERIFY: Do the project's canonical form, Merkle rule and signature acceptance rule match RFC 8785, RFC 6962 and RFC 8032 as published; is the existing strict canonicaliser byte-identical to an independent RFC 8785 implementation on every valid record? |
| Why it matters | The cryptographic profile must be fixed before any object of the new format is hashed (CH-13). The audit makes it a condition of synthetic testing (doc 15 §A.3). |
| Found by the study | The three texts were never opened and have no entry in the source register (from memory, TO VERIFY). No differential test has been run. |
| Who can answer | The RFC texts at the RFC Editor; engineering, by a differential test against an independent library. |
| How to resolve | Read the three RFCs (EG-1 (c)) and register them in doc 19; run the differential test over the conformance vectors (EG-4). ADR-012 stands subject to that reading (doc 15 §11). |
| Blocks | EG-1 (c); the first hashed object of the new format (BL-034). |
| Priority | Blocks engineering now |
| Merges | TV02-17, TV09-01, TV09-02 |

#### OQ-59 · Ledger sequence-number rule and finality

| Field | Entry |
|---|---|
| Question | TO VERIFY: As documented by the ledger's publisher, does a classic transaction always consume the source account's next sequence number, so that a gap in a list of the anchoring account's transactions shows a missing one; can an operation in another account's transaction name the anchoring account as its source, and can a sequence bump break the check; do the SDK versions in use let the second service refuse other preconditions; which primary source states that closed ledgers are not reorganised? |
| Why it matters | Where the ledger anchor is kept, the offline completeness check of CH-11 rests on it (AF-62; doc 14 §10, Q-16). The amended validity rule covers the two cases the first reading named, an operation in another account's transaction that names the anchoring account as source and a sequence bump, and the trial includes both; the auditor holds AF-62 answered in design (doc 15 §A.6). The rule and its trial lapse if the ledger anchor is dropped at EG-4. |
| Found by the study | Unread; not in the source register. |
| Who can answer | The ledger's developer documentation (Stellar Development Foundation, as publisher); engineering, by a trial. |
| How to resolve | Read the rule (EG-1 (c)); try it on throwaway testnet accounts including the two cases (EG-4, where the ledger anchor is kept; BL-031). |
| Blocks | EG-1 (c); EG-4. |
| Priority | Blocks engineering now |
| Merges | TV09-10, TV09-23, TV15-09, doc 14 §10 Q-16 |

#### OQ-60 · Second anchor

| Field | Entry |
|---|---|
| Question | TO VERIFY: Do public OpenTimestamps calendars and offline verification suit one hash a day: is a proof complete within 48 hours of the end of the day on each of 14 consecutive days; what Bitcoin data does a person outside QWATT need to verify a proof with a tool QWATT did not supply; how does the checkpoint run establish that a proof is complete and in time; or is an RFC 3161 provider needed, and what are the status and renewal practice of RFC 3161 and RFC 5816 time-stamps? |
| Why it matters | The second anchor is mandatory (CH-11), and its result decides whether the ledger anchor is kept for `ENV-C` (study FD-17). Doc 15 §6.2 now states the proof file, the verifier's checks, what must be trusted, a maximum delay of 48 hours with four verdicts, and the criterion. The criterion exists in text and is unsigned. The 48 hours are an engineering default that the spike confirms or changes. At the pilot, PC-6 requires a complete proof for every checkpoint, verified by the reviewer with a tool QWATT did not supply. |
| Found by the study | OpenTimestamps documentation was opened [R7:T1]; RFC 3161 is known from a search summary [R7:T7] (snippet-level, TO VERIFY). Nothing has been run. The auditor's last reading holds points 2, 3 and 4 closed in design and names residues: the 30 hours of the holder's copy hold only at the default anchoring hour; how the run establishes completeness is not stated; the fallback's second window needs a bench read of four weeks, where CH-07 (item 10) asked for two to four (doc 15 §A.7). Doc 15 §13.3 has since settled the length: at least two weeks, and four where the fallback window is used. |
| Who can answer | The founders, by the spike; the person who repeats the gate run of EG-4, who verifies the 14 proofs (DEP-08); at the pilot, the reviewer (DEP-06). |
| How to resolve | Sign the criterion first (study FD-17; EG-1 (b)). Run the spike on the first 14 consecutive UTC days of the bench read, on the SHA-256 of each day's file of bench readings; it must not depend on the `evidence` module. If the default fails, try the fallback once on the next 14 days, which fixes the bench read at four weeks. Judge the result at EG-4. Record the confirmed or changed delay in the parameter file. |
| Blocks | EG-1 (b) (the signed criterion); EG-4 (the spike, judged on proofs verified outside); PC-6 at EG-6. Backlog: BL-030, BL-027. |
| Priority | Blocks engineering now |
| Merges | VB-17d, TV09-13, TV09-14, TV15-08 |

#### OQ-61 · Testnet reset date

| Field | Entry |
|---|---|
| Question | TO VERIFY: When will Stellar testnet be reset in 2027? |
| Why it matters | A reset removes every ledger anchor. Where the ledger anchor is kept, the reset drill of EG-4 and the record of the network instance with each anchor prepare for it. The second anchor does not depend on testnet. |
| Found by the study | Not announced as of the documentation read [R7:D2]. |
| Who can answer | Stellar Development Foundation, as operator of testnet. |
| How to resolve | Watch the operator's announcements; no action depends on the date. |
| Blocks | Nothing; where the ledger anchor is kept the drill is owed in any case. |
| Priority | Background |
| Merges | TV05a-11, TV09-08 |

#### OQ-62 · Offline inclusion proof, fees, SDK versions and fakes

| Field | Entry |
|---|---|
| Question | TO VERIFY: Which history-archive data shows a transaction's inclusion offline and how large is what a package must carry after a year of daily checkpoints; can the fixed fee of 1,000 stroops miss a daily anchor under surge pricing; do the components on JS SDK 13.1.0 and 12.3.0 read current ledger data correctly; do the in-repository fakes of Horizon and of the RPC behave as the real services do? |
| Why it matters | Sizes the offline package and the confidence in the existing tests. With one anchor a day the fee and size risks are small. The parts on inclusion proofs and fees lapse if the ledger anchor is dropped at EG-4. |
| Found by the study | Fee and retention facts were read at the publisher [R7:D5] [R7:D11]; the rest is untested. |
| Who can answer | Engineering: a prototype, fee statistics and tests against a local node. |
| How to resolve | Within the EG-4 work. |
| Blocks | EG-4; the fee ceiling of EG-9. |
| Priority | Background |
| Merges | TV02-18, TV09-09, TV09-11, TV09-17 |

#### OQ-63 · Hardware-key signing of the envelope

| Field | Entry |
|---|---|
| Question | TO VERIFY: Can a touch-required hardware security key produce the Ed25519 signature the envelope format needs, through the command-line tool, on both founders' machines? Should each person enrol a second key as a spare, given that a personal key has no exportable backup (doc 15 §10, EG-5 (b))? |
| Why it matters | The barrier between the assistant and a personal signature is this key (CH-10). If it cannot sign the envelope, the control does not exist. |
| Found by the study | Untested (from memory that such keys can sign; no registered source). |
| Who can answer | The founders, by a spike; the hardware vendor's documentation. |
| How to resolve | Buy two keys and run the spike early in the core build (BL-028). The signature attempt of EG-1 (b) is made against the existing signing paths; it is repeated against the hardware-key path at EG-5 (b), before one of the engaged outside parties, who signs the record. |
| Blocks | The signature envelope and the command-line tool of the core build (BL-044); EG-5 (b). |
| Priority | Blocks engineering now |
| Merges | TV05-05, TV05a-04, TV15-12 |

### 3.8 Engineering and the project's own state

#### OQ-64 · Deployed commit of the public site

| Field | Entry |
|---|---|
| Question | TO VERIFY: Does production serve exactly the basis commit `78e8e3c`; does the deployed `stellar.toml` equal the repository copy; are the corrections of doc 15 §9.2 deployed? The first two parts were answered for content on 2026-12-31 (doc 02 §9). Open: which commit the hosting service built from, and the third part. |
| Why it matters | Every statement of the study about the public site was made from repository source (doc 14 §10, Q-13). At the last reading it was one of the two checks of AF-41 that remained (doc 15 §A.7). The study's editor ran it on 2026-12-31; the finding stays partly answered, because counsel is not consulted (OQ-52). |
| Found by the study | The live site could not be opened from the study environment on the study date. On 2026-12-31 the founders allowed access, and the study's editor compared the files served at `https://qwatt.org` with those of `78e8e3c`, read-only. Of the 209 files that a deployment of the commit would serve, 208 were served with the commit's content, `stellar.toml` among them, none with a different content, and `package.json` answered 404 (doc 02 §9). The corrections of doc 15 §9.2 were therefore not deployed on that day. The hosting record was not read, and no page was rendered in a browser. |
| Who can answer | The founders, from the hosting deployment record; any reader, by comparing pages with the repository. |
| How to resolve | Record the deployed commit from the hosting record. After the corrections are deployed, repeat the comparison against the commit that carries them (EG-1 (a); BL-010). |
| Blocks | EG-1 (a), and with it any enquiry to an outside party other than counsel. |
| Priority | Blocks engineering now |
| Merges | VA-24, TV02-01, TV04-01, TV05-01, TV05a-17, TV06-14, TV09-21, TV13-21, TV15-01, doc 14 §10 Q-13 |

#### OQ-65 · Checks on existing work that are still not run

| Field | Entry |
|---|---|
| Question | TO VERIFY: Do the committed dataset files equal a fresh conversion of the 30 source files; what caused the 306 `plausibility.energy_power` refusals on the public dataset; does `npm test` pass on a clean clone with no dependency installed by hand, as CI runs it? |
| Why it matters | The replay of a named historical dataset is evidence of EG-4, and the refusals bear on rule DQ-016, which is deferred. Three of the four checks that AF-41 asks for were run by the study's editor. Two were run on 2026-12-30 and are closed (section 7.19): the complete `npm test` chain on a full-history clone at `78e8e3c` under Node v24.14.1, exit 0 (doc 02 §5); and all 168 published batches of the seven-day run against their replayed twins, with no field other than `clock_skew_s` differing in 1,986 intervals (doc 02 §6). Both are the project's own checks, not an outside party's. The third, the live site against the basis commit, was run on 2026-12-31 and is the study's own as well (OQ-64; doc 02 §9). The fourth remains: counsel on the legacy assets (OQ-52). AF-41 is partly answered (doc 15 §A.7). |
| Found by the study | The conversion was not repeated and the cause of the refusals was not examined. The suite passed after the dependencies of `relay` and `anchor` were installed from their lock files, so making `npm test` on a clean clone equal to CI is still a fix to make (doc 15 §A.6, AF-41; CH-13). |
| Who can answer | Anyone, with the source files named in the provenance record; the founders. |
| How to resolve | Run the conversion and compare hashes; re-run the dataset with coverage logged; make the clean-clone run equal to CI (BL-008), which is the one fix-first item that may start at once. |
| Blocks | EG-4 (the replay of `ENV-B`; the modules passing `npm test` on a clean clone). |
| Priority | Blocks engineering now |
| Merges | TV02-19, TV06a-12 |

#### OQ-66 · Result of the 14-day run

| Field | Entry |
|---|---|
| Question | TO VERIFY: What was the final result of the 14-day run, the cause of the delays of 28 December 2026 and the result of the last four scheduled faults; did the watchdog and the outside check alert on 26 to 28 December; where is the evidence of the kill tests of 18 December? |
| Why it matters | The run broke its own two-hour rule on 27 December and is not evidence of continuity (CH-17). |
| Found by the study | The run was in progress on the study date. The scheduler's logs and the alert service's records were not available to the study. |
| Who can answer | The founders; the scheduler's logs; the alert service's records. |
| How to resolve | The founders' final write-up, with the logs attached. |
| Blocks | Nothing in the build; the wording of the stage "Today" (doc 15 §9.1). |
| Priority | Background |
| Merges | TV02-03, TV02-04, TV02-06, TV13-22 |

#### OQ-67 · Whether any device was ever read

| Field | Entry |
|---|---|
| Question | TO VERIFY: Has any device operated by the team ever been read, on the bench or by the August rig? |
| Why it matters | The study states that no physical meter has ever been read. The repositories say so for the pipeline and are silent on the rig. |
| Found by the study | Repository evidence only. |
| Who can answer | The founders; a captured frame log would settle it. |
| How to resolve | Ask; record the answer in the maintained specification. |
| Blocks | Nothing. |
| Priority | Background |
| Merges | TV02-20 |

#### OQ-68 · Identity and relationships of the third key holder

| Field | Entry |
|---|---|
| Question | TO VERIFY: Who holds the third anchoring key and the third governance key of the existing testnet accounts; is it one person; who proposed that person and what are their relationships to each founder and to the funding programme; do they consent to be named? |
| Why it matters | Decides what "2-of-3" meant (AF-53; doc 14 §10, Q-09). The third key has no function in Version 2, so the answer serves the wording of study FD-05 and the conflict register. |
| Found by the study | The holder is unnamed by a repository rule. The third anchoring key signed two drill transactions on throwaway accounts and no anchor of a counted run; the third governance key is a different key and signed nothing (doc 11 §1.3). |
| Who can answer | The founders; the holder, by one message signed with both keys. |
| How to resolve | The holder's signed declaration of relationships. |
| Blocks | EG-1 (row 15 of doc 15 §9.2). |
| Priority | Blocks external use |
| Merges | TV02-02, TV09-03, TV11-01, TV13-18, doc 14 §10 Q-09 |

#### OQ-69 · Administrator rights and branch protection

| Field | Entry |
|---|---|
| Question | TO VERIFY: Who has administrator rights on the source-control organisation, the feed repositories, the hosting account and the domain; is `main` protected in the two code repositories and the two evidence repositories; can the owner account push past the rulesets; does protection of the private repository need a plan change? |
| Why it matters | Review of code by the other founder means nothing while `main` is unprotected (CH-10). Protected `main` in both repositories is an item of EG-1 (b), before the fix-first work. A second organisation owner is to be set up at once (CH-12). |
| Found by the study | `main` is not branch-protected (doc 02 §7). The rest is unknown to the study. |
| Who can answer | The organisation owner. |
| How to resolve | Export the settings; protect `main`; record the second owner. |
| Blocks | EG-1 (b): the fix-first work other than the CI item, and the core build. Backlog: BL-006. |
| Priority | Blocks engineering now |
| Merges | TV02-07, TV11-04, TV11-05 |

#### OQ-70 · Accounts of the AI assistant on each host

| Field | Entry |
|---|---|
| Question | TO VERIFY: Under which account does the AI assistant operate each host today, and can that account read a key file, control a signing service or deploy? |
| Why it matters | Decides whether any second signature is a control (AF-16, AF-25; doc 14 §10, Q-05). Doc 15 says the answer is owed now, before any further run of the existing services, and makes it an item of EG-1 (b). |
| Found by the study | The assistant operates the verifier host for one founder beside a plain-text key file (`QWATT:WRITEUP.md:57`). Account rights are unknown. |
| Who can answer | The founder who operates each host. |
| How to resolve | List accounts, group membership and privilege configuration per host; record it with the signed policy. |
| Blocks | Any further run of the existing services; EG-1 (b). Backlog: BL-004. |
| Priority | Blocks engineering now |
| Merges | TV10-12, TV11-06, TV15-17, doc 14 §10 Q-05 |

#### OQ-71 · Compromise time of the exposed anchoring key

| Field | Entry |
|---|---|
| Question | TO VERIFY: When did the recovery words of the anchoring key exposed on 7 December 2026 first become visible to another party, and to whom? |
| Why it matters | Bounds which existing anchors are suspect (AF-63; doc 14 §10, Q-11). CH-12 fixes the time as the earliest the holder cannot exclude and publishes it. |
| Found by the study | Unknown. The first account still lists the key. |
| Who can answer | The key holder; host and repository logs. |
| How to resolve | The holder's written statement, published with the legacy notice. |
| Blocks | EG-1 (a) (the legacy notice); where the ledger anchor is kept, the succession drill of EG-5 (b), which includes a case with an unknown compromise time. |
| Priority | Blocks engineering now |
| Merges | TV10-08, TV11-21, TV15-18, doc 14 §10 Q-11 |

#### OQ-72 · Legacy issuer keys, master keys and backups

| Field | Entry |
|---|---|
| Question | TO VERIFY: Do the keys of the two August issuer accounts exist and who holds them; who holds the outstanding units; what are the issuer settings of the October rehearsal asset; were the master keys of the anchoring accounts kept; were the paper backups of the December keys restore-tested? |
| Why it matters | Decides what the retirement steps of CH-04 can achieve (AF-05; doc 14 §10, Q-10) and whether an account can be re-created after a reset. |
| Found by the study | Two issuers each have 42,700,000 units outstanding; both are single-key and unlocked, and one holding sits under a lost key (doc 02 §8). The key register has no row for the issuer keys. |
| Who can answer | The founders; each key holder; a Horizon read at the time of retirement. |
| How to resolve | The founders' key inventory; one read per account, repeated by the founder who did not send the transaction. |
| Blocks | EG-1 (a) (retirement steps; BL-012); EG-5 (b) (restore drill, from its paper backup, of each key held in a file). |
| Priority | Blocks engineering now |
| Merges | TV02-05, TV02-12, TV09-04, TV11-07, TV11-20, TV15-04, doc 14 §10 Q-10 |

#### OQ-73 · Funding-programme terms

| Field | Entry |
|---|---|
| Question | TO VERIFY: What do the funding programme's statements of work and the terms of the August 2026 hackathon and award require: deliverables, who assesses them, any commitment about the asset, the ledger choice, a mainnet step or the third signer; what are the `DESIGN.md` and the "certification blueprint" that the repository names and does not contain? |
| Why it matters | Decides the weight of the conflict behind the ledger decision (AF-56; doc 14 §10, Q-12). The funder row of the conflict register, filled from the statements of work, is an item of EG-1 (b) and is due before the criterion for the ledger anchor is signed. The auditor holds AF-56 answered in design and notes that the row is still empty (doc 15 §A.6). The name of the second document supports no conclusion about any accreditation pathway. |
| Found by the study | Not available to the study: the statements of work and both named documents are in neither repository (`QWATT:CHANGELOG.md:81` names the second). |
| Who can answer | The founders, by supplying the documents. |
| How to resolve | Complete the conflict-register row (BL-026); attach the documents to the signed criterion (study FD-17) and later to the record of EG-9. |
| Blocks | EG-1 (b) and study FD-17; EG-9. |
| Priority | Blocks engineering now |
| Merges | TV02-09, TV15-11, doc 14 §10 Q-12 |

#### OQ-74 · Outside reproduction planned for January 2027

| Field | Entry |
|---|---|
| Question | TO VERIFY: Did the outside reproduction of three proofs planned for 4 to 12 January 2027 take place; who performed it; what is that person's relationship to the founders; what does the signed note say? |
| Why it matters | It is the first act by anyone outside the team. It is a reproduction of three checks with QWATT's material, not a review of the system (doc 15 §9.2, row 9). |
| Found by the study | Planned on the page source (`QWATT:instaward-2.html:145-148`); after the study date. |
| Who can answer | The founders; the person. |
| How to resolve | Publish the note with a declaration of relationships. |
| Blocks | Nothing in the build; the wording of row 9. |
| Priority | Background |
| Merges | TV02-21, TV11-19, TV13-19 |

#### OQ-75 · Database features on the managed service

| Field | Entry |
|---|---|
| Question | TO VERIFY: On the managed PostgreSQL service and version chosen, do an exclusion constraint over slots, append-only triggers and three separate roles behave as the design assumes; is a UUIDv7 written in Crockford base 32 always a valid 26-character ULID? |
| Why it matters | "Counted once within QWATT" is one exclusion constraint (CH-14). The auditor noted that doc 15 lists no spike for the constraint and the triggers on the managed service (doc 15 §A.2, AF-34); doc 16 plans one (BL-029). |
| Found by the study | Stated from memory with no registered source (from memory, TO VERIFY). |
| Who can answer | The PostgreSQL documentation for the version; a prototype on the chosen service. |
| How to resolve | One violation test per constraint on the chosen service, in the first schema work (EG-4). |
| Blocks | EG-4. |
| Priority | Blocks engineering now |
| Merges | TV05a-02, TV05a-13 |

#### OQ-76 · Object-lock behaviour of the storage provider

| Field | Entry |
|---|---|
| Question | TO VERIFY: Which lock mode does the chosen object store offer; can the account owner or root user shorten or bypass a retention period; where is the data located and on what terms? |
| Why it matters | A lock of at most 90 days must be real, and must not be longer than counsel approves (CH-06; doc 14 §10, Q-17). The key service that Version 1 assumed is no longer needed (CH-12). |
| Found by the study | Provider features were not verified (AF-34). |
| Who can answer | The provider's documentation read at source; a trial bucket. |
| How to resolve | Trial bucket and a written storage configuration record before any site data. |
| Blocks | EG-3; EG-5 (b). Backlog: BL-029, BL-039. |
| Priority | Blocks the pilot |
| Merges | TV05a-03, TV10-01, doc 14 §10 Q-17 |

#### OQ-77 · Accuracy of the solar-position function

| Field | Entry |
|---|---|
| Question | TO VERIFY: How accurate is the existing solar-position function (`QWATT:assets/qwatt-gates.js:41-58`) against a published ephemeris over a full year at the pilot latitude, and which algorithm with which bound replaces it? |
| Why it matters | Rule DQ-010 decides only after 30 days and only once the function has been checked (CH-15). |
| Found by the study | A rough comparison with a low-precision formula suggests errors up to 600 s in solar time and about 2° in elevation near the horizon, against a stated 0.1° (doc 06a §4; study computation, script not preserved, TO VERIFY). |
| Who can answer | The founders, with a committed comparison script. |
| How to resolve | Compare with an ephemeris; commit script and year-round vectors (EG-4; BL-042). |
| Blocks | EG-4; activation of DQ-010. |
| Priority | Blocks engineering now |
| Merges | TV06a-20, TV15-10 |

#### OQ-78 · Effort estimate and work breakdown

| Field | Entry |
|---|---|
| Question | TO VERIFY: Does the Version 2 core take 30 to 60 person-weeks; what is the effort range per core item; when do the engineering preconditions of the pilot exist? |
| Why it matters | The planning range is the auditors' own unverified figure (AF-29; doc 14 §10, Q-20). It covers software only and assumes two founders, AI-assisted authoring, one site and no web application. |
| Found by the study | Doc 16 §5 now gives the item-level list with a size per item, and doc 16 §5.6 sums them. The sizes were made by the same AI-assisted process as the auditors' range and are equally unverified (CH-13); neither confirms the other. Work that is not software (reading, enquiries, procurement, engagements, counsel, the hand administration of two hosts) is outside the 30 to 60 person-weeks. The founders have not stated how much time each has (doc 16 §1.4). AF-29 is partly answered (doc 15 §A.7). |
| Who can answer | The founders, with their own capacity figure and actual effort tracked from the first item; an engineer with no stake in QWATT, if one can be found, to challenge the sizes. |
| How to resolve | Ceiling signed under study FD-13 (BL-002); actuals tracked against doc 16 §5; the challenge filed, or a record that no such person was found. |
| Blocks | study FD-13; EG-1 (b). |
| Priority | Blocks engineering now |
| Merges | TV13-24, doc 14 §10 Q-20 |

#### OQ-79 · Sources without a register entry and research conflicts

| Field | Entry |
|---|---|
| Question | TO VERIFY: Which facts used by the study rest on sources with no register entry (those cited as "fact-check R<n> row <k>", the facts of doc 03 §1.6, the three RFCs, the tz database, the ledger's sequence rule, the Residual Mix Deadline pages), and do they hold when read at the source; on which points do the research streams disagree? |
| Why it matters | A fact without a register entry cannot be cited or re-checked (AF-57). Six disagreements between research streams wait for EG-1 (doc 15 §3, AF-57). |
| Found by the study | Listed in doc 03a §16 (VB-21, VB-22), doc 03 §1.6 and doc 12 §9.3. Doc 03 §1.3 now gives the confirmation counts of doc 19 §4.1: 35 confirmations name an opened text and 23 rest on search summaries only (doc 15 §9.3). AF-57 stays partly answered: the six disagreements wait for EG-1 and doc 04 has no table of what its ratings rest on (doc 15 §A.6). |
| Who can answer | The editor of doc 19; then each publisher. |
| How to resolve | Add a register entry at each read of EG-1 (c); regenerate doc 19 from the reading log; record how each of the six disagreements was resolved. |
| Blocks | EG-1 (c). |
| Priority | Blocks engineering now |
| Merges | VB-21, VB-22, TV12-23 |

### 3.9 The pilot

#### OQ-80 · The pilot site and its ownership

| Field | Entry |
|---|---|
| Question | TO VERIFY: Which site will host `ENV-C`: is it a PV-only installation, non-residential, owned by neither founder nor a relative or household member of one, with twelve months of bills based on actual readings and a known billing cycle, and will its owner admit the reviewer on a date the reviewer chooses without telling QWATT; who owns the planned pilot home named on the public page and what is each founder's relationship to it? |
| Why it matters | A founder-owned site is capped at T2 and is a field trial, not `ENV-C` (CH-08; doc 14 §10, Q-04). |
| Found by the study | No site is identified. The ownership of the planned home is not stated in the repositories. |
| Who can answer | The founders; the candidate owner (DEP-01). |
| How to resolve | The founders' written answer on the planned home; a site search against the criteria of doc 15 §7. |
| Blocks | EG-5 (a) (fourth procurement document: a named site with a signed agreement). Backlog: BL-063. |
| Priority | Blocks the pilot |
| Merges | TV04-11, TV06-20, TV11-02, TV13-01, doc 14 §10 Q-04 |

#### OQ-81 · Availability of the outside parties

| Field | Entry |
|---|---|
| Question | TO VERIFY: Is anyone willing and competent to act as commissioning witness, criteria adviser, author of the sealed vectors, reviewer or trust-root holder, to witness the signature attempt of EG-1 (b), to repeat the gate run of EG-4, and later to act as outside code reviewer and security tester, with what relationship to the founders and at a cost the founders accept; will counsel hold the trust roots; will any body the founders do not control nominate the adviser or the reviewer? |
| Why it matters | Version 2 needs nine functions and two single acts outside the founders: at least seven distinct outside parties and at most eleven (doc 15 §2 and §7). Without the witness of the signature attempt there is no fix-first work beyond the CI item and no core build. Without an outside vector author EG-4 is not passed and the founders cannot waive it. Without witness, adviser, reviewer or holder there is no `ENV-C`, only a field trial capped at T2 and reported as internally reviewed. AF-15 is partly answered, because without a nomination the founders choose and pay adviser and reviewer (doc 15 §A.7). |
| Found by the study | Nobody has been approached and no fee is known. The pool of candidates is small (CH-08). Doc 15 §12.1 ranks the case that nobody outside will write the vectors or witness the attempt as its fifteenth remaining risk. |
| Who can answer | The candidates; the bodies asked, by written reply (DEP-17). |
| How to resolve | Written requests to at least two bodies, published with the replies (BL-064); engagement letters with declarations of relationships, each dated before the act the gate relies on (doc 15 §10). No approach before EG-1 (a) is met. |
| Blocks | EG-1 (b) (the witness of the signature attempt); EG-4 (vector author; the person who repeats the run); EG-5 (b); EG-7. |
| Priority | Blocks the pilot |
| Merges | TV10-06, TV13-06, TV15-13, TV15-21 |

#### OQ-82 · Quotations

| Field | Entry |
|---|---|
| Question | TO VERIFY: What do the meter, the laboratory, the installer, the witness, the adviser, the author of the sealed vectors, the reviewer, the holder, counsel, hosting and monitoring cost, by written quotation? |
| Why it matters | No quotation exists, so the break-even of CH-01 and the budget decision (study FD-06) cannot be made (doc 14 §10, Q-06). |
| Found by the study | None obtained. Doc 13 §10.2 lists the quotes to obtain and gives no figure. |
| Who can answer | Each party, in writing. |
| How to resolve | Request quotations after EG-1 (a). EG-5 (a) allows no pilot spending before the four procurement documents, except the bench meter and the fees for those documents and for outside parties. |
| Blocks | study FD-06; EG-5 (a). Backlog: BL-061, BL-062. |
| Priority | Blocks the pilot |
| Merges | TV13-23, TV15-19, doc 14 §10 Q-06 |

#### OQ-83 · Need, payer and readers of a package

| Field | Entry |
|---|---|
| Question | TO VERIFY: Does any party need measurement evidence that existing records do not give it, and will any party pay, how much and for what form; would an issuer, a registry, a verification body or a buyer read a QWATT package at all? |
| Why it matters | The first-ranked residual risk (doc 15 §12.1; doc 14 §10, Q-08). It decides whether the market path stops (CH-01). |
| Found by the study | Nobody has been asked. The value side rests on one unverified price and the cost side is unknown. |
| Who can answer | At least three possible payers, one verification body and the Issuer, each by confirming a note of its conversation (EG-2). |
| How to resolve | Thresholds signed first (study FD-04); then the conversations; a note the other party has not confirmed does not count. |
| Blocks | EG-2; EG-8; study FD-15. Backlog: BL-023. |
| Priority | Blocks external use |
| Merges | TV05-09, TV09-19, TV13-07, doc 14 §10 Q-08 |

#### OQ-84 · Parameter values from bench and pilot data

| Field | Entry |
|---|---|
| Question | TO VERIFY: Which values replace the engineering defaults and placeholders once a real meter is read: poll period, clock limits, the tolerance `f` and deadband `d` of rule DQ-015, the ceiling of PC-3, the anchoring hour and the maximum delay of a second-anchor proof, settling windows, spool size, the sample ceiling of rule DQ-017, false-alarm targets? |
| Why it matters | A placeholder may not decide, and fitted values decide only after the adviser has signed the hash of the parameter file (CH-07, CH-15). |
| Found by the study | Every numeric parameter is provisional. No threshold has been fitted to a meter; in the one run on a real instrument an untuned threshold refused 1,992 of 8,640 intervals (`QWATT:datasets/README.md:33-45`). |
| Who can answer | Bench data (EG-4) and the first 30 days of `ENV-C`; the criteria adviser for the criteria. |
| How to resolve | One parameter file with a status per value; fit inside the window fixed beforehand. |
| Blocks | EG-4; EG-5 (b) (criteria hash); EG-6. Backlog: BL-035, BL-066. |
| Priority | Blocks the pilot |
| Merges | TV05a-01, TV06-13, TV06a-11, TV06a-17, TV13-20 |

#### OQ-85 · Historical datasets for `ENV-B`

| Field | Entry |
|---|---|
| Question | TO VERIFY: Which public or authorised historical datasets can serve `ENV-B` with a cumulative register and independent power samples, under which licence; can any site supply authorised historical data with metering documentation? |
| Why it matters | EG-4 needs a replay of a named historical dataset. The one in the repository is a single system for one month. |
| Found by the study | One public dataset is committed (NREL PVDAQ system 4902, September 2017). |
| Who can answer | The founders, by search; dataset publishers; site owners and inverter vendors for authorised data. |
| How to resolve | Select and record licence and provenance before the replay. |
| Blocks | EG-4. |
| Priority | Blocks engineering now |
| Merges | TV06a-01, TV13-10, TV13-11 |

### 3.10 Open points of the Version 2 design after the auditor's last reading

The four questions of this section come from no TO VERIFY list. They are the points that the auditor's third and last reading of Version 2 leaves partly closed or not closed in the text of doc 15 itself (doc 15 §A.7). No outside evidence is needed to settle them, only a decision or one wording. OQ-86 and OQ-87 are open in the design. OQ-88 and OQ-89 were settled after that reading by the editorial corrections of doc 15 §13.3, which the auditor has not read; they keep their numbers, and each block gives the rule. The fourth weakness that reading leaves partly closed, NW-10, is carried by study FD-16 and by the alignment work of section 7.20.

#### OQ-86 · Inventory and effort of each anchoring branch

| Field | Entry |
|---|---|
| Question | TO VERIFY: Which parts of the existing anchoring code would be reused and which would be new in each of the two branches (ledger anchor kept; ledger anchor dropped), and what is the effort of each branch in person-weeks, with its assumptions? |
| Why it matters | The correction of weakness NW-6 requires the inventory and one effort figure per branch before the choice. EG-1 (b) requires both with the signed criterion. Without them the founders sign a criterion without knowing what each outcome costs, and the excluded reason "the code exists" cannot be told apart from a counted saving. |
| Found by the study | The inventory and the figures are in neither doc 15 nor doc 16, where BL-027 lists them as work to do. Weakness NW-6 stays partly closed and AF-21 and AF-69 partly answered (doc 15 §A.7). |
| Who can answer | The founders, from the existing `anchor` workspace and the item list of doc 16 §5. |
| How to resolve | Write the inventory and the two figures under BL-027; attach them, with the funder row (OQ-73), to the criterion before it is signed (study FD-17). |
| Blocks | EG-1 (b): the signed criterion, and with it the core build. |
| Priority | Blocks engineering now |
| Merges | None from the TO VERIFY lists. Doc 15 §A.7, NW-6 |

#### OQ-87 · Receipt interval of the holder, and three functions held by counsel

| Field | Entry |
|---|---|
| Question | TO VERIFY: At what interval does the holder return receipts, and does anything acknowledge or raise an alert on a single day's delivery; may one paid adviser to QWATT give the opinion of EG-3, confirm the legal texts of EG-1 and hold the trust roots? |
| Why it matters | Each host sends each day's hash to the holder, and the weekly receipt is the only acknowledgement. A day not delivered is a missed anchor that PC-6 counts, but it is seen up to a week late. Where counsel is the holder, three functions rest on one party the founders pay. It is the one numbered point of the second reading that the last reading keeps partly closed (doc 15 §A.7, point 5). |
| Found by the study | Doc 15 fixes weekly receipts (CH-11, item 5; doc 15 §7) and proposes to accept both risks (doc 15 §13.1, NW-9; doc 15 §13.2). No holder has been asked. The auditor names the interval of the holder's receipts as an open point for doc 16 as well. |
| Who can answer | The founders and the holder, in the holder's terms at EG-5 (b); counsel, by the answer to the sixth question of CH-06 at EG-3. |
| How to resolve | Decide study FD-21 first. Then fix in the holder's terms the interval of the receipts and what the holder does on a day with no delivery, or record the weekly interval as an accepted risk under study FD-19. |
| Blocks | EG-5 (b) (the holder's terms; BL-065, BL-067); PC-6 as the reviewer will read it. |
| Priority | Blocks the pilot |
| Merges | None from the TO VERIFY lists. Doc 15 §A.7, point 5 |

#### OQ-88 · How a lot reaches T3

| Field | Entry |
|---|---|
| Question | Settled by doc 15 §13.3. The question was which statement of the tier rule holds: that T3 is reached only by a superseding lot (doc 15 §11, ADR-015; doc 15 §13.2, row 10, as they then read), or that a lot has the tier its evidence supports on the day of its approval (CH-07, item 2), so that a lot first approved after the closing reading of its span, with the five conditions met, is T3 at once. The rule: a lot takes, on its approval day, the tier its evidence supports on that day and is never edited; first approved when all five conditions exist it is T3 from its approval, and approved earlier it is T2 and reaches T3 only through a superseding lot for the same period with unchanged energy. |
| Why it matters | The `lots` module and the verifier apply one rule. Two statements give two results for the same lot, and the tier is printed in every package. |
| Found by the study | The contradiction came in with the amendments of doc 15 §13.2. The auditor's last reading marks it "Not closed" and calls it a matter of wording that reopens no finding (doc 15 §A.7). |
| Who can answer | Answered in doc 15 (CH-07, item 2; doc 15 §11, ADR-015). The auditor has not read the correction. |
| How to resolve | Done in the text. What remains is work, not a question: both cases as conformance vectors, and the rule in the specification. |
| Blocks | Nothing as a question. The `lots` module, the verifier (BL-043, BL-048) and the specification (BL-033) apply the rule. |
| Priority | None: settled. Before doc 15 §13.3 it blocked engineering |
| Merges | None from the TO VERIFY lists. Doc 15 §A.7, row "how T3 is reached" |

#### OQ-89 · One wording for "visit" and the reading taken without notice

| Field | Entry |
|---|---|
| Question | Settled by doc 15 §13.3. The question was whether the hypothesis of doc 15 §2 ("at any visit") and the photographed display reading of CH-07, item 3 ("at each visit") include the reading the reviewer takes at the inspection without notice, which doc 15 §7 says is not a visit and to which PC-1 applies. The rule: the definition of doc 15 §7 stands; doc 15 §2 now reads "at any visit or at the inspection without notice", and CH-07 (item 3) requires the reading "at each visit, at the inspection without notice and at close-out"; PC-4 and PC-5 are not extended to the inspection. |
| Why it matters | Read with the definition of doc 15 §7, both passages leave out the one reading that the founders cannot prepare for. The criteria file and the opinion will quote these words. |
| Found by the study | The contradiction came in with the amendments of doc 15 §13.2. The auditor's last reading marks it "Not closed" and calls it a matter of wording (doc 15 §A.7). |
| Who can answer | Answered in doc 15 (doc 15 §2; CH-07, item 3). The auditor has not read the correction. |
| How to resolve | Done in the text: the hypothesis is tested at every display reading by a person who is not a founder, the inspection included. The criteria file and the specification take the same wording. |
| Blocks | Nothing as a question. The criteria file (BL-066) and the specification (BL-033) carry the wording. |
| Priority | None: settled. Before doc 15 §13.3 it blocked the pilot |
| Merges | None from the TO VERIFY lists. Doc 15 §A.7, row "the word visit" |

**Points the last reading holds closed in design, with what remains.** A row marked "closed in design" is not a closed finding: nothing it describes is built, signed or engaged (doc 15 §A.7). What remains under such a row is a detail to fix or a risk for the founders to accept, not an open point of the design. The table shows where this register carries each.

| Point of doc 15 §A.6 and §A.7 | Settled in the text of doc 15 | What remains, and who decides | Carried here by |
|---|---|---|---|
| Point 1 | In both branches no hash leaves QWATT before the second service returns the same hash; each host sends it to the holder from an address notified once under both personal keys; both founders sign the weekly receipt | Where the ledger anchor is dropped no key signs a daily message. The founders, when they sign the criterion; the holder's terms fix the channel | study FD-17; study FD-19 |
| Point 2 | PC-6 requires a complete second-anchor proof for every checkpoint hash, verified by the reviewer with a tool QWATT did not supply; a failure of PC-6 is a failed pilot | No reviewer is engaged, and what such a check needs is unanswered (TV15-08). The reviewer, in the engagement terms; the founders, by the spike | OQ-60; DEP-06 |
| Point 3 | A maximum delay of 48 hours from the end of the checkpoint's day and four verdicts; the 30 hours apply to the holder's copy only | The 30 hours hold at the default anchoring hour only. How the checkpoint run establishes that a proof is complete and in time is not stated. The founders, in the parameter file and the signed criterion | OQ-60; OQ-84 |
| Point 4 | The criterion names the hash, the first 14 consecutive days of the bench read and the order: signed before the spike, applied at EG-4 | The criterion is unsigned and nothing outside QWATT fixes the date of its signature. The fallback's second window needs a bench read of four weeks, which doc 15 §13.3 now states. The founders, at EG-1 (b) | study FD-17; OQ-60 |
| Point 6 | Nine functions and two single acts; the only combinations allowed; seven to eleven distinct outside parties | Nobody has been asked and no fee is known. The candidates; the founders | OQ-81; OQ-82; study FD-20 |
| Point 7 | The rule on engagement before the act binds a person who performs a function of doc 15 §7 and exempts a party that is only asked a question | As worded it also binds counsel, the installer and the laboratory, for whom no declaration of relationships is listed. The founders, in the engagement papers | DEP-02; DEP-03; DEP-09 |
| Point 8 | Nothing is bought where a procurement document is missing, the laboratory's quotation included; the certificate is a condition of T3 only | No laboratory has been asked (TV15-07). The laboratory; the founders | OQ-32; DEP-03 |
| Point 9 | A lost or exposed personal key does not sign its own record; one test package per typed exception at EG-4 | How the holder knows the notice of the founder whose key is gone is not stated. A personal key that is lost and not exposed has no typed exception. The founders and the holder, in the holder's terms; the architect, in the specification | DEP-07; section 7.20 |
| Point 10 | A lot keeps the tier of its approval day; PC-1 applies at the inspection, PC-4 and PC-5 do not | The gateway clock and the inverter-off test are never observed without notice. The founders, as a risk to accept | study FD-19; OQ-88 and OQ-89, both settled |
| Point 11 | The fix-first work follows the first five items of EG-1 (b), the CI item excepted | The CI item and the repository edits of EG-1 (a) are still made before the controls. The founders | study FD-14; section 2.1 |
| Minor: load test without a certificate | A comparison with a reference that has no certificate is not a load test | Whether commissioning may proceed with no load test at all is not stated. The adviser, in the criteria file | OQ-41 |
| Minor: author of the vector file | The file names who wrote the expected results and is marked "written before the source was read" | The file does not exist. Nothing to decide before EG-8 | study FD-08 |
| Minor: gaps of AF-75 | EG-8 lists the five gaps as conditions of any matching | Nothing before EG-8 | No question of its own; the gaps are entry conditions of EG-8 (BL-083). OQ-23 concerns hourly issuance |
| Minor: billing cycle | The billing cycle and reading dates must be known before commissioning | No site is named. The founders, at EG-5 (a) | OQ-38; study FD-03 |
| NW-7 | The gate order: sub-conditions of EG-1 and EG-5; engagement before the act | The core build still precedes the four procurement documents (AF-10, partly answered). None of the evidence of EG-1 (b) exists. The founders | study FD-19; study FD-14 |
| Section 3, six rows re-marked | AF-10, AF-19, AF-29, AF-41, AF-59 and AF-69 read "Accepted in part" | The row for AF-19 was overtaken by header rows and a folder index added afterwards; doc 15 §3 now states them as delivered and the review by a person as not delivered (doc 15 §13.3). Nobody for the rows; an outside reader for the review | Section 7.20 |

## 4. External dependencies

Engagement status is the same for every row: **not started**. No party below has been approached, none has agreed to anything, and none is named, because none exists as a relationship. A row describes a role. Every party that QWATT would engage is chosen and paid by the founders; doc 15 §12.1 ranks that as the fourth remaining risk. No outside party other than counsel is approached before EG-1 (a) is met (doc 15 §10). A person who performs a function of doc 15 §7 for the pilot or for a gate is engaged in writing, with a declaration of relationships and a statement of who pays, before the act the gate relies on; a party that is only asked a question signs nothing. The phases named are those of the brief and are indicative: doc 16 places the gates on the phases and prevails.

| ID | Role | What is needed from it | What QWATT must bring | Engagement status | Earliest point | If it is not available |
|---|---|---|---|---|---|---|
| DEP-01 | Site owner who is not a founder | One PV-only, non-residential installation whose owner is not a founder, relative, employee or contractor of QWATT. The owner signs the site agreement with consent and a claim-status declaration per period, gives twelve months of bills based on actual readings to the reviewer, admits the arranged visits, and admits the reviewer on a date the reviewer chooses without telling QWATT. The billing cycle and reading dates are known before commissioning. | A legal person (study FD-10); a site agreement and consent text that counsel has read; the equipment and its removal terms; the owner's right to export its data at any time. | Not started | Search after EG-1 (a); signed agreement with the named site at EG-5 (a), after EG-3. Phase 3. | No `ENV-C`, and nothing is bought for the pilot other than the bench meter. At most a field trial at a founder's home: capped at T2, labelled "self-reported by the operator", no declaration. |
| DEP-02 | Installer authorised by SEC | Its written agreement to install the generation meter at the inverter output and to sign the record; installation; any declaration the rules require (OQ-30); a signed installation record that the installer itself sends as a hash to the holder. | The meter with its type-test document and register map; the wiring requirement; a contracting legal person. | Not started | Written agreement at EG-5 (a), before any purchase other than the bench meter. Phase 3. | Nothing is bought for the pilot, and there is no lawful installation, so no pilot at that site. |
| DEP-03 | Calibration laboratory accredited for the quantity | A written quotation for the meter type; a calibration certificate for the meter's serial number before installation; where offered, the on-site load test with a reference instrument whose certificate states its uncertainty (OQ-32, OQ-41). | The meter; its type-test document; an order from the legal person. | Not started | Written quotation at EG-5 (a) (second procurement document). Phase 3. | Without the quotation nothing is bought for the pilot other than the bench meter (EG-5 (a)). The certificate is a condition of T3 only: without it, with the quotation in hand, lots are stated at T2 and the statement "measured at tier T3" is not made. |
| DEP-04 | Commissioning witness | A person independent of QWATT and of the owner who signs the commissioning record, the seal register, the first display reading, the clock offset and the load-test record, with a statement of who engaged and paid them; sends the hash of each signed document to the holder; may take a later display reading. | The commissioning procedure and forms; an engagement letter that states the competence needed and how it was checked; a declaration-of-relationships form. | Not started | Signed engagement at EG-5 (b). Phase 3. | The tier is T2. T3 also needs the calibration certificate, the load test with a qualifying reference and the reviewer's inspection without notice. With no witness there is no `ENV-C`. |
| DEP-05 | Criteria adviser | A person outside QWATT who reviews the acceptance criteria, signs the hash of the criteria file and of the parameter file before commissioning and itself sends the criteria hash to the holder, confirms that the measurement texts read at EG-1 are those in force, and does not write the opinion. The adviser may raise the floor figures of the pilot (duration, billing periods, display readings) and may not lower them. The adviser may also be the author of the sealed vectors (DEP-08). | The criteria file; the parameter file with a status on every value; the purchased standards (OQ-35); the nomination requests and replies (study FD-20). | Not started | Signed engagement at EG-5 (b); earlier if the adviser writes the vectors for EG-4. Phase 3. | No `ENV-C`; a field trial only, reported as internally reviewed. Texts keep the label "read by the founders only". |
| DEP-06 | Independent technical reviewer | A person outside QWATT who did not advise on the criteria. Makes one inspection without notice to QWATT on a date the reviewer chooses: reads and photographs the display, checks seal and serial numbers and conductors, operates no equipment. Takes the close-out display reading. Reads the display of the distributor's meter at the inspection and at close-out, or states that the balance rests on the bills alone. Recomputes every lot total with a tool QWATT did not write. Verifies every second-anchor proof with a tool QWATT did not supply. Builds the site energy balance from the owner's bills. Writes the opinion on PC-1 to PC-7 and PF-1 to PF-7 with an uncertainty for the reported quantity, or a statement that none can be given, and sends its report on the inspection and the opinion's hash to the holder. | The confidential package; the format specification; access to the site that does not pass through QWATT; published terms of engagement, fee basis and declarations of relationships. | Not started | Signed engagement at EG-5 (b); inspection during operation; opinion at EG-6. Phase 3. | No `ENV-C`. Without the inspection without notice every lot stays at T2 and the pilot cannot pass. The result is reported as internally reviewed and the words "externally reviewed" are not used. |
| DEP-07 | Trust-root holder | A party outside QWATT that is neither the criteria adviser nor the reviewer. It receives the trust roots and the criteria hash before commissioning, each day's checkpoint hash from each of the two hosts, each founder's notice of a key event, and the document hashes that the outside parties send themselves. It returns one receipt a week, which is the only acknowledgement and which both founders sign and return. It may confirm a receipt to a third party. Counsel may be the holder only if counsel may confirm a receipt to a third party without QWATT's consent (sixth question of CH-06). | A plain way to send and receipt hashes; the two hosts' sending addresses, notified once under both personal keys; the engagement, with the interval of the receipts and what the holder does on a day with no delivery (OQ-87); nothing confidential. | Not started | Signed engagement at EG-5 (b); first receipt before commissioning. Phase 2 for the mechanism, Phase 3 for use. | PC-6 and PC-7 cannot be met, so no `ENV-C`. The statement that changes after anchoring would be detectable by a party outside QWATT is not made. |
| DEP-08 | Outside author of the sealed vectors; persons of the two single acts; outside recomputation code | At EG-1 (b): one outside person before whom the signature attempt is made and who signs the record. At EG-4: an author outside QWATT, engaged in writing before writing, who writes the sealed vector set, deposits the hash of the expected results beforehand and writes the note on the first run; and a person who is not a founder who repeats the gate run on a clean machine and verifies the proofs of the second-anchor spike with a tool QWATT did not supply. At EG-7: code written outside QWATT that recomputes a second dataset from the published format, and a minimal check of log chain, checkpoint root and anchor. The author may be the criteria adviser. The two single acts may be done by one person, and by any outside party of doc 15 §7. | The published format specification; a note of every help given; a declaration-of-relationships form; for the attempt, the existing signing paths and the record form. | Not started | EG-1 (b) for the witness of the attempt; EG-4 for the vectors and the repeated run; EG-7 for the code. Phase 0 to Phase 2 and Phase 5. | No witness of the attempt: no fix-first work beyond the CI item and no core build. No outside author: EG-4 is not passed and the founders cannot waive it; the build stops at "internally tested, in-house vectors only" and there is no pilot procurement (doc 15 §10). |
| DEP-09 | Legal counsel in Chile | One scoped written opinion on the six questions of CH-06: whether the legacy units or the tracking records are a regulated instrument; the legacy units and the deployed public wording; QWATT's role and the legal basis for site data; the signature form of declarations; retention and erasure against the lock; and, if counsel is asked to hold the trust roots, whether counsel may confirm a receipt to a third party without QWATT's consent (OQ-52, OQ-54, OQ-56, OQ-55, study FD-21). A reading of the site agreement, the consent text and the assertion template; confirmation that the legal texts read at EG-1 are those in force; later an extension for EG-8 and EG-9. | A legal person as client; doc 02 §8 and §9; the deployed public wording; the draft agreement; the reading log. | Not started | Counsel is the one outside party that may be approached before EG-1 (a). Opinion at EG-3. Phase 0 to Phase 3. | No site data and no `ENV-C`. The lock stays at 90 days or less and only non-residential sites are considered. If counsel is also the holder, three functions rest on one paid adviser (OQ-87). |
| DEP-10 | The I-REC(E) Issuer for Chile | Written answers to the five questions of EG-2 (OQ-11, OQ-13, OQ-14), put with specimens. Research reports the role-holder as SCX [R3:S8] [R3:S27] (snippet-level, TO VERIFY: OQ-12). QWATT has no relationship with it. | EG-1 (a) met; a specimen confidential package and a specimen checkpoint file; the questions in writing. | Not started | EG-2, after EG-1 (a). Phase 0. | A record of no answer after a stated wait counts for EG-2. If the Issuer declines third-party evidence and nobody else names a need, the market path stops. |
| DEP-11 | Registry operator and the scheme secretariat | The texts in force (Code, forms, fee schedule, registrant and participant terms, label criteria); later, only after EG-8, any statement of what a registry would accept and in what form. | Nothing before EG-1 except reading. After EG-8: a stated need from EG-2 and a registrant who is not a founder. | Not started | Reading at EG-1 (c); contact not before EG-2, and for integration not before EG-8. Phase 6. | Layers 6, 7 and 13 stay deferred. Nothing in the Version 2 core depends on it. |
| DEP-12 | Distributor of the chosen site | The owner's bills based on actual readings; answers on interval data, billing period and reading dates, estimated readings and how its meter registers import and export (OQ-38). Its meter's display is read by the reviewer. | The owner's written request; the list of questions. | Not started | Before the site agreement is signed (EG-5 (a)). | The reviewer's site energy balance loses its input. With bills on estimated readings the site fails the selection criteria. With an unknown billing cycle the pilot cannot show that two complete billing periods fit. |
| DEP-13 | System operator (Coordinador Eléctrico Nacional) | Its published terms for RENOVA (OQ-03); written answers on eligibility and on the ERNC registry (OQ-02, OQ-04); later, data-service terms (OQ-05). | EG-1 (a) met; the questions in writing. | Not started | Reading at EG-1 (c); written questions from EG-2. No interface is built. | The RENOVA questions stay TO VERIFY. If RENOVA already serves small self-generation at no cost, the gap that B2 assumes is absent. |
| DEP-14 | Accredited verification body | One conversation at EG-2 with a note the body confirms; at EG-7 its written statement of the engagement type it would offer, after it has seen pilot data (OQ-10). | Thresholds signed first (study FD-04); the assertion template; after EG-6 the pilot report. | Not started | EG-2 for the conversation; EG-7 for the statement. Phase 5. | The ceiling stays `externally reviewed (non-accredited)`. The verdict "not suitable" for external assurance does not move. |
| DEP-15 | Security reviewer and tester | An outside reviewer's report on the verifier, the ingestion path and the signing path, and a security test by an outside tester. | The source, the threat model of doc 10 as reduced by Version 2, a test environment, change records of at least three months. | Not started | EG-7. Phase 5. | The words "externally reviewed" are not used about software, and every statement about tests keeps the sentence on single authorship. The pilot runs with no outside security test (AF-68, partly answered). |
| DEP-16 | External anchor signer | Not part of Version 2. An outside signer returns only with a holder named with consent, nominated by neither founder alone, who verifies by its own run before signing and whose refusals are published. | A verifier the signer can run alone; a published declaration of relationships. | Not started | Not before EG-7. | Nothing changes. Where the ledger anchor is kept, the anchoring account has two founder service keys and is described as founder-controlled (ADR-028). Where it is dropped there is no anchoring account. |
| DEP-17 | Bodies asked to nominate | At least two bodies the founders do not control, such as a university department or a professional association, each asked in writing to nominate a candidate for adviser or reviewer. None owes QWATT an answer. The funding programme is not asked. | A written request that states the function, the competence needed and the fee basis; publication of requests and replies. | Not started | After EG-1 (a); before the engagements of EG-5 (b). | The founders choose both parties and say so. AF-15 stays partly answered (study FD-20). |
| DEP-18 | Greenhouse-gas accounting practitioner | A review of method and factor choice, dated before any emission figure reaches a party outside QWATT. It is part of the evidence of EG-8, which blocks any emission calculation or figure. | The primary texts read (OQ-43, OQ-44, OQ-48); the five gaps of AF-75 closed in the specification; a stated need from EG-2. | Not started | EG-8. Phase 4. | No emission calculation is built and no emission figure is computed or shown, inside or outside QWATT (CH-16). |
| DEP-19 | Possible payers | At least three conversations, each summarised in a note the other party confirms (OQ-83). | The signed thresholds (study FD-04); a specimen package; no statement that any scheme accepts the evidence. | Not started | EG-2. Phase 0. | No payer meets the thresholds: B2 stops whatever the Issuer answers. |
| DEP-20 | Meter supplier or manufacturer | The type-test document and the register map before purchase; answers on register behaviour and firmware updates (OQ-34, OQ-33). | The requirement of doc 15 §7; a purchase for the bench. | Not started | Bench meter for EG-4; type-test document and register map at EG-5 (a) (first procurement document); the pilot meter after EG-5 (a). | No meter meets the requirement: the measurement basis of CH-07 is redesigned before any site. |
| DEP-21 | Infrastructure providers | Hosting for two hosts at different providers, a managed database, object storage with a lock and a second copy, a source-control host, and public time-stamp calendars for the second anchor, which is mandatory [R7:T1] (text opened). Where the ledger anchor is kept: the public testnet, which its operator may reset [R7:D2] (text opened). | A storage configuration record; a second organisation owner; the drills of EG-4. | Not started | From the core build; the calendars from the spike on the bench read. Phase 1. | Each is another party's service (doc 15 §12.1, rank 12). The fallback for the second anchor is an RFC 3161 provider [R7:T7] (snippet-level, TO VERIFY), tried once on the next 14 days of the bench read (doc 15 §6.2). |

**Separations and combinations.** Doc 15 §7 allows only these combinations: the holder may be counsel, if counsel may confirm a receipt to a third party; the author of the sealed vectors may be the criteria adviser; the two single acts may be done by one person, who may be any outside party of the pilot. Every other pair is held by different parties. The holder is neither the adviser nor the reviewer. The adviser does not write the opinion. The reviewer did not advise on the criteria. The witness is independent of QWATT and of the owner. PC-7 rests on adviser and holder being two different parties.

**Number of parties.** The pilot of Version 2 needs nine functions outside the founders (owner, installer, laboratory, witness, adviser, reviewer, holder, vector author, counsel) and two single acts (the witness of the signature attempt of EG-1 (b); the person who repeats the gate run of EG-4). Owner, installer, laboratory, witness, adviser, reviewer and counsel are seven distinct parties. A separate holder, a separate vector author and two further persons for the single acts make eleven. The count is therefore at least seven and at most eleven (doc 15 §7), and study FD-21 moves it. The Issuer, the payers and the other parties of EG-2 are asked questions and are outside this count.

**Minimum set.** A pilot that counts as `ENV-C` needs DEP-01 to DEP-07, DEP-09 and, for EG-1 (b) and EG-4, the persons of DEP-08. The laboratory's quotation is needed before anything is bought; only its certificate can be missing, and the pilot is then stated at T2. Without any of the others there is at most a field trial, capped at T2 and reported as internally reviewed.

## 5. Assumptions awaiting evidence

Version 2 rests on the assumptions below. None is proven. Each row gives the test that would confirm or refute it and the gate at which that test falls. Rows 14, 17 and 19 cannot be settled by any test QWATT can run and are kept as stated limits.

| No. | Version 2 assumes that | Why it is unproven | Test that confirms or refutes it | Gate | If refuted | Question |
|---|---|---|---|---|---|---|
| 1 | A type-tested AC meter with a declared class can be bought in Chile whose display shows the cumulative register its protocol exposes, with a published register map. | No model is chosen and no physical meter has been read. | Type-test document and register map obtained before purchase; a bench read of at least two weeks (four if the fallback of the second anchor is tried) with register and display in agreement over at least 1,000 register steps. | EG-4; EG-5 (a) | The meter or the adapter is changed before any site. If no meter qualifies, the measurement basis of CH-07 is redesigned. | OQ-34 |
| 2 | On a real site the display closure holds within the bound of PC-1. | Never measured. | The reviewer recomputes PC-1 for every span from the photographs and the raw intervals. | EG-6 | PF-1: the pilot fails and measurement is redesigned before any outside approach. | OQ-84 |
| 3 | A person outside QWATT can recompute every lot total from the delivered material with a tool QWATT did not write. | Only reproductions with QWATT's own verifier exist. | PC-2 at the pilot; a second dataset recomputed with outside code. | EG-6; EG-7 | PF-2. The statement that the checks can be run again is withdrawn until fixed and repeated. | OQ-81 |
| 4 | Each of the nine outside functions and the two single acts can be filled by a competent person without a disqualifying relationship, at a cost the founders accept: seven to eleven distinct parties. At least one body nominates. | Nobody has been approached; the pool is small; no quotation exists (doc 15 §12.1, ranks 4 and 15). | Nomination requests and replies; engagement letters with declarations of relationships, each dated before the act; quotations. | EG-1 (b); EG-4; EG-5 (b) | No witness of the signature attempt: no fix-first work beyond the CI item and no core build. No outside vector author: EG-4 is not passed. No witness, adviser, reviewer or holder: a field trial only, capped at T2 and reported as internally reviewed. | OQ-81 |
| 5 | Some party needs measurement evidence that existing records do not give it, and will pay for it. | Nobody has been asked. | The conversations of EG-2 against thresholds signed beforehand. | EG-2 | The market path stops and the tooling stays open software; a pilot runs only as a method test (study FD-15). | OQ-83 |
| 6 | The scheme's rules as written do not treat a private QWATT record as a competing instrument, and admit evidence from a party that is not the registrant. | The texts are unread and the Issuer has not been asked. | The reading of EG-1 (c); the Issuer's written answers on specimens. | EG-1 (c); EG-2 | B2 stops. An element of the core that a text contradicts is redesigned before the questions of EG-2 are sent. | OQ-11 |
| 7 | The elements Version 2 keeps do not depend on any fact known only from a search summary. | 531 of 666 sources were seen only as search extracts. | The reading log, with a note of what each text changes in doc 15. | EG-1 (c) | The element is redesigned before EG-2. | OQ-79 |
| 8 | Counsel's opinion admits the design: a private evidence record is not a regulated instrument, a legal basis exists for the data of a non-residential site, and a lock of 90 days or less is compatible with erasure. | Not researched; no legal source is in the register. | Counsel's written opinion on the six questions of CH-06. | EG-3 | Nothing is published and delivery is redesigned; non-residential sites only. | OQ-52 |
| 9 | Two founders with AI-assisted authoring can build the core in 30 to 60 person-weeks. | The range is the auditors' own estimate. The sizes of doc 16 §5 come from the same process and do not confirm it. The founders' available time is not stated. | Actual effort tracked from the first item against doc 16 §5 and the signed ceiling. | EG-1 (b) for the ceiling; then up to EG-4 | The ceiling of study FD-13 applies. | OQ-78 |
| 10 | Two people can run the reduced operations (one checkpoint a day, two hosts each administered by hand by one founder, four drills, or three if the ledger anchor is dropped) without on-call cover. | The 14-day run broke its own two-hour rule on 27 December 2026. Hand administration of two hosts has no effort figure. | The drills of EG-4 and EG-5 (b); change records over at least three months. | EG-4; EG-5 (b); EG-7 | The design can only fail safely: with one founder unavailable nothing is approved or anchored. | OQ-66 |
| 11 | Where the ledger anchor is kept: the ledger's sequence-number rule makes a missing anchor visible to an offline check. | The rule is unread. The validity rule now names the two cases the auditor's first reading found uncovered; nothing has been tried. | The rule read at its publisher; a trial on throwaway testnet accounts that includes both cases. | EG-1 (c); EG-4 | The completeness statement of CH-11 is not made from the ledger alone. The assumption lapses if the ledger anchor is dropped. | OQ-59 |
| 12 | A public time-stamp service returns a complete proof within 48 hours of the end of each day, on 14 consecutive days, and a person outside QWATT can verify each proof with a tool QWATT did not supply. | The spike has not been run. The criterion exists in the text of doc 15 §6.2 and is unsigned. The 48 hours are an engineering default. | The spike on the first 14 consecutive UTC days of the bench read, judged against the criterion signed beforehand; the proofs verified by the person who repeats the gate run. At the pilot, PC-6: every proof verified by the reviewer. | EG-1 (b) for the signature; EG-4; EG-6 | The fallback, an RFC 3161 time-stamp [R7:T7] (snippet-level, TO VERIFY), is tried once on the next 14 days. If the criterion is not met, both anchors are kept and the record says what failed. Without a working second anchor, no statement about the time of a checkpoint is independent of testnet. | OQ-60 |
| 13 | A touch-required hardware key can sign the envelope, and the assistant cannot obtain such a signature. | Untested. | A signing spike on both founders' machines; the recorded attempt to obtain a signature from the assistant's real account, made before an outside person who signs the record: first on the existing signing paths, then on the hardware-key path. | EG-1 (b); EG-5 (b) | Personal approval is not a control and is not described as one. | OQ-63 |
| 14 | A touch means that the person read what was signed. | Nothing technical shows it; doc 15 §8 says so. | Not testable. A sample of approvals compared with the approver's own verifier run (doc 15 §A.5, item 3). | After EG-6 | Stated as a limit in every description of approvals. | None |
| 15 | The engineering defaults hold on a real device: the poll period, the clock limit of CH-07 and the placeholder ceiling of PC-3 (5 %). | No threshold has been fitted to a meter. | Bench data, then the first 30 days of `ENV-C`, in which three rules only record; the adviser signs the fitted file. | EG-4; EG-6 | The value is changed with the adviser's signature before it decides; after commissioning any change without it is PF-7. | OQ-84 |
| 16 | The managed database enforces the exclusion constraint and the append-only triggers, and the object store's lock cannot be shortened by the account owner. | Stated from memory; provider features unverified (AF-34). | One violation test per constraint on the chosen service; a trial bucket (BL-029). | EG-4; EG-3 and EG-5 (b) for storage | Another service is chosen before any site data. | OQ-75 |
| 17 | Only the meter answers on the bus, and the meter is wired to the generation it is said to measure. | The bus is unauthenticated; no site exists. | Inspection of conductors by the witness at commissioning and by the reviewer without notice; the inverter-off test of PC-5 at arranged visits. Neither excludes a manipulated meter. | EG-6 | Stated as a limit: doc 15 §7 lists it under what the pilot will not show. | OQ-36 |
| 18 | The trust-root holder keeps every day's hash from both hosts and its weekly receipts for the whole period, and does not act with the founders. | It is another party, chosen and paid by the founders, and it may be QWATT's counsel. A missed delivery is seen up to a week late. | PC-6 and PC-7; the receipts obtained from the holder and not from QWATT (doc 15 §A.5, item 2). | EG-6 | PF-6, or no statement that changes would be detectable outside QWATT. | OQ-87 |
| 19 | The site owner's claim-status declaration is true. | QWATT has no access to other registries' records (doc 15 §12.1, rank 7). | Not testable by QWATT. The site agreement states the consequences of a false declaration. | None | Stated as a limit: QWATT records and repeats the declaration and vouches for nothing. | OQ-22 |
| 20 | The keys of the legacy issuer accounts exist, so the retirement steps can be completed. | Unknown; the key register has no row for them. | The founders' key inventory; one Horizon read per account after each step. | EG-1 (a) | The steps that need the missing key are not done, and the legacy notice says which. | OQ-72 |
| 21 | Two complete billing periods of the owner's bills and at least four display readings by a person who is not a founder fit into 15 to 26 weeks at the chosen site. | No site is named; the distributor's billing cycle is unknown. A two-month cycle can need the whole 26 weeks. | The billing cycle and reading dates obtained before commissioning; the count of periods and readings at close-out. | EG-5 (a); EG-6 | The pilot fails if the ceiling is reached with fewer than two complete billing periods (doc 15 §7). | OQ-38 |
| 22 | The reviewer can reach the meter on a date QWATT does not know, and reads a display that nobody prepared. | No owner has agreed to admit the reviewer without telling QWATT; no reviewer is engaged. The owner and the reviewer are both chosen by the founders. | The clause of the site agreement; the reviewer's report on the inspection, sent by the reviewer to the holder. | EG-5 (a); EG-6 | Every lot stays at T2 and the pilot cannot pass. Nobody can waive the inspection. | OQ-80 |

Doc 15 §12.1 ranks the risks that remain even if every assumption holds. The first of them, that nobody needs the evidence or will pay for it, is assumption 5 and is the only one that stops the market path on its own.

## 6. Primary sources to open first

These are the documents whose text the study could not read and on which a decision or a gate depends. They are ordered by the weight of the decision that waits for them. The host column uses the names of doc 19 §2.2, which records what could not be opened; this register adds no address. Rows 1 to 10 are the reading list of EG-1 (c). The amended list includes Ley 19.628 and the scheme's registrant and participant terms, which the auditor's first reading found missing (doc 15 §13.1). Rows 11 and 12 are owed for EG-1 (b) and EG-1 (a) and are not texts to be read at a publisher; row 12 was reached on 2026-12-31 and stays for what remains of it. The carbon texts are rows 19 and 20: doc 15 moved them from EG-1 to EG-8, with the Corporate Standard added, because no emission calculation is built before that gate (CH-16).

| No. | Document | Publisher's host | Register entry and status | Decision or gate that waits | Question to answer when opened | Open questions |
|---|---|---|---|---|---|---|
| 1 | The I-REC Code for Electricity in force (research reports v1.13) | `trackingstandard.org` | [R8:S07] [R3:S17] (snippet-level, TO VERIFY) | study FD-01 for B2; the questions of EG-2 | Which version is in force and from what date? What is the exact rule on another certificate or similar instrument for the same energy? What evidence is admitted where no settlement meter measures, and who may be Production Auditor? | OQ-11, OQ-13, OQ-14, OQ-15, OQ-16, OQ-18 |
| 2 | The Chile Country Assessment Report and the declaration a registrant signs with each request | `trackingstandard.org` | [R2:S44] (snippet-level, TO VERIFY) | study FD-01 for B2; EG-2 | What exactly does the registrant declare, per plant, period or MWh, and does the wording reach a private evidence record? | OQ-11, OQ-04 |
| 3 | Registrant and participant terms; forms SF-02 and SF-04; fee schedule; label criteria | `trackingstandard.org`, `xpansiv.com` | [R3:S19] [R2:S53] [R8:S19b] (snippet-level, TO VERIFY). The terms are now on the list of EG-1 (c) | EG-2; study FD-04; study FD-07 | What does a registrant warrant about other instruments and publication of identifiers? Which fields and periods do the forms fix? | OQ-20, OQ-14, OQ-17, OQ-19 |
| 4 | Ley 21.855 and Ley 21.719 as published; Ley 19.628 consolidated | `diariooficial.interior.gob.cl`, `bcn.cl` | [R1:S36] [R1:S37] (snippet-level, TO VERIFY); [R1:F1] (opened: an official summary); [R1:F7] (Ley 19.628, opened on a third-party mirror, TO VERIFY) | EG-3; study FD-03 (site type) | On what date does the amended regime take effect, and which articles govern the first reading from a site? | OQ-53, OQ-54 |
| 5 | Ley 19.799, consolidated text | `bcn.cl` | [R7:T11] (snippet-level, TO VERIFY: read on a mirror) | EG-3; the form of every declaration an outside party signs | Which signature form does each act need, and what proves its date? | OQ-56 |
| 6 | LGSE Arts. 149 bis, 149 quáter, 150 bis and 150 ter, consolidated text | `bcn.cl` | Register entries listed in doc 03 §3.5 (snippet-level, TO VERIFY: read on mirrors) | study FD-01; the wording of the claim-status declaration | What do the articles say today, and does quota use of generation bar a voluntary claim? | OQ-01, OQ-02 |
| 7 | RENOVA terms of use and user guide | `coordinador.cl` | [R2:S1] [R1:S21] (snippet-level, TO VERIFY) | study FD-01 for B2 (whether a gap exists) | Is behind-the-meter and net-billing generation eligible, at what cost, and is there any third-party role? | OQ-03, OQ-04 |
| 8 | RFC 8785, RFC 6962 and RFC 8032 | The RFC Editor. No register entry; doc 19 §2.2 lists `datatracker.ietf.org` for other RFCs | Not in the register (from memory, TO VERIFY) | The cryptographic profile, before the first object of the new format is hashed | Does the project's canonical form, tree rule and signature acceptance rule match each text? | OQ-58 |
| 9 | The ledger's sequence-number and transaction-source rules | The ledger publisher's developer documentation. No register entry for these pages | Not in the register | The completeness check of CH-11 where the ledger anchor is kept; the trial of EG-4 | Does a gap in the anchoring account's sequence always show a missing transaction, including the two cases the validity rule now names (CH-11)? | OQ-59 |
| 10 | The low-voltage generation connection norm and the SEC instruction on declarations | `cne.cl`, `sec.cl` | [R5:S69] [R1:S7] (snippet-level, TO VERIFY) | EG-5 (a) (installer's agreement, meter purchase); the two installer sentences of the pilot page (TV15-15) | Does an added meter need a declaration, by which installer class, and must the meter model be certified? | OQ-30, OQ-31 |
| 11 | The funding programme's statements of work and award terms | Not public. Held by the founders | Not available to the study | EG-1 (b): the funder row, due before the criterion of study FD-17 is signed; study FD-18 | Does any deliverable or payment depend on the ledger choice, the asset, the third signer or a mainnet step? | OQ-73 |
| 12 | The live public site | Could not be opened from the study environment on the study date (doc 19 §2.2); reached on 2026-12-31 | Reviewed from repository source. The files served were compared with the basis commit on 2026-12-31 and were equal in content (doc 02 §9) | EG-1 (a): no enquiry to an outside party other than counsel before it; study FD-02 | Which commit did the hosting service build from? Once the corrections are deployed, do the served files equal the commit that carries them? | OQ-64 |
| 13 | The scheme's list of Issuers | `trackingstandard.org` | [R3:S8] (snippet-level, TO VERIFY) | EG-2 (to whom the questions go) | Which organisation is the Issuer for Chile on the day of reading? | OQ-12 |
| 14 | HuellaChile guidance in force | `huellachile.mma.gob.cl` | [R2:S32] [R4:S46] (snippet-level, TO VERIFY) | study FD-04 (what a B1 payer needs) | Which evidence of self-generation does the programme's verifier accept? | OQ-46 |
| 15 | Object-lock and database documentation of the providers chosen | The providers. No register entry | Not in the register (from memory, TO VERIFY) | EG-4 (the spike of BL-029); EG-3 and EG-5 (b) (storage configuration) | Can the account owner shorten a retention period, and do the constraints behave as designed? | OQ-76, OQ-75 |
| 16 | The directory of accredited laboratories and bodies | INN. No directory page is in the register | [R5:S79] for the status of INN only (snippet-level, TO VERIFY) | study FD-06; EG-5 (a) (the laboratory's quotation); EG-7 | Which laboratory calibrates the chosen meter type, and does any accredited scope cover verification of generation evidence? | OQ-32, OQ-10 |
| 17 | SEC protocols PE N°4/13 and PE N°4/14 | `sec.cl` | [R1:S30] [R5:S72] (snippet-level, TO VERIFY) | EG-5 (a) (meter purchase) | Are they in force, and do they apply to a meter that is not used for billing? | OQ-31 |
| 18 | IEC 62053-21 and -22 and IEC 61869-2 (purchased text) | `webstore.iec.ch` | Snippet-level, TO VERIFY; no limit table retrieved | The criteria file (PC-1, PF-3) | What are the error limits at the loads the pilot meter will see? | OQ-35 |
| 19 | Res. Ex. 61/2026 and the emission-factor series published under it | `diariooficial.interior.gob.cl`, `energia.gob.cl` | [R8:S37] [R2:S17] (snippet-level, TO VERIFY) | EG-8: any emission calculation or figure. Not needed for study FD-08 | Which series, value, unit and gases apply to a location-based figure, and from what date? | OQ-43, OQ-44, OQ-47 |
| 20 | The Scope 2 Guidance and the Corporate Standard | `ghgprotocol.org` | [R4:M1] (from memory, TO VERIFY). The Corporate Standard has no register entry | EG-8 | What is the verbatim text of the quality criteria, and how is on-site generation consumed on site treated? | OQ-48 |
| 21 | EnergyTag standards; EECS Rules; EN 16325; United States registry rules | `energytag.org`, `aib-net.org`, `eur-lex.europa.eu`, `pjm-eis.com` | Snippet-level, TO VERIFY | None before Phase 8 or EG-8 | Opened only when a decision cites them. | OQ-27, OQ-25, OQ-26 |

Rules for the reading (doc 15 §10, EG-1 (c), and CH-05):

- Each text is logged with date, address, file hash and reader. The address is recorded at the time of reading and is not taken from this study.
- A summary produced by an AI assistant is not a reading. The founder named as reader has read the passages the log cites.
- A text the founders alone have read keeps the label "read by the founders only" until counsel (legal texts, EG-3) or the criteria adviser (measurement texts, EG-5 (b)) confirms that it is the text in force.
- Each read adds or corrects an entry in doc 19, and doc 19 is regenerated from the log.
- A text that contradicts an element Version 2 keeps leads to a redesign of that element before the questions of EG-2 are sent.

Effort: doc 15 §10 gives two to three weeks of reading for two people working part-time, if the texts can be obtained. The figure is unverified, assumes that no standard has to be ordered with a delay, and does not include the purchased standards of rows 18 and 21 or the carbon texts of rows 19 and 20, which wait for EG-8.

## 7. Mapping of local identifiers

### 7.1 How the mapping was made

The local identifiers were harvested from the TO VERIFY sections of docs 02 to 15 by pattern, and every one found is listed below: 433 identifiers, including the seventeen unnumbered items of doc 07 §10.3 and the twenty questions of doc 14 §10. An identifier maps to one or more open questions, founder decisions or dependencies, or is closed. "Closed" means that doc 15 settled the point or that the object it concerned is no longer built; the reason is in the third column. No identifier is dropped.

The harvest also matched VA-1 to VA-6 in doc 05 §12. Those are screen identifiers of the Version 1 validator interface, not TO VERIFY items, and they are distinct from VA-01 to VA-27 of doc 03 §6. They need no mapping: the web application is not built in Version 2 (CH-13).

Doc 06a §11 lists points for other documents without identifiers of their own; each restates a TV06a item and is covered by that item's row. Doc 14 §6.3 lists unresolved trust assumptions; section 5 carries them.

### 7.2 Identifiers of doc 02 §14

| Local identifier | Maps to | Note |
|---|---|---|
| TV02-01 | OQ-64 | Answered for content on 2026-12-31 (doc 02 §9). The hosting record remains. |
| TV02-02 | OQ-68 |  |
| TV02-03 | OQ-66 |  |
| TV02-04 | OQ-66 |  |
| TV02-05 | OQ-72 |  |
| TV02-06 | OQ-66 |  |
| TV02-07 | OQ-69 |  |
| TV02-08 | study FD-10 |  |
| TV02-09 | OQ-73 |  |
| TV02-10 | OQ-30 |  |
| TV02-11 | OQ-52 |  |
| TV02-12 | OQ-72 |  |
| TV02-13 | Closed | Lapsed. The contract is retired (CH-04): no restore or redeploy procedure is built, and nothing is done to extend the statement records. |
| TV02-14 | Closed | Checked on 2026-12-30 by the study's editor: all 168 published batches against their replayed twins; only `clock_skew_s` differs, in 1,986 intervals (doc 02 §6). The project's own check. |
| TV02-15 | Closed | Checked on 2026-12-30 by the study's editor: the `npm test` chain on a full-history clone at `78e8e3c` under Node v24.14.1, exit 0 (doc 02 §5). Making a clean clone equal to CI remains a fix (OQ-65; BL-008). |
| TV02-16 | study FD-02 |  |
| TV02-17 | OQ-58 |  |
| TV02-18 | OQ-62 |  |
| TV02-19 | OQ-65 |  |
| TV02-20 | OQ-67 |  |
| TV02-21 | OQ-74 |  |

### 7.3 Identifiers of doc 03 §6

| Local identifier | Maps to | Note |
|---|---|---|
| VA-01 | OQ-01 |  |
| VA-02 | OQ-01 |  |
| VA-03 | OQ-05 |  |
| VA-04 | OQ-05 |  |
| VA-05 | OQ-07 |  |
| VA-06 | OQ-06 |  |
| VA-07 | OQ-30, OQ-38 |  |
| VA-08 | OQ-02 |  |
| VA-09 | OQ-03 |  |
| VA-10 | OQ-43 |  |
| VA-11 | OQ-01 |  |
| VA-12 | OQ-12 |  |
| VA-13 | OQ-04, OQ-11 |  |
| VA-14 | OQ-13, OQ-15 |  |
| VA-15 | OQ-17, OQ-19 |  |
| VA-16 | OQ-18, OQ-20, OQ-23 |  |
| VA-17 | OQ-51, OQ-52 |  |
| VA-18 | OQ-31 |  |
| VA-19 | OQ-10, OQ-32 |  |
| VA-20 | OQ-53, OQ-54, OQ-55 |  |
| VA-21 | OQ-46 |  |
| VA-22 | OQ-09 |  |
| VA-23 | OQ-44, OQ-47 |  |
| VA-24 | OQ-56, OQ-64 |  |
| VA-25 | OQ-52 |  |
| VA-26 | OQ-08 |  |
| VA-27 | OQ-02 |  |

### 7.4 Identifiers of doc 03a §16

| Local identifier | Maps to | Note |
|---|---|---|
| VB-01 | OQ-18, OQ-19, OQ-20, OQ-21, OQ-14 | Parent row; mapped through its lettered items. |
| VB-01a | OQ-18 |  |
| VB-01b | OQ-19 |  |
| VB-01c | OQ-20 |  |
| VB-01d | OQ-19 |  |
| VB-01e | OQ-21 |  |
| VB-01f | OQ-18 |  |
| VB-01g | OQ-14 |  |
| VB-01h | OQ-18 |  |
| VB-02 | OQ-18, OQ-13, OQ-15, OQ-16, OQ-14, OQ-19, OQ-17, OQ-20, OQ-23 | Parent row; mapped through its lettered items. |
| VB-02a | OQ-18 |  |
| VB-02b | OQ-13 |  |
| VB-02c | OQ-15 |  |
| VB-02d | OQ-16 |  |
| VB-02e | OQ-14 |  |
| VB-02f | OQ-19 |  |
| VB-02g | OQ-17 |  |
| VB-02h | OQ-20 |  |
| VB-02i | OQ-18 |  |
| VB-02j | OQ-23 |  |
| VB-02k | OQ-14 |  |
| VB-03 | OQ-12, OQ-13 |  |
| VB-04 | OQ-25 |  |
| VB-04a | OQ-25 |  |
| VB-04b | OQ-25 |  |
| VB-04c | OQ-25 |  |
| VB-04d | OQ-25 |  |
| VB-04e | OQ-25 |  |
| VB-05 | OQ-25 |  |
| VB-06 | OQ-25 |  |
| VB-06a | OQ-25 |  |
| VB-06b | OQ-25 |  |
| VB-07 | OQ-26 |  |
| VB-07a | OQ-26 |  |
| VB-07b | OQ-26 |  |
| VB-07c | OQ-26 |  |
| VB-07d | OQ-26 |  |
| VB-07e | OQ-26 |  |
| VB-08 | OQ-48 |  |
| VB-08a | OQ-48 |  |
| VB-08b | OQ-48 |  |
| VB-08e | OQ-48 |  |
| VB-08f | OQ-48 |  |
| VB-08g | OQ-48 |  |
| VB-09 | OQ-49 |  |
| VB-09a | OQ-49 |  |
| VB-09b | OQ-49 |  |
| VB-09c | OQ-49 |  |
| VB-09d | OQ-49 |  |
| VB-10 | OQ-10 |  |
| VB-10a | OQ-10 |  |
| VB-11 | OQ-27 |  |
| VB-11a | OQ-27 |  |
| VB-11b | OQ-27 |  |
| VB-11c | OQ-27 |  |
| VB-11d | OQ-27 |  |
| VB-11e | OQ-27 |  |
| VB-11f | OQ-27 |  |
| VB-12 | OQ-28 |  |
| VB-12a | OQ-28 |  |
| VB-12b | OQ-28 |  |
| VB-12c | OQ-28 |  |
| VB-12d | OQ-28 |  |
| VB-13 | OQ-49 |  |
| VB-14 | OQ-35 |  |
| VB-14a | OQ-35 |  |
| VB-14b | OQ-35 |  |
| VB-14c | OQ-36 |  |
| VB-14d | OQ-35 |  |
| VB-14e | OQ-36 |  |
| VB-15 | OQ-37 |  |
| VB-15a | OQ-37 |  |
| VB-15b | OQ-37 |  |
| VB-15c | OQ-37 |  |
| VB-16 | OQ-36 |  |
| VB-16a | OQ-36 |  |
| VB-16b | OQ-36 |  |
| VB-16c | OQ-36 |  |
| VB-16d | OQ-34 |  |
| VB-16e | OQ-36 |  |
| VB-17 | OQ-37 |  |
| VB-17a | OQ-37 |  |
| VB-17b | OQ-37 |  |
| VB-17c | OQ-37 |  |
| VB-17d | OQ-60 |  |
| VB-18 | OQ-33 |  |
| VB-19 | OQ-56 |  |
| VB-20 | OQ-37 |  |
| VB-21 | OQ-79 |  |
| VB-22 | OQ-14, OQ-15, OQ-25, OQ-79 |  |

### 7.5 Identifiers of doc 04 §10

| Local identifier | Maps to | Note |
|---|---|---|
| TV04-01 | OQ-64 |  |
| TV04-02 | OQ-13 |  |
| TV04-03 | OQ-19 |  |
| TV04-04 | OQ-10 |  |
| TV04-05 | OQ-51, OQ-52 |  |
| TV04-06 | OQ-46 |  |
| TV04-07 | OQ-48 |  |
| TV04-08 | OQ-11 |  |
| TV04-09 | OQ-30 |  |
| TV04-10 | OQ-24 |  |
| TV04-11 | OQ-80 |  |
| TV04-12 | OQ-29 |  |
| TV04-13 | OQ-15, OQ-17 |  |
| TV04-14 | OQ-01, OQ-03 |  |
| TV04-15 | OQ-03, OQ-14 |  |

### 7.6 Identifiers of doc 05 §14.3

| Local identifier | Maps to | Note |
|---|---|---|
| TV05-01 | OQ-64 |  |
| TV05-02 | study FD-14 |  |
| TV05-03 | DEP-07 |  |
| TV05-04 | study FD-03 |  |
| TV05-05 | OQ-63 |  |
| TV05-06 | OQ-40 |  |
| TV05-07 | OQ-54 |  |
| TV05-08 | OQ-22 |  |
| TV05-09 | OQ-83 |  |
| TV05-10 | Closed | Lapsed with the Version 1 module structure; five modules replace it (CH-13). |
| TV05-11 | Closed | Lapsed: Version 2 holds no consumption data (doc 15 §5.8). |
| TV05-12 | OQ-57 |  |
| TV05-13 | OQ-38 |  |
| TV05-14 | OQ-55 |  |
| TV05-15 | Closed | Lapsed: no stand-in and no third signer (doc 15 §5.8; CH-12). |

### 7.7 Identifiers of doc 05a §16.2

| Local identifier | Maps to | Note |
|---|---|---|
| TV05a-01 | OQ-84 |  |
| TV05a-02 | OQ-75 |  |
| TV05a-03 | OQ-76 |  |
| TV05a-04 | OQ-63 |  |
| TV05a-05 | Closed | Lapsed: two endpoints and no browser client (CH-13). Any specification adopted later is first registered in doc 19. |
| TV05a-06 | Closed | Lapsed: no web application and no identity provider (CH-13). |
| TV05a-07 | OQ-55 |  |
| TV05a-08 | OQ-54 |  |
| TV05a-09 | Closed | Lapsed: one schema of 19 tables without partitioning (ADR-003 as amended). |
| TV05a-10 | OQ-40 |  |
| TV05a-11 | OQ-61 |  |
| TV05a-12 | Closed | Settled: the second service keeps its own copy (doc 15 §5.8). |
| TV05a-13 | OQ-75 |  |
| TV05a-14 | Closed | Lapsed: one gateway sends signed segments to one endpoint (CH-13); no broker is planned. |
| TV05a-15 | Closed | Settled: one record per rule decision; the set root is withdrawn (doc 15 §5.8). |
| TV05a-16 | Closed | Settled: rotation only at a visit; the challenge is not built (doc 15 §5.8). |
| TV05a-17 | OQ-64 |  |
| TV05a-18 | Closed | Settled in doc 06 and reviewed (doc 15 §5.8); lots are now by period (CH-14). |
| TV05a-19 | Closed | Settled: the scope of the personal signature is the list of acts in doc 15 §8 (doc 15 §5.8). |
| TV05a-20 | Closed | Not adopted; recorded as lapsed with ADR-002 (doc 15 §5.8). |
| TV05a-21 | Closed | Settled: `device_event` types (doc 15 §5.8). |
| TV05a-22 | Closed | Settled: 64-bit bound, measured on the bench (doc 15 §5.8); the bench question is in the open question on the meter. |
| TV05a-23 | Closed | Lapsed with the Version 1 entity overview (doc 15 §5.8). |
| TV05a-24 | Closed | Lapsed: the key service is not used (CH-12); the copy delay is seen in the restore drill of EG-4. |

### 7.8 Identifiers of doc 06 §7

| Local identifier | Maps to | Note |
|---|---|---|
| TV06-01 | OQ-13 |  |
| TV06-02 | OQ-14 |  |
| TV06-03 | OQ-38 |  |
| TV06-04 | OQ-05 |  |
| TV06-05 | OQ-35 |  |
| TV06-06 | OQ-07 |  |
| TV06-07 | OQ-32 |  |
| TV06-08 | OQ-31 |  |
| TV06-09 | OQ-39 |  |
| TV06-10 | OQ-34, OQ-39 |  |
| TV06-11 | OQ-36 |  |
| TV06-12 | OQ-42 |  |
| TV06-13 | OQ-84 |  |
| TV06-14 | OQ-64 |  |
| TV06-15 | OQ-14 |  |
| TV06-16 | OQ-38 |  |
| TV06-17 | OQ-34 |  |
| TV06-18 | Closed | Lapsed with TV05-11 (doc 15 §5.8). |
| TV06-19 | OQ-39 |  |
| TV06-20 | OQ-80 |  |

### 7.9 Identifiers of doc 06a §10

| Local identifier | Maps to | Note |
|---|---|---|
| TV06a-01 | OQ-85 |  |
| TV06a-02 | OQ-42 |  |
| TV06a-03 | OQ-34 |  |
| TV06a-04 | OQ-40 |  |
| TV06a-05 | OQ-33 |  |
| TV06a-06 | OQ-33 |  |
| TV06a-07 | OQ-06 |  |
| TV06a-08 | OQ-08 |  |
| TV06a-09 | OQ-38 |  |
| TV06a-10 | OQ-30 |  |
| TV06a-11 | OQ-84 |  |
| TV06a-12 | OQ-65 |  |
| TV06a-13 | OQ-13 |  |
| TV06a-14 | Closed | Lapsed: no learned model is built; statistical detectors are deferred (CH-15). |
| TV06a-15 | OQ-40 |  |
| TV06a-16 | Closed | Lapsed with rule DQ-030, which is deferred (doc 15 §5.8). |
| TV06a-17 | OQ-84 |  |
| TV06a-18 | OQ-34 |  |
| TV06a-19 | OQ-34 |  |
| TV06a-20 | OQ-77 |  |
| TV06a-21 | Closed | Settled: a segment is accepted if received before the key event in the log (doc 15 §5.8). |
| TV06a-22 | OQ-40 |  |

### 7.10 Identifiers of doc 07 §10.3

| Local identifier | Maps to | Note |
|---|---|---|
| item 1 | OQ-43 |  |
| item 2 | OQ-44 |  |
| item 3 | OQ-45 |  |
| item 4 | OQ-05 |  |
| item 5 | OQ-45 |  |
| item 6 | OQ-46 |  |
| item 7 | OQ-47 |  |
| item 8 | OQ-48 |  |
| item 9 | OQ-48 |  |
| item 10 | OQ-28 |  |
| item 11 | OQ-23, OQ-27 |  |
| item 12 | OQ-48 |  |
| item 13 | OQ-43, OQ-45 |  |
| item 14 | OQ-38 |  |
| item 15 | OQ-09, OQ-10, OQ-49 |  |
| item 16 | OQ-50 |  |
| item 17 | OQ-45, OQ-48 |  |

### 7.11 Identifiers of doc 08 §D.2

| Local identifier | Maps to | Note |
|---|---|---|
| TV08-01 | OQ-51 |  |
| TV08-02 | OQ-01, OQ-02 |  |
| TV08-03 | OQ-02 |  |
| TV08-04 | OQ-11 |  |
| TV08-05 | OQ-13 |  |
| TV08-06 | OQ-14 |  |
| TV08-07 | OQ-22 |  |
| TV08-08 | OQ-03 |  |
| TV08-09 | OQ-30 |  |
| TV08-10 | OQ-22 |  |
| TV08-11 | OQ-16 |  |
| TV08-12 | OQ-51 |  |
| TV08-13 | OQ-52 |  |
| TV08-14 | OQ-53, OQ-54 |  |
| TV08-15 | OQ-43 |  |
| TV08-16 | OQ-48 |  |
| TV08-17 | OQ-57 |  |
| TV08-18 | OQ-15 |  |
| TV08-19 | Closed | Lapsed: the eligibility, tracking and registry objects are withdrawn or deferred behind EG-8 (CH-02). |
| TV08-20 | study FD-03 | Site type decided in design by CH-08; the founders confirm. |
| TV08-21 | study FD-12 | Doc 15 decides "retire"; the founders authorise. |
| TV08-22 | Closed | Not a question. A reconciliation task for doc 16, which owns the capability register. |
| TV08-23 | OQ-16 |  |

### 7.12 Identifiers of doc 09 §11

| Local identifier | Maps to | Note |
|---|---|---|
| TV09-01 | OQ-58 |  |
| TV09-02 | OQ-58 |  |
| TV09-03 | OQ-68 |  |
| TV09-04 | OQ-72 |  |
| TV09-05 | Closed | Lapsed with TV02-13 (CH-04). |
| TV09-06 | Closed | Lapsed. No statement of Version 2 depends on the deployed executable of the retired contract (CH-04). |
| TV09-07 | Closed | Lapsed. No contract is planned for mainnet; EG-9 is limited to checkpoint hashes. |
| TV09-08 | OQ-61 |  |
| TV09-09 | OQ-62 |  |
| TV09-10 | OQ-59 |  |
| TV09-11 | OQ-62 |  |
| TV09-12 | OQ-56 |  |
| TV09-13 | OQ-60 |  |
| TV09-14 | OQ-60 |  |
| TV09-15 | Closed | Lapsed. Approvals are signed with hardware keys, not wallets (CH-10); the anchor is one `manage_data` operation whose name is fixed with the validity rule (CH-11). |
| TV09-16 | Closed | Lapsed. Keys change by account succession, not by a signer change in place (CH-12). |
| TV09-17 | OQ-62 |  |
| TV09-18 | OQ-55 |  |
| TV09-19 | OQ-83 |  |
| TV09-20 | OQ-11 |  |
| TV09-21 | OQ-64 |  |
| TV09-22 | OQ-40 |  |
| TV09-23 | OQ-59 |  |
| TV09-24 | Closed | Settled: the public feed carries daily checkpoint files only (doc 15 §5.8; CH-03). |
| TV09-25 | Closed | Settled: measurement point and lot sequence; the package identifier is the manifest hash (doc 15 §5.8). |

### 7.13 Identifiers of doc 10 §9.4

| Local identifier | Maps to | Note |
|---|---|---|
| TV10-01 | OQ-76 |  |
| TV10-02 | OQ-40 |  |
| TV10-03 | Closed | Settled: one checkpoint a day (doc 15 §5.8; CH-11). Subject to the founders' signature under study FD-16. |
| TV10-04 | OQ-36 |  |
| TV10-05 | OQ-22 |  |
| TV10-06 | OQ-81 |  |
| TV10-07 | OQ-40 |  |
| TV10-08 | OQ-71 |  |
| TV10-09 | OQ-57 |  |
| TV10-10 | OQ-42 |  |
| TV10-11 | OQ-54 |  |
| TV10-12 | OQ-70 |  |
| TV10-13 | OQ-57 |  |
| TV10-14 | OQ-54 |  |
| TV10-15 | Closed | Lapsed: no identity provider is used (doc 15 §5.8; CH-13). |

### 7.14 Identifiers of doc 11 §10.3

| Local identifier | Maps to | Note |
|---|---|---|
| TV11-01 | OQ-68 |  |
| TV11-02 | OQ-80 |  |
| TV11-03 | study FD-10 |  |
| TV11-04 | OQ-69 |  |
| TV11-05 | OQ-69 |  |
| TV11-06 | OQ-70 |  |
| TV11-07 | OQ-72 |  |
| TV11-08 | OQ-10 |  |
| TV11-09 | OQ-24 |  |
| TV11-10 | OQ-13 |  |
| TV11-11 | OQ-19 |  |
| TV11-12 | OQ-54 |  |
| TV11-13 | OQ-56 |  |
| TV11-14 | OQ-30 |  |
| TV11-15 | study FD-04 |  |
| TV11-16 | OQ-21 |  |
| TV11-17 | OQ-40 |  |
| TV11-18 | OQ-55, OQ-57 |  |
| TV11-19 | OQ-74 |  |
| TV11-20 | OQ-72 |  |
| TV11-21 | OQ-71 |  |
| TV11-22 | Closed | Reviewed by docs 14 and 15. Superseded by CH-08: a founder's home carries no claim-status declaration. |
| TV11-23 | Closed | Superseded by CH-12: five keys, or three if the ledger anchor is dropped, and no third signer. |
| TV11-24 | study FD-02 | Status phrase settled (doc 15 §5.8); the display name is open. |
| TV11-25 | Closed | Closed by this register: section 7 maps the TV11 identifiers. |

### 7.15 Identifiers of doc 12 §9.3

| Local identifier | Maps to | Note |
|---|---|---|
| TV12-01 | OQ-12 |  |
| TV12-02 | OQ-13 |  |
| TV12-03 | OQ-14 |  |
| TV12-04 | OQ-14 |  |
| TV12-05 | OQ-21 |  |
| TV12-06 | OQ-22 |  |
| TV12-07 | OQ-22 |  |
| TV12-08 | OQ-14 |  |
| TV12-09 | OQ-11 |  |
| TV12-10 | OQ-04 |  |
| TV12-11 | OQ-03 |  |
| TV12-12 | OQ-02 |  |
| TV12-13 | OQ-15 |  |
| TV12-14 | OQ-20 |  |
| TV12-15 | OQ-19 |  |
| TV12-16 | OQ-43 |  |
| TV12-17 | OQ-05 |  |
| TV12-18 | OQ-54 |  |
| TV12-19 | OQ-22 |  |
| TV12-20 | Closed | Lapsed: the registry objects are deferred behind EG-8 (CH-02). |
| TV12-21 | Closed | Lapsed with the tracking record, deferred behind EG-8 (CH-02). |
| TV12-22 | study FD-02 | Interval-state names settled (doc 15 §5.8); the display name is open. |
| TV12-23 | OQ-14, OQ-79 |  |
| TV12-24 | OQ-17 |  |
| TV12-25 | Closed | Not a question. Both items are registry work deferred behind EG-8 (CH-02); their place in the roadmap belongs to doc 16. |
| TV12-26 | OQ-26 |  |

### 7.16 Identifiers of doc 13 §10.4

| Local identifier | Maps to | Note |
|---|---|---|
| TV13-01 | OQ-80 |  |
| TV13-02 | OQ-30 |  |
| TV13-03 | OQ-31 |  |
| TV13-04 | OQ-38 |  |
| TV13-05 | OQ-32 |  |
| TV13-06 | OQ-10, OQ-81 |  |
| TV13-07 | OQ-11, OQ-13, OQ-83 |  |
| TV13-08 | OQ-19 |  |
| TV13-09 | OQ-08 |  |
| TV13-10 | OQ-85 |  |
| TV13-11 | OQ-85 |  |
| TV13-12 | OQ-54 |  |
| TV13-13 | OQ-38 |  |
| TV13-14 | OQ-44 |  |
| TV13-15 | OQ-34 |  |
| TV13-16 | OQ-40 |  |
| TV13-17 | OQ-42 |  |
| TV13-18 | OQ-68 |  |
| TV13-19 | OQ-74 |  |
| TV13-20 | OQ-84 |  |
| TV13-21 | OQ-64 |  |
| TV13-22 | OQ-66 |  |
| TV13-23 | OQ-82 |  |
| TV13-24 | OQ-78 |  |
| TV13-25 | Closed | Settled: no calculation in the pilot and no carbon engine; demonstration PD-09 waits behind EG-8, on the grid-import basis that doc 13 §5.8 committed to (doc 15 §5.8; CH-16). The founders' signature is study FD-08. |
| TV13-26 | OQ-41 |  |

### 7.17 Identifiers of doc 14 §10

| Local identifier | Maps to | Note |
|---|---|---|
| Q-01 | OQ-11 |  |
| Q-02 | OQ-13 |  |
| Q-03 | OQ-53 |  |
| Q-04 | OQ-80 |  |
| Q-05 | OQ-70 |  |
| Q-06 | OQ-32, OQ-34, OQ-82 |  |
| Q-07 | OQ-38 |  |
| Q-08 | OQ-83 |  |
| Q-09 | OQ-68 |  |
| Q-10 | OQ-72 |  |
| Q-11 | OQ-71 |  |
| Q-12 | OQ-73 |  |
| Q-13 | OQ-64 |  |
| Q-14 | OQ-10 |  |
| Q-15 | OQ-44 |  |
| Q-16 | OQ-59 |  |
| Q-17 | OQ-76 |  |
| Q-18 | study FD-13 |  |
| Q-19 | study FD-16 |  |
| Q-20 | OQ-78 |  |

### 7.18 Identifiers of doc 15 §12.2

| Local identifier | Maps to | Note |
|---|---|---|
| TV15-01 | OQ-64 | Answered for content at the basis commit on 2026-12-31 (doc 02 §9). The hosting record and the repeat after the corrections remain. |
| TV15-02 | Closed | Closed by doc 15 §12.2 on the editor's two checks of 2026-12-30 (doc 15 §9.3). |
| TV15-03 | OQ-11, OQ-13 |  |
| TV15-04 | OQ-72 |  |
| TV15-05 | OQ-53 |  |
| TV15-06 | OQ-34 |  |
| TV15-07 | OQ-32 |  |
| TV15-08 | OQ-60 |  |
| TV15-09 | OQ-59 |  |
| TV15-10 | OQ-77 |  |
| TV15-11 | OQ-73 |  |
| TV15-12 | OQ-63 |  |
| TV15-13 | OQ-81 |  |
| TV15-14 | OQ-10 |  |
| TV15-15 | OQ-30 |  |
| TV15-16 | OQ-44 |  |
| TV15-17 | OQ-70 |  |
| TV15-18 | OQ-71 |  |
| TV15-19 | OQ-82 |  |
| TV15-20 | OQ-38 |  |
| TV15-21 | OQ-81 |  |
| TV15-22 | OQ-55 |  |

### 7.19 Closed items

43 identifiers are closed. Most were questions between Version 1 documents that doc 15 §5.8 settles, or questions about objects that Version 2 does not build. Three were closed by checks that the study's editor ran on 2026-12-30; those checks are the project's own and can be repeated by anyone. A closed item returns if the layer it belongs to is re-opened behind its gate; the Version 1 document then holds the question.

| Reason for closure | Identifiers |
|---|---|
| Settled by doc 15 | TV05a-12, TV05a-15, TV05a-16, TV05a-18, TV05a-19, TV05a-20, TV05a-21, TV05a-22, TV06a-21, TV09-24, TV09-25, TV10-03, TV13-25 |
| Lapsed: the object is not built in Version 2 | TV02-13, TV05-10, TV05-11, TV05-15, TV05a-05, TV05a-06, TV05a-09, TV05a-14, TV05a-23, TV05a-24, TV06-18, TV06a-14, TV06a-16, TV08-19, TV09-05, TV09-06, TV09-07, TV09-15, TV09-16, TV10-15, TV12-20, TV12-21 |
| Superseded, reviewed or closed by this register | TV11-22, TV11-23, TV11-25 |
| Not a question: a task for another document | TV08-22, TV12-25 |
| Closed by a check of the study's editor on 2026-12-30 | TV02-14, TV02-15, TV15-02 |

The rows sum to 13, 22, 3, 2 and 3: 43.

### 7.20 What this register leaves to other documents

Docs 16 and 18 were drafted before doc 15 was amended, and at the auditor's last reading they still differed from it (doc 15 §A.7, NW-10). Both were revised afterwards, and doc 01 was written. The last column gives the state of each row at the last edit of the folder, as found by reading docs 01, 16 and 18 and the headers; the auditor has not read those documents again. Where this register and one of them disagree on a gate, an order or a count, doc 15 as amended prevails. This register cites backlog items by their identifiers as doc 16 now numbers them; it does not vouch for their text.

| Item | Owner | State at the last edit of the folder |
|---|---|---|
| The inventory of reused and new parts and an effort figure for each anchoring branch (OQ-86; BL-027). The effort ceiling (study FD-13; BL-002). The interval of the holder's receipts (OQ-87; BL-067) | Doc 16; the founders | Open. Doc 16 carries the three points as TV16-13, TV16-14 and TV16-15 (doc 16 §7) |
| The fix-first work placed after the first five items of EG-1 (b), the CI item excepted. A first signature attempt, on the existing signing paths, placed at EG-1 (b), with the repeat on the hardware-key path at EG-5 (b) (BL-070). Six questions to counsel (BL-059). Daily hashes from each host and countersigned weekly receipts (BL-067). PC-6 as amended (BL-066). The criterion as doc 15 §6.2 words it (BL-027, BL-030). One test package per typed exception at EG-4. Seven to eleven outside parties and the two single acts (BL-065). No carbon function before EG-8 (BL-057). The pilot's 15 to 26 weeks in doc 16 §5.6 | Doc 16 | Done in doc 16: the order in §1.3; the attempt as BL-070 and its repeat as BL-087; the other items in the backlog rows named, in the deliverables of Phase 2 (doc 16 §2.5) and in §5.6 |
| Reconciliation of the layer-level classes of doc 02 with the capability classes of doc 08 (TV08-22) and the roadmap place of the deferred registry items (TV12-25) | Doc 16 | Done in doc 16, which does not cite the two identifiers: §3.2 splits Layers 7 and 8 into capabilities with one status each (CAP-44 to CAP-49); the claim-status declaration record is in the `lots` module (BL-043), and the walk-through is an entry condition of EG-8 (BL-082; doc 16 §2.9) |
| Which statement of the T3 rule holds (OQ-88; ADR-015). ADR-027: agreement of both hosts before a hash leaves QWATT, the 48 hours and four verdicts, the countersigned weekly receipt, and the point carried as OQ-87. ADR-028: no anchoring account where the ledger anchor is dropped; who signs when a personal key is lost or exposed. ADR-032: at least seven outside parties and 15 to 26 weeks. ADR-034: the order of doc 15 §10 | Doc 18 | The four records follow doc 15 as amended (doc 18 §3). The T3 rule is settled by doc 15 §13.3, and ADR-015 states it (doc 18 §5, row 27) |
| The text of each decision record that a founder decision adopts, a record for study FD-21 if the founders want one, and the founders' signature of every record (study FD-16) | Doc 18; the founders | Open. No record is signed (doc 18 §6). Doc 18 has no separate record for study FD-21; its §5, row 29, carries the question |
| One wording for "visit" in doc 15 §2, CH-07 (item 3) and doc 15 §7 (OQ-89). A typed exception, or a stated rule, for a personal key that is lost and not exposed, and how the holder authenticates the notice of a founder whose key is gone (doc 15 §A.7, point 9). Whether a request to witness the signature attempt is an enquiry in the sense of EG-1 (a) (section 2.1). How the checkpoint run establishes that a second-anchor proof is complete and in time (OQ-60) | The specification (BL-033); the architect | The first and the third are settled by doc 15 §13.3: the display reading is required at each visit and at the inspection without notice, and the witness, unless counsel, is asked after EG-1 (a). The second and the fourth are open. No specification exists |
| Register entries for the three RFCs, the tz database, the ledger's sequence rule, the Corporate Standard and the other sources of OQ-79; regeneration after the reading of EG-1 (c) | Doc 19 | Open for the entries and for the regeneration after EG-1 (c). Doc 19 was regenerated after docs 01 and 16 to 18 were written or revised; the corrections of doc 15 §13.3 came later and cite no source that was not cited before |
| The authorship row on every header; the "Version 2 disposition" row that the folder index says each Version 1 design document carries; an index that lists only documents that exist (doc 15 §A.7, row for AF-19) | The study's editor | Done: docs 01 to 19 each carry the authorship row, and docs 05 to 13 carry the disposition row with the line of doc 15 §5.6. Doc 01 exists, so the index lists no missing document. Doc 19 was regenerated before the corrections of doc 15 §13.3, which cite no source that was not cited before, and the check table of the index after them; both are regenerated again after any later edit of the folder (BL-020) |
| A statement, in the executive summary, of the final counts and open points as doc 15 §A.7 lists them | The executive summary | Done: doc 01 §6 gives the final counts and the open points |

The earlier draft of this register asked doc 15 for a tagged revision and asked doc 03 to align its fact-check counts. Doc 15 §13 made the corrections without a tag, and no tagged revision exists (doc 15 §A.7). Doc 03 §1.3 is aligned (OQ-79).
