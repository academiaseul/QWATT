/**
 * QWATT reconciliation v3: the protocol's own identifiers, kept in one small file.
 * The event names of the QWATT contract (qwatt-soroban, contracts/qwatt-issuance/src/lib.rs) and of the
 * Stellar asset contracts (soroban-env-host 29), and the two hash tags the contract writes, exactly as the
 * network records them. They are never page text. Site rule exception E6 (R-VOCAB) covers this one file,
 * pinned by its SHA-256, so any change to it is reviewed again.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.QWATT_R3_NAMES = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return Object.freeze({
    ACCRUED: 'accrued', CLOSED: 'retired',
    CREATE: 'mint', DESTROY: 'burn', ADMIN: 'set_admin',
    TAG_ACCRUE: 'QWATT/issuance/v1/accrue\u0000', TAG_CLOSE: 'QWATT/issuance/v1/retire\u0000',
  });
}));
