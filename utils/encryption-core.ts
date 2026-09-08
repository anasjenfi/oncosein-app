import { gcm } from '@noble/ciphers/aes';

export const CLINICAL_ENVELOPE_VERSION = 3;
export const CLINICAL_ALGORITHM = 'AES-256-GCM';
export const CLINICAL_KEY_LENGTH = 32;
export const CLINICAL_NONCE_LENGTH = 12;

const AAD = new TextEncoder().encode('OncoSein clinical cases v3');
const LEGACY_KEY = 'OnCoS3iN_M4R0C_2026_M3D1C4L_S3CUR1TY_K3Y';

interface EncryptedEnvelope {
  version: typeof CLINICAL_ENVELOPE_VERSION;
  algorithm: typeof CLINICAL_ALGORITHM;
  nonce: string;
  ciphertext: string;
}

export type ClinicalDataDecryptResult =
  | { status: 'ok'; plaintext: string }
  | { status: 'key-missing' }
  | { status: 'corrupt' }
  | { status: 'unsupported' };

function stringToBytes(value: string): Uint8Array {
  return new TextEncoder().encode(value);
}

function bytesToString(value: Uint8Array): string {
  return new TextDecoder().decode(value);
}

export function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function encryptClinicalPayload(key: Uint8Array, nonce: Uint8Array, plaintext: string): string {
  if (key.length !== CLINICAL_KEY_LENGTH) throw new Error('Clinical encryption key must be 32 bytes');
  if (nonce.length !== CLINICAL_NONCE_LENGTH) throw new Error('Clinical encryption nonce must be 12 bytes');

  const ciphertext = gcm(key, nonce, AAD).encrypt(stringToBytes(plaintext));
  const envelope: EncryptedEnvelope = {
    version: CLINICAL_ENVELOPE_VERSION,
    algorithm: CLINICAL_ALGORITHM,
    nonce: bytesToBase64(nonce),
    ciphertext: bytesToBase64(ciphertext),
  };
  return JSON.stringify(envelope);
}

export function decryptClinicalPayload(key: Uint8Array, encoded: string): ClinicalDataDecryptResult {
  let envelope: Partial<EncryptedEnvelope>;
  try {
    envelope = JSON.parse(encoded) as Partial<EncryptedEnvelope>;
  } catch {
    return { status: 'corrupt' };
  }

  if (envelope.version !== CLINICAL_ENVELOPE_VERSION || envelope.algorithm !== CLINICAL_ALGORITHM) {
    return { status: 'unsupported' };
  }
  if (typeof envelope.nonce !== 'string' || typeof envelope.ciphertext !== 'string') {
    return { status: 'corrupt' };
  }

  try {
    const nonce = base64ToBytes(envelope.nonce);
    const ciphertext = base64ToBytes(envelope.ciphertext);
    if (key.length !== CLINICAL_KEY_LENGTH || nonce.length !== CLINICAL_NONCE_LENGTH || ciphertext.length < 16) {
      return { status: 'corrupt' };
    }
    const plaintext = gcm(key, nonce, AAD).decrypt(ciphertext);
    return { status: 'ok', plaintext: bytesToString(plaintext) };
  } catch {
    return { status: 'corrupt' };
  }
}

export function decodeLegacyClinicalData(encoded: string): string | null {
  try {
    const obfuscated = base64ToBytes(encoded);
    const plaintext = new Uint8Array(obfuscated.length);
    for (let i = 0; i < obfuscated.length; i += 1) {
      plaintext[i] = obfuscated[i] ^ LEGACY_KEY.charCodeAt(i % LEGACY_KEY.length);
    }
    const decoded = bytesToString(plaintext);
    return decoded.startsWith('[') || decoded.startsWith('{') ? decoded : null;
  } catch {
    return null;
  }
}