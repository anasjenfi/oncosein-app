import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { usePatient } from '@/context/PatientContext';
import { useLanguage } from '@/context/LanguageContext';
import { useOffline } from '@/context/OfflineContext';
import { MOLECULAR_SUBTYPE_COLORS } from '@/constants/clinical';
import { ALL_SEARCHABLE_ITEMS } from '@/constants/search-index';
import EmergencyFAB from '@/components/EmergencyFAB';
import GlobalSearchModal from '@/components/GlobalSearchModal';
import QuickDoseWidget from '@/components/QuickDoseWidget';
import TutorialOverlay from '@/components/TutorialOverlay';

const PINK = '#D64E7B';
const KOFI_DONATION_URL = 'https://ko-fi.com/oncodev';

const RIBBON_IMG = require('@/assets/images/ribbon.png');

type PatientSex = 'female' | 'male';

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t, language } = useLanguage();
  const { isOffline } = useOffline();
  const { savedCases, loading, hasSeenTutorial, markTutorialSeen, recentlyUsed, trackRecent } = usePatient();

  const handleDonate = () => {
    if (isOffline) {
      Alert.alert(t('donation.offlineTitle'), t('donation.offlineMsg'), [{ text: t('common.close') }]);
      return;
    }
    Linking.openURL(KOFI_DONATION_URL).catch(() => {
      Alert.alert(t('donation.offlineTitle'), t('offline.linkMsg'), [{ text: t('common.close') }]);
    });
  };
  const [sex, setSex] = useState<PatientSex>('female');
  const [showTutorial, setShowTutorial] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  React.useEffect(() => {
    if (!loading && !hasSeenTutorial) {
      setShowTutorial(true);
    }
  }, [loading, hasSeenTutorial]);

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const recent = savedCases.slice(0, 3);

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    const locale = language === 'en' ? 'en-GB' : 'fr-MA';
    return d.toLocaleDateString(locale, { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const INFO_CARDS = [
    { title: t('home.infoStagingTitle'), icon: 'layers-outline', color: '#1A7B6E', desc: t('home.infoStaging'), route: '/staging-tnm' },
    { title: t('home.infoSubtypesTitle'), icon: 'pulse-outline', color: '#D64E7B', desc: t('home.infoSubtypes'), route: '/sous-types' },
    { title: t('home.infoAnapathTitle'), icon: 'document-text-outline', color: '#8B5CF6', desc: t('home.infoAnapath'), route: '/anatomopathologie' },
    { title: t('home.infoProtocolsTitle'), icon: 'clipboard-outline', color: '#F59E0B', desc: t('home.infoProtocols'), route: '/protocoles' },
  ];
  const TRIALS_COLOR = '#2563EB';

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: topPad + 16, paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerSection}>
          <View style={[styles.logoRing, { backgroundColor: PINK + '18', borderColor: PINK + '40', borderWidth: 1 }]}>
            <Image source={RIBBON_IMG} style={{ width: 30, height: 30 }} resizeMode="contain" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.appTitle, { color: PINK, fontFamily: 'Inter-Bold' }]}>
              {t('home.title')}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
              <View style={[styles.offlineBadge, { backgroundColor: colors.success + '18', borderColor: colors.success + '40' }]}>
                <Ionicons name="wifi-outline" size={9} color={colors.success} style={{ marginRight: 3 }} />
                <Text style={[styles.offlineText, { color: colors.success, fontFamily: 'Inter-SemiBold' }]}>
                  {t('home.offline')}
                </Text>
              </View>
            </View>
            <Text style={[styles.appSubtitle, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', marginTop: 3 }]}>
              {t('home.subtitle')}
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.searchBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => setSearchOpen(true)}
            activeOpacity={0.7}
          >
            <Ionicons name="search-outline" size={18} color={colors.mutedForeground} />
          </TouchableOpacity>
        </View>

        <View style={[styles.sexCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sexLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
            {t('home.patientSex')}
          </Text>
          <View style={styles.sexRow}>
            <TouchableOpacity
              style={[
                styles.sexBtn,
                { borderColor: sex === 'female' ? '#D64E7B' : colors.border },
                sex === 'female' && { backgroundColor: '#D64E7B15' },
              ]}
              onPress={() => { Haptics.selectionAsync(); setSex('female'); }}
              activeOpacity={0.75}
            >
              <Ionicons name="person-outline" size={18} color={sex === 'female' ? '#D64E7B' : colors.mutedForeground} />
              <Text style={[
                styles.sexBtnLabel,
                { color: sex === 'female' ? '#D64E7B' : colors.mutedForeground, fontFamily: sex === 'female' ? 'Inter-Bold' : 'Inter-Medium' },
              ]}>
                {t('home.female')}
              </Text>
              {sex === 'female' && (
                <View style={[styles.sexCheck, { backgroundColor: '#D64E7B' }]}>
                  <Ionicons name="checkmark" size={10} color="#FFF" />
                </View>
              )}
            </TouchableOpacity>

            <View style={{ width: 10 }} />

            <TouchableOpacity
              style={[
                styles.sexBtn,
                { borderColor: sex === 'male' ? '#2563EB' : colors.border },
                sex === 'male' && { backgroundColor: '#2563EB15' },
              ]}
              onPress={() => { Haptics.selectionAsync(); setSex('male'); }}
              activeOpacity={0.75}
            >
              <Ionicons name="person-outline" size={18} color={sex === 'male' ? '#2563EB' : colors.mutedForeground} />
              <Text style={[
                styles.sexBtnLabel,
                { color: sex === 'male' ? '#2563EB' : colors.mutedForeground, fontFamily: sex === 'male' ? 'Inter-Bold' : 'Inter-Medium' },
              ]}>
                {t('home.male')}
              </Text>
              {sex === 'male' && (
                <View style={[styles.sexCheck, { backgroundColor: '#2563EB' }]}>
                  <Ionicons name="checkmark" size={10} color="#FFF" />
                </View>
              )}
            </TouchableOpacity>
          </View>

          {sex === 'male' && (
            <View style={[styles.maleBanner, { backgroundColor: '#2563EB10', borderColor: '#2563EB30' }]}>
              <Ionicons name="information-circle-outline" size={11} color="#2563EB" style={{ marginRight: 6, marginTop: 1 }} />
              <Text style={[styles.maleBannerText, { color: '#2563EB', fontFamily: 'Inter-Regular' }]}>
                {t('home.maleBanner')}
              </Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={[styles.ctaButton, { backgroundColor: sex === 'male' ? '#2563EB' : colors.primary }]}
          onPress={() => {
            if (sex === 'male') {
              router.push('/male-breast-cancer' as any);
            } else {
              router.push('/assessment');
            }
          }}
          activeOpacity={0.85}
        >
          <View style={styles.ctaInner}>
            <View style={[styles.ctaIconWrap, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
              <Ionicons name={sex === 'male' ? 'book-outline' : 'add-circle-outline'} size={24} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.ctaTitle, { fontFamily: 'Inter-Bold' }]}>
                {sex === 'male' ? t('home.ctaMale') : t('home.ctaFemale')}
              </Text>
              <Text style={[styles.ctaSub, { fontFamily: 'Inter-Regular' }]}>
                {sex === 'male' ? t('home.ctaMaleSub') : t('home.ctaFemaleSub')}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.7)" />
          </View>
        </TouchableOpacity>

        <QuickDoseWidget />

        {recentlyUsed.length > 0 && (
          <View style={styles.recentlyUsedSection}>
            <Text style={[styles.sectionLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
              {t('home.recentlyUsed')}
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.recentlyUsedScroll}
            >
              {recentlyUsed.map((route) => {
                const item = ALL_SEARCHABLE_ITEMS.find((i) => i.route === route || i.route.startsWith(route + '?'));
                if (!item) return null;
                return (
                  <TouchableOpacity
                    key={route}
                    style={[styles.recentlyUsedChip, { backgroundColor: colors.card, borderColor: colors.border }]}
                    onPress={() => { trackRecent(item.route); router.push(item.route as any); }}
                    activeOpacity={0.78}
                  >
                    <View style={[styles.recentlyUsedDot, { backgroundColor: item.color }]} />
                    <Text style={[styles.recentlyUsedText, { color: colors.text, fontFamily: 'Inter-SemiBold' }]} numberOfLines={1}>
                      {item.title}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        )}

        <View style={styles.infoGrid}>
          {[INFO_CARDS.slice(0, 2), INFO_CARDS.slice(2, 4)].map((row, ri) => (
            <View key={ri} style={[styles.infoRow, ri < 1 ? { marginBottom: 10 } : {}]}>
              {row.map((card, ci) => (
                <TouchableOpacity
                  key={card.title}
                  style={[
                    styles.infoCard,
                    { backgroundColor: colors.card, borderColor: card.color + '40', borderWidth: 1 },
                    ci < row.length - 1 ? { marginRight: 10 } : {},
                  ]}
                  onPress={() => { trackRecent(card.route); router.push(card.route as any); }}
                  activeOpacity={0.78}
                >
                  <View style={[styles.infoIconWrap, { backgroundColor: card.color + '18' }]}>
                    <Ionicons name={card.icon as any} size={18} color={card.color} />
                  </View>
                  <Text style={[styles.infoCardTitle, { color: colors.text, fontFamily: 'Inter-SemiBold', marginTop: 8 }]}>
                    {card.title}
                  </Text>
                  <Text style={[styles.infoCardDesc, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', marginTop: 4 }]}>
                    {card.desc}
                  </Text>
                  <View style={styles.infoCardArrow}>
                    <Ionicons name="chevron-forward" size={12} color={card.color} />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.trialsCard, { backgroundColor: colors.card, borderColor: TRIALS_COLOR + '40' }]}
          onPress={() => { trackRecent('/trials'); router.push('/trials' as any); }}
          activeOpacity={0.78}
        >
          <View style={[styles.trialsIconWrap, { backgroundColor: TRIALS_COLOR + '18' }]}>
            <Ionicons name="flask-outline" size={20} color={TRIALS_COLOR} />
          </View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={[styles.trialsTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
              {t('home.infoTrialsTitle')}
            </Text>
            <Text style={[styles.trialsDesc, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('home.infoTrials')}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={14} color={TRIALS_COLOR} />
        </TouchableOpacity>

        {!loading && recent.length > 0 && (
          <View style={styles.recentSection}>
            <View style={[styles.recentHeader, { marginBottom: 10 }]}>
              <Text style={[styles.recentTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                {t('home.recentTitle')}
              </Text>
              <TouchableOpacity onPress={() => router.push('/history' as any)}>
                <Text style={[styles.recentSeeAll, { color: colors.primary, fontFamily: 'Inter-Medium' }]}>
                  {t('home.seeAll')}
                </Text>
              </TouchableOpacity>
            </View>
            {recent.map((c) => {
              const sub = c.result.molecularSubtype;
              const subColor = sub ? MOLECULAR_SUBTYPE_COLORS[sub] : colors.mutedForeground;
              const subLabel = sub ? t(`subtypes.${sub}`) : t('home.toComplete');
            return (
                <TouchableOpacity
                  key={c.id}
                  style={[styles.recentCard, { backgroundColor: colors.card, borderColor: colors.border, marginBottom: 10 }]}
                  onPress={() => router.push({ pathname: '/result', params: { caseId: c.id } })}
                  activeOpacity={0.75}
                >
                  <View style={styles.recentCardLeft}>
                    <View style={[styles.recentDot, { backgroundColor: subColor }]} />
                    <View>
                      <Text style={[styles.recentRef, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                        {c.patientRef}
                      </Text>
                      <Text style={[styles.recentDate, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                        {formatDate(c.date)}
                      </Text>
                    </View>
                  </View>
                  <View style={[styles.recentBadge, { backgroundColor: subColor + '18' }]}>
                    <Text style={[styles.recentBadgeText, { color: subColor, fontFamily: 'Inter-Medium' }]}>
                      {subLabel}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        <View style={[styles.disclaimerBox, { backgroundColor: colors.warning + '12', borderColor: colors.warning + '40', borderWidth: 1 }]}>
          <Ionicons name="warning-outline" size={14} color={colors.warning} style={{ marginTop: 1, marginRight: 8 }} />
          <Text style={[styles.disclaimer, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('common.disclaimer')}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.donationBanner, { backgroundColor: colors.primary + '10', borderColor: colors.primary + '35' }]}
          onPress={handleDonate}
          activeOpacity={0.82}
        >
          <Ionicons name="heart" size={14} color={colors.primary} style={{ marginRight: 8 }} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.donationBannerTitle, { color: colors.primary, fontFamily: 'Inter-SemiBold' }]}>
              {t('donation.title')}
            </Text>
            <Text style={[styles.donationBannerSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('donation.cta')}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={14} color={colors.primary} />
        </TouchableOpacity>
      </ScrollView>

      {showTutorial && (
        <TutorialOverlay
          onComplete={() => { markTutorialSeen(); setShowTutorial(false); }}
          onSkip={() => { markTutorialSeen(); setShowTutorial(false); }}
        />
      )}

      <GlobalSearchModal visible={searchOpen} onClose={() => setSearchOpen(false)} />

      <EmergencyFAB bottomOffset={Platform.OS === 'ios' ? insets.bottom : 0} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 20 },
  headerSection: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  doctorTag: { alignItems: 'flex-end', justifyContent: 'center', marginLeft: 8 },
  doctorName: { fontSize: 13 },
  logoRing: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  logoDot: { width: 20, height: 20, borderRadius: 10 },
  appTitle: { fontSize: 26, letterSpacing: -0.5 },
  appSubtitle: { fontSize: 12, marginTop: 1 },
  sectionLabel: { fontSize: 11, letterSpacing: 1, marginBottom: 12 },
  sexCard: { borderRadius: 16, borderWidth: 1, padding: 14, marginBottom: 14 },
  sexLabel: { fontSize: 10, letterSpacing: 0.8, marginBottom: 10 },
  sexRow: { flexDirection: 'row' },
  sexBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: 12, borderWidth: 1.5, paddingVertical: 12, paddingHorizontal: 8, position: 'relative' },
  sexBtnLabel: { fontSize: 15, marginLeft: 8 },
  sexCheck: { width: 16, height: 16, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginLeft: 6 },
  maleBanner: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 10, padding: 9, borderRadius: 10, borderWidth: 1 },
  maleBannerText: { flex: 1, fontSize: 11, lineHeight: 16 },
  ctaButton: { borderRadius: 16, padding: 16, marginBottom: 20 },
  ctaInner: { flexDirection: 'row', alignItems: 'center' },
  ctaIconWrap: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  ctaTitle: { fontSize: 17, color: '#FFFFFF' },
  ctaSub: { fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  infoGrid: { marginBottom: 24 },
  infoRow: { flexDirection: 'row' },
  infoCard: { flex: 1, borderRadius: 14, padding: 14, borderWidth: 1 },
  infoIconWrap: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  infoCardTitle: { fontSize: 13 },
  infoCardDesc: { fontSize: 11, lineHeight: 16 },
  infoCardArrow: { alignSelf: 'flex-end', marginTop: 6 },
  recentSection: { marginBottom: 20 },
  recentHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  recentTitle: { fontSize: 15 },
  recentSeeAll: { fontSize: 13 },
  recentCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderRadius: 14, borderWidth: 1 },
  recentCardLeft: { flexDirection: 'row', alignItems: 'center' },
  recentDot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  recentRef: { fontSize: 14 },
  recentDate: { fontSize: 12, marginTop: 1 },
  recentBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  recentBadgeText: { fontSize: 11 },
  offlineBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, borderWidth: 1 },
  offlineText: { fontSize: 9, letterSpacing: 0.3 },
  searchBtn: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 1, marginLeft: 8 },
  disclaimerBox: { flexDirection: 'row', padding: 12, borderRadius: 12, alignItems: 'flex-start' },
  disclaimer: { flex: 1, fontSize: 11, lineHeight: 16 },
  donationBanner: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, borderWidth: 1, marginTop: 10 },
  donationBannerTitle: { fontSize: 12 },
  donationBannerSub: { fontSize: 11, marginTop: 1 },
  trialsCard: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, marginTop: 10, marginBottom: 4 },
  trialsIconWrap: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  trialsTitle: { fontSize: 14 },
  trialsDesc: { fontSize: 11, marginTop: 2 },
  recentlyUsedSection: { marginBottom: 16 },
  recentlyUsedScroll: { paddingRight: 20, gap: 8 },
  recentlyUsedChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 1, marginRight: 8 },
  recentlyUsedDot: { width: 8, height: 8, borderRadius: 4, marginRight: 8 },
  recentlyUsedText: { fontSize: 12 },
});
