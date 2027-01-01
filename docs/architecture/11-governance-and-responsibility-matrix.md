# 11 · Governance and Responsibility Matrix

| | |
|---|---|
| Document type | Proposed design, Version 1 |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Reviewed in doc 14 and revised in doc 15. Where they differ, doc 15 prevails. |
| Version 2 disposition | Section 1 records today's state. Doc 15 §8 reduces the rest: six roles, five keys or three, no third signer, no label raised by a signature. See doc 15. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

This document owns Layer 12: roles, permissions, RACI, separation of duties and key custody. Section 1 states what exists today, with repository evidence. Sections 2 to 10 are proposed; nothing in them exists unless a Status cell says so. External sources marked fetched were read; those marked third-party mirror were read in an unofficial copy; every other source was seen only as a search-result snippet. All except the fetched ones are TO VERIFY at the primary source (doc 19). Enforcement mechanics are in doc 05a (authentication, technical authorization) and doc 09 (signatures, rotation); transition guards are in doc 06 §5.3 and §5.11 and in doc 08 §B.4; threats are in doc 10. Where a permission here and a guard there differ, the stricter one applies until doc 15 settles it.

## 1. Governance today (implemented; repository evidence)

### 1.1 Hosts, keys and accounts

|Asset|Held or operated by|Evidence|
|---|---|---|
|Proposer host: one VPS (DigitalOcean, Ubuntu 24.04) running the simulator, batcher, proposer, publisher and relay proposer|Diego Ostertag|`QWATT:docs/DELIVERABLE-3-EVIDENCE.md:67`, `QWATT:docs/RUNBOOK.md:12`, `QWATT:ops/deploy/instaward-2/README.md:16`|
|Verifier host: Jay Kim's own computer (Windows 10, WSL2) running the verifier, its log publisher, the watchdog, the relay verifier and the event archive|Jay Kim, through an AI assistant (1.4)|`QWATT:docs/DELIVERABLE-3-EVIDENCE.md:68`, `:228`; `QWATT:docs/RUNBOOK.md:13`; `QWATT:ops/deploy/instaward-2/README.md:17-18`|
|Anchoring accounts: three weight-1 signers, thresholds 2/2/3|Proposer key: Diego Ostertag. Verifier key: Jay Kim. Third key: a person outside the team|`QWATT:docs/KEY-MANAGEMENT.md:88-91`, `QWATT:docs/RUNBOOK.md:82-85`|
|Contract governance account, 2/2/3|One key per founder; third key `GBXF…P3JP`|`QWATT:docs/KEY-MANAGEMENT.md:83-84`, `soroban:docs/CEREMONY.md:21`, `soroban:evidence/testnet/ceremony-2026-12-19/README.md:34-35`|
|Relay account, 2/2/2|One key per founder, one on each host|`QWATT:docs/KEY-MANAGEMENT.md:86-87`, `soroban:docs/CEREMONY.md:22`|
|Deployer key; issuer keys of the contract's two class assets, QWATT and QWA0SIM, whose issuer accounts were locked at the 19 Dec 2026 setup; responsible-party keys of the registered sites|Deployer and QWA0SIM issuer: Diego Ostertag. QWATT issuer and responsible-party keys: Jay Kim|`QWATT:docs/KEY-MANAGEMENT.md:92-98`, `:112-113`; `soroban:evidence/testnet/ceremony-2026-12-19/README.md:24-25`; `soroban:docs/OPERATIONS.md:63-64`|
|Issuer and treasury keys of the two legacy testnet assets of August 2026|Issuers single-key and not locked (Horizon read, doc 02 §8). First treasury key lost; Jay Kim holds the second. The key register has no row for the issuer keys (TV11-20)|`QWATT:docs/KEY-MANAGEMENT.md:10-16`, `:81-98`|
|GitHub organisation `academiaseul`: code and evidence repositories, deploy keys, alert settings|Owned by Jay Kim|`QWATT:docs/RUNBOOK.md:114`, `:375-378`, `:456-457`, `:599-600`|

- **Quorum.** The two founders meet every operating threshold alone: 2 of 3 on the anchoring and governance accounts, 2 of 2 on the relay (`soroban:docs/TOKEN-POLICY.md:71-75`). The third key is needed only to change signers or thresholds and to stand in for the verifier (`QWATT:docs/DELIVERABLE-3-EVIDENCE.md:219-221`). The project says so itself: "This is a public record, not an independent one" (`QWATT:docs/I2-DELIVERABLE-2-EVIDENCE.md:117`). The network counts weight, not which pair signed: one founder and the third signer also meet the 2-of-3 thresholds, and the reconciliation only labels the pair afterwards (`QWATT:docs/DELIVERABLE-3-EVIDENCE.md:223-226`). On the governance account the third signer co-signs with one founder "when the other cannot be reached" (`QWATT:docs/THIRD-SIGNER.md:27-28`).
- **Storage and backup.** Keys are generated with stellar-cli on the machine that uses them, and services never read a secret (`QWATT:docs/RUNBOOK.md:19-24`). Identity files are plain text, and host snapshots and provider backups contain them (`QWATT:docs/RUNBOOK.md:48-50`). The three anchoring holders restored their paper backups once, on 6 Nov 2026 (`QWATT:docs/KEY-MANAGEMENT.md:23-26`); for the December keys no restore test is recorded (`QWATT:docs/KEY-MANAGEMENT.md:110`).
- **Incidents.** A treasury key kept in browser storage was lost in August 2026 (`QWATT:docs/KEY-MANAGEMENT.md:10-12`). The recovery words of the first anchoring proposer key were exposed in a screenshot on 7 Dec 2026, and the key was left out of the new anchoring account (`QWATT:docs/RUNBOOK.md:529-531`). The audit's Horizon read of 2026-12-30 found it still a signer of the first account (doc 02).
- **Lifecycle.** No rotation, revocation or compromise procedure exists. The third signer is told only to "tell both founders at once" (`QWATT:docs/THIRD-SIGNER.md:65-66`). With thresholds 2/2/3, "one lost key freezes the signer set" (`QWATT:docs/RUNBOOK.md:202`), and a replaced signer would make earlier anchors read as BROKEN (`QWATT:anchor/README.md:141-142`).

### 1.2 Approvals

- **Register.** `soroban:docs/APPROVALS.md` holds three approvals for testnet steps: A-1 by one founder (`:111`), A-2 and A-3 by both (`:55-57`, `:8-12`). A-3 names a commit and a file list, and the script refuses to start when a file differs (`soroban:docs/APPROVALS.md:13-16`, `QWATT:ops/refusals.js:669-672`).
- **No signature.** One founder approves through a GitHub pull-request review. The other's sign-off is a dated line in a commit written by an AI assistant: "the repository holds no record of the sign-off made by Jay Kim himself" (`QWATT:docs/I2-DELIVERABLE-1-EVIDENCE.md:97`).
- **Scope drift.** A-2 covers a ceremony on 17 or 18 Dec 2026 (`soroban:docs/APPROVALS.md:58`). It ran on 19 Dec (`soroban:evidence/testnet/ceremony-2026-12-19/README.md:1`). No amendment is recorded.
- **Design decisions.** Freeze v3 was "AGREED by both founders", with numbered deviations (`QWATT:docs/ARCHITECTURE-FREEZE-v3.md:3`, `:587`). One pull request of status notes was merged before the second founder approved it (`QWATT:docs/ARCHITECTURE-FREEZE-v3.md:481-485`).

### 1.3 The third signer

- **Identity.** "The third signer's name is not recorded" (`QWATT:docs/ARCHITECTURE-FREEZE-v3.md:535-536`), and this is intended: a test's assertion message says the signer "stays unnamed" (`QWATT:ops/keys-policy.test.js:197`). Independence rests on one founder's e-mail to the other (`QWATT:docs/ARCHITECTURE-FREEZE-v3.md:589-591`). The signer's brief holds no organisation, declaration of relationships or terms, and tells the signer to "Sign nothing else unless both founders confirm it to you by voice" (`QWATT:docs/THIRD-SIGNER.md:65`). The requirement "designated at kickoff" is recorded as "not met" (`QWATT:docs/DELIVERABLE-3-EVIDENCE.md:39`).
- **Use.** The third key signed two drill transactions: the backup drill of 6 Nov 2026 (`QWATT:docs/KEY-MANAGEMENT.md:23-26`) and one stand-in anchor on a throwaway account on 18 Dec 2026 (`QWATT:docs/I2-DELIVERABLE-1-EVIDENCE.md:111`). It signed no anchor of the first sprint's counted run (`QWATT:WRITEUP.md:56`) and nothing at the 19 Dec setup (`QWATT:docs/I2-DELIVERABLE-1-EVIDENCE.md:52`, `:92`). The audit's Horizon read found no governance transaction signed by it (doc 02).
- **Key records disagree.** The brief says one key serves both accounts (`QWATT:docs/THIRD-SIGNER.md:20-21`). The governance account carries a different third key (`QWATT:docs/KEY-MANAGEMENT.md:104-105`). Whether one person holds both is not documented.

### 1.4 The AI coding assistant

- **Operations.** "The AI assistant that operates the verifier host for Jay Kim" stopped the armed verifier on 9 Nov 2026 with his approval, taking it for a rehearsal's (`QWATT:WRITEUP.md:57`). At the 19 Dec setup, "Planning and sending were done by Claude outside every key holder's machine; each key holder signed on their own computer and returned only the signed envelope" (`soroban:evidence/testnet/ceremony-2026-12-19/README.md:10-12`). Approval A-2 names a founder as operator (`soroban:docs/APPROVALS.md:87`).
- **Authorship.** At `78e8e3c`, 122 of the 159 non-merge commits since 4 Nov 2026 have the author name "Claude", and all 159 have that author or a `Co-Authored-By: Claude` trailer (study count over `git log --no-merges --since=2026-11-04`; over the whole history doc 02 §7 counts 372 of 377). In qwatt-soroban at `bfedf5f`, 47 of the 49 non-merge commits have that author, and 52 of all 64. Code and its tests come from one authoring process.
- **Keys and policy.** No record shows the assistant holding a signing key: scripts prepare unsigned transactions and holders sign on their own machines (`soroban:docs/CEREMONY.md:3-4`). On the verifier host it runs service commands beside a plain-text key file, so the separation rests on conduct, not on a technical barrier (inference; TV11-06). No document states what the assistant may operate, approve or record.

### 1.5 Source control

- `main` is unprotected in both repositories. The GitHub API returned `"protected": false`, QWATT has no rulesets, and the protection endpoint of the private qwatt-soroban answered 403 with a plan-upgrade message (read of 2026-12-30, doc 02). Of the 26 merged pull requests among the last 30 in QWATT, 6 have a review record (same read). CI results do not gate merges. No `CODEOWNERS` file exists in either repository at the basis commits.
- Rulesets for the two evidence repositories are specified, with a fallback in which "the owner account can also push" (`QWATT:docs/RUNBOOK.md:120-126`). Whether they are applied is TO VERIFY (TV11-04).

### 1.6 Gap to what an outside party would expect

Research basis. The frameworks reviewed require the verifier of production to be independent of the beneficiary, or duties to be segregated. The I-REC(E) Code is reported to require that measurement evidence be gathered and validated by an independent party nominated as Production Auditor; with settlement data, the settlement system operator is deemed to hold that role, a wording reported for version 1.11 [R3:S17] (snippet-level, TO VERIFY; version 1.13 was not read). M-RETS requires a reporting entity "not affiliated with the owner of the Generator", or an affiliated control area operator or interconnecting utility whose reporting person cannot transfer or retire that generator's certificates, and marks self-reported certificates as such [R3:S52] (fetched). The EU directive is reported to require designated bodies independent of production, trade and supply [R3:S30] [R3:S31] (snippet-level, TO VERIFY). ISO/IEC 17029 covers the competence, consistent operation and impartiality of validation and verification bodies [R4:S38] (snippet-level, TO VERIFY).

|Expectation of an issuer, auditor or buyer|Today|Gap|
|---|---|---|
|Verification by a party independent of the data producer, or segregated duties|The "independent verifier" is the second founder's service running the shared `verifyBatch` (`QWATT:anchor/README.md:70`): "independent in code and data, not in organization" (`QWATT:CHANGELOG.md:359`)|No organisational independence; labels must say so (section 6)|
|A named, accountable external signer|Unnamed; independence unevidenced (1.3). The ledger accepts any two keys (1.1)|Name and declaration, or reworded claim (ADR-021); stand-in rule (SOD-06)|
|Approvals attributable to the approver|Review clicks and lines committed by an assistant (1.2)|Signed approvals and amendments|
|Controlled change|Unprotected `main`; 6 of 26 pull requests reviewed (1.5)|Branch rules, second-person review|
|Controlled hosts and key storage|A personal computer, an assistant with service access, plain-text key files (1.1, 1.4)|Host hardening, assistant policy|
|Key lifecycle|No procedure; an exposed key remains a signer (1.1)|Section 7|
|Conflict and impartiality management|No register, no policy|Sections 6 and 8|
|Corrections, complaints, disputes|None (doc 02)|Section 9|
|Independent security review|None; named as a condition before mainnet (`soroban:docs/TOKEN-POLICY.md:83-85`)|External review, phase 5|
|Evidence custody beyond one party's control|One GitHub organisation owned by one founder (1.1)|COI-05|

## 2. Role definitions (proposed)

- A role will be granted to a registered organisation or person (`org_`) and exercised by a named person through a registered key (`key_`). Each assignment will be an evidence-log event recording scope, start, end, the granting persons, and the hashes of the identity evidence and of a relationship declaration (section 8); the documents stay in private storage (ADR-020). Incompatibilities will be evaluated on the person and the person's organisation, not on the key.
- Identity will be established at three proposed levels. `ID-1`: verified e-mail and a second factor. `ID-2`: identity document checked on a call or in person by two operator persons, who sign a record of the check. The person's key will be generated on their own device, the whole public key compared, and possession proved by signing a challenge that names the role and scope. Today signer keys are confirmed by voice (`QWATT:docs/KEY-MANAGEMENT.md:38-39`), the third signer's by its first and last four characters only (`QWATT:docs/THIRD-SIGNER.md:51-52`). `ID-3`: `ID-2` plus verification of the organisation: legal existence, tax identifier and the signatory's authority. The Chilean documents that establish these are TO VERIFY (TV11-12). In the pilot the two founders perform these checks together; in later operations a security administrator outside the proposing line will (6.3).

|Role|Purpose|May be held by|Incompatible with|Identity|Credentials and keys|
|---|---|---|---|---|---|
|`platform_operator`|Runs ingestion, the rule engine, the evidence log, statements, packages, anchoring proposals and role administration. Not the I-TRACK role "Platform Operator", which is reported to need I-TRACK accreditation [R8:S04] (snippet-level, TO VERIFY; doc 12)|The QWATT legal entity (TV11-03); the two founders today, staff later|`independent_auditor`, `certificate_issuer`, `registry_administrator` always; `technical_verifier` for the same person's own proposal; `meter_operator` at tier T3 or above; for the entity, `attribute_owner` or `energy_buyer` at a site whose evidence it approves (doc 04 §4; a founder as owner is COI-02)|`ID-3` for the entity, `ID-2` per person|Operator service key; anchoring proposer and verifier keys; one personal approval key per person|
|`site_owner`|Owns or controls the installation; grants access and data authorisation; signs site declarations|Natural person or organisation|Review roles for that site; `meter_operator` for that site at T3 or above|`ID-2` or `ID-3`, plus evidence of control of the site, for example the distributor's bill|Declaration key on own device; portal account with second factor|
|`meter_operator`|Installs, seals, commissions, maintains and replaces metering; signs commissioning, seal and calibration records|External qualified installer. In Chile an installer authorised by SEC declares fixed installations (TE4) [R1:S7] (snippet-level, TO VERIFY). For the billing meter, the distributor [R1:F6] (third-party mirror, TO VERIFY)|A `platform_operator` person at T3 or above; review roles for that site|`ID-3`; licence reference recorded (TV11-14)|Commissioning key, or a signed document that is hashed and logged as a document signature|
|`data_provider`|Supplies a data feed: site gateway, inverter vendor API, distributor, system operator|Organisation, person or enrolled device|Review roles for the data it supplies|Per feed: device key enrolled at commissioning; API access granted by the site owner; file source agreed in writing|Gateway device key; API credentials in the operator's secret store|
|`technical_verifier`|Reviews data, validation results, quarantine releases, lot proposals, eligibility assessments, support packs and uploaded confirmations under QWATT's method; co-signs|Pilot: the founder who did not propose the item and is not barred by the next column. Later: staff outside the proposing line, or an engaged external reviewer|Proposer of the same item; `site_owner`, `meter_operator` or `data_provider` of the same site. Not described as independent unless organisationally independent|`ID-2`; relationship declaration per assignment|Personal verifier key on own device, separate from every service key|
|`independent_auditor`|Reviews the method, installation evidence and a sample of records; signs a review whose scope and conclusion are its own|An organisation, or a person acting professionally, with no financial, professional or personal relationship with QWATT or the site other than the disclosed engagement; ideally a body accredited for the scope. Never a founder or staff|Every other role for the same site and period; the external anchor signer function (SOD-06)|`ID-3`; engagement letter hash; accreditation reference checked at the accreditation body's register where claimed|Its own signing key. QWATT stores the public key only|
|`certificate_issuer`|Decides issuance under a recognised scheme|The issuer the scheme appoints, for example the I-REC(E) Issuer for the country, reported as SCX for Chile [R3:S8] [R3:S27] (snippet-level, TO VERIFY). Never QWATT|Every QWATT-side role|The scheme's own|None in QWATT. Its decisions enter only as external confirmations|
|`registry_administrator`|Operates registry accounts and records|The scheme's registry operator: for I-REC(E), Evident under the Xpansiv brand [R3:S25]; for RENOVA, CEN [R1:S21] (both snippet-level, TO VERIFY). Never QWATT|Every QWATT-side role|The scheme's own|None in QWATT|
|`energy_buyer`|Receives allocations or externally issued certificates; supplies consumption data for matching (doc 07)|Organisation or person|Review roles for lots allocated to it|`ID-2` or `ID-3`|Portal account. Its registry account is its own|
|`attribute_owner`|Party contractually entitled to the attributes of a lot; signs attribute declarations; authorises an issuance request|Site owner, offtaker or aggregator, as the contract says (doc 08)|Review roles for its lots|`ID-2` or `ID-3`; contract evidence|Declaration key. Its registry account is its own|
|`public_observer`|Reads public packages, checkpoints and anchors; runs the offline verifier; may report a discrepancy|Anyone|None|None|None|

## 3. Permission matrix (proposed)

`A` allow. `Ao` allow within own scope (own site, feed, lots or records). `C` allow only with the co-signature named in the last column. `D` deny. `E` the action happens in the external scheme's system, not in QWATT. Columns: PO `platform_operator`, SO `site_owner`, MO `meter_operator`, DP `data_provider`, TV `technical_verifier`, IA `independent_auditor`, CI `certificate_issuer`, RA `registry_administrator`, EB `energy_buyer`, AO `attribute_owner`, PUB `public_observer`.

|Action|PO|SO|MO|DP|TV|IA|CI|RA|EB|AO|PUB|Rule|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|Submit data|Ao|Ao|Ao|Ao|D|D|D|D|Ao|D|D|Operator's own scope: tier T0 synthetic or replayed data, labelled as such; and retrieval from a source under a grant (KC-10), stored byte-exact and shown as retrieved by the operator, not signed by the source (doc 06 §4.2). The operator originates no measurement|
|Register and change devices|C|C|C|D|D|D|D|D|D|D|D|Meter operator's commissioning record, site owner's consent and operator's registration are all required|
|Validate data|A|D|D|D|D|D|D|D|D|D|D|The operator's service runs the versioned rule set and signs each decision; no person sets `VALIDATED`. Rule changes follow the rule-version row below and SOD-07. Before a lot is approved, the verifier's recomputation from raw evidence must reproduce the results (doc 06 §5.11)|
|Release from quarantine|C|D|D|D|C|D|D|D|D|D|D|An operator person proposes with the evidence the rule names; a technical verifier who is another person and did not supply the data signs the release or the rejection (doc 06 §5.3)|
|Approve energy lots|C|D|D|D|C|D|D|D|D|D|D|An operator person proposes (`PENDING_APPROVAL`); a technical verifier approves (`APPROVED`) or rejects with a signed reason (`REJECTED`). Withdrawing an unreferenced lot (`WITHDRAWN`) needs both|
|Assert eligibility|D|Ao|D|D|D|D|D|D|D|Ao|D|Signed owner declarations. The operator cannot declare for an owner|
|Review eligibility|C|D|D|D|C|D|D|D|D|D|D|Operator records the assessment; technical verifier co-signs; `UNDETERMINED` fails closed (doc 08)|
|Authorise an issuance request|C|C|D|D|C|D|E|D|D|C|D|Attribute owner's signature is mandatory. The operator only prepares the issuance candidate and support pack; a technical verifier who is not the preparer signs the pack (doc 12 §4.1). Site owner signs where the scheme asks for a device owner's declaration. The issuer decides|
|Record an external confirmation|C|Ao|D|D|C|D|A|A|Ao|Ao|D|The registry account holder (site owner as registrant, attribute owner or buyer) uploads the registry's document, or the operator enters it. A technical verifier who did not upload it applies checks C-1 to C-9 (doc 12 §4.2) before the CTR moves. QWATT cannot authenticate an upload, and the CTR says so. Issuer or registry confirm directly only if integrated|
|Transfer certificates|D|D|D|D|D|D|D|E|E|E|D|External registry action by the account holder. QWATT mirrors it through the row above|
|Retire certificates|D|D|D|D|D|D|D|E|E|E|D|As above: redemption or cancellation in the registry|
|Correct records|C|D|D|D|C|D|D|D|D|D|D|Supersession only; the original is kept. A correcting lot needs at least the authorization level of the lot it replaces (doc 06 §5.8). Any party may request one through a dispute|
|Open disputes|A|Ao|Ao|Ao|A|A|A|A|Ao|Ao|A|Public reports are logged and triaged|
|Resolve disputes|C|D|D|D|C|A|E|E|D|D|D|The handler signed neither the disputed act nor its approval. Where nobody qualifies, and at the external stage, the auditor or an agreed external reviewer decides (9.2). Scheme matters are decided by the scheme|
|Change methodology or rule versions|C|D|D|D|C|D|D|D|D|D|D|Two operator persons, notice, external comment for major versions (9.1)|
|Manage emission factors|C|D|D|D|C|D|D|D|D|D|D|Two persons; factors are superseded, never edited (doc 07)|
|Manage keys and permissions|C|Ao|Ao|Ao|Ao|Ao|D|D|Ao|Ao|D|Own key: enrol, rotate, revoke. Role grants and revocations: two operator persons; one may suspend at once (SOD-10). An auditor assignment also needs the auditor's acceptance and declaration|
|Release statement or package|C|C|D|D|C|D|D|D|D|D|D|Operator and technical verifier. Site owner's consent for any public disclosure of site data (ADR-020)|
|Export evidence|A|Ao|Ao|Ao|A|A|Ao|Ao|Ao|Ao|A|Public observer: public packages only. Verifier and auditor: assigned scope|
|Anchor checkpoints|C|D|D|D|D|D|D|D|D|D|D|Two operator services with separate keys, hosts and persons; the second will recompute the checkpoint before signing (doc 09 §5.6). Neither signature is a `technical_verifier` act. The external anchor signer may stand in for the second service only (SOD-06). An anchor attests authorisation, not accuracy|

Access will be denied by default. Every allowed action will be a signed request, and two co-signatures must come from different persons (SOD-01); if the second person is unavailable or barred, the action waits (SOD-10). The independent auditor will change no object state: its signed reviews raise the authorization level to `externally reviewed` and set the review status, for the objects and period they name (SOD-03).

## 4. Direct answers (proposed design)

**Who can submit data.** Data providers for their own feeds; meter operators for commissioning, seal and calibration records; site owners and energy buyers for their own documents and consumption data. The platform operator will not originate measurement data: its simulator output is tier T0 and labelled synthetic, and what it retrieves from a vendor or distributor under the owner's grant is recorded as retrieved by the operator, not signed by the source. Every submission will be stored byte-exact before processing and bound to the submitting key.

**Who can validate data.** The rule engine, run by the platform operator under a published, versioned rule set. No person will be able to set an interval to `VALIDATED`. A quarantined interval will be released only by an operator proposal with recorded evidence and the signature of a technical verifier who is a different person and did not supply the data. Anyone will be able to re-run the published rules on a public package (doc 09 §9.2); that changes no state.

**Who can approve energy.** A lot will be proposed by one operator person and approved by a technical verifier. In the pilot both are founders, so the lot will carry authorization level `two-party` and review status `internally reviewed`. In `ENV-C` no lot will be approved by one person: if the second founder is unavailable or barred, the lot waits (SOD-10). Owners and auditors will not approve energy: owners add declarations, auditors add reviews.

**Who can authorise issuance.** QWATT issues nothing. The attribute owner will authorise the submission of an issuance request for a named issuance candidate; the operator will prepare the support pack, a technical verifier who did not prepare it will sign it, and it will be handed over only with the owner's signature. The request is made in the external scheme by the party registered there, under I-REC(E) the Registrant [R3:S6] (snippet-level, TO VERIFY), and the issuer alone decides.

**Who can transfer certificates.** Only the account holder in the external registry, under that registry's rules. Under I-TRACK, Participants are reported to hold trade or redemption accounts [R3:S6] [R3:S22] (snippet-level, TO VERIFY). QWATT will have no transfer function. It will record `TRANSFERRED` on a certificate tracking record only after an external confirmation has been entered and checked by a second person, and will show that an upload it cannot authenticate moved the record.

**Who can retire certificates.** The account holder in the external registry, by redemption or cancellation as that registry defines it. QWATT will mirror the result as `RETIRED` on an external confirmation. The existing contract function `retire` is a testnet mechanism that marks a range as claimed once; it retires no certificate.

**Who can correct records.** Nobody will be able to edit a record. A correction will be a new object that supersedes the old one, proposed by an operator person and co-signed by a technical verifier, with reason and evidence, at no lower authorization level than the object it replaces (ADR-008). Any role holder will be able to request one through a dispute. Corrections inside an external scheme belong to that scheme; QWATT will record the outcome.

**Who can resolve disputes.** At the internal stage, a handler who signed neither the disputed act nor its approval will decide with a second person. In the pilot both founders sign every co-signed act, so neither qualifies: such a dispute will go to an external reviewer, as will one about the operator's own conduct, about a founder-owned site, or one the complainant escalates. The operator will not be able to close these alone; until a reviewer is engaged they stay open. Disputes about an external certificate are decided by the issuer or registry.

**Who holds cryptographic keys.** Each role holder will hold its own key on its own device: gateway keys at the site, personal approval keys with each operator person and verifier, declaration keys with owners, the auditor's key with the auditor. The operator will hold its service keys and, as today, two of the three anchoring keys; the third must belong to a named external party. QWATT will never store another party's private key and will hold no registry credentials in Version 1; it will keep only read-only data-source grants (KC-10, section 7).

## 5. RACI matrix (proposed)

R does the work. A is accountable and signs off. C is consulted before. I is informed after. E is an external decision. CI and RA share a column.

|Process|PO|TV|SO|MO|DP|IA|AO|EB|CI, RA|PUB|
|---|---|---|---|---|---|---|---|---|---|---|
|Device onboarding and commissioning|A, R|C|C|R|I|I|I|–|–|–|
|Calibration|R|C|C|A, R|–|I|–|–|–|–|
|Data ingestion|A, R|I|I|C|R|–|–|–|–|–|
|Validation and quarantine handling|R|A|C|C|C|I|–|–|–|–|
|Reconciliation|R|A|I|–|C|I|–|–|–|–|
|Lot approval|R|A|I|–|–|I|I|–|–|–|
|Eligibility assessment|R|A|C|–|–|I|C|–|C|–|
|Evidence statement and package release|R|A|C|–|–|I|C|I|–|I|
|Checkpoint anchoring|A, R|–|–|–|–|–|–|–|–|I|
|Correction|R|A|C|C|C|I|I|I|I|I|
|Dispute, internal stage|R|A|C|C|C|I|C|C|E|I|
|Dispute, external stage|R|C|C|C|C|A, R|C|C|E|I|
|Incident response|A, R|C|I|C|C|I|I|I|I|I|
|Key rotation and compromise|A, R|R|R|R|R|R|R|R|–|I|
|Methodology change|R|A|I|–|–|C|I|I|C|I|
|Registry submission and reconciliation|R|R|C|–|–|–|A, R|I|E|–|
|External audit|R|C|C|C|C|A, R|I|I|I|I|

Notes. Each row has one accountable party. In the pilot PO and TV are the two founders, so "A" under TV means the second founder's sign-off. In onboarding the meter operator answers for its signed commissioning record, and the operator for registering the device on it. Calibration is the meter operator's accountability, done by a laboratory it engages, which is outside the eleven roles; the operator checks the certificate (serial number, dates, the laboratory's accreditation and scope) and a technical verifier confirms the check before a tier is assigned. Tier T3 requires ISO/IEC 17025 accreditation, which INN grants in Chile [R1:S33] [R1:S40] (snippet-level, TO VERIFY). Both anchoring services are the operator's; the external anchor signer acts only as stand-in (SOD-06). In a dispute the auditor, or the agreed external reviewer, is accountable only at the external stage. In registry submission the attribute owner, or its registrant, submits in the registry; the operator will prepare the support pack and reconcile certificate tracking records against registry exports, and a technical verifier will sign both (doc 12).

## 6. Separation of duties (proposed)

### 6.1 Rules for both configurations

|ID|Rule|Enforcement|
|---|---|---|
|SOD-01|Proposer and approver differ|Every `C` action will need signatures from different persons. The system will refuse a second signature from the proposer's person, whichever of that person's keys is used. It cannot detect a key that two persons share (OC-06, OC-11)|
|SOD-02|Founders are never independent|No person or organisation with a declared relationship of founder, shareholder, employee, family member or contractor (other than the review engagement itself) of QWATT or of the site can be assigned `independent_auditor`. The relationship register (section 8) will refuse the assignment|
|SOD-03|Review status is computed, never selected|See the diagram. A founder's or staff member's key will carry relationship class `operator` and can produce at most `internally reviewed`. `verified by accredited body` will need the body's own signature and an accreditation record (body, accreditation body, scope, identifier, validity) that two operator persons have checked against the accreditation body's public register; the scope must cover the subject reviewed and the validity the review date. The operator cannot set it. A review applies only to the objects, versions and period its signed scope names, and does not pass to a superseding object. Independence is declared; software does not verify it (OC-01)|
|SOD-04|Labels travel with the record|Each statement, package manifest, portal page and export will show tier, authorization level, review status, and each signer's role, organisation and relationship class. A founder's signature will be shown as QWATT's, whatever role was exercised|
|SOD-05|Operator signatures are described as such|Anchoring signatures of the two operator services will be described as operator authorisation. The repository's term "independent verifier" will be removed from documents and pages|
|SOD-06|External anchor signer|The third anchoring key is a custody function, not one of the eleven roles. Its holder must be a named external person or organisation with a published declaration of relationships; this reverses today's rule that the signer stays unnamed (1.3) and needs a founder decision (study FD-05 in doc 04; doc 17 holds the register). Its signature attests that an anchor or a signer change was authorised, and nothing about data. As stand-in it will replace the second operator service only, after running the published verifier, and the anchor will be labelled a stand-in, as today (1.1). It must not be the independent auditor, who would otherwise review its own acts. Until a holder is named, public text must say "2-of-3 multisignature; the founders hold two keys" (ADR-021)|
|SOD-07|Change control|`main` must be protected in both repositories, each change reviewed by a person who did not author it, and rule sets and schemas released from signed tags|
|SOD-08|The AI assistant is a tool under a named person's authority|It will hold no role and no key, cannot approve, and must have no read access to key material. A person's approval is that person's own signature, never a line the assistant wrote. Its actions on hosts will be logged under the delegating person. Where it prepared both a proposal and its review, the signers will declare it and the record will show it (COI-06, OC-14)|
|SOD-09|Authorization level counts parties, not signatures|`two-party` needs two persons. `multi-party` needs a declaration by a site owner or attribute owner who is not QWATT, a founder, staff or a person with a declared family or household tie to one of them; a founder's declaration for the founder's own site is recorded and shown but does not raise the level (COI-02). `externally reviewed` needs a signed review by a holder of `independent_auditor`. The level is computed from each signing key's relationship class|
|SOD-10|No single-person fallback|If the second person or external party a rule requires is unavailable, barred or conflicted, the item waits; in `ENV-C` nothing is approved `single-party` (doc 06 §5.11). Acts that only reduce exposure (suspending a key, role, feed or site; tightening a rule) need one person and a co-signature within 72 hours (proposal). Raising approved volume, lifting a suspension or granting access always needs two|

```mermaid
flowchart TD
  S["Valid signatures on the record"] --> Q0{"Signed review whose scope names this object and version"}
  Q0 -- no --> Q3{"Co-signed by a second person as technical verifier"}
  Q0 -- yes --> Q1{"Reviewer external, no declared relationship beyond the engagement"}
  Q1 -- no --> Q3
  Q1 -- yes --> Q2{"Accreditation checked for this subject and review date"}
  Q2 -- yes --> V["verified by accredited body"]
  Q2 -- no --> X["externally reviewed (non-accredited)"]
  Q3 -- yes --> N["internally reviewed"]
  Q3 -- no --> U["unreviewed"]
  F["Founder or staff key, relationship class operator"] -.-> Q3
```

### 6.2 Pilot configuration: two founders plus the minimum external parties

Two founders can separate tasks, hosts and keys between themselves. That catches one person's error and the compromise of one key. It does not address shared error, shared interest or collusion, and it is not independent verification.

|Function|Pilot holder|What records will show|
|---|---|---|
|Proposing lots, releases, corrections|One founder per item|Authorization level `two-party`|
|Co-signing them|The other founder|Review status `internally reviewed`|
|Proposer and verifier services, anchoring keys|One founder each, on separate hosts|"Authorised by the operator's two services"|
|Code author and code reviewer|Different founders; the assistant counts as the person who runs it|Not shown on records|
|Installation, sealing, installation declaration|External installer authorised by SEC (`QWATT:piloto.html:309`, page source; the live site could not be opened)|Signer shown as external; tier per doc 06|
|Calibration, for tier T3|External accredited laboratory|Certificate reference|
|Reference data|The distributor's bill or meter data|Source shown|
|Third anchoring key|Named external holder; engagement not started|Per SOD-06|
|Review of the pilot's evidence (phase 5)|External reviewer; engagement not started|`externally reviewed (non-accredited)`, unless the reviewer is accredited for the scope|
|Site owner and attribute owner|TO VERIFY (TV11-02). If a founder: COI-02; that founder cannot verify for the site (section 2), so the two cannot swap tasks|"Site owned by an operator founder"; at most `two-party` (SOD-09)|
|Disputes about acts both founders signed|External reviewer only (9.2); engagement not started|Open until a reviewer is engaged|

The minimum external parties are the installer, a calibration laboratory for T3, the distributor as a data source, the external anchor signer and one external reviewer. Chilean counsel advises and holds no role. The repositories record no engagement with any of them. No arrangement between two founders supplies these functions, and when one founder is unavailable nothing that needs a co-signature proceeds (SOD-10). The outside review planned for 4 to 12 January 2027, in which one person "reproduces three proofs from public URLs in under 15 minutes and signs a note" (`QWATT:instaward-2.html:148`, page source), is a public recomputation: it will change no review status unless that person holds `independent_auditor` with a declaration and a signed scope (TV11-19).

### 6.3 Future accredited operations: what changes

- **Independent verification body.** Verification will be performed by an external body under its own status: a validation and verification body under ISO/IEC 17029, with ISO 14065 as its sector application [R4:S38] [R4:S37] (snippet-level, TO VERIFY); a Production Auditor under the I-REC(E) Code [R3:S17] (snippet-level, TO VERIFY); or an I-TRACK Labelling Authority with a Verification Label, reported as a Board approval and not an accreditation [R8:S19b] (snippet-level, TO VERIFY). QWATT is none of these and does not become one under ADR-001; phase 7 will decide whether any status is sought. In Chile, accreditation under these two standards is reported as a condition for the SMA's authorisation of external auditors of CO2 emission reductions under Ley 20.780 [R4:S45] (snippet-level, TO VERIFY). No scope covering renewable-electricity generation evidence was identified (inference; TV11-08).
- **Impartiality committee or equivalent.** A standing group with a majority of members external to QWATT will review the conflict register, methodology changes that raise approved volume, dispute outcomes, auditor selection and rotation, and the revenue model. Its minutes will be hashed into the evidence log. Whether the applicable standard requires a committee or another mechanism is from memory, TO VERIFY (TV11-09).
- **Staff separation.** At least four functions will be held by different persons: proposing, reviewing, security administration and commercial. Reviewer pay must not depend on approved volume. A person who onboarded a site will not review it for a cooling-off period (proposal: 12 months).
- **Auditor engagement.** Fixed fee, fixed term, rotation, the auditor's right to publish its findings, selection confirmed by the committee.
- **Custody.** Hardware-backed service keys, and an external custodian that mirrors checkpoints and public packages. An external co-signature on every anchor is an option (a founder decision; doc 17).

## 7. Key custody (proposed, with today's state)

Rotation intervals are proposals. Doc 09 owns the mechanics.

|ID|Key or signer|Holder role|Storage|Backup|Rotation|Revocation|Recovery|
|---|---|---|---|---|---|---|---|
|KC-01|Gateway device key|`data_provider` device, enrolled by the meter operator|On the device; in a secure element if the hardware has one (TV11-17)|None; never exported|At device replacement or re-image; every 12 months by a request the old key signs and two operator persons accept|One operator person suspends, two revoke (SOD-10). Later readings become `REJECTED_AUTH`; earlier ones fall under KR-2|After loss or exposure, a new key enrolled at a site visit by the meter operator (spooled readings: doc 06)|
|KC-02|Operator service key: log entries, statements, packages|`platform_operator`|Key management service or hardware module, non-exportable (choice of provider: doc 05a)|None exportable|12 months; on staff change|Signed revocation event, anchored at the next checkpoint|New key introduced by an event that two operator persons sign with their personal keys; earlier signatures stay verifiable through the logged public key and its validity period|
|KC-03|Personal approval keys|Each operator person; `technical_verifier`|Hardware security key or own device. Never on a server or in an environment the assistant operates|Paper recovery words offline, restore tested before first use (existing practice, `QWATT:docs/RUNBOOK.md:23-24`, `:202-203`)|12 months|By the holder, or by two operator persons|Restore from paper; if lost, a new key after identity re-check|
|KC-04|Declaration keys|`site_owner`, `attribute_owner`, `meter_operator`|Holder's device or wallet, as today's Freighter option (`QWATT:docs/KEY-MANAGEMENT.md:128-130`)|Holder's own|None scheduled|Holder's request after identity re-check; suspension by two operator persons|New key after `ID-2` re-check. Earlier declarations stand as signed|
|KC-05|Auditor key|`independent_auditor`|Auditor's own system|Auditor's own|Auditor's policy|Auditor's notice|Auditor's own. QWATT keeps public keys and validity periods only|
|KC-06|Anchoring proposer and verifier keys|`platform_operator`: two persons, two hosts|Today plain-text identity files (`QWATT:docs/RUNBOOK.md:48-50`). Proposed: encrypted at rest or hardware-backed, on hosts without assistant access|Paper (`QWATT:docs/FOUNDER-CHECKLIST.md:90-91`)|12 months, once KR-4 is built; at once on exposure|Signer change, which needs all three keys (`QWATT:docs/RUNBOOK.md:82-85`), the exposed one included|Paper restore. A lost key cannot be removed and freezes the signer set (`QWATT:docs/RUNBOOK.md:202`): a new account under KR-3|
|KC-07|External anchor signer key|Named external holder (SOD-06)|Holder's own device (`QWATT:docs/FOUNDER-CHECKLIST.md:92`)|Holder's paper backup|With KC-06|As KC-06|As KC-06|
|KC-08|Contract governance signers (2/2/3), relay signers (2/2/2) and site responsible-party keys, if the contract is retained (ADR-011)|Today the founders and a third governance key (1.1)|As KC-06; responsible-party keys in a wallet or stellar-cli|As KC-06; not recorded for responsible-party keys|No function will be added|Relay replaced by governance `set_relay` (`soroban:contracts/qwatt-issuance/src/lib.rs:305-316`); governance signers by all three keys|The contract cannot be upgraded (`QWATT:docs/THIRD-SIGNER.md:29`): a new deployment. A lost responsible-party key blocks its site (inference from `soroban:contracts/qwatt-issuance/src/lib.rs:397`)|
|KC-09|Registry credentials|The account holder in the registry: `site_owner` or `attribute_owner` as registrant, `attribute_owner` or `energy_buyer` as participant|Holder's own|Holder's own|Registry's rules|Registry's process|Registry's process. QWATT holds none under the `manual` adapter (ADR-018). A key granted to QWATT under a later `api` adapter will be kept as KC-10 and revoked by the account holder (doc 12; TV11-16)|
|KC-10|Data-source credentials: vendor API, distributor portal|Granted by the `site_owner`; kept by the operator. Read-only delegated access only: where a source offers only the owner's personal login, the owner exports and uploads the file|Operator's secret store, per site|None|Source's rules; on staff change|Site owner revokes at the source|Re-grant|
|KC-11|Source-control, hosting and domain accounts|`platform_operator`; today one organisation owner (`QWATT:docs/RUNBOOK.md:114`)|Accounts with a hardware second factor|Recovery codes offline, held by two persons|On staff change|A second owner removes access|A second owner. The domain matters: both locked asset issuer accounts point to `qwatt.org` for good (`soroban:docs/CEREMONY.md:35-37`)|
|KC-12|Issuer and treasury keys of the legacy testnet assets of August 2026|Founders; issuer-key holders not in the key register (TV11-20)|Not recorded|Not recorded|None: the assets are to be retired from public surfaces (ADR-024)|An issuer account can be locked, as the contract's two were (1.1). That is irreversible and needs the issuer key: a founder decision (doc 17)|None for the lost treasury key (1.1)|

Rules for revocation and compromise (proposed; mechanics in doc 09):

- **KR-1 Compromise time.** A revocation event will record the key, the reason and, for a suspected exposure, the earliest moment another party may have known the key, set by the holder and two operator persons; if it cannot be bounded, the key's enrolment time. Revocation takes effect when logged and becomes public with the next anchored checkpoint.
- **KR-2 Validity by anchored inclusion.** A signature will count as made while the key was valid only if the signed object lies under a checkpoint anchored before the compromise time. A time written inside a signed object proves nothing: whoever holds the key chooses it. Objects first anchored later will be held, then signed again after review or rejected, and the operator will open a dispute on every approved lot that depends on them (9.2).
- **KR-3 Lost against exposed.** Under 2/2/3 an exposed anchoring key is replaced by a signer change that all three holders sign. A lost key cannot be replaced: the two remaining keys anchor a migration statement naming a new account. A high threshold of 2 would let the two founders replace the external signer alone, so it is not proposed.
- **KR-4 Signer-set history.** Each signer set will be recorded with its first and last ledger, and a verifier will check an anchor against the set valid at the anchor's ledger. Today the reconciliation reads the current set, so a replaced signer would make earlier anchors read as BROKEN (`QWATT:anchor/README.md:141-142`). No anchoring signer will be rotated before this exists.
- **KR-5 The key exposed on 7 Dec 2026.** The first anchoring account still lists it (1.1) and will be treated as closed: no transaction on it in a ledger closed after the compromise time will count as an anchor. If that time is 7 Dec 2026, the anchors of its seven-day run, which started on 10 Nov 2026 (`QWATT:docs/DELIVERABLE-3-EVIDENCE.md:215`), lie in earlier ledgers; in any case one exposed key cannot anchor alone. When the recovery words first became visible to another party is TO VERIFY (TV11-21).

```mermaid
sequenceDiagram
  participant H as Key holder
  participant A as Operator person 1
  participant B as Operator person 2
  participant L as Evidence log
  participant X as External anchor signer
  participant N as Anchoring account
  H->>A: reports loss or exposure and the earliest possible time
  A->>L: suspends the key at once
  B->>L: co-signs revocation with the compromise time
  Note over L: objects first anchored after that time are held for review
  Note over A,N: Exposed anchoring key, all three holders can still sign
  A->>N: signer change, first signature
  B->>N: second signature
  X->>N: third signature
  N-->>L: new signer set recorded with its first ledger
  Note over A,N: Lost anchoring key, no signer change is possible
  Note over A,N: The two remaining holders anchor a migration statement for a new account
  N-->>L: old account closed, new account recorded
  L-->>H: new key enrolled after identity re-check
```

## 8. Conflict-of-interest register (proposed)

The relationship register will hold, for each person and organisation with a role, signed declarations of relationships with QWATT, with each site and with each other: ownership, employment, contracts and fees, family ties, grants or awards, and holdings of legacy QWATT-coded testnet assets. Declarations will be renewed yearly (proposal). Software can store and display declarations and apply rules to them. It cannot check that a declaration is true or complete.

|ID|Conflict|Basis|Consequence|Mitigation|What software cannot do|
|---|---|---|---|---|---|
|COI-01|Founders verify their own data|Found (1.1, 1.6)|Two signatures show that two keys agreed. Shared error or collusion is not detected (`soroban:docs/THREAT-MODEL.md:36`)|Label `internally reviewed` (SOD-03); public packages anyone can re-check; external review before evidence is put to an issuer or buyer|Create independence|
|COI-02|A founder owns the pilot site|Foreseeable. The plan names "one home (location not published)" and the sprint plan puts third-party pilot sites out of scope (`QWATT:piloto.html:62`, `QWATT:instaward-2.html:183`, page source). TV11-02|Operator, site owner, attribute owner and data provider are one interested party|Declared and flagged on every record; the owner's declaration does not raise the authorization level to `multi-party` (SOD-09); the owning founder never verifies for the site; external installer; external reviewer present at commissioning; disputes go to the external stage (9.2)|Make the site a third party|
|COI-03|QWATT pays its reviewer|Foreseeable|Fee dependence; adverse findings may be softened|Fixed fee unrelated to volume or outcome; right to publish; "engaged and paid by QWATT" shown; rotation; committee selection later|Remove the dependence|
|COI-04|The third signer's relationship|Found (1.3). The build plan describes candidates by community role, not by name (`QWATT:docs/PHASE-0-BUILD-PLAN.md:47`)|"2-of-3" reads as an outside check; the key is a continuity key used on the founders' instruction|SOD-06: name and published declaration, or reworded claim|Verify the declaration|
|COI-05|One GitHub organisation holds all code and evidence|Found (1.1, 1.5)|Its owner can change settings and archive or delete repositories. Anchors reveal changes to anchored content, not withholding|Object storage with object lock (ADR-004); checkpoints and public packages mirrored by an external custodian; a second organisation owner; rulesets|Stop a custodian from withholding|
|COI-06|One authoring process writes code and tests|Found (1.4)|A wrong rule and its test agree; in-house vectors confirm in-house code|Review by a person who did not author (SOD-07); differential tests against a separate reference model, which exists for the contract (doc 02); a verifier written by an outside party from the published format (ADR-023); external security review|Supply an independent author|
|COI-07|A platform that earns from volume approves volume, and is paid by the party whose evidence it checks|Foreseeable. No revenue model is in the repositories (TV11-15); in the evidence-infrastructure model the registrant pays QWATT (doc 04 §2.3)|Pressure to approve more, release quarantine and loosen rules|Fees not per approved MWh (a founder decision; doc 17); rule changes that raise volume need external comment (9.1); release and rejection rates published; audit samples weighted to released items; QWATT's review never shown as independent of the payer (SOD-03, SOD-04)|Remove the incentive|
|COI-08|The operator handles disputes about itself|Foreseeable|Judge in its own cause|Mandatory external stage (9.2)|Decide impartially|
|COI-09|An assistant operates a key host and writes approval records|Found (1.2, 1.4)|A recorded approval is not evidence of the person's act; key material is within reach|SOD-08; host hardening (KC-06)|Supervise how the tool is used|

Software cannot mitigate COI-02, COI-03, COI-07 and COI-08: it can only disclose them. For COI-01, COI-04, COI-05, COI-06 and COI-09 it can label, detect and restrict; the remainder is organisational.

## 9. Change governance, disputes and organisational controls (proposed)

### 9.1 Change governance

Versions will be semantic. Every stored object will name the versions it was produced with, so no change will be retroactive; re-evaluation will create superseding objects. Each change will fix an effective-from time no earlier than the end of its notice period, and a run will use the version in force when it starts. A change never alters an approved lot in place: a different result is a correction (doc 06 §5.8). Each change will be an evidence-log event with the artefact hash and both signatures, plus a public changelog entry. Existing practice will be reused: numbered deviations and approvals bound to a commit and file list (1.2), with each approver's own signature added and an amendment recorded when scope changes. Notice periods are proposals.

|Object|Approval|Extra condition|Notice|
|---|---|---|---|
|Methodology, tier definitions, this permission matrix|Two operator persons|External reviewer's comment for a major version; committee review in accredited operations|30 days|
|Validation rule sets|Two operator persons|Replay on the ENV-A and ENV-B datasets with a published diff of decisions. A change that loosens a rule is major. One person may tighten a rule in an emergency, co-signed within 72 hours|14 days|
|Schemas and package format|Two operator persons|Conformance vectors updated; the offline verifier keeps reading the previous major version|30 days|
|Emission factors|Two operator persons|Source document hash, factor type and allowed uses recorded (doc 07)|Before the next calculation run|
|Anchor format, signer set, contract|Two operator persons; all three anchoring keys for a signer or threshold change|Verifier reads old and new formats. A contract change is a new deployment with a migration statement. Nothing on mainnet before the exit criteria (ADR-022)|30 days|

### 9.2 Dispute procedure

The stages are proposed; none exists today. Time limits are proposals and upper bounds, in business days in Chile. A missed limit moves the dispute to the next stage and is reported in the yearly summary; it never closes a dispute.

|Stage|What happens|Limit|
|---|---|---|
|Intake|A role holder with standing over the object files a dispute (`disp_`) with grounds, evidence by hash and signature (doc 06 §5.12). A complete filing against an approved lot makes it `DISPUTED` at once: no new statement, allocation or issuance candidate draws on it. A public report, or a filing without standing, is logged and changes no state before triage. A linked certificate tracking record keeps its state and receives the hold `QWATT_DISPUTE_OPEN` (doc 08 §B.5); the registrant and the attribute owner are told and decide what to tell the Issuer|Acknowledged in 2 days|
|Triage|Scope set, affected objects listed, evidence snapshot hashed, the nearest registry deadline noted, and a handler assigned who signed neither the disputed act nor its approval. A filing outside scope, or one repeating a closed dispute without new evidence, is not admitted, with signed reasons: a lot it made `DISPUTED` returns to `APPROVED`, and the filer may ask for the external stage|5 days|
|Internal review|Handler and a second person decide: upheld (correction by supersession), rejected with reasons, or partly upheld. The decision is signed and labelled `internally reviewed`. Skipped where no handler qualifies: in the pilot, every act both founders signed|20 days|
|External review|On the complainant's request within 20 days of the decision. Mandatory when no handler qualifies, or when the dispute concerns the operator's conduct, a founder-owned site, or a quantity above a threshold the founders must set (doc 17). Decided by the independent auditor or a reviewer both sides accept|40 days from the reviewer's acceptance|
|Closure|Rejected: the lot returns to `APPROVED`. Upheld: in the same transaction it is superseded by a correcting lot or, if nothing references it, withdrawn (doc 06 §5.3). Holds on linked records are lifted or become `LOT_SUPERSEDED`. Where an external certificate rests on the lot, the registrant, the Issuer and known holders are notified; any change to the certificate is the scheme's. Filings, evidence hashes, decisions and signers stay in the evidence log. A yearly summary is published|–|

Matters about an external certificate will follow the scheme's own procedure; QWATT will record the outcome as an external confirmation, and only such a confirmation moves a certificate tracking record to `DISPUTED` (doc 08 §B.4). Disputes over attribute ownership are for the parties and the forum their contract names. A filer may withdraw; the record stays, and the review continues if the evidence shows an error. The limits add up to 87 business days, about four months, during which a lot can stay `DISPUTED` and a registry deadline can pass (doc 12 §4.4). The retention period and the dispute clause of QWATT's terms are TO VERIFY (TV11-18). No external reviewer is engaged, so disputes that need the external stage stay open until one is.

```mermaid
stateDiagram-v2
  [*] --> OPEN
  OPEN --> TRIAGED: scope set
  TRIAGED --> NOT_ADMITTED: outside scope
  TRIAGED --> INTERNAL_REVIEW: handler assigned
  TRIAGED --> EXTERNAL_REVIEW: no handler qualifies
  INTERNAL_REVIEW --> DECIDED: signed decision
  INTERNAL_REVIEW --> EXTERNAL_REVIEW: mandatory escalation
  DECIDED --> EXTERNAL_REVIEW: complainant escalates
  DECIDED --> CLOSED: decision applied
  NOT_ADMITTED --> EXTERNAL_REVIEW: filer objects
  EXTERNAL_REVIEW --> CLOSED: finding applied
  NOT_ADMITTED --> [*]
  CLOSED --> [*]
```

### 9.3 Controls that need independent organisational oversight, not software

- **OC-01 Independence of reviewers and auditors.** Relationships are declared, not computed.
- **OC-02 Physical truth of the installation:** meter on the stated array, wiring, seals, no bypass. Needs commissioning and inspection by a qualified third party.
- **OC-03 Calibration validity.** Needs an accredited laboratory.
- **OC-04 Identity and signing authority.** Documents are checked by people.
- **OC-05 Attribute ownership and absence of other claims.** Contracts and declarations; registries expose no common check (doc 08).
- **OC-06 Collusion between the two founders, or one person using both founders' keys.** Both operator keys agree, and the ledger accepts any two of the three (1.1); only an external signer or reviewer can object.
- **OC-07 Custody and availability of evidence.** A single custodian can withhold.
- **OC-08 Selection, payment and rotation of reviewers.** A decision about people and money.
- **OC-09 Complaints against the operator.** The external stage of 9.2.
- **OC-10 Truth of public claims.** The site linter bans words on deployed pages (`QWATT:ops/site.test.js:330`) and will be extended to all public files (doc 02); it cannot judge a claim.
- **OC-11 Security of key holders' devices; staff joining and leaving.** Outside the system boundary.
- **OC-12 The decision to leave testnet.** Exit criteria and an external security review (ADR-022).
- **OC-13 Data protection duties.** Counsel and, once constituted, the Agency (10.1).
- **OC-14 Use of the AI assistant.** Policy and supervision (SOD-08).
- **OC-15 Authenticity of what QWATT did not witness:** a registry document an account holder uploads, data the operator retrieves with credentials it holds. Only the source can confirm them.

## 10. Data protection roles, status and open points

### 10.1 Data protection roles

Research position. Ley 19.628 is in force. As mirrored, it allows processing only where a law authorises it or the person consents expressly and in writing [R1:F7] (third-party mirror, TO VERIFY at BCN). Ley 21.719 was published on 13 December 2024 [R1:F1] (fetched). Its entry into force is reported postponed to 15 October 2027 [R1:S36] [R1:S37] (snippet-level, TO VERIFY). Five-minute household generation profiles are treated here as personal data (inference; no Chilean guidance on meter data or public ledgers was found). Version 1 will keep such data off-chain and out of public packages (ADR-020).

The controller and processor analysis is TO VERIFY with Chilean counsel. "Controller" and "processor" are working terms here; the terms and definitions of the Chilean statute, current and amended, are for counsel to confirm. The working assumption, for design only, is that QWATT is controller for evidence it keeps under its own method and processor where it handles a site owner's data on that owner's instruction. The questions (TV11-12):

1. For household interval data, is QWATT the controller, a processor for the site owner, or each for different purposes? Which legal person is it (TV11-03)?
2. What is the lawful basis today, and after the amended law starts, when contract and legitimate interest are reported as bases [R1:F17] (third-party mirror of the original text, incomplete, TO VERIFY)? Whose consent is needed in a home with several residents?
3. If a founder owns the pilot site, what changes for the other residents?
4. Are installers, external reviewers and the external anchor signer processors or separate controllers?
5. For data from the distributor or an inverter vendor under the customer's authorisation, who is controller and what form must the authorisation take?
6. Are hash commitments and Merkle roots on a public ledger personal data, and how do deletion and suppression rights apply to them and to an append-only log?
7. What may a public evidence package contain with consent, and what follows when consent is withdrawn?
8. Which rules apply to international transfers through hosting, GitHub and an AI assistant with access to hosts or data?
9. Is an impact assessment needed at pilot scale, and what retention period applies to evidence and dispute records?
10. May the names, roles and relationship classes of signers be shown on public packages and pages (SOD-04, SOD-06), and on what basis?

Interim rule until these are answered: written consent from the site owner before collection, no real household data in public repositories, and no assistant access to hosts that hold real household data.

### 10.2 Status table

|Capability|Status|Basis|
|---|---|---|
|Two-host anchoring with separate keys and a 2/2/3 account|Implemented but not independently verified|Testnet, simulator input (1.1)|
|No secret seed in tracked files; no code reads a secret from the environment; the two anchoring services sign through stellar-cli identities|Implemented and tested|The project's own suite (`QWATT:ops/keys-policy.test.js:106-126`); input: the repository's tracked files|
|Stand-in anchoring by the third key; labelling of signer pairs by the reconciliation|Implemented and tested|The project's own suite against a simulated network (`QWATT:anchor/recovery.test.js:1130`, `QWATT:anchor/tests-abcd.test.js:761`); one testnet transaction on a throwaway account (1.3). Not used in a counted run|
|Paper backup with restore drill|Partially implemented|Once, for three keys; December keys unrecorded (1.1)|
|Approval register bound to commits|Partially implemented|No signatures, no amendments (1.2)|
|Named external anchor signer with declaration|Proposed|Engagement not started|
|Eleven roles, permission matrix, RACI, computed review-status labels, relationship register|Proposed|Sections 2 to 6 and 8|
|Branch protection and required review|Proposed|Configuration; TV11-05|
|Key rotation, revocation and compromise procedures; change, correction and dispute procedures|Proposed|No tool, procedure or test exists (sections 7 and 9)|
|External review of pilot evidence|Requires external integration|An external reviewer must be engaged; not started|
|Review status `verified by accredited body`|Requires independent accreditation|The body's accreditation, not QWATT's; scope TV11-08|
|Issuance, transfer and retirement of certificates|Requires regulatory or registry authorization|External scheme only; QWATT mirrors|
|Controller and processor roles|To verify|10.1|
|Impartiality committee; staff separation|Proposed|Future accredited operations|

### 10.3 TO VERIFY

Doc 17 assigns the open-question numbers; the IDs below are local. Each item gives the question, then who can answer.

- **TV11-01** Who the third signer is, whether they consent to be named, whether one person holds both `GCA6…MBSD` and `GBXF…P3JP`, and their relationships. Founders; the signer.
- **TV11-02** Whether a founder owns or lives at the planned pilot home, and who will own its attributes. Founders.
- **TV11-03** Which legal entity is the platform operator and contracts with site owners. Founders; Chilean counsel.
- **TV11-04** Whether the rulesets on the two evidence repositories are applied, and whether the owner account can push. Organisation owner.
- **TV11-05** Whether branch protection on the private repository needs a plan change. Organisation owner.
- **TV11-06** Under which account the assistant operates the verifier host, and whether it can read key files. The founder who operates that host.
- **TV11-07** Whether the paper backups of the December keys were restore-tested. Each key holder.
- **TV11-08** Which accreditation scope, if any, covers verification of renewable generation evidence in Chile. INN; candidate verification bodies.
- **TV11-09** The impartiality requirements of ISO/IEC 17029 and ISO 14065 as published. The purchased standards; an accredited body.
- **TV11-10** Whether the I-REC(E) Issuer for Chile accepts a package reviewed by a non-accredited external reviewer, and who may act as Production Auditor. The Issuer; I-TRACK Foundation.
- **TV11-11** Criteria and process for a Verification Label. I-TRACK secretariat.
- **TV11-12** The ten questions of 10.1; the documents that establish identity and signing authority. Chilean counsel; the Agency once constituted.
- **TV11-13** Legal weight of role holders' key signatures and of signed documents under Ley 19.799. As mirrored, the law treats a private instrument signed with an advanced electronic signature differently from one with a simple electronic signature, which it leaves to the general rules of evidence, and even the former proves its date only with a time-stamp from an accredited provider [R7:T11] (third-party mirror; the official text was not retrieved; TO VERIFY at BCN). Are role holders' self-generated keys simple electronic signatures only, and which acts (owner declarations, approvals, auditor reviews) would need an advanced signature or an accredited time-stamp? Chilean counsel.
- **TV11-14** Which installer licence applies, and whether the installer will sign a commissioning record. SEC; an authorised installer.
- **TV11-15** How QWATT will charge. Founders.
- **TV11-16** Whether registries allow delegated users or API credentials. Registry operators (doc 12).
- **TV11-17** Whether the chosen gateway has a secure element. Hardware vendor (doc 13).
- **TV11-18** Retention period for evidence and dispute records; dispute clause of QWATT's terms. Chilean counsel.
- **TV11-19** Who performs the outside review planned for 4 to 12 January 2027, their relationship to the founders, and whether they will hold `independent_auditor` (`QWATT:instaward-2.html:145-148`, page source). Founders.
- **TV11-20** Who holds the issuer keys of the two legacy testnet assets of August 2026, how they are stored, and whether the issuer accounts will be locked. Founders.
- **TV11-21** When the recovery words of the first anchoring proposer key first became visible to another party, and to whom. The key holder.
- **TV11-22** Settled in Version 1: docs 06 (§5.11), 08 (§A.3, item 9) and 09 (§5.5) adopt SOD-09, so a founder's declaration as site owner does not raise the level to `multi-party`; doc 06 §5.3 (I-5, I-6) adopts the operator proposal that section 3 adds to a quarantine release. Remaining: review of the rule. Docs 14 and 15.
- **TV11-23** Settled in Version 1: docs 09 (§7) and 10 (§7.3) treat the third anchoring signer as a custody function outside the eleven roles (SOD-06), and doc 09 §7 adopts KR-1 to KR-5. Remaining: review of these rules. Docs 14 and 15.
- **TV11-24** Three wording points. The auditor definition is read here as "no relationship other than the disclosed engagement" (COI-03), since a paid auditor has a financial one. `platform_operator` reads like the I-TRACK role "Platform Operator" (section 2): a different display name is open. No status phrase fits "needs an external party to be engaged", so `Requires external integration` is used. Doc 15; founders.
- **TV11-25** Doc 10 §7.3 maps the local SOD, KC, KR, COI and OC identifiers to threats. Remaining: the mapping of the TV11 identifiers to open questions and founder decisions. Doc 17.
