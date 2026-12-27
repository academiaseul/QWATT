# The twelve refusals (Instaward #2, Deliverable 3)

**Status (27 Dec 2026): NOT yet run on testnet.** The testnet run sends transactions, so it waits for both founders'
written approval. What exists today:

| What | State |
|---|---|
| Full run on a local standalone network | Done, twice, with the same result: 12 of 12 refused for the expected reason, 7 of 7 controls. Not testnet. |
| Read-only simulations against the published testnet contract | Done on 27 Dec 2026: 4 of 4 counted attempts and 6 of 6 extra ones, no transaction sent |
| Full run on Stellar testnet | **NOT RUN.** There are no testnet links to show yet |

Prototype, simulated data, not audited.

> **Resumen.** Los doce rechazos todavía **no se han corrido en testnet**: esa corrida envía transacciones y espera el visto
> bueno escrito de los dos fundadores. Sí corrieron completos en una red local, dos veces (12 de 12 por el motivo esperado),
> y las simulaciones de solo lectura contra el contrato publicado en testnet dieron el motivo esperado, sin enviar nada.

## Reproduce it

You need this repository and Node 22 or later. Run `npm ci --prefix relay` once.

```
node ops/refusals.js --simulate              # read-only, against the published testnet contract; no key, no account
node ops/refusals.js --plan                  # every transaction a testnet run would send
node ops/refusals.js                         # the full run, on a local network
node ops/refusals.js --check <file>          # read-only: re-check a result file against its network
node ops/refusals.js --check <file> --offline
node ops/refusals.test.js                    # offline tests, part of npm test
```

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

**Links, once the run is published.** Each of the twelve gets at least one link. RF01, RF03, RF04, RF10 and RF11 link to
their failed transaction. The other seven link to the published record, the contract the attempt ran on (for RF02, the
QWATT asset contract) and the script. The table of links goes on this page after the run; the `refusals.md` that the
script writes shows "none" for those seven.
So the result is twelve refusals, five of them with a transaction in a ledger, and never "twelve transactions".

> En RF04, RF10 y RF11 el ledger solo muestra que la llamada falló ("trapped"). El motivo, la autorización, sale de la
> simulación hecha justo antes de enviar. Cinco rechazos enlazan a su transacción; los otros siete, al registro publicado,
> al contrato y al script.

## What a testnet run would send

**36 transactions**: 29 accepted, 5 that fail in a ledger and 2 refused when sent. Plus one friendbot request, and eight
throwaway accounts. The script refuses to send a step that is not in this list, or the same step twice.

- **On the published QWATT asset, 4:** two outsider accounts accept QWATT, the payment (RF01), the offer (RF03), and the two
  accounts stop accepting it. The published contract itself receives simulations only.
- **On the throwaway deployment, 31:** setup, five attempts, the controls, and an offer to acquire units that is cancelled.
- **To create the accounts, 1.**

`--network testnet` also needs `--i-have-approval <commit>`, and the script must be identical to that commit. Mainnet is always
refused, by name and by network passphrase. The result file is written before each transaction is sent and again after its
result, so a run that is cut short still leaves its record, marked incomplete. A testnet run does not overwrite an earlier record. Keys are made in memory and never printed or written; the script refuses to save a
file that contains one.

## Limits

- `--simulate` also asks the published contract for RF05, RF06 (mirrored), RF07 and RF12 without signatures. These are extra
  and not counted. RF08 cannot be asked there, because no published site is frozen.
- The network accepts an **offer to acquire** the asset, since the issuers carry no authorization flag. It cannot fill,
  because no account holds a unit. The run records this as an observation, not as a refusal.
- Testnet is reset from time to time. After a reset, only the offline check of a result file still works.
- The statement and batch hashes on the throwaway deployment are hashes of labels, not real statements.
