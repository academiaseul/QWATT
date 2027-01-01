# 05a · Engineering Specification — Version 1

| | |
|---|---|
| Document type | Proposed design, Version 1 |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Reviewed in doc 14 and revised in doc 15. Where they differ, doc 15 prevails. |
| Version 2 disposition | Sixteen-module server, its schema, HTTP interface and sign-in stack are withdrawn or deferred. Doc 15 §5.4 defines the build: five modules, 19 tables, a command-line tool. See doc 15. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

## 1. Scope, reading rules and scale assumptions

### 1.1 Scope and relation to doc 05

This document is the engineering half of the brief's §8. It specifies the database schema, the API, the event schema, authentication, the technical authorization matrix, the repository structure, the technology stack, testing, deployment, backup and recovery, observability and incident response.

Doc 05 owns the diagrams of system context, containers, components, data flows, trust boundaries and sequences, and Layer 14. They are not redrawn here. This document carries two diagrams of its own: the physical schema (4.9) and the deployment (11.2). The state machines belong to doc 06 §5.2 and doc 08 §B.3; the schema here stores their states and does not redefine them.

Everything below is proposed unless a sentence says "today". Nothing in this document has been built. SQL, JSON and trees are specification sketches, not production code.

### 1.2 Reading rules

- Repository facts are cited as `QWATT:path:line` or `soroban:path:line`.
- External facts carry a register citation. Of the 666 registered sources, 117 were fetched and read, 531 were seen only as search-result snippets and 18 are from memory; the primary sites of the schemes, standards bodies and Chilean authorities could not be opened. The Stellar facts used here are from fetched documentation or live testnet reads unless marked otherwise.
- Statements about general-purpose software (PostgreSQL, Node.js, S3-style object storage, OpenID Connect, WebAuthn) are the study team's engineering knowledge. No source for them is in the study's register. The features the design depends on are listed in TV05a-02 to TV05a-06 and TV05a-13, and each must be confirmed against the documentation of the version chosen before it is relied on.
- No version number is stated for a product unless the repository pins it. Section 3 gives a version policy instead.
- Unresolved points are numbered TV05a-nn (section 16.2).

### 1.3 What exists today

| Aspect | Today | Evidence |
|---|---|---|
| Store of record | Files in directories, published to two public GitHub repositories; no database | Doc 02 §2; `QWATT:ops/deploy/env.example:23`, `:39` |
| Services | Six systemd units on two hosts, plus three for the relay and event archive | `QWATT:ops/deploy/qwatt-live.service:1`; `QWATT:ops/deploy/instaward-2/qwatt-relay-proposer.service:1`; `QWATT:docs/RUNBOOK.md:10-14` |
| Hosts | One VPS at DigitalOcean for the proposer; one founder's own computer (Windows, WSL2) for the verifier and the watchdog | `QWATT:docs/DELIVERABLE-3-EVIDENCE.md:67-68` |
| Site hosting | Static pages with a Vercel configuration and no build step | `QWATT:vercel.json:1-5` |
| Language and runtime | JavaScript on Node.js; CI pins 24.14.1; the anchor package asks for 18 or later, the relay for 20 or later | `QWATT:.github/workflows/conformance.yml:24`; `QWATT:anchor/package.json:15`; `QWATT:relay/package.json:15` |
| Protocol core | Canonical JSON, SHA-256 and Merkle root with no dependency | `QWATT:protocol/evidence.js:17` |
| Authentication | None on the HTTP adapter, which listens on loopback | Doc 06 §4.2 |
| Tests | 719 cases in 29 files on simulated, faked or public-dataset input; `main` unprotected | Doc 02 §5 |
| Secrets | Keys are stellar-cli identities on the host that uses them, in plain-text files; none in environment files | `QWATT:docs/RUNBOOK.md:19-24`, `:48-50` |
| Monitoring | A watchdog on the verifier host and an outside check started by GitHub's scheduler | Doc 02 §6 |

Status of all of the above: `Implemented but not independently verified`, on simulator input. No physical meter has been read.

### 1.4 Scale assumptions

These are assumptions, not measurements. Row sizes in particular must be measured in `ENV-A` before any capacity decision (TV05a-01).

| ID | Assumption | Value | Basis |
|---|---|---|---|
| SC-1 | Devices that deliver readings, per site | 2 (class-declared meter, inverter) | Minimum pilot hardware, doc 06 §3.10 |
| SC-2 | Channels per device | 2 (energy register, power) | Doc 06 §4.4: one reading per channel |
| SC-3 | Poll period | 60 s | Assumption. Doc 06 leaves the period to the device profile |
| SC-4 | Slot length | 300 s | Doc 06 §5.4, N-1 |
| SC-5 | Interval series per site | 2 (primary, second source) | Doc 06 §5.5, RC-1 |
| SC-6 | Rule decisions per primary interval | 30 | Assumption. Doc 06a defines 32 deterministic rules and 5 detectors; not all apply to each subject |
| SC-7 | Evidence-log entries per site per day | 600 | Assumption: readings and intervals enter as object sets (doc 09 §5.6), one set per 5 minutes each, plus lot, device and registry events |
| SC-8 | Stored bytes per row, indexes included | Reading 400; interval 600; decision 300; log entry 700 | Assumption, to be measured |
| SC-9 | Raw evidence per reading in object storage | 250 bytes | Assumption: share of a signed spool segment |

Arithmetic:

```text
readings per device per day   = 2 channels × 86,400 s / 60 s          = 2,880
readings per device per year  = 2,880 × 365                           = 1,051,200
readings per site per year    = 2 devices × 1,051,200                 = 2,102,400
intervals per site per year   = 2 series × 288 slots × 365            = 210,240
decisions per site per year   = 288 × 30 × 365                        = 3,153,600
log entries per site per year = 600 × 365                             = 219,000
checkpoints per year          = 24 × 365 (hourly, doc 09 §5.6)        = 8,760, whatever the number of sites

database bytes per site-year  = 2,102,400 × 400 + 210,240 × 600 + 3,153,600 × 300 + 219,000 × 700
                              = 840,960,000 + 126,144,000 + 946,080,000 + 153,300,000
                              = 2,066,484,000 bytes, about 2.07 GB
raw evidence per site-year    = 2,102,400 × 250 = 525,600,000 bytes, about 0.53 GB
```

| Quantity | Pilot: 1 site | 10 sites | 100 sites |
|---|---|---|---|
| Devices | 2 | 20 | 200 |
| Readings per day | 5,760 | 57,600 | 576,000 |
| Mean ingest rate | 0.07 per second | 0.67 per second | 6.7 per second |
| Reading rows per year | 2,102,400 | 21,024,000 | 210,240,000 |
| Reading rows per monthly partition | about 175,000 | about 1,750,000 | about 17,500,000 |
| Interval rows per year | 210,240 | 2,102,400 | 21,024,000 |
| Decision rows per year, one row per decision | 3,153,600 | 31,536,000 | 315,360,000 |
| Database growth per year | about 2.1 GB | about 21 GB | about 207 GB |
| Raw evidence growth per year | about 0.5 GB | about 5.3 GB | about 53 GB |

Three consequences:

1. At 100 sites the mean write rate is under seven readings per second. Throughput does not justify a message broker, a stream processor or a separate time-series store (ADR-002, ADR-003).
2. Decision records, not readings, are the largest table if every decision is one row. Section 4.4 proposes storing passed decisions as a set root, which removes most of that volume. Doc 06a owns the record and must confirm the reduction (TV05a-15).
3. The poll period dominates. At 10 s every reading figure is six times larger: 1,261,440,000 rows and about 505 GB a year at 100 sites for readings alone. That is the point at which compression or a time-series extension would be evaluated again (4.8).
4. Every log entry carries a signature of the service key (doc 09 §5.6). SC-7 therefore means 219,000 signing operations per site-year and 21,900,000 a year at 100 sites, about 0.7 per second. The rate limit and the price per operation of the key service are part of TV05a-03, and section 4.7 keeps the signing call outside the database transaction.
5. The arithmetic leaves out the audit log, the outbox, the idempotency store, the signature envelopes and the unpartitioned key relations (`reading_key`, `interval_current`). They are measured in the load test (TV05a-01), not assumed small.

## 2. Architecture style

### 2.1 Options

| Criterion | A. Present pipeline: files, public repositories, per-step services | B. Modular monolith on one database | C. Microservices |
|---|---|---|---|
| Invariants that need one transaction (lot approval with its counter update, doc 06 §5.3 L-3; one position, one claim, doc 07 AL-5) | Not expressible. A file feed has no transaction; uniqueness is checked by reading the whole feed | One PostgreSQL transaction with a row lock and exclusion constraints | Need distributed transactions or sagas across services, with compensation logic for every failure |
| Corrections, disputes, versions | Absent today (doc 02 §12, rank 6); a published git history cannot be withdrawn | Rows with supersession links | As B, but spread over stores |
| Confidential data | Evidence is public by construction (doc 02 §12, rank 14) | Access control at the API and row-level security | As B, repeated per service |
| Operating load for two people | Low: nine units, no database. One founder's computer is a single point of failure (doc 02 §6) | One application, one database, one object store, plus the parts of 2.3 that must stay separate | One deployment pipeline, schema and on-call surface per service |
| Independent testability of layers | Good at file boundaries: each step can be re-run on the feed | Module interfaces and the shared protocol core; conformance vectors per module | Good in isolation; integration tests need the whole fleet |
| Verification by outsiders | Strong: anyone re-derives from public files | Kept: packages and the public feed are files; no server is in the trust path (doc 09 §5.10) | Same as B |
| Failure modes | Git push conflicts; scheduler delays; no back-fill (`QWATT:live/run.js:43-45`) | Database outage stops writes; gateways spool (doc 06 §4.3) | Partial failure between services; ordering and duplication between queues |

### 2.2 Decision

**A modular monolith (ADR-002).** One server codebase, one PostgreSQL database per environment (ADR-003), one object store (ADR-004). The present pipeline's strongest property is kept: everything a third party checks is a published file, verified by code that needs no QWATT server (ADR-023). Its weakest properties are replaced: no transactions, no correction path, no confidentiality.

Microservices are not proposed. No module has a load, a release cadence or a team that differs from the others. The option is evaluated again only under the conditions of section 15, row ADR-002.

### 2.3 What is deliberately not inside the monolith

The trust model, not scale, forces these separations.

| Part | Why separate | Runs where |
|---|---|---|
| Gateway agent | It is at the site, works offline, and holds the device key | Site |
| Second operator service | It must recompute a checkpoint from published files, on another host with another person's key (doc 09 §5.6; doc 11 §3) | Second host, other holder |
| External anchor signer's tooling | A custody function outside QWATT (doc 11 SOD-06) | The holder's own device |
| Offline verifier and browser pages | No QWATT server may be in the trust path | The verifier's machine; static hosting |
| External liveness check | A monitor must not die with what it watches | Outside both hosts (13.4) |
| The testnet contract and its relay | Off the critical path (ADR-011) | As today, until decommissioned (doc 09 §4.2) |

### 2.4 Modules and the interaction rule

| Module | Owns | Layer |
|---|---|---|
| `party` | Organisations, persons, role assignments, relationship declarations, accreditation records | 12 |
| `asset` | Sites, configuration versions, devices, measurement points, channel assignments, device events | 1 |
| `ingest` | Raw evidence objects, spool segments, readings, idempotency keys, uploads, connectors | 2 |
| `energy` | Intervals, normalisation, reconciliation reports, batches | 4 |
| `validation` | Rule sets, parameter sets, decisions, quarantine cases, holds | 3 |
| `lots` | Counters, lots, lot slots, approvals, corrections, position claims | 4 |
| `disputes` | Dispute records and their stages | 12 |
| `eligibility` | Assessments, documents, declarations | 6 |
| `ctr` | Certificate tracking records, their versions and holds | 7, 8 |
| `registry` | Bindings, descriptors, submissions, external confirmations, reconciliation runs, claim status, adapters | 13 |
| `evidence` | Evidence log, log heads, checkpoints, anchors | 5 |
| `export` | Evidence statements, packages, public feed files. Reads every module; writes to none of them | 11 |
| `keys` | Key registry, key events, signer sets, envelope verification | 5, 12 |
| `matching` | Consumption record sets, allocation ledger, policies, period closes | 10 |
| `carbon` | Emission factor registry, calculation runs | 9 |
| `platform` | Outbox, idempotency store, audit log, sessions, incidents | — |

Rules:

1. **Explicit interfaces.** A module exposes typed functions and nothing else. No module reads or writes another module's tables. Each module's tables live in their own PostgreSQL schema, and a lint rule on imports plus per-schema privileges enforce the boundary.
2. **Events through the outbox.** A module that needs to react to another's state change subscribes to an event delivered through the transactional outbox (6.3). It does not poll the other module's tables.
3. **Named cross-module transactions.** A small set of invariants spans modules and must commit together. Each is one function owned by one module, which calls the others' in-transaction interfaces:

| Transaction | Owner | Also writes |
|---|---|---|
| Lot approval, supersession, withdrawal (L-3, L-7, L-8) | `lots` | Counter, lot slots, position claims; evidence-log entry |
| Candidate creation and release (X-01, X-08, X-20, X-21) | `ctr` | Position claims; evidence-log entry |
| Handover (X-05) | `registry` | Registry submission and outbox row; the CTR transition through `ctr`'s interface; evidence-log entry |
| Confirmation acceptance (X-07 to X-20) | `registry` | External confirmation check; the CTR transition through `ctr`'s interface; evidence-log entry |
| Matching run | `matching` | Allocation records, balance rows, position claims; calculation run; evidence-log entries |
| Key revocation | `keys` | Holds on affected intervals and lots (doc 06 §4.3); evidence-log entry |

4. **The evidence log is written in the same transaction** as the state change it records, through `evidence.append()`. It is never written from the outbox: an event that reached consumers and is missing from the log would be worse than a delay. The service key's signature on the entry is attached after commit and before publication (4.7).
5. **The protocol core has no dependency on the server.** Canonical form, hashes, Merkle trees, envelopes, schemas and the rule engine are pure packages used by the server, the gateway, the command-line verifier and the browser (3.2).

### 2.5 Alignment with doc 05 and answers to its TV05-10

Doc 05 §6.3 names nine modules; this document divides some of them further. The dependency rule of doc 05 §6.2 applies unchanged: a module depends only on modules earlier in the evidence order and on the foundation. The "in-transaction handlers" of that rule are the named transactions of rule 3 above.

| Doc 05 module | Modules here |
|---|---|
| ingestion | `asset`, `ingest` |
| validation | `validation` |
| reconciliation | `energy` |
| lots and approvals | `lots`, `disputes` |
| eligibility and certificate tracking | `eligibility`, `ctr` |
| registry adapters | `registry` |
| carbon and matching | `matching`, `carbon` |
| evidence log and checkpoints; evidence export | `evidence`; `export` |
| identity and access | `party`, `keys`, and the session and audit parts of `platform` |

| Point doc 05 asks this document to confirm | Answer |
|---|---|
| Lots and approvals owns the position-claim relation | Confirmed. `lots` owns `position_claim` and its exclusion constraint (4.5). `ctr` and `matching` claim and release positions through its in-transaction interface |
| Ingestion owns the site and device registry | Confirmed as a grouping, with one difference: the registry tables are a separate schema, `asset`, which the ingestion process may read and not write. Sites, devices, calibrations and seals change by acts that persons sign (5.3). A process that faces gateways should not hold the privilege to change the records it authenticates them against. Device events that a gateway reports are the exception: `ingest` inserts them |
| The ingestion API is a separate process with its own database role | Confirmed: the same build, started with another entry point, under `qwatt_ingest` (4.5) |
| Evidence export is a component apart from the log | Confirmed: `export` is a module of its own with read access and no write access to the others |

Holds are stored in one table owned by `validation` in this document, where doc 05 lists interval holds under reconciliation and CTR holds under certificate tracking. One table serves the same subjects; the owner per hold type is the module that sets it, and the difference is one of packaging.

Doc 05's question on hosts (TV05-02) is answered in 11.3 and 11.5 as a requirement, not as a fact: the second host is an always-on server and not a personal computer, and the proposer shares the server host with the application. Sections 4 and 5 were not compared line by line with the entity overview of doc 05 §9 and the role interfaces of doc 05 §12 (TV05a-23).

## 3. Technology stack

### 3.1 Choices

| Component | Choice | Reason | Maturity | Alternatives | What would change the choice |
|---|---|---|---|---|---|
| Server language and runtime | TypeScript on Node.js, on a release line in long-term support | The whole existing pipeline is JavaScript on Node.js; types catch unit and identifier mix-ups (mWh against Wh) at build time | Used by the project since August 2026; widely used | Keep plain JavaScript with JSDoc types; Go; Rust | A second implementation of the verifier in another language is wanted anyway (doc 09 §9.2); a rewrite of the server is not |
| Protocol core | The existing dependency-free JavaScript modules, extended to the new canonical profile and Merkle rule of doc 09 | One implementation of hashing in server, gateway, verifier and browser. Today four canonicalisers and two Merkle rules coexist (doc 02 §12, rank 16) | 40 conformance cases today, on vectors (doc 02 §5) | A typed rewrite; a third-party canonical-JSON library | A defect in the core that the vectors did not catch |
| HTTP layer | A maintained Node.js HTTP framework with JSON Schema validation of requests and responses | Schemas are already the project's contract (`QWATT:protocol/interval.schema.json:1`) | Category is mature; the product is a founder choice | The bare `node:http` module, as the existing adapter uses | — |
| Transactional store | PostgreSQL, a major version inside the community support window, with the `btree_gist` extension | Transactions, exclusion constraints on ranges, range partitioning, row-level security, triggers. The double-counting controls of docs 06 to 08 are written as constraints | Mature | SQLite (no row-level security, single writer); a document store (no exclusion constraints) | A workload beyond section 1.4 by an order of magnitude |
| Time series | Native range partitioning of `reading`, `interval`, `validation_decision`, `audit_log` (4.8) | No second system; volumes of 1.4 fit | Mature | A time-series extension of PostgreSQL; a separate time-series database | 4.8 |
| Database access | SQL written by hand, typed at build time; migrations as plain, forward-only SQL files | Constraints, triggers and policies are the design; an object-relational mapper would hide them | — | An object-relational mapper | — |
| Background work and messaging | PostgreSQL: the outbox table and workers that claim rows with `FOR UPDATE SKIP LOCKED` | No broker to run; delivery is tied to the transaction that produced the event | Common pattern | A message broker; a hosted queue | Sustained event rates that make polling the bottleneck; a consumer outside QWATT |
| Raw evidence store | S3-compatible object storage with versioning and object lock (4.8) | Write-once storage outside the database; survives a database restore | Category is mature; provider is TV05a-03 | Files on the server; database large objects; the public git repositories used today | A provider that cannot offer a lock the account owner cannot lift |
| Gateway agent | Node.js on a small Linux computer at the site, reusing the protocol core and the existing Modbus adapter (`QWATT:ingest/adapters/modbus.js:24`) | Reuse; one canonical implementation | The ingestion suite has 43 cases on simulated input and vendor frame bytes (doc 02 §5); no gateway exists | A static binary in Go or Rust | Hardware that cannot run a supported Node.js line, or a secure element with no usable binding (TV05a-10) |
| Gateway transport | HTTPS push of signed spool segments | One protocol, one port, works through ordinary networks | — | MQTT over TLS (doc 06 §4.2) | A pilot device that only speaks MQTT (TV05a-14). No broker is deployed until then |
| People's sign-in | An OpenID Connect identity provider with WebAuthn authenticators (7.1) | No password store of QWATT's own; phishing-resistant factor | Standards are mature; provider is TV05a-06 | Passwords with one-time codes | — |
| Service signing key (KC-02) | A key management service or hardware module that signs Ed25519 with a non-exportable key (11.4) | Doc 11 §7 requires non-exportable custody | TV05a-03 | A key file encrypted at rest | 11.4 |
| Signatures and hashes | Ed25519; SHA-256 with domain tags (ADR-012); canonical profile QCJ-1 (ADR-013) | Doc 09 | The algorithms are already used by the anchoring account and the reconciliation | — | Doc 09 §5.13, last row |
| Ledger access | One Stellar JavaScript SDK version in every component; two independent readers | Today 13.1.0, 17.4.0 and `^12.3.0` are pinned side by side (doc 09 §8) | — | — | Horizon's end of life, which is announced without a date [R7:D11] |
| Contract language | Rust, for the existing contract only | Study baseline for Version 1 (ADR-011) | 62 conformance cases; frozen (ADR-011) | — | Doc 09 §4.2 |
| Tests | The Node.js built-in test runner; a property-testing library; a mutation tool; browser automation on two engines (section 10) | Today's runners are hand-rolled, without timeouts, and no browser is driven (doc 02 §5) | — | Keep the hand-rolled runners | — |
| CI and source control | GitHub with GitHub Actions, as today | In use (`QWATT:.github/workflows/conformance.yml:1`) | In use | A second forge as mirror | Loss of the single organisation owner (doc 11 KC-11) |
| Process supervision | systemd units and an install script, as today (`QWATT:ops/deploy/host/install.sh:1`) | In use; no orchestrator to learn | In use | Containers with an orchestrator | More than a handful of hosts |
| Static site | The existing pages, on the hosting in use | In use (`QWATT:vercel.json:1`) | In use | Any static host | — |
| Role interfaces (Layer 14) | A static web client served apart from the public site, which talks only to the application API (doc 05 §5.2): plain pages and small scripts in the style of the existing site. Doc 05 owns the design | No build chain to maintain; the public pages stay on an origin that holds no session | — | Server-rendered pages; a single-page application framework | A workflow that plain pages cannot carry |

### 3.2 Reuse of the protocol core

| Consumer | How it uses the core | Today |
|---|---|---|
| Server | Imports the packages; every hash the server stores is computed by them | Pipeline scripts import `protocol/evidence.js` |
| Gateway | Same packages, for canonical readings, origin hashes and segment signatures | No gateway exists |
| Command-line verifier | Same packages, plus the rule engine and the calculation methodologies in every published version (doc 09 §9.2) | Four separate tools (doc 09 §9.2) |
| Browser pages | A generated bundle of the same source, checked in CI against the source | `QWATT:package.json:26`, `:29` |

Rule: the core has no runtime dependency, reads no clock and no network, and is the only place where a hash, a canonical form, a Merkle root or a rule decision is computed.

### 3.3 Version policy

| Item | Policy |
|---|---|
| Node.js | A line in long-term support at the time of each release; one line for server, gateway, verifier and CI. Upgrade within three months of a line leaving support |
| PostgreSQL | A major version inside the community support window; upgrade at most once a year, after a restore drill on the new version |
| Dependencies | Exact pins with a lock file, as the relay does today (`QWATT:relay/package.json:12`); a dependency in the protocol core is not allowed; updates reviewed like code |
| Stellar SDK | One version across components, matching the network protocol. The upgrade guide names the SDK versions that decode Protocol 30 ledgers [R7:F3] |
| soroban-sdk | Unchanged while the contract is frozen; the two latest major versions receive security fixes [R7:X4], which bounds how long the frozen contract stays defensible (doc 09 §4.2) |
| Schemas, rule sets, methodologies | Semantic versions (9.4) |
| tz database | The version is stored with every object that used it (study convention on time; doc 06 §5.4) |

## 4. Database schema (PostgreSQL)

### 4.1 Conventions

| Topic | Rule |
|---|---|
| Databases | One database per environment (`ENV-A`, `ENV-B`, `ENV-C`). Data, keys and buckets never mix; a signature envelope names its environment (doc 09 §5.4) |
| Schemas | One PostgreSQL schema per module of 2.4 |
| Primary keys | `id uuid`, a UUIDv7 generated by the application |
| Public identifiers | `public_id text`, unique: type prefix, underscore, 26-character ULID. Proposed: the ULID is the same 128 bits as the UUIDv7 in Crockford base 32, so the two never diverge (TV05a-13) |
| Prefixes | The study's shared identifier list: `org_`, `site_`, `dev_`, `mp_`, `key_`, `lot_`, `stmt_`, `pkg_`, `ctr_`, `corr_`, `disp_`, `ef_`, `calc_`, `alloc_`. This document confirms `elig_` (doc 08), and `rbind_`, `rsub_`, `xconf_`, `decl_`, `rrec_` (doc 12, TV12-20). New here: `qcase_` (quarantine case), `inc_` (incident) (TV05a-20) |
| Content identifiers | Type `hash32`: `bytea` with `octet_length = 32`. Rendered as `sha256:<64 hex>`. A column holds either a raw content ID, an object hash or a commitment, never a mix (doc 09 §5.2) |
| Time | `timestamptz`, stored in UTC, whole seconds (`CHECK (date_trunc('second', t) = t)`). Periods are `tstzrange` with bounds `[)`. The site's IANA zone and tz database version are columns of `site` |
| Energy and positions | `bigint`. Columns end in `_mwh` or `_wh`. No `numeric`, `real` or `double precision` anywhere in the accounting path (ADR-005). A `bigint` holds 9.2 × 10^18, so cumulative registers in mWh fit; they leave the database as digit strings (5.1) |
| Counter ranges | `int8range` with bounds `[)`, never empty and never unbounded where a quantity depends on them (doc 07 §8.4) |
| Enumerations | `text` with a `CHECK` list, so that a new value is a reviewed migration |
| Structured payloads | `jsonb` only for payloads whose canonical bytes are also stored (`canonical bytea`) or are in object storage. A hash is always taken over the canonical bytes, never over `jsonb` |

Mutability classes, used in the tables below:

| Class | Meaning | Enforcement |
|---|---|---|
| AO | Append-only. Rows are inserted and never changed | 4.5 |
| AO+S | Append-only content with named status columns that only a module function may change, each change paired with an evidence-log entry | 4.5 |
| DER | Derived working data that can be rebuilt from AO tables and the log | Ordinary privileges |
| PRIV | Personal or confidential data, erasable, never referenced by hash from public material | 4.6 |

### 4.2 Parties, assets and keys

| Table | Keys | Principal columns | Constraints | Class | Retention (proposal) |
|---|---|---|---|---|---|
| `organisation` | `id`; `public_id` (`org_`) | `kind text` (legal entity, natural person); `identity_level text` (`ID-1` to `ID-3`); `created_at` | — | AO+S | Life of the last record that names it |
| `party` | `id`; `holder_ref text` unique, opaque, one per person, device or organisation (doc 09 §5.4) | `org_id`; `identity_level`; `idp_subject text` | One `holder_ref` per natural person: two operator persons attest it at the `ID-2` check | AO+S | As above |
| `party_private` | `party_id` | Legal name, identity-document reference, contact, tax identifier | No foreign key from any hashed object | PRIV | Until erasure request or end of relationship plus the legal period (TV05a-07) |
| `relationship_declaration` | `id` | `party_id`; `toward` (QWATT or a `site_id`); `class text` (founder, shareholder, employee, family or household, contractor, none declared); `document_hash hash32`; `valid tstzrange` | — | AO | Life of the assignments that rely on it |
| `role_assignment` | `id` | `party_id`; `org_id`; `role text` (the eleven roles); `scope_site_id`; `valid tstzrange`; `granted_by hash32[]` (two envelopes); `identity_evidence_hash`; `relationship_decl_id`; `status` (`ACTIVE`, `SUSPENDED`, `ENDED`) | `EXCLUDE` on (`party_id`, `role`, scope) with overlapping `valid`; the scope term is `COALESCE(scope_site_id, <nil UUID>)`, because a NULL never conflicts in an exclusion constraint and two overlapping grants without a site would otherwise both be admitted. Trigger RA-1 refuses the incompatible pairs of doc 11 §2 on the person and on the person's organisation. Trigger RA-2 refuses `independent_auditor` where any relationship declaration of class other than none exists (SOD-02). Trigger RA-3 refuses `attribute_owner` or `energy_buyer` for the QWATT entity at a site whose evidence it approves (doc 04 §4; doc 11 §2). Suspension needs one envelope; lifting and granting need two from different persons (SOD-10) | AO+S | 10 years after end (TV05a-07) |
| `accreditation_record` | `id` | `org_id`; `accreditation_body text`; `scope text`; `identifier text`; `valid tstzrange`; `register_evidence_hash`; `checked_by hash32[]` (two operator persons) | Fields of doc 11 SOD-03. Used only to compute review status | AO | As above |
| `site` | `id`; `public_id` (`site_`) | `owner_org_id`; `iana_tz text`; `tzdata_version text`; `country`; `grid_system`; `market_boundary`; `publication_consent` (reference to a declaration) | — | AO+S | Life of the site's evidence |
| `site_private` | `site_id` | Address, coordinates, photographs' storage keys | — | PRIV | TV05a-07 |
| `site_config_version` | `content_id hash32` | `site_id`; `version int`; nameplate, inverter rating, export limit in `bigint` watts; storage topology; generation basis; `supersedes`; `valid_from` | Unique (`site_id`, `version`); signed by two persons | AO | Life of the site's evidence |
| `device` | `id`; `public_id` (`dev_`) | `site_id`; `kind`; `manufacturer`; `model`; `serial_number`; `declared_class`; `standard`; `profile_hash hash32`; `active boolean` | Unique (`manufacturer`, `model`, `serial_number`) where `active`: a serial number is bound to one site at a time (doc 08 DC-04) | AO+S | Life of the site's evidence |
| `device_profile` | `content_id hash32` | The signed register map and channel declarations of doc 06 §3.8; `canonical bytea` | — | AO | Indefinite |
| `measurement_point` | `id`; `public_id` (`mp_`) | `site_id`; `code text` (the codes of doc 06 §3.2); `slot_seconds int` (300 or 900); `generation_basis boolean` | Unique (`site_id`, `code`, ordinal) | AO+S | Life of the site's evidence |
| `channel_assignment` | `id` | `device_id`; `channel text`; `measurement_point_id`; `role text` (primary, secondary); `valid tstzrange` | `EXCLUDE` (`device_id`, `channel`) with overlapping `valid`: a channel feeds one point at a time. `EXCLUDE` (`measurement_point_id`) with overlapping `valid` where `role = 'primary'` | AO+S | Life of the site's evidence |
| `device_event` | `content_id hash32` | The record `qwatt.device_event` of doc 06 §3.8: `site_id`; `device_id`; `event_type text` (its eleven types); `observed_at`; `value jsonb`; `sequence bigint`; `source`; `signature`; `raw_ref hash32` | Unique (`device_id`, `source`, `sequence`) | AO | Life of the site's evidence |
| `calibration_record` | `content_id hash32` | `device_id`; `laboratory_org_id`; `accreditation_record_id`; `certificate_hash hash32`; `issued_on date`; `valid tstzrange` | Named by `reading.calibration_ref`; `DQ-029` reads `valid` | AO | Life of the site's evidence |
| `seal` | `id` | `device_id`; `seal_number text`; `location text`; `applied_event hash32`; `removed_event hash32` | Unique (`seal_number`); the two events are `device_event` rows of type `seal_change` | AO+S | Life of the site's evidence |
| `key_registry` | `id`; `public_id` (`key_`) | The key record of doc 09 §5.4: `alg`; `public_key bytea`; `stellar_address`; `holder_ref`; `org_id`; `roles text[]`; `relationship_class text`; `custody_class text` (KC-01 to KC-07); `scope`; `environment`; `not_after` | Unique (`public_key`, `environment`). No column for a private key exists | AO | Indefinite: old signatures stay verifiable |
| `key_event` | `id` | `key_id`; `kind text` (`enrolled`, `rotated`, `suspended`, `suspension_lifted`, `revoked`); `reason`; `compromised_since timestamptz`; `log_seq bigint` | Validity is a view computed from these rows and anchor points (doc 09 §7.2), never a stored flag | AO | Indefinite |
| `signer_set` | `id` | `account text`; `network text`; `signers jsonb`; `thresholds`; `first_ledger bigint`; `last_ledger bigint`; `change_tx_hash` | `EXCLUDE` (`account`) with overlapping ledger range (doc 11 KR-4) | AO+S | Indefinite |

Device events and calibration. Doc 06 §3.8 lists eleven event types and names the calibration record only through `calibration_ref`. This schema keeps calibration and seals as two typed tables beside `device_event`. Whether `calibration` should become a twelfth event type is a point for doc 06 (TV05a-21).

### 4.3 Ingestion

| Table | Keys | Principal columns | Constraints | Class | Retention (proposal) |
|---|---|---|---|---|---|
| `raw_evidence_object` | `content_id hash32` (raw SHA-256, no tag) | `size_bytes bigint`; `kind text`; `source_id`; `site_id`; `received_at`; `storage_key text`; `object_version text`; `lock_until timestamptz`; `commitment hash32` | The row is written after the object store confirms the write and before parsing (doc 06 §4.1, step 2) | AO | The lock period: proposed 10 years, to be set with counsel (TV05a-07) |
| `spool_segment` | `id` | `gateway_key_id`; `segment_no bigint`; `prev_hash hash32`; `content_id hash32`; `time_source`; `offset_ms int`; `fork boolean` | Unique (`gateway_key_id`, `segment_no`) where not `fork`. A different segment under a held number is stored with `fork = true`, raises `DQ-019` and suspends the key (doc 06 §4.3) | AO | As raw evidence |
| `reading` | (`id`, `received_at`), because the key of a partitioned table must include the partition key (4.8); `content_id hash32`, indexed; partition key `received_at` | The 28 members of `qwatt.reading` 2.0.0 (doc 06 §4.4): identifiers; `measurement_type`; `channel`; `interval_start`, `interval_end`, `device_ts`, `observed_at`, `received_at`; `clock_status`; `energy_mwh bigint`; `power_mw bigint`; `register_mwh bigint CHECK (register_mwh >= 0)`; `reported_value text`; `reported_unit`; `sequence bigint`; `status`; `calibration_ref`; `profile_hash`; `firmware_version`; signature members; `raw_object hash32`, `raw_offset`, `raw_length`. Added by the platform: `idem_key hash32`; `state text`; `flags text[]`; `commitment hash32` | Exactly one of the three quantities is non-null, by `measurement_type`. `state` in (`ACCEPTED`, `REJECTED_AUTH`, `DUPLICATE`); `RECEIVED` lasts only inside the ingestion transaction | AO, partitioned by month | Life of the site's evidence; see 4.6 |
| `reading_key` | (`idem_key`, `content_id`) | `reading_id`; `received_at` | Not partitioned, so the key is unique across all time. Same key and same content: the insert conflicts and the reading is a `DUPLICATE`. Same key and other content: second row, flag `key_conflict` (doc 06 §4.9) | AO | As `reading` |
| `ingest_rejection` | `id` | `raw_object hash32`; `raw_offset`; `state` (`REJECTED_SCHEMA`); `errors jsonb`; `received_at` | For payloads that cannot be parsed into a reading | AO | 2 years |
| `channel_sequence` | (`source_id`, `channel`) | `last_sequence bigint`; `last_register_mwh bigint` | Updated in the ingestion transaction; gaps and regressions become flags, not refusals | DER | — |
| `upload` | `id` | `file_hash hash32`; `uploader_party_id`; `declared_zone`; `status`; `row_count` | Unique (`file_hash`, `site_id`): a repeated file is recognised before its rows | AO+S | As raw evidence |
| `connector_grant` | `id` | `site_id`; `source text`; `secret_ref text` (a name in the secret store, never the secret); `granted_by_decl` | Doc 11 KC-10 | AO+S | Until revoked |

Register width. Doc 06 RS-05 admits a `register_mwh` digit string of up to 19 digits. A `bigint` ends at 9,223,372,036,854,775,807, so a 19-digit value above that cannot be stored. The ingestion schema will refuse such a value as `REJECTED_SCHEMA`; doc 06 §4.7 (RS-05) states the same bound.

### 4.4 Intervals, validation and reconciliation

| Table | Keys | Principal columns | Constraints | Class | Retention (proposal) |
|---|---|---|---|---|---|
| `interval` | (`id`, `slot_start`); `content_id hash32`; partition key `slot_start` | `site_id` (copied from the measurement point, for tenant scoping, 4.8); `measurement_point_id`; `channel_role`; `slot_start`, `slot_end`; `version int`; `supersedes`; `energy_mwh bigint`; `energy_method text`; `boundary_readings uuid[]`; `events jsonb`; `flags text[]` (`coarse`, `CROSSES_HOUR`, …); `tier smallint`; `tier_basis`; `rule_set_hash`; `param_set_hash`; `commitment`. Status columns: `state` (`NORMALIZED`, `VALIDATED`, `QUARANTINED`, `REJECTED`, `RECONCILED`); `reconciliation_basis`; `superseded_by` | `slot_start` on the point's grid; `slot_end > slot_start`. Unique (`measurement_point_id`, `channel_role`, `slot_start`, `version`). State changes only along doc 06 §5.3, by trigger | AO+S, partitioned by month | Life of the site's evidence |
| `interval_current` | `interval_id` | `measurement_point_id`; `channel_role`; `span tstzrange` | `EXCLUDE USING gist (measurement_point_id WITH =, channel_role WITH =, span WITH &&)`: one current version per point, channel and slot, a coarse interval counting as every slot it spans (doc 06 §5.2, §5.6). Not partitioned (TV05a-02) | DER, maintained in the transaction that writes `interval` | — |
| `hold` | `id` | `subject_kind` (interval, reading, lot, CTR); `subject_id`; `hold_type text` (the five of doc 06 §5.2; the five of doc 08 §B.5); `set_event`, `lifted_event` (log references); `caused_by_holder_ref`; `lifted_by_holder_ref` | Unique open hold per (subject, type). Trigger: `lifted_by_holder_ref` differs from `caused_by_holder_ref` (doc 06 §5.2) | AO+S | Life of the subject |
| `rule_set`, `parameter_set` | `content_id hash32` | `semver text`; `canonical bytea`; for a parameter set: `site_id`, `profile_hash` | Unique (`semver`). Status from signed events (doc 06a §2.4) | AO | Indefinite |
| `validation_run` | (`id`, `recorded_at`); partition key `recorded_at` | `subject_kind`; `subject_hash`; `rule_set_hash`; `param_set_hash`; `inputs_hash`; `decision_count int`; `decisions_root hash32` | One row per subject and evaluation. The root is the Merkle root over the content IDs of all its decisions, in rule order | AO, partitioned by month | Life of the site's evidence |
| `validation_decision` | (`run_id`, `rule_id`, `recorded_at`); `content_id hash32`, indexed and not unique: the record carries no time and no actor (doc 06a §2.5), so a replay on the same inputs gives the same content ID; partition key `recorded_at` | The record `qwatt.rule-decision` of doc 06a §2.5, with `subject.kind` and `depends_on`: `run_id`; `rule_id`; `rule_version`; `outcome` (`PASS`, `FIRED`, `SKIPPED`, `NOT_APPLICABLE`, `INSUFFICIENT_DATA`); `severity`; `reason_code`; `observed jsonb`; `threshold jsonb`; `threshold_status`; `tier_cap`; `depends_on hash32[]`; `evidence_refs hash32[]`; `canonical bytea` | Proposed: a row is stored for every outcome other than `PASS`; passes are covered by `decisions_root` and are recomputed by the engine, which is a pure function (doc 06a §2.1). Under SC-6 this removes most of 3.15 million rows per site-year. Doc 06a must confirm (TV05a-15) | AO, partitioned by month | Life of the site's evidence |
| `quarantine_case` | `id`; `public_id` (`qcase_`) | `measurement_point_id`; `span tstzrange`; `opened_by hash32[]` (decisions); `status` (`OPEN`, `RELEASED`, `REJECTED`); `resolution_hash` (the record `qwatt.rule-resolution`); `proposer_holder_ref`; `verifier_holder_ref`; `released_cap_mwh bigint` | Trigger: verifier differs from proposer and is not the data supplier of the site (doc 06 §5.3, I-5) | AO+S | Life of the site's evidence |
| `reconciliation_report` | `content_id hash32` | `site_id`; `period tstzrange`; `checks jsonb` (RC-1 to RC-5); `tolerance_set_hash`; `basis`; `path_independence`; `signed_by hash32[]` | — | AO | Life of the site's evidence |
| `batch` | (`site_id`, `seq`) | `batch_hash`; `prev_hash`; `interval_count`; `root`; `schema_version`; `legacy boolean` | Legacy batches of schema 1.1.0 are imported unchanged and never re-hashed (doc 09 §4.3). New rows are hourly interval sets | AO | Indefinite |

### 4.5 Counters, lots, approvals, corrections, disputes and position claims

| Table | Keys | Principal columns | Constraints | Class | Retention (proposal) |
|---|---|---|---|---|---|
| `agc` (approved generation counter) | `measurement_point_id` | `head_wh bigint`; `net_mwh bigint`; `backed_wh bigint`; `last_lot_seq bigint`; `last_lot_hash hash32` | `head_wh >= 0`. Trigger: `head_wh` never decreases. Written only by `lots.approve()`, `lots.supersede()` and `lots.withdraw()`, each under `SELECT … FOR UPDATE` on this row in a serializable transaction (doc 06 §5.3, property 2). The approval functions assert `backed_wh = floor(net_mwh / 1000)` before commit (doc 06 §5.6) | DER: rebuilt from lot documents | — |
| `agc_change` | `id` | `measurement_point_id`; `lot_id`; `kind` (approve, supersede, withdraw); the three values before and after | One row per counter update, in the same transaction | AO | Indefinite |
| `energy_lot` | `id`; `public_id` (`lot_`) | `measurement_point_id`; `proposal_hash hash32`; `lot_hash hash32` (null until approved); `production_period tstzrange`; `energy_mwh bigint`; `lot_seq bigint`; `prev_lot hash32`; `r0 bigint`; `agc_range int8range`; `tier`; `tier_basis`; `data_origin`; `rule_set_hash`; `supersedes uuid`. Status column: `state` (the seven of doc 06 §5.2). Derived, stored for query and always recomputable: `authorization_level`, `review_status` | Unique (`measurement_point_id`, `lot_seq`). Unique (`measurement_point_id`, `lower(agc_range)`, `upper(agc_range)`) where the range is not empty: the study's lot key (doc 06 §5.6). `EXCLUDE USING gist (measurement_point_id WITH =, agc_range WITH &&)` where not empty, over lots in every state: a position is never given twice, even after supersession. `lower(agc_range)` equals the counter head read under the lock. LS-3: a partial unique index on `supersedes` over lots that are `PENDING_APPROVAL`, `APPROVED` or `DISPUTED`, so that a lot has at most one live correcting lot | AO+S | Indefinite |
| `lot_slot` | (`lot_id`, `interval_id`) | `measurement_point_id`; `span tstzrange`; `interval_version int`; `chain_root uuid` (the first lot of the supersession chain; the lot itself where it corrects nothing); `live boolean`; `approved_live boolean` | Two exclusion constraints, written out below. LS-1: no slot in two live lots of different chains, where `live` is true while the lot is `PENDING_APPROVAL`, `APPROVED` or `DISPUTED` (doc 06 §5.2). LS-2: no slot in two lots that are `APPROVED` or `DISPUTED`, whatever their chain, checked at commit so that a supersession swaps old and new rows in one transaction. With LS-3 on `energy_lot` they are the constraint doc 06 §5.3 assigns to this document, and the study's rule that non-superseded lots do not overlap in production time (doc 06 §5.6) | AO+S | Indefinite |
| `signature_envelope` | `content_id hash32` | The envelope of doc 09 §5.4: `purpose`; `payload_type`; `payload_hash`; `key_id`; `role`; `org_id`; `relationship_class`; `environment`; `scope_ref`; `signed_at`; `sig bytea`; `canonical bytea`. Added: `holder_ref` copied from the key record at insert; `anchor_checkpoint_seq bigint` (set once) | Insert only after the signature verifies and the key record matches | AO+S | Indefinite |
| `lot_approval` | (`lot_id`, `envelope_hash`) | `purpose` (`propose`, `approve`, `declare`, `review`); `holder_ref`; `relationship_class` | Unique (`lot_id`, `purpose`, `holder_ref`): two keys of one person count once. Trigger: an `approve` row's `holder_ref` differs from the `propose` row's (SOD-01). Every envelope names the lot proposal's hash (doc 09 §5.7) | AO | Indefinite |
| `correction` | `id`; `public_id` (`corr_`) | `superseded_lot_id`; `correcting_lot_id`; `cause text`; `evidence hash32[]`; `status` (`PENDING`, `APPLIED`, `WITHDRAWN_AS_ERROR`) | Unique (`superseded_lot_id`) where `APPLIED`: a lot is superseded once. A link table pairs old and new interval versions | AO+S | Indefinite |
| `dispute` | `id`; `public_id` (`disp_`) | `subject_kind`; `subject_id`; `filer_party_id`; `standing boolean`; `grounds`; `evidence hash32[]`; `requested_outcome`; `stage` (`OPEN`, `TRIAGED`, `NOT_ADMITTED`, `INTERNAL_REVIEW`, `DECIDED`, `EXTERNAL_REVIEW`, `CLOSED`, as doc 11 §9.2); `handler_holder_ref`; `outcome` (upheld, rejected, partly upheld); `stage_due timestamptz` | Stage changes only along the diagram of doc 11 §9.2. Trigger: the handler signed neither the disputed proposal nor its approval. A missed `stage_due` escalates; no path deletes or closes by time | AO+S | Indefinite |
| `position_claim` | `id` | `measurement_point_id`; `pos_range int8range`; `disposition` (`claimed`, `carried`, `reserved`, `void`); `claimant_kind` (`ctr`, `allocation`); `claimant_id`; `stands_behind uuid` (for `carried` and `reserved`); `lot_id`; `live boolean`; `set_event`, `ended_event` | `CHECK` non-empty and bounded. `EXCLUDE USING gist (measurement_point_id WITH =, pos_range WITH &&) WHERE (live)`. Trigger: the range lies inside the `agc_range` of one lot. `free` is the absence of a live row | AO+S | Indefinite |

`position_claim` is the single relation that doc 06 §5.6, doc 07 §8.4 and doc 12 §5.3 ask this document to own. A candidate (doc 08 X-01), an `ATTRIBUTE_ASSIGNED` allocation (doc 07 AL-5) and the `carried`, `reserved` and `void` ranges of a correction (doc 06 §5.8) all insert into it, so a matching run and the cutting of a candidate cannot take the same position: the second transaction fails on the exclusion constraint. A `CERT_BACKED` allocation inserts no row; it is checked against the claim of its CTR in the same transaction (doc 07 AL-7).

Specification sketch of the constraints that carry duplicate prevention within QWATT:

```sql
-- Specification sketch, not production code. Needs the btree_gist extension.
CREATE DOMAIN hash32 AS bytea CHECK (octet_length(VALUE) = 32);

CREATE TABLE lots.lot_slot (
  lot_id               uuid      NOT NULL,
  interval_id          uuid      NOT NULL,
  measurement_point_id uuid      NOT NULL,
  span                 tstzrange NOT NULL CHECK (NOT isempty(span) AND NOT lower_inf(span) AND NOT upper_inf(span)),
  interval_version     integer   NOT NULL,
  chain_root           uuid      NOT NULL,  -- first lot of the supersession chain; the lot itself if it corrects nothing
  live                 boolean   NOT NULL,  -- the lot is PENDING_APPROVAL, APPROVED or DISPUTED
  approved_live        boolean   NOT NULL,  -- the lot is APPROVED or DISPUTED
  CHECK (live OR NOT approved_live),
  PRIMARY KEY (lot_id, interval_id),
  -- LS-1: a slot is in live lots of one chain only
  EXCLUDE USING gist (measurement_point_id WITH =, span WITH &&, chain_root WITH <>) WHERE (live),
  -- LS-2: a slot is in one approved lot. Deferred: L-7 swaps old and new rows in one transaction
  EXCLUDE USING gist (measurement_point_id WITH =, span WITH &&) WHERE (approved_live)
    DEFERRABLE INITIALLY DEFERRED
);

-- LS-3: one live correcting lot per superseded lot
CREATE UNIQUE INDEX lot_one_live_corrector ON lots.energy_lot (supersedes)
  WHERE supersedes IS NOT NULL AND state IN ('PENDING_APPROVAL', 'APPROVED', 'DISPUTED');

CREATE TABLE lots.position_claim (
  id                   uuid      PRIMARY KEY,
  measurement_point_id uuid      NOT NULL,
  pos_range            int8range NOT NULL
                       CHECK (NOT isempty(pos_range) AND NOT lower_inf(pos_range) AND NOT upper_inf(pos_range)),
  disposition          text      NOT NULL CHECK (disposition IN ('claimed','carried','reserved','void')),
  claimant_kind        text      CHECK (claimant_kind IN ('ctr','allocation')),
  claimant_id          uuid,
  stands_behind        uuid      REFERENCES lots.position_claim (id),
  lot_id               uuid      NOT NULL,
  live                 boolean   NOT NULL DEFAULT true,
  CHECK (CASE disposition WHEN 'claimed' THEN claimant_id IS NOT NULL
                          WHEN 'void'    THEN claimant_id IS NULL AND stands_behind IS NULL
                          ELSE stands_behind IS NOT NULL END),
  EXCLUDE USING gist (measurement_point_id WITH =, pos_range WITH &&) WHERE (live)
);

CREATE TABLE ctr.ctr_period (            -- CL-2 and CL-3 of doc 08 §B.2
  ctr_id               uuid      PRIMARY KEY,
  measurement_point_id uuid      NOT NULL,
  request_root         uuid      NOT NULL,
  declared_period      tstzrange NOT NULL,
  live                 boolean   NOT NULL,
  EXCLUDE USING gist (measurement_point_id WITH =, declared_period WITH &&, request_root WITH <>) WHERE (live)
);
```

Why three rules for lot slots. A correcting lot covers the slots of the lot it replaces and passes L-2 while that lot is still `APPROVED` (doc 06 §5.8, step 3). Both are then live on the same slots for as long as the signatures take. A single exclusion over live lots would refuse every correction at L-2, and deferring it would not help, because proposal and approval are separate transactions. LS-1 therefore admits an overlap inside one supersession chain only; LS-3 limits a lot to one live correcting lot; and LS-2 keeps the rule that matters for quantities: one approved lot per slot at every commit. Guard L-2 of doc 06 §5.3 reads "no slot of the draft is in another live lot" and excepts, for a correcting lot, the lot being superseded (TV05a-18).

The constraint on `ctr_period` lets records that descend from one candidate by split or correction share a period, and refuses every other overlap, in one scheme or across schemes. Because it has no scheme column, two handovers of one period to two schemes cannot both commit (doc 08 DC-06).

Append-only enforcement, as specification:

```sql
-- Specification sketch, not production code.
-- Privileges are set table by table. A schema holds tables of several classes
-- (ingest.channel_sequence and evidence.log_head are DER), so no schema-wide grant or revoke is used.
REVOKE ALL ON ingest.reading, ingest.raw_evidence_object, evidence.evidence_log_entry FROM qwatt_app;
GRANT SELECT, INSERT ON ingest.reading, ingest.raw_evidence_object, evidence.evidence_log_entry TO qwatt_app;

CREATE FUNCTION platform.refuse_change() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'append-only table %: % refused', TG_TABLE_NAME, TG_OP USING ERRCODE = 'insufficient_privilege';
END $$;

-- Row-level, so that on a partitioned table every partition, present and future, carries it.
CREATE TRIGGER reading_no_change BEFORE UPDATE OR DELETE ON ingest.reading
  FOR EACH ROW EXECUTE FUNCTION platform.refuse_change();
-- TRUNCATE has statement-level triggers only. The partition job creates this one on each new partition too.
CREATE TRIGGER reading_no_truncate BEFORE TRUNCATE ON ingest.reading
  FOR EACH STATEMENT EXECUTE FUNCTION platform.refuse_change();

-- AO+S tables: column privileges limit what can change; a row trigger checks the transition.
GRANT UPDATE (state, reconciliation_basis, superseded_by) ON energy.interval TO qwatt_app;
GRANT UPDATE (envelope_hash, first_checkpoint_seq) ON evidence.evidence_log_entry TO qwatt_app;  -- each set once
```

Partitioned tables need three precautions. A statement-level trigger on a partitioned table fires only for a statement that names the parent, so a statement that named a partition would pass it; the refusal is therefore a row-level trigger, which every partition carries, and the truncate trigger is created on each partition by the partition job. The application roles hold privileges on the parent only and none on any partition, so they cannot name a partition at all. Detaching or dropping a partition is DDL, which these triggers do not see: only `qwatt_migrator` can do it, an event trigger writes every DDL statement to the audit log, and the weekly re-verification of 13.1 finds a log entry whose row is gone. These behaviours are stated from memory and are part of TV05a-02.

| Layer | Mechanism | What it stops | What it does not stop |
|---|---|---|---|
| Privileges | The application role holds `INSERT` and `SELECT` on AO tables, plus column-level `UPDATE` on the status columns of AO+S tables. Only `qwatt_matching` inserts into `allocation` (doc 07 AL-6). The ingestion process connects as `qwatt_ingest`, which can insert raw-object rows, segments, readings, device events, log entries and outbox rows and can change nothing else (doc 05 §5.2). Only `qwatt_migrator` runs DDL | A defect or an injected statement in the application | The database owner |
| Triggers | `refuse_change` on AO tables; transition triggers on AO+S status columns; the separation-of-duties triggers above | A wrong code path inside the allowed role | A role that can disable triggers; DDL on a partition (detach, drop), which is limited to `qwatt_migrator` and recorded by an event trigger |
| Evidence log and anchor | Every AO insert that matters is named by content ID in a log entry under an anchored checkpoint (doc 09 §5.6) | Silent change by anyone, the database owner included: the change no longer matches the anchored head | Changes to rows no log entry names (DER and PRIV tables) |
| Object lock | Raw evidence cannot be deleted or overwritten before `lock_until` | Loss or rewriting of the original bytes | Loss of the storage account itself |

Database controls do not bind a database administrator. Detection of an administrator's change rests on the anchored log and on a verifier outside QWATT; doc 10 treats the malicious administrator.

### 4.6 Eligibility, certificate tracking and registries

| Table | Keys | Principal columns | Constraints | Class | Retention (proposal) |
|---|---|---|---|---|---|
| `eligibility_assessment` | `id`; `public_id` (`elig_`); `content_id hash32` | The record of doc 08 §A.4: `kind` (`ATTRIBUTE`, `CERTIFICATE`); `scheme`; `registry_binding_id`; `site_id`; `measurement_point_id`; `applies tstzrange`; `parties jsonb`; `result` (`ELIGIBLE`, `INELIGIBLE`, `UNDETERMINED`); `rule_set_version`; `assessed_by`, `reviewed_by` (envelopes); `review_status`; `flags`; `valid tstzrange`; `supersedes`; `trigger` | Trigger: reviewer differs from assessor. `EXCLUDE` (`measurement_point_id`, `kind`, `scheme`) with overlapping `applies` among non-superseded rows | AO+S | Indefinite |
| `eligibility_item` | (`assessment_id`, `item_id`) | `result` (`SATISFIED`, `NOT_SATISFIED`, `NOT_APPLICABLE`, `UNKNOWN`); `asserted_by`; `declaration_id` | — | AO | Indefinite |
| `eligibility_document` | `content_id hash32` | `document_type`; `document_date`; `expires_on`; `storage_key`; `commitment hash32` | The document is in private object storage; public material carries the commitment only (doc 09 §6) | AO, PRIV for the object | Contract term plus the legal period (TV05a-07) |
| `lot_eligibility` | `id` | `lot_id`; `kind`; `assessment_id`; `result`; `lot_facts jsonb`; `log_seq` | One row per application of an assessment to a lot (doc 08 §A.4). The current result is a view: the latest row, read as `UNDETERMINED` when the assessment has expired | AO | Indefinite |
| `declaration` | `id`; `public_id` (`decl_`); `content_id hash32` | `kind`; `signer_party_id`; `envelope_hash`; `scope` (device or period); `valid tstzrange` | — | AO | Indefinite |
| `certificate_tracking_record` | `id`; `public_id` (`ctr_`) | The thirteen field groups of doc 08 §B.6, including `claim_key hash32`; `request_root uuid`; `split_from`, `supersedes`; `quantity_wh bigint`; `denomination_wh`, `increment_wh`; `tail_in_wh bigint`; `period tstzrange`; `registry_binding_id`; `attribute_owner_org`; `scheme`; `intended_issuer`. Columns copied from a confirmation as printed are `text` and are set once: `external_quantity`, `external_period`, `external_certificate_ids`, `issuer_as_confirmed`, `beneficiary_as_printed`, `purpose_as_printed`. Status columns: `state` (the thirteen of doc 08 §B.3); `external_sync_status` (`NOT_APPLICABLE`, `PENDING`, `IN_SYNC`, `UNKNOWN`, `CONFLICT`); `closed_at`; `closure_reason` (`ABANDONED_BEFORE_HANDOVER`, `SPLIT`, `SUPERSEDED_BY_CORRECTION`) | Trigger CT-1: a state from `ISSUED` onward is entered only in a transaction that names an accepted `external_confirmation` (doc 08 §B.5). Trigger CT-2: transitions only along doc 08 §B.4. `quantity_wh` equals the sum of the record's live `claimed` rows in `position_claim`. `quantity_wh % denomination_wh = 0` (whole MWh, doc 08 §B.2). Holds are rows of `hold`. Descriptive columns are frozen from `PENDING_EXTERNAL_ISSUANCE` | AO+S | Indefinite |
| `ctr_version` | `content_id hash32` | `ctr_id`; `canonical bytea`; `log_seq` | One row per record version, under the tag `QWATT/ctr/v1` | AO | Indefinite |
| `external_confirmation` | `id`; `public_id` (`xconf_`) | `registry`; `kind text` (the kinds of doc 12 §5.1, with the four doc 08 §B.5 adds); `channel` (`manual_upload`, `file_import`, `registry_api`); `content_id hash32`; `document_date`; `uploader_party_id`; `checker_party_id`; `checks jsonb` (C-1 to C-9); `check_result` (`REGISTRY_ROUTE_VERIFIED`, `SECOND_PERSON_CHECKED`, `UNVERIFIED`); `accepted boolean` | Unique (`registry`, `content_id`): a repeated document changes nothing. Trigger: checker differs from uploader | AO+S | Indefinite |
| `external_identifier` | (`registry`, `external_id`) | `ctr_id`; `confirmation_id`; `kind` (certificate identifier, redemption statement reference) | The primary key binds an external identifier to one CTR (doc 08 DC-07) | AO | Indefinite |
| `registry_descriptor` | `content_id hash32` | `registry`; `version`; the entries of doc 12 §3.4, each with value, evidence level, source, verification date | Unique (`registry`, `version`) | AO | Indefinite |
| `registry_binding` | `id`; `public_id` (`rbind_`) | `registry`; `external_device_id`; `valid tstzrange`; `status` (`DECLARED`, `REGISTERED`, `EXPIRED`, `WITHDRAWN`); member measurement points in a link table | Partial unique indexes: one open binding per (`registry`, measurement point) and per (`registry`, `external_device_id`) | AO+S | Indefinite |
| `registry_submission` | `id`; `public_id` (`rsub_`) | `operation` (P-2, P-4, P-5, P-11); `adapter`; `delivery_key hash32`; `claim_key hash32`; `payload_hash`; `deadline`; `status` (the eight of doc 12 §3.4); `attempts`; `next_attempt_at` | Unique (`delivery_key`). Unique (`claim_key`) where status is not `REJECTED` or `WITHDRAWN` (doc 12 §5.3). This table is the registry outbox: the row is written in the transaction of the CTR change (doc 12 §5.2) | AO+S | Indefinite |
| `reconciliation_run` | `id`; `public_id` (`rrec_`) | `registry`; `account`; `period tstzrange`; `inputs hash32[]`; `line_verdicts jsonb`; `verdict` (`RECONCILED`, `PENDING`, `BROKEN`, `SOURCE_DOWN`); `signed_by` | — | AO | Indefinite |
| `claim_status` | `id` | `subject_kind` (device, period); `measurement_point_id` or binding scope; `span tstzrange` (period rows); `value text` (the values of doc 12 §7.2); `basis_kind`; `basis_id`; `as_of`; `valid_until` | Several values on one range are allowed: that is how a detected double claim is recorded. An expired basis reads `UNKNOWN` through a view | AO | Indefinite |

Personal data and erasure. Objects under object lock and rows named by an anchored log entry cannot be erased before the lock expires. The design therefore keeps personal data out of them: hashed objects carry opaque `holder_ref` and `org_id` only (doc 09 §6); names and contact data live in PRIV tables; confidential objects are published as salted commitments, and deleting the object and its salt leaves a commitment that can never be opened (doc 09 §5.2). Whether this meets an erasure request under Chilean law, and which retention periods apply, is TO VERIFY (TV05a-07, Chilean data-protection counsel). Ley 19.628 is in force [R1:F7] (fetched from a third-party mirror). Ley 21.719 was published on 13 December 2024 [R1:F1] (fetched). Its entry into force is reported postponed to 15 October 2027 by Ley 21.855 [R1:S36] [R1:S37] (snippet-level, TO VERIFY: the official text was not opened).

### 4.7 Statements, evidence log, matching, carbon and platform tables

| Table | Keys | Principal columns | Constraints | Class | Retention (proposal) |
|---|---|---|---|---|---|
| `evidence_statement` | `id`; `public_id` (`stmt_`); `content_id hash32` | `type`; `tier`; `authorization_level`; `review_status`; `threshold_status`; `supersedes`; `canonical bytea`; lots in a link table | A statement takes the lowest tier and level among its lots (doc 09 §5.5), checked at insert | AO | Indefinite |
| `evidence_package` | `id`; `public_id` (`pkg_`) | `package_sha256 hash32`: the package content ID, which is the `QWATT/package-manifest/v1` hash of the manifest and never the hash of an archive file (doc 09 §9.4), under the field name docs 08 and 12 use; `variant` (public, confidential); `status_as_of bigint` (an anchored checkpoint); `storage_key`; `consent_decl_id`; `released_by hash32[]` | `status_as_of` names an anchored, non-voided checkpoint | AO | Indefinite |
| `evidence_log_entry` | (`log_id`, `seq`) | The body `qwatt.log_entry` of doc 09 §5.6: `event_type`; `object_hash` or `object_set` (count, root); `object_id`; `state_before`, `state_after`; `inputs_hash`; `rule_set`; `authorised_by hash32[]`; `recorded_at`; `canonical bytea`. Chain: `body_hash`, `entry_hash`. Status columns, each set once: `envelope_hash` (the service key's signature on the body hash, attached after commit; see below) and `first_checkpoint_seq` | Trigger EL-1, under a row lock on `log_head`: `seq = head.seq + 1` and the stored `entry_hash` is recomputed from the head's hash and the body hash. No energy value is a column | AO+S | Indefinite |
| `log_head` | `log_id` | `seq bigint`; `entry_hash hash32` | One row per site and one for `registry` | DER | — |
| `checkpoint` | `checkpoint_seq bigint` | `content_id hash32`; `prev_checkpoint hash32`; `heads_root`; `heads_list_hash`; `log_count int`; `created_at`; `canonical bytea`. Status column: `status` (`PUBLISHED`, `ANCHORED`, `UNANCHORED`, `VOIDED`) | Trigger: `checkpoint_seq` is the predecessor's plus one, `prev_checkpoint` is its content ID, and `log_count` does not fall | AO+S | Indefinite |
| `checkpoint_head` | (`checkpoint_seq`, `log_id`) | `seq`; `entry_hash` | A `log_id` present in one checkpoint is present in every later one (doc 09 §5.6) | AO | Indefinite |
| `anchor` | `checkpoint_seq` | `format` (`cp1`); `network`; `account`; `tx_hash`; `ledger_seq bigint`; `ledger_close_time`; `envelope_xdr bytea`; `signer_keys text[]`; `stand_in boolean` | Unique (`network`, `tx_hash`). Second anchors are rows of `second_anchor` (`kind`, proof file hash) | AO | Indefinite |
| `consumption_record_set` | `content_id hash32` | The content of doc 07 §8.2: measurement points; `consumer_org_id`; `consumption_basis`; `period tstzrange`; `q0 bigint`; `sum_mwh bigint`; `quantity_basis`; `tier`; `consent_decl_id`; `supersedes`; approval envelopes | CS-1: a trigger checks that the covered interval versions tile the period without gap or overlap | AO | Life of the allocations that name it |
| `allocation` | `alloc_id` (`alloc_`) | As doc 07 §8.4: `run_id`; `policy_hash`; `granularity`; `unit tstzrange`; `gen_mp_id`; `lot_id`; `gen_range int8range`; `cons_mp_id`; `consumer_org_id`; `cons_set hash32`; `quantity_wh bigint`; `basis` (`CERT_BACKED`, `ATTRIBUTE_ASSIGNED`); `ctr_id`; `assignment_ref`; `content_id`; `reversed boolean` | The exclusion constraint and range check of doc 07 §8.4 are adopted unchanged (AL-1, AL-2). The study's baseline words the Layer 10 constraint per generation hour; it is carried on counter ranges, which covers hours and also months and years. An `ATTRIBUTE_ASSIGNED` row is inserted together with its `position_claim` row. Insert by `qwatt_matching` only; `reversed` is the one updatable column, set once (AL-6) | AO+S | Indefinite |
| `consumption_unit_balance` | (`cons_mp_id`, `granularity`, `unit_start`) | `consumption_wh`; `allocated_wh` with `CHECK (allocated_wh <= consumption_wh)` | As doc 07 §8.4 (AL-3) | DER | — |
| `matching_period_close` | (`market_boundary`, `granularity`, `unit_start`) | `closed_event`; `reopened_event` | A `MONTH` record needs its month closed for `HOUR` matching (doc 07 §8.6) | AO+S | Indefinite |
| `emission_factor` | `id`; `public_id` (`ef_`); `content_id hash32` | The record of doc 07 §6.1; values as exact decimal `text` or `bigint`; `series`; `version_seq`; `supersedes`; `canonical bytea` | Unique (`series`, `version_seq`). No status column: status is a view over `factor_status_event` (doc 07 §6.1) | AO | Indefinite |
| `calculation_run` | `id`; `public_id` (`calc_`) | The record of doc 07 §7.1: `methodology`; `engine`; `subject`; `status` (`COMPLETED`, `FAILED`); `inputs_root`; `parameters jsonb`; `outputs jsonb`; `labels`; `output_hash`; `supersedes` | A `FAILED` run has no outputs | AO | Indefinite |
| `outbox_event` | `id` | The envelope of 6.1; `published_at` | Written in the producing transaction | AO+S | 90 days after delivery to all consumers |
| `outbox_delivery` | (`event_id`, `consumer`) | `status`; `attempts`; `next_attempt_at`; `delivered_at` | — | DER | 90 days |
| `idempotency_record` | (`principal`, `key`) | `request_hash hash32`; `response_status`; `response_body bytea` (the bytes returned, so that a repeat receives them again); `response_hash`; `created_at` | Inserted in the transaction that changes state (5.1) | DER | 30 days |
| `audit_log` | `id`; partition key `at` | `at`; `principal` (holder reference, key or service); `on_behalf_of`; `action`; `route`; `subject`; `decision` (`ALLOW`, `DENY`); `rule`; `request_id`; `source_ip inet`; `prev_hash`, `row_hash` | Hash-chained per day; the daily head is an entry of the registry log (`audit.head`) | AO, partitioned by month | 2 years for `source_ip`; the rest 10 years (TV05a-07) |
| `session` | `id` | `party_id`; `created_at`; `last_seen_at`; `step_up_at`; `revoked_at` | 7.4 | DER | 30 days after end |
| `incident` | `id`; `public_id` (`inc_`) | `severity`; `playbook`; `opened_at`; `status`; `record_hash` | The signed incident record is an entry of the registry log | AO+S | Indefinite |

Signing log entries. Doc 09 §5.6 has the service key sign each body hash, and the body names `seq`, which is known only under the lock on `log_head`. A call to a key service from inside that transaction would hold a site's head lock across a network call, would make every write, ingestion included, wait on the key service, and would break rule 5 of 6.3. The signature is not an input of `entry_hash`, so it need not be made there. Proposed:

1. The transaction writes the entry with `envelope_hash` empty.
2. A signing worker signs committed entries in `seq` order and sets the column once.
3. An entry without a signature is never published and never cited by a package, and a checkpoint takes as the head of each log its last signed entry.
4. The age of the oldest unsigned entry is a monitored signal (13.1).

The cost is a short span in which a committed entry is unsigned, and a signing backlog that delays checkpoints when the key service is down. Nothing changes for a verifier: check 2 of doc 09 §5.6 sees published, signed entries only. Where the service key is in a hardware module on the server host the call is local, and signing inside the transaction is an option again (11.4). Doc 09 should confirm the rule (TV05a-20).

### 4.8 Partitioning, tenant scoping and the storage options

**Partitioning.** `reading` by month of `received_at`; `interval` by month of `slot_start`; `validation_run`, `validation_decision` and `audit_log` by month. Partitions are created three months ahead by a scheduled job whose failure is an alert. A partition is never dropped while an evidence-log entry names a row in it. Uniqueness across partitions is carried by narrow unpartitioned relations (`reading_key`, `interval_current`), because a unique index on a partitioned table must include the partition key (TV05a-02).

**Tenant scoping.** Every row that belongs to a site carries `site_id`; every row that belongs to a party carries `org_id`. The application sets `app.holder_ref`, `app.org_id` and `app.roles` per transaction, and row-level security policies on site-scoped tables admit a row only if the caller holds an active role assignment whose scope covers its site. This is defence in depth behind the checks of section 8, not the primary control. Specification sketch:

```sql
-- Specification sketch, not production code.
ALTER TABLE energy.interval ENABLE ROW LEVEL SECURITY;
CREATE POLICY site_scope ON energy.interval FOR SELECT USING (
  EXISTS (SELECT 1 FROM party.active_role r
          WHERE r.holder_ref = current_setting('app.holder_ref', true)   -- NULL when unset: no row
            AND (r.scope_site_id IS NULL OR r.scope_site_id = interval.site_id))
);
```

Four conditions make such a policy effective, and each has a database test (10.1):

1. No application role owns a table or may bypass row security. A table's owner is exempt from its policies unless row security is forced on the table.
2. The three settings are set for one transaction only (`SET LOCAL`), so a pooled connection never carries one caller's identity into the next request.
3. A missing setting admits no row: the policy fails closed.
4. Every site-scoped row stores `site_id`, copied from the measurement point where needed, so that a policy needs no join into another module's schema.

**Time-series options.**

| Option | For | Against | Verdict |
|---|---|---|---|
| Native range partitioning | No new component; ordinary backups and restores; constraints and transactions unchanged | No built-in compression or continuous aggregates; partition management is QWATT's job | Chosen (ADR-003) |
| A time-series extension of PostgreSQL | Compression and automatic partition handling inside the same database | One more component to upgrade with every PostgreSQL major; availability on the chosen hosting and licence terms are TO VERIFY (TV05a-09); roll-ups here are plain sums that the lot path already stores | Re-evaluate when measured storage passes about 500 GB or roll-up queries exceed their time budget |
| A separate time-series database | Highest ingest rates | A second store outside the transaction that approves a lot; two backups to keep consistent; 1.4 shows under seven writes per second at 100 sites | Rejected for the planning horizon |

**Object storage.** Requirements, stated functionally:

1. An S3-compatible interface, versioning, and object lock with a retain-until date per object, in the mode that no account, the owner included, can shorten.
2. Separate credentials: the ingestion path may put and get, never delete or change lock settings.
3. Two buckets per environment: private evidence (raw objects, salts, documents, confidential packages) and the public feed (log entries or their hashes, heads lists, checkpoints, public packages, schemas, key records).
4. A second copy of both in another provider or region, also locked.
5. Server-side encryption with keys the provider's staff cannot use without leaving a record, where offered.
6. The retain-until date is set per object at write, from a reviewed configuration value per environment. A lock in this mode cannot be shortened by anyone, so a wrong value cannot be corrected afterwards. The long period applies to `ENV-C` only. `ENV-A` and `ENV-B` buckets use versioning with a short lock (30 days, provisional): simulator and replay objects need no ten-year retention, and a long lock on test data would be a cost that nobody can remove. The first writes of every new bucket are made with the short lock and inspected before the long one is configured.
7. Public access to the feed is granted by the serving layer, not by the lock. An object published in error must be removable from public reach the same day even where its bytes stay locked (14.2, personal-data incident). What protects feed content against change is the anchor and the copies that others hold, not the lock.

Whether the provider in use offers object lock in that mode is TO VERIFY (TV05a-03). The alternatives were set aside for these reasons: files on the server share the server's fate; objects inside the database inflate every backup and are not write-once; public git repositories, used today, cannot hold private data and cannot withdraw anything (doc 02 §12, rank 14). The lock period trades evidence durability against erasure: an object locked for ten years cannot be deleted on request in year two, which is why personal data is kept out of locked objects where the design allows (4.6).

### 4.9 Entity relationship diagram of the physical schema

Principal tables only; link tables, DER tables and PRIV tables are omitted.

```mermaid
erDiagram
  ORGANISATION ||--o{ PARTY : has
  PARTY ||--o{ ROLE_ASSIGNMENT : holds
  PARTY ||--o{ KEY_REGISTRY : controls
  KEY_REGISTRY ||--o{ KEY_EVENT : has
  KEY_REGISTRY ||--o{ SIGNATURE_ENVELOPE : signs
  ORGANISATION ||--o{ SITE : owns
  SITE ||--o{ DEVICE : contains
  SITE ||--o{ MEASUREMENT_POINT : defines
  DEVICE ||--o{ CHANNEL_ASSIGNMENT : feeds
  MEASUREMENT_POINT ||--o{ CHANNEL_ASSIGNMENT : receives
  DEVICE ||--o{ DEVICE_EVENT : records
  DEVICE ||--o{ CALIBRATION_RECORD : has
  RAW_EVIDENCE_OBJECT ||--o{ READING : parsed_into
  DEVICE ||--o{ READING : reports
  READING }o--o{ INTERVAL : bounds
  MEASUREMENT_POINT ||--o{ INTERVAL : has
  INTERVAL ||--o{ VALIDATION_DECISION : judged_by
  QUARANTINE_CASE ||--o{ INTERVAL : holds
  MEASUREMENT_POINT ||--o| AGC : counted_by
  AGC ||--o{ ENERGY_LOT : orders
  ENERGY_LOT ||--|{ LOT_SLOT : covers
  INTERVAL ||--o{ LOT_SLOT : enters
  ENERGY_LOT ||--o{ LOT_APPROVAL : needs
  SIGNATURE_ENVELOPE ||--o{ LOT_APPROVAL : gives
  ENERGY_LOT ||--o| CORRECTION : superseded_by
  ENERGY_LOT ||--o{ DISPUTE : subject_of
  ELIGIBILITY_ASSESSMENT ||--o{ LOT_ELIGIBILITY : applied_as
  ENERGY_LOT ||--o{ LOT_ELIGIBILITY : receives
  ELIGIBILITY_ASSESSMENT ||--o{ ELIGIBILITY_DOCUMENT : cites
  ENERGY_LOT ||--o{ POSITION_CLAIM : carries
  CTR ||--o{ POSITION_CLAIM : claims
  ALLOCATION ||--o| POSITION_CLAIM : claims
  REGISTRY_BINDING ||--o{ CTR : scopes
  CTR ||--o{ REGISTRY_SUBMISSION : handed_as
  CTR ||--o{ EXTERNAL_CONFIRMATION : moved_by
  CONSUMPTION_RECORD_SET ||--o{ ALLOCATION : covered_by
  CALCULATION_RUN ||--o{ ALLOCATION : writes
  EMISSION_FACTOR }o--o{ CALCULATION_RUN : used_in
  ENERGY_LOT }o--o{ EVIDENCE_STATEMENT : described_by
  EVIDENCE_STATEMENT }o--o{ EVIDENCE_PACKAGE : packed_in
  SITE ||--o{ EVIDENCE_LOG_ENTRY : logged_in
  EVIDENCE_LOG_ENTRY ||--o{ CHECKPOINT_HEAD : head_of
  CHECKPOINT ||--|{ CHECKPOINT_HEAD : lists
  CHECKPOINT ||--o| ANCHOR : anchored_by
```

## 5. API endpoint specification

### 5.1 Conventions

| Topic | Rule |
|---|---|
| Base and versioning | `/api/v1`. The path carries the major version. Additions are compatible; a removal or a change of meaning is a new major version, and the old one stays served for at least 12 months (proposal). Object schemas are versioned on their own (9.4) and named inside every body |
| Authentication | Three schemes (section 7): a session for people; a signed request for gateways, connectors and services; none for the public feed |
| Signed acts | An act that doc 11 §3 marks `C` or that changes an evidence object carries its signature envelopes in the body (`authorised_by`). The server verifies each envelope against the canonical payload it recomputes. A session alone never approves anything. Doc 05 words the rule more widely (boundary TB-04: a personal signature on every state-changing request). This specification asks for an envelope on every act that creates or changes an evidence object, a role or a key, and accepts a session with step-up for drafts, uploads and job requests: the service key signs their log entries and the audit log names the person. The difference is open (TV05a-19) |
| Idempotency | Every `POST` that creates or changes state takes an `Idempotency-Key` header. The server stores (principal, key, request hash, response) for 30 days. Same key and same request: the stored response. Same key and another request: `409 idempotency.key_reuse`. The record is inserted in the transaction that changes state, so the change and its record commit or fail together; a second request with the same key that arrives meanwhile waits on the primary key and then receives the stored response. Ingestion is also idempotent by content: the reading key of doc 06 §4.9 and the segment number |
| Concurrency | A transition names the state it expects (`If-Match` with the object's version). A mismatch is `409 state.conflict`, never a silent retry |
| Pagination | Cursor only: `?limit=` (default 100, maximum 1,000) and `?after=<opaque cursor>`, ordered by (creation time, `id`). No offsets. The response carries `next` or `null` |
| Errors | One JSON object: `type` (a URI under the public schema path), `title`, `status`, `code`, `detail`, `request_id`, and `errors[]` with `path` and `code` for field errors. Codes are dotted: `auth.*`, `authz.*`, `ingest.*`, `state.*`, `lot.*`, `ctr.*`, `registry.*` (doc 12 §8.1), and the rule reason codes `dq.*` and `sa.*` (doc 06a §2.5). A code that is not registered fails the test suite, as the reason registry does today (`QWATT:protocol/reasons.json:3`). A standard problem-details media type will be used if one fits (TV05a-05) |
| Batch results | A batch request returns `207`-style per-item results inside a `200` body; one bad reading never rejects its neighbours. A file upload is the exception: all rows or none (doc 06 §4.2) |
| Time | RFC 3339, UTC, `Z`, whole seconds. Periods are `start` and `end`, half-open. A local time appears only in a field named `*_local` next to its zone and tz database version |
| Numbers | Energy and positions are JSON integers in mWh or Wh. A cumulative quantity in mWh (`register_mwh`, `net_mwh`) is a string of decimal digits, because it can pass 2^53 − 1 (doc 06 §5.6; doc 09, C-5); so is an emission total in micrograms (doc 07 §7.2). A field is typed once in its schema: it is always a JSON integer or always a digit string, never one or the other by size. MWh is a display string with exactly six decimals. Emission-factor values are exact decimal strings (doc 07 §6.1). No floating-point number appears in a request or response of the accounting path, and a JSON number with a fraction or an exponent is refused |
| Identifiers | Public IDs with prefixes in paths; content IDs as `sha256:<64 hex>`; a `GET` by content ID is cacheable for ever and its `ETag` is the content ID |
| Limits | Body size, rate and concurrency limits per principal; `413` and `429` with `Retry-After`. Refusals before authentication are logged in aggregate only (8.3) |
| Asynchronous work | `202` with a job resource; the result is an event and a `GET` |
| Environment | Each environment has its own host name and database. A request signed for one environment is refused in another |

Caller-role abbreviations are those of doc 11 §3: PO `platform_operator`, SO `site_owner`, MO `meter_operator`, DP `data_provider`, TV `technical_verifier`, IA `independent_auditor`, CI `certificate_issuer`, RA `registry_administrator`, EB `energy_buyer`, AO `attribute_owner`, PUB `public_observer`. "Svc" is a platform service under the service key. "Own" means within the caller's scope.

### 5.2 Ingestion

| Method and path | Caller | Request and response | Idempotency | Main errors |
|---|---|---|---|---|
| `POST /ingest/segments` | DP (gateway key) | One signed spool segment: readings, device events, raw frames. Response: per-reading state, receipt signed by the service key, next segment number expected | Segment number and hash; reading keys | `401 auth.signature_invalid`; `403 auth.key_revoked` (readings become `REJECTED_AUTH`, the segment is still stored); `409 ingest.segment_fork` (stored, key suspended); `409 ingest.segment_gap` with the number expected |
| `GET /ingest/segments/next?gateway=` | DP | The next segment number expected | Read | `404` |
| `POST /ingest/readings` | DP (signed request), Svc (connector) | Readings in canonical form, without a segment. Response: per-reading state and receipt | Reading key | `422 dq.026.*` per item; `403 ingest.binding_mismatch` |
| `POST /ingest/uploads` | DP, MO, SO, EB (session), own site | A file with declared zone or offset and a tag-mapping template. Response: upload job | File hash | `422 ingest.zone_missing`; `422 ingest.unmapped_tag`; all-or-none |
| `GET /ingest/uploads/{id}` | Uploader, PO | Status and row results | Read | — |
| `GET /ingest/receipts/{reading_content_id}` | Sender, PO, TV | The receipt | Read | `404` |
| `POST /ingest/connectors/{id}/runs` | PO, Svc | Starts a pull from a source under a grant (doc 11 KC-10); the response is stored byte-exact as raw evidence | Connector, cursor | `424 ingest.source_unavailable` |

The receipt is signed after the ingestion transaction commits, because the service key is not called inside a database transaction (4.7). If the key service cannot be reached the server answers `503 ingest.receipt_pending`; the gateway keeps the segment and sends it again; the repeat is recognised by segment number and hash, changes nothing and returns the receipt.

If MQTT is built (TV05a-14), topics will be `qwatt/v1/{site_id}/{device_id}/segments`, one device credential per topic subtree, and the payload the same signed segment.

### 5.3 Devices and sites

| Method and path | Caller | Request and response | Idempotency | Main errors |
|---|---|---|---|---|
| `POST /organisations`, `GET /organisations/{org}` | PO (two persons for `ID-3`) | Organisation record and identity-check record | Key header | `409` duplicate |
| `POST /sites`, `GET /sites/{site}` | PO with SO consent | Site with zone, market boundary | Key header | `422` |
| `POST /sites/{site}/config-versions` | PO proposes, second operator person signs | A signed configuration version | Content ID | `409 state.conflict` |
| `POST /sites/{site}/measurement-points` | PO | Point code, slot length, generation basis | Key header | `422` |
| `POST /devices` | PO, with MO commissioning record and SO consent (all three required) | Device record, profile hash | Serial number | `409 device.serial_bound` |
| `POST /devices/{dev}/events` | MO, PO (person-entered events with document hashes) | Commissioning, seal change, replacement | Content ID | `403 authz.sod` at T3 if the MO is an operator person |
| `POST /devices/{dev}/calibrations` | MO | Calibration record and certificate hash | Content ID | `422` |
| `POST /devices/{dev}/channel-assignments` | PO, co-signed by MO | Channel, point, role, validity | Key header | `409 device.channel_bound` |
| `GET /sites/{site}/status` | SO, MO, DP own; PO, TV | Last reading per device, lag, gaps, spool backlog, clock state, open holds | Read | — |

### 5.4 Validation and quarantine

| Method and path | Caller | Request and response | Idempotency | Main errors |
|---|---|---|---|---|
| `GET /intervals?mp=&from=&to=&state=` | SO, DP own; PO, TV, IA in scope | Intervals with flags, tier, holds | Read | — |
| `GET /intervals/{content_id}/decisions` | As above | Decision records and the run root | Read | — |
| `GET /quarantine/cases`, `GET /quarantine/cases/{qcase}` | PO, TV; SO own | Cases with the evidence each rule requires (doc 06a, field 8) | Read | — |
| `POST /quarantine/cases/{qcase}/proposals` | PO | Proposed release or rejection, evidence IDs, proposer's envelope | Key header | `422 quarantine.evidence_missing` |
| `POST /quarantine/cases/{qcase}/decisions` | TV | Verifier's envelope; the response is the resolution record | Key header | `403 authz.sod` (same person, or data supplier); `409 state.conflict` |
| `GET /holds`, `POST /holds/{id}/lift` | PO, TV | Lift with a signed reason | Key header | `403 authz.sod` (lifter caused the hold) |
| `GET /rule-sets`, `POST /rule-sets` | Read: all. Write: two operator persons | A rule set with its replay diff (doc 06a §2.4) | Content ID | `422 ruleset.vectors_missing`; `409 ruleset.notice_period` |
| `POST /sites/{site}/parameter-sets` | PO proposes, TV signs | Signed parameter set | Content ID | — |
| `POST /validation/replays` | PO | Re-evaluation under a named rule set; creates new decision records, changes none | Rule set, subject range | — |
| `GET /reconciliation/reports`, `POST /reconciliation/outcomes` | PO, TV | A verifier's signed outcome on a failed check (doc 06 §5.5) | Key header | `403 authz.sod` |

### 5.5 Lots and approvals

| Method and path | Caller | Request and response | Idempotency | Main errors |
|---|---|---|---|---|
| `POST /lots` | Svc, PO | Draft for a point and period. Response: the completeness report | Point, period | `409 lot.slot_not_ready` listing slots |
| `GET /lots/{lot}`, `GET /lots/{lot}/proposal` | SO, AO own; PO, TV, IA in scope | The lot; the canonical proposal to sign, with its hash | Read | — |
| `POST /lots/{lot}/proposal-signatures` | PO | Proposer's envelope; lot to `PENDING_APPROVAL` | Envelope hash | `409 lot.slot_in_live_lot`; `409 lot.hold_open` |
| `POST /lots/{lot}/approvals` | TV | Verifier's envelope and recomputation report. Response: the approved lot document with `lot_seq`, `r0`, range and counter values | Envelope hash | `403 authz.sod`; `409 lot.recomputation_mismatch`; `409 state.serialization` (retry) |
| `POST /lots/{lot}/rejections` | TV | Signed reason | Envelope hash | — |
| `POST /lots/{lot}/declarations` | SO, AO own | A `declare` envelope. Recorded always; raises the level only under doc 11 SOD-09 | Envelope hash | — |
| `POST /lots/{lot}/reviews` | IA in scope | A `review` envelope bound to a scope document. Changes no state | Envelope hash | `403 authz.scope` |
| `POST /corrections`, `GET /corrections/{corr}` | PO proposes, TV approves | Cause, evidence, interval versions; then the lot endpoints for the correcting lot | Key header | `409 correction.slot_not_final` |
| `POST /lots/{lot}/withdrawals` | PO and TV | Two envelopes | Key header | `409 lot.referenced` |
| `GET /measurement-points/{mp}/counter` | PO, TV, IA; SO, AO own | `head_wh`, `net_mwh` (digit string), `backed_wh`, dispositions by range | Read | — |
| `POST /disputes`, `GET /disputes/{disp}` | Any role holder with standing; others file a report | Grounds, evidence hashes, claimant's signature | Key header | `422` |
| `POST /disputes/{disp}/transitions` | PO, TV as handler; IA at the external stage | Triage, assignment, decision, escalation, closure, each signed | Key header | `403 authz.sod` (handler signed the disputed act) |

### 5.6 Eligibility

| Method and path | Caller | Request and response | Idempotency | Main errors |
|---|---|---|---|---|
| `POST /eligibility/assessments` | PO | Draft for a point, kind and window | Key header | `409` overlapping window |
| `POST /eligibility/documents` | SO, AO own; PO naming the source | Document upload to private storage; returns content ID and commitment | File hash | `422 upload.credential_detected` (doc 12 §8.3) |
| `POST /declarations` | SO, AO, MO own | A signed declaration | Envelope hash | — |
| `POST /eligibility/assessments/{elig}/signatures` | PO as assessor, TV as reviewer | Envelopes; the result is computed, never sent | Envelope hash | `403 authz.sod` |
| `GET /lots/{lot}/eligibility` | SO, AO own; PO, TV, IA | Both assessments and the lot-level conditions | Read | — |

### 5.7 Statements and packages

| Method and path | Caller | Request and response | Idempotency | Main errors |
|---|---|---|---|---|
| `POST /statements` | PO and TV | Lots, type; signed by the service key after both envelopes verify | Key header | `409 lot.hold_open`; `403 consent.missing` for public release |
| `GET /statements/{stmt}` | Own scope; public if released | The statement with tier, level, review status | Read | — |
| `POST /packages` | PO | Statement IDs, variant, `status_as_of`. Asynchronous | Key header | `409 checkpoint.not_anchored` |
| `POST /packages/{pkg}/release` | PO and TV; SO consent for public | Places the package in the public feed or hands the confidential variant to a named recipient | Key header | `403 consent.missing` |
| `GET /packages/{pkg}` | Scope of the variant | Manifest and download location | Read | — |

### 5.8 Verification (public)

The public surface is a set of static files in the public feed bucket, content-addressed where possible and served by any static host. No API server and no account is in the trust path (doc 09 §9.1). The server writes them; it does not serve them.

| Method and path | Caller | Response | Notes |
|---|---|---|---|
| `GET /feed/trust-roots.json` | PUB | Anchoring account, network, signer set at a stated ledger, registry-log genesis hash, verifier release hash | Convenience only: a verifier compares these with values obtained elsewhere (doc 09 §5.10) |
| `GET /feed/checkpoints/latest.json`, `/feed/checkpoints/{seq}.json` | PUB | Checkpoint, anchor record, status | `latest` is the only mutable file |
| `GET /feed/checkpoints/{seq}/heads.json` | PUB | Heads list | — |
| `GET /feed/logs/{log_id}/{from_seq}-{to_seq}.json` | PUB | Entry bodies, or body hashes only where the site owner has not consented | Fixed-size pages that never change once full |
| `GET /feed/keys/…`, `/feed/schemas/{name}/{version}.json`, `/feed/rule-sets/{version}.json`, `/feed/methodologies/{id}/{version}`, `/feed/emission-factors/{ef}.json` | PUB | Key records and events; schemas; rule sets; methodology texts; factor versions whose licence allows display | Never changed after publication |
| `GET /feed/statements/{stmt}.json`, `/feed/packages/{pkg}/…` | PUB | Released statements and public packages | — |
| `POST /api/v1/public/reports` | PUB | A discrepancy report: object ID, description, optional contact. Logged and triaged; changes no state (doc 11 §9.2) | Rate-limited; the only public write |

### 5.9 Checkpoints

| Method and path | Caller | Request and response | Idempotency | Main errors |
|---|---|---|---|---|
| `POST /checkpoints` | Svc (proposer service), on a timer or after a revocation | Builds the heads list and checkpoint, publishes them with a pending transaction carrying one signature | `checkpoint_seq` | `409 checkpoint.predecessor_pending` |
| `GET /checkpoints/{seq}` | PO, TV | Status, refusal reason if any | Read | — |
| `POST /checkpoints/{seq}/anchor-records` | Svc | Records the anchor after reading it from the ledger with two readers and from the second service's public log. The second operator service calls no QWATT API to sign: it reads the feed and writes its own log (doc 09 §5.6) | `tx_hash` | `409 anchor.reader_disagreement` |
| `POST /checkpoints/{seq}/void` | Two operator persons | `checkpoint.voided` event | Key header | — |
| `GET /signer-sets` | All | Signer sets by ledger range | Read | — |

### 5.10 Certificate tracking and external confirmations

| Method and path | Caller | Request and response | Idempotency | Main errors |
|---|---|---|---|---|
| `POST /ctrs` | PO | Binding, point, declared period. The server selects positions (doc 08 §B.2) and inserts the claims. Response: the candidate in `DRAFT` | Point, period, binding | `409 ctr.period_overlap` (CL-2, CL-3); `409 ctr.descriptor_unconfirmed`; `422 ctr.below_one_mwh` |
| `POST /ctrs/{ctr}/transitions` | PO; TV co-signs X-03; system for X-04, X-06 | Internal transitions X-02 to X-06 and X-21 only | Key header | `409 state.conflict`; `403 authz.sod`; `409 ctr.hold_open` |
| `POST /ctrs/{ctr}/authorisations` | AO; SO where the scheme asks | The attribute owner's envelope for X-05 | Envelope hash | `409 ctr.claim_key_in_use` |
| `POST /external-confirmations` | Registrant (SO or AO), EB for its own statement, PO naming the source; CI, RA only if integrated | The document; stored in object storage first; returns `xconf_` | `registry` and content ID | `422 upload.credential_detected` |
| `POST /external-confirmations/{xconf}/checks` | TV who is not the uploader | Checks C-1 to C-9 and the checker's envelope. Acceptance applies the transition of doc 08 §B.4 in the same transaction | Envelope hash | `403 authz.sod`; `409 ctr.out_of_order` (sets `CONFLICT`); `409 ctr.quantity_above_request` |
| `GET /ctrs/{ctr}`, `GET /ctrs/{ctr}/history` | SO, AO, EB own; PO, TV, IA | State, holds, sync status, labels of doc 08 §B.7; versions and confirmations | Read | — |

No endpoint transfers or redeems a certificate. Those acts happen in the registry, by the account holder (doc 11 §3; doc 12 §8.3).

### 5.11 Registry adapters

| Method and path | Caller | Request and response | Idempotency | Main errors |
|---|---|---|---|---|
| `GET /registries`, `GET /registries/{reg}/descriptor` | All authenticated | Descriptor with evidence level per entry (P-1) | Read | — |
| `POST /registries/{reg}/descriptor-versions` | Two operator persons | A new descriptor version | Content ID | `422 registry.entry_unconfirmed` enabling `file` or `api` |
| `POST /registry-bindings` | PO with SO or AO declaration | Binding draft (P-2 input) | Registry, scope | `409 registry.binding_exists` |
| `POST /registry-submissions` | PO; TV signs the pack | One operation P-2, P-4, P-5 or P-11 as an outbox row | Delivery key | `409 registry.duplicate`; `409 ctr.claim_key_in_use` |
| `GET /registry-submissions/{rsub}` | PO, TV; registrant own | Status and deadline (P-10) | Read | — |
| `POST /registry-submissions/{rsub}/handover-records` | PO and the registrant | Signed record that the pack was handed over | Key header | — |
| `POST /reconciliation-runs`, `GET /reconciliation-runs/{rrec}` | PO runs, TV signs | Registry exports by content ID; line verdicts (P-9) | Registry, account, period, input hashes | `424 registry.source_down` |
| `GET /claim-status?mp=&from=&to=`, `POST /claim-status/checks` | PO, TV; SO, AO own | Values with basis and validity; a recorded registry check | Key header | — |

### 5.12 Consumption and matching

| Method and path | Caller | Request and response | Idempotency | Main errors |
|---|---|---|---|---|
| `POST /consumption/record-sets` | PO, from data an EB or its DP supplied | A set for a point and period with consent reference | Content ID | `422 consumption.incomplete` (CS-1) |
| `POST /consumption/record-sets/{id}/signatures` | PO, TV | Proposer and verifier envelopes | Envelope hash | `403 authz.sod` |
| `POST /matching/assignments` | AO | The attribute owner's signed instruction for `ATTRIBUTE_ASSIGNED` allocations | Envelope hash | — |
| `POST /matching/policies` | Two operator persons | A policy by content ID | Content ID | — |
| `POST /matching/runs` | PO; executed by Svc under `qwatt_matching` | Policy, period, boundary. Asynchronous; one serializable transaction | Policy, period, ledger-state hash | `409 matching.invariant` (run recorded as `FAILED`); `409 matching.period_closed` |
| `POST /matching/period-closes` | PO and TV | Closes a month or year for `HOUR` or `MONTH` matching | Unit | — |
| `GET /allocations`, `GET /matching/runs/{calc}` | EB, AO, SO own; PO, TV, IA | Records with computed state and backing status | Read | — |

### 5.13 Emission factors and calculations

| Method and path | Caller | Request and response | Idempotency | Main errors |
|---|---|---|---|---|
| `POST /emission-factors` | PO | Draft version with the source artefact's hash | Content ID | `422 factor.unit_not_read` |
| `POST /emission-factors/{ef}/transcriptions` | TV who did not draft | The reviewer's independent transcription, entered without sight of the draft's values (doc 07 §6.3) | Key header | `409 factor.transcription_differs` |
| `POST /emission-factors/{ef}/status-events` | PO and TV | `APPROVED`, `REJECTED`, `WITHDRAWN` with both envelopes | Envelope hash | `403 authz.sod` |
| `GET /emission-factors`, `GET /methodologies` | All authenticated; public where the licence allows | Factor versions with type, valid uses, evidence level | Read | — |
| `POST /calculations`, `GET /calculations/{calc}` | PO; EB own | Methodology, subject, period. Response: run record with `output_hash` and mandatory labels | Methodology, inputs root, parameters | `422 calc.factor_use_not_allowed` |

### 5.14 Administration

| Method and path | Caller | Request and response | Idempotency | Main errors |
|---|---|---|---|---|
| `POST /role-assignments` | Two operator persons; the auditor's acceptance for IA | Grant with identity evidence and relationship declaration hashes | Key header | `409 role.incompatible`; `409 role.relationship_bars_auditor` |
| `POST /role-assignments/{id}/suspension`, `/lift`, `/end` | One operator person to suspend; two to lift or end | Signed event | Key header | `403 authz.second_person_required` |
| `POST /keys/enrolments`, `POST /keys/{key}/challenge-responses` | The holder; two operator persons accept | Public key, signed challenge naming role and scope (doc 11 §2) | Public key | `409 key.already_enrolled` |
| `POST /keys/{key}/rotation`, `/suspension`, `/revocation` | Holder for own key; one operator person to suspend; two to revoke with a compromise time | `key.*` event and an immediate checkpoint | Key header | — |
| `POST /accreditation-records`, `POST /relationship-declarations` | Two operator persons; the declaring party | Records of doc 11 SOD-03 and §8 | Key header | — |
| `GET /audit-log` | PO; IA in scope | Entries, cursor-paged | Read | — |
| `POST /incidents`, `POST /incidents/{inc}/records` | PO | Incident and its signed record | Key header | — |
| `POST /privacy/requests` | Any data subject, after identity check | Access, rectification or erasure request; a tracked case | Key header | — |
| `GET /system/health` | Monitoring | Liveness and the signals of 13.1 | Read | — |

## 6. Event schema

### 6.1 Envelope

One envelope for every domain event, stored in `outbox_event`. Specification example; values are illustrative.

```json
{
  "schema": "qwatt.event",
  "schema_version": "1.0.0",
  "id": "0195b2c4-7a10-7c3e-9a4f-3b2a1c0d9e8f",
  "type": "lot.approved",
  "type_version": 1,
  "occurred_at": "2027-03-01T10:15:02Z",
  "environment": "ENV-A",
  "actor": { "kind": "service", "key_id": "key_01JH3Z8Q4T6V8X0B2D4F6H8K0M", "on_behalf_of": ["key_01JH3Z9A…", "key_01JH3ZB7…"] },
  "subject": { "kind": "lot", "id": "lot_01JH40C2…", "site_id": "site_01JH3Y…" },
  "payload_hash": "sha256:5d0c…e1a7",
  "payload": { "state_before": "PENDING_APPROVAL", "state_after": "APPROVED" },
  "log_ref": { "log_id": "site_01JH3Y…", "seq": 18233, "entry_hash": "sha256:9e41…07bc", "prev_entry_hash": "sha256:11fa…c920" },
  "correlation_id": "0195b2c4-79ff-7b1e-8c2d-000000000001",
  "causation_id": null
}
```

| Member | Rule |
|---|---|
| `id` | UUIDv7; consumers de-duplicate on it |
| `type`, `type_version` | A dotted name and an integer. The name is owned by the document that defines the event (doc 09 §5.6); a breaking payload change is a new `type_version` |
| `occurred_at` | Service time, informative. Order comes from `log_ref.seq` within a log and from checkpoints across logs (doc 09 §7.2), never from this field |
| `actor` | The key that produced the event and, for an act authorised by people, the keys of their envelopes. No personal name |
| `subject` | Kind, public ID and site, so that a consumer can scope and order per subject |
| `payload_hash` | For an evidence-log event: the object hash or commitment that the log entry carries. Otherwise the hash of the canonical payload |
| `payload` | Identifiers and state names. Never an energy value of a site without publication consent, never personal data |
| `log_ref` | Present only where the event is an evidence-log entry. `prev_entry_hash` is the previous-hash of the brief; it is the chain value of doc 09 §5.6, copied, not recomputed |

### 6.2 Event types

"Log" names the evidence log that carries the event: S the site log, R the registry log, — none. Names in the first three rows are those of doc 06 §5.3 and doc 09; the others are proposed here for the owning documents to confirm.

| Group | Types | Producer | Consumers | Log |
|---|---|---|---|---|
| Readings | `reading.received`, `reading.accepted`, `reading.rejected_schema`, `reading.rejected_auth`, `reading.duplicate` (as object sets per segment) | `ingest` | `energy`, observability | S |
| Intervals | `interval.normalized`, `interval.validated`, `interval.quarantined`, `interval.rejected`, `interval.released`, `interval.reconciled`, `reconciliation.report` | `energy`, `validation` | `lots`, `validation` (cases), observability | S |
| Lots | `lot.drafted`, `lot.proposed`, `lot.approved`, `lot.rejected`, `lot.disputed`, `lot.dispute_closed`, `lot.superseded`, `lot.withdrawn`, `correction.recorded`, `lot.eligibility_assessed` | `lots`, `eligibility` | `eligibility`, `ctr`, `matching`, `export`, notifications | S |
| Device and site | `device.registered`, `device.event_recorded`, `site.config_changed`, `channel.assigned` | `asset`, `ingest` | `validation`, `eligibility` (re-assessment triggers) | S |
| Holds and positions | `hold.set`, `hold.lifted`, `position.disposition_changed` | `validation`, `lots`, `ctr`, `matching` | `lots`, `ctr`, `matching` | S |
| Disputes | `dispute.opened`, `dispute.triaged`, `dispute.decided`, `dispute.escalated`, `dispute.closed` | `disputes` | `lots`, `ctr`, notifications | S |
| Eligibility | `eligibility.assessment_signed`, `eligibility.assessment_superseded`, `declaration.recorded` | `eligibility` | `lots`, `ctr` | S |
| Certificate tracking | `ctr.created`, `ctr.transitioned`, `ctr.split`, `ctr.closed`, `xconf.received`, `xconf.checked`, `ctr.sync_status_changed` | `ctr`; `registry` for `xconf.*` | `matching`, `registry`, notifications | S |
| Registry | `registry.submission_prepared`, `registry.submission_handed_over`, `registry.submission_status_changed`, `registry.reconciled`, `registry.claim_status_changed`, `registry.descriptor_published` | `registry` | `ctr`, notifications | S; descriptor R |
| Matching | `consumption.record_set_approved` (consumption site's log), `allocation.recorded`, `allocation.reversed`, `matching.period_closed`, `matching.period_reopened` | `matching` | `carbon`, `export` | S (generation site, doc 09 §5.6) |
| Carbon | `factor.status_changed`, `calculation.completed`, `calculation.failed`, `matching.policy_published` | `carbon`, `matching` | `export`, notifications | R |
| Statements | `statement.released`, `statement.superseded`, `package.released` | `export` | notifications | S |
| Keys and roles | `key.enrolled`, `key.rotated`, `key.suspended`, `key.suspension_lifted`, `key.revoked`, `role.granted`, `role.suspended`, `role.ended`, `signer_set.changed`, `anchor_account.succeeded` | `keys`, `party` | Every module that verifies envelopes; `evidence` (immediate checkpoint) | R |
| Checkpoints | `checkpoint.published`, `checkpoint.anchored`, `checkpoint.unanchored`, `checkpoint.refused`, `checkpoint.voided` | `evidence` | observability, `keys` (anchor points) | `voided` in R; the others are the feed itself |
| Versions | `schema.published`, `rule_set.published`, `methodology.published`, `release.recorded`, `contract.deployed`, `contract.closed`, `legacy_chain.imported` | `validation`, `carbon`, `platform` | Verifier releases | R |
| Operations | `audit.head`, `incident.recorded`, `database.restored`, `log.gap_declared` | `platform` | — | R |
| Operations, not evidence | `ingest.lag_exceeded`, `alert.raised`, `alert.acknowledged`, `backup.completed`, `restore_drill.completed`, `notification.requested` | `platform` | Alerting, notifications | — |

`allocation.reversed`, `matching.period_closed` and `matching.period_reopened` are the names doc 07 §10.4 asks for.

### 6.3 Delivery

1. The producing module inserts the `outbox_event` row in the transaction that changes state. For an evidence event the same transaction appends the log entry (2.4, rule 4).
2. A dispatcher claims undelivered rows with `FOR UPDATE SKIP LOCKED`, calls each subscribed consumer and records the outcome in `outbox_delivery`. Delivery is at least once.
3. Consumers are idempotent on `id` and process events of one subject in `log_ref.seq` order; an event that arrives early waits.
4. A consumer that fails is retried with back-off; after a limit the row is parked and raises an alert with the module's owner. The oldest undelivered event is a monitored signal (13.1).
5. Nothing leaves QWATT through the outbox without an adapter: notifications to people and registry tasks (doc 12 §5.2) are consumers. No external call is made inside a database transaction.

## 7. Authentication architecture

### 7.1 People

| Element | Design |
|---|---|
| Sign-in | Single sign-on through one OpenID Connect identity provider. QWATT stores no password |
| Second factor | WebAuthn authenticators (hardware security keys or platform passkeys) are mandatory for `platform_operator`, `technical_verifier` and `independent_auditor` accounts. Codes by SMS or e-mail are not accepted for these roles. Other roles meet `ID-1` of doc 11 §2 with any second factor the provider offers; a WebAuthn authenticator is recommended |
| Account binding | The provider's subject identifier is bound to one `party` at the identity check of doc 11 §2. One person, one account, one `holder_ref`; shared accounts are refused |
| Step-up | Before a signed act is accepted, the session must show a WebAuthn assertion no older than five minutes (provisional). The step-up proves presence; it is not the approval. It is obtained by sending the person back to the identity provider for a fresh authentication and checking, in the assertion returned, when and by which method the person authenticated. Whether the provider chosen reports the method and can be made to ask for the authenticator again is part of TV05a-06; if it cannot, the server must itself act as WebAuthn relying party for step-up, with each authenticator enrolled a second time |
| Approval signature | The approval is an Ed25519 envelope (doc 09 §5.4) made with the person's own key (doc 11 KC-03). The server sends the canonical payload and its hash; the signing tool recomputes the hash from the payload with the protocol core, shows what is being signed and returns the envelope. QWATT never holds a personal private key |
| Signing tools | Version 1: the command-line verifier's `sign` command with a key held on the person's own device or hardware key, as signing is done today through stellar-cli identities (`QWATT:docs/RUNBOOK.md:19-24`). Declaration keys of site and attribute owners may sign through a wallet, as the existing statement page does (doc 11 KC-04). A WebAuthn assertion is not used as the approval signature: it signs the authenticator's own structure, not the envelope's message, and would add a second algorithm beside ADR-012. Whether the founders' hardware keys can sign an arbitrary Ed25519 message is TO VERIFY (TV05a-04). Which key a site owner, a buyer or an auditor can realistically use from a browser is open in doc 05 (rule UX-3, TV05-05) and here (TV05a-19) |
| Recovery | Lost authenticator: identity re-check by two operator persons. Lost personal key: a new key after re-check; the old one is revoked (doc 11 KC-03) |

### 7.2 Services, gateways and devices

| Principal | Credential | Provisioning | Request authentication | Revocation |
|---|---|---|---|---|
| Platform service | Operator service key (KC-02) in a key management service or hardware module (11.4) | Enrolled by an event two operator persons sign | In-process; signs log entries, receipts and manifests | `key.revoked`, then a new key by the same two-person event |
| Proposer and second operator services | Anchoring keys (KC-06), one per host and person | As today: generated on the host that uses them (`QWATT:docs/RUNBOOK.md:19-24`); proposed encrypted at rest or hardware-backed | They sign Stellar transactions only. The second service reads the public feed anonymously and, for sites without publication consent, entry bodies over a read-only signed request | Signer change with all three keys, or account succession (doc 09 §7.3) |
| Gateway | One Ed25519 device key per gateway (KC-01), generated on the device and never exported; in a secure element where the hardware has one (TV05a-10) | At commissioning, on site, by the meter operator: two operator persons create a single-use enrolment code bound to site and device, valid 24 hours (provisional); the gateway generates its key and signs a challenge naming role and scope; the whole public key is compared; `key.enrolled` is logged | Every request is signed: key ID, timestamp within ±300 s (doc 06 §4.9), single-use nonce, body digest. Mutual TLS with a certificate bound to the same key is an equivalent option. A standard message-signature format will be used if one fits (TV05a-05). Segments and readings carry their own content signatures, which outlive the session | One operator person suspends, two revoke (doc 11 KC-01). After revocation the session is refused, later segments are stored and their readings `REJECTED_AUTH` (doc 06 §4.3) |
| Connector to a vendor or distributor source | The source's credential, granted by the site owner (KC-10), held in the secret store and named in the database by reference only | A signed grant declaration | Outbound only | The site owner revokes at the source; the grant row is ended |
| Meter, inverter | None. Plain Modbus has no authentication [R5:S32] (snippet-level, TO VERIFY) | — | Identity rests on read-back, register continuity, seals and the second source (doc 06 §3.8) | Device replacement record |
| Uploader of a file | A person's session | — | Session and, for a declaration, an envelope | Role suspension |

Routine rotation of a gateway key. Under doc 09 §7.2 a signature counts only if its anchor point lies inside the key's validity window, and a segment's anchor point is that of its delivery. A segment signed with the old key and delivered after the rotation event would therefore fall outside the window. The rotation procedure must drain the spool first: the gateway delivers every segment, receives the receipts, and only then signs the rotation request. This applies doc 09's rule to the question doc 06a raised (TV06a-21); doc 06 §4.3 adopts it (TV05a-16).

Gateway clock and the request window. A gateway that returns from a long outage with a clock outside ±300 s would be refused by the freshness check and could not deliver the spool it exists to deliver. The refusal (`401 auth.clock_skew`) therefore carries a single-use challenge issued by the server, valid for 300 s. The gateway signs its next request over that challenge in place of its own timestamp and delivers. It does not adopt the server's time as its clock. The offset between the two clocks is recorded as a device event and reaches `DQ-005`, which judges the readings; the transport check shows only that the sender is live. Docs 06 and 06a should confirm this exception (TV05a-16).

### 7.3 Public access

The public feed needs no credential and sets no cookie. It is served from static storage with caching. The one public write, the discrepancy report, is rate-limited and creates no state change. Verification runs in the visitor's browser or in the offline verifier; a confidential package is opened locally and never uploaded (doc 09 §9.1).

### 7.4 Sessions and credentials

| Topic | Rule |
|---|---|
| Session | Server-side row in `session`; the browser holds an opaque random identifier in a cookie with `Secure`, `HttpOnly` and `SameSite=Strict`. One exception: the short-lived cookie that carries the state and nonce of a sign-in request across the redirect to the identity provider is `SameSite=Lax`, because a strict cookie is not sent when the provider redirects back; it is deleted at the callback |
| Lifetime | Idle 30 minutes, absolute 12 hours (provisional); step-up validity five minutes |
| Cross-site request forgery | A per-session anti-forgery value on every state-changing request, in addition to `SameSite` |
| Identity assertions | The provider's signed assertion is checked for issuer, audience, nonce and expiry at sign-in and is not kept as a credential afterwards |
| Bearer credentials | None in browsers and none for gateways: gateway requests are signed with the device key. No long-lived shared secret authenticates anything that writes evidence |
| Revocation | Ending a role or suspending a party ends its sessions in the same transaction |
| Break-glass | Recovery codes for the identity provider and the source-control organisation, offline, held by two persons (doc 11 KC-11). Their use is an incident record |
| The AI coding assistant | It holds no account, no role and no key, and has no read access to key material; its actions on hosts are logged under the delegating person (doc 11 SOD-08) |

### 7.5 Deliberately not built

- A password database, password reset flows or one-time codes by SMS.
- Custody of anyone's personal, declaration or auditor key.
- Sign-in with a wallet. A wallet signs declarations; it does not open a session.
- Storage or use of registry logins (doc 12 §8.3).
- Threshold or aggregated signatures: each signer stays visible as one envelope (doc 09 §5.5).
- An authorization server for third-party applications, or programmatic access for buyers. Added only when a named integration needs it.
- Identity on a ledger.

## 8. Authorization matrix (technical)

### 8.1 Endpoint groups by role

This matrix restates doc 11 §3 per endpoint group; where the two differ, doc 11 prevails. Each cell is write / read. `A` allow. `Ao` allow within own scope. `C` allow only with the co-signature doc 11 §3 names. `D` deny. `E` the act happens in the external scheme's system. A dash means the group has no such operation for the role.

| Endpoint group | PO | SO | MO | DP | TV | IA | CI | RA | EB | AO | PUB |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 5.2 Ingestion | Ao / A | Ao / Ao | Ao / Ao | Ao / Ao | D / A | D / Ao | D / D | D / D | Ao / Ao | D / D | D / D |
| 5.3 Devices and sites | C / A | C / Ao | C / Ao | D / Ao | D / A | D / Ao | D / D | D / D | D / D | D / Ao | D / D |
| 5.4 Validation and quarantine | C / A | D / Ao | D / Ao | D / Ao | C / A | D / Ao | D / D | D / D | D / D | D / Ao | D / D |
| 5.5 Lots: propose, approve, correct, withdraw | C / A | D / Ao | D / D | D / D | C / A | D / Ao | D / D | D / D | D / D | D / Ao | D / D |
| 5.5 Lots: declarations and reviews | D / A | Ao / Ao | D / D | D / D | D / A | Ao / Ao | D / D | D / D | D / D | Ao / Ao | D / D |
| 5.5 Disputes: open | A | Ao | Ao | Ao | A | A | A | A | Ao | Ao | A (report) |
| 5.5 Disputes: resolve | C | D | D | D | C | A | E | E | D | D | D |
| 5.6 Eligibility: assert | D | Ao | D | D | D | D | D | D | D | Ao | D |
| 5.6 Eligibility: review | C / A | D / Ao | D / D | D / D | C / A | D / Ao | D / D | D / D | D / D | D / Ao | D / D |
| 5.7 Statements and packages: release | C | C (consent) | D | D | C | D | D | D | D | D | D |
| 5.7 and 5.8 Export and public feed: read | A | Ao | Ao | Ao | A | A | Ao | Ao | Ao | Ao | A (public only) |
| 5.9 Checkpoints | C / A | D / A | D / A | D / A | D / A | D / A | D / A | D / A | D / A | D / A | D / A |
| 5.10 Candidates and internal transitions | C / A | D / Ao | D / D | D / D | C / A | D / Ao | D / D | D / D | D / Ao | D / Ao | D / D |
| 5.10 Authorise an issuance request | C | C | D | D | C | D | E | D | D | C | D |
| 5.10 Record an external confirmation | C | Ao | D | D | C | D | A | A | Ao | Ao | D |
| Transfer or redeem a certificate | D | D | D | D | D | D | D | E | E | E | D |
| 5.11 Registry adapters | C / A | Ao / Ao | D / D | D / D | C / A | D / Ao | E | E | D / D | Ao / Ao | D / D |
| 5.12 Consumption data and assignments | C / A | D / Ao | D / D | Ao / Ao | C / A | D / Ao | D / D | D / D | Ao / Ao | Ao / Ao | D / D |
| 5.12 Matching runs and period closes | C / A | D / Ao | D / D | D / D | C / A | D / Ao | D / D | D / D | D / Ao | D / Ao | D / D |
| 5.13 Emission factors and calculations | C / A | D / A | D / A | D / A | C / A | D / A | D / A | D / A | D / A | D / A | D / A (licence permitting) |
| 5.14 Role grants, suspensions, accreditation records | C / A | D / D | D / D | D / D | D / A | Ao / Ao | D / D | D / D | D / D | D / D | D / D |
| 5.4, 5.12, 5.13 Rule-set, policy and methodology versions | C / A | D / A | D / A | D / A | C / A | D / A | D / A | D / A | D / A | D / A | D / A |
| 5.14 Own key: enrol, rotate, revoke | Ao | Ao | Ao | Ao | Ao | Ao | D | D | Ao | Ao | D |
| 5.14 Audit log and incidents | A / A | D / D | D / D | D / D | D / A | D / Ao | D / D | D / D | D / D | D / D | D / D |

Notes. The operator's own ingestion scope is tier T0 data and retrievals under a grant (doc 11 §3). Validation itself is the service's act and no person's (doc 11 §3: allowed to the operator alone); the `C` cells of row 5.4 are quarantine decisions, holds, parameter sets and reconciliation outcomes. A role grant needs two operator persons; the technical verifier as a role grants nothing, and the auditor's only write in that row is the acceptance of its own assignment. The independent auditor changes no object state anywhere: its only write is a signed review. `CI` and `RA` have no QWATT account under the `manual` adapter; their columns matter only if an integration exists.

### 8.2 Enforcement points

| # | Point | What it enforces |
|---|---|---|
| 1 | Edge | TLS, size and rate limits, environment host name |
| 2 | Authentication | Session or request signature resolved to a principal: `holder_ref`, organisation, key, relationship class |
| 3 | Route policy | Deny by default. The matrix above is a data file in the repository, generated from a machine-readable copy of doc 11 §3; a route without a policy fails the build, and a generated test calls every route as every role |
| 4 | Scope | "Own" is resolved from active role assignments in the module interface, and again by row-level security (4.8) |
| 5 | Signatures and separation of duties | The domain function verifies each envelope (the seven checks of doc 09 §5.4) and applies the rules below on the person behind the key |
| 6 | Database | Triggers RA-1 to RA-3, the co-signer triggers, the transition triggers, the exclusion constraints, append-only privileges (4.5) |
| 7 | Outside the system | The offline verifier recomputes levels, statuses and uniqueness from a package; nothing above is trusted by a third party |

Governance rules of doc 11 and where they are enforced:

| Rule | Enforcement in this specification |
|---|---|
| SOD-01: proposer and approver differ, on the person | `holder_ref` is copied into every envelope row; unique and trigger constraints compare persons, not keys (`lot_approval`, `quarantine_case`, `external_confirmation`, `eligibility_assessment`). A key shared by two persons cannot be detected (doc 11 OC-06) |
| Relationship class per key | Column of `key_registry`, copied into the envelope, checked against the key record at insert |
| SOD-09: authorization level computed | A function over the valid envelopes of a lot: counts distinct `holder_ref`; a `declare` envelope raises the level only if its key's relationship class is not `operator` and no relationship declaration ties the signer to QWATT; stored for query, recomputed by the verifier |
| SOD-03: review status computed | A function over `review` envelopes, the reviewer's relationship declarations and a matching `accreditation_record` whose scope and validity cover the subject and date. No endpoint sets it |
| SOD-10: one person suspends, two lift | Suspension endpoints accept one envelope and start a 72-hour co-signature timer whose expiry is an alert; lift, grant and revoke endpoints refuse fewer than two envelopes from different persons |
| No single-person fallback in `ENV-C` | The approval function refuses to complete a lot with one person when the environment is `ENV-C` |
| Dispute stages of doc 11 §9.2 | `dispute.stage` and its transition trigger (4.5) |
| The QWATT entity is not owner or buyer where it approves | Trigger RA-3 (4.2) |
| SOD-02: founders never auditors | Trigger RA-2 (4.2) |
| SOD-07: change control | Section 9.3 |

### 8.3 Audit logging of denials

- Every decision of points 3 to 6, allow or deny, on a state-changing route writes one `audit_log` row: principal, route, subject, the rule that decided, request ID. Reads of confidential objects are logged too.
- The audit row is written on its own database connection and commits whether or not the request's transaction does. A denial rolls the request back, and its record must survive that. An `ALLOW` row records the decision, not the outcome; the outcome is the evidence-log entry.
- A denial after authentication is always logged in full and returns `403` with an `authz.*` code that names the rule class, not the data.
- Denials before authentication are counted per source and minute, not logged one by one, so that a flood cannot fill the log.
- A rise in denials for one principal, any denial by a separation-of-duties rule, and any refused change on an append-only table raise an alert (13.3).
- The log is hash-chained by day, in commit order under a lock on the day's chain head, and its daily head is entered in the registry log, so a removed denial is detectable from outside the database once that head is anchored. Until then it is not. The lock serialises audit writes; at the volumes of 1.4 that is not expected to limit throughput, and the load test measures it (TV05a-01).

## 9. Repository structure

### 9.1 Today

| Repository | Content | Visibility |
|---|---|---|
| `QWATT` | The static site at the root; the pipeline in `protocol/`, `ingest/`, `batch/`, `anchor/`, `relay/`, `live/`, `ops/`, `archive/`; `mining-rig/` and the August 2026 pages; `docs/` | Public, MIT licence (doc 02 §2) |
| `qwatt-soroban` | The contract, the reference model, fixtures, scripts | Private on 2026-12-30 (doc 02 §2) |
| `qwatt-evidence`, `qwatt-verifier-log` | Published feeds and the verifier's log | Public (`QWATT:ops/deploy/env.example:23`, `:39`) |

Root `npm test` and CI run different sets of suites, and `npm test` fails on a clean clone without the relay's dependencies (doc 02 §5, weaknesses 6 and 7).

### 9.2 Proposed layout

One repository for everything Version 1 builds, so that the protocol core, the schemas and the vectors cannot drift between server, gateway, verifier and pages. Specification tree:

```text
QWATT/
  packages/
    protocol/        canonical form QCJ-1, hashes, Merkle MT-1, envelopes; no dependency
    schemas/         JSON Schemas by name and version; registry of hash tags
    rules/           rule engine, rule sets, reason codes, solar-position reference (doc 06a)
    methodologies/   calculation methods and the arithmetic profile (doc 07)
    vectors/         conformance vectors for every package; vectors/independent/ (10.1)
    verifier/        the offline verifier and its sign command
    gateway/         the gateway agent, adapters and device profiles
    server/          the modular monolith
      src/modules/<module>/{api,domain,store,events}
      migrations/    forward-only SQL
      policy/        the authorization matrix as data
    anchor/          the checkpoint proposer and the second operator service
    simulator/       ENV-A generator and fault injection
    replay/          ENV-B dataset replay
  site/              the static site and verification pages
  ops/               units, install scripts, external liveness check, drill scripts, runbooks
  docs/architecture/ this study
  legacy/            material kept for the record, outside every build
```

| Existing path | Goes to | Note |
|---|---|---|
| `protocol/evidence.js`, `schema-lite.js`, `statements.js`, `conformance/` | `packages/protocol`, `packages/schemas`, `packages/vectors` | Version 1 objects get the new profile; v1 batch and statement code is kept, because legacy objects are never hashed again (doc 09 §4.3) |
| `protocol/gates.spec.json`, `reasons.json`, `assets/qwatt-gates.js` | `packages/rules` | The 31 pinned cases become a regression set with the severity expected under the new rule set (doc 06a §11, item 9) |
| `ingest/adapters/`, `ingest/lib/`, `ingest/maps/` | `packages/gateway` | Clamping and host-zone parsing are removed (doc 06 §5.4, N-6; §4.2) |
| `batch/verify-cli.js`, `anchor/reconcile-cli.js`, `ops/reconcile-v3.js`, `live/rederive.js` | `packages/verifier` | One program (doc 09 §9.2) |
| `anchor/` | `packages/anchor` | Format `cp1` added; per-batch format kept for legacy verification |
| `live/`, `batch/scale.js`, `batch/datasets/`, `datasets/` | `packages/simulator`, `packages/replay` | — |
| `ops/` | `ops/` | The outside check is rewritten to 13.4 |
| Root pages, `assets/`, `.well-known/` | `site/` | Moving them changes the deployed site's configuration (`QWATT:vercel.json:5`). It is a production change, needs the founders' authorisation and is done last. Whether production serves the commit studied is itself open (TV05a-17) |
| `mining-rig/`, `pay.html`, `wallet.html`, `qwatt-wallet.js`, `set-home-domain.js`, hackathon content | `legacy/`, removed from the deployed site | ADR-024. Doc 02 §9 lists the pages |
| `relay/`, `archive/` | Stay until the contract is decommissioned, then `legacy/` | Doc 09 §4.2 |
| `qwatt-soroban` | Unchanged and frozen; archived read-only at the end condition of doc 09 §4.2 | No new function (ADR-011) |
| `qwatt-evidence`, `qwatt-verifier-log` | Archived read-only when the current run ends | Version 1 publishes to the public feed bucket; a git mirror of the feed stays as a second copy |

### 9.3 Branch protection and review

| Rule | Setting |
|---|---|
| `main` protected in every repository | No direct push, no force push, no deletion; administrators included (doc 11 SOD-07). Today `main` is unprotected in both (doc 02 §5) |
| Review | Every change by pull request, approved by a person who did not author it. Where the AI assistant wrote the change, the reviewer is a person who did not direct that work; where it also prepared the review, the record says so (doc 11 SOD-08, COI-06) |
| Two-founder paths | `packages/protocol`, `schemas`, `rules`, `methodologies`, `server/migrations`, `server/policy` and `ops/` need both founders |
| Required checks | The full test chain, identical to `npm test` on a clean clone; coverage and mutation thresholds where 10.3 sets them; the generated authorization tests |
| History | Linear; signed commits on protected paths; signed release tags |
| Organisation | A second owner with a hardware second factor (doc 11 KC-11) |

With two founders, review is never independent; it is labelled `internally reviewed` like every other two-founder act.

### 9.4 Releases and versions

| Artefact | Version | Release rule |
|---|---|---|
| Schemas | Semantic. The hash tag follows the major version (doc 09 §5.2) | Published to the feed and recorded in the registry log (`schema.published`); never changed after publication; the verifier keeps every version |
| Rule sets and parameter sets | Semantic, with the patch, minor and major meanings of doc 06a §2.4 | Unit and adversarial vectors present; replay over `ENV-A` and `ENV-B` with a published decision diff; two operator persons; 14 days' notice (doc 11 §9.1) |
| Methodologies and the use matrix | Identifier and semantic version (doc 07) | As rule sets; external comment for major versions (doc 11 §9.1) |
| Server, gateway, verifier | Semantic, from a signed tag on protected `main` | A release manifest lists the hashes of the schemas, rule set and methodologies it carries and is recorded in the registry log (`release.recorded`, doc 09 §5.15) |
| Database | Numbered forward-only migrations | Expand, migrate, contract in separate releases; a migration never rewrites an AO table's rows; each is rehearsed on a restored copy |
| Anchor format | Named inside the checkpoint (`cp1`) | Always explicit; today two tools assume different defaults (doc 09 §5.15) |

## 10. Testing architecture

### 10.1 Layers

| Layer | Purpose | Today | Proposed |
|---|---|---|---|
| Unit tests | Each pure function and each module's domain logic | 719 cases in 29 files, hand-rolled runners without timeouts (doc 02 §5) | The built-in runner with timeouts; an injected clock everywhere, because a wall-clock test failed CI on 27 Dec (doc 02 §5, weakness 8) |
| Conformance vectors | The same inputs and expected outputs for every implementation: canonical bytes, hashes, Merkle roots, envelopes, rule decisions, counter arithmetic, calculation outputs | 40 protocol cases; 62 contract cases shared by model, native and Wasm (doc 02 §5) | One vector set in `packages/vectors`, consumed by server, gateway, browser bundle, verifier and any second implementation. Malformed keys and signatures included (doc 09 §5.4) |
| Property-based tests | Invariants over random inputs | 1,000 seeded sequences for the contract | Canonical form round trips; Merkle proofs; reading-key stability; normalisation sums equal register differences (doc 06 §5.4, N-2) |
| Model-based tests | An independent reference model compared with the implementation step by step | The contract's BigInt model (`soroban:model/model.mjs:1`) | A BigInt model of the counter, lots, corrections and position dispositions (doc 06 §5.6, §5.8), run against the database functions on random sequences of approve, supersede, withdraw, claim and release. Checked after every step: head never falls; `backed_wh = floor(net_mwh / 1000)` after an approval; no position with two dispositions; no slot in two live lots. The state machines of docs 06, 08 and 11 are tested the same way: generated sequences, only table transitions accepted |
| Concurrency tests | Races the constraints must decide | None | Two approvals on one counter; two proposals for one slot; a correcting lot proposed beside the lot it supersedes (admitted) and a second correcting lot for the same lot (refused, LS-3); a candidate and a matching run for the same positions; two handovers of one period; the tests of doc 07 §8.10 |
| Adversarial corpus per rule | At least one unit vector and one adversarial vector for every rule of doc 06a (its fields 10 and 11), stored as `vectors/rules/<rule ID>/` with the expected decision record | 31 pinned gate cases | Required before a rule set is released (9.4). The corpus is indexed by rule ID; the coverage matrix of doc 06a §8 is generated from it, and a rule without both vectors fails the build |
| Fault-injection harness, `ENV-A` | Known ground truth with faults injected at known places | Eight scheduled faults of four kinds per run; the same code injects, predicts and judges (doc 02 §6) | Generator, fault catalogue and judge are separate programs. Each fault names the rule that should fire. A held-out fault set is written by the person who did not implement the rule. Reported per rule: detected, missed, false alarms on clean data. Doc 13 sets the acceptance numbers |
| Replay, `ENV-B` | Behaviour on real measurements | One public dataset, one system, one month (`QWATT:package.json:16`) | Authorised historical site data (doc 13); every rule-set candidate is replayed and its decision diff published; thresholds are fitted here (doc 06a §2.7) |
| Integration against a local ledger | The real transaction path without a public network | The contract has a local-network script (`soroban:scripts/local-network.sh:2`); the anchoring tests use in-house fakes (doc 02 §5, weakness 2) | Checkpoint anchoring, the six checks, refusal, stand-in, signer change, account succession and a simulated reset run against a local network in CI. The fakes stay for unit speed and are compared with the local network by a contract test |
| Database tests | Constraints, triggers, policies | None (no database) | Every constraint of section 4 has a test that tries to violate it; append-only tables are attacked as the application role, through the parent and through a named partition; row-level security is tested per role, with the settings missing and with a connection reused after another caller; migrations run on a restored copy |
| Authorization tests | Section 8 | None | Generated from the policy file: every route as every role, with and without the co-signature |
| Restore tests | Section 12 | Host rebuild and reset are described only (doc 02 §6) | 12.4 |
| Real-browser tests | The verification pages in real engines | None; a browser defect of 13 Dec was hidden by synthetic fixtures (doc 02 §5, weakness 4) | Browser automation on two engines, in CI, against a real published package and a tampered copy; the bundle is checked against the source as today |
| Independent vectors | Errors shared by code and tests | One process wrote code, fakes, vectors and tests (doc 02 §5, weakness 1) | `vectors/independent/`: written from the specification text by a person who did not implement the component and has not read its code. With two founders that is the other founder; if the same AI assistant helped both, the record says so. A second implementation of the verifier by another author is proposed for Phase 5 (doc 09 §9.2) |
| Load test | The assumptions of 1.4 | The scale run: 8,640 intervals (doc 02 §5) | `ENV-A` at 100 sites for a simulated year of readings, measuring row sizes, partition behaviour and approval latency (TV05a-01) |

### 10.2 Rules for the suite

1. `npm test` on a clean clone runs everything CI runs, and CI calls `npm test`.
2. No test reads the wall clock, the network or an unseeded random source.
3. Every test names its input class: vector, simulator, public dataset, authorised site data, physical meter. Reports carry that label.
4. A file that no test executes fails a check. Today 26 files are in that state (doc 02 §5, weakness 5).

### 10.3 Coverage and mutation targets (proposals)

| Code | Branch coverage | Mutation score |
|---|---|---|
| `packages/protocol`, `packages/rules`, the counter and position-claim functions, the calculation arithmetic | 95 % | 90 % of mutants caught, with every surviving mutant reviewed and recorded |
| Other server modules, gateway, verifier | 80 % | Measured and reported; no threshold in Version 1 |

The contract has a mutation check of 10 mutants that is not in CI (doc 02 §5); it is added to CI while the contract is kept. Coverage and mutation figures show that tests exercise the code. They are not evidence that the specification is right.

### 10.4 What counts as evidence for each status class

| Status | Evidence required |
|---|---|
| `Implemented and tested` | Code on protected `main`; tests in CI from a clean clone; conformance vectors pass; for a database invariant, a violation test and a concurrency test; the input class is stated. For an operational capability, a dated drill on the real hosts with recorded outputs |
| `Implemented but not independently verified` | As above, where code, tests and vectors come from the same authoring process, or the run was on the team's hosts only, or no outside party has reproduced it |
| `Partially implemented` | The missing parts are named |
| `Proposed` | A specification only |
| `Requires external integration` | The counterparty's document or interface, read at the source and stored by hash |
| `Requires independent accreditation`, `Requires regulatory or registry authorization` | The body's own document, checked at its public register. No test result substitutes for it |
| `To verify` | The question and who can answer it |

A capability moves from the second class to the first only when a party with no relationship to QWATT, in the sense of doc 11 §2, reproduces the result and signs a report. A test on simulated data never supports a statement about a physical site.

## 11. Deployment architecture

### 11.1 Environments

| Environment | Purpose | Data | Ledger | Hosts |
|---|---|---|---|---|
| Local and CI | Development, tests | Vectors, simulator | Local network | Developer machines, CI runners |
| `ENV-A` | Synthetic data with ground truth | Tier T0 | Testnet | May share hosts with `ENV-B`; own database, buckets and keys |
| `ENV-B` | Historical real-world data | Tier by source; labelled replay | Testnet | As above |
| `ENV-C` | Live pilot | Physical site | Testnet until the criteria of doc 09 §8.1 are met (ADR-022) | Its own database, buckets, keys and second host |

No mainnet environment is specified. An envelope names its environment and is void elsewhere (doc 09 §5.4).

### 11.2 Deployment diagram

```mermaid
flowchart TB
  subgraph SITE["Pilot site"]
    MTR["Class-declared AC meter"]
    INV["Inverter"]
    GW["Gateway agent<br/>device key and signed spool"]
  end
  subgraph H1["Server host, operator person 1"]
    RP["Reverse proxy and TLS"]
    APP["Server<br/>ingestion, application and worker processes"]
    PRO["Checkpoint proposer<br/>anchoring key 1"]
  end
  DB[("PostgreSQL<br/>one database per environment")]
  KMS["Key service or hardware module<br/>operator service key"]
  IDP["Identity provider<br/>OpenID Connect and WebAuthn"]
  subgraph OBJ["Object storage, versioned and locked"]
    PRV[("Private evidence bucket")]
    FEED[("Public feed bucket")]
  end
  subgraph H2["Second host, other provider, operator person 2"]
    VER["Second operator service<br/>anchoring key 2"]
    VLOG[("Its public log and its copy of entry bodies")]
  end
  EXT["External anchor signer<br/>own device, anchoring key 3"]
  subgraph LED["Stellar testnet"]
    ACC["Anchoring account<br/>2 of 3 signers"]
    RD1["Ledger reader 1"]
    RD2["Ledger reader 2"]
  end
  subgraph PUBL["Public"]
    WEB["Static site and verification pages"]
    CLI["Offline verifier"]
  end
  MON["External liveness check<br/>third location, own scheduler"]
  BKP[("Backup store<br/>other provider, locked")]
  SEC["Second anchor<br/>OpenTimestamps"]
  MTR --> GW
  INV --> GW
  GW -- "HTTPS, signed segments, outbound only" --> RP
  RP --> APP
  APP --> DB
  APP --> PRV
  APP --> FEED
  APP -- "sign request" --> KMS
  APP -- "sign-in" --> IDP
  PRO -- "checkpoint and pending transaction" --> FEED
  FEED --> VER
  VER --> VLOG
  VER -- "second signature" --> ACC
  EXT -. "stand-in or signer change" .-> ACC
  ACC --> RD1
  ACC --> RD2
  RD1 --> APP
  RD2 --> APP
  FEED --> WEB
  FEED --> CLI
  RD2 --> CLI
  MON --> FEED
  MON --> RD1
  MON --> VLOG
  DB --> BKP
  PRV --> BKP
  FEED --> SEC
```

### 11.3 Hosting requirements

Stated functionally. No provider is recommended. Today the proposer runs on a VPS at DigitalOcean, the verifier on a founder's own computer, the site on the hosting configured in `vercel.json`, and code, feeds, CI and the outside check on GitHub (1.3).

| Element | Requirement |
|---|---|
| Server host | An always-on virtual or physical server, patched, reachable only through the reverse proxy and an administrative channel restricted to named persons. The ingestion API, the application API and the worker are one build started with different entry points and database roles (2.5) |
| Database | PostgreSQL with continuous archiving of the write-ahead log to another location, point-in-time recovery, encryption at rest and in transit. A managed service or the server host itself; a managed service must allow the extensions and triggers of section 4 |
| Object storage | 4.8 |
| Second host | An always-on server at a different provider, administered by the other operator person, with no credential for the server host, the database or the private bucket. It must not be a personal computer: the 27 December outage came from the verifier computer losing its connection (doc 02 §6) |
| Reverse proxy | TLS termination, request limits, no application logic |
| Static site | Any static host. Pages are not in the trust path (doc 09 §9.1) |
| Ledger readers | Two, operated by different parties. Today one public Horizon instance is the only reader (doc 02 §6) |
| Time | Hosts synchronised from more than one time source, offset monitored (13.1) |
| Monitoring location | Outside both hosts and outside the source-control provider's scheduler (13.4) |

### 11.4 Secrets and the service key

| Secret | Where it lives | Rule |
|---|---|---|
| Operator service key (KC-02) | A key management service or hardware module | See below |
| Anchoring keys (KC-06) | One on each host, under a dedicated user; proposed encrypted at rest or hardware-backed. Today plain-text identity files that host snapshots contain (`QWATT:docs/RUNBOOK.md:48-50`) | Never on the same host, never in a backup the other person can read |
| Database, object-store and identity-provider credentials | A secret store on the server host or the provider's secret service; one credential per database role (4.5) | Never in the repository, an environment file committed anywhere, a log or a chat. The existing rule is kept (`QWATT:ops/deploy/env.example:1-4`) |
| Data-source credentials (KC-10) | The same secret store, per site | The database holds a reference only (4.3) |
| Registry credentials | Not held (doc 12 §8.3) | — |
| Personal and declaration keys | With their holders | 7.1 |

**The service key: the choice doc 11 §7 leaves to this document.** The requirement is: Ed25519 signing; a private key that cannot be exported; access limited to the server's service identity; a record of every use; replacement by enrolling a new key, never by copying. Two classes meet it: a key management service that supports Ed25519 signing keys, and a hardware security module or hardware key attached to the server host. This study names the class and the selection rule, not a product, because no product was evaluated at a primary source:

1. If the provider that hosts the server offers a key service that meets the requirement, use it.
2. If not, use a key service at another provider, called over an authenticated channel, and accept the added dependency.
3. If neither is acceptable, use a hardware module attached to the host.

Whether the provider in use offers such a service is TO VERIFY (TV05a-03). For `ENV-A` and `ENV-B` a key file encrypted at rest is acceptable, because an envelope made there is void in `ENV-C`. `ENV-C` does not start on a key file.

### 11.5 Separation of the anchoring signers

| Signer | Host | Holder | Must never |
|---|---|---|---|
| Proposer key | Server host | Operator person 1 | Be present on the second host or in its backups |
| Second operator key | Second host, other provider | Operator person 2 | Receive any path, credential or address of the server host beyond the public feed and the read-only body channel. The existing rule is the model (`QWATT:docs/RUNBOOK.md:10-14`) |
| External anchor signer key | The holder's own device | A named external holder (doc 11 SOD-06); not engaged | Be held, backed up or generated by a founder |

The proposer key shares the server host with the application. A compromise of that host therefore gives an attacker the application's path to the service key and one anchoring signature together. It does not give the second signature, and the six checks of the second operator service are the control that remains (doc 09 §5.6). A separate proposer host is not proposed: the proposer signs what the application hands it, so a third host would add operations without adding a check.

The AI assistant operates neither host's key material (doc 11 SOD-08). The second host does not run the only watchdog for itself (13.4). The two operator signatures are operator authorisation, not independent verification (doc 11 SOD-05).

### 11.6 The gateway: deployment and update path

| Step | Rule |
|---|---|
| Build | An image built in CI from a signed release tag; its hash is in the release manifest (9.4) |
| Installation | By the meter operator at commissioning, with the enrolment of 7.2. The enclosure holding meter, gateway and the cable between them is sealed (doc 06 §3.8) |
| Network | Outbound HTTPS only. No listening service is reachable from outside the site. The gateway is the single master on the meter's bus |
| Updates | The gateway fetches a release manifest signed by two operator persons, verifies it and the image hash, installs to an inactive slot and falls back if the new version does not deliver a segment. An update never replaces the device key or the spool. The installed version is reported in every segment and recorded as a device event; a comparison period against the second source follows, as for a meter firmware change (`DQ-021`) |
| Remote access | None by default. A maintenance session needs the site owner's consent, is time-limited and is recorded as a device event |
| Time | Network time with a real-time clock for holdover; source, last synchronisation and offset in every segment header (doc 06 §3.7) |
| Failure | The gateway spools for at least 30 days (doc 06 §4.3); a full spool is an alert before it is a loss |
| Decommissioning | Key revoked, final segment delivered first where possible, device event recorded |

Whether the pilot hardware supports two image slots and a secure element is TO VERIFY (TV05a-10).

## 12. Backup and recovery

### 12.1 Objectives (proposals)

| Asset | Recovery point objective | Recovery time objective | Basis |
|---|---|---|---|
| Database, `ENV-C` | 5 minutes (continuous log archiving). Signed acts and entry bodies of that span are recovered from object storage (12.5) | 4 hours | A longer outage loses nothing at the source: gateways spool for 30 days |
| Raw evidence and public feed | Zero for acknowledged objects: an object is acknowledged only after the store confirms it | 4 hours to read access | Versioning, lock, second copy |
| Ingestion | No loss while the gateway spool holds and the meter has a cumulative register (doc 06 §4.3) | 24 hours before an operator must act | Spool depth |
| Anchoring | Not applicable | Resume within 2 hours; hard ceiling one day (doc 09 §5.6). The existing rule breaks a run after 2 hours (`QWATT:docs/ARCHITECTURE-FREEZE-v3.md:595-608`) | Unanchored checkpoints are covered by the next anchored one |
| Service key | Not backed up | 4 hours to enrol a new key | Non-exportable by design (doc 11 KC-02) |

These are targets for two people without round-the-clock cover. They must be tested by drill before they are stated anywhere as achieved.

### 12.2 What is backed up

| Asset | Method | Where | Retention (proposal) |
|---|---|---|---|
| Database | Daily base backup plus continuous log archive; a weekly logical dump to show the data can be read without the same server version | A locked bucket at another provider, encrypted with a key held by both operator persons | 35 daily, 12 monthly |
| Private evidence bucket | Versioning and object lock; replication to a second provider or region | 4.8 | The lock period |
| Public feed | Replication; a git mirror; every reader's own copy | Second provider; source-control host | Indefinite |
| The second service's log and body copies | Its own backup, on its own provider | Second host's provider | Indefinite |
| Anchor evidence | Transaction envelopes and results for every anchor; the history-archive range that holds them (doc 09 §5.16) | Public feed | Indefinite |
| Anchoring and personal keys | Paper recovery words, offline, one holder each (existing practice) | With each holder | Restore tested before first use. For the December 2026 keys no restore test is recorded (doc 11 §1.1) |
| Configuration and deployment | The repository | Source control and its mirror | — |
| Secrets | Not backed up centrally; each is re-created from its source | — | — |

Erasure and backups. A database backup holds the PRIV tables as they were. An erasure made in the live database reaches the backups only as they age out, after up to 12 months for a monthly backup, and a restore would bring the erased rows back. Two rules follow. Every erasure is recorded in an erasure ledger that holds the opaque `holder_ref` or object identifier, the date and the request reference, and no personal data. Each ledger entry is written to the private bucket before the erasure is executed, so that it survives a restore to an earlier point; it is not published. Every restore re-applies the ledger before the application starts (12.5, step 9). Whether keeping erased data in backups for that period is acceptable, and whether the monthly retention must be shorter, is part of TV05a-07.

### 12.3 Restore procedure, ordinary case

1. Declare an incident (section 14). Stop the ingestion, application and worker processes; gateways spool.
2. Restore the base backup and replay the log archive to the latest consistent point.
3. Run the consistency procedure of 12.5 whatever the restore point.
4. Start the worker, then the application process, then the ingestion process. Record the restore in the registry log (`database.restored`).

### 12.4 Drills

| Drill | Frequency (proposal) | Pass condition |
|---|---|---|
| Full restore of the database to a new host | Quarterly, and before `ENV-C` starts | 12.5 completes with every log at its anchored head; times recorded against 12.1 |
| Restore to a point before the last anchored checkpoint | Twice a year, and before `ENV-C` | As above, with re-import from the feed |
| Object-store recovery from the second copy | Yearly | A sample of objects re-hashed to their content IDs |
| Paper restore of each anchoring key | Before first use of a key | A throwaway signed transaction, as on 6 Nov 2026 (doc 11 §1.1) |
| Stand-in anchor by the external signer | Twice a year | An anchor labelled stand-in on a drill account |
| Signer change and account succession | Before `ENV-C` (doc 09 §5.11) | Verifier accepts the succession |
| Network cut during checkpoint publication | Before `ENV-C` | No fork, no lost entry. This repeats kill test K6, which was not done on 18 Dec 2026 (doc 02 §6) |
| Second host unreachable for longer than the anchoring objective | Before `ENV-C` | The alert fires from outside; the stand-in path is exercised. The existing drills do not cover the 27 Dec failure (doc 02 §6) |
| Simulated ledger reset on a local network | Before `ENV-C` | 12.6 |

Every drill produces recorded command output, hashes and times, committed with a signed record. A checklist line without output does not count: several PASS lines of the 18 Dec drill rest on checklist text alone and sit in an unmerged draft (doc 02 §6). Doc 13 schedules the drills.

### 12.5 Restoring to a point earlier than the last anchored checkpoint

**The problem.** After a restore to time `t_r`, the database holds each log up to some entry `s_r`. The public ledger and the public feed hold a checkpoint, anchored after `t_r`, whose heads list names a later entry `s_a` for the same log. Receipts were returned to senders, envelopes were signed, and counter positions were assigned in the lost span. If the system simply continued from `s_r`, it would write a second entry number `s_r + 1` with different content: a fork of an anchored log. The second operator service would refuse it (doc 09 §5.6, check 1), and any party holding an old package could show the contradiction.

**Design rule that makes recovery possible.** Nothing is anchored unless it exists outside the database. Before a checkpoint is published:

1. every canonical object and every envelope cited by a covered log entry is in object storage, under its content ID or commitment;
2. every covered entry body is in the public feed, or, for a site without publication consent, its hash is in the feed and its body is in the private bucket and in the second service's own copy;
3. the heads list is in the feed.

The proposer writes these before it signs, and the second service checks them as part of its six checks. Requirement 2 adds a retention duty to the second service that doc 09 §5.6 does not state; doc 09 should confirm it (TV05a-12).

**Second rule: a signed act is in object storage before it is acknowledged.** The first rule protects what a checkpoint covers. Up to an hour of entries can lie between the last publication and a failure, and the database's own recovery point is minutes, not zero (12.1). An approval lost in that span was answered with a lot document, a `lot_seq` and a range that the restored database no longer holds. Two measures narrow the exposure:

1. The canonical payload and every envelope of an act that a person signs (proposal, approval, release, correction, assessment, confirmation check, authorisation, declaration, key and role events) are written to the private bucket before the database transaction opens, as raw evidence is (4.3). An object without a row is harmless and is found by step 8 below.
2. After commit and signature (4.7), a consumer of the outbox copies each entry body with its service signature, and each document the service wrote inside the transaction (the approved lot document, a CTR version), to the private bucket. The target is one minute; the age of the oldest entry not yet copied is a monitored signal (13.1).

A response to a signed act names its log entry and says whether that entry is published yet. Nothing that leaves QWATT rests on an unpublished entry: a package cites an anchored checkpoint (5.7), and a handover pack refers to a package (doc 12 §4.1, M-4).

A synchronous standby database would bring the recovery point to zero and remove most of what remains. It is not proposed for the pilot: it is a second database host to operate, and it adds a failure mode, a primary that stalls when the standby is unreachable. It is the first addition to make if a drill shows that the copy target is not held (section 15, ED-09).

**Procedure.**

| Step | Action | Check |
|---|---|---|
| 1 | Freeze writes. Keep the failed database for forensics | — |
| 2 | Restore to the latest recoverable point | — |
| 3 | Read the last anchored checkpoint from the ledger with two readers; fetch its heads list from the feed | The heads list hashes to the anchored checkpoint |
| 4 | For each log, compare the restored head with the anchored head | Restored head is a predecessor of the anchored head: recompute the chain |
| 5 | Re-import the missing entries `s_r + 1 … s_a` from the feed, the private bucket and the second service's copy. Entries are imported byte for byte, never re-created | Each body hash, link hash and service signature verifies; the last entry hash equals the anchored head |
| 6 | Re-import every entry above the anchored head that is in the feed or in the private bucket, byte for byte. A tail the second service accepted is never rebuilt (doc 09 §5.6). A tail that was published and not yet accepted, or copied and not yet published, is re-imported too when it verifies end to end, because a reader or a response may already hold it. A tail that fails verification is set aside with a finding | As step 5: against the second service's log for the accepted part, by signatures and chain for the rest |
| 7 | Rebuild relational state by applying each re-imported entry through the same idempotent function the normal path uses, fetching the objects by content ID: readings, intervals, decisions, lot documents, corrections, position events, CTR transitions, confirmations, allocations, key events | Counters are recomputed from lot documents and must equal the values those documents record (doc 09 §5.7); every exclusion constraint holds |
| 8 | Reconcile the object store against the database in both directions | A raw object without a row is re-ingested through the normal idempotent path and becomes new entries. A signed act whose payload and envelopes are in the bucket and whose entry was recovered nowhere is applied again through its normal function, and becomes a new entry: first those whose service-written document was copied, in `lot_seq` order and with a result that must equal the copy, then the others. An act whose result differs from what a response of the lost span stated is listed in the restoration record. A row without its object is an integrity finding |
| 9 | Rebuild derived tables (`interval_current`, balances, sequences, log heads). Re-apply the erasure ledger to the PRIV tables (12.2). Expire sessions. Idempotency records restored with the database are kept. Those of the lost span are gone, so a repeat of a request from that span is decided by the domain's own keys (envelope hash, content ID, delivery key, segment number): it is answered with the existing object or a conflict and is never executed twice | — |
| 10 | Outbox: events of the lost span may already have reached people or a registry workflow. Deliveries are repeated; delivery keys and claim keys make repeats harmless (doc 12 §5.3) | No submission exists twice for one claim key |
| 11 | Record the restore: a registry-log entry `database.restored`, signed by two operator persons, with the restore point, the anchored checkpoint, the re-imported range per log and every finding. Publish a checkpoint at once | The second service's six checks pass: every log extends its anchored head |

**What proves consistency.** The proof is not the operators' record. It is that the next anchored checkpoint extends the previous one for every log, which the second service checks before signing and any verifier can check afterwards.

**What cannot be recovered this way.**

- Data that is in no log: PRIV tables and working state written between `t_r` and the failure. Personal data is collected again from the party; the loss is recorded.
- A tail that was neither published nor copied: at most the copy lag of the second rule. Readings are regenerated from raw evidence in step 8 as new entries, and signed acts are applied again from their stored envelopes. What cannot be reproduced is the order of two approvals on one counter inside that span when neither lot document was copied: the lots may receive another `lot_seq` and range than the lost transaction gave them. No position is given twice, because the counter is rebuilt before they are applied, and the restoration record lists each such lot. A reading that a sender holds a receipt for and that cannot be found is a finding against the operator (doc 09 §5.6).
- A missing body. If an anchored entry's body can be found nowhere, the log still continues: the heads list holds the anchored entry hash, and the next entry links to it. The gap is declared by a registry-log entry `log.gap_declared` naming the log and the range. Objects first covered by the missing entries are treated as not anchored; they are processed again from raw evidence as new versions, and lots that depended on them receive a hold. The first design rule above exists so that this case does not arise.

### 12.6 Ledger outage and testnet reset

| Event | Handling |
|---|---|
| Ledger halted or unreachable | Checkpoints are still published, marked unanchored; the second anchor, where one is configured (doc 09 §4.1), continues. On resumption the latest checkpoint is anchored and covers the others through `prev_checkpoint`; they are not anchored one by one (doc 09 §5.13). Consensus can stall by design [R7:D17]. Packages cite anchored checkpoints only, so package release pauses; ingestion, validation and approval continue |
| Fee or time bound missed | A new transaction for the same checkpoint with a higher fee; the fee policy is doc 09's TV09-17 |
| One ledger reader down or disagreeing | The other is used for reading; an anchor is recorded only when two readers agree (5.9) |
| Testnet reset | Resets typically come two to four times a year with at least two weeks' notice; none was scheduled for the rest of 2026 and no 2027 date had been announced when the documentation was read [R7:D2] (TV05a-11). Before a reset: archive every anchor's transaction envelope and result, and mirror the history-archive range. After it: re-create or succeed the anchoring account and anchor a checkpoint that names the last one before the reset; old checkpoints are not anchored again as if new (doc 09 §5.13). The testnet contract is not deployed again (doc 09 §4.2). Today the runbook covers a reset in text only (`QWATT:docs/RUNBOOK.md:503`) |
| Contract state archived | Outside the critical path (ADR-011); doc 09 §4.2 proposes one restore drill |

## 13. Observability requirements

### 13.1 Signals

Thresholds are provisional. In the pilot the two founders alternate as duty operator; "second" is the other. Anchoring signals belong to the person who runs the second host, because that host's failure is the recorded cause of the longest outage.

| Signal | Definition | Alert at | Owner |
|---|---|---|---|
| Ingestion lag per device | Now minus the observation time of the last accepted reading | Three poll periods: warning. 15 minutes: alert | Duty operator |
| Gaps per device | Slots of the last 24 hours with no current interval; sequence gaps; spool backlog reported by the gateway | Any slot unfilled after the settling window; backlog above half the spool | Duty operator |
| Rejections | Readings `REJECTED_AUTH` or `REJECTED_SCHEMA`; segment forks; key conflicts | Any `REJECTED_AUTH` or fork | Duty operator, then both |
| Quarantine backlog | Open cases and the age of the oldest; holds outstanding by type | Oldest above 5 business days | The technical verifier of the period |
| Approval backlog | Lots in `PENDING_APPROVAL` and their age; corrections pending | Above 5 business days | The technical verifier of the period |
| Anchoring lag | Now minus the ledger close time of the last anchor; count of unanchored checkpoints | 90 minutes, the existing limit (`QWATT:ops/outside-check.js:34`); one day is an incident | Operator of the second host |
| Signer availability | Last tick of the second operator service; last successful stand-in drill; days since each anchoring key last signed; reachability and error rate of the service key's key service or module; age of the oldest unsigned log entry (4.7) | 15 minutes without a tick (`QWATT:ops/outside-check.js:39`); drill older than six months; an entry unsigned for 5 minutes (provisional) | Operator of the second host; the duty operator for the service key |
| Clock offset | Server and second-host offset from their time sources; gateway offset and age of last synchronisation per segment | Hosts: 1 s. Gateway: the limits of `DQ-005` (doc 06 §3.7) | Duty operator |
| Storage integrity | Daily re-hash of a sample of raw objects against their content IDs; object-lock settings; each log head against the last checkpoint; a weekly re-verification of every log from its first entry | Any mismatch | Both; an incident |
| Database against anchor | The stored head of each log equals or extends the anchored head | Any log behind or diverging | Both; an incident |
| Registry reconciliation age | Days since the last reconciliation run per binding; CTRs with sync status `UNKNOWN` or `CONFLICT`; confirmations older than the freshness limit of doc 12 §5.5 | Any `CONFLICT`; a run overdue by doc 12 §4.5 | Duty operator |
| Evidence expiry | Calibration records, declarations, eligibility assessments, key `not_after`, TLS certificates approaching expiry | 30 days ahead | Duty operator |
| Backups | Age of the last base backup; log-archive lag; age of the last passed restore drill | 26 hours; 15 minutes; one quarter | Duty operator |
| Outbox and jobs | Age of the oldest undelivered event; parked events; partition-creation job; age of the oldest log entry not yet copied to the private bucket (12.5) | 15 minutes; any parked event; 5 minutes for the copy (provisional) | Duty operator |
| Authorization | Denials by a separation-of-duties rule; refused changes on append-only tables; denial rate per principal; break-glass use | Any of the first two | Both |
| Ledger readers | Agreement of the two readers on the anchoring account's state | Any disagreement | Operator of the second host |
| Capacity | Disk, connections, queue depth, object-store growth against 1.4 | 70 % | Duty operator |

### 13.2 Logs and metrics

- Logs are structured, carry a request ID and a principal reference, and never carry a secret, a private key, a registry credential, a document body or personal data beyond `holder_ref`. They are shipped off the host that produced them.
- Metrics are exposed in a common text format for scraping or pushed to a hosted service; the choice is not part of this specification.
- The audit log (4.7) is not an operational log: it is evidence, append-only and chained.
- Actions of the AI assistant on a host are logged under the delegating person (doc 11 SOD-08).

### 13.3 Alerts

1. Every alert has one owner, one runbook entry and one severity (14.1). An alert nobody owns is deleted.
2. Delivery uses two channels that share no component. Today the watchdog and the outside check share one delivery function and one address (`QWATT:ops/outside-check.js:31`; doc 02 §6).
3. An alert counts as sent only on confirmed delivery, as today (`QWATT:ops/watch.js:201`), and must be acknowledged; an unacknowledged alert escalates to the second person.
4. Silence is never health: a signal that cannot be read is an alert of its own (`QWATT:ops/outside-check.js:20`).

### 13.4 The external liveness check

**Finding to correct.** The existing outside check exits 0 when no account is configured (`QWATT:ops/outside-check.js:25-26`, `:130`), and outside the window of the run it is pointed at it counts only unreadable sources (`QWATT:ops/outside-check.js:22-23`). Its log of 30 December shows it reading the account and feed of the 18 December drill, not the current run. All 24 of its runs during the current run ended in success, although no anchor landed for more than three hours on 27 December; that the drill settings explain each of those runs is doc 02's inference. The hosting scheduler also started it every 3 to 10 hours, not every 15 minutes (doc 02 §6).

Requirements:

| # | Requirement |
|---|---|
| 1 | **Unconfigured is a failure.** With no target, an unknown account or an unreadable setting the check exits non-zero and alerts |
| 2 | **The target is not a hand-set variable.** The check reads the trust roots and the latest checkpoint from the public feed of the named environment and verifies the anchor on the ledger; it cannot be left pointing at an old run |
| 3 | **Not live is a state that must be declared.** If the environment shows no fresh checkpoint, the check alerts unless the registry log holds a signed maintenance window that covers the present |
| 4 | **Its own heartbeat.** The check reports each successful run to a monitor at a third party; that monitor alerts when no report arrives for 30 minutes. A check that stops running is then noticed |
| 5 | **Its own scheduler.** It is started by a scheduler outside the source-control provider and outside both hosts, every 5 minutes |
| 6 | **What it checks.** Age of the last anchored checkpoint; that the ledger entry equals the feed's checkpoint hash; freshness of the feed and of the second service's log; the server's health endpoint; TLS validity |
| 7 | **Test.** A unit test asserts requirement 1; a monthly drill removes the configuration and expects an alert |

## 14. Incident response procedures

### 14.1 Severity and roles

| Level | Meaning | Examples | First response (proposal) |
|---|---|---|---|
| SEV-1 | Integrity or confidentiality of evidence, or a public statement, is wrong or at risk | Signing key exposed; fabricated data in an approved lot; personal data exposed; an erroneous public claim | Within 1 hour in working hours, 4 hours otherwise |
| SEV-2 | Continuity of evidence is at risk; nothing false has been published | Anchoring down past its objective; database restore; registry conflict | 4 hours |
| SEV-3 | Degraded service with no evidence effect yet | Ingestion lag, backlog | Next working day |
| SEV-4 | Minor defect | — | Backlog |

| Role | Held by | Duty |
|---|---|---|
| Incident lead | The operator person whose key, host or act is not the subject | Decides containment; signs the incident record |
| Second | The other operator person | Co-signs every act that needs two; keeps the timeline |
| External reviewer | The independent auditor, if one is engaged; none is | Receives SEV-1 records; reviews any incident that concerns the operator's own conduct |
| External anchor signer | The named holder, once named | Signs a signer change or a stand-in anchor |

With two founders, an incident in which both are involved has no internal lead who is not a subject. The record says so, and the matter waits for an external reviewer where doc 11 §9.2 requires one.

Every incident has a record (`inc_`): timeline, decisions, evidence hashes, the two signatures. Its hash enters the registry log. A SEV-1 record is published in summary unless it would expose personal data.

### 14.2 Playbooks

| Incident | Detection | Containment | Correction | Communication | Evidence to preserve |
|---|---|---|---|---|---|
| **Signing key compromise** (service, personal, gateway or anchoring key) | The holder's report; signatures from an unexpected host or time; a segment fork; an anchor nobody proposed | One person suspends the key at once; two revoke it with a compromise time (doc 11 KR-1); an immediate checkpoint. For an anchoring key: stop anchoring if two keys are affected (doc 09 §5.13) | Objects first anchored at or after the compromise time are held, then signed again after review or rejected; a dispute is opened on every approved lot that depends on them (doc 11 KR-2). New key enrolled after identity re-check; for a gateway, at a site visit. Signer change or account succession for an anchoring key (doc 09 §7.3) | Site owner and attribute owner of affected lots; holders of packages that cite affected objects; the registrant where a CTR is affected. A new trust root is published out of band | The key events; the suspect envelopes; host images and access logs; the holder's signed account of the exposure; the ledger history of the account |
| **Fabricated or faulty data found after approval** | A late rule finding; a reconciliation failure; a site visit; a dispute; a report from outside | Hold `LATE_FINDING` on the intervals, `CORRECTION_PENDING` on the lots; open a dispute where a rule obliges it; linked CTRs receive `QWATT_DISPUTE_OPEN` or `LOT_SUPERSEDED` (doc 08 §B.5). No new statement, allocation or candidate on the lots | New interval versions; a correcting lot by supersession (doc 06 §5.8); statements superseded; matching re-run (doc 07 §8.11). If fabrication is suspected, the gateway key is treated as compromised and the site returns to commissioning | Site owner; attribute owner; registrant, who decides what to tell the Issuer; buyers named on allocations; the independent auditor if engaged. QWATT cannot change an external certificate | Raw evidence under lock; every decision record; device events, seal register and photographs; the second and third source for the period; the correction record |
| **Gateway compromise** | Segment fork; identity read-back mismatch; register discontinuity; tamper input; disagreement with the second source; traffic from an unexpected address | Suspend the gateway key; later segments are stored and their readings `REJECTED_AUTH`; hold `KEY_REVOKED` on intervals first anchored after the compromise time (doc 06 §4.3) | Site visit by the meter operator: seals inspected, device identity read back, gateway re-imaged or replaced, new key enrolled. The quantity is recovered from the first register reading under the new key as one coarse interval, quarantined until reviewed (doc 06 §4.3) | Site owner; meter operator; technical verifier | The device, unaltered if possible; spool contents; the forked segments; site-visit record |
| **Checkpoint anchoring outage** | Anchoring-lag alert from the external check; missing tick of the second service | Checkpoints continue unanchored; package release pauses. If the second host is down beyond the objective, the stand-in path with the external signer (doc 11 SOD-06), labelled as such | Anchor the latest checkpoint on recovery; it covers the unanchored ones. Review why the alert did or did not fire | A status note on the public feed for an outage beyond one day | Checkpoint feed with unanchored marks; refusal records; host and network logs of both hosts |
| **Database restoration inconsistency** | A log head behind or diverging from the anchored head; a refusal by the second service on check 1; orphans in either direction | Freeze writes; keep the damaged database; do not publish a checkpoint | The procedure of 12.5; a declared gap only if a body cannot be found anywhere | Senders whose acknowledged readings are missing; parties to lots under a new hold; a public restoration record | The failed database; backups used; the feed and the second service's copies as found; the restoration record |
| **Registry synchronisation failure** | Sync status `UNKNOWN` or `CONFLICT`; a reconciliation run with verdict `BROKEN`; a confirmation out of order or above the requested quantity | Fail closed (doc 12 §5.5): hold on the CTR; no new handover for the binding and period; certificate-backed allocations suspended by computation | Only an accepted external confirmation restores `IN_SYNC`. A conflict past its limit opens a QWATT dispute. A request the registry shows and QWATT never handed over is investigated with the registrant | Registrant and attribute owner; they decide what to tell the Issuer | Registry exports as received, by hash; handover records; the reconciliation run; reminders sent |
| **Personal-data incident** | Access-log anomaly; a confidential object found in the public feed or a public repository; a mis-sent package; a report | Remove access; revoke exposed credentials; withdraw the object from the feed where possible. A published hash or commitment cannot be withdrawn; a public git history cannot be rewritten for those who already cloned it | Delete the object and its salt where the lock allows; re-collect consent or data as needed; fix the disclosure-class error that let it out | Data subjects and the authority as Chilean law requires. Whether, when and to whom notification is due is TO VERIFY (TV05a-08, Chilean data-protection counsel). Ley 19.628 is in force; the entry into force of Ley 21.719 is reported postponed to 15 October 2027 (snippet-level, TO VERIFY) [R1:S36] [R1:S37] | Access and audit logs; the exposed object's identifier, not further copies of it; the timeline |
| **Erroneous public claim** (a page, statement, package or message says more than the evidence supports, for example that a record is a certificate or that a review was independent) | The site rule linter (`QWATT:ops/site.test.js:21`); a reader's report; the auditor; a founder | Correct or withdraw the page or statement the same day | A statement is superseded, never edited, with a reason; the page change is a reviewed commit. The cause is added to the linter or to the claims rules of doc 08 §B.7 | A dated correction notice where the claim appeared; direct notice to anyone known to have relied on it; the Issuer or registry if the claim concerned their scheme | The page as served and its history; who approved it; the correction |

## 15. Engineering decisions

Doc 18 holds the full records. Decisions without an identifier in the study's list of decision records (ADR-001 to ADR-024) are numbered ED-nn here, for doc 18 to adopt under an ADR number or reject (TV05a-20).

| ID | Decision | Rationale | Main risk | Alternative | Conditions that would justify a change |
|---|---|---|---|---|---|
| ADR-002 | Modular monolith; no microservices | The invariants need one transaction; two people operate it; under seven writes per second at 100 sites | Module boundaries erode inside one codebase | Microservices; the present file pipeline | A module with a different scaling or release need; a team per module; an external party that must operate a part |
| ADR-003 | PostgreSQL as system of record; native partitioning; no separate time-series database | Constraints and transactions carry duplicate prevention within QWATT; volumes fit | Partition management errors; growth beyond the assumptions | A time-series extension; a separate store | Measured storage above about 500 GB, 10-second polling at scale, or roll-up queries over budget (4.8) |
| ADR-004 | Object storage with versioning and object lock for raw evidence | Originals survive a database loss and cannot be rewritten by the operator within the lock period | Lock against erasure rights; provider dependency | Files on the host; database objects; public git | Counsel's answer on retention and erasure (TV05a-07); no provider offering the lock mode |
| ADR-005, ADR-007, ADR-008 | Integer accounting; lots as counter ranges; corrections by supersession, enforced by `bigint`, range types and exclusion constraints | Exactness; uniqueness by construction | Complexity of dispositions after corrections | Decimal types; mutable lots | A registry rule that the range model cannot express (doc 08 TV08-06) |
| ADR-009, ADR-010 | The database is the record; an hourly checkpoint is anchored; nothing else goes on-chain | Tamper evidence without publishing data | Anchor continuity on a testnet that will be reset | A signed database only; contract-based lifecycle | Doc 09 §4.2 |
| ADR-011 | The contract stays off the critical path; no schema or endpoint depends on it | One writer; a database constraint already enforces the rule | A frozen dependency ages | Decommission now; redesign | Several mutually distrusting writers (doc 09 §4.2) |
| ADR-012, ADR-013 | One protocol core for hashes, signatures and canonical form in every component | One implementation to verify | A core defect is everywhere at once | A library per component | A defect class the vectors cannot reach |
| ADR-020 | Personal and confidential data in PRIV tables and private storage; commitments in public material | Publication cannot be undone | A disclosure-class mistake | Public by default, as today | — |
| ADR-022 | Testnet only | No audit, no external signer, no pilot evidence | Reset erases anchors | — | Doc 09 §8.1 |
| ADR-023 | The public surface is static files; no API in the trust path | A page or server of QWATT's can be changed by QWATT | Visitors rely on pages instead of the verifier | A verification API | — |
| ED-01 | TypeScript on Node.js in long-term support, reusing the existing core | Continuity; one language in server, gateway, verifier, browser | Single ecosystem; dependency hygiene | Go or Rust for server or gateway | Gateway hardware that cannot run it; a second implementation becoming the primary |
| ED-02 | Transactional outbox in PostgreSQL; no broker | Events cannot be lost or sent without their state change | Polling latency; one database carries everything | A broker | A consumer outside QWATT; sustained rates beyond polling |
| ED-03 | One database, bucket set and key set per environment | Simulated and physical evidence never mix | Three sets to operate | One database with an environment column | — |
| ED-04 | SQL-first schema with triggers and policies; no object-relational mapper | The constraints are the design and must be readable | More hand-written SQL | A mapper | — |
| ED-05 | Sign-in by an identity provider with WebAuthn; approvals by a separate Ed25519 key on the person's device through the verifier's sign command | Login and approval are different acts; QWATT holds no personal key | Friction; lost keys | WebAuthn assertions as approvals; server-held keys | Hardware keys that sign arbitrary Ed25519 messages with a usable interface (TV05a-04) |
| ED-06 | HTTPS push for gateways; MQTT not deployed | No broker | A device that only speaks MQTT | MQTT | TV05a-14 |
| ED-07 | Service key in a key service or hardware module chosen by the rule of 11.4 | Non-exportable custody without naming an unevaluated product | Provider dependency; cost unknown | Encrypted key file | TV05a-03 |
| ED-08 | One repository for all Version 1 code; the contract repository frozen | Core, schemas and vectors cannot drift | A large repository; public history of everything | Several repositories | A component with another licence or visibility |
| ED-09 | Nothing is anchored unless it exists outside the database, and a signed act is in object storage before it is acknowledged; restoration by re-import | A restore cannot fork an anchored log or lose a signature | Publication and copy discipline must never be skipped; the order of approvals inside the copy lag is not recoverable | Database-only recovery; a synchronous standby database | A drill in which the copy target is not held, or an act lost in a real restore: add the standby |
| ED-10 | Passed rule decisions stored as a set root, not as rows | Volume (1.4) | A verifier must recompute passes | One row per decision | Doc 06a's answer to TV05a-15 |
| ED-11 | External liveness check that fails when unconfigured, with its own scheduler and heartbeat | The 27 December outage went unreported | One more external dependency | The present check | — |
| ED-12 | The service key signs log entries after commit and before publication, not inside the transaction (4.7) | No network call under a log-head lock; an outage of the key service delays publication and does not stop ingestion | A committed entry is unsigned for a short span; a signing backlog delays checkpoints | Signing inside the transaction | A hardware module on the server host, where the call is local |
| ED-13 | Lot slots are excluded across supersession chains (LS-1 to LS-3), not across all live lots (4.5) | A correcting lot must be pending beside the lot it replaces | Three constraints where the domain text states one rule | One exclusion over live lots, with proposal and approval of a correction in a single transaction | Doc 06 §5.3 (L-2) states the exception (TV05a-18) |

## 16. Status and open points

### 16.1 Status table

| Capability | Status | Note |
|---|---|---|
| Dependency-free protocol core (v1 canonical JSON, SHA-256, Merkle root) | `Implemented but not independently verified` | 40 conformance cases on vectors; one authoring process |
| Protocol core for the Version 1 profile, envelopes and Merkle rule | `Proposed` | Doc 09 |
| Modular monolith, modules and interfaces | `Proposed` | — |
| PostgreSQL schema, constraints, triggers, policies | `Proposed` | Features to confirm: TV05a-02 |
| Position-claim relation and the exclusion constraints | `Proposed` | Settles the requests of docs 06, 07, 08 and 12 |
| Object storage with lock | `Proposed` | Provider: TV05a-03 |
| API | `Partially implemented` | Today one unauthenticated loopback endpoint for samples (doc 06 §4.2); everything in section 5 is proposed |
| Event envelope and outbox | `Proposed` | — |
| Sign-in, step-up, approval signatures | `Proposed` | Today approvals are transaction signatures by stellar-cli identities |
| Gateway agent, enrolment, signed spool | `Partially implemented` | A Modbus adapter and an HTTP adapter exist and run on simulated input; no gateway, key or spool exists |
| Authorization matrix and separation-of-duties enforcement | `Proposed` | — |
| Repository layout, branch protection, releases | `Proposed` | `main` is unprotected today |
| CI | `Implemented but not independently verified` | Green on `main`; advisory; differs from `npm test` (doc 02 §5) |
| Conformance vectors, property and model-based tests for the contract | `Implemented but not independently verified` | Doc 02 §5 |
| Adversarial corpus per rule, fault harness with separated roles, real-browser tests, mutation testing of the pipeline, independent vectors | `Proposed` | — |
| Deployment on two hosts with separated anchoring keys | `Partially implemented` | Exists on testnet with the second host on a personal computer; the proposed second host, key custody and external signer do not |
| Backup and restore | `Partially implemented` | Paper key backups restored once for the November keys; host rebuild described only; no database exists to back up |
| Restoration consistent with anchors (12.5) | `Proposed` | — |
| External liveness check | `Partially implemented` | Exists; passes when unconfigured and was not watching the current run (13.4) |
| Incident playbooks | `Proposed` | A runbook exists for the present pipeline (`QWATT:docs/RUNBOOK.md:1`) |
| Independent review of code, operations or drills | `Requires independent accreditation` for any accredited statement; otherwise not started | No outside party has reviewed anything (doc 02 §1) |

### 16.2 TO VERIFY

| ID | Question | Who can answer |
|---|---|---|
| TV05a-01 | Measured row sizes, poll period per device and approval latency under the load of 1.4 | The founders, by the `ENV-A` load test |
| TV05a-02 | For the PostgreSQL major version chosen: exclusion constraints with `btree_gist` including the `<>` operator and partial predicates; deferrable exclusion constraints; unique and exclusion constraints on partitioned tables; row-level security with per-transaction settings, and the exemption of a table's owner unless row security is forced; column-level `UPDATE` privileges; statement-level triggers on `TRUNCATE`; row-level triggers on a partitioned table carried to every partition; that a statement naming a partition fires no statement-level trigger of the parent and needs privileges on the partition; event triggers for DDL. All stated from memory | The PostgreSQL documentation for that version; a prototype |
| TV05a-03 | Whether the hosting provider in use, or another, offers a key service that signs Ed25519 with a non-exportable key, and object storage with a lock the account owner cannot lift; terms and location of data | The providers' documentation; the founders |
| TV05a-04 | Whether hardware security keys available to the founders can sign an arbitrary Ed25519 message for the envelope of doc 09 §5.4, and through which interface | Hardware vendors' documentation; a bench test |
| TV05a-05 | Which standard formats fit for HTTP request signatures and for the error object, and their current status. From memory, an IETF specification exists for each; neither is in the study's register | IETF publications; doc 19 to register them |
| TV05a-06 | Choice of identity provider, and whether it can require WebAuthn for named roles and refuse weaker factors | The founders; the provider's documentation |
| TV05a-07 | Retention: the minimum period evidence must be kept, the maximum for personal data, and whether deleting an object and its salt while a commitment stays public meets an erasure request; the lock period that follows; whether erased personal data may remain in database backups until they age out (12.2) | Chilean data-protection counsel (with doc 11 TV11-18) |
| TV05a-08 | Breach-notification duties, deadlines and recipients under the law in force and under Ley 21.719 once in force | Chilean data-protection counsel |
| TV05a-09 | Licence terms and availability of a time-series extension on the hosting chosen, should 4.8's threshold be reached | The vendor's documentation |
| TV05a-10 | Pilot gateway hardware: supported runtime, secure element, two image slots, real-time clock | Hardware vendor; doc 13 (with doc 11 TV11-17, doc 09 TV09-22) |
| TV05a-11 | Testnet reset dates for 2027 | Stellar Development Foundation [R7:D2] |
| TV05a-12 | Whether doc 09 accepts the duty of the second operator service to keep the entry bodies it verified, on which 12.5 relies for sites without publication consent | Doc 09's owner; doc 15 |
| TV05a-13 | Whether the 128 bits of a UUIDv7, written in Crockford base 32, are always a valid 26-character ULID, so that one value serves as both identifiers (from memory, TO VERIFY) | The two specifications; a test |
| TV05a-14 | Whether any pilot device or connector requires MQTT | Doc 13; the hardware chosen |
| TV05a-15 | Whether doc 06a accepts storing passed decisions as a set root with recomputation by the verifier | Doc 06a's owner; doc 15 |
| TV05a-16 | Whether a gateway whose clock is outside the request window may authenticate by a server-issued challenge (7.2). The other part is settled: a gateway key rotation drains the spool first (7.2; doc 06 §4.3; doc 06a TV06a-21) | Owners of docs 06 and 09; doc 15 |
| TV05a-17 | Whether production serves commit `78e8e3c`, on which every statement here about the site's configuration rests; the live site could not be opened from the study environment | The founders |
| TV05a-18 | The reading of guard L-2 used in 4.5: a correcting lot may be `PENDING_APPROVAL` on the slots of the one lot it supersedes, with at most one live correcting lot per lot. Settled: doc 06 §5.3 (L-2) now states the exception. Remaining: review | Doc 15 |
| TV05a-19 | Whether every state-changing request carries a personal signature (doc 05, boundary TB-04) or only the acts named in 5.1; and which key a site owner, a buyer or an auditor can use from a browser (doc 05 TV05-05) | Owners of docs 05 and 11; an engineering trial |
| TV05a-20 | Adoption of what this document introduces: the prefixes `qcase_` and `inc_`, which are not in the study's shared identifier list; decisions ED-01 to ED-13, which need ADR numbers in doc 18 or a decision not to record them. ED-09, ED-10 and ED-12 change the behaviour of components that docs 09 and 06a own: the second service keeps entry bodies, passed decisions are a set root, and the service signature on a log entry is attached after commit | The editor; doc 18; owners of docs 06a and 09; doc 15 |
| TV05a-21 | Whether calibration and seal records stay typed tables beside `device_event` (4.2) or become event types of doc 06 §3.8, which lists eleven types and names calibration only through `calibration_ref` | Doc 06's owner |
| TV05a-22 | The upper bound of `register_mwh`. Settled: doc 06 §4.7 (RS-05) now limits the digit string to 9,223,372,036,854,775,807, the bound of the `bigint` column. Remaining: review of the bound | Doc 15 |
| TV05a-23 | Sections 4 and 5 against the entity overview of doc 05 §9 and the role interfaces of doc 05 §12: entity names were compared (doc 05 §9 lists the six that differ); attributes, relations and interfaces were not compared line by line. Known differences are in 2.5 and 5.1 | The editor, at the doc 15 revision |
| TV05a-24 | Whether the key service and the copy to object storage hold the delays assumed in 4.7 and 12.5: a signature within seconds of commit, a copy within one minute | The founders, by the `ENV-A` load test and the restore drills |
