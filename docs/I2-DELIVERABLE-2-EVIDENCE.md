# Instaward #2 · Deliverable 2 evidence · statements and flows on testnet

**Flows A and C are done: each has its published statement and its transaction on Stellar testnet, recorded on Sat 26 Dec 2026. Flow B was optional and was not done. The page to record a statement works against the real testnet, including one signature made in the Freighter wallet. The week 2 [video](https://youtu.be/Rh9ap5z7SAU) and [post](https://x.com/ch1ngukim/status/2137283558116880891) were published on Sun 27 Dec. All the energy is simulated (class QWA0SIM); nothing here is real generation.**

- **Date:** Sat 26 Dec 2026 (Day 13), updated Sun 27 and Mon 28 Dec. Due Sun 27 Dec. The chain, feed and log facts below were read between 14:45 and 14:50 UTC on 26 Dec from Horizon testnet, the testnet RPC and the public repositories, with public `main` at `f55a077`.
- **Source of the promise:** [`instaward-2.html`](../instaward-2.html), section 04, "Deliverable 2 · Week 2 (21–27 Dec)". One row per promise below.
- **Contract:** `CDF2DG5BZPX2PNSJNVCAW7DZPFR6NV6WM5BKDUSY5Q5COGZBDIPDFTCF`, a prototype ([`evidence/testnet/contract.json`](../evidence/testnet/contract.json)).
- **Scope:** Stellar testnet only, simulated data, assurance A0. QWATT is not electricity, not an investment, not a REC and not a carbon credit.
- **What rests on the founders' word:** the chain shows which key signed, not which person or which program. Who signed, and with which wallet, is reported by the founders.

> **Resumen.** Los flujos A y C están hechos: cada uno tiene su constancia publicada y su transacción en Stellar testnet, del sábado 26 de diciembre de 2026. El flujo B era opcional y no se hizo. La página para registrar constancias funcionó con la testnet real, incluida una firma hecha en la billetera Freighter. El [video](https://youtu.be/Rh9ap5z7SAU) y la [publicación](https://x.com/ch1ngukim/status/2137283558116880891) de la semana 2 salieron el domingo 27 de diciembre.
>
> - **Constancia C** (autogeneración): 0 a 5.000 Wh, firmada con stellar-cli y enviada desde la página.
> - **Constancia A** (techo compartido): 0 a 412.000 Wh, firmada en Freighter. Es la primera constancia firmada en una billetera de navegador.
> - **Lo que falló:** la página mostró una línea roja equivocada junto a un registro correcto. La corrección se desplegó el 26 de diciembre. Además, el computador del verificador se congeló y hubo que reiniciarlo, y el 27 de diciembre perdió internet unas cuatro horas; los lotes atrasados se firmaron al volver.
> - **Un corte de más de 2 horas:** el 27 de diciembre no se ancló ningún lote entre las 06:02:35 y las 10:37:15 UTC. Desde el cierre del primer lote en espera (07:00:00) hasta que se ancló el último (10:42:45) pasaron 3 h 42 min 45 s. Eso supera el límite de 2 horas de nuestra regla OD-8, así que esta corrida no se puede describir como 14 días seguidos sin un corte de más de 2 horas. No se perdió ningún lote. El informe final listará todos los cortes, con sus horas y su causa. `live/audit.js` todavía informa 0 huecos (y, con `--json`, `"continuous": true`) porque no mira las firmas tardías: ese resultado no debe leerse solo.
> - **Compruébalo tú:** abre [qwatt.org/comprobar.html](https://qwatt.org/comprobar.html) y carga la constancia; no necesitas billetera.
> - **Sigue en curso:** la corrida de 14 días termina el 7 de enero de 2027 y aún no tiene resultado. El código del contrato todavía no es público.
> - **Límite:** los dos fundadores tienen las dos claves del relé y dos de las tres claves de gobierno.
>
> Toda la energía es simulada y todo ocurre solo en Stellar testnet.

## Words used here

- **Statement** (*constancia*): a public file that says how a range of energy, in Wh, is assigned.
- **Site:** an installation registered in the contract. The three sites here are simulated.
- **Batch:** a published file with a group of energy records and their total.
- **Accrual:** the relay adds a published batch's Wh to a site's total in the contract.
- **Relay:** two programs, each with its own key. Both must sign before the contract accepts an accrual.
- **Fingerprint:** the SHA-256 hash of a file or statement. If one character changes, the fingerprint changes.
- **Commitment:** a hash the contract keeps with each statement. It ties the statement to its site and its range of Wh.
- **Gates:** the automatic checks each 5-minute interval must pass before it enters a batch.
- **Anchored:** the batch's fingerprint is in a transaction on Stellar testnet.
- **Assurance A0:** the lowest level. The input is simulated; no meter measured it.

## Promised items (plan page, section 04)

| Promised | Status | Evidence |
|---|---|---|
| Statement schemas for allocation, consumption check and self-generation: canonical JSON, salted commitments, rows in a Merkle tree, a bilingual disclaimer and no monetary field | Done. Allocation (A) and self-generation (C) are recorded on testnet. The consumption check has not run on testnet. It was tested offline and, by the record on the [Deliverable 1 page](I2-DELIVERABLE-1-EVIDENCE.md), rehearsed on a local network in CI; those CI logs are not public. | [`protocol/statements.js`](../protocol/statements.js); `node protocol/statements.test.js`: 14 passed, 0 failed. |
| Flow A (shared roof), with its published statement and its transaction | Done, 26 Dec | [statement](../evidence/testnet/flows/A/statement.json), [transaction](https://stellar.expert/explorer/testnet/tx/c1d107d7180ff404eda29c7161c03f9422e5a99590c16bc645a5d35980e21e8d) |
| Flow B (consumption check, stretch) | **Not done.** Optional, and first on the plan's list to cut. | None: its site is not registered and it has no transaction. |
| Flow C (self-generation), with its published statement and its transaction | Done, 26 Dec | [statement](../evidence/testnet/flows/C/statement.json), [transaction](https://stellar.expert/explorer/testnet/tx/aada5691c95007e90fd5ae566060ed0b03da717007976421147532c0a2ebd10e) |
| A page to record a statement: the site's responsible party signs in Freighter | Done. A was signed in Freighter; C was signed with stellar-cli and sent through the same page. | [qwatt.org/constancia.html](https://qwatt.org/constancia.html), [`docs/CONSTANCIA-PAGE.md`](CONSTANCIA-PAGE.md). The page showed one wrong red line: see "What went wrong". |
| No page ever asks for a secret key | Done | Rule R-SECRET in `node ops/site.test.js`: 0 failures. |
| Week video and public post | Done, 27 Dec | [Video](https://youtu.be/Rh9ap5z7SAU), [post on X](https://x.com/ch1ngukim/status/2137283558116880891) |

## Every transaction

All were opened on Horizon testnet and are successful. Times are UTC.

| What | Signatures | Transaction | Ledger | When |
|---|---|---|---|---|
| Register site `flow-c-self-generation` | 2 of the 3 governance keys | [`b8f71103682d6a21cb7e507fec6f7e73a5d37c7c25b1d2768ae3da0001fc0242`](https://stellar.expert/explorer/testnet/tx/b8f71103682d6a21cb7e507fec6f7e73a5d37c7c25b1d2768ae3da0001fc0242) | 6419417 | 24 Dec 13:59:04 |
| Register site `flow-a-shared-roof` | 2 of the 3 governance keys | [`95dfbfda129f01b414442416c64cba30a3ac08b1b34790e0cd1f53477647b737`](https://stellar.expert/explorer/testnet/tx/95dfbfda129f01b414442416c64cba30a3ac08b1b34790e0cd1f53477647b737) | 6419466 | 24 Dec 14:03:09 |
| Accrual of C, 5,000 Wh | both relay keys | [`1b9e9a73465472ac19d67cee28cc51cfe74d5b53ed8d8199b51cc0f251ffa37b`](https://stellar.expert/explorer/testnet/tx/1b9e9a73465472ac19d67cee28cc51cfe74d5b53ed8d8199b51cc0f251ffa37b) | 6419635 | 24 Dec 14:17:14 |
| Accrual of A, 412,000 Wh | both relay keys | [`69fbb28e4e0ea7c92e283f5cf205392624060391487a9455ae36b65ab6912081`](https://stellar.expert/explorer/testnet/tx/69fbb28e4e0ea7c92e283f5cf205392624060391487a9455ae36b65ab6912081) | 6419637 | 24 Dec 14:17:24 |
| Extend the storage of the QWA0SIM asset contract | the responsible account of C | [`c326cffe248c4eca5da4b6560ede12bfc865b37d4c24a7d55bd4efba3bf2f685`](https://stellar.expert/explorer/testnet/tx/c326cffe248c4eca5da4b6560ede12bfc865b37d4c24a7d55bd4efba3bf2f685) | 6422784 | 24 Dec 18:39:39 |
| Extend the storage of the QWATT asset contract | the responsible account of C | [`354bd13dd88a4749e71f45f8f2235bb382c44bced676fb7fc3f4a2fd0f397521`](https://stellar.expert/explorer/testnet/tx/354bd13dd88a4749e71f45f8f2235bb382c44bced676fb7fc3f4a2fd0f397521) | 6422786 | 24 Dec 18:39:49 |
| **Statement C recorded**, 0 to 5,000 Wh | the responsible account of C | [`aada5691c95007e90fd5ae566060ed0b03da717007976421147532c0a2ebd10e`](https://stellar.expert/explorer/testnet/tx/aada5691c95007e90fd5ae566060ed0b03da717007976421147532c0a2ebd10e) | 6454276 | 26 Dec 14:24:00 |
| **Statement A recorded**, 0 to 412,000 Wh | the responsible account of A | [`c1d107d7180ff404eda29c7161c03f9422e5a99590c16bc645a5d35980e21e8d`](https://stellar.expert/explorer/testnet/tx/c1d107d7180ff404eda29c7161c03f9422e5a99590c16bc645a5d35980e21e8d) | 6454511 | 26 Dec 14:43:35 |

The two extensions keep the asset contracts readable on testnet until ledgers 7977784 and 7977786, about 24 Mar 2027 at 5 seconds per ledger.

| Statement | Responsible account | Fingerprint of the statement | Commitment stored by the contract |
|---|---|---|---|
| A | [`GBOE2UOF7U2G5BMZALC4WM7FGCCWXANWGQALY26AGM52U4MPWMVEV6T7`](https://stellar.expert/explorer/testnet/account/GBOE2UOF7U2G5BMZALC4WM7FGCCWXANWGQALY26AGM52U4MPWMVEV6T7) | `367608769a0b1e6d548b0d809273d702ffa59e08713879bb6a475d15f9843dbc` | `6375227f70fdd3c99ef62245479d88013dc08594169ac5f62ed281bab87e79d6` |
| C | [`GAUUMVSJEJ2OUVS2Q7JF4K2OGXU6CVDLBD5Y4T2L6YZ6FWHRKOTSUR6D`](https://stellar.expert/explorer/testnet/account/GAUUMVSJEJ2OUVS2Q7JF4K2OGXU6CVDLBD5Y4T2L6YZ6FWHRKOTSUR6D) | `7997b801b745e94cabe4b70d206257ce7d59d158b823fc7debbc2ef478f875a7` | `f2cbd1ac50f5fd55f7141d2c4077652fb8f9259e51294e0eea8e04428dc7c517` |

## What is published, and when

- **Batch files**, before the accruals: [PR #104](https://github.com/academiaseul/QWATT/pull/104), merged 23 Dec 14:52 UTC. A is [`5cee2d2a….json`](../evidence/testnet/reconcile-v3/batches/5cee2d2ae2f903c5a96e017f0b5c253fb8bc2f343dc1de6800d2ddd8c94d5d07.json), C is [`4f1a0e9c….json`](../evidence/testnet/reconcile-v3/batches/4f1a0e9c97336e8ba3a24435b9c8dadd733fd4fdb566dda1e36a1455b8a1d406.json). Each file name is the file's SHA-256, and each accrual carries that same hash.
- **Statements**, before they were recorded: [PR #105](https://github.com/academiaseul/QWATT/pull/105), merged 26 Dec 11:39 UTC.
- **Prepared transactions**, after they were recorded: `retire.xdr` and `retire.manifest.json` beside each statement, for [A](../evidence/testnet/flows/A/) and [C](../evidence/testnet/flows/C/). These are the **unsigned** transactions as they were given to each signer. They hold no signature and cannot be used again: each was valid for 60 minutes and its account sequence number is spent. Their hashes are the hashes of the recorded transactions.
- **Not published:** the private file of each row (row, salt and path). It belongs to the row's owner.

## How anyone can check it

1. **In a browser, with no wallet.** Open [qwatt.org/comprobar.html](https://qwatt.org/comprobar.html), download [A's](https://raw.githubusercontent.com/academiaseul/QWATT/main/evidence/testnet/flows/A/statement.json) or [C's](https://raw.githubusercontent.com/academiaseul/QWATT/main/evidence/testnet/flows/C/statement.json) `statement.json` and choose that file in section 1. Both checks start by themselves. (If you paste the text instead, press **Check**, then **Read the record**.) The browser recomputes the fingerprint and compares it with the record the contract keeps. Step 3 of that page (the batches) has no published configuration for this contract yet.
2. **The batch behind each statement.** Run `sha256sum evidence/testnet/reconcile-v3/batches/*.json`. Each hash must equal the file name and the batch hash inside the accrual transaction.
3. **The fingerprints, in Node.** In a clone of this repository (nothing to install):

   ```
   node -e "const C=require('./assets/qwatt-constancia.js');for(const f of ['A','C']){const p=C.prepare(require('./evidence/testnet/flows/'+f+'/statement.json').statement);console.log(f,p.statement_hash,p.commitment)}"
   ```

4. **The prepared transactions.** After `npm ci`, this prints the hash of each unsigned transaction. It must equal the recorded transaction above, with 0 signatures:

   ```
   node -e "const S=require('@stellar/stellar-sdk'),fs=require('fs');for(const f of ['A','C']){const t=S.TransactionBuilder.fromXDR(fs.readFileSync('evidence/testnet/flows/'+f+'/retire.xdr','utf8').trim(),S.Networks.TESTNET);console.log(f,t.hash().toString('hex'),'signatures:',t.signatures.length)}"
   ```

**What we ran on 26 Dec.** Checks 2, 3 and 4 gave the values on this page. For check 1 we ran the page's own code (`assets/qwatt-constancia.js`) in Node against the testnet RPC, read-only: both records match their statements. The contract also shows, for each of the two sites, that the Wh recorded equal the Wh accrued. The session that wrote this page cannot reach qwatt.org, so it did not open the page there.

## The live run and the relay (context, still running)

- The 14-day run `instaward2` started on 24 Dec at 03:00 UTC and ends on 7 Jan 2027 at 03:00 UTC. **It has not finished, so there is no final result.** It had an outage of more than 2 hours on 27 Dec, so it cannot be called "14 days in a row": see "What went wrong". Feed: [`qwatt-evidence/instaward2`](https://github.com/academiaseul/qwatt-evidence/tree/main/instaward2). Verifier log: [`qwatt-verifier-log/instaward2`](https://github.com/academiaseul/qwatt-verifier-log/tree/main/instaward2).
- At 14:48 UTC on 26 Dec it had 59 anchored batches (0 to 58), each with two signatures, on [GCPZ…GVSX](https://stellar.expert/explorer/testnet/account/GCPZ3BQLASR42H3SM4SJP5RZ65HQXQHAHV33TDS6DRI2CDJVQL3YGVSX).
- The two-key relay copies each anchored batch into the contract, on the site `relay-simulated` (registered on 22 Dec, [`40cb142041cc44032b2358c30c1f18bb0c09ffdbc671e016f4c60335a69ce065`](https://stellar.expert/explorer/testnet/tx/40cb142041cc44032b2358c30c1f18bb0c09ffdbc671e016f4c60335a69ce065)). Its first record is [`39f88aef4b5182435983d7eb351166b48095331db873f7b3a47efbfa4cb9c834`](https://stellar.expert/explorer/testnet/tx/39f88aef4b5182435983d7eb351166b48095331db873f7b3a47efbfa4cb9c834), 24 Dec 14:36:29 UTC. It had also reached batch 58.
- The first scheduled fault (25 Dec, 16:10 to 16:30 UTC) was announced in the feed's `faults.json`. The gates refused all 4 intervals of that window with the announced reason, `agreement.diverge`. **Update, 27 Dec:** the next three were refused too, each for an announced reason: the disconnected meter (26 Dec, 15:10 to 15:30 UTC, `agreement.diverge`), the night injection (27 Dec, 04:40 to 04:55 UTC, `elevation.night`) and the implausible ramp (27 Dec, 17:40 to 17:45 UTC, `nameplate.over`). The rest are still to come.

## What went wrong

- **A wrong red line on the page.** While C and A were recorded, `constancia.html` showed "The contract returned another fingerprint: null" beside a record that was correct. The testnet RPC answers without the `returnValue` field, and the page compared the expected fingerprint with nothing. The records themselves were not affected. Fixed in [PR #106](https://github.com/academiaseul/QWATT/pull/106), merged on 26 Dec at 14:29 UTC. It reached production with [PR #107](https://github.com/academiaseul/QWATT/pull/107), deployed on 26 Dec at 15:05 UTC. The fix has not been seen with a new recording on testnet.
- **The verifier computer froze.** It was restarted at about 14:20 UTC on 26 Dec, and the services came back by themselves (the founders' report; the public verifier log shows a new start at 14:20:24 UTC). Batches 0 to 58 are all anchored, and batch 58 had landed before the restart.
- **Two relay transactions failed and were sent again.** On 26 Dec at 14:04:30 UTC the network refused the record of batch 58 because its refundable fee was too low ([`e29cbba904fa65289f1750d5b9400dff8624d6e9cc7a1b9f91e1ec4655f46e69`](https://stellar.expert/explorer/testnet/tx/e29cbba904fa65289f1750d5b9400dff8624d6e9cc7a1b9f91e1ec4655f46e69)). The relay prepared and signed a new one, which landed at 14:06:40 UTC ([`6a8ce5b4ac42f0114d574841907215c5630c292d0c5fbf3adf1a399edd62a86f`](https://stellar.expert/explorer/testnet/tx/6a8ce5b4ac42f0114d574841907215c5630c292d0c5fbf3adf1a399edd62a86f)). The same happened to batch 59: refused at 15:04:45 UTC ([`d65cbfc189c02a878f92273fac86ab7e5e9d202830a97c07d4445d77fab9ea8c`](https://stellar.expert/explorer/testnet/tx/d65cbfc189c02a878f92273fac86ab7e5e9d202830a97c07d4445d77fab9ea8c)), and recorded at 15:05:50 UTC with a higher fee ([`d6f096cbbba61d11cb61a58ee4495bbb665f6f82e4e0490d337329eacb38aa33`](https://stellar.expert/explorer/testnet/tx/d6f096cbbba61d11cb61a58ee4495bbb665f6f82e4e0490d337329eacb38aa33)). The likely cause, not proven, is that the storage cost rose between preparing the transaction and sending it. As of 27 Dec 20:40 UTC these two are the relay's only failed transactions.
- **The verifier computer lost its internet connection.** On 27 Dec no batch was anchored between 06:02 and 10:37 UTC (the cause is the founders' report; the gap is visible on the anchoring account). The verifier signed the waiting batches when it came back, and by 10:45 UTC the anchors and the relay were up to date, with nothing lost.
- **That outage is over our 2-hour limit.** Our rule OD-8 ([`ARCHITECTURE-FREEZE-v3.md`](ARCHITECTURE-FREEZE-v3.md)) was written for the seven-day run of the first sprint, and we apply the same limit here: one outage of more than 2 hours breaks the run.
  - **Times, 27 Dec, UTC.** Batch 74 was signed at 06:02:32 and anchored at 06:02:35. Batch 75 closed at 07:00:00, but it was signed only at 10:37:12 and anchored at 10:37:15. Batches 76, 77 and 78 followed, the last one anchored at 10:42:45. From the close of batch 75 to the anchor of batch 78, the way `ops/writeup.js` measures it, the outage lasted 3 h 42 min 45 s.
  - **What it means.** This run cannot be described as 14 consecutive days without an outage of more than 2 hours. No batch was lost: the 5-minute intervals were still judged during the outage, and the four waiting batches were anchored in order.
  - **Do not read `live/audit.js` alone.** For this run it still reports 0 gaps and, with `--json`, `"continuous": true`. To find outages it looks only for intervals that were never judged, so it does not see late signatures.
  - **Other delays.** As of 28 Dec 23:30 UTC no other outage is over the limit. Two shorter ones on 28 Dec, measured the same way (a batch anchored more than 15 minutes after it closed), are within it: 17:00:00 to 18:19:56 and 21:00:00 to 21:48:16 UTC. Their causes will be in the write-up.
  - **Final write-up.** It will list every outage, of any length, with its times and cause.

## Limits

- **The two founders hold both relay keys and two of the three governance keys.** The two of them can register a site and accrue energy without anyone else. This is a public record, not an independent one.
- **Simulated input.** The Wh of A and C come from two published files that say so. No meter produced them.
- **A recorded statement cannot be edited, but testnet does not keep it for ever.** The contract's public functions include none to edit or delete a statement or to upgrade the contract, and by design a recorded range cannot be recorded again. Its storage on testnet must be extended to stay readable: the contract and both statement records are currently live until about 25 Jan 2027 (ledgers 6972468 to 6972911, at 5 seconds per ledger). After that they would have to be restored before anyone can read them. Testnet itself can also be reset.
- **The rows are not public.** A reader sees how many rows a statement has (A: 7, C: 1) and their root, not who has how much.
- **The contract's code is not public yet**, so a reader can check its records and transactions but not its source.
- **The event archive is made by us.** It was a local copy on the verifier host until 29 Dec 2026, and has been [public](https://github.com/academiaseul/qwatt-verifier-log/tree/main/instaward2/events) since then. Its hourly files show 0 gaps, but the testnet RPC keeps events for only about 7 days, so older hours can no longer be read again from the RPC and compared.

## Not done, and next

1. Flow B. The Day 30 measure asks for 3 flows; today there are 2.
2. Planned for week 3, not started here as evidence: reconciliation v3 on this contract, the public list of statements, the batch check on `comprobar.html`, and the twelve refusals. **Update, 28 Dec:** the twelve refusals ran on testnet, 12 of 12 for the expected reason ([`REFUSALS.md`](REFUSALS.md)). The public list of statements has been in the repository since 27 Dec ([`statements.json`](../evidence/testnet/statements.json), with statements A and C). **Update, 29 Dec:** the event archive is public, and reconciliation v3 of this contract and the batch check read it.
3. Review of this page by the second founder.
