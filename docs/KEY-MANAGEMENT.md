# Key management: what went wrong and how we fixed it

*Instawards Chile, sprint #1 (19 Oct – 17 Nov 2026). Stellar testnet only.*

Two key problems happened during this sprint. Both are already in the changelog; this page puts
them in one place, with what we changed so they do not happen again.

## 1. The August treasury key was lost

**What happened.** In the August hackathon prototype, the testnet treasury key lived in browser
storage. A second testnet genesis on 24 Aug overwrote that storage, and the key was gone. Nothing of
value was lost (testnet only), but we could no longer move the asset of the first genesis.

**How we resolved it.** Deviation DV-10 ([PR #57](https://github.com/academiaseul/QWATT/pull/57))
moved the run to the QWATT asset of 24 Aug, whose treasury key Jay holds. The run account used that
asset from the start.

**What changed for good.**
- No key is created or kept in a browser. Every key is created with stellar-cli on the machine that
  uses it, and the site never asks for, stores or shows a secret key.
- Every key has a paper backup. On Fri 6 Nov all three holders restored their key from paper and
  signed one throwaway transaction
  ([`b5726893…`](https://stellar.expert/explorer/testnet/tx/b572689383e4a410ee400192e4f8c540704d4295f1d7e0c72f57f6197ef93c5e)),
  before the run account was created.
- The asset marker that needs an unlocked treasury goes away in the next design (agreement D1), so
  there is no treasury key left to lose.

## 2. The third signer arrived late

**What happened.** The plan was a signer from outside the team, named at kickoff. Our week 1 and
week 2 changelogs said the signer was confirmed and then chosen, but no key had arrived. The key we
use came from a signer found in week 3; it arrived on Thu 5 Nov, four days late. A deviation we
promised for Sun 1 Nov was not written. We said so in the week 3 changelog.

**How we resolved it.**
- Both founders confirmed the signer's public key by voice, and it was written into the freeze
  ([PR #56](https://github.com/academiaseul/QWATT/pull/56)).
- Diego confirmed in writing that the signer does not work for QWATT, depends on neither founder and
  has no role in the sprint.
- The run account was created on Fri 6 Nov with all three keys: weight 1 each, master key weight 0,
  thresholds 2/2/3. No single key can send anything; any change of signers needs all three.
- The run moved from Sat 7 to Mon 9 Nov (DV-11) instead of starting without the third key.

**Result.** The 7-day run anchored 168 of 168 batches, each with two signatures, and no key was
lost or exposed.

**What changed for good.**
- The third signer is named, with a public key confirmed by voice, **before** a sprint starts, not
  during it.
- A changelog says "confirmed" only when the public key is in hand.
- The signer has a one-page brief ([THIRD-SIGNER.md](THIRD-SIGNER.md)) and a stand-in role if the
  verifier is down.

## Check of the second treasury key (2 Dec 2026)

During the 1 December drill the 24 August treasury key (`GCR3…SWGN`, the account that funded the
Instaward #1 anchoring account) was not on any computer, as intended: the guide removes it after each
use. On 2 December Jay Kim restored it from his paper backup (a secret key; it has no word phrase),
`stellar keys address` printed `GCR3JGVRQ37BG6GV22PT4IDSXBDVMLBBE36ZJTT7PBOB3HXXY6KZSWGN`, and the key
was removed again. The backup exists and restores the right key. No key was typed anywhere else.

## Instaward #2 key register

*Instaward #2 (Mon 14 Dec 2026 – Tue 12 Jan 2027). Stellar testnet only.* Only public keys go in this
table. A key is not an account: the testnet reset of Wed 16 Dec deletes the accounts, not the keys.
Days 1–2 are Mon 14 and Tue 15 Dec. The ceremony follows the reset: Thu 17 Dec planned, Fri 18 Dec
fallback. Each holder adds their public key, once confirmed by voice, and the date their paper backup
restored the same key.

| Key | Holder | Where it lives | Public key | Paper backup tested |
|---|---|---|---|---|
| Governance 1 of 3 | Jay | own computer, stellar-cli identity | made on Days 1–2 | to do |
| Governance 2 of 3 | Diego | own computer, stellar-cli identity | made on Days 1–2 | to do |
| Governance 3 of 3 | the third signer (off-team) | own computer, stellar-cli identity `qwatt-third`: the same key as the anchoring third | `GCA6IH2O4N3UOCLTEBEFQ6DA4Y4367G6SWRUTE47Y7VGBHIV64BAMBSD` (Instaward #1 third), to reconfirm by voice | Fri 6 Nov 2026 (backup drill, `b5726893…`). A new key: to do |
| Relay proposer | Diego | proposer host, stellar-cli identity `qwatt-relay-proposer` of user `qwatt` | made on Days 1–2 | to do |
| Relay verifier | Jay | verifier host (Jay's PC), stellar-cli identity `qwatt-relay-verifier` of user `qwatt` | made on Days 1–2 | to do |
| Anchoring proposer | Diego | proposer host, stellar-cli identity `qwatt-proposer` of user `qwatt` | `GDGTDIZGF5PY5UZHWLLRIF7O3VYR5ZSYBKG5GZOBNOCL7PC44IRQQT5T` | Fri 6 Nov 2026 (backup drill, `b5726893…`) |
| Anchoring verifier | Jay | verifier host (Jay's PC), stellar-cli identity `qwatt-verifier` of user `qwatt` | `GAJCK4PA3CFEZNQD3TLVWWSMHIXGIBV33SIYWZM6CUTMLH7LQKKSYI3U` | Fri 6 Nov 2026 (backup drill, `b5726893…`) |
| Anchoring third | the third signer | own computer, `qwatt-third`: the same key as governance 3 of 3 | `GCA6…MBSD`, to reconfirm by voice | as governance 3 of 3 |
| Deployer | to name | own computer, stellar-cli identity | made on Days 1–2 | to do (needed until ceremony step 6 deploys the contract) |
| QWATT issuer | to name | own computer, stellar-cli identity | made on Days 1–2 | to do (needed until ceremony step 9 locks it) |
| QWA0SIM issuer | to name | own computer, stellar-cli identity | made on Days 1–2 | to do (needed until ceremony step 10 locks it) |
| Flow A responsible party (shared roof) | to name | own computer: Freighter, or a stellar-cli identity | made on Days 1–2 | to do, by its owner |
| Flow B responsible party (billing check) | to name | own computer: Freighter, or a stellar-cli identity | made on Days 1–2 | to do, by its owner |
| Flow C responsible party (self-generation) | to name | own computer: Freighter, or a stellar-cli identity | made on Days 1–2 | to do, by its owner |
| The relay's site responsible party | to name | own computer: Freighter, or a stellar-cli identity | made on Days 1–2 | to do, by its owner |

- The two issuers are locked at the ceremony (master weight 0, no signers). After that their keys can
  sign nothing, so their backups matter only until then.
- Governance registers the relay's site with a responsible party too, so that key is in the table.
- Not in the table: the master keys of the governance and relay accounts, and the key that sets up the
  new anchoring account. Each signs only its own account's setup (ceremony steps 1 and 2; the anchoring
  account's setup), which sets its weight to 0. After that it can sign nothing for that account.
- The relay steps on the hosts: `ops/deploy/instaward-2/README.md`. The third signer's brief:
  [THIRD-SIGNER.md](THIRD-SIGNER.md).

### Freighter

Freighter is the person's own wallet extension, not a qwatt.org page. The rule of section 1 covers
the keys QWATT runs on (governance, relay, anchoring, deployer, issuers): they are made with stellar-cli
and never kept in a browser. It also covers every qwatt.org page: no qwatt.org page creates, asks for
or stores a key. The retire page (`constancia.html`) only asks Freighter to sign one prepared
transaction, and never sees the key. A flow's responsible party may keep their own key in Freighter,
or sign with stellar-cli instead (`stellar tx sign`, then paste the signed transaction into the page).
A key kept in Freighter is backed up by its owner, with Freighter's own recovery words. QWATT never
asks for them.

## Still open

The stand-in drill and the kill tests did not run before the Instaward #1 start. They are planned for
Tue 15 Dec 2026, on a throwaway rehearsal account on testnet ([DRILLS.md](DRILLS.md)).
