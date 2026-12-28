'use strict';
/**
 * The twelve refusals, offline: node ops/refusals.test.js (needs npm ci --prefix relay; no network).
 * Holds the catalogue, the judge, the send guards and the re-check to a recorded LOCAL run
 * (ops/test-fixtures/refusals-local.json), and the published testnet record (evidence/testnet/refusals/) to its own
 * offline check and to docs/REFUSALS.md. Only --check without --offline compares that record with testnet.
 */
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const C = require('./refusals-catalogue.js');
const R = require('./refusals.js');
const S = require('../relay/node_modules/@stellar/stellar-sdk');

const FIXTURE = path.join(__dirname, 'test-fixtures', 'refusals-local.json');
const text = fs.readFileSync(FIXTURE, 'utf8'), fresh = () => JSON.parse(text);
const tests = [];
const test = (name, fn) => tests.push([name, fn]);
const assert = (c, m) => { if (!c) throw new Error(m || 'assertion failed'); };
const eq = (a, b, m) => assert(a === b, `${m || 'values'}: expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`);
const refuses = async (fn, re, what) => { let e; try { await fn(); } catch (x) { e = x; } assert(e instanceof R.Refuse, `${what}: not refused${e ? ` (${e.message})` : ''}`); assert(re.test(e.message), `${what}: "${e.message}"`); };
const attempt = (k) => C.ATTEMPTS.find((a) => a.key === k);
const verdict = (k, e) => C.judgeAttempt(attempt(k), e).verdict;

test('twelve refusals, in order, every attempt with its deployment, stop and reason, in both languages', () => {
  eq(C.REFUSALS.map((r) => r.id).join(), Array.from({ length: 12 }, (_, i) => 'RF' + String(i + 1).padStart(2, '0')).join());
  eq(new Set(C.ATTEMPTS.map((a) => a.key)).size, C.ATTEMPTS.length, 'unique keys');
  for (const a of [...C.ATTEMPTS, ...C.EXTRAS]) assert(['published', 'throwaway'].includes(a.on) && ['simulation', 'submit', 'ledger'].includes(a.stops) && a.reason.code && a.what.en && a.what.es, a.key);
  assert(!Object.values(C.THROWAWAY_CODES).some((c) => C.PUBLISHED_CODES.includes(c)), 'throwaway assets have other codes');
});
test('the plan sends exactly the attempts that need sending, and touches the published deployment with nothing the contract sees', () => {
  const sent = C.ATTEMPTS.filter((a) => a.stops !== 'simulation');
  const planned = C.PLAN.filter((p) => p.lands !== 'ok');
  eq(planned.map((p) => p.step).sort().join(), sent.map((a) => a.key).sort().join());
  for (const a of sent) { const p = C.PLAN.find((x) => x.step === a.key); eq(p.on, a.on, a.key); eq(p.lands, a.stops === 'submit' ? 'rejected' : 'fails', a.key); }
  eq(C.PLAN.filter((p) => p.on === 'published').map((p) => p.step).join(), 'published-trustlines,payment,offer,published-trustlines-removed');
  eq(new Set(C.PLAN.map((p) => p.step)).size, C.PLAN.length, 'unique steps');
});
test('the doc states the plan\'s own numbers', () => {
  const doc = fs.readFileSync(path.join(__dirname, '..', 'docs', 'REFUSALS.md'), 'utf8'), n = C.planCounts();
  assert(doc.includes(`**${n.sent} transactions**: ${n.accepted} accepted, ${n.failed} that fail in a ledger and ${n.rejected_at_submit} refused when sent`), 'counts');
  for (const r of C.REFUSALS) assert(doc.includes(r.id), r.id);
  const flat = doc.replace(/\n> ?/g, ' ').replace(/\s+/g, ' '); assert(flat.includes(C.SCOPE.en) && flat.includes(C.SCOPE.es), 'what RF01 to RF03 do not show, in both languages');
});
test('a refusal counts only for its own reason and at its own stop', () => {
  const e = fresh().entries;
  for (const a of C.ATTEMPTS) eq(verdict(a.key, e[a.key]), 'REFUSED_AS_EXPECTED', a.key);
  eq(verdict('retire-reused', e['range-over']), 'REFUSED_OTHERWISE', '#15 is not #16');
  eq(verdict('accrue-replay', e['accrue-outsider-published']), 'REFUSED_OTHERWISE', 'authorization is not #8');
  eq(verdict('retire-outsider-published', e['asset-transfer']), 'REFUSED_OTHERWISE', '#10 is not authorization');
  eq(verdict('accrue-outsider', { ...e['accrue-outsider'], result: 'txFailed/opInner/invokeHostFunction/invokeHostFunctionResourceLimitExceeded' }), 'REFUSED_OTHERWISE', 'out of resources is not a refusal');
  eq(verdict('accrue-outsider', e['accrue-outsider-published']), 'REFUSED_OTHERWISE', 'a simulation is not a ledger');
  eq(verdict('issuer-payment', { status: 'REJECTED_AT_SUBMIT', result: 'txBadSeq' }), 'REFUSED_OTHERWISE', 'txBadSeq');
  eq(verdict('payment', { ...e.payment, result: 'txFailed/opInner/payment/paymentNoTrust' }), 'REFUSED_OTHERWISE', 'no trustline is a broken setup');
  eq(verdict('frozen-retire', { status: 'REFUSED_IN_SIMULATION', error: 'HostError: Error(Contract, #40)' }), 'REFUSED_OTHERWISE', '#4 is not #40');
  eq(verdict('payment', { status: 'ERROR', error: 'fetch failed' }), 'REFUSED_OTHERWISE', 'a crash');
  eq(verdict('payment', e.payment && { ...e.payment, status: 'SUCCESS' }), 'NOT_REFUSED');
  eq(verdict('payment', undefined), 'NOT_RUN');
  delete e['range-gap']; eq(C.judge(e).passed, 11, 'one missing attempt fails its refusal');
});
test('command line: local by default, testnet only with an approved commit, mainnet never', async () => {
  eq(R.parseArgs([]).network, 'local');
  eq(R.parseArgs(['--simulate']).network, 'testnet');
  for (const n of ['mainnet', 'public', 'pubnet']) await refuses(() => R.parseArgs(['--network', n, '--i-have-approval', 'a'.repeat(40)]), /never allowed/, n);
  await refuses(() => R.parseArgs(['--network', 'testnet']), /written approval/, 'no flag');
  await refuses(() => R.parseArgs(['--network', 'testnet', '--i-have-approval']), /needs a value/, 'flag without a commit');
  await refuses(() => R.parseArgs(['--network', 'testnet', '--i-have-approval', 'yes']), /written approval/, 'not a commit');
  await refuses(() => R.parseArgs(['--rpc', 'https://soroban-testnet.stellar.org']), /localhost/, 'local run on a public RPC');
  await refuses(() => R.parseArgs(['--rpc', 'http://localhost.example.org/rpc']), /localhost/, 'a host that only starts like localhost');
  await refuses(() => R.parseArgs(['--network', 'testnet', '--i-have-approval', 'a'.repeat(40), '--wasm', 'x']), /local run only/, '--wasm on testnet');
  await refuses(() => R.parseArgs(['--netwrok', 'local']), /unknown option/, 'typo');
  const r = spawnSync(process.execPath, [path.join(__dirname, 'refusals.js'), '--network', 'testnet', '--i-have-approval', '0'.repeat(40)], { encoding: 'utf8' });
  eq(r.status, 2, 'exit code'); assert(/is not in this repository/.test(r.stderr), r.stderr);
});
const stub = (passphrase) => { const s = { sends: 0, getNetwork: async () => ({ passphrase, protocolVersion: 30 }), sendTransaction: async () => { s.sends++; return { status: 'ERROR', errorResult: { result: { type: 'txBadAuth' } } }; } }; return s; };
test('an RPC on mainnet, or on another network than the one asked for, is refused', async () => {
  const T = R.NETWORKS.testnet.passphrase;
  for (const name of ['local', 'testnet']) await refuses(() => new R.Net({ name, server: stub('Public Global Stellar Network ; September 2015') }).open(), /mainnet/, name);
  await refuses(() => new R.Net({ name: 'local', server: stub(T) }).open(), /not on the local/, 'testnet RPC in a local run');
  eq((await new R.Net({ name: 'testnet', server: stub(T) }).open()).protocol, 30);
});
test('nothing is sent when read-only, outside the plan, or twice', async () => {
  const tx = (net) => net.draft(new S.Contract(fresh().published.contract).call('config'));
  const s = stub(''), ro = new R.Net({ name: 'testnet', server: s });
  await refuses(() => ro.send('payment', tx(ro)), /read-only/, 'read-only');
  const net = new R.Net({ name: 'testnet', server: s, allow: new Set(C.PLAN.map((p) => p.step)) });
  await refuses(() => net.send('another', tx(net)), /not in the plan/, 'unplanned');
  for (const l of R.LOCAL_STEPS) await refuses(() => net.send(l, tx(net)), /not in the plan/, l);
  eq(s.sends, 0, 'sends');
  eq((await net.send('payment', tx(net))).status, 'REJECTED_AT_SUBMIT');
  await refuses(() => net.send('payment', tx(net)), /not sent again/, 'twice');
  eq(s.sends, 1, 'sends');
});
test('every envelope is written down before it is sent, and its result after', async () => {
  const s = stub(''), log = [], seen = [];
  const net = new R.Net({ name: 'testnet', server: s, allow: new Set(['payment', 'offer']), log: (x) => log.push(x), keep: () => seen.push([s.sends, net.sent[net.sent.length - 1].status]) });
  const tx = net.draft(new S.Contract(fresh().published.contract).call('config')), want = Buffer.from(tx.hash()).toString('hex');
  const e = await net.send('payment', tx, [S.Keypair.random()]);
  eq(JSON.stringify(seen), JSON.stringify([[0, 'SENDING'], [1, 'REJECTED_AT_SUBMIT']])); assert(log[0].includes(want), 'the hash is printed');
  const t = net.sent[0], back = S.TransactionBuilder.fromXDR(t.sent_xdr, net.passphrase);
  eq(Buffer.from(back.hash()).toString('hex'), t.hash, 'the envelope gives the hash'); eq(back.signatures.length, 0, 'unsigned'); eq(e.hash, t.hash);
  net.keep = () => { throw new Error('disk full'); };
  let m = ''; try { await net.send('offer', net.draft(new S.Contract(fresh().published.contract).call('config'))); } catch (x) { m = x.message; }
  eq(m, 'disk full'); eq(s.sends, 1, 'nothing is sent that cannot be written down');
});
test('a secret never reaches a file or a message', async () => {
  const secret = S.Keypair.random().secret(), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'refusals-'));
  await refuses(() => R.save({ ...fresh(), note: secret }, dir), /nothing was saved/, 'save');
  eq(fs.readdirSync(dir).length, 0, 'files written'); fs.rmSync(dir, { recursive: true });
  assert(!R.redact('x ' + secret).includes(secret), 'redact');
});
test('the published contract\'s relay may keep accruing during the run; nothing else may move', () => {
  const b = fresh().state.published.before, copy = () => JSON.parse(JSON.stringify(b));
  assert(R.publishedUnchanged(b, copy()).pass, 'same');
  const more = copy(); more.open_site.next_seq = String(BigInt(b.open_site.next_seq) + 1n); more.open_site.accrued_wh = '9999';
  assert(R.publishedUnchanged(b, more).pass, 'one more accrual');
  const only = copy(); only.open_site.accrued_wh = '9999'; assert(!R.publishedUnchanged(b, only).pass, 'a total that moved without an accrual');
  const ret = copy(); ret.open_site.retired_wh = '1'; assert(!R.publishedUnchanged(b, ret).pass, 'a retirement');
  const bal = copy(); bal.contract_QWATT = '10'; assert(!R.publishedUnchanged(b, bal).pass, 'a balance');
});
test('the recorded local run passes the offline check; a changed file does not', () => {
  const bad = (run) => R.checkOffline(run, JSON.stringify(run)).filter((c) => !c.pass).map((c) => c.id).join();
  const run = fresh();
  eq(run.network.name, 'local', 'the fixture is a local run'); eq(bad(run), '', 'untouched');
  const edit = (fn) => { const r = fresh(); fn(r); return bad(r); };
  eq(edit((r) => { r.entries['range-gap'].error = 'HostError: Error(Contract, #15)'; }), 'range-gap', 'another reason');
  eq(edit((r) => { r.entries.payment.tx_xdr = r.entries.offer.tx_xdr; }), 'payment', 'another transaction');
  eq(edit((r) => { r.entries['accrue-outsider'].tx_xdr = r.entries['accrue-outsider-published'].tx_xdr; }), 'accrue-outsider', 'the other deployment');
  eq(edit((r) => { delete r.entries['range-gap'].recheck_xdr; }), 'range-gap', 'nothing to check later');
  eq(edit((r) => { r.controls.find((c) => c.id === 'C1').pass = false; }), 'controls', 'a failed control');
  eq(edit((r) => { r.transactions.pop(); }), 'plan', 'a transaction left out');
  eq(edit((r) => { r.controls = r.controls.filter((c) => c.id !== 'P1'); }), 'controls', 'no reading of the published lock');
  eq(edit((r) => { r.state.published.locked.issuer_live.master = 1; }), 'published lock', 'an issuer that can still sign');
  /* made-up hashes, in the attempt alone or also in the list */
  eq(edit((r) => { r.entries['accrue-one-key'].hash = 'ab'.repeat(32); r.entries['issuer-payment'].hash = 'cd'.repeat(32); }), 'accrue-one-key,issuer-payment', 'made-up hashes');
  eq(edit((r) => { r.entries['accrue-one-key'].hash = r.transactions.find((t) => t.step === 'accrue-one-key').hash = 'ab'.repeat(32); }), 'envelopes', 'a made-up hash in both places');
  eq(edit((r) => { const t = r.transactions.find((x) => x.step === 'issuer-payment'), u = r.transactions.find((x) => x.step === 'throwaway-trustline'); t.sent_xdr = u.sent_xdr; r.entries['issuer-payment'].hash = t.hash = u.hash; }), 'issuer-payment', 'another real envelope');
  /* the right function with another attempt's arguments */
  for (const [k, from] of [['retire-reused', 'range-over'], ['range-overlap', 'range-stale'], ['frozen-retire', 'range-gap'], ['accrue-replay', 'accrue-simulated-on-live']]) for (const x of ['tx_xdr', 'recheck_xdr']) eq(edit((r) => { r.entries[k][x] = r.entries[from][x]; }), k, `${k} with the ${x} of ${from}`);
  eq(edit((r) => { r.entries['range-gap'].tx_xdr = r.entries['range-gap'].recheck_xdr; }), 'range-gap', 'the later call in place of the first');
  for (const a of C.ATTEMPTS) for (const b of C.ATTEMPTS) if (a !== b && a.call === b.call && a.on === b.on && !(/^accrue-(outsider|one-key)$/.test(a.key) && /^accrue-(outsider|one-key)$/.test(b.key))) assert(edit((r) => { r.entries[a.key].tx_xdr = r.entries[b.key].tx_xdr; }).split(',').includes(a.key), `${a.key} with the call of ${b.key}`);
  eq(edit((r) => { r.wasm.sha256 = '0'.repeat(64); }), 'wasm', 'another Wasm');
  eq(edit((r) => { r.status = 'incomplete'; }), 'format', 'an incomplete run');
  eq(edit((r) => { r.note = S.Keypair.random().secret(); }), 'no secret', 'a secret');
  assert(edit((r) => { r.network.name = 'testnet'; r.network.passphrase = R.NETWORKS.testnet.passphrase; }).includes('published deployment'), 'a local run renamed to testnet');
});
test('the published testnet record passes the offline check, and the doc gives its hashes and links', () => {
  const dir = path.join(__dirname, '..', 'evidence', 'testnet', 'refusals'), read = (f) => fs.readFileSync(path.join(dir, f), 'utf8');
  const raw = read('refusals.json'), run = JSON.parse(raw), doc = fs.readFileSync(path.join(__dirname, '..', 'docs', 'REFUSALS.md'), 'utf8');
  eq(run.network.name, 'testnet'); eq(R.checkOffline(run, raw).filter((c) => !c.pass).map((c) => c.id).join(), '', 'offline check');
  for (const f of ['refusals.json', 'refusals.md']) assert(doc.includes(crypto.createHash('sha256').update(read(f)).digest('hex')), `sha256 of ${f}`);
  const links = doc.slice(doc.indexOf('## Links'));
  for (const r of C.REFUSALS) {
    const row = links.split('\n').find((l) => l.startsWith(`| ${r.id} |`)), own = r.attempts;
    assert(row, `${r.id}: no row of links`);
    const failed = own.filter((a) => a.stops === 'ledger').map((a) => run.entries[a.key].hash);
    if (failed.length) for (const h of failed) assert(row.includes('/tx/' + h), `${r.id}: its failed transaction`);
    else assert(!row.includes('/tx/') && row.includes(r.id === 'RF02' ? run.published.assets.live.contract : run.throwaway.contract), `${r.id}: its contract, and no transaction`);
  }
});
test('the report links only what is in a testnet ledger, and says when a run is read-only or incomplete', () => {
  const r = fresh();
  assert(!C.markdown(r).includes('stellar.expert'), 'no link for a local run');
  r.network.name = 'testnet';
  const md = C.markdown(r);
  assert(md.includes('/tx/' + r.entries.payment.hash), 'a failed transaction is linked');
  assert(!md.includes('/tx/' + r.entries['issuer-payment'].hash) && !md.includes('/tx/' + r.entries['accrue-one-key'].hash), 'an envelope refused when sent is not');
  assert(/12 of 12 refused for the expected reason/.test(md));
  assert(md.includes(C.SCOPE.en) && md.includes(C.SCOPE.es), 'the report says what RF01 to RF03 do not show');
  assert(/INCOMPLETE/.test(C.markdown({ ...r, status: 'incomplete' })));
  const ro = C.markdown({ ...r, mode: 'simulate', throwaway: null });
  assert(/No transaction was sent/.test(ro) && !/12 of 12/.test(ro));
});

(async () => {
  let failed = 0;
  for (const [name, fn] of tests) { try { await fn(); console.log('ok   ' + name); } catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + e.message); } }
  console.log(`\nrefusals: ${tests.length - failed}/${tests.length} passed`);
  process.exit(failed ? 1 : 0);
})();
