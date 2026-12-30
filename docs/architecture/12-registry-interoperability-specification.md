# 12 · Registry Interoperability Specification

| | |
|---|---|
| Document type | Proposed design, Version 1 |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Reviewed in doc 14 and revised in doc 15. Where they differ, doc 15 prevails. |
| Version 2 disposition | Deferred behind EG-8. Sections 1 and 2 remain a research record at snippet level. Section 6 is a template, not a mapping. Mirrors and verdict words are withdrawn. See doc 15. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

## 0. Scope and reading rules

This document specifies Layer 13 of the founders' brief (§7): how QWATT will exchange information with existing certificate registries. It owns the adapter design and the manual workflows. Doc 08 owns the certificate tracking record (CTR) state machine, eligibility and double-counting controls; doc 09 the evidence package; doc 05a the schema; doc 11 permissions. Sketches here are input to those documents, which prevail.

Statements are of three kinds. **Implemented today**: repository facts, cited `QWATT:path:line` or `soroban:path:line`. **Research found**: external facts with a register citation and an evidence level: **F** fetched and read (a public repository copy or third-party mirror), **S** search-result snippet (snippet-level, TO VERIFY), **M** from memory (from memory, TO VERIFY). **Proposed**: design, none of which exists in code. Proposed rules are written with "will" or "must"; a table cell under a heading marked (proposed) describes behaviour to be built, not behaviour that exists.

The primary sites of I-TRACK, Xpansiv, SCX, the Coordinador, AIB, EnergyTag and PJM EIS could not be opened. Unless marked F, every external fact below is snippet-level and TO VERIFY at its primary source. External text is quoted only where it was fetched. Open points are labelled `TV12-nn` (§9.3); doc 17 assigns the register identifiers. Where another document is cited by topic only: the physical schema of the records defined here is doc 05a §4.5 and §4.6, the evidence log and the evidence package are doc 09 §5.6 and §9.4, and the pilot walk-through of the manual workflow is doc 13 §1.3. Docs 14 to 19 are cited by number only.

## 1. Position

### 1.1 Implemented today

- Neither repository names an external certificate registry or holds registry integration code: a case-sensitive search of the tracked files of both repositories at the basis commits for I-REC, I-TRACK, Evident, Xpansiv, RENOVA, HuellaChile, EnergyTag, M-RETS and Coordinador returned no match (run again for this review; consistent with [R8:F5]). The word "registry" is used there only for internal things: package registries, the reason-code list (`QWATT:protocol/reasons.json:2`), a widget map in page code, a "panel registry" in an earlier design note (`QWATT:docs/VERIFICATION-MODEL.md:124`), a page section marked planned (`QWATT:grid.html:263`) and a prototype that is not in the repository (`soroban:docs/PHASE-1-AUDIT.md:16`).
- No field could carry a registry link: a meter has `id`, `class`, `mwh` (milliwatt-hours), `mw_mean` and `samples` (`QWATT:protocol/interval.schema.json:44-51`); a statement has eight fixed fields and an optional note (`QWATT:protocol/statements.js:105-107`).
- The contract's units are "not a certificate, a REC or a carbon credit" (`soroban:README.md:9-10`). Its range rule, not the statement hash, is what stops reuse (`soroban:docs/THREAT-MODEL.md:39-40`), and only "within a deployment" (`soroban:docs/TOKEN-POLICY.md:48`).
- "Reconciliation" today compares the contract with the anchors (RECONCILED, PENDING, BROKEN; `QWATT:docs/RECONCILE-V3.md:39`) and is tested offline on synthetic archives (`QWATT:ops/reconcile-v3.test.js:2`). The watchdog reports an unreadable source as `SOURCE_DOWN`, never as BROKEN (`QWATT:ops/watch.js:272-273`). Both conventions are reused below.

### 1.2 Position (proposed)

1. QWATT is not a registry and issues nothing (ADR-001, ADR-016). It will hold no certificate, run no certificate account for others and execute no transfer or redemption.
2. Interoperability means two things only: preparing evidence that a registrant, issuer or auditor can use without re-keying, and mirroring in CTRs the states an external scheme has confirmed.
3. No API is assumed (ADR-018). The `manual` adapter will be the default for every registry: the registry account holder will perform the registry step and upload the registry's confirmation, which QWATT will hash, store and log.
4. The registry is authoritative for certificate state; QWATT only for its own evidence. An unknown external status must fail closed (ADR-017).
5. A CTR is a non-transferable mirror. No further tradable instrument will be derived from an external certificate; I-TRACK platform reports are reported to forbid this by default unless agreed with the Foundation (snippet-level, TO VERIFY; text not read) [R2:S80] [R3:S11] (TV12-14).
6. No engagement with any registry, issuer or auditor has started. Nothing here claims integration, recognition or accreditation.

### 1.3 Role mapping (proposed)

External scheme roles (snippet-level, TO VERIFY) map onto the fixed QWATT role names. None is added.

| External role | QWATT role | Held by; part in the manual workflow |
|---|---|---|
| Registrant, I-REC(E): the only party that registers a device and requests issuance [R3:S6] | `site_owner` or `attribute_owner` | The site owner or its appointee, not QWATT. Holds the registry account, signs the scheme's declarations, performs every registry step, uploads every confirmation |
| Participant, I-REC(E): trade and redemption accounts [R8:S15] | `attribute_owner` or `energy_buyer` | External. Supplies redemption statements |
| Issuer; Registry Operator; CEN for RENOVA | `certificate_issuer`; `registry_administrator` | External. Decide and record |
| Production Auditor, I-REC(E): independent of the Registrant; verifies the volume in an issue request [R2:S51] [R3:S2] | `independent_auditor` | External; never a founder (TV12-02) |
| Platform Operator; Labelling Authority (I-TRACK) [R8:S04] [R8:S19b] | None in V1 | Not held. Phase 7 question |
| Service provider to a Registrant (not a scheme role) | `platform_operator`; `technical_verifier` | QWATT. Prepares exports and records handovers; a second person checks every pack and confirmation. Never logs into the registry |

The QWATT role name `platform_operator` is not the I-TRACK role Platform Operator. In the pilot the second person is the other founder (doc 11 §6.2): such a check is `internally reviewed` and is not independent verification.

## 2. Registry capability table (research found)

One row per registry or scheme, in two parts for width. The level in Part B applies to the whole row: S is snippet-level and TO VERIFY at the primary source; F is fetched and read.

**Part A**

| Ref | Scheme | Operator | Who may connect, in what role | Public API | Access conditions | File or form workflows |
|---|---|---|---|---|---|---|
| REG-1 | I-REC(E) | Standard: I-TRACK Foundation. Registry Operator: Evident (accredited), under the Xpansiv brand [R8:S20] [R8:S20b] [R2:S58]. Issuer for Chile: reported as SCX, Santiago Climate Exchange [R2:S47] [R2:S63] [R8:S25] | Registrant (device registration, issue requests); Participant (trade and redemption accounts); accredited Platform Operator; Labelling Authority with a Board-approved Verification Label [R3:S6] [R8:S04] [R8:S19b]. QWATT holds none | Exists, not public: reported open to registry users, one key per user function; no endpoint reference found [R8:S01] [R8:S02] [R8:S03] [R3:S10]. A third-party client last changed in 2022 shows device, issue, file, transfer and redemption calls (F, [R8:F3b]); the current API may differ | A registry role and its contracts; the user function sets the services and fees [R8:S02] | SF-02 (facility registration) with SF-02A, B, C; SF-04 (issue request) with SF-04A [R8:S12] [R8:S13] [R3:S19] [R3:S20]. Chile: Issuer contract and annexes [R2:S62]. No bulk file route found |
| REG-2 | RENOVA | Coordinador Eléctrico Nacional (CEN), sole operator [R8:S30] [R2:S1] | Generators injecting into the national system and free customers; no third-party issuer, verifier or data-provider role found [R8:S31] [R2:S2] | None found | Platform login under 2022 Terms of Use; reported free to users [R8:S32] [R8:S36] [R2:S7] | Contracts declared in the platform, accepted by both parties [R8:S31] |
| REG-3 | Statutory ERNC registry | CEN. LGSE art. 150 bis: a single public registry of obligations, injections and transfers (F, third-party mirrors [R1:F6] [R8:F6]; official text TO VERIFY) | Nobody in this document's sense; it records quota compliance between electric companies | Unknown | Statutory | Surplus transfers copied to CEN. Art. 149 quáter: the distributor certifies net-billing injections; the certificate counts for the quota and is transferable (F, mirror [R1:F6]) |
| REG-4 | M-RETS | CleanCounts, rebranded May 2025 (F, [R3:S53]) | Subscribing organizations. A Qualified Reporting Entity, the utility or an independent meter reader under agreement with the registry, may report generation. A generator outside North America needs M-RETS Board approval (F, [R8:F1]) | Documented: `X-Api-Key` header, 10 calls per 5 seconds (F, [R8:F2]) | General Subscription in good standing; sandbox on request (F, [R8:F2]) | CSV upload, monthly or hourly, within 62 days above 150 kW and within one year from 1 to 150 kW (F, [R8:F1]) |
| REG-5 | PJM-GATS and other United States systems | PJM EIS [R8:S46]; also NAR (Xpansiv) and NEPOOL-GIS | Account holders, United States only | GATS: reported behind a signed consent schedule and a test environment, TO VERIFY [R8:S46b]. NAR: public OpenAPI [R8:S47] | An account | GATS: CSV, no missing months, whole numbers [R8:S46] [R3:S57] |
| REG-6 | AIB hub and national GO registries | AIB (hub) and state-designated issuing bodies, under EECS Rules Release 8; version in force TO VERIFY (v1.12 or v1.13, November 2026) [R8:S55] [R3:S42] [R3:S43] | Account holders of a national registry; the hub is for issuing bodies [R8:S59b]. Third-country GOs need an agreement [R3:S31] | Unknown; none found for account holders [R8:S59] | National rules | Unknown |
| REG-7 | EnergyTag-accredited issuers | EnergyTag (Granular Certificate Scheme Standard Version 2) [R8:S60] [R3:S70]. Reported issuers: Energinet DataHub A/S (Configuration 1), Flexidao and Granular Energy (Configuration 3) [R8:S61] [R8:S61b] [R3:S71] | Per issuer | An API specification exists; contents not seen [R8:S63] | Per issuer | Unknown |

**Part B**

| Ref | Evidence formats accepted | Issuance request workflow | Retirement or redemption statement | Level | TO VERIFY |
|---|---|---|---|---|---|
| REG-1 | Settlement metering data expected for a grid-connected facility; other form classes: non-settlement metering data, measured volume transfer documentation. The Issuer may accept other independent evidence of similar or greater quality, with an independent Production Auditor [R3:S17] [R8:S13] [R8:S14]. File formats unknown | Device approved; issue request with files, SF-04, SF-04A; Issuer review; credit to the nominated trade account [R8:S14]. Periods of one device may not overlap; a request should not span more than one calendar month unless data exists only that way [R3:S17] [R3:S21]. Deadline: §4.4 | Registry-generated Redemption Statement with QR code and verification key, naming the beneficiary; only such statements are reported valid for disclosure [R8:S15] [R3:S22] | S; API shape F (third-party code) | TV12-01 to TV12-10, TV12-13 to TV12-15, TV12-19 |
| REG-2 | None from users; CEN reported to use its own balances and registers [R2:S4] [R2:S5] | CEN creates one attribute per MWh from hourly injections; the generator transfers them to a customer in the platform [R8:S31] [R8:S34] | CEN certificate to the customer; format not seen [R8:S33] [R2:S5] | S; terms and user guide read by nobody in the study | TV12-10, TV12-11, TV12-16 |
| REG-3 | CEN balances [R1:S1] [R1:S2] | None open to a registrant. Art. 150 ter refers to ERNC certificates issued by the Coordinador (F, mirror [R1:F6]) | None; quota accounting | F (mirror) for the statute; S for practice | TV12-12 |
| REG-4 | Reporting-entity data. Help pages: "Inverter data, PVWatts estimates, or calculations are not accepted sources of data" (F, [R3:S53]). Certificates of generators that report for themselves are marked self-reported (F, [R8:F1]) | Upload; automatic validation; whole-MWh certificates; a remainder rolls over to the next month (F, [R8:F1]) | Retirement account and a reason that cannot be changed except by variance (F, [R8:F1]) | F: operator's public repositories, copies read on disk | None; reference design |
| REG-5 | Not established | Not established. Hourly certificates reported in GATS, NAR and NEPOOL-GIS [R8:S46d] [R3:S56] [R3:S60] [R3:S58] | Retirement in the account | S | TV12-26; not applicable to Chile |
| REG-6 | Measured output determined by an Authorised Measurement Body [R3:S43] [R3:S47] | National issuing body; production periods of a month, day, hour, 30 or 15 minutes in local time reported from 1 November 2026 [R3:S44] | Cancellation statement; cancelled only once [R8:S55] | S | TV12-26; not applicable to Chile |
| REG-7 | Hourly or finer data. Configuration 3 is reported to rest on cancelled underlying certificates, Configuration 1 to issue directly [R3:S28] [R8:S61b] | By the accredited issuer; one Configuration 3 protocol is reported to list the I-REC registry [R3:S28] | Not seen | S | TV12-26; not in V1 |

Consequences for the design:

1. Of the schemes reviewed, only REG-1 and REG-2 are reported to produce an attribute that a Chilean programme accepts for generation in Chile: HuellaChile is reported to accept I-REC certificates and contracts registered in RENOVA [R8:S38]. REG-3 is a statutory compliance record and matters as a prior claim on the same energy. REG-4 to REG-7 will get no adapter in V1.
2. No registry relevant to Chile offers a documented API QWATT could use today: the REG-1 API is tied to a registry role and unread terms; REG-2 has none that was found. Hence the manual default.
3. REG-4 is the only registry whose procedures were fetched and read. It is the reference design for the `file` adapter and for error classes, not a target.
4. No scheme that can serve Chile was found to define a role for a third-party evidence provider, except the I-TRACK Verification Label, whose criteria were not read [R8:S19] [R8:S19b]. Such a role exists elsewhere: REG-4's Qualified Reporting Entity (F, [R8:F1]). No native hourly I-REC(E) issuance was found; TO VERIFY [R3:S21] [R8:S61c].

CEN's public operating data is a related source, not a registry: a public information API and a measurement-data portal are recorded (S) [R1:S19] [R2:S11] [R1:S39], and a third-party catalogue (F) lists hourly generation per plant and 15-minute energy per measurement point [R1:F18]. Such data can support the quantity cross-checks of tier T4 (doc 06 §5.5); it says nothing about claim status (TV12-17). It covers only what reports to CEN, so by inference not a net-billing or behind-the-meter site, and PMGD values are reported to keep arriving for about six days (F, third-party code [R1:F19]), so an early comparison is provisional.

## 3. Adapter architecture (proposed)

### 3.1 Components

Registry interoperability will be one module of the modular monolith (ADR-002): one port, `RegistryPort`, and three adapter types, with state in PostgreSQL (ADR-003). Every file received from outside will be stored as a raw evidence object under object lock (ADR-004) and logged in the evidence log (doc 09 §5.6).

```mermaid
flowchart LR
  subgraph QW["QWATT modular monolith, proposed"]
    CTRM["CTR module<br/>doc 08"]
    EXPO["Evidence export<br/>dossier, CSV, package"]
    PORT["RegistryPort"]
    OUTB["Registry outbox"]
    DISP["Dispatcher<br/>retries and deadlines"]
    MANA["manual adapter<br/>default"]
    FILA["file adapter"]
    APIA["api adapter<br/>granted role only"]
    INTK["Confirmation intake<br/>hash, check, log"]
    RECO["Reconciliation job"]
  end
  PGDB[("PostgreSQL")]
  OBJS[("Object storage<br/>object lock")]
  ELOG["Evidence log<br/>doc 09"]
  HOLD["Account holder<br/>registrant or participant"]
  REGY["External registry<br/>and Issuer"]

  CTRM --> PORT
  EXPO --> PORT
  PORT --> OUTB
  OUTB --> DISP
  DISP --> MANA
  DISP --> FILA
  DISP --> APIA
  MANA -->|"task and export pack"| HOLD
  FILA -->|"file in registry layout"| HOLD
  HOLD -->|"own login, own credentials"| REGY
  HOLD -->|"uploads confirmation"| INTK
  APIA -.->|"documented API only"| REGY
  APIA --> INTK
  INTK -->|"checked confirmations"| CTRM
  INTK -->|"accepted exports"| RECO
  RECO -->|"line verdicts"| CTRM
  INTK --> OBJS
  INTK --> ELOG
  OUTB --- PGDB
  CTRM --- PGDB
```

### 3.2 The port

Specification, not code. Every operation will return one envelope: submission identifier, operation, registry, adapter, `outcome`, `reason_code` (§8.1), external reference, confirmation identifier, observed time, deadline.

| Operation | Inputs | Outputs | Idempotency key | Outcomes |
|---|---|---|---|---|
| P-1 `describeCapabilities` | Registry | Capability descriptor (§3.4) | None (read) | `OK`, `UNAVAILABLE` |
| P-2 `registerDevice` (generator registration) | Binding draft; dossier export hash; declarations | External device identifier; validity dates | Registry, binding scope | `HANDED_OVER`, `ACKNOWLEDGED`, `REFERRED`, `CONFIRMED`, `REJECTED`, `UNKNOWN` |
| P-3 `checkEligibility` | Binding; period; rule-set version | Result per rule, with evidence reference | Binding, period, rule-set version | `ELIGIBLE`, `INELIGIBLE`, `UNDETERMINED` |
| P-4 `submitEvidence` | Submission; file content identifiers | Receipt reference | Submission, content identifier | `HANDED_OVER`, `ACKNOWLEDGED`, `REJECTED`, `UNKNOWN` |
| P-5 `requestIssuance` | CTR; binding; period; quantity in Wh; pack hash; declarations; the attribute owner's authorisation | Certificate identifiers; quantity as printed | Claim key (§5.3) | As P-2, plus `PARTIAL` and `DUPLICATE` |
| P-6 `bindExternalIdentifiers` | CTR; confirmation; identifier range; quantity | Identifiers bound to the CTR | Registry and identifiers; ranges compared by overlap where the format allows (TV12-19) | `BOUND`, `ALREADY_BOUND`, `CONFLICT` |
| P-7 `syncOwnership` | CTR or account; confirmation | Holder account; as-of time | CTR, confirmation content identifier | `IN_SYNC`, `CHANGED`, `UNKNOWN`, `CONFLICT` |
| P-8 `syncRetirement` | CTR; redemption or retirement statement | Beneficiary, purpose, reporting period, quantity, statement reference | Registry, statement reference | `RETIRED_CONFIRMED`, `NOT_RETIRED`, `UNKNOWN`, `CONFLICT` |
| P-9 `reconcile` | Registry; account; period; registry exports | Line verdicts; signed report | Registry, account, period, input hashes | `RECONCILED`, `PENDING`, `BROKEN`, `SOURCE_DOWN` |
| P-10 `getSubmissionStatus` | Submission | Latest external status | None (read) | Any of the above |
| P-11 `withdrawSubmission` | Submission; the registrant's signed withdrawal declaration | Withdrawal acknowledgement, or an export showing no request (§4.1) | Submission | `HANDED_OVER`, `WITHDRAWN`, `NOT_WITHDRAWABLE`, `UNKNOWN` |

Operations will be asynchronous: the first return carries a deadline, and later outcomes arrive through confirmation intake (§4.2) or P-10. For P-2, P-4, P-5 and P-11 only `HANDED_OVER` and `UNKNOWN` can be returned without an accepted external confirmation.

P-3 will cover the registry's own conditions only: technology, commissioning date, capacity, grouping limits, exclusion of storage discharge (storage devices are reported as not registrable as production facilities [R3:S17]), the scheme choice and the claim status of §7. Its result feeds `certificate_eligibility` (doc 08 §A.4), which records the rule-set version. With the `manual` adapter it is a checklist completed against a versioned rule set; the Issuer's device approval is the external confirmation. While a descriptor entry it depends on is unconfirmed (§3.4), P-3 must return `UNDETERMINED`.

The brief's four cross-cutting items map as follows. Error handling: every outcome carries a `reason_code` of §8.1. Delayed responses: a deadline per operation (§4.3), retry and back-off (§5.4), and expiry into `UNKNOWN` (§5.5). Duplicate submission protection: the key column above, the delivery key, claim key and range exclusion of §5.3, and the claim status of §7. Registry outages: `UNAVAILABLE` and `SOURCE_DOWN`, handled in §8.2.

### 3.3 The three adapters

| | `manual` | `file` | `api` |
|---|---|---|---|
| Allowed when | Always; default for every registry | The registry or Issuer accepts or produces a file whose layout was read at the primary source | Documented access exists, role and keys are granted, and the registry's terms permit the use |
| Outbound | A task for the account holder, with the export pack | The same, plus a file in the registry's layout | A call |
| Inbound and its channel label | An uploaded registry export, message, issuer letter or screen capture, keyed by one person and checked by a second: `manual_upload` | A parsed registry export with totals cross-checked: `file_import` | The response, stored byte-exact: `registry_api` |
| Registry credentials at QWATT | None | None | Only under §8.3 |
| V1 scope | REG-1. For REG-2 and REG-3 a claim-status mirror only (§7.2), with no CTR | REG-1 evidence files once the Issuer confirms a format (TV12-02) | None |

The descriptor will name the adapter per registry and per operation. A `file` or `api` path that fails falls back to `manual`, never the reverse.

### 3.4 Descriptors and records

Each registry will have a versioned capability descriptor. Every entry carries its value, evidence level, source and verification date.

| Entry | Content | Used by |
|---|---|---|
| Adapter and operations | Adapter type per operation; accepted confirmation kinds; whether the registry offers a verification route for each kind | §3.3; C-9 |
| `denomination_wh`, `increment_wh` | The scheme's unit (1,000,000 where it is 1 MWh) and the smallest quantity it issues | Doc 08 §B.6; TV12-04 |
| `tail_rule` | `EARLIER_PERIOD_TAIL_ACCEPTED`, `FRACTION_ACCEPTED`, `NEITHER` or `UNKNOWN` | Rule 3 below |
| Period rule | Longest period, calendar alignment, local-time convention, whether periods of one device may overlap | §6.4; C-6 |
| Deadline rule | Dates, and whether they bind the request or the issuance | §4.4; TL-6 |
| Visible statuses and exports | What an account holder can see and export, including pending requests | §4.5; TV12-06 |
| Identifier format | Whether certificate identifiers are enumerable ranges, and how a partial transfer splits them | P-6; TV12-19 |
| Forms and rule set | Mapped form versions; the rule set used by P-3 | §6; P-3 |

1. An entry at level S or M must not enable a `file` or `api` adapter.
2. `increment_wh`, `tail_rule`, the period rule and the deadline rule must be confirmed in writing by the Issuer before the first handover. Until then P-3 must return `UNDETERMINED` and no pack will be handed over.
3. `tail_rule` decides what a whole-MWh candidate may contain; doc 08 §B.2 makes it a parameter of this descriptor. With `EARLIER_PERIOD_TAIL_ACCEPTED`, a candidate may include up to 999,999 Wh produced before its declared period, shown as `tail_in_wh`. With `FRACTION_ACCEPTED`, that energy could be requested in the period it was produced; whether candidates then cease to be whole MWh is doc 08's decision (TV08-06). With `NEITHER`, a request may hold only whole MWh produced inside its period: the remainder of every period stays uncertified under that scheme, a measurement point that approves less than 1 MWh in a period can request nothing for it, and the lowest-free-positions rule needs a disposition for tails never requested, which is left to docs 06 and 08.

A request is reported to cover at most one calendar month, and periods of one device not to overlap (§2, REG-1; snippet-level, TO VERIFY). With the increment, those rules decide whether a small site can request any certificate at all, so this is the first question for the Issuer (TV12-04).

Five records are proposed. Doc 05a §4.1 and §4.6 adopt their prefixes unchanged (TV12-20):

- registry binding `rbind_`: one measurement point, or a group of them, linked to one external device identifier in one registry, with validity dates; status `DECLARED`, `REGISTERED`, `EXPIRED`, `WITHDRAWN`. In one registry a measurement point must be in at most one binding that is not `EXPIRED` or `WITHDRAWN`, and so must an external device identifier;
- registry submission `rsub_`: one operation handed to an adapter, with its keys (§5.3), deadline and outcome; status `PREPARED`, `HANDED_OVER`, `ACKNOWLEDGED`, `REFERRED`, `CONFIRMED`, `REJECTED`, `WITHDRAWN`, `UNKNOWN`;
- external confirmation `xconf_`: one document or API response, with kind (§5.1), channel, content identifier, document date and its source, uploader, checker and check result;
- declaration `decl_`: one signed declaration, with kind (§6.2), signer, key, scope (device or period), validity and content identifier;
- reconciliation run `rrec_`: registry, account, period, input content identifiers, line verdicts, run verdict and signers.

For a group binding one submission will carry one CTR per member measurement point, and the requested quantity is their sum. How a single identifier range is apportioned to the member CTRs depends on the identifier format (TV12-13, TV12-19).

## 4. Manual reconciliation workflow (proposed)

Roles are those of §1.3. Transition numbers X-nn are those of doc 08 §B.4.

### 4.1 Issuance support, step by step

| Step | Actor | Action and documents | QWATT checks | Limit |
|---|---|---|---|---|
| M-1 | Registrant | Registers the device with the Issuer from the dossier export (§6.1); uploads the device approval | C-1 to C-4; binding to `REGISTERED` | TL-3 |
| M-2 | `platform_operator` | Creates an issuance candidate (CTR `DRAFT`, X-01) for one binding and one production period, in whole MWh from the AGC position | Lots `APPROVED`, none disputed; period inside the binding's validity; descriptor confirmed (§3.4) | None |
| M-3 | System; `technical_verifier` | Runs P-3 and writes a pre-check report. CTR to `PENDING_VALIDATION` (X-02), then `ELIGIBLE` with the verifier's co-signature (X-03) or back to `DRAFT` (X-04) | Claim status and declarations current (§7); positions free (§5.3); margin TL-6 | None |
| M-4 | `platform_operator` | Builds the issuance support pack: period CSV, hourly CSV, evidence package reference, declarations, draft values for the issue request form | The two files reconcile (§6.3); pack hash recorded | None |
| M-5 | `technical_verifier` | Reviews and signs the pack manifest | Reviewer is not the preparer | TL-7 |
| M-6 | `attribute_owner`; `platform_operator` | The attribute owner authorises the request with its own key. The operator hands the pack to the registrant and records the handover. CTR to `PENDING_EXTERNAL_ISSUANCE` (X-05) | Eligibility and claim status evaluated again; per-period declaration current; claim key free (§5.3); margin TL-6; outbox row in the same transaction (§5.2). On a failure the candidate returns to `DRAFT` (X-06) | None |
| M-7 | Registrant | Lodges the issue request in the registry with its own credentials; uploads the receipt | C-1 to C-5; submission `ACKNOWLEDGED` | TL-1 |
| M-8 | `independent_auditor`, `certificate_issuer` | Verify the volume and may ask questions; queries and answers are stored and hashed | Submission `REFERRED` while a query is open | TL-2 |
| M-9 | Registrant | Uploads the issuance confirmation or the rejection | C-1 to C-9; CTR to `ISSUED` (X-07) or `CANCELLED` (X-08) | TL-2 |
| M-10 | Registrant, `attribute_owner` or a later holder | Uploads later account exports, transfer records and redemption statements | C-1 to C-9; transitions X-09 to X-20 (§5.1) | TL-4 |

Whether the Production Auditor acts before or after the request is lodged is TO VERIFY (TV12-02). The diagram shows it before.

A pack that is handed over and never lodged must not hold its positions for good, and must not be released on the registrant's word alone. The positions will stay claimed until one of the three documents of doc 08 X-08 is accepted: the Issuer's rejection; its acknowledgement of a withdrawal; or a registry export for the device and period, dated after the handover, that shows no request and no issuance, together with the registrant's signed declaration that the pack was not and will not be lodged (P-11). If the registry offers no export that shows pending requests (TV12-06), the third route does not exist and the positions stay claimed.

```mermaid
sequenceDiagram
  autonumber
  participant OP as QWATT operator
  participant TV as Technical verifier
  participant QW as QWATT system
  participant AO as Attribute owner
  participant RG as Registrant
  participant AU as Production Auditor
  participant RY as Registry and Issuer
  OP->>QW: Create issuance candidate for one period
  QW->>QW: Pre-checks on claim status, declarations, lots and positions
  QW-->>OP: Issuance support pack with pack hash
  TV->>QW: Review and sign pack
  AO->>QW: Authorise request with own key
  QW->>RG: Hand over pack and set CTR to PENDING_EXTERNAL_ISSUANCE
  RG->>AU: Evidence for volume verification where required
  AU-->>RG: Auditor declaration
  RG->>RY: Issue request with forms and evidence
  RG->>QW: Upload submission receipt
  alt Request approved
    RY-->>RG: Certificates credited to trade account
    RG->>QW: Upload issuance confirmation
    TV->>QW: Second check of confirmation
    QW->>QW: Set CTR to ISSUED and bind external identifiers
  else Request referred
    RY-->>RG: Request for information
    RG->>QW: Upload notice
    QW->>QW: Submission REFERRED and CTR unchanged
  else Request rejected or withdrawn
    RY-->>RG: Rejection or withdrawal acknowledgement
    RG->>QW: Upload notice
    TV->>QW: Second check of notice
    QW->>QW: Set CTR to CANCELLED and release positions
  else No confirmation within time limit
    QW->>QW: Sync status UNKNOWN with hold SYNC_UNKNOWN and positions kept
  end
```

### 4.2 Checks on a confirmation

The system will make checks C-1 to C-3 at upload. C-4 to C-9 are made by the checker, a `technical_verifier` who did not upload the document (doc 08 §B.4; doc 11 §3).

- C-1: the file must be stored byte-exact as a raw evidence object and its `sha256` logged in the site's evidence log before any field is read.
- C-2: uploader, role, declared source and upload time must be recorded.
- C-3: a content identifier already ingested must change nothing. A different file that states a registry fact already accepted (same kind, same identifiers or statement reference, same document date) will be kept as supporting evidence and must cause no second transition.
- C-4: registry and external device identifier must match the binding.
- C-5: the document date must not precede the handover. Confirmations will be applied in order of document date: a document older than the last accepted one will be kept, may fill a gap in the history, and must never move the CTR backward.
- C-6: the production period must equal the candidate's.
- C-7: the quantity must equal the candidate's. A smaller quantity needs a split first (doc 08 §B.2); a larger one is a conflict (§5.6). Neither is ever an edit.
- C-8: the certificate identifiers must overlap those of no other CTR. The member CTRs of one group submission are the only exception (§3.4).
- C-9: where the registry offers a verification route (reported for REG-1 Redemption Statements: QR code and verification key), the checker must use it and record the result.

The result will be recorded as `confirmation_check` (doc 08 §B.6): `REGISTRY_ROUTE_VERIFIED`; `SECOND_PERSON_CHECKED` where the registry offers no route for that kind of document; `UNVERIFIED` where a route exists and could not be used. A document that the route refutes is not accepted: it sets `CONFLICT` and opens a QWATT dispute.

QWATT cannot authenticate an uploaded document (doc 11 §9.3, OC-15): a second reader catches a misread figure, not a forged file. A CTR moved by `manual_upload` must show that label wherever its state is displayed. The checker will prefer a registry-generated file to a screen capture and may ask for the registry's original notification message; whether a registry offers a read-only delegated user is TV12-05. An upload that shows a password, an API key or a session identifier will be quarantined and the account holder asked to change the credential.

### 4.3 Time limits

All limits are proposals; none comes from a scheme rule. Business days are business days in Chile, as in doc 11 §9.2; they will be computed as Monday to Friday except public holidays, from a versioned calendar.

| Timer | Event | Proposed limit | Arithmetic and basis |
|---|---|---|---|
| TL-1 | Receipt uploaded after handover, then `UNKNOWN`; exports uploaded after a reconciliation run opens, then `SOURCE_DOWN` | 5 business days | At most 7 calendar days when no holiday falls inside |
| TL-2 | Issuer decision after the receipt; then `UNKNOWN` | 30 calendar days | No service time was found (TV12-01). An accepted referral notice restarts the limit |
| TL-3 | Device registration response; then `UNKNOWN` | 20 business days | The Issuer for Chile is reported to answer within 15 business days [R2:S62] (snippet-level, TO VERIFY); 5 are added |
| TL-4 | Age of the last accepted confirmation for certificates in a disclosed account (CTR at `ISSUED`, `ACTIVE`, `RESERVED`, `SUSPENDED` or `DISPUTED`); then `UNKNOWN` | 45 days | One monthly cycle of 31 days, 7 for the export (TL-1), 4 for a second check that spans a weekend (TL-7), 3 spare |
| TL-5 | Reconciliation cadence | Monthly; also before each handover and before any statement citing an external state | None |
| TL-6 | Latest handover before a scheme deadline | 45 calendar days before | 7 days to lodge (TL-1) and 30 for a decision (TL-2) leave 8 to correct and lodge again after one rejection. The Production Auditor's time is not included. This assumes the deadline binds the request date; if it binds the issuance, 75 days are needed (TV12-08) |
| TL-7 | Second check; first response to a conflict | 2 business days | A conflict still open after 30 calendar days opens a QWATT dispute and the hold `QWATT_DISPUTE_OPEN` (doc 08 §B.5; doc 11 §9.2). It never sets the state `DISPUTED` |

Age will be counted from the as-of time printed on the document, or from the upload time where none is printed; the confirmation records which was used. TL-4 does not apply to final states or to certificates that left the account (§5.5).

### 4.4 Deadline dependency (research found)

I-REC(E) is reported to apply a rolling Residual Mix Deadline, set by the Foundation Board and open to change: issue requests for January to June production by 31 May of the following year, for July to December by 30 September (snippet-level, TO VERIFY). The research streams attributed the dates to the Registrant user guide [R8:S14] [R3:S21]. The fact-checks reproduced them only from I-TRACK and issuer pages that are not in the source register, where they appear as issuer cut-offs tied to that deadline, and not from the guide or the Code (TV12-23). An Issuer may set a tighter window, and whether the dates bind the request or the issuance was not established (TV12-08).

Evidence for a half-year must therefore be exportable well before those dates. TL-6 will enforce a margin, and once a deadline has passed the energy is `INELIGIBLE` for that scheme (doc 08 §A.6). Two internal clocks can consume the margin: the dispute procedure can hold a lot for up to 87 business days, about 122 calendar days before public holidays (doc 11 §9.2), and a correction after handover means a new pack. The warning `registry.deadline_at_risk` (§8.1) will go to the operator and the registrant in both cases.

### 4.5 Periodic reconciliation

Registry reconciliation will compare bindings, submissions and CTRs with what a registry account shows. It is a different report from the existing contract-against-anchor reconciliation and will carry its own title, although it reuses the verdict words (TV12-22).

1. At the TL-5 cadence the system will open a run (`rrec_`) for one registry, one disclosed account and one period. The account holder will export what the registry offers (devices, issue requests, issued volumes per device and period, holdings, transfers, redemptions; TV12-06) and upload the files within TL-1. Checks C-1 to C-3 apply.
2. The `file` adapter will parse mapped layouts. Otherwise two people will key the fields independently and the system will compare the two entries.
3. An export that shows a later state than the mirror, such as a transfer or a redemption, will first be applied as a confirmation under §5.1. Each line then gets one verdict from the table below.
4. The run will be BROKEN if any line is `MISSING_IN_REGISTRY`, `MISSING_IN_QWATT` or `MISMATCH`; otherwise `SOURCE_DOWN` if no readable export arrived inside TL-1; otherwise PENDING if any line is `PENDING` or `NOT_COVERED`; otherwise RECONCILED. A run without a read export must never be RECONCILED, even when QWATT holds no CTR for the account: an empty export that was read is evidence, and silence is not.
5. For each conflicting line the system will set `CONFLICT` and the hold `SYNC_CONFLICT` (§5.5). Once the checker accepts the export, a CTR at `ISSUED` or later whose certificate is absent, or differs in device, period or quantity, moves to `DISPUTED` under X-17, and the `platform_operator` notifies the registrant and the attribute owner. Operator and `technical_verifier` will sign the report; its hash goes to the evidence log.

| Line verdict | Meaning |
|---|---|
| `MATCH` | A read export shows the object as the mirror has it |
| `PENDING` | A submission still inside its time limit |
| `NOT_OBSERVED` | The object cannot appear in this account's exports: certificates transferred to a holder who discloses nothing, or a status the registry does not expose. Listed in the report; no effect on the run verdict |
| `NOT_COVERED` | No readable export covered the object's device, account or period |
| `MISSING_IN_REGISTRY` | A read export that covers the object does not show it |
| `MISSING_IN_QWATT` | The registry shows a request or certificate for a bound device that QWATT never handed over |
| `MISMATCH` | Device, period, quantity or identifiers differ, or the holder or status differs in a way no transition of §5.1 explains |

`MISSING_IN_QWATT` is how a request lodged directly by the registrant becomes visible (doc 08 §C.3, DC-05): the period's claim status (§7.2) will be set from the export and any candidate for it blocked.

Limits. The account holder chooses the account and the export, so a run shows only what was disclosed, and QWATT cannot prove that an export is complete (doc 08 §C.4). A run is true only at the export's as-of time.

```mermaid
sequenceDiagram
  autonumber
  participant SC as Scheduler
  participant QW as QWATT system
  participant AH as Account holder
  participant RY as Registry
  participant OP as QWATT operator
  participant TV as Technical verifier
  SC->>QW: Start run for one registry, account and period
  QW->>AH: Request registry exports
  AH->>RY: Export devices, requests, issued volumes, holdings and redemptions
  RY-->>AH: Export files
  AH->>QW: Upload exports
  QW->>QW: Hash, store and parse
  QW->>QW: Compare each line with bindings, submissions and CTRs
  alt Any line conflicts
    QW->>OP: Verdict BROKEN with sync status CONFLICT and hold SYNC_CONFLICT
    TV->>QW: Second check of the export
    OP->>AH: Notify and ask for clarification or correcting evidence
  else Exports missing or unreadable at the time limit
    QW->>OP: Verdict SOURCE_DOWN and sync status UNKNOWN once TL-4 lapses
  else Lines pending or not covered
    QW->>QW: Verdict PENDING
  else Every line matches a read export
    QW->>QW: Verdict RECONCILED and sync status IN_SYNC
  end
  OP->>QW: Sign reconciliation report
  TV->>QW: Countersign report
  QW->>QW: Write report hash to evidence log
```

## 5. State synchronisation (proposed)

### 5.1 External confirmations drive CTR states

Doc 08 §B.4 owns the transition table; this mapping names the document that triggers each row. States from `ISSUED` onward must be entered only on an accepted external confirmation.

| Confirmation kind and typical document | Effect |
|---|---|
| `DEVICE_APPROVAL`: notice of registration with the external device identifier and validity | Binding to `REGISTERED`; input to `certificate_eligibility` |
| `SUBMISSION_RECEIPT`: evidence that the request was lodged | Submission to `ACKNOWLEDGED`; CTR stays `PENDING_EXTERNAL_ISSUANCE` |
| `REFERRAL`: request for more information | Submission to `REFERRED`; CTR unchanged |
| `REJECTION`; `WITHDRAWAL_ACKNOWLEDGEMENT`; or an export showing no request, with the registrant's declaration (§4.1) | Submission to `REJECTED` or `WITHDRAWN`; CTR to `CANCELLED` (X-08); positions and claim key released |
| `ISSUANCE_CONFIRMATION`: registry export with certificate identifiers, device, period, volume, account | CTR to `ISSUED` (X-07), after a split if partial; P-6 binds the identifiers |
| `HOLDING_STATEMENT`: account export | CTR to `ACTIVE` (X-09, or X-11 when a new holder supplies it); P-7 records the holder |
| `TRANSFER_CONFIRMATION` | CTR to `TRANSFERRED` (X-10), after a split if partial |
| `RESERVATION_CONFIRMATION`, `RESERVATION_RELEASE`: only if the account holder can see such a status; an Encumbrance Account is reported as restricted to accredited Platform Operators [R8:S02] [R8:S03] (TV12-06) | CTR to `RESERVED` (X-12) or back to `ACTIVE` (X-13) |
| `REDEMPTION_STATEMENT`, generated by the registry | CTR to `RETIRED` (X-14); P-8 records beneficiary, purpose and reporting period as printed |
| `SUSPENSION`, `REINSTATEMENT` | CTR to `SUSPENDED` (X-15) or back to `ACTIVE` (X-16) |
| `DISPUTE_NOTICE`, or an accepted export that contradicts the mirror | CTR to `DISPUTED` (X-17); a later agreeing document returns it (X-18) |
| `REGISTRY_CORRECTION` | CTR to `CORRECTED`, with a successor record at `ISSUED` (X-19) |
| `CANCELLATION`: certificates voided, withdrawn or expired unused | CTR to `CANCELLED` (X-20) |

`WITHDRAWAL_ACKNOWLEDGEMENT`, `RESERVATION_RELEASE`, `REINSTATEMENT` and `DISPUTE_NOTICE` are the four kinds that doc 08 §B.5 adds.

Out-of-order documents. A document can arrive before the one that precedes it: a Redemption Statement for a CTR still at `ISSUED`, or a transfer record before any holding statement. Doc 08 §B.4 has no single row for these (X-14 starts from `ACTIVE`, `RESERVED` or `TRANSFERRED`); its rule R-1 governs them. The intake must not skip a state by assumption. The later document will be stored and checked, the CTR keeps its state, and its sync status becomes `CONFLICT` with the hold `SYNC_CONFLICT`, so that no allocation rests on the stale state (doc 07 §8.4) while the account holder is asked for the missing document. Doc 08 §B.4 (R-1) adopts the proposal made here: one document may evidence two transitions where it states both facts itself, applied in order and logged separately. An issuance confirmation that names the account holding the certificates evidences X-07 and X-09; a Redemption Statement that names the redeeming account, X-09 and X-14.

After a transfer out of the account, QWATT will be able to mirror later states only if the new holder supplies confirmations; otherwise the CTR will stay `TRANSFERRED` and later status will be shown as not observed.

### 5.2 Outbox

A CTR change that needs an external action, its outbox row and its evidence-log event will be written in one PostgreSQL transaction (doc 08 §B.4). A dispatcher will deliver each row to the adapter as a task for a person, a file placed for handover, or a call. Delivery is at least once; the keys of §5.3 make repeats harmless. No registry call will be made inside a database transaction.

Inbound is symmetric. The uploaded object will be written to object storage first, under its content identifier, so that a repeat is harmless and an orphan object changes nothing. The `xconf_` record, the checker's signature, the CTR transition and the log event are then committed together. A confirmation without an accepted check moves nothing.

### 5.3 Idempotency

Two keys, both domain-separated SHA-256 over canonical bytes as doc 09 §5.2 defines.

- **Delivery key**: `"QWATT/registry-delivery/v1"`, then registry, operation, submission identifier and payload hash. A repeated delivery will be recognised and dropped.
- **Claim key**: `"QWATT/registry-claim/v1"`, then the measurement point and the ordered list of its AGC ranges `[start_wh, end_wh)` in the candidate: one range normally, several where other positions intervene (doc 08 §B.2). It identifies one set of positions and is stored on the CTR and on the submission.

A hash is equal only for identical input, so the claim key by itself catches an identical resubmission and nothing else: a range shifted by one Wh has another key. The existing threat model records the same limit for statement hashes (`soroban:docs/THREAT-MODEL.md:39-40`). The control must therefore be a range exclusion constraint: for one measurement point, no position may lie in two live CTRs, in any registry (doc 08 §B.2, CL-1). It belongs in the one position-claim relation that doc 07 §8.4 also needs and doc 05a §4.5 specifies (`position_claim`). In addition, a claim key may have at most one submission that is not `REJECTED` or `WITHDRAWN`. "Claim key free" in doc 08 X-05 means that both conditions hold. The key leaves out the payload hash and the registry so that the same energy cannot be handed over again in a different file or to a different scheme. Positions are released only as doc 08 X-08 and X-20 provide.

### 5.4 Retry and back-off

- `api`: only the two classes marked for retry in §8.1 will be retried, with exponential back-off and jitter: first retry after 1 minute, factor 2, cap 6 hours. Nine doubling intervals, 511 minutes or about 8.5 hours in all, precede the cap. Retries stop at the deadline and stay under the registry's published rate limit. A call that changes registry state must not be sent again after an ambiguous failure until P-10 shows it was not recorded.
- `file`: a rejected file must never be sent again unchanged. A corrected file that answers a referral is a new payload under the same submission and claim key. After a rejection the CTR is `CANCELLED` (X-08) and a new candidate is needed.
- `manual`: reminders to the account holder at two fifths and four fifths of the limit (TL-1: business days 2 and 4; TL-2: days 12 and 24; TL-3: business days 8 and 16), escalation to the organisation's second contact at the limit, then expiry under §5.5. A reminder must never ask for a credential.

### 5.5 Timeouts and the UNKNOWN status

Each CTR will carry an external sync status, separate from its state and from its holds (doc 08 §B.5):

- `NOT_APPLICABLE`: no external submission yet.
- `PENDING`: a submission was handed over and its time limit has not passed.
- `IN_SYNC`: the latest accepted confirmation agrees with the CTR and is fresh.
- `UNKNOWN`: a time limit passed without a confirmation, the registry could not be read, or the last confirmation is no longer fresh. It sets the hold `SYNC_UNKNOWN`.
- `CONFLICT`: a confirmation was read and contradicts the mirror, or shows a later state that the mirror cannot yet reach (§5.1). It sets the hold `SYNC_CONFLICT`.

Freshness depends on the state. For certificates in a disclosed account (`ISSUED`, `ACTIVE`, `RESERVED`, `SUSPENDED`, `DISPUTED`) the latest confirmation must be inside TL-4. A final state (`RETIRED`, `CANCELLED`, `CORRECTED`) does not age: the confirmation that closed it stays valid unless a later document contradicts it. A CTR at `TRANSFERRED` whose new holder supplies nothing stays `IN_SYNC` as to the transfer, and its later status is shown as not observed. Without this rule every redeemed certificate would turn `UNKNOWN` 45 days after redemption and drop out of the totals of doc 08 §B.7 (L-3).

`UNKNOWN` means "could not be read"; `CONFLICT` means "was read and disagrees". The existing tools draw the same line between `SOURCE_DOWN` and BROKEN, and state that silence is never health (`QWATT:ops/outside-check.js:20`).

`UNKNOWN` must fail closed (ADR-017; doc 08 §C.7):

1. The lots of the same binding and period will count as `certificate_eligibility = UNDETERMINED` for any further candidate (doc 08 §A.6, IC-01); no new handover will be made for that binding and period, in any registry.
2. No statement, package or page will show an external state for the CTR other than "external status unknown since" with the time.
3. No allocation or matching result will rely on the external certificate: doc 07 §8.4 suspends a certificate-backed allocation while its CTR carries a hold.
4. The `platform_operator`, the registrant and the attribute owner will be alerted and the event logged. The CTR keeps its state: the request or certificate is outside QWATT's control.
5. Only an accepted external confirmation leaves `UNKNOWN` or `CONFLICT`. No timer, operator override or assumption restores `IN_SYNC`.

`CONFLICT` has the effects of rules 1, 3 and 4; the mirrored state stays visible, marked as in conflict. The sync status of a CTR is distinct from the claim status of a device or period (§7.2), which has its own `UNKNOWN` and its own way out (doc 08 §C.7).

### 5.6 Conflicts

| Fact | Authoritative | QWATT behaviour on disagreement |
|---|---|---|
| Existence, identifier, quantity, period, holder and status of a certificate; device registration; issuance decision | The registry and the Issuer | The CTR follows after the second check; the earlier value stays in history |
| Readings, intervals, lots, hashes, signatures, validation results | QWATT | Never altered to match a registry; a change needs the supersession procedure of doc 06 §5.8 |
| Who owns the attribute | Contracts and declarations (doc 08 §A.3) | Neither QWATT nor the mirror decides; a conflict opens a dispute |
| Whether the energy was claimed in another scheme | Each scheme, for itself | Claim status records what was declared and checked; unknown fails closed |

Cases, with doc 08's treatment:

- The registry issues less than requested. The CTR will be split (doc 08 §B.2): the issued part moves to `ISSUED` (X-07), and the rest stays `PENDING_EXTERNAL_ISSUANCE` until an X-08 document releases it. The evidence is unchanged.
- The registry issues more than requested. QWATT positions must never be extended to fit. `external_quantity` will record the figure as printed, the CTR keeps its state with `CONFLICT`, and the registrant is told so that it can raise the matter with the Issuer. Doc 08 §B.4 (R-2) states the same rule: no transition applies, and the conflict ends only on a registry document whose quantity equals the positions or on a registry correction (X-19).
- A read export shows nothing for a CTR at `ISSUED` or later, or a different device, period or quantity: X-17.
- The registry later corrects or cancels a certificate: X-19 or X-20. Any QWATT statement citing the earlier state will be flagged.
- A QWATT correction after handover (doc 06 §5.9) changes no external state. It will set the hold `LOT_SUPERSEDED`, and the registrant and the attribute owner decide what to tell the Issuer.

## 6. Data mapping

The external side is research found; the QWATT side is proposed. The level is S (snippet-level, TO VERIFY) unless a row says otherwise. Forms are as reported, SF-02 v1.4.1 and SF-04 v1.2.1 of 21 November 2025 [R3:S20] [R3:S19]; an older SF-02 copy is not current [R8:S12b]. No form was read: every row is TO VERIFY against the current forms and the Issuer's checklist (TV12-01, TV12-03), and this mapping must not enable a `file` adapter (§3.4).

### 6.1 Device registration dossier

Of these fields the repositories hold only a nameplate gate parameter (`QWATT:protocol/gates.spec.json:23`) and a meter `id` and `class` (`QWATT:protocol/interval.schema.json:47-48`).

| Reported requirement | QWATT object or field (proposed) | Level |
|---|---|---|
| Registrant identity; in Chile a signed contract with the Issuer and the legal representative's powers, no older than 30 days [R8:S25] [R2:S62] | `org_` record; document objects | S |
| Registrant's Declaration (SF-02A); Owner's Declaration (SF-02C) where the registrant is not the owner, in Chile reported as Annex D [R8:S12] [R2:S62] | `decl_` records (§6.2) | S |
| Energy source, capacity in MW, commissioning date, number of generating units; commissioning letter; photographs, reported as unedited under the superseded Code v1.11 [R8:S12] [R8:S24] [R2:S62] [R2:S52] | `site_` attributes; device inventory; document objects | S |
| Meter identifiers; per installation in a group, meter identifier and type; sample metering evidence under Code v1.11 [R8:S12] [R3:S20] [R2:S52] | `dev_` make, model, serial; `mp_` type; a sample of the hourly export (§6.3) | S |
| Meter calibration report for non-settlement metering [R8:S14] | Calibration record (doc 06 §3.9, tier T3) | S |
| Single-line diagram of every point of generation and consumption behind the common connection [R8:S07] | Document object; measurement-point topology (doc 06 §3.5) | S |
| Public funding ever received [R8:S12] | `site_` declaration field (doc 08 §A.5, E-08) | S |
| Expected form of volume evidence; on-site consumers; other schemes the facility is registered under [R8:M1] | Evidence class (§6.2); `LOAD` measurement points; device claim status (§7) | M (from memory, TO VERIFY) |
| Production Group template (SF-02B); reported limits of 50 facilities and 5 MW in total, one technology, one country or issuer region; Issuers are reported as not required to support groups. The fact-checks did not settle whether both limits stand in v1.13 [R2:S51] [R3:S17] [R3:S20] (TV12-13) | `rbind_` with group scope and member list | S |
| Chile, on-site device serving one customer: sales invoices and customer contract [R2:S62] | Document objects, private | S |

The dossier holds personal and commercially sensitive documents. It will stay in private storage, out of public packages and off any ledger (ADR-020; TV12-18).

### 6.2 Production evidence per period

| Reported item of the issue request | QWATT source (proposed) | Level |
|---|---|---|
| Registered device identifier; for a group, facility names and meter identifiers matching the registration [R3:S19] | `rbind_` external identifier and member list | S |
| Production period, as a start date and an end date [R3:S21] | CTR `period_start`, `period_end` in UTC, half-open, with the local rendering (§6.4); form convention TV12-03 | S |
| Requested quantity in MWh, a field reported to take up to six decimals [R8:S13] [R3:S19] | Candidate quantity in Wh as a six-decimal string (§6.4) | S |
| Evidence class and supporting files [R8:S13] | `evidence_class` (below); CSV exports; evidence package reference (doc 09 §9.4) | S |
| Production Auditor section [R8:S13] | `decl_` auditor declaration, signed by the external `independent_auditor` | S |
| Issuing Declaration (SF-04A) with every request [R8:S14]; in Chile an Annex C is reported to accompany the issue form [R2:S62] | `decl_` issuing declaration, signed by the registrant | S |
| Chile: a declaration with each request that the electricity has not been and will not be submitted under another attribute tracking system [R8:S10] [R2:S44] | `decl_` no-double-registration declaration, per period (§7) | S |

| QWATT source of the quantity | Proposed `evidence_class` | Reported form class |
|---|---|---|
| Settlement or billing meter data from the distributor or CEN (T4) | `SETTLEMENT_METERING` | Settlement metering data |
| Dedicated class-declared generation meter (T2, T3) | `NON_SETTLEMENT_METERING` | Non-settlement metering data |
| Inverter-reported values (T1) | `DEVICE_REPORTED` | None; acceptance alone is not expected (TV12-02) |
| Invoices or transfer documents | `VOLUME_TRANSFER_DOCUMENT` | Measured volume transfer documentation |

The Issuer, not QWATT, decides the class under which a file is accepted. QWATT's own floor applies first (doc 08 §A.6): T3, or T2 with the Issuer's written acceptance for that device. T0 and T1 will never be exported for submission, and storage discharge will never be exported as production.

Declarations:

| Declaration | Reported form | Signer | Renewal | QWATT's part |
|---|---|---|---|---|
| Registrant's declaration | SF-02A [R8:S12] | Registrant | With each device registration, reported valid five years in Chile [R2:S62] (snippet-level, TO VERIFY) | Draft values from the dossier |
| Owner's declaration | SF-02C; Annex D in Chile [R8:S12] [R2:S62] | Plant owner, where it is not the registrant | As above | Draft values; doc 08 §A.5, E-13 |
| Issuing declaration | SF-04A [R8:S14] | Registrant | Every request | Period and quantity from the candidate |
| No-double-registration declaration | Chile, with each request; wording not read [R8:S10] [R2:S44] (TV12-09) | Registrant; in QWATT also the `attribute_owner` for the period (doc 08 §A.5, E-07) | Every production period, before handover | Blocks the handover if absent (§7.3); basis of `period_claim_status` |
| Auditor declaration | Production Auditor section of SF-04: the auditor is reported to sign that it has no material reason to doubt the evidence [R8:S13] | An external `independent_auditor`, never a founder (doc 11 §6.1, SOD-02). In some cases the settlement system operator is reported to be deemed the Production Auditor [R2:S51] [R2:S52] | Every request where one is required (TV12-02) | Gives the auditor the evidence package and offline verifier (doc 09 §9.2, §9.4), both CSV files, and the calibration and commissioning records |

QWATT will store each signed declaration as a `decl_` record with its hash, signer, key, scope and validity. It will not write the legal wording, which the scheme's forms fix, and it will sign for nobody: each signer holds its own key (doc 11 §4). A declaration is evidence of what was asserted and when, not of its truth (doc 08 §C.3).

### 6.3 Export formats

Common rules: comma-separated; UTF-8 without a byte-order mark; LF line ends; one header row; a field quoted where it contains a comma or a quote; decimal point; no thousands separator; no text field beginning with `=`, `+`, `-` or `@`; UTC instants as RFC 3339 with `Z`; half-open periods `[start, end)`. A sidecar manifest will carry the layout version, row count, column totals, the file's `sha256`, the `record_class` and the notices of doc 08 §B.7 (L-1, L-2, L-5).

`qwatt-production-period` v1, one row per candidate: `layout_version`, `record_class`, `ctr_id`, `registry_ref`, `external_device_id`, `site_id`, `measurement_point_id`, `measurement_point_type`, `period_start_utc`, `period_end_utc`, `site_time_zone`, `tzdata_version`, `period_start_local`, `period_end_local`, `evidence_start_utc`, `evidence_end_utc`, `agc_ranges_wh`, `quantity_wh`, `quantity_mwh`, `tail_in_wh`, `evidence_class`, `measurement_tier`, `review_status`, `package_id`, `package_sha256`, `declaration_ids`, `claim_status`, `claim_status_as_of`.

`qwatt-production-hourly` v1, one row per UTC hour from the hour that contains `evidence_start_utc` to the hour that contains `evidence_end_utc`: `external_device_id`, `measurement_point_id`, `hour_start_utc`, `hour_end_utc`, `approved_wh`, `in_candidate_wh`, `interval_count`, `expected_interval_count`, `data_status` (`COMPLETE`, `PARTIAL` or `NO_DATA`).

The two files must reconcile. A candidate is cut by counter positions, not by the clock, so its quantity is not the approved energy of its period. `approved_wh` is the number of positions the AGC crossed in the hour (doc 06 §5.6); `in_candidate_wh` is the part of them inside the candidate's ranges. Three equalities will be checked before the pack is signed (M-4):

1. the sum of `in_candidate_wh` equals `quantity_wh`;
2. for a candidate with one range, `in_candidate_wh` equals `approved_wh` in every hour except the first and the last;
3. the `in_candidate_wh` of the rows before `period_start_utc` sums to `tail_in_wh`, and no row after `period_end_utc` has any.

Illustration with the figures of doc 06 §5.7; no such site exists. Candidate K2 holds `[1000000, 2000000)`: 234,567 Wh approved on day 1 and 765,433 Wh on day 2. If day 2 is the declared period, `quantity_wh` is 1000000, `quantity_mwh` is `1.000000` and `tail_in_wh` is 234567. The first rows could read as follows. In the first hour 60,000 Wh belong to the earlier candidate, and the three rows sum to 234,567. The 535,568 Wh that day 2 approved beyond position 2,000,000 appear in `approved_wh` of the last rows and not in `in_candidate_wh`.

```text
hour_start_utc,hour_end_utc,approved_wh,in_candidate_wh,interval_count,expected_interval_count,data_status
2027-03-01T18:00:00Z,2027-03-01T19:00:00Z,150000,90000,12,12,COMPLETE
2027-03-01T19:00:00Z,2027-03-01T20:00:00Z,100000,100000,12,12,COMPLETE
2027-03-01T20:00:00Z,2027-03-01T21:00:00Z,44567,44567,12,12,COMPLETE
```

The `file` adapter will derive registry layouts from these two files. The only layouts read in full are REG-4's (F, [R8:F1]): a monthly file with Vintage `MM/YYYY`, month start and end as `MM/DD/YYYY` and Total MWh, and an hourly file with date, hour 1 to 24 and kWh, rejected if any hour is missing. A converter must therefore handle fixed field lengths, mixed units and completeness.

### 6.4 Number and time rules

- MWh is an export unit only. `quantity_mwh` is `quantity_wh` divided by 1,000,000, written with exactly six decimals and computed on integers: 1,234,567 Wh becomes `1.234567`, and 3,000,000 Wh becomes `3.000000`. The sixth decimal is 1 Wh, QWATT's lot resolution and the contract's (`soroban:README.md:64-66`). `quantity_wh` is authoritative: if the two columns disagree after a file has passed through other software, the file must be generated again.
- Spreadsheet software can change the form of numbers and dates when it opens a CSV, depending on its regional settings. This is a risk to test on the registrant's own software before the first handover, not a researched fact. The manifest totals make a silent change detectable.
- An issuance candidate takes whole MWh from the AGC position (doc 08 §B.2), so its `quantity_mwh` ends in `.000000`; the remainder stays as the free tail of the counter. The descriptor's `increment_wh` and `tail_rule` (§3.4) say whether the registry accepts this (TV12-04).
- Local dates will be derived from UTC with the stored zone and tzdata version. Where the site's zone changes its offset, a local day has 23 or 25 hours, so an hourly file in local time must be generated from UTC hours and checked for completeness. A period bound that a form states as a local date must be converted once, by the system, and shown in both forms. I-REC(E) core records are reported as time-stamped in UTC [R3:S17]; the convention of the form's date fields is TV12-03.

## 7. Duplicate submission protection and cross-registry status (proposed)

### 7.1 Three different duplicates

| Duplicate | Control | Reach |
|---|---|---|
| The same message delivered twice | Delivery key (§5.3) | Complete, within QWATT |
| The same energy handed over twice by QWATT | Range exclusion over positions, with the claim key as its label (§5.3). REG-1's reported rule against overlapping periods is a second barrier outside QWATT's control | Complete within QWATT for requests that pass through it. A request the registrant lodges directly is seen only at the next reconciliation (§4.5) |
| The same energy submitted to two schemes, one outside QWATT's view | Declarations, public checks where they exist, fail-closed status | Partial; QWATT cannot prevent it |

Cross-registry prevention needs cooperation between registries (doc 08 §C.4). The controls found in practice are declarations, contracts, issuer checks, registry-to-registry agreements and residual-mix accounting [R8:S07] [R8:S10] [R8:F1] [R8:S56]. In Chile registrants are reported to choose between I-REC(E) and RENOVA for the same generation, by signed declaration, with penalties in the Issuer's adherence agreement; no technical interlock was found (snippet-level, TO VERIFY) [R8:S10] [R2:S44].

### 7.2 Claim-status fields

`device_claim_status` will be a set per binding scope (measurement point or group): the schemes the device is registered in, or `NONE_DECLARED`, or `UNKNOWN`.

`period_claim_status` will be held for each measurement point on the site's generation basis (doc 08 §A.5, E-12) as half-open UTC ranges, so that any window can be tested; a window not wholly covered by a current basis reads `UNKNOWN`. Each range holds one or more of these values, `NONE_DECLARED` only alone:

- `NONE_DECLARED`: a current declaration states the period is claimed under no scheme.
- `IREC_E`, `RENOVA`: requested, issued or traced under that scheme.
- `ERNC_QUOTA`: used for the statutory quota, including a transferred art. 149 quáter certificate. Green-e's standard for Chile is reported to exclude generation counted toward the ERNC requirement [R3:S65].
- `OTHER_SCHEME`: named in free text; HuellaChile is reported to list Green-e and Pulse beside I-REC and RENOVA [R8:S38] [R2:S34].
- `CARBON_PROJECT`; `CONTRACTUAL_CLAIM` (attributes conveyed to a buyer by contract without a certificate).
- `UNKNOWN`: no current basis.

Each value carries its basis (a declaration, an external confirmation or a recorded registry check), an as-of time and a valid-until time. An expired basis reads as `UNKNOWN`. More than one value on a range is how a detected double claim is recorded; doc 08 §C.3 (DC-06) uses the same definition.

A claim known for another measurement point of the same site will be recorded against every generation-basis point of that site for the same period, because it concerns part of the same generation: a distributor's certificate for injections at `POC_EXPORT` (art. 149 quáter) overlaps what `GEN_AC` measured. It then blocks the whole period. That is conservative; QWATT proposes no rule for certifying only the self-consumed share (TV12-12).

### 7.3 Rules

1. `UNKNOWN` at device or period level must set `certificate_eligibility = UNDETERMINED`, treated as ineligible (doc 08 §A.6, IC-01, and C.7): no candidate, no handover.
2. A period with any value other than `NONE_DECLARED` must not be handed to a different scheme (doc 08 §A.6, IC-02).
3. A device registered in two schemes will be accepted only where both allow it and the periods are disjoint. The granularity of the reported choice between I-REC(E) and RENOVA is TV12-10.
4. The no-double-registration declaration must be renewed for every period before handover.
5. Claim status must be evaluated again inside the handover transaction (X-05), which also records the target scheme's value for the period, so that two handovers of one period to two schemes cannot both commit. After X-08 that value is removed, and rule 4 applies again before any new handover.
6. Once Wh are in a CTR at `PENDING_EXTERNAL_ISSUANCE` or later, any evidence statement about them must cite the CTR and name the external scheme (doc 08 §B.7, L-6).
7. The I-REC Code is reported to bar issuance where another certificate or similar instrument exists for the same unit of electricity [R8:S07]. Whether a QWATT evidence statement, an anchor or a unit of the testnet contract would count as one, or as another attribute tracking system under the Chile declaration, depends on wording nobody read (TV12-09). Until that is answered, no `retire` call on the testnet contract will be made for a period that is in an issuance candidate or handed to an external scheme (doc 08 §B.8).

### 7.4 What public registry data can show

| Registry | Public check found | Limit |
|---|---|---|
| REG-1 | Verification of a Redemption Statement by QR code and verification key [R8:S15] | Shows a statement is the registry's. A public device or issuance list: TV12-07 |
| REG-2 | None found | TV12-11 |
| REG-3 | The statute calls the registry public (F, mirror [R1:F6]) | What is published per generator: TV12-12 |
| REG-4 | A Public Generator Report, described as "data that is important to verify Generators have only been registered in one tracking system" (F, [R8:F2]); registrants attest that the unit "is not registered in any other Registry" (F, [R8:F1]) | A precedent only; not applicable to Chile |

A check that finds nothing is not evidence of absence: it will be recorded with its date and must never change `UNKNOWN` to `NONE_DECLARED` without a declaration. QWATT's controls prevent double counting within QWATT only.

## 8. Errors, outages and credentials (proposed)

### 8.1 Error taxonomy

Codes follow the existing convention of namespaced reason codes, where an emitted but unregistered code fails the test suite (`QWATT:protocol/reasons.json:3`). The namespace `registry.` is proposed. Only the two classes marked "retry" will be retried automatically.

| Code | Meaning | Effect |
|---|---|---|
| `registry.validation_rejected` | Content rejected by the registry or Issuer | Submission `REJECTED` |
| `registry.referred_more_information` | More information requested | Submission `REFERRED` |
| `registry.auth_failed` | Login or key refused | The credential holder acts; no state change |
| `registry.not_found` | Device or certificate identifier unknown to the registry | `CONFLICT` if a read export covers the object; otherwise `UNKNOWN` |
| `registry.duplicate_submission` | Period or volume reported as already submitted | Outcome `DUPLICATE`; `CONFLICT` |
| `registry.partial_issuance` | Issued for less than requested | Outcome `PARTIAL`; split, then X-07 for the issued part (§5.6) |
| `registry.quantity_exceeds_request` | Issued for more than requested | `CONFLICT`; positions not extended (§5.6) |
| `registry.identifier_already_bound` | Certificate identifiers overlap those of another CTR | `CONFLICT` |
| `registry.rate_limited` | Too many calls | Retry after the stated wait |
| `registry.unavailable` | Portal or API down, server error, maintenance | Retry until the deadline; then `UNKNOWN` |
| `registry.timeout_no_response` | No confirmation inside the time limit | `UNKNOWN` |
| `registry.confirmation_unreadable` | File illegible or not parseable | Stays `PENDING` until its limit; new upload requested |
| `registry.confirmation_duplicate`, `registry.confirmation_stale` | Content already ingested; document older than the last accepted confirmation | Kept as evidence; no state change |
| `registry.confirmation_out_of_order` | A document for a later state arrived before the one that precedes it | Stored; `CONFLICT` until the missing document is accepted (§5.1) |
| `registry.confirmation_mismatch` | Identifier, period or quantity differs from the mirror | `CONFLICT` |
| `registry.confirmation_refuted` | The registry's verification route denies the document | Not accepted; `CONFLICT`; QWATT dispute |
| `registry.credential_in_upload` | An upload shows a password, key or session identifier | Quarantined; holder asked to change it |
| `registry.format_version_unknown` | Form or export layout differs from the mapped version | Export blocked until the mapping is updated |
| `registry.descriptor_unconfirmed` | A descriptor entry the operation depends on is not confirmed | P-3 `UNDETERMINED`; handover blocked |
| `registry.declaration_missing_or_expired` | A required declaration is absent or out of date | Handover blocked |
| `registry.capability_not_supported` | Operation not available through this adapter | Falls back to `manual` |
| `registry.deadline_at_risk` | A handover would miss TL-6, or a hold is open on energy near a deadline | Warning to operator and registrant |

For an `api` adapter the classes will map from the protocol's own codes; REG-4 documents the pattern (F, [R8:F2]): 400 and 422 validation, 401 and 403 authorisation, 404 not found, 429 rate limit, 500, 503 and 504 unavailable.

### 8.2 Outages

- Registry unavailable: rows will stay in the outbox, no CTR state changes, retries follow §5.4, and at the deadline the status is `UNKNOWN`.
- Ambiguous failure (a request may or may not have been recorded): the request must not be sent again first. Read status (P-10), or ask the account holder to check the registry and upload an export.
- Registry available again: reconcile (§4.5) before any new handover.
- Account holder unreachable: reminders, escalation, then `UNKNOWN`. QWATT will not act in the account holder's place.
- QWATT outage: the outbox is in PostgreSQL and confirmations are in object storage under object lock; on restart the dispatcher resumes and the keys of §5.3 absorb repeats.

In every case success must never be assumed, and a confirmation must never be reconstructed from memory, a message thread or an expectation.

### 8.3 Registry credentials

1. Registry accounts, logins and API keys belong to the registrant or participant (doc 11 §7, KC-09). With the `manual` and `file` adapters QWATT will store no registry credential.
2. No QWATT staff member will log into a registry with another party's login. Whether registries offer delegated users for a service provider is TV12-05.
3. An `api` adapter may be enabled only with a key issued for a named function, either to the account holder with written delegation to QWATT or to QWATT under a granted role. REG-1 is reported to issue one key per user function [R8:S02].
4. A key held by QWATT will be kept in the operator's secret store (doc 11 §7, KC-10), outside the database, encrypted at rest and scoped per account holder; never in a repository, log, evidence package or ledger entry. Each use will be logged by key identifier, and the account holder revokes the key at the registry.
5. In V1 QWATT will make no transfer or redemption call under any adapter: those acts dispose of the attribute owner's property.
6. Evidence is published today to public repositories on GitHub (`QWATT:ops/outside-check.js:15-20`; `QWATT:ops/watch.js:270`). No registry credential, dossier document or account export may be placed there (ADR-020). Uploads are screened for credentials (§4.2).

## 9. Prerequisites, status and open questions

### 9.1 What each integration would require before any engineering starts

Fees are as reported, with their level. No engagement has started on any row. The last column lists the open points that must be answered, in writing by the party named in §9.3, before engineering on that row begins.

| Integration | Agreements | Roles | Accreditation or approval | Fees as reported | Open points first |
|---|---|---|---|---|---|
| REG-1, manual support of a registrant | Service agreement between QWATT and the site owner, covering a warranty, a duty to notify direct requests, an audit right and consent to share account exports (doc 08 §D.2, TV08-17); the registrant's contract with the Issuer and its annexes [R2:S62] | Registrant: the site owner or its appointee. A Production Auditor where evidence is not settlement data, engaged by the registrant | None for QWATT. The device needs the Issuer's approval | To the registrant, per the Issuer's FAQ headed as 2024 rates: registration EUR 300 below 1 MW, EUR 500 from 1 to below 3 MW, EUR 1,000 from 3 MW; issuance EUR 0.025 per MWh, EUR 0.035 for self-consumption [R2:S62] (S; not reproduced by the fact-check, TO VERIFY). A Production Auditor's fee was not found | TV12-01 to TV12-04, TV12-06, TV12-08, TV12-09 |
| REG-1, mirror of redemptions | The participant's consent to share statements | Participant: the buyer or attribute owner | None for QWATT | To the participant: account opening EUR 500, EUR 2,000 a year, redemption EUR 0.06 per MWh [R2:S53] [R2:S79] (S; reported, not reproduced, memo version TO VERIFY) | TV12-06, TV12-07, TV12-14 |
| REG-1, API for a registry user's own account | API terms with the Registry Operator; written delegation from the account holder; one key per function | The account holder | Reported as available without Platform Operator accreditation [R8:S02] [R8:S03] (S; TO VERIFY in the 2026 guidance) | Not established. API charges and 2027 figures reported by one stream [R8:S08] [R8:S09] were not reproduced by the fact-check, and no figure is given here | TV12-05 |
| I-TRACK Platform Operator | Preliminary Report Form; Platform Operator Accreditation Agreement | A platform offered to other users; downstream of issuance, by inference from the role definition | Accreditation by I-TRACK, reviewed periodically and revocable; described as confirming compliance, not endorsing quality [R8:S04] | Reported: EUR 15,000 in year one, EUR 5,000 a year after, from 1 January 2026 [R8:S04] [R3:S3] (S; reported, not read at the source, TO VERIFY) | TV12-15 |
| I-TRACK Verification Label | Unknown | Labelling Authority | Foundation Board approval, not accreditation [R8:S19b]. The first approved label is reported to be REDEX's, for devices under 250 kW [R8:S19] [R8:S19c] | Unknown | TV12-15 |
| REG-2 and REG-3, claim-status mirror | The site owner's consent to share its records | None found for a third party | None available | REG-2 reported free to users [R8:S36] [R2:S7] (S) | TV12-10 to TV12-12 |
| CEN public data | Terms of the public API | Key holder | None known | Unknown | TV12-17 |
| REG-4 to REG-7 | Nothing proposed. REG-4 would need Board approval for a generator outside North America and a General Subscription (F, [R8:F1] [R8:F2]) | n/a | REG-7 would need an accredited issuer as partner | Not researched | None |

### 9.2 Status table

Only row IO-01 exists in code. Phases are proposals; doc 16 prevails. IO-04 is placed in Phase 1 and a paper walk-through of §4.1 in Phase 3, ahead of Phase 6, because fail-closed eligibility needs claim status from the first pilot site (TV12-25).

| Ref | Capability | Status | Phase |
|---|---|---|---|
| IO-01 | Contract-against-anchor reconciliation (RECONCILED, PENDING, BROKEN); vocabulary reused here | `Implemented and tested` on synthetic archives (`QWATT:ops/reconcile-v3.test.js:2`) | Existing |
| IO-02 | `RegistryPort`, capability descriptors, outbox, delivery key, claim key and range exclusion | `Proposed` | 6 |
| IO-03 | `manual` adapter, confirmation intake, second-person checks | `Proposed` | 6; paper walk-through with one site owner in 3 |
| IO-04 | Claim-status fields and declaration records | `Proposed` | 1 |
| IO-05 | Device dossier and production-period exports | `Proposed` | 2 |
| IO-06 | External sync status with `UNKNOWN` failing closed | `Proposed` | 6 |
| IO-07 | Periodic registry reconciliation; claim-status mirror of REG-2 and REG-3; public registry checks | `To verify` (TV12-06, TV12-07, TV12-11, TV12-12) | 6 |
| IO-08 | `file` adapter in a registry's layout; acceptance of QWATT exports by an Issuer or Production Auditor | `Requires external integration` | 6 |
| IO-09 | `api` adapter for REG-1 | `Requires regulatory or registry authorization` | After 6 |
| IO-10 | I-TRACK Platform Operator role | `Requires independent accreditation` | 7, assessment only |
| IO-11 | I-TRACK Verification Label | `Requires regulatory or registry authorization` | 7, assessment only |
| IO-12 | Issuer-confirmed descriptor for REG-1: increment, tail rule, period rule, deadline rule (§3.4) | `To verify` (TV12-04, TV12-08) | 0 for the questions; 6 before the first handover |

### 9.3 TO VERIFY

| ID | Question | Who can answer |
|---|---|---|
| TV12-01 | Is SCX the current I-REC(E) Issuer for Chile? Its device and issuance checklists, tariff and service times | I-TRACK issuers page; SCX |
| TV12-02 | Evidence accepted without settlement data (behind-the-meter, net-billing, PMGD): meter class, calibration, file format; who may be Production Auditor, when the auditor acts and at what cost | SCX |
| TV12-03 | Current versions and fields of SF-02, SF-04 and the Chile annexes; date and local-time conventions for period bounds | Registry document library; SCX |
| TV12-04 | Smallest issue increment; whether quantities below 1 MWh are accepted; whether a request may include a tail produced in an earlier period; if neither, how period remainders are to be treated | Registry user guides; registry helpdesk; SCX. Docs 06 and 08 for the position rule |
| TV12-05 | API terms for a registry user's own account (functions, contracts, fees, sandbox, endpoint reference); whether a service provider may be a delegated user, a read-only user or a key holder | I-TRACK secretariat; Registry Operator |
| TV12-06 | Exports an account holder can take from the registry, and formats; whether pending issue requests and a reserved or encumbered state are visible | Registry helpdesk; any registrant |
| TV12-07 | Is there a public device or issuance list for I-REC(E)? How does a third party verify a Redemption Statement, and is there any such route for an issuance confirmation or an account export? | Registry Operator |
| TV12-08 | Residual Mix Deadline dates in force; whether they bind the request or the issuance; any tighter window of the Issuer for Chile | I-TRACK; SCX |
| TV12-09 | Wording of the Chile per-request declaration and of the Code rule on other instruments; whether a QWATT evidence statement, anchor or testnet unit falls under either | SCX; I-TRACK; Chilean counsel |
| TV12-10 | Granularity of the choice between I-REC(E) and RENOVA; whether CEN and the Issuer exchange data | SCX; CEN |
| TV12-11 | RENOVA: eligibility of PMGD, net-billing and behind-the-meter generation; any API, export or third-party role; certificate format; public data | CEN |
| TV12-12 | ERNC registry: what is published per generator and in what form (page, file or API); whether art. 149 quáter certificates are listed; whether quota use, or such a certificate for injections, restricts voluntary issuance for the same MWh or for the self-consumed share; official statute text | CEN; CNE; BCN; Chilean counsel |
| TV12-13 | Production Group limits in the Code in force (v1.13 of 12 June 2025 is the latest found [R8:S07] [R3:S17]); whether the Issuer for Chile supports groups; how one issuance for a group is identified | I-TRACK; SCX |
| TV12-14 | Registry terms on publishing external certificate identifiers and on any further instrument derived from I-REC(E) | Participant standard terms; I-TRACK |
| TV12-15 | Platform Operator and Verification Label: criteria, process, fees; whether either is needed for the role proposed here | I-TRACK secretariat |
| TV12-16 | Does the residual factor of Resolución Exenta 61 of 2026 deduct I-REC(E)-certified generation as well as RENOVA-traced generation? [R8:S37] [R2:S17] | Ministry of Energy |
| TV12-17 | CEN public data: licence, key eligibility for parties that are not coordinated entities, redistribution | CEN |
| TV12-18 | Lawful basis and retention for dossier documents containing personal data | Chilean counsel |
| TV12-19 | Format of certificate identifiers: enumerable ranges or opaque references; how a partial transfer or redemption splits them | Registry user guides; registry helpdesk; any registrant |
| TV12-20 | Settled in Version 1: doc 05a §4.1, §4.5 and §4.6 adopt the prefixes `rbind_`, `rsub_`, `xconf_`, `decl_`, `rrec_`, the external sync status (`external_sync_status`) and the range exclusion constraint (`position_claim`) unchanged. Remaining: whether doc 15 keeps them | Founders at the doc 15 revision |
| TV12-21 | Settled in Version 1 by doc 08: §B.4 rule R-1 (one document may evidence two transitions where it states both facts), §B.4 rule R-2 (a quantity above the request moves nothing and sets `CONFLICT`), and §C.3 DC-06 (a set of claim values per generation-basis point and range). Remaining: review of these rules | Docs 14 and 15 |
| TV12-22 | Display names. `platform_operator` reads like the I-TRACK role Platform Operator: the identifier stays, and prose writes "QWATT as platform operator" and "I-TRACK Platform Operator (an accredited role QWATT does not hold)" (doc 11 §2); a different display name is open. RECONCILED, PENDING and BROKEN name two different reports (contract against anchors today; the registry reconciliation run of §4.5, which doc 05 §9 shows as a separate entity), and `RECONCILED` is also an interval state (doc 06 §5.2): distinct display titles are open | Founders at the doc 15 revision |
| TV12-23 | The I-TRACK and issuer pages on which the fact-checks found the Residual Mix Deadline are in no source register: read them and add them | Doc 19; I-TRACK; SCX |
| TV12-24 | The Issuer's actual fees for Chile. The wording is settled for the document set: a reported fee figure is quoted only as "reported, not reproduced, TO VERIFY" and is used in no cost reasoning (docs 03, 03a, 04 and 12 follow this; doc 13 §10.2 lists costs to obtain as quotes and gives no figure) | SCX for the figures |
| TV12-25 | Phases of IO-04 (Phase 1) and of the paper walk-through (Phase 3) | Doc 16; founders |
| TV12-26 | Only if Phase 8 considers other markets: the unknown cells of REG-5 to REG-7 in §2 (account-holder APIs and exports, evidence and statement formats, the GATS API consent terms) | PJM EIS; AIB and the national issuing bodies; EnergyTag and its accredited issuers |
