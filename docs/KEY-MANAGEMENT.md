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
- No key QWATT runs on (governance, relay, anchoring, deployer, issuers) is created or kept in a
  browser. Each is created with stellar-cli on the machine that uses it, and the site never asks for,
  stores or shows a secret key. A site's responsible party (a flow's, or the relay's site's) may keep
  their own key in Freighter: see [Freighter](#freighter) below.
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
- The third signer is named, with a public key confirmed by voice, **before** any account or
  contract that needs the key is set up. In Instaward #2 the signer was named on Day 1, not before
  the sprint: on Mon 14 Dec Jay confirmed that the third signer is the holder of the Instaward #1
  third key (`GCA6…MBSD`). The key is to be confirmed by voice that evening, at the drill check of
  the third signer's computer ([DRILLS.md](DRILLS.md) A5), before any account with it is set up.
  That check had not happened yet when this was written.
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
table. There is no testnet reset in December: Stellar took the 16 Dec reset off its calendar on 24 Nov.
The ceremony is on Thu 17 Dec only if, before it, the texts are corrected, approval A-2 and the Token
Policy are signed by both founders, the keys are backed up, and `scripts/rehearse-local.sh` passes on
the final commit. Otherwise it is on Fri 18 Dec. So the keys are made on Wed 16 or Thu 17 Dec, before
the ceremony. The stand-in drill follows the ceremony: Fri 18 Dec, or Mon 21 Dec if the ceremony moves
([DRILLS.md](DRILLS.md)). Nothing merges to `main` during the drill. Each holder adds their public key,
once confirmed by voice, and the date their paper backup restored the same key. The deployer, issuer
and flow keys and the relay's site key are new keys, each separate from the governance, relay and
anchoring keys.

| Key | Holder | Where it lives | Public key | Paper backup tested |
|---|---|---|---|---|
| Governance 1 of 3 | Jay | own computer, stellar-cli identity | to make: Wed 16 or Thu 17, before the ceremony | to do |
| Governance 2 of 3 | Diego | own computer, stellar-cli identity | to make: Wed 16 or Thu 17, before the ceremony | to do |
| Governance 3 of 3 | the third signer (off-team): the holder of the Instaward #1 third key, confirmed by Jay on Mon 14 Dec | own computer, stellar-cli identity `qwatt-third`: the same key as the anchoring third | `GCA6IH2O4N3UOCLTEBEFQ6DA4Y4367G6SWRUTE47Y7VGBHIV64BAMBSD` (Instaward #1 third), to confirm by voice on a call before the ceremony (planned for the drill check of Mon 14 Dec evening, which moved with the drill) | Fri 6 Nov 2026 (backup drill, `b5726893…`). A new key: to do |
| Relay proposer | Diego | proposer host, stellar-cli identity `qwatt-relay-proposer` of user `qwatt` | to make: Wed 16 or Thu 17, before the ceremony | to do |
| Relay verifier | Jay | verifier host (Jay's PC), stellar-cli identity `qwatt-relay-verifier` of user `qwatt` | to make: Wed 16 or Thu 17, before the ceremony | to do |
| Anchoring proposer (old, retired for Instaward #2) | Diego | proposer host, stellar-cli identity `qwatt-proposer` of user `qwatt` | `GDGTDIZGF5PY5UZHWLLRIF7O3VYR5ZSYBKG5GZOBNOCL7PC44IRQQT5T`. Its recovery words were exposed in a screenshot on 7 Dec (confirmed by Diego). Used only for the throwaway drill account ([DRILLS.md](DRILLS.md)); never put into the Instaward #2 anchoring account | Fri 6 Nov 2026 (backup drill, `b5726893…`) |
| Anchoring proposer (new) | Diego | proposer host, a stellar-cli identity of user `qwatt` (the proposer unit signs with the name `qwatt-proposer`, so the new key takes that name before the Instaward #2 proposer starts) | to make, before the new anchoring account is set up; Diego reads it aloud to Jay first ([RUNBOOK.md](RUNBOOK.md), *Instaward #2: anchoring account v2*) | to do |
| Anchoring verifier | Jay | verifier host (Jay's PC), stellar-cli identity `qwatt-verifier` of user `qwatt` | `GAJCK4PA3CFEZNQD3TLVWWSMHIXGIBV33SIYWZM6CUTMLH7LQKKSYI3U` | Fri 6 Nov 2026 (backup drill, `b5726893…`) |
| Anchoring third | the third signer, as governance 3 of 3 | own computer, `qwatt-third`: the same key as governance 3 of 3 | `GCA6…MBSD`, as governance 3 of 3 | as governance 3 of 3 |
| Deployer | Diego | own computer, stellar-cli identity | to make: Wed 16 or Thu 17, before the ceremony | to do (needed until ceremony step 6 deploys the contract) |
| QWATT issuer | Jay | own computer, stellar-cli identity | to make: Wed 16 or Thu 17, before the ceremony | to do (needed until ceremony step 9 locks it) |
| QWA0SIM issuer | Diego | own computer, stellar-cli identity | to make: Wed 16 or Thu 17, before the ceremony | to do (needed until ceremony step 10 locks it) |
| Flow A responsible party (shared roof) | Jay | own computer: Freighter | `GBOE2UOF7U2G5BMZALC4WM7FGCCWXANWGQALY26AGM52U4MPWMVEV6T7`, registered on chain 24 Dec 2026 | no record yet |
| Flow B responsible party (billing check) | Diego | own computer: Freighter, or a stellar-cli identity | none registered: flow B was optional and was not done in week 2 | no record yet |
| Flow C responsible party (self-generation) | Jay | own computer: stellar-cli identity `qwatt-flow-c` | `GAUUMVSJEJ2OUVS2Q7JF4K2OGXU6CVDLBD5Y4T2L6YZ6FWHRKOTSUR6D`, registered on chain 24 Dec 2026 | no record yet |
| The relay's site responsible party | Jay (decided Mon 14 Dec), with a key of its own: not his governance, relay or anchoring key | own computer: Freighter, or a stellar-cli identity | to make: Wed 16 or Thu 17, before the ceremony; read aloud to Diego first | to do |

- **Updated 26 Dec 2026: the three flow rows only.** The addresses were read from the site registrations on testnet
  ([I2-DELIVERABLE-2-EVIDENCE.md](I2-DELIVERABLE-2-EVIDENCE.md)). The other rows that say "to make" were
  not updated; those keys exist and were used. Read from testnet and the public files on 26 Dec:
  - Governance and relay keys, and the two origin accounts (already locked):
    [`evidence/testnet/contract.json`](../evidence/testnet/contract.json). The third governance key there is a new one,
    not the Instaward #1 key in the table.
  - Deployer: `GCCST5NVIRTAD47ESB6GG3XP7JO4BQ2MHJSCUWLBMVTZONRIJYUUP2FZ`.
  - Anchoring proposer (new): `GAUILMEQ4R2MVBOAUSLXRZ2GGDTWEFPSUWD5CAT3UFTFSCP2KETEITZT`, a signer of the new anchoring account.
  - The relay's site responsible party: `GDCR4CGUV4SZVXMGC6T7SAQFKVQL7TJ3NWCQXMGZSWACTDYL4PS3MQQU`, named in the site's
    registration of 22 Dec (`40cb1420…`).
  - Whether the paper backup of each of these keys was tested is not recorded here.
- The holders of the deployer, issuer and flow keys were proposed by Diego and agreed by both founders.
- The two issuers are locked at the ceremony (master weight 0, no signers). After that their keys can
  sign nothing, so their backups matter only until then.
- Governance registers the relay's site with a responsible party too, so that key is in the table. It is the only
  key that can retire statements on that site, including the relay's own retirement in the sprint.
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
transaction, and never sees the key. A site's responsible party (a flow's, or the relay's site's) may
keep their own key in Freighter, or sign with stellar-cli instead (`stellar tx sign`, then paste the
signed transaction into the page). A key kept in Freighter is backed up by its owner, with Freighter's own recovery words. QWATT never
asks for them.

## Still open

The stand-in drill and the kill tests did not run before the Instaward #1 start. They did not run on
Tue 15 Dec 2026 either. They are now planned for Fri 18 Dec 2026 (fallback Mon 21 Dec), on a
throwaway rehearsal account on testnet ([DRILLS.md](DRILLS.md)).
