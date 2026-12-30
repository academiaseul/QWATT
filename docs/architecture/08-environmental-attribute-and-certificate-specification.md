# 08 · Environmental Attribute and Certificate Specification

| | |
|---|---|
| Document type | Proposed design, Version 1 |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Reviewed in doc 14 and revised in doc 15. Where they differ, doc 15 prevails. |
| Version 2 disposition | Deferred as a whole behind EG-8. `ATTRIBUTE_ASSIGNED` and eligibility values are withdrawn. Version 2 keeps only a signed claim-status declaration (doc 15 CH-02). See doc 15. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

## 0. Scope and reading rules

This document specifies Layers 6, 7 and 8 of the founders' brief (§7): attribute ownership and eligibility (Part A), the certificate tracking record or CTR (Part B) and double counting (Part C). Doc 06 owns lots, the approved generation counter (AGC) and corrections; doc 07 allocations; doc 09 evidence statements and packages; doc 11 permissions and disputes; doc 12 registry adapters and manual workflows. Where another document is cited by topic only: the physical schema of the objects defined here is doc 05a §4.5 and §4.6; the evidence log, statements and packages are doc 09 §5.6, §5.1 and §9.4; the decision on the existing contract is doc 09 §4.2; the pilot consequences are doc 13 §1.3 and §5.1. `DQ-nnn` are doc 06a's validation rules: DQ-002 (§4.2), DQ-019 (§5.6), DQ-023 (§5.10), DQ-024 (§5.11), DQ-025 (§5.12) and DQ-029 (§6.4).

Three kinds of statement are kept apart. **Implemented today**: repository facts, cited `QWATT:path:line` or `soroban:path:line`. **Research found**: external facts with a register citation. **Proposed**: design, none of which exists in code; a rule stated in the present tense is a requirement on a future build.

Evidence levels. The primary sites of I-TRACK, the registry operator, SCX, the Coordinador Eléctrico Nacional (CEN), BCN, AIB and the GHG Protocol could not be opened. Unless marked otherwise, every external fact below is snippet-level and TO VERIFY at its primary source, and is paraphrased, never quoted. Statute text was read on third-party mirrors (mirror-level, TO VERIFY at BCN). "Fetched" means read in a copy on disk. Open points are labelled `TV08-nn` (D.2).

QWATT holds no recognition, accreditation or authority to issue recognised certificates, and has started no engagement with any registry, issuer or auditor.

Vocabulary. "Claimed" has three uses that must not be merged: the disposition of an AGC position (doc 06 §5.6), the range consumed by the testnet contract (C.1), and claim status across schemes (doc 12 §7.2). The tail of B.2 is not doc 06's `carried` disposition. Identifiers introduced here (`elig_`, E-nn, IC-nn, CL-n, X-nn, R-n, N-n, L-n, the holds, `tail_in_wh`, `request_root`, the closure reasons) were introduced by this document; doc 05a §4.1, §4.5 and §4.6 carry them in the physical schema (TV08-19).

## Part A · Layer 6: ownership and eligibility

### A.1 Implemented today

- No ownership record exists. A site in the testnet contract has a `responsible` address (`soroban:contracts/qwatt-issuance/src/lib.rs:91`): a key allowed to call `retire`, not an owner, an attribute owner or a beneficiary.
- The public pages state the limit: who owns the energy and who may claim it are questions of contract, and a statement is not a renewable energy certificate, a carbon credit or a subsidy title (`QWATT:verificacion.html:354-355`). The page was read from its source in the repository; whether production serves that commit is TO VERIFY.
- Token Policy rule 4: a claimed range conveys no certificate, credit or environmental attribute (`soroban:docs/TOKEN-POLICY.md:31`).
- Neither repository holds an eligibility assessment, an owner declaration, a contract reference or a registry field (doc 02 §10).

### A.2 Research found: three ownerships that can sit with three parties

Ownership of the **plant**, of the **electricity** and of the **environmental attributes** are separate questions. No Chilean statute was found that defines ownership of voluntary environmental attributes (snippet-level, TO VERIFY) [R2:S19] [R2:S3]. That is a negative search result, not proof of absence; the reading that ownership is contractual is an inference (TV08-01).

Why they can differ. The plant is an asset: it is owned, leased or financed. The electricity is a quantity measured at a meter: it is self-consumed, injected under a tariff rule or sold under a supply contract. An environmental attribute is neither. It is a claim about how a quantity was generated, created by a statute (the quota) or by a scheme's rules (I-REC(E), RENOVA), and it passes by statute, by contract or by a transfer in a registry. Each of the three can pass to another party without the other two. A meter establishes only the second, and only at its own location. The table gives the Chilean cases found.

|Case|Plant|Electricity|Attributes|Evidence level|
|---|---|---|---|---|
|Owner-operated site under net billing|The regulated customer|Self-consumed; surpluses injected and valued by the distributor, up to 300 kW per property (art. 149 bis) [R1:F6]|Statutory: the distributor sends the customer a certificate of injections, sufficient title to accredit them for the ERNC quota and transferable by the customer, with a copy to CEN (art. 149 quáter) [R1:F6]. It covers injections only, not self-consumed generation. Voluntary: no rule found; the Issuer for Chile reportedly lists a fee line for self-consumption issuance, which the fact-check did not reproduce [R2:S62]|Mirror; snippet. Practical use of the certificate unknown (TV08-02)|
|Third-party plant on a customer's site: lease, energy-service company (ESCO) or on-site supply contract|The lessor or ESCO|Delivered to the host under the contract; under net billing the injecting user is the distribution customer|The statutory certificate goes to the customer whoever owns the plant (inference from art. 149 quáter). Voluntary attributes follow the contract; no source on Chilean lease or ESCO practice was retrieved. Under I-REC(E) a registrant who is not the owner reportedly needs the owner's signed declaration [R2:S62] [R8:S12]|Inference; snippet|
|Supply contract (PPA) with an attribute clause|The generator|The supplier or free customer|As the clause says. Suppliers reportedly back renewable supply with a RENOVA transfer or with I-REC(E) [R2:S15]. RENOVA moves attributes from generator to customer under a declared contract that the counterparty accepts [R2:S2] [R2:S4]|Snippet|
|PPA silent on attributes|The generator|The buyer|Undetermined. RENOVA's terms reportedly place ownership with a generator connected to the national system or a company holding a contract with one, and leave disputes outside CEN's role [R2:S3]. A government working group reportedly recommended that certificates recognise attributes independently of the energy contract [R2:S12]|Snippet; neither document was read|
|Statutory quota attribute against voluntary attribute|Any ERNC generator|Injected into the system|Withdrawing companies accredit an ERNC share before CEN, which keeps a public registry; surpluses move between electric companies only (arts. 150 bis, 150 ter) [R1:F6] [R1:F10] [R1:F11]. The attribute exists by statute whatever a contract says. The I-TRACK country report reportedly keeps compliance attributes apart from voluntary claims [R2:S44]; Green-e for Chile reportedly requires that generation not count toward ERNC requirements [R2:S71] [R3:S65]|Mirror; snippet. Whether one MWh may serve both is unresolved (TV08-03)|
|RENOVA or I-REC(E)|The registrant's|Not relevant|Registrants reportedly must choose one for the same generation [R2:S44] [R8:S10]. The fact-check found no technical interlock, only a declaration signed by the requesting party with each I-REC(E) request [R8:S10]. A June 2026 press note reports one generator serving customers with both [R1:S24], so the choice may be per customer or per MWh|Snippet (TV08-04)|

Net-billing injections may be energy generated or stored (art. 149 bis; storage added by Ley 21.505) [R1:F6] [R1:F14], so an injection alone does not show renewable origin.

One site can therefore carry a statutory attribute held by the customer, a voluntary attribute held by a contract party and a plant owned by a third. Generation evidence never establishes attribute ownership.

### A.3 Proposed: the ownership and eligibility system

1. **Three ownership facts, recorded separately** for every site and period: plant owner; electricity seller and buyer; attribute owner. None is derived from another.
2. **Two assessments** will attach to an approved lot, apart from approval. `attribute_eligibility`: on the documents filed, the lot is generation of a registered renewable device whose attributes the declared `attribute_owner` is entitled to, with no known conflicting claim. It is required before an evidence statement names an attribute owner or an allocation is made on the `ATTRIBUTE_ASSIGNED` basis (doc 07 §8.4). `certificate_eligibility`: the lot may enter an issuance candidate for one named external scheme; it requires `attribute_eligibility = ELIGIBLE` plus the scheme-side conditions.
3. **Assertion and review are separate.** Owners will assert by signed declarations with their own keys; the operator cannot declare for an owner (doc 11 §3). The `platform_operator` will record the assessment and a `technical_verifier` who is a different person will co-sign. Reviewers check that documents exist, are signed, are in date and agree with each other and with QWATT's records. They give no legal opinion: an item that turns on legal interpretation stays `UNKNOWN` until the parties file a joint declaration or a legal opinion.
4. **The result is computed, not chosen.** Any item `NOT_SATISFIED`, or any condition of A.6 that holds and whose row says `INELIGIBLE`, gives `INELIGIBLE`. Otherwise any item `UNKNOWN`, or any condition that holds and whose row says `UNDETERMINED`, gives `UNDETERMINED`. Otherwise the result is `ELIGIBLE`. `UNDETERMINED` is treated as ineligible (ADR-017). No role can override the rule.
5. **Append-only.** A re-assessment is a new record that supersedes the earlier one (ADR-008).
6. **Limits.** `ELIGIBLE` is QWATT's internal finding on the documents filed. It is not a determination of title and binds no Issuer.
7. **Privacy.** Contracts, identity documents and declarations stay in private storage; packages carry hashes and item results only (ADR-020; TV08-14).
8. **One attribute owner per window.** An assessment will name one attribute owner for the whole quantity of a measurement point and window. Where two parties are entitled to shares (a contract for part of the output; injected and self-consumed energy with different claimants), item E-04 stays `UNKNOWN` until both sign a joint declaration that names one claimant for the window. Any division between them is then made downstream, by allocation (doc 07) or by a transfer in the registry. V1 defines no rule for dividing AGC positions between owners; doc 12 §7.2 takes the same conservative position for injections.
9. **A declarant who is a founder.** Doc 11 treats a founder owning the pilot site as foreseeable (COI-02). The declarant, the operator and one of the two possible reviewers are then one interested party. The assessment will carry the flag `declarant_is_operator_party`, shown in every view and in the issuance support pack. The declaration does not raise the authorization level (doc 11, SOD-09) and the co-signature is `internally reviewed`. The flag does not change the computed result: software can disclose this conflict, not remove it.

### A.4 Data model of an eligibility assessment (proposed specification)

One record type with the public prefix `elig_` (new), made for one measurement point, one kind and one production window.

|Field|Content|
|---|---|
|`elig_id`, `content_id`|`elig_` plus a ULID; `sha256:` of the canonical record under the tag `QWATT/eligibility/v1`|
|`kind`, `scheme`|`ATTRIBUTE` or `CERTIFICATE`; for `CERTIFICATE`, the scheme and the registry binding (doc 12 §3.4)|
|`site_id`, `measurement_point_id`|Scope. The measurement point must belong to the site's generation basis (E-12)|
|`applies_from`, `applies_until`|Production window, UTC, half-open|
|`parties`|`plant_owner`, `electricity_seller`, `electricity_buyer`, `attribute_owner`, `registrant`: each an `org_` identifier with its identity level (doc 11 §2)|
|`items[]`|One entry per checklist item (A.5) and per condition (A.6): `item_id`; `result` (`SATISFIED`, `NOT_SATISFIED`, `NOT_APPLICABLE`, `UNKNOWN`); `asserted_by` (role, organisation, declaration); `evidence[]` (document type, `sha256:` content identifier, document date, expiry)|
|`result`, `rule_set_version`|Computed by the rule of A.3; version of the checklist and, for `CERTIFICATE`, of the scheme rule set (doc 12 §3.2)|
|`assessed_by`, `reviewed_by`, `review_status`|Operator person and technical verifier, each with key and signature. `internally reviewed`, or `externally reviewed (non-accredited)` once counsel or an auditor has reviewed it|
|`flags`|`declarant_is_operator_party` (A.3, item 9)|
|`valid_from`, `valid_until`|Validity of the assessment itself|
|`supersedes`, `trigger`|The earlier record and the trigger that caused the re-assessment|

**Who asserts, who reviews.** Each item names its asserting role (A.5); the assertion is that party's signed declaration. Review is by the two persons of A.3.

**Application to lots.** An assessment will apply to every approved lot of its measurement point produced inside the window, while it is current. Each application is an evidence-log event with the lot-level facts (tier, storage flags, open holds, claim status) and the result. The result on a lot is the worse of the assessment's result and the lot-level conditions of A.6, in the order `INELIGIBLE`, `UNDETERMINED`, `ELIGIBLE`. A lot outside any assessment is `NOT_ASSESSED`; one whose assessment has expired or is being re-assessed is `UNDETERMINED`.

**Validity (proposals, TV08-17).** `valid_until` is the earliest of: 12 months from signing; the expiry of any declaration or document relied on; the end of the contract term; the end of the device registration; and, for `CERTIFICATE`, the end of the calibration validity behind the tier. The declaration that a period is claimed under no other scheme is renewed for every production period (doc 12 §7.3).

**Re-assessment triggers.** Each makes the current assessment `UNDETERMINED` for the affected lots until a new record is signed:

- a change of plant owner, site control, attribute owner or registrant;
- a supply, lease or ESCO contract signed, amended, assigned or ended;
- registration, change, suspension or expiry in any scheme;
- a device added, replaced or re-rated; storage or a charger added; a change of wiring or of the generation basis;
- public funding or an incentive granted;
- a declaration revoked or expired, or a signing key revoked;
- a dispute opened on the site, a lot or the entitlement;
- an external confirmation or reconciliation result that contradicts a declaration;
- a new rule-set version, or a change of the lot's tier.

### A.5 Eligibility checklist and supporting documents (proposed)

E-01 to E-11 are the brief's eleven items; E-12 to E-14 are needed by A.6. Documents are stored as raw evidence objects and referenced by hash. For `ATTRIBUTE`, E-07 rests on the attribute owner's current per-period declaration: `SATISFIED` on a nil declaration, `NOT_SATISFIED` on a known use, `UNKNOWN` without a current declaration. For `CERTIFICATE` it also needs the registry exports of C.7 where an account exists. E-14 applies to `CERTIFICATE` only.

|Item|What must be established|Asserted by|Supporting documents|
|---|---|---|---|
|E-01 Site ownership|Who owns or controls the site and who owns the plant; that the declarant may grant access and data use|`site_owner`; the plant owner if different|Title, lease or other evidence of control, such as the distributor's bill (doc 11 §2); the plant's purchase, construction or leasing contract; signed site declaration (TV08-09)|
|E-02 Generator registration|The plant is lawfully connected and commissioned under its regime; each device is registered in QWATT with a commissioning record|`site_owner`; `meter_operator`|The authorised installer's commissioning declaration, reported as form TE4 before SEC [R1:S7]; the distributor's connection or net-billing documents; for a PMGD, its interconnection and CEN documents (TV08-09); QWATT commissioning record (doc 06 §3.8). For `CERTIFICATE`: the scheme's device approval with validity dates|
|E-03 Power purchase agreements|Every contract under which the plant's electricity is sold or delivered, or that there is none|`site_owner`; `energy_buyer` where a party|Contract extract: parties, term, delivery point, volumes, registry named; or a signed nil declaration|
|E-04 Attribute transfer clauses|Which party each contract entitles to the attributes, for which period and volume|`attribute_owner`; the counterparty|The clause. Where the contract is silent: a joint declaration of both parties or a legal opinion; otherwise `UNKNOWN`|
|E-05 Existing registry participation|Every scheme in which the site, the plant or its owner holds a registration or account: I-REC(E), RENOVA, the statutory ERNC registry, any other|`site_owner`; `attribute_owner`|Signed declaration listing schemes and device identifiers, or nil; account exports where an account exists (doc 12 §4.5)|
|E-06 Contractual restrictions|No contract forbids or conditions the claim or the request: exclusivity, financing covenants, lease terms, a supplier's green-product terms|`site_owner`; `attribute_owner`|Declaration; the clauses concerned; the counterparty's consent where a restriction exists|
|E-07 Prior certificate issuance|For the production period nothing has been issued, requested, traced or used in any scheme, including the art. 149 quáter certificate and the ERNC quota|`attribute_owner`|Per-period declaration; registry exports covering the period; reconciliation result (doc 12 §7.2)|
|E-08 Subsidies or incentives|Whether the plant received public funding or an incentive, and whether its terms assign or restrict attributes|`site_owner`|Declaration; the funding terms. The I-REC(E) registration form reportedly asks about public funding [R8:S12] [R8:S12b] (TV08-12)|
|E-09 Buyer claims|Claims already made about this energy by a buyer or host: sustainability report, inventory, supplier disclosure, programme submission|`energy_buyer`; `attribute_owner`|Buyer's declaration; references to published claims|
|E-10 Third-party rights|Rights of lenders, lessors, co-owners or landlords over the plant, its revenues or its attributes|`site_owner`|Declaration; the right holder's consent where a right exists|
|E-11 Storage and electricity resale|Whether storage exists, how it can charge, and whether electricity is resold onward|`site_owner`; `meter_operator`|Single-line diagram (doc 06 §3.5); storage declaration; resale contracts|
|E-12 Generation basis|The measurement point belongs to the site's one generation basis (doc 06 §3.2): `GEN_AC`; `GEN_DC` where `GEN_AC` cannot isolate PV; or `POC_EXPORT` where the settlement meter measures the plant's generation. The same energy is never counted at two points|`platform_operator` proposes; `site_owner` confirms|Site configuration version; single-line diagram|
|E-13 Owner declaration and authority|Current signed declarations of the plant owner and the attribute owner, by persons with authority|`site_owner`; `attribute_owner`|Declarations; evidence of signing authority at identity level `ID-3` (doc 11 §2). For I-REC(E): the registrant's and owner's declarations, reported as forms SF-02A and SF-02C [R8:S12]|
|E-14 Independent measurement evidence|The route by which the scheme will accept the measurement evidence. Reported for I-REC(E): evidence for every production period must be gathered and validated by an independent party; with settlement metering data the settlement system operator is treated as that party; other evidence needs a nominated Production Auditor independent of the registrant, and the Issuer's acceptance (snippet-level; wording seen for an earlier Code version, TO VERIFY in v1.13) [R3:S17] [R3:S18] [R8:S13]|The registrant (`site_owner` or `attribute_owner`); the external `independent_auditor`|The Issuer's written acceptance of the metering arrangement for the device; the auditor's nomination and declaration (doc 12 §6.2). Neither founder can be that auditor (doc 11 §6.1, SOD-02). No auditor is engaged|

### A.6 Conditions under which energy must remain ineligible for certification (proposed)

**Stated minimum tier.** QWATT's floor for `certificate_eligibility` is **T3**; T4 satisfies it. T2 is accepted only where the Issuer has confirmed in writing, for that device, that it accepts the metering arrangement; T0 and T1 never. A higher scheme minimum prevails. The floor is QWATT's proposal, not a scheme requirement. It follows the reported I-REC(E) position: settlement metering data for grid-connected plants, or other independent evidence of similar or greater quality, with a calibration report for non-settlement metering (snippet-level, TO VERIFY) [R3:S17] [R8:S14] [R8:S24]; the Issuer's actual minimum is TV08-05. Reaching the tier is necessary and not sufficient: the scheme's independent-evidence route must also be in place (E-14, IC-17). For `attribute_eligibility` the minimum is T1: T0 is synthetic.

Consequence for the pilot. The planned kit reaches T1 (doc 06 §3.10). As planned, no pilot energy would be certificate-eligible, whatever the ownership documents say. Doc 13 §1.3 and §5.1 state this for each site configuration (TV08-20).

A lot, or the part of it concerned, must not be `ELIGIBLE` for certification while any condition below holds. "Cleared by" names the only way out.

|ID|Condition (exact test)|Result|Cleared by|
|---|---|---|---|
|IC-01|**External issuance status unknown.** `device_claim_status` or `period_claim_status` (doc 12 §7.2) is `UNKNOWN` for any part of the lot's production period, or its basis has expired; or a CTR for the same binding and period has external sync status `UNKNOWN` or `CONFLICT` (doc 12 §5.5)|`UNDETERMINED`|C.7|
|IC-02|**Prior or parallel use.** For any part of the lot's production period, the claim-status set of the period (doc 12 §7.2) holds a value other than `NONE_DECLARED` and other than the target scheme's own value: requested, issued or traced under another scheme, quota use, a transferred art. 149 quáter certificate, a carbon project, a contractual claim. Two or more scheme values on one range record a detected double claim|`INELIGIBLE` for every other scheme. On a detected double claim: `INELIGIBLE` for all schemes, and a QWATT dispute is opened|An external confirmation that the earlier use was rejected or withdrawn|
|IC-03|**Tier below the minimum.** T0 or T1; T2 without the Issuer's recorded acceptance; below the scheme minimum; or a tier lost because a requirement lapsed, such as calibration validity (DQ-029)|`INELIGIBLE`|A correcting lot at a sufficient tier (doc 06 §5.8); never a relabel|
|IC-04|**Unresolved dispute.** A `disp_` record is open on the lot, an interval under it, the device, site ownership or the entitlement; or the lot is `DISPUTED`|`UNDETERMINED`|Closure of the dispute (doc 11 §9.2), then re-assessment|
|IC-05|The lot is not `APPROVED`, is superseded, or has a correction pending|`INELIGIBLE`|Approval of the lot or its successor|
|IC-06|**Storage discharge not traceable to renewable charge.** The energy was measured at or downstream of `BESS_DISCHARGE`, or at the AC output of a hybrid inverter with DC-coupled storage. V1 defines no method that traces discharged energy to charge from the site's own renewable generation (doc 07 §3.0, CB-3), so the test is the measurement location alone. The balance checks of DQ-024 serve to detect an undeclared battery path, not to make discharge eligible|`INELIGIBLE`, for both assessments. Storage is also reportedly not registrable as an I-REC(E) production facility, and no certificate is issued for discharge (text seen for Code v1.11) [R3:S17] [R3:S18]|A generation basis upstream of storage, such as `GEN_DC` (doc 06 §3.5), subject to IC-14|
|IC-07|**Grid-charged energy.** Energy attributable to import at `POC_IMPORT` or to grid charging of storage (DQ-025)|`INELIGIBLE`|Never|
|IC-08|**Expired device registration.** QWATT's device record has no valid commissioning record; or the scheme's device registration is absent, suspended or expired for any part of the period. It is reported valid for five years in Chile [R2:S62] [R3:S20]; secondary commentary reports that a production period may not end after it (snippet-level, TO VERIFY)|`INELIGIBLE` for that scheme|A device approval covering the period|
|IC-09|**Missing owner declaration.** No current declaration (E-13) from the plant owner or the attribute owner; or one that is expired, revoked, outside the period, or signed by a key not bound to the declarant when signed|`UNDETERMINED`|A new signed declaration|
|IC-10|Entitlement unresolved: two parties assert the attributes, or the contract is silent and E-04 holds no joint declaration or opinion|`UNDETERMINED`|Joint declaration, opinion, or decision of the forum the contract names|
|IC-11|A restriction or third-party right (E-06, E-10) without the consent it requires|`INELIGIBLE`|The consent|
|IC-12|Statutory quota interaction not established: the energy may count toward the ERNC quota and the scheme's treatment is not confirmed (TV08-03)|`UNDETERMINED`|A confirmed scheme rule set|
|IC-13|Incentive terms unresolved (E-08)|`UNDETERMINED`|The funding terms or the funder's statement|
|IC-14|Not on the site's generation basis (E-12); an `AUX`, `LOAD`, `POC_IMPORT` or battery point; a `GEN_DC` point while the scheme's position on DC-side measurement is unknown (doc 06 §5.10); or a technology outside the scheme's list|`INELIGIBLE`|For `GEN_DC` only: the scheme's confirmed position (TV08-11)|
|IC-15|Already bound: any Wh lies in a live CTR (B.2) or in an allocation on the `ATTRIBUTE_ASSIGNED` basis (doc 07 §8.5)|`INELIGIBLE` for a further candidate|Release under X-08, X-20 or X-21; reversal of the allocation (doc 07 §8.4)|
|IC-16|The scheme's issuance deadline for the production period has passed (doc 12 §4.4); the period ends after the registration end date; or the energy was produced in a period that already has a live CTR past handover under the same binding, and the descriptor's `tail_rule` does not admit it into a later request (B.2, CL-4)|`INELIGIBLE` for that scheme|Never for a passed deadline or registration end. For a period remainder: a confirmed `tail_rule` that admits it|
|IC-17|**No independent measurement evidence route.** E-14 is not `SATISFIED`: the evidence is not settlement data and no Production Auditor independent of the registrant is nominated, or the Issuer has not accepted the arrangement|`UNDETERMINED`|The Issuer's acceptance and the auditor's nomination, recorded by hash|

Which assessment each condition gates. All seventeen gate `certificate_eligibility`. `attribute_eligibility` is gated by IC-04, IC-05, IC-06, IC-07, IC-09, IC-10, IC-11 and IC-13 as written; by IC-03 with the T1 minimum; by IC-14 without its scheme-specific parts; and by IC-02 for a known prior use (E-07). IC-15 blocks a further `ATTRIBUTE_ASSIGNED` allocation on the same positions. IC-01, IC-08, IC-12, IC-16 and IC-17 concern a scheme and gate `certificate_eligibility` only, except as C.7 provides for a missing or contradicted declaration.

An ineligible lot keeps its measurement evidence; an evidence statement about its quantity carries the line "not eligible for certification" and the reason code.

## Part B · Layer 7: certificate tracking record

### B.1 Implemented today

- The contract records two facts about a range: accrued, and claimed once. A `StatementRecord` is written and `retired_wh` advances (`soroban:contracts/qwatt-issuance/src/lib.rs:435-437`). The record has no status, production period, owner, beneficiary, technology or location (`soroban:contracts/qwatt-issuance/src/lib.rs:108-115`).
- There is no transfer, suspension, correction, cancellation or dispute, and no link to any registry.
- Statements follow the schema `qwatt.statement/v1`, with three types and a disclaimer by data class (`soroban:statements/statements.mjs:19-32`).
- Everything runs on testnet with simulated input and is not audited (`soroban:README.md:7`; `soroban:docs/TOKEN-POLICY.md:37`).

### B.2 Proposed: what a CTR is

- **Definition.** A CTR will be QWATT's internal mirror of the lifecycle of a certificate issued, or to be issued, by an external recognised scheme (ADR-016). Before external issuance it is an **issuance candidate**. It is never called a QWATT certificate; QWATT issues nothing (ADR-001).
- **Binding and period.** One CTR will bind one registry binding (scheme and device, doc 12 §3.4), one measurement point, one declared production period and a quantity of Wh identified by AGC positions. The declared period will be aligned as the registry descriptor's period rule requires and stored in UTC, half-open. A group binding has one CTR per member measurement point (doc 12 §3.4).
- **Selection.** A candidate will take, lowest first, the `free` positions of its measurement point that lie on `APPROVED` lots, are excluded by no lot-level condition of A.6 for that scheme, and were produced inside the declared period or are admitted as a tail (CL-4). The interval in which a position was produced follows from the lot's residual `r0` and its interval energies (doc 06 §5.6). Positions that are `carried`, `reserved` or `void`, or claimed by another record, are never taken (doc 06 §5.8; doc 07, AL-7). The quantity is the largest whole number of MWh the selection holds. The candidate's positions are the lowest ones up to that quantity: one half-open range `[start_wh, end_wh)`, or several where other positions intervene.
- **What is passed over.** Positions passed over stay `free`. No new disposition is needed: a later candidate may take them only if the same rules then admit them. What remains below 1 MWh is the free tail of the counter and belongs to no record. If a period contains lots that are not yet eligible, the operator must either wait or declare a shorter period that leaves those days out. Once a period has been handed over, energy passed over inside it may be lost to that scheme (IC-16).
- **Live.** A CTR is live unless it is closed or has released its positions (X-08, X-20, X-21). Its positions have the disposition `claimed` (doc 06 §5.6). A live CTR in a final state holds its positions for good.
- **CL-1, one Wh, one claim basis.** A position must belong to at most one live CTR or one allocation on the `ATTRIBUTE_ASSIGNED` basis, never both. A position in a live CTR may be allocated only on the `CERT_BACKED` basis, and only to that CTR's intended or confirmed beneficiary (doc 07 §8.5, AL-5).
- **CL-2, one scheme per period.** A measurement point and production period must have live CTRs in at most one scheme.
- **CL-3, periods do not overlap.** For one measurement point the declared periods of live CTRs must not overlap, in one scheme or across schemes. The only exception is records that descend from one candidate by split or correction; they share a `request_root`. I-REC(E) is reported to refuse overlapping production periods for one device (snippet-level, TO VERIFY) [R3:S19] [R3:S21]. CL-3 keeps QWATT from preparing a request the registry would refuse and from cutting the same days into two requests. CL-2 is its cross-scheme case.
- **CL-4, tail.** Energy produced before the declared period enters a candidate only as the descriptor's `tail_rule` allows (doc 12 §3.4), and the CTR records it as `tail_in_wh`. The I-REC(E) issue request is reported to cover a period that should not span more than one calendar month unless data is only available that way, and its form to take a quantity with up to six decimals. That is a form field; the smallest quantity the registry issues was not established (snippet-level, TO VERIFY) [R3:S17] [R3:S21] [R8:S13]. The table states what each value means for a candidate.

|`tail_rule`|What a candidate may hold|Consequence|
|---|---|---|
|`EARLIER_PERIOD_TAIL_ACCEPTED`|Whole MWh, including up to 999,999 Wh of free positions produced before the period, if no deadline has passed for them (IC-16)|Nothing is lost except the last tail of the device's registered life|
|`FRACTION_ACCEPTED`|V1 still cuts whole MWh, as the study's rule requires|The remainder of each period is lost to that scheme unless the rule becomes "a whole multiple of `increment_wh`". The record model allows that change: positions are in Wh. The change is put to doc 15 (TV08-06)|
|`NEITHER`|Whole MWh produced inside the period|The remainder of every period, between 0 and 999,999 Wh, stays uncertified under that scheme (IC-16). A measurement point that approves less than 1 MWh in a period can request nothing for it|
|`UNKNOWN`|Nothing|No candidate is created until the Issuer confirms the rule in writing (doc 12 §3.4, rule 2)|

- **Arithmetic for a small site.** Under `NEITHER` with a one-month period, a plant must produce 1,000,000 Wh inside the month. Over a 30-day month of 720 hours that is an average output of 1,388.9 W. The array on the pilot plan is eight modules of 550 Wp, 4,400 Wp in all (`QWATT:piloto.html:226`): it would need an average of 31.6 % of nameplate over every hour of the month, night included. Whether a site reaches that is a site fact not established here. A site that does not reach it could never be issued a certificate under that rule, however good its evidence. The increment and the tail rule are therefore the first questions for the Issuer (TV08-06), ahead of any engineering.
- **Groups.** I-REC(E) is reported to allow Production Groups of small facilities, within limits and only where the Issuer supports them (snippet-level, TO VERIFY; doc 12 §6.1, TV12-13). V1 keeps the whole-MWh cut per member CTR. Summing the members of one submission before the cut would let small sites reach 1 MWh sooner; that alternative is put to doc 15 (TV08-18).
- **Split.** If a registry acts on part of the quantity, the CTR is closed with reason `SPLIT` and replaced by two records in the same state, each with its own positions and external identifiers; the lowest positions go to the part acted on. Both keep the `request_root`. Allocations that name the closed record are suspended by doc 07 §8.4 and re-derived against the successors by a matching run.
- **Closure.** `closed_at` and `closure_reason` are attributes, not states. Reasons: `ABANDONED_BEFORE_HANDOVER` (in `DRAFT` only), `SPLIT`, `SUPERSEDED_BY_CORRECTION`. A closed record claims no positions and is never reopened.
- **No edit.** Descriptive fields are fixed from `PENDING_EXTERNAL_ISSUANCE` onward; a registry correction produces a successor record (X-19).

### B.3 State machine (proposed)

The thirteen states are those fixed for the study. Labels are the transition IDs of B.4, which is normative. Where B.4 lists several source or target states (X-10, X-15 to X-20), the diagram draws the edges through `ACTIVE` and the edges that leave or re-enter `RETIRED`.

```mermaid
stateDiagram-v2
  [*] --> DRAFT: X-01
  DRAFT --> PENDING_VALIDATION: X-02
  PENDING_VALIDATION --> ELIGIBLE: X-03
  PENDING_VALIDATION --> DRAFT: X-04
  ELIGIBLE --> PENDING_EXTERNAL_ISSUANCE: X-05
  ELIGIBLE --> DRAFT: X-06
  DRAFT --> [*]: X-21
  PENDING_EXTERNAL_ISSUANCE --> ISSUED: X-07
  PENDING_EXTERNAL_ISSUANCE --> CANCELLED: X-08
  ISSUED --> ACTIVE: X-09
  ACTIVE --> TRANSFERRED: X-10
  TRANSFERRED --> ACTIVE: X-11
  ACTIVE --> RESERVED: X-12
  RESERVED --> ACTIVE: X-13
  ACTIVE --> RETIRED: X-14
  RESERVED --> RETIRED: X-14
  TRANSFERRED --> RETIRED: X-14
  ACTIVE --> SUSPENDED: X-15
  SUSPENDED --> ACTIVE: X-16
  ACTIVE --> DISPUTED: X-17
  DISPUTED --> ACTIVE: X-18
  ACTIVE --> CORRECTED: X-19
  ACTIVE --> CANCELLED: X-20
  RETIRED --> DISPUTED: X-17
  DISPUTED --> RETIRED: X-18
  DISPUTED --> CANCELLED: X-20
  RETIRED --> [*]
  CANCELLED --> [*]
  CORRECTED --> [*]
```

### B.4 Transition table (proposed)

Every transition will be a signed request, written with its evidence-log event in one transaction. Rows X-07 to X-20 also need checks C-1 to C-9 of doc 12 §4.2 by a checker: a `technical_verifier` who did not upload the document. The uploader is the registry account holder (R-5), or the `certificate_issuer` or `registry_administrator` if an integration exists (doc 11 §3). "All parties": the `attribute_owner`, the `site_owner`, the `platform_operator` and any `energy_buyer` named on the CTR.

|ID|From|To|Trigger|Actor role|Guard|Required evidence|Notified|
|---|---|---|---|---|---|---|---|
|X-01|None|`DRAFT`|Candidate created|`platform_operator`|Lots `APPROVED`; selection rule of B.2; CL-1 to CL-4; whole MWh; binding named; descriptor confirmed (doc 12 §3.4)|Lot identifiers; positions; declared period|`attribute_owner`, `site_owner`|
|X-02|`DRAFT`|`PENDING_VALIDATION`|Submitted for assessment|`platform_operator`|Parties identified; declarations filed|Declaration identifiers; document hashes|`technical_verifier`|
|X-03|`PENDING_VALIDATION`|`ELIGIBLE`|Both assessments `ELIGIBLE` for every lot, and the candidate checks pass|`technical_verifier` co-signs the operator's record|No condition of A.6; binding `REGISTERED`; the scheme's period and deadline rules; verifier is not the preparer|`elig_` identifiers; rule-set version|`attribute_owner`, `site_owner`, `platform_operator`|
|X-04|`PENDING_VALIDATION`|`DRAFT`|An assessment is `INELIGIBLE` or `UNDETERMINED`|System, on the recorded result|None|Failing items and reason codes|`attribute_owner`, `site_owner`, `platform_operator`|
|X-05|`ELIGIBLE`|`PENDING_EXTERNAL_ISSUANCE`|Request authorised; issuance support pack handed over (doc 12 §4.1)|`attribute_owner` authorises; `platform_operator` hands over; `technical_verifier` signs the pack|Eligibility evaluated again at handover; per-period declaration current; claim key free (doc 12 §5.3); deadline margin|Authorisation signature; pack hash; declarations; handover record|The registrant, `technical_verifier`, `site_owner`|
|X-06|`ELIGIBLE`|`DRAFT`|Eligibility lapses, a lot is superseded or disputed, or the candidate is withdrawn before handover|System; `attribute_owner` or `platform_operator` for a withdrawal|None|The triggering event|`attribute_owner`, `site_owner`, `technical_verifier`|
|X-07|`PENDING_EXTERNAL_ISSUANCE`|`ISSUED`|An issuance confirmation is accepted|Uploader; checker|Identifiers bound to no other CTR; device and period equal the candidate's; quantity equal, or smaller with a split first. A larger quantity moves nothing (R-2)|The confirmation, stored by hash|All parties|
|X-08|`PENDING_EXTERNAL_ISSUANCE`|`CANCELLED`|The Issuer's rejection; its acknowledgement of a withdrawal; or a registry export for the period showing no request and no issuance, with the registrant's signed declaration that none was lodged|Uploader; checker|The document names the device and the period|The confirmation|All parties. The positions become free and the claim key is released. A request lodged later from the same pack would be seen only at reconciliation (DC-05)|
|X-09|`ISSUED`|`ACTIVE`|A holding statement shows the certificates held and available in a named account|Uploader; checker|Identifiers match|The confirmation|`attribute_owner`, `platform_operator`|
|X-10|`ACTIVE`, `RESERVED`|`TRANSFERRED`|A transfer confirmation|Uploader; checker|Quantity equal, or split first|The confirmation|All parties|
|X-11|`TRANSFERRED`|`ACTIVE`|A holding statement supplied by the new holder|The new holder as uploader; checker|The new holder is registered in QWATT|The confirmation|The new holder, `platform_operator`|
|X-12|`ACTIVE`|`RESERVED`|A registry document shows the certificates reserved or encumbered|Uploader; checker|The registry exposes such a status (TV08-07)|The confirmation|`attribute_owner`, `energy_buyer`|
|X-13|`RESERVED`|`ACTIVE`|A registry document shows the reservation released|Uploader; checker|None|The confirmation|`attribute_owner`, `energy_buyer`|
|X-14|`ACTIVE`, `RESERVED`, `TRANSFERRED`|`RETIRED`|A redemption statement generated by the registry|Uploader; checker|Statement reference bound to no other CTR; verified by the registry's own route or labelled unverified (C-9); beneficiary, purpose and reporting period recorded as printed|The statement|All parties|
|X-15|`ISSUED`, `ACTIVE`, `RESERVED`, `TRANSFERRED`|`SUSPENDED`|A notice that the certificates, the device or the account are suspended|Uploader or the scheme; checker|None|The notice|All parties|
|X-16|`SUSPENDED`|The state the document shows: `ISSUED`, `ACTIVE`, `RESERVED` or `TRANSFERRED`|A registry document shows reinstatement|Uploader; checker|The document shows the status and the account after reinstatement|The confirmation|All parties|
|X-17|`ISSUED`, `ACTIVE`, `RESERVED`, `TRANSFERRED`, `SUSPENDED`, `RETIRED`|`DISPUTED`|A notice from the Issuer or registry that the certificate is under dispute or investigation; or an accepted registry export that contradicts the mirror (certificate absent; different device, period or quantity)|Uploader or a reconciliation run (doc 12 §4.5); checker|The contradiction rests on a document that was read, not on silence|The notice or export|All parties; the `independent_auditor` if engaged|
|X-18|`DISPUTED`|The state the document shows: `ISSUED`, `ACTIVE`, `RESERVED`, `TRANSFERRED`, `SUSPENDED` or `RETIRED`|A later registry document shows the certificate and agrees with the mirror|Uploader; checker|A record that was `RETIRED` before the dispute returns to `RETIRED` only (R-3)|The confirmation|All parties|
|X-19|Any state from `ISSUED` except `CANCELLED` and `CORRECTED`|`CORRECTED`|A registry correction|Uploader; checker|None|The confirmation|All parties. The record closes with reason `SUPERSEDED_BY_CORRECTION`. A successor with the same `request_root` enters at `ISSUED` with the corrected values and advances only as far as that document, or later ones, evidence (R-1). A smaller corrected quantity keeps the lowest positions and treats the rest as under X-20; a larger one falls under R-2|
|X-20|Any state from `ISSUED` except `RETIRED`, `CANCELLED` and `CORRECTED`|`CANCELLED`|The registry voided, withdrew or expired the certificates without a beneficiary claim|Uploader; checker|None|The confirmation|All parties. Positions stay claimed unless the document states the certificates were withdrawn as issued in error|
|X-21|`DRAFT`|`DRAFT`, closed|The candidate is abandoned: withdrawn by the `attribute_owner` or the `platform_operator`; or 30 days pass in `DRAFT` after X-04 or X-06 with the failing condition still present (proposed limit, TV08-17)|`attribute_owner` or `platform_operator`; the system for the time limit|No submission exists for the claim key|Reason code; the failing items, if any|`attribute_owner`, `site_owner`. `closure_reason` is `ABANDONED_BEFORE_HANDOVER`; the positions become free|

Where a scheme calls the use of a certificate for a beneficiary "cancellation", as is reported for European guarantees of origin (snippet-level, TO VERIFY) [R8:S55], QWATT mirrors it as `RETIRED`. `CANCELLED` means the request was refused or the certificate ceased to exist unused.

Rules that apply to every row:

- **R-1, order of documents.** A document that evidences a later state than the next one the mirror can reach moves nothing by assumption. Where the document itself states both facts, the transitions are applied in order and logged as separate events that cite the one document: an issuance confirmation that names the account holding the certificates evidences X-07 and then X-09; a redemption statement that names the redeeming account, X-09 and then X-14. Otherwise the CTR keeps its state, takes sync status `CONFLICT` and the hold `SYNC_CONFLICT`, and the account holder is asked for the missing document (doc 12 §5.1). This answers the first question of TV12-21.
- **R-2, quantity above the request.** QWATT positions are never extended to fit a registry figure. If a confirmation shows more than the candidate holds, `external_quantity` records the figure as printed, the CTR keeps its state with `CONFLICT` and `SYNC_CONFLICT`, and the registrant is told. The conflict ends only on a registry document whose quantity equals the positions, or on a registry correction (X-19). The excess is energy for which this candidate holds no QWATT evidence; it is reported as such and never backfilled from other positions. This answers the second question of TV12-21.
- **R-3, final states.** `CANCELLED` and `CORRECTED` have no exit. `RETIRED` is final as to use: it is left only by X-17 and X-19, and X-18 returns a record that was `RETIRED` to `RETIRED` only. No transition returns a redeemed certificate to a state in which it could be transferred or redeemed again.
- **R-4, positions.** Positions are `claimed` from X-01. They become free only by X-21, by X-08, or by X-20 where the certificates were withdrawn as issued in error. In every other case, including `RETIRED`, an expiry and a transfer out of view, they stay claimed for good.
- **R-5, uploader.** The account holder who uploads is the `site_owner` or `attribute_owner` acting as registrant, a later holder, or an `energy_buyer` for its own redemption statement (doc 11 §3; doc 12 §1.3). The `platform_operator` may enter a document it received from the account holder, naming that source; the checker is still a different person. In the pilot the checker is the other founder, and the check is `internally reviewed`, not independent.

### B.5 Internal preparation states and external states (proposed)

**Internal preparation: `DRAFT`, `PENDING_VALIDATION`, `ELIGIBLE`, `PENDING_EXTERNAL_ISSUANCE`.** QWATT acts alone and no external certificate exists; the CTR is an issuance candidate. `PENDING_EXTERNAL_ISSUANCE` records that QWATT handed a pack to the registrant, not that a request was lodged; a submission receipt records that (doc 12 §5.1).

**External: `ISSUED`, `ACTIVE`, `TRANSFERRED`, `RESERVED`, `RETIRED`, `SUSPENDED`, `CANCELLED`, `CORRECTED`, `DISPUTED`.** Each describes a certificate, or a decision on a request, in an external scheme, and is entered only on an accepted external confirmation.

1. No timer, operator action, QWATT dispute, lot correction or assumption will move a CTR into or between external states.
2. An external confirmation is a document or response that originates from the registry or the Issuer: an export, a statement, a notice. An account holder's own statement that something happened is not one.
3. QWATT cannot authenticate an uploaded document, so a CTR moved by upload says so wherever its state is shown (B.7).
4. QWATT's own doubts are holds, not states: `QWATT_DISPUTE_OPEN`, `LOT_SUPERSEDED`, `ELIGIBILITY_LAPSED`, `SYNC_UNKNOWN`, `SYNC_CONFLICT`. The table after this list states when each is set and what clears it. A conflict still open at the limit of doc 12 §4.3 opens a QWATT dispute and the hold `QWATT_DISPUTE_OPEN`, not the state `DISPUTED`. The registrant and the attribute owner are notified and decide what to tell the Issuer; any action by the scheme then arrives as a confirmation.
5. After `TRANSFERRED`, later status is shown as "not observed" unless the new holder supplies confirmations.
6. Confirmation kinds are those of doc 12 §5.1, plus four: withdrawal acknowledgement, reservation release, reinstatement and dispute notice.
7. `RESERVED` may never be reached: an account holder may be unable to see a reservation, because the registry's encumbrance function is reported as restricted to accredited I-TRACK Platform Operators, a role QWATT does not hold (snippet-level, TO VERIFY; doc 12 §5.1; TV08-07). The state is specified because the brief lists it; nothing in V1 depends on it.

Holds. A hold never changes the state. While any hold is set, a candidate cannot pass X-05, a certificate-backed allocation that names the CTR is suspended (doc 07 §8.4), the record is left out of every total (L-3), and the hold is shown next to the state.

|Hold|Set when|Cleared by|
|---|---|---|
|`QWATT_DISPUTE_OPEN`|A `disp_` record is open on the CTR, a lot under it, its device or the entitlement (doc 11 §9.2), or a conflict passed the limit of doc 12 §4.3|Closure of the dispute|
|`LOT_SUPERSEDED`|A lot under a CTR at `PENDING_EXTERNAL_ISSUANCE` or later is superseded (doc 06 §5.9)|Without a deficit: approval of the correcting lot, whose `carried` positions stand behind the whole claimed quantity; a new `ELIGIBLE` assessment for it; and the recorded notice to the registrant and the attribute owner. With a deficit (doc 06 §5.8): only a registry document (X-19, X-20) or the Issuer's written statement that the certificate stands, stored by hash|
|`ELIGIBILITY_LAPSED`|After handover, the assessment of a lot under the CTR ceases to be `ELIGIBLE`: expiry, a trigger of A.4, a condition of A.6|A new `ELIGIBLE` assessment covering the lots|
|`SYNC_UNKNOWN`|External sync status becomes `UNKNOWN` (doc 12 §5.5)|An accepted external confirmation|
|`SYNC_CONFLICT`|External sync status becomes `CONFLICT`: a contradicting document, a document out of order (R-1), a quantity above the request (R-2)|An accepted external confirmation that agrees with the mirror or that the transition rules can apply|

### B.6 Field definitions (proposed)

X marks a value copied from an external confirmation as printed and never edited; all other values are set by QWATT.

|Group|Fields|Definition and rule|
|---|---|---|
|1 Unique identifiers|`ctr_id`; `content_id`; `claim_key`; `positions[]`; `lot_ids[]`; `request_root`; `split_from`, `supersedes`|`ctr_` plus a ULID. `request_root`: the `ctr_id` of the original candidate, inherited by successors after a split or a correction (CL-3). `content_id`: `sha256:` of each record version under the tag `QWATT/ctr/v1`. `claim_key` as in doc 12 §5.3. `positions`: the measurement point and its half-open AGC ranges in Wh. External certificate identifiers (group 9) are never QWATT keys|
|2 Certificate denomination|`quantity_wh`; `denomination_wh`; `increment_wh`; `unit_count`; `external_quantity`|`quantity_wh`: the sum of the positions, an integer. `denomination_wh` and `increment_wh`: from the registry descriptor (doc 12 §3.4); 1,000,000 where the scheme's unit is 1 MWh. `unit_count = quantity_wh / denomination_wh`, exact; a whole number under the V1 whole-MWh rule. MWh is shown as a six-decimal string computed on integers. `external_quantity`: the registry's figure (X)|
|3 Generation period|`period_start`, `period_end`; `site_time_zone`, `tzdata_version`; `evidence_start`, `evidence_end`; `tail_in_wh`; `external_period`|The declared production period, UTC and half-open, with the local rendering used on the form. `evidence_start` and `evidence_end` bound the intervals in which the AGC crossed the first and last position. `tail_in_wh`: the quantity produced before `period_start`. `external_period` (X)|
|4 Production device|`site_id`; `measurement_point_id`; `device_ids[]`; `registry_binding_id`; `external_device_id`; `registration_valid_until`|The QWATT site, its measurement point and the devices with their serial numbers. The binding links them to the scheme's device identifier and its validity (X)|
|5 Technology|`technology`; `energy_source`; `capacity_w`; `commissioning_date`; `external_technology_code`|QWATT enumerations (V1: solar photovoltaic only); nameplate capacity in watts; the scheme's technology and fuel code (X), whose list was not read (TV08-10)|
|6 Geographic market|`country`; `grid_system`; `market_boundary`; `region`|ISO 3166-1 alpha-2 country code; the electrical system the site is connected to; the boundary used for matching (doc 07 §8.3). RENOVA reportedly covers the national system only [R2:S44]. Coordinates and address stay private (ADR-020)|
|7 Environmental attribute owner|`attribute_owner_org`; `entitlement_basis`; `eligibility_ids[]`; `plant_owner_org`; `registrant_org`|The party named by the current `ELIGIBLE` assessment. `entitlement_basis`: `OWNER_OPERATOR`, `CONTRACT_CLAUSE`, `JOINT_DECLARATION` or `ASSIGNMENT`. Plant owner and registrant are recorded apart. QWATT does not infer ownership from registry holding (group 9)|
|8 Issuer identity|`scheme`; `intended_issuer`; `issuer_as_confirmed`|The scheme, and the issuer the registrant will apply to. `issuer_as_confirmed`: the issuer named in the issuance confirmation (X), set at `ISSUED`. Never QWATT|
|9 Registry reference|`registry`; `descriptor_version`; `submission_ids[]`; `confirmation_ids[]`; `external_certificate_ids`; `holder_account`; `as_of`|The registry and its descriptor version (doc 12 §3.4); submissions and confirmations; the registry's certificate identifiers and the holder account (X); the date of the latest accepted confirmation|
|10 Beneficiary|`intended_beneficiary_org`; `beneficiary_as_printed`; `beneficiary_org`|An intention before redemption is internal and labelled so. A beneficiary exists only at `RETIRED`, copied from the redemption statement (X). `beneficiary_org` links it to a QWATT organisation once a second person confirms the match|
|11 Retirement purpose|`purpose_as_printed`; `purpose_class`; `reporting_period`; `redemption_statement_ref`|Purpose and reporting period (X). `purpose_class` is QWATT's reading: `VOLUNTARY_CLAIM`, `SUPPLIER_DISCLOSURE`, `COMPLIANCE`, `STORAGE_LOSSES`, `OTHER`, `NOT_STATED`. QWATT never alters a purpose|
|12 Supporting evidence|`package_id`, `package_sha256`; `pack_hash`; `statement_ids[]`; `declaration_ids[]`; `tier`; `authorization_level`|The evidence package (doc 09 §9.4), the issuance support pack, evidence statements and declarations. `tier` is the lowest tier among the lots|
|13 Verification status|`review_status`; `confirmation_channel`; `confirmation_check`; `external_sync_status`; `holds[]`|Review status of the underlying evidence, in the study's four values; channel of the latest confirmation (`manual_upload`, `file_import`, `registry_api`); its check (`REGISTRY_ROUTE_VERIFIED`, `SECOND_PERSON_CHECKED`, `UNVERIFIED`); external sync status (doc 12 §5.5); holds (B.5). None says an accredited body verified anything unless `review_status` does|

### B.7 Internal evidence statements and recognised certificates (proposed)

An **evidence statement** is a signed QWATT document about measured quantities, their validation and their evidence. A **recognised certificate** is an instrument issued by an Issuer in a registry under a scheme's rules; it exists only there. A CTR is QWATT's note of what that registry confirmed.

Naming rules:

- **N-1.** No internal record is ever labelled I-REC, I-REC(E), I-TRACK, Guarantee of Origin, GO, REC, EAC, RENOVA attribute, ERNC accreditation, art. 149 quáter certificate, certificate, *certificado*, credit, offset or bond, in any language, unless it mirrors an instrument issued under that system (N-4). It covers names, titles, file and column names, interface fields, addresses, image text and metadata.
- **N-2.** Internal names are fixed: evidence statement (*constancia*), issuance candidate, certificate tracking record. "QWATT certificate" is never used.
- **N-3.** QWATT records, approves, allocates and marks as claimed. Issue, transfer, redeem, retire and cancel describe acts of external parties in an external registry, and the sentence names that party.
- **N-4.** An external certificate is named only from a CTR that has passed X-07, in a fixed form: "I-REC(E) certificates [identifier as printed], issued by [issuer as printed]; state ACTIVE as of [date]; source: uploaded registry document, not authenticated by QWATT."
- **N-5.** Hourly evidence or matching is never called a granular certificate (doc 07 §9). EnergyTag's label is reported to need accreditation, and a granular certificate to be issued by the body that issues the underlying certificate or to rest on an underlying certificate already cancelled (snippet-level, TO VERIFY) [R4:S53] [R4:S58]. A QWATT hourly record is neither. No scheme logo or mark is displayed.

UI and export labelling rules:

- **L-1.** Every evidence statement, page and export of internal records must carry, in Spanish and English: "QWATT evidence statement. Not a certificate, a credit or an environmental attribute. Not issued under I-REC(E), RENOVA or any other scheme." This extends the disclaimer every statement carries today (`soroban:statements/statements.mjs:23-32`).
- **L-2.** A candidate must show "Issuance candidate. No certificate has been issued." in every view until X-07. A candidate cancelled under X-08 shows "Request not issued".
- **L-3.** Internal records and external mirrors never share a list, a counter or a total. A total of externally issued MWh counts only CTRs at `ISSUED`, `ACTIVE`, `RESERVED`, `TRANSFERRED` or `RETIRED`, with sync status `IN_SYNC` and no hold, and names the scheme. Records at `SUSPENDED`, `DISPUTED`, `CANCELLED` or `CORRECTED` are listed apart and never summed.
- **L-4.** Every external state must be shown with its as-of date, channel label and sync status. `UNKNOWN` is shown as "external status unknown since [time]" and nothing else (doc 12 §5.5).
- **L-5.** Machine-readable outputs must carry `record_class`: `QWATT_EVIDENCE_STATEMENT`, `ISSUANCE_CANDIDATE` or `EXTERNAL_CERTIFICATE_MIRROR`. Quantity columns are `quantity_wh` and `quantity_mwh`; fields copied from a registry are prefixed `external_`; no column or unit is named after a scheme's product or after an asset.
- **L-6.** An evidence statement about Wh in a CTR at `PENDING_EXTERNAL_ISSUANCE` or later must cite the CTR and name the scheme (doc 12 §7.3), so that no reader takes it for a second instrument.
- **L-7.** The existing test that bans listed words on deployed pages (`QWATT:ops/site.test.js:330`) will be extended with the terms of N-1 and applied to application strings and to export and statement templates, with an allow-list for negations and N-4 labels.

### B.8 The existing contract's vocabulary

**Research found.** Three reported rules bear on the vocabulary, all snippet-level and TO VERIFY. The Issuer for Chile is reported to require, with each request, a declaration signed by the requesting party that the electricity has not been and will not be submitted under another attribute tracking system [R8:S10]. The I-REC Code is reported to bar issuance where another certificate or similar instrument exists for the same attributes of the same unit of electricity [R8:S07]. I-TRACK platform reports are reported to carry template wording that forbids a further tradable instrument by default unless agreed with the Foundation [R2:S80] [R3:S11]; the fact-checks did not reproduce that wording, and one accredited platform is reported to mirror certificates on a blockchain, so it is used here as a conservative design constraint (inference), not as a stated rule. None of these texts was read (TV08-04).

**Implemented today.**

|Existing term|Where|Why it conflicts with B.7|
|---|---|---|
|Contract name `qwatt-issuance`, type `QwattIssuance`|`soroban:contracts/qwatt-issuance/Cargo.toml:2`; `soroban:contracts/qwatt-issuance/src/lib.rs:158`|"Issuance" is the registry's act. QWATT issues nothing|
|Function `retire`, event `Retired`, counter `retirements`|`soroban:contracts/qwatt-issuance/src/lib.rs:388`; `soroban:contracts/qwatt-issuance/src/lib.rs:146`; `soroban:contracts/qwatt-issuance/src/lib.rs:103`|"Retire" is the registry act of using a certificate for a beneficiary|
|`mint` and `burn` of an asset inside `retire`|`soroban:contracts/qwatt-issuance/src/lib.rs:448-449`|An amount of a named asset is created on a public ledger for each claimed range, 10 stroops per Wh, if only within one call (`soroban:README.md:64`)|
|"1 QWATT = 1 MWh"; asset codes QWATT and QWA0SIM|`soroban:README.md:64`; `soroban:docs/TOKEN-POLICY.md:28`; `soroban:docs/APPROVALS.md:78-79`|The denomination of recognised certificates: RENOVA reportedly creates one attribute per MWh [R2:S2], and I-REC(E) quantities are stated in MWh [R3:S19]|
|Statement field `issued`; statement type `allocation`|`soroban:statements/statements.mjs:131`; `soroban:statements/statements.mjs:20`|An "issued" date on a statement denominated in energy; "allocation" is doc 07's ledger term|
|A QWATT asset listed on the public site|`QWATT:.well-known/stellar.toml:30-33`|A named asset on a public ledger|

The repository's disclaimers are explicit (`soroban:README.md:9-10`; `soroban:docs/TOKEN-POLICY.md:31`), and its out-of-scope list excludes certificates (`soroban:docs/ARCHITECTURE.md:100-101`). The conflict is one of vocabulary and resemblance: a unit of 1 MWh that is "issued" and "retired" on a public ledger reads like a certificate, and a registrant who records the same MWh there must still be able to sign the scheme's declaration truthfully.

**Proposed.**

1. Off the critical path (ADR-011). No function of Parts A to C calls the contract; database constraints replace its rule in V1 (C.3).
2. No live use while TV08-04 is open: no site of live class is registered, and no `retire` call is made for a period that is in an issuance candidate or handed to a scheme (doc 12 §7.3).
3. In prose, UI and exports the existing terms are replaced as follows; `retire`, `accrue`, `mint` and `burn` appear only as code identifiers.

    |Existing term|Term in V1 documents, UI and exports|
    |---|---|
    |`qwatt-issuance`, "issuance contract"|Testnet claim-once range register|
    |`retire`, "retirement"|Marking a range as claimed|
    |Event `Retired`; counter `retirements`|Range-claimed event; count of claimed ranges|
    |"QWATT unit", "1 QWATT = 1 MWh"|Not used. Quantities are Wh, with MWh as a display unit|
    |Statement field `issued`|`recorded_on` (item 6)|
    |Statement type `allocation`|`unit_split` (doc 09 §5.1); "allocation" is kept for doc 07's ledger|

4. Contract records never appear in a CTR view, a certificate mirror or a registrant's export. Elsewhere they carry: "testnet mechanism; not a certificate; conveys no environmental attribute".
5. Renaming needs a new deployment: the contract has no upgrade function (`soroban:docs/THREAT-MODEL.md:47`) and a new deployment starts empty (`soroban:docs/TOKEN-POLICY.md:101-102`). Doc 09 §4.2 decides: the contract stays in Version 1 as a frozen testnet experiment under the labels above, is neither redesigned nor renamed, and is decommissioned at its end condition. A redesign, which is not part of Version 1, should rename it (for example `range-register`, `mark_claimed`, `RangeClaimed`) and drop the asset and its unit. When it is decommissioned, V1 loses nothing it uses.
6. The V1 evidence statement schema uses `recorded_on` in place of `issued`, renames the statement type `allocation` to `unit_split`, and keeps "allocation" for doc 07's ledger (doc 09 §5.1).
7. Legacy assets leave public surfaces (ADR-024).

## Part C · Layer 8: double counting

Double counting can arise at every step from a reading to a public claim, and in systems QWATT does not run. Controls inside QWATT are structural; controls across registries are partial by nature (C.4).

### C.1 Implemented today: the scope of the claim-once rule

The contract's stated aim is that each measured watt-hour be claimed "once, and only once" (`soroban:docs/ARCHITECTURE.md:5`). The rule that delivers it holds for **one site identifier inside one contract instance**.

- Per site: a range must start exactly where the last one ended and end at or below the accrued total (`soroban:contracts/qwatt-issuance/src/lib.rs:404-412`); the policy states the limit as "within a deployment" (`soroban:docs/TOKEN-POLICY.md:48`).
- Per instance: a statement hash is a storage key of the instance (`soroban:contracts/qwatt-issuance/src/lib.rs:413-416`), used once "per deployment" (`soroban:docs/TOKEN-POLICY.md:50`). "A new deployment after a reset starts empty" (`soroban:docs/TOKEN-POLICY.md:101-102`).

|Outside the scope|Evidence|
|---|---|
|The same installation under two site identifiers|`register_site` refuses only an identifier that already exists (`soroban:contracts/qwatt-issuance/src/lib.rs:270-272`)|
|One batch accrued to two sites|A known gap in the policy (`soroban:docs/TOKEN-POLICY.md:76-79`)|
|An edited statement|It is a new hash; only the range rule stops reuse (`soroban:docs/THREAT-MODEL.md:40`)|
|A second contract instance, or any other registry|Nothing in the contract reads state outside its own instance|
|Durability over time|Persistent entries are archived when their time-to-live lapses; the threat model states they are restored, not recreated, and that this was not tested on a network over time (`soroban:docs/THREAT-MODEL.md:48`)|

The rule shows that a write-time range check works on simulated input on testnet. It says nothing about RENOVA, I-REC(E) or any other registry.

### C.2 Mechanisms

|ID|Problem|How it arises|
|---|---|---|
|DC-01|Duplicate raw measurements|A reading delivered twice or by two feeds; two devices measuring the same energy|
|DC-02|Duplicate energy intervals|An interval computed twice from the same readings; a late re-read adding energy already counted|
|DC-03|Overlapping generation periods|Lots or requests over overlapping time: monthly and quarterly requests, a local-time or daylight-saving shift, a re-cut after a correction|
|DC-04|Duplicate energy lot creation|The same energy in two lots: positions reused, two points of one site (`GEN_AC` and `POC_EXPORT`), one installation registered as two sites, a correcting lot without supersession|
|DC-05|Duplicate certificate issuance|Two issue requests for the same energy to one Issuer: through QWATT twice, or also directly by the registrant|
|DC-06|Cross-registry issuance|The same MWh issued in I-REC(E), traced in RENOVA, used for the ERNC quota directly or through an art. 149 quáter certificate, or sold into a carbon project|
|DC-07|Duplicate retirement|One redemption statement presented to two buyers or bound to two records; one certificate block allocated to two consumers|
|DC-08|Multiple environmental claims|The same MWh behind a certificate and also an avoided-emission figure, an offset or a supplier's green product|
|DC-09|Conflicting contractual ownership|Plant owner and host, or seller and buyer, each believe the attributes are theirs: a silent contract or two conflicting contracts|
|DC-10|Renewable electricity claimed by both seller and buyer|The generator transfers the attributes and still calls its supply renewable; or the buyer claims on the supply contract alone while the seller keeps the certificates|
|DC-11|Battery charging and discharge duplication|Generation counted at the generation meter and again at discharge or export; grid-charged energy discharged and counted as renewable; in hourly matching, the same energy allocated at its generation hour and again at its discharge hour|

### C.3 Controls at four levels, and residual risk

All database controls are proposed. Of the cryptographic controls, interval and batch hashing, hash-chained batches and testnet anchoring exist today, on simulated input (doc 02 §2, §4); device signatures, the per-site evidence log and checkpoints are proposed (doc 09 §5.6). The contract's rule of C.1 is the only uniqueness control that exists.

|ID|Database|Cryptographic evidence|Registry interoperability|Legal and contractual governance|Residual risk|
|---|---|---|---|---|---|
|DC-01|Idempotency key per reading; duplicates and replays flagged (DQ-002, DQ-019); energy from differences of the cumulative register (ADR-006), so a repeated reading adds zero; one authoritative source per quantity (doc 06 §3.1)|Raw payload stored by content identifier before processing; device signature and sequence|None: registries do not see readings|Data-provider terms name the authoritative source|Low within QWATT. Two devices on the same energy: DC-04|
|DC-02|One non-superseded interval per measurement point and slot; the AGC advances only at lot approval, in one transaction (doc 06 §5.6); re-reads are corrections (DQ-023)|Interval and batch content identifiers; the log keeps every version|None|Published method and rule versions (doc 11 §9.1)|Low within QWATT|
|DC-03|No slot in two non-superseded lots of one measurement point; periods in UTC, half-open; CL-2 and CL-3 as one exclusion constraint on measurement point and declared period|The lot hash covers positions and time bounds|I-REC(E) reportedly refuses overlapping production periods for one device [R3:S19] [R3:S21]|The registrant's declaration with each request, reported as form SF-04A [R8:S14]|Low within QWATT. Local-time conversion on registry forms is manual (doc 12 §6.4)|
|DC-04|Unique key on measurement point, `start_wh`, `end_wh`; lots start at the AGC head (ADR-007); supersession in one transaction (ADR-008); one generation basis per site (E-12); a device channel bound to one measurement point at a time (doc 06 §3.2) and a device serial number to one site|Hash-chained log and anchored checkpoints make a later insertion evident (doc 09 §5.6)|The scheme's device registration lists meter identifiers [R3:S20] [R8:S12]|The site owner declares the installation is registered once; third-party commissioning (doc 11 §9.3, OC-02)|Medium. One plant under two identities with separate meters is found only by inspection|
|DC-05|CL-1 as a range exclusion constraint: a position lies in at most one live CTR. The claim key labels the set of positions and admits one open submission; by itself it catches only an identical resubmission (doc 12 §5.3)|Pack hash and signed handover record|Issuer review and the registry's period rule; reconciliation shows a request QWATT never handed over (doc 12 §4.5)|Service agreement: requests for registered devices go through the recorded workflow or are notified|Low through QWATT. A direct request by the registrant is seen only at the next reconciliation|
|DC-06|`period_claim_status`: a set of values per generation-basis point and UTC range (doc 12 §7.2). Any value but `NONE_DECLARED` blocks every other scheme (IC-02); two scheme values on one range record a detected double claim; `UNKNOWN` fails closed (C.7). The target scheme's value is written inside the handover transaction (X-05), so two handovers of one period to two schemes cannot both commit|Signed, dated declarations: evidence of what was declared and when, not of its truth|Exports from every account the owner discloses; public data where it exists. No registry-to-registry link was found for Chile [R8:S10]|The scheme's declaration and penalties, as reported [R8:S10]; warranty, duty to notify and audit right in QWATT's service agreement (TV08-17)|High, and not removable by QWATT (C.4)|
|DC-07|Statement reference and certificate identifiers unique across CTRs; `RETIRED` is final as to use (R-3); a statement for part of a CTR needs a split first; allocation exclusion and one beneficiary per CTR (doc 07 §8.5, AL-1, AL-5)|Statement stored by hash; a repeated hash changes nothing (doc 12 §4.2, C-3)|Redemption statements are generated by the registry and reported verifiable by code and key [R8:S15]|The buyer declares single use per reporting period|Low for the certificate. A forged upload stays labelled unverified; one statement used in two programmes is outside QWATT's view|
|DC-08|Claim-status values for carbon projects and contractual claims; CL-1; avoided-emission outputs are labelled estimates, not units (doc 07 §10.1)|Statements state their scope and what they are not|The Issuer for Chile reportedly requires that a certificate carry any emission reductions or offsets available to the registrant [R2:S62]|The attribute owner's declaration on carbon projects; the Scope 2 quality criterion that the instrument be the only one carrying the claim for that quantity (from memory, TO VERIFY) [R4:M1] [R4:S01]|Medium. Claims in reports QWATT never sees|
|DC-09|One attribute owner per lot in a current `ELIGIBLE` assessment; a second assertion for the same scope gives `UNDETERMINED` (IC-10)|Each party's signed declaration; contract hashes|The scheme reportedly asks for the owner's declaration where the registrant is not the owner [R8:S12]|The contract; a joint declaration where it is silent; the forum the contract names. QWATT does not adjudicate (doc 11 §9.2)|Medium. Undisclosed contracts|
|DC-10|A statement naming a consumer needs a basis: certificate backing with that beneficiary, or a signed assignment (doc 07 §8.4); statements for the seller then show "attributes transferred"|The statement records the attribute status at signing|The redemption statement names one beneficiary|A contract clause on who may claim. The Scope 2 Guidance is recalled as requiring that instruments conveying the claim go to the reporting entity only (from memory, TO VERIFY) [R4:M1]. United States marketing guidance, not applicable in Chile, is reported to treat a generator that sells all its certificates as unable to claim renewable use (snippet-level, TO VERIFY) [R3:S67]. Chilean rules: TV08-13|Medium. Marketing outside QWATT|
|DC-11|Lots only on a generation basis upstream of storage; battery points never form eligible lots (IC-06, IC-14); storage flagged by charge source (DQ-024, DQ-025); hourly slices follow the generation hour of the AGC, and a site with storage has no on-site self-consumption figure in V1 (doc 07 §3.0, CB-3)|Single-line diagram signed at commissioning; topology changes logged|I-REC(E) reportedly neither registers storage as a production facility nor issues for discharge [R3:S17] [R3:S18]|The site owner's storage declaration and duty to notify changes|Medium. Undeclared storage or a hybrid inverter behind the meter needs inspection (OC-02)|

These controls prevent double counting within QWATT only.

Where the database controls must sit. The uniqueness rules above are constraints of the database, not checks in application code: a check made by two transactions on two tables leaves a race between a matching run and the creation of a candidate (doc 07 §8.4). Two relations carry them. The sketch is specification for doc 05a §4.5, which owns the schema.

```sql
-- Specification sketch, not production code. Needs the btree_gist extension.
-- One relation for every claim on AGC positions (CL-1; doc 07 AL-5, AL-7).
CREATE TABLE position_claim (
  mp_id      text      NOT NULL,
  wh_range   int8range NOT NULL            -- [start_wh, end_wh) on the AGC
             CHECK (NOT isempty(wh_range) AND NOT lower_inf(wh_range) AND NOT upper_inf(wh_range)),
  claim_kind text      NOT NULL
             CHECK (claim_kind IN ('CTR','ATTRIBUTE_ASSIGNED','CARRIED','RESERVED','VOID')),
  owner_id   text      NOT NULL,           -- ctr_, alloc_ or corr_ identifier
  released   boolean   NOT NULL DEFAULT false,
  EXCLUDE USING gist (mp_id WITH =, wh_range WITH &&) WHERE (NOT released)
);
-- One declared period per measurement point across live CTRs (CL-2, CL-3).
CREATE TABLE ctr_period (
  ctr_id       text      PRIMARY KEY,
  mp_id        text      NOT NULL,
  request_root text      NOT NULL,         -- shared by split and correction successors
  period       tstzrange NOT NULL,         -- declared production period, UTC, half-open
  live         boolean   NOT NULL DEFAULT true,
  EXCLUDE USING gist (mp_id WITH =, period WITH &&, request_root WITH <>) WHERE (live)
);
```

A candidate, its position claims and its evidence-log event will be written in one serializable transaction; a constraint violation rolls the whole write back. The offline verifier (doc 09 §9.2) will re-check both exclusions from a package, so the claim does not rest on trust in the database operator. The constraints say nothing about any other registry.

### C.4 Is absolute cross-registry prevention possible without registry cooperation?

**What prevention would require.** When registry B is about to issue, something must (a) know that registry A has issued, or is about to issue, for the same physical energy, and (b) stop B. That needs read access to A's records, keyed to an identity of plant and period that both registries share, and an Issuer at B who consults that record and refuses.

**What QWATT can observe.** Its own records; declarations and documents that parties choose to file; exports from registry accounts that a holder discloses; and public registry data, where any is published. None was confirmed for Chile at device and period level, for I-REC(E), RENOVA or the ERNC registry (doc 12 §7.4).

**What QWATT cannot observe.**

- An account the owner does not disclose, or a registration of the same plant by another party or under another name or meter.
- A request lodged after its last check: every check is true only at its as-of time.
- Contractual claims, carbon projects and the use of an art. 149 quáter certificate, which need not appear in any registry QWATT can read.
- Schemes it does not know of. The set is open: anyone can start one.

**What QWATT cannot do.** It has no authority over any Issuer and no means of stopping an issuance. Even a complete view would give detection after the fact, not prevention.

**Conclusion.** Absolute cross-registry duplicate prevention is not technically possible for QWATT, or for any single party outside the registries, without the registries' cooperation. A negative ("issued nowhere else") cannot be established from documents a party chooses to show. With cooperation, prevention is possible only between the cooperating registries (a shared device identity, a mutual check before issuance, or issuance only against the other's cancelled certificate), never against a scheme outside the agreement. QWATT must make no claim of preventing double counting across registries.

**Partial detection that is possible.** The Issuer's own review is a further check, outside QWATT's control and view.

|Method|Can show|Cannot show|
|---|---|---|
|Per-period signed declaration|That a named person asserted no other use, and when|That the assertion is true|
|Account exports and periodic reconciliation (doc 12 §4.5)|Issuance, transfer and redemption in the disclosed account, including requests QWATT never handed over|Anything in an undisclosed account or another registrant's account|
|Device matching across disclosed registrations|The same serial number, meter identifier or location in two schemes|A plant registered with different identifiers|
|Quantity plausibility|Issued or traced volume above approved generation for the period|Double use inside the measured volume|
|Public registry data, if any|What the registry publishes, as of the check|Absence. A check that finds nothing never changes `UNKNOWN` (doc 12 §7.4)|

### C.5 How recognised schemes handle it today (research found)

No scheme reviewed prevents it technically across independent registries. They combine five instruments.

|Instrument|Examples found|Evidence level|
|---|---|---|
|Declarations and attestations|I-REC(E) in Chile: a declaration with each issuance request that the electricity has not been and will not be submitted under another attribute tracking system, with penalties in the Issuer's adherence agreement [R8:S10]. M-RETS: the user "must attest that this Unit is not registered in any other Registry" [R8:F1]|Snippet, wording not read (TV08-04); fetched|
|Issuer checks and exclusivity rules|I-REC(E): no issuance where another certificate or similar instrument exists for the same attributes of the same unit [R8:S07]; one facility with one issuer at a time, reported from Code v1.11 [R2:S52]; periods of one device may not overlap [R3:S19] [R3:S21]. Chile: the choice between I-REC(E) and RENOVA [R2:S44]. Green-e's standard for Chile is reported to require that generation not be counted toward the ERNC requirement [R3:S65]|Snippet|
|Registry-to-registry arrangements|M-RETS exports certificates only to a compatible tracking system, and "the cooperative agreements between the tracking systems handle how to prevent double counting" [R8:F1]. In Europe transfers pass through the AIB hub and a certificate is cancelled only once [R8:S55]; guarantees of origin from third countries are not recognised without an agreement [R3:S31]|Fetched; snippet|
|An hourly layer on an existing certificate|A granular certificate is reported to be issued by the body that issues the underlying certificate, or to rest on an underlying certificate already cancelled, so that the two do not both carry the claim [R4:S53] [R4:S58]|Snippet|
|Residual mix|Certified volumes are removed from the default mix that other consumers use. AIB reportedly warns that tracking systems without statistics cannot be reflected in the residual mix and are likely to lead to double counting [R8:S56]. In Chile the residual factor of Resolución Exenta 61 of 2026 reportedly excludes generation traced in RENOVA; nothing was found on generation certified under I-REC(E) [R8:S37] [R2:S17]|Snippet (TV08-15)|

One institutional fact bears on Chile. On the mirrored statute text the Coordinador keeps the public registry of the ERNC quota, and it also operates RENOVA (mirror-level and snippet-level, TO VERIFY) [R1:F6] [R2:S1]. Both records then sit with one body; whether it checks one against the other was not found (TV08-08).

Residual-mix accounting corrects totals; it neither identifies nor stops a duplicate MWh. After the fact, in 2023 AIB is reported, by an interested party, to have suspended exports of Icelandic guarantees of origin over suspected double claiming [R8:S58] [R8:S58b]. A law-review article reportedly observes that registries without agreements do not communicate, and that little evidence exists of one certificate sold on two registries [R8:S79]; that may reflect weak detection as much as rarity (inference).

### C.6 A public ledger cannot by itself solve cross-registry double counting

1. **A ledger enforces uniqueness only over the keys written to it.** It is silent about what another registry records. RENOVA is itself described as blockchain-based [R2:S1] [R2:S2], and the reported control against I-REC(E) duplication is still a signed declaration (C.5).
2. **Uniqueness is relative to an identifier.** The link between an identifier and a physical plant and period is made off the ledger. The existing contract shows it: one installation can be registered under two site identifiers, and one batch accrued to two sites (C.1).
3. **A ledger cannot compel a registry to read it or write to it.** Recognition comes from scheme rules. No registry reviewed treats a third party's ledger as the source of an attribute (inference from [R8:S07] [R8:F1] [R8:S55]).
4. **Ledgers and contract instances can be multiplied.** A second deployment starts every range at zero (C.1).
5. **A ledger entry can itself look like another instrument** (B.8).

What a public ledger can add is a public, tamper-evident commitment to what QWATT recorded, with the ledger's own time: evidence for detection after the fact. It shows that a record has not changed since it was anchored. It does not show that the meter was right, that the owner is entitled, or that no other registry holds the same energy. It could serve as a common index only if the registries agreed to use it, which is cooperation again.

### C.7 Fail-closed conditions when external issuance status cannot be established (proposed, ADR-017)

**When.** Status cannot be established if any of these holds for a measurement point and production window:

- no current per-period declaration exists (absent, expired, revoked or refused), or the owner declines to disclose an account;
- an account is declared, but no readable export covering the window arrived within the time limit (doc 12 §4.3), or the registry could not be read;
- documents contradict each other or the declaration;
- the device is declared in a scheme for which QWATT has no confirmed descriptor.

**What the system will do.**

1. Set the device or period claim status to `UNKNOWN`, with reason code, time and affected window, and log the event.
2. Derive `certificate_eligibility = UNDETERMINED` for every lot of the measurement point in the window, for every scheme (IC-01). A window only partly covered by a current basis counts as not covered (doc 12 §7.2). Where the cause is a missing, expired, revoked or contradicted declaration, `attribute_eligibility` is `UNDETERMINED` too (E-07), and doc 07 §8.4 suspends allocations on those lots. Where the only cause is a registry that could not be read, `attribute_eligibility` stands.
3. Create no candidate, return candidates in `PENDING_VALIDATION` or `ELIGIBLE` to `DRAFT` (X-04, X-06) and make no handover.
4. Leave a CTR at `PENDING_EXTERNAL_ISSUANCE` or later in its state, set the hold `SYNC_UNKNOWN` and notify the registrant and the attribute owner: that request or certificate is outside QWATT's control.
5. Produce no allocation with confirmed certificate backing and no matching result that relies on an external certificate (doc 07).
6. Leave measurement evidence untouched: lots stay `APPROVED`, and evidence statements about quantity remain available with the status line below.

**What the user will see.**

- Site owner and attribute owner: a notice on the site and on each affected period, in Spanish and English: "External issuance status unknown since [time]. This energy is not eligible for certification.", with the reason, the document needed and who must supply it.
- Operator and technical verifier: the same, with the affected lots and candidates and the age of the last accepted confirmation.
- Buyer and public observer: any statement or package about the window carries "External issuance status: unknown. Not eligible for certification." No scheme name and no external state are shown.
- Exports: `claim_status = UNKNOWN` with its as-of time, and an empty external block.

**How the state will be cleared.** All three are needed:

1. a new declaration covering the whole window, signed by the attribute owner;
2. where a registration or account exists, an accepted external confirmation or registry export covering the window, checked by a second person;
3. a new assessment record co-signed by the technical verifier.

Where documents contradicted each other, a new declaration alone does not clear the state: a later registry document must resolve the contradiction. Clearing restores nothing by itself: a candidate that was returned to `DRAFT` must pass X-02 and X-03 again.

It will never be cleared by a timer, an operator override, the absence of findings, or a public check that found nothing. If the scheme's deadline passes first, the energy stays uncertified under that scheme (IC-16).

## Part D · Status and open points

### D.1 Status table

Phases are proposals; doc 16 prevails.

|Ref|Capability|Status class|Phase|
|---|---|---|---|
|EA-01|Non-certificate disclaimer in every statement of the testnet tools (test input: simulated data). The deployed pages carry footer disclaimers; their body text is not always consistent with them (doc 02 §9). The site was reviewed from its source at the basis commit; whether production serves that commit is TO VERIFY|`Implemented and tested` for the statement disclaimer (`soroban:statements/statements.test.mjs:74`)|Existing|
|EA-02|Claim-once range rule of the testnet contract; scope one site, one contract instance. Test input: simulated data on testnet|`Implemented and tested`; not audited by an outside party (`soroban:README.md:7`)|Existing|
|EA-03|Ownership records, declarations, eligibility assessment and its computed result|`Proposed`|1; first use on a site in 3|
|EA-04|Fail-closed derivation from claim status (C.7)|`Proposed`|1|
|EA-05|Internal double-counting controls: constraints of C.3, CL-1 to CL-4|`Proposed`|1|
|EA-06|Naming and labelling rules; extended word test|`Partially implemented`: a word test exists for deployed pages (`QWATT:ops/site.test.js:330`)|1|
|EA-07|CTR store, internal states, holds, rules R-1 to R-5 and the two exclusion constraints of C.3|`Proposed`|6; paper walk-through in 3|
|EA-08|External CTR states driven by external confirmations|`Requires external integration`|6|
|EA-09|An external certificate for energy evidenced by QWATT|`Requires regulatory or registry authorization`: the registrant's device registration and the Issuer's decision|6|
|EA-10|Cross-registry detection: reconciliation, device matching, public checks|`To verify` (TV08-07, TV08-08)|6|
|EA-11|Absolute cross-registry prevention|Not achievable by QWATT (C.4); `Requires regulatory or registry authorization` between the registries themselves|None|
|EA-12|Declaration wording, service-agreement clauses, treatment of leases and ESCO contracts|`To verify` (counsel)|0 and 3|
|EA-13|Review of assessments or CTRs by an accredited body|`Requires independent accreditation` of that body; none engaged|5 and 7|
|EA-14|Contract vocabulary: labels now; renaming only by a new deployment (B.8)|`Proposed`|1; decision in doc 09 §4.2|

### D.2 TO VERIFY

|ID|Question|Who can answer|
|---|---|---|
|TV08-01|Chilean law on voluntary environmental attributes: any statute, regulation or case law; the default where a contract is silent; leases, ESCO contracts and net billing|Chilean energy counsel|
|TV08-02|Official text of LGSE arts. 149 bis, 149 quáter, 150 bis and 150 ter, and current net-billing limits. Are art. 149 quáter certificates issued and transferred in practice, and where recorded?|BCN; distributors; SEC; CEN|
|TV08-03|Does use for the ERNC quota, or transfer of an art. 149 quáter certificate, bar a voluntary certificate for the same MWh, and the reverse?|CEN; SCX; I-TRACK; counsel|
|TV08-04|Exact wording and granularity of the RENOVA-or-I-REC(E) choice, the per-request declaration and the Code rule on other instruments. Does a QWATT evidence statement, checkpoint anchor or testnet contract record fall under them? (TV12-09, TV12-10)|SCX; I-TRACK; counsel|
|TV08-05|Minimum metering evidence the Issuer accepts for behind-the-meter, net-billing and PMGD devices: meter class, calibration. Who may act as Production Auditor in Chile, whether the rule on independent gathering of evidence stands in Code v1.13, and when the auditor acts (TV12-02)|SCX; I-TRACK|
|TV08-06|Are quantities below 1 MWh issued, and in what increment? May a request include a tail produced in an earlier month? May a second request be made for a period that already has a certificate? If fractions are issued, should the whole-MWh rule become a whole multiple of the increment? (TV12-04)|Registry operator; SCX; founders at the doc 15 revision|
|TV08-07|Statuses an account holder can see and export (reserved, suspended, withdrawn, corrected, expired); correction and withdrawal provisions after issuance; any public device or issuance list (TV12-06, TV12-07)|Registry operator; SCX|
|TV08-08|RENOVA: eligibility of PMGD, net-billing and behind-the-meter generation; the ownership rule in its terms; exports per plant and period; data exchange with the I-REC(E) Issuer; whether CEN checks RENOVA against the ERNC quota registry it keeps (TV12-11)|CEN|
|TV08-09|Documents that show lawful connection and commissioning under each regime (TE4, distributor connection, PMGD interconnection), and ownership or control of a site|SEC; distributors; CEN; counsel|
|TV08-10|I-REC(E) device registration: validity, form fields on public funding and on other schemes (the latter from memory [R8:M1]), technology codes (TV12-03, TV12-13)|Registry forms; SCX|
|TV08-11|Storage: Code text in force (reported only for v1.11); hybrid inverters with DC-coupled storage; the scheme's position on DC-side measurement (`GEN_DC`); storage injections under net billing|I-TRACK; SCX; SEC|
|TV08-12|Chilean subsidies or incentives whose terms assign or restrict environmental attributes|Ministerio de Energía; the funding body; counsel|
|TV08-13|Chilean rules on "renewable" claims by sellers and buyers|Counsel|
|TV08-14|Lawful basis and retention for contracts, identity documents and declarations kept as eligibility evidence; entry into force of Ley 21.719, reported as postponed to 2027 [R1:S36] (TV12-18)|Counsel|
|TV08-15|Does the residual factor of Resolución Exenta 61 of 2026 deduct generation certified under I-REC(E)? (TV12-16)|Ministerio de Energía|
|TV08-16|Wording of the two Scope 2 quality criteria cited from memory in C.3 (DC-08, DC-10)|The published Scope 2 Guidance|
|TV08-17|Validity periods proposed in A.4; the 30-day limit of X-21; text of declarations and of the service agreement (warranty, notice, audit right)|Founders; counsel|
|TV08-18|Does the Issuer for Chile support Production Groups, within what limits, and how is one issuance for a group identified? Should the whole-MWh cut apply to the sum of a group submission? (TV12-13)|SCX; I-TRACK; founders at the doc 15 revision|
|TV08-19|Identifiers and objects outside the study's shared lists: `elig_`, the holds, `tail_in_wh`, `request_root`, the closure reasons, four confirmation kinds, the relations `position_claim` and `ctr_period`; those adopted from doc 12 (`rbind_`, `rsub_`, `xconf_`, `decl_`, external sync status, the two claim-status fields). Settled in Version 1: doc 05a §4.1, §4.5 and §4.6 carry all of them. Remaining: one glossary term for each of the three uses of "claimed" (TV12-20)|The glossary of doc 15|
|TV08-20|The pilot as planned reaches T1, so no pilot energy would be certificate-eligible (A.6). Settled in the plan: doc 13 §1.3 and §5.1 say so and name what a T3 site would need. Remaining: the founders' choice of site type (study FD-03)|Founders|
|TV08-21|Does the testnet contract stay, in redesigned and renamed form, or is it decommissioned (B.8)? Doc 09 §4.2 recommends keeping it as a frozen testnet experiment, neither redesigned nor renamed, and decommissioning it at its end condition; the founders decide. Throughout: no live-class site and no `retire` call for a period handed to a scheme|Founders|
|TV08-22|Doc 02 classes Layers 7 and 8 at layer level; D.1 classes fourteen capabilities. One register must reconcile the two granularities|Doc 16|
|TV08-23|Does the rule that states from `ISSUED` onward need an external document stand for `CANCELLED` before issuance and for `DISPUTED`, as B.4 and B.5 apply it? Does a `GEN_DC` basis stay certificate-ineligible until the scheme's position is known (IC-14)?|Docs 14 and 15|
