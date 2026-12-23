#!/usr/bin/env node
/**
 * QWATT · write evidence/testnet/contract.json after the setup ceremony (format qwatt-contract/v1).
 *
 *   node ops/contract-record.js --ceremony ceremony.json --check check.json --steps ceremony-out \
 *     --deployed 2026-12-16 [--reconcile-config /evidence/testnet/reconcile-v3/config.json] [--out evidence/testnet/contract.json] [--no-verify]
 *
 * Inputs, all public (no key is read):
 *   --ceremony  the ceremony config the holders used (qwatt-soroban docs/CEREMONY.md): public keys, Wasm hash, salt
 *   --check     the output of `node scripts/ceremony.mjs check --config ceremony.json --json`
 *   --steps     the ceremony-out folder: the ten <NN>-<step>.json manifests, each with its tx_hash
 * Refuses unless: the network is testnet; every check is PASS (C1–C5, with C4b and C4c for both issuers: CHECKS in
 * assets/qwatt-contract.js, in the order ceremony.mjs check reports them); the checked contract is the address that
 * follows from the deployer and the salt; the ten manifests are there, in order, for testnet. Unless --no-verify,
 * it also asks Horizon testnet that each of the ten transactions landed and succeeded.
 * The asset contracts are computed from each asset's code and origin account, as the reconciliation does.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const S = require('../relay/node_modules/@stellar/stellar-sdk');
const CT = require('../assets/qwatt-contract.js');

const HORIZON = 'https://horizon-testnet.stellar.org';

function contractId(cer) {
  const preimage = S.xdr.HashIdPreimage.envelopeTypeContractId(new S.xdr.HashIdPreimageContractId({
    networkId: S.hash(Buffer.from(CT.TESTNET)),
    contractIdPreimage: S.xdr.ContractIdPreimage.contractIdPreimageFromAddress(new S.xdr.ContractIdPreimageFromAddress({
      address: new S.Address(cer.deployer).toScAddress(),
      salt: Buffer.from(cer.salt, 'hex'),
    })),
  }));
  return S.StrKey.encodeContract(S.hash(preimage.toXDR()));
}

/** The ten manifests of a ceremony-out folder, in step order: [{ step, tx_hash }]. files: { name: text }. */
function readSteps(files) {
  return CT.STEPS.map((step, i) => {
    const name = String(i + 1).padStart(2, '0') + '-' + step + '.json';
    if (files[name] == null) throw new Error(`--steps: ${name} is missing`);
    let m;
    try { m = JSON.parse(files[name]); } catch (e) { throw new Error(`--steps: ${name} is not JSON`); }
    if (m.step !== step) throw new Error(`--steps: ${name} is step ${m.step}, not ${step}`);
    if (m.network !== 'testnet') throw new Error(`--steps: ${name} is for ${m.network}, not testnet`);
    if (!/^[0-9a-f]{64}$/.test(m.tx_hash || '')) throw new Error(`--steps: ${name} has no tx_hash`);
    return { step, tx_hash: m.tx_hash };
  });
}

/** Build the record from the three public inputs. Pure: no file, no network. */
function build({ ceremony, check, steps, deployed, reconcileConfig }) {
  const c = ceremony || {};
  if (c.network !== 'testnet') throw new Error(`--ceremony: network is ${c.network}; this file is for the testnet deployment only`);
  for (const k of ['deployer', 'governance', 'relay']) if (!S.StrKey.isValidEd25519PublicKey(c[k] || '')) throw new Error(`--ceremony: ${k} is not a G… key`);
  if (!/^[0-9a-f]{64}$/.test(c.salt || '')) throw new Error('--ceremony: salt must be 64 hex characters');
  const cid = contractId(c);
  if (!check || check.pass !== true) throw new Error('--check: the ceremony check did not pass');
  if (check.contract !== cid) throw new Error(`--check: it checked ${check.contract}, but deployer and salt give ${cid}`);
  const byId = Object.fromEntries((check.checks || []).map((x) => [x.id, x.result]));
  const missing = CT.CHECKS.filter((id) => byId[id] !== 'PASS');
  if (missing.length) throw new Error('--check: not PASS: ' + missing.join(', '));
  const asset = (a, klass) => ({ class: klass, code: a.code, account: a.issuer, contract: new S.Asset(a.code, a.issuer).contractId(CT.TESTNET) });
  const rec = {
    format: CT.FORMAT, network: 'testnet', network_passphrase: CT.TESTNET, status: 'live',
    contract: cid, wasm_sha256: c.wasm_sha256, deployed,
    governance: { account: c.governance, signers: c.governance_signers },
    relay: { account: c.relay, proposer: (c.relay_signers || [])[0], verifier: (c.relay_signers || [])[1] },
    assets: [asset(c.live_asset || {}, 1), asset(c.sim_asset || {}, 0)],
    ceremony: { checks: CT.CHECKS.map((id) => ({ id, result: byId[id] })), transactions: steps },
    reconcile_config: reconcileConfig || null,
    source: 'ops/contract-record.js: the setup ceremony config, its check and its ten step manifests',
  };
  const p = CT.validate(rec);
  if (p.length) throw new Error('the record would not be valid: ' + p.join('; '));
  return rec;
}

/** Ask Horizon testnet that each transaction landed and succeeded. */
async function verifyLanded(steps, get = (u) => fetch(u)) {
  const bad = [];
  for (const s of steps) {
    const r = await get(`${HORIZON}/transactions/${s.tx_hash}`);
    if (r.status === 404) { bad.push(`${s.step}: not on testnet`); continue; }
    if (!r.ok) throw new Error(`Horizon: HTTP ${r.status} for ${s.step}`);
    const j = await r.json();
    if (j.successful !== true) bad.push(`${s.step}: not successful`);
  }
  if (bad.length) throw new Error('--steps: ' + bad.join('; '));
}

async function main(argv = process.argv.slice(2)) {
  const arg = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : null; };
  const need = ['--ceremony', '--check', '--steps', '--deployed'].filter((k) => !arg(k));
  if (need.length) { console.error('usage: node ops/contract-record.js --ceremony <json> --check <json> --steps <ceremony-out> --deployed YYYY-MM-DD [--reconcile-config <url>] [--out <file>] [--no-verify]'); process.exit(2); }
  const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
  const dir = arg('--steps');
  const files = Object.fromEntries(fs.readdirSync(dir).filter((n) => n.endsWith('.json')).map((n) => [n, fs.readFileSync(path.join(dir, n), 'utf8')]));
  const steps = readSteps(files);
  const rec = build({ ceremony: read(arg('--ceremony')), check: read(arg('--check')), steps, deployed: arg('--deployed'), reconcileConfig: arg('--reconcile-config') });
  if (!argv.includes('--no-verify')) await verifyLanded(steps);
  const out = arg('--out') || path.join(__dirname, '..', 'evidence', 'testnet', 'contract.json');
  fs.writeFileSync(out, JSON.stringify(rec, null, 1) + '\n');
  console.log(`contract ${rec.contract}\n  ${rec.ceremony.checks.length} checks PASS, ${steps.length} transactions${argv.includes('--no-verify') ? ' (not verified on Horizon)' : ' landed on testnet'}\n  written to ${out}`);
}

if (require.main === module) main().catch((e) => { console.error(e.message); process.exit(1); });
module.exports = { build, readSteps, contractId, verifyLanded };
