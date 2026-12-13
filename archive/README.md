# Event archive (Instaward #2, Deliverable 3)

Testnet RPC keeps contract events for about 7 days, and testnet itself is wiped at each reset. From the ceremony on,
every event of the three QWATT contracts (qwatt-issuance, the QWATT asset, the QWA0SIM asset) is copied into files that
anyone can re-check later without the network. Pure Node, no install, no key.

```
archive.json                 written once: format, network, the contracts, genesis ledger, window size (720 ledgers ≈ 1 hour)
segments/<from>-<to>.jsonl   one per window, written once: one event per line (canonical JSON, base64 XDR as the RPC served it)
manifest.jsonl               one line per window: ledgers, event count, the file's SHA-256, the last ledger's hash and close time,
                             and the SHA-256 of the line before (a chain)
```

Published by the verifier host as `qwatt-verifier-log/<run>/events/`.

**Ledger-continuity check** (anyone, offline):

```bash
node archive/event-archive.js --check path/to/events
```

It passes only if:
- the windows run from the genesis ledger with no hole and no overlap;
- every file matches its SHA-256, and the chain holds;
- every event lies inside its window, event ids strictly increase and encode their own ledger;
- every event belongs to one of the archived contracts.

It prints `CONTINUOUS`, `CONTINUOUS WITH GAPS` or `BROKEN`. The SOW target is 0 gaps.

**No silent gaps.** If the archiver is down longer than the RPC keeps events, it stops (`archive.retention_lost`). It
writes nothing until an operator declares the lost windows with a reason (`--declare-gap "<reason>"`). The reason is
published in the manifest and counted by the check.

**Re-run it yourself.** The windows are fixed from the genesis ledger. Anyone archiving the same contracts while the
RPC still serves them gets byte-identical segment files and the same manifest, so compare the SHA-256 lines:

```bash
node archive/event-archive.js --config my-copy.json --dir /tmp/events --once
```

Tests: `node archive/events.test.js`. They run against a fake RPC with retention, cursor paging and the real request
rules; nothing has run against testnet yet.
