# Stand-in drill and kill tests (V3-13)

These two drills were **not done** before the Instaward #1 run (WRITEUP.md, "Findings recorded by the
operators"). They were then planned for the week of 7–11 Dec, and they did not run then either. The
Instaward #2 statement of work says they ran on 7 Dec. That is wrong; the Week 1 post corrects it with
the date they actually run.

**Session: Fri 18 Dec 2026.** It does not move: the third signer has confirmed Fri 18 Dec. It was set for Tue 15 Dec, to finish before a
Stellar testnet reset on 16 Dec. It did not run on 15 Dec. There is no reset in December: Stellar took
the 16 Dec reset off its calendar on 24 Nov (stellar-docs #3197), and its page says no resets remain in
2026. Testnet keeps running (ledger 6,279,572 at 11:45 UTC on 16 Dec). So the drill no longer has to
fit before a date.

**If the Instaward #2 ceremony is not ready on Thu 17 Dec** (agreed 16 Dec): the drill still runs on
Fri 18 Dec, as below. The ceremony then runs after the drill has closed. In fact the drill closed at
21:33 UTC (18:33 Chile), too late that day, so the ceremony is on Sat 19 or Sun 20 Dec, and the relay
and the event archive start right after it. Deliverable 1 is due Sun 20 Dec. The ceremony uses the holders' own machines, not the two hosts; the relay
and the event archive use the hosts, so they start only after the drill's close (section C).

It runs on the real
hosts, on a **throwaway rehearsal account on Stellar testnet**, never on an account a public run depends
on. Nothing here touches the Instaward #1 run account `GDSE…4MDC` or its feed.

| | |
|---|---|
| Who | Diego (proposer host), Jay (verifier host), the third signer (their own computer, about 45 minutes) |
| When | A full working day, about **07:30–15:30 Chile time** (UTC−3). The run starts at exactly **08:00 Chile (11:00 UTC)**, a whole hour (see B). Batches close once an hour, so each "the next batch anchors once" check waits up to an hour. A step not done by 17:00 is recorded as NOT DONE. Every time is one hour earlier than first planned (agreed 16 Dec), so the third signer's step falls at about 10:00 Chile. |
| Code | The commit `855a7bd00e4b63b63916e7fdf2f49802dc7ab7c5` (what `main` was on 14 Dec) on both hosts **and** on the third signer's computer. Use this commit, not whatever `main` is on the day: `main` may move before the session. No merge to `main` during the session. |
| Run name | `drill-2026-12-18` (spare: `drill-2026-12-18b`). Both were unused on 16 Dec (404 in both public repositories). Check again the evening before. A published run name is taken for good. |
| Account | A fresh 2/2/3 rehearsal account in **anchor format v2**: no marker payment, so no QWATT balance and no treasury key. Format v2 has never anchored on testnet before; batch 0 of this drill is its first anchor. |
| Keys | proposer `GDGTDIZGF5PY5UZHWLLRIF7O3VYR5ZSYBKG5GZOBNOCL7PC44IRQQT5T`, verifier `GAJCK4PA3CFEZNQD3TLVWWSMHIXGIBV33SIYWZM6CUTMLH7LQKKSYI3U`, third `GCA6IH2O4N3UOCLTEBEFQ6DA4Y4367G6SWRUTE47Y7VGBHIV64BAMBSD` (the Instaward #1 third key; if the third signer no longer holds it, they make a new one and that public key replaces it everywhere below **before** the account is created). The recovery words of the proposer key `GDGT…QT5T` were exposed in a screenshot on 7 Dec. It is fine for this throwaway account, but it is not used for Instaward #2: Diego makes a new anchoring proposer key for that ([KEY-MANAGEMENT.md](KEY-MANAGEMENT.md)). |
| Evidence | Everything under `evidence/drills/2026-12-18/`: public values only (see section D). |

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

**Second check (14 Dec, evening):**
- The run starts on a whole hour. Samples files cover whole UTC hours, so a start at 08:05 would fail the public feed's audit.
- `qwatt-live` starts alone and its `faults.json` is checked before anything is published.
- The watchdog gets the drill account.
- K4 waits for the exact expiry time.
- The close stops the proposer before the archives are made.
- K3 restarts `qwatt-live` just after a batch closes (11:01), so the batches stay on the hour.
- The stand-in resume waits for the third signer's `anchored`.

## A. The evening before (Thu 17 Dec)

**A1. Jay, on GitHub:**
- Settings of `academiaseul/qwatt-evidence` and `academiaseul/qwatt-verifier-log`: neither is archived, and each host's deploy key is still listed with write access.
- In `academiaseul/QWATT`, the Actions secret `QWATT_ALERT_WEBHOOK` still exists.

**A2. Both hosts: record, then stop what is left from Instaward #1.** Units left enabled start again on any reboot with the Instaward #1 settings, and `enable --now` tomorrow would not restart a unit that is already running.
- Save the output of these (name the units; a `qwatt-*` pattern does not list units that are not loaded):
  - Diego: `systemctl is-enabled qwatt-live qwatt-proposer qwatt-publish; systemctl is-active qwatt-live qwatt-proposer qwatt-publish`.
  - Jay: `systemctl is-enabled qwatt-verifier qwatt-verifier-log qwatt-watch; systemctl is-active qwatt-verifier qwatt-verifier-log qwatt-watch`.
- Diego: `sudo systemctl disable --now qwatt-live qwatt-proposer qwatt-publish`.
- Jay: `sudo systemctl disable --now qwatt-verifier qwatt-verifier-log qwatt-watch`.
- Check again: all six inactive and disabled.

**A3. Both hosts: code.** With the units stopped:
- `sudo git -C /opt/qwatt fetch`
- `sudo git -C /opt/qwatt checkout --detach 855a7bd00e4b63b63916e7fdf2f49802dc7ab7c5` (`install.sh` stops unless the checkout is already at that commit)
- `sudo bash /opt/qwatt/ops/deploy/host/install.sh --role proposer|verifier --commit 855a7bd00e4b63b63916e7fdf2f49802dc7ab7c5`
- `sudo bash /opt/qwatt/ops/deploy/host/check.sh --role proposer|verifier --commit 855a7bd00e4b63b63916e7fdf2f49802dc7ab7c5`

Fix any FAIL. `check.sh` also lists the units that are running: with A2 done, none should be. `install.sh` never starts a unit.

**A4. Both hosts: old state aside, new settings.**
- As root, move the state aside: `sudo sh -c 'cd /var/lib/qwatt && for d in feed verifier ops; do [ -e $d ] && mv $d $d.instaward1; done; install -d -o qwatt -g qwatt -m 750 feed verifier ops'`.
  - The proposer host also runs `sudo mv /var/lib/qwatt/refused.json /var/lib/qwatt/refused.instaward1.json` if the file exists.
  - Check with `sudo ls -la /var/lib/qwatt`.
  - Move, never delete. On 9 Nov a `sudo rm` with a glob deleted nothing and 193 old decisions leaked into a rehearsal log.
- Back up the settings: `sudo sh -c 'cd /etc/qwatt && for f in *.env; do cp $f $f.instaward1; done; [ -e anchor.json ] && cp anchor.json anchor.instaward1.json; true'` (A6 replaces `anchor.json`).
- Write the drill values (every URL ends in the run name):
  - **publish.env** and **verifier-log.env**: `QWATT_RUN=drill-2026-12-18`.
  - **live.env**:
    - `QWATT_RUN_START=2026-12-18T11:00:00Z` (08:00 Chile, a whole hour; `qwatt-live` started before then waits for it);
    - `QWATT_RUN_DAYS=1` (one day schedules no simulated faults);
    - the three `QWATT_*_PUBLIC` keys above;
    - `QWATT_VERIFIER_LOG_URL=https://raw.githubusercontent.com/academiaseul/qwatt-verifier-log/main/drill-2026-12-18`.
  - **verifier.env**: `QWATT_FEED_URL=https://raw.githubusercontent.com/academiaseul/qwatt-evidence/main/drill-2026-12-18`.
  - **watch.env**: both drill URLs, and the webhook unchanged. The drill account is set at the end of A6.

  The keys in live.env are written into `faults.json` the first time `qwatt-live` starts and can never change afterwards. Correcting live.env then does not help: `qwatt-live` exits with an error and restarts every 10 seconds.
  - Caught before `qwatt-publish` starts (B checks for this): stop `qwatt-live`, move `/var/lib/qwatt/feed` aside, recreate it with `install -d -o qwatt -g qwatt -m 750`, fix live.env and start again. The run name is still unused. If this is finished after 07:58, also set `QWATT_RUN_START=2026-12-18T12:00:00Z` and add one hour to every time in B.
  - Caught after `qwatt-publish` has pushed: the run name is taken. Stop all units. On each host, move `feed`, `verifier` and `ops` under `/var/lib/qwatt` aside (and `refused.json` on the proposer host) and recreate the folders with `install -d -o qwatt -g qwatt -m 750`. Switch all five files to the spare `drill-2026-12-18b` (`QWATT_RUN` in publish.env and verifier-log.env, the URLs in live.env, verifier.env and watch.env), set `QWATT_RUN_START` to the next whole hour, and set `F`, `L` and `D` again in every shell with the new name.
- Re-run `check.sh` (AT-17: no placeholders left).

**A5. The third signer, on their own computer** (Diego with them on a call):
- `git fetch && git checkout --detach 855a7bd00e4b63b63916e7fdf2f49802dc7ab7c5` in the full repository, not only `anchor/`.
- `npm ci --prefix anchor`, then `node anchor/tx.test.js` (13 passed).
- `stellar version --only-version` (28.1.0).
- `stellar keys address qwatt-third`, read aloud: `GCA6…MBSD`, or a new key (see Keys above).
- `node anchor/keys.js check --sign-with-key qwatt-third --expect <that key>` prints OK. It signs offline and sends nothing.
- Clock synced (within 120 s).
- `horizon-testnet.stellar.org`, `github.com` and `raw.githubusercontent.com` reachable.
- Free for one hour around T0 + 2 h tomorrow (about 09:45–10:45).

**A6. The rehearsal account** (the founder whose computer has stellar-cli, `anchor/node_modules` and this commit). These are RUNBOOK setup steps 4 and 6, with step 5 left out:
```bash
stellar keys generate qwatt-drill-setup --network testnet --fund
G_A=$(stellar keys address qwatt-drill-setup)
D=evidence/drills/2026-12-18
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
- The setup transaction still adds a trustline to the 24 Aug QWATT. That is harmless: a v2 account never pays with it.
- Setup evidence goes under `evidence/drills/…`, never `evidence/account/<G>`: that path fails the site check R-ABCD.
- Send `anchor.json` (public values only) to the other founder and to the third signer. All three read `sha256sum anchor.json` aloud.
- On each host:
  ```bash
  sudo install -m 644 anchor.json /etc/qwatt/anchor.json
  G_A=$(node -p 'require("/etc/qwatt/anchor.json").anchor_account')
  sudo -u qwatt -H node /opt/qwatt/anchor/keys.js check --sign-with-key qwatt-proposer --account $G_A --config /etc/qwatt/anchor.json
  ```
  Jay uses `qwatt-verifier` in the last line. Each reports a signer of weight 1.
- Jay, on the verifier host: put the drill account in the watchdog's settings and check it:
  ```bash
  sudo sed -i "s/^QWATT_ANCHOR_ACCOUNT=.*/QWATT_ANCHOR_ACCOUNT=$G_A/" /etc/qwatt/watch.env
  sudo grep '^QWATT_ANCHOR_ACCOUNT=' /etc/qwatt/watch.env
  ```
  It must show the drill account, not `GDSE…4MDC`. `check.sh` cannot catch the old account: it is a real key, not a placeholder.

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

**A9. Jay: test the alert path** on his own computer, in a QWATT checkout at this commit, with `anchor.json` from A6 in it:
```bash
unset QWATT_FEED_URL QWATT_VERIFIER_LOG_URL
G_A=$(node -p 'require("./anchor.json").anchor_account')
read -rs QWATT_ALERT_WEBHOOK; export QWATT_ALERT_WEBHOOK
QWATT_ANCHOR_ACCOUNT=$G_A node ops/outside-check.js; echo "exit $?"
unset QWATT_ALERT_WEBHOOK
```
- At the `read` line, paste the full alert URL (the same value as the GitHub secret) and press Enter. Nothing shows, and it stays out of the shell history. Never put it in a file or a chat.
- Expect `exit 1` and the line `[QWATT ALERT] SOURCE_DOWN: cannot read: the feed (QWATT_FEED_URL is not set); the verifier log (QWATT_VERIFIER_LOG_URL is not set)`. The phone receives it as "QWATT SOURCE_DOWN", and the output does not say "an alert was not sent".
- Do not set the repository variables yet.

## B. The session (Fri 18 Dec)

T0 is `run_start` in `drill-2026-12-18/faults.json`: **08:00 Chile, 11:00 UTC**, set in live.env. Batch *n* closes at T0 + 60(*n*+1) minutes, so on the hour (batch 0 at 09:00, batch 1 at 10:00, …), and is anchored a few minutes later.

**Why a whole hour:** samples files cover whole UTC hours and go public only once their hour has ended, while a batch's raw rows go public with the batch. With batches on the hour, both go out together. With a start at 08:05, the public feed would hold raw rows from files not yet published, `live/audit.js` would fail, and stopping the publisher early would make that permanent.

**If `qwatt-live` cannot be started before 08:00:** do not start it late. Change live.env to `QWATT_RUN_START=2026-12-18T12:00:00Z` and add one hour to every time below. A late start would begin batch 0 with a gap and put every batch off the hour.

**In every shell** (each host, Jay's and Diego's computers, the third signer's), from the root of the QWATT checkout:
```bash
F=https://raw.githubusercontent.com/academiaseul/qwatt-evidence/main/drill-2026-12-18
L=https://raw.githubusercontent.com/academiaseul/qwatt-verifier-log/main/drill-2026-12-18
D=evidence/drills/2026-12-18
```
Then, on a host:
```bash
G_A=$(node -p 'require("/etc/qwatt/anchor.json").anchor_account')
```
Anywhere else (with the `anchor.json` from A6 in the checkout):
```bash
G_A=$(node -p 'require("./anchor.json").anchor_account')
```
`echo $G_A` must print the drill account. A new terminal starts empty: set these again.

**Reconcile** (any machine with Node 20 and this commit): `node anchor/reconcile-cli.js --feed $F --account $G_A`, and the same with `--json`.
- It exits 0 for RECONCILED and for PENDING. Read the verdict line.
- The command line prints the stand-in as lowercase "stand-in". The page `https://qwatt.org/reconcile.html?feed=<F>&account=<G_A>` shows the STAND-IN chip.

| Step | Who | When | Do | Expect |
|---|---|---|---|---|
| Pre-start | all, on a call | 07:30 | Commit `855a7bd…` on all three machines. All six units inactive. `/var/lib/qwatt` shows the `*.instaward1` folders. `check.sh` passes on both hosts (clock, AT-8). The `anchor.json` sha256 matches on three machines. The three keys in live.env equal the `anchor.json` signers. live.env has `QWATT_RUN_START=2026-12-18T11:00:00Z`. Jay: `sudo grep '^QWATT_ANCHOR_ACCOUNT=' /etc/qwatt/watch.env` equals `echo $G_A`. Open the CHECKLIST with UTC times. | Every value matches. If anything differs, stop and fix it first. |
| Start, verifier side | Jay | 07:40 | `sudo systemctl enable --now qwatt-verifier qwatt-verifier-log`, then about 2 minutes later `curl -s $L/status.json` | Public, with feed ending `/drill-2026-12-18` and counters at 0. A count of 193 means old state leaked: stop. |
| Start, proposer side | Diego | 07:45, done by 07:55 | 1. `sudo systemctl enable --now qwatt-live` **alone**. 2. `sudo cat /var/lib/qwatt/feed/faults.json`: `run_start` `2026-12-18T11:00:00.000Z`, `run_end` a day later, no faults, signers equal to `anchor.json`, `code_commit` `855a7bd…`. 3. Only if all of that matches: `sudo systemctl enable --now qwatt-publish`, then `sudo systemctl enable --now qwatt-proposer`. | `qwatt-live` waits for 08:00. `faults.json` public under `$F` within a few minutes. If step 2 shows a wrong value, do **not** start `qwatt-publish`: see A4 (the run name is still unused). |
| Watchdog | Jay | ~07:55 | `sudo systemctl enable --now qwatt-watch`, once `faults.json` is public | No alert. |
| T0 | Diego | 08:01 | `sudo journalctl -u qwatt-live -n 3` | "replaying 2026-12-18_110000.csv". Write down T0 (11:00 UTC). |
| **0 Baseline** | both | T0+65 (~09:05) | Reconcile, plain and `--json`. On each host: `node /opt/qwatt/ops/preflight.js --config /etc/qwatt/anchor.json --feed $F --verifier-log $L` | **RECONCILED**, batch 0 signed by proposer + verifier. Preflight **READY** on both hosts. One normal batch, not two, because of the deadline (noted). |
| **K7** forged batch | Jay | ~09:07 | `sudo -u qwatt mkdir -p /home/qwatt/drill`, then `sudo -u qwatt -H node /opt/qwatt/anchor/tests-abcd.js d --config /etc/qwatt/anchor.json --feed $F --out /home/qwatt/drill/K7-D.json` | Step D refused with `verifier.hash_mismatch`, nothing submitted. The file's overall verdict reads INCOMPLETE because only D runs: that is expected. The batch is altered in memory only, so no line reaches the public log (noted). |
| **1 Stand-in**, stop | Jay | ~09:10 | `sudo systemctl stop qwatt-verifier` only. `qwatt-watch` keeps running. | Verifier inactive and not restarted (a clean stop). VERIFIER_SILENT reaches the phone about 15 minutes later: note the time. |
| **K1** | Diego | ~09:15 | `sudo systemctl kill -s SIGKILL qwatt-proposer`, then `systemctl show qwatt-proposer -p NRestarts -p ActiveState` | Active again about 10 s later, `NRestarts` +1. |
| **1 Stand-in**, sign | third signer (founders on the call) | ~10:02 | Once `pending/qwatt-chispa-01-000001.xdr` shows under `drill-2026-12-18/` on github.com: `node anchor/verifier.js --stand-in --feed $F --config anchor.json --sign-with-key qwatt-third --state ./stand-in-state-2026-12-18` (a new folder). On a `wait` result, run it again a minute later. | Exit 0, `anchored`. Reconcile: batch 1 signed by proposer + third, role stand-in, still RECONCILED. The third signer sends the two printed lines and `stand-in-state-2026-12-18/decisions.jsonl` (public data). Take a screenshot of the page. |
| **1 Stand-in**, resume | Jay | ~10:10 | **Only after the third signer's run printed `anchored`** (otherwise the verifier signs batch 1 and the stand-in test is lost): `sudo systemctl start qwatt-verifier`, wait 30 seconds, then `curl -s localhost:8090/status.json` | The verifier signs nothing for batch 1. The watchdog sends "resolved" for VERIFIER_SILENT. (Before its first tick, status.json can show no result: wait and ask again.) |
| **K2** | Jay | ~10:15 | `sudo systemctl kill -s SIGKILL qwatt-verifier` | Back about 10 s later. It resumes from the chain and the feed, with no double signature. |
| Interim archive | Diego (and Claude, from outside both hosts) | ~10:25 | `node ops/archive-run.js --account $G_A --out $D/archive-interim` | Batches 0 and 1 are archived, in case the day stops early. |
| **K3** | Diego | **11:01–11:03**, once `sudo ls /var/lib/qwatt/feed/batches/` lists `qwatt-chispa-01-000002.json`. If it is past 11:03, wait for 12:01–12:03; never in the middle of an hour | `sudo systemctl kill -s SIGKILL qwatt-live`; once it is back, `sudo systemctl kill -s SIGKILL qwatt-publish`. Then `sudo ls /var/lib/qwatt/evidence-repo/.git/index.lock` | live back in about 10 s, publish in about 30 s. A new commit under `$F` within about 3 minutes, and no sample later than the present. Batches stay on the hour (see the note under the table). If `index.lock` is left and `pgrep -u qwatt git` shows nothing, run `sudo -u qwatt rm` on it and record a finding. |
| K1–K3 result | Jay | ~11:10, after K3 | Reconcile after batch 2 | Batch 2 anchored once, by proposer + verifier. RECONCILED. K1, K2, K3: PASS. Note batch 2's anchor time on Horizon. |
| **K4 + K8**, start | Jay | ~11:12, once batch 2 is anchored | `sudo systemctl stop qwatt-verifier` (watch keeps running). In QWATT → Settings → Secrets and variables → Actions → Variables, set `QWATT_ANCHOR_ACCOUNT=$G_A`, `QWATT_FEED_URL=$F`, `QWATT_VERIFIER_LOG_URL=$L`. Actions → outside-check → Run workflow. | That run is green, with `"run_live":true`. |
| K4/K8, proposer down | Diego | ~12:02 | Once `pending/qwatt-chispa-01-000003.xdr` is public: `sudo systemctl stop qwatt-proposer` | Inactive, not restarted. The batch 3 proposal stays unsigned. |
| K4, expiry time | Jay | right after | On the verifier host, run the **expiry command** under this table. | A UTC time about 55 minutes after batch 3's proposal was built (about 15:56 UTC, 12:56 Chile). Write it down: K4 starts only after it. |
| **K8** | Jay | at least 91 min after batch 2's anchor time (~12:40) | Actions → outside-check → Run workflow. Save the run URL and its log. Then delete the variable `QWATT_ANCHOR_ACCOUNT`. | The run is red with **NO_ANCHOR**. The log does **not** say "an alert was not sent", and the phone receives the alert: note the time. The watchdog's own NO_ANCHOR also arrives. |
| **K4** | Jay, then Diego | after the expiry time written down (~13:00) | Jay: `sudo systemctl start qwatt-verifier`, wait 30 seconds, `curl -s localhost:8090/status.json`. Only when it reads "proposal expired; awaiting a fresh one", Diego: `sudo systemctl start qwatt-proposer` | No refusal. A fresh proposal follows. Batches 3 and 4 each anchor once, in order (check ~13:10). RECONCILED. |
| **K5** | Jay | ~13:20 | `mkdir -p ~/drill`. If `/var/log/journal` is missing: `journalctl -u 'qwatt-*' --utc -o short-iso-precise > ~/drill/journal-preK5.txt`. In PowerShell: `wsl --shutdown`. **Do not open Ubuntu.** After 7 minutes, open it: `uptime -s`, `systemctl is-active qwatt-verifier qwatt-verifier-log qwatt-watch`, and `sudo ls /var/lib/qwatt/verifier-log-repo/.git/index.lock` | Ubuntu started by itself (`uptime -s` before you opened it, within about 5 minutes of the shutdown). All three units active, no double signature. If `index.lock` is left and `pgrep -u qwatt git` shows nothing, run `sudo -u qwatt rm` on it and record a finding (as in K3). |
| **K6** | Diego | from 3 min before batch 5 closes to 9 min after (~13:57–14:09) | `sudo systemd-run --on-active=12min /usr/sbin/iptables -D OUTPUT -m owner --uid-owner qwatt -j REJECT`, then `sudo iptables -I OUTPUT -m owner --uid-owner qwatt -j REJECT` (and the same with `ip6tables` if IPv6) | No commit under `$F` and no transaction from the account while it is cut. After the automatic undo, batch 5 is published and anchored once, in order (~14:12). RECONCILED. The watchdog may send FEED_STALE at about 14:10 and then "resolved": expected (the feed stops moving during the cut). |

**Expiry command** (K4, on the verifier host; paste it as one line):
```bash
curl -s $F/pending/qwatt-chispa-01-000003.xdr | node -e 'const S=require("/opt/qwatt/anchor/node_modules/@stellar/stellar-sdk");let x="";process.stdin.on("data",d=>x+=d).on("end",()=>console.log(new Date(1000*Number(new S.Transaction(x.trim(),S.Networks.TESTNET).timeBounds.maxTime)).toISOString()))'
```

**GitHub's own schedule is still on.** `outside-check.yml` still runs every 15 minutes by itself (only the outside dispatcher stopped). While the three variables are set (~11:07 until the deletion at K8), scheduled runs can fire too: from about 11:27 they may page VERIFIER_SILENT, VERIFIER_HOST_SILENT or PROPOSER_HOST_SILENT, and from 90 minutes after batch 2's anchor (about 12:38) NO_ANCHOR, possibly before the manual run. That is expected. In the CHECKLIST, record every run in that window (its ID, scheduled or manual, its codes) and which run sent the first NO_ANCHOR.

`SIGKILL` is the crash case: the unit is restarted after `RestartSec` (10 s for live, proposer and verifier; 30 s for publish, verifier-log and watch). A plain `systemctl stop` (SIGTERM) is a clean stop and is **not** restarted (V3-13a). K4 and K8 rely on that.

**Restart `qwatt-live` only in the first 3 minutes after a batch closes** (hh:01–hh:03). A restart closes the open batch at once, with the intervals it has, and every later batch then closes 60 minutes after the restart instead of on the hour. That is why K3 is at 11:01. If `qwatt-live` restarts at any other time (a crash, a reboot), record the time: every later "batch closes" time shifts, and the public feed fails `live/audit.js` check 4 for part of each hour.

**If the day runs late, in this order of priority:**
1. baseline;
2. stand-in;
3. K1–K3;
4. K4/K7/K8;
5. the archive (never skipped);
6. K5 and K6 last.

## C. Close (~14:15, finished by 17:00)

1. **Stop anchoring first.** Once batch 5 is anchored (K6) and `sudo ls /var/lib/qwatt/feed/anchored/` lists `qwatt-chispa-01-000005.json`, Diego: `sudo systemctl disable --now qwatt-live qwatt-proposer`. Disabled, not only stopped: after a reboot they would start again, close batch 6 and anchor it, and the account would change after the archives are made. `qwatt-publish` keeps running, and so does everything on the verifier host. Batch 6 stays open: its first few intervals are public in the ledger, with no batch file. Note it in the CHECKLIST.
2. Final reconcile, plain and `--json`, and a PDF or screenshot of the reconcile page.
3. `node ops/archive-run.js --account $G_A --out $D/archive-a`, and a second run into `$D/archive-b` by the other founder (or by Claude, from outside both hosts). The two manifests' `transactions_jsonl_sha256` match. If they do not, compare their `transactions` counts and run both again.
4. **Wait for the last samples file.** The samples file for 17:00–18:00 UTC goes public only after 18:00 UTC (15:00 Chile). Once `samples/manifest.jsonl` under `$F` lists a file ending `2026-12-18T18:00:00.000Z` (about 15:05):
   - Diego: `sudo systemctl disable --now qwatt-publish`.
   - Jay: `sudo systemctl disable --now qwatt-verifier qwatt-verifier-log qwatt-watch`.

   Leave nothing enabled: the run would otherwise go on, and its state would mix with the Instaward #2 run's. If the watchdog is still running at about 15:10, it may send FEED_STALE: that is expected.
5. Fresh clones of both public repositories, made after step 4:
   - `node ops/evidence-audit.js <clone> --kind evidence`, and `--kind verifier-log` on the other: "public history intact". Record the head commits.
   - `node live/audit.js <evidence clone>/drill-2026-12-18 --json`: no problems. **Run it before 16:10 Chile** and keep the output. Later, anyone running it gets "nothing judged since … over the 2-hour limit (OD-8)", and from 19 Dec 08:00 Chile "the run stopped early": expected for a one-day run stopped after six hours. Note this in the CHECKLIST.
6. Journals of every unit with `--utc -o short-iso-precise`.
7. Move the drill state aside as root, `mv` to `*.drill-2026-12-18`, and recreate the folders with `install -d -o qwatt -g qwatt -m 750`. The proposer host also moves `/var/lib/qwatt/refused.json` to `refused.drill-2026-12-18.json`: the next run reuses the same batch ids.
8. Check that the repository variable `QWATT_ANCHOR_ACCOUNT` is deleted. The drill account stops anchoring at close, so with the variable set, every scheduled outside-check run would page NO_ANCHOR. Set the variables again only for the Instaward #2 account.
9. Fill in the CHECKLIST and open a pull request with `evidence/drills/2026-12-18/`. Update KEY-MANAGEMENT.md "Still open" and WRITEUP's "Not done" line.

## D. Evidence (`evidence/drills/2026-12-18/`, public values only)

- `CHECKLIST.md`: the table below with UTC times.
- `account/`: from `setup-account.js submit`.
- `anchor.json`: with its sha256.
- The A2 unit states.
- `reconcile-*.txt` and `reconcile-*.json`: at baseline, after the stand-in and at close.
- `archive-interim/`, `archive-a/`, `archive-b/`.
- `K7-D.json`.
- The third signer's output and `decisions.jsonl`.
- The K8 run URL and log, the time of the phone alert, and the list of every outside-check run while the variables were set.
- `systemctl show` before and after each kill.
- The journals.
- The `evidence-audit.js` and `live/audit.js` outputs.
- Screenshots of the reconcile page.

The Week 1 post links this folder first. The drill account stays on testnet, so links to it on stellar.expert work too, as a second source.

## Checklist

| Step | Result (PASS / FAIL / NOT DONE) | Time (UTC) | Notes |
|---|---|---|---|
| 0 Baseline | | | one batch (deadline) |
| 1 Stand-in | | | |
| K1 | | | |
| K2 | | | |
| K3 | | | at 11:01–11:03; index.lock left? |
| K4 | | | inside K8's window; expiry time read: |
| K5 | | | verifier-log index.lock left? |
| K6 | | | cut scoped to user qwatt |
| K7 | | | test D, in memory |
| K8 | | | manual run; list every run in the window (ID, scheduled or manual, codes) and which sent the first NO_ANCHOR |
| Archive (two matching copies) | | | |
| Close | | | batch 6 left open (lines public, no batch file); audit run before 16:10 |
