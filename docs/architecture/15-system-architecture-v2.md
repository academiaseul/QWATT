# 15 · Revised System Architecture — Version 2

| | |
|---|---|
| Document type | Proposed design, Version 2 |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Supersedes Version 1 (docs 05 to 13) where they differ. Version 1 documents remain the reference specification for what Version 2 keeps or defers. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

## 1. Purpose and reading guide

This document is the Chief Product Architect's answer to the audit in doc 14. It does not defend Version 1. Version 1 specified all fourteen layers at implementation level; the audit found that most of that specification rests on rules nobody read, on parties nobody engaged and on a build two people cannot carry. Version 2 is the part of Version 1 that can be built, tested and checked by someone else with the evidence available today, and a list of gates that say what must exist before anything more is built or said.

Every element carries one of three dispositions.

| Disposition | Meaning |
|---|---|
| BUILD NOW | Part of the Version 2 build. It is proposed, not built, unless the text says it exists. |
| DEFERRED BEHIND A GATE | Not built. The named evidence gate (section 10) must be passed before work on it starts. The Version 1 text stays as a reference specification and is not maintained. |
| NOT BUILT | Withdrawn. No gate re-opens it. A new decision record would be needed. |

Reading rules:

- **Nothing here exists unless the text says so.** Behaviour of the proposed system is written with "will" and "must". A decision is written as a decision ("is withdrawn", "is retired"): it states the design, not the state of the repositories. "Exists" means present in the repositories at the basis commits and exercised by the project's own test suites or its testnet runs. Those suites were written by the same AI-assisted process as the code (doc 14, AF-87), so "Implemented and tested" in this document means tested by the project itself and by nobody else.
- **Nothing outside the study folder has been changed.** Every correction to the site, the repositories, accounts or contracts is a recommendation to the founders. No testnet or mainnet transaction was sent by the study.
- **Authorship.** This document was drafted by an AI system in the role of architect, and the audit by an AI system in the role of auditor. No person outside QWATT has reviewed either, so this is not an independent response to the audit (AF-19).
- **External facts.** The research behind the study holds 666 sources: 117 were opened, 531 were seen only as the summary a web-search tool returned, and 18 come from memory. No text of a scheme, registry, Chilean energy regulator or standards body was opened (AF-06). Citations to sources not opened carry "(snippet-level, TO VERIFY)" or "(from memory, TO VERIFY)". Public pages were read from the repository source at the basis commit. The live website was not opened on the study date; on 2026-12-31 the study's editor compared the files it served with that commit, and they were equal in content (doc 02 §9; section 13.3). The hosting record was not read, and no page was rendered in a browser.
- **No party is engaged.** Where an outside party is needed, the text names the role. No site, installer, laboratory, reviewer, counsel, registry or issuer relationship exists.
- **Identifiers.** Change records are CH-01 to CH-20 (section 4). Evidence gates are EG-1 to EG-9 (section 10). Open points of this document are TV15-01 to TV15-22 (section 12.2). Audit findings are AF-01 to AF-90 (doc 14). Decision records are ADR-001 to ADR-036 (section 11; doc 18 holds the text).
- **Precedence.** Where this document and a Version 1 document differ, this document prevails. It does not revise the audit: where it does not act on a finding, the finding stands.
- **Amendments.** Sections 1 to 12 were amended twice, after each of the auditor's readings in Annex A. Section 13 lists each amendment. Annex A.2 to A.5 describe the text before the first amendments, and Annex A.6 the text before the second. Section 13.3 lists later editorial corrections, which the auditor has not read.

**The audit's verdicts stand.** Doc 14 §8 found Version 1 suitable with conditions for synthetic testing, not suitable as written for a controlled physical pilot, and not suitable for external assurance, for recognised registry integration or for commercial certificate issuance. Writing Version 2 changes none of them. It is designed towards the reduced pilot that doc 14 §8.2 describes as suitable with conditions. None of the evidence the audit lists for changing the pilot verdict exists: the four procurement documents are not on file, counsel has not answered, no legal person is named and no physical meter has been read. The last three verdicts lie outside Version 2. Whether Version 2 meets the audit's conditions is for the auditor to say in Annex A.

QWATT claims no regulatory recognition, no accreditation and no authority to issue recognised certificates. Nothing in Version 2 changes that.

## 2. Version 2 on one page

**What QWATT is.** A two-person project with a testnet prototype on simulated data. Under Version 2 it will build tooling to record what one electricity meter measured, to keep that record so that later changes are detectable, and to hand a third party everything needed to recompute the result without QWATT. It is not an issuer, a registry, a verifier or a claimant. A QWATT record is an internal evidence record. It is not an environmental attribute instrument and transfers nothing.

**Operating model.** Model C tooling (others verify) and Model B1 (measurement evidence for a site's own self-generation reporting). Model B2 (evidence for a certificate issuer or registrant) is a hypothesis with no build until EG-2 and EG-8 are passed. Models A and D are not built.

**The one hypothesis the first physical pilot tests.**

> On one photovoltaic site owned by neither founder, the totals QWATT records from a class-declared meter equal the totals the meter's own display shows, and a party outside QWATT recomputes those totals from the delivered evidence and the published format without QWATT's software deciding the answer.

| | |
|---|---|
| Falsified if | At any visit or at the inspection without notice, the difference between the display register read by a person outside QWATT and the sum of QWATT's interval energies for the same span exceeds the bound fixed before commissioning (section 7), and no recorded physical cause that the reviewer accepts explains it; or the outside recomputation gives another total, or cannot be completed from the delivered material; or more than the pre-fixed share of slots has no valid boundary reading. |
| Not tested by the pilot | Demand, payers, scheme acceptance, meter accuracy beyond the meter's own documents, renewable origin in a legal sense, attribute ownership, double counting outside QWATT, battery sites, more than one site. |
| Tested elsewhere | Demand and scheme compatibility are tested by reading and by questions (EG-1, EG-2), before the pilot and at lower cost. |

**What will be built** (BUILD NOW; section 5; none of it exists as described):

1. A gateway agent that reads the meter's cumulative register on a fixed schedule and sends signed, hash-linked segments.
2. A private store of the bytes received, and one small PostgreSQL database of 19 tables.
3. Intervals from register differences, 14 deterministic rules, holds resolved by two persons.
4. Lots by period, approved with two personal signatures, corrected by supersession.
5. One evidence package in a confidential and a public variant, and one offline verifier that recomputes from the raw evidence.
6. One daily checkpoint hash, computed on both hosts before it leaves QWATT, with a second anchor that does not depend on Stellar testnet and a copy sent the same day to an outside holder. The existing testnet anchor is kept for `ENV-C` only if the second anchor fails the criterion of section 6.2.
7. An operator command-line tool.

**What is explicitly not built.** Section 5.5 gives the disposition of each layer.

| Disposition | Elements |
|---|---|
| NOT BUILT | `ATTRIBUTE_ASSIGNED` allocations and any QWATT-side claim, assignment or transfer of an attribute. Public evidence statements denominated in energy and a public feed of site data (reconsidered at EG-8). Supply portfolio intensity, `HOURLY_DISCLOSURE`, generation intensity, an avoided-emission estimate, a QWATT hourly grid factor, and any figure that multiplies generation by a grid emission factor. The Soroban contract, its relay and any unit denominated in energy; the existing testnet contract is retired (section 6.2). The approved generation counter. A third anchoring signer, stand-in anchors, signer-set history and voiding of checkpoints |
| DEFERRED BEHIND A GATE | EG-8: certificate tracking records, the eligibility engine, registry adapters, cross-registry reconciliation, the matching engine, the factor registry, every carbon method not withdrawn above, so that no emission figure is computed before that gate (CH-16), and the web application with its identity provider. EG-6: battery and hybrid sites, DC-side metering. EG-9: mainnet anchoring, and only with explicit founder authorisation |

**Who must be independent of the founders.** Nine functions: the site owner; the installer; the calibration laboratory; the commissioning witness; the criteria adviser; the reviewer; the trust-root holder; the author of the sealed vectors; Chilean counsel. Two single acts as well: witnessing the signature attempt of EG-1 (b) and repeating the gate run of EG-4. Section 7 says what each signs, how independent each must be and which functions one person may combine: at least seven distinct outside parties are needed, and at most eleven. The founders pay each except the owner, and choose each unless a body they do not control nominates the adviser or the reviewer (CH-08). No site is identified, none has been approached, and nothing here shows that any is available at a cost the founders accept (TV15-13).

Two founders signing with two keys shows that two keys agreed. It is not independent verification, and no Version 2 text calls it that.

## 3. Response to the audit, finding by finding

All 90 findings are answered. 74 are accepted in full, 16 in part and none is rejected in full. "Accepted" means the criticised element is changed or removed in the design; it does not mean the correction is carried out. "Accepted in part" means that a part of the recommended action is not adopted, or that something the finding asked of this study was not delivered when this text was closed. Six rows are re-marked so after the second reading, in agreement with Annex A.6: AF-10, AF-19, AF-29, AF-41, AF-59 and AF-69. The gates of section 10 say what must exist before a correction is treated as done. Where a part is not adopted, the row gives the reason and the risk accepted. Doc 14 gives the subject and severity of each finding.

| Finding | Response | Change records, or reason | What stays open |
|---|---|---|---|
| AF-01 | Accepted | CH-02. The allocation kind, its endpoint, `claim_kind`, matching case MT-12 and the assigned and provisional matched quantities are withdrawn | Whether any public page still implies an assignment: founders, at EG-1 |
| AF-02 | Accepted | CH-03 | The Issuer's reading of its own declaration (EG-2) |
| AF-03 | Accepted | CH-01 | Whether any party would pay for B1 or B2 (EG-2). The break-even cannot be computed until quotations exist |
| AF-04 | Accepted | CH-02 | The Issuer's own check is outside QWATT |
| AF-05 | Accepted | CH-04 | Founders must send the testnet transactions. Units under the lost key stay (TV15-04) |
| AF-06 | Accepted | CH-05 | Not done: the study network could not open the publishers |
| AF-07 | Accepted | CH-06, CH-19 | Counsel not engaged |
| AF-08 | Accepted | CH-06 | No legal person (study FD-10); commencement of Ley 21.719 (TV15-05) |
| AF-10 | Accepted in part | CH-07; EG-5 (a): four documents on file before any pilot hardware is bought. Not adopted: the four documents before the core build, because the site agreement needs EG-3 and the build risks no outside party's money or data. Risk accepted: software may be built for a measurement chain that cannot be obtained | All four procurement documents |
| AF-11 | Accepted | CH-07, items 2 and 3; criterion PC-1 | Whether the chosen meter displays the register at sufficient resolution (TV15-06) |
| AF-12 | Accepted | CH-07, item 2 | Witness and reviewer not engaged |
| AF-13 | Accepted in part | CH-07, CH-15. Not adopted: SA-001 as an active rule, because it needs an irradiance feed that is an external integration. Risk accepted: no automated plausibility ceiling; the reviewer may run the comparison offline | The site energy balance depends on the owner's bills |
| AF-14 | Accepted | CH-07, items 2 and 9; CH-08; section 7 | Reviewer not engaged |
| AF-15 | Accepted in part | CH-08. Nomination by a body the founders do not control is adopted as a duty to ask, not as a condition, because a nomination is not evidence about the pilot: adviser and reviewer are outside parties whether or not a body named them. EG-4 differs: there the outside author's vectors are the evidence, and the gate is not passed without them. Risk accepted: if no body nominates, the founders choose and pay both parties, and the opinion says so | Engagements not started; whether any body will nominate (TV15-21) |
| AF-16 | Accepted | CH-10; EG-1 (b) | Policy unsigned; hardware keys not bought |
| AF-17 | Accepted | CH-08 | No site identified |
| AF-18 | Accepted | CH-09 | Needs an outside party |
| AF-19 | Accepted in part | CH-10, CH-20: disclosure in this document, in doc 19 and in the working papers; a founders' signed statement of what they read (EG-1); a person's review before any assurance step (EG-7). Delivered by the editor, begun before the third reading and completed after it (Annex A.7): the header rows of section 5.6 and the folder index (section 9.3). Not delivered: a review by a person | No person outside QWATT has read any document, and the founders have signed nothing |
| AF-20 | Accepted | CH-20. Corrected by the editor and verified (section 9.3) | None in the study folder: doc 03 §1.3 now gives the counts of doc 19 (section 9.3) |
| AF-21 | Accepted in part | CH-11; section 6.2. Not adopted: putting anchoring on the public network to the founders as a decision for `ENV-C`, because the conditions of EG-9 cannot be met before `ENV-C` and the second anchor already gives a time bound that survives a reset. Risk accepted: a ledger anchor kept for `ENV-C` rests on testnet alone | The spike, with proofs verified by a person outside QWATT (EG-4; TV15-08) |
| AF-22 | Accepted | CH-11, item 5 | Holder not engaged; no outside author identified |
| AF-23 | Accepted in part | CH-11 (items 1 and 6); section 5.4: two of the four mechanisms are removed and two remain as typed exceptions. Not adopted: an outside co-signature on exceptions, because Version 2 has no outside signer. Replaced by notice to the trust-root holder with a signed receipt. Risk accepted: the receipt fixes when, not whether the exception was justified | None |
| AF-24 | Accepted | CH-09, item 3 | Holder not engaged |
| AF-25 | Accepted | CH-10, CH-12 | The barrier must be demonstrated (EG-1 (b), EG-5) |
| AF-26 | Accepted | CH-05, CH-16. Nothing is computed before EG-8, which lists the texts | Texts unread (EG-8) |
| AF-28 | Accepted | CH-16 | The definition of the use, owed at EG-8 |
| AF-29 | Accepted in part | CH-13, CH-18; doc 16 §5 gives the item list with a size range per item. Not adopted: an outside engineer's challenge as a condition of the build, because no such person is identified. Risk accepted: the build starts on an unverified estimate, bounded only by the founders' ceiling | The ceiling, a founder decision owed before the core build (EG-1 (b)); the estimate, unchallenged |
| AF-31 | Accepted | CH-05, CH-18 | Answers may be non-committal |
| AF-32 | Accepted | CH-07, CH-13 | Meter model not chosen |
| AF-33 | Accepted | CH-17 | Whether two people can keep even this load is shown only by running it |
| AF-34 | Accepted | CH-12, CH-06 | Lock period awaits counsel |
| AF-37 | Accepted | CH-06 | Counsel's answer on signature form |
| AF-39 | Accepted | CH-02, CH-06 | Site agreement not drafted |
| AF-41 | Accepted in part | CH-17; section 9.3: three of the four checks were run, two on 2026-12-30 and the third, the live site against the basis commit, on 2026-12-31 (section 13.3). Not delivered: the fourth | Counsel is not consulted on the legacy assets (EG-3). The hosting record is not read, and the comparison of the live site has to be repeated after the corrections of section 9.2 are deployed (TV15-01; EG-1 (a)) |
| AF-42 | Accepted | CH-07, item 6 | Values are engineering defaults until the bench test |
| AF-45 | Accepted | CH-07, item 9 | Reference instrument not identified |
| AF-46 | Accepted | CH-07 | Meter documents not obtained |
| AF-47 | Accepted | CH-07 | Scheme meaning of gross against net (EG-2) |
| AF-49 | Accepted | CH-07, item 11; CH-08. No distributor interface is built | What the distributor gives a customer, and whether the reviewer may read the distributor's meter (TV15-20) |
| AF-50 | Accepted | CH-09 | Outside author of the sealed vectors not engaged; without one EG-4 is not passed |
| AF-52 | Accepted | CH-08, CH-09. A review label attaches only to objects the opinion lists; one site supports no statement about others. Section 7 restores the floor of doc 13 | None |
| AF-53 | Accepted | CH-12. Purpose decided: none in anchoring. Threshold form (b), taken further: two signers and no third | Existing accounts keep their third key; wording to change (study FD-05) |
| AF-54 | Accepted | CH-06 (legal person, assertion template), CH-08 (criteria frozen before the period; the opinion states an uncertainty for the reported quantity), EG-7 (three months of change records) | Engagement type a body would offer (EG-7) |
| AF-55 | Accepted in part | CH-12, CH-06: continuity note, second organisation owner, recovery codes, site-agreement clauses, tie-break by the stricter reading. Not required: a named outside person who releases a sealed recovery procedure; the trust-root holder will be asked. Risk accepted: with one founder incapacitated nothing is approved and anchoring stops | Note unsigned |
| AF-56 | Accepted | CH-10; section 6 states the relationship beside the ledger decision | Programme terms not available to the study; owed before the anchoring criterion is signed (TV15-11; EG-1 (b)) |
| AF-57 | Accepted in part | CH-05, CH-20. The table of what each conclusion rests on is given for Version 2 in section 9.3. Not adopted: a table for doc 04, which is frozen. Risk accepted: a reader of doc 04 alone does not see what its ratings rest on | The six disagreements between research streams wait for EG-1 |
| AF-58 | Accepted | CH-15, CH-20 | The bodies of the Version 1 documents are not edited |
| AF-59 | Accepted in part | CH-20; section 11. Not delivered when the auditor last read: decision records that match the amended text | Docs 17 and 18, brought into line afterwards (section 13.3), are not read again; no record is signed |
| AF-61 | Accepted in part | CH-20: Version 1 is frozen as reference and one maintained specification of at most 30,000 words is proposed. Not adopted: cutting docs 15 to 18 to that size inside this study, because the founders' brief fixes their contents. Risk accepted: the study set stays large until the specification replaces it | Specification not written |
| AF-62 | Accepted | CH-11 | Sequence-number rule unread (TV15-09) |
| AF-63 | Accepted in part | CH-12. Not adopted: in-place signer rotation with signer-set history, and a rotation period for the anchoring service keys, because each rotation would be a succession. Risk accepted: a service key lives as long as the pilot, and each succession is a new trust root announced outside the ledger | The first account still lists the key exposed on 7 Dec 2026; when its recovery words first became visible to another party is unanswered (TV15-18) |
| AF-65 | Accepted | CH-12, CH-07 | The image hash in a segment is the device's own report |
| AF-66 | Accepted | CH-05, CH-13 | RFC texts unread (EG-1) |
| AF-67 | Accepted | CH-03, CH-06. Declaration keys and ledger addresses of outside parties lapse: they sign their own documents | Whether a published checkpoint hash of a household site is personal data (EG-3) |
| AF-68 | Accepted in part | CH-17: tests on the kept interfaces, with the by-construction passes removed. Deferred: an external penetration test, to EG-7. Risk accepted: the pilot runs with no outside security test, on one site, on testnet, with private delivery | None |
| AF-69 | Accepted in part | CH-11; section 6.2: a criterion signed before the spike decides between the anchors. Not delivered: the inventory of reused and new parts and an effort figure for each branch, owed with the signed criterion (EG-1 (b)) | The inventory and both figures; the spike result; the founders' signed record |
| AF-71 | Accepted | CH-16 | Which official series applies (EG-8; TV15-16) |
| AF-77 | Accepted | CH-16, EG-8 | Practitioner not engaged |
| AF-78 | Accepted | CH-19 | Founders' edits |
| AF-85 | Accepted | CH-15. 14 rules are active, against the audit's "about twelve"; section 5.4 gives the reason for each | None |
| AF-86 | Accepted | CH-19; section 9.2, rows 8 and 9 | Founders' edits |
| AF-88 | Accepted in part | CH-20: this document and the maintained specification use "will" and "must". Not adopted: rewriting Version 1 sentence by sentence; its header line warns the reader instead. Risk accepted: a reader of a frozen Version 1 section may still take a proposal for a fact | None |
| AF-09, AF-27, AF-30, AF-35, AF-36, AF-38, AF-40, AF-43, AF-44, AF-48, AF-51, AF-60, AF-64, AF-70, AF-72, AF-73, AF-74, AF-75, AF-76, AF-79, AF-80, AF-81, AF-82, AF-83, AF-84, AF-87, AF-89, AF-90 | Accepted | The change record of section 4 whose "Findings" line names the finding: the criticised element is withdrawn, deferred or changed there | None |

## 4. Change records

Each record has the same six fields. "Findings" lists the audit findings the record answers. "Version 1 affected" lists the documents, sections and decision records it changes. Complexity counts are consolidated in section 5.7.

### CH-01 · Scope reduced to verification tooling and measurement evidence for self-generation reporting

Findings: AF-03. Version 1 affected: doc 04 §6 and §8; doc 05 §1; ADR-001 (amended).

| Field | Record |
|---|---|
| What was wrong in Version 1 | Model B was active as a whole. Its certificate-facing half needs an Issuer that accepts third-party evidence, a registrant that pays and a production auditor. None has been asked. The model had a value side and no cost side. |
| What has changed | Model B is split. B1 is measurement evidence a site owner hands to whoever checks the owner's own reporting: BUILD NOW. B2 is evidence for an issuer or registrant: a hypothesis with no code, behind EG-2 and then EG-8. Model B is re-rated on doc 04's own scale: on regulatory complexity and on independence it scores 2, not 3, because it depends on several outside decisions and on rules nobody has read. ADR-001 gains two stop conditions. First, a payer-only stop for B2: if the conversations of EG-2 identify no payer against thresholds the founders sign before the first conversation (study FD-04), B2 stops whatever the Issuer answers. Second, if no party names a need that existing records do not meet and no payer is found for B1 either, the market path stops and the tooling stays as open software. The word "uneconomic" in doc 04 §3 is replaced by what is known: a few US dollars of attribute value per small site per year on one unverified price, with the cost side unknown. A break-even is to be computed when the quotations of EG-5 arrive. |
| Why the new design is stronger | The build no longer depends on a role nobody has offered. Every remaining element can be tested with one site and a few outside persons. |
| What complexity has been removed | Layers 6, 7, 8 and 13 and their interfaces leave the build. |
| What risk remains unresolved | B1 may have no payer either. QWATT may remain tooling without a market. The thresholds are the founders' own, and nobody outside checks that they were set honestly; lodging their hash with the trust-root holder, once one exists, fixes only their date. |
| What evidence is required before proceeding | EG-2, with the signed thresholds dated before the first conversation. |

### CH-02 · QWATT holds no claim instrument: a declaration replaces eligibility, tracking and the registry port

Findings: AF-01, AF-04, AF-35, AF-36, AF-38, AF-39, AF-40, AF-74, AF-84. Version 1 affected: doc 08 Parts A to C; doc 12 §3 to §8; doc 07 §8 (matching case MT-12); doc 05a §4 and §5 (tables and endpoints of the eligibility, ctr and registry modules); ADR-016 (amended), ADR-017 and ADR-018 (withdrawn).

| Field | Record |
|---|---|
| What was wrong in Version 1 | QWATT's database could record that an attribute was "assigned" to a buyer and count it as matched. Values such as `ELIGIBLE` and the name "attribute owner" stated a legal position the research left unsettled. A mirror of registry state was fed by manual upload. The fail-closed rule was either met by a self-declaration or blocked every certificate-facing site. |
| What has changed | All of it is withdrawn or deferred. One record remains, the `declaration`. For each lot period the declarant, who is the site owner and is never called attribute owner, will sign one of three statements: no claim on this generation has been or will be made by the declarant in any scheme; a claim is or will be made in the scheme named in a free-text reference; or not stated. QWATT will record the declaration and repeat it in the confidential package. It will compute no eligibility. No QWATT hold will stand between the owner and a scheme deadline: the owner must be able to export the site's data and leave at any time. |
| Why the new design is stronger | QWATT cannot create a second claim, because it holds no object that expresses one. A declaration is described as a declaration. |
| What complexity has been removed | Three modules, the thirteen-state tracking record, the eleven-operation registry port with three adapter types, the position-claim relation, cross-registry reconciliation and its verdict words. |
| What risk remains unresolved | A declarant can state something false, and QWATT cannot detect a claim made elsewhere. Nothing in Version 2 addresses double counting outside QWATT. |
| What evidence is required before proceeding | EG-2 for the Issuer's reading of its declaration. EG-8 before any deferred element returns. |

### CH-03 · Private by default

Findings: AF-02, AF-35, AF-67. Version 1 affected: doc 09 §6 and §9; doc 05 §7; ADR-020 and ADR-023 (amended).

| Field | Record |
|---|---|
| What was wrong in Version 1 | Evidence statements denominated in energy and a per-site feed were public by default, before anyone knew whether such a public record conflicts with the declaration a scheme asks of its registrant. A one-site pilot is identifiable. Salts sat under the same lock as the data they protect. |
| What has changed | The default is reversed. The confidential package will go to the owner and to the parties the owner names. The public variant will carry the format version, checkpoint hashes, anchor references, salted commitments, the rules and the verifier. It will carry no energy value, site identifier, location or owner. The public feed will be the daily checkpoint file and nothing else. Salts will be kept with the owner's copy and in a store separate from the raw evidence. A public statement denominated in energy will need the answers of EG-2 and EG-3 and the owner's written consent. |
| Why the new design is stronger | Nothing public can be read as a second instrument or can identify a household. The compatibility question no longer blocks the pilot. |
| What complexity has been removed | Public statement pages for sites, the heads list with site identifiers, entry bodies in the feed, consent-dependent publication variants. |
| What risk remains unresolved | Public checkability shrinks: an outsider can check that a hash was anchored, not what it covers, unless given the confidential package. The existence and cadence of checkpoints still show that a site reports. |
| What evidence is required before proceeding | EG-2 and EG-3 before any public statement. None for private delivery beyond EG-3. |

### CH-04 · Legacy units and the contract are retired, not delisted

Findings: AF-05, AF-84. Version 1 affected: doc 09 §4.2 (which recommended keeping the contract as a frozen experiment); doc 02 §8; ADR-011 and ADR-024 (amended).

| Field | Record |
|---|---|
| What was wrong in Version 1 | The contract was to stay live and the August assets were to be removed from listings. Two issuer accounts each have 42,700,000 units outstanding under a memo that equates one unit with one megawatt-hour; both are single-key and unlocked, and one holding sits under a lost key (doc 02 §8). The contract's `retire` entry point creates and destroys energy-denominated units (`soroban:contracts/qwatt-issuance/src/lib.rs:388`, `:448-449`). |
| What has changed | Decision: retire (section 6.2). Recommended to the founders, who alone can send the testnet transactions: stop the relay when the current run ends; pause the contract with `set_paused` (`soroban:contracts/qwatt-issuance/src/lib.rs:298-302`); archive its events; publish a closing note; keep the reference model and the differential tests as an offline experiment in CI. For the August assets: return held units to their issuer where the holder's key exists; lock both issuer accounts if the issuer keys exist; publish a legacy notice that gives the amounts, the lost key and the fact that the units represent nothing; correct `stellar.toml`; put superseded notices on the August material; extend the wording test to `docs/`, `mining-rig/` and the contract repository. The October rehearsal asset (1,000 units in two accounts, issuer settings not read; doc 02 §8) is treated in the same way. These steps come before any enquiry to an outside party other than counsel (EG-1 (a)). |
| Why the new design is stronger | The only artefacts that look like an energy-denominated unit leave operation. The counted-once rule becomes a database constraint whose scope is stated honestly: within QWATT. |
| What complexity has been removed | Two relay services, the governance and relay accounts and their keys in operations, the event archive duty, the state-lifetime problem, custody class KC-08. |
| What risk remains unresolved | The units under the lost key cannot be removed. Testnet history keeps every transaction until a reset. Whether the issuer keys exist is unknown (TV15-04). The legal relevance of the units in Chile is unanswered. |
| What evidence is required before proceeding | EG-1: the transactions and edits, each confirmed by a Horizon read made by the founder who did not send it and recorded with the transaction hash, so that anyone can repeat the read. Counsel's answer at EG-3. |

### CH-05 · Reading before building or asking

Findings: AF-06, AF-26, AF-31, AF-57, AF-66. Version 1 affected: docs 03 and 03a; doc 04 §7.4; doc 07 §4; doc 09 §5.

| Field | Record |
|---|---|
| What was wrong in Version 1 | Structural rules were derived from search summaries. Of 182 claims put to the study's fact check, 41 were corrected, 35 were confirmed against an opened text, 23 were confirmed on search summaries only and 83 could not be verified (doc 19 §4.1, as corrected). Three RFCs that fix the cryptographic profile were never opened. |
| What has changed | A reading sprint of about fifteen primary documents, on a network that can open the publishers, will precede every outside enquiry and all code beyond the fix-first list of CH-13. The list is in EG-1. Each read will be logged with date, address, file hash and the name of the person who read the text, and doc 19 will be regenerated from the log. A summary written by the AI assistant is not a reading. |
| Why the new design is stronger | Decisions that depend on a text wait for the text. The cost is time only. |
| What complexity has been removed | None built. Specification written on unread rules is deferred with its layers. |
| What risk remains unresolved | Some texts may be paywalled or unavailable. A text may contradict an element Version 2 keeps. |
| What evidence is required before proceeding | EG-1. |

### CH-06 · A legal person, counsel's answers and a data-protection basis before any site data

Findings: AF-07, AF-08, AF-34, AF-37, AF-39, AF-54, AF-55, AF-67. Version 1 affected: doc 11 §10; doc 05a §4.8; doc 13 §6; ADR-004 (amended); ADR-020.

| Field | Record |
|---|---|
| What was wrong in Version 1 | Legal questions were listed as open and the pilot proceeded regardless. Household data could be collected with no identified responsible party. The storage lock could not be undone. The weight of a key-signed declaration was unverified. No clause covered removal of equipment or return of data. |
| What has changed | EG-3 will precede `ENV-C`. It requires a legal person that is named as responsible for site data and signs the site agreement, and one scoped written opinion from Chilean counsel on six questions: whether an evidence record or package could be treated as a regulated instrument or offer; the treatment of the legacy units and of the deployed public wording; QWATT's role and legal basis in processing site data, planning as if the amended data-protection law were in force; the signature form for declarations; retention and erasure against a storage lock; and, if counsel is asked to hold the trust roots, whether counsel may confirm a receipt to a third party without QWATT's consent. Until the opinion exists the site must be non-residential, the storage lock must be at most 90 days (engineering default 30), and nothing about the site will be public. If counsel's answer later admits a home, consent must come from every adult resident, and from a guardian for each minor, in a text counsel has read; the text will say that the timing of public checkpoints shows that a site is reporting. No site data may be copied into an assistant session, and for a residential site no assistant session may run on a host or account that can read raw site data (CH-10). The site agreement must cover export of the owner's data at any time, equipment removal, and return and deletion of data on termination. A one-page assertion template (subject, period, quantity, criteria version, tier) will name the legal person as the party making the assertion. |
| Why the new design is stronger | The first real person's data arrives with a responsible party, a legal basis and an exit. |
| What complexity has been removed | Long-retention lock modes; publication variants that depended on consent classes. |
| What risk remains unresolved | The opinion may be qualified. Its cost is unknown. The reported postponement of the amended law is unread (TV15-05). |
| What evidence is required before proceeding | EG-3. |

### CH-07 · Measurement chain: tiers tightened, display closure added, chain shown obtainable first

Findings: AF-09, AF-10, AF-11, AF-12, AF-13, AF-32, AF-42, AF-43, AF-44, AF-45, AF-46, AF-47, AF-49, AF-65. Version 1 affected: doc 06 §3.9, §3.10 and §5.5; doc 13 §5.2; ADR-015 (amended); ADR-006 (stands).

| Field | Record |
|---|---|
| What was wrong in Version 1 | Tier T4 on basis `bound` could not fail when generation was overstated. The third party for T3 could be chosen and paid by the owner. After commissioning nothing compared recorded totals with the meter's own display. The boundary rule contradicted the read schedule. The clock vouched for itself. Baselines were fitted on the site's own first month with no prior bound. Nobody had shown that the meter, laboratory, installer and site can be obtained. The first reading of a physical meter came after the whole build. |
| What has changed | (1) Tiers T0 to T3 will be used. T4 and `bound` are withdrawn. (2) T3 will need a commissioning record signed by a witness independent of QWATT and of the owner, with a signed statement of who engaged and paid the witness. Because QWATT engages and pays that witness, T3 will also need one inspection by the reviewer without notice to QWATT: display read, seal and serial numbers checked against the commissioning record, conductors traced. The site agreement will oblige the owner to admit the reviewer on a date the reviewer chooses and not to tell QWATT; the report will state what notice was given and to whom. Nobody can waive the inspection. A lot will be T3 only for a period bracketed by two display readings taken by the witness or the reviewer. Until the calibration certificate, the witnessed record, a load test with a qualifying reference (item 9), the inspection and the bracketing readings all exist, lots are stated at T2. In time: a lot takes, on the day of its approval, the tier its evidence supports on that day, and is never edited afterwards. First approved when all five conditions exist, it is T3 from its approval. Approved earlier, for example before the inspection or before the reading that closes its span, it is T2 and reaches T3 only through a superseding lot for the same period with unchanged energy (CH-14), once the five conditions exist. Any span can reach T3, also one that closes after the inspection; the opinion states which readings were taken without notice. The tier will be derived by one written rule from device events, by the `lots` module and again by the verifier, and never typed in. A founder-owned site will be capped at T2; a gateway signature will raise no tier. (3) Display closure: at commissioning, at each visit, at the inspection without notice and at close-out, a person who is not a founder will photograph the meter's forward and reverse display registers and record the time against a reference; the verifier will compare the difference with QWATT's interval energies over the span, in every state, and will state how much of that energy lies in approved lots. (4) One measurement point: the AC output of a PV-only inverter, with its meaning written down (gross of site loads). Hybrid and DC-side sites are excluded. (5) The gateway will read the register the type test covers; a meter that exposes only a floating-point or derived register over the protocol will be refused; the register map and type-test document must be obtained before purchase. (6) Boundary rule: the register will be read every poll period, a required field of the device profile of at most 10 s (engineering default) and never more than one tenth of the slot; unit tests will place reads 2 s before and 2 s after a boundary; a slot boundary will take the last read at or before it within one poll period, with the read time recorded; otherwise the boundary will be a gap. (7) Clock: the limit will be a fraction of the slot, 60 s on a 300 s slot (engineering default), and the gateway's offset will be measured against an independent time source by the witness or reviewer at each visit. A meter without its own clock leaves rule DQ-005 with the gateway's report about itself and nothing else, so between visits two indicators will be recorded and shown without deciding anything: the difference between each segment's read time and the server's receipt time for live segments, and the time of the daily generation midpoint against solar noon. Hourly quantities will not be stated from such a site. (8) The acceptance window for the meter-to-inverter ratio and the ceiling for tolerance `f` will be fixed in the criteria file before commissioning; a fit outside the window will be a finding, not a new baseline, and the fitted values will decide only after the adviser has signed the hash of the parameter file that holds them. (9) Load test, one rule. The test at commissioning will compare a reference instrument with the register the gateway reads and with the display. A reference qualifies if its certificate states an uncertainty of at most one third of the meter's class limit. The limit is the class limit with a qualifying reference, and the class limit plus the reference's stated uncertainty otherwise. A reference with no certificate has no stated uncertainty and so no limit: the comparison is not a load test and is not reported as one. A result outside the limit, with any reference, will stop lot approvals until the reviewer decides in writing (PF-3). A test with a reference that does not qualify cannot support T3 and will never be reported as passed. (10) In the first month of the build one class-declared meter will be read on a bench for at least two weeks, and for four where the fallback window of section 6.2 is used, with register step, width, wrap and reset behaviour, clock drift and link loss recorded, and with the protocol register compared with the display over at least 1,000 register steps. No secure element and no two-slot update will be required. (11) An inverter-off test at each visit, and one site energy balance by the reviewer: generation minus injection plus import, set against twelve months of the owner's bills from before and during the pilot. Bills based on actual readings, with reading dates, and the owner's consent to give them to the reviewer are a Must for site selection. The reviewer will read the display of the distributor's meter at the inspection and at close-out; where a third party may not read it (TV15-20), the opinion will say that the balance rests on the owner's bills alone. Until the four procurement documents of EG-5 (a) exist, the expected tier of the pilot is stated as T2. |
| Why the new design is stronger | The pilot gains a reference the gateway does not control. The top tier in use cannot be reached by construction or by the founders alone. |
| What complexity has been removed | Tier T4, reconciliation checks RC-2 to RC-5, the DC meter, the hybrid data model, the distributor-data interface, the secure element and the two-slot update. |
| What risk remains unresolved | A meter that is mis-wired or tampered with shows the same wrong value on its display. A display reading can be staged by an owner and a founder acting together, at the inspection only if the owner warns the founder. Accuracy rests on the meter's documents. A class-declared meter with a documented register map may not be obtainable in Chile at a cost the founders accept. |
| What evidence is required before proceeding | EG-4 for the bench read. EG-5 (a) for the four procurement documents, before any pilot hardware is bought. EG-6 for the result and the inspection report. |

### CH-08 · The pilot's pass is decided outside QWATT

Findings: AF-14, AF-15, AF-17, AF-44, AF-49, AF-52, AF-54. Version 1 affected: doc 13 §5.10, §5.11, §6 and §7; doc 11 §6.

| Field | Record |
|---|---|
| What was wrong in Version 1 | Every physical failure route in the pass rule had an exit the founders held. One reviewer chosen and paid by the founders set criteria, wrote tests, witnessed, judged and could arbitrate. A founder-owned site stayed permitted. |
| What has changed | The site must be owned by neither founder nor by a relative or household member of one (site criterion S-9 of doc 13 §5.1, raised from Should to Must). A founder's home may host a field trial only: capped at T2, labelled "self-reported by the operator", with no declaration of claim status, and not counted as `ENV-C`. Two outside parties will share the review. The criteria adviser will review the acceptance criteria and sign the hash of the criteria file before commissioning. The reviewer will witness close-out, recompute and write the opinion. Neither will do the other's task. Before choosing either, the founders must ask at least two bodies they do not control, such as a university department or a professional association, to nominate a candidate, and must publish the requests and the replies; the funding programme is not asked, because it is itself a conflict (AF-56). The engagement terms will state the competence each function needs and how it was checked. The installer and the witness will address the commissioning record to the reviewer, and the reviewer will photograph the seal numbers. The adviser will send the criteria hash to the trust-root holder, a different party, before commissioning, and it will enter the log. Without the report of the reviewer's inspection without notice (CH-07, item 2) the opinion cannot find a pass. The opinion will decide pass or fail, will state the closure spans, visits and billing periods it rests on, and will state an uncertainty for the reported quantity or say that none can be stated. A load-test result outside the limit, with any reference, will fail the pilot unless the opinion finds otherwise (CH-07, item 9). Stop rules ST-3 to ST-6 will be lifted only with the reviewer's written consent. Terms of engagement, fee basis, who proposed each party and each party's declaration of relationships will be published with the opinion. |
| Why the new design is stronger | The founders cannot move the pass mark after seeing data and cannot waive a physical failure. |
| What complexity has been removed | Eighteen acceptance criteria become seven (section 7). Ten demonstrations become one hypothesis and the software checks of `ENV-A` and `ENV-B`. |
| What risk remains unresolved | Unless a body nominates, the founders choose both parties, and in every case they pay them. The pool of candidates is small. A reviewer without accreditation gives an opinion, not assurance. With one site, one meter and one season, no number generalises. Version 2 has no outside stage for a dispute about an act both founders signed: a challenge they do not uphold is recorded with their reason and shown in the package, and nothing more. |
| What evidence is required before proceeding | EG-5 for the engagements and the criteria hash. EG-6 for the opinion. |

### CH-09 · Verification means recomputation by someone else

Findings: AF-18, AF-24, AF-50, AF-51, AF-52, AF-76. Version 1 affected: doc 09 §9; doc 11 §6 (SOD-03, SOD-09); doc 13 §3 and §4; ADR-023 (amended).

| Field | Record |
|---|---|
| What was wrong in Version 1 | "Independent verification" was shown by running QWATT's verifier. Authorization level, review status and environment were called computed although they derive from attributes the founders enter. An auditor's signature raised a lot's level, and a review label attached to objects a sample never touched. The `ENV-A` and `ENV-B` gates could be met by iteration and were self-assessed. Reproducibility was claimed more widely than it could be delivered. |
| What has changed | (1) Running QWATT's verifier will be called "reproduction with QWATT's verifier". "Outside recomputation" means that a person outside QWATT recomputes lot totals from the raw evidence and the published format with code or a spreadsheet QWATT did not write. Only that will support the words "recomputed by an outside party". The person must not be a founder, a holder of any QWATT key, or a relative or household member of a founder, must not be paid by result, and must publish a declaration of relationships and a statement of what help QWATT gave. (2) Authorization level will end at `multi-party`. A review will be a separate opinion object with its scope, the hashes of the objects examined, method, findings and signature. It will raise no label on any lot. The label `verified by accredited body` is withdrawn. (3) Attributes the founders enter about keys and parties will be labelled "operator-attested". A document signed by an outside party will count as outside evidence, labelled "cross-attested", only if that party itself delivered the document or its hash to the trust-root holder or to the reviewer by a channel QWATT does not control. Otherwise its label will be "operator-recorded". The offline verifier can show that a document's hash was in the log under an anchored checkpoint, not that the named party exists or signed. It will report "cross-attested" only where the user supplies the holder's or the reviewer's own confirmation of that hash. The sealed vector set will include a package that names an invented party. (4) The gate run of `ENV-A` and `ENV-B` will use a sealed vector set written from the format specification by an outside party, engaged with a declaration of relationships before writing, and opened once. Expected results will be committed by hash before the run, every miss will be published, and the run report will count, per rule, the expected results changed after the first run. The vector author will also read the report of what the rules do not detect. Until the sealed set exists, results must be stated as "tested against in-house vectors only", and a detection result on in-house vectors must be called self-consistency, not detection capability. (5) Reproducibility will be stated for one thing: the same raw evidence and the same rule and parameter versions give the same lot totals and hashes. |
| Why the new design is stronger | The word "verification" refers to an act by someone other than QWATT, and labels say who attested what. |
| What complexity has been removed | Computation of review status, accreditation records, the auditor key class, review labels on lots. |
| What risk remains unresolved | No outside party may be willing to write vectors or recompute. Statements then stay at "reproduction with QWATT's verifier" and EG-4 is not passed: without an outside author the gate would be self-assessed (AF-50). |
| What evidence is required before proceeding | EG-4, EG-6, EG-7. |

### CH-10 · The AI assistant, authorship and review of code

Findings: AF-16, AF-19, AF-25, AF-56, AF-83. Version 1 affected: doc 11 §1, §6 (SOD-07, SOD-08) and §8.

| Field | Record |
|---|---|
| What was wrong in Version 1 | Both founders author and operate through one AI assistant: 372 of 377 non-merge commits in QWATT and 52 of 64 in qwatt-soroban carry its authorship (doc 14, AF-16). It operates the verifier host for one founder (`QWATT:WRITEUP.md:57`) beside a plain-text key file. One founder's approvals are lines it wrote. `main` is unprotected. Controls aimed at reading key files, not at causing a signature. |
| What has changed | A one-page assistant policy, signed by both founders, will state that the assistant holds no key and no role, may write code and documents, and may not approve, write a person's approval, or operate a host while a signing key is unlocked there. At EG-1 (b), before the personal hardware keys exist, both founders will sign it by hand and commit a scan with its hash; each will sign it again with the personal key once enrolled. The anchoring services hold an unlocked key whenever they run. The policy therefore means that the assistant has no shell, service-control or deployment right on host 1 or host 2 at any time: each founder administers one host by hand and deploys there from a signed tag. This holds in both anchoring branches: the second host's agreement authorises a checkpoint also where the ledger anchor is dropped (CH-11, item 7). This is a real cost in the founders' time, and it is the control the audit asks for (AF-25). The barrier will be technical: personal approval keys will be hardware security keys that need a touch for each signature, and the command-line tool will show the digest and the decoded fields first. Each approval class will have a check the approver makes without the assistant and without the proposer's files (table in section 8). `main` must be protected in both repositories, each change approved by the founder who did not request it, and CI must be `npm test` on a clean clone. Every package manifest and study document will disclose AI-assisted authorship. The conflict register will gain a row for funders and awards. |
| Why the new design is stronger | A signature needs a person's physical act, and what the assistant may do is written and signed. |
| What complexity has been removed | None. Two hardware keys are added. |
| What risk remains unresolved | A person can touch without reading. One authoring process still writes the code and its tests, and review by the other founder is review by a co-user of the same tool. |
| What evidence is required before proceeding | EG-1 (b), before the fix-first work and the core build: the policy, protected `main`, the answer to TV15-17, which is owed now, and an attempt, from the assistant's real account and before an outside person who signs the record, to obtain by any means a signature on a chosen digest or transaction from the two anchoring services and an approval on `main`. EG-5: the same attempt against the hardware-key path. EG-7 for outside review of code. |

### CH-11 · Anchoring reduced to one daily checkpoint with an outside copy

Findings: AF-21, AF-22, AF-23, AF-62, AF-64, AF-69, AF-80. Version 1 affected: doc 09 §4, §5 and §9.5; doc 05a §12; ADR-009 and ADR-010 (amended).

| Field | Record |
|---|---|
| What was wrong in Version 1 | An hourly, two-host anchoring target, although the two-hour rule was broken on 27 Dec 2026 by an outage of 3 h 42 min 45 s. A second anchor that was required in one document, optional in three and specified in none, while a testnet reset removes all data [R7:D2]. Trust roots held only by QWATT. Voiding, stand-in anchors, back-dated compromise and succession, each of which rewrites history on two founders' signatures. A single-history proof resting on a sequence-number rule nobody read. A restore design with two systems of record. |
| What has changed | (1) There will be one checkpoint per UTC day: a Merkle root over the day's log entries and the previous checkpoint hash. A missed day will be an exception record. A checkpoint will never be voided or replaced. (2) A second anchor is mandatory: each checkpoint hash will be time-stamped by a mechanism that does not depend on Stellar testnet. The default is OpenTimestamps [R7:T1]; the fallback is an RFC 3161 time-stamp [R7:T7] (snippet-level, TO VERIFY). Section 6.2 gives the proof format, the verifier's checks and what must be trusted. (3) The ledger anchor is conditional: `ENV-A` and `ENV-B` will use the existing testnet anchor, reduced to one transaction a day, and `ENV-C` only if the second anchor fails the criterion of section 6.2 at EG-4. (4) Where it is used, each anchor record will store the network passphrase, ledger sequence, ledger hash and close time, so that a reset is detectable, and one validity rule will apply: the transaction's source must be the anchoring account, it must have exactly one operation, the operation must have no source of its own, the transaction must have succeeded, and the ledger must lie inside the validity range of the account record. Any other transaction from the anchoring account, any operation in another account's transaction that names it as source, and any sequence bump inside that range, other than a recorded succession, will give the verdict `FAILED`. The offline check will be described as showing that the set of checkpoint anchors is complete, and nothing wider. The rule will be tried with those cases on throwaway accounts (TV15-09). (5) An outside trust-root holder, who is neither the criteria adviser nor the reviewer, will receive by channels QWATT does not control: once, in a notice signed by both personal keys, the public keys, the account identifier, the format hash and each host's sender address; the criteria hash from the adviser; each day's checkpoint hash on the day it is produced, from each host separately (item 7); and from each outside party the hash of every document that party signs (CH-09). The holder will return signed receipts weekly, listing what arrived, from which sender and when; nothing acknowledges a single day. A day is delivered if the receipt lists the same hash from both hosts, arrived on the UTC day after the checkpoint's day. Otherwise it is a missed anchor (section 5.4) and the hash is sent again; the miss is seen up to a week late, because the alerts of CH-17 see only a failed send. Each founder will check the receipt against their own host and record it under the personal key; both signatures return to the holder, who thereby knows that the hashes are QWATT's and that both hosts agreed. The holder's terms will let it confirm a receipt to a third party without QWATT's consent. The checkpoint feed will be mirrored on host 2, which the owner of the source-control organisation does not administer. Every verifier report will state which trust roots the user supplied and where they came from. Until an author outside QWATT has written a minimal check of the log chain, the checkpoint root and one anchor (EG-7), a pilot package goes to the owner, the reviewer and the adviser only, and every report says that only QWATT's code checked the chain. (6) Five typed exception records: missed anchor, spool gap, key exposure with its claimed time, restore, account succession. Section 5.4 gives what each records and what the verifier prints. A package that contains one will receive at best the verdict `CONSISTENT_WITH_EXCEPTIONS`. (7) The second service's checks will be described as structural: format, chain and hash recomputation. It will keep its own copy of the entries it checked. Its agreement authorises a checkpoint in both branches: no hash leaves QWATT until the second service has recomputed it from that copy and returned the same hash. Host 1 then sends it to the second anchor, the feed and the holder, and host 2 sends its own to the holder. The co-signed transaction, where kept, also records the agreement; where it is dropped no key signs a daily message, and the founders' signatures on the weekly receipt take its place (item 5). (8) Restore: the database will be the system of record and the raw store will be evidence. After a loss the database will be restored from backup, missing segments ingested again from the raw store or the gateway spool, and the result signed under a restore record. |
| Why the new design is stronger | Two of the four rewrite mechanisms, voiding and stand-in anchors, no longer exist. The two that remain are typed exceptions that lower the verdict and reach the holder. The time bound does not depend on testnet. A party outside QWATT holds what is needed to detect a rewrite. |
| What complexity has been removed | 23 of 24 daily anchors, voiding, stand-in anchors, the registry log with signer-set history, the hourly availability duty, the second ledger reader operated by another party. If the criterion of section 6.2 is met: also the anchoring account, its two keys, co-signing, the validity rule, succession and the reset drill. |
| What risk remains unresolved | Entries can be rewritten until their day's checkpoint hash has reached the holder: one day plus the hours to the stated anchoring hour (engineering default 6), about 30 hours, or up to a week for a miss seen only in the receipt. That is the holder's copy; the second anchor bounds a hash from the time its proof attests, up to 48 hours after the day's end (section 6.2). Inside the interval one founder risks only the other host's copy, and both together nothing. If the ledger anchor is dropped, the check that no second checkpoint chain exists rests on the holder's receipts and not on a public account history, and no key signs the hosts' agreement. Where it is kept, the founders control the account and one organisation runs the testnet [R7:D2]. |
| What evidence is required before proceeding | EG-1 (b) for the signed criterion. EG-4 for the spike and, where the ledger anchor is kept, the trial of the validity rule and a reset drill. EG-5 for the holder and the first receipt. |

### CH-12 · Five keys, each described as what it is

Findings: AF-25, AF-34, AF-53, AF-55, AF-63, AF-65. Version 1 affected: doc 09 §7; doc 11 §6 (SOD-06) and §7 (KC-01 to KC-12, KR-1 to KR-5); ADR-021 (amended).

| Field | Record |
|---|---|
| What was wrong in Version 1 | Twelve custody classes. A key service or hardware module and a secure element were required although nobody had verified that a provider or device offers them. The third key was presented as the outside element; section 8 gives its accurate description. Rotation needed a signer-set history that does not exist. Compromise time was self-declared. |
| What has changed | There will be five keys on QWATT's side, or three if the ledger anchor is dropped at EG-4 (section 6.2). The gateway device key will be an encrypted file on the device and will be described as such: it shows which device image sent a segment, not that a meter produced the values; the image hash will be recorded at commissioning and at each visit, and each segment header will carry the hash the device reports, compared with the list of released images and shown as a self-report. The gateway key will be rotated at each visit, after the spool has been drained. Two personal approval keys will be touch-required hardware security keys. Two anchoring service keys will be encrypted files, one per host and founder. There will be no operator service key: persons will sign lots, packages and key events, and the agreement of the two hosts will authorise a checkpoint (CH-11, item 7). The third key has no function in Version 2 anchoring. `ENV-C` will use a new account that has never held an exposed key: two signers of weight 1, all thresholds 2, master weight 0. Documents must say plainly that the founders control it. The anchoring service keys will not be rotated on a schedule during the pilot. Loss or exposure of one will be handled by account succession, a typed exception (CH-11, item 6): a new account, a record signed by both personal keys, notice to the holder before the new account's first anchor, the new identifier in the checkpoint feed, and a closed validity range for the old account. The verifier will accept the new account only as a trust root the user supplies. Evidence of time will come from the holder's receipts. For the first existing account, the compromise time of the key exposed on 7 Dec 2026 is to be fixed as the earliest time the key holder cannot exclude and published with the legacy notice; anchors of that account after that time are to be described as made while one signer key was exposed (TV15-18). The succession drill will include a case in which the compromise time is unknown. A continuity note signed by both founders will say who may act alone, after what period, for acts that only reduce exposure; a second owner of the source-control organisation and offline recovery codes are to be set up at once. |
| Why the new design is stronger | No key is credited with more than it gives. The outside element is the holder, who checks something, not a signer who signs on the founders' instruction. |
| What complexity has been removed | Custody classes KC-02, KC-04, KC-05 and KC-07 to KC-10, rules KR-3 and KR-4, stand-in signing, the secure element and the key service. Classes KC-01, KC-03 and KC-06 hold the keys. KC-11 (source-control, hosting and domain accounts) stays as an account control, and KC-12 (legacy issuer keys) stays until the retirement steps of CH-04 are done. |
| What risk remains unresolved | A lost personal key stops approvals until a new key is enrolled and notified. An anchoring service key lives as long as the pilot. Both founders together can still sign anything. The existing testnet accounts keep their third key, and the first still lists the key exposed on 7 Dec 2026. |
| What evidence is required before proceeding | EG-5: the restore and replacement drills, the continuity note and, where the ledger anchor is kept, the succession drill. |

### CH-13 · Build by extending the existing pipeline: five modules, one schema, no web application

Findings: AF-29, AF-32, AF-66, AF-81, AF-82, AF-90. Version 1 affected: doc 05 §5, §6 and §12; doc 05a §2, §4, §5, §7, §8 and §11; ADR-002 (withdrawn); ADR-003 and ADR-013 (amended).

| Field | Record |
|---|---|
| What was wrong in Version 1 | The options analysis compared the unchanged pipeline with a sixteen-module server on a new system of record and chose the server. The schema was sized for 100 sites and applied to one. Nothing estimated the effort; the auditors' own unverified estimate is 150 to 300 person-weeks. A sign-in stack and role interfaces had no phase although pilot approval is a command-line signature. |
| What has changed | The incremental option is adopted. The existing services and feed will stay. Six defects will be fixed first in the existing code, after the controls of EG-1 (b), the fourth excepted (section 10): the host-clock value inside a hashed record (`QWATT:ingest/lib/normalize.js:218`); the clamping of negative differences (`QWATT:ingest/lib/normalize.js:199`); the restart rule that leaves gaps unfilled (`QWATT:live/run.js:43-45`), replaced by back-fill from the meter's register through the spool; `npm test` on a clean clone made equal to CI; the outside check that exits 0 when unconfigured (`QWATT:ops/outside-check.js:25-26`); the second service moved to an always-on host. Then five modules will be added (section 5.2), one PostgreSQL schema of 19 tables with no partitioning and no row-level security, three database roles (migrations, application, ingestion), append-only triggers on readings, raw objects and log entries, one canonical form and one Merkle rule, and an operator command-line tool. The cryptographic profile will be fixed before any object of the new format is hashed: one signature acceptance rule with vectors on which libraries differ, a restricted character repertoire in hashed strings, a separate prefix for raw content identifiers, and verification of the existing batch format frozen as a separate archived tool. Doc 16 §5 marks every item core or deferred, and its §6 lists what is deleted. The auditors' range of 30 to 60 person-weeks is taken as the planning range. It is unverified. It assumes two founders, AI-assisted authoring, one site, no web application and an external track running in parallel. It covers software only: reading, enquiries, procurement, engagements and counsel are not in it and have no estimate. Doc 16 §5 gives a size range per core item, made by the same process and equally unverified. The breakdown should be challenged by an engineer with no stake in QWATT if one can be found; otherwise it keeps that label. The founders must sign a ceiling before the core build (EG-1 (b)); passing it will be a stop-and-review, not a reason to continue. |
| Why the new design is stronger | Each step runs against existing tests, and nothing is discarded before its replacement works. For one site, the sixteen-module server gave an outside party nothing more to verify than this build does: the raw evidence, the recomputation of lots and the anchors are the same. |
| What complexity has been removed | Eleven modules, 60 of the 79 tabulated tables, the HTTP application interface, the identity provider and 34 screens. |
| What risk remains unresolved | The effort range is unverified. The existing code carries debt, including several canonicalisers to merge into one. |
| What evidence is required before proceeding | The founders' ceiling. EG-4. |

### CH-14 · Lots by period

Findings: AF-79. Version 1 affected: doc 06 §5; doc 08 Part C; ADR-007 (withdrawn); ADR-005 (amended).

| Field | Record |
|---|---|
| What was wrong in Version 1 | Lots were ranges on an approved generation counter with carried, reserved and void positions. The mechanism sat on the pilot's critical path and was sized for partial allocation to certificates, which the pilot does not exercise. |
| What has changed | A lot will be a measurement point, a period of whole UTC slots, an energy in integer mWh, a tier, the rule and parameter versions and the list of interval versions. Its key will be the measurement point and a lot sequence number. One exclusion constraint will forbid two live lots of one measurement point from sharing a slot. A correction will be a superseding lot for the same period, and the original will stay. A superseding lot always appears in the package with its reason; one that changes only the tier is counted as a tier change, not as a correction of energy. There will be no positions, no dispositions and no carried remainder. |
| Why the new design is stronger | "Counted once within QWATT" is one constraint that can be tested and explained in a sentence. |
| What complexity has been removed | The counter, the position-claim relation, eleven of twelve exclusion constraints, per-counter serialisation. |
| What risk remains unresolved | A scheme may later need allocation below a period. That would be a redesign at EG-8. |
| What evidence is required before proceeding | EG-4: overlap and correction cases in the sealed vector set. |

### CH-15 · Fourteen rules; unfitted thresholds record and do not decide

Findings: AF-13, AF-48, AF-58, AF-85. Version 1 affected: doc 06a §4 to §7; ADR-014 (stands).

| Field | Record |
|---|---|
| What was wrong in Version 1 | Thirty-two rules and five detectors were active from the first day. Several cannot be evaluated on one PV meter. No threshold had been fitted to a meter; in the one run on a real instrument an untuned threshold refused 1,992 of 8,640 intervals (`QWATT:datasets/README.md:33-45`). |
| What has changed | Fourteen rules will be active (section 5.4). A rule whose threshold is structural or physical will decide from the first day. Three rules whose thresholds are fitted or rest on an unchecked function (DQ-005 warning band, DQ-010, DQ-015) will record only for the first 30 days of `ENV-C`: their decisions will be stored and shown and will hold nothing. Every numeric parameter will sit in one parameter file with a status of `sourced`, `engineering default` or `placeholder`; a placeholder may not decide. Each lot will name the hash of the file. |
| Why the new design is stronger | Nothing is quarantined on a guess, and each decision can be explained from a stated parameter. |
| What complexity has been removed | Eighteen rules and five detectors leave the active set, with the irradiance feed. |
| What risk remains unresolved | During the 30 days a real fault under those three rules holds nothing. Fault classes of deferred rules, among them a stuck register and an unreviewed firmware change, are not detected automatically. |
| What evidence is required before proceeding | EG-4 with bench data. EG-6. |

### CH-16 · No emission calculation before its gate

Findings: AF-26, AF-27, AF-28, AF-30, AF-70 to AF-77, AF-89. Version 1 affected: doc 07 §3, §5, §6, §8 and §9; doc 13 §2 (demonstration PD-09); ADR-019 (amended).

| Field | Record |
|---|---|
| What was wrong in Version 1 | Eight methods, a factor registry and a matching engine were specified on a normative basis nobody had read. Two outputs looked market-based without any instrument. `INTERNAL_ANALYTICS` was undefined and admitted everything. QWATT would choose the factors, compute its own, set the method and review itself. |
| What has changed | No emission calculation is built: none in the verifier, the command-line tool, the pilot or any package. Method QW-CM-LB keeps the definition of doc 07 §3.1, consumption on the `GRID_IMPORT` basis multiplied by a grid-average factor, and waits behind EG-8 with the other methods. The pilot site as designed has no grid-import input. No figure in Version 2 multiplies generation by a grid emission factor. The use `INTERNAL_ANALYTICS` has no object before EG-8. Until then the only carbon artefact will be a file of conformance vectors for that definition: hypothetical grid-import quantities and a factor labelled hypothetical, with expected results as exact integers and a unit label that names the gases. The file will name who wrote the expected results and will be marked "written before the source was read". No pilot code reads it, it is no part of EG-4, and it yields no figure for any site. |
| Why the new design is stronger | QWATT computes and shows no emission figure, so none can be taken for avoided emissions. The method keeps the meaning its source gives it. |
| What complexity has been removed | The methods, the factor registry, the matching module, consumption record sets, and the function in the verifier with its fixture factor file. |
| What risk remains unresolved | The carbon layer has nothing running before EG-8. A founder can still multiply two numbers by hand; section 9.1 forbids stating the result. |
| What evidence is required before proceeding | EG-8, which names the texts (TV15-16), the grid-import input and the practitioner's review. |

### CH-17 · Operations and testing sized for two people

Findings: AF-33, AF-41, AF-68, AF-83. Version 1 affected: doc 05a §10 to §14; doc 10 §8; doc 13 §6.

| Field | Record |
|---|---|
| What was wrong in Version 1 | Twenty-two deployment nodes, seventeen signal families, nine drill types and fifteen test layers for two people without on-call cover, when a far smaller system broke its own two-hour rule. The security test plan was self-administered and three of its tests passed by construction. Three checks on existing work were not run. |
| What has changed | The proposed operation: two always-on hosts at different providers, one administered by each founder; a managed PostgreSQL; one object store with a second copy. `ENV-A` and `ENV-B` will run locally and in CI, with one checkpoint a day and approvals once a week. At most six alerts, each with a named owner: gateway silent, ingestion failing, checkpoint not anchored by a stated hour, second anchor missing, backup failed, capacity. The service level will be stated as it is: next working day, with the gateway spool holding at least 30 days of reads so that the wait loses nothing. Four drills before EG-5: restore with re-ingestion; gateway outage with back-fill from the spool; loss of a key, run in both branches for a personal key and its replacement (section 5.4), with its succession part and the case of unknown compromise time only where the ledger anchor is kept; and, only where it is kept, testnet reset with re-anchoring. Tests will be `npm test` on a clean clone, the conformance vectors, a model test of lot arithmetic, one violation test per database constraint, one test package per typed exception, the sealed outside set, and security tests on the three kept interfaces (ingestion endpoint, spool signature, command-line signing). Tests that pass by construction will be removed. Of the four checks of AF-41, three concern the existing system. The study's editor ran two of them on 2026-12-30 and the third, the live site against the basis commit, on 2026-12-31 (section 9.3). For EG-1 (a) the founders repeat that comparison after the corrections of section 9.2 are deployed. The fourth is counsel's reading of the legacy assets (EG-3); it is not done. |
| Why the new design is stronger | The load is one that two people have some record of carrying, and no continuity claim rests on it. |
| What complexity has been removed | Hourly duty, five of 22 deployment nodes on a like count (section 5.7), five of nine drill types, eleven signal families, the mutation threshold and the 100-site load test. |
| What risk remains unresolved | There is no on-call cover. An outage over a weekend delays a checkpoint and produces an exception record. The 14-day run is not evidence of continuity. |
| What evidence is required before proceeding | EG-4 and EG-5. |

### CH-18 · Evidence gates replace the Version 1 pilot gates and schedule

Findings: AF-29, AF-30, AF-31. Version 1 affected: doc 13 §8 (gates PG-A, PG-B, PG-R, PG-C1 to PG-C3; weeks W0 to W39); doc 04 §8; ADR-022 (amended).

| Field | Record |
|---|---|
| What was wrong in Version 1 | The first gate required the matching engine, tracking records and the full rule set. The schedule printed week numbers for software with no date. Engineering did not wait for the cheap tests that decide whether half the layers are needed. |
| What has changed | Nine gates, EG-1 to EG-9 (section 10). Reading and questions come before any build beyond the fix-first list. Lettered sub-conditions of EG-1 and EG-5 fix the order: corrections of the public record before any outside enquiry, controls before the fix-first work and the build, procurement documents before any purchase. No week numbers are given; durations are relative and carry their assumptions. |
| Why the new design is stronger | Each gate names evidence, who provides it and what stops the work. |
| What complexity has been removed | Six gates with fourteen readiness items and a 39-week schedule. |
| What risk remains unresolved | Several gates depend on answers from outside parties that may not come or may be non-committal. |
| What evidence is required before proceeding | The gates themselves. |

### CH-19 · Claims and public surfaces

Findings: AF-07, AF-78, AF-84, AF-86. Version 1 affected: doc 13 §9; doc 02 §9; doc 07 §10; ADR-024 (amended).

| Field | Record |
|---|---|
| What was wrong in Version 1 | Deployed sentences state properties in the present tense without scope: "Every watt-hour, counted once", "Two independent signatures", "No energy counted twice" (`QWATT:index.html:82`, `:130`, `:132`), and a sentence on who energy belongs to (`QWATT:constancia.html:64`). The public pilot page sets a lower bar than the pilot plan. The wording test misses key terms and does not cover `docs/`, `mining-rig/` or the contract repository. |
| What has changed | Section 9.1 fixes what may be said at each stage. Section 9.2 lists the corrections recommended, each with its path. The wording test is to be extended in scope and terms. The public pilot plan is to be replaced by a pointer to the reduced pilot of section 7. |
| Why the new design is stronger | Each public sentence has a stage at which it becomes permissible and evidence that must exist first. |
| What complexity has been removed | None. |
| What risk remains unresolved | The edits are the founders' to make. The study compared the files of the live site with the basis commit on 2026-12-31 (doc 02 §9); it did not read the hosting record and rendered no page. |
| What evidence is required before proceeding | EG-1: the edits made and the deployed commit recorded. Any reader can compare the public pages with section 9.2, so this does not rest on the founders' statement. |

### CH-20 · A document set two people can keep true

Findings: AF-19, AF-20, AF-57, AF-58, AF-59, AF-60, AF-61, AF-87, AF-88. Version 1 affected: all Version 1 documents; doc 19.

| Field | Record |
|---|---|
| What was wrong in Version 1 | 313,593 words in 16 files (doc 14, AF-61). Decisions were cited 241 times and recorded nowhere. Seven contradictions were noted and left open. Two documents defined the evidence classes differently, and only one disclosed the authoring process. |
| What has changed | Version 1 documents are treated as frozen reference, and each design document among them carries one "Version 2 disposition" line in its header (section 5.6). One maintained specification of at most 30,000 words is proposed, with its rule, state and entity tables generated from the machine-readable definitions the code uses. Docs 16, 17 and 18 exist as drafts, brought into line with the amendments of section 13 by their reviewers after the third reading. Decision records are proposals until both founders sign them. The contradictions are settled in section 5.8. Corrections already made in the study folder are recorded in section 9.3. Two acts by persons are required, because disclosure alone does not supply a reader: the founders' signed statement of what they have read and approve (EG-1), and, before any assurance step, an outside person's review and an outside check of citations (EG-7). No document of the study may be sent to an outside party without the statement of authorship in section 1 of this document and section 0 of doc 14. |
| Why the new design is stronger | One short text is normative, and its tables cannot drift from the code. |
| What complexity has been removed | Fifteen documents (docs 02 to 13) leave maintenance; the eleven design documents among them receive a disposition line. |
| What risk remains unresolved | Frozen documents will still be read as current. The specification is not written. Until it replaces docs 15 and 16, the maintained set is larger than the 25,000 to 30,000 words the audit recommends: this document alone is longer than that. |
| What evidence is required before proceeding | The editor's checks on the set. The founders' signatures on doc 18. |

## 5. Revised architecture

Everything in this section is proposed unless a row or label says it exists.

### 5.1 System context

```mermaid
flowchart LR
  subgraph SITE["Site owned by neither founder, not identified"]
    MTR["Generation meter<br/>class-declared, own display<br/>proposed"]
    INV["PV-only inverter<br/>second source<br/>proposed"]
    GW["Gateway agent<br/>signed spool<br/>proposed"]
  end
  subgraph QW["QWATT, two founders"]
    CORE["Evidence pipeline<br/>partly exists"]
    VER["Offline verifier<br/>partly exists"]
  end
  subgraph OUT["Outside parties, none engaged"]
    OWN["Site owner, declarant"]
    WIT["Commissioning witness"]
    ADV["Criteria adviser"]
    REV["Reviewer"]
    HOLD["Trust-root holder"]
  end
  LEDGER["Stellar testnet<br/>exists, kept only by the criterion of 6.2"]
  TS["Second anchor<br/>proposed"]
  GONE["Not in the Version 2 context:<br/>issuer, registry, buyer, vendor and distributor interfaces,<br/>identity provider, contract, third signer"]
  MTR --> GW
  INV --> GW
  GW -->|"signed segments"| CORE
  CORE -->|"daily checkpoint hash"| LEDGER
  CORE -->|"same hash"| TS
  CORE -->|"trust roots once, checkpoint hash daily"| HOLD
  CORE -->|"confidential package"| OWN
  OWN -->|"consent, claim-status declaration"| CORE
  WIT -->|"commissioning record, display readings"| CORE
  ADV -->|"signed criteria hash"| CORE
  ADV -->|"criteria hash"| HOLD
  WIT -->|"hash of each signed document"| HOLD
  OWN -->|"package, by the owner's choice"| REV
  VER -.-> REV
  REV -->|"recomputation and opinion"| OWN
```

Difference from Version 1 (doc 05 §4). Version 1 drew eleven roles and interfaces to an issuer, a registry, buyers, an inverter vendor, a distributor, an identity provider and an external anchor signer. Version 2 draws the site, QWATT, five of the outside functions of section 7, one second anchor and, until EG-4 decides, one ledger. The issuer, registry and buyer return only through EG-8.

### 5.2 Containers

```mermaid
flowchart TB
  subgraph SITE["Site"]
    M["Meter register and display"]
    G["Gateway agent<br/>new"]
  end
  subgraph H1["Host 1, administered by one founder"]
    IN["Ingestion endpoint<br/>new"]
    PIPE["Modules ingest, energy, lots, evidence<br/>extend existing code"]
    PROP["Anchoring proposer<br/>exists, changed to daily"]
  end
  subgraph MAN["Managed services"]
    DB[("PostgreSQL, 19 tables<br/>new")]
    RAW[("Raw evidence store, private<br/>with a second copy, new")]
  end
  subgraph H2["Host 2, administered by the other founder"]
    SEC["Second service<br/>exists, moved to an always-on host"]
  end
  subgraph PERS["Each founder's own machine"]
    CLI["Operator command-line tool<br/>new, one hardware key per person"]
  end
  subgraph PUB["Public"]
    FEED["Checkpoint feed<br/>exists, reduced to hashes"]
    PAGES["Static verification pages<br/>exist"]
    LEDG["Stellar testnet account<br/>exists, new account for ENV-C if kept"]
    OTS["Second anchor<br/>new"]
  end
  subgraph EXTV["Outside QWATT"]
    VFY["Module verify, the offline verifier<br/>exists for batches, extended"]
    HLD["Trust-root holder<br/>not engaged"]
  end
  M --> G
  G -->|"signed segments"| IN
  IN --> RAW
  IN --> PIPE
  PIPE --> DB
  CLI -->|"signed proposals and approvals"| PIPE
  PIPE --> PROP
  PROP -->|"proposed checkpoint"| SEC
  SEC -->|"same hash, recomputed"| PROP
  SEC -->|"co-signed transaction, where kept"| LEDG
  PROP -->|"after agreement"| OTS
  PROP -->|"after agreement"| FEED
  FEED --> PAGES
  PIPE -->|"evidence package"| VFY
  LEDG --> VFY
  PROP -->|"hash, daily"| HLD
  SEC -->|"its own hash, daily"| HLD
```

| Module (five) | Responsibility | Built from |
|---|---|---|
| `ingest` | Verify segment signature and sequence, store bytes unchanged, create readings | Existing Modbus adapter and door checks |
| `energy` | Intervals from register differences, the fourteen rules, holds | Existing interval builder, redesigned; existing gate engine and conformance cases |
| `lots` | Lots by period, two-person approval, corrections, declarations | New |
| `evidence` | Log, daily checkpoint, anchors, exception records, package building | Existing batch chain and anchoring transaction, changed |
| `verify` | Offline recomputation from raw evidence, verdict | Existing `verifyBatch` and reconciliation engines, extended |

Containers of Version 1 that Version 2 does not have (doc 05 §5.2): the application interface, the sixteen-module core, the operator service key and its key service, the external anchor signer, the role interfaces, the contract and its relay. The gateway agent, the database and the raw store are new in both versions. Today the proposer runs on a rented server and the second service on one founder's own computer (doc 11 §1).

### 5.3 Data path from device to independent verification

```mermaid
flowchart TD
  S1["1 Meter accumulates energy in its register"]
  S2["2 Gateway reads the register on a fixed schedule"]
  S3["3 Gateway appends to a hash-linked spool and signs each segment"]
  S4["4 Ingestion checks signature and sequence, stores the bytes unchanged"]
  S5["5 Intervals from register differences, fourteen rules, holds"]
  S6["6 Holds resolved by two persons"]
  S7["7 Lot proposed by one founder, approved by the other"]
  S8["8 Daily checkpoint, second anchor, same-day copy to the holder"]
  S9["9 Evidence package delivered to the owner"]
  S10["10 Reproduction with QWATT's verifier"]
  S11["11 Outside recomputation and display closure"]
  D["Display readings by a non-founder"]
  S1 --> S2 --> S3 --> S4 --> S5 --> S6 --> S7 --> S8 --> S9 --> S10 --> S11
  S1 -.-> D
  D --> S11
```

| Step | What happens | Trust assumption at this step, and what does not check it |
|---|---|---|
| 1 | The meter will accumulate energy in the register its type test covers | The meter is of the declared type, correctly wired and unmodified. Evidence: type-test document, commissioning record, seals and, for T3, a calibration certificate for the serial number. QWATT software checks none of this |
| 2 | The gateway will read the register every poll period and record the read time | The bus is unauthenticated: another device on it could answer for the meter. The gateway clock is right; its offset is measured only at visits |
| 3 | Reads will be appended to a hash-linked spool; each segment will be signed with the device key | The device image and key file are unmodified. The signature shows which device sent the segment, not that the values are true |
| 4 | The ingestion endpoint will verify signature and sequence before storing, keep the bytes unchanged in the raw store and create readings | Host 1 behaves as written. Until the day's checkpoint is anchored, its administrator could replace stored bytes |
| 5 | Intervals will be register differences in integer mWh; fourteen rules will run; holds will open | The rule and parameter versions named by hash are the ones that ran. The founders wrote the rules |
| 6 | A hold will be released or rejected by a proposal and a co-signature from different persons | Two founders. Shared error or agreement between them is not detected |
| 7 | One founder will propose a lot for a period and the other will approve it, each with a hardware key | The same, and that each person read what they signed |
| 8 | The day's log entries will be closed under a checkpoint; the second service will recompute the hash from its own copy before it leaves QWATT; the hash will be time-stamped by the second anchor and sent to the holder by each host the same day; where the ledger anchor is kept, the second service will also co-sign the transaction | The holder keeps its records and answers honestly. The second anchor's service operates. Where the ledger anchor is kept, the founders control the account and testnet operates |
| 9 | The confidential package will be built and given to the owner: raw evidence, readings, intervals, decisions, lots, signatures, declarations, parameter files, commissioning and visit records, exception records, anchors | The package is complete. An omission shows only against the log chain and the holder's hashes |
| 10 | Anyone holding the package can run QWATT's verifier and obtain a verdict | QWATT's code is right. This step is reproduction, not independent verification |
| 11 | The reviewer will recompute lot totals from the raw evidence with a tool QWATT did not write and compare them with the display readings | The reviewer is competent and independent. The display readings are authentic; one is taken without notice to QWATT |

### 5.4 Minimal data model, interfaces, state machines and rules

**Entities (19 tables, one schema).** Specification; names are proposals.

| Entity | One line |
|---|---|
| `party` | A person or organisation with a relationship class and its declaration of relationships |
| `site` | One installation, its owner party and the hash of the site agreement |
| `measurement_point` | One electrical location with a direction; the pilot has one, the inverter's AC output |
| `device` | Meter, inverter or gateway: type, serial, firmware, register map hash, image hash |
| `device_event` | Installation, seal, calibration, firmware change, replacement, visit, display reading |
| `raw_object` | Hash, size and location of bytes received; the bytes are in the raw store |
| `reading` | One register value with device, read time, segment and state |
| `interval_version` | Energy of one slot of one measurement point in integer mWh, with its boundary readings and state |
| `rule_decision` | One record per rule and subject, whatever the outcome |
| `hold` | A reason an interval or period may not enter a lot, with its resolution |
| `lot` | Measurement point, period, energy, tier, rule and parameter hashes, state, lot sequence |
| `lot_slot` | The slots of a lot; carries the exclusion constraint |
| `correction` | Links a superseding lot to the lot it replaces, with the reason |
| `declaration` | A party's signed document, by type: claim status, consent, commissioning record, criteria approval, relationship declaration, review opinion, holder's receipt. The document is a raw object; the row holds its hash, type, party, period and label (CH-09) |
| `signature_envelope` | Signer key, role exercised, signed digest, signature |
| `key_record` | Public key, holder party, class, validity range, anchoring account record |
| `log_entry` | One hash-chained entry of the single evidence log |
| `checkpoint` | Day, root, previous hash, second anchor record, ledger anchor record where used, status |
| `package` | Manifest hash, variant, period, recipient, build time |

There will be no table for positions, eligibility, tracking records, registry bindings, submissions, evidence statements, factors, allocations, consumption, disputes, roles and permissions, sessions or notifications. Version 2 has no evidence-statement object: the confidential package carries the lots themselves. Rule sets, parameter sets and the criteria file will be files in the repository, released from signed tags and referenced by hash. Readings, raw objects and log entries will be append-only by trigger. Each invariant will be implemented twice, once as a database constraint and once in the offline verifier, which will re-check the slot exclusion from the package.

**Interfaces.**

| Interface | Operations | Caller |
|---|---|---|
| Ingestion endpoint | One: submit a spool segment | Gateway, authenticated by the device signature |
| Status endpoint | One: health and the latest checkpoint | Monitoring, founders |
| Checkpoint feed | One static path: the daily checkpoint files | Anyone |
| Operator command-line tool | Thirteen commands: enrol; record device event; import attachment; list holds; resolve hold; propose lot; approve lot; correct lot; record declaration; build package; run checkpoint; record key event; record restore | A founder; commands that change an evidence object need that person's hardware key |
| Offline verifier | One command: verify a package | Anyone |

A personal signature will be required on acts that create or change an evidence object or a key record: an enrolment, a device event, a recorded declaration, a hold resolution, a lot proposal, a lot approval or rejection, a correction, a key record, a restore record and a package manifest. No service key signs for a person, so the manifest carries the signature of the founder who built the package. Listing holds, importing an attachment and running the checkpoint need no personal signature: the agreement of the two hosts authorises a checkpoint (CH-11, item 7). The command "approve lot" also records a rejection. Outside parties will not use QWATT's tools to sign. They will sign their own documents in the form counsel confirms at EG-3, and the document's hash will enter the log. Each will also send the hash itself to the holder or the reviewer; without that the document is "operator-recorded" (CH-09).

**State machines kept (three).** Names are those of Version 1.

| Object | States | Change from Version 1 |
|---|---|---|
| Reading | `RECEIVED`, `ACCEPTED`, `REJECTED_SCHEMA`, `REJECTED_AUTH`, `DUPLICATE` | None |
| Interval | `NORMALIZED`, `VALIDATED`, `QUARANTINED`, `REJECTED`, `RECONCILED` | `RECONCILED` will mean only that rule DQ-015 compared the interval with the second source and found it inside tolerance. A lot may hold `VALIDATED` and `RECONCILED` intervals and will state the energy in each |
| Lot | `DRAFT`, `PENDING_APPROVAL`, `APPROVED`, `SUPERSEDED`, `REJECTED` | `DISPUTED` and `WITHDRAWN` will not be used: a challenge will be a hold and, if upheld, a correction. Only `APPROVED` lots count for the slot exclusion; the approval of a correcting lot and the move of the lot it replaces to `SUPERSEDED` will be one transaction |

Two status sets without a transition table will remain: hold (`OPEN`, `RELEASED`, `REJECTED`) and checkpoint (`PUBLISHED`, `ANCHORED`, `UNANCHORED`). The verifier's verdicts will be `FAILED`, `PENDING`, `INCOMPLETE`, `CONSISTENT_WITH_EXCEPTIONS` and `CONSISTENT`. Version 2 runs no second ledger reader of its own; where the user of the verifier supplies two ledger sources and they disagree, the verdict will be `INCOMPLETE`.

**Typed exceptions (five).** Each is one log entry, notified to the holder before the next checkpoint. The checkpoint run writes missed anchor and spool gap; both personal keys sign the other three. Where the key lost or exposed is a personal key, it does not sign: the record carries the other founder's key and the replacement key, which the other founder enrols after reading its public key on the device (section 8). Each founder notifies the holder, and no lot is approved before both notices have arrived. None permits changing or removing an entry, a checkpoint or an approved lot, or makes an earlier signature invalid.

| Exception | What it records | What the verifier prints |
|---|---|---|
| Missed anchor | The days without a checkpoint, without a complete second-anchor proof inside the delay of section 6.2, or not delivered to the holder (CH-11, item 5) | The days, what was missing, and the later checkpoint that covers their entries |
| Spool gap | The sequence range the gateway never delivered | The slots without readings, which stay gaps |
| Key exposure | The key and the claimed time of exposure | Every act signed with that key after the claimed time, marked as such, beside the date of the holder's receipt of the notice |
| Restore | The backup used, the segments ingested again, the log head before and after | Whether the restored log head matches the last checkpoint; if not, `FAILED` |
| Account succession | Old and new account, the closed validity range, the reason | The number of successions and both accounts. The new account counts only where the user supplies it as a trust root; otherwise `INCOMPLETE` |

**Rules active at the start (fourteen, by the identifiers of doc 06a).**

| Rule | Subject | Why it is active | Decides from |
|---|---|---|---|
| DQ-001 | Missing intervals | The share of the period without an approved quantity is a pilot criterion | First day |
| DQ-002 | Duplicate readings | Structural; a door check exists | First day |
| DQ-003 | Out-of-order readings | Structural; a door check exists | First day |
| DQ-005 | Clock drift | Slot assignment depends on it. On a meter without a clock the rule sees only the gateway's own synchronisation status (CH-07, item 7) | The outer limit from the first day; the warning band after 30 days |
| DQ-009 | Negative generation | A register difference must not be negative, and clamping is removed | First day |
| DQ-010 | Solar generation at night | Inexpensive check on fabricated or mistimed data | After 30 days, and only once the solar function has been checked (TV15-10) |
| DQ-011 | Meter resets | A register that falls must stop lot formation | First day |
| DQ-012 | Counter rollover | Told apart from a reset by the register width in the device profile | First day |
| DQ-015 | Meter and inverter disagreement | The only second source on site. Its absolute tolerance will include one register step of each source | After 30 days |
| DQ-017 | Capacity violations | Physical ceiling from the nameplate | First day |
| DQ-020 | Unauthorized device substitution | The serial number is read back in every session | First day |
| DQ-026 | Schema and canonical form | Structural; includes the refusal of a time without UTC offset | First day |
| DQ-027 | Signature and authentication | Structural | First day |
| DQ-028 | Misalignment and partial coverage | Structural; a door check exists | First day |

**Rules deferred.**

| Rules | Reason | Re-opened at |
|---|---|---|
| DQ-004, DQ-006, DQ-007, DQ-008, DQ-016 | Not evaluable or not needed on one register read in UTC by one gateway | EG-6 |
| DQ-013, DQ-014, DQ-018, DQ-019, DQ-030 | Thresholds have no basis before pilot data. Replay is limited meanwhile by the spool sequence under DQ-002 and DQ-027 | EG-6 |
| DQ-021, DQ-029, DQ-032 | Device events are recorded, and a person reads them at lot approval. The calibration and commissioning conditions of T3 are checked once per lot by the tier rule of CH-07, not per interval | EG-6 |
| DQ-022, DQ-023, DQ-031 | Estimated or substituted readings are not admitted, the only energy method admitted is the difference of the profiled register, and corrections are superseding lots | EG-6 |
| DQ-024, DQ-025 | No battery and no hybrid inverter on the pilot site | EG-6, then a decision on a second site type |
| SA-001 to SA-005 | Need an irradiance source or a history that does not exist | EG-6 |

### 5.5 Layer-by-layer disposition

| Layer | Version 2 disposition | Reason | Gate that re-opens the deferred part |
|---|---|---|---|
| 1 Physical measurement | BUILD NOW, reduced: T0 to T3, one AC meter on a PV-only inverter, display closure | The only configuration whose quantity has one meaning and an outside reference | EG-6 |
| 2 Ingestion | BUILD NOW, reduced: the gateway spool only; bills and photographs as attachments | One source path to secure and test | EG-6 |
| 3 Validation | BUILD NOW, reduced: 14 rules | CH-15 | EG-6 |
| 4 Reconciliation and approved generation | BUILD NOW, reduced: second-source comparison as DQ-015, lots by period, corrections by supersession | CH-14 | EG-8 |
| 5 Cryptographic evidence | BUILD NOW, reduced: one log, a daily checkpoint, a second anchor, an outside holder; the ledger anchor by the criterion of section 6.2 | CH-11, CH-12 | EG-7 for an outside signer; EG-9 for mainnet |
| 6 Ownership and eligibility | DEFERRED BEHIND A GATE; one claim-status declaration is built | The legal position is unsettled and the rules are unread | EG-8 |
| 7 Certificate tracking | DEFERRED BEHIND A GATE | No registry relationship and no document type identified | EG-8 |
| 8 Double counting | One exclusion constraint within QWATT is built; the cross-registry part is DEFERRED BEHIND A GATE; `ATTRIBUTE_ASSIGNED` is NOT BUILT | QWATT can observe only its own records | EG-8 |
| 9 Carbon engine | Nothing is built; the methods not withdrawn are DEFERRED BEHIND A GATE; five outputs NOT BUILT | CH-16 | EG-8 |
| 10 Matching engine | DEFERRED BEHIND A GATE | No consumption data | EG-8 |
| 11 Independent verification | BUILD NOW, reduced: package and offline verifier; private by default; no portal | CH-03, CH-09 | EG-8 |
| 12 Governance | BUILD NOW, reduced: six roles, five keys or three, assistant policy, outside functions | CH-08, CH-10, CH-12 | EG-7 |
| 13 Registry interoperability | DEFERRED BEHIND A GATE | CH-02 | EG-8 |
| 14 Applications | DEFERRED BEHIND A GATE; a command-line tool and the existing static pages are used | CH-13 | EG-8 |

The six roles in use are `platform_operator`, `site_owner`, `meter_operator`, `data_provider` (the gateway), `technical_verifier` (the other founder, labelled `internally reviewed`) and `independent_auditor` (witness, criteria adviser and reviewer, each for a stated scope). The trust-root holder is a custody function, not a role.

### 5.6 Document-by-document disposition

The last column is the "Version 2 disposition" line that each document's header carries. The study's editor added it after the third reading. Docs 01 to 19 also carry an "Authorship" row, and the header of doc 04 reads "Reviewed in doc 14" (section 9.3). The bodies of the Version 1 files are not edited.

| Doc | Normative in Version 2 | Deferred | Withdrawn | Header line (at most 30 words) |
|---|---|---|---|---|
| 05 | §2 principles and §3.1 testability rules; §13 reuse table as amended by CH-13 | §6 components of modules not built; §11 sequences of deferred flows; §12 Layer 14 | §4 and §5 context and containers; §7 data flows and §8 trust boundaries, replaced by section 5.3; §9 entity overview; §10 state machines, replaced by section 5.4 | Context, containers, data model and state machines are replaced by doc 15 §5. Sections 2, 3.1 and 13 remain reference. Layer 14 screens are deferred behind EG-8. |
| 05a | §3 stack where Version 2 uses it; the clean-clone test rule of §10 | §4 tables beyond the nineteen; §5 interface; §7 and §8 sign-in and authorization; §13 and §14 beyond six alerts | §2 sixteen-module decision; §11 deployment; partitioning and row-level security | Sixteen-module server, its schema, HTTP interface and sign-in stack are withdrawn or deferred. Doc 15 §5.4 defines the build: five modules, 19 tables, a command-line tool. |
| 06 | §3 tiers T0 to T3 as amended; §4 reading schema for the gateway path; §5 register differences, integer accounting, corrections by supersession | Hybrid, battery and DC configurations; reconciliation checks RC-2 to RC-5 | Tier T4 and basis `bound`; lots as counter ranges | Normative for register-difference energy, integer accounting and tiers T0 to T3 as amended by doc 15 CH-07. Tier T4, hybrid sites and counter-range lots are withdrawn or deferred. |
| 06a | §2 engine design; §3 template; the cards of the fourteen active rules | Eighteen rule cards and five detector cards | Storing passed decisions as one set root | Engine design and the cards of fourteen rules are normative (doc 15 §5.4). The other eighteen rules and five detectors are deferred behind EG-6. Thresholds are defaults until fitted. |
| 07 | §2 definitions; §10 guardrails | The methods not withdrawn, §3.1 included; §6 factor registry; §8 matching; §9 | Supply portfolio intensity, `HOURLY_DISCLOSURE`, generation intensity, avoided-emission estimate, a QWATT hourly factor | No method is computed before EG-8 (doc 15 CH-16). The location-based method keeps its definition on grid import. Matching and the factor registry are deferred; five outputs are withdrawn. |
| 08 | The rule that QWATT issues nothing | Parts A, B and C | `ATTRIBUTE_ASSIGNED`, `claim_kind`, eligibility values, public external identifiers, "fail-closed" for an external status | Deferred as a whole behind EG-8. `ATTRIBUTE_ASSIGNED` and eligibility values are withdrawn. Version 2 keeps only a signed claim-status declaration (doc 15 CH-02). |
| 09 | §2 evaluation; §5 log, checkpoint and anchor as reduced; §8 Stellar facts; §9.4 and §9.5 package and verification steps as amended | Portal; accredited time-stamp; mainnet criteria, which become inputs to EG-9 | §4.2 recommendation to keep the contract; hourly checkpoint; registry log, stand-in anchors and voiding; service key | Normative for log, checkpoint, package and verifier, reduced by doc 15 CH-11 and CH-12: daily checkpoint, second anchor, ledger anchor only by criterion. Contract retired; third signer and portal dropped. |
| 10 | §1 and §2 assets and boundaries; §4 the fabrication problem; §5 collusion matrix; threats to kept elements | §8 external tests, to EG-7 | Tests that pass by construction | Threats to kept elements remain valid. Threats to deferred elements lapse with them. Doc 15 §12.1 re-ranks residual risk; an outside security test is deferred behind EG-7. |
| 11 | §1 governance today; SOD-01, SOD-02, SOD-04, SOD-05, SOD-07, SOD-08, SOD-10; SOD-09 as far as `two-party`; custody classes KC-01, KC-03, KC-06 and KC-11; §8 conflict register with a funder row | §5 responsibility matrix for eleven roles; future accredited operations; §9 dispute stages; levels above `two-party` | SOD-03 as written (review status raised by a signature); the label `verified by accredited body`; SOD-06 named third signer; the other custody classes, with KC-12 ending when the legacy units are retired | Section 1 records today's state. Doc 15 §8 reduces the rest: six roles, five keys or three, no third signer, no label raised by a signature. |
| 12 | Nothing | §3 to §8 | Verdict words for comparisons of disclosed documents; the RENOVA and statutory mirrors | Deferred behind EG-8. Sections 1 and 2 remain a research record at snippet level. Section 6 is a template, not a mapping. Mirrors and verdict words are withdrawn. |
| 13 | §3 and §4 methods for `ENV-A` and `ENV-B`, reduced to the core; the inspection without notice (§5.1, S-5; §5.9, DR-10); the floor and ceiling of §5.6; stop rules of §5.11 with the reviewer's consent, and its condition FC-C5 | Configuration C-2; demonstration PD-09 | Pass rule of §5.10; gates and schedule of §8; a founder-owned site as `ENV-C` | ENV-A and ENV-B methods remain, reduced to the core. The ENV-C plan, pass rule, gates and schedule are replaced by doc 15 §7 and §10. A founder-owned site is excluded. |

### 5.7 Complexity count

Version 1 figures are counted from the documents; the method is in the last column. Where the audit counted differently, both figures are given. Version 2 figures follow from sections 5.2 to 5.6.

| Measure | Version 1 | Version 2 | How counted |
|---|---|---|---|
| Modules | 16 | 5 | Doc 05a §2.4; section 5.2 |
| Database tables | 79 named in 78 table rows, and at least 6 more in text (the audit's count) | 19 | Rows of doc 05a §4.2 to §4.7 whose first cell names a table, one row naming two; section 5.4 |
| API endpoints | 89 application endpoint rows giving 112 method-and-path pairs (audit: about 110), and 6 feed rows giving 12 static paths (audit: 14) | 2 endpoints, 1 feed path, 13 operator commands, 1 verifier command | Rows of doc 05a §5 that start with an HTTP method, a row with two methods or two paths counted once per pair; section 5.4 |
| Event types | 94 in 17 groups | 14 log entry types | Doc 05a §6.2; the fourteen are listed below this table |
| State machines and states | 5 machines drawn, with 34 states (reading 5, interval 5, lot 7, eligibility 4, tracking record 13); with the hold and checkpoint status sets, 7 sets and 41 states. The audit counts about 10 machines, which this recount did not reproduce | 3 machines with 15 states; with the hold and checkpoint status sets, 5 sets and 21 states | Diagrams of doc 05 §10; hold and checkpoint status values of doc 05a §4; submission, dispute, run and incident statuses not counted on either side; section 5.4 |
| Validation rules active | 32 rules and 5 detectors | 14 rules, no detector | Doc 06a; section 5.4 |
| Registry adapters | 1 port of 11 operations, 3 adapter types | None | Doc 14 §6.8 |
| User interfaces | 5 interfaces, 34 screens | 2 command-line tools and the existing static pages; no new screen | Doc 14 §6.8; section 5.4 |
| Roles | 11 | 6 | Doc 11 §2; section 5.5 |
| Deployment nodes | 22 boxes in the deployment diagram | 15 boxes in the diagram of section 5.2, which draws no inverter and shows the raw store and its second copy as one box: 17 on the basis of Version 1. QWATT administers the gateway and two hosts, and rents a managed database and a raw store with a second copy | Doc 05a §11.2, every box counted; section 5.2 |
| Signing keys | 12 custody classes | 5 keys in 3 classes; 3 keys in 2 classes if the ledger anchor is dropped | Doc 11 §7; CH-12 |
| Documents to maintain | 16 files, 313,593 words | 6 once the specification exists: one specification of at most 30,000 words, docs 15 to 18 and the generated doc 19. Until then 5, and their word count is above the audit's target (CH-20) | Doc 14, AF-61; CH-20 |
| Calculation methods | 8 | None built before EG-8 | Doc 07 §3; CH-16 |
| Exclusion constraints | 12 | 1 | Doc 14 §6.8; CH-14 |
| Drill types | 9 | 4; 3 if the ledger anchor is dropped | Doc 14 §6.8; CH-17 |
| Effort, unverified auditors' estimate | 150 to 300 person-weeks | 30 to 60 person-weeks | Doc 14, AF-29; assumptions in CH-13 |

The fourteen log entry types are: enrolment, device event, key event, rule-set or parameter release, segment receipt, hold opened, hold resolved, lot approved, lot superseded, declaration recorded, package built, checkpoint, restore record, exception record.

### 5.8 Version 1 open points settled or lapsed

The reviewers of Version 1 left points for this document. Those that concern something Version 2 keeps are settled here. The others lapse with the element they concern; they are listed so that doc 17 can close them.

| Point | Settlement |
|---|---|
| Checkpoint interval (TV10-03; contradiction (a) of AF-60) | One checkpoint per UTC day |
| Passed rule decisions (TV05a-15; contradiction (b)) | One record per rule and subject for every outcome. The set-root form is withdrawn |
| Scope of the personal signature (TV05a-19; contradiction (c)) | Acts that create or change an evidence object or a key record, listed in section 5.4. There are no other state-changing requests |
| Carbon demonstration PD-09 (TV13-25; contradiction (d)) | No calculation in the pilot and no carbon engine. PD-09 waits behind EG-8, on the grid-import basis doc 13 §5.8 committed to (CH-16) |
| Owner of the consumption record set (TV06-18, TV05-11; contradiction (e)) | Lapses. Version 2 holds no consumption data |
| Entity overview against schema (TV05a-23; contradiction (f)) | Lapses for Version 1. The list in section 5.4 is the only one, and the schema is generated from it |
| Number of canonicalisers (contradiction (g)) | One canonical form and one Merkle rule. The existing ones are merged or deleted during the fix-first work |
| Basis of energy: smaller of two meters, or one authoritative source | One authoritative source, the meter's register. The inverter serves rule DQ-015 only |
| What the second service keeps (TV05a-12) | Its own copy of each entry it checked. That copy will be a restore source |
| Calibration and seal records (TV05a-21) | Types of `device_event`. No separate tables |
| Stand-in anchor after a refusal (TV05-15) | Lapses. There is no stand-in and no third signer |
| What the public feed publishes (TV09-24) | Daily checkpoint files. No heads list, no entry bodies |
| Lot key and package identifier (TV09-25) | Measurement point and lot sequence. The package identifier is the hash of its manifest |
| Whether a segment signed before a key rotation is accepted (TV06a-21) | Yes, if it was received before the key event entered the log. Otherwise it is held for two-person review |
| Whether T3 at a founder-owned site needs the witness | No T3 at a founder-owned site. Elsewhere T3 needs the witness |
| Reading of doc 04 §8 condition 5 | No engaged reviewer means no `ENV-C`. A field trial is reported as internally reviewed |
| Object lock against erasure (TV05-14) | Lock of at most 90 days until counsel answers (EG-3) |
| Whether outside parties can sign with QWATT tools (TV05-05) | They will not (section 5.4) |
| Status phrase for "needs an independent party that is not accredited" (TV11-24) | `Requires external integration`, with the note "independent non-accredited party; engagement not started" |
| Three uses of `RECONCILED` (TV12-22) | Only the interval state remains |
| Whole megawatt-hours, registry increment, group submissions (TV08-06, TV08-18, TV08-23) | Lapse with certificate tracking. They become questions to the Issuer at EG-2 |
| Meanings of "claimed" and "carried" | Lapse. Version 2 uses one phrase: claim status declared by the declarant |
| Hybrid inverter data model; DC meter or PV-only first site | PV-only first site. The hybrid model lapses until EG-6 |
| `issuance` block of the gate specification (`QWATT:protocol/gates.spec.json:12-20`) | Recommended for removal at the next specification version (section 9.2) |
| Daytime omission inside a coarse interval | Not detected by any active rule. Carried as a limit in section 7 and a risk in section 12.1 |
| Authentication before a request is stored (doc 10, T-12) | The ingestion endpoint will verify the device signature first. A refused request will be logged by hash and size only |
| Identifier prefixes and engineering decisions of doc 05a awaiting adoption (TV05a-20) | Not adopted. Doc 18 records them as lapsed with ADR-002 |
| Absolute tolerance of rule DQ-015 (left by the reviewer of doc 06) | It will include one register step of each source, as check RC-1 of doc 06 §5.5 does |
| Guard on a correcting lot (TV05a-18) | Only `APPROVED` lots count for the slot exclusion. A correcting lot is proposed while the lot it replaces is still approved; approval and supersession are one transaction |
| What the verifier re-checks from a package (part of TV08-21) | The one slot exclusion and the lot arithmetic. The renaming of statement fields lapses: Version 2 has no statement object and retires the contract |
| Counts of corrections in packages (doc 10, T-17) | Each package will state, for the measurement point, the number of corrections so far by sign and size, with tier-only supersessions counted apart (CH-14) |
| Spool and key rotation (TV05a-16) | The gateway key will be rotated only at a visit, after the spool has been drained and the receipt confirmed. The server-issued challenge is not built |
| Width of the register value (TV05a-22, TV06-17) | Stored as a 64-bit integer. Step, width and modulus are measured on the bench (CH-07, item 10) and held in the device profile |
| Hold names of doc 06 §5.2 | Kept as values of the hold's reason: `RECONCILIATION_FAILED`, `LATE_FINDING`, `KEY_REVOKED`, `DISPUTE_OPEN`, `CORRECTION_PENDING` |
| Live window of rule DQ-030 (doc 10, T-08; TV06a-16) | Lapses with the deferral of DQ-030. Version 2 records two clock indicators that decide nothing and states no hourly quantity (CH-07, item 7). A joint shift of both clocks by less than the limit is not detected between visits (section 12.1) |
| Laboratory confirmation field on rule DQ-029; advisory detector on implied consumption (doc 10 §9.3) | The field lapses with the deferral of DQ-029; the reviewer is asked to confirm the certificate with the laboratory that issued it. The detector becomes the reviewer's site energy balance (CH-07, item 11) |
| Authorization level of pilot lots (SOD-09) | `two-party`. The owner's declaration concerns claim status and consent and raises no level. `multi-party` stays defined and is not reached in the pilot. A review is an opinion, not a level (CH-09) |
| Monthly list of signed objects per key; out-of-band confirmation of a review; an inspector the owner did not choose; duty to keep receipts and spool (doc 10 §9.3; TV10-13) | No monthly list: the package lists every signed act by key, and each founder checks the acts under their own key before approving a lot. The reviewer will send the hash of the opinion to the trust-root holder directly. The witness and the reviewer are engaged by QWATT, not chosen by the owner. The site agreement will require the owner to keep the bills, and the spool keeps 30 days |
| Second factor and account recovery (TV10-15) | Lapses for registry uploads and the identity provider, which Version 2 does not have. Source-control, hosting and domain accounts keep a second factor and a second owner (KC-11; CH-12) |
| Drills and monitoring of the existing services (left by the reviewer of doc 02) | Monitoring will run outside the hosts it watches and will be pointed at the account in use (section 9.2, row 12). The loss of host 2 is covered by the key-loss drill of CH-17. Kill test K6, which was never run (doc 02 §6), is run in the fix-first work of CH-13 |
| Restore of archived contract entries, rotation of an anchoring key in place, rebuilding a tail after a refusal (drills doc 09 relies on) | Lapse with the contract, in-place rotation and the stand-in anchor. Account succession and the testnet reset stay as drills where the ledger anchor is kept (CH-17) |
| Salts under object lock; whether a commitment is personal data (TV09-18) | Salts: as CH-03. Whether a salted commitment or a checkpoint hash that remains after deletion is personal data is a question for counsel at EG-3; until the answer the site is non-residential |

## 6. Stellar and the ledger

A disclosure first (AF-56). The work so far ran as sprints of a funding programme that appears to belong to the ecosystem of this ledger; the programme terms were not available to the study (TV15-11). The answer below should be read with that in mind. It was written to be the answer the founders would give if the anchoring code did not already exist.

### 6.1 Layer by layer

| Layer | Stellar is | Reason | Simplest alternative |
|---|---|---|---|
| 1 Physical measurement | Unnecessary | A ledger measures nothing | None needed |
| 2 Ingestion | Unnecessary | Bytes are received and kept privately; a public ledger cannot hold them | Hash-linked spool and private raw store |
| 3 Validation | Unnecessary | Rules are deterministic functions that anyone can run again | Published rules and vectors |
| 4 Reconciliation and approved generation | Unnecessary | Counting a slot once is a property of one database. A contract that enforces it is a second copy under the same two founders | One exclusion constraint |
| 5 Cryptographic evidence | Beneficial, not necessary | A public ledger gives an order and a latest-possible time that QWATT cannot change afterwards, at low cost, with code that exists and has run on testnet. It is not necessary: ledger close time is not an accredited time-stamp [R7:M1] (from memory, TO VERIFY), and a testnet reset removes the history [R7:D2] | Checkpoint hashes deposited with an outside holder, plus a time-stamp under RFC 3161 or OpenTimestamps |
| 6 Ownership and eligibility | Unnecessary, and harmful if it carries a unit | A claim or unit on a ledger looks like an instrument | A signed declaration |
| 7 Certificate tracking | Unnecessary | The external registry is the record | None |
| 8 Double counting | Unnecessary | A QWATT ledger entry cannot see another registry | The constraint of Layer 4, scoped "within QWATT" |
| 9 Carbon engine | Unnecessary | A calculation needs no ledger | A pure function |
| 10 Matching engine | Unnecessary | As Layer 9 | None |
| 11 Independent verification | Beneficial | A verifier can check an anchor without asking QWATT, while the ledger history is still served. The hosted history service keeps one year [R7:D11], and testnet is reset | The holder's receipts |
| 12 Governance | Unnecessary in Version 2 | Account thresholds showed that two keys signed, not that two independent parties agreed | Personal hardware-key signatures and the outside holder |
| 13 Registry interoperability | Unnecessary | No registry reads a QWATT ledger entry | None |
| 14 Applications | Unnecessary | Pages only read | None |

Stellar is necessary for no layer. For Layers 5 and 11 it is beneficial, and the alternative in row 5 gives the pilot the same time bound without it. Section 6.2 decides by one criterion at EG-4.

### 6.2 Decisions

| Topic | Version 2 decision | Condition that would change it |
|---|---|---|
| Second anchor | Mandatory. Proof: one proof file per checkpoint, as the OpenTimestamps client writes it [R7:T1], kept as a raw object and carried in the package. QWATT's verifier checks that a proof file exists for every checkpoint and that the digest it records as its subject is the checkpoint hash. It does not check the proof against Bitcoin data: the user does that with the project's client, for which its README names a local Bitcoin node [R7:T1], or another tool QWATT did not write, and enters the time each proof attests; the report says for which checkpoints a result was entered. To be trusted: SHA-256; the Bitcoin data the user's tool reads; the block time, which bounds the hash to hours; and the public calendar servers until the proof is complete. An incomplete proof counts as no second anchor. Maximum delay: a proof must attest a time within 48 hours of the end of the checkpoint's UTC day (engineering default, fixed in the signed criterion). Without a complete proof inside the delay a checkpoint is a missed anchor (section 5.4). Verdicts: a proof naming another digest, or a late or missing proof with no exception record, `FAILED`; a late proof with its record, at best `CONSISTENT_WITH_EXCEPTIONS`; a proof still incomplete inside the delay, `PENDING`; no result entered by the user, at best `INCOMPLETE`. With the RFC 3161 fallback the proof is the authority's token, the check is its signature and certificate chain, and the authority is trusted [R7:T7] (snippet-level, TO VERIFY) | The default fails the criterion below: the fallback is tried once against the same criterion, on the next 14 days of the bench read (TV15-08) |
| Ledger anchor | Conditional. Where used: one classic transaction a day with one `manage_data` operation that carries the checkpoint hash and nothing else; a year of daily anchors costs 0.0365 XLM at the existing fee of 1,000 stroops per operation [R7:D5]. Criterion, signed by both founders before the spike (EG-1 (b)). The spike stamps the SHA-256 of each UTC day's file of bench readings. That hash is not a checkpoint: the `evidence` module, which writes checkpoints, is built later (doc 16 §5). The days are the first 14 consecutive UTC days of the bench read (CH-07, item 10); only the fallback has a second window, so the bench read lasts at least two weeks, and four with the fallback. If each of the 14 hashes has a complete proof inside the maximum delay, counted from the end of its day, and at EG-4 the person who repeats the gate run verifies the 14 proofs with a tool QWATT did not supply, the ledger anchor is dropped for `ENV-C`, with its account, service keys, co-signing, validity rule, succession and reset drill. If not, both anchors are kept for `ENV-C` and the record says what failed. Neither the existence of the code nor any condition of the funding programme is a criterion (AF-56): a testnet transaction sent for a programme deliverable after the anchor is dropped is no part of the evidence | None during the pilot. At EG-6 the test on the pilot's own checkpoints is PC-6, and a failure fails the pilot |
| Existing Soroban contract | **Retire**, by the steps of CH-04, for the founders to authorise and send. Not kept as a frozen experiment, not redesigned. The repository gives 7 January 2027 as the end of the current run (`QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:97`). The project expects the two statement records to stay readable until about 25 January 2027 (doc 02 §8); nothing is done to extend them | All five conditions of doc 09 §4.2 hold, starting with an outside organisation that states in writing that it will read or write contract state with its own key. That would be a new design under a new decision record, not a revival |
| Legacy testnet assets | Retire, by the steps of CH-04. The asset of the current contract already has a locked issuer and nothing held (doc 02 §8). A testnet reset will remove all of it, and is not relied on | None |
| `stellar.toml` | Correct. Remove the August account pair and asset, or mark them as legacy; replace the description that says anchoring is "in preparation"; list the anchoring account in use (`QWATT:.well-known/stellar.toml:11-14`, `:30-38`) | None |
| Testnet or mainnet | Testnet wherever the ledger anchor is used. Testnet shows that the mechanism works; it shows nothing about permanence, because one organisation runs it and resets it [R7:D2]. Mainnet is not proposed. If the founders later want it, it carries checkpoint hashes only, with no unit, asset or contract, after EG-9 and their explicit authorisation | EG-9 passed and both founders authorise in a signed decision record |
| Accredited time-stamp | Not built. The second anchor is described as a time-stamp from a public service, never as an accredited or qualified one. Whether a time-stamp from a provider accredited under Ley 19.799 [R7:T11] (snippet-level, TO VERIFY) would add evidential weight in Chile is a question for counsel at EG-3 | Counsel answers that evidential use needs one. Then one RFC 3161 provider is added as a further anchor |

## 7. Smallest credible physical pilot

Nothing in this section exists. No site, installer, laboratory, witness, adviser, reviewer or holder is engaged.

**Hardware.**

| Item | Requirement |
|---|---|
| Site | One PV-only installation (configuration C-1 of doc 13 §5.1), owned by neither founder nor a relative or household member of one. Non-residential unless counsel has answered EG-3 for a home. Twelve months of electricity bills based on actual readings, which the owner agrees to give to the reviewer. The owner agrees to admit the reviewer on a date the reviewer chooses, without telling QWATT (doc 13 §5.1, S-5) |
| Generation meter | One type-tested AC meter with a declared class, its own cumulative register, a display that shows that register, a documented register map and a readable serial number. Type-test document and register map obtained before purchase |
| Second source | The site's inverter, read through its local port |
| Gateway | One small computer with an encrypted key file, spool storage, a clock with holdover and an uplink. No secure element |
| Enclosure | Sealed enclosure for meter and gateway; numbered seals; a seal register |
| Not needed | DC meter, current transformers on battery or load, irradiance sensor, a second meter |

**Parties and what each signs.**

| Party | Signs | Independence required |
|---|---|---|
| Site owner (declarant) | Site agreement with consent; claim-status declaration per period | Not a founder, relative, employee or contractor of QWATT |
| Installer authorised by SEC | Installation record | External |
| Commissioning witness | Commissioning record, seal register, first display reading, clock offset, load-test record, and a statement of who engaged and paid the witness | Independent of QWATT and of the owner. Without the witness, or without the reviewer's inspection without notice, the tier is T2 |
| Calibration laboratory | Certificate for the meter's serial number | Accredited for the quantity. Its quotation is required before any purchase (EG-5 (a)); its certificate is a condition of T3 only |
| Criteria adviser | The hash of the criteria file, before commissioning | Outside QWATT; does not write the opinion |
| Reviewer | One inspection without notice to QWATT: display, seal and serial numbers, conductors; close-out display reading; recomputation; site energy balance; opinion | Outside QWATT; did not advise on the criteria |
| Trust-root holder | Weekly receipts for the trust roots, the criteria hash, each day's checkpoint hash and the document hashes outside parties send | Outside QWATT; neither the adviser nor the reviewer; may be counsel, if counsel may confirm a receipt to a third party (CH-06) |
| Author of the sealed vectors | The vector set, the hash of its expected results and a note on the first run (EG-4) | Outside QWATT; engaged before writing; may be the adviser |
| Chilean counsel | The opinion of EG-3 | An independent professional, paid by QWATT; may hold the trust roots |
| Persons of the two single acts | The record of the signature attempt (EG-1 (b)); the note on the repeated gate run (EG-4) | As EG-4 requires. May be one person, and any outside party of this table |
| The two founders | Enrolment and device-event records, lot proposals and approvals, hold resolutions, key and restore records, package manifests | None. Labelled `two-party`, `internally reviewed` |

**Combinations.** Only those the last column names. Owner, installer, laboratory, witness, adviser, reviewer and counsel are seven distinct parties; a separate holder, a separate vector author and two persons for the single acts make eleven.

**What the founders may not sign.** The commissioning record, the seal register, any display reading, a clock-offset measurement, the load-test record, the approval of the criteria, the opinion, the owner's declaration, and the lifting of stop rules ST-3 to ST-6. They may not waive the inspection without notice or be told its date.

**Duration and floor of evidence.** At least 15 and at most 26 weeks of operation after commissioning, the floor and ceiling of doc 13 §5.6. The period must contain two complete billing periods of the owner's bills; if the ceiling is reached with fewer, the pilot fails (doc 13 §5.11, FC-C5). The billing cycle and reading dates must therefore be known before commissioning: a two-month cycle can need the whole 26 weeks (doc 13 §5.6). It must contain at least four display readings by the witness or the reviewer, giving three closure spans: commissioning, the inspection without notice, one further visit and close-out. The adviser may raise these figures in the criteria file and may not lower them. The floor is restored because the hypothesis is tested once per closure span and the energy balance once per billing period: fewer of either is fewer independent tests.

**Independent reference.** The meter's own display register, read and photographed by a person who is not a founder. It is independent of the gateway, the pipeline and the founders. It is not independent of the meter. Two weaker references support it: the load test at commissioning, where its reference instrument qualifies (CH-07), and the reviewer's site energy balance from the owner's bills.

**Acceptance criteria.** All must hold. Each depends on something the founders do not control, which is why none can be met by construction.

| ID | Criterion | Outside element it depends on |
|---|---|---|
| PC-1 | For each span between two consecutive display readings, the difference of the readings and the sum of QWATT's interval energies over the span, in every state, differ by no more than one display step plus the energy of the two slots that contain the reading times (the bound of AF-11). The energy of the span that is not in an approved lot is stated beside the result. There are at least three spans, and one is bounded by the reading of the inspection without notice | Reading by a non-founder |
| PC-2 | The reviewer's recomputed total for every lot equals QWATT's, in mWh, using a tool QWATT did not write | Reviewer |
| PC-3 | The share of slots without a valid boundary reading is at most the ceiling in the criteria file (placeholder 5 %; the adviser sets it) | Criteria hash signed beforehand |
| PC-4 | The gateway clock offset measured at each visit is within the limit of CH-07 | Witness or reviewer, with an independent time source |
| PC-5 | In the inverter-off test at each visit the register advances by at most one step and QWATT's intervals for those slots are zero | Witness or reviewer on site |
| PC-6 | Every exception record is in the package. Every checkpoint hash in the package is in the holder's receipts, the same from both hosts, and has a complete second-anchor proof that the reviewer has verified with a tool QWATT did not supply. A day delivered late, or a proof later than the delay of section 6.2, has its missed-anchor record, and the opinion counts them | Holder; reviewer |
| PC-7 | The criteria file hash in the package equals the hash the adviser signed and sent to the holder before commissioning | Adviser and holder, two different parties |

A "visit" is arranged with QWATT; the inspection without notice is not one. At the inspection the reviewer reads the display, checks seals, serial numbers and conductors, and operates no equipment: PC-1 applies, PC-4 and PC-5 do not, and the clock is never measured without notice.

**Failure criteria.** Any one fails the pilot, and only the reviewer's written opinion can find otherwise.

| ID | Failure |
|---|---|
| PF-1 | A display closure outside the bound of PC-1 without a recorded physical cause the reviewer accepts |
| PF-2 | The outside recomputation differs, or cannot be completed from the delivered material |
| PF-3 | A load-test result outside the limit of CH-07, item 9, with any reference |
| PF-4 | A broken seal or a replaced device with no device event recorded before the next lot approval |
| PF-5 | A lot approved by one person, or any signature the named person did not make |
| PF-6 | A checkpoint hash in the package that differs from the holder's copy |
| PF-7 | A criterion or deciding parameter changed after commissioning without the adviser's signature |

**What the pilot will not show.**

- That the meter is accurate, beyond what its type test and calibration certificate state.
- That the energy is renewable in any legal sense, who holds its attribute, or that no claim was made elsewhere.
- That any scheme, issuer, registry, verification body or buyer would accept or pay for the evidence.
- That the method works on a battery or hybrid site, on a second site, or at scale.
- That the system resists an attacker at the site: a device on the bus that answers for the meter, or a meter that is wired wrongly, changes the display too.
- That short daytime omissions inside a coarse interval are found; no active rule detects them.
- That the clock was right between visits. The meter has no clock of its own, and a shift of the gateway clock inside the limit moves energy between slots without changing any total.
- Anything about emissions.

**What of doc 13 remains valid.** Section 5.6 gives the disposition. Also kept: stop rules ST-1 to ST-8, the site criteria other than ownership, the commissioning steps, and the list of statements a passed pilot does not allow (doc 13 §9), tightened by section 9.1.

## 8. Governance and independence

| Topic | Version 2 position |
|---|---|
| Third signer | Not part of Version 2 anchoring (CH-12). For the existing testnet accounts the only accurate description is: a third anchoring key, held by a person outside the team whose name the repository does not record, signed two drill transactions on throwaway accounts (6 Nov and 18 Dec 2026) and no anchor of a counted run; the third governance key of the December 2026 deployment is a different key and has signed nothing. The founders are asked to decide study FD-05 as "reword". An outside signer returns only with a holder named with consent, nominated by neither founder alone, who verifies by its own run before signing and whose refusals are published (EG-7) |
| Technical verifier | The other founder, for work the first proposed. Labelled `internally reviewed`. Never described as independent |
| AI assistant in authorship | Disclosed in every package manifest and every study document. Until EG-7 every statement about tests carries "code and tests were written by one AI-assisted process" |
| Conflicts | The register of doc 11 §8 stands, with a new row for funders and awards: programme, amount band, deliverable conditions, who assesses them, any tie to the ledger choice |
| Elsewhere | Key custody and continuity: CH-12. The assistant in operations and the review of code: CH-10. The legal person: CH-06 |

| Key | Holder | Storage | What its signature means |
|---|---|---|---|
| Gateway device key | The device, enrolled at commissioning | Encrypted file on the device | This device image sent this segment. Raises no tier |
| Personal approval key, two | Each founder | Touch-required hardware security key | This person approved this digest |
| Anchoring service key, two, where the ledger anchor is kept | Each founder's host | Encrypted file, unlocked by the founder at service start | This host's service agreed to anchor this checkpoint hash |

**Checks an approver makes without the assistant and without the proposer's files (CH-10).**

| Act | Check before signing |
|---|---|
| Lot approval or rejection | The approver runs the verifier on their own machine against the raw store, not against the proposer's output, and compares period, total and tier with the fields the tool decodes from the digest |
| Hold resolution | The approver reads the rule decision and the readings of the held slots through their own query |
| Correction | As for a lot, for both lots; the approver reads the stated reason |
| Key record and account succession | The approver reads the public key on the device or host concerned, not from a message |
| Package manifest | The builder runs the verifier on the built package before signing; the other founder repeats the run before delivery |
| Merge to `main` | The approver reads the change in the source-control interface under their own account |

These checks are a person's own acts. Nothing technical shows that one was made; a signature shows the touch, not the reading.

**Minimum outside participation, without which a statement must not be made.**

| Statement | Must not be made without |
|---|---|
| "Measured at tier T3" | The five conditions of CH-07, item 2, met for the lot's period |
| "Signed by" or "witnessed by" a named outside party | That party's own delivery of the document or its hash to the holder or the reviewer (CH-09) |
| "Externally reviewed" | The reviewer's signed opinion naming the objects examined, with published terms and declarations of relationships |
| "Changes after anchoring would be detectable by a party outside QWATT" | A trust-root holder with receipts covering the whole period |
| "The site is not owned by the operator" | The owner's signed agreement and declaration of relationships |
| Any statement on the legal standing of a record or declaration | Counsel's written opinion |

## 9. Claims

### 9.1 What may be stated at each stage

Each stage adds to the one before. A statement in the right-hand column stays forbidden at that stage whatever the tests show.

| Stage | May state | May not state |
|---|---|---|
| Today | A testnet prototype checks simulated solar readings with deterministic rules and anchors batch hashes on Stellar testnet with the two founders' keys. The published checks can be run again on the published data, except those that depend on the private contract repository. No hardware is installed. The code and its tests were written with an AI assistant and tested only by the project | "Counted once" or "no double counting" without "within one QWATT record set". "Independent" signatures or verifier. "2-of-3" as an outside check. Anything about a physical meter, renewable origin, certificates or emissions. Continuity of operation. "External review" |
| After `ENV-A` (EG-4) | The Version 2 core reproduced expected results on synthetic data with injected faults, against a sealed vector set written by an outside party. Without that set EG-4 is not passed and this stage is not reached: the only wording allowed stays "tested against in-house vectors only" | Anything about physical measurement or about data from a real site |
| After `ENV-B` (EG-4) | The same rules ran on a named historical dataset, labelled as replay, with counts of intervals and rule outcomes | A tier above what the dataset's source supports. Live operation |
| After `ENV-C` (EG-6 passed) | At one site and over a stated period, recorded totals matched the meter's display within a stated bound, and a named role outside QWATT recomputed them. Tier, opinion and the fact that the founders chose and paid the outside parties are stated alongside | Accuracy beyond the meter's documents. "Verified" without saying by whom and how. Suitability for any scheme. Anything about other sites. Emissions. "Audited". "Prevents double counting" |
| After an external technical review (EG-7) | The verifier and the ingestion path were reviewed by a named role for a stated scope, with the findings published | "Audited", "secure", or any wording that suggests assurance under a standard |
| After a registry or issuer relationship exists (EG-8) | Exactly what that party's written statement says, quoted with its date and scope | Recognition, accreditation or authority of any kind. That a QWATT record is an environmental attribute instrument. Anything the statement does not say |

At every stage the following stay excluded: calling a QWATT record a certificate or a credit; "immutable"; "guarantee"; any price, investment or sale content.

### 9.2 Corrections recommended to the public site and the repositories

These are recommendations to the founders. The study changed none of these files. Line numbers are those of the basis commits. On 2026-12-31 the files served by the live site had the content of the basis commit, so the deployed pages named below carried these lines on that day (doc 02 §9). Which commit the hosting service built from is TO VERIFY (TV15-01).

| # | Path | Correction | Finding |
|---|---|---|---|
| 1 | `QWATT:index.html:82`, `:132` | Scope or remove "Every watt-hour, counted once." and "No energy counted twice." A form that is true today: "Within one QWATT record set a range is recorded once. Simulated input." | AF-07 |
| 2 | `QWATT:index.html:130`; `QWATT:como-funciona.html:64` | Replace "Two independent signatures" and "independent verifier" by "two signatures, one per founder" | AF-07 |
| 3 | `QWATT:constancia.html:64` | Remove the sentence on who a range of energy belongs to. Retire the page with the contract | AF-07, AF-05 |
| 4 | `QWATT:.well-known/stellar.toml:11-14`, `:30-38` | As decided in section 6.2 | AF-05 |
| 5 | `QWATT:mining-rig/README.md:3-8`; `QWATT:docs/VERIFICATION-MODEL.md:174-175`, `:191`, `:196-211` | A superseded notice at the top of each file, or removal from the default branch | AF-05 |
| 6 | `soroban:README.md:64`; the contract's public names | A closing note: the unit "1 QWATT = 1 MWh" was an experiment, is retired and represents nothing | AF-05, AF-84 |
| 7 | `QWATT:protocol/gates.spec.json:12-20` | Remove the `issuance` block at the next specification version | AF-05 |
| 8 | `QWATT:piloto.html:333-342`, `:354-358` | Replace the four-week plan and its success list by a pointer to the reduced pilot and its criteria | AF-86 |
| 9 | `QWATT:instaward-2.html:148` | Rename "Outside review" to "outside reproduction of three checks", say that it is not a review of the system, and publish the person's declaration of relationships with the note | AF-86 |
| 10 | `QWATT:ops/site.test.js:373` and the scope of the wording test | Add the missing terms. Cover `docs/`, `mining-rig/`, `.well-known/` and the contract repository | AF-78 |
| 11 | `QWATT:whitepaper.html:126-128`; `QWATT:terminos.html:151`; `QWATT:README.md:17` | Remove the unsourced sentence on certificate registries; correct "no page signs transactions"; remove the link to the August README. Listed in doc 02 §9 | AF-78 |
| 12 | `QWATT:ops/outside-check.js:25-26` | Exit non-zero when no account is configured, and run on a scheduler outside the monitored hosts | AF-33 |
| 13 | `QWATT:ingest/lib/normalize.js:199`, `:218`; `QWATT:live/run.js:43-45` | The fix-first items of CH-13 | AF-81 |
| 14 | `QWATT:anchor/signer.js:9`, `:65`, `:88`; `QWATT:docs/RUNBOOK.md:46-47` | Signing through a key unlocked by the founder at service start; no assistant session on that host meanwhile | AF-25 |
| 15 | `QWATT:ops/keys-policy.test.js:197`; `QWATT:docs/THIRD-SIGNER.md:62` | Use the description of section 8. Drop the rule that keeps the signer unnamed, or stop presenting the key as an outside element | AF-53 |
| 16 | `QWATT:WRITEUP.md:57` and the approval records | State the assistant's part in operations wherever a control is described. Approvals become the approver's own signature | AF-16 |
| 17 | Both repositories, branch settings | Protect `main`, require the other founder's approval, let CI gate merges | AF-16, AF-83 |

### 9.3 Corrections already made in the study folder

These were made by the study's editor and checked for this document by reading the files.

| Correction | State |
|---|---|
| Doc 19 is generated by `tools/gen-doc19.py`; its fixed text was rewritten in §1.2, §1.5, §2.1, §2.3 and §4.1 | Done and verified: a snippet is defined as text written by the search tool; §1.5 states who did the research and checking; §2.1 shows no source opened for the scheme, the registries and the Chilean energy bodies; §2.3 and §4.1 separate 35 confirmations with a text opened from 23 on search summaries only |
| `working-papers/README.md` carries the same disclosure | Done and verified |
| A `README.md` index for the folder with a study-level authorship statement | Done and verified: its section 1 states authorship, limits and reading order, and every document it lists exists. The index was added before the third reading (Annex A.7) and completed after it |
| An "Authorship" row in every header (docs 01 to 19); the "Version 2 disposition" row in the eleven Version 1 design documents; "Reviewed in doc 14" in the header of doc 04 | Done, in part before the third reading (Annex A.7) and completed after it; verified by text search |
| Doc 03 §1.3 gives the confirmation counts of doc 19 §4.1 | Done: 35 confirmations name an opened text, 23 rest on search summaries only |
| The complete `npm test` chain under the Node version CI pins (AF-41) | Run by the editor on 2026-12-30 on a separate full-history clone at `78e8e3c` under Node v24.14.1: exit 0 (doc 02 §5; its TV02-15 is closed) |
| All 168 published batches of the seven-day run compared field by field with their offline replayed twins (AF-41) | Run by the editor on 2026-12-30 on the batches of the project's public evidence repository at commit `ae499a2`: in the 1,986 intervals no field other than `clock_skew_s` differs; the interval root, the batch hash and, from the second batch on, `prev_hash` differ as a consequence (doc 02 §6; its TV02-14 is closed). Both results were read in doc 02, not repeated |
| The live site compared with the basis commit (AF-41) | Run by the editor on 2026-12-31, one day after the study date and after the third reading (section 13.3): of the 209 files that a deployment of `78e8e3c` would serve, 208 were served at `https://qwatt.org` with the content of the commit, none with a different content, and `package.json` answered 404 (doc 02 §9; its TV02-01 is answered for content). The hosting record was not read and no page was rendered in a browser |

The fourth check of AF-41 is open (section 3): no counsel has been consulted. Doc 19 was regenerated after docs 16 to 18 and doc 01 were written or revised; the corrections of section 13.3 came later and cite no source that was not cited before. The check table of the folder index was regenerated after those corrections; it holds for the files as they then stood and is regenerated after any later edit (doc 16 §5, BL-020).

**What the Version 2 scope rests on (AF-57).** An unchecked snippet-level fact is assumed unreliable until the text is read. The table shows that the BUILD NOW scope survives if every such fact is wrong, because it uses them only as reading tasks or as questions.

| Element of Version 2 | External facts it uses | Retrieval status | If the fact is wrong |
|---|---|---|---|
| Five modules, lots by period, fourteen rules, private delivery | None | Repository and study documents only | Not affected |
| Daily anchor on testnet, described as resettable and as kept one year by the hosted history service | [R7:D2], [R7:D11], [R7:D5] | Fetched | The description and the fee figure change; the design does not, because the second anchor and the holder carry the time bound |
| Second anchor | [R7:T1] fetched; [R7:T7] (snippet-level, TO VERIFY) | Mixed | The spike of EG-4 decides the mechanism (TV15-08) |
| No statement that an anchor is an accredited time-stamp | [R7:M1] (from memory, TO VERIFY); [R7:T11] (snippet-level, TO VERIFY) | Unread | If wrong, a claim could be wider. None is made before counsel answers at EG-3 |
| Non-residential site until counsel answers | [R1:F1] fetched; [R1:S36], [R1:S37] (snippet-level, TO VERIFY) | Mixed | The plan assumes the stricter law is in force, so an error on the date changes nothing |
| Everything facing a scheme, a registry or a carbon factor | The sources of the EG-1 and EG-8 lists | Snippet-level or from memory | Deferred: nothing is built on them before EG-1 and EG-8 |

## 10. Evidence gates

A gate is passed when the listed evidence exists and the named party has confirmed it. No gate is passed on the founders' statement alone. Where the founders produce the evidence (EG-1, parts of EG-4, the authorisation in EG-9), the table names what a reader outside QWATT can check without asking them, and which outside party later confirms it. The act of an outside person who performs a function for the pilot or for a gate (section 7) counts only if that person's engagement and declaration of relationships are dated before it. A party that is only asked a question, as in EG-2 or for a nomination, is not bound: its answer counts on its own confirmation. EG-1 and EG-5 carry lettered sub-conditions. The order is fixed: the reading may start at once, and with it the one fix-first item that is itself a control, `npm test` on a clean clone made equal to CI; the other fix-first work of CH-13 starts after the first five items of EG-1 (b); no outside party other than counsel is approached before EG-1 (a), the person before whom the signature attempt of EG-1 (b) is made included, so that unless that person is counsel the other fix-first work waits in practice for EG-1 (a) as well; the core build starts after EG-1 (a), (b) and (c); no pilot hardware other than the bench meter is bought before EG-5 (a), which needs EG-3 and EG-4. EG-1 and EG-2 form the exit of roadmap Phase 0; doc 16 §2.1 places the gates on the phases.

| Gate | Stands before | Evidence that must exist | Who provides or confirms it | Stop or redesign condition |
|---|---|---|---|---|
| EG-1 | (a) Any enquiry to an outside party other than counsel. (b) The core build and, for its first five items, the fix-first work. (c) The core build; any scheme-related enquiry; any new public statement | **(a) Public record corrected.** The retirement steps of CH-04 done, each with its transaction hash; the founders' written decision on each row of section 9.2; the live site compared with the commit that carries the corrections, together with the hosting record of the deployed commit (TV15-01). The study made this comparison at the basis commit on 2026-12-31 (doc 02 §9), which passes no gate: for the gate the founders repeat it, with the same script, after the corrections are deployed. **(b) Controls on the build.** The assistant policy signed by hand, its scan committed with its hash (CH-10); `main` protected in both repositories; TV15-17 answered; the record of the signature attempt, signed by the outside person before whom it was made (CH-10); change records kept from here on; the founders' signed effort ceiling (CH-13); the funder row of the conflict register filled from the statements of work (TV15-11); the signed criterion for the ledger anchor (section 6.2), with the inventory of reused and new parts and an effort figure for each branch. **(c) Reading.** A reading log of the primary documents, each with date, address, file hash and the person who read it: the scheme's code [R8:S07] and country report [R2:S44] (snippet-level, TO VERIFY), its registrant and participant terms, registration and issuing forms, fee schedule and label criteria; the RENOVA terms and guide [R2:S1] [R1:S21] (snippet-level, TO VERIFY); the electricity-law articles on self-generation in the official text; Ley 19.628 [R1:F7] (opened on a third-party mirror, TO VERIFY), Ley 21.719 [R1:F1] and Ley 21.855 [R1:S36] (snippet-level, TO VERIFY); Ley 19.799 [R7:T11]; the low-voltage generation connection norm [R5:S69] (snippet-level, TO VERIFY); RFC 8785, RFC 6962 and RFC 8032; the ledger's sequence-number rule. The three RFCs and the sequence-number rule have no entry in the source register. Also: doc 19 regenerated; a note of what the texts change in this document; the founders' signed statement, document by document, of what they have read of the study and approve (CH-20) | The founders produce it, and they are not independent. What an outside reader can check: each text against its file hash in the published log; each retirement transaction on the ledger by its hash; the deployed pages against the repository; the published hash of the policy and the branch settings. Counsel at EG-3 is asked to confirm that the legal texts read are those in force, and the criteria adviser at EG-5 the same for the measurement texts; a text neither confirms keeps the label "read by the founders only" | A text contradicts an element Version 2 keeps: that element is redesigned before EG-2 questions are sent. A text cannot be obtained: what depends on it stays deferred. The attempt of (b) obtains a signature: the path is closed and the attempt repeated. Nobody outside will witness it: no fix-first work beyond the CI item, and no core build |
| EG-2 | Any work on B2; the decision to run the pilot as more than a method test | Written answers, or a record of no answer after a stated wait, to five questions put to the scheme's Issuer for Chile: the registry increment, the treatment of a remainder, the period rule, the quantity the scheme means (gross or net of site loads, AC or DC), and the evidence accepted where no settlement meter measures the generation, including whether the registrant's declaration allows a separate evidence record for the same energy (TV15-03). One conversation with a verification body and conversations with at least three possible payers, each summarised in a note the other party confirms. The founders' signed thresholds for "a need" and "a payer" (study FD-04), dated before the first conversation | The Issuer, the verification body and the payers, each by confirming its own note. Independent of the founders. A conversation whose note the other party has not confirmed does not count | The Issuer declines third-party evidence, and neither the body nor a payer names a need that existing records do not meet: the market path stops and the tooling stays open software. No payer meets the signed thresholds: B2 stops whatever the Issuer answers. A pilot then runs only as a method test, by an explicit founder decision |
| EG-3 | `ENV-C`; any data from a site; any public statement about a site | A legal person. Counsel's written opinion on the six questions of CH-06. A site agreement and an assertion template counsel has read | Chilean counsel. An independent professional, paid by QWATT | Counsel finds that a record or package could be a regulated instrument: nothing is published and delivery is redesigned. Counsel finds no basis for household data: non-residential sites only |
| EG-4 | Purchase of pilot hardware; commissioning | The fix-first list done. The five modules passing `npm test` on a clean clone under the CI version of Node. One run against the sealed vector set, whose author was engaged before writing; the set includes a package naming an invented party (CH-09). One test package per typed exception, giving the verifier output of section 5.4. A replay of a named historical dataset. The bench read of CH-07, item 10, with register and display in agreement over at least 1,000 register steps. The second-anchor spike against the criterion of section 6.2. Drills: restore with re-ingestion, gateway outage with back-fill from the spool. Where the ledger anchor is kept: the validity rule tried on throwaway testnet accounts, and a testnet reset with re-anchoring. The solar function checked (TV15-10) | The founders run it. The author of the sealed vectors, an outside party, confirms the one-run result against expected results committed by hash beforehand. A person who is not a founder, holds no QWATT key and is not a relative or household member of a founder repeats the run on a clean machine, verifies the second-anchor proofs with a tool QWATT did not supply, and signs a note of what help was given. The bench result is the founders' own and is labelled so until the witness reads the same meter type at commissioning | The sealed run fails: fix, then a new sealed set; no second attempt on the same set. No outside author is found: EG-4 is not passed, the founders cannot waive it, and results keep the label of section 9.1. The bench register and display disagree: change the meter or the adapter before any site |
| EG-5 | (a) Any purchase of pilot hardware other than the bench meter, and any other pilot spending except fees for these documents and for outside parties. (b) Commissioning | **(a) Procurement.** EG-3 and EG-4 passed, and four documents on file: the type-test document and register map of the named meter model; a written quotation from an accredited laboratory for that meter type; a written agreement with an installer authorised by SEC; a named site with a signed agreement. **(b) Readiness.** Signed engagements of witness, adviser, reviewer and holder, with declarations of relationships, the published nomination requests and their replies (CH-08). The criteria file hash signed by the adviser and sent by the adviser to the holder. The signature attempt of EG-1 (b) repeated against the hardware-key path, before one of the engaged outside parties, who signs the record (CH-10). A restore drill, from its paper backup, for each key held in a file. In both branches, the key-loss drill of CH-17: a personal key has no exportable backup and has a replacement drill by the procedure section 5.4 gives for a lost or exposed personal key; whether each person enrols a spare is left to the spike of TV15-12. The continuity note. Where the ledger anchor is kept: a new anchoring account and the succession part of the drill, including a case with an unknown compromise time | Each outside party by its own signature. Independent of the founders, chosen and paid by them | An outside function cannot be filled: no `ENV-C`; at most a field trial, capped at T2 and reported as internally reviewed. A document of (a) is missing, the laboratory's quotation included: nothing is bought |
| EG-6 | Any statement of the stage "after `ENV-C`"; a second site; any deferred rule or configuration | The reviewer's signed opinion on PC-1 to PC-7 and PF-1 to PF-7, stating the closure spans, visits and billing periods it rests on. The report of the inspection without notice, stating what notice was given and to whom. The reviewer's readings of the distributor's meter, or a statement that none could be made. The holder's receipts, obtained from the holder. The confidential package | The reviewer and the holder. Independent of the founders, chosen and paid by them | Any failure criterion: the pilot fails. Display and record disagree without explanation: measurement is redesigned before any outside approach. Recomputation fails: the statement that the checks can be run again is withdrawn until fixed and repeated |
| EG-7 | The words "externally reviewed" about software; an outside signer; preparation for assurance | An outside reviewer's report on the verifier, the ingestion path and the signing path. A recomputation of a second dataset from the published format with code QWATT did not write. A minimal check of log chain, checkpoint root and anchor written by an outside author. A security test by an outside tester. A review by one person with verification-body or metering experience of at least the governance and pilot texts, and an outside check of 20 repository citations of doc 02 (CH-20). Change records covering at least three months. A verification body's written statement of the engagement type it would offer (TV15-14) | Outside technical reviewers; a verification body. Independent | The review shows that the verifier accepts an altered package: verification statements are withdrawn. No body offers a scope: the ceiling stays `externally reviewed (non-accredited)` |
| EG-8 | Any B2 code; any registry-facing field; any public statement denominated in energy; any emission calculation or figure; matching; the web application | EG-2 with a stated need, EG-6 and EG-7 passed. A written statement from an issuer, registry or verification body of what it would accept and in what form. The primary text read for every rule to be implemented. Counsel's opinion extended to the new scope. For carbon: the Scope 2 Guidance [R4:M1] (from memory, TO VERIFY), the Corporate Standard and the official emission-factor publication in the reading log; a grid-import input; a practitioner's review of method and factor choice, dated before any figure reaches a party outside QWATT. For matching: a user who supplies consumption data, and the gaps of AF-75 closed in the specification: supply keyed by measurement point and hour, a site-level balance across consumption bases, a period-closing rule, a clock-quality flag on every hourly result, and worked vectors for every pass | That party, counsel and the practitioner. Independent | The party's statement requires a role QWATT cannot hold, such as an accreditation: the layer stays deferred |
| EG-9 | Any mainnet transaction | EG-6 passed. Counsel's opinion covers mainnet anchoring and confirms that no unit is involved. The retirement steps of CH-04 done and confirmed by a Horizon read. The succession drill repeated. A fee ceiling. Authorisation by both founders in a signed decision record, limited to checkpoint hashes, which states the funding programme's conditions and whether any payment depends on a mainnet step (AF-56). The criteria of doc 09 §8.1 are inputs | Counsel confirms the legal items; the reviewer's opinion of EG-6 is the evidence of a passed pilot; anyone can repeat the Horizon reads. The authorisation itself is the founders' decision, and it is where the funding relationship bears most directly, which is why the record must disclose it | Any item missing: anchoring stays on testnet |

```mermaid
flowchart TD
  E1["EG-1 Corrections, controls, reading"] --> E2["EG-2 Hypothesis"]
  E1 --> E3["EG-3 Legal and data"]
  E1 --> E4["EG-4 Synthetic and historical"]
  E2 -->|"need found, or founders continue as a method test"| E5["EG-5 Procurement, then readiness"]
  E2 -->|"no need and no payer"| STOP1["Market path stops<br/>tooling stays open software"]
  E3 --> E5
  E4 --> E5
  E4 -->|"no outside vector author"| INH["EG-4 not passed<br/>in-house vectors only"]
  E5 -->|"an outside function cannot be filled"| TRIAL["Field trial only<br/>T2, internally reviewed"]
  E5 --> E6["EG-6 Pilot result"]
  E6 -->|"fail"| RED["Redesign measurement or verifier"]
  E6 -->|"pass"| E7["EG-7 External technical review"]
  E7 --> E8["EG-8 Scheme-facing work"]
  E2 -.->|"a stated need is required"| E8
  E6 -->|"pass"| E9["EG-9 Mainnet anchoring<br/>founder authorisation"]
  E3 -.-> E9
```

Durations are relative and unverified. EG-1 (c) is two to three weeks of reading for two people working part-time, if the texts can be obtained; EG-2 is four to six weeks, most of it waiting for answers (doc 14, AF-31). The build up to EG-4 lies inside the planning range of CH-13. No date is promised for any gate.

## 11. Decision records affected

Doc 18 §3 holds the full text of each record and doc 18 §2.1 the index with titles. Every record, old and new, is a proposal until both founders sign it (AF-59). The change records of section 4 name the records they amend.

| Version 2 status | Records |
|---|---|
| Stands (4) | ADR-006, ADR-008, ADR-012 (subject to reading the RFCs at EG-1), ADR-014 |
| Amended (16) | The other records of ADR-001 to ADR-024 not listed in this table |
| Withdrawn (4) | ADR-002, replaced by ADR-025; ADR-007, replaced by ADR-026; ADR-017, replaced by ADR-030; ADR-018, deferred behind EG-8, where a new record would be needed |
| New in Version 2 (12) | ADR-025 to ADR-036 |

The amendments of section 13 change no status. They change the decision of the ten records below. Doc 18 was revised after the third reading and states that it follows this table (doc 18 §1.1); the auditor has not read it again (Annex A.7, NW-10).

| Record | Decision as amended by section 13 |
|---|---|
| ADR-009 | Database plus periodic anchoring: daily, with a mandatory second anchor and an outside holder; the public ledger anchor becomes conditional (ADR-027) |
| ADR-010 | One `manage_data` operation, two signers, no third key: applies only where the ledger anchor is kept |
| ADR-015 | T3 needs the five conditions of CH-07 (item 2). A lot takes the tier its evidence supports on its approval day and is never edited: T3 at once if all five exist then, otherwise T2 until a superseding lot with unchanged energy; T4 is not used |
| ADR-019 | No emission calculation before EG-8; the location-based method keeps its grid-import definition; conformance vectors only |
| ADR-027 | One checkpoint a day, agreed by both hosts before it leaves QWATT, is time-stamped by a second anchor that does not depend on the ledger and is sent the same day by each host to a trust-root holder who is neither the adviser nor the reviewer; the ledger anchor is kept for `ENV-C` only if the second anchor fails a criterion signed before the spike |
| ADR-028 | Where the ledger anchor is kept, the anchoring account has the two founders' service keys and no third signer, is described as founder-controlled, and is replaced only when a key is lost or exposed, by a succession recorded as a typed exception; where it is dropped there is no anchoring account |
| ADR-032 | The first physical pilot runs on a site owned by neither founder, on criteria hash-committed before commissioning, for at least 15 weeks and two billing periods, with one inspection without notice to QWATT and at least seven distinct outside parties; an outside reviewer's opinion decides its result |
| ADR-033 | The AI assistant holds no key and no role and operates neither host in either anchoring branch; the policy is signed by hand at EG-1 (b), then with each personal key once enrolled, and a signature attempt is witnessed before the core build; every approval is a touch-required signature by the person named |
| ADR-034 | Gates EG-1 to EG-9, with sub-conditions of EG-1 and EG-5 that place corrections before outside enquiries, controls before the fix-first work and the build, and procurement documents before any purchase |
| ADR-036 | As before, and an outside party's document is "cross-attested" only if the party itself delivered it or its hash to the holder or the reviewer |

Decisions the founders must take, which doc 17 §2 numbers and orders: the effort ceiling; the criterion for the ledger anchor; that no emission figure is computed or shown before EG-8; who holds the trust roots; authorisation of the retirement transactions; the thresholds for a need and a payer (study FD-04); the wording on the third signer (study FD-05); the legal person (study FD-10); the budget for outside parties (study FD-06); whether the contract repository is published as an archive (study FD-11); whether to run the pilot as a method test if EG-2 finds no need; whether each founder will administer one host by hand, without the assistant (CH-10); each row of section 9.2.

## 12. Remaining risks and open points

### 12.1 Risks that remain after Version 2, ranked

| Rank | Risk | Why it cannot be designed away |
|---|---|---|
| 1 | Nobody needs the evidence or will pay for it | Demand is a fact about other parties. Only their answers at EG-2 can establish it |
| 2 | The meter is wrong, mis-wired or manipulated, and every reference shares it | QWATT neither makes nor calibrates meters. A second meter would share the installer and the wiring and would double the hardware |
| 3 | The two founders can together sign anything | Two people cannot produce independence. The holder's copy narrows the window to about 30 hours and the second anchor to the delay of section 6.2; neither closes it |
| 4 | The outside parties are paid by the founders and, unless a body nominates them, chosen by the founders | The founders must ask two bodies to nominate (CH-08). None has been approached and none owes QWATT an answer |
| 5 | One AI-assisted process wrote the code, its tests, the study, the audit and this response | Two founders cannot supply a second author. Only outside review at EG-7 reduces it |
| 6 | The legal character of the records, of the legacy units and of site data is unknown | It depends on Chilean law as counsel reads it |
| 7 | A false declaration, or a claim made in another registry, is invisible to QWATT | QWATT has no access to other registries' records |
| 8 | A primary text contradicts an element Version 2 keeps | The texts were not read. EG-1 exists to find this early |
| 9 | Continuity: no on-call cover; one founder's absence stops approvals and anchoring | A two-person organisation can only fail safely |
| 10 | The legacy record persists: units under a lost key, testnet history, earlier wording in the repository history | The key is lost and public history cannot be recalled |
| 11 | The build exceeds its ceiling | The effort range is unverified and rests on AI-assisted authoring |
| 12 | Testnet is reset, the second anchor's service is unavailable, or the holder stops answering | Each is another party's service. The second anchor and the holder, with the ledger anchor where it is kept, reduce the chance that all fail together |
| 13 | A fault class with a deferred rule goes unnoticed: a stuck register, an unreviewed firmware change, a short daytime omission, a shift of the gateway clock inside the limit between visits | The thresholds have no basis before pilot data, and the meter has no clock of its own |
| 14 | The one pilot site can be identified by anyone who learns that a pilot is running | A single site cannot be hidden among others |
| 15 | Nobody outside will write the sealed vectors or witness the signature attempt, so EG-4 or EG-1 (b) stays unpassed | An outside person's act is the evidence |

### 12.2 TO VERIFY

| ID | Question | Who can answer |
|---|---|---|
| TV15-01 | TO VERIFY: does production serve the basis commit, and are the corrections of section 9.2 deployed? Answered for content on 2026-12-31: the files served had the content of the basis commit, so the corrections were not deployed on that day (doc 02 §9; section 13.3). What remains: which commit the hosting service built from, and the same comparison after the corrections are deployed | The founders, from the hosting record and by repeating the comparison |
| TV15-02 | Closed on 2026-12-30 by the editor's two checks (section 9.3; doc 02 §5 and §6) | Anyone can repeat both |
| TV15-03 | TO VERIFY: will the Issuer for Chile accept third-party evidence for generation no settlement meter measures, and does the registrant's declaration allow a separate evidence record for the same energy? | The scheme's Issuer for Chile; the scheme's secretariat |
| TV15-04 | TO VERIFY: do the keys of the two August issuer accounts exist, and who holds them? | The founders |
| TV15-05 | TO VERIFY: on what date does Ley 21.719 take effect? The official summary opened by the study gives 1 December 2026 [R1:F1]; a postponement to 15 October 2027 by Ley 21.855 is reported [R1:S36] [R1:S37] (snippet-level) | The official text; Chilean counsel |
| TV15-06 | TO VERIFY: is a class-declared AC meter obtainable in Chile whose display shows the cumulative register its protocol exposes, at a resolution small against a day's generation, with a published register map? | The manufacturer or its distributor; the bench test |
| TV15-07 | TO VERIFY: will an accredited laboratory in Chile calibrate that meter type, and with what lead time? | A laboratory; the national accreditation body's directory |
| TV15-08 | TO VERIFY: do public OpenTimestamps calendars and offline verification suit a daily checkpoint [R7:T1], or is an RFC 3161 provider needed? What Bitcoin data does an offline check need, and how long until a proof is complete? | The founders, by a spike |
| TV15-09 | TO VERIFY: what is the ledger's sequence-number rule, as documented, on which a single-history check may rely? | The ledger's documentation, read at EG-1 |
| TV15-10 | TO VERIFY: how accurate is the solar-position function behind rule DQ-010? | The founders, against a published ephemeris |
| TV15-11 | TO VERIFY: what are the funding programme's deliverable conditions, who assesses them, and is there any tie to the ledger choice or to the third signer? | The founders, from the statements of work |
| TV15-12 | TO VERIFY: can a touch-required hardware security key produce the signature the envelope format needs, through the command-line tool, on both founders' machines? Should each person enrol a second key as a spare? | The founders, by a spike |
| TV15-13 | TO VERIFY: is anyone willing to act as witness, criteria adviser, reviewer, vector author or trust-root holder, or to witness the signature attempt and repeat the gate run, at a cost the founders accept, and will counsel hold the trust roots? | The candidates; the founders |
| TV15-14 | TO VERIFY: what type of engagement would a verification body in Chile offer for this subject? | A verification body; the national standards institute |
| TV15-15 | TO VERIFY: does adding a meter at the inverter output of an existing installation need a declaration or a given class of installer? The sentence at `QWATT:piloto.html:309` has no source | SEC; an authorised installer |
| TV15-16 | TO VERIFY: which official emission-factor series, covering which gases, applies to a location-based calculation for Chile? | The publishing ministry's text; a greenhouse-gas accounting practitioner |
| TV15-17 | TO VERIFY: under which account does the assistant operate each host today, and can that account read a key file or control a signing service (doc 11, TV11-06)? | The founder who operates each host |
| TV15-18 | TO VERIFY: when did the recovery words of the key exposed on 7 Dec 2026 first become visible to another party, and to whom (doc 11, TV11-21)? | The key holder |
| TV15-19 | TO VERIFY: what do the laboratory, the installer, the witness, the adviser, the vector author, the reviewer, the holder and counsel charge? No quotation exists, so the break-even of CH-01 and the budget decision (study FD-06) cannot be made | The candidates, by written quotation |
| TV15-20 | TO VERIFY: what interval or billing data does the distributor give a customer on request, and may a third party read the display of the distributor's meter with the owner's consent? | The distributor of the chosen site; SEC |
| TV15-21 | TO VERIFY: will any body the founders do not control nominate a criteria adviser or a reviewer? | The bodies asked, by written reply |
| TV15-22 | TO VERIFY: is a salted commitment or a checkpoint hash derived from a household site's data personal data, and does deleting the data and the salt answer an erasure request (doc 09, TV09-18)? | Chilean data-protection counsel |

## 13. Amendments after the auditor's reading

The amendments of section 13.1 were made after the reading in Annex A, which states each point (A.2 and A.4), and are assessed in Annex A.6. Those of section 13.2 were made after that second reading and are assessed in Annex A.7. Section 13.3 lists the editorial corrections made after the third reading; no reading assesses them.

### 13.1 Points raised by the first reading (Annex A.2 to A.5)

| Item | What was changed and where, or "Not changed" with the reason, the risk accepted and who decides |
|---|---|
| NW-1; AF-28, AF-72, AF-77 | No emission calculation is built before EG-8. The method keeps the grid-import definition of doc 07 §3.1, with conformance vectors only. That decision joins the list of section 11. CH-16; sections 2, 3, 5.2, 5.5 to 5.8, 10 (EG-1, EG-8) and 11 |
| NW-2; AF-12, AF-14 | One inspection by the reviewer without notice is a condition of T3 and of a pass, and nobody can waive it. CH-07 (item 2), CH-08; sections 5.6, 7, 8 and 10 (EG-6) |
| NW-3; AF-14, AF-45 | One load-test rule, with a limit for each kind of reference and the register named; the contradicting sentence is removed. CH-07 (item 9), CH-08; section 7 (PF-3) |
| NW-4; AF-24 | "Cross-attested" only where the party itself delivered the document or its hash to the holder or the reviewer; otherwise "operator-recorded". What the verifier can and cannot show is stated; the sealed set holds an invented party. CH-09 (item 3), CH-11 (item 5); sections 5.1, 5.4, 8 and 10 (EG-4) |
| NW-5; AF-23, AF-63 | Succession is the fifth typed exception, used only on loss or exposure, with its record, verifier output and announcement through the holder and the feed (table in section 5.4). Two rewrite mechanisms are counted as removed, not three. CH-11, CH-12; section 3. Not changed: no rotation period for service keys (section 3, AF-63). Decides: the founders |
| NW-6; AF-21, AF-56, AF-69 | The second anchor's proof, checks and trust assumptions are stated. One criterion, signed before the spike and applied at EG-4, drops the ledger anchor for `ENV-C`. Code and funding are excluded as reasons; the funder row is due before the criterion is signed (EG-1 (b)). CH-11; sections 2, 5.1 to 5.5, 5.7, 6.1, 6.2 and 10. Open: the inventory and two estimates, owed with the signed criterion (EG-1 (b)). Not changed: mainnet is not put to the founders before EG-9 (section 3) |
| NW-7; AF-10, AF-16, AF-50 | Sub-conditions EG-1 (a), (b), (c) and EG-5 (a), (b). An outside person's engagement and declaration precede any act a gate relies on. Without an outside vector author EG-4 is not passed. CH-04, CH-09, CH-10, CH-18; sections 9.1 and 10 |
| NW-8; AF-52 | Restored: 15 to 26 weeks, two complete billing periods, at least four display readings. The adviser may only raise the figures, and the opinion reports them. Section 7; CH-08; section 10 (EG-6) |
| NW-9 | The holder is neither adviser nor reviewer. The hash goes to the second anchor and the holder daily; the interval that remains is about 30 hours for the holder's copy. CH-11; sections 2, 7 and 12.1. Risk accepted: the smallest set of outside parties needs counsel to hold the trust roots. Decides: the founders |
| NW-10; AF-29, AF-59, AF-61 | Promises are replaced by references to docs 16, 17 and 18, which are unsigned drafts; doc 16 §5 holds the build list and sizes; the ceiling is an EG-1 (b) item. Section 11 is cut to statuses and changed decisions; repetition is cut from sections 2, 3, 5.5, 7 and 8. Not changed: this document stays longer than the specification it proposes. Risk accepted: the maintained set stays large. Decides: the founders, by commissioning the specification |
| AF-05, AF-07 | Retirement stands before any enquiry to an outside party other than counsel (CH-04; EG-1 (a)). The wording joins counsel's second question (CH-06) |
| AF-06, AF-26 | Ley 19.628 and the scheme's registrant and participant terms join EG-1 (c); the carbon texts move to EG-8 with the Corporate Standard; the log names the person who read (CH-05). Nothing is read: the two gates own the evidence |
| AF-13 | The reviewer reads the distributor's meter at the inspection and at close-out, or the opinion says the balance rests on bills alone. CH-07 (item 11); EG-6 |
| AF-13, AF-15, AF-55, AF-57, AF-68, AF-88 | Not changed in the parts section 3 does not adopt, for the reasons and with the risks given there; an outside stage for a dispute (AF-15) would also need one more outside party. Decides: the founders |
| AF-19 | Section 5.6 gives the authorship line and the doc 04 header, which the editor finished applying after the third reading (section 13.3). Open until an outside person reads the set (EG-7) |
| AF-20 | Aligned by the editor; recorded in section 9.3 |
| AF-41 | Two were run by the study's editor on 2026-12-30 and are recorded in section 9.3; TV15-02 is closed. The third, the live site against the basis commit, was run on 2026-12-31 (section 13.3); its repeat after the corrections is an item of EG-1 (a). One remains: counsel on the legacy assets (EG-3). CH-17 |
| AF-47, AF-75 | A fifth question in EG-2, with no answer yet; the gaps are listed in EG-8 |
| AF-62 | Both are added to the rule and to its trial. CH-11 (item 4) |

### 13.2 Points raised by the second reading (Annex A.6)

| Point | What was changed and where, or "Stays open" with what decides it and who |
|---|---|
| 1 | Both hosts must agree before a hash leaves QWATT, each sends it to the holder, and both founders sign the weekly receipt. CH-11 (items 5 and 7), CH-12; sections 2, 5.2 to 5.4 and 11. Stays open: where the ledger anchor is dropped no key signs a daily message. Decides: the founders, when they sign the criterion |
| 2 | PC-6 requires a complete second-anchor proof of every checkpoint, verified by the reviewer with a tool QWATT did not supply. Sections 6.2 and 7 |
| 3 | A maximum delay of 48 hours and four verdicts; the 30 hours are the holder's copy. CH-11; sections 5.4, 6.2 and 12.1 |
| 4 | The criterion names the hash, the 14 days and the order. Section 6.2 |
| 5 | The weekly receipt is the only acknowledgement; a day not delivered is a missed anchor, which PC-6 counts; counsel has a sixth question. CH-06, CH-11 (item 5); sections 5.4, 7 and 10 (EG-3). Stays open: a miss is seen up to a week late. Decides: the founders and the holder, in the holder's terms (EG-5 (b)) |
| 6 | Nine functions, two single acts, seven to eleven distinct parties, and the combinations. Sections 2, 5.1, 7 and 11; TV15-13 |
| 7 | The rule binds persons who perform a function, not parties asked a question. Section 10 |
| 8 | The quotation is required; the exit is deleted. Sections 7 and 10 (EG-5) |
| 9 | A lost or exposed personal key does not sign its own record; one test package per typed exception. Sections 5.4 and 10 (EG-4) |
| 10 | A lot takes the tier its evidence supports on its approval day: T3 if all five conditions exist then, otherwise T2 until a superseding lot (section 13.3); PC-4 and PC-5 do not apply at the inspection. CH-07 (item 2); sections 7 and 11. Stays open: the clock is never measured without notice. Decides: the founders, as a risk accepted |
| 11 | The fix-first work follows the first five items of EG-1 (b), the CI item excepted. CH-10, CH-13; sections 10 and 11 |
| Minor | CH-07 (item 9): no certificate, no load test. CH-16: the vector file names its author and is marked. EG-8 lists the gaps of AF-75. Section 7: the billing cycle is known before commissioning |
| Section 3 | Six rows re-marked "Accepted in part", in agreement with the auditor: 74 findings accepted in full, 16 in part |
| Length | Paid for by cutting repetition: the column of section 13.1 that restated Annex A, summaries in section 3 that repeated their change record, and sentences that repeated a gate or another section. No rule is removed |

### 13.3 Editorial corrections after the third reading

The study's editor made these corrections after the reading in Annex A.7, and the auditor has not read them. Docs 16, 17 and 18 were brought into line with sections 1 to 13 by their own reviewers after A.7, so what Annex A says about the state of those three documents describes an earlier state. The first corrections were the authorship row in this document's header and three statements about the study folder: two in section 9.3 (the folder index; the residue on doc 19) and the sentence on doc 18 in section 11. Those first corrections change no design, gate, criterion, status or count. The corrections in the table settle wording, among other places in the evidence of EG-1 (b) and EG-5 (b); none adds a component, a table, a key, a gate or an outside party, and none changes a status, a count of findings or a verdict. The last row records a check made on 2026-12-31 and the changes of wording that follow from it.

| Point | What was changed and where |
|---|---|
| How T3 is reached (Annex A.7) | One rule: a lot takes the tier of its approval day, T3 at once if all five conditions exist then, otherwise only by a superseding lot. CH-07 (item 2); sections 11 (ADR-015) and 13.2 (row 10) |
| The word "visit" (Annex A.7) | The display reading and the falsification test apply also at the inspection without notice. Section 2; CH-07 (item 3). The row for doc 13 in section 5.6 now writes "inspection without notice" where it wrote "visit without notice" |
| Witness of the signature attempt | Asked after EG-1 (a) unless counsel; the other fix-first work waits with it. Section 10 |
| Withdrawn carbon outputs | Five, not four. Sections 5.5 and 5.6; the header of doc 07 |
| Key-loss drill | In both branches; its succession part only where the ledger anchor is kept. CH-17; EG-5 (b) |
| Restore from backup | For each key held in a file; a replacement drill for a personal key; a spare hardware key is not decided (TV15-12). CH-12; EG-5 (b); section 12.2 |
| Signing the assistant policy | By hand at EG-1 (b), again with each personal key once enrolled. CH-10; EG-1; section 11 (ADR-033) |
| State of the study folder | Header rows, index and alignment of docs 16 to 18 are stated as done; outside reading, signatures and counsel stay open; for the live website see the last row. Sections 1, 3, 5.6, 9.3, 11 and 13.1; CH-20 |
| Length of the bench read (Annex A.7, point 4) | At least two weeks; four with the fallback window. CH-07 (item 10); section 6.2 |
| Superseding lots; the assistant on the hosts | A superseding lot is in the package with its reason, and a tier-only one is not a correction of energy (CH-14; section 5.8). The assistant operates neither host in either anchoring branch (CH-10; ADR-033) |
| Live site compared with the commit | On 2026-12-31, one day after the study date, the founders allowed the study environment to reach the site, and the editor compared the files served at `https://qwatt.org` with those of `78e8e3c`, read-only: 208 of 209 equal by SHA-256, none different, `package.json` not served (404). The record is doc 02 §9; the script is `tools/live-site-check.py` and the full result `working-papers/live-site-check.json`. Not shown: the commit the hosting service built from, the behaviour of the pages in a browser, any later day. Three of the four checks of AF-41 are now run; the finding stays "Accepted in part", because counsel is not consulted. No gate is passed: for EG-1 (a) the founders repeat the comparison after the corrections of section 9.2 are deployed. Sections 1, 3, 9.2, 9.3, 10, 12.2 and 13.1; CH-17; CH-19 |

## Annex A · Auditor's reading of Version 2

### A.1 Nature of this annex

Read this section before the tables.

1. **Who wrote it.** This annex was written in the auditor's role by the same AI-assisted internal review process that produced doc 14. "The lead auditor" names a run of that AI system under its own instructions. It is not a person, and no person took part. The role assumes no financial, professional or personal relationship with QWATT. The process is nevertheless part of the study, and finding AF-19 applies to this annex as it applies to doc 14 and to the rest of doc 15.
2. **What it is.** A reading of Version 2 against the 90 findings, the five verdicts and the corrective-action tables of doc 14. For each finding it says whether the response changes the criticised design, and what evidence would close the finding.
3. **What it is not.** It is not a re-audit. No repository line was sampled again, no test was run, and no host, account, live page, primary text, site or party was consulted. It is not third-party assurance. Its status under the study's own rule is `internally reviewed` at most. It must not be cited as an independent audit or as evidence that anyone outside QWATT has examined Version 2.
4. **What was opened.** Doc 14 and doc 15 in full. From Version 1 and the study folder, only what was needed to test a statement of Version 2: doc 19 §1.2, §1.5, §2.3 and §4.1; the working-papers README; doc 03 §1.3; the header tables of docs 02 to 13; doc 07 §3.1 and §3.6; doc 13 §5.1, §5.8, §5.9 and §5.11. Text searches of doc 15 support each statement below that a term or rule is absent from it.
5. **Limits.** Version 2 is a design. Nothing in it is built, no gate of section 10 is passed and no outside party is engaged. Every verdict below is a verdict on text.

### A.2 Finding by finding

The verdict is on the Version 2 response, not on the state of the finding. Four verdicts are used.

| Verdict | Meaning |
|---|---|
| Answered in design | The criticised element is removed or changed in the design in the way the audit asked, or in a way that meets the same purpose. The finding is not closed: it closes when the evidence in the last column exists |
| Partly answered | Part of the required correction is adopted. Another part that bears on the substance of the finding is left out, weakened or postponed. The reason names it |
| Not answered | The response accepts the finding and leaves the criticised state as it was |
| Cannot be answered by design: needs external evidence | The correction the audit asked for is itself the obtaining of evidence: a text read, or an outside party's answer. Version 2 can only schedule it. The finding stays open whatever the design |

Many rows marked "Answered in design" also depend on a party outside QWATT or on a physical measurement. Where that is so, the last column says it, and the finding stays open until that evidence exists, whatever the design.

| Finding | Severity | Verdict | Reason | Evidence that would close it |
|---|---|---|---|---|
| AF-01 | Critical | Answered in design | CH-02 withdraws the allocation kind, its endpoint, `claim_kind`, case MT-12 and the assigned quantities. Version 2 holds no object that expresses a claim. The Version 1 files are unedited, and the header line proposed for doc 07, where the basis is defined, says only that matching is deferred | The identifier absent from schema, command-line tool and tests at EG-4. Counsel's and the Issuer's view on whether any QWATT record is a "similar instrument" stays open whatever the design |
| AF-02 | High | Answered in design | CH-03 reverses the default: private delivery, no public energy value, site identifier or owner. The compatibility question cannot be answered by design and stays open. EG-2 puts it to the Issuer without the specimens the audit asked for | The Issuer's written reply on a specimen package and a specimen checkpoint file, after the scheme's code and country report are read; counsel's opinion |
| AF-03 | High | Answered in design | CH-01 splits Model B, re-rates it and adds a payer-only stop with thresholds signed beforehand. B1, which is BUILD NOW, still rests on a need no party has stated and on costs with no quotation (TV15-19). No design closes that | Confirmed notes of the EG-2 conversations, set against thresholds dated earlier; written quotations; a break-even computed from them |
| AF-04 | High | Answered in design | The eligibility engine is deferred, and the remaining control is called a declaration. Nothing is described as fail-closed on an external status | None further for Version 2. The walk-through on a real registrant account is owed before the engine returns at EG-8 |
| AF-05 | High | Answered in design | CH-04 changes the decision from keeping the contract to retiring it. Nothing has been done: the units, the contract and the wording are public today. The audit asked for the steps before any external enquiry; CH-04 and EG-1 place them before enquiries to a scheme party only, so requests to laboratories, installers or candidate reviewers are not held by them | Pause transaction hash; address of the legacy notice; commits for `stellar.toml`, the superseded notices and the extended wording test; the answer to TV15-04 |
| AF-06 | High | Cannot be answered by design: needs external evidence | Nothing has been read. CH-05 and EG-1 place the reading before any scheme enquiry and before the core build, which is the gate the audit asked for. The EG-1 list does not name Ley 19.628 or the scheme's registrant and participant terms, and it does not say that a summary produced by the AI assistant is not a reading | The reading log with file hash and the reader's name for every text; doc 19 regenerated from it; the note of what the texts change in Version 2 |
| AF-07 | High | Answered in design | EG-3 places a legal person and counsel's written opinion before any site data, and the site is non-residential until then. Counsel's five questions do not name the deployed public wording, which the audit asked the opinion to cover | Counsel's opinion with its hash, covering the public wording as well; the deployed commit showing the corrected sentences |
| AF-08 | High | Answered in design | EG-3 stands before any data from a site: legal person, opinion, non-residential site, a lock of at most 90 days, planning as if the amended law were in force. The rule that no assistant session can read raw site data is a policy, and no test of it is listed | A signed record naming the legal person; the opinion; the official text of Ley 21.855 in the reading log (TV15-05); the storage configuration record |
| AF-09 | High | Answered in design | T4 and basis `bound` are withdrawn (CH-07, item 1) | The tier rule as built, with a test that no input yields T4 |
| AF-10 | High | Partly answered | The expected tier is stated as T2 and a bench meter comes first, as asked. The laboratory quotation, the installer's agreement and the named site are EG-5 items: they follow the whole build, and pilot hardware may be bought after EG-4 before they exist. Doc 14 §9.1 (P-07) required the four documents before any other pilot spending | The four documents on file. Open whatever the design |
| AF-11 | High | Answered in design | PC-1 and PF-1 adopt the display closure with the audit's bound, read by a non-founder, over every state. T3 is given only between two bracketing readings | Photographs with a time reference at each visit; the closure recomputed by the reviewer; the answer to TV15-06 |
| AF-12 | High | Partly answered | T3 now needs a witness independent of QWATT and of the owner, a statement of who engaged and paid, and a tier derived by rule. Where QWATT engages the witness, the audit required the reviewer's witnessed commissioning or a later unannounced inspection. Version 2 accepts a later inspection and does not require it to be unannounced | The written tier rule requiring an inspection without notice; the reviewer's inspection report stating what notice was given and to whom |
| AF-13 | High | Partly answered | As Version 2 states, no automated ceiling is built. Display closure, the inverter-off test and one site energy balance are adopted. The balance rests on bills that pass through the owner, and the distributor's meter is read only "where accessible" | The reviewer's readings of the distributor's meter at commissioning and close-out; the balance in the opinion; a statement from an Issuer or production auditor of the ceiling evidence it would require |
| AF-14 | High | Partly answered | The reviewer's opinion decides, the criteria are hash-committed before commissioning, and stop rules need the reviewer's consent. Two exits remain. The unannounced inspection of doc 13 §5.9 (DR-10), which the audit said could not be waived, is absent from Version 2. PF-3 fires only with a "qualifying reference", so a load test made with a weaker instrument cannot fail the pilot, against CH-08's own sentence | A criteria file that restores an inspection without notice and gives every load-test result a consequence; the criteria hash received by the holder, dated before commissioning |
| AF-15 | High | Partly answered | As Version 2 states: two outside parties, competence per function and published terms are adopted; nomination is a duty to ask, not a condition; there is no outside stage for a dispute. If no body nominates, the founders choose and pay both parties, which is the arrangement criticised, now disclosed | The published requests and replies (TV15-21); two engagement letters; the declarations of relationships |
| AF-16 | High | Partly answered | The policy's content is what the audit asked for and goes further: no shell, service-control or deployment right on either host, and touch-required keys. It is evidence for EG-5 only. The core build and the EG-4 runs proceed with both founders working through one assistant, with no signed policy, and change records start at EG-4. The audit asked for the policy now and made it condition 6 of synthetic testing | The signed policy and the branch settings, dated before the core build; TV15-17 answered; the acquisition-test record signed by an outside party |
| AF-17 | High | Answered in design | Site criterion S-9 becomes a Must. A founder's home is a field trial only, capped at T2, with no declaration. The witness and reviewer are still engaged by the operator unless a body nominates them, and the bills reach the reviewer through the owner | A named site; the owner's signed agreement and declaration of relationships |
| AF-18 | High | Answered in design | Running QWATT's verifier is named reproduction. PC-2 requires a recomputation with a tool QWATT did not write, by a person under a stated rule | The reviewer's code or spreadsheet and signed note at EG-6. Needs an outside party whatever the design |
| AF-19 | High | Partly answered | The disclosure is in doc 15 §1, doc 19 §1.5 and the working-papers README; all three were checked. The folder index is absent, no Version 1 header carries an authorship line, the header of doc 04 still reads "Audited in doc 14", and Version 1 texts still use "the researcher", "second reviewer" and "study team" for that process (docs 03, 03a, 04, 05a, 10). This annex is one more product of the same process | The founders' signed statement, document by document (EG-1); the signed note of a person with verification-body or metering experience (EG-7). Open whatever the design |
| AF-20 | High | Answered in design | Done in the study folder and checked: doc 19 §1.2 defines a snippet as text written by the search tool, and §2.3 and §4.1 separate 35 confirmations with a text opened from 23 on search summaries. Doc 03 §1.3 still shows all 58 under the opened-text rule. Doc 14 gave 36, which is 58 less the 22 of R5; doc 19 also subtracts one R6 confirmation that doc 03 §1.3 notes. The audit's figure was one too high | Doc 03 §1.3 aligned with doc 19 |
| AF-21 | High | Partly answered | A second anchor is mandatory and the network instance is recorded. The anchor is not specified: no proof format, no verifier checks, no stated trust assumptions, and the mechanism waits for a spike. The mainnet question was not put to the founders as the audit asked; the reason given is a gate that Version 2 itself defines | A specification of the proof file and the verifier's checks; one proof verified in a reset drill by a person outside QWATT with tools QWATT did not supply |
| AF-22 | High | Answered in design | A holder with signed receipts, weekly checkpoint hashes, the criteria hash, a feed mirror, reports that name the trust roots, and an outside-written check before wider delivery. The mirror is on a founder's host | The holder's engagement; receipts obtained from the holder directly, covering the whole period |
| AF-23 | High | Partly answered | Voiding and stand-in anchors are removed, and a verdict below `CONSISTENT` is added. The table of events, signers, permitted changes and exact verifier output is not given. Key exposure with a claimed time and account succession remain, so two of the four mechanisms are gone, not three as CH-11 says. Succession is not one of the typed exceptions, and its effect on the verdict is unstated | The table; test packages that contain each event, checked by the reviewer against the table |
| AF-24 | High | Partly answered | Labels now read operator-attested or cross-attested. Outside parties sign their own documents outside QWATT's tools, and a founder records each document's hash. The offline verifier therefore cannot tell a cross-attested party from an invented one. The invented-party test the audit asked for is not listed | Each outside party's confirmation through its own channel, held by the trust-root holder; a test package with an invented party |
| AF-25 | High | Answered in design | The control is restated as no path to a signature: no assistant right on either host, a touch per personal signature, and an acquisition attempt from the assistant's real account before a witness who signs. Pinning the signing binary is not adopted. TV15-17, which the audit wanted answered before any further run, is tied to no gate earlier than EG-5 | The answer to TV15-17 now; the test record |
| AF-26 | High | Cannot be answered by design: needs external evidence | The texts are unread. Version 2 limits the one calculation to internal use and holds factor values until the publisher's text is opened. The Corporate Standard is not on the EG-1 list | Quotations with page numbers from the texts; the practitioner's report (EG-8) |
| AF-27 | High | Answered in design | The supply portfolio intensity and `HOURLY_DISCLOSURE` are NOT BUILT | Their absence from the specification and from every vector set |
| AF-28 | High | Partly answered | The use is defined, and one method is bound to it. The audience includes the site owner, who is outside QWATT; the audit asked for operator roles only. The method is redefined as lot energy times a grid-average factor. That is the grid-average comparison on generation which the audit asked to remove from doc 07 §3.6, not the consumption-based calculation of doc 07 §3.1 (weakness NW-1) | A definition limited to the operator, or EG-8 placed before the owner sees a figure; a method computed on grid import, or no method; no carbon field in any package |
| AF-29 | High | Partly answered | Dispositions are marked by layer and by document, and week numbers are gone. The item-level build list and the effort range per core item are owed by doc 16, which does not exist. The planning range is the auditors' own unverified figure, returned as the plan. No ceiling is set | The build list; the founders' ceiling, set before the build starts; the breakdown challenged by an engineer with no stake in QWATT |
| AF-30 | High | Answered in design | EG-4 covers the five-module core, fourteen rules and one calculation. Matching, tracking records and detectors are in no pilot gate | The EG-4 run report |
| AF-31 | High | Answered in design | EG-1 precedes the core build and the enquiries. EG-2, with thresholds signed beforehand, precedes any B2 work. Neither has started | The Issuer's written answers or a record of no answer; notes confirmed by the other party. Open whatever the design |
| AF-32 | High | Answered in design | One class-declared meter is read on a bench in the first month of the build. The secure element and the two-slot update are dropped | The bench log: register step, wrap, reset, drift, link loss, and register against display over 1,000 steps |
| AF-33 | High | Answered in design | Two hosts, a managed database, one checkpoint a day, six alerts, a next-working-day service level, four drills. Whether two people can carry it is shown only by running it. The three months of alert log that doc 14 §9.1 (P-21) names as closing evidence are not required before the pilot | The runbook, the drill records and the alert log |
| AF-34 | High | Answered in design | The key service and the secure element are replaced by encrypted files, described as such. The lock is at most 90 days. No spike is listed for the exclusion constraint and triggers on the managed database | The storage configuration record; the hardware-key spike (TV15-12); the constraint and triggers run on the chosen service |
| AF-35 | Medium | Answered in design | No mirror and no public external identifier. One free-text reference stays inside the confidential package | None further for Version 2 |
| AF-36 | Medium | Answered in design | Cross-registry reconciliation and its verdict words are deferred with the registry port | None further for Version 2. The one-page table of what is observable per registry is owed before EG-8 |
| AF-37 | Medium | Answered in design | Declarations will be signed in the form counsel confirms; the hash enters the log | Counsel's answer on the signature form (EG-3) |
| AF-38 | Medium | Answered in design | The signer is the "declarant". No eligibility value is computed | None further |
| AF-39 | Medium | Answered in design | No QWATT hold stands between the owner and a scheme deadline. The owner can export the data and leave at any time | The text of the site agreement |
| AF-40 | Medium | Answered in design | The cut is made. Layers 6, 7 and 13 are deferred behind EG-8, and one declaration is kept | None further |
| AF-41 | Medium | Not answered | None of the checks was run. The live site was not opened, 4 of 168 batches were compared, the suite was not run under the CI version of Node, and counsel was not consulted. Version 2 moves the first three to EG-1 and EG-4 and the fourth to EG-3. A schedule is not a check | The deployed pages compared with the commit; the script output for all 168 batches; the suite's result under the CI version of Node; counsel's view of the August assets and wording |
| AF-42 | Medium | Answered in design | One boundary rule; a poll period of at most 10 s and one tenth of the slot; tests with reads either side of a boundary | The committed vectors; the bench result |
| AF-43 | Medium | Answered in design | The limit is a fraction of the slot. The offset is measured at each visit against a separate time source. Two indicators record without deciding. No hourly quantity is stated | The offset measurements signed by the witness or reviewer |
| AF-44 | Medium | Answered in design | The acceptance window and the ceiling are fixed in the criteria file before commissioning. A fit outside the window is a finding. Fitted values decide only after the adviser signs the parameter file's hash | The criteria hash and the signed parameter hash, with their dates |
| AF-45 | Medium | Partly answered | The one-third ratio is adopted. Where the reference does not qualify, the audit asked for a wider stated limit; Version 2 gives the result no consequence at all. Nothing says which register the test reads | The reference instrument's certificate; a criteria file with a limit for both cases |
| AF-46 | Medium | Answered in design | The gateway reads the register the type test covers; a floating-point or derived register is refused; the bench compares register and display over 1,000 steps; the display is read at each visit. The mapping between class systems is not stated | The type-test document and the register map, obtained before purchase |
| AF-47 | Medium | Cannot be answered by design: needs external evidence | Only an Issuer can say what the quantity means under a scheme. Version 2 fixes one point (AC output, gross of site loads), excludes configuration C-2 and may run the pilot as a method test. The EG-2 questions do not ask in terms about gross or net, AC or DC | The Issuer's written reply to those questions, or the founders' recorded decision to proceed without it |
| AF-48 | Medium | Answered in design | Three rules record only for 30 days. In-house results are called self-consistency. The limit on coarse intervals per day is not adopted; the omission is stated as undetected | The EG-4 run with bench data; the rule decisions of the first 30 days |
| AF-49 | Medium | Answered in design | No distributor interface is built. Twelve months of bills based on actual readings are a Must for the site. The written question to the distributor is an open point (TV15-20), not a gate item | The bills on file; the distributor's written reply |
| AF-50 | Medium | Answered in design | A sealed set by an outside author, opened once, with expected results committed by hash and every miss published, at EG-4, which is earlier than the audit asked. The author acts before the engagement papers of EG-5 exist (weakness NW-7) | The author's note and declaration of relationships; the first-run result reported by the author |
| AF-51 | Medium | Answered in design | A review is a separate opinion that raises no label. The label `verified by accredited body` is withdrawn | None further |
| AF-52 | Medium | Answered in design | The reviewer recomputes every lot, fitted values decide only after the adviser signs, and n = 1 is stated. The numbers stay weak because the pilot is small, and Version 2 lowers the floor (weakness NW-8) | The opinion, stating the number of spans, visits and billing periods it rests on |
| AF-53 | Medium | Answered in design | The third key has no function. Two signers, described as founder-controlled, on a new account | The account settings by a Horizon read; the reworded pages (study FD-05) |
| AF-54 | Medium | Answered in design | Legal person, assertion template, criteria frozen before the period, an uncertainty in the opinion and three months of change records are adopted. The assurance level and materiality are a body's to set | A verification body's written statement of the engagement type it would offer (EG-7). Open whatever the design |
| AF-55 | Medium | Partly answered | As Version 2 states: no named outside person releases a sealed recovery procedure. With one founder incapacitated, nothing is approved and anchoring stops | The signed continuity note; the second owner in the account settings; the clauses of the site agreement |
| AF-56 | Medium | Partly answered | The row's headings and the disclosure beside the ledger decision are adopted. The row has no content: the statements of work were not supplied (TV15-11). The decision to keep the ledger anchor was taken without them | The statements of work; the completed row |
| AF-57 | Medium | Partly answered | Section 9.3 gives the table for Version 2 and the working assumption. Doc 03 §1.3 is not aligned, the six disagreements between research streams wait for EG-1, and doc 04 receives no table | Doc 03 corrected; the disagreements resolved in the reading log |
| AF-58 | Medium | Answered in design | One parameter file with three statuses; a placeholder may not decide. An "engineering default" may still decide. The file does not exist | The file in the repository; a lot that names its hash |
| AF-59 | Medium | Partly answered | Section 11 gives a status for 36 records and calls all of them proposals. Docs 17 and 18 are absent. Version 2 adds twelve record numbers and 22 open points that refer to them | Docs 17 and 18; the founders' signatures |
| AF-60 | Medium | Answered in design | Section 5.8 settles contradictions (a) to (g) | The settlements carried into the maintained specification |
| AF-61 | Medium | Partly answered | As Version 2 states. Doc 15 alone held 28,296 words before this annex, close to the limit it proposes for the whole specification. No generated table exists | The specification with its word count; machine-readable tables in the repository; the identifier and cross-reference checks in CI |
| AF-62 | Medium | Partly answered | The validity rule and the limit of the claim are adopted, and a trial is placed at EG-4. The rule covers transactions from the anchoring account. It does not cover operations in other accounts' transactions that name the account as source, or sequence bumps. The ledger's rule is unread (TV15-09) | The trial on throwaway accounts, including those cases; the rule read at source |
| AF-63 | Medium | Partly answered | As Version 2 states: no in-place rotation. Rotation is by account succession, and each succession is a new trust root announced outside the ledger. The anchoring service keys have no rotation period | The succession drill with an unknown compromise time; the published time for the exposure of 7 Dec 2026 (TV15-18) |
| AF-64 | Medium | Answered in design | The second service's checks are described as structural, which is one of the two corrections the audit offered. The automatic run of the full verifier from a third location is not adopted | None further |
| AF-65 | Medium | Answered in design | The gateway signature raises no tier. The image hash is recorded at each visit and reported per segment as a self-report. Updates are made by hand at a visit | The image hashes in the visit records |
| AF-66 | Medium | Answered in design | The profile is fixed before any object of the new format is hashed: one acceptance rule, a restricted repertoire, a separate prefix, the legacy verifier frozen. The three RFCs are unread | The RFCs in the reading log; the committed vectors |
| AF-67 | Medium | Answered in design | Private delivery; no public site identifier; salts held apart from the locked evidence; a non-residential site until counsel answers. The leak through checkpoint timing is stated | Counsel's answer to TV15-22 |
| AF-68 | Medium | Partly answered | As Version 2 states: no outside design review and no penetration test before the pilot. The scheduled replay of the log against relational state is not adopted | The outside tester's report at EG-7 |
| AF-69 | Medium | Partly answered | One daily checkpoint is adopted, and voiding and the stand-in are gone. The inventory of reused and new parts and the work estimate for the alternative are not given, and the choice is not put to the founders. Section 6.1 says the alternative would be enough, and Version 2 builds it (holder and second anchor) as well as the ledger anchor (weakness NW-6) | The inventory and the two estimates; the founders' recorded choice; the result of the second-anchor spike against a criterion stated beforehand |
| AF-70 | Medium | Answered in design | Matching is deferred, and Version 2 holds no consumption data. The consequence for the one remaining calculation is weakness NW-1 | None further |
| AF-71 | Medium | Answered in design | One annual factor; the unit label names the gases and sits in the same object as the number; no value is used until the publisher's text is opened | The publisher's text (TV15-16) |
| AF-72 | Medium | Partly answered | Method QW-CM-AV is not built. Generation times a grid-average factor is computed under the name QW-CM-LB and shown to the site owner. A label and the site agreement are the only controls on what the owner does with it, and the finding called that kind of control insufficient. Study FD-08 is not on the list of decisions the founders must take | The method computed on grid import or removed; study FD-08 taken |
| AF-73 | Medium | Answered in design | No QWATT hourly factor is built | None further |
| AF-74 | Medium | Answered in design | Lapses with matching and certificate tracking | None further |
| AF-75 | Medium | Answered in design | The matching engine is not built. The response row calls its gaps entry conditions at EG-8; the EG-8 row does not list them | The EG-8 text listing the gaps |
| AF-76 | Medium | Answered in design | Reproducibility is stated for one thing: the same raw evidence and versions give the same lot totals and hashes | None further for Version 2 |
| AF-77 | Medium | Partly answered | A practitioner's review stands before any external use (EG-8). The site owner sees the figure before that review, and study FD-08 is not taken | The practitioner's report, dated before any figure reaches a party outside QWATT |
| AF-78 | Medium | Answered in design | Section 9.2 lists the sentences to withdraw and the terms and paths to add to the wording test. CH-16 refuses a number without its label. The edits are the founders' to make | The commits; the output of the extended test; the deployed commit |
| AF-79 | Medium | Answered in design | Lots by period, one exclusion constraint, corrections by supersession | The overlap and correction cases in the sealed vector set |
| AF-80 | Medium | Answered in design | The database is the system of record. A loss is repaired by restore and re-ingestion under a restore record, which is a typed exception | The record of the restore drill |
| AF-81 | Medium | Answered in design | The incremental option is adopted, with six defects fixed first. The comparison by effort is not given (AF-29) | The fix-first commits |
| AF-82 | Medium | Answered in design | One schema, 19 tables, no partitioning, no row-level security, three roles, each invariant implemented twice | The schema; one violation test per constraint |
| AF-83 | Medium | Answered in design | `npm test` on a clean clone equals CI; `main` is protected; tests that pass by construction, the mutation threshold and the 100-site load test are removed | The branch settings; the CI log |
| AF-84 to AF-90 | Low | Answered in design for six; partly answered for AF-88 | AF-85, AF-86, AF-87, AF-89 and AF-90 are answered. AF-84 is answered except that the operator role keeps the name `platform_operator`. AF-88 is partly answered, as Version 2 states: Version 1 is not rewritten, the header of doc 04 still reads "Audited in doc 14", and doc 19 still speaks of documents 01 to 18 | The disposition lines applied to the Version 1 headers; the founders' edits to the pilot page; a doc 19 generator that counts only documents that exist |

**Tally.** Of the 83 findings rated Critical, High or Medium: 55 are answered in design, 24 are partly answered, 1 is not answered (AF-41) and 3 cannot be answered by design (AF-06, AF-26, AF-47). The seven Low findings are not in these counts. No finding is closed.

**Against section 3.** Section 3 records eight of these 83 as accepted in part (AF-13, AF-15, AF-21, AF-23, AF-55, AF-61, AF-63, AF-68). This reading finds sixteen more that section 3 marks "Accepted" and that are answered only in part: AF-10, AF-12, AF-14, AF-16, AF-19, AF-24, AF-28, AF-29, AF-45, AF-56, AF-57, AF-59, AF-62, AF-69, AF-72 and AF-77. In four rows the column "What stays open" says "None" although something does: AF-14, AF-24, AF-28 and AF-69.

### A.3 The five suitability verdicts

Doc 14 §8 defines the three verdict words. "Not suitable" covers the case in which a precondition lies outside QWATT's control and is unmet. The verdicts below are for Version 2 as designed. None is changed. Version 2 says the same of itself in section 1, and that statement is correct.

| Use | Version 1 (doc 14 §8) | Version 2 as designed | Reason | Conditions |
|---|---|---|---|---|
| Synthetic testing | Suitable with conditions | Suitable with conditions. Unchanged | Of the eight conditions, five are met in the design: the gate is cut to the core (1), the boundary, poll and clock rules are settled (2), `ATTRIBUTE_ASSIGNED` is withdrawn (4), results on in-house vectors are named self-consistency (5), and no registry walk-through is reported as evidence (8). Three are not closed. The cryptographic profile and the anchor validity rule (3) are fixed on RFCs and a ledger rule nobody has read. The assistant policy (6) is not required before EG-5. The parameter file (7) is described and does not exist. The verdict would become "Suitable" on the eight conditions closed in a tagged revision; no such revision exists | (a) The three RFCs and the ledger's sequence-number rule read before any object of the new format is hashed. (b) The assistant policy signed and `main` protected before the core build, not at EG-5. (c) The parameter file present, with a status on every value. (d) The author of the sealed vectors engaged, with a declaration of relationships, before writing; otherwise every result carries "in-house vectors only" and EG-4 is not passed. (e) The one carbon function either computed on a defined grid-import input or taken out of the gate; its output is not used as a conformance vector for location-based emissions |
| Controlled physical pilot | Not suitable as written | Not suitable. Unchanged; the ground has moved from the plan to the evidence | The design is now the reduced pilot that doc 14 §8.2 said would be suitable with conditions: a PV-only site owned by neither founder, a pass decided by an outside opinion, display closure, a legal gate before site data. Doc 14 §8.2 names four kinds of evidence for a change of verdict and says that no single one suffices. Only the first exists, and in part: a revised plan. The procurement gate is not closed, counsel has not answered, no legal person is named and no meter has been read. Witness, adviser, reviewer, holder, laboratory, installer and site are preconditions outside QWATT's control, and all are unmet. The legacy units and wording are still public | To reach "Suitable with conditions": (a) the design amended for weaknesses NW-1 to NW-5 and NW-7 of A.4; (b) the four procurement documents on file before other pilot spending; (c) counsel's written opinion and a named legal person; (d) the bench readings; (e) the retirement steps of CH-04 done and the public sentences corrected; (f) signed engagements of the four outside functions, with the nomination requests and replies. The remaining conditions are then EG-5 and the criteria hash dated before commissioning |
| External assurance | Not suitable | Not suitable. Unchanged | No measured population, no legal person and no period of operated controls exist. No body has said what engagement it would offer. Version 2 adopts the assertion template, the frozen criteria and the separate opinion in design and places the rest at EG-7 | A completed reduced pilot with its report; the actions of doc 14 §9.2 closed; a verification body's written statement of the engagement type, after it has seen pilot data |
| Recognised registry integration | Not suitable | Not suitable. Unchanged | Version 2 answers by withdrawal: Layers 6, 7 and 13 are deferred behind EG-8 and nothing registry-facing is built. The competing instrument and the public default are removed in design. No scheme text has been read and no party has been asked, so there is nothing to integrate with and nothing to judge | The actions of doc 14 §9.3; EG-1, EG-2 and EG-8; the Issuer's written answers on specimens; a registrant who is not a founder. Even then the realistic outcome is evidence handed to a registrant, not integration |
| Commercial certificate issuance | Not suitable | Not suitable. Unchanged and settled | QWATT is not an Issuer and holds no accreditation. Version 2 removes in design the mechanisms that resembled issuance (AF-01, the contract, the legacy units). The units, the contract and the wording remain public until the founders act | None. No set of corrective actions leads to this use |

Version 2 is a better plan than Version 1 for the second row, and the verdict does not move for that reason. It moves when the evidence exists.

### A.4 New weaknesses introduced by Version 2

A.6 gives the state of each of these ten weaknesses after the amendments of section 13; the table below describes Version 2 as it stood before them. These are defects of Version 2 itself. They are not restatements of findings on Version 1, although several touch one. The labels NW-1 to NW-10 belong to this annex only.

| No. | Weakness | Why it matters | Correction |
|---|---|---|---|
| NW-1 | **The one carbon calculation is computed on generation.** CH-16 defines QW-CM-LB as lot energy times an annual grid-average factor. Doc 07 §3.1 defines that method on consumption taken from the grid, and doc 13 §5.8 committed the pilot to billed import. Version 2 holds no consumption data, so the name is kept and the quantity is changed | Generation times a grid-average factor is the figure a reader takes for avoided emissions. It is the comparison row of doc 07 §3.6 that the audit asked to remove (AF-28). It runs inside the verifier and is shown to the site owner, a party outside QWATT, although EG-8 stands before "any emission figure shown outside" | Compute the method on grid import from the owner's bills, by the reviewer or as a fixture, or build no carbon function before EG-8. Limit `INTERNAL_ANALYTICS` to the operator |
| NW-2 | **The inspection without notice is gone.** Doc 13 §5.1 (S-5) and §5.9 (DR-10) required one visit that is not announced to QWATT. The audit said it could not be waived (AF-14) and tied T3 to it (AF-12). Doc 15 contains no such visit | Every visit in Version 2 can be arranged in advance by the operator and the owner. Version 2 itself states that a display reading can be staged by an owner and a founder acting together | One reviewer's visit without notice to QWATT, with display reading, seal numbers and conductor tracing, as a condition of T3 and of the opinion |
| NW-3 | **A load test with a weaker reference has no consequence.** CH-07, item 9, records it as a gross-error check that "will drive no stop rule". PF-3 applies only to a "qualifying reference". CH-08 says a load test outside the limit fails the pilot | The choice of instrument decides whether the failure route exists. The instrument is brought by a party QWATT engages | A stated wider limit for the non-qualifying case (class limit plus the reference's uncertainty), with failure outside it |
| NW-4 | **Outside signatures lie outside what the verifier can check.** Outside parties sign their own documents in a form to be confirmed by counsel; a founder records the hash. The package then labels the party "cross-attested" | The label rests on the operator's own record. Only the criteria hash and the opinion hash reach the holder from the outside party directly. A user of the verifier cannot tell a real witness from an invented one | Each outside party sends the hash of each document it signs to the holder itself; the verifier reports "cross-attested" only where the user supplies the holder's receipt |
| NW-5 | **Account succession becomes the routine way to change a key.** CH-12 replaces in-place rotation with a new account for every rotation, loss or exposure. Succession is not one of the four typed exceptions of CH-11, its verdict is unstated, and each one is a new trust root announced outside the ledger | The mechanism the audit listed as a rewrite route (AF-23) is now used for ordinary maintenance, on two founders' signatures, with the holder's receipt as the only outside trace. CH-11 counts three of four rewrite mechanisms as removed; two are | Make succession a typed exception with a stated verdict and a count per package; give the table of events, signers and verifier output |
| NW-6 | **Two anchoring mechanisms and a holder, with the least necessary one kept on the ground the audit criticised.** Section 6.1 says the holder and a time-stamp would be enough and that Stellar is kept because the code exists. Version 2 then builds both. The second anchor has no proof format, no verifier checks and no stated trust assumptions. The condition for dropping the ledger anchor has no criterion | The ledger anchor brings two hosts, co-signing, a reset drill and a succession drill for a time bound the other two elements already give. The decision is taken beside a disclosed funder relationship whose terms the study has not seen (AF-56) | State the criterion for the spike before running it; put the choice to the founders with both estimates and the statements of work in hand |
| NW-7 | **Gate order.** (a) The assistant policy, the acquisition test and change records arrive at EG-4 or EG-5, after the core build. (b) Three procurement items sit in EG-5, after pilot hardware may be bought. (c) The vector author and the person who repeats the run act at EG-4; the engagements and declarations of relationships are EG-5 evidence. (d) EG-4 requires the sealed set, while section 9.1 allows a statement "after `ENV-A` (EG-4)" without it. Section 3 refuses a nomination condition for AF-15 because a stranger's goodwill should not hold a gate; EG-4 depends on exactly that, without comment | The controls that make the build's own record credible start after the build. Money can be spent before the chain is known to exist. Whether EG-4 can pass without an outside author is not stated | Move the policy, branch protection and change records before the core build; move the three procurement items before any purchase beyond the bench meter; require the author's declaration at EG-4; say what happens to EG-4 if no author is found |
| NW-8 | **The floor of pilot evidence is lower than in doc 13.** 60 days against about 15 weeks; three display readings, which give two closure spans; one billing period, where doc 13 §5.11 (FC-C5) failed a pilot with fewer than two | PC-1 can pass on two spans. One billing period gives the energy balance one point of comparison inside the pilot. The reason given, that a longer run adds weather and not validity, does not hold for the number of independent readings | State the minimum number of closure spans and billing periods in the criteria file, set by the adviser, and have the opinion report them |
| NW-9 | **The holder may be the adviser, and receives hashes weekly.** One party paid by the founders can approve the criteria, hold the criteria hash and hold the checkpoint hashes. PC-6 and PC-7 both depend on it | Two of seven acceptance criteria rest on one outside party. As Version 2 states, both founders can rewrite up to a week of entries before the holder has the hash | Separate holder and adviser where a second party can be found; send the checkpoint hash daily, since it is produced daily |
| NW-10 | **The response grows the set it proposes to shrink, and points at documents that do not exist.** Doc 15 held 28,296 words before this annex. It adds twelve decision records and 22 open points, and relies on docs 16, 17 and 18 for the build list, the effort ranges, the numbering of decisions and the text of the records | Until those documents exist, several answers of section 3 are promises of a document. AF-29 and AF-59 depend on them | Count AF-29 and AF-59 as open until docs 16 to 18 exist and the founders have signed doc 18 |

No new weakness reopens the Critical finding. NW-1 comes nearest to a claim risk and should be corrected before any figure is shown to a site owner.

### A.5 The three things to check first after the pilot

1. **The display readings, from the raw material.** The photographs of the forward and reverse registers at commissioning, at each visit and at close-out; who took each and with what time reference; whether any visit was made without notice to QWATT. The lead auditor would recompute PC-1 for every span from the photographs and the raw intervals, without QWATT's verifier, state how much energy in each span lies outside approved lots, and compare the seal numbers and serial number with the commissioning record. If this closure fails or cannot be recomputed, nothing else in the package matters.
2. **The holder's records, obtained from the holder and not from QWATT.** The receipts against every checkpoint hash in the package (PC-6); the date on which the holder received the criteria hash against the commissioning date (PC-7); every exception and succession record, with what was notified and when; one second-anchor proof verified with tools QWATT did not supply. This shows whether the record that was reviewed is the record that existed at the time.
3. **Who chose, paid and helped each outside party, and whether each signature was a person's act.** The nomination requests and replies; the engagement letters, fee basis and declarations of relationships; the reviewer's own recomputation code or spreadsheet with the note of what help QWATT gave; the record of the signature-acquisition test and the accounts the assistant held on each host during the period; a sample of lot approvals, each checked against the approver's own verifier run. This shows whether "decided outside QWATT" described what happened.

### A.6 Second reading, after the amendments of section 13

A.7 gives the state, after the amendments of section 13.2, of the eleven points, the minor points and the three weaknesses that this section leaves open; what follows describes the text before those amendments.

**What this reading is.** It is a second reading, in the role and by the process that A.1 describes, of sections 1 to 13 as amended, of the record of the editor's two checks in doc 02 (§1, §5, §6 and §14) and, by text search only, of docs 16 to 18; it is not a re-audit, it repeats neither check, and it is not evidence that a gate is passed, that an outside party is engaged or that anything outside the study folder has changed.

**State of each weakness and of each finding whose rating changes.** "Closed in design" has the meaning of "Answered in design" in A.2, "Partly closed" that of "Partly answered" and "Open" that of "Not answered". A row marked "Closed in design" is not a closed finding: it closes when the evidence named in A.2 exists. Each statement below that a design is gone rests on a text search of sections 1 to 12, not on the table of section 13. "Point" refers to the numbered list further down.

| Item | Status after amendment | Reason | What remains |
|---|---|---|---|
| NW-1 | Closed in design | CH-16 builds no emission calculation before EG-8 and returns method QW-CM-LB to the grid-import definition of doc 07 §3.1. No function, fixture file, figure for the owner or object of `INTERNAL_ANALYTICS` is left in sections 2, 5, 7, 9, 10 or 11 | The founders have not taken the decision (study FD-08). Docs 16 to 18 still describe the function. The vector file is written for a definition whose source stays unread until EG-8; no code reads it, and the author of its expected results is not named |
| NW-2 | Closed in design | One inspection by the reviewer, on a date QWATT is not told, is a condition of T3 (CH-07, item 2; section 8), of PC-1 and of a pass (CH-08), and its report is evidence of EG-6. The founders cannot waive it | No reviewer is engaged and no site agreement exists. There is one such inspection; after it every visit is again arranged in advance. Point 10 |
| NW-3 | Closed in design | CH-07, item 9, is one rule: a limit for each kind of reference, a stop on approvals for any result outside it, no T3 and no "passed" on a reference that does not qualify, and the gateway's register and the display as the quantities compared. PF-3 and CH-08 agree with it, and the sentence that denied a consequence is gone | A reference with no certificate has no stated uncertainty, so the wider limit is undefined for it. PF-3 can be set aside by the reviewer's written opinion: the exit is the reviewer's, not the founders'. No instrument is identified |
| NW-4 | Closed in design | "Cross-attested" now needs the party's own delivery of the document or its hash to the holder or the reviewer; otherwise the label is "operator-recorded". The verifier gives the stronger label only on a confirmation the user supplies, and the sealed set holds an invented party (CH-09, item 3; EG-4) | The holder is not engaged. The form of the holder's receipt and of the reviewer's confirmation, and how a user of the verifier obtains either without QWATT, are not specified |
| NW-5 | Closed in design | Succession is the fifth typed exception, used only on loss or exposure, with its record, its verifier output and a count (section 5.4; CH-12). CH-11 now counts two mechanisms removed, which is correct | The service keys have no rotation period: not changed, and the risk is the founders' to accept. Point 9 |
| NW-6 | Partly closed | Section 6.2 states the second anchor's proof file, the verifier's checks and what must be trusted, and gives one criterion that drops the ledger anchor for `ENV-C`. Code and funding are excluded as reasons, and the funder row is due before the criterion is signed. The inventory of reused and new parts and the two estimates are not given: doc 16 lists them as work to do (BL-027) | The inventory and the estimates; the statements of work (TV15-11); the spike. Until EG-4 both mechanisms are built and run. The public-network question is still not put to the founders (AF-21). AF-69 stays partly answered. Points 1 to 4 |
| NW-7 | Partly closed | EG-1 (b) places the policy, branch protection, the witnessed signature attempt and change records before the core build. An outside person's engagement and declaration precede that person's act, EG-4 is not passed without an outside author, and section 9.1 follows. EG-5 (a) places the four documents before any purchase, but the same row lets a pilot run at T2 with no laboratory, and the core build still precedes the four documents | The contradiction in EG-5 (point 8); the scope of the engagement rule (point 7); the fix-first work, which starts before the controls (point 11). AF-10 stays partly answered: doc 14 asked for the four documents before other pilot work, and the build is the largest part of that work |
| NW-8 | Closed in design | Section 7 restores 15 to 26 weeks, two complete billing periods and at least four display readings, which give three spans. The adviser may only raise the figures, and PC-1, CH-08 and EG-6 carry them. They match doc 13 §5.6 and §5.11 (FC-C5), which were opened for this reading | With a two-month billing cycle the worst alignment needs about 26 weeks, which is the ceiling (doc 13 §5.6). Doc 13 therefore requires the cycle to be known before commissioning; section 7 does not carry that over. One site, one meter and one season remain |
| NW-9 | Closed in design | The holder is neither the adviser nor the reviewer (CH-11, item 5; section 7) and is sent each checkpoint hash on the day it is produced | No holder has been asked. Counsel may be the holder, a risk left to the founders. Points 3, 5 and 6 |
| NW-10 | Partly closed | Docs 16, 17 and 18 exist as unsigned drafts, and the references to them resolve. All three were drafted before the amendments and contradict the amended text in the places listed at the end of this section. By a whitespace word count sections 1 to 12 hold 28,542 words, against 28,296 before; section 13 adds 1,248 | Docs 16 to 18 brought into line; the founders' signatures on doc 18; the effort ceiling; the specification. AF-29, AF-59 and AF-61 stay partly answered |
| AF-12 | Closed in design; was partly answered | T3 now requires the inspection without notice, with display reading, seal and serial check and conductor tracing, and the tier is derived by rule | The tier rule as built; the inspection report stating what notice was given and to whom. Point 10 |
| AF-14 | Closed in design; was partly answered | The inspection cannot be waived, and a load-test result outside the limit has a consequence with any reference | The criteria file with both rules; its hash received by the holder before commissioning |
| AF-16 | Closed in design; was partly answered | The signed policy, protected `main`, the answer to TV15-17, a witnessed signature attempt and change records are items of EG-1 (b) and stand before the core build | None of it exists: the policy is unwritten and `main` is unprotected. An outside person must be found to witness the attempt. Point 11 |
| AF-24 | Closed in design; was partly answered | As NW-4 | As NW-4; each party's confirmation through its own channel |
| AF-28 | Closed in design; was partly answered | No method is computed, so no figure reaches the owner and the use has no object before EG-8 | The definition of the use by audience, owed at EG-8; no carbon field in any package at EG-4 |
| AF-41 | Partly closed; was not answered | Two of the four checks were run by the study's editor on 2026-12-30 and are recorded in doc 02: the `npm test` chain under Node v24.14.1 on a full-history clone at `78e8e3c`, exit 0; and all 168 batches against their replayed twins, with no field other than `clock_skew_s` differing in 1,986 intervals. The record was read; neither check was repeated for this reading | The live site has not been opened, and no counsel has been consulted on the legacy assets. Both checks are the project's own. The suite passed after the dependencies of `relay` and `anchor` were installed from their lock files, so `npm test` on a clean clone equal to CI is still a fix to make (CH-13) |
| AF-45 | Closed in design; was partly answered | As NW-3: a limit for both kinds of reference, and the register named | The reference instrument's certificate; the criteria file |
| AF-56 | Closed in design; was partly answered | The ledger decision now waits for the funder row, due from the statements of work before the criterion is signed (EG-1 (b)), and section 6.2 excludes funding as a reason | The row is still empty. The statements of work have not been supplied to the study |
| AF-62 | Closed in design; was partly answered | The validity rule now covers operations in other accounts' transactions that name the anchoring account as source, and sequence bumps; the trial includes both (CH-11, item 4) | The ledger's rule is unread (TV15-09; EG-1 (c)). The trial is not run. The rule lapses if the ledger anchor is dropped |
| AF-72 | Closed in design; was partly answered | Nothing multiplies generation by a grid factor, and section 2 lists such a figure as NOT BUILT | The founders' decision (study FD-08); docs 16 to 18 |
| AF-77 | Closed in design; was partly answered | No figure exists before EG-8, where a practitioner's review must be dated before any figure reaches a party outside QWATT | The practitioner's report; study FD-08 taken |

Ratings that do not change. AF-05, AF-07, AF-50 and AF-52 were answered in design with a gap that A.2 named, and the gap is closed in the text. For AF-75 the gate EG-8 names the gaps by reference to the finding and does not list them. For AF-20 the closing evidence that A.2 named now exists inside the study folder: doc 03 §1.3 gives the counts of doc 19 §4.1, and both files were read. For AF-06, AF-26 and AF-47 the lists and the question are completed; nothing has been read and nobody has been asked. Fourteen findings stay partly answered. AF-13, AF-15, AF-55, AF-63 and AF-68 are not changed, and section 13 says so. AF-10, AF-29, AF-59, AF-61 and AF-69 are covered by the rows NW-6, NW-7 and NW-10. AF-19: the header lines are recommended and not applied, and the header of doc 04 still reads "Audited in doc 14". AF-21: the anchor is specified; the public-network question is not put to the founders. AF-23: the table is given; no outside party co-signs an exception, and the time of an exposure is still a claim. AF-57: doc 03 is aligned; the six disagreements wait for EG-1, and doc 04 has no table. Where section 13 writes "Risk accepted", the acceptance is the architect's proposal: the founders have signed nothing.

**Counts.** The 83 findings rated Critical, High or Medium, by the verdicts of A.2.

| Verdict | Before the amendments (A.2) | After |
|---|---|---|
| Answered in design | 55 | 65 |
| Partly answered | 24 | 15 |
| Not answered | 1 | 0 |
| Cannot be answered by design: needs external evidence | 3 | 3 |

Ten findings move from partly answered to answered in design: AF-12, AF-14, AF-16, AF-24, AF-28, AF-45, AF-56, AF-62, AF-72 and AF-77. AF-41 moves from not answered to partly answered. The seven Low findings are outside these counts and do not move. No finding is closed by evidence from outside the study. Section 3 still marks six findings "Accepted" that this reading holds partly answered: AF-10, AF-19, AF-29, AF-41, AF-59 and AF-69.

**The five verdicts for Version 2 as amended.** None changes. The amendments improve the text; the verdicts follow the evidence.

| Use | Verdict | What exists and what does not | Conditions that remain |
|---|---|---|---|
| Synthetic testing | Suitable with conditions. Unchanged | Conditions (b), (d) and (e) of A.3 are now written into the design: EG-1 (b), EG-4 and CH-16. Condition (a) was gated already and is now EG-1 (c). None is met in fact. The three RFCs and the ledger's rule are unread, the policy is unwritten, `main` is unprotected, the parameter file does not exist and no vector author is engaged. Doc 16 still places the carbon function in the build for EG-4 (BL-057). No tagged revision exists, which is what doc 14 §8.1 requires for "Suitable" | (a) The texts of EG-1 (c) read before any object of the new format is hashed. (b) The evidence of EG-1 (b), with the witnessed signature attempt. (c) The parameter file, with a status on every value. (d) An outside vector author engaged before writing; without one EG-4 is not passed. (e) Docs 16 and 18 brought into line, so that the gate run holds no carbon function. (f) Point 4 settled before the criterion is signed |
| Controlled physical pilot | Not suitable. Unchanged | Doc 14 §8.2 names four kinds of evidence and says that no single one suffices. (1) A revised plan that carries the actions of doc 14 §9.1: exists in part, as sections 7 and 10 of this unsigned draft; doc 13 is not revised and docs 16 to 18 do not yet follow. (2) The four-item procurement gate closed in writing: does not exist; no meter model, laboratory, installer or site is named. (3) Counsel's written answers and a named legal person: do not exist. (4) Bench readings from one physical meter: do not exist; no meter has been bought. The editor's two checks concern the existing prototype and are none of the four. The legacy units and wording are still public | Condition (a) of A.3 is met in the text for NW-1 to NW-5 and in part for NW-7. Conditions (b) to (f) of A.3 are all unmet: the four procurement documents; counsel's opinion and a legal person; the bench readings; the retirement steps and the corrected public sentences; signed engagements of the outside functions, with the nomination requests and replies. Added by this reading: points 1, 2, 6, 8 and 10 settled before the criteria file is hashed. Then EG-5 and the criteria hash dated before commissioning |
| External assurance | Not suitable. Unchanged | No amendment bears on it. No measured population, no legal person and no period of operated controls exist, and no body has been asked | As A.3: a completed reduced pilot with its report; the actions of doc 14 §9.2; a verification body's written statement after it has seen pilot data |
| Recognised registry integration | Not suitable. Unchanged | EG-2 gains the question on gross or net, AC or DC, and EG-1 (c) gains the registrant and participant terms. No text has been read and no question sent | As A.3: the actions of doc 14 §9.3; EG-1, EG-2 and EG-8; the Issuer's written answers; a registrant who is not a founder |
| Commercial certificate issuance | Not suitable. Unchanged and settled | QWATT is not an Issuer and holds no accreditation. The units, the contract and the wording remain public until the founders act | None. No set of corrective actions leads to this use |

**What the amendments introduced.** None of these points reopens the Critical finding. Points 1 and 8 should be settled first, because each leaves a gate or a control with an exit.

1. **Where the ledger anchor is dropped, nothing authorises a checkpoint.** Running the checkpoint needs no personal signature (section 5.4). CH-12 says the anchor transaction authorises a checkpoint, and section 6.2 drops that transaction with the service keys and the co-signing. In that branch the second service's check gates nothing: the diagram of section 5.2 sends the hash from the proposer on host 1 straight to the second anchor and the feed. The text does not say how the holder knows that a hash came from QWATT, or that host 2 agreed to it.
2. **No acceptance criterion requires a second-anchor proof.** PC-6 covers the holder's receipts only. Section 6.2 applies the criterion again at EG-6 and names no consequence. Where the ledger anchor is dropped, a pilot can pass with no public anchor checked by anyone.
3. **The 30-hour interval holds for the holder's copy only.** CH-11 and section 12.1 give about 30 hours for the second anchor as well. Section 6.2 counts an incomplete proof as no second anchor and allows 48 hours for completeness. It states no maximum delay between a checkpoint's day and the time its proof attests, and no verdict where that delay is exceeded or where the user has entered no result. QWATT's verifier does not check a proof against Bitcoin data.
4. **The criterion is measured on checkpoints that will not exist when the bench read runs.** It counts "every daily checkpoint of the bench read" over 14 days. CH-07, item 10, puts the bench read in the first month of the build, and doc 16 §5.6 puts the `evidence` module, which writes the checkpoint, late on the critical path. The criterion must say which hash is time-stamped, and over which 14 days, before it is signed.
5. **Daily delivery to the holder has no acknowledgement.** Receipts are weekly. No alert and no typed exception covers a day on which the hash did not reach the holder, and PC-6 does not say what a missing day means. The holder takes on a daily duty for 15 to 26 weeks; no candidate has been asked (TV15-13). If counsel is the holder, one paid adviser to QWATT gives the opinion of EG-3, confirms the legal texts of EG-1 and holds the trust roots. Whether counsel may confirm a receipt to a third party without QWATT's consent is not among the five questions of CH-06.
6. **The count of six outside parties omits the commissioning witness.** Section 2 lists owner, installer, laboratory, adviser, reviewer and counsel. Section 7 allows two combinations only: holder with counsel, and vector author with adviser. The witness is a separate function there. The persons who witness the signature attempt of EG-1 (b) and who repeat the run of EG-4 are not counted either.
7. **The engagement rule of section 10 is wider than intended.** "An outside person's act counts towards a gate only if that person's engagement and declaration of relationships are dated before it" covers, as written, the Issuer, the verification body and the payers of EG-2, who are not engaged and declare nothing. The rule needs a scope: persons who act for QWATT's evidence.
8. **EG-5 contradicts itself on the laboratory.** Sub-condition (a) requires an accredited laboratory's written quotation before any purchase. The stop condition of the same row says: "No laboratory: the pilot may run at T2 and says so." One of the two must go.
9. **The exception table does not say who signs when a personal key is the one exposed or lost.** Section 5.4 has both personal keys sign a key-exposure record. EG-4 lists a test package for the invented party and none for each typed exception, which doc 14 §9.1 (P-19) names as closing evidence.
10. **The tier rule is silent on time.** Lots approved before the inspection are T2. The text does not say whether they reach T3 by supersession or not at all, whether a period after the single inspection can be T3, or whether PC-4 and PC-5 apply at the inspection, where the reviewer would have to read the gateway clock without QWATT.
11. **The fix-first work starts before the controls of EG-1 (b).** It includes code changes and the move of the second service to another host (CH-13), made through the assistant while `main` is unprotected and the policy unsigned.

**What the reviewers of docs 16, 17 and 18 and the writer of the executive summary must carry over.**

| For | Carry over |
|---|---|
| Doc 16 | Take the carbon function out of the build and of the EG-4 run (BL-057, CAP-50, the Phase 4 deliverables, §5.6 item 6). Holder: daily hashes, a party that is neither adviser nor reviewer (CAP-33, BL-065, BL-067). Criteria file: the inspection without notice, the one load-test rule and the floor as fixed design, not as options (BL-066). Pilot operation of 15 to 26 weeks, where §5.6 computes with 60 to 120 days. BL-027: the inventory and both estimates owed before the criterion is signed, with the criterion of section 6.2 and point 4. The order of the spike and of the ledger-anchor work (BL-030, BL-046). The items of EG-1 (b) before the core build and EG-5 (a) before any purchase. BL-008 and BL-009: the two checks are run; making `npm test` on a clean clone equal to CI is not. BL-010 stays |
| Doc 17 | The decisions study FD-08, study FD-17 and study FD-19 are written as open choices among options; this document now proposes one answer to each, and the founders have taken none. The three points of order in its §2.1 are overtaken by section 13. DEP-07 (weekly), OQ-60 and assumption 12 (no criterion), the closing line for TV13-25 (one calculation in the verifier). OQ-65: TV02-14, TV02-15 and TV15-02 are closed; the live site and counsel remain. New open points: points 1 to 11 above |
| Doc 18 | The ten records of the second table of section 11 (ADR-009, ADR-010, ADR-015, ADR-019, ADR-027, ADR-028, ADR-032, ADR-033, ADR-034, ADR-036), and its §5, rows 2, 3 and 19 to 21. ADR-027 and ADR-028 must state the branch without the ledger anchor and answer point 1. ADR-032 says six outside parties: see point 6. Every record stays a proposal until both founders sign |
| Executive summary | The five verdicts are unchanged. The counts are 65 answered in design, 15 partly answered and 3 that no design can answer; they are readings of text by the same AI-assisted process, and no finding is closed by evidence from outside the study. Of the evidence doc 14 §8.2 lists for the pilot, only an unsigned revised plan exists. Two of the four checks of AF-41 were run, by the study's editor; the live site is unopened and counsel unconsulted. Nothing of Version 2 is built, no gate is passed, no outside party is engaged, and the legacy units and wording are still public. Annex A, with this section, is not an independent audit and must not be cited as one. A "risk accepted" in section 13 is a proposal to the founders, not their decision |

### A.7 Third reading, limited to the points of A.6

**What this reading is.** It is a third reading, in the role and by the process that A.1 describes, of the eleven numbered points and the four minor points of A.6, of the three weaknesses A.6 left partly closed (NW-6, NW-7 and NW-10) and of the six rows re-marked in section 3, each checked in sections 1 to 12 wherever the matter appears and not in the table of section 13.2; docs 14, 16, 17 and 18 and the headers of the folder were opened only to test a statement, nothing outside the study folder was consulted, and this is the last reading of Version 2 within this study.

**State of each point.** "Closed in design" and "Partly closed" have the meanings of A.6. "Not closed" means that the text still holds the defect. A row marked "Closed in design" is not a closed finding: nothing it describes is built, signed or engaged. The numbers are those of the list in A.6.

| Point | Status | Reason | What remains, and who decides |
|---|---|---|---|
| 1 | Closed in design | CH-11 (items 5 and 7), CH-12 and sections 2, 5.2 to 5.4 and 11 now say, for both branches, that no hash leaves QWATT before the second service returns the same hash, that each host sends it to the holder from an address notified once under both personal keys, and that both founders sign the weekly receipt | Where the ledger anchor is dropped no key signs a daily message. The hosts' agreement is then shown after the fact, by the countersigned receipt, and until that receipt the holder attributes a hash by its sender address alone. The founders accept or refuse this when they sign the criterion (EG-1 (b)); the holder's terms fix the channel (EG-5 (b)) |
| 2 | Closed in design | PC-6 requires, for every checkpoint hash in the package, a complete second-anchor proof that the reviewer has verified with a tool QWATT did not supply, and section 6.2 makes a failure of PC-6 a failed pilot | No reviewer is engaged, and what such a check needs is unanswered (TV15-08). The reviewer, in the engagement terms; the founders, by the spike |
| 3 | Closed in design | Section 6.2 fixes a maximum delay of 48 hours from the end of the checkpoint's day and four verdicts, and CH-11 and section 12.1 now give the 30 hours to the holder's copy only | The 30 hours hold at the default anchoring hour: CH-11 (item 5) records no miss for a hash that reaches the holder at any time on the following UTC day. How the checkpoint run establishes that a proof is complete and in time is not stated. The founders, in the parameter file and the signed criterion |
| 4 | Closed in design | The criterion of section 6.2 names the hash (the SHA-256 of each UTC day's file of bench readings, which is not a checkpoint), the first 14 consecutive days of the bench read and the order: signed before the spike, applied at EG-4 | The criterion is unsigned, and nothing outside QWATT fixes the date of its signature. The second window of the fallback needs a bench read of four weeks, where CH-07 (item 10) allows two. The founders, at EG-1 (b) |
| 5 | Partly closed | A day not delivered is now a missed anchor that PC-6 counts, and counsel has a sixth question, but nothing acknowledges or alerts on a single day, so a miss is seen up to a week late, and counsel may still give the opinion of EG-3, confirm the legal texts of EG-1 and hold the trust roots | The interval of the receipts, and whether one paid adviser holds three functions. The founders and the holder, in the holder's terms (EG-5 (b)); counsel, by the answer to the sixth question (EG-3) |
| 6 | Closed in design | Sections 2, 7 and 11 and TV15-13 count nine functions and two single acts, name the only combinations allowed and give seven to eleven distinct outside parties; the arithmetic was checked against the table of section 7 | None has been asked and no fee is known (TV15-13, TV15-19). The candidates; the founders |
| 7 | Closed in design | Section 10 binds a person who performs a function of section 7 for the pilot or for a gate, and exempts a party that is only asked a question | As now written the rule also binds counsel, the installer and the laboratory, for whom EG-3 and EG-5 (b) list no declaration of relationships. The founders, in the engagement papers |
| 8 | Closed in design | The exit is deleted: EG-5 stops every purchase where a document of (a) is missing, "the laboratory's quotation included", and section 7 requires the quotation before any purchase and the certificate for T3 only | No laboratory has been asked (TV15-07). The laboratory; the founders |
| 9 | Closed in design | Section 5.4 says that a lost or exposed personal key does not sign its own record, which carries the other founder's key and the replacement key, and EG-4 and CH-17 require one test package per typed exception | One founder then enrols the other's replacement key, and the only check is each founder's notice to the holder: how the holder knows the notice of the founder whose key is gone is not stated. A personal key that is lost and not exposed has no typed exception of its own. The founders and the holder, in the holder's terms; the architect, in the specification |
| 10 | Closed in design | CH-07 (item 2) and section 7 say that a lot keeps the tier of its approval day, that any span reaches T3 by a superseding lot once the five conditions exist, and that PC-1 applies at the inspection where PC-4 and PC-5 do not | The gateway clock and the inverter-off test are never observed without notice. The founders, as a risk to accept. The two rows at the foot of this table concern the same passages |
| 11 | Closed in design | Section 10, EG-1, CH-10, CH-13 and CH-18 place the fix-first work after the first five items of EG-1 (b), the CI item excepted, and stop it where nobody outside witnesses the signature attempt | The CI item and the repository edits of EG-1 (a) (CH-04: `stellar.toml`, the notices, the wording test) are still made before the controls. Nothing requires the policy and the protection of `main`, which need no outside person, to come first. The founders |
| Minor: load test without a certificate | Closed in design | CH-07 (item 9) says that a comparison with a reference that has no certificate is not a load test and is not reported as one, which agrees with the minimum that AF-45 set in doc 14 | With such an instrument PF-3 cannot apply and the pilot stays at T2. Whether commissioning may proceed with no load test at all is not stated. The adviser, in the criteria file |
| Minor: author of the vector file | Closed in design | CH-16 says that the file names who wrote the expected results and is marked "written before the source was read" | The file does not exist. Nothing to decide before EG-8 |
| Minor: gaps of AF-75 | Closed in design | EG-8 lists the five gaps, and they are those of the corrective action of AF-75 in doc 14, which was opened for this reading | Nothing before EG-8 |
| Minor: billing cycle | Closed in design | Section 7 requires the billing cycle and the reading dates to be known before commissioning and says that a two-month cycle can need the whole 26 weeks | No site is named. The founders, at EG-5 (a) |
| NW-6 | Partly closed | Points 1 to 4 are closed in design, but the inventory of reused and new parts and the effort figure for each branch, which the correction of NW-6 requires before the choice, are in neither this document nor doc 16, where BL-027 lists them as work to do | The inventory, both figures and the funder row, owed with the signed criterion (EG-1 (b)); the statements of work (TV15-11); the spike; the public-network question, which is not put to the founders. AF-21 and AF-69 stay partly answered. The founders |
| NW-7 | Closed in design | Points 7, 8 and 11, which A.6 held open in the gate order, are closed, and the four corrections that A.4 asked for are in sections 9.1 and 10 | The core build still precedes the four procurement documents. That is AF-10, which section 3 now marks "Accepted in part" with the risk stated, and it stays partly answered. None of the evidence of EG-1 (b) exists. The founders |
| NW-10 | Partly closed | Docs 16, 17 and 18 still hold the contradictions listed at the end of A.6 (checked by text search for BL-057, CAP-33, BL-067, DEP-07 and ADR-032) and now differ from the amendments of section 13.2 as well; no record is signed, no ceiling is set and no specification exists | The alignment listed at the end of this section; the signatures on doc 18; the ceiling; the specification. By a whitespace count this document holds 29,328 words from its title to the end of section 12, against 28,542 at the second reading: the cuts that section 13.2 records did not pay for the additions. AF-29, AF-59 and AF-61 stay partly answered. The reviewers of docs 16 to 18; the founders |
| Section 3, six rows re-marked | Closed in design | AF-10, AF-19, AF-29, AF-41, AF-59 and AF-69 read "Accepted in part", each row names what is not adopted or not delivered, the tally of 74 and 16 matches a count of the rows, and the fifteen such rows among the 83 findings are the fifteen this annex holds partly answered | The row for AF-19 is overtaken. After this document was last edited, the study's editor added an authorship row to the headers of docs 02 to 14, changed the header of doc 04 to "Reviewed in doc 14" and added a folder index (`README.md`). At 11:28 UTC on 2026-12-30 docs 15 to 19 carried no such row, no header carried the "Version 2 disposition" row that the index says each Version 1 design document carries, and the index listed an executive summary that did not exist. AF-19 is not re-rated on an edit in progress. The editor |
| Added: the word "visit" | Not closed | Section 7 now defines a visit as arranged with QWATT and says that the inspection without notice is not one, while section 2 states the hypothesis as falsified "at any visit" and CH-07 (item 3) requires the photographed display reading "at each visit": read with the definition, both leave out the one reading taken without notice, to which PC-1 applies | One wording for the three places. The architect, in the specification; the adviser, in the criteria file, before its hash is signed |
| Added: how T3 is reached | Not closed | Section 11 (ADR-015) and row 10 of section 13.2 say that T3 is reached only by a superseding lot, while CH-07 (item 2) gives a lot the tier its evidence supports on the day of its approval, so that a lot first approved after the closing reading of its span, with the five conditions met, would be T3 at once | Which statement holds, written once as the tier rule that the `lots` module and the verifier apply. The architect, in doc 18 (ADR-015) and the specification |

The last two rows are contradictions that the amendments of section 13.2 introduced. Both are matters of wording. Neither reopens a finding or changes a count below.

**Final counts.** The 83 findings rated Critical, High or Medium, by the verdicts of A.2: 65 answered in design, 15 partly answered, none not answered, and 3 that cannot be answered by design and need external evidence (AF-06, AF-26, AF-47). No finding moves in this reading. The fifteen are AF-10, AF-13, AF-15, AF-19, AF-21, AF-23, AF-29, AF-41, AF-55, AF-57, AF-59, AF-61, AF-63, AF-68 and AF-69. The seven Low findings are outside these counts and do not move: six answered in design, AF-88 partly answered. No finding is closed by evidence from outside the study.

**The five verdicts, as they finally stand for Version 2 as designed.** None changes. The evidence that doc 14 §8.2 names was looked for in the study folder and is not there. A.6 gives the conditions for each.

- Synthetic testing: Suitable with conditions. Unchanged. Conditions (a) to (f) of A.6; (f) is now met in the text, the others are unmet in fact, and no tagged revision exists.
- Controlled physical pilot: Not suitable. Unchanged. Of the four kinds of evidence of doc 14 §8.2 only the first exists, in part, as an unsigned draft; there is no procurement document, no answer from counsel, no legal person and no bench reading. Conditions as A.6; where A.6 adds "points 1, 2, 6, 8 and 10 settled", these are now settled in the text, and point 5 and the two added rows above take their place.
- External assurance: Not suitable. Unchanged. Conditions as A.6.
- Recognised registry integration: Not suitable. Unchanged. Conditions as A.6.
- Commercial certificate issuance: Not suitable. Unchanged and settled. No set of corrective actions leads to this use.

**What docs 16, 17 and 18 and the executive summary must carry.** The list at the end of A.6 stands, except the last sentence of its row for doc 17: of points 1 to 11 only point 5 is still an open point. What the last column of a row marked "Closed in design" names is a detail to fix or a risk for the founders to accept (doc 17 §2), not an open point of the design.

| For | To bring into line with the design as amended by section 13.2 | Open points after this reading |
|---|---|---|
| Doc 16 | Doc 16 §1.3 and §2.1 let the fix-first work start at once, where only the CI item now may (point 11). Counsel's questions are six (CAP-91, BL-059). The holder receives each day's hash from each host and returns weekly receipts that both founders sign (CAP-33, BL-067). PC-6 as amended, with every second-anchor proof verified by the reviewer (BL-066). The criterion as section 6.2 now words it (BL-027, BL-030). One test package per typed exception at EG-4. Seven to eleven outside parties and the two single acts (BL-065) | BL-027: the inventory and both effort figures (NW-6). The effort ceiling (NW-10). The interval of the holder's receipts (point 5) |
| Doc 17 | DEP-07: daily, from each host, to a holder who is neither adviser nor reviewer. DEP-09: six questions. Doc 17 §4 says that without DEP-03 the pilot may still run at T2; this no longer holds for the laboratory's quotation (point 8). OQ-60: the criterion exists in text and is unsigned | Point 5. NW-6: the inventory, the figures, the statements of work (TV15-11) and the public-network question. NW-10. The two added rows. The header rows and the index (AF-19) |
| Doc 18 | ADR-032: at least seven outside parties, not six, and 15 to 26 weeks. ADR-027: agreement of both hosts before a hash leaves QWATT, the 48 hours and the four verdicts, the countersigned weekly receipt. ADR-028: no anchoring account in the branch without the ledger anchor; who signs when a personal key is lost or exposed. ADR-034: the order of section 10, where the record lets the fix-first work start at once | ADR-015: which statement of the T3 rule holds. ADR-027: point 5 and NW-6. Every record stays a proposal until both founders sign (NW-10) |
| Executive summary | The five verdicts are unchanged. The counts are 65 answered in design, 15 partly answered and 3 that no design can answer. Of the eleven points of A.6, ten are closed in design, as are the four minor points and NW-7. These are readings of text by the same AI-assisted process | Point 5, NW-6, NW-10 and two contradictions of wording are open in the design. Everything that needs evidence is open: nothing of Version 2 is built, no gate is passed, no outside party is engaged, the live site is unopened, counsel is unconsulted, and the legacy units and wording are still public. Of the evidence doc 14 §8.2 lists for the pilot, only an unsigned revised plan exists. Annex A, with this section, is not an independent audit and must not be cited as one. A "risk accepted" in section 13 is a proposal to the founders, not their decision |
