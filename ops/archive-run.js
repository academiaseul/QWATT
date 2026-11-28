#!/usr/bin/env node
/**
 * QWATT — archive an anchoring account's transactions before a testnet reset (engineering agreement D5, task D-1)
 * ---------------------------------------------------------------------------
 *   node ops/archive-run.js --account G… [--horizon https://horizon-testnet.stellar.org] [--out evidence/archive/<name>]
 *
 * Testnet is wiped at each reset, and every explorer link dies with it. This keeps, outside testnet,
 * everything needed to re-check the run without the network:
 *   transactions.jsonl   one line per transaction of the account (successful and failed), oldest first:
 *                        hash, ledger, created_at, successful, source, sequence, fee_charged, memo,
 *                        signatures, envelope_xdr, result_xdr (as Horizon serves them; no meta, which Horizon
 *                        no longer serves). Each line's hash is recomputed from envelope_xdr and the
 *                        network passphrase and must equal Horizon's.
 *   manifest.json        count, first/last ledger, the SHA-256 of transactions.jsonl, and of each line.
 * Deterministic: the same account gives the same files and hashes on any machine, so a second person
 * can re-run it and compare manifest.json. Reads public data only; no key of any kind.
 */

'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const S = require('../anchor/node_modules/@stellar/stellar-sdk');

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const account = opt('--account');
const horizon = opt('--horizon', 'https://horizon-testnet.stellar.org').replace(/\/$/, '');
const passphrase = opt('--passphrase', S.Networks.TESTNET);
if (!account || !S.StrKey.isValidEd25519PublicKey(account)) { console.error('usage: node ops/archive-run.js --account G… [--horizon URL] [--out DIR]'); process.exit(2); }
if (passphrase === S.Networks.PUBLIC) { console.error('refusing: this archiver is for testnet'); process.exit(2); }
const out = path.resolve(opt('--out', path.join(__dirname, '..', 'evidence', 'archive', account.slice(0, 8))));
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');

async function getJson(url) {
  for (let i = 0; i < 5; i++) {
    const r = await fetch(url);
    if (r.ok) return r.json();
    if (r.status === 429 || r.status >= 500) { await new Promise((z) => setTimeout(z, 2000 * (i + 1))); continue; }
    throw new Error(`HTTP ${r.status} for ${url}`);
  }
  throw new Error(`gave up on ${url}`);
}

async function main() {
  const rows = [];
  let url = `${horizon}/accounts/${account}/transactions?limit=200&order=asc&include_failed=true`;
  for (;;) {
    const page = await getJson(url);
    const recs = page._embedded.records;
    if (!recs.length) break;
    for (const t of recs) {
      const tx = S.TransactionBuilder.fromXDR(t.envelope_xdr, passphrase);
      const inner = tx.innerTransaction || tx;
      const recomputed = Buffer.from(tx.hash()).toString('hex');
      if (recomputed !== t.hash) throw new Error(`hash mismatch for ${t.hash}: envelope gives ${recomputed}`);
      const mv = inner.memo && inner.memo.value != null ? inner.memo.value : null;
      const memo = mv == null ? null : t.memo_type === 'text' ? Buffer.from(mv).toString('utf8') : Buffer.isBuffer(mv) || mv instanceof Uint8Array ? Buffer.from(mv).toString('hex') : String(mv);
      rows.push({
        hash: t.hash, ledger: t.ledger, created_at: t.created_at, successful: t.successful,
        source: t.source_account, sequence: t.source_account_sequence, fee_charged: String(t.fee_charged),
        memo_type: t.memo_type, memo, operation_count: t.operation_count, signatures: t.signatures,
        envelope_xdr: t.envelope_xdr, result_xdr: t.result_xdr,
      });
    }
    url = page._links.next.href;
  }
  if (!rows.length) { console.error('no transactions found (already reset?)'); process.exit(1); }
  fs.mkdirSync(out, { recursive: true });
  const lines = rows.map((r) => JSON.stringify(r));
  const body = lines.join('\n') + '\n';
  fs.writeFileSync(path.join(out, 'transactions.jsonl'), body);
  const manifest = {
    account, horizon, network_passphrase: passphrase,
    transactions: rows.length, successful: rows.filter((r) => r.successful).length,
    first_ledger: rows[0].ledger, last_ledger: rows[rows.length - 1].ledger,
    first_at: rows[0].created_at, last_at: rows[rows.length - 1].created_at,
    anchors_qw: rows.filter((r) => r.successful && /^QW#\d+$/.test(r.memo || '')).length,
    transactions_jsonl_sha256: sha(body),
    lines: rows.map((r, i) => ({ hash: r.hash, line_sha256: sha(lines[i]) })),
    hashes_recomputed_from_envelopes: true,
  };
  fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log(`${rows.length} transactions (${manifest.successful} successful, ${manifest.anchors_qw} QW# anchors), ledgers ${manifest.first_ledger}–${manifest.last_ledger}`);
  console.log(`transactions.jsonl sha256 ${manifest.transactions_jsonl_sha256}`);
  console.log(`written to ${out}`);
}
main().catch((e) => { console.error(e.message); process.exit(1); });
