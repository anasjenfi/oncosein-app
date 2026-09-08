// Node's built-in TypeScript runner requires the explicit extension; Metro does not import this check script.
// @ts-expect-error allowImportingTsExtensions is intentionally not enabled for the app.
import { base64ToBytes, bytesToBase64, decodeLegacyClinicalData, decryptClinicalPayload, encryptClinicalPayload } from '../utils/encryption-core.ts';

const LEGACY_KEY = 'OnCoS3iN_M4R0C_2026_M3D1C4L_S3CUR1TY_K3Y';
const plaintext = JSON.stringify([{ id: 'case-1', patientRef: 'TEST-001', notes: 'fictional' }]);
const key = Uint8Array.from({ length: 32 }, (_, index) => index + 1);
const nonce = Uint8Array.from({ length: 12 }, (_, index) => index + 11);

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const encrypted = encryptClinicalPayload(key, nonce, plaintext);
assert(!encrypted.includes('TEST-001'), 'Ciphertext leaked plaintext');

const decrypted = decryptClinicalPayload(key, encrypted);
assert(decrypted.status === 'ok' && decrypted.plaintext === plaintext, 'AES-GCM round-trip failed');

const wrongKey = Uint8Array.from(key, (value) => value ^ 0xff);
assert(decryptClinicalPayload(wrongKey, encrypted).status === 'corrupt', 'Wrong key did not fail closed');

const tamperedEnvelope = JSON.parse(encrypted) as { ciphertext: string };
const tamperedBytes = base64ToBytes(tamperedEnvelope.ciphertext);
tamperedBytes[0] ^= 0x01;
tamperedEnvelope.ciphertext = bytesToBase64(tamperedBytes);
assert(decryptClinicalPayload(key, JSON.stringify(tamperedEnvelope)).status === 'corrupt', 'Tampered data was accepted');

const unsupportedEnvelope = JSON.parse(encrypted) as { version: number };
unsupportedEnvelope.version = 99;
assert(decryptClinicalPayload(key, JSON.stringify(unsupportedEnvelope)).status === 'unsupported', 'Unsupported version was accepted');

const legacyBytes = new TextEncoder().encode(plaintext);
const legacyObfuscated = Uint8Array.from(legacyBytes, (value, index) =>
  value ^ LEGACY_KEY.charCodeAt(index % LEGACY_KEY.length));
const decodedLegacy = decodeLegacyClinicalData(bytesToBase64(legacyObfuscated));
assert(decodedLegacy === plaintext, 'Legacy migration decoder failed');
const migrated = encryptClinicalPayload(key, nonce, decodedLegacy);
const migratedResult = decryptClinicalPayload(key, migrated);
assert(migratedResult.status === 'ok' && migratedResult.plaintext === plaintext, 'Legacy migration round-trip failed');
assert(decodeLegacyClinicalData('not valid base64') === null, 'Invalid legacy data was accepted');

console.log('Clinical encryption checks passed');