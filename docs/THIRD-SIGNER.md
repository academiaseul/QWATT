# Third signer — what we ask of you

A one-page brief for the signer from outside the QWATT team. Thank you for holding the third key.
Everything below happens on Stellar **testnet** only: no real funds, nothing on mainnet. The QWATT
testnet asset is not electricity, not an investment, not a security, not a renewable energy
certificate and not a carbon credit.

The first part is for Instaward #2 (from Mon 14 Dec 2026). The Instaward #1 brief follows, kept as
history: its steps still say how the key is made, backed up and used, but its dates are past.

## Instaward #2

**Who (14 Dec 2026).** The third signer for Instaward #2 is the holder of the Instaward #1 third key,
`GCA6…MBSD`. A founder confirmed this on Mon 14 Dec. The key itself is confirmed by voice on a call
before the ceremony. The drill check of the third signer's computer (`docs/DRILLS.md`, A5) was planned
for the evening of Mon 14 Dec; the drill has moved, so that check is now the evening before it.

### What your key does

Your key is one of three signers on two testnet accounts. It is the same key, `qwatt-third`, on
both. No single key, yours included, can send a transaction for either account.

- **The governance account of the qwatt-issuance contract.** Three keys of weight 1: the two
  founders' and yours. Master key weight 0, thresholds 2/2/3 (low 2, medium 2, high 3). Any two
  keys can register a site, freeze or unfreeze one, pause or unpause the contract, or rotate the
  relay (the two-key account that records energy in the contract). The founders normally sign these
  together. You co-sign with one founder only when needed, for example when the other cannot be
  reached. Adding, removing or replacing a signer, or changing a threshold, needs all three keys.
  Governance cannot record energy (only the relay can), and the contract cannot be upgraded.
- **The new anchoring account** (anchor format v2: no marker payment). The same arrangement as in
  Instaward #1 (below): the proposer, the verifier and you, weight 1 each, master weight 0,
  thresholds 2/2/3. Your role is the stand-in: if the verifier is down, an anchor is
  **proposer + third**, and the public reconciliation marks it STAND-IN. Changing a signer needs
  all three keys.

### Dates

| When | What |
|---|---|
| Any time now | The founders set up the new anchoring account with `anchor/setup-account.js` (`docs/RUNBOOK.md`, *Instaward #2: anchoring account v2*). The ceremony does not create it. Your public key goes into it as one of its three signers. Before they set it up, you read your public key once more to both founders on a short call (step 2 there). The setup needs no signature from you. |
| Sat 19 or Sun 20 Dec (it was not ready on Thu 17 Dec; the drill on Fri 18 Dec ran late) | The ceremony. Your public key goes into the governance account at its first step. Nothing in the ceremony needs your signature. |
| Fri 18 Dec (it does not move) | Stand-in drill, about 45 minutes of your time, between about 09:45 and 10:45 Chile time (your step is at about 10:00; the run starts at 08:00), on a throwaway rehearsal account on testnet, never on an account a run depends on (`docs/DRILLS.md`). The evening before, a short check of your computer with a founder on a call (A5 there). |
| Through Tue 12 Jan 2027 (Day 30) | Instaward #2 runs to its end. Stay reachable. |

There is no Stellar testnet reset in December. Stellar took the 16 Dec reset off its calendar on 24 Nov,
and the Instaward #1 accounts still exist.

### What we ask

1. **Confirm your public key by voice** on a call with a founder, before the ceremony and before any
   account with your key is set up. `stellar keys address qwatt-third` prints it. Read its first
   and last four characters to the founder on that call. If you still
   hold the Instaward #1 key, it is `GCA6IH2O4N3UOCLTEBEFQ6DA4Y4367G6SWRUTE47Y7VGBHIV64BAMBSD`
   (`GCA6…MBSD`). If you do not, make a new one (steps 2 to 4 below) and send only the new public
   key. It then replaces `GCA6…MBSD` everywhere, before either account exists.
2. **Keep a tested paper backup.** The backup of `GCA6…MBSD` restored the right key on Fri 6 Nov
   2026. A new key's backup is tested before the ceremony: restore it from paper as in step 5 below,
   check that `stellar keys address qwatt-third-restored` prints the same `G…` line, then
   `stellar keys rm qwatt-third-restored`.
3. **Stay reachable through Tue 12 Jan 2027 (Day 30):** for a stand-in anchor (it works as in
   step 6 below, with the `anchor.json`, feed URL and commit the founders send you), for a
   governance action when a founder cannot be reached, and for any change of signers.
4. **Never send a secret key or the recovery words** to anyone, the founders included. Only the
   `G…` line and signed envelopes leave your computer, and both are public.
5. **Sign nothing else** unless both founders confirm it to you by voice. If you lose the key, or
   someone else may have seen the recovery words, tell both founders at once.

A governance co-signature: the founders send you the transaction file and read its hash to you by
voice. `stellar tx hash --network testnet < <file>` must print the same hash. Then
`stellar tx sign --sign-with-key qwatt-third --network testnet < <file> > signed.xdr` prints the
same hash again (`Signing transaction: …`). Send `signed.xdr` back to both founders: it is public
data.

> **Resumen (Instaward #2).** Tu clave `qwatt-third` es una de las tres firmantes de dos cuentas en
> Stellar testnet. En la cuenta de gobierno del contrato qwatt-issuance (2 de 3, umbrales 2/2/3)
> firmas con un fundador solo si hace falta: registrar un sitio, congelar, pausar o cambiar el
> relé; cambiar firmantes requiere las tres claves. En la nueva cuenta de anclaje (formato v2,
> 2 de 3) eres el suplente si el verificador está caído; los fundadores la crean con
> `anchor/setup-account.js`, no en la ceremonia. No hay reinicio de testnet en diciembre.
> Ceremonia: sábado 19 o domingo 20 dic (no estuvo lista el jueves 17; el simulacro del viernes
> terminó tarde). Simulacro del suplente: viernes 18 dic, tu paso a las ~10:00 (no se mueve).
> Te pedimos: confirmar tu clave pública por voz antes de la ceremonia, y de nuevo a los dos
> fundadores, por llamada, antes de que creen la cuenta de anclaje,
> guardar un respaldo en papel ya probado, estar disponible hasta el martes 12 ene 2027
> (día 30) y nunca enviar tu clave secreta ni tus palabras de respaldo a nadie. Solo testnet, sin
> fondos reales.

## Instaward #1 (19 Oct – 17 Nov 2026), kept as history

In Instaward #1 the QWATT testnet asset was used only as the anchoring vehicle.

### What your key does

The anchoring account has three signers of weight 1: the proposer service, the independent
verifier service, and you. Its master key has weight 0 and its thresholds are 2/2/3 (low 2,
medium 2, high 3):

- no single key, yours included, can send any transaction for the account;
- any two keys can anchor a batch. In normal operation the proposer and the verifier do it and
  you are never asked to sign;
- adding, removing or replacing a signer, or changing a threshold, needs all three keys. Your key
  is therefore part of every change to who can sign;
- if the verifier is down, a stand-in anchor is always **proposer + third**: you run the same
  verifier code against the public feed and co-sign. The public reconciliation marks it STAND-IN;
  any other pair counts as BROKEN.

### Steps

The stellar-cli command forms below are to confirm with stellar-cli 28.1.0 (founder step 0); the
founders send this brief once they have checked them on that release.

1. **Install stellar-cli 28.1.0** from the official `stellar/stellar-cli` release on GitHub, and
   check the SHA-256 published with the release. `stellar version --only-version` must print
   `28.1.0`.
2. **Generate your key on your own computer:** `stellar keys generate qwatt-third`. No `--fund` is
   needed: your key is a signer, not an account.
3. **Send only the public key:** `stellar keys address qwatt-third` prints one line that starts with
   `G`. Email only that line to both founders, then confirm its first and last four characters with
   them by voice. The only other thing that ever leaves your computer is the signed drill envelope
   of step 5, which is public too.
4. **Paper backup, once:** `stellar keys secret qwatt-third --phrase` prints 24 recovery words.
   Write them on paper and keep the paper offline. Never photograph them, type them into a website
   or a wallet, paste them into a chat or send them to anyone, the founders included. Then close the
   terminal window: `clear` alone can leave the words in the window's scrollback.
5. **Backup drill, once, before the anchoring account is created.** The founders email you
   `drill.xdr`, an unsigned throwaway transaction for a throwaway testnet account.
   - Restore your key from the paper into a separate identity: run `stellar keys add
     qwatt-third-restored` and type the 24 words at its interactive prompt, never on the command
     line.
   - `stellar keys address qwatt-third-restored` must print the same `G…` line you sent. If it does
     not, stop and tell both founders: the backup does not restore your key, and a new key is needed
     before the real account exists.
   - `stellar tx sign drill.xdr --sign-with-key qwatt-third-restored --network testnet` prints one
     line, the signed envelope. Email that line back to both founders; it is public data.
   - `stellar keys rm qwatt-third-restored`.
6. **Instaward #1: be reachable through Day 30 (Tue 17 Nov).** Before the run the founders run one
   stand-in drill (proposer + third) and will ask you to co-sign it. When they confirm by voice that the verifier
   service is stopped and a proposal is published, you run, on your own computer (Node.js 24 and a
   copy of the repository at the commit they name, `npm ci --prefix anchor`):
   - `node anchor/verifier.js --stand-in --feed <public feed URL> --config anchor.json --sign-with-key qwatt-third --state ./stand-in-state`
     with the `anchor.json` and feed URL the founders send you (public values). It runs the verifier's
     checks once and co-signs the published proposal only if everything matches; the envelope must
     already carry the proposer's signature and no other, so the anchor is proposer + third. It prints
     `anchored` and exits 0, or prints why not and exits 1. Send the founders that printed line.
   - It never asks for your recovery words and never serves anything; `./stand-in-state` holds only
     its own decision log (public data).
7. **A lost key, or recovery words that someone else may have seen:** tell both founders at once.
8. **Sign nothing else** unless both founders confirm it to you by voice.

> **Resumen (Instaward #1).** Eres el firmante externo al equipo: una de las tres claves de la cuenta
> de anclaje en Stellar testnet. Ninguna clave sola puede enviar transacciones; dos claves anclan; cambiar
> firmantes o umbrales requiere las tres. Instala stellar-cli 28.1.0 desde la publicación oficial,
> genera tu clave en tu propio computador (`stellar keys generate qwatt-third`) y envía solo la
> clave pública (`stellar keys address qwatt-third`, la línea que empieza con `G`) a los dos
> fundadores; confírmala por voz. Escribe las 24 palabras de respaldo en papel, sin fotos ni chats.
> Una vez, antes de crear la cuenta, restaura la clave desde el papel y firma la transacción de
> prueba `drill.xdr`. No firmes nada más sin la confirmación por voz de ambos fundadores, y avisa de
> inmediato si pierdes la clave.
