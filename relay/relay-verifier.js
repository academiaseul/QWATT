#!/usr/bin/env node
/**
 * QWATT relay verifier (verifier host): reads relay/pending/<n>.xdr from the PUBLIC feed only, plans on its own,
 * co-signs and submits only what matches. Its log goes to --state (decisions.jsonl, status.json).
 *   node relay/relay-verifier.js --config /etc/qwatt/relay.json --feed-url https://…/qwatt-evidence/main/<run> \
 *     --sign-with-key qwatt-relay-verifier --state /var/lib/qwatt/verifier/relay [--interval 60] [--once] [--stellar-bin <path>]
 * Exit 2: a start it refuses (arguments, config or key). See relay/services.js.
 */

'use strict';

const S = require('@stellar/stellar-sdk');
const { loadRelayConfig } = require('./config');
const { makeHorizonHistory } = require('./history');
const { signerForRole } = require('./signer');
const { RelayVerifier, runLoop } = require('./services');
const { makeReader } = require('../anchor/feed-client');

async function main(args = process.argv.slice(2)) {
  const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
  const stop = (m) => { console.error(m); process.exit(2); };
  if (!opt('--config') || !opt('--feed-url') || !opt('--state')) stop('usage: relay-verifier.js --config <relay.json> --feed-url <public feed URL> --state <dir> --sign-with-key <identity> [--interval 60] [--once]');
  if (!/^https?:\/\//.test(opt('--feed-url'))) stop('--feed-url must be the public http(s) feed: the verifier never reads the proposer\'s disk');
  let cfg; try { cfg = loadRelayConfig(opt('--config')); } catch (e) { stop(e.message); }
  const k = await signerForRole({ args, cfg, role: 'verifier' });
  if (k.error) stop(k.error);
  const rpc = new S.rpc.Server(cfg.rpc_url, { allowHttp: cfg.rpc_url.startsWith('http://localhost') });
  const service = new RelayVerifier({ cfg, rpc, history: makeHorizonHistory(cfg.horizon_url, cfg.anchor_account), signer: k.signer, reader: makeReader(opt('--feed-url')), stateDir: opt('--state') });
  service.status.feed = opt('--feed-url');
  console.error(`relay verifier: ${k.signer.publicKey} for ${cfg.relay.relay_account} → ${cfg.relay.contract_id}, feed ${opt('--feed-url')}`);
  await runLoop(service, { once: args.includes('--once'), intervalS: Number(opt('--interval') || 60) });
}

if (require.main === module) main().catch((e) => { console.error(e.stack || e.message); process.exit(1); });
module.exports = { main };
