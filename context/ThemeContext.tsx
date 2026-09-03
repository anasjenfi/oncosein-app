import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';

const THEME_KEY = '@oncosein_theme_v1';

type ThemePref = 'system' | 'light' | 'dark';

interface ThemeContextValue {
  themePref: ThemePref;
  isDark: boolean;
  toggleDark: () => void;
}

export const ThemeContext = createContext<ThemeContextValue>({
  themePref: 'system',
  isDark: false,
  toggleDark: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [themePref, setThemePref] = useState<ThemePref>('system');

  useEffect(() => {
    AsyncStorage.getItem(THEME_KEY).then((raw) => {
      if (raw === 'dark' || raw === 'light' || raw === 'system') {
        setThemePref(raw);
      }
    }).catch(() => {});
  }, []);

  const isDark =
    themePref === 'dark' ||
    (themePref === 'system' && systemScheme === 'dark');

  const toggleDark = useCallback(() => {
    const next: ThemePref = isDark ? 'light' : 'dark';
    setThemePref(next);
    AsyncStorage.setItem(THEME_KEY, next).catch(() => {});
  }, [isDark]);

  return (
    <ThemeContext.Provider value={{ themePref, isDark, toggleDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
