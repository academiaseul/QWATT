/**
 * QWATT relay — the anchor account's transactions, read from Horizon
 * ---------------------------------------------------------------------------
 * The anchors are whatever the anchor account's own history says (anchorsFromHistory judges them).
 * This reads that history oldest first, 200 at a time, and on later calls only what is new (it keeps
 * Horizon's paging token). Failed transactions are not asked for. Nothing here signs or submits.
 */

'use strict';

class HistoryUnavailable extends Error {}

/**
 * @param {string} horizonUrl   e.g. https://horizon-testnet.stellar.org
 * @param {string} account      the anchor account (G…)
 * @param {{fetchJson?:(url:string)=>Promise<object>, pageLimit?:number, maxPages?:number}} o
 */
function makeHorizonHistory(horizonUrl, account, { fetchJson, pageLimit = 200, maxPages = 500 } = {}) {
  if (!/^https?:\/\//.test(horizonUrl || '')) throw new Error('relay config: horizon_url must be http(s)://');
  const base = horizonUrl.replace(/\/+$/, '');
  const get = fetchJson || (async (url) => {
    let r;
    try { r = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { accept: 'application/hal+json' } }); }
    catch (e) { throw new HistoryUnavailable(`Horizon: ${e.message}`); }
    if (!r.ok) throw new HistoryUnavailable(`Horizon: HTTP ${r.status} for the anchor account's transactions`);
    return r.json();
  });
  const records = [];
  let cursor = '';

  async function all() {
    for (let page = 0; page < maxPages; page++) {
      const url = `${base}/accounts/${account}/transactions?order=asc&limit=${pageLimit}&include_failed=false${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`;
      const body = await get(url);
      const recs = (body && body._embedded && body._embedded.records) || [];
      for (const r of recs) {
        records.push({ hash: r.hash, successful: r.successful !== false, envelope_xdr: r.envelope_xdr, paging_token: r.paging_token, ledger: r.ledger, created_at: r.created_at });
        cursor = r.paging_token;
      }
      if (recs.length < pageLimit) return records.slice();
    }
    throw new HistoryUnavailable(`more than ${maxPages} pages of history in one read: stopped`);
  }

  return { all, get count() { return records.length; } };
}

module.exports = { makeHorizonHistory, HistoryUnavailable };
