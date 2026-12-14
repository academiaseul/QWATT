# Stand-in drill and kill tests (V3-13)

These two drills were **not done** before the Instaward #1 run (WRITEUP.md, "Findings recorded by the
operators"). They were then planned for the week of 7–11 Dec, and they did not run then either. The
Instaward #2 statement of work says they ran on 7 Dec. That is wrong; the Week 1 post corrects it with
the date they actually run.

**Session: Tue 15 Dec 2026**, the day before the Stellar testnet reset (16 Dec). It runs on the real
hosts, on a **throwaway rehearsal account on Stellar testnet**, never on an account a public run depends
on. Nothing here touches the Instaward #1 run account `GDSE…4MDC` or its feed.

| | |
|---|---|
| Who | Diego (proposer host), Jay (verifier host), the third signer (their own computer, about 45 minutes) |
| When | A full working day, about **08:30–16:30 Chile time** (UTC−3). Batches close once an hour, so each "the next batch anchors once" check waits up to an hour. Hard stop **21:00**: the reset may start at 16 Dec 00:00 UTC, and after it the account and its history are gone. A step not done by 18:00 is recorded as NOT DONE. |
| Code | `main` at `855a7bd00e4b63b63916e7fdf2f49802dc7ab7c5` on both hosts **and** on the third signer's computer. No merge to `main` during the session. |
| Run name | `drill-2026-12-15` (spare: `drill-2026-12-15b`). Both were unused on 14 Dec (404 in both public repositories). A published run name is taken for good. |
| Account | A fresh 2/2/3 rehearsal account in **anchor format v2**: no marker payment, so no QWATT balance and no treasury key. Format v2 has never anchored on testnet before; batch 0 of this drill is its first anchor. |
| Keys | proposer `GDGTDIZGF5PY5UZHWLLRIF7O3VYR5ZSYBKG5GZOBNOCL7PC44IRQQT5T`, verifier `GAJCK4PA3CFEZNQD3TLVWWSMHIXGIBV33SIYWZM6CUTMLH7LQKKSYI3U`, third `GCA6IH2O4N3UOCLTEBEFQ6DA4Y4367G6SWRUTE47Y7VGBHIV64BAMBSD` (the Instaward #1 third key; if the third signer no longer holds it, they make a new one and that public key replaces it everywhere below **before** the account is created) |
| Evidence | Everything under `evidence/drills/2026-12-15/`: public values only (see section D). |

Rules:
- Confirm by voice before stopping or starting any service, and say which run it serves (Wed 11 Nov rule).
- **Never edit `qwatt-evidence` or `qwatt-verifier-log` by hand.** Both only grow and are audited commit by commit. A hand edit stays in the public history for good, fails the history audit for every run in the repository (Instaward #1's `run/` included) and stops the publisher.

**What changed from the first version of this plan (review of 14 Dec):**
- The run name goes in `QWATT_RUN`. `QWATT_RUN_NAME` does not exist.
- K7 runs in memory (test D), never as an edit to the public feed.
- K4 runs inside K8's window. While the proposer runs, it renews a proposal before it expires, so the verifier never sees an expired one.
- The stand-in step stops only `qwatt-verifier`, so the watchdog can raise and clear its alert.
- K5 does not open Ubuntu by hand.
- K6 cuts only the services' traffic, and the cut undoes itself.
- K8 is started by hand, because the outside scheduler stopped on 18 Nov.
- The session takes about 7 hours, not 2.

## A. The evening before (Mon 14 Dec)

**A1. Jay, on GitHub:**
- Settings of `academiaseul/qwatt-evidence` and `academiaseul/qwatt-verifier-log`: neither is archived, and each host's deploy key is still listed with write access.
- In `academiaseul/QWATT`, the Actions secret `QWATT_ALERT_WEBHOOK` still exists.

**A2. Both hosts: record, then stop what is left from Instaward #1.** Units left enabled start again on any reboot with the Instaward #1 settings, and `enable --now` tomorrow would not restart a unit that is already running.
- Save the output of `systemctl is-enabled qwatt-*` and `systemctl is-active qwatt-*`.
- Diego: `sudo systemctl disable --now qwatt-live qwatt-proposer qwatt-publish`.
- Jay: `sudo systemctl disable --now qwatt-verifier qwatt-verifier-log qwatt-watch`.
- Check again: all six inactive and disabled.

**A3. Both hosts: code.** With the units stopped:
- `sudo git -C /opt/qwatt fetch`
- `sudo bash /opt/qwatt/ops/deploy/host/install.sh --role proposer|verifier --commit 855a7bd00e4b63b63916e7fdf2f49802dc7ab7c5`
- `sudo bash /opt/qwatt/ops/deploy/host/check.sh --role proposer|verifier --commit 855a7bd00e4b63b63916e7fdf2f49802dc7ab7c5`

Fix any FAIL other than "not running". `install.sh` never starts a unit.

**A4. Both hosts: old state aside, new settings.**
- As root, move the state aside: `sudo sh -c 'cd /var/lib/qwatt && for d in feed verifier ops; do [ -e $d ] && mv $d $d.instaward1; done; install -d -o qwatt -g qwatt -m 750 feed verifier ops'`.
  - The proposer host also runs `sudo mv /var/lib/qwatt/refused.json /var/lib/qwatt/refused.instaward1.json` if the file exists.
  - Check with `sudo ls -la /var/lib/qwatt`.
  - Move, never delete. On 9 Nov a `sudo rm` with a glob deleted nothing and 193 old decisions leaked into a rehearsal log.
- Back up the settings: `sudo sh -c 'cd /etc/qwatt && for f in *.env; do cp $f $f.instaward1; done'`.
- Write the drill values (every URL ends in the run name):
  - **publish.env** and **verifier-log.env**: `QWATT_RUN=drill-2026-12-15`.
  - **live.env**:
    - `QWATT_RUN_START=now`;
    - `QWATT_RUN_DAYS=1` (one day schedules no simulated faults);
    - the three `QWATT_*_PUBLIC` keys above;
    - `QWATT_VERIFIER_LOG_URL=https://raw.githubusercontent.com/academiaseul/qwatt-verifier-log/main/drill-2026-12-15`.
  - **verifier.env**: `QWATT_FEED_URL=https://raw.githubusercontent.com/academiaseul/qwatt-evidence/main/drill-2026-12-15`.
  - **watch.env**: the drill account (after A6), both drill URLs, and the webhook unchanged.

  The keys in live.env are written into `faults.json` the first time `qwatt-live` starts and can never change afterwards. A wrong key burns the run name.
- Re-run `check.sh` (AT-17: no placeholders left).

**A5. The third signer, on their own computer** (Diego with them on a call):
- `git fetch && git checkout --detach 855a7bd00e4b63b63916e7fdf2f49802dc7ab7c5` in the full repository, not only `anchor/`.
- `npm ci --prefix anchor`, then `node anchor/tx.test.js` (13 passed).
- `stellar version --only-version` (28.1.0).
- `stellar keys address qwatt-third`, read aloud: `GCA6…MBSD`, or a new key (see Keys above).
- `node anchor/keys.js check --sign-with-key qwatt-third --expect <that key>` prints OK. It signs offline and sends nothing.
- Clock synced (within 120 s).
- `horizon-testnet.stellar.org`, `github.com` and `raw.githubusercontent.com` reachable.
- Free for one hour around T0 + 2 h tomorrow (about 10:45–11:45).

**A6. The rehearsal account** (the founder whose computer has stellar-cli, `anchor/node_modules` and this commit). These are RUNBOOK setup steps 4 and 6, with step 5 left out:
```bash
stellar keys generate qwatt-drill-setup --network testnet --fund
G_A=$(stellar keys address qwatt-drill-setup)
D=evidence/drills/2026-12-15
node anchor/setup-account.js build --account $G_A --proposer GDGTDIZGF5PY5UZHWLLRIF7O3VYR5ZSYBKG5GZOBNOCL7PC44IRQQT5T \
     --verifier GAJCK4PA3CFEZNQD3TLVWWSMHIXGIBV33SIYWZM6CUTMLH7LQKKSYI3U --third GCA6IH2O4N3UOCLTEBEFQ6DA4Y4367G6SWRUTE47Y7VGBHIV64BAMBSD --out setup.xdr
node anchor/setup-account.js submit setup.xdr --account $G_A --proposer GDGTDIZGF5PY5UZHWLLRIF7O3VYR5ZSYBKG5GZOBNOCL7PC44IRQQT5T \
     --verifier GAJCK4PA3CFEZNQD3TLVWWSMHIXGIBV33SIYWZM6CUTMLH7LQKKSYI3U --third GCA6IH2O4N3UOCLTEBEFQ6DA4Y4367G6SWRUTE47Y7VGBHIV64BAMBSD \
     --sign-with-key qwatt-drill-setup --evidence $D/account --out anchor.json
stellar keys rm qwatt-drill-setup
node -e 'const f="anchor.json",c=require("./"+f);c.anchor_format="v2";require("fs").writeFileSync(f,JSON.stringify(c,null,2)+"\n")'
node ops/preflight.js --config anchor.json
```
- **Ignore** the "then the funding transaction" line that `submit` prints. A v2 account is not funded.
- Check with `preflight.js`, not `setup-account.js --verify`. `--verify` ignores `anchor_format` and wrongly reports "QWATT balance covers payments ✗".
- The setup transaction still adds a trustline to the 24 Aug QWATT. That is harmless until the reset.
- Setup evidence goes under `evidence/drills/…`, never `evidence/account/<G>`: that path fails the site check R-ABCD.
- Send `anchor.json` (public values only) to the other founder and to the third signer. All three read `sha256sum anchor.json` aloud.
- On each host: `sudo install -m 644 anchor.json /etc/qwatt/anchor.json`, then `sudo -u qwatt -H node /opt/qwatt/anchor/keys.js check --sign-with-key qwatt-proposer|qwatt-verifier --account $G_A --config /etc/qwatt/anchor.json` reports a signer of weight 1.

**A7. Jay's PC (verifier host):**
- Install pending Windows updates, restart, and pause updates for 7 days. Set the power plan to never sleep.
- In Task Scheduler, check that the "QWATT WSL" task's last result is 0x0 or 0x41301. If not, enter the Windows password again in the task.
- In Ubuntu, check that `/var/log/journal` exists. If it does not, the logs are lost at K5, so export them first (see K5).
- Dry run of K5 with the units disabled: in PowerShell run `wsl --shutdown`, **do not** open Ubuntu, and wait 7 minutes. Then open it and check that `uptime -s` is earlier than the moment you opened it.

**A8. Diego's VPS (proposer host): dry run of K6 for one minute**, with the units disabled.
- First arm the undo: `sudo systemd-run --on-active=60 /usr/sbin/iptables -D OUTPUT -m owner --uid-owner qwatt -j REJECT`.
- Then cut: `sudo iptables -I OUTPUT -m owner --uid-owner qwatt -j REJECT`.
- While cut, `sudo -u qwatt curl -sI https://horizon-testnet.stellar.org` fails; after a minute it works again.
- Do the same with `ip6tables` if the VPS has IPv6.
- SSH is not affected: only the `qwatt` user's traffic is cut.

**A9. Jay: test the alert path** on his own computer, with the drill account:
- `QWATT_ANCHOR_ACCOUNT=$G_A QWATT_ALERT_WEBHOOK=<the topic> node ops/outside-check.js`, with no feed URL set.
- The phone receives SOURCE_DOWN ("a URL not set"), and the output does not say "an alert was not sent".
- Type the topic only in that shell, never in a file or a chat.
- Do not set the repository variables yet.

**A10. Reset time.** Look for Stellar's announced time for the 16 Dec reset. If it is unclear, plan for 15 Dec 21:00 in Chile (16 Dec 00:00 UTC).

## B. The session (Tue 15 Dec)

T0 is `run_start` in `drill-2026-12-15/faults.json`: the start rounded up to 5 minutes. Batch *n* closes about T0 + 60(*n*+1) minutes and is anchored a few minutes later. The clock times assume T0 ≈ 09:05.

Feed: `F=https://raw.githubusercontent.com/academiaseul/qwatt-evidence/main/drill-2026-12-15`. Log: `L=https://raw.githubusercontent.com/academiaseul/qwatt-verifier-log/main/drill-2026-12-15`.

**Reconcile** (any machine with Node 20 and this commit): `node anchor/reconcile-cli.js --feed $F --account $G_A`, and the same with `--json`.
- It exits 0 for RECONCILED and for PENDING. Read the verdict line.
- The command line prints the stand-in as lowercase "stand-in". The page `https://qwatt.org/reconcile.html?feed=<F>&account=<G_A>` shows the STAND-IN chip.

| Step | Who | When | Do | Expect |
|---|---|---|---|---|
| Pre-start | all, on a call | 08:30 | Commit `855a7bd…` on all three machines. All six units inactive. `/var/lib/qwatt` shows the `*.instaward1` folders. `check.sh` passes on both hosts (clock, AT-8). The `anchor.json` sha256 matches on three machines. The three keys in live.env equal the `anchor.json` signers. Open the CHECKLIST with UTC times. | Every value matches. If anything differs, stop and fix it first. |
| Start, verifier side | Jay | 08:55 | `sudo systemctl enable --now qwatt-verifier qwatt-verifier-log`, then `curl -s $L/status.json` | Public within about 2 minutes, with feed ending `/drill-2026-12-15` and counters at 0. A count of 193 means old state leaked: stop. |
| Start, proposer side | Diego | 09:00 | `sudo systemctl enable --now qwatt-live qwatt-publish`. Check `/var/lib/qwatt/feed/faults.json`: label, signers equal to `anchor.json`, `code_commit` `855a7bd…`, days 1. Then `sudo systemctl enable --now qwatt-proposer`. | `faults.json` public under `$F`. Write down T0. |
| Watchdog | Jay | ~09:10 | `sudo systemctl enable --now qwatt-watch`, once `faults.json` is public | No alert. |
| **0 Baseline** | both | T0+65 (~10:10) | Reconcile, plain and `--json`. On each host: `node /opt/qwatt/ops/preflight.js --config /etc/qwatt/anchor.json --feed $F --verifier-log $L` | **RECONCILED**, batch 0 signed by proposer + verifier. Preflight **READY** on both hosts. One normal batch, not two, because of the deadline (noted). |
| **K7** forged batch | Jay | ~10:12 | `sudo -u qwatt mkdir -p /home/qwatt/drill`, then `sudo -u qwatt -H node /opt/qwatt/anchor/tests-abcd.js d --config /etc/qwatt/anchor.json --feed $F --out /home/qwatt/drill/K7-D.json` | Step D refused with `verifier.hash_mismatch`, nothing submitted. The file's overall verdict reads INCOMPLETE because only D runs: that is expected. The batch is altered in memory only, so no line reaches the public log (noted). |
| **1 Stand-in**, stop | Jay | ~10:15 | `sudo systemctl stop qwatt-verifier` only. `qwatt-watch` keeps running. | Verifier inactive and not restarted (a clean stop). VERIFIER_SILENT reaches the phone about 15 minutes later: note the time. |
| **K1** | Diego | ~10:20 | `sudo systemctl kill -s SIGKILL qwatt-proposer`, then `systemctl show qwatt-proposer -p NRestarts -p ActiveState` | Active again about 10 s later, `NRestarts` +1. |
| **K3** | Diego | ~10:30 | `sudo systemctl kill -s SIGKILL qwatt-live`; once it is back, `sudo systemctl kill -s SIGKILL qwatt-publish`. Then `sudo ls /var/lib/qwatt/evidence-repo/.git/index.lock` | live back in about 10 s, publish in about 30 s. A new commit under `$F` within about 3 minutes, and no sample later than the present. If `index.lock` is left and `pgrep -u qwatt git` shows nothing, run `sudo -u qwatt rm` on it and record a finding. |
| **1 Stand-in**, sign | third signer (founders on the call) | ~11:05 | Once `pending/qwatt-chispa-01-000001.xdr` shows under `drill-2026-12-15/` on github.com: `node anchor/verifier.js --stand-in --feed $F --config anchor.json --sign-with-key qwatt-third --state ./stand-in-state-2026-12-15` (a new folder). On a `wait` result, run it again a minute later. | Exit 0, `anchored`. Reconcile: batch 1 signed by proposer + third, role stand-in, still RECONCILED. The third signer sends the two printed lines and `stand-in-state-2026-12-15/decisions.jsonl` (public data). Take a screenshot of the page. |
| **1 Stand-in**, resume | Jay | ~11:15 | `sudo systemctl start qwatt-verifier`, then `curl -s localhost:8090/status.json` | The verifier signs nothing for batch 1. The watchdog sends "resolved" for VERIFIER_SILENT. |
| **K2** | Jay | ~11:20 | `sudo systemctl kill -s SIGKILL qwatt-verifier` | Back about 10 s later. It resumes from the chain and the feed, with no double signature. |
| Interim archive | Diego (and Claude, from outside both hosts) | ~11:30 | `node ops/archive-run.js --account $G_A --out $D/archive-interim` | Batches 0 and 1 are archived, in case the reset comes early. |
| K1–K3 result | Jay | T0+185 (~12:10) | Reconcile after batch 2 | Batch 2 anchored once, by proposer + verifier. RECONCILED. K1, K2, K3: PASS. |
| **K4 + K8**, start | Jay | ~12:12 | `sudo systemctl stop qwatt-verifier` (watch keeps running). In QWATT → Settings → Variables, set `QWATT_ANCHOR_ACCOUNT=$G_A`, `QWATT_FEED_URL=$F`, `QWATT_VERIFIER_LOG_URL=$L`. Actions → outside-check → Run workflow. | That run is green, with `"run_live":true`. |
| K4/K8, proposer down | Diego | ~13:05 | Once `pending/qwatt-chispa-01-000003.xdr` is public: `sudo systemctl stop qwatt-proposer` | Inactive, not restarted. The batch 3 proposal stays unsigned and expires about 55 minutes after it was built. |
| **K8** | Jay | at least 91 min after batch 2's anchor time on Horizon (~13:45) | Actions → outside-check → Run workflow. Save the run URL and its log. Then delete the variable `QWATT_ANCHOR_ACCOUNT`. | The run is red with **NO_ANCHOR** (record any VERIFIER_SILENT and HOST_SILENT codes too). The log does **not** say "an alert was not sent", and the phone receives the alert: note the time. The watchdog's own NO_ANCHOR also arrives. |
| **K4** | Jay, then Diego | after the batch 3 proposal has expired (~14:05) | Jay: `sudo systemctl start qwatt-verifier`, then `curl -s localhost:8090/status.json`. Then Diego: `sudo systemctl start qwatt-proposer` | The verifier shows "proposal expired; awaiting a fresh one", with no refusal. A fresh proposal follows. Batches 3 and 4 each anchor once, in order. RECONCILED. |
| **K5** | Jay | ~14:25 | If `/var/log/journal` is missing: `journalctl -u 'qwatt-*' --utc -o short-iso-precise > ~/drill/journal-preK5.txt`. In PowerShell: `wsl --shutdown`. **Do not open Ubuntu.** After 7 minutes, open it: `uptime -s` and `systemctl is-active qwatt-verifier qwatt-verifier-log qwatt-watch` | Ubuntu started by itself (`uptime -s` before you opened it, within about 5 minutes of the shutdown). All three units active, no double signature. |
| **K6** | Diego | from 3 min before batch 5 closes to 9 min after (~15:02–15:14) | `sudo systemd-run --on-active=12min /usr/sbin/iptables -D OUTPUT -m owner --uid-owner qwatt -j REJECT`, then `sudo iptables -I OUTPUT -m owner --uid-owner qwatt -j REJECT` (and the same with `ip6tables` if IPv6) | No commit under `$F` and no transaction from the account while it is cut. After the automatic undo, batch 5 is published and anchored once, in order. RECONCILED. |

`SIGKILL` is the crash case: the unit is restarted after `RestartSec` (10 s for live, proposer and verifier; 30 s for publish, verifier-log and watch). A plain `systemctl stop` (SIGTERM) is a clean stop and is **not** restarted (V3-13a). K4 and K8 rely on that.

**If the day runs late, in this order of priority:**
1. baseline;
2. stand-in;
3. K1–K3;
4. K4/K7/K8;
5. the archive (never skipped);
6. K5 and K6 last.

## C. Close (~15:20, finished by 18:00)

1. Final reconcile, plain and `--json`, and a PDF or screenshot of the reconcile page.
2. `node ops/archive-run.js --account $G_A --out $D/archive-a`, and a second run into `$D/archive-b` by the other founder (or by Claude, from outside both hosts). The two manifests' `transactions_jsonl_sha256` match.
3. Fresh clones of both public repositories:
   - `node ops/evidence-audit.js <clone> --kind evidence`, and `--kind verifier-log` on the other: "public history intact". Record the head commits.
   - `node live/audit.js <evidence clone>/drill-2026-12-15 --json`.
4. Journals of every unit with `--utc -o short-iso-precise`.
5. After the last pushes show on GitHub:
   - Diego: `sudo systemctl disable --now qwatt-live qwatt-proposer qwatt-publish`.
   - Jay: `sudo systemctl disable --now qwatt-verifier qwatt-verifier-log qwatt-watch`.

   Leave nothing enabled: the run would otherwise go on past the reset, and its state would mix with the Instaward #2 ceremony's.
6. Move the drill state aside as root, `mv` to `*.drill-2026-12-15`, and recreate the folders with `install -d -o qwatt -g qwatt -m 750`.
7. Check that the repository variable `QWATT_ANCHOR_ACCOUNT` is deleted. After the reset, both GDSE…4MDC and the drill account return 404 and would page the phone on every scheduled run. Set the variables again only for the Instaward #2 account.
8. Fill in the CHECKLIST and open a pull request with `evidence/drills/2026-12-15/`. Update KEY-MANAGEMENT.md "Still open" and WRITEUP's "Not done" line.

## D. Evidence (`evidence/drills/2026-12-15/`, public values only)

- `CHECKLIST.md`: the table below with UTC times.
- `account/`: from `setup-account.js submit`.
- `anchor.json`: with its sha256.
- The A2 unit states.
- `reconcile-*.txt` and `reconcile-*.json`: at baseline, after the stand-in and at close.
- `archive-interim/`, `archive-a/`, `archive-b/`.
- `K7-D.json`.
- The third signer's output and `decisions.jsonl`.
- The K8 run URL and log, and the time of the phone alert.
- `systemctl show` before and after each kill.
- The journals.
- The `evidence-audit.js` and `live/audit.js` outputs.
- Screenshots of the reconcile page.

The Week 1 post links this folder, not stellar.expert: the account is gone after the reset.

## Checklist

| Step | Result (PASS / FAIL / NOT DONE) | Time (UTC) | Notes |
|---|---|---|---|
| 0 Baseline | | | one batch (deadline) |
| 1 Stand-in | | | |
| K1 | | | |
| K2 | | | |
| K3 | | | index.lock left? |
| K4 | | | inside K8's window |
| K5 | | | |
| K6 | | | cut scoped to user qwatt |
| K7 | | | test D, in memory |
| K8 | | | manual dispatch |
| Archive (two matching copies) | | | |
