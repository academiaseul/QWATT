# Testnet archive (task D-1, before the 16 Dec 2026 reset)

Stellar testnet is wiped at each reset and every explorer link dies with it. These folders keep the
transactions themselves, so the runs can still be re-checked afterwards.

| Folder | Account | Transactions | What |
|---|---|---|---|
| `instaward1-run/` | `GDSEQAD3…4MDC` | 171 (168 anchors QW#0–QW#167, all with 2 signatures, and 3 setup) | the 7-day live run of Instaward #1 |
| `rehearsal-2026-11-09-abcd/` | `GCJ5LL6T…E4GY` | 4 | tests A–D and independence, 9 Nov 2026 |

Each folder holds `transactions.jsonl` (one transaction per line: hash, ledger, time, signatures, memo,
envelope and result XDR) and `manifest.json` (counts and SHA-256 of the file and of each line). Every
transaction hash was recomputed from its envelope and matched Horizon's.

**Re-check it yourself** (public data only, no key), before the reset, and compare `transactions_jsonl_sha256`:

```bash
node ops/archive-run.js --account GDSEQAD3B5YTX3TYA6L3U65X6IGAGET67OHQFMKNC4O5AJFVEIVL4MDC --out /tmp/check
```

Archived 28 Nov 2026: `instaward1-run` sha256 `f40488a4b6f4ae5647f72d8fb32b549603461a95aa879541a7167f1bf0080b7c`,
`rehearsal-2026-11-09-abcd` sha256 `b4965122709dc618557e38539ad56d1dd945a3f01130aff1773786f46dfd651b`.
After the reset, the batch files these transactions anchor stay in `qwatt-evidence` and the verifier
log in `qwatt-verifier-log`; `node anchor/reconcile-cli.js` will no longer find them on the network.
