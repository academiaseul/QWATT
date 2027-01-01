# 21 · Process diagram: from a meter reading to a certificate issued by someone else

| | |
|---|---|
| Document type | One diagram and its reading notes. It restates doc 15 and doc 03a and decides nothing |
| Status | Added on 2027-01-01 at the founders' request |
| Study date | 2026-12-30 |
| Basis | Doc 15, sections 1 to 13 (CH-02, §5.3, §10); doc 03a §2; doc 08 §B.7 |
| Authorship | Drafted by an AI system on the founders' brief. Not reviewed by any person outside QWATT (README.md, section 1). May not be cited as third-party assurance. |

## 1. What the diagram shows

QWATT issues no certificate. Under Version 2 it will produce an evidence package about what one meter measured. A renewable electricity certificate exists only in a registry, where an Issuer creates it under a scheme's rules at the request of a Registrant (doc 08 §B.7). The diagram puts the two processes side by side and marks the one link between them, which is not built and has not been asked of any Issuer.

Three things limit how to read it:

- **The left side is proposed.** Nothing of Version 2 is built. What runs today is a prototype on Stellar testnet with simulated energy (doc 02).
- **The right side is reported, not read.** The roles and steps are those that search summaries report for I-REC(E), the scheme reported as open to issuance in Chile. No scheme text was opened (snippet-level, TO VERIFY; doc 03a §2) [R3:S2] [R3:S6] [R3:S17] [R3:S22].
- **A certificate is not a carbon credit.** It records an attribute of one megawatt-hour of generation. It is not an emission reduction and cannot be used as one (doc 07 §2).

## 2. The diagram

```mermaid
flowchart TD
  subgraph QW["QWATT, Version 2: proposed, nothing built"]
    A1["1 Meter accumulates energy in its register"]
    A2["2 Gateway reads the register and signs each segment"]
    A3["3 Ingestion stores the bytes unchanged"]
    A4["4 Intervals from register differences, fourteen rules, holds"]
    A5["5 Lot proposed by one founder, approved by the other"]
    A6["6 Daily checkpoint, second anchor, copy to the holder"]
    A7["7 Evidence package, with the owner's signed declaration"]
    A1 --> A2 --> A3 --> A4 --> A5 --> A6 --> A7
  end

  OWN["Site owner"]
  REV["Whoever checks the owner's own reporting"]

  subgraph EX["Outside QWATT: a scheme's registry, as reported for I-REC(E)"]
    B1["8 Registrant registers the production facility with the Issuer"]
    B2["9 Registrant sends an issue request for one period, with measurement evidence"]
    B3["10 Production Auditor verifies the measured volume, where required"]
    B4["11 Issuer checks the request"]
    B5["12 Certificates issued into the Registrant's account in the registry"]
    B6["13 Transfer to a Participant's account"]
    B7["14 Redemption for a named beneficiary and period"]
    B1 --> B2 --> B3 --> B4 --> B5 --> B6 --> B7
    B4 -->|"referred or refused"| B2
  end

  A7 -->|"delivered to the owner: BUILD NOW"| OWN
  OWN -->|"own reporting, model B1"| REV
  OWN -.->|"evidence for a Registrant, model B2: hypothesis, no code, behind EG-2 then EG-8"| B2
  OWN -->|"contracts a Registrant, or is one"| B1
```

## 3. Reading notes, step by step

| Steps | Who acts | Standing in this study |
|---|---|---|
| 1 to 7 | The meter, the gateway, QWATT's software and the two founders | Proposed (doc 15 §5.3). The package shows what was recorded and that later changes are detectable. It does not show that the meter was right |
| Delivery to the owner | QWATT | BUILD NOW. The owner can export the site's data and leave at any time (doc 15, CH-02) |
| Owner to its own checker | The site owner | Model B1: evidence for the owner's own self-generation reporting |
| Owner to a Registrant (dashed) | The site owner | Model B2: a hypothesis with no code. Whether an Issuer accepts such evidence, and in what form, is one of the five questions of EG-2. Nobody has been asked |
| 8 to 12 | Registrant, Production Auditor, Issuer, registry | Outside QWATT. QWATT holds none of these roles and has applied for none (doc 03a §2) |
| 13 and 14 | The account holders | Outside QWATT. QWATT does not transfer or redeem, and Version 2 keeps no record of either (doc 15, CH-02) |

## 4. What the owner declares, and what QWATT cannot see

For each lot period the site owner signs one of three statements: no claim on this generation has been or will be made in any scheme; a claim is or will be made in the scheme named; or not stated. QWATT records the statement and repeats it in the package. It computes no eligibility.

QWATT cannot detect a certificate issued elsewhere for the same energy. Nothing in Version 2 addresses double counting outside QWATT (doc 15, CH-02). Whether a Registrant's own declaration to the Issuer allows a separate evidence record for the same energy is part of EG-2.

## 5. Words

A QWATT record is called an evidence package or, in today's prototype, a statement (*constancia*). It is never called a certificate, a credit, an offset or a guarantee of origin. Issue, transfer and redeem name acts of the outside parties in steps 12 to 14 (doc 08 §B.7).
