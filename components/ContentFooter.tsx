import Constants from 'expo-constants';
import { usePathname } from 'expo-router';
import React from 'react';
import { Linking, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CONTACT_EMAIL } from '@/constants/app-info';
import { useLanguage } from '@/context/LanguageContext';
import { useColors } from '@/hooks/useColors';

const APP_VERSION = Constants.expoConfig?.version ?? '';
// Tab screens have their own layout; the footer is shown on every content screen.
const HIDDEN = new Set(['/', '/tools', '/reference', '/history', '/contact']);

/** "Content reviewed …" + "Report an error" (pre-filled email with screen, version, language). */
export function ContentFooter() {
  const pathname = usePathname();
  const colors = useColors();
  const { t, language } = useLanguage();
  const insets = useSafeAreaInsets();
  if (!pathname || HIDDEN.has(pathname)) return null;

  const report = () => {
    const platform = Platform.OS === 'ios' ? 'iOS' : Platform.OS === 'android' ? 'Android' : 'Web';
    const subject = encodeURIComponent(t('common.reportSubject').replace('{0}', APP_VERSION).replace('{1}', pathname));
    const body = encodeURIComponent(
      t('common.reportBody').replace('{0}', pathname).replace('{1}', APP_VERSION).replace('{2}', language.toUpperCase()).replace('{3}', platform),
    );
    Linking.openURL(`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`).catch(() => {});
  };

  return (
    <View style={[s.bar, { borderTopColor: colors.border, backgroundColor: colors.background, paddingBottom: Platform.OS === 'web' ? 6 : Math.max(insets.bottom, 6) }]}>
      <Text style={[s.txt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{t('common.contentReviewed')}</Text>
      <Text style={[s.txt, { color: colors.mutedForeground }]}>  ·  </Text>
      <TouchableOpacity onPress={report} accessibilityRole="link" hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
        <Text style={[s.txt, { color: colors.primary, fontFamily: 'Inter-SemiBold' }]}>{t('common.reportError')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  bar: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', paddingTop: 6, paddingHorizontal: 12, borderTopWidth: StyleSheet.hairlineWidth },
  txt: { fontSize: 11 },
});
