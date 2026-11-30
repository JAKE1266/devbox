let fallback;
if (typeof globalThis.crypto === 'undefined' &&
    typeof process !== 'undefined' && process.versions?.node) {
  fallback = (await import('node:crypto')).webcrypto;
}

export const webcrypto = globalThis.crypto ?? fallback;
