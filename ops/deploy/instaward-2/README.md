# Instaward #2 units: relay (decision B1) and event archive

Not part of the base host install (`ops/deploy/host/install.sh`): they need `/etc/qwatt/relay.json` and
`/etc/qwatt/event-archive.json`, which name the qwatt-issuance contract, the asset contracts and the relay account, all
created at the testnet ceremony (Thu 17 Dec 2026 planned; fallback Fri 18 Dec from 17:00 Chile, after the drill). There is no testnet reset in December:
Stellar took the 16 Dec reset off its calendar on 24 Nov. The two relay keys come first, before the ceremony: on Wed 16
or Thu 17 Dec (below). The units
are installed by hand on each host when both the stand-in drill (Fri 18 Dec) and the ceremony are done, with Jay and Diego
present, and always within 7 days of the ceremony's first transaction: on Fri 18 Dec after the drill if the ceremony
was on Thu 17 Dec, or right after a Friday ceremony (from 17:00) or on Sat 19 Dec. Never before the drill's close: the
drill runs on these same hosts and moves `/var/lib/qwatt/feed` and `/var/lib/qwatt/verifier` aside at its close
(`docs/DRILLS.md`, section C). **Nothing here has run on testnet
yet.**

| Unit | Host | Reads | Writes |
|---|---|---|---|
| `qwatt-relay-proposer.service` | anchor (proposer) host | Horizon (anchor account history), RPC `site()` | `/var/lib/qwatt/feed/relay/pending/<n>.xdr` (published by the feed publisher) |
| `qwatt-relay-verifier.service` | verifier host (Jay's PC) | Horizon, RPC `site()`, the **public** feed URL only | `/var/lib/qwatt/verifier/relay/` → published as `qwatt-verifier-log/<run>/relay/` |
| `qwatt-event-archive.service` | verifier host (Jay's PC) | RPC `getEvents` / `getLedgers` (public data, no key) | `/var/lib/qwatt/verifier/events/` → published as `qwatt-verifier-log/<run>/events/` |

## Event archive (when the drill has closed, within 7 days of the ceremony: the RPC keeps events about 7 days)

Before step 2, the Instaward #2 run name is set and `/var/lib/qwatt/verifier` holds nothing from an earlier run
(`docs/RUNBOOK.md`, *Instaward #2: anchoring account v2*, step 6). The archive writes into that folder, and
`qwatt-verifier-log` publishes it under the run's name. From then on, never move or empty `verifier/events/`.

1. Write `/etc/qwatt/event-archive.json` from `archive/event-archive.example.json`: the three contract ids, and
   `genesis_ledger` = the ledger of the first ceremony transaction of qwatt-issuance (windows of 720 ledgers count from it).
2. `sudo -u qwatt node archive/event-archive.js --config /etc/qwatt/event-archive.json --dir /var/lib/qwatt/verifier/events --once`.
   This first run fetches every event since `genesis_ledger`. If the RPC no longer serves that ledger, it stops with
   `archive.retention_lost` and archives nothing: that is why it must run within 7 days of the ceremony.
3. `sudo cp ops/deploy/instaward-2/qwatt-event-archive.service /etc/systemd/system/ && sudo systemctl daemon-reload && sudo systemctl enable --now qwatt-event-archive`
4. Anyone, any time: `node archive/event-archive.js --check <a copy of qwatt-verifier-log/<run>/events>` prints CONTINUOUS (0 gaps).

## Relay

The relay accrues one site. In v1 governance registers it as class **simulated** (QWA0SIM), and the relay accrues it
at level 0 (A0): all input is A0. `relay/accrual.js` blocks a level that does not fit the site's class
(`relay.level_mismatch`), and the contract refuses it too. So `relay.json` says `"level": 0`.

### Keys: Wed 16 or Thu 17 Dec, before the ceremony

The ceremony runs on Thu 17 Dec only if the keys are made and their backups tested before it; otherwise it moves to
Fri 18 Dec. The stand-in drill runs on these same hosts on Fri 18 Dec (it does not move), about
07:30–15:30 Chile time, with no merge to `main` during it (`docs/DRILLS.md`). Make no key on a host while the drill
runs.

Ceremony step 2 (`relay-setup`, qwatt-soroban `docs/CEREMONY.md`) makes the two relay keys the relay account's only
signers. So both public keys must be in `ceremony.json` (`relay_signers`: proposer first, then verifier) before the
ceremony starts. On each host:

1. Generate the relay key **on that host**, as user `qwatt`:
   `sudo -u qwatt -H stellar keys generate qwatt-relay-proposer` (proposer host) or
   `sudo -u qwatt -H stellar keys generate qwatt-relay-verifier` (verifier host), then
   `sudo chmod -R go-rwx ~qwatt/.config/stellar`.
   Only the G… address leaves the machine (`sudo -u qwatt -H stellar keys address …`). Never copy or send the secret
   or the words.
2. Paper backup, once: `sudo -u qwatt -H stellar keys secret qwatt-relay-proposer --phrase` (or
   `qwatt-relay-verifier`) prints the 24 recovery words. Write them on paper and keep the paper offline. Then close
   the terminal window: `clear` alone can leave the words in the scrollback. Never photograph them, type them into a
   website or a wallet, paste them into a chat or send them.
3. Test the backup the same day, as your own login user (not `qwatt`): `stellar keys add qwatt-relay-proposer-restored`
   (or `qwatt-relay-verifier-restored`) and type the 24 words at its interactive prompt, never on the command line.
   `stellar keys address qwatt-relay-proposer-restored` must print the same G… as step 1. Then
   `stellar keys rm qwatt-relay-proposer-restored`. If the address differs, make a new key and start again: after the
   ceremony a relay signer changes only with both relay keys, or by a governance relay rotation.
4. Check the identity: `sudo -u qwatt -H node /opt/qwatt/anchor/keys.js check --sign-with-key qwatt-relay-proposer --expect G…`
   (or `qwatt-relay-verifier`) prints `OK`. It signs one throwaway transaction offline and sends nothing.
5. Read the G… aloud to the other founder on a call; both check the first and last four characters. Then it goes
   into `ceremony.json`. Write the date of the backup test in `docs/KEY-MANAGEMENT.md` (Instaward #2 key register),
   but not while the drill runs: nothing merges to `main` during it.

### Steps on each host (when the drill has closed)

Before the units start, governance registers the relay's site as class simulated, with the label `relay-simulated`
and Jay's site key as its responsible party (qwatt-soroban `docs/OPERATIONS.md`, step 0; `docs/KEY-MANAGEMENT.md`). Until then `--once` (step 3) prints its start line on stderr (`relay proposer: G… for G… → C…`, or
`relay verifier: …`), then this one JSON line on stdout, and exits 0. The JSON line is tested offline in S20; the
real run against the testnet RPC is not:

```
{"at":"…","action":"blocked","reason":"relay.site_missing","n":null,"tx_hash":null,"detail":"site <label> is not registered in the contract"}
```

A running unit logs the same line every minute (`journalctl -u qwatt-relay-proposer`). A site registered as live
gives `"reason":"relay.level_mismatch"` in the same place, and a frozen site `"reason":"relay.site_frozen"`.

1. `cd /opt/qwatt/relay && npm ci --no-audit --no-fund` (the relay has its own Stellar SDK, 17.4.0).
2. Write `/etc/qwatt/relay.json`: public values only, the same file on both hosts. Its `relay` block is printed by
   qwatt-soroban from `ceremony.json` (`docs/OPERATIONS.md`, step 0), offline:
   `node scripts/operate.mjs relay-config --config ceremony.json --site <label>`. It prints `contract_id`,
   `relay_account`, `site` (the label governance registered), `level` 0, `max_fee` 100000 and `signers` (proposer,
   then verifier, from `relay_signers`), in that order. Paste it as printed as the value of `"relay"`; do not
   type it. The rest of the file comes from the anchoring setup: `network_passphrase`, `horizon_url`,
   `anchor_account` and `signers` (the anchoring account's three keys) as in `/etc/qwatt/anchor.json`, and
   `rpc_url`, the testnet RPC. `relay/relay.config.example.json` shows the shape and the key order. It is a
   reference only, never the source of a value.
3. Check it before starting: `sudo -u qwatt node relay/relay-proposer.js --config /etc/qwatt/relay.json --feed /var/lib/qwatt/feed --sign-with-key qwatt-relay-proposer --once`
   (or `relay-verifier.js … --once`). An exit of 2 names what is wrong: config, key or arguments.
4. `sudo cp ops/deploy/instaward-2/<unit> /etc/systemd/system/ && sudo systemctl daemon-reload && sudo systemctl enable --now <unit>`.

Tested offline only:
- `node archive/events.test.js`: a fake RPC with retention and cursor paging;
- `node relay/services.test.js`: a fake RPC that applies the contract's accrual rule, a fake Horizon and a fake
  stellar-cli. Its S19 runs the v1 setup end to end (level 0 on a simulated site) and blocks level 0 on a live site;
  its S20 checks the line `--once` prints for an unregistered site and for a live one. `node relay/accrual.test.js`
  checks the v1 setup against `relay/relay.config.example.json`;
- qwatt-soroban `node --test scripts/operate.test.mjs`: with QWATT beside it, QWATT's `checkRelayConfig` accepts the
  block `relay-config` prints, with the same keys in the same order as the example.

The local-network check is `relay/relay-local.js`, which runs against a real stellar-core and RPC, on a live site at
level 2, not the v1 setup. The key steps above have not been run on the hosts yet.
