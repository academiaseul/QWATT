# Instaward #2 units: relay (decision B1) and event archive

Not part of the base host install (`ops/deploy/host/install.sh`): they need `/etc/qwatt/relay.json` and
`/etc/qwatt/event-archive.json`, which name the qwatt-issuance contract, the asset contracts and the relay account, all
created at the testnet ceremony (16–17 Dec 2026). Installed by
hand on each host after the ceremony, with Jay and Diego present. **Nothing here has run on testnet yet.**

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

### Steps on each host (after the ceremony)

1. `cd /opt/qwatt/relay && npm ci --no-audit --no-fund` (the relay has its own Stellar SDK, 17.4.0).
2. Generate the relay key **on that host**, as user `qwatt`:
   `stellar keys generate qwatt-relay-proposer` (proposer host) or `stellar keys generate qwatt-relay-verifier` (verifier host).
   Only the G… address leaves the machine (`stellar keys address …`). Never print, copy or send the secret or the words.
3. Write `/etc/qwatt/relay.json` from `relay/relay.config.example.json`: public values only, the same file on both hosts.
4. Check it before starting: `sudo -u qwatt node relay/relay-proposer.js --config /etc/qwatt/relay.json --feed /var/lib/qwatt/feed --sign-with-key qwatt-relay-proposer --once`
   (or `relay-verifier.js … --once`). An exit of 2 names what is wrong: config, key or arguments.
5. `sudo cp ops/deploy/instaward-2/<unit> /etc/systemd/system/ && sudo systemctl daemon-reload && sudo systemctl enable --now <unit>`.

Tested offline only (`node archive/events.test.js`: a fake RPC with retention and cursor paging; `node relay/services.test.js`: a fake RPC that applies the contract's accrual rule, a fake Horizon and a fake
stellar-cli). The local-network check is `relay/relay-local.js`, which runs against a real stellar-core and RPC.
