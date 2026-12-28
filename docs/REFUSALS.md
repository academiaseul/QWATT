# The twelve refusals (Instaward #2, Deliverable 3)

**Status (28 Dec 2026): run on Stellar testnet. 12 of 12 refused for the expected reason, 7 of 7 controls passed.** One run,
on 28 December 2026 from 21:53:58 to 21:56:51 UTC (18:53:58 to 18:56:51 in Chile), made by a founder after both founders
approved it in writing. The script was the one at commit `087997e71e97f1c507b489f264e40db4e059c6d6`.

| What | State |
|---|---|
| Full run on a local standalone network | Done, twice, with the same result: 12 of 12 refused for the expected reason, 7 of 7 controls. Not testnet. |
| Read-only simulations against the published testnet contract | Done on 27 Dec 2026: 4 of 4 counted attempts and 6 of 6 extra ones, no transaction sent |
| Full run on Stellar testnet | **Done on 28 Dec 2026:** 12 of 12 refused for the expected reason, 7 of 7 controls. 36 transactions sent: 29 accepted, 5 failed in a ledger, 2 refused when sent and in no ledger |
| Read-only check of the testnet record | Done on 28 Dec 2026: `--check` says "Everything agrees". All 36 transactions were also looked up on Horizon: 34 are in ledgers 6494237 to 6494270, and the 2 refused when sent are not found, as expected |

The record of the testnet run is in [`evidence/testnet/refusals/`](../evidence/testnet/refusals/):

| File | SHA-256 |
|---|---|
| [`refusals.json`](../evidence/testnet/refusals/refusals.json) | `d5ddd6321f4904a7de4bfb9cc0964bc4387c4ba580594de1e8cd57dfe3a529ed` |
| [`refusals.md`](../evidence/testnet/refusals/refusals.md) | `126e17fbd8d855f1574d41790026692e339b26ab7154b23c4e87b8d58458aec8` |

Prototype, simulated data, not audited.

> **Resumen.** Los doce rechazos **se corrieron en Stellar testnet** el 28 de diciembre de 2026, de 21:53:58 a 21:56:51 UTC
> (18:53:58 a 18:56:51 en Chile), con el visto bueno previo y por escrito de los dos fundadores. Resultado: 12 de 12 rechazados por el motivo
> esperado y 7 de 7 controles. Se enviaron 36 transacciones: 29 aceptadas, 5 que fallaron en un ledger y 2 rechazadas al
> enviarlas, que no están en ningún ledger. El registro está en
> [`evidence/testnet/refusals/`](../evidence/testnet/refusals/) y cualquiera puede comprobarlo, sin claves ni cuenta, con
> `node ops/refusals.js --check evidence/testnet/refusals/refusals.json` (agrega `--offline` para hacerlo sin red).
> Es un prototipo con datos simulados, sin auditoría.

## Reproduce it

You need this repository and Node 22 or later. Run `npm ci --prefix relay` once.

```
node ops/refusals.js --check evidence/testnet/refusals/refusals.json             # read-only: re-check the testnet run against testnet
node ops/refusals.js --check evidence/testnet/refusals/refusals.json --offline   # the same file, without a network
node ops/refusals.js --simulate              # read-only, against the published testnet contract; no key, no account
node ops/refusals.js --plan                  # every transaction a testnet run sends
node ops/refusals.js                         # the full run, on a local network
node ops/refusals.test.js                    # offline tests, part of npm test
```

To check that the two files are the ones listed above: `sha256sum evidence/testnet/refusals/*`.

For the local network: `docker run -d -p 8000:8000 stellar/quickstart:latest --local --enable rpc`. The script reads the
contract's Wasm from testnet's ledger by its hash, checks the SHA-256 and loads it on the local network. Behind a proxy, set
`NODE_USE_ENV_PROXY=1`. To check the recorded local run without any network:
`node ops/refusals.js --check ops/test-fixtures/refusals-local.json --offline`.

## What counts

A call that fails is not enough. Each attempt names one reason and one place to stop, and any other failure (a broken
setup, too few resources, a crash) does not count. **Controls** then make the valid version of the calls on the same
setup, and the state is compared before and after the attempts.

Two deployments run the same Wasm (`1138c965…b7fee`):

- **Published:** the contract in [`evidence/testnet/contract.json`](../evidence/testnet/contract.json). Only what an
  outsider can try, with throwaway keys. None of it changes the contract.
- **Throwaway:** built by the run, with assets called `REFTEST1` and `REFTEST0`. The attempts that need the key of the relay,
  governance, an issuer or a responsible account run here, because the published deployment's keys are never used.

| # | Refusal | Attempt runs on | Reason code | Stops at |
|---|---|---|---|---|
| RF01 | Classic payment of QWATT | published | `paymentUnderfunded` | a ledger |
| RF02 | Transfer through the asset contract | published | asset contract `#10`, balance too low | simulation |
| RF03 | Exchange offer of QWATT | published | `manageSellOfferUnderfunded` | a ledger |
| RF04 | Accrual from an unauthorized account | published; throwaway | authorization | simulation; a ledger |
| RF05 | A reused statement | throwaway | `#16` | simulation |
| RF06 | A simulated batch on the live class | throwaway | `#7` | simulation |
| RF07 | An overlapping, stale or over-retiring range (4 attempts) | throwaway | `#13`, `#13`, `#14`, `#15` | simulation |
| RF08 | A frozen site (2 attempts) | throwaway | `#4` | simulation |
| RF09 | A one-key relay | throwaway | `txBadAuth` | sent, in no ledger |
| RF10 | An unauthorized retirement | published; throwaway | authorization | simulation; a ledger |
| RF11 | A mint by the locked issuer (3 attempts) | published; throwaway | authorization; `txBadAuth`; authorization | simulation; in no ledger; a ledger |
| RF12 | A replayed sequence | throwaway | `#8` | simulation |

RF01 to RF03 show that no outside account holds a unit to move. They do not show that the network forbids transfers. The
protection is that units are created and removed in the same call, and that nobody else can create them (RF11, P0, P1, C4).

> RF01 a RF03 muestran que ninguna cuenta ajena tiene una unidad que mover. No muestran que la red prohíba las
> transferencias. La protección es que las unidades se crean y se eliminan en la misma llamada, y que nadie más puede
> crearlas (RF11, P0, P1, C4).

RF11's attempt on the published asset carries no signature from the asset's administrator, and any asset on the network would refuse
it. The evidence that the published issuers are locked is control **P1**, which reads their accounts (master weight 0, no other
signer). The two attempts signed with a locked issuer's key run on the throwaway deployment.

Only what fails in a ledger has a transaction to link: RF01, RF03, RF04, RF10 and RF11. The other seven stop earlier, so
there is no transaction in a ledger to link. For six of them the result file keeps the unsigned call, and `--check` simulates it again. For
RF09 (and one attempt of RF11) the network rejects the envelope itself. The file keeps the exact unsigned envelope of every
transaction sent. `--check` recomputes each hash from it, compares each attempt's call and arguments with the ones this script
makes, and looks for the rejected envelopes on the network: they must be in no ledger, and the accounts must need the missing
signature. The rejection code, and that the envelope was really sent, come only from the run's own record.

For RF04, RF10 and RF11 the ledger only shows that the call "trapped" (`invokeHostFunctionTrapped`). The reason,
authorization, comes from the simulation made just before sending, and is kept in the run's record.

## Links

Each of the twelve has at least one link. RF01, RF03, RF04, RF10 and RF11 link to their failed transaction. The other seven
stopped before a ledger, so they link to the published record, the contract the attempt ran on (for RF02, the QWATT asset
contract) and the script; the `refusals.md` that the script wrote shows "none" for them. The result is twelve refusals, five
of them with a transaction in a ledger.

| # | Refusal | Reason | Links |
|---|---|---|---|
| RF01 | Classic payment of QWATT | `paymentUnderfunded`: the account holds no QWATT to pay with | failed transaction on the published QWATT asset [`99d26d57…`](https://stellar.expert/explorer/testnet/tx/99d26d57e8731c0bd6b3da0e22af97cbadf4fb948422ea4a30b56cf29033d037), ledger 6494239 |
| RF02 | Transfer through the asset contract | asset contract `#10`, balance too low | [record](../evidence/testnet/refusals/refusals.md) · [QWATT asset contract](https://stellar.expert/explorer/testnet/contract/CCDNNKEGGJDX5V3CQCYVTVO5YTRSYAMR7SMGWW6HMRH2VHUQBBH3GR5G) · [script](../ops/refusals.js) |
| RF03 | Exchange offer of QWATT | `manageSellOfferUnderfunded`: the account holds no QWATT to offer | failed transaction on the published QWATT asset [`18b3c728…`](https://stellar.expert/explorer/testnet/tx/18b3c728802e77b9eb04c614a484c1d12d2bd141acee817cdfcffd0d81284f1c), ledger 6494240 |
| RF04 | Accrual from an unauthorized account | authorization refused (from the simulation; the ledger shows only `trapped`) | failed transaction on the throwaway deployment [`e86af29a…`](https://stellar.expert/explorer/testnet/tx/e86af29aea81f87d2b343def1f444ea18a6216de8dfe313d929fd6f644b39c1a), ledger 6494261 |
| RF05 | A reused statement | `#16` DuplicateStatement | [record](../evidence/testnet/refusals/refusals.md) · [throwaway contract](https://stellar.expert/explorer/testnet/contract/CC3M6WD67U732DKTE6UZJCTMRKRQ3TGKGGBN57GRJSVVTHYAGJAOESG6) · [script](../ops/refusals.js) |
| RF06 | A simulated batch on the live class | `#7` LevelMismatch | [record](../evidence/testnet/refusals/refusals.md) · [throwaway contract](https://stellar.expert/explorer/testnet/contract/CC3M6WD67U732DKTE6UZJCTMRKRQ3TGKGGBN57GRJSVVTHYAGJAOESG6) · [script](../ops/refusals.js) |
| RF07 | An overlapping, stale or over-retiring range | `#13` RangeOverlap (twice), `#14` RangeGap, `#15` OverRetire | [record](../evidence/testnet/refusals/refusals.md) · [throwaway contract](https://stellar.expert/explorer/testnet/contract/CC3M6WD67U732DKTE6UZJCTMRKRQ3TGKGGBN57GRJSVVTHYAGJAOESG6) · [script](../ops/refusals.js) |
| RF08 | A frozen site | `#4` SiteFrozen (twice) | [record](../evidence/testnet/refusals/refusals.md) · [throwaway contract](https://stellar.expert/explorer/testnet/contract/CC3M6WD67U732DKTE6UZJCTMRKRQ3TGKGGBN57GRJSVVTHYAGJAOESG6) · [script](../ops/refusals.js) |
| RF09 | A one-key relay | `txBadAuth` | [record](../evidence/testnet/refusals/refusals.md) · [throwaway contract](https://stellar.expert/explorer/testnet/contract/CC3M6WD67U732DKTE6UZJCTMRKRQ3TGKGGBN57GRJSVVTHYAGJAOESG6) · [script](../ops/refusals.js) |
| RF10 | An unauthorized retirement | authorization refused (from the simulation; the ledger shows only `trapped`) | failed transaction on the throwaway deployment [`7decfea8…`](https://stellar.expert/explorer/testnet/tx/7decfea8276b75bd2e0360b49ac580a94f0d04829fb7dd0e65427000d8e07b18), ledger 6494262 |
| RF11 | A mint by the locked issuer | authorization refused (from the simulation; the ledger shows only `trapped`) | failed transaction on the throwaway deployment [`a28584ad…`](https://stellar.expert/explorer/testnet/tx/a28584ada96d95e10456265f4cd22a6f40aa25bf3223e4a70952ce675ffd02fa), ledger 6494263 |
| RF12 | A replayed sequence | `#8` SeqReplay | [record](../evidence/testnet/refusals/refusals.md) · [throwaway contract](https://stellar.expert/explorer/testnet/contract/CC3M6WD67U732DKTE6UZJCTMRKRQ3TGKGGBN57GRJSVVTHYAGJAOESG6) · [script](../ops/refusals.js) |

> En RF04, RF10 y RF11 el ledger solo muestra que la llamada falló ("trapped"). El motivo, la autorización, sale de la
> simulación hecha justo antes de enviar. En la tabla, cinco rechazos enlazan a su transacción
> fallida; los otros siete, al registro publicado, al contrato y al script.

## What the testnet run sent

The plan is **36 transactions**: 29 accepted, 5 that fail in a ledger and 2 refused when sent. The run sent exactly those, plus
one friendbot request, and used eight throwaway accounts. The script refuses to send a step that is not in this list, or the
same step twice.

- **On the published QWATT asset, 4:** two outsider accounts accepted QWATT, the payment (RF01), the offer (RF03), and the two
  accounts stopped accepting it. The published contract itself received simulations only.
- **On the throwaway deployment, 31:** setup, five attempts, the controls, and an offer to acquire units that was cancelled.
- **To create the accounts, 1.**

`--network testnet` also needs `--i-have-approval <commit>`, and the script must be identical to that commit. Mainnet is always
refused, by name and by network passphrase. The result file is written before each transaction is sent and again after its
result, so a run that is cut short still leaves its record, marked incomplete. A testnet run does not overwrite an earlier record. Keys are made in memory and never printed or written; the script refuses to save a
file that contains one.

## Limits

- This is one run on testnet, made by the team with its own script. It is not an audit or an outside review.
- `--simulate` also asks the published contract for RF05, RF06 (mirrored), RF07 and RF12 without signatures. These are extra
  and not counted. RF08 cannot be asked there, because no published site is frozen.
- The network accepts an **offer to acquire** the asset, since the issuers carry no authorization flag. It cannot fill,
  because no account holds a unit. The run records this as an observation, not as a refusal.
- Testnet is reset from time to time. After a reset the links stop working, and only the offline check of a result file still
  works.
- The statement and batch hashes on the throwaway deployment are hashes of labels, not real statements.
