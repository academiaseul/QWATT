/**
 * QWATT relay — the relay config file (/etc/qwatt/relay.json), shared by both services
 * ---------------------------------------------------------------------------
 * Public values only (keys are G… addresses; secrets stay in stellar-cli). Shape: relay.config.example.json.
 * Testnet only: the public network's passphrase is refused (no mainnet without an explicit decision).
 */

'use strict';

const fs = require('fs');
const S = require('@stellar/stellar-sdk');
const A = require('./accrual');

const NAMED = { TESTNET: S.Networks.TESTNET, STANDALONE: S.Networks.STANDALONE };

function loadRelayConfig(file) {
  let cfg;
  try { cfg = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { throw new Error(`relay config ${file}: ${e.code === 'ENOENT' ? 'not found' : e.message}`); }
  if (NAMED[cfg.network_passphrase]) cfg.network_passphrase = NAMED[cfg.network_passphrase];
  if (cfg.network_passphrase === S.Networks.PUBLIC) throw new Error('relay config: testnet only; the public network is refused');
  for (const k of ['horizon_url', 'rpc_url']) if (!/^https?:\/\//.test(cfg[k] || '')) throw new Error(`relay config: ${k} must be http(s)://`);
  return A.checkRelayConfig(cfg);
}

module.exports = { loadRelayConfig };
