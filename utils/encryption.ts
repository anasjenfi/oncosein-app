import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import {
  base64ToBytes,
  bytesToBase64,
  CLINICAL_KEY_LENGTH,
  CLINICAL_NONCE_LENGTH,
  decodeLegacyClinicalData,
  decryptClinicalPayload,
  encryptClinicalPayload,
  type ClinicalDataDecryptResult,
} from '@/utils/encryption-core';

const KEY_ALIAS = 'oncosein_clinical_cases_key_v1';
const WEB_KEY_ALIAS = '@oncosein_web_clinical_cases_key_v1';

let cachedKey: Uint8Array | null = null;
let keyCreationPromise: Promise<Uint8Array> | null = null;

async function secureStoreAvailable(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  return SecureStore.isAvailableAsync();
}

async function readStoredKey(): Promise<Uint8Array | null> {
  if (cachedKey) return cachedKey;

  const encoded = await (await secureStoreAvailable()
    ? SecureStore.getItemAsync(KEY_ALIAS)
    : Platform.OS === 'web'
      ? AsyncStorage.getItem(WEB_KEY_ALIAS)
      : Promise.reject(new Error('Secure key storage is unavailable')));

  if (!encoded) return null;

  try {
    const key = base64ToBytes(encoded);
    if (key.length !== CLINICAL_KEY_LENGTH) return null;
    cachedKey = key;
    return key;
  } catch {
    return null;
  }
}

async function createAndStoreKey(): Promise<Uint8Array> {
  if (keyCreationPromise) return keyCreationPromise;

  keyCreationPromise = (async () => {
    const existing = await readStoredKey();
    if (existing) return existing;

    const key = await Crypto.getRandomBytesAsync(CLINICAL_KEY_LENGTH);
    const encoded = bytesToBase64(key);

    if (await secureStoreAvailable()) {
      await SecureStore.setItemAsync(KEY_ALIAS, encoded, {
        keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
      });
    } else if (Platform.OS === 'web') {
      // Web is a development/preview target. Native releases use OS secure storage.
      await AsyncStorage.setItem(WEB_KEY_ALIAS, encoded);
    } else {
      throw new Error('Secure key storage is unavailable');
    }

    cachedKey = key;
    return key;
  })().finally(() => {
    keyCreationPromise = null;
  });

  return keyCreationPromise;
}

export async function encryptClinicalData(plaintext: string): Promise<string> {
  const key = await createAndStoreKey();
  const nonce = await Crypto.getRandomBytesAsync(CLINICAL_NONCE_LENGTH);
  return encryptClinicalPayload(key, nonce, plaintext);
}

export async function decryptClinicalData(encoded: string): Promise<ClinicalDataDecryptResult> {
  let key: Uint8Array | null;
  try {
    key = await readStoredKey();
  } catch {
    return { status: 'key-missing' };
  }
  if (!key) return { status: 'key-missing' };
  return decryptClinicalPayload(key, encoded);
}

export async function resetClinicalEncryptionKey(): Promise<void> {
  cachedKey = null;
  keyCreationPromise = null;
  if (await secureStoreAvailable()) {
    await SecureStore.deleteItemAsync(KEY_ALIAS);
  }
  await AsyncStorage.removeItem(WEB_KEY_ALIAS);
}

export { decodeLegacyClinicalData };
export type { ClinicalDataDecryptResult };