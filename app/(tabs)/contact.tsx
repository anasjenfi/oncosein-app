import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Clipboard,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { useOffline } from '@/context/OfflineContext';
import type { Lang } from '@/constants/translations';

const KOFI_DONATION_URL = 'https://ko-fi.com/oncodev';

const BANK_DETAILS = [
  { key: 'holder', labelKey: 'donation.bankHolder', value: 'ANAS JENFI', icon: 'person-outline' },
  { key: 'rib', labelKey: 'donation.bankRib', value: '230 570 2608588211030400 37', icon: 'keypad-outline' },
  { key: 'iban', labelKey: 'donation.bankIban', value: 'MA64 2305 7026 0858 8211 0304 0037', icon: 'card-outline' },
  { key: 'swift', labelKey: 'donation.bankSwift', value: 'CIHMMAMC', icon: 'globe-outline' },
] as const;

const APP_VERSION = Constants.expoConfig?.version ?? '1.0.0';

const CHANGELOG: { version: string; date: string; dateEn: string; changes: string[]; changesEn: string[] }[] = [
  {
    version: '1.3.1',
    date: 'Août 2026',
    dateEn: 'August 2026',
    changes: [
      'Soutien du projet via Ko-fi et virement bancaire direct',
      'Copie instantanée du RIB, de l’IBAN et du code SWIFT',
      'Retrait des options de don CMI et Stripe',
      'Chiffrement AES-256-GCM des dossiers enregistrés avec clé protégée par l’appareil',
    ],
    changesEn: [
      'Support the project via Ko-fi and direct bank transfer',
      'Instant copying of the RIB, IBAN, and SWIFT code',
      'Removed the CMI and Stripe donation options',
      'AES-256-GCM encryption for saved cases with a device-protected key',
    ],
  },
  {
    version: '1.3.0',
    date: 'Juillet 2025',
    dateEn: 'July 2025',
    changes: [
      'Support bilingue FR/EN — bascule instantanée dans Paramètres',
      'Mode sombre — activation en un clic, mémorisé entre les sessions',
      'Décision Récurrence/Métastatique — algorithme multi-lignée complet',
      'Calculateurs avancés : Olaparib, Capécitabine, T-DM1, Pembrolizumab',
      'G8 Gériatrique, BRCA, Cancer du sein masculin, Cancer et grossesse',
    ],
    changesEn: [
      'Bilingual FR/EN support — instant switch in Settings',
      'Dark mode — one-tap toggle, remembered across sessions',
      'Recurrence/Metastatic Decision — complete multi-line algorithm',
      'Advanced calculators: Olaparib, Capecitabine, T-DM1, Pembrolizumab',
      'G8 Geriatric, BRCA, Male breast cancer, Pregnancy & cancer',
    ],
  },
  {
    version: '1.2.0',
    date: 'Mai 2025',
    dateEn: 'May 2025',
    changes: [
      'Intégration PREDICT Breast v3 (lien externe, Grootes 2024)',
      "Ajout de l'onglet Contact avec informations auteur",
      'Renommage de l\'application en "Cancer du Sein"',
    ],
    changesEn: [
      'PREDICT Breast v3 integration (external link, Grootes 2024)',
      'Added Contact tab with author information',
      'Renamed app to "Breast Cancer"',
    ],
  },
  {
    version: '1.1.0',
    date: 'Avril 2025',
    dateEn: 'April 2025',
    changes: [
      'Calculateur TNM — Stade AJCC 2018',
      'Écran cancer du sein masculin',
      'Surveillance post-traitement et effets indésirables',
      'Reconstruction mammaire — guide complet',
      'Estimation pronostique (SG / SSP 5 et 10 ans)',
    ],
    changesEn: [
      'TNM Calculator — AJCC 2018 Stage',
      'Male breast cancer screen',
      'Post-treatment surveillance and adverse effects',
      'Breast reconstruction — complete guide',
      'Prognostic estimation (OS / PFS 5 and 10 years)',
    ],
  },
  {
    version: '1.0.0',
    date: 'Mars 2025',
    dateEn: 'March 2025',
    changes: [
      "Lancement initial de l'application",
      "Guide d'évaluation clinique (TNM, sous-types, anapath.)",
      'Protocoles thérapeutiques AC-T, TC, TCH, Tamoxifène, AI',
      'Historique des évaluations patients',
      'Référentiel marocain intégré',
    ],
    changesEn: [
      'Initial app launch',
      'Clinical assessment guide (TNM, subtypes, pathology)',
      'Therapeutic protocols AC-T, TC, TCH, Tamoxifen, AI',
      'Patient assessment history',
      'Moroccan reference integrated',
    ],
  },
];

export default function ContactScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const [changelogOpen, setChangelogOpen] = useState(true);
  const { t, language, setLanguage } = useLanguage();
  const { isDark, toggleDark } = useTheme();
  const { isOffline } = useOffline();

  const openDonationUrl = (url: string) => {
    if (isOffline) {
      Alert.alert(t('donation.offlineTitle'), t('donation.offlineMsg'), [{ text: t('common.close') }]);
      return;
    }
    if (!url) {
      Alert.alert(t('donation.title'), t('donation.notConfigured'), [{ text: t('common.close') }]);
      return;
    }
    Linking.openURL(url).catch(() => {
      Alert.alert(t('donation.offlineTitle'), t('offline.linkMsg'), [{ text: t('common.close') }]);
    });
  };

  const handleDonateKofi = () => openDonationUrl(KOFI_DONATION_URL);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopyBankDetail = (field: string, value: string) => {
    Clipboard.setString(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const handleEmail = () => {
    Linking.openURL('mailto:anas.jenfi@gmail.com').catch(() => {
      Alert.alert(t('common.close'), t('contact.errorEmail'));
    });
  };

  const handleBugReport = () => {
    const platform = Platform.OS === 'ios' ? 'iOS' : Platform.OS === 'android' ? 'Android' : 'Web';
    const subject = encodeURIComponent(`${t('contact.bugSubjectPrefix')}${APP_VERSION}${t('contact.bugSubjectSuffix')}`);
    const body = encodeURIComponent(
      `${t('contact.bugBodyPrefix')}${platform}\n${t('contact.bugBodyVersion')}${APP_VERSION}\n\n` +
      `${t('contact.bugBodyDescribe')}\n\n` +
      `${t('contact.bugBodyScreen')}\n\n` +
      `${t('contact.bugBodySteps')}\n\n` +
      `${t('contact.bugBodyObserved')}\n\n` +
      `${t('contact.bugBodyExpected')}\n`
    );
    Linking.openURL(`mailto:anas.jenfi@gmail.com?subject=${subject}&body=${body}`).catch(() => {
      Alert.alert(t('common.close'), t('contact.errorEmail'));
    });
  };

  const handleSuggestion = () => {
    const platform = Platform.OS === 'ios' ? 'iOS' : Platform.OS === 'android' ? 'Android' : 'Web';
    const subject = encodeURIComponent(`${t('contact.bugSubjectPrefix')}${APP_VERSION}${t('contact.suggestionSubjectSuffix')}`);
    const body = encodeURIComponent(
      `${t('contact.bugBodyPrefix')}${platform}\n${t('contact.bugBodyVersion')}${APP_VERSION}\n\n` +
      `${t('contact.suggestionBodyLabel')}\n\n`
    );
    Linking.openURL(`mailto:anas.jenfi@gmail.com?subject=${subject}&body=${body}`).catch(() => {
      Alert.alert(t('common.close'), t('contact.errorEmail'));
    });
  };

  const LANGS: { code: Lang; label: string }[] = [
    { code: 'fr', label: t('contact.langFr') },
    { code: 'en', label: t('contact.langEn') },
  ];

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: topPad + 16, paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerSection}>
          <View style={[styles.iconCircle, { backgroundColor: colors.primary + '18', borderColor: colors.primary + '40', borderWidth: 1 }]}>
            <Ionicons name="mail-outline" size={24} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.pageTitle, { color: colors.primary, fontFamily: 'Inter-Bold' }]}>
              {t('contact.title')}
            </Text>
            <Text style={[styles.pageSubtitle, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('contact.subtitle')}
            </Text>
          </View>
          <View style={[styles.versionBadge, { backgroundColor: colors.primary + '18', borderColor: colors.primary + '30', borderWidth: 1 }]}>
            <Text style={[styles.versionText, { color: colors.primary, fontFamily: 'Inter-SemiBold' }]}>
              v{APP_VERSION}
            </Text>
          </View>
        </View>

        {/* Donation card */}
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium', marginTop: 0 }]}>
          {t('donation.sectionLabel')}
        </Text>
        <View style={[styles.donationCard, { backgroundColor: colors.primary + '12', borderColor: colors.primary + '40' }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={[styles.donationIconWrap, { backgroundColor: colors.primary + '20' }]}>
              <Ionicons name="heart" size={22} color={colors.primary} />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={[styles.donationTitle, { color: colors.primary, fontFamily: 'Inter-Bold' }]}>
                {t('donation.title')}
              </Text>
              <Text style={[styles.donationSubtitle, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {t('donation.subtitle')}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.donationCta, { backgroundColor: colors.accent, alignSelf: 'stretch', justifyContent: 'center' }]}
            onPress={handleDonateKofi}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel={t('donation.ctaKofi')}
            testID="donate-kofi"
          >
            <Ionicons name="cafe-outline" size={15} color={colors.accentForeground} style={{ marginRight: 6 }} />
            <Text style={[styles.donationCtaText, { color: colors.accentForeground, fontFamily: 'Inter-SemiBold' }]}>
              {t('donation.ctaKofi')}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Bank transfer card */}
        <View style={[styles.bankCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.bankHeader}>
            <View style={[styles.bankIconWrap, { backgroundColor: colors.info + '18' }]}>
              <Ionicons name="business-outline" size={21} color={colors.info} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.bankTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
                {t('donation.bankTitle')}
              </Text>
              <Text style={[styles.bankSubtitle, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {t('donation.bankSubtitle')}
              </Text>
            </View>
          </View>

          <View style={{ gap: 8 }}>
            {BANK_DETAILS.map((detail) => {
              const isCopied = copiedField === detail.key;
              return (
                <TouchableOpacity
                  key={detail.key}
                  style={[styles.bankRow, { backgroundColor: colors.surface, borderColor: colors.border }]}
                  onPress={() => handleCopyBankDetail(detail.key, detail.value)}
                  activeOpacity={0.72}
                  accessibilityRole="button"
                  accessibilityLabel={`${t(detail.labelKey)}: ${detail.value}`}
                  accessibilityHint={t('donation.tapToCopy')}
                  testID={`copy-bank-${detail.key}`}
                >
                  <Ionicons name={detail.icon} size={17} color={colors.mutedForeground} style={styles.bankRowIcon} />
                  <Text style={[styles.bankRowLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
                    {t(detail.labelKey)}
                  </Text>
                  <Text
                    selectable
                    style={[styles.bankRowValue, { color: colors.text, fontFamily: 'Inter-Medium' }]}
                  >
                    {detail.value}
                  </Text>
                  <View style={styles.bankCopyIcon}>
                    <Ionicons
                      name={isCopied ? 'checkmark-circle' : 'copy-outline'}
                      size={21}
                      color={isCopied ? colors.success : colors.mutedForeground}
                    />
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
          <Text style={[styles.bankCopyHint, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {copiedField ? t('donation.copied') : t('donation.tapToCopy')}
          </Text>
        </View>

        {/* Appearance toggle */}
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium', marginTop: 4 }]}>
          {t('contact.appearance')}
        </Text>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, marginBottom: 16 }]}>
          <View style={[styles.cardRow, { justifyContent: 'space-between' }]}>
            <View style={[styles.cardIconWrap, { backgroundColor: isDark ? '#818CF820' : '#F59E0B20' }]}>
              <Ionicons
                name={isDark ? 'moon' : 'sunny-outline'}
                size={18}
                color={isDark ? '#818CF8' : '#F59E0B'}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.cardValue, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                {t('contact.darkMode')}
              </Text>
              <Text style={[styles.cardSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {t('contact.darkModeSub')}
              </Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleDark}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFFFFF"
              ios_backgroundColor={colors.border}
            />
          </View>
        </View>

        {/* Language toggle */}
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
          {t('contact.language')}
        </Text>
        <View style={[styles.langRow, { marginBottom: 16 }]}>
          {LANGS.map((l) => (
            <TouchableOpacity
              key={l.code}
              style={[
                styles.langBtn,
                {
                  borderColor: language === l.code ? colors.primary : colors.border,
                  backgroundColor: language === l.code ? colors.primary + '15' : colors.card,
                  flex: 1,
                },
                l.code === 'fr' && { marginRight: 10 },
              ]}
              onPress={() => setLanguage(l.code)}
              activeOpacity={0.78}
            >
              <Text style={[
                styles.langBtnText,
                {
                  color: language === l.code ? colors.primary : colors.mutedForeground,
                  fontFamily: language === l.code ? 'Inter-Bold' : 'Inter-Medium',
                },
              ]}>
                {l.label}
              </Text>
              {language === l.code && (
                <View style={[styles.langCheck, { backgroundColor: colors.primary }]}>
                  <Ionicons name="checkmark" size={10} color="#FFF" />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.cardRow}>
            <View style={[styles.cardIconWrap, { backgroundColor: colors.primary + '18' }]}>
              <Ionicons name="person-outline" size={18} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.cardLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
                {t('contact.author')}
              </Text>
              <Text style={[styles.cardValue, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                Dr Anas Jenfi
              </Text>
              <Text style={[styles.cardSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {t('contact.authorSub')}
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.card, styles.emailCard, { backgroundColor: colors.card, borderColor: colors.primary + '50' }]}
          onPress={handleEmail}
          activeOpacity={0.78}
        >
          <View style={styles.cardRow}>
            <View style={[styles.cardIconWrap, { backgroundColor: colors.primary + '18' }]}>
              <Ionicons name="mail-outline" size={18} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.cardLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
                {t('contact.emailLabel')}
              </Text>
              <Text style={[styles.cardValue, { color: colors.primary, fontFamily: 'Inter-SemiBold' }]}>
                anas.jenfi@gmail.com
              </Text>
              <Text style={[styles.cardSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {t('contact.emailSub')}
              </Text>
            </View>
            <Ionicons name="open-outline" size={15} color={colors.primary} style={{ marginLeft: 8 }} />
          </View>
        </TouchableOpacity>

        <Text style={[styles.sectionLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
          {t('contact.quickActions')}
        </Text>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: '#EF444415', borderColor: '#EF444430', borderWidth: 1 }]}
            onPress={handleBugReport}
            activeOpacity={0.78}
          >
            <View style={[styles.actionIcon, { backgroundColor: '#EF444420' }]}>
              <Ionicons name="alert-circle-outline" size={20} color="#EF4444" />
            </View>
            <Text style={[styles.actionTitle, { color: '#EF4444', fontFamily: 'Inter-Bold' }]}>
              {t('contact.bugReport')}
            </Text>
            <Text style={[styles.actionSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('contact.bugSub')}
            </Text>
          </TouchableOpacity>

          <View style={{ width: 10 }} />

          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: colors.primary + '12', borderColor: colors.primary + '30', borderWidth: 1 }]}
            onPress={handleSuggestion}
            activeOpacity={0.78}
          >
            <View style={[styles.actionIcon, { backgroundColor: colors.primary + '20' }]}>
              <Ionicons name="chatbox-outline" size={20} color={colors.primary} />
            </View>
            <Text style={[styles.actionTitle, { color: colors.primary, fontFamily: 'Inter-Bold' }]}>
              {t('contact.suggestion')}
            </Text>
            <Text style={[styles.actionSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('contact.suggestionSub')}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.aboutCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.aboutLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium', letterSpacing: 0.8 }]}>
            {t('contact.about')}
          </Text>
          <Text style={[styles.aboutText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
            {t('contact.aboutText')}
          </Text>
        </View>

        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          {t('contact.privacySection')}
        </Text>
        <View style={[styles.privacyCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.privacyHeader}>
            <View style={[styles.privacyIcon, { backgroundColor: colors.success + '18' }]}>
              <Ionicons name="shield-checkmark-outline" size={21} color={colors.success} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.privacyTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
                {t('contact.privacyTitle')}
              </Text>
              <Text style={[styles.privacySummary, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {t('contact.privacySummary')}
              </Text>
            </View>
          </View>

          {[
            { icon: 'phone-portrait-outline', text: t('contact.privacyStored') },
            { icon: 'cloud-offline-outline', text: t('contact.privacyNoCloud') },
            { icon: 'share-outline', text: t('contact.privacySharing') },
          ].map((item) => (
            <View key={item.icon} style={styles.privacyPoint}>
              <Ionicons name={item.icon as any} size={16} color={colors.primary} style={styles.privacyPointIcon} />
              <Text style={[styles.privacyPointText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                {item.text}
              </Text>
            </View>
          ))}

          <View style={[styles.privacyCaution, { backgroundColor: colors.warning + '12', borderColor: colors.warning + '35' }]}>
            <Ionicons name="alert-circle-outline" size={16} color={colors.warning} style={styles.privacyPointIcon} />
            <Text style={[styles.privacyCautionText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('contact.privacyCaution')}
            </Text>
          </View>

          <View style={styles.privacyActions}>
            <TouchableOpacity
              style={[styles.privacyAction, { backgroundColor: colors.primary + '12', borderColor: colors.primary + '35' }]}
              onPress={() => router.push('/history')}
              activeOpacity={0.78}
              accessibilityRole="button"
            >
              <Ionicons name="trash-outline" size={16} color={colors.primary} />
              <Text style={[styles.privacyActionText, { color: colors.primary, fontFamily: 'Inter-SemiBold' }]}>
                {t('contact.manageCases')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.privacyAction, { backgroundColor: colors.info + '12', borderColor: colors.info + '35' }]}
              onPress={() => router.push('/export-data')}
              activeOpacity={0.78}
              accessibilityRole="button"
            >
              <Ionicons name="download-outline" size={16} color={colors.info} />
              <Text style={[styles.privacyActionText, { color: colors.info, fontFamily: 'Inter-SemiBold' }]}>
                {t('contact.exportData')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.changelogHeader, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => setChangelogOpen(o => !o)}
          activeOpacity={0.78}
        >
          <View style={[styles.cardIconWrap, { backgroundColor: '#8B5CF618' }]}>
            <Ionicons name="time-outline" size={18} color="#8B5CF6" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.changelogTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
              {t('contact.changelog')}
            </Text>
            <Text style={[styles.cardSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('contact.changelogSub')}
            </Text>
          </View>
          <Ionicons
            name={changelogOpen ? 'chevron-up' : 'chevron-down'}
            size={18}
            color={colors.mutedForeground}
          />
        </TouchableOpacity>

        {changelogOpen && (
          <View style={[styles.changelogBody, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {CHANGELOG.map((entry, ei) => {
              const changes = language === 'en' ? entry.changesEn : entry.changes;
              const date = language === 'en' ? entry.dateEn : entry.date;
              return (
                <View key={entry.version} style={ei < CHANGELOG.length - 1 ? { marginBottom: 18 } : {}}>
                  <View style={styles.changelogVersionRow}>
                    <View style={[styles.versionPill, { backgroundColor: '#8B5CF618', borderColor: '#8B5CF630', borderWidth: 1 }]}>
                      <Text style={[styles.versionPillText, { color: '#8B5CF6', fontFamily: 'Inter-Bold' }]}>
                        v{entry.version}
                      </Text>
                    </View>
                    <Text style={[styles.changelogDate, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                      {date}
                    </Text>
                    {ei === 0 && (
                      <View style={[styles.latestPill, { backgroundColor: colors.primary + '18' }]}>
                        <Text style={[styles.latestText, { color: colors.primary, fontFamily: 'Inter-SemiBold' }]}>
                          {t('contact.current')}
                        </Text>
                      </View>
                    )}
                  </View>
                  {changes.map((change, ci) => (
                    <View key={ci} style={styles.changeRow}>
                      <View style={[styles.changeDot, { backgroundColor: '#8B5CF6' }]} />
                      <Text style={[styles.changeText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                        {change}
                      </Text>
                    </View>
                  ))}
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 20 },
  headerSection: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  iconCircle: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  pageTitle: { fontSize: 26, letterSpacing: -0.5 },
  pageSubtitle: { fontSize: 12, marginTop: 1 },
  versionBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  versionText: { fontSize: 12 },
  card: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 12 },
  emailCard: { borderWidth: 1.5 },
  cardRow: { flexDirection: 'row', alignItems: 'center' },
  cardIconWrap: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  cardLabel: { fontSize: 10, letterSpacing: 0.8, marginBottom: 2 },
  cardValue: { fontSize: 15 },
  cardSub: { fontSize: 12, marginTop: 2 },
  infoBox: { flexDirection: 'row', padding: 12, borderRadius: 12, alignItems: 'flex-start', marginBottom: 12 },
  infoText: { flex: 1, fontSize: 12, lineHeight: 18 },
  aboutCard: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 12 },
  aboutLabel: { fontSize: 10, marginBottom: 10 },
  aboutText: { fontSize: 13, lineHeight: 20 },
  privacyCard: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 12 },
  privacyHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 14 },
  privacyIcon: { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  privacyTitle: { fontSize: 15, marginBottom: 3 },
  privacySummary: { fontSize: 12, lineHeight: 18 },
  privacyPoint: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 9 },
  privacyPointIcon: { width: 22, marginRight: 7, marginTop: 1 },
  privacyPointText: { flex: 1, fontSize: 12, lineHeight: 18 },
  privacyCaution: { flexDirection: 'row', alignItems: 'flex-start', borderRadius: 12, borderWidth: 1, padding: 11, marginTop: 3 },
  privacyCautionText: { flex: 1, fontSize: 11, lineHeight: 17 },
  privacyActions: { flexDirection: 'row', gap: 8, marginTop: 12 },
  privacyAction: { flex: 1, minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: 12, borderWidth: 1, paddingHorizontal: 8 },
  privacyActionText: { fontSize: 11, marginLeft: 6, textAlign: 'center' },
  divider: { height: 1, marginVertical: 12 },
  changelogHeader: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 2 },
  changelogTitle: { fontSize: 15 },
  changelogBody: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 20 },
  changelogVersionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  versionPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginRight: 8 },
  versionPillText: { fontSize: 12 },
  changelogDate: { fontSize: 12, flex: 1 },
  latestPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  latestText: { fontSize: 11 },
  changeRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
  changeDot: { width: 6, height: 6, borderRadius: 3, marginTop: 6, marginRight: 8 },
  changeText: { flex: 1, fontSize: 13, lineHeight: 20 },
  sectionLabel: { fontSize: 11, letterSpacing: 1, marginBottom: 10, marginTop: 4 },
  actionRow: { flexDirection: 'row', marginBottom: 12 },
  actionBtn: { flex: 1, borderRadius: 16, padding: 14, alignItems: 'flex-start' },
  actionIcon: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  actionTitle: { fontSize: 13, marginBottom: 4 },
  actionSub: { fontSize: 11, lineHeight: 16 },
  langRow: { flexDirection: 'row' },
  langBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1.5 },
  langBtnText: { fontSize: 14 },
  langCheck: { width: 16, height: 16, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  donationCard: { borderRadius: 16, borderWidth: 1.5, padding: 16, marginBottom: 16, gap: 12 },
  donationIconWrap: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  donationTitle: { fontSize: 15, marginBottom: 4 },
  donationSubtitle: { fontSize: 12, lineHeight: 18 },
  donationCta: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 10, marginTop: 4 },
  donationCtaText: { fontSize: 12, color: '#FFF' },
  bankCard: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 16, gap: 12 },
  bankHeader: { flexDirection: 'row', alignItems: 'center' },
  bankIconWrap: { width: 44, height: 44, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  bankTitle: { fontSize: 15, marginBottom: 3 },
  bankSubtitle: { fontSize: 12, lineHeight: 18 },
  bankRow: { minHeight: 48, flexDirection: 'row', alignItems: 'center', borderRadius: 12, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 8 },
  bankRowIcon: { width: 22, marginRight: 7 },
  bankRowLabel: { fontSize: 11, letterSpacing: 0.5, marginRight: 8 },
  bankRowValue: { flex: 1, flexShrink: 1, fontSize: 13, lineHeight: 18, letterSpacing: 0.3 },
  bankCopyIcon: { width: 26, alignItems: 'flex-end', marginLeft: 8 },
  bankCopyHint: { fontSize: 11, textAlign: 'center', marginTop: -2 },
});
