'use strict';
/**
 * QWATT · the twelve refusals, as data (docs/REFUSALS.md). No network and no SDK in this file.
 *
 * REFUSALS   what is attempted, on which deployment, where it must stop and with which reason code.
 * PLAN       every transaction a testnet run may send, in order. ops/refusals.js refuses to send anything else.
 * judge()    decides from the recorded outcomes. A call that fails for another reason, or stops somewhere
 *            else, does not count as a refusal.
 */

const FORMAT = 'qwatt-refusals/v1';
const WASM_SHA256 = '1138c96563ea66781fe65acc0c8306ae9b95ec25e3fae703db4c7515c50b7fee';

/** Codes of the throwaway deployment's two assets. Never the published ones. */
const THROWAWAY_CODES = { live: 'REFTEST1', sim: 'REFTEST0' };
const PUBLISHED_CODES = ['QWATT', 'QWA0SIM'];

/** Error numbers of the contract that this catalogue uses. The runner compares them with the names in the Wasm itself. */
const CONTRACT_ERRORS = { SiteFrozen: 4, LevelMismatch: 7, SeqReplay: 8, RangeOverlap: 13, RangeGap: 14, OverRetire: 15, DuplicateStatement: 16 };

/* ── reasons ── */
const contractReason = (name) => ({ code: `contract #${CONTRACT_ERRORS[name]} ${name}`, kind: 'contract', number: CONTRACT_ERRORS[name] });
const ASSET_BALANCE = { code: 'asset contract #10 (balance too low)', kind: 'contract', number: 10 };
const AUTH = { code: 'authorization refused', kind: 'auth' };
const BAD_AUTH = { code: 'txBadAuth', kind: 'submit' };
const classicReason = (c) => ({ code: c, kind: 'classic' });

/** on: which deployment · stops: 'simulation' (never sent), 'submit' (sent, never in a ledger), 'ledger' (failed in a ledger) */
const at = (key, on, stops, reason, call, en, es) => ({ key, on, stops, reason, call, what: { en, es } });
const PUB = 'published', THR = 'throwaway';

const REFUSALS = [
  { id: 'RF01', title: { en: 'Classic payment of QWATT', es: 'Pago clásico de QWATT' }, attempts: [
    at('payment', PUB, 'ledger', classicReason('paymentUnderfunded'), 'payment',
      'an outsider that accepts QWATT pays 1 QWATT to another account', 'una cuenta ajena que acepta QWATT paga 1 QWATT a otra cuenta')] },
  { id: 'RF02', title: { en: 'Transfer through the asset contract', es: 'Transferencia por el contrato del activo' }, attempts: [
    at('asset-transfer', PUB, 'simulation', ASSET_BALANCE, 'transfer',
      'an outsider moves 1 unit from the contract to itself', 'una cuenta ajena mueve 1 unidad del contrato hacia sí misma')] },
  { id: 'RF03', title: { en: 'Exchange offer of QWATT', es: 'Oferta de QWATT en el mercado de la red' }, attempts: [
    at('offer', PUB, 'ledger', classicReason('manageSellOfferUnderfunded'), 'manageSellOffer',
      'an outsider offers 1 QWATT for test lumens', 'una cuenta ajena ofrece 1 QWATT por lumens de prueba')] },
  { id: 'RF04', title: { en: 'Accrual from an unauthorized account', es: 'Acumulación desde una cuenta no autorizada' }, attempts: [
    at('accrue-outsider-published', PUB, 'simulation', AUTH, 'accrue',
      'the next valid accrual, signed for the relay with an outsider\'s key', 'la siguiente acumulación válida, firmada por el relé con la clave de una cuenta ajena'),
    at('accrue-outsider', THR, 'ledger', AUTH, 'accrue', 'the same, sent to a ledger', 'lo mismo, enviado a un ledger')] },
  { id: 'RF05', title: { en: 'A reused statement', es: 'Una constancia reutilizada' }, attempts: [
    at('retire-reused', THR, 'simulation', contractReason('DuplicateStatement'), 'retire',
      'the next range, with a statement that is already recorded', 'el rango siguiente, con una constancia que ya está registrada')] },
  { id: 'RF06', title: { en: 'A simulated batch on the live class', es: 'Un lote simulado en la clase de datos medidos' }, attempts: [
    at('accrue-simulated-on-live', THR, 'simulation', contractReason('LevelMismatch'), 'accrue',
      'a level A0 (simulated) batch on a site of the live class', 'un lote de nivel A0 (simulado) en un sitio de la clase de datos medidos')] },
  { id: 'RF07', title: { en: 'An overlapping, stale or over-retiring range', es: 'Un rango superpuesto, ya usado o mayor que lo acumulado' }, attempts: [
    at('range-overlap', THR, 'simulation', contractReason('RangeOverlap'), 'retire', 'a range inside the recorded one', 'un rango dentro del registrado'),
    at('range-stale', THR, 'simulation', contractReason('RangeOverlap'), 'retire', 'the recorded range again, with a new statement', 'el rango ya registrado, con una constancia nueva'),
    at('range-gap', THR, 'simulation', contractReason('RangeGap'), 'retire', 'a range that leaves a gap after the last one', 'un rango que deja un hueco tras el último'),
    at('range-over', THR, 'simulation', contractReason('OverRetire'), 'retire', 'a range 1 Wh longer than what was accrued', 'un rango 1 Wh más largo que lo acumulado')] },
  { id: 'RF08', title: { en: 'A frozen site', es: 'Un sitio congelado' }, attempts: [
    at('frozen-retire', THR, 'simulation', contractReason('SiteFrozen'), 'retire', 'a statement on a frozen site', 'una constancia en un sitio congelado'),
    at('frozen-accrue', THR, 'simulation', contractReason('SiteFrozen'), 'accrue', 'an accrual on a frozen site', 'una acumulación en un sitio congelado')] },
  { id: 'RF09', title: { en: 'A one-key relay', es: 'Un relé con una sola clave' }, attempts: [
    at('accrue-one-key', THR, 'submit', BAD_AUTH, 'accrue', 'the relay accrues with one of its two keys', 'el relé acumula con una de sus dos claves')] },
  { id: 'RF10', title: { en: 'An unauthorized retirement', es: 'Un registro no autorizado' }, attempts: [
    at('retire-outsider-published', PUB, 'simulation', AUTH, 'retire',
      'the next valid range, signed for the site\'s responsible account with an outsider\'s key', 'el siguiente rango válido, firmado por la cuenta responsable con la clave de una cuenta ajena'),
    at('retire-outsider', THR, 'ledger', AUTH, 'retire', 'the same, sent to a ledger', 'lo mismo, enviado a un ledger')] },
  { id: 'RF11', title: { en: 'A mint by the locked issuer', es: 'Una emisión del emisor bloqueado' }, attempts: [
    at('mint-outsider-published', PUB, 'simulation', AUTH, 'mint',
      'an outsider asks the QWATT asset contract for new units, with no signature from its administrator (control P1 reads the issuers\' lock)', 'una cuenta ajena pide unidades nuevas al contrato del activo QWATT, sin la firma de su administrador (el control P1 lee el bloqueo de los emisores)'),
    at('issuer-payment', THR, 'submit', BAD_AUTH, 'payment', 'the locked issuer pays 1 unit, signed with its own key', 'el emisor bloqueado paga 1 unidad, firmado con su propia clave'),
    at('issuer-mint', THR, 'ledger', AUTH, 'mint', 'a mint signed with the locked issuer\'s key', 'una emisión firmada con la clave del emisor bloqueado')] },
  { id: 'RF12', title: { en: 'A replayed sequence', es: 'Una secuencia repetida' }, attempts: [
    at('accrue-replay', THR, 'simulation', contractReason('SeqReplay'), 'accrue', 'a sequence number that was already accrued', 'un número de secuencia que ya se acumuló')] },
];
const ATTEMPTS = REFUSALS.flatMap((r) => r.attempts);

/**
 * Not counted among the twelve: the same contract rules asked of the PUBLISHED contract by simulation, without
 * any signature. A simulation without signatures answers what the contract would say if the right account made
 * the call, so these need no key and no approval. There is no frozen site there, so RF08 has no line.
 */
const EXTRAS = [
  at('x-reused', PUB, 'simulation', contractReason('DuplicateStatement'), 'retire', 'RF05: a statement already recorded on another site', 'RF05: una constancia ya registrada en otro sitio'),
  at('x-level', PUB, 'simulation', contractReason('LevelMismatch'), 'accrue', 'RF06, mirrored: a level A2 batch on a simulated site (no live-class site is registered)', 'RF06, al revés: un lote de nivel A2 en un sitio simulado (no hay sitios de la clase de datos medidos)'),
  at('x-stale', PUB, 'simulation', contractReason('RangeOverlap'), 'retire', 'RF07: a recorded range again, with a new statement', 'RF07: un rango ya registrado, con una constancia nueva'),
  at('x-gap', PUB, 'simulation', contractReason('RangeGap'), 'retire', 'RF07: a range that leaves a gap', 'RF07: un rango que deja un hueco'),
  at('x-over', PUB, 'simulation', contractReason('OverRetire'), 'retire', 'RF07: a range past what was accrued', 'RF07: un rango mayor que lo acumulado'),
  at('x-replay', PUB, 'simulation', contractReason('SeqReplay'), 'accrue', 'RF12: sequence 0 again', 'RF12: la secuencia 0 otra vez'),
];

/** What the refusals do not show. In the report, and on any page that shows the results. */
const SCOPE = {
  en: 'RF01 to RF03 show that no outside account holds a unit to move. They do not show that the network forbids transfers. The protection is that units are created and removed in the same call, and that nobody else can create them (RF11, P0, P1, C4).',
  es: 'RF01 a RF03 muestran que ninguna cuenta ajena tiene una unidad que mover. No muestran que la red prohíba las transferencias. La protección es que las unidades se crean y se eliminan en la misma llamada, y que nadie más puede crearlas (RF11, P0, P1, C4).',
};
/** The controls of a full run, in the order they are recorded. */
const CONTROLS = ['P1', 'P0', 'C0', 'C1', 'C2', 'C3', 'C4'];

/* ── the transactions of a testnet run ── */
const tx = (step, on, lands, what) => ({ step, on, lands, what });
const PLAN = [
  tx('accounts', '-', 'ok', 'one throwaway account creates the other seven'),
  tx('published-trustlines', PUB, 'ok', 'two outsider accounts accept QWATT'),
  tx('payment', PUB, 'fails', 'RF01'),
  tx('offer', PUB, 'fails', 'RF03'),
  tx('published-trustlines-removed', PUB, 'ok', 'the same two accounts stop accepting QWATT'),
  tx('gov-setup', THR, 'ok', 'governance account: 2 of 3 keys'),
  tx('relay-setup', THR, 'ok', 'relay account: 2 of 2 keys'),
  tx('asset-live', THR, 'ok', 'asset contract of ' + THROWAWAY_CODES.live),
  tx('asset-sim', THR, 'ok', 'asset contract of ' + THROWAWAY_CODES.sim),
  tx('contract', THR, 'ok', 'the contract, from the Wasm hash already on the ledger'),
  tx('admin-live', THR, 'ok', 'asset admin = the contract'),
  tx('admin-sim', THR, 'ok', 'asset admin = the contract'),
  tx('lock-live', THR, 'ok', 'issuer locked'),
  tx('lock-sim', THR, 'ok', 'issuer locked'),
  tx('site-live', THR, 'ok', 'a site of the live class'),
  tx('site-sim', THR, 'ok', 'a simulated site'),
  tx('site-frozen', THR, 'ok', 'a site to freeze'),
  tx('accrue-live-0', THR, 'ok', 'accrual 0'),
  tx('accrue-live-1', THR, 'ok', 'accrual 1'),
  tx('accrue-sim-0', THR, 'ok', 'a simulated batch on the simulated site'),
  tx('accrue-frozen-0', THR, 'ok', 'accrual 0 of the site to freeze'),
  tx('retire-live-0', THR, 'ok', 'the first statement'),
  tx('freeze', THR, 'ok', 'governance freezes one site'),
  tx('throwaway-trustline', THR, 'ok', 'the outsider accepts ' + THROWAWAY_CODES.live),
  tx('accrue-outsider', THR, 'fails', 'RF04'),
  tx('accrue-one-key', THR, 'rejected', 'RF09'),
  tx('retire-outsider', THR, 'fails', 'RF10'),
  tx('issuer-payment', THR, 'rejected', 'RF11'),
  tx('issuer-mint', THR, 'fails', 'RF11'),
  tx('bid', THR, 'ok', 'observation: an offer to acquire units'),
  tx('bid-cancelled', THR, 'ok', 'the same offer, cancelled'),
  tx('control-accrue', THR, 'ok', 'control C1'),
  tx('control-retire', THR, 'ok', 'control C2'),
  tx('control-unfreeze', THR, 'ok', 'control C3'),
  tx('control-unfrozen-retire', THR, 'ok', 'control C3'),
  tx('refreeze', THR, 'ok', 'frozen again, so RF08 can be checked later'),
];
const planCounts = () => ({
  sent: PLAN.length,
  on_ledger: PLAN.filter((p) => p.lands !== 'rejected').length,
  accepted: PLAN.filter((p) => p.lands === 'ok').length,
  failed: PLAN.filter((p) => p.lands === 'fails').length,
  rejected_at_submit: PLAN.filter((p) => p.lands === 'rejected').length,
  touching_published: PLAN.filter((p) => p.on === PUB).length,
  friendbot_requests: 1,
  accounts: 8,
});

/* ── judging ── */
const last = (s) => String(s || '').split('/').pop();
const hasContractError = (s, n) => new RegExp(`Error\\(Contract, #${n}\\)`).test(String(s || ''));
const hasAuthError = (s) => /Error\(Auth, InvalidAction\)/.test(String(s || ''));

/** REFUSED_AS_EXPECTED · REFUSED_OTHERWISE · NOT_REFUSED · NOT_RUN */
function judgeAttempt(a, e) {
  if (!e) return { verdict: 'NOT_RUN', reason: null };
  if (e.status === 'SUCCESS' || e.status === 'ACCEPTED_IN_SIMULATION') return { verdict: 'NOT_REFUSED', reason: null };
  let ok = false;
  if (a.stops === 'simulation') {
    ok = e.status === 'REFUSED_IN_SIMULATION' && (a.reason.kind === 'auth' ? hasAuthError(e.error) : hasContractError(e.error, a.reason.number));
  } else if (a.stops === 'submit') {
    ok = e.status === 'REJECTED_AT_SUBMIT' && e.result === a.reason.code;
  } else if (a.reason.kind === 'classic') {
    ok = e.status === 'FAILED' && last(e.result) === a.reason.code;
  } else {
    /* the ledger only says that the call trapped; the reason is the one its simulation gave just before sending */
    ok = e.status === 'FAILED' && last(e.result) === 'invokeHostFunctionTrapped' && hasAuthError(e.simulation_error);
  }
  const seen = [e.status, e.result, e.error, e.simulation_error].filter(Boolean).join(' ').slice(0, 200);
  return ok ? { verdict: 'REFUSED_AS_EXPECTED', reason: a.reason.code } : { verdict: 'REFUSED_OTHERWISE', reason: seen };
}
function judge(entries) {
  const rows = REFUSALS.map((r) => {
    const attempts = r.attempts.map((a) => ({ attempt: a, entry: (entries || {})[a.key] || null, ...judgeAttempt(a, (entries || {})[a.key]) }));
    return { id: r.id, title: r.title, attempts, pass: attempts.every((x) => x.verdict === 'REFUSED_AS_EXPECTED') };
  });
  return { rows, passed: rows.filter((r) => r.pass).length, total: rows.length };
}

/* ── report ── */
const onLedger = (e) => !!e && !!e.hash && Number.isInteger(e.ledger) && (e.status === 'FAILED' || e.status === 'SUCCESS');
/** Only what is in a ledger gets a link: an envelope refused at submit has a hash that no explorer knows. */
const txLink = (network, e) => (network === 'testnet' && onLedger(e) ? `https://stellar.expert/explorer/testnet/tx/${e.hash}` : null);
const contractLink = (network, id) => (network === 'testnet' ? `https://stellar.expert/explorer/testnet/contract/${id}` : null);
function where(e) {
  if (!e) return 'not run';
  if (e.status === 'REFUSED_IN_SIMULATION') return `simulation at ledger ${e.simulated_at}, never sent`;
  if (e.status === 'REJECTED_AT_SUBMIT') return 'refused when sent, in no ledger';
  if (e.status === 'FAILED') return `failed in ledger ${e.ledger}`;
  if (e.status === 'SUCCESS') return `accepted in ledger ${e.ledger}`;
  return String(e.status);
}
const linked = (url, text) => (url ? `[${text}](${url})` : text);

function markdown(run) {
  const net = run.network.name, { rows, passed, total } = judge(run.entries);
  const o = [];
  const table = (list) => {
    o.push('| Refusal | Runs on | Attempt | Reason code | Where it stopped | Transaction | Result |', '|---|---|---|---|---|---|---|');
    for (const { id, title, a, e, verdict, reason } of list) {
      const t = onLedger(e) ? linked(txLink(net, e), '`' + e.hash.slice(0, 12) + '…`') : 'none';
      o.push(`| ${id}${title ? ` ${title.en} / ${title.es}` : ''} | ${a.on} | ${a.what.en} | ${reason || '-'} | ${where(e)} | ${t} | ${verdict} |`);
    }
    o.push('');
  };
  o.push(`# The twelve refusals · ${run.network.label}`, '',
    `${run.generated_at} · Wasm sha256 \`${run.wasm.sha256}\` · simulated data, prototype, not audited`, '');
  if (run.mode === 'simulate') o.push('**Read-only run: simulations against the published contract. No transaction was sent. This does not complete the twelve.**', '');
  else o.push(`**${passed} of ${total} refused for the expected reason · ${passed} de ${total} rechazados por el motivo esperado.**`, '');
  if (run.status !== 'complete') o.push(`**INCOMPLETE:** ${run.stopped_by || 'the run stopped early'}`, '');
  o.push(`- Published deployment${net === 'local' ? ' (a local stand-in built for this run)' : ''}: ${linked(contractLink(net, run.published.contract), '`' + run.published.contract + '`')}`);
  if (run.throwaway) o.push(`- Throwaway deployment of the same Wasm, assets ${run.throwaway.assets.live.code} and ${run.throwaway.assets.sim.code}: ${linked(contractLink(net, run.throwaway.contract), '`' + run.throwaway.contract + '`')}`);
  o.push('');
  const list = rows.flatMap((r) => r.attempts.map((x, i) => ({ id: r.id, title: i ? null : r.title, a: x.attempt, e: x.entry, verdict: x.verdict, reason: x.reason })));
  table(run.mode === 'simulate' ? list.filter((x) => x.e) : list);
  o.push(SCOPE.en, '', SCOPE.es, '');
  if (run.extras) {
    o.push('## Also asked of the published contract, by simulation (not counted)', '', 'No signature is needed: the simulation answers what the contract would say to the right account.', '');
    table(EXTRAS.map((a) => ({ id: '-', a, e: run.extras[a.key], ...judgeAttempt(a, run.extras[a.key]) })));
  }
  if ((run.controls || []).length) {
    o.push('## Controls', '');
    for (const c of run.controls) o.push(`- ${c.pass ? 'PASS' : 'FAIL'} **${c.id}** ${c.title}${c.detail ? ` (${c.detail})` : ''}`);
    o.push('');
  }
  if ((run.observations || []).length) {
    o.push('## Observations (not counted)', '');
    for (const x of run.observations) o.push(`- ${x.title}: ${x.status}. ${x.note}`);
    o.push('');
  }
  if (run.transactions) o.push(`Transactions sent: ${run.transactions.filter((t) => !t.local_only).length}${net === 'local' ? `, plus ${run.transactions.filter((t) => t.local_only).length} that only a local run needs` : ''}. The JSON file lists each one.`, '');
  return o.join('\n');
}

module.exports = { FORMAT, WASM_SHA256, THROWAWAY_CODES, PUBLISHED_CODES, CONTRACT_ERRORS, REFUSALS, ATTEMPTS, EXTRAS, SCOPE, CONTROLS, PLAN, planCounts, judge, judgeAttempt, markdown, onLedger, txLink, where };
