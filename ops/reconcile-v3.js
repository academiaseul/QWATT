#!/usr/bin/env node
/**
 * Reconciliation v3 from a terminal: the same code as the page (assets/qwatt-reconcile3.js), so anyone can
 * reproduce its verdict without a browser. Read-only: the published event archive and Horizon (GET).
 *
 *   node ops/reconcile-v3.js --config <URL or path to a qwatt-reconcile/v3-config JSON> [--horizon <URL>] [--json]
 *   node ops/reconcile-v3.js --config evidence/testnet/reconcile-v3/config.json      (the run on Stellar testnet)
 *   node ops/reconcile-v3.js --config evidence/demo/reconcile-v3/broken/config.json     (the demonstration, offline)
 *
 * Exit: 0 RECONCILED · 3 PENDING · 1 BROKEN · 2 could not run (also when the event archive is not published at its URL).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { pathToFileURL, fileURLToPath } = require('url');
const R3 = require('../assets/qwatt-reconcile3.js');

function arg(name) { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : null; }
async function getText(url, ms) {
  if (url.startsWith('file:')) { try { return fs.readFileSync(fileURLToPath(url), 'utf8'); } catch (e) { if (e.code === 'ENOENT') return null; throw e; } }
  const r = await fetch(url, { signal: AbortSignal.timeout(ms || 20000) });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return r.text();
}
const big = (k, v) => (typeof v === 'bigint' ? v.toString() : v);

async function main() {
  const cfg = arg('--config');
  if (!cfg) { console.error('usage: node ops/reconcile-v3.js --config <URL or path> [--horizon <URL>] [--json]'); return 2; }
  const url = /^https?:\/\//.test(cfg) ? cfg : pathToFileURL(path.resolve(cfg)).href;
  const rep = await R3.run(url, { getText, via: 'refs', horizon: arg('--horizon') || undefined });
  if (process.argv.includes('--json')) console.log(JSON.stringify(rep, big, 1));
  else {
    console.log(`${rep.verdict}${rep.demo ? '   (demonstration data: synthetic, not from the network)' : ''}`);
    console.log(`archive: ${rep.archive.windows} windows from ledger ${rep.archive.genesis_ledger}, ${rep.archive.events} events, ${rep.archive.gaps} gaps` +
      (rep.archive.head ? `, last window ends at ledger ${rep.archive.head.ledger} (${rep.archive.head.closed_at})` : '') + (rep.commit ? `, commit ${rep.commit.slice(0, 7)}` : ''));
    for (const c of rep.checks) {
      console.log(`  ${c.state === 'ok' ? 'ok     ' : c.state === 'pending' ? 'PENDING' : 'BROKEN '}  ${c.id}`);
      for (const n of c.notes.slice(0, 8)) console.log(`             ${n}`);
      if (c.notes.length > 8) console.log(`             … and ${c.notes.length - 8} more`);
    }
    for (const s of rep.sites) console.log(`site ${s.id.slice(0, 12)}… level A${s.level}: ${s.accruals.length} accruals, ` +
      (s.simulated ? `simulated: ${s.accruals.filter((x) => x.sim_ok).length} match their published batch file` : `${s.anchors} anchors (${s.waiting} waiting)`) + `, accrued ${s.accrued_wh} Wh, in statements ${s.closed_wh} Wh, open ${s.open_wh} Wh, ${s.statements.length} statements`);
    for (const a of rep.assets) console.log(`asset ${a.code}: created ${a.created}, destroyed ${a.destroyed} (units), held on Horizon: ${a.held.length ? a.held.join(', ') : 'none'}, account ${a.locked ? 'locked' : 'NOT locked'}`);
  }
  return rep.verdict === 'RECONCILED' ? 0 : rep.verdict === 'PENDING' ? 3 : 1;
}
main().then((code) => process.exit(code), (e) => { console.error('could not reconcile: ' + e.message); process.exit(2); });
