import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { type Lang, t as translate } from '@/constants/translations';

const LANG_KEY = '@oncosein_lang_v1';

// Language switcher is OFF for this release until the English translation is
// complete. Flip to `true` (one line) to re-enable the FR/EN selector in
// Settings and restore persisted language choices.
export const LANGUAGE_SWITCHER_ENABLED = false;

interface LanguageContextValue {
  language: Lang;
  setLanguage: (lang: Lang) => Promise<void>;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'fr',
  setLanguage: async () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLang] = useState<Lang>('fr');

  useEffect(() => {
    if (!LANGUAGE_SWITCHER_ENABLED) {
      // Switcher disabled: force French regardless of any previously persisted
      // choice so a user who once picked English is not stuck in a
      // half-translated app. The stored value is left untouched and will be
      // honored again once the flag is re-enabled.
      setLang('fr');
      return;
    }
    AsyncStorage.getItem(LANG_KEY).then((raw) => {
      if (raw === 'en' || raw === 'fr') setLang(raw);
    }).catch(() => {});
  }, []);

  const setLanguage = useCallback(async (lang: Lang) => {
    if (!LANGUAGE_SWITCHER_ENABLED) return;
    setLang(lang);
    try {
      await AsyncStorage.setItem(LANG_KEY, lang);
    } catch {}
  }, []);

  const tFn = useCallback((key: string) => translate(language, key), [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: tFn }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
