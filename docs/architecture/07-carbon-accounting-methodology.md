# 07 · Carbon Accounting Methodology and Hourly Matching

| | |
|---|---|
| Document type | Proposed design, Version 1 |
| Status | Draft for founder review. Not implemented unless a row says so. |
| Study date | 2026-12-30 |
| Basis | QWATT `78e8e3c`, qwatt-soroban `bfedf5f` |
| Supersession | Reviewed in doc 14 and revised in doc 15. Where they differ, doc 15 prevails. |
| Version 2 disposition | No method is computed before EG-8 (doc 15 CH-16). The location-based method keeps its definition on grid import. Matching and the factor registry are deferred; five outputs are withdrawn. See doc 15. |
| Authorship | Drafted by an AI system on the founders' brief. Words such as "researcher", "reviewer", "auditor", "architect" and "study team" name runs of it. Not reviewed by any person outside QWATT (`README.md`, section 1). |

## 1. Purpose, scope and position

### 1.1 Scope

This document specifies Layer 9, the carbon engine (definitions, eight calculation methods, emission factor registry, reproducibility), and Layer 10, the matching engine and its allocation ledger. All of it is `Proposed`, for Phase 4 (doc 16). Neither repository contains emission-factor code, carbon calculations, consumption data or a matching engine today. The nearest existing item is a statement builder that records a split of one claimed range among named units (1.2).

The design applies ADR-019 (carbon engine separate and read-only, with a typed, versioned factor registry), with ADR-005, ADR-007, ADR-008, ADR-013, ADR-017 and ADR-020. Doc 06 owns lots, the approved generation counter (AGC) and corrections; doc 08 owns eligibility and certificate tracking records (CTR); doc 09 the evidence package and offline verifier; doc 05a the database schema. What this document needs from each of them is listed in 10.4.

### 1.2 Implemented today

| Item | What the repositories show | Status |
|---|---|---|
| Emission factors, carbon calculations | None. Only disclaimers (`QWATT:README.md:73`, `soroban:README.md:9`) and a site test that fails a scanned file containing one of a fixed list of carbon terms: CO2, CO2e, kgCO2e, ESG, carbon credit, carbon footprint, carbon offset and their Spanish forms (`QWATT:ops/site.test.js:373`). The list does not contain "carbon-free", "carbon neutral" or "net zero" | `Proposed` |
| Consumption data, matching engine, market boundary, certificate references | None. The interval record carries generation meters of class `dc` or `ac` only (`QWATT:protocol/interval.schema.json:48`); the dataset converter writes negative readings as zero (`QWATT:batch/datasets/pvdaq.js:25`); a grid import and export meter appears only in a planned table (`QWATT:docs/VERIFICATION-MODEL.md:50`) and a test fixture (`QWATT:mining-rig/validators.test.js:41`) | `Proposed` |
| Split of one claimed range among parties | The statement builder has a type `allocation`, described as a shared roof split between units (`soroban:statements/statements.mjs:14`). Its private rows of unit and Wh must sum to the claimed range exactly (`soroban:statements/statements.mjs:126`); the documented rule gives the flooring remainder to a row named `common` (`soroban:docs/STATEMENTS.md:34`). The caller supplies the split. There is no consumption data, no time unit and no market boundary | `Implemented and tested` on fixtures with fictional rows (`soroban:statements/statements.test.mjs:38`, `soroban:fixtures/build-cases.mjs:46`); testnet only |
| Hourly generation data | 5-minute intervals in integer mWh with UTC bounds (`QWATT:protocol/interval.schema.json:16`, `QWATT:protocol/interval.schema.json:49`); batches that close after twelve judged intervals, one hour at 5 minutes, or when the caller closes them, so a batch is not bound to a clock hour (`QWATT:batch/assemble.js:21`); a cumulative site counter (`QWATT:protocol/batch.schema.json:26`) | `Implemented and tested` on simulator output and one public historical dataset (`QWATT:batch/datasets/pvdaq.js:12`); no physical meter read (`QWATT:ingest/README.md:197`) |
| Rule "a watt-hour range is used once" | The testnet contract floors its counter to Wh (`soroban:contracts/qwatt-issuance/src/lib.rs:354`); `retire` refuses an overlap (`soroban:contracts/qwatt-issuance/src/lib.rs:404`), a gap (`soroban:contracts/qwatt-issuance/src/lib.rs:407`), an excess (`soroban:contracts/qwatt-issuance/src/lib.rs:410`) and a repeated statement hash (`soroban:contracts/qwatt-issuance/src/lib.rs:415`) | `Implemented and tested` with simulated inputs, testnet only; off the critical path (ADR-011) |

Three existing items constrain the design.

- The interval builder and the gate engine use floating point (`QWATT:ingest/lib/normalize.js:196`, `QWATT:assets/qwatt-gates.js:68`). The engines here must not reuse those paths.
- `QWATT:docs/VERIFICATION-MODEL.md:206-207` says hourly-matched generation records are what 24/7 carbon-free accounting requires, and `QWATT:docs/VERIFICATION-MODEL.md:191` describes the highest planned level as one a corporate ESG buyer can rely on. Section 10 excludes both wordings. The site test does not catch the first, because "carbon-free" is not in its list.
- A carbon output contains listed terms such as CO2e, so a file the site test scans cannot carry one unless the test's exception list names it (`QWATT:ops/site.test.js:139`; guardrail 9 of 10.1).

### 1.3 Position of the engines (proposed)

- The carbon engine will be read-only over energy data. It will read approved lots, consumption record sets (8.2), the allocation ledger, eligibility assessments, CTR states and factor versions, and write only calculation runs (`calc_…`).
- The factor registry will write factor records (`ef_…`) and their status events. The matching engine will write allocation records (`alloc_…`), their ledger events and its own run records. An allocation claims positions of an AGC (8.5); it changes no lot.
- None of the three will have write permission on readings, intervals, lots, consumption record sets, evidence statements or CTRs.
- No emission quantity will enter an energy record, a lot or an evidence statement about a lot. A checkpoint may commit to the hash of a calculation run like any log event; it will never carry a CO2 amount (ADR-010).
- Every output will be a calculation by a named method from named inputs. It will not be an inventory, a certificate, a credit or a verified statement.

```mermaid
flowchart LR
  Lots["Approved energy lots<br/>doc 06"] --> Match["Matching engine<br/>Layer 10"]
  Cons["Consumption record sets"] --> Match
  Elig["Eligibility and CTR states<br/>doc 08"] --> Match
  Match --> Ledger["Allocation ledger<br/>integer Wh"]
  Lots --> Carbon["Carbon engine<br/>Layer 9"]
  Cons --> Carbon
  Ledger --> Carbon
  Reg["Emission factor registry"] --> Carbon
  Carbon --> Runs["Calculation runs"]
  Runs --> Log["Evidence log<br/>doc 09"]
  Ledger --> Log
```

### 1.4 Reading the external facts

Of the study's 666 registered sources, 531 were seen only as search-result snippets, 117 were fetched and 18 are from memory. The GHG Protocol, ISO, IEC, Coordinador, CNE, Diario Oficial, EnergyTag, I-TRACK and AIB sites could not be opened. Here an external fact is snippet-level unless marked "fetched" or "from memory"; first uses carry the label. No external number in this document is verified.

## 2. Definitions that must not be blurred

| Term | Definition | Accounting home | What QWATT data can and cannot support |
|---|---|---|---|
| Scope 1 | Direct emissions from sources the reporting organisation owns or controls: fuel burned, process emissions and fugitive releases (from memory, TO VERIFY; the study's register holds no source for the text of the Corporate Standard). A generator's stack emissions are its own Scope 1. Electricity that a consumer buys is never that consumer's Scope 1. | The organisation's inventory: GHG Protocol Corporate Standard, 2004 edition reported as the latest (snippet-level, TO VERIFY) [R4:S18]; ISO 14064-1:2018. | Cannot support. QWATT collects no fuel, process or refrigerant data. |
| Scope 2, location-based | Emissions from the generation of purchased electricity, computed with the average emission factor of the grid where it is consumed (from memory, TO VERIFY) [R4:M1] [R6:S33]. It reflects the grid's mix and ignores every contract and certificate. Only consuming less grid electricity lowers it. | Scope 2 Guidance (2015), which asks for two totals where contractual instruments exist. ISO 14064-1:2018 Annex E is recalled as requiring this figure (from memory, TO VERIFY) [R4:M2]. | Can supply metered grid consumption where measured (3.0), and reproducible arithmetic with a registered factor. The figure belongs to the reporting company. |
| Scope 2, market-based | Emissions from the same purchased electricity, computed with emission rates conveyed by contractual instruments that meet the Scope 2 Quality Criteria, and a residual mix factor for the rest [R4:M1] [R4:S03]. It is a second total for the same consumption, not a reduction of the first. A renewable purchase enters as a zero rate on the quantity it covers. | Same documents. | Can supply consumption and a record of which external instruments were confirmed. A QWATT record is not a contractual instrument and conveys no emission rate. |
| Scope 3, where relevant | Other indirect emissions in the value chain. Category 3, fuel- and energy-related activities, covers upstream emissions of purchased fuels and electricity and transmission and distribution losses (from memory, TO VERIFY; the study's register holds no source for the Scope 3 Standard). For a buyer of electricity it is where the losses and upstream emissions left out of Scope 2 are reported. | GHG Protocol Corporate Value Chain (Scope 3) Standard, not researched by this study. | Can supply the consumption quantity only. V1 registers no upstream or loss factor and computes no Scope 3 figure. |
| Operational generation emissions | Direct emissions from operating generating units, per unit generated: the emissions of the fuel burned. The official Chilean factor is reported as direct emissions of generation per unit of net electricity generated (snippet-level, TO VERIFY) [R6:S2]. Manufacture, construction and fuel supply are outside it. | The generator's Scope 1; system operational factors. | Can supply generation at the site's basis point. Cannot measure fuel use; for a solar site it can record the owner's declaration that none was used. |
| Lifecycle emissions | Emissions over the life of a technology or product (manufacture, construction, operation, fuel supply, end of life) per unit generated over the lifetime. A photovoltaic plant burns no fuel in operation and still has lifecycle emissions. The two bases must never be compared or added. | Life-cycle assessment and product carbon footprints (ISO 14067:2018, from memory [R4:M2]); literature factors [R6:S42] [R6:S44] [R6:S45]. | Can attach a generic literature factor, labelled generic. Cannot produce a site-specific footprint. |
| Avoided emissions | An estimate of the difference between a baseline scenario without an activity and the situation with it, reported apart from Scopes 1 to 3 (snippet-level, TO VERIFY) [R4:S23] [R4:S24]. It is a counterfactual: it rests on an assumed baseline and cannot be metered. It is no quantity in any inventory and no tradable unit. | Project and intervention accounting: ISO 14064-2:2019 [R4:S36]; GHG Protocol project documents (from memory [R4:M4]); WBCSD guidance version 2.0 [R4:S62]. | Can supply hourly generation and a labelled estimate (3.6). Cannot establish a baseline, additionality or verification. |
| Carbon offsets | A use of carbon credits to compensate emissions elsewhere; not a separate instrument (from memory, consistent with [R4:S23] [R4:S24]). Offsetting is a claim made by the party for which credits are cancelled. An energy attribute certificate is not an offset. | Claims rules: ISO 14068:2026 [R4:S42]; VCMI Claims Code [R4:S64]; in Chile, the green-tax offset system, whose projects are reported to need certification by an external auditor authorised by the Superintendencia del Medio Ambiente (snippet-level, TO VERIFY) [R4:S45]. | Cannot support. |
| Carbon credits | Units of 1 tCO2e reduced or removed against a baseline, created by a crediting programme after validation and verification (from memory, TO VERIFY) [R6:M3]. A credit needs a programme, a methodology, an additionality test and third-party verification. Neither a megawatt-hour of renewable generation nor a certificate for it is a credit. | Crediting programmes and methodologies [R6:S13] [R6:S15]; the ICVCM label, under which eight renewable-energy methodologies are reported as failing the additionality requirement [R4:S63]; in Chile, certificates of emission reduction or absorption under Ley 21.455 art. 15 [R2:S25]. | Cannot support. QWATT data could at most be monitoring evidence inside another party's project. No QWATT output is a credit. |
| Renewable electricity consumption claims | A statement that consumed electricity is attributed to renewable generation, based on energy attribute certificates or equivalent contractual instruments tracked and cancelled for the claimant. It concerns the attribute of the electricity used, in megawatt-hours, not tonnes. It enters a market-based Scope 2 figure only through instruments that meet the Quality Criteria. | Certificate systems (I-REC(E), RENOVA) and buyer criteria (RE100 [R4:S65]; Scope 2 Quality Criteria [R4:M1]); HuellaChile's guidance of 1 Sep 2023 lists the instruments it accepts, and predates Res. Ex. 61/2026 [R2:S34]. | Can supply evidence of generation quantity and time, and of which external certificate was confirmed. A QWATT record alone creates no claim. |

## 3. The eight formulas (proposed)

### 3.0 Conventions

| Symbol | Meaning | Unit |
|---|---|---|
| `h`, `P` | UTC hour `[t, t + 3600 s)`; reporting period with UTC bounds | — |
| `G_h(s)` | Approved generation of generation measurement point `s` in hour `h` (8.2) | Wh, integer |
| `C_h(c)` | Consumption at consumer measurement point `c` in hour `h` (8.2) | Wh, integer |
| `a_h(s,c)` | Quantity allocated from `s` to `c` in hour `h` by `ACTIVE` ledger records | Wh, integer |
| `F` | Emission factor | µgCO2e/Wh, integer. 1 µg/Wh = 1 gCO2e/MWh; 1 tCO2e/MWh = 1,000,000 µg/Wh; 1 gCO2e/kWh = 1,000 µg/Wh |
| `E` | Emissions | µgCO2e inside the engine; g, kg, t in reports |

Proposed arithmetic profile `QW-ARITH-1`. Its rules are stated once here, and every method must name it:

- **AR-1.** Energy is an integer in Wh. A factor is an exact decimal string converted to an integer in µg/Wh; where a publisher gives finer precision, the registry will store the extra digits and the engine will carry the power-of-ten denominator. A unit conversion, for example from a publisher's lbs CO2/MWh [R6:F9], uses an exact decimal constant that is part of the profile version. No binary floating point.
- **AR-2.** Products and sums are exact, in arbitrary-precision integers. Where a term is a ratio, the engine carries numerator and denominator and combines terms over a common denominator. Nothing is rounded before the end.
- **AR-3.** Each reported emission total is rounded once to integer grams, half to even: 625,000,500,000 µg becomes 625,000 g; 625,001,500,000 µg becomes 625,002 g. Kilograms and tonnes are exact decimal expansions of the gram integer.
- **AR-4.** A ratio is stored as two integers and displayed rounded half to even: shares as percentages with two decimals, intensities in gCO2e/kWh with three. A zero denominator gives "not defined".
- **AR-5.** A total is rounded from the exact total, never summed from rounded lines.

**Uncertainty display.** Every result must show the lowest measurement evidence tier of each input side, the percentage of estimated or profiled data and each factor's publication status. No ± value will be given for a factor unless its publisher states one. In each table below, the Uncertainty row lists the sources and then, after "Adds", what the method shows beyond this common display.

**Metering accuracy.** A result will list, for each energy input, the meter's declared accuracy class and calibration reference where they exist (T2 or higher), or "no declared accuracy" (T0, T1). QWATT will compute no combined uncertainty and no single accuracy percentage: transformers, wiring and installation add errors the class does not cover, and a combined figure is for a laboratory or an auditor to state (doc 06 §3.6).

**Consumption basis.** Every result must name the consumption quantity it uses. The three bases below are different quantities of one site and must never be mixed in one figure.

| Basis | Quantity | Source (measurement points of doc 06 §3.2) | Where it may be used |
|---|---|---|---|
| `GRID_IMPORT` | Electricity withdrawn from the network, gross | `POC_IMPORT` | The only basis for 3.1 and 3.2; matching against generation of other sites |
| `ONSITE_SELF` | On-site generation consumed on the site in the same hour: generation minus measured export (8.3) | Derived from `GEN_AC` and `POC_EXPORT` | The energy line shown beside a Scope 2 figure (CB-2); the cap on on-site allocation (8.3) |
| `GROSS_LOAD` | All electricity consumed on the site | `LOAD`, or the sum of the two bases above | Consumption side of on-site matching and of a site-level matched share; internal analytics |

- **CB-1.** Import and export are never netted. A net-billing balance over a month is not a consumption quantity: it sets export in one hour against import in another.
- **CB-2.** A location-based or market-based figure is computed on `GRID_IMPORT`. `ONSITE_SELF` is reported beside it as energy, with the line "on-site generation consumed, not included; treatment under the reporting framework not assessed by QWATT". Whether that energy belongs in the consumer's Scope 2, and at what rate, depends on who owns and operates the generator and on who holds its attributes. That decision is the reporting company's (item 8 of 10.3).
- **CB-3.** A site with storage has no `ONSITE_SELF` figure in V1, because energy leaving a battery is not attributed to a source (DQ-024, DQ-025). Such a site is matched on `GRID_IMPORT` only.

**Hypothetical inputs.** The worked examples use invented values. They are not Chilean values, come from no source and must not be reused: grid average 0.500000 tCO2e/MWh (500,000 µg/Wh); residual mix 0.700000 (700,000); supplier-specific 0.100000 (100,000); hourly marginal 0.800000, 0.650000, 0.900000; generic lifecycle 50.000 gCO2e/kWh (50,000 µg/Wh).

### 3.1 Location-based electricity emissions — `QW-CM-LB v0.1.0`

```
E_LB(P) = Σ  C(g,p) × F_AVG(g,p)        over grids g and factor periods p inside P
```

| Field | Specification |
|---|---|
| Variables | `C(g,p)` consumption on the `GRID_IMPORT` basis (3.0) in grid `g`, factor period `p`; `F_AVG(g,p)` grid-average operational factor; `E_LB` result |
| Units | Wh; µg/Wh; µg (reported in g, kg, t) |
| Data sources | Consumption record sets of `POC_IMPORT` points (8.2); factor versions of type `ANNUAL_AVERAGE` with use `S2_LB`; for Chile the Ministry's operational factor (4.7) |
| Geographic applicability | One electrical system per term: the SEN or a Sistema Mediano. Reported hierarchy: regional or sub-national, then national (snippet-level, TO VERIFY) [R6:S33] |
| Temporal resolution | The factor's period: a year, or a month where published |
| Methodology version | `QW-CM-LB v0.1.0`; the 2015 location-based method as reported, text not opened |
| Uncertainty | Consumption meter; estimated intervals (DQ-022); factor revisions; unstated GWP set. Adds a second result with any conflicting factor version |
| Limitations | Blind to the hour of use and to purchases; excludes network losses unless the factor's basis includes them; leaves out on-site generation consumed on site (CB-2). Where the factor of the consumption period is not yet published, a run may use the latest approved earlier period only as a recorded parameter, and the result is flagged provisional |
| Valid reporting use cases | The location-based figure of a consumer's inventory, prepared by or for the reporting company; internal tracking |
| Invalid or misleading use cases | Lowering it with certificates or allocations; using a residual, marginal or lifecycle factor; presenting a QWATT-estimated hourly result as the inventory figure; applying the factor to gross load or to import net of export |

Worked example (hypothetical). `C` = 118,437,250 Wh in one year and one grid. `E_LB` = 118,437,250 × 500,000 = 59,218,625,000,000 µg = 59,218,625 g = 59.218625 t.

Consumption basis (hypothetical). A site without storage consumes 1,000,000 Wh in a period and generates 600,000 Wh, of which 150,000 Wh is exported. `ONSITE_SELF` = 450,000 Wh and `GRID_IMPORT` = 550,000 Wh. `E_LB` = 550,000 × 500,000 = 275,000,000,000 µg = 275,000 g. The factor on gross load would give 500,000 g: it charges 225,000 g of grid emissions to energy that did not come from the grid. The factor on import net of export (400,000 Wh) would give 200,000 g: it removes 75,000 g by setting export against import of other hours.

### 3.2 Market-based electricity emissions — `QW-CM-MB v0.1.0`

```
U_inst(P) = C(P) − Σ_k Q_k                      must be ≥ 0
E_MB(P)   = Σ_k Q_k × F_k  +  U_inst(P) × F_RES(m,y)
```

**Instrument hierarchy.** As reported for the Scope 2 Guidance, instruments apply in this order: energy attribute certificates; direct contracts such as power purchase agreements; supplier or utility emission rates; residual mix; other grid average (from memory, TO VERIFY) [R4:M1]. A renewable purchase enters as an emission rate of zero, not as avoided emissions [R4:S24].

**Counting rule.** `Q_k` may exceed zero only when registered evidence shows: (a) an external confirmation that instrument `k` was redeemed, retired or cancelled by or for the reporting entity (CTR state `RETIRED`, doc 08), or the counterparty's signed document for a contract or supplier rate; (b) the same market boundary as the consumption; (c) a recorded vintage inside the policy's limit; (d) no record of the same instrument against another consumer in QWATT. A QWATT allocation or evidence statement without (a) gives `Q_k = 0`. A confirmation that reached QWATT as an uploaded document is labelled in the result as doc 08 labels it: verified by the registry's own route, or unverified. Acceptance of an instrument by the reporting framework is for the reporting company and its verifier.

| Field | Specification |
|---|---|
| Variables | `C(P)` consumption on the `GRID_IMPORT` basis (3.0); `Q_k` quantity covered by qualifying instrument `k`, with `Σ Q_k ≤ C(P)`; `F_k` rate conveyed by `k`, zero for a renewable certificate; `U_inst` uncovered consumption; `F_RES(m,y)` residual mix factor of market `m`, year `y` |
| Units | Wh; µg/Wh; µg |
| Data sources | Consumption record sets; external confirmations and CTR states (doc 08); supplier documents; factor versions of type `RESIDUAL_MIX` or `SUPPLIER_SPECIFIC` with use `S2_MB` |
| Geographic applicability | Instrument and consumption in one market (criterion 5, from memory [R4:M1]); default boundary `CL-SEN` (8.3) |
| Temporal resolution | Reporting year, instruments matched by recorded vintage; hourly conditions are proposals (section 9) |
| Methodology version | `QW-CM-MB v0.1.0`; the 2015 market-based method as reported |
| Uncertainty | As 3.1, plus completeness of confirmations and a residual factor reported as published the following September (TO VERIFY). Adds a provisional flag until the final residual factor is registered, and the field `instrument_acceptance: not assessed by QWATT` |
| Limitations | Other registries are visible only through supplied confirmations. The Chilean residual factor is reported to exclude RENOVA-traced generation only (4.3). Without a residual mix, the grid average is used and disclosed (from memory [R4:M1]) |
| Valid reporting use cases | A working paper for a reporting company's market-based figure, for its verifier's review; internal tracking |
| Invalid or misleading use cases | `Q_k` from a QWATT allocation alone; a zero rate without a confirmed instrument; subtracting avoided emissions; moving surplus instruments across periods or markets |

Worked example (hypothetical). `C` = 118,437,250 Wh. Certificates confirmed cancelled for the consumer: 80,000,000 Wh at 0. Documented supplier rate on 10,000,000 Wh at 100,000 µg/Wh: 1,000,000,000,000 µg. `U_inst` = 28,437,250 Wh at 700,000 µg/Wh: 19,906,075,000,000 µg. `E_MB` = 20,906,075,000,000 µg = 20,906,075 g = 20.906075 t.

### 3.3 Renewable electricity matching, volumetric — `QW-CM-RM v0.1.0`

```
M_P(c) = Σ a(s,c,u)        over ACTIVE allocation records of consumer c whose matching unit u lies in P
M_P(c) ≤ min( C_P(c), A_P(c) )
S_P(c) = M_P(c) / C_P(c)
M_P(c) = M_cert,P(c) + M_prov,P(c) + M_assigned,P(c)
```

| Field | Specification |
|---|---|
| Variables | `C_P(c)` consumption on the basis the result names (3.0); `A_P(c)` eligible generation available to `c`; `M_P(c)` matched quantity; `S_P(c)` matched share; `M_cert` bound to a CTR whose redemption for the consumer is confirmed; `M_prov` bound to a CTR without that confirmation yet; `M_assigned` resting on the attribute owner's assignment only (8.4) |
| Units | Wh; share as two integers, shown as a percentage |
| Data sources | Allocation ledger; consumption record sets; eligibility and CTR states (doc 08) |
| Geographic applicability | One market boundary per result. RE100 is reported to treat a country as a market in general (snippet-level, TO VERIFY) [R4:S65] [R4:S66]; V1 uses the electrical system |
| Temporal resolution | Month or year, as UTC bounds from the reporting calendar, with the stored time zone and tzdata version |
| Methodology version | `QW-CM-RM v0.1.0` |
| Uncertainty | Meters on both sides; completeness; eligibility that may change. Adds the three sub-totals shown apart |
| Limitations | Ignores timing: 100% is reachable with no generation in most consuming hours. `M_assigned` has no certificate from a recognised scheme behind it, and `M_prov` has none confirmed as redeemed for the consumer |
| Valid reporting use cases | Internal tracking of contracted volumes; `M_cert` on the `GRID_IMPORT` basis as `Q_k` in 3.2; supporting information for a consumer's review of a self-supply arrangement |
| Invalid or misleading use cases | "100% renewable" from `M_prov` or `M_assigned`; generation outside the boundary or period; adding `M_prov` or `M_assigned` to `Q_k` |

Worked example (hypothetical). Month: `C_P` = 9,870,000 Wh, allocations 6,150,000 Wh, `S_P` = 62.31%. Year: `C_P` = 118,437,250 Wh with 131,002,000 Wh available: `M_P` = 118,437,250 Wh, `S_P` = 100.00%, surplus 12,564,750 Wh. The same year can show a much lower hourly share (3.5).

### 3.4 Unmatched electricity consumption — `QW-CM-UM v0.1.0`

```
U_P(c)      = C_P(c) − M_P(c)                    volumetric
U_h(c)      = C_h(c) − Σ_s a_h(s,c)              hourly
U_HM,P(c)   = C_P(c) − Σ_h M_h(c)                hourly total; equals Σ U_h(c) when every hour of P has hourly resolution
U_inst,P(c) = C_P(c) − Σ_k Q_k                   the quantity that takes the residual factor in 3.2
```

`Q_k` is defined in 3.2. Where confirmed certificates are the only instruments, `Σ Q_k` equals `M_cert` on the `GRID_IMPORT` basis.

The ledger invariants (8.5) will keep every term at or above zero. For the same generation and consumption, `U_HM,P ≥ U_P`, because the hourly figure counts `HOUR` records only and the volumetric figure counts every record of the period (8.6).

| Field | Specification |
|---|---|
| Variables | As in the formula |
| Units | Wh |
| Data sources | As 3.3 and 3.5 |
| Geographic applicability | That of the matching result it complements |
| Temporal resolution | Hour, month or year, always stated |
| Methodology version | `QW-CM-UM v0.1.0` |
| Uncertainty | Inherits both inputs; a small difference of two large metered quantities amplifies meter error. Adds, beside `U`, the two quantities it is the difference of and the declared accuracy class of each meter (3.0), so that a reader can judge a small difference. The engine applies no tolerance to `U` |
| Limitations | Says nothing about the origin of the unmatched electricity |
| Valid reporting use cases | Sizing further procurement; `U_inst` as input to 3.2; internal analytics |
| Invalid or misleading use cases | `U_P` shown beside an hourly statement; unmatched consumption called zero because annual generation exceeded annual consumption |

Worked example (hypothetical). For the month of 3.3, `U_P` = 9,870,000 − 6,150,000 = 3,720,000 Wh. If 2,000,000 Wh of the matched quantity is `M_cert` and no other instrument applies, `U_inst` = 9,870,000 − 2,000,000 = 7,870,000 Wh.

### 3.5 Hourly matching (the brief's "hourly clean energy matching") — `QW-CM-HM v0.1.0`

```
one source, one consumer:   M_h = min( G_h , C_h )
general:                    M_h(c) = Σ_s a_h(s,c)
   subject to               Σ_c a_h(s,c) ≤ G_h(s)        for every source s and hour h
                            Σ_s a_h(s,c) ≤ C_h(c)        for every consumer c and hour h
hourly matched share:       S_HM,P(c) = Σ_h M_h(c) / C_P(c)      numerator over the hours of P
surplus generation:         X_h(s) = G_h(s) − Σ_c a_h(s,c)
```

`C_P(c)` is the whole consumption of the period, including consumption without hourly resolution (8.2). Losing resolution can therefore only lower the share.

| Field | Specification |
|---|---|
| Variables | `G_h(s)`, `C_h(c)`, `a_h(s,c)` (3.0); `M_h(c)` matched quantity in hour `h`; `S_HM,P(c)` hourly matched share; `X_h(s)` surplus |
| Units | Wh; share as two integers |
| Data sources | Hourly profile of approved lots; interval-measured consumption record sets; allocation ledger |
| Geographic applicability | One market boundary for both sides; behind one point of connection, also capped by measured self-consumption (8.3) |
| Temporal resolution | One UTC hour, which is also a local clock hour in a zone with a whole-hour offset such as `America/Santiago`, the zone the bench profile declares (`QWATT:protocol/gates.spec.json:50`). Energy of an interval that crosses an hour boundary has no hourly resolution and is left out of `HOUR` matching (8.2). Finer units in a later version |
| Methodology version | `QW-CM-HM v0.1.0` |
| Uncertainty | Meters on both sides; alignment of two clocks (DQ-005); profiled or estimated consumption (DQ-022); rounding up to 1 Wh per party per hour. Adds the generation and consumption without hourly resolution, and a second result with consumption shifted one interval where the clocks share no reference |
| Limitations | An accounting view inside QWATT: no deliverability test beyond the boundary, no network losses, no storage model (DQ-024). Inside the hour it still nets: `min(G_h, C_h)` can exceed the energy that coincided minute by minute |
| Valid reporting use cases | Internal analytics; a consumer's disclosure worded as in section 9; input to an accredited issuer's or an auditor's work |
| Invalid or misleading use cases | "24/7 carbon-free"; "granular certificate"; a Scope 2 result; saying current GHG Protocol rules require hourly matching |

Worked example (hypothetical), four hours, in Wh. `G_h` = 0; 300,000; 500,000; 200,000. `C_h` = 250,000 each hour. `M_h` = 0; 250,000; 250,000; 200,000, total 700,000. `S_HM` = 700,000 / 1,000,000 = 70.00%, with 300,000 unmatched and 300,000 surplus. The volumetric share of the same hours is 100.00%.

### 3.6 Estimated avoided grid emissions — `QW-CM-AV v0.1.0`

```
AE_est(P) = Σ G_h(s) × F_DISP(h)        over the hours of P
```

`F_DISP(h)` is the factor of the grid generation assumed displaced in hour `h`. The factor type decides which statement the result may support:

| Factor used | Statement the result may support | Condition |
|---|---|---|
| Short-run marginal operating factor, hourly or finer | "Estimated short-run change in grid operating emissions associated with this generation", with method, publisher and model version | Licensed model output; no official Chilean source found (4.4) |
| Operating, build or combined margin under a named tool (CDM TOOL07, A6.4-AMT-007) [R6:S13] [R6:S15] | "Baseline emissions estimate under" the named tool and version | Only inside a project run under that methodology, validated and verified by bodies the programme accepts. QWATT supplies generation data only |
| Grid average of any resolution | None as avoided emissions. Internal analytics may show "grid-average emissions of the same quantity of grid electricity" | Labelled a comparison, not displacement |
| Residual mix, supplier-specific, lifecycle | None | Not allowed |

Every output must carry the labels `ESTIMATE`; `NOT A CARBON CREDIT OR OFFSET`; `NOT A REDUCTION OF ANY EMISSIONS INVENTORY`; `NO BASELINE OR ADDITIONALITY ASSESSMENT`; and the factor type, publisher and version. Two further rules apply:

- **Attribute status.** The output must state whether a certificate from a recognised scheme exists for the generation, and who holds it. The Issuer for Chile is reported to state that an I-REC cannot be issued without including any emission reductions or offsets available to the registrant or owner (snippet-level, exact wording TO VERIFY) [R2:S62]. Where a certificate exists, the estimate is context for the certificate's holder and must not be shown to anyone else as their own effect.
- **Resolution.** V1 applies one factor value per UTC hour. A finer series is first reduced to hourly values by the method its factor record names, and the reduced series is registered as a derived factor version with its own `ef_` record.

| Field | Specification |
|---|---|
| Variables | `G_h(s)` approved generation of the hour at the site's generation basis point (8.2); `F_DISP(h)` factor of the generation assumed displaced; `AE_est` result |
| Units | Wh; µg/Wh; µg |
| Data sources | Hourly profile of approved lots; factor versions of type `MARGINAL` with use `AVOIDED_ESTIMATE` |
| Geographic applicability | The grid region of the factor model; for the SEN only licensed third-party model output was found |
| Temporal resolution | One UTC hour for short-run marginal factors, after reduction of a finer series; the project period for margin factors |
| Methodology version | `QW-CM-AV v0.1.0`; disabled by default, each use needs a recorded decision |
| Uncertainty | Dominated by the factor: modelled, not checkable against a meter, and for Chile from a model reported as less rigorous (snippet-level, TO VERIFY) [R6:S27]. Adds a range across two or more sources or model versions, or the words "uncertainty not quantified" |
| Limitations | No baseline validation, additionality test, leakage assessment or verification; no adjustment for network losses |
| Valid reporting use cases | A separately reported estimate with all labels; internal analytics; data handed to another party's project under its methodology |
| Invalid or misleading use cases | Reducing any Scope 1, 2 or 3 figure; a credit or offset; netting against emissions; "tonnes saved" without the labels; an estimate for generation whose certificate another party holds, shown as the site's own effect |

Worked example (hypothetical). Generation of 400,000, 600,000 and 500,000 Wh in three hours with marginal factors 800,000, 650,000 and 900,000 µg/Wh: 320,000,000,000 + 390,000,000,000 + 450,000,000,000 = 1,160,000,000,000 µg = 1,160,000 g = 1.160000 t, labelled an estimate. The same 1,500,000 Wh at the hypothetical grid average gives 750,000 g. The figures answer different questions, so the factor type is always named.

### 3.7 Generation carbon intensity — `QW-CM-GI v0.1.0`

```
GI-OP, operational (direct):   I_OP  = E_FUEL / G_NET
GI-OP, supplementary line:     I_AUX = ( W_AUX × F_AVG ) / G_NET
GI-LC, lifecycle (generic):    E_LC  = G_NET × F_LC          I_LC = F_LC
```

The operational and lifecycle variants will be separate results with separate run records. They must never be added or shown as one number.

| Field | Specification |
|---|---|
| Variables | `G_NET` approved generation at the site's generation basis point (doc 06 §3.2). At `POC_EXPORT` it is net of the plant's own consumption; at `GEN_AC` or `GEN_DC` it is not, and the result is labelled "gross of auxiliary consumption". `E_FUEL` emissions of fuel burned on site; `W_AUX` grid electricity imported for auxiliaries; `F_AVG`, `F_LC` grid average and generic lifecycle factors |
| Units | Wh; µg; µg/Wh; intensities in gCO2e/kWh |
| Data sources | Approved lots; fuel records or the owner's signed no-fuel declaration; `AUX` or `POC_IMPORT` intervals; factor versions of type `ANNUAL_AVERAGE` and `LIFECYCLE` |
| Geographic applicability | Site level; lifecycle factors are global literature values |
| Temporal resolution | Month or year for `GI-OP`; none for `GI-LC`, a lifetime average |
| Methodology version | `QW-CM-GI v0.1.0`, variants `GI-OP` and `GI-LC` |
| Uncertainty | `GI-OP`: completeness of fuel records. `GI-LC`: the literature range, reported as 8.0 to 83 gCO2e/kWh for photovoltaics in one study (snippet-level, secondary source) [R6:S44]. Adds the published range beside the value |
| Limitations | QWATT measures no fuel; a generic factor says nothing about the actual modules, site or lifetime yield |
| Valid reporting use cases | Internal analytics; a labelled input to a product footprint prepared by others |
| Invalid or misleading use cases | "Zero-emission electricity"; `I_LC` compared with an operational grid factor; the variants added; a generic factor shown as a site footprint |

Worked example (hypothetical). `G_NET` = 2,000,000 Wh in a month. No fuel use is declared, so `E_FUEL` is zero by declaration, not by measurement. `W_AUX` = 10,000 Wh: 10,000 × 500,000 = 5,000,000,000 µg = 5,000 g, so `I_AUX` = 2.500 gCO2e/kWh. Separately, `E_LC` = 2,000,000 × 50,000 = 100,000,000,000 µg = 100,000 g with the generic factor.

### 3.8 Portfolio carbon intensity — `QW-CM-PI v0.1.0`

```
generation portfolio:  I_PORT,x(P) = Σ_s E_x(s,P) / Σ_s G_NET(s,P)          one basis x per result
supply portfolio:      I_SUP(c,P)  = ( Σ_h Σ_s a_h(s,c) × I_x(s) + Σ_h U_h(c) × F_GRID ) / Σ_h C_h(c)
```

| Field | Specification |
|---|---|
| Variables | `E_x(s,P)`, `I_x(s)` emissions and intensity of site `s` on one basis `x` (3.7), where `I_x(s)` enters as the exact pair `E_x(s,P)` and `G_NET(s,P)`, never as its rounded display value (AR-2); `F_GRID` factor applied to unmatched consumption; others as before |
| Units | µg; Wh; gCO2e/kWh |
| Data sources | Runs of 3.7; allocation ledger; factor versions |
| Geographic applicability | One market boundary per result |
| Temporal resolution | Month or year; the supply variant may be summed from hours |
| Methodology version | `QW-CM-PI v0.1.0` |
| Uncertainty | Inherits 3.7 and 3.5. Adds the share of the result that comes from the grid term |
| Limitations | Summed emissions over summed energy, not an average of intensities; one basis per result |
| Valid reporting use cases | Internal comparison of sites and of supply over time. The supply variant equals `E_MB / C` of 3.2 only when all matched quantity is certificate-backed and the grid term is the residual factor |
| Invalid or misleading use cases | A product label or score; mixed bases; the supply variant shown as a Scope 2 intensity when `M_assigned` is included |

Worked example (hypothetical), auxiliary basis. Site A: 3,000,000 Wh generated, 15,000 Wh imported, 7,500,000,000 µg, 2.500 gCO2e/kWh. Site B: 1,000,000 Wh generated, 3,701 Wh imported, 1,850,500,000 µg, 1.850 gCO2e/kWh (1.8505 rounded half to even). `I_PORT` = 9,350,500,000 µg / 4,000,000 Wh = 2.338 gCO2e/kWh. Supply variant: 700,000 Wh matched from site A and 300,000 Wh unmatched at the hypothetical grid average give 1,750,000,000 + 150,000,000,000 = 151,750,000,000 µg over 1,000,000 Wh, or 151.750 gCO2e/kWh.

## 4. Emission factor sources for Chile and Latin America (research found)

Every row is snippet-level unless it says fetched. "Official" describes the publisher, not the quality of the study's evidence.

### 4.1 Annual and monthly average grid factors

| Source | Publisher | Method | Resolution | Update | Licence | API | Limits | Evidence |
|---|---|---|---|---|---|---|---|---|
| Operational factor of the SEN and each Sistema Mediano | Ministerio de Energía, under Res. Ex. 61/2026 | Direct emissions of generation over net generation, from fuel use [R6:S1] [R6:S2] | Month, year (reported) | Reported: monthly the next month, annual in February; TO VERIFY | Public page; reuse terms TO VERIFY [R6:S3] [R6:S63] | TO VERIFY | Text not read; GWP set, imports, losses, storage not seen; earlier series uses another method | Official; snippet |
| "Factores de emisión nivel básico" | HuellaChile, Ministerio del Medio Ambiente | Republishes the Ministry's annual factors [R6:S4] [R6:S5] | Year; SEN and regional systems | Versions of June and November 2024 seen | Described as free to use [R6:S65]; terms TO VERIFY | None found | Lag; restated values; predates Res. Ex. 61/2026 | Official; snippet |
| Monthly factor, Reporte Energético | Coordinador Eléctrico Nacional | Estimated emissions of operation over total SEN generation [R6:S10] | Month | Monthly | TO VERIFY | None found | Differs from the Ministry's values (4.7) | Official body; snippet |
| Emissions Factors 2026 | IEA | National factors for corporate reporting | Year; a package adds months and quarters | Yearly; corrigendum 19 Nov 2026 [R6:S22] | Paid; reported to fall under the IEA's terms for material outside its Creative Commons licence, with a restriction on public use [R6:S24] [R6:S25]. The terms text was not seen: TO VERIFY | TO VERIFY | Redistribution rights and country coverage per licence tier TO VERIFY; provisional data revised | Third party; snippet |

### 4.2 Hourly grid factors

**No official hourly emission factor for Chile was found.** Nothing at hourly resolution from the Ministerio de Energía, the CNE or the Coordinador was seen. The IEA's real-time product is reported as no longer sold [R6:S26].

| Source | Publisher | Method | Resolution | Update | Licence | API | Limits | Evidence |
|---|---|---|---|---|---|---|---|---|
| Zone `CL-SEN` | Electricity Maps | Hourly generation mix times generic technology factors [R6:F4] [R6:F6] | Hour | Continuous | Code AGPL-3.0 [R6:F7]; commercial API; dataset terms conflict [R6:S30] [R6:S31] | Commercial | Chilean production data empty from about 15 May 2026 until the parser was replaced on 8 Dec 2026 [R6:F8] [R6:F11] | Third party; repository fetched, terms snippet |
| QWATT-estimated hourly average | QWATT (proposed) | Hourly plant generation from the Coordinador's SIP API times per-fuel or per-plant factors | Hour | Daily, late data re-fetched | Depends on SIP terms, TO VERIFY | SIP API with user key [R2:S11] | Not official; not built. API behaviour is known only from a third party's parser and pull request, which says the rate limit is not publicly documented [R6:F5] [R6:F8]; nobody in the study called the API | `Proposed` |

**QWATT-estimated hourly factor (`QW-EF-HA v0.1.0`, proposed).** If an hourly weighting is needed, the engine will compute `F_h = Σ gen_h(plant) × f(plant) / Σ gen_h(plant)` from SIP data and published per-fuel factors, and label every use "QWATT estimate, not official", with method, inputs and hashes published. The estimate will reflect the hourly generation mix only: per-fuel factors are constants, and cross-border exchange and storage are not modelled. Where the Ministry publishes a monthly factor, the estimate's monthly mean is shown against it. The SIP feed is reported to use local time with 24 rows on every day, clock-change days included, and to deliver small plants up to about six days late [R6:F8]; UTC conversion and re-fetching are part of the method. Permitted uses: hourly disclosure weighting and internal analytics (section 5).

### 4.3 Residual mix factors

| Source | Publisher | Method | Resolution | Update | Licence | API | Limits | Evidence |
|---|---|---|---|---|---|---|---|---|
| Residual factor of the SEN | Ministerio de Energía, under Res. Ex. 61/2026 | The operational method, excluding net renewable generation traced through RENOVA [R6:S2] | Year; SEN | Reported: September of the next year; TO VERIFY | As 4.1 | TO VERIFY | About nine months of lag; treatment of I-REC(E) volumes not seen | Official; snippet |
| RENOVA residual factor | Coordinador | Its 2022 methodology guide, as cited by HuellaChile's guidance of 1 Sep 2023 [R6:S6] | Year | — | TO VERIFY | None found [R2:S1] | Whether it continues beside the Ministry's factor: TO VERIFY | Official body; snippet |
| I-TRACK residual mix dashboard | I-TRACK Foundation; method by NORSUS | Generation mix minus I-REC(E) issuance, with generic per-source factors [R6:S51] [R6:S52] [R6:S53] | Year, 2020 to 2023 | Yearly; announced 10 Dec 2024 | TO VERIFY | Dashboard | Covers countries where I-REC(E) is issued, with some reported omitted for lack of data. Whether Chile is shown: TO VERIFY. RENOVA volumes not known to be subtracted | Third party; snippet |

Whether the official residual factor and the I-TRACK residual mix each account for the other system's volumes was not established. AIB's residual mix covers Europe only [R6:S54]. No official residual mix was found for Brazil, Mexico, Colombia or Argentina.

### 4.4 Marginal and margin factors

**No official marginal emission factor for Chile was found.** Electricity Maps is reported to have ended its marginal data in 2024 or 2025 [R6:S29].

| Source | Publisher | Method | Resolution | Update | Licence | API | Limits | Evidence |
|---|---|---|---|---|---|---|---|---|
| Marginal operating emissions rate | WattTime | Modelled marginal rate; Chile reported as added in an expansion dated October 2024, on a proxy-regression model described as less rigorous than the main model [R6:S27] [R6:S28] | 5 minutes; lbs CO2/MWh [R6:F9] | Continuous | Proprietary; the client README says the data is under a separate licence, with free access to one Californian region [R6:F9] | Yes | Not checkable against a meter; Chile region codes and model version TO VERIFY | Third party; README fetched, method snippet |
| TOOL07 version 07.0 | UNFCCC CDM | Combined margin of an electricity system; in force since 31 Aug 2018 [R6:S13] | Project period | — | Public | None | Needs plant-level data; no current official combined margin for Chile found | Snippet |
| A6.4-AMT-007 | UNFCCC, Article 6.4 | Tool for electricity-system factors; version 01.0 of 20 Feb 2026, version 02.0 reported adopted in October 2026 [R6:S15] [R6:S16] | Per activity | — | Public | None | New | Snippet |
| Default grid factor dataset, reported version 2021 v3.2 | IFI Technical Working Group | Default margins per country, method AHG-001 version 01.1 [R6:S18] [R6:S19] | Static | Irregular | TO VERIFY | None | Dated; for project finance accounting | Snippet |

### 4.5 Supplier-specific factors

| Source | Publisher | Method | Resolution | Update | Licence | API | Limits | Evidence |
|---|---|---|---|---|---|---|---|---|
| RENOVA per-client result | Coordinador Eléctrico Nacional | The Coordinador is reported to issue each customer a certificate that its consumption comes from renewable sources, with reports and emission factors [R2:S2]; a 2024 press note reports 168 companies with a zero factor [R6:S12] | Per client; period TO VERIFY | TO VERIFY | The client's own document; reuse terms TO VERIFY | None found [R2:S1] | SEN only [R2:S44]. Whether the figure counts as a certificate result or as a supplier rate in the instrument hierarchy of 3.2 is TO VERIFY | Official body; snippet |
| Supplier's or retailer's own emission rate | The supplier | A rate for the supplier's delivered product, third in the reported instrument hierarchy [R6:S33] | Per product and period | — | Per supplier | None | No regulated supplier disclosure with emission rates was found for Chile (TO VERIFY with the CNE and the Ministerio de Energía) | None found |

QWATT cannot produce a supplier-specific factor. The registry will hold the type so that a consumer's documented rate can be recorded with supplier or issuing body, product, period and verifier reference. Such a record enters a market-based calculation only at the evidence level `counterparty_primary_read` (6.1).

### 4.6 Lifecycle factors

| Source | Publisher | Method | Resolution | Update | Licence | API | Limits | Evidence |
|---|---|---|---|---|---|---|---|---|
| AR5 Working Group III, Annex III | IPCC | Literature medians per technology | Static, 2014 | None | IPCC publication | None | Dated; seen through a secondary source [R6:S42] and partly from memory [R6:M2] | Snippet and memory |
| Life Cycle Assessment of Electricity Generation Options | UNECE | Life-cycle model per technology, with ranges [R6:S44] | Static, 2021 | TO VERIFY | UN publication | None | Seen through a secondary source | Snippet |
| Life-cycle harmonization update | NREL | Harmonised literature statistics [R6:S45] | Static, 2021 | — | TO VERIFY | Data download | Medians not retrieved | Snippet |
| Yearly electricity data, read through the Our World in Data mirror | Ember | Annual generation by source times lifecycle factors [R6:F1] [R6:F2] | Year; country | Yearly; mirror archived 15 Dec 2026 [R6:F3] | Creative Commons, variant TO VERIFY [R6:S50] | Free key [R6:S49] | Lifecycle basis, not comparable with the official operational factor; values change between releases | Third party; mirror fetched |

The Ember series shows the release problem. The fetched mirror gives 259.87 gCO2e/kWh for Chile in 2024 [R6:F1]. That mirror is a frozen legacy release in a repository now archived and no longer maintained [R6:F3], and the study's fact-check found 265.52 for the same year in another mirror. A value needs its release date as well as its year, and the current Ember release must be read at Ember before any value is registered.

### 4.7 The official Chilean factors under Res. Ex. 61/2026

**Identity.** Resolución Exenta N° 61 of the Ministerio de Energía, signed 17 Sep 2026, published in the Diario Oficial on 29 Sep 2026 (No. 44.561, CVE 2875848) (snippet-level, TO VERIFY) [R6:S2] [R2:S17]. No pass of the study read its text.

**Reported content.** The method for the operational emission factor of the SEN and of each Sistema Mediano and for the residual factor of the SEN, calculated and published by the Ministry. Inputs: net generation, fuel consumption, a fuel-equivalent factor and a gross-to-net calorific conversion [R6:S1]. The residual factor excludes renewable generation traced through RENOVA [R6:S2].

**Gases.** Snippets of the Diario Oficial text show default stationary-combustion factors for CO2, CH4 and N2O and a statement of alignment with IPCC guidelines (snippet-level, TO VERIFY) [R6:S2]. The values reported below are in tCO2e. The GWP set used to combine the three gases was not seen.

**Not seen.** The GWP set; entry into force; treatment of imports, losses, storage and generation claimed through I-REC(E); any text obliging companies to use the factors.

**Reported values. None is verified. None may be registered as an approved factor until read at the official source.**

| Year | Reported SEN average, tCO2e/MWh | Where the value was seen |
|---|---|---|
| 2021 | 0.3907 | HuellaChile table [R6:S4] |
| 2022 | 0.3006 | HuellaChile table [R6:S4] |
| 2023 | 0.2421; also 0.2384 | HuellaChile table and webinar [R6:S5] [R6:S7]; the second attributed to the Coordinador [R6:S9], not reproduced |
| 2024 | 0.2021; 0.213; 0.2017 | The first two through a third party's pull request, as a HuellaChile figure and as a chart reading [R6:F10]; the third as used by Cochilco, origin TO VERIFY [R6:S8] |
| 2025 | about 0.247; 0.2232 | A third party's chart reading [R6:F10]; one press snippet [R6:S11] |

Reported residual factors: 0.4328 for 2021 [R6:S6]; 0.2733 for 2024 and 0.3040 for 2025, from one press snippet that was not reproduced [R6:S11]. Reported regional values for 2023: Los Lagos 0.6242 and Magallanes 0.5928, the second with an uncertain label [R6:S5].

**Corrections from the study's fact-check, applied here.**

1. The BCN record number of the resolution is unconfirmed; two numbers were associated with it. The Diario Oficial publication is the primary reference [R6:S1] [R2:S16].
2. The publication calendar was not found independently and stays TO VERIFY.
3. The 2024 value 0.2021 reaches the study only through a third party: a pull request in a personal repository, which says the series appears to have been revised. It is not a factor source [R6:F10].
4. The 2021 to 2023 averages agree with an independent search of the HuellaChile tables. They remain snippet-level.

### 4.8 GWP sets

Reported 100-year values: AR5 gives 28 for methane (from memory [R6:M2]), 265 for nitrous oxide and 23,500 for SF6. In AR6, nitrous oxide is 273 [R6:S38] [R6:S43]. Two AR6 values circulate in more than one form:

- **Methane.** 27 (non-fossil) and about 30 (fossil) as reported from snippets [R6:S38] [R6:S43], with 29.8 for fossil methane from memory [R6:M2]; and a single 27.9 in a data table of the IPCC Working Group I Chapter 7 archive that the study's fact-check opened.
- **SF6.** 24,300 as reported from the same snippets, and 25,200 in the archive table; the fact-check found 24,300 in no document it could open. The archive has no entry in the study's register. The value to use is TO VERIFY against the published IPCC table and its errata.

Paris Agreement reporting is reported to use AR5 values [R6:S40]; the GHG Protocol's table recommends AR6 [R6:S38]. The set behind the Ministry's factor is TO VERIFY. Proposed rules: `gwp_set` must name the source table and the methane variant, not only the assessment report, because a label such as "AR6, 100 years" selects no single methane or SF6 value; a CO2e value must never be converted between sets without the gas breakdown; the publisher's set is inherited and stated.

### 4.9 Other Latin American national factors

Brazil's MCTI publishes a monthly average factor, a monthly operating margin and an annual build margin; a press note gives 0.0289 tCO2/MWh for April 2025 [R6:S58], and a consultation on the method is reported open until 29 Jan 2027 [R6:S57]. Mexico publishes an annual national factor; one snippet gives 0.444 tCO2e/MWh for 2024, not corroborated [R6:S59]. Colombia's UPME updates the factor of its interconnected system yearly; the latest seen is Resolución 000085 of 23 Feb 2026, value not retrieved [R6:S60]. Argentina's Secretaría de Energía publishes a grid factor series seen for 2013 to 2023 [R6:S61]. Peru, Uruguay, Costa Rica, Panama, Ecuador and the Dominican Republic were not researched.

## 5. Allowed-use matrix (proposed)

The matrix will be held as data, `QW-USE-MATRIX v0.1.0`, and its hash recorded in every calculation run. Each cell gives the verdict and the methodological reason.

| Factor type | Scope 2 location-based `S2_LB` | Scope 2 market-based `S2_MB` | Hourly matching disclosure `HOURLY_DISCLOSURE` | Avoided-emission estimate `AVOIDED_ESTIMATE` | Product footprint `PRODUCT_FOOTPRINT` | Internal analytics `INTERNAL_ANALYTICS` |
|---|---|---|---|---|---|---|
| Annual or monthly average | **Allowed.** The method's defined input [R6:S33] | **Conditional.** Only for the uncovered part when no residual mix is published, with that disclosed (from memory [R4:M1]) | **Conditional.** May weight unmatched consumption if labelled "annual average, not hourly" | **Not allowed.** An average does not represent the generation displaced | **Conditional.** Only where the product standard's electricity rule calls for a grid average (ISO 14067, TO VERIFY) | **Allowed** |
| Hourly average | **Not allowed** for the inventory figure in V1: no official hourly factor exists for Chile, and a QWATT estimate is not official | **Not allowed.** Not a rate conveyed by an instrument | **Allowed** for weighting unmatched hours, with its source and, where QWATT computed it, "QWATT estimate, not official" | **Not allowed.** An average is not a marginal rate | **Not allowed** in V1; no basis found | **Allowed**, labelled |
| Residual mix | **Not allowed.** It belongs to the market-based method [R6:S33] | **Allowed** for consumption not covered by qualifying instruments [R4:S03] | **Conditional.** The annual value on unmatched consumption in a market-based view; no hourly residual exists | **Not allowed** | **Conditional.** Only where the product standard directs it for unclaimed electricity (TO VERIFY) | **Allowed** |
| Marginal; operating, build or combined margin | **Not allowed.** In neither Scope 2 hierarchy [R6:S33]; one secondary summary says marginal factors are excluded from the location-based method [R6:S39]. In the current revision, the Independent Standards Board is reported to have voted 7 to 4 on 14 Jul 2025 against taking a marginal impact method into the consultation (snippet-level, TO VERIFY) [R4:S06] | **Not allowed** | **Not allowed** as a matching or inventory figure | **Conditional.** The only family defensible for 3.6, under its conditions, reported apart from any inventory | **Not allowed** | **Allowed** for load-shifting analysis, labelled |
| Supplier-specific | **Not allowed.** The method uses grid averages | **Allowed** where the supplier's rate meets the Quality Criteria and is documented (criterion 6, from memory [R4:M1]) | **Conditional.** Only if the supplier publishes hourly rates | **Not allowed** | **Conditional.** Only with contractual instruments that meet uniqueness and tracking conditions (from memory [R4:M2]) | **Allowed** |
| Lifecycle | **Not allowed.** Not an operational grid factor and not comparable with one | **Not allowed** | **Not allowed** | **Not allowed** in the operational estimate; a lifecycle comparison is a separate study | **Allowed** where the product standard's data rules are met; a generic factor is labelled generic | **Allowed**, never beside an operational factor without the basis label |

- **SUB-1.** One factor type must never be substituted for another without a recorded methodological justification. The substitution record must name both types, the framework rule relied on, the effect on the result and two approvers; the output must carry the label `SUBSTITUTED FACTOR TYPE`.
- **SUB-2.** The engine must fail closed: it will refuse a calculation whose factor version does not list the requested use.
- **SUB-3.** A conditional use will run only when the run record states how the condition is met.
- **SUB-4.** A factor's valid-use list will be derived from its type through this matrix. It may be narrowed for a publisher's restriction and must not be widened without a new matrix version.

## 6. Emission factor registry (proposed)

### 6.1 Record schema (specification)

One record will be one version of one factor, identified by `ef_` plus a ULID.

| Group | Fields | Rule |
|---|---|---|
| Identity | `factor_id`; `series`; `version_seq`; `supersedes`; `supersession_reason`; `derived_from` | `supersedes` names the replaced `ef_…` or is null. `derived_from` names the source `ef_…` and the reduction method of a derived version (3.6), or is null |
| Type | `factor_type`: `ANNUAL_AVERAGE`, `HOURLY_AVERAGE`, `RESIDUAL_MIX`, `MARGINAL`, `SUPPLIER_SPECIFIC`, `LIFECYCLE`; `subtype` | A monthly system average is `ANNUAL_AVERAGE` with resolution `P1M`. Operating, build and combined margins are `MARGINAL` with a subtype |
| Basis | `boundary` (generation or consumption); `net_or_gross`; `emission_scope` (direct operational, lifecycle); `losses_included`; `imports` | Read from the source or `not_stated`; nothing is inferred |
| Gases and GWP set | `gases`; `gwp_set` (assessment report, source table, methane variant, horizon); per-gas values where published | `not_stated` is allowed and shown on outputs |
| Geography | `country`; `system`; `market_boundary` | For example `CL`, `SEN`, `CL-SEN` |
| Period and resolution | `period_start`, `period_end` (UTC, half-open); `source_time_zone`; `tzdata_version`; `resolution` (`P1Y`, `P1M`, `PT1H`, `PT5M`, `static`) | A time series is a canonical file referenced by hash |
| Value | `value_decimal`, an exact decimal string, or `value_integer`; `unit`; derived `value_ug_per_wh` and `scale` | Exactly one published form; no floating point |
| Source | `publisher`; `method_reference`; `publication_date`; `publication_status` (provisional, final, corrected); `retrieved_at`; `source_url`; `source_document_hash`; `source_locator` | The byte-exact artefact is stored and hashed with SHA-256 |
| Licence | `licence_name`; `redistribution` (allowed, attribution required, not allowed, unknown); `public_display`; `terms_hash` | `unknown` is treated as not allowed |
| Evidence level | `official_primary_read`, `counterparty_primary_read`, `official_secondhand`, `third_party_fetched`, `third_party_snippet`, `qwatt_estimate`, `hypothetical_test_only` | Only `official_primary_read` may back an `S2_LB` use or a `RESIDUAL_MIX` factor in `S2_MB`. A `SUPPLIER_SPECIFIC` factor in `S2_MB` needs `counterparty_primary_read`: the supplier's or issuing body's signed document, read and stored by hash. `official_secondhand` and `third_party_snippet` are limited to `INTERNAL_ANALYTICS`; `hypothetical_test_only` to tests and to demonstrations labelled hypothetical |
| Valid uses | `valid_uses`: use codes from section 5, each with its condition | SUB-4 |
| Uncertainty | The publisher's statement or range, or null | Never invented |

Registry status (`DRAFT`, `IN_REVIEW`, `APPROVED`, `REJECTED`, `SUPERSEDED`, `WITHDRAWN`) will not be part of the hashed record, because a content-addressed record cannot change. It will be derived from signed status events.

### 6.2 Content addressing and the no-overwrite rule

```
content_id = "sha256:" + hex( SHA-256( "QWATT/emission-factor/v1" || 0x00 || canonical_bytes ) )
```

- A factor version record must never be edited or deleted. A publisher's revision, a transcription error or a method change will produce a new version that names the one it supersedes.
- A superseded version will stay readable, so that every run that used it stays reproducible.
- Section 4 shows why: three values circulate for the SEN in 2024, and the IEA issued a corrigendum to its 2026 edition.
- Where sources conflict, no version will be approved until the primary source is read. Conflicting values may be held as `DRAFT` for sensitivity runs under `INTERNAL_ANALYTICS` only.

### 6.3 Review and approval of a new factor version

Proposed procedure:

1. The proposer (`platform_operator`) retrieves the artefact, stores it by hash and drafts the record (`DRAFT`, then `IN_REVIEW`).
2. The reviewer, a second person in the role `technical_verifier` who did not draft the record, transcribes value, unit, period and basis from the artefact independently, without seeing the draft's values. Any difference blocks approval. A founder may take this role only for a record the other founder proposed.
3. Checks: unit and basis read from the source text; GWP set read or marked `not_stated`; licence terms read and hashed; valid uses derived by SUB-4.
4. Both sign, and the status event `APPROVED` (or `REJECTED`) is appended to the evidence log.
5. Review status takes the study's fixed values (doc 11 §6.1): `internally reviewed` when both are founders; `externally reviewed (non-accredited)` when an outside greenhouse-gas practitioner reviews. QWATT must never label a factor version `verified by accredited body` on its own declaration.
6. A newer approved version will set the old one to `SUPERSEDED`, and the registry will list the calculation runs that used it for re-running. A version whose source proves invalid is `WITHDRAWN`.

### 6.4 Licensed data that cannot be redistributed

- Licence terms must be read before registration, and the person who sets `redistribution` and `public_display` recorded.
- A restricted value will stay in private storage. Public exports will show publisher, product, edition, period and type, the flag `value_withheld`, and a salted commitment:

```
commitment = SHA-256( "QWATT/emission-factor-commitment/v1" || 0x00 || salt || canonical_bytes )
```

- The salt will be 256 random bits. An unsalted hash of a short decimal can be found by enumeration, which would disclose the value.
- A result reveals its factor (emissions divided by energy). The restriction must therefore propagate to every calculation run that uses the factor, unless the licence allows derived results.
- A verifier with its own licence will receive the record and salt under confidentiality, or take the value from the publisher and check the commitment.
- Nothing restricted may enter a public evidence package (ADR-020). IEA, WattTime and Electricity Maps API values need written permission before any public use.
- Formulas 3.1 to 3.5 need no licensed product. Formula 3.6 does for Chile.

## 7. Reproducibility (proposed)

### 7.1 Calculation-run record (specification)

| Field | Content |
|---|---|
| `calc_id` | `calc_` plus a ULID |
| `methodology` | Identifier, version and hash of the specification text, for example `QW-CM-LB`, `0.1.0` |
| `arithmetic_profile`, `use_matrix` | `QW-ARITH-1`; matrix version and hash |
| `engine` | Name, semantic version, source commit, build hash |
| `subject` | Consumer or site, market boundary, period bounds in UTC |
| `status` | `COMPLETED` or `FAILED`. A failed run records the reason and has no outputs; no result may be shown from it |
| `inputs`, `inputs_root` | One entry per input with kind and content hash (lots, consumption record sets, allocation records and ledger events, factor versions, CTR snapshots, external confirmations, policy); hash over the sorted list |
| `parameters` | Every option that changes the result, including the consumption basis (3.0), any provisional factor period (3.1) and any substitution record |
| `outputs` | Exact values: energy in Wh, emissions in µg and g, ratios as integer pairs |
| `labels` | The method's mandatory labels, the lowest evidence tier of the inputs, the review status |
| `output_hash` | Hash of the canonical outputs and labels under the tag `QWATT/calculation-run/v1` |
| `supersedes`, `public_display` | Earlier run for the same subject, with the reason; publication flag inherited from the inputs |

Run time and operator will be recorded beside the record and will not be part of `output_hash`.

### 7.2 Deterministic arithmetic

- Profile `QW-ARITH-1` (3.0) will be the only arithmetic. The existing floating-point paths (1.2) must not be used.
- Inputs will be fetched by content hash. A run must make no network call and read no clock, locale or random source.
- Iteration must follow sorted keys, never arrival order. Time-zone conversion must use the recorded tzdata version.
- Outputs will be canonical JSON (ADR-013). An emission total in µg can exceed 2^53 − 1, so such integers will be carried as decimal digit strings; doc 09 owns the canonical profile and must confirm this.
- Each methodology version will ship conformance vectors, including this document's worked examples. Two independent implementations must give identical output hashes, as the contract and its reference model already do (`soroban:contracts/qwatt-issuance/src/lib.rs:15`).

### 7.3 How a third party re-runs a calculation

Proposed procedure, for use once the engine and the offline verifier exist:

1. Verify the evidence package: manifest, signatures, inclusion proofs (doc 09 §9.5).
2. Read the calculation-run record, take each input from the package by content hash and recompute the hashes.
3. For each factor version, check the record hash, the source document hash against the artefact (included where the licence allows, otherwise obtained from the publisher) and the signed status events at run time.
4. Check the use matrix: the factor type is permitted for the use and any condition is recorded.
5. Run the offline verifier's implementation of the named methodology version, or one written from this specification, and compare `output_hash`.
6. Report `REPRODUCED`, `MISMATCH` with the first differing output, or `NOT REPRODUCIBLE` with the list of withheld inputs.

Consumption record sets are personal or commercially sensitive data (ADR-020). A public package will carry their content hashes and the run's outputs, never the interval values or an hourly profile. A third party will reproduce a consumer's result only with the record sets, received with the consumer's recorded consent; without them the report is `NOT REPRODUCIBLE`.

Reproduction will show that the output follows from the inputs and the method. It will not show that a meter was right, that the factor suits the claim, or that a reporting framework accepts the result. In `ENV-A` and `ENV-B` the brief's pilot item "reproducible carbon calculations" will be demonstrated with hypothetical factors on T0 data; those results support no statement about a real consumer (doc 13).

## 8. Layer 10: matching engine (proposed)

### 8.1 Purpose

The matching engine will allocate approved generation to consumption and record each allocation once. It will output matched quantity, unmatched consumption and surplus generation per hour, month and year. The ledger will be an accounting view inside QWATT, not a registry of certificates.

### 8.2 Inputs

| Input | Object and owner | Rule in the engine |
|---|---|---|
| Generation (the brief's "verified generation") | Energy lots in state `APPROVED`, with their hourly profile (doc 06) | The hour quantity is a difference of AGC positions (rules below). `DISPUTED`, `SUPERSEDED`, `REJECTED` and `WITHDRAWN` lots are excluded. Only positions with the disposition the basis requires are allocatable (AL-7) |
| Consumption | Consumption record set: the reconciled intervals of one `LOAD` or `POC_IMPORT` measurement point for a period, content-addressed (minimum content below) | The hour quantity comes from a cumulative consumption counter floored to Wh, as for the AGC. The set carries its own measurement evidence tier (T0 to T4), its consumption basis (3.0) and a quantity basis: `interval_measured`, `period_total_profiled` or `declared` |
| Time intervals | UTC hours; months and years as UTC bounds | Half-open; no local time in alignment. V1 requires a reporting zone with a whole-hour offset, so that hours nest in months and months in years |
| Geographic eligibility | Market boundary code of each measurement point (8.3) | Source and consumer must share the policy's code |
| Attribute ownership | `attribute_eligibility` and the `attribute_owner` (doc 08) | Only `ELIGIBLE` lots are allocatable; `UNDETERMINED` counts as ineligible. An allocation needs the attribute owner's signed instruction |
| Certificate availability | CTR and `certificate_eligibility` (doc 08) | Positions claimed by a CTR that is `ISSUED`, `ACTIVE`, `TRANSFERRED`, `RESERVED` or `RETIRED` and carries no hold are allocatable on the `CERT_BACKED` basis, and only to that CTR's intended or confirmed beneficiary. Positions of a CTR in any other state, or under a hold, are allocatable to nobody; before `ISSUED` they are shown as "bound to a pending certificate request" |
| Retirement records | External confirmation that a certificate was redeemed, retired or cancelled (docs 08 and 12): CTR state `RETIRED` | `backing_status` is `CONFIRMED` once the CTR is `RETIRED` and its `beneficiary_org` is the record's consumer. Until then a certificate-backed allocation is `PROVISIONAL` and counts in `M_prov`, not `M_cert` |

**Hour quantities (specification).**

```
P_0 = S
P_k = max( S, S + floor( (r0 + e_1 + … + e_k) / 1000 ) )        AGC position after interval k of lot L, in Wh
slice(L,h) = [ P_(j−1), P_m )        j and m: the first and last interval of L that lie inside hour h
G_h(s) = Σ over the lots L of s  ( P_m − P_(j−1) )
C_h(c) = floor( (q0 + K_m) / 1000 ) − floor( (q0 + K_(j−1)) / 1000 )        j and m taken in the consumption record set
```

`S` is the lot's start on the AGC. `r0` is the residual below 1 Wh that the lot records, in mWh (doc 06 §5.6); it can be negative after a correction, hence the lower bound `S`. `e_i` are the lot's interval energies in mWh, in time order. `K_k` is the cumulative mWh of a consumption record set after its interval `k`, and `q0` the residual below 1 Wh carried from the consumer's previous set.

- **HQ-1.** Hour quantities are built from the UTC bounds of intervals, never from batches: a batch closes on a count of intervals, not on the clock hour (1.2).
- **HQ-2.** Interval bounds lie on the slot grid of doc 06 §5.4, so a 5-minute or 15-minute interval lies inside one hour. A coarse interval that crosses an hour boundary (doc 06 §5.4, N-3) has no hourly resolution; doc 06a §6.3 (`DQ-028`) sets the flag `CROSSES_HOUR` on it, and the engine reads that flag. Its positions belong to no hour slice and are allocatable only in a month or year that contains the whole interval. On the consumption side the hours it touches receive no `HOUR` allocation, and its energy stays in the period's consumption, shown as "without hourly resolution".
- **HQ-3.** An hour may hold slices of several lots of one measurement point, for example a late lot or a correcting lot. Each slice is allocated on its own range. Slices for a month or a year are defined in the same way, with that unit in place of the hour.
- **HQ-4.** The hour slices of a lot and the positions of its intervals that cross an hour boundary partition the lot's range. Their quantities sum exactly to its length.

**Consumption record set (minimum content).** Doc 06 takes `LOAD` and `POC_IMPORT` intervals as far as `RECONCILED` and defines no approved object for consumption. This document specifies what the engines need; name, life cycle and owner are to be settled in doc 15 (10.4).

| Group | Content |
|---|---|
| Identity | Content identifier under the tag `QWATT/consumption-record-set/v1`; `supersedes` |
| Subject | Measurement point, or for a derived `GROSS_LOAD` set the points it is derived from; consumer organisation (`org_…`); consumption basis (3.0); period in UTC |
| Quantities | The `RECONCILED` interval versions covered; `q0`; the sum in mWh; the hour quantities in Wh |
| Quality | Quantity basis; measurement evidence tier; shares of estimated (DQ-022) and coarse energy |
| Consent | Who supplied the data (the consumer as `energy_buyer`, or a `data_provider` acting for it) and the consumer's recorded consent to this use (ADR-020) |
| Approval | Signatures of the proposer and of a `technical_verifier` who is not the proposer |

- **CS-1, completeness.** A set must cover its period without gap or overlap: every slot is measured, part of a coarse interval, or estimated and flagged (DQ-022). A set with an uncovered slot is not usable. Without this rule, leaving out intervals of high consumption would raise the matched share.
- **CS-2, labelling.** A result from profiled or declared consumption must be labelled "estimated consumption profile" and never presented as measured hourly matching.
- **CS-3, supersession.** A corrected set is a new set that names the one it supersedes. Allocation records computed from the earlier set are treated as in 8.11.

### 8.3 Geographic eligibility and market boundary

- V1 codes: `CL-SEN`, and one code per Sistema Mediano, the list to be taken from the Ministry's publication (TO VERIFY).
- Reasons: RENOVA is reported to cover the SEN only (snippet-level, TO VERIFY) [R2:S44]; the official factors are reported per system [R6:S2]; RE100 is reported to treat a country as a market in general [R4:S65]; deliverability regions are proposals [R4:S04]. The electrical system is the strictest of these and will be the default.
- A policy may use the country only where the reporting framework it names defines the market that way; the choice is recorded in the run.
- **On-site generation.** Behind one point of connection, the quantity allocatable to the on-site consumer in an hour will be `max(0, G_h − EXP_h)`, with `EXP_h` the export measured at `POC_EXPORT` in that hour. This needs a generation basis point on the AC side (`GEN_AC`); with a `GEN_DC` basis the difference would count conversion losses as consumption, and no on-site figure is computed. The quantity is allocated against the consumer's `GROSS_LOAD` quantity (3.0). Exported energy will not be allocatable to that consumer; its eligibility for any other use is assessed in doc 08 and fails closed.
- On-site generation will never be allocated against the same site's `GRID_IMPORT` quantity: the part consumed on site was not imported, and the exported part is not allocatable to that consumer.
- Where export is not measured, the cap will be `min(G_h, C_h)` on `GROSS_LOAD`, and the result will be labelled "export not measured: upper bound". A site with storage is matched on `GRID_IMPORT` only (CB-3), so in V1 its own generation is not matched to its own consumption.

### 8.4 The allocation ledger (specification)

One record will allocate one sub-range `[start_wh, end_wh)` of a generator's AGC to one consumer for one matching unit, in integer Wh.

| Field | Content |
|---|---|
| `alloc_id`, `run_id`, `policy_hash` | `alloc_` plus a ULID; the matching run (`calc_…`); the policy applied |
| `granularity`, `unit_start`, `unit_end` | `HOUR`, `MONTH` or `YEAR`; the matching unit in UTC, half-open |
| `gen_mp_id`, `lot_id`, `gen_range` | Generation measurement point, lot, and the allocated AGC sub-range |
| `cons_mp_id`, `consumer_org_id`, `cons_set`, `quantity_wh` | Consumer measurement point and organisation; content identifier of the consumption record set; `end_wh − start_wh` |
| `basis`, `ctr_id`, `assignment_ref` | `CERT_BACKED`: the positions are claimed by the named CTR. `ATTRIBUTE_ASSIGNED`: no external certificate; `assignment_ref` is the hash of the attribute owner's signed instruction |
| `market_boundary`, `gen_tier`, `cons_tier`, `cons_basis` | Copied from the inputs at allocation time |
| `content_id` | Hash of the canonical record under the tag `QWATT/allocation/v1` |

**State and backing are derived.** A content-addressed record cannot carry a field that changes. The state of a record will be computed at read time from signed events and from the current state of the objects the record names:

| State | Condition |
|---|---|
| `REVERSED` | A signed reversal event names the record and its ground: a correction, a suspended record that a run releases (8.11), or the attribute owner's signed withdrawal of the instruction. Only a matching run writes it. Final |
| `SUSPENDED` | Not reversed, and at least one of these holds: the lot is not `APPROVED`; its `attribute_eligibility` is not `ELIGIBLE`; the record is `CERT_BACKED` and its CTR carries a hold, is closed, is `SUSPENDED`, `DISPUTED`, `CANCELLED` or `CORRECTED`, or names an intended or confirmed beneficiary other than the record's consumer; the consumption record set it names has been superseded |
| `ACTIVE` | Otherwise |

`backing_status` is `CONFIRMED` for a `CERT_BACKED` record whose CTR is `RETIRED` with `beneficiary_org` equal to the record's consumer, `PROVISIONAL` for any other `CERT_BACKED` record, and absent for `ATTRIBUTE_ASSIGNED`. Because suspension is computed, no interval exists in which the allocations of a disputed lot still count, and a rejected dispute restores them without a write. A suspended record keeps its range (AL-1) and its share of the consumer's consumption (AL-3); it is left out of every matched total and shown apart.

Constraint sketch, as specification only; doc 05a §4.7 owns the schema.

```sql
-- Specification sketch, not production code. Needs the btree_gist extension.
CREATE TABLE allocation (
  alloc_id     text PRIMARY KEY,
  gen_mp_id    text NOT NULL,
  gen_range    int8range NOT NULL            -- [start_wh, end_wh) on the AGC
               CHECK (NOT isempty(gen_range) AND NOT lower_inf(gen_range) AND NOT upper_inf(gen_range)),
  cons_mp_id   text NOT NULL,
  quantity_wh  bigint NOT NULL CHECK (quantity_wh > 0 AND quantity_wh = upper(gen_range) - lower(gen_range)),
  reversed     boolean NOT NULL DEFAULT false,   -- set once, by the reversal event
  -- remaining columns of the table above omitted
  EXCLUDE USING gist (gen_mp_id WITH =, gen_range WITH &&) WHERE (NOT reversed)
);

-- Working table for AL-3. Derived: the verifier rebuilds it from the records.
CREATE TABLE consumption_unit_balance (
  cons_mp_id     text NOT NULL,
  granularity    text NOT NULL CHECK (granularity IN ('HOUR','MONTH','YEAR')),
  unit_start     timestamptz NOT NULL,
  consumption_wh bigint NOT NULL CHECK (consumption_wh >= 0),
  allocated_wh   bigint NOT NULL DEFAULT 0 CHECK (allocated_wh >= 0 AND allocated_wh <= consumption_wh),
  PRIMARY KEY (cons_mp_id, granularity, unit_start)
);
```

- **Reversal flag.** `reversed` is a column of the table, outside the hashed record. It is set once, in the transaction that appends the signed reversal event, and the verifier rebuilds it from the events.
- **Range check.** Without it the quantity check passes on an empty or unbounded range, because `upper` and `lower` then return null and a check that evaluates to null is accepted. Such a record would carry a quantity and occupy no position.
- **Balance rows.** Inserting a record adds its quantity to the row of every unit that contains it: an `HOUR` record to its hour, month and year; a `MONTH` record to its month and year; a `YEAR` record to its year. A reversal subtracts it. The row lock orders concurrent writers and the check refuses an excess.
- **Position claims.** AL-5 and AL-7 need one relation, owned by doc 05a, that holds every claim on AGC positions: the range of each live CTR, the range of each non-reversed `ATTRIBUTE_ASSIGNED` record, and the `carried`, `reserved` and `void` ranges of doc 06 §5.8, under one exclusion constraint on measurement point and range. A check across two tables written by two transactions would leave a race between a matching run and the creation of an issuance candidate.

### 8.5 Invariants: one generation quantity, one consumer

| ID | Invariant | Enforced by |
|---|---|---|
| AL-1 | For one generation measurement point, no two non-reversed allocation records overlap on the AGC, suspended records included. The slices of a generation hour are sub-ranges of the AGC, so no watt-hour of an hour can be allocated twice or to two consumers | The exclusion constraint of 8.4; re-checked offline by the verifier |
| AL-2 | Every allocation range is non-empty and bounded and lies inside one slice of one approved lot for the record's matching unit (HQ-3) | The range check of 8.4; a check in the same transaction; the verifier |
| AL-3 | For each consumer measurement point, non-reversed records never exceed consumption: the `HOUR` records of an hour against that hour; the `HOUR` and `MONTH` records of a month against that month; all records of a year against that year | The balance rows of 8.4, written in the same transaction; the verifier |
| AL-4 | Source and consumer share the policy's market boundary | The engine; the verifier |
| AL-5 | A position claimed by a live CTR is allocated only on the `CERT_BACKED` basis and only to that CTR's intended or confirmed beneficiary. A position under a non-reversed `ATTRIBUTE_ASSIGNED` record cannot enter an issuance candidate (doc 08, CL-1 and IC-15) | The position-claim relation of 8.4, shared with doc 08 |
| AL-6 | Records are never deleted or edited. The only change is a reversal, once, by a signed event. Suspension is computed, not written (8.4) | Database permissions and a trigger; the evidence log (doc 09 §5.6) |
| AL-7 | Only positions whose disposition allows it are allocated (doc 06 §5.6): `free` for `ATTRIBUTE_ASSIGNED`; claimed by the named CTR, or `carried` for it, for `CERT_BACKED`. A position that is `reserved`, `void` or `carried` for another claim is never allocated | The position-claim relation; the verifier |

Only the matching engine's database role will be allowed to insert, and each run must write inside one serializable transaction. A serialization failure or a constraint violation rolls the whole run back. The failure is then recorded, in a separate transaction, as a run with status `FAILED` (7.1), and the run is repeated from freshly loaded inputs.

The offline verifier will re-check AL-1 to AL-7 from the package. It will also check, per generation measurement point, that the positions claimed by live CTRs and by non-reversed `ATTRIBUTE_ASSIGNED` records together do not exceed the positions that approved lots hold (`backed_wh`, doc 06 §5.6), apart from a recorded deficit.

The rule generalises the one the testnet contract applies to contiguous ranges (`soroban:contracts/qwatt-issuance/src/lib.rs:404`); the ledger will not depend on the contract. These controls will prevent double allocation within QWATT only. They say nothing about RENOVA, I-REC(E) or any other registry.

### 8.6 Matching modes

- **Hourly.** `HOUR` records will set a generation hour slice against the same hour's consumption.
- **Monthly and annual.** `MONTH` and `YEAR` records will allocate positions not yet used, including those without hourly resolution (HQ-2), to consumption of the period not yet covered. Volumetric totals will sum all granularities; the hourly total will sum `HOUR` records only.
- **Order of passes.** Inside a period all `HOUR` units come first, then `MONTH`, then `YEAR`. A month is closed for `HOUR` matching by a signed event before its first `MONTH` record, and a year likewise before its first `YEAR` record. A lot that arrives after closing is surplus, allocatable at the coarser granularity only, unless a correcting run reopens the period by first reversing its `MONTH` and `YEAR` records. Without the closing event the hourly share would depend on whether a late lot arrived before or after the monthly pass.
- **Ledger state as input.** A run reads the non-reversed records and the position claims of the measurement points and units it touches, and names that state by hash among its inputs (7.1). The same inputs and ledger state give the same records.
- **Unmatched consumption** will be the consumption of a unit minus its `ACTIVE` allocations (3.4); suspended quantity is shown apart. **Surplus generation** will be every allocatable position of the period under no non-reversed record; it stays allocatable.
- **Partial allocation** may take any sub-range of an hour slice or lot. **Multiple sources and consumers** will give one record per source, consumer, unit and contiguous sub-range, in the order of 8.7.

### 8.7 Deterministic allocation order and rounding

The engine must take the granularities in the order of 8.6, process the matching units of each in ascending UTC order and apply these steps to each unit:

1. **Supply.** `S(s)` is the number of `free` positions in the unit's slices of each source, from lots that pass the checks of 8.2. Sources are ordered by the policy's `source_order`, then by measurement point identifier in byte order.
2. **Demand.** `D(c)` is the consumption of each consumer in the unit that no non-reversed record covers, ordered by `consumer_order`, then by identifier.
3. **Certificate pass.** Positions of the unit claimed by, or `carried` for, a CTR in an allocatable state (8.2) go to that CTR's intended or confirmed beneficiary: `min(bound positions, remaining demand)`, CTRs in identifier order. These positions never enter the pool.
4. **Entitlement pass.** For each contractual entitlement, in source then consumer order, allocate `min(entitled, remaining supply, remaining demand)`. A share entitlement is `floor(share_ppm × S(s) / 1,000,000)`.
5. **Pool pass.** With remaining totals `T_S` and `T_D`, let `M = min(T_S, T_D)`. A consumer's total is `D(c)` if `T_S ≥ T_D`, otherwise its largest-remainder share of `M` in proportion to `D(c)`. A source's total is `S(s)` if `T_S ≤ T_D`, otherwise its largest-remainder share of `M` in proportion to `S(s)`.
6. **Cell fill.** Visit sources in order and, for each, consumers in order, allocating `min(remaining source total, remaining consumer total)`. A source's allocatable positions are consumed from the low end, one record per contiguous sub-range; what remains at the high end is surplus.
7. **Residue.** Remaining demand is unmatched consumption.

**Largest-remainder rounding.** For integer weights `w_i` with sum `W` and a total `T < W`: `q_i = floor(T × w_i / W)`, `r_i = (T × w_i) mod W`, `L = T − Σ q_i`. One watt-hour is added to each of the `L` parties with the largest `r_i`; ties go to the party that comes first in the fixed order. The split sums to `T` exactly, each party is within 1 Wh of its exact share, and no party exceeds its weight.

### 8.8 Worked example: two generators, two consumers, four hours

All values are hypothetical, in Wh. Pool pass only; source order G1, G2; consumer order C1, C2. Every position is `free`, both consumption record sets are complete and no interval crosses an hour boundary. When hour H1 starts, the AGC of G1 stands at 1,250,000 and that of G2 at 480,000. In H4 the lot of G2 has `attribute_eligibility = UNDETERMINED` and is not allocatable.

| Hour | G1 | G2 | C1 | C2 | Allocatable supply | Demand | Matched |
|---|---|---|---|---|---|---|---|
| H1 | 0 | 0 | 4,000 | 2,000 | 0 | 6,000 | 0 |
| H2 | 3,000 | 2,000 | 4,000 | 3,000 | 5,000 | 7,000 | 5,000 |
| H3 | 6,000 | 3,001 | 4,000 | 2,000 | 9,001 | 6,000 | 6,000 |
| H4 | 5,001 | 1,000 (excluded) | 3,000 | 3,000 | 5,001 | 6,000 | 5,001 |

- **H2, scarce supply.** Consumers share 5,000 in proportion 4,000 to 3,000. Quotas: C1 `floor(20,000,000 / 7,000)` = 2,857, remainder 1,000; C2 `floor(15,000,000 / 7,000)` = 2,142, remainder 6,000. The one watt-hour left goes to C2. Totals: C1 2,857, C2 2,143.
- **H3, surplus.** Sources share 6,000 in proportion 6,000 to 3,001. Quotas: G1 `floor(36,000,000 / 9,001)` = 3,999, remainder 5,001; G2 `floor(18,006,000 / 9,001)` = 2,000, remainder 4,000. The spare watt-hour goes to G1. Totals: G1 4,000, G2 2,000.
- **H4, tie.** Consumers share 5,001 equally: quotas 2,500 each, remainders 3,000 each. The tie goes to C1, first in the fixed order. Totals: C1 2,501, C2 2,500.

| Hour | Source | Assigned to | AGC range | Wh |
|---|---|---|---|---|
| H2 | G1 | C1 | [1,250,000, 1,252,857) | 2,857 |
| H2 | G1 | C2 | [1,252,857, 1,253,000) | 143 |
| H2 | G2 | C2 | [480,000, 482,000) | 2,000 |
| H3 | G1 | C1 | [1,253,000, 1,257,000) | 4,000 |
| H3 | G1 | surplus, no record | [1,257,000, 1,259,000) | 2,000 |
| H3 | G2 | C2 | [482,000, 484,000) | 2,000 |
| H3 | G2 | surplus, no record | [484,000, 485,001) | 1,001 |
| H4 | G1 | C1 | [1,259,000, 1,261,501) | 2,501 |
| H4 | G1 | C2 | [1,261,501, 1,264,001) | 2,500 |
| H4 | G2 | not allocatable, no record | [485,001, 486,001) | 1,000 |

| Result | C1 | C2 | Total |
|---|---|---|---|
| Consumption | 15,000 | 10,000 | 25,000 |
| Matched | 9,358 | 6,643 | 16,001 |
| Unmatched | 5,642 | 3,357 | 8,999 |
| Hourly matched share | 62.39% | 66.43% | 64.00% |

Conservation: generation 20,002 = matched 16,001 + surplus 3,001 + not allocatable 1,000. No two ranges of one generator overlap. A volumetric view of the same four hours would match 19,002 of 25,000 Wh, or 76.01%, against 64.00% hourly.

### 8.9 Matching run

```mermaid
flowchart TD
  A["Start run: policy, period, market boundary"] --> B["Load inputs and ledger state by content hash"]
  B --> Q{"Consumption record set approved and complete?"}
  Q -- No --> X["Exclude quantity and record the reason"]
  Q -- Yes --> C{"Lot APPROVED and not DISPUTED?"}
  C -- No --> X
  C -- Yes --> D{"attribute_eligibility is ELIGIBLE?"}
  D -- No --> X
  D -- Yes --> E{"Same market boundary as the consumer?"}
  E -- No --> X
  E -- Yes --> P{"Positions free, or bound to a CTR of this consumer?"}
  P -- No --> X
  P -- Yes --> F["Build supply and demand per matching unit"]
  X --> F
  F --> G["Certificate and entitlement passes in fixed order"]
  G --> H["Pool pass: largest remainder, then cell fill"]
  H --> I["Insert allocation records in one transaction"]
  I --> J{"Invariants AL-1 to AL-7 hold?"}
  J -- No --> K["Roll back and record the failed run"]
  J -- Yes --> L["Compute matched, unmatched and surplus"]
  L --> M["Record the calculation run with its output hash"]
  M --> N["Append run and ledger events to the evidence log"]
```

### 8.10 Tests of the uniqueness constraint (proposed)

| ID | Test | Expected result |
|---|---|---|
| MT-01 | Insert a record whose range overlaps a non-reversed record of the same generator | Rejected by the exclusion constraint |
| MT-02 | Two concurrent runs target the same generation hour | Exactly one commits |
| MT-03 | Range outside any approved lot, or across two hour slices at `HOUR` granularity | Rejected (AL-2) |
| MT-04 | Allocations above the consumption of a unit, including two concurrent runs for one consumer; source and consumer in different boundaries | Rejected (AL-3, AL-4) |
| MT-05 | Seeded random supply and demand sets | Conservation holds; no overlap; every party within 1 Wh of its exact share |
| MT-06 | Same inputs through two independent implementations, and in shuffled arrival order | Byte-identical ledger export and output hash |
| MT-07 | Lot superseded or disputed after allocation; eligibility `UNDETERMINED` or `INELIGIBLE` | Records read as `SUSPENDED` with no write and leave the matched totals. After supersession a correcting run reverses and replaces them with totals conserved (8.11); after a loss of eligibility a run reverses them and allocates nothing on that lot |
| MT-08 | Range of a reversed record allocated again; range of an active or suspended record allocated again | First accepted, second rejected |
| MT-09 | Clock-change days and year ends | UTC hours counted without gaps or repeats; local-day reports show 23 or 25 hours |
| MT-10 | The example of 8.8 as a conformance vector | Ledger and totals as printed |
| MT-11 | Record with an empty range, or with an unbounded range | Rejected by the range check |
| MT-12 | Allocation of a `carried`, `reserved` or `void` position, or of a position of a CTR before `ISSUED`; an issuance candidate created over an `ATTRIBUTE_ASSIGNED` range while a run commits | Rejected (AL-5, AL-7); of two concurrent writers exactly one commits |
| MT-13 | Dispute opened on a lot, then rejected | Records leave the matched totals while the lot is `DISPUTED` and return when it is `APPROVED` again; the ledger is not written |
| MT-14 | Consumption record set with an uncovered slot; a set superseded by one with lower hour quantities | The first is refused (CS-1). For the second, records are suspended, then reversed and re-allocated within the new quantities |
| MT-15 | `HOUR` record in a closed month; `MONTH` record before the month is closed | Both rejected (8.6) |
| MT-16 | On-site generation allocated against the same site's `GRID_IMPORT` set | Rejected (8.3) |

### 8.11 Corrections

Doc 06 §5.8 gives a correcting lot a fresh range at the head of the AGC and closes the range of the lot it supersedes. The ledger will follow these rules:

1. **Suspension without a write.** From the moment a lot is `DISPUTED` or `SUPERSEDED`, or its `attribute_eligibility` is no longer `ELIGIBLE`, its allocation records read as `SUSPENDED` (8.4). No new record may reference the lot (doc 06 §5.12). A rejected dispute or a restored assessment returns the records to `ACTIVE`. A run may reverse suspended records to free the consumer's consumption for other sources. A lot that an allocation record has referenced cannot be withdrawn (doc 06 §5.3, L-8).
2. **Positions held for the correcting run.** An `ATTRIBUTE_ASSIGNED` record is a claim on its positions in the sense of doc 06 §5.6. On supersession those positions stay claimed in the closed range, and the positions at the same offsets in the correcting lot are `carried` (doc 06 §5.8, item 5). They are not `free`, so no other consumer and no issuance candidate can take them before the correcting run. Doc 06 §5.6 counts allocation records among the claiming records, which this rule needs.
3. **Correcting run.** In one serializable transaction the run (a) reverses every record on the superseded range; (b) releases the claims of the reversed `ATTRIBUTE_ASSIGNED` records, so that their closed positions become `void` and the same number of `carried` positions of the correcting lot become `free`, the release that doc 06 §5.8, item 8 defines; (c) builds the hour slices of the correcting lot and repeats the affected matching units under the original policy and order; (d) records a new run that supersedes the earlier one and cites the correction (`corr_…`, DQ-023).
4. **Certificate-backed records.** Their CTR carries the hold `LOT_SUPERSEDED` (doc 08), which blocks new allocations. They are reversed in step 3 and allocated again, on the positions `carried` for that CTR, only once the hold is lifted. Until then the quantity is unmatched. A record whose CTR was closed and replaced (doc 08, closure reasons `SPLIT` and `SUPERSEDED_BY_CORRECTION`) is suspended in the same way; a run reverses it and allocates its positions again under the replacing CTR.
5. **Quantities after a correction.** If a corrected hour holds less energy than was allocated, the matched quantity falls and unmatched consumption rises. Nothing is made up from another hour. Extra energy is surplus until a run allocates it.
6. **Hour identity.** Doc 06 §5.8 (item 5) places each `carried` position at the same offset in the correcting lot as its claim held in the closed range, so the carry keeps the order of the claims and, as far as the energy of earlier intervals is unchanged, their hour. Where a correction changes the energy of an earlier interval, the offsets shift against the hours, and an `HOUR` record can then lose its hour to a carried claim although that hour's energy did not change. The correcting run must report each such case.
7. **Records used in statements.** A record that an evidence statement has marked as claimed may be reversed only through a correction, and the statement is superseded with a reference to it.
8. **Corrected consumption.** A superseding consumption record set suspends the records computed from the earlier set (8.4). A new run reverses them, rebuilds the balance rows from the new set and allocates again.

## 9. Internal hourly matching and externally recognised granular certification

### 9.1 What research found

- The Scope 2 Guidance of 2015 is the operative text and has no hourly requirement. Hourly matching, deliverability and incrementality are proposals in a revision. No adoption was found as of 2026-12-30; the outcome of a vote planned for about 15 Dec 2026 was not found; a consolidated consultation is planned for the second quarter of 2027, with publication of the joint standard reported for the fourth quarter of 2028 (snippet-level, TO VERIFY) [R4:S01] [R4:S10] [R4:S14] [R4:S18] [R4:S19].
- EnergyTag's Granular Certificate Scheme Standard Version 2 defines certificates for intervals of at most one hour. The label requires accreditation as a GC issuer through an approved assessor; three accredited issuers are listed (snippet-level, TO VERIFY) [R4:S48] [R4:S50] [R4:S51]. A granular certificate replaces the underlying certificate, extends it under its issuer's oversight, or derives from one already cancelled for the same beneficiary; in the third case it is reported not to be transferable (snippet-level, TO VERIFY) [R4:S53] [R4:S58].
- Some registries outside Chile have hourly features of their own. M-RETS documentation, fetched, describes hourly claims at retirement for intact batches [R3:S52] [R3:S53]; PJM-GATS, NEPOOL-GIS and the European rules are reported at snippet level [R3:S56] [R3:S58] [R3:S31].
- For Chile, RENOVA is reported to keep annual balances with no hourly matching certificate, and the I-REC(E) issue form is reported to use date-level production periods (snippet-level, TO VERIFY) [R2:S2] [R3:S19]. No recognised hourly certificate for Chilean generation was found.
- SBTi's Corporate Net-Zero Standard Version 2.0 is reported to ask some companies to report an hourly-matched share without making it a condition of target compliance (snippet-level, TO VERIFY) [R4:S72].
- An open-source registry data model, fetched, uses a period with inclusive start and exclusive end and a whole-number quantity in Wh [R4:S60]. The conventions proposed for QWATT lots and allocations are the same. Format compatibility is not recognition.

### 9.2 The difference

The middle column describes the proposed view of section 8, which does not exist today.

| Aspect | QWATT internal hourly matching | Externally recognised granular certification |
|---|---|---|
| Nature | A calculation over QWATT evidence and QWATT's ledger | A certificate in a registry, under a scheme's rules |
| Who creates it | QWATT's matching engine | An accredited GC issuer, or a registry with its own hourly feature |
| Relation to the energy attribute certificate | None. No certificate is created, consumed or changed | Replaces it, extends it, or derives from a cancelled one |
| Double counting control | Within QWATT only (8.5) | Within the scheme, under the issuer's responsibility |
| Transferable | No. It is not an instrument | According to the scheme's rules |
| Use in Scope 2 today | None of its own. Any claim rests on the external instrument | The claim still rests on the underlying certificate under the 2015 Guidance |

QWATT evidence could serve as measurement input to an accredited issuer or a production registrar. The fields such a party would need (technology and fuel code, commissioning date, grid area, asset identifier, reference to the underlying certificate) are absent from today's interval record (1.2) and are specified in docs 06 and 08. No such engagement has started.

### 9.3 Wording

| QWATT may say | QWATT may not say |
|---|---|
| "Hourly matched share, QWATT internal accounting view, method `QW-CM-HM v0.1.0`" | "Granular certificate", "hourly certificate" or "time-stamped certificate" for any QWATT record |
| "X% of the consumer's metered consumption in the period coincides, hour by hour, with generation recorded in QWATT evidence and allocated to that consumer in QWATT's ledger" | "24/7 carbon-free", "100% renewable" or "matched every hour" as a claim about the consumer |
| "No certificate from a recognised scheme is represented by this figure" | "EnergyTag-compliant", or any wording that implies accreditation |
| "Generation evidence tier T(n); consumption evidence tier T(n); review status as labelled" | "Verified" or "certified" without naming who verified and under what accreditation |
| "Calculated with" the named factor, publisher and version, and "QWATT estimate, not official" where it applies | "Required by the GHG Protocol", or "Scope 2 result" |
| "Duplicate allocation is prevented within QWATT" | "Prevents double counting" without that scope |

## 10. Claims guardrails, status and open points

### 10.1 Guardrails for outputs

Proposed rules for every output of both engines:

1. No score, rating, grade or ranking of sites, consumers or electricity.
2. No "carbon neutral", "net zero", "climate neutral" or "carbon-free" label. ISO 14068:2026 sets requirements for neutrality claims that QWATT data cannot meet alone [R4:S42].
3. No "zero-emission electricity". A zero rate may enter only through a confirmed external instrument in 3.2, and the output must say which.
4. Avoided emissions must never be shown as reductions, credits or offsets, never netted against an emissions figure, and never shown without the labels of 3.6.
5. Operational and lifecycle figures must never appear in one number, one chart axis or one comparison without their basis labels.
6. Every output must name its methodology version, factor versions, lowest evidence tier, review status and percentage of estimated data.
7. A result on T0 data, or with hypothetical factors, must say so in its first line and supports no statement about a real site or consumer.
8. No QWATT-computed factor may be called official. No reported Chilean value may be shown as verified before it is read at its source.
9. The site test that fails a scanned file containing a listed carbon term (`QWATT:ops/site.test.js:373`) stays in force. Its list does not contain the terms of guardrails 2 and 3; adding them is proposed. Carbon outputs contain listed terms such as CO2e, so they will belong in a separate, labelled module, and showing them on a scanned page needs a recorded exception in the test. Changing that policy is a founders' decision recorded in doc 17.
10. QWATT actions must be described as "record", "allocate" and "mark as claimed". "Retired" describes an external certificate only.

### 10.2 Status

| Capability | Status | Depends on |
|---|---|---|
| Definitions, allowed-use matrix, claims guardrails | `Proposed` | Founder review; review by a greenhouse-gas practitioner, not started |
| Emission factor registry | `Proposed` | Phase 4 |
| Registration of the official Chilean factors | `To verify` | Reading Res. Ex. 61/2026 and the published values |
| QWATT-estimated hourly factor | `Requires external integration` | SIP API key and terms; per-plant factor data |
| Licensed third-party factors | `Requires external integration` | Licence agreements; none requested |
| Calculation runs for 3.1, 3.3 to 3.5, 3.7 and 3.8 | `Proposed` | Consumption data; Phase 4 |
| Market-based calculation, 3.2 | `Requires external integration` | External confirmations from a registry or issuer (docs 08 and 12) |
| Avoided-emission estimate, 3.6 | `Proposed`, disabled by default | A licensed marginal factor; a founders' decision |
| Matching engine and allocation ledger | `Proposed` | Lots with `r0` and position dispositions (doc 06 §5.6); eligibility and CTR holds (doc 08 §B.5); the position-claim relation (doc 05a §4.5); the points of 10.4 |
| Consumption data ingestion | `Requires external integration` | The consumer's or distributor's metering data, with consent; an approved consumption object (10.4) |
| Granular certificates from a recognised scheme | `Requires independent accreditation` and `Requires regulatory or registry authorization` | An accredited GC issuer and the certificate registry. Not planned for QWATT |
| Verified greenhouse-gas statement using QWATT outputs | `Requires independent accreditation` | A verification body engaged by the reporting company. Outside QWATT |
| Carbon credits | `Requires regulatory or registry authorization` | A crediting programme. Out of scope (ADR-001) |

### 10.3 TO VERIFY

Each row is an open question with the party who can answer it. Doc 17 assigns the open-question identifiers.

| No. | TO VERIFY: question | Who can answer |
|---|---|---|
| 1 | Full text of Res. Ex. 61/2026: formulas, confirmation of the gases reported (CO2, CH4, N2O), GWP set, imports, losses, storage, entry into force, publication calendar, treatment of I-REC(E) volumes | Ministerio de Energía; Diario Oficial, CVE 2875848 |
| 2 | Official operational and residual values for 2021 to 2025; whether earlier years were restated; why the Coordinador's values differ | Ministerio de Energía; CNE; Coordinador |
| 3 | Whether an hourly or marginal factor is published or planned for Chile | Coordinador; Ministerio de Energía |
| 4 | SIP API terms, key conditions, rate limits and redistribution rights; availability of plant-level fuel or emission data [R6:S62] | Coordinador; Superintendencia del Medio Ambiente |
| 5 | Licence, reuse terms, update frequency and API of each section 4 source marked TO VERIFY: the Ministry's and Energía Abierta's factor pages, the Coordinador's monthly report, IEA, Ember, Electricity Maps, I-TRACK, IFI, UNECE, NREL; WattTime's Chile coverage, model version and terms | Ministerio de Energía; CNE; each publisher named in section 4 |
| 6 | Which factor HuellaChile instructs after Res. Ex. 61/2026, which instruments it accepts in the market method today, and how a RENOVA per-client result is to be used there (4.5) | Ministerio del Medio Ambiente, HuellaChile; Coordinador |
| 7 | Whether the official residual factor and the I-TRACK residual mix each account for the other system's volumes; whether Chile appears in the I-TRACK dashboard; whether RENOVA's own residual factor continues and whether RENOVA covers the SEN only | Ministerio de Energía; Coordinador; I-TRACK Foundation; the I-REC(E) Issuer for Chile |
| 8 | Verbatim definitions of Scope 1 and Scope 2, the location-based factor hierarchy, the Scope 2 Quality Criteria and the instrument hierarchy; treatment of on-site generation consumed on site, by who owns and operates the generator (the consumer or a third party) and by who holds its certificates; treatment of generation whose certificates were sold (CB-2) | GHG Protocol, Corporate Standard and Scope 2 Guidance texts; a greenhouse-gas accounting practitioner |
| 9 | Outcome of the standards board vote planned for about 15 Dec 2026; the consultation dates; the publication date of the joint standard | GHG Protocol |
| 10 | Market boundary or deliverability region that applies to Chile under RE100, SBTi Version 2.0 and the GHG Protocol draft; what SBTi Version 2.0 asks companies to report on hourly matching; the list of Sistemas Medianos | Climate Group; SBTi; GHG Protocol; Ministerio de Energía |
| 11 | EnergyTag's current accredited issuers, assessment process and cost, and measurement-data requirements; whether certificates derived from an already cancelled certificate are transferable; whether any GC issuer operates in Chile; whether RENOVA or I-REC(E) records production periods finer than a day | EnergyTag; Coordinador; the I-REC(E) Issuer for Chile |
| 12 | Scope 3 category 3 definition, and factor sources for upstream emissions and network losses in Chile (no source in the study's register) | GHG Protocol, Scope 3 Standard; CNE |
| 13 | GWP set of the Ministry's factor and of the HuellaChile tables; AR6 values for SF6 (24,300 or 25,200) and methane (one value or two) | Ministerio de Energía; Ministerio del Medio Ambiente; the published IPCC AR6 table and its errata |
| 14 | Who holds hourly or 15-minute consumption data for a pilot consumer, in what form and under what consent; whether the distributor's meter of a net-billing customer records import and export as separate interval series (CB-1) | The consumer; its distributor; the Coordinador for free customers |
| 15 | Electricity clauses of ISO 14064-1:2018 Annex E and ISO 14067:2018; definitions of avoided emissions, credits and offsets in ISO 14064-2, ISO 14068 and the WBCSD guidance; whether the draft amendment to ISO 14064-1:2018 reported to define avoided emissions was cancelled, as one tracker says [R4:S33]; what the green-tax offset system requires of external auditors [R4:S45]; whether a Chilean verification body would take QWATT hourly evidence as supporting information | ISO texts and project pages; WBCSD; Superintendencia del Medio Ambiente; a verification entity recognised by HuellaChile [R4:S46], engagement not started |
| 16 | Exact wording and effect of the reported rule that an I-REC cannot be issued without the emission reductions or offsets available to the registrant [R2:S62]; what it implies for an estimate under 3.6 on generation that has a certificate | The I-REC(E) Issuer for Chile; I-TRACK Foundation |
| 17 | Whether the Independent Standards Board's reported vote against a marginal impact method stands in the consultation text [R4:S06]; current Ember release value and licence for Chile (4.6) | GHG Protocol; Ember |

### 10.4 Dependencies on other documents

The design of sections 6 to 8 holds only if these points are settled where they belong. The rows marked "Settled" were checked against the Version 1 text of the document named; the others remain open.

| Document | What this document needs from it |
|---|---|
| Doc 05a | The exclusion constraint and the range check of 8.4. The study's baseline states the Layer 10 constraint per generation hour; AL-1 applies it to AGC ranges, which covers hours, months and years. Also the position-claim relation shared by CTRs and `ATTRIBUTE_ASSIGNED` records (AL-5, AL-7), the balance rows of AL-3, the database role and trigger of AL-6, and event names for a reversal and for closing a period. Settled: doc 05a §4.5 (`position_claim`), §4.7 (`allocation` and the balance rows, with AL-1 and AL-2 adopted unchanged), §4.5 (role `qwatt_matching`) and §6.2 (`allocation.reversed`, `matching.period_closed`) |
| Doc 06 | Allocation records counted among the records that claim positions (5.6, 5.8); the release of `carried` positions when a claim on a closed range ends; whether the carry keeps the order of the claims (8.11, rule 6). The lot's `r0`, which 5.6 records at the study date. `LOAD` and `POC_IMPORT` intervals taken to `RECONCILED` with the flags CS-1 needs. Settled: doc 06 §5.6 (claiming records, `r0`, consumption points to `RECONCILED`) and §5.8, items 5 and 8 (the carry keeps the order of the claims; release of `carried` positions) |
| Doc 08 | CL-1 and IC-15 mirror AL-5. The CTR holds, closure and `beneficiary_org` are suspension conditions in 8.4, so a change to them changes this document. No candidate may take positions `carried` for a correcting run. Settled: doc 08 §B.2 (candidate selection never takes `carried`, `reserved` or `void` positions; CL-1) and §A.6 (IC-15) |
| Doc 09 | Integers above 2^53 − 1 carried as digit strings in the canonical profile (7.2). The tags `QWATT/emission-factor/v1`, `QWATT/emission-factor-commitment/v1`, `QWATT/calculation-run/v1`, `QWATT/allocation/v1` and `QWATT/consumption-record-set/v1`. Which log carries ledger events. Public packages without consumption interval values (7.3). A name other than `allocation` for the existing statement type (1.2). Settled: doc 09 §5.1 (digit strings, C-5; statement type `unit_split`), §5.2 (the five tags), §5.6 (ledger events go to the log of the generation site whose positions they claim) and §9.4 (no consumption interval values in a public package) |
| Docs 02 and 18 | `QWATT:docs/VERIFICATION-MODEL.md:206-207` and `QWATT:docs/VERIFICATION-MODEL.md:191` carry wording that section 10 excludes (ADR-024) |
| Doc 13 | A pilot consumer with interval data on a named consumption basis; a generation basis point on the AC side if on-site matching is to be shown (8.3). Doc 13 §5.8 names the site itself as pilot consumer and commits to one monthly location-based calculation on the basis `GRID_IMPORT` from billed import; interval consumption data remain an open point there |
| Doc 15 | Name, life cycle and owner of the consumption record set and its counter (8.2) |
| Doc 17 | Identifiers for the questions of 10.3; the founders' decisions named in 3.6 and in guardrail 9 |
| Doc 19 | Register entries for the texts of the GHG Protocol Corporate Standard and Scope 3 Standard, and for the IPCC data archive used in 4.8 |
