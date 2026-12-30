# Changelog · QWATT

What we did each week of the Instawards Chile sprints: the first started on 19 Oct 2026, the second on 14 Dec 2026. Work from before 19 Oct 2026 is in [docs/PRIOR-WORK.md](docs/PRIOR-WORK.md).

*Versión en español: [CHANGELOG.es.md](CHANGELOG.es.md).*

## Instaward #2, week 3 (28 December 2026 to 3 January 2027)

*In progress. Written on Mon 28 December, updated on Tue 29 December. All energy is simulated; Stellar testnet only.*

### Summary
The twelve refusals ran on Stellar testnet on 28 December: 12 of 12 refused for the expected reason and 7 of 7 controls passed. The event archive has been public since 29 December, so anyone can run reconciliation v3 and the batch check on the real contract. Deliverable 3 is not complete: the week video and post are missing. Evidence: [docs/REFUSALS.md](docs/REFUSALS.md).

### Added
- **The twelve refusals on testnet, 28 Dec**, 21:53:58 to 21:56:51 UTC, with both founders' written approval beforehand. The run sent 36 transactions: 29 accepted, 5 failed in a ledger, and 2 refused when sent and in no ledger. Five of the twelve refusals have a failed transaction to link: RF01 [`99d26d57…`](https://stellar.expert/explorer/testnet/tx/99d26d57e8731c0bd6b3da0e22af97cbadf4fb948422ea4a30b56cf29033d037), RF03 [`18b3c728…`](https://stellar.expert/explorer/testnet/tx/18b3c728802e77b9eb04c614a484c1d12d2bd141acee817cdfcffd0d81284f1c), RF04 [`e86af29a…`](https://stellar.expert/explorer/testnet/tx/e86af29aea81f87d2b343def1f444ea18a6216de8dfe313d929fd6f644b39c1a), RF10 [`7decfea8…`](https://stellar.expert/explorer/testnet/tx/7decfea8276b75bd2e0360b49ac580a94f0d04829fb7dd0e65427000d8e07b18), RF11 [`a28584ad…`](https://stellar.expert/explorer/testnet/tx/a28584ada96d95e10456265f4cd22a6f40aa25bf3223e4a70952ce675ffd02fa). The other seven stop before a ledger.
- **The record of the run**, in [evidence/testnet/refusals](evidence/testnet/refusals). Anyone can check it without a key: `node ops/refusals.js --check evidence/testnet/refusals/refusals.json`.
- **The event archive is public, 29 Dec**, 12:08:25 UTC: [instaward2/events](https://github.com/academiaseul/qwatt-verifier-log/tree/main/instaward2/events). It holds every hourly window since the setup ceremony of 19 Dec, with 0 gaps: 229 windows and 138 events when it was read at 12:09 UTC. Until 29 Dec it was a local copy on the verifier host; a service now adds each new hour. Check it without a key: `node archive/event-archive.js --check <a clone of qwatt-verifier-log>/instaward2/events`.
- **Reconciliation v3 on the real run**, 29 Dec, read from GitHub and Horizon. For most of each hour it says PENDING: eleven of the twelve lines are ok, and the other waits for the newest anchor to reach the archive. Between 12:55 and 13:01 UTC, before the next anchor, all twelve were ok and it said RECONCILED. Reproduce it: `node ops/reconcile-v3.js --config evidence/testnet/reconcile-v3/config.json`.

### Changed
- The proof page says so if the event archive is ever missing from its place, and no longer blames the batches.
- The footer of every page names our sponsor, Sainz Intec, with a link to its site.

### Next
The week 3 video and post. The 14-day run ends on 7 January 2027 at 03:00 UTC; only after that can reconciliation v3 give a verdict on the whole run. That verdict does not measure outages: the one of 27 December (3 h 42 min, over our 2-hour limit) is in [docs/I2-DELIVERABLE-2-EVIDENCE.md](docs/I2-DELIVERABLE-2-EVIDENCE.md).

## Instaward #2, week 2 (21 to 27 December 2026)

*Written on Sat 26 December, updated on Sun 27 December. All energy is simulated; Stellar testnet only.*

### Summary
Two statements are recorded on Stellar testnet: flow C (self-generation, 0 to 5,000 Wh) and flow A (shared roof, 0 to 412,000 Wh). Statement A is our first statement signed in a browser wallet. The relay now runs, and a new 14-day run is in progress. Flow B was optional and was not done. Evidence: [docs/I2-DELIVERABLE-2-EVIDENCE.md](docs/I2-DELIVERABLE-2-EVIDENCE.md).

### Added
- **Statements recorded, 26 Dec:** C [`aada5691…`](https://stellar.expert/explorer/testnet/tx/aada5691c95007e90fd5ae566060ed0b03da717007976421147532c0a2ebd10e) and A [`c1d107d7…`](https://stellar.expert/explorer/testnet/tx/c1d107d7180ff404eda29c7161c03f9422e5a99590c16bc645a5d35980e21e8d). Each statement was public before it was recorded ([PR #105](https://github.com/academiaseul/QWATT/pull/105)); the unsigned prepared transactions are now beside them.
- **Sites registered, 24 Dec:** C [`b8f71103…`](https://stellar.expert/explorer/testnet/tx/b8f71103682d6a21cb7e507fec6f7e73a5d37c7c25b1d2768ae3da0001fc0242) and A [`95dfbfda…`](https://stellar.expert/explorer/testnet/tx/95dfbfda129f01b414442416c64cba30a3ac08b1b34790e0cd1f53477647b737), each with two governance signatures. The relay's site was registered on 22 Dec: [`40cb1420…`](https://stellar.expert/explorer/testnet/tx/40cb142041cc44032b2358c30c1f18bb0c09ffdbc671e016f4c60335a69ce065).
- **Energy accrued, 24 Dec:** C [`1b9e9a73…`](https://stellar.expert/explorer/testnet/tx/1b9e9a73465472ac19d67cee28cc51cfe74d5b53ed8d8199b51cc0f251ffa37b) and A [`69fbb28e…`](https://stellar.expert/explorer/testnet/tx/69fbb28e4e0ea7c92e283f5cf205392624060391487a9455ae36b65ab6912081), from batch files published the day before ([PR #104](https://github.com/academiaseul/QWATT/pull/104)).
- **The two-key relay**, live since 24 Dec: first record [`39f88aef…`](https://stellar.expert/explorer/testnet/tx/39f88aef4b5182435983d7eb351166b48095331db873f7b3a47efbfa4cb9c834).
- **The 14-day run `instaward2`**, from 24 Dec 03:00 UTC to 7 Jan 2027 03:00 UTC. It is still running. The first scheduled fault (25 Dec, 16:10 to 16:30 UTC) was refused in 4 of 4 intervals with the announced reason. The next three, up to 27 Dec, were refused too.
- **The public contract record** ([PR #103](https://github.com/academiaseul/QWATT/pull/103)), so the pages accept the real contract.

### Changed
- The storage of the two asset contracts was extended to about 24 Mar 2027: [`c326cffe…`](https://stellar.expert/explorer/testnet/tx/c326cffe248c4eca5da4b6560ede12bfc865b37d4c24a7d55bd4efba3bf2f685) and [`354bd13d…`](https://stellar.expert/explorer/testnet/tx/354bd13dd88a4749e71f45f8f2235bb382c44bced676fb7fc3f4a2fd0f397521).

### Fixed
- **A wrong red line on the statement page.** It said the contract returned another fingerprint, "null", beside a correct record. The fix is merged ([PR #106](https://github.com/academiaseul/QWATT/pull/106)) and reached the site on 26 Dec with [PR #107](https://github.com/academiaseul/QWATT/pull/107).

### Blockers and lessons
- The verifier computer froze and was restarted at about 14:20 UTC on 26 Dec. The services came back by themselves.
- Two relay transactions failed on 26 Dec for too low a fee. The relay sent a new one each time, in about two minutes or less.
- The verifier computer lost its internet connection on 27 Dec, from about 06:02 to 10:37 UTC. The waiting batches were signed when it came back, and nothing was lost.
- The two founders hold both relay keys and two of the three governance keys.
- Four pages of the site and three older documents had outdated text about the relay, the registered sites or browser signing. We corrected them together with this entry.

### Next
Week 3: reconciliation v3 on this contract, a public list of statements, the batch check on `comprobar.html` and twelve published refusals.

### Links
- **Video:** https://youtu.be/Rh9ap5z7SAU
- **Post on X:** https://x.com/ch1ngukim/status/2137283558116880891

## Instaward #2, week 1 (14 to 20 December 2026)

### Summary
The prototype contract was set up on Stellar testnet on Sat 19 December, two days after the planned date, in ten successful transactions. Both founders signed off the asset rules v1. Deliverable 1 was not complete on 20 December: the relay, the event archive and the new anchoring account came in week 2. Details and what is still open: [docs/I2-DELIVERABLE-1-EVIDENCE.md](docs/I2-DELIVERABLE-1-EVIDENCE.md).

### Links
- **Video:** https://youtu.be/RBEbKk0Ed0Y
- **Post on X:** https://x.com/ch1ngukim/status/2134833108021092591

## Week 4 — 10 to 17 November 2026

### Summary
The 7-day live run on Stellar testnet finished on Tue 17 Nov at 00:00 Chile (03:00 UTC). It anchored 168 batches on the 2-of-3 run account, every one with two signatures, no failed transaction and no gap over about one hour. All 30 refusals listed before the run, including the 8 planned faults, were published at the expected slot with the expected reason, and none more. All input was simulated, assurance A0, Stellar testnet only.

### Added
- **The live run** (Tue 10 Nov 03:00 UTC to Tue 17 Nov 03:00 UTC) on [`GDSEQAD3…4MDC`](https://stellar.expert/explorer/testnet/account/GDSEQAD3B5YTX3TYA6L3U65X6IGAGET67OHQFMKNC4O5AJFVEIVL4MDC): anchors QW#0 to QW#167, code frozen at `9ee4646`. Evidence in `qwatt-evidence/run` and `qwatt-verifier-log/run`.
- **30 of 30 expected refusals matched** against `live/expected-run.json`: 6 at dawn or dusk, shaded sensor ×8 (F01, F05), disconnected meter ×8 (F02, F06), night injection ×6 (F03, F07), implausible ramp ×2 (F04, F08).
- **The independent verifier** signed every anchor (193 signatures in its log) and refused nothing. The outside check ran every 15 minutes all week.

### Changed
- **Site colours:** the site moves to the green palette of the certification blueprint, and opens in the light look by default. Planned items stay copper so they never read as done. Theme choice is still remembered per visitor.

### Next
Final audit and public write-up, outside QA by the third signer, and an archive of the run's transactions before the testnet reset in December.

## Week 3 — 2 to 6 November 2026

### Summary
This week we made a verifier refusal final and safe, and found and fixed a bug in that same path before the run. On Fri 6 Nov the backup drill landed on Stellar testnet and the run's 2-of-3 account went up with all three keys, thresholds 2/2/3 and 1 QWATT. No batch is anchored on it yet, and tests A–D have not run on it. The code is not frozen yet, and the run moved from Sat 7 to Mon 9 Nov under deviations DV-10 and DV-11 ([PR #57](https://github.com/academiaseul/QWATT/pull/57)). All input is still simulated, assurance A0.

### Added
- **The 2-of-3 run account on Stellar testnet.** Three signers of weight 1, master key weight 0, thresholds 2/2/3 and a balance of 1 QWATT: [`GDSEQAD3…4MDC`](https://stellar.expert/explorer/testnet/account/GDSEQAD3B5YTX3TYA6L3U65X6IGAGET67OHQFMKNC4O5AJFVEIVL4MDC). Setup: [`38b27d8a…`](https://stellar.expert/explorer/testnet/tx/38b27d8ab2f55c025b8bd2137bf3bb5b1ba0745087c2fd13a8ebaf0d993764df). Funding: [`67737031…`](https://stellar.expert/explorer/testnet/tx/67737031c547e36f4f8996baba8ee3dcbb8d9d9d73d855ed5625c319c0b96404).
- **Backup drill.** All three holders restored their key from paper and signed one throwaway transaction: [`b5726893…`](https://stellar.expert/explorer/testnet/tx/b572689383e4a410ee400192e4f8c540704d4295f1d7e0c72f57f6197ef93c5e). The evidence is in `evidence/backup-drill/` ([PR #57](https://github.com/academiaseul/QWATT/pull/57)).
- **Stand-in role** (V3-13d, [PR #47](https://github.com/academiaseul/QWATT/pull/47)). If the verifier is down, the third signer runs the same checks once and co-signs, always as proposer + third signer. Tested against a simulated network; the drill has not run.
- **Monitoring from outside both hosts** (V3-13b, [PR #45](https://github.com/academiaseul/QWATT/pull/45)). It alerts after 90 minutes with no anchor, and an alert counts as sent only if the receiver accepts it. It is not active yet: see Blockers.
- **Expected refusals, listed before the run** (OD-9, [PR #52](https://github.com/academiaseul/QWATT/pull/52)). The run audit compares the real run with that list, slot by slot.

### Changed
- **A verifier refusal is final** (V3-11, [PR #42](https://github.com/academiaseul/QWATT/pull/42), [#43](https://github.com/academiaseul/QWATT/pull/43), [#44](https://github.com/academiaseul/QWATT/pull/44), [#49](https://github.com/academiaseul/QWATT/pull/49)). The next batch links past a refused batch, so anchoring continues and the refused energy never counts. One exception: a refusal only for `verifier.walk_too_long` is judged again. A refused batch stays in `qwatt-evidence`, and its reason goes in the verifier log.
- **Proposals are limited:** valid for at most 60 minutes, at a fixed fee of 1,000 stroops per operation, carrying only the proposer's signature ([PR #42](https://github.com/academiaseul/QWATT/pull/42)).
- **Between the weeks (31 Oct – 1 Nov):** the run length comes from settings, 8 days ([PR #36](https://github.com/academiaseul/QWATT/pull/36)); services restart only after a failure ([PR #37](https://github.com/academiaseul/QWATT/pull/37)); no sample is published before its time ([PR #38](https://github.com/academiaseul/QWATT/pull/38)).
- **Decisions written into the freeze:** the fee, which refusals are final and deviation DV-9 ([PR #46](https://github.com/academiaseul/QWATT/pull/46), [#48](https://github.com/academiaseul/QWATT/pull/48), [#50](https://github.com/academiaseul/QWATT/pull/50)); the third signer's public key ([PR #56](https://github.com/academiaseul/QWATT/pull/56)).
- **What counts as seven consecutive days** (OD-8, [PR #53](https://github.com/academiaseul/QWATT/pull/53)). An outage of up to 2 hours keeps the run continuous, a longer one breaks it, and every outage is listed in the write-up.
- **The frozen label** `Simulated input · assurance A0 · Stellar testnet` on every page that shows anchored energy (W3-11, [PR #55](https://github.com/academiaseul/QWATT/pull/55)).

### Fixed
- **A bug that could stop anchoring with no automatic way back** ([PR #51](https://github.com/academiaseul/QWATT/pull/51)). A batch published as rejected on top of a batch the verifier had refused blocked the proposer, and nothing in the code recovered. It needs both at once, so it was unlikely. The same PR fixed a case that lost one batch's energy. The failing test came first: [CI #192](https://github.com/academiaseul/QWATT/actions/runs/41827554229) red, [CI #193](https://github.com/academiaseul/QWATT/actions/runs/41830014994) green. Found in review and shown on a simulated network, not on testnet.
- **A badly timed reading no longer blocks the ones after it** (V3-12, [PR #39](https://github.com/academiaseul/QWATT/pull/39), merged Sat 31 Oct). This covers readings the gates refuse for their time, meaning more than 2 h 5 min off the clock. A smaller clock error is accepted and can still block honest readings until true time catches up.

### Progress vs. last week
Last week's "Next week" goals:

- Goal: the proposer's server, with its key and its deploy key → Result: partly done. The proposer's key exists and is on the account. The server, a VPS at DigitalOcean, was still being set up on Fri 6 Nov.
- Goal: the public key of the signer from outside the team, confirmed by voice → Result: done on Thu 5 Nov, four days late ([PR #56](https://github.com/academiaseul/QWATT/pull/56)).
- Goal: the backup drill → Result: done on Fri 6 Nov.
- Goal: the real 2-of-3 account → Result: done on Fri 6 Nov.
- Goal: tests A–D, the independence test and the first anchor → Result: not done.
- Goal: the week 3 code list (final refusals, fixed fee, future-dated readings, 8-day run, restarts, no early samples, outside monitoring, stand-in) → Result: all merged.
- Goal: a rehearsal of the candidate commit on a throwaway 2/2/3 account, with failure tests → Result: not done.
- Goal: code freeze on Fri 6 Nov → Result: not done. DV-10 changed the run's code on Fri 6 Nov, and there is no freeze tag yet.
- Goal: the run starts on Sat 7 Nov → Result: moved to Mon 9 Nov. See Blockers.

**In numbers**
- Tests: 449 passing at `03169a8` → 501 passing on main at `6e8515b`, 0 failing (379 in `npm test`, 122 anchoring tests). The video's 497 is the count at `a0b5098`, before PR #52. CI on main: [run #210](https://github.com/academiaseul/QWATT/actions/runs/42243261968).
- Pull requests merged up to `6e8515b`: 19 since `semana-2` (#36 to #52, #54, #56), 6 between the weeks and 13 from Mon 2 to Fri 6 Nov. #53, #55, #57 and this changelog closed the week after that. Commits from `semana-2` to `6e8515b`: 34, not counting merge commits.
- Testnet transactions this week include the drill, the account setup and the funding. They landed on protocol 30, which testnet moved to on 3 Nov. No anchor has landed on protocol 30 yet.

### Blockers and lessons
- **The third key arrived late, and our earlier wording got ahead of the facts.** Week 1 said the signer was confirmed, and week 2 said they had been chosen, but no key had arrived. The key we use came from a signer found this week, and it arrived on Thu 5 Nov. The numbered deviation we promised for Sun 1 Nov was not written. Diego confirmed in writing that the signer does not work for QWATT, depends on neither founder and has no role in the sprint (freeze §9).
- **The August treasury key is lost.** The second testnet genesis on 24 Aug overwrote the browser storage that held it. Deviation DV-10 ([PR #57](https://github.com/academiaseul/QWATT/pull/57)) moves the run to the QWATT asset of 24 Aug, whose treasury key Jay holds. The account above already uses that asset.
- **The run starts on Mon 9 Nov, with no soak day** (DV-11). Tests A–D had not run by Fri 6 Nov, so they run on Sat 7 Nov on a separate 2/2/3 account, and the run account stays unanchored until the start. The counted days stay Mon 9 to Mon 16 Nov, 03:00 UTC, before Day 30.
- **Reviewing a fix found a worse bug.** The final-refusal work merged on Tue 3 Nov, and the same day's review found the stoppage that #51 fixed. Review the failure path after changing it.
- **GitHub's schedule is not a 15-minute clock.** The outside check started every 4 to 9 hours and has no account configured yet ([PR #54](https://github.com/academiaseul/QWATT/pull/54)). It needs an outside scheduler and an alert recipient.
- **Known limit: the verifier does not recompute energy from the raw readings.** It checks that they match their fingerprint, but no program compares them with the energy a batch claims. A batch with its energy raised and its raw readings untouched still passes the batch check, though the raw row and the claimed number would disagree in public.

### Next week (9 to 13 November)
Planned, not done yet.

1. Finish the proposer's server and its deploy key.
2. Run tests A–D and the independence test on a rehearsal account, and land the first anchor there.
3. Run the stand-in drill and the kill tests, and set up the outside scheduler and alerts.
4. Tag the code freeze and arm the services. The run starts by itself on Mon 9 Nov at 00:00 Chile time and ends on Mon 16 Nov at 00:00 Chile time.

### Links
- **What's new this week, commit by commit:** https://github.com/academiaseul/QWATT/compare/semana-2...semana-3
- **Run account:** https://stellar.expert/explorer/testnet/account/GDSEQAD3B5YTX3TYA6L3U65X6IGAGET67OHQFMKNC4O5AJFVEIVL4MDC
- **CI on main at `6e8515b`:** [run #210](https://github.com/academiaseul/QWATT/actions/runs/42243261968).
- **Repository:** https://github.com/academiaseul/QWATT. With Node.js 20 or later and git, run `npm test`; for the anchoring tests, `npm ci --prefix anchor` and then `npm run test:anchor`. No test connects to Stellar testnet.
- **Docs:** [runbook](docs/RUNBOOK.md) · [architecture freeze v3](docs/ARCHITECTURE-FREEZE-v3.md) · [signer from outside the team](docs/THIRD-SIGNER.md)

### New terms this week
- **Refusal:** the verifier's permanent "no" to a batch, published with its reason.
- **Stand-in:** the third signer taking the verifier's place when it is down.
- **Backup drill:** proving each paper backup restores its key, by signing one throwaway transaction.
- **Expected refusals:** the list of readings the run should refuse, published before it starts.

## Week 2 — 26 to 30 October 2026

### Summary
This week we built what the real 2-of-3 anchoring account needs, so that creating it is a set of commands and not new code. Every key is now created on the machine that uses it and signs through stellar-cli. Every batch carries a fingerprint of its raw readings, and the verifier reads the public evidence pinned to one git commit and publishes its own log. The reconciliation page is back on qwatt.org. Tests went from 194 to 449, all passing. The account itself, tests A–D and the first anchor did not happen this week, because two of the three public keys are still missing (see Blockers). All input is simulated.

### Added
- **Signing through stellar-cli, never with a secret in a file** (V3-8):
  - the proposer and the verifier ask stellar-cli 28.1.0 to sign, and refuse to start if a secret key is in their environment ([PR #18](https://github.com/academiaseul/QWATT/pull/18));
  - the account is set up from the four public keys only. The setup and funding transactions are rebuilt from public values and checked before anything signs, and [docs/THIRD-SIGNER.md](docs/THIRD-SIGNER.md) tells the signer from outside the team what to do ([PR #22](https://github.com/academiaseul/QWATT/pull/22));
  - `keys.js check` confirms a key on its own machine without reading it, and a backup drill proves that each paper backup restores the same key before the account is created ([PR #23](https://github.com/academiaseul/QWATT/pull/23)).
- **A fingerprint of every raw reading in each batch** (V3-5, `samples_root`, batch format 1.1.0, deviation DV-6). The raw readings are published next to each batch in `raw/<batch_id>.jsonl`, and every reader recomputes the fingerprint ([PR #24](https://github.com/academiaseul/QWATT/pull/24)). The live-run audit ties every raw reading to a row of a published samples file ([PR #28](https://github.com/academiaseul/QWATT/pull/28)).
- **Two public evidence repositories, each written by one host only** (V3-7):
  - the publisher, with integrity rules, consistent snapshots and an audit of the public history ([PR #19](https://github.com/academiaseul/QWATT/pull/19));
  - the verifier's public log (its decisions, its refusals and its status), published only from the verifier's host (deviation DV-8; [PR #25](https://github.com/academiaseul/QWATT/pull/25), [PR #26](https://github.com/academiaseul/QWATT/pull/26));
  - every reader takes one commit of the evidence, after reading Stellar, and reads every file at that commit, so it never mixes two versions ([PR #29](https://github.com/academiaseul/QWATT/pull/29));
  - Jay Kim created [academiaseul/qwatt-evidence](https://github.com/academiaseul/qwatt-evidence) and [academiaseul/qwatt-verifier-log](https://github.com/academiaseul/qwatt-verifier-log): public, MIT-licensed, each with two rules on GitHub, one that forbids deleting or rewriting the history and one that lets only its host's deploy key push. Nothing is published in them yet.
- **Tests A–D and the independence test, ready for the real account** (V3-4a, deviation DV-7), run as one sequence. In the independence step the real verifier code must refuse a batch withheld from its only input ([PR #27](https://github.com/academiaseul/QWATT/pull/27)). They were tested against a simulated network; they have not run on the real account, which does not exist yet.
- **Clock offset on every input path** (V3-6, `clock_skew_s`): each interval records how far the node's clock was from the gateway's ([PR #14](https://github.com/academiaseul/QWATT/pull/14), [PR #15](https://github.com/academiaseul/QWATT/pull/15)).
- **Host package** ([PR #32](https://github.com/academiaseul/QWATT/pull/32)). One script installs either host from a given commit:
  - Node 24.14.1 and stellar-cli 28.1.0, each checked against its official SHA-256;
  - the services of that host's role only, and its deploy key;
  - on Windows, a task that keeps WSL running with no window open and starts it after a reboot with nobody signed in;
  - 26 acceptance tests, 23 of them automated.

  A new CI job installs it on a clean Ubuntu machine for each role. That job found a defect before the merge: the deploy key's private file was left readable by others (644), and ssh refuses such a key. Jay installed the verifier's host on his PC with this package, with no failed check. His verifier key was created on that machine, in his own terminal, and backed up on paper; its public key is `GAJCK4PA3CFEZNQD3TLVWWSMHIXGIBV33SIYWZM6CUTMLH7LQKKSYI3U`.
- **CI runs every test step even after an earlier one fails,** so a red commit records every failing suite ([PR #13](https://github.com/academiaseul/QWATT/pull/13)).

### Changed
- **The reconciliation reads the account from Stellar:** its signers, its thresholds and the signatures of every anchor (V3-9.1, [PR #16](https://github.com/academiaseul/QWATT/pull/16), [PR #17](https://github.com/academiaseul/QWATT/pull/17)). Each run's `faults.json` now carries the fixed label "Simulated input · assurance A0 · Stellar testnet", the three signer public keys and the commit of the code it started from (V3-9.2, [PR #21](https://github.com/academiaseul/QWATT/pull/21)).
- **The reconciliation page is back** at [qwatt.org/reconcile.html](https://qwatt.org/reconcile.html), on the site template, in Spanish and English. It says that there is no public feed yet (V3-9.3, [PR #31](https://github.com/academiaseul/QWATT/pull/31)).
- **A neutral site name, `qwatt-chispa-01`.** Batch ids read `qwatt-chispa-01-000000` and name no place (FD-14, [PR #30](https://github.com/academiaseul/QWATT/pull/30)).
- **The August ideas are back on qwatt.org,** each labeled TESTNET, PROTOTIPO or PLANIFICADO, with a verification page that re-derives a published batch in the browser ([PR #12](https://github.com/academiaseul/QWATT/pull/12)).

### Fixed
- **No energy is estimated across a meter dropout** longer than three sample periods (V3-10, [PR #20](https://github.com/academiaseul/QWATT/pull/20)).
- **Three defects found by Diego Ostertag's review of PRs 8 to 14 (27 Oct),** each fixed with a failing test first:
  1. a "file not found" at a pinned commit was remembered for that commit, so one delay of GitHub's file server right after a push could become a public refusal that no later check corrected. Now the file is read once more and a miss is never remembered ([PR #29](https://github.com/academiaseul/QWATT/pull/29));
  2. a power cut in the middle of a write could leave the verifier unable to start again. Now a half-written last line is removed before the next line is written ([PR #26](https://github.com/academiaseul/QWATT/pull/26));
  3. test C took the latest anchor instead of the transaction that tests A and B used. Now it looks that transaction up ([PR #27](https://github.com/academiaseul/QWATT/pull/27)).
- **An empty file named `=1000`,** which reached main by mistake, was removed ([PR #27](https://github.com/academiaseul/QWATT/pull/27)).

### Progress vs. last week
Last week's "Next week" goals:

- Goal: create the real 2-of-3 account → Result: not done. It moves to Sat 31 Oct – Sun 1 Nov, the plan's margin. It still needs the proposer's public key, which waits for the proposer's server, and the public key of the signer from outside the team.
- Goal: tests A–D and the independence test on that account → Result: built and tested against a simulated network ([PR #27](https://github.com/academiaseul/QWATT/pull/27)); not run, because the account does not exist.
- Goal: a fingerprint of all raw readings in every batch → Result: done ([PR #24](https://github.com/academiaseul/QWATT/pull/24), [PR #28](https://github.com/academiaseul/QWATT/pull/28)). The first anchor and its evidence in the new repositories → not done.
- Also due in week 2 under freeze v3:
  - every input path records its clock offset → done;
  - each key is created on its own machine → done in code, and the verifier's key now exists;
  - the reconciliation reads signers and thresholds from Stellar → done;
  - no energy estimated across a dropout → done.
- Mid-week post with test A → not done: test A needs the account.

**In numbers**
- Tests: 194 passing at `semana-1` → 449 passing on main at `03169a8`, 0 failing (342 in `npm test`, 107 anchoring tests). CI on main: [run #117](https://github.com/academiaseul/QWATT/actions/runs/40983782958).
- Pull requests merged: 21 ([#12](https://github.com/academiaseul/QWATT/pull/12) to [#32](https://github.com/academiaseul/QWATT/pull/32)). Commits on main from `semana-1` to `03169a8`: 72, not counting merge commits.
- Deviations from freeze v3 approved by both founders: DV-6, DV-7 and DV-8.

### Blockers and lessons
- **Two public keys are missing.** The account is created only with all three keys:
  - the proposer's key waits for the proposer's server, an always-on machine at a cloud provider, which was not set up this week;
  - the signer from outside the team has been chosen and has the instructions; their public key has not arrived.

  If it has not arrived by the evening of Sun 1 Nov, both founders will write a numbered deviation together, never a quiet change.
- **[PR #25](https://github.com/academiaseul/QWATT/pull/25) was merged with only its failing test,** so main was red until [PR #26](https://github.com/academiaseul/QWATT/pull/26) brought the change. It is the same lesson as week 1: merge a test together with its fix.
- **Installing on a clean machine finds what tests in place do not.** The deploy key left readable by others showed up only when the package ran on a fresh Ubuntu machine in CI. On Jay's PC, the Windows script registered its task before asking for the password, and Windows refused it (0x8007052E). Jay ran a corrected copy that worked; the fix to the repository is open as [PR #33](https://github.com/academiaseul/QWATT/pull/33).
- **Node 24.14.1 for CI and both hosts** (decision 1). The hosts already run it; the CI change is open as [PR #34](https://github.com/academiaseul/QWATT/pull/34).

### Next week (2 to 6 November)
Planned, not done yet.

Before Monday (Sat 31 Oct – Sun 1 Nov):
1. The proposer's server, with its key and its deploy key.
2. The public key of the signer from outside the team, confirmed by voice by both founders.
3. The backup drill.
4. The real 2-of-3 account.
5. Tests A–D and the independence test on it, and the first anchor.

Week 3:
- **Decisions on Mon 2 Nov:** which verifier refusals are final, the fixed fee, where the check from outside both hosts runs, and the stand-in pair (proposer + the signer from outside the team).
- **Code:**
  - a verifier refusal is final, with a validity window of at most 60 minutes and a fixed fee;
  - one future-dated reading no longer blocks the ones after it;
  - the run lasts 8 days, so that the counted 7 days are complete;
  - the services restart only after a failure;
  - no sample is published before its time;
  - monitoring from outside both hosts;
  - the stand-in role.
- **Rehearsal and freeze:** a rehearsal of the candidate commit on a throwaway 2/2/3 account, with failure tests. Code freeze on Fri 6 Nov. The run starts on Sat 7 Nov at 00:00 Chile time, and the 7 counted days run from Sun 8 Nov 00:00 to Sun 15 Nov 00:00.

### Links
- **What's new this week, commit by commit:** https://github.com/academiaseul/QWATT/compare/semana-1...semana-2
- **Pull requests:** [#12](https://github.com/academiaseul/QWATT/pull/12) site · [#13](https://github.com/academiaseul/QWATT/pull/13) CI · [#14](https://github.com/academiaseul/QWATT/pull/14), [#15](https://github.com/academiaseul/QWATT/pull/15) clock offset · [#16](https://github.com/academiaseul/QWATT/pull/16), [#17](https://github.com/academiaseul/QWATT/pull/17), [#21](https://github.com/academiaseul/QWATT/pull/21), [#31](https://github.com/academiaseul/QWATT/pull/31) reconciliation · [#18](https://github.com/academiaseul/QWATT/pull/18), [#22](https://github.com/academiaseul/QWATT/pull/22), [#23](https://github.com/academiaseul/QWATT/pull/23) keys · [#19](https://github.com/academiaseul/QWATT/pull/19), [#25](https://github.com/academiaseul/QWATT/pull/25), [#26](https://github.com/academiaseul/QWATT/pull/26), [#29](https://github.com/academiaseul/QWATT/pull/29) evidence repositories · [#20](https://github.com/academiaseul/QWATT/pull/20) dropouts · [#24](https://github.com/academiaseul/QWATT/pull/24), [#28](https://github.com/academiaseul/QWATT/pull/28) raw readings · [#27](https://github.com/academiaseul/QWATT/pull/27) tests A–D · [#30](https://github.com/academiaseul/QWATT/pull/30) site name · [#32](https://github.com/academiaseul/QWATT/pull/32) host package
- **CI on main after the week's last merge:** [run #117](https://github.com/academiaseul/QWATT/actions/runs/40983782958), on `03169a8`.
- **Repository:** https://github.com/academiaseul/QWATT. With Node.js 20 or later and git, run `npm test`; for the anchoring tests, `npm ci --prefix anchor` and then `npm run test:anchor`. No test connects to Stellar testnet.
- **Docs:** [runbook](docs/RUNBOOK.md) · [signer from outside the team](docs/THIRD-SIGNER.md) · [feed format](protocol/FEED-FORMAT.md) · [host package](ops/deploy/host/README.md)

### New terms this week
- **stellar-cli:** Stellar's official command-line tool. It keeps each key on the machine that uses it and signs there.
- **Raw readings fingerprint (`samples_root`):** one code computed from every raw reading behind a batch, so a changed reading changes it.
- **Evidence repository:** a public git repository where one host publishes, and whose history nobody can rewrite.
- **Deploy key:** a key that lets one machine push to one repository, and nothing else.
- **Pinned commit:** one fixed version of a repository, read whole, so that no file comes from an older copy.
- **WSL:** Windows Subsystem for Linux, which runs Ubuntu inside Windows; the verifier's host uses it.

## Week 1 — 19 to 23 October 2026

### Summary
QWATT is an open-source verifier that turns solar meter readings into records on Stellar testnet that anyone can re-check from public data alone; it cannot show that a meter is accurate or that the energy was really produced. This week we closed two ways to fool our own verifier, plus four more found by reviewing those fixes; tests went from 154 to 194, all passing. All input is simulated (no real meter was read), and we sent 0 testnet transactions this week, on purpose.

### Added
- **Prior work, public and labeled.** Diego Ostertag's 20 commits from 8 to 17 Oct were brought into this repository with their original dates and author ([PR #4](https://github.com/academiaseul/QWATT/pull/4)). The tag `dia-1` (`7336e20`) marks the cut-off, and [docs/PRIOR-WORK.md](docs/PRIOR-WORK.md) lists everything before it (added in `6be021f`).
- **40 new automated tests** (154 → 194), most of them tampering attempts that must be refused.
- **Architecture freeze v3** ([docs/ARCHITECTURE-FREEZE-v3.md](docs/ARCHITECTURE-FREEZE-v3.md), `b304ddb`), agreed by both founders on Wed 21 Oct (Day 3) and written into the repository on Thu 22 Oct. It sets the evidence format, the signing and rejection rules, and the plan for each week. It reached main in a later pull request, after PR #10 (see Blockers).
- **Evidence for Deliverable 1, reading any meter** (`cae00a6`, [PR #10](https://github.com/academiaseul/QWATT/pull/10)): [docs/DELIVERABLE-1-EVIDENCE.md](docs/DELIVERABLE-1-EVIDENCE.md), the saved output of the acceptance test ([evidence/harness/harness-c1ae630.txt](evidence/harness/harness-c1ae630.txt)) and 5 new meter-reading tests. One of them tests Modbus RTU (Modbus over a serial cable) on a simulated port.
- **License notices** for third-party code and public data: `THIRD_PARTY_NOTICES.md` and `datasets/LICENSE` (`141089a`). One point is still open: a file from the August prior work, `assets/vendor/stellar-wallets-kit.js` (not deployed on the site), bundles a GPL-3.0 package, and we have not yet decided whether to keep it.
- **[CHANGELOG.es.md](CHANGELOG.es.md):** this changelog in Spanish.

### Changed
- **A rejected batch no longer adds energy to the running total that will be written to Stellar testnet;** it carries the previous total forward (`8385da3`, [PR #8](https://github.com/academiaseul/QWATT/pull/8)). Planned for week 3, built now because without it the same energy could count twice.
- **Thresholds 2/2/3 for the anchoring account** (`075b14e` test, `666c65b` change, [PR #9](https://github.com/academiaseul/QWATT/pull/9)). On that account, which does not exist yet, no single key, not even one of our two, will be able to send a transaction; anchoring will need 2 of the 3 keys, and changing signers or thresholds all 3. Our two team keys together can anchor without the signer from outside the team, but cannot change signers or thresholds without the third key. Built into the account setup tool and its check, and tested against a simulated network; the real account is planned for next week.
- **Prior work relabeled accurately** (`141089a`). The 8 Oct run once called a "two-day live run" is now described as what it was: an accelerated rehearsal of 48 simulated hours in 4 min 18 s, on throwaway testnet accounts. Energy totals in our reports now say "Simulated input · Stellar testnet".
- **README, website and `stellar.toml`** (the public file that describes our Stellar testnet accounts) now describe the sprint, say that the input is simulated, and say that we use testnet only (`152e088`, [PR #2](https://github.com/academiaseul/QWATT/pull/2); `8175ba9`, `799ab5a`, [PR #6](https://github.com/academiaseul/QWATT/pull/6); `155fb0f`, [PR #3](https://github.com/academiaseul/QWATT/pull/3)). The demo page names the anchored value correctly: `qwatt.cumulative_mwh`, in milliwatt-hours (`ad71bee`).

### Fixed
Flaws 1 and 2 were found in our own code review on 12 Oct, before Day 1. They affected no real record: the real anchoring account does not exist yet, and every rehearsal used throwaway accounts.

- **Flaw 1 (S1), "the inherited total".** The independent verifier copied the previous batch's running total from our published file without checking it, so an altered file could inflate the total. Now, before signing, it walks the chain back to the last batch anchored on Stellar and recomputes every fingerprint and total. Test `bdd5784` ([PR #7](https://github.com/academiaseul/QWATT/pull/7)), fix `09210b0` ([PR #5](https://github.com/academiaseul/QWATT/pull/5)).
- **Flaw 2 (S2), "the same energy, twice".** A batch rebuilt from intervals already counted passed as new. Now intervals that are repeated, overlapping, off the 5-minute grid or from another installation are refused. Test `6204b12` ([PR #5](https://github.com/academiaseul/QWATT/pull/5)), fix `40aaa3d` ([PR #1](https://github.com/academiaseul/QWATT/pull/1)).
- **Review of both fixes: four more ways to count the same energy twice, closed** (DV-1 to DV-4 in freeze v3). Test `301bc50` ([PR #1](https://github.com/academiaseul/QWATT/pull/1)), fix `8385da3` ([PR #8](https://github.com/academiaseul/QWATT/pull/8)):
  - each new batch is checked against the last accepted batch only, never a rejected one, so a rejected batch cannot reopen time already counted;
  - each earlier batch is downloaded once and its fingerprint checked before it is read;
  - the input stage refuses just the interval, not its whole batch, when it comes from another installation or device or overlaps the previous one;
  - the web (HTTP) input stores each timestamp in one standard format, and rejects an off-grid interval at once instead of accepting it and dropping it later.
- **One way anchoring could stop for good** (DV-5, same commits). After more than 168 rejected batches in a row (a week of hourly batches), the verifier refused the next batch again and again with the error code meant for a forged chain, and nothing could be anchored again without changing the code. Reaching the walk's limit now has its own code, `verifier.walk_too_long`, and the proposer runs the same walk before proposing.

### Removed
- **Google Analytics** from the home page, the demo page and the error page (`8175ba9`, `799ab5a`).
- **The 11 pages of the August 2026 hackathon** from qwatt.org; their URLs now redirect to the home page (`c3fd035`, [PR #3](https://github.com/academiaseul/QWATT/pull/3)).
- **The reconciliation page** (which checks every anchor on Stellar against the published batches) from the site, until it reads the account's signers and thresholds from Stellar instead of stating them (`141089a`).
- **Old pitch material, internal documents, earlier versions of our proposal and local editor settings** from the repository's current files (`152e088`, `772b8f3`, `c2fd8db`, `16bc6c2`, `184f885`, `26e615c`). They remain in the public git history.

### Progress vs. last week
This is our first week, so "last week" is the prior work that existed before Day 1 (Mon 19 Oct), listed in [docs/PRIOR-WORK.md](docs/PRIOR-WORK.md). It is not funded by the Instawards program and is not counted below. "Goal (Monday)" means a goal we set on Day 1.

- Goal (Monday): prior work public, labeled and tagged `dia-1` → Result: done Wed 21 Oct ([PR #4](https://github.com/academiaseul/QWATT/pull/4), `7336e20`).
- Goal (Monday): Flaw 1 closed, red to green → Result: done. Red in [run #19](https://github.com/academiaseul/QWATT/actions/runs/39589564074), green in [run #29](https://github.com/academiaseul/QWATT/actions/runs/39593831385) (pull request) and on main in [run #30](https://github.com/academiaseul/QWATT/actions/runs/39593847463).
- Goal (Monday): Flaw 2 closed, 4 of 4 attempts refused → Result: done, 4 of 4. Red in [run #17](https://github.com/academiaseul/QWATT/actions/runs/39589526847), green in runs [#29](https://github.com/academiaseul/QWATT/actions/runs/39593831385) and [#30](https://github.com/academiaseul/QWATT/actions/runs/39593847463).
- Goal (our proposal, days 1–3): agree on the architecture → Result: architecture freeze v3 agreed on Day 3, Wed 21 Oct, and written into the repository on Day 4 (`b304ddb`).
- Goal (our proposal, week 1): Deliverable 1, read any meter (Modbus, HTTP or CSV) with byte-identical output → Result: the reader was built before Day 1 (prior work, `98b281a`, 9 Sep). This week we added its evidence (`cae00a6`): 24 of 24 intervals accepted, identical across the three inputs, with Modbus read from a simulator. Three items stay open (see Blockers).
- Goal (our proposal): a signer from outside the team, designated at kickoff → Result: confirmed this week, not at kickoff.

**In numbers**
- Tests: 154 passing at `dia-1` → 194 passing on main, 0 failing ([run #34](https://github.com/academiaseul/QWATT/actions/runs/39943161382)).
- Tests for the two flaws: 10 written, 9 of them cases that must be refused, and all 9 are. 5 were red until their fix landed; the other 5 came with the fix.
- Review of the fixes: 14 new tests and 6 rewritten; 19 of those 20 were red before the fix and are green after. Thresholds: 11 new tests, 8 of them red without the change (checked locally).
- No change for untampered data: one month of a public research dataset (NREL PVDAQ, September 2017; not our measurements), replayed offline as 720 batches, still verifies with 0 rejected and the same final fingerprint as at `dia-1`. Nothing is sent to Stellar in this test.
- Commits: 30 on main from `dia-1` to `4ac5632`, plus `b304ddb`, the freeze v3 document (not counting merge commits or the commit that adds this text).
- Pull requests merged up to `4ac5632`: 9 with this week's work, plus #4, which brought in prior work. Freeze v3 needed one more (see Blockers).
- Testnet transactions this week: 0, on purpose, checked on Horizon for every account listed in the repository.
- Stellar secret keys in the repository: 0, scanning every commit on every public branch and tag (156 commits on 23 Oct).

### Blockers and lessons
- **Resolved: the signer from outside the team is confirmed.** Their secret key stays with them; their public key will be added when the real account is created next week. Freeze v3 (OD-2), [docs/FOUNDER-CHECKLIST.md](docs/FOUNDER-CHECKLIST.md) and [docs/RUNBOOK.md](docs/RUNBOOK.md) were written before the confirmation and still show it as open, with a fallback of thresholds 2/2/2 and two team signers; that fallback is no longer the plan.
- **Our main branch was red for about five minutes on 21 Oct** (CI runs [#26](https://github.com/academiaseul/QWATT/actions/runs/39593287708) to [#28](https://github.com/academiaseul/QWATT/actions/runs/39593346018)): our stacked pull requests #7, #5 and #1 each ended on a test meant to fail until its fix, which came in the next one, and we merged them before #8, which carried the last fix. We also merged [PR #8](https://github.com/academiaseul/QWATT/pull/8) and [PR #9](https://github.com/academiaseul/QWATT/pull/9) about 30 seconds before their CI finished (both passed). The freeze v3 document was left out of [PR #10](https://github.com/academiaseul/QWATT/pull/10), so it went in through a later pull request. Lesson: merge a test together with its fix, wait for CI, and check what a pull request contains before merging it.
- **Some red-to-green proof is only local.** No CI run tested the Flaw 1 or Flaw 2 fix on its own, and the 2/2/3 test never ran red in public CI. Anyone can reproduce both by running the tests at the commits listed above. Lesson: push the failing test so CI records it.
- **Still open in Deliverable 1 (reading any meter):** two battery fields of the EPEver Tracer charge controller (registers 0x3104 and 0x3105) and the test-bench settings of the PZEM-017 meter need real hardware, which is outside this sprint. Separately, the code interface for meter inputs differs from the first architecture freeze (deviation D1-1). The founders will decide how to handle all three.
- **Lessons:** a verifier that trusts our files is not independent; it has to check against what is anchored on Stellar. And a fix is finished when it survives someone trying to break it, not when it passes its own tests.

### Next week (26 to 30 October)
Planned, not built yet:

1. **Create the real 2-of-3 account on Stellar testnet,** with three signers (the proposer, the independent verifier and the signer from outside the team), thresholds 2/2/3, and the key that created the account switched off.
2. **Tests A–D and the independence test on that account:**
   - A (proposer alone) and B (verifier alone): rejected by the network for having too few signatures (`tx_bad_auth`). They are never recorded on Stellar, so the evidence is the signed transaction and the network's answer, not a stellar.expert link as our proposal first said; only C gets one.
   - C (both sign): anchored, with a link to it on stellar.expert, a public Stellar explorer.
   - D (batch altered after the proposer signed): refused by the verifier; nothing is anchored.
   - Independence: the verifier refuses a batch that was never published, since it may use only public data.
3. **Raw readings in every batch:** each batch will carry a fingerprint of all its raw readings (`samples_root`). The first batch will be anchored on the real account, and its evidence published in two new public repositories, one written only by the proposer and one only by the verifier.

Also due in week 2 under freeze v3: every input path records how far its clock is off; each key is created on the machine that will use it, never in a browser; the reconciliation page reads the signers and thresholds from Stellar; and no energy is estimated across a gap longer than three readings when a meter drops out. Mid-week post: test A, rejected by the network. Later: code freeze on Fri 6 Nov, then 7 days on testnet that count for the final results, from Sun 8 Nov 00:00 to Sun 15 Nov 00:00, Chile time. That is earlier than the days 23–30 in our proposal, and inside the same 30 days.

### Links
- **Video (2:56):** https://youtube.com/shorts/4PBe8vSmcwM
- **Post on X:** https://x.com/ch1ngukim/status/2113590210952921290
- **What's new this week, commit by commit:** https://github.com/academiaseul/QWATT/compare/dia-1...semana-1
- **Pull requests:** [#4](https://github.com/academiaseul/QWATT/pull/4) prior work · [#2](https://github.com/academiaseul/QWATT/pull/2) README and docs · [#6](https://github.com/academiaseul/QWATT/pull/6) website · [#3](https://github.com/academiaseul/QWATT/pull/3) August pages retired · [#7](https://github.com/academiaseul/QWATT/pull/7), [#5](https://github.com/academiaseul/QWATT/pull/5), [#1](https://github.com/academiaseul/QWATT/pull/1) and [#8](https://github.com/academiaseul/QWATT/pull/8) the two flaws and the review · [#9](https://github.com/academiaseul/QWATT/pull/9) thresholds · [#10](https://github.com/academiaseul/QWATT/pull/10) Deliverable 1
- **CI runs, red before the fixes:** [#19](https://github.com/academiaseul/QWATT/actions/runs/39589564074) Flaw 1 · [#17](https://github.com/academiaseul/QWATT/actions/runs/39589526847) Flaw 2 · [#13](https://github.com/academiaseul/QWATT/actions/runs/39587187862) and [#25](https://github.com/academiaseul/QWATT/actions/runs/39593250856) review. **Green after:** [#29](https://github.com/academiaseul/QWATT/actions/runs/39593831385) (pull request) and [#30](https://github.com/academiaseul/QWATT/actions/runs/39593847463) (main). **Thresholds, green:** [#31](https://github.com/academiaseul/QWATT/actions/runs/39939377387) (pull request) and [#32](https://github.com/academiaseul/QWATT/actions/runs/39939391730) (main).
- **CI on main after the week's last code change:** [run #34](https://github.com/academiaseul/QWATT/actions/runs/39943161382), on `4ac5632`.
- **Repository:** https://github.com/academiaseul/QWATT. With Node.js 20 or later and git, run `npm test`; for the anchoring tests, `npm ci --prefix anchor` and then `npm run test:anchor`. No test connects to Stellar testnet.
- **Docs:** [prior work](docs/PRIOR-WORK.md) · [Deliverable 1 evidence](docs/DELIVERABLE-1-EVIDENCE.md) · [architecture freeze v3](docs/ARCHITECTURE-FREEZE-v3.md)
- **Browser demo** (prior work from August 2026, reworded this week): https://qwatt.org/verificacion.html

### Glossary
- **Testnet:** Stellar's test network, separate from its main network. QWATT uses only testnet.
- **Batch:** a package of 5-minute intervals of readings, checked and published together.
- **Rejected batch:** a batch that failed a check. It is published with its reason, but it is not anchored and adds no energy to the total.
- **Fingerprint (hash):** a short code computed from data. Changing a single byte changes it completely.
- **Chain of batches:** each batch carries the previous batch's fingerprint, so altering one breaks every batch after it.
- **Anchor:** to write a batch's fingerprint and the running energy total into a Stellar testnet transaction, where it is dated and cannot be edited.
- **Proposer:** our service that builds and publishes each batch and signs first.
- **Independent verifier:** a separate service with its own key that re-checks every batch from public data only, then co-signs. Today our own team operates it (it will run on a host of its own): it is independent in code and data, not in organization, which is why it may use only public data. Routine anchoring will use our two keys; the key held outside the team is needed to change signers or thresholds, and can stand in for the verifier.
- **Signers (2 of 3):** the keys allowed to sign for the anchoring account. The account, planned for next week, will have three: the proposer's, the verifier's and one held by a person outside the team. Any two can anchor, including our two team keys together; none can act alone.
- **Thresholds 2/2/3:** the signatures the account will need: 2 for any transaction, 2 to anchor, 3 to change signers or thresholds.
- **Horizon:** Stellar's public interface for reading what the network recorded.
- **CI:** the automated tests GitHub runs on every change. Red means a test failed; green means all passed.
- **Pull request (PR):** a proposed change that is reviewed, then merged into the main code.
- **Commit:** one saved change, with its date and author, named by a short code such as `bdd5784`.
- **Tag:** a fixed name for a point in the history. Ours are in Spanish: `dia-1` ("day 1") marks where prior work ends (the sprint started Mon 19 Oct), and `semana-1` ("week 1") marks the end of week 1.
- **Modbus, HTTP, CSV:** three ways readings arrive: an industrial meter protocol, a web request, a file.
- **Architecture freeze:** the document both founders agreed on that fixes the design and the weekly plan for the sprint; v3 is its third version.
- **Deliverable 1:** the first milestone in our proposal: read any meter (Modbus, HTTP or CSV) and get identical records.
- **Main:** the repository's main branch, the code everyone gets.
- **Item codes (S1, S2, DV-1 to DV-5, D1-1):** the numbers these items carry in our code review and in the architecture freeze, for readers who want the detail.

*QWATT is a project in development that runs only on Stellar testnet. QWATT is not electricity, an investment, a security or financial instrument, a renewable energy certificate (REC) or a carbon credit. It has no price and is not for sale.*
