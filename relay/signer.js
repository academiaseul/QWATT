/**
 * QWATT relay — sign through stellar-cli (the relay's own SDK; anchor/signer.js stays on the frozen anchor/ SDK)
 * ---------------------------------------------------------------------------
 * The same rules as anchor/signer.js (freeze v3, V3-8): Node never reads a secret. The key is a
 * stellar-cli identity on the host; a secret in the environment stops the service; at start the
 * identity must be the relay config's signer for its role (relay.signers.proposer or .verifier) and
 * must sign one throwaway transaction offline. Every signature stellar-cli returns is checked: same
 * transaction (hash), the earlier signatures untouched, exactly one new one, from the identity's key.
 */

'use strict';

const path = require('path');
const { spawn } = require('child_process');
const S = require('@stellar/stellar-sdk');

class SignerError extends Error {}

const IDENTITY_RE = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/;
/** Environment variables that would hold a secret: any of them set stops a relay service (exit 2). */
const SECRET_ENV = ['QWATT_RELAY_SECRET', 'QWATT_PROPOSER_SECRET', 'QWATT_VERIFIER_SECRET', 'STELLAR_SECRET_KEY', 'SECRET_KEY'];

/* SDK 17 XDR: fields are properties holding wrappers with .value; older XDR: methods returning Buffers */
const field = (g, k) => { const v = typeof g[k] === 'function' ? g[k]() : g[k]; return Buffer.from(v && v.value !== undefined ? v.value : v); };
const sigOf = (g) => field(g, 'signature');
const hintOf = (g) => field(g, 'hint');
const lastLine = (s) => String(s || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean).pop() || '';

/** For tests and local rehearsals only: signs in memory. Returns a new Transaction, like the CLI signer. */
function keypairSigner(kp) {
  return {
    kind: 'keypair',
    publicKey: kp.publicKey(),
    async init() { return this; },
    async sign(tx) { const t = new S.Transaction(tx.toEnvelope().toXDR('base64'), tx.networkPassphrase); t.sign(kp); return t; },
  };
}

/** Run stellar-cli once: argv only (never a shell), input on stdin, stdout returned (never logged). */
function runCli(command, argv, { input = '', timeoutMs }) {
  return new Promise((resolve, reject) => {
    let child, done = false, out = '', err = '';
    const finish = (fn, v) => { if (!done) { done = true; clearTimeout(timer); fn(v); } };
    const timer = setTimeout(() => {
      try { child.kill('SIGKILL'); } catch (e) { /* already gone */ }
      finish(reject, new SignerError(`stellar-cli timed out after ${timeoutMs} ms (${argv[0]} ${argv[1]})`));
    }, timeoutMs);
    try { child = spawn(command, argv, { windowsHide: true, stdio: ['pipe', 'pipe', 'pipe'] }); } catch (e) {
      return finish(reject, new SignerError(`cannot run ${command}: ${e.code || e.message}`));
    }
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { err += d; });
    child.on('error', (e) => finish(reject, new SignerError(`cannot run ${command}: ${e.code || e.message}`)));
    child.on('close', (code) => {
      if (code === 0) finish(resolve, out);
      else finish(reject, new SignerError(`stellar-cli ${argv[0]} ${argv[1]} failed (exit ${code}): ${lastLine(err) || 'no error message'}`));
    });
    child.stdin.on('error', () => { /* exited before reading: the exit code says why */ });
    child.stdin.end(input);
  });
}

/**
 * @param {{identity:string, passphrase:string, command?:string, commandArgs?:string[], timeoutMs?:number}} o
 */
function cliSigner({ identity, passphrase, command = 'stellar', commandArgs = [], timeoutMs = 20000 } = {}) {
  if (typeof identity !== 'string' || !IDENTITY_RE.test(identity) || S.StrKey.isValidEd25519SecretSeed(identity)) {
    throw new SignerError('--sign-with-key takes a stellar-cli identity name, never a secret key or seed phrase');
  }
  if (typeof passphrase !== 'string' || !passphrase.includes(';')) throw new SignerError(`network passphrase ${JSON.stringify(passphrase)} is not a full Stellar network passphrase`);
  if (passphrase === S.Networks.PUBLIC) throw new SignerError('testnet only: the relay never signs for the public network');
  const cli = (argv, input) => runCli(command, [...commandArgs, ...argv], { input, timeoutMs });
  return {
    kind: 'stellar-cli',
    identity,
    publicKey: null,
    async init() {
      const out = (await cli(['keys', 'address', identity])).trim();
      if (!S.StrKey.isValidEd25519PublicKey(out)) throw new SignerError(`stellar keys address ${identity} did not print a G… public key`);
      this.publicKey = out;
      return this;
    },
    async sign(tx) {
      if (!this.publicKey) await this.init();
      const before = tx.signatures.length;
      const out = await cli(['tx', 'sign', '--sign-with-key', identity, '--network-passphrase', passphrase], tx.toEnvelope().toXDR('base64') + '\n');
      let signed;
      try { signed = new S.Transaction(out.trim(), passphrase); } catch (e) { throw new SignerError('stellar-cli did not return a transaction envelope'); }
      if (!Buffer.from(signed.hash()).equals(Buffer.from(tx.hash()))) throw new SignerError('stellar-cli returned another transaction (its hash differs)');
      if (signed.signatures.length !== before + 1) throw new SignerError(`stellar-cli returned ${signed.signatures.length} signatures; expected ${before + 1}`);
      for (let i = 0; i < before; i++) {
        if (!sigOf(signed.signatures[i]).equals(sigOf(tx.signatures[i])) || !hintOf(signed.signatures[i]).equals(hintOf(tx.signatures[i]))) {
          throw new SignerError('stellar-cli changed a signature that was already on the transaction');
        }
      }
      const kp = S.Keypair.fromPublicKey(this.publicKey), g = signed.signatures[before];
      if (!hintOf(g).equals(Buffer.from(kp.signatureHint())) || !kp.verify(Buffer.from(signed.hash()), sigOf(g))) {
        throw new SignerError(`the new signature is not from ${identity} (${this.publicKey})`);
      }
      return signed;
    },
  };
}

/** `--sign-with-key <identity>` (required) and `--stellar-bin <path>` (a .js file runs with this Node: the tests' fake). */
function signerFromArgs(args, passphrase) {
  const opt = (k) => { const i = args.indexOf(k); return i >= 0 && args[i + 1] != null && !String(args[i + 1]).startsWith('--') ? args[i + 1] : null; };
  const identity = opt('--sign-with-key');
  if (!identity) throw new SignerError('--sign-with-key <identity> is required: the stellar-cli identity on this machine that holds this role\'s key');
  const bin = opt('--stellar-bin') || 'stellar';
  const js = /\.[cm]?js$/i.test(bin);
  return cliSigner({ identity, passphrase, command: js ? process.execPath : bin, commandArgs: js ? [path.resolve(bin)] : [] });
}

/** One throwaway transaction signed offline (expired in 1970, never submittable): proves the identity can sign. */
async function selfTest(signer, passphrase) {
  if (!signer.publicKey) await signer.init();
  const tx = new S.TransactionBuilder(new S.Account(signer.publicKey, '0'), { fee: String(S.BASE_FEE), networkPassphrase: passphrase, timebounds: { minTime: 0, maxTime: 1 } })
    .addOperation(S.Operation.manageData({ name: 'qwatt.key_check', value: 'never submitted' }))
    .build();
  return signer.sign(tx);
}

/**
 * Start-up, before any network call: no secret in the environment, the identity resolves, it is the
 * relay config's signer for this role, and it signs offline.
 * @param {{args:string[], cfg:object, role:'proposer'|'verifier', env?:object}} o
 * @returns {Promise<{signer?:object, error?:string}>}
 */
async function signerForRole({ args, cfg, role, env = process.env }) {
  const set = SECRET_ENV.filter((n) => env[n] !== undefined);
  if (set.length) return { error: `${set.join(', ')} is set: secrets in the environment are refused; keep the key in stellar-cli and pass --sign-with-key <identity>` };
  let signer;
  try { signer = signerFromArgs(args, cfg.network_passphrase); } catch (e) { return { error: e.message }; }
  try { await signer.init(); } catch (e) {
    if (/^cannot run /.test(e.message)) return { error: `stellar-cli is not installed or not on PATH (${e.message})` };
    return { error: `stellar-cli identity ${signer.identity} not found for this user (${e.message})` };
  }
  const want = cfg.relay && cfg.relay.signers && cfg.relay.signers[role];
  if (want !== signer.publicKey) return { error: `the identity's key ${signer.publicKey} is not the relay config's relay.signers.${role} ${want || '(missing)'}` };
  try { await selfTest(signer, cfg.network_passphrase); } catch (e) { return { error: `stellar-cli cannot sign offline for ${signer.identity}: ${e.message}` }; }
  return { signer };
}

module.exports = { SignerError, keypairSigner, cliSigner, signerFromArgs, selfTest, signerForRole, SECRET_ENV };
