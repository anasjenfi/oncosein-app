/**
 * Lightweight data obfuscation for AsyncStorage clinical data.
 * Not a substitute for full encryption — prevents casual plaintext reading
 * of patient data from device storage. Uses XOR with a fixed rotating key.
 */

const KEY = 'OnCoS3iN_M4R0C_2026_M3D1C4L_S3CUR1TY_K3Y';

function xorBytes(data: Uint8Array): Uint8Array {
  const out = new Uint8Array(data.length);
  for (let i = 0; i < data.length; i++) {
    out[i] = data[i] ^ KEY.charCodeAt(i % KEY.length);
  }
  return out;
}

function stringToBytes(str: string): Uint8Array {
  const encoder = new TextEncoder();
  return encoder.encode(str);
}

function bytesToString(bytes: Uint8Array): string {
  const decoder = new TextDecoder();
  return decoder.decode(bytes);
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Obfuscate a JSON string before storing in AsyncStorage.
 * Returns a base64-encoded obfuscated string.
 */
export function obfuscate(data: string): string {
  const bytes = stringToBytes(data);
  const obf = xorBytes(bytes);
  return bytesToBase64(obf);
}

/**
 * Deobfuscate a base64 string back to the original JSON.
 * Returns null if decoding fails.
 */
export function deobfuscate(encoded: string): string | null {
  try {
    const obf = base64ToBytes(encoded);
    const decrypted = xorBytes(obf);
    const text = bytesToString(decrypted);
    if (text.startsWith('[') || text.startsWith('{')) {
      return text;
    }
    return null;
  } catch {
    return null;
  }
}
