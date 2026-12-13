#!/usr/bin/env node
/**
 * QWATT relay proposer (anchor host): writes the next signed accrue(n) to <feed>/relay/pending/<n>.xdr
 *   node relay/relay-proposer.js --config /etc/qwatt/relay.json --feed /var/lib/qwatt/feed \
 *     --sign-with-key qwatt-relay-proposer [--state /var/lib/qwatt/relay-proposer] [--interval 60] [--once] [--stellar-bin <path>]
 * Exit 2: a start it refuses (arguments, config or key). See relay/services.js.
 */

'use strict';

const S = require('@stellar/stellar-sdk');
const { loadRelayConfig } = require('./config');
const { makeHorizonHistory } = require('./history');
const { signerForRole } = require('./signer');
const { RelayProposer, runLoop } = require('./services');

async function main(args = process.argv.slice(2)) {
  const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
  const stop = (m) => { console.error(m); process.exit(2); };
  if (!opt('--config') || !opt('--feed')) stop('usage: relay-proposer.js --config <relay.json> --feed <feed dir> --sign-with-key <identity> [--state <dir>] [--interval 60] [--once]');
  let cfg; try { cfg = loadRelayConfig(opt('--config')); } catch (e) { stop(e.message); }
  const k = await signerForRole({ args, cfg, role: 'proposer' });
  if (k.error) stop(k.error);
  const rpc = new S.rpc.Server(cfg.rpc_url, { allowHttp: cfg.rpc_url.startsWith('http://localhost') });
  const service = new RelayProposer({ cfg, rpc, history: makeHorizonHistory(cfg.horizon_url, cfg.anchor_account), signer: k.signer, feedDir: opt('--feed'), stateDir: opt('--state') });
  console.error(`relay proposer: ${k.signer.publicKey} for ${cfg.relay.relay_account} → ${cfg.relay.contract_id}`);
  await runLoop(service, { once: args.includes('--once'), intervalS: Number(opt('--interval') || 60) });
}

if (require.main === module) main().catch((e) => { console.error(e.stack || e.message); process.exit(1); });
module.exports = { main };
