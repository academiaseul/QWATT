# Stand-in drill and kill tests · Fri 18 Dec 2026 · `drill-2026-12-18`

Plan: `docs/DRILLS.md` at `main`, run three hours later than written there: T0 11:00 Chile (14:00 UTC),
`QWATT_RUN_START=2026-12-18T14:00:00Z`. Code on both hosts: `855a7bd00e4b63b63916e7fdf2f49802dc7ab7c5`.
Throwaway drill account `GCPQHMFDIWQGJEGNFH4CSISUGLVUGNMQ2BV3VVPUDDBTJUOWJAJ3QM3R` (format v2, 2/2/3,
master weight 0), set up 12:27:40Z, tx `7fca356f0dd52feeb987f8db994961f91b151d6e6722da8b8f5319d22790bb76`.
`anchor.json` sha256 `07fba1c30e0fe5f1475721f7f1c1498f53900a48db50ad0451a3a88f465d239d`, read aloud on
both hosts (A6: Jay confirmed on 19 Dec that he and Diego read it aloud to each other). Simulated input (A0) on Stellar testnet only.

| Step | Result | Time (UTC) | Notes |
|---|---|---|---|
| T0 | PASS | 14:00:00 | `replaying 2026-12-18_140000.csv`; `faults.json` run_start 14:00Z, no faults, signers = `anchor.json`, commit `855a7bd` |
| 0 Baseline | PASS | 15:01:50 | batch 0 (`QW#0`, tx `3cd8d366…`) signed by proposer + verifier; preflight READY on both hosts; RECONCILED |
| K7 | PASS | 15:27:03 (verifier journal) | test D in memory: refused `verifier.hash_mismatch`, `submitted: false` (`K7-D.json` says `verdict: INCOMPLETE` only because test D alone was run, as planned: not a failure) |
| 1 Stand-in | PASS | stop 15:26; sign 16:20:35; resume 16:26:58 | verifier stopped; batch 1 (`QW#1`, tx `9345748add17498d1d6b60a01d6aa6f92ec5e58feb4a9b9f18b5b34ad6dc8539`, ledger 6317436) signed by proposer + third signer as stand-in; the restarted verifier signed nothing for batch 1 (signed 1 → 1); RECONCILED, 1 stand-in |
| K1 | PASS | 15:21:06 → 15:21:16 | SIGKILL `qwatt-proposer`, back in 10 s, NRestarts 1. `systemctl kill` printed "Failed to send signal SIGKILL to auxiliary processes: Invalid argument"; the main process was killed (status=9/KILL) |
| K2 | PASS | ~16:28 (screenshot sent 16:29:22) | SIGKILL `qwatt-verifier`, back, `ActiveState=active`, NRestarts 1 (`verifier/K7-K2-terminal.png`, Jay's terminal). No double signature: every batch anchored once in the final reconcile (7/7) |
| K3 | PASS | live 17:01:13 (and again 17:01:23 by mistake) → 17:01:34; publish 17:01:42 → 17:02:12 | NRestarts 2 for live; no `index.lock` left; new commit 17:04:12; batches stayed on the hour. Batch 2 (`QW#2`, tx `d99bd14d…`) anchored once at 17:02:00. The double kill left no samples for 17:00:00–17:01:30, so interval 17:00–17:05 was rejected (`plausibility.energy_power`), as designed |
| K8 | PASS | 18:32:36 | the first NO_ANCHOR came from the **scheduled** run [50361569549](https://github.com/academiaseul/QWATT/actions/runs/50361569549) (red: NO_ANCHOR, VERIFIER_SILENT, VERIFIER_HOST_SILENT; the log does not say "an alert was not sent"). The manual run was not repeated: batch 3 was anchored at 18:41 |
| K4 (1st try) | NOT DONE | verifier started 18:41:09 | started before the expiry of batch 3's proposal (18:55:22): the verifier signed the still-valid proposal; batch 3 (`QW#3`, tx `460650630ee17e2b…`) anchored once at 18:41:15, refused 0. Operator error; evidence sound |
| K4 (2nd try, batch 4) | PASS | verifier stopped 19:31:38 (last tick 19:31:16; the published log lags and ends at 19:26:49); proposer started 19:42:47, after the stop; proposal 19:44:14, expiry 20:37:47, verifier 21:02:59, anchors 21:08:35 and 21:10:35 | expiry read by both founders and by Claude: 20:37:47Z. The verifier reported "proposal expired; awaiting a fresh one"; after the proposer restarted, batches 4 (`QW#4`) and 5 (`QW#5`) anchored once each, in order |
| K5 | PASS | restart 21:13:23, back 21:14:01 (verifier journal, clean shutdown); Ubuntu back 21:13:57; verifier 21:14:03 | `wsl --shutdown`; Ubuntu started by itself; three units active; no `index.lock` left; no double signature (batch 6 anchored once at 21:12:40) |
| K6 | NOT DONE | — | not run, for lack of time: its window (batch 6 close) clashed with the close and the audit deadline. The network cut was tested in A8 |
| Archive (two matching copies) | PASS | ~21:27 | archive-a (Diego, proposer host) and archive-b (Claude, outside both hosts): 9 transactions, 7 anchors, `transactions_jsonl_sha256` `49154810a31a4e416553aaa13bfafc8f2a7bc4176a8b9e7fe1770fa1ae5ad13e` in both |
| Close | PASS | proposer side 21:23:53–21:33; verifier side ~21:28 | final reconcile RECONCILED (7/7 anchored, 1 stand-in); all six units disabled and inactive; state moved aside to `*.drill-2026-12-18`. `live/audit.js` at 21:27:20: ok, no problems, 88/88 slots, no gaps or duplicates (87 accepted, 1 rejected: K3). `evidence-audit.js`: public history intact (evidence `a25eb32`, verifier log `e9a559f`) |

## Alerts from the verifier host's watchdog (verifier journal)

Read from `journal-verifier-2026-12-18.txt` by Diego. These are the watchdog's own alert events; the phone
notification times were not recorded separately.

| Alert | Raised (UTC) | Cleared (UTC) |
|---|---|---|
| VERIFIER_SILENT | 15:43:33 | 16:28:33 (45 min) |
| VERIFIER_SILENT | 17:28:36 | 18:43:37 (75 min) |
| NO_ANCHOR | 18:33:37 | 18:43:37 (10 min) |
| VERIFIER_SILENT | 19:48:39 | 21:03:41 (75 min) |
| NO_ANCHOR | 20:13:40 | 21:08:40 (55 min) |
| BACKLOG (batch 4) | 21:03:41 | 21:14:08 (10 min) |

One transient fault: at 14:20:12 the verifier logged `verifier.feed_unavailable`; it recovered by itself on the
next cycle.

## outside-check runs while the three repository variables were set (17:13Z to ~19:45Z)

| Run | Event | Result | Codes |
|---|---|---|---|
| [50346922905](https://github.com/academiaseul/QWATT/actions/runs/50346922905) (17:13:45) | manual (K4+K8 start) | green | `run_live: true` |
| [50361569549](https://github.com/academiaseul/QWATT/actions/runs/50361569549) (18:32:36) | scheduled | red | NO_ANCHOR, VERIFIER_SILENT, VERIFIER_HOST_SILENT (first NO_ANCHOR) |

## In this folder

- `account/`: the setup evidence from `setup-account.js submit` (made by Claude, outside both hosts; the
  one-time setup key was removed afterwards and has weight 0).
- `anchor.json` and `anchor.json.sha256`.
- `archive-b/`: Claude's archive of the drill account.
- `live-audit.json`, `evidence-audit.txt`: the audits on fresh clones.
- `outside-check/`: the logs of the two runs above.
- `verifier/K7-K2-terminal.png`: Jay's terminal on the verifier host: test D output, the stop/start of the
  verifier for the stand-in, `status.json` at resume, then K2 (`systemctl kill -s SIGKILL`, `NRestarts=1`).

**To add before merge:** `verifier/K7-D.json` and `verifier/journal-verifier-2026-12-18.txt` (Jay's host, 14:00–22:00 UTC; checked by Diego on 19 Dec, public values only); archive-interim and archive-a (Diego); reconcile outputs at baseline, after the
stand-in and at close; `systemctl show` before and after each kill; the third signer's two printed lines and `decisions.jsonl`; the proposer host's journal;
screenshots of the reconcile page. Public values only: no secret key, no recovery words, no alert topic.
