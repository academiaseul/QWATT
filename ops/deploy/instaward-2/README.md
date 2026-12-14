# Instaward #2 units: relay (decision B1) and event archive

Not part of the base host install (`ops/deploy/host/install.sh`): they need `/etc/qwatt/relay.json` and
`/etc/qwatt/event-archive.json`, which name the qwatt-issuance contract, the asset contracts and the relay account, all
created at the testnet ceremony, after the 16 Dec 2026 testnet reset (17 Dec planned, 18 Dec fallback). The two relay
keys come first, on Days 1–2, before the ceremony (below). The units are installed by hand on each host after the
ceremony, with Jay and Diego present. **Nothing here has run on testnet yet.**

| Unit | Host | Reads | Writes |
|---|---|---|---|
| `qwatt-relay-proposer.service` | anchor (proposer) host | Horizon (anchor account history), RPC `site()` | `/var/lib/qwatt/feed/relay/pending/<n>.xdr` (published by the feed publisher) |
| `qwatt-relay-verifier.service` | verifier host (Jay's PC) | Horizon, RPC `site()`, the **public** feed URL only | `/var/lib/qwatt/verifier/relay/` → published as `qwatt-verifier-log/<run>/relay/` |
| `qwatt-event-archive.service` | verifier host (Jay's PC) | RPC `getEvents` / `getLedgers` (public data, no key) | `/var/lib/qwatt/verifier/events/` → published as `qwatt-verifier-log/<run>/events/` |

## Event archive (after the ceremony, the same day: the RPC keeps events about 7 days)

1. Write `/etc/qwatt/event-archive.json` from `archive/event-archive.example.json`: the three contract ids, and
   `genesis_ledger` = the ledger of the first ceremony transaction of qwatt-issuance (windows of 720 ledgers count from it).
2. `sudo -u qwatt node archive/event-archive.js --config /etc/qwatt/event-archive.json --dir /var/lib/qwatt/verifier/events --once`
3. `sudo cp ops/deploy/instaward-2/qwatt-event-archive.service /etc/systemd/system/ && sudo systemctl daemon-reload && sudo systemctl enable --now qwatt-event-archive`
4. Anyone, any time: `node archive/event-archive.js --check <a copy of qwatt-verifier-log/<run>/events>` prints CONTINUOUS (0 gaps).

## Relay

The relay accrues one site. In v1 governance registers it as class **simulated** (QWA0SIM), and the relay accrues it
at level 0 (A0): all input is A0. `relay/accrual.js` blocks a level that does not fit the site's class
(`relay.level_mismatch`), and the contract refuses it too. So `relay.json` says `"level": 0`.

### Keys, on Days 1–2 (Mon 14 – Tue 15 Dec), before the ceremony

Ceremony step 2 (`relay-setup`, qwatt-soroban `docs/CEREMONY.md`) makes the two relay keys the relay account's only
signers. So both public keys must be in `ceremony.json` (`relay_signers`: proposer first, then verifier) before the
ceremony starts. A key is not an account: the 16 Dec reset does not touch it. On each host:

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
   into `ceremony.json`. Write the date of the backup test in `docs/KEY-MANAGEMENT.md` (Instaward #2 key register).

### Steps on each host (after the ceremony)

Before the units start, governance registers the relay's site as class simulated. Until then `--once` (step 3)
reports `blocked` with `relay.site_missing`.

1. `cd /opt/qwatt/relay && npm ci --no-audit --no-fund` (the relay has its own Stellar SDK, 17.4.0).
2. Write `/etc/qwatt/relay.json` from `relay/relay.config.example.json`: public values only, the same file on both
   hosts. `relay.site` is the site's label as governance registered it, `relay.level` is 0, and `relay.signers` are
   the two keys from the steps above.
3. Check it before starting: `sudo -u qwatt node relay/relay-proposer.js --config /etc/qwatt/relay.json --feed /var/lib/qwatt/feed --sign-with-key qwatt-relay-proposer --once`
   (or `relay-verifier.js … --once`). An exit of 2 names what is wrong: config, key or arguments.
4. `sudo cp ops/deploy/instaward-2/<unit> /etc/systemd/system/ && sudo systemctl daemon-reload && sudo systemctl enable --now <unit>`.

Tested offline only:
- `node archive/events.test.js`: a fake RPC with retention and cursor paging;
- `node relay/services.test.js`: a fake RPC that applies the contract's accrual rule, a fake Horizon and a fake
  stellar-cli. Its S19 runs the v1 setup end to end (level 0 on a simulated site) and blocks level 0 on a live site;
  `node relay/accrual.test.js` checks the same against `relay/relay.config.example.json`.

The local-network check is `relay/relay-local.js`, which runs against a real stellar-core and RPC, on a live site at
level 2, not the v1 setup. The key steps above have not been run on the hosts yet.
