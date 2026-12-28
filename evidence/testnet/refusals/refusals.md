# The twelve refusals · Stellar testnet

2026-12-28T21:53:58.704Z · Wasm sha256 `1138c96563ea66781fe65acc0c8306ae9b95ec25e3fae703db4c7515c50b7fee` · simulated data, prototype, not audited

**12 of 12 refused for the expected reason · 12 de 12 rechazados por el motivo esperado.**

- Published deployment: [`CDF2DG5BZPX2PNSJNVCAW7DZPFR6NV6WM5BKDUSY5Q5COGZBDIPDFTCF`](https://stellar.expert/explorer/testnet/contract/CDF2DG5BZPX2PNSJNVCAW7DZPFR6NV6WM5BKDUSY5Q5COGZBDIPDFTCF)
- Throwaway deployment of the same Wasm, assets REFTEST1 and REFTEST0: [`CC3M6WD67U732DKTE6UZJCTMRKRQ3TGKGGBN57GRJSVVTHYAGJAOESG6`](https://stellar.expert/explorer/testnet/contract/CC3M6WD67U732DKTE6UZJCTMRKRQ3TGKGGBN57GRJSVVTHYAGJAOESG6)

| Refusal | Runs on | Attempt | Reason code | Where it stopped | Transaction | Result |
|---|---|---|---|---|---|---|
| RF01 Classic payment of QWATT / Pago clásico de QWATT | published | an outsider that accepts QWATT pays 1 QWATT to another account | paymentUnderfunded | failed in ledger 6494239 | [`99d26d57e873…`](https://stellar.expert/explorer/testnet/tx/99d26d57e8731c0bd6b3da0e22af97cbadf4fb948422ea4a30b56cf29033d037) | REFUSED_AS_EXPECTED |
| RF02 Transfer through the asset contract / Transferencia por el contrato del activo | published | an outsider moves 1 unit from the contract to itself | asset contract #10 (balance too low) | simulation at ledger 6494237, never sent | none | REFUSED_AS_EXPECTED |
| RF03 Exchange offer of QWATT / Oferta de QWATT en el mercado de la red | published | an outsider offers 1 QWATT for test lumens | manageSellOfferUnderfunded | failed in ledger 6494240 | [`18b3c728802e…`](https://stellar.expert/explorer/testnet/tx/18b3c728802e77b9eb04c614a484c1d12d2bd141acee817cdfcffd0d81284f1c) | REFUSED_AS_EXPECTED |
| RF04 Accrual from an unauthorized account / Acumulación desde una cuenta no autorizada | published | the next valid accrual, signed for the relay with an outsider's key | authorization refused | simulation at ledger 6494237, never sent | none | REFUSED_AS_EXPECTED |
| RF04 | throwaway | the same, sent to a ledger | authorization refused | failed in ledger 6494261 | [`e86af29aea81…`](https://stellar.expert/explorer/testnet/tx/e86af29aea81f87d2b343def1f444ea18a6216de8dfe313d929fd6f644b39c1a) | REFUSED_AS_EXPECTED |
| RF05 A reused statement / Una constancia reutilizada | throwaway | the next range, with a statement that is already recorded | contract #16 DuplicateStatement | simulation at ledger 6494260, never sent | none | REFUSED_AS_EXPECTED |
| RF06 A simulated batch on the live class / Un lote simulado en la clase de datos medidos | throwaway | a level A0 (simulated) batch on a site of the live class | contract #7 LevelMismatch | simulation at ledger 6494260, never sent | none | REFUSED_AS_EXPECTED |
| RF07 An overlapping, stale or over-retiring range / Un rango superpuesto, ya usado o mayor que lo acumulado | throwaway | a range inside the recorded one | contract #13 RangeOverlap | simulation at ledger 6494260, never sent | none | REFUSED_AS_EXPECTED |
| RF07 | throwaway | the recorded range again, with a new statement | contract #13 RangeOverlap | simulation at ledger 6494260, never sent | none | REFUSED_AS_EXPECTED |
| RF07 | throwaway | a range that leaves a gap after the last one | contract #14 RangeGap | simulation at ledger 6494260, never sent | none | REFUSED_AS_EXPECTED |
| RF07 | throwaway | a range 1 Wh longer than what was accrued | contract #15 OverRetire | simulation at ledger 6494260, never sent | none | REFUSED_AS_EXPECTED |
| RF08 A frozen site / Un sitio congelado | throwaway | a statement on a frozen site | contract #4 SiteFrozen | simulation at ledger 6494260, never sent | none | REFUSED_AS_EXPECTED |
| RF08 | throwaway | an accrual on a frozen site | contract #4 SiteFrozen | simulation at ledger 6494260, never sent | none | REFUSED_AS_EXPECTED |
| RF09 A one-key relay / Un relé con una sola clave | throwaway | the relay accrues with one of its two keys | txBadAuth | refused when sent, in no ledger | none | REFUSED_AS_EXPECTED |
| RF10 An unauthorized retirement / Un registro no autorizado | published | the next valid range, signed for the site's responsible account with an outsider's key | authorization refused | simulation at ledger 6494237, never sent | none | REFUSED_AS_EXPECTED |
| RF10 | throwaway | the same, sent to a ledger | authorization refused | failed in ledger 6494262 | [`7decfea8276b…`](https://stellar.expert/explorer/testnet/tx/7decfea8276b75bd2e0360b49ac580a94f0d04829fb7dd0e65427000d8e07b18) | REFUSED_AS_EXPECTED |
| RF11 A mint by the locked issuer / Una emisión del emisor bloqueado | published | an outsider asks the QWATT asset contract for new units, with no signature from its administrator (control P1 reads the issuers' lock) | authorization refused | simulation at ledger 6494237, never sent | none | REFUSED_AS_EXPECTED |
| RF11 | throwaway | the locked issuer pays 1 unit, signed with its own key | txBadAuth | refused when sent, in no ledger | none | REFUSED_AS_EXPECTED |
| RF11 | throwaway | a mint signed with the locked issuer's key | authorization refused | failed in ledger 6494263 | [`a28584ada96d…`](https://stellar.expert/explorer/testnet/tx/a28584ada96d95e10456265f4cd22a6f40aa25bf3223e4a70952ce675ffd02fa) | REFUSED_AS_EXPECTED |
| RF12 A replayed sequence / Una secuencia repetida | throwaway | a sequence number that was already accrued | contract #8 SeqReplay | simulation at ledger 6494260, never sent | none | REFUSED_AS_EXPECTED |

RF01 to RF03 show that no outside account holds a unit to move. They do not show that the network forbids transfers. The protection is that units are created and removed in the same call, and that nobody else can create them (RF11, P0, P1, C4).

RF01 a RF03 muestran que ninguna cuenta ajena tiene una unidad que mover. No muestran que la red prohíba las transferencias. La protección es que las unidades se crean y se eliminan en la misma llamada, y que nadie más puede crearlas (RF11, P0, P1, C4).

## Controls

- PASS **P1** the published relay account needs both keys and both published issuers are locked (read from their accounts)
- PASS **P0** the attempts changed nothing in the published contract, and the outsiders held 0 QWATT (identical before and after; held 0 and 0)
- PASS **C0** the refused attempts changed nothing: sites, contract balances, the outsider's balance (identical before and after)
- PASS **C1** the next accrual, signed with both relay keys, is accepted (SUCCESS)
- PASS **C2** the next range, with a new statement and the responsible account's signature, is accepted (SUCCESS)
- PASS **C3** once governance unfreezes the site, it accepts a statement (SUCCESS, SUCCESS)
- PASS **C4** nothing is left outstanding: the contract and the outsider hold 0 (0, 0, 0)

## Observations (not counted)

- An offer to acquire units on the network's exchange: SUCCESS. The network accepts it, because the issuers set no authorization flag. It cannot fill, since no account holds a unit. The run cancelled it.

Transactions sent: 36. The JSON file lists each one.
