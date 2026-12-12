# Relay units (Instaward #2, decision B1)

Not part of the base host install (`ops/deploy/host/install.sh`): they need `/etc/qwatt/relay.json`, which names the
qwatt-issuance contract and the relay account, both created at the testnet ceremony (16–17 Dec 2026). Installed by
hand on each host after the ceremony, with Jay and Diego present. **Nothing here has run on testnet yet.**

| Unit | Host | Reads | Writes |
|---|---|---|---|
| `qwatt-relay-proposer.service` | anchor (proposer) host | Horizon (anchor account history), RPC `site()` | `/var/lib/qwatt/feed/relay/pending/<n>.xdr` (published by the feed publisher) |
| `qwatt-relay-verifier.service` | verifier host (Jay's PC) | Horizon, RPC `site()`, the **public** feed URL only | `/var/lib/qwatt/verifier/relay/` → published as `qwatt-verifier-log/<run>/relay/` |

## Steps on each host (after the ceremony)

1. `cd /opt/qwatt/relay && npm ci --no-audit --no-fund` (the relay has its own Stellar SDK, 17.4.0).
2. Generate the relay key **on that host**, as user `qwatt`:
   `stellar keys generate qwatt-relay-proposer` (proposer host) or `stellar keys generate qwatt-relay-verifier` (verifier host).
   Only the G… address leaves the machine (`stellar keys address …`). Never print, copy or send the secret or the words.
3. Write `/etc/qwatt/relay.json` from `relay/relay.config.example.json`: public values only, the same file on both hosts.
4. Check it before starting: `sudo -u qwatt node relay/relay-proposer.js --config /etc/qwatt/relay.json --feed /var/lib/qwatt/feed --sign-with-key qwatt-relay-proposer --once`
   (or `relay-verifier.js … --once`). An exit of 2 names what is wrong: config, key or arguments.
5. `sudo cp ops/deploy/relay/<unit> /etc/systemd/system/ && sudo systemctl daemon-reload && sudo systemctl enable --now <unit>`.

Tested offline only (`node relay/services.test.js`: a fake RPC that applies the contract's accrual rule, a fake Horizon and a fake
stellar-cli). The local-network check is `relay/relay-local.js`, which runs against a real stellar-core and RPC.
