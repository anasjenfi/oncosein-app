import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { AssessmentData, ClinicalResult, NeoadjuvantAdjuvantResult } from '@/constants/clinical';
import {
  decodeLegacyClinicalData,
  decryptClinicalData,
  encryptClinicalData,
  resetClinicalEncryptionKey,
} from '@/utils/encryption';

export interface SavedCase {
  id: string;
  date: string;
  patientRef: string;
  data: AssessmentData;
  result: ClinicalResult;
  neoadjuvantResult?: NeoadjuvantAdjuvantResult;
  notes?: string;
}

export interface AccessibilitySettings {
  fontScale: 'normal' | 'large' | 'extraLarge';
  highContrast: boolean;
}

export type ClinicalStorageError = 'key-missing' | 'corrupt' | 'unsupported' | 'migration-failed' | 'write-failed';

interface PatientContextValue {
  savedCases: SavedCase[];
  saveCase: (patientRef: string, data: AssessmentData, result: ClinicalResult) => Promise<void>;
  deleteCase: (id: string) => Promise<void>;
  updateCaseNeoadjuvantResult: (id: string, neoadjuvantResult: NeoadjuvantAdjuvantResult) => Promise<void>;
  updateCaseNotes: (id: string, notes: string) => Promise<void>;
  recentlyUsed: string[];
  trackRecent: (route: string) => Promise<void>;
  loading: boolean;
  accessibility: AccessibilitySettings;
  updateAccessibility: (settings: Partial<AccessibilitySettings>) => Promise<void>;
  hasSeenTutorial: boolean;
  markTutorialSeen: () => Promise<void>;
  favorites: string[];
  toggleFavorite: (toolId: string) => Promise<void>;
  isFavorite: (toolId: string) => boolean;
  storageError: ClinicalStorageError | null;
  resetInaccessibleCases: () => Promise<void>;
}

const PatientContext = createContext<PatientContextValue>({
  savedCases: [],
  saveCase: async () => {},
  deleteCase: async () => {},
  updateCaseNeoadjuvantResult: async () => {},
  updateCaseNotes: async () => {},
  recentlyUsed: [],
  trackRecent: async () => {},
  loading: true,
  accessibility: { fontScale: 'normal', highContrast: false },
  updateAccessibility: async () => {},
  hasSeenTutorial: true,
  markTutorialSeen: async () => {},
  favorites: [],
  toggleFavorite: async () => {},
  isFavorite: () => false,
  storageError: null,
  resetInaccessibleCases: async () => {},
});

const STORAGE_KEY = '@oncosein_cases_v3_aesgcm';
const LEGACY_STORAGE_KEY = '@oncosein_cases_v2_enc';
const A11Y_KEY = '@oncosein_a11y_v1';
const TUTORIAL_KEY = '@oncosein_tutorial_v1';
const FAVORITES_KEY = '@oncosein_favorites_v1';
const RECENT_KEY = '@oncosein_recent_v1';

export function PatientProvider({ children }: { children: React.ReactNode }) {
  const [savedCases, setSavedCases] = useState<SavedCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>({ fontScale: 'normal', highContrast: false });
  const [hasSeenTutorial, setHasSeenTutorial] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recentlyUsed, setRecentlyUsed] = useState<string[]>([]);
  const [storageError, setStorageError] = useState<ClinicalStorageError | null>(null);
  // True while stored cases exist but could not be read: they may be recoverable, so nothing may overwrite them.
  const casesLocked = useRef(false);

  useEffect(() => {
    Promise.all([
      AsyncStorage.getItem(STORAGE_KEY),
      AsyncStorage.getItem(LEGACY_STORAGE_KEY),
      AsyncStorage.getItem(A11Y_KEY),
      AsyncStorage.getItem(TUTORIAL_KEY),
      AsyncStorage.getItem(FAVORITES_KEY),
      AsyncStorage.getItem(RECENT_KEY),
    ]).then(async ([casesRaw, legacyCasesRaw, a11yRaw, tutorialRaw, favRaw, recentRaw]) => {
      if (casesRaw) {
        const decrypted = await decryptClinicalData(casesRaw);
        if (decrypted.status === 'ok') {
          try {
            const parsed = JSON.parse(decrypted.plaintext);
            if (!Array.isArray(parsed)) throw new Error('Saved cases must be an array');
            setSavedCases(parsed as SavedCase[]);
            if (legacyCasesRaw) {
              AsyncStorage.removeItem(LEGACY_STORAGE_KEY).catch(() => {});
            }
          } catch {
            casesLocked.current = true;
            setStorageError('corrupt');
          }
        } else {
          casesLocked.current = true;
          setStorageError(decrypted.status);
        }
      } else if (legacyCasesRaw) {
        const legacyPlaintext = decodeLegacyClinicalData(legacyCasesRaw);
        if (!legacyPlaintext) {
          casesLocked.current = true;
          setStorageError('corrupt');
        } else {
          try {
            const parsed = JSON.parse(legacyPlaintext);
            if (!Array.isArray(parsed)) throw new Error('Saved cases must be an array');
            const encrypted = await encryptClinicalData(JSON.stringify(parsed));
            await AsyncStorage.setItem(STORAGE_KEY, encrypted);
            setSavedCases(parsed as SavedCase[]);
            setStorageError(null);
            AsyncStorage.removeItem(LEGACY_STORAGE_KEY).catch(() => {});
          } catch {
            // Preserve the legacy record for recovery or a later retry.
            casesLocked.current = true;
            setStorageError('migration-failed');
          }
        }
      }
      if (a11yRaw) {
        try {
          setAccessibility(JSON.parse(a11yRaw) as AccessibilitySettings);
        } catch {}
      }
      setHasSeenTutorial(tutorialRaw === 'true');
      if (favRaw) {
        try {
          setFavorites(JSON.parse(favRaw) as string[]);
        } catch {}
      }
      if (recentRaw) {
        try {
          setRecentlyUsed(JSON.parse(recentRaw) as string[]);
        } catch {}
      }
      setLoading(false);
    }).catch(() => {
      setLoading(false);
    });
  }, []);

  const markTutorialSeen = useCallback(async () => {
    setHasSeenTutorial(true);
    await AsyncStorage.setItem(TUTORIAL_KEY, 'true');
  }, []);

  const persist = useCallback(async (cases: SavedCase[]) => {
    if (casesLocked.current) return; // only the explicit reset (History) may replace unreadable cases
    try {
      const encrypted = await encryptClinicalData(JSON.stringify(cases));
      await AsyncStorage.setItem(STORAGE_KEY, encrypted);
      setStorageError(null);
      AsyncStorage.removeItem(LEGACY_STORAGE_KEY).catch(() => {});
    } catch {
      setStorageError('write-failed');
    }
  }, []);

  const resetInaccessibleCases = useCallback(async () => {
    await Promise.all([
      AsyncStorage.removeItem(STORAGE_KEY),
      AsyncStorage.removeItem(LEGACY_STORAGE_KEY),
      resetClinicalEncryptionKey(),
    ]);
    casesLocked.current = false;
    setSavedCases([]);
    setStorageError(null);
  }, []);

  const updateAccessibility = useCallback(async (settings: Partial<AccessibilitySettings>) => {
    setAccessibility((prev) => {
      const updated = { ...prev, ...settings };
      AsyncStorage.setItem(A11Y_KEY, JSON.stringify(updated)).catch(() => {});
      return updated;
    });
  }, []);

  const saveCase = useCallback(async (patientRef: string, data: AssessmentData, result: ClinicalResult) => {
    const newCase: SavedCase = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 7),
      date: new Date().toISOString(),
      patientRef,
      data,
      result,
    };
    setSavedCases((prev) => {
      const updated = [newCase, ...prev];
      persist(updated);
      return updated;
    });
  }, [persist]);

  const deleteCase = useCallback(async (id: string) => {
    setSavedCases((prev) => {
      const updated = prev.filter((c) => c.id !== id);
      persist(updated);
      return updated;
    });
  }, [persist]);

  const updateCaseNeoadjuvantResult = useCallback(async (id: string, neoadjuvantResult: NeoadjuvantAdjuvantResult) => {
    setSavedCases((prev) => {
      const updated = prev.map((c) =>
        c.id === id ? { ...c, neoadjuvantResult } : c
      );
      persist(updated);
      return updated;
    });
  }, [persist]);

  const updateCaseNotes = useCallback(async (id: string, notes: string) => {
    setSavedCases((prev) => {
      const updated = prev.map((c) =>
        c.id === id ? { ...c, notes } : c
      );
      persist(updated);
      return updated;
    });
  }, [persist]);

  const trackRecent = useCallback(async (route: string) => {
    setRecentlyUsed((prev) => {
      const filtered = prev.filter((r) => r !== route);
      const updated = [route, ...filtered].slice(0, 8);
      AsyncStorage.setItem(RECENT_KEY, JSON.stringify(updated)).catch(() => {});
      return updated;
    });
  }, []);

  const toggleFavorite = useCallback(async (toolId: string) => {
    setFavorites((prev) => {
      const updated = prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [...prev, toolId];
      AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated)).catch(() => {});
      return updated;
    });
  }, []);

  const isFavorite = useCallback((toolId: string) => favorites.includes(toolId), [favorites]);

  return (
    <PatientContext.Provider value={{ savedCases, saveCase, deleteCase, updateCaseNeoadjuvantResult, updateCaseNotes, recentlyUsed, trackRecent, loading, accessibility, updateAccessibility, hasSeenTutorial, markTutorialSeen, favorites, toggleFavorite, isFavorite, storageError, resetInaccessibleCases }}>
      {children}
    </PatientContext.Provider>
  );
}

export function usePatient() {
  return useContext(PatientContext);
}
