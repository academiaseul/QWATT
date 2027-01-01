# QWATT architecture and feasibility study

| | |
|---|---|
| What this folder is | An early-stage architecture and feasibility study for QWATT, written to the founders' brief: an assessment of what exists, regulatory and standards research, a Version 1 reference architecture, an adversarial review of it, and a reduced Version 2. A first draft of the Version 2 specification (doc 20) and an auditor-role reading of it (doc 20a) were added on 2026-12-31, after the study closed |
| Authorship | Drafted by an AI system on the founders' brief. Not reviewed by any person outside QWATT (section 1, item 2) |
| Status | Draft for founder review. Nothing in this folder is implemented unless a document says so, row by row |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f`, both read-only |
| What was changed | Only this folder. No code, website, account, contract or deployment was changed, and no transaction was sent to any network |
| What it recommends | Doc 01 gives the conclusions. Every correction to the site, the repositories, the accounts or the contract is a recommendation to the founders; none has been carried out |

## 1. Read this before anything else

These limits apply to every document in the folder. The documents repeat them where they matter; they are collected here so that nobody has to find them.

1. **No physical meter has been read.** Everything QWATT has run used simulated data or one public dataset, on the Stellar test network. The study did not change that. Every design in this folder is a proposal (doc 02).
2. **The study was prepared with an AI system, on the founders' brief.** The repository assessment, the research, the fact-check of the research, the designs, the review in doc 14, the readings of Version 2 in doc 15 Annex A and the checks listed in section 7 were all produced that way, in separate passes with separate instructions. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" in the documents name those passes. Their independence from one another is independence of instruction and of what each was given to read, and nothing more. No person outside QWATT has reviewed any document. No lawyer, metrologist, accredited verifier, registry, Issuer or regulator has seen it. The commit history names the same kind of AI system as author or co-author of most of QWATT's code (doc 02 §7).
3. **Doc 14 is not an external audit.** The brief asks for a review in the role of an independent auditor. Doc 14 is that: an internal adversarial review. Neither it nor the readings of Version 2 in doc 15 Annex A may be cited as third-party assurance or as an independent audit (doc 14 §0).
4. **Most external sources were not opened.** The study registered 666 sources: 117 fetched, 531 seen only as summaries written by a web-search tool, 18 from memory. The 117 are mostly QWATT's own repository files and Stellar documentation. None comes from the site of the certificate scheme, the registry, the Chilean energy authorities, or the energy and carbon standards bodies on which the study's conclusions about certificates and claims depend (doc 19 §2.1). Statements about what those bodies require are leads to check at the publisher. They are marked `TO VERIFY` where a decision depends on them, and doc 17 collects the checks.
5. **This is not legal, tax or regulatory advice.** Questions that need Chilean counsel are listed as questions (doc 17).
6. **The live website was checked for content only, one day after the study date.** On the study date the study environment could not reach the site, which was reviewed from its source in the repository at the basis commit. On 2026-12-31 the founders allowed access, and the files served at `https://qwatt.org` were compared with that commit: of the 209 files that a deployment of the commit would serve, 208 were served with the commit's content, none with a different content, and one, `package.json`, was not served (doc 02 §9). Which commit the hosting service built from is an open check, no page was rendered in a browser, and the result holds for that day only (doc 02 §14, TV02-01).
7. **Nobody outside QWATT was contacted.** No partner, recognition, accreditation or authorization is claimed anywhere. Where a document names a scheme, a registry, an Issuer or an authority, it describes that body's published role as the research saw it, and nothing more.
8. **Effort and cost figures are estimates.** Where a document gives person-weeks or costs, it says how the figure was obtained. None has been tested against delivery.

## 2. Where to start

| If you have | Read |
|---|---|
| 20 minutes | Doc 01 |
| 1 hour | Doc 01; doc 14 §0, §2 and §8; doc 15 §2 (Version 2 on one page), §13 (what changed after the review of Version 2) and Annex A (the review's reading of Version 2) |
| To decide what to do next | Doc 16 (what to build, in order), doc 17 (what must be answered first, and by whom), doc 18 (the decisions and their status) |
| To start the build of Version 2 | Doc 15 §2, then doc 20 (the specification, first draft) for the formats, the rules and the verifier's steps, read together with doc 20a §7 (what the draft is and is not suitable for), and doc 16 for the order of work |
| To check a statement about the existing code | Doc 02, which cites `path:line` in the two repositories |
| To check a statement about a law, a scheme or a standard | Doc 19 §5 for the source and how it was retrieved; then the publisher |

## 3. The documents

The brief lists nineteen deliverables. They are numbered 01 to 19 as in the brief. Three were split in two for length; the second part carries the suffix `a`.

| No. | Document | What it answers | Kind |
|---|---|---|---|
| 01 | [Executive summary](01-executive-summary.md) | What the study concludes, and the twelve final-decision questions of the brief | Summary |
| 02 | [Existing capability assessment](02-existing-capability-assessment.md) | What exists today in the two repositories, classified capability by capability | Assessment of implemented work |
| 03 | [Regulatory and standards research, part A](03-regulatory-and-standards-research.md) | Method, summary, Chile and Latin America | Research |
| 03a | [Regulatory and standards research, part B](03a-international-frameworks-and-standards.md) | International frameworks, certificate schemes, metering standards | Research |
| 04 | [Strategic operating model comparison](04-strategic-operating-model-comparison.md) | Models A to E against ten criteria; which roles QWATT can and cannot hold | Analysis |
| 05 | [System architecture, Version 1](05-system-architecture-v1.md) | The fourteen layers of the brief as a reference design | Proposed design, Version 1 |
| 05a | [Engineering specification, Version 1](05a-engineering-specification-v1.md) | Modules, data model, interfaces, events, tests, operations | Proposed design, Version 1 |
| 06 | [Energy data and validation specification](06-energy-data-and-validation-specification.md) | Physical measurement, ingestion, reconciliation, measurement tiers | Proposed design, Version 1 |
| 06a | [Validation rule catalogue](06a-validation-rule-catalogue.md) | Rules DQ-001 to DQ-032 and detectors SA-001 to SA-005 | Proposed design, Version 1 |
| 07 | [Carbon accounting methodology](07-carbon-accounting-methodology.md) | Location-based and market-based calculation, hourly matching, what may not be claimed | Proposed design, Version 1 |
| 08 | [Environmental attribute and certificate specification](08-environmental-attribute-and-certificate-specification.md) | Attribute ownership, certificate tracking records, double-counting controls | Proposed design, Version 1 |
| 09 | [Cryptographic evidence and verification architecture](09-cryptographic-evidence-and-verification-architecture.md) | Hashing, signing, the evidence log, anchoring, what the ledger does and does not prove | Proposed design, Version 1 |
| 10 | [Security threat model](10-security-threat-model.md) | Threats T-01 to T-37, controls, adversarial tests | Proposed design, Version 1 |
| 11 | [Governance and responsibility matrix](11-governance-and-responsibility-matrix.md) | Roles, separation of duties, key custody, conflicts of interest | Proposed design, Version 1 |
| 12 | [Registry interoperability specification](12-registry-interoperability-specification.md) | What QWATT could exchange with a recognised registry, and what it cannot observe | Proposed design, Version 1 |
| 13 | [Pilot implementation plan](13-pilot-implementation-plan.md) | Environments, gates, acceptance criteria, pass rule | Proposed plan, Version 1 |
| 14 | [Independent auditor report: an auditor-role review of Version 1](14-independent-auditor-report.md) | Ninety findings, five suitability conclusions, corrective actions | Internal adversarial review, not an external audit |
| 15 | [Revised system architecture, Version 2](15-system-architecture-v2.md) | The response to every finding; the reduced architecture; Stellar layer by layer; the smallest credible pilot; the evidence gates; in Annex A, the review's readings of Version 2 | Proposed design, Version 2 |
| 16 | [Roadmap and prioritized engineering backlog](16-prioritized-engineering-backlog.md) | Phases 0 to 8, the capability matrix in the brief's four categories, the backlog, the first 30, 60 and 90 days | Plan |
| 17 | [Open questions and unresolved dependencies](17-open-questions-and-unresolved-dependencies.md) | Questions, founder decisions, external dependencies, the `TO VERIFY` register | Register |
| 18 | [Architecture decision records](18-architecture-decision-records.md) | Every decision of the study, with status and what would reverse it | Decision records |
| 19 | [References and source verification register](19-references-and-source-verification-register.md) | Every source, how it was retrieved, which claims were re-checked and with what result | Generated register |
| 20 | [Version 2 specification, first draft](20-version-2-specification.md) | What the Version 2 build must do, object by object: the cryptographic profile, readings and intervals, the fourteen rules, lots, the evidence log, checkpoints and anchors, the package, the verifier's steps and outputs, the data model and the commands. Its nine reference tables are generated from the definition files in `spec/`; the class predicates of the rules are in `spec/rules.json` and are not printed in the document | Specification draft. Proposal, unsigned. Not one of the nineteen deliverables: added on 2026-12-31 because doc 15 CH-20 proposes it and doc 16 lists it as BL-033 |
| 20a | [Auditor-role reading of the specification draft](20a-auditor-reading-of-the-specification.md) | Sixty-three findings on doc 20, the response to each, a second reading, and five conclusions on what the draft may be used for | Internal adversarial reading, not an external audit. Dated record |
| 21 | [Process diagram: from a meter reading to a certificate issued by someone else](21-certificate-process-diagram.md) | One diagram with reading notes: the Version 2 evidence path beside the reported steps of a scheme's registry, and the one link between them, which is not built | Restates doc 15, doc 03a and doc 08; decides nothing. Added on 2027-01-01 |

```mermaid
flowchart TD
    B["Founders' brief"]
    R["Research working papers<br/>and fact-checks"]
    D02["02 Existing capability"]
    D03["03, 03a Research"]
    D04["04 Operating model"]
    V1["05 to 13 Version 1<br/>reference design and pilot plan"]
    D14["14 Auditor-role review"]
    D15["15 Version 2"]
    D16["16 Roadmap and backlog"]
    D17["17 Open questions"]
    D18["18 Decision records"]
    D01["01 Executive summary"]
    D19["19 Source register<br/>(generated)"]
    D20["20 Specification draft<br/>(added after the study)"]
    D20a["20a Auditor-role reading<br/>of the draft"]
    D21["21 Certificate process<br/>diagram"]

    B --> D02
    B --> R
    R --> D03
    R --> D19
    D02 --> D04
    D03 --> D04
    D04 --> V1
    D02 --> V1
    D03 --> V1
    V1 --> D14
    D02 --> D14
    D14 --> D15
    V1 --> D15
    D15 --> D16
    D15 --> D17
    D15 --> D18
    D15 --> D20
    D16 --> D20
    D20 --> D20a
    D15 --> D21
    D16 --> D01
    D17 --> D01
    D18 --> D01
    D14 --> D01
```

## 4. Version 1 and Version 2

Version 1 (docs 05 to 13) specifies all fourteen layers of the brief at implementation level, with five interfaces and a complete certificate lifecycle. It is a reference design, and it is far larger than two founders can build or operate. Doc 14 says so and says what else is wrong with it.

Version 2 (doc 15) is the study's recommendation. It answers each finding of doc 14, removes or defers most of Version 1, and states the evidence required before each next step. The review read Version 2 as well (doc 15 Annex A). It did not change any of its five suitability conclusions: a better design on paper is not evidence, and the evidence it asks for before a physical pilot does not exist yet.

Rules for reading the two together:

1. Where doc 15 and a Version 1 document differ, doc 15 prevails.
2. A part of Version 1 that doc 15 defers stays as a reference for later work. It is not a commitment and not part of the backlog.
3. A part of Version 1 that doc 15 removes should not be built. Doc 18 records the decision.
4. Each Version 1 design document carries a "Version 2 disposition" row in its header that points to the relevant part of doc 15.
5. Docs 02, 03, 03a and 04 are assessment, research and analysis. Version 2 does not replace them; doc 14 lists what is weak in them.
6. Doc 20 is a first draft of the one maintained specification that doc 15 CH-20 proposes. It is a proposal like every other design here. Until both founders adopt it, doc 15 sections 1 to 13 prevail where the two differ. Docs 01 and 15 to 18 were closed before it was written and were not edited: where they say that the specification is not written, they describe the state on the study date.
7. Doc 20a records an auditor-role reading of doc 20, made on 2026-12-31 in separate passes of the same AI system. The first reading made 63 findings (2 Critical, 24 High, 30 Medium, 7 Low). The response accepted 30 in full and 33 in part and amended doc 20 and the definition files. The second reading held 27 findings closed in design, 35 partly closed and 1 open, and recorded seven contradictions that the amendments introduced and that are design decisions, not slips (doc 20a §6). Its conclusions (doc 20a §7): the draft is suitable with conditions as the text the founders read and decide on, and as the basis for building the cryptographic profile; it is not suitable as the basis for the sealed vector set, for building the five modules, or as the specification of a physical pilot. Doc 14 and doc 15 Annex A were not reopened, and none of their findings, counts or conclusions changed. Doc 20 §38 lists the open points of the draft with who decides each; a default stated there is not a decision.

## 5. Conventions

**Separation of fact, research and proposal.** Each document states its kind in its header. Implemented functionality is described only in doc 02 and is cited to `path:line`. Research is in docs 03, 03a and 19. Everything else is proposal.

**Capability status.** Every capability carries exactly one status from the brief's list: *Implemented and tested*; *Implemented but not independently verified*; *Partially implemented*; *Proposed*; *Requires external integration*; *Requires independent accreditation*; *Requires regulatory or registry authorization*; *To verify*. Nothing in the two repositories has been independently verified, so the first status is used for nothing that an outside party would rely on (doc 02 §2).

**`TO VERIFY`.** Marks a statement that a decision depends on and that was not confirmed in a primary source. Local identifiers have a document prefix. Doc 17 is the consolidated register.

**Citations.** `[R<n>:<ID>]` points to a source in doc 19 §5, where `R<n>` is the research stream. `QWATT:path:line` and `soroban:path:line` point into the two repositories at the basis commits. `doc NN §x` points to a section of another document in this folder.

**Identifier series.**

| Series | Meaning | Defined in |
|---|---|---|
| `T-nn` | Threat | Doc 10 |
| `DQ-nnn`, `SA-nnn` | Deterministic validation rule; statistical detector | Doc 06a |
| `AF-nn` | Finding of the auditor-role review | Doc 14 |
| `CH-nn`, `EG-n` | Version 2 change record; evidence gate | Doc 15 |
| `CAP-nn`, `BL-nnn` | Capability; backlog item | Doc 16 |
| `OQ-nn`, `study FD-nn`, `DEP-nn` | Open question; founder decision; external dependency. "study FD" keeps these apart from the `FD-nn` decisions already recorded in the QWATT repository | Doc 17 |
| `ADR-nnn` | Architecture decision record | Doc 18 |

**Vocabulary.** The documents use a fixed vocabulary for internal records (for example *energy lot*, *evidence package*, *certificate tracking record*) and do not call any internal record a certificate, a credit or an offset. A renewable electricity certificate is not a carbon credit, and neither is created by anything in this design (docs 07 and 08).

## 6. Supporting material

| Folder | Content |
|---|---|
| [`working-papers/`](working-papers/README.md) | The research notes of the eight research streams, their fact-check files, and the consolidated source register `sources.json` from which doc 19 is generated. Unedited. Also the result file of the live-site comparison (section 7). Not part of the nineteen deliverables |
| [`tools/`](tools/README.md) | Small scripts that check citations, cross-references, identifiers and wording in these documents and regenerate doc 19, and the two scripts of the comparisons in section 7. Documentation tooling only; the repository's test suite does not run them |
| `spec/` | Eight JSON definition files (entities, state sets, rules, log entry types, typed exceptions, verdicts, commands, constants) from which `tools/gen-spec-tables.py` generates the tables of doc 20. `rules.json` also holds the class predicates of the fourteen rules, which no table prints; 42 of the 43 classes are proposals that no person has checked (doc 20a §5). No code reads these files, and as they stand none can: types and constraints are sentences (doc 20 §1) |

The first two folders exist so that a reader can trace and re-check the study. Either can be removed without affecting the numbered documents, except that doc 19 and the tables of doc 20 can then no longer be regenerated. The third is part of doc 20.

## 7. State of the checks

The checks below were run over the files of this folder on 2026-12-31, after doc 20 was added; they were first run on 2026-12-30, at the end of the study. They are mechanical. They show that the documents are internally consistent: that a citation key exists, that a cross-reference points at a heading, that an identifier is defined. They say nothing about whether a statement is true.

<!-- checks:start -->
| Check | Result |
|---|---|
| Documents | 25 numbered files, 576,713 words |
| Citations (`tools/cite-check.mjs`) | 25 files checked; 0 citation keys that are not in the source register |
| Cross-references (`tools/xref-check.mjs`) | 3,078 references of the form `doc NN §x` checked; 0 unresolved |
| Identifiers (`tools/id-check.mjs`) | AF 90; ADR 36; BL 88; CAP 91; OQ 89; FD 21; DEP 21; T 37; DQ 32; SA 5; CH 20; EG 9 defined; 0 uses of an undefined identifier |
| Mermaid diagrams (rendered with mermaid-cli) | 55 diagrams; 0 failures |
| Wording linter (`tools/lint-claims.mjs`) | 11 candidate lines, each read: lists of statements that must not be made, quotations of repository or source text, and descriptions of external schemes |
| Generated tables of doc 20 (`tools/gen-spec-tables.py --check --all`) | 9 tables equal to the definition files in `spec/`; doc 20 has 29,743 words against the limit of 30,000 (doc 15 CH-20), not counting the rule predicates in `spec/rules.json` |
<!-- checks:end -->

Four checks were also run on the existing system, read-only: three on 2026-12-30 on separate copies at the basis commit, and one on 2026-12-31 against the live site. Doc 02 §1, §5, §6 and §9 record them.

| Check on the existing system | Result |
|---|---|
| Repository test chain (`npm test`), full git history, Node v22.24.0 | Exit 0 |
| The same chain under Node v24.14.1, the version CI pins | Exit 0 |
| All 168 published batches of the seven-day run compared with an offline replay (`tools/compare-batches.py`) | Only `clock_skew_s` differs, and the three hash values derived from it |
| The files served at `https://qwatt.org` on 2026-12-31 compared with the basis commit (`tools/live-site-check.py`) | Of the 209 files that a deployment of the commit would serve, 208 equal by SHA-256, none different, and `package.json` not served (404). The hosting record was not read and no page was rendered in a browser |

## 8. What the study did not do

1. It did not read a physical meter, visit a site, or operate any equipment.
2. It did not open the primary texts of the certificate scheme, the registry, the Chilean energy authorities or the standards bodies.
3. It did not contact any person or organisation.
4. It did not obtain legal advice.
5. It did not write production code, change the website, send a transaction, or deploy anything.
6. It did not read the hosting record of the live website or render a page in a browser. It compared the files served on 2026-12-31 with the basis commit (doc 02 §9); for the first gate the comparison is repeated after the public corrections are deployed (doc 15 §10).
7. It did not have its conclusions reviewed by anyone outside QWATT.
8. It did not reopen doc 14 or doc 15 Annex A for doc 20. Doc 20 was read in the auditor's role by separate passes of the same AI system (doc 20a); that reading is internal, no person outside QWATT has read doc 20, and nobody has executed a rule predicate, a vector or a verifier step of it.

Each of these is a step that the founders, and people they engage, have to take. Docs 16 and 17 say in what order.
