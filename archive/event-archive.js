#!/usr/bin/env node
/**
 * QWATT event archive — CLI (Instaward #2, Deliverable 3)
 * ---------------------------------------------------------------------------
 *   archive:      node archive/event-archive.js --config /etc/qwatt/event-archive.json --dir /var/lib/qwatt/verifier/events [--interval 900] [--once]
 *   check:        node archive/event-archive.js --check <dir> [--allow-gaps]        (offline; anyone; exit 0 = continuous, 0 gaps)
 *   declare gap:  node archive/event-archive.js --config … --dir … --declare-gap "<reason, published>"   (operator only)
 * The config holds public values only (archive/event-archive.example.json). Exit 2: arguments or config.
 */

'use strict';

const fs = require('fs');
const EV = require('./events');
const { EventArchiver, makeRpc } = require('./archiver');

const NAMED = { TESTNET: 'Test SDF Network ; September 2015', STANDALONE: 'Standalone Network ; February 2017' };

function loadConfig(file) {
  const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (NAMED[cfg.network_passphrase]) cfg.network_passphrase = NAMED[cfg.network_passphrase];
  const header = EV.makeHeader(cfg);
  if (!/^https?:\/\//.test(cfg.rpc_url || '')) throw new Error('rpc_url must be http(s)://');
  return { header, rpc_url: cfg.rpc_url };
}

function report(dir, allowGaps) {
  const r = EV.checkArchive(dir);
  console.log(`archive ${dir}`);
  if (r.header) console.log(`  contracts: ${r.header.contracts.map((c) => `${c.name} ${c.id}`).join(', ')}`);
  console.log(`  windows: ${r.windows} · events: ${r.events} · gaps: ${r.gaps.length}${r.covered ? ` · ledgers ${r.covered.from}–${r.covered.to}` : ''}`);
  for (const g of r.gaps) console.log(`  GAP ledgers ${g.from_ledger}–${g.to_ledger}: ${g.reason}`);
  for (const p of r.problems) console.log(`  FAIL ${p}`);
  const ok = r.ok && (allowGaps || r.gaps.length === 0);
  console.log(ok ? 'CONTINUOUS' : r.ok ? 'CONTINUOUS WITH GAPS' : 'BROKEN');
  return ok ? 0 : 1;
}

async function main(args = process.argv.slice(2)) {
  const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
  const stop = (m) => { console.error(m); process.exit(2); };
  if (opt('--check')) process.exit(report(opt('--check'), args.includes('--allow-gaps')));
  if (!opt('--config') || !opt('--dir')) stop('usage: event-archive.js --config <file> --dir <dir> [--interval 900] [--once] | --check <dir> [--allow-gaps] | --config … --dir … --declare-gap "<reason>"');
  let cfg; try { cfg = loadConfig(opt('--config')); } catch (e) { stop(`config ${opt('--config')}: ${e.message}`); }
  const a = new EventArchiver({ dir: opt('--dir'), header: cfg.header, rpc: makeRpc(cfg.rpc_url) });
  try { a.init(); } catch (e) { stop(e.message); }
  if (args.includes('--declare-gap')) { console.log(JSON.stringify(await a.declareGap(opt('--declare-gap')))); return; }
  const interval = Number(opt('--interval') || 900);
  for (;;) {
    const r = await a.tick();
    console.log(JSON.stringify({ at: new Date().toISOString(), action: r.action, reason: r.reason || null, windows: r.windows ? r.windows.length : 0, behind_ledgers: r.behind_ledgers == null ? null : r.behind_ledgers, detail: r.detail || null }));
    if (args.includes('--once')) { process.exitCode = r.action === 'error' || r.action === 'blocked' ? 1 : 0; return; }
    await new Promise((res) => setTimeout(res, interval * 1000));
  }
}

if (require.main === module) main().catch((e) => { console.error(e.stack || e.message); process.exit(1); });
module.exports = { main, loadConfig, report };
