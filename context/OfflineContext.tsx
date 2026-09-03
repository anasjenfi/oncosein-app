import NetInfo from '@react-native-community/netinfo';
import type { NetInfoState } from '@react-native-community/netinfo';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

/**
 * OncoSein OfflineContext
 * Uses @react-native-community/netinfo for cross-platform (Android, iOS, web)
 * connectivity detection. The app is 100% static and functions without any
 * network; this context only drives the offline indicator banner and guards
 * the handful of external links (PREDICT Breast, etc.).
 */

interface OfflineState {
  isOffline: boolean;
  isUnknown: boolean;
  checkNow: () => Promise<void>;
}

const OfflineContext = createContext<OfflineState>({
  isOffline: false,
  isUnknown: false,
  checkNow: async () => {},
});

function applyNetInfoState(
  state: NetInfoState,
  setIsOffline: (v: boolean) => void,
  setIsUnknown: (v: boolean) => void,
) {
  const connected = state.isConnected === true && state.isInternetReachable !== false;
  setIsOffline(!connected);
  setIsUnknown(state.isConnected === null);
}

export function OfflineProvider({ children }: { children: React.ReactNode }) {
  const [isOffline, setIsOffline] = useState(false);
  const [isUnknown, setIsUnknown] = useState(true);

  const checkNow = useCallback(async () => {
    try {
      const state = await NetInfo.fetch();
      applyNetInfoState(state, setIsOffline, setIsUnknown);
    } catch {
      setIsOffline(false);
      setIsUnknown(true);
    }
  }, []);

  useEffect(() => {
    checkNow();
    const unsubscribe = NetInfo.addEventListener((state) => {
      applyNetInfoState(state, setIsOffline, setIsUnknown);
    });
    return unsubscribe;
  }, [checkNow]);

  return (
    <OfflineContext.Provider value={{ isOffline, isUnknown, checkNow }}>
      {children}
      <OfflineBanner />
    </OfflineContext.Provider>
  );
}

export function useOffline() {
  return useContext(OfflineContext);
}

function OfflineBanner() {
  const { isOffline } = useOffline();
  const colors = useColors();
  const { t } = useLanguage();

  if (!isOffline) return null;

  return (
    <View
      style={[
        bannerStyles.root,
        { backgroundColor: colors.card, borderBottomColor: colors.border },
      ]}
      pointerEvents="none"
    >
      <Text style={[bannerStyles.text, { color: colors.mutedForeground }]}>
        {t('offline.banner')}
      </Text>
    </View>
  );
}

const bannerStyles = StyleSheet.create({
  root: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingTop: 4,
    paddingBottom: 4,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    zIndex: 9999,
    opacity: 0.95,
  },
  text: {
    fontSize: 10,
    letterSpacing: 0.3,
  },
});
