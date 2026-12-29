# Instaward #2 · Deliverable 1 evidence · rules, testnet setup, relay

**As of 20 Dec 2026, Deliverable 1 is not complete (what changed later is in the updates below). Of the ten promised items below, four are done and shown on chain, one is done with its evidence not public (the asset rules v1, with the recorded sign-off of both founders), two are partly done and three are not done. The testnet setup of the prototype contract ran on Sat 19 Dec 2026, two days after the planned date, in ten transactions, all successful on Stellar testnet. Not done: the two-key relay and the event archive have not started, the new anchoring account is not set up, and the week video and post are not published. Partly done: the relay was not part of the Days 1 to 3 rehearsal, and the drill evidence is incomplete. No site is registered.** The relay and the event archive must start by **Sat 26 Dec 2026, 22:46 UTC** (19:46 in Chile), seven days after the first setup ledger (6339352; the contract itself was created at ledger 6339537, 23:02 UTC, so this is the cautious date), because the testnet RPC keeps events for about that long. The rules and the setup files are in a private repository, so a reader can check the transactions and accounts today, but not the rules or the contract's code. What is open is listed at the end.

> **Update, Tue 22 Dec 2026 (after submission).** The event archive started on 22 Dec 2026 at 00:04 UTC on the verifier host. Its first runs copied 49 hourly windows, ledgers 6339352 to 6374631, with 0 gaps: 2 events, both from the two asset contracts during the 19 Dec setup, and none from the prototype contract. It now runs every 15 minutes. This is a local copy and is **not published yet**. The same program and settings, run from a second machine on 21 Dec, produced an identical first file (SHA-256 `5ead8c2679526e45309950442082850f78895f19f04d0e1c313c6bcf9676f602`). The two-key relay has **not** started. Everything below is the record as submitted on 20 Dec and is unchanged, except item 1 of the open list.

> **Update, Tue 29 Dec 2026 (after submission).** The event archive has been public since 12:08:25 UTC on 29 Dec: [instaward2/events](https://github.com/academiaseul/qwatt-verifier-log/tree/main/instaward2/events). It has every hourly window since the setup, with 0 gaps. The updates of 22 and 26 Dec, which call it a local copy, describe the days before.

> **Update, Sat 26 Dec 2026 (after submission).** Read from Horizon testnet and the public repositories on 26 Dec.
> - **The two-key relay is live.** Its first record landed on 24 Dec 2026 at 14:36:29 UTC, ledger 6419866 ([`39f88aef…`](https://stellar.expert/explorer/testnet/tx/39f88aef4b5182435983d7eb351166b48095331db873f7b3a47efbfa4cb9c834)), before the 26 Dec 22:46 UTC deadline. The event archive is still a local copy, not published.
> - **The new anchoring account is set up**, in format v2 with no marker payment: [GCPZ…GVSX](https://stellar.expert/explorer/testnet/account/GCPZ3BQLASR42H3SM4SJP5RZ65HQXQHAHV33TDS6DRI2CDJVQL3YGVSX), thresholds 2/2/3, three signers, master weight 0. Its first anchor is from 24 Dec 04:00:39 UTC.
> - **Three sites are registered**, and flows A and C ran on testnet ([`I2-DELIVERABLE-2-EVIDENCE.md`](I2-DELIVERABLE-2-EVIDENCE.md)). Flow B was not done.
> - **Week 1 video:** https://youtu.be/RBEbKk0Ed0Y. **Post:** https://x.com/ch1ngukim/status/2134833108021092591.
>
> - **The relay services run on testnet since 24 Dec.** This page has no record of a rehearsal of them before that start.
> - **The governance account has been used:** three site registrations, on 22 and 24 Dec, each with two signatures.
>
> This changes items 1, 2, 3, 7, 9 and 10 of the open list. In the tables, the rows about the governance account, the relay account, the new anchoring account and the video now say "as of 20 Dec". The other items were not checked again.

- **Date:** Sun 20 Dec 2026 (Day 7). Chain facts were read on 20 Dec 2026 at 00:56 UTC (Sat 19 Dec, 21:56 in Chile), with public `main` at `81c6587`.
- **Source of the promise:** [`instaward-2.html`](../instaward-2.html), section 04, "Deliverable 1 · Week 1 (14–20 Dec)"; the calendar titles it "Rules, testnet ceremony and relay live".
  - The Instaward #2 statement of work is not in either repository, and that page has no evidence list for week 1. This page checks the page's own bullets, one row each.
- **Calendar:** Day 1 is Mon 14 Dec 2026. Deliverable 1 covers 14 to 20 Dec.
  - **Prior work, not funded:** the prototype contract, its tests and its scripts (13 Nov to 13 Dec), the text of the twenty rules (draft of 2 Dec, text for signature on the evening of Sun 13 Dec in Chile), the relay services and the event archive (merged 12 Dec), the testnet runs of 28 Nov and 8 Dec, and the local runs up to the evening of Sun 13 Dec in Chile ([`docs/SOROBAN-PRIOR-WORK.md`](SOROBAN-PRIOR-WORK.md)).
  - **Done in the sprint:** corrections to the rules (14 and 16 Dec) and their sign-off (16 and 18 Dec), the CI rehearsals (14 and 16 Dec), the drill (18 Dec) and the testnet setup (19 Dec).
- **Scope:** prototype, Stellar testnet only, all input simulated (A0). QWATT is not electricity, not an investment, not a REC and not a carbon credit.
- **Private repository:** the contract, the rules and the setup files are in `academiaseul/qwatt-soroban`, which is private as of 20 Dec 2026. Its commit ids are cited here and marked "(private repository)".

> **Resumen.** Al 20 de diciembre de 2026, la Entrega 1 no está completa (lo que cambió después está en las actualizaciones). De los diez puntos prometidos, cuatro están hechos y se ven en la red, uno está hecho con evidencia no pública (las reglas del activo v1, con el visto bueno registrado de los dos fundadores), dos están a medias y tres no están hechos. La configuración en testnet del contrato prototipo corrió el sábado 19 de diciembre de 2026, dos días después de la fecha planificada, en diez transacciones, todas exitosas. El relé de dos claves y el archivo de eventos aún no parten.
>
> Lo pendiente está al final. Lo principal:
> - el relé y el archivo de eventos deben partir antes del sábado 26 de diciembre de 2026 a las 22:46 UTC (19:46 en Chile);
> - no hay ningún sitio registrado, los flujos no han corrido en testnet y la cuenta de anclaje nueva no está creada;
> - el relé no fue parte del ensayo local de los días 1 a 3;
> - las reglas y los archivos de la configuración están en un repositorio privado; la evidencia del simulacro del 18 de diciembre está incompleta y en un PR en borrador;
> - faltan el video y la publicación de la semana; el video se graba el lunes 21 de diciembre.
>
> Todo es simulado y solo en Stellar testnet.
>
> **Actualización, martes 22 de diciembre de 2026 (después de la entrega).** El archivo de eventos partió el 22 de diciembre de 2026 a las 00:04 UTC en el equipo verificador. Sus primeras corridas copiaron 49 ventanas de una hora, ledgers 6339352 a 6374631, con 0 huecos: 2 eventos, ambos de los dos contratos de activo durante la configuración del 19 de diciembre, y ninguno del contrato prototipo. Ahora corre cada 15 minutos. Es una copia local y **todavía no es pública**. El relé de dos claves **no** ha partido.
>
> **Actualización, martes 29 de diciembre de 2026 (después de la entrega).** El archivo de eventos es público desde el 29 de diciembre a las 12:08:25 UTC: [instaward2/events](https://github.com/academiaseul/qwatt-verifier-log/tree/main/instaward2/events). Tiene cada ventana de una hora desde la configuración, con 0 huecos. Las actualizaciones del 22 y del 26 de diciembre, que hablan de una copia local, describen los días anteriores.
>
> **Actualización, sábado 26 de diciembre de 2026 (después de la entrega).** El relé de dos claves ya funciona: su primer registro es del 24 de diciembre a las 14:36:29 UTC, dentro del plazo. La cuenta de anclaje nueva está creada y ancla desde el 24 de diciembre. Hay tres sitios registrados, y los flujos A y C corrieron en testnet; el flujo B no se hizo. El archivo de eventos sigue siendo una copia local, no pública. Video de la semana 1: https://youtu.be/RBEbKk0Ed0Y. Publicación: https://x.com/ch1ngukim/status/2134833108021092591.

## Promised items (plan page, section 04)

| Promised | Status | Evidence |
|---|---|---|
| Asset rules v1, signed by both founders: twenty numbered rules, each tied to a test or a public check | Done, evidence not public. Five rules carry an OPEN mark in the signed text; rule 5 and part of rule 17 are still open after the setup. | The rules document at `7d5fbc4` (private repository). Sign-off line added in `ccaadf4` (private repository). See "The rules". |
| Days 1 to 3: final local rehearsal of the ceremony, the relay and the flows | Partly done. Setup and flows: rehearsed in CI on 14 and 16 Dec. Relay services: not rehearsed. | CI runs 49381918182 and 49835820137 (private repository). See "Rehearsals". |
| Ceremony on 17 Dec (fallback 18 Dec) with the third signer | Done on 19 Dec, after both planned dates. The third signer gave a public key and signed nothing. Setup files: done, evidence not public. | Ten transactions, below. Files in `evidence/testnet/ceremony-2026-12-19/` at `c576c75` (private repository, draft PR 10, approved by the second founder, not merged). |
| The asset's origin accounts are locked (master weight 0) | Done | [GDHZ…I3GA](https://stellar.expert/explorer/testnet/account/GDHZXFE3W3HZZCEAUIGTVRTVVRRT3GAFC4623VFZW22PSBOREVSTI3GA) and [GDWN…COB7](https://stellar.expert/explorer/testnet/account/GDWNPCSYNB7IO5VDGBAOCSPN63VXI7J4XSBKCACHMI2JDTROIYOZCOB7): master weight 0, no other signer. Steps 9 and 10. |
| The contract becomes their only administrator | Done | Steps 7 and 8 set the contract `CDF2DG5BZPX2PNSJNVCAW7DZPFR6NV6WM5BKDUSY5Q5COGZBDIPDFTCF` as administrator of the two asset contracts, and the origin accounts can no longer sign. Checks C3 in `check.txt` (private repository). |
| A governance account needs 2 of 3 signatures | Done. Not yet used as of 20 Dec; used since 22 Dec. | [GC3S…SW74](https://stellar.expert/explorer/testnet/account/GC3SVWVYOBLQ5E4RN2ZZKLQ7F3WH2NBYUU4QRPDKYVHX66PHVCBESW74): thresholds 2/2/3, three signers of weight 1, master weight 0. As of 20 Dec it had sent nothing since step 1. Since then it has registered three sites ([`40cb1420…`](https://stellar.expert/explorer/testnet/tx/40cb142041cc44032b2358c30c1f18bb0c09ffdbc671e016f4c60335a69ce065), [`b8f71103…`](https://stellar.expert/explorer/testnet/tx/b8f71103682d6a21cb7e507fec6f7e73a5d37c7c25b1d2768ae3da0001fc0242), [`95dfbfda…`](https://stellar.expert/explorer/testnet/tx/95dfbfda129f01b414442416c64cba30a3ac08b1b34790e0cd1f53477647b737)). |
| A new anchoring account, in format v2 with no marker payment | Not done as of 20 Dec. Set up since (update of 26 Dec). | As of 20 Dec, no record of it in either repository. `docs/RUNBOOK.md`, "Instaward #2: anchoring account v2", is the procedure. |
| The two-key relay and the event archive start within the 7 days the RPC keeps events | Not done as of 20 Dec: only the relay account was set up. Both have started since: the archive on 22 Dec, the relay on 24 Dec. | [GCZB…65MS](https://stellar.expert/explorer/testnet/account/GCZBCVSGQHMHXLUPWVSEPHMVSLKUB3JD5QIWWJLDFUWIZ323ZZ4F65MS): two keys, thresholds 2/2/2; as of 20 Dec it had sent nothing since step 2, and Soroban RPC `getEvents` from ledger 6339352 gave 0 events for the contract. |
| Week video and public post | Not done as of 20 Dec. Both published since (update of 26 Dec). | Video: https://youtu.be/RBEbKk0Ed0Y. Post: https://x.com/ch1ngukim/status/2134833108021092591. |
| Report on the page: failure drill of 18 Dec | Partly done. Evidence in a draft PR, not merged. | [Drill transaction](https://stellar.expert/explorer/testnet/tx/9345748add17498d1d6b60a01d6aa6f92ec5e58feb4a9b9f18b5b34ad6dc8539); draft [PR #90](https://github.com/academiaseul/QWATT/pull/90). See "The 18 Dec drill". |

## Testnet setup, 19 Dec 2026

All ten transactions were opened on Horizon testnet: each is successful and carries one signature, by the key of its source account. Who held each key is recorded in the setup's own README (private repository); Horizon shows keys, not people. The README also says an AI assistant built and sent each transaction from outside the key holders' machines; each key holder signed on their own computer and returned only the signed envelope. Times are UTC on 19 Dec 2026.

| # | What it does | Signed by | Transaction | Ledger | UTC |
|---|---|---|---|---|---|
| 1 | Governance account: three signers, thresholds 2/2/3, own key to weight 0 | Diego Ostertag (governance account's own key, last use) | [`9f60cd80203f6155bf12871ca98d1bfb58fd78f8791fb65139bacff556a35f70`](https://stellar.expert/explorer/testnet/tx/9f60cd80203f6155bf12871ca98d1bfb58fd78f8791fb65139bacff556a35f70) | 6339352 | 22:46:56 |
| 2 | Relay account: two signers, thresholds 2/2/2, own key to weight 0 | Diego Ostertag (relay account's own key, last use) | [`46af015336019033be0a140cd6233a9bb6ec7cd1d6daf50bf6281ffded9137e7`](https://stellar.expert/explorer/testnet/tx/46af015336019033be0a140cd6233a9bb6ec7cd1d6daf50bf6281ffded9137e7) | 6339469 | 22:56:41 |
| 3 | Creates the asset contract of QWATT | Diego Ostertag (deployer) | [`4f432cd73b69ed6958ee7f7fc5a64744806eec10e5d4dc9f164a877331931a80`](https://stellar.expert/explorer/testnet/tx/4f432cd73b69ed6958ee7f7fc5a64744806eec10e5d4dc9f164a877331931a80) | 6339470 | 22:56:46 |
| 4 | Creates the asset contract of QWA0SIM (simulated class) | Diego Ostertag (deployer) | [`f05c52303114a1205fe443816ac1ed122d4fa6558077436473b9b80f52490933`](https://stellar.expert/explorer/testnet/tx/f05c52303114a1205fe443816ac1ed122d4fa6558077436473b9b80f52490933) | 6339498 | 22:59:06 |
| 5 | Uploads the contract code (Wasm `1138c965…7fee`) | Diego Ostertag (deployer) | [`03ebf547251dea890cab4a45cf47afe6e10617b99020247fe2a7b5da9eab3ad0`](https://stellar.expert/explorer/testnet/tx/03ebf547251dea890cab4a45cf47afe6e10617b99020247fe2a7b5da9eab3ad0) | 6339516 | 23:00:36 |
| 6 | Creates the contract, naming the governance account, the relay account and both asset contracts | Diego Ostertag (deployer) | [`22501710627f01dd6d19656facc24d0deeed730072785c26d0857e3e4ed921de`](https://stellar.expert/explorer/testnet/tx/22501710627f01dd6d19656facc24d0deeed730072785c26d0857e3e4ed921de) | 6339537 | 23:02:21 |
| 7 | QWATT: the contract becomes administrator of the asset contract | Jay Kim (origin account of QWATT) | [`beda245e786de7c604ecfde3cbf31018f7ffcbaff070454f6f897c6d65dfc4bf`](https://stellar.expert/explorer/testnet/tx/beda245e786de7c604ecfde3cbf31018f7ffcbaff070454f6f897c6d65dfc4bf) | 6339629 | 23:10:01 |
| 8 | QWA0SIM: the same | Diego Ostertag (origin account of QWA0SIM) | [`2cd271726ae76abcdbadbd4b303238debd092ac744374bbc05dfbcc76d244aec`](https://stellar.expert/explorer/testnet/tx/2cd271726ae76abcdbadbd4b303238debd092ac744374bbc05dfbcc76d244aec) | 6339614 | 23:08:46 |
| 9 | QWATT origin account locked: master weight 0, home domain qwatt.org | Jay Kim (origin account of QWATT, last use) | [`5f7582d98c6009db77868287f4bd98a33ca01f91a1f626e02a3ecf5ce30e4900`](https://stellar.expert/explorer/testnet/tx/5f7582d98c6009db77868287f4bd98a33ca01f91a1f626e02a3ecf5ce30e4900) | 6339655 | 23:12:11 |
| 10 | QWA0SIM origin account locked: the same | Diego Ostertag (origin account of QWA0SIM, last use) | [`d9cdbfeffeaac27b9676e7967d7412b44608416680d309256810daa7a71ede6a`](https://stellar.expert/explorer/testnet/tx/d9cdbfeffeaac27b9676e7967d7412b44608416680d309256810daa7a71ede6a) | 6339742 | 23:19:26 |

Steps 7 and 8 were signed in parallel, so step 8 reached the ledger first. Each depends only on step 6.

**Accounts as read from Horizon on 20 Dec 2026, 00:56 UTC.**

| Account | Thresholds (low/medium/high) | Signers | Notes |
|---|---|---|---|
| Governance [GC3S…SW74](https://stellar.expert/explorer/testnet/account/GC3SVWVYOBLQ5E4RN2ZZKLQ7F3WH2NBYUU4QRPDKYVHX66PHVCBESW74) | 2 / 2 / 3 | `GDKN…MP6T`, `GD5E…DSCJ`, `GBXF…P3JP` (the third signer), weight 1 each; master 0 | 2 of 3 for operations; all 3 to change its own signers. No transaction since step 1, as of 20 Dec. |
| Relay [GCZB…65MS](https://stellar.expert/explorer/testnet/account/GCZBCVSGQHMHXLUPWVSEPHMVSLKUB3JD5QIWWJLDFUWIZ323ZZ4F65MS) | 2 / 2 / 2 | `GDDY…55DY` (proposer), `GDDJ…VH76` (verifier), weight 1 each; master 0 | Both keys needed. No transaction since step 2, as of 20 Dec. |
| Origin account of QWATT [GDHZ…I3GA](https://stellar.expert/explorer/testnet/account/GDHZXFE3W3HZZCEAUIGTVRTVVRRT3GAFC4623VFZW22PSBOREVSTI3GA) | 0 / 0 / 0 | none; master 0 | Home domain qwatt.org; no authorization flag. No key can sign for it. |
| Origin account of QWA0SIM [GDWN…COB7](https://stellar.expert/explorer/testnet/account/GDWNPCSYNB7IO5VDGBAOCSPN63VXI7J4XSBKCACHMI2JDTROIYOZCOB7) | 0 / 0 / 0 | none; master 0 | The same. |
| Deployer [GCCS…P2FZ](https://stellar.expert/explorer/testnet/account/GCCST5NVIRTAD47ESB6GG3XP7JO4BQ2MHJSCUWLBMVTZONRIJYUUP2FZ) | 0 / 0 / 0 | its own key, weight 1 | An ordinary one-key account, not locked. It is not one of the contract's four constructor arguments. |

**Final check.** The setup script's check printed **11 PASS** of 11 at 23:19:34 UTC: C1, C5, C2, and C3, C4, C4b and C4c for each of the two assets (`check.txt` at `c576c75`, private repository). The Horizon reads above reproduce the account states it checks. Diego Ostertag approved draft PR 10 at 23:29:33 UTC, writing that he reran the check (11 of 11) and compared the ten signed envelopes with their plans. The PR is still a draft and is not merged.

**The third signer.** Their public key is one of the three governance signers. They signed no transaction on 19 Dec. The README says the third signer's key was read aloud and sent in writing before step 1. No other record of that confirmation is in either repository.

## The rules

- **Count.** Twenty numbered rules, 1 to 20, in five sections, each with a "Proved by" entry (the rules document, private repository; its public name is "asset rules v1").
- **How they were signed.** It is a recorded sign-off, not a cryptographic signature on the document. Diego Ostertag approved PR #8 on commit `0c5b8da` on 16 Dec 2026 (Day 3); the approval covers the whole pull request and has no text of its own. Jay Kim's sign-off is a line dated 18 Dec 2026 (Day 5) in `ccaadf4`. An AI assistant wrote that commit; the repository holds no record of the sign-off made by Jay Kim himself. PR #8 was merged 14 minutes later from the GitHub account `academiaseul` (merge commit `7d5fbc4`, author "Jay"). All are in the private repository.
- **How each is tied to a test or check.** The cited proofs exist in the tree: 62 fixed cases, seven invariants in property tests, twelve refusals, the setup checks C1 to C5, and six Node suites. Most of these were built before Day 1 (prior work); the setup checks C4b and C4c were added on 14 Dec. The CI job that runs them passed on every push of 14, 16 and 18 Dec.
- **Honest state.** As signed, 15 rules rest on proofs that existed, and rules 3, 5, 16, 17 and 20 each carry a part marked OPEN. The text also marks the twelve refusals on testnet as OPEN (planned, not run). The 19 Dec check passed the checks those rules name for the setup: C4c (rule 3), C4b and C4c (rule 16), C1 (rule 17), and the setup itself (rule 20). Still open: rule 5 (the relay and the reconciliation have not run on this deployment), and rule 17's voice confirmation of the third signer's key, asked for twice (on a call before the setup and at the setup), whose only record is one line in the setup's README. The document has not been updated since it was signed, so it still shows all five as OPEN.

## Rehearsals

- **Prior work (before Day 1).** Testnet runs on 28 Nov and 8 Dec with throwaway keys; local-network runs on 8 and 13 Dec; and the one rehearsal file saved in the repository, 58 of 58 checks at 2026-12-14 00:39 UTC, which is the evening of Sun 13 Dec in Chile (`evidence/local/rehearsal-run.md`, private repository).
- **Days 1 to 3.** The local rehearsal of the setup, the operations after it and flows A, B and C ran in CI on a local network, with throwaway keys: 65 of 65 on 14 Dec (commit `cdd396f`) and 65 of 65 on 16 Dec (commit `0c5b8da`, the text later signed). Nothing ran on 15 Dec. The record is CI logs in the private repository, not a saved file. Neither repository records a run by hand by a founder in those days.
- **Not rehearsed: the relay services.** The rehearsal signs with both relay keys, but as of 20 Dec the relay proposer and verifier services had never run against a deployment. The services and the event archive are prior work (merged 12 Dec, with small changes on 14 and 16 Dec). Their offline tests, which use a fake RPC, pass at `81c6587`: `relay/accrual.test.js` 26 passed, `relay/services.test.js` 20 passed, `archive/events.test.js` 11 passed.

## The 18 Dec drill

This is the stand-in drill and kill tests carried over from Instaward #1 ([`docs/DRILLS.md`](DRILLS.md)). It ran on a throwaway rehearsal account on testnet, not on the 19 Dec deployment.

- **Shown on chain.** With the primary verifier stopped, batch 1 was anchored at 16:20:35 UTC by two signatures: the proposer's and the third signer's as stand-in ([`9345748add17498d1d6b60a01d6aa6f92ec5e58feb4a9b9f18b5b34ad6dc8539`](https://stellar.expert/explorer/testnet/tx/9345748add17498d1d6b60a01d6aa6f92ec5e58feb4a9b9f18b5b34ad6dc8539), ledger 6317436).
- **Recorded as PASS in the drill checklist:** baseline, the forged-batch refusal (test D only), the stand-in, kill tests K1, K2, K3, K5, K8, K4 on its second try, two matching archives and the close (7 batches anchored once each, 1 stand-in).
- **Not done:** K6 (network cut during a batch close), for lack of time. K4's first try did not test the expired case, by operator error.
- **Deviations:** it started three hours later than the plan; one service was stopped twice by mistake in K3, so one interval was rejected; in K8 the alert came from a scheduled run, not a manual one.
- **Evidence still missing from the folder:** the verifier and proposer host journals, the forged-batch output file, the proposer-host archive, the reconcile outputs, the service states before and after each kill, the third signer's decision file, and screenshots of the reconcile page. Until they are added, several PASS lines rest on the checklist text alone.
- **Where:** `evidence/drills/2026-12-18/` on branch `claude/drill-evidence-2026-12-18` (`bc8a1be`), draft [PR #90](https://github.com/academiaseul/QWATT/pull/90), not merged.

## Changes from the plan

- **Date.** The setup was planned for Thu 17 Dec, fallback Fri 18 Dec. It ran on Sat 19 Dec.
- **"With the third signer".** The third signer's key was added to the governance account; they signed nothing that day.
- **"Scripts already run on testnet on 28 Nov".** The scripts changed after 28 Nov (nine steps then, ten since 8 Dec, more checks on 14 Dec). 19 Dec was the first testnet run of the final script with this contract code.
- **Public record not updated.** [`evidence/testnet/contract.json`](../evidence/testnet/contract.json) still says `"status": "pending"`, so `comprobar.html`, `constancia.html` and `reconcile.html` show examples only. (Update, 23 Dec 2026: that file now says `"status": "live"` and names the contract, see [`docs/CONTRACT-RECORD.md`](CONTRACT-RECORD.md); this note covers only that file.) `.well-known/stellar.toml` does not yet list the two new origin accounts. [`docs/KEY-MANAGEMENT.md`](KEY-MANAGEMENT.md) still names the Instaward #1 key `GCA6…MBSD` as the third governance key and lists the other governance and relay keys as to do; on chain the third signer's governance key is a new one, `GBXF…P3JP`.
- **Repository.** An earlier plan was to open the contract's repository on Day 1. It is still private.

## Open / not done

1. **Relay: started 24 Dec 2026, 14:36 UTC (update of 26 Dec). Event archive: started 22 Dec 2026, 00:04 UTC, on the verifier host (a local copy until 29 Dec 2026, public since then; see the updates at the top).** The deadline for the relay's first record to be archivable stays Sat 26 Dec 2026, 22:46 UTC. Owner: Diego Ostertag (proposer host) with Jay Kim (verifier host).
2. **Site registration and flows: done for A and C on 24 and 26 Dec 2026, flow B not done (update of 26 Dec).** As of 20 Dec: no site is registered (this needs 2 of 3 governance signatures) and flows A, B and C have not run on testnet. Owners: both founders. Planned for week 2.
3. **New anchoring account (format v2): set up, anchoring since 24 Dec 2026 (update of 26 Dec).** Owner: Diego Ostertag.
4. **Setup evidence: approved, not merged, not public.** Private PR 10 is approved by Diego Ostertag and still a draft. Owner: Jay Kim to merge. Whether and when the repository opens is a founder decision.
5. **Rules document: not public and not updated** after the setup. Owners: both founders.
6. **Drill evidence: files missing** (list above), K6 not done, PR #90 a draft. `docs/DRILLS.md` names Mon 21 Dec as a fallback date. Owners: both founders and the third signer.
7. **Week video and public post: published (update of 26 Dec).** Video: https://youtu.be/RBEbKk0Ed0Y. Post: https://x.com/ch1ngukim/status/2134833108021092591. `docs/DRILLS.md` asks the post to correct the drill date and link the drill folder first. Owners: the founders.
8. **Public record of the contract and keys:** `contract.json`, `stellar.toml` and the key table in `docs/KEY-MANAGEMENT.md`, as above. Owner: Jay Kim.
9. **`CHANGELOG.md`: entries for weeks 1 and 2 of the second sprint added** (update of 26 Dec).
10. **Relay rehearsal: not done. The services themselves run on testnet since 24 Dec 2026 (update of 26 Dec).** As of 20 Dec: the plan's Days 1 to 3 rehearsal covered the setup and the flows in CI only. The relay proposer and verifier services had never run against a deployment, locally or on testnet, and neither repository records a rehearsal run by hand by a founder. Owners: both founders, before item 1.
11. **Rules with an open part:** rule 5 (relay and reconciliation on this deployment) and rule 17 (the voice confirmation of the third signer's key has one line of record). The twelve refusals ran on testnet on 28 Dec 2026, 12 of 12 for the expected reason ([`REFUSALS.md`](REFUSALS.md)) (update of 28 Dec). As of 20 Dec: they had not run on testnet. Owners: both founders.
12. **This page: not committed and not reviewed** by the second founder as of 20 Dec 2026.

## Risks we know about

- **The setup's last steps cannot be undone.** The origin accounts are locked for good, and the contract has no upgrade path according to its own documents.
- **The two founders hold both relay keys and two of the three governance keys.**
- **The RPC keeps events for about 7 days** (120,960 ledgers). An event that the archive has not fetched within about 7 days of its own ledger can no longer be fetched from the RPC. As of 20 Dec the contract had emitted no events; 26 Dec 22:46 UTC is the plan's deadline, counted from the first setup ledger.
