import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { usePatient, type SavedCase } from '@/context/PatientContext';
import { useLanguage } from '@/context/LanguageContext';
import { MOLECULAR_SUBTYPE_COLORS, computeClinicalResult } from '@/constants/clinical';
import { exportCaseAsPDF, shareCase } from '@/utils/exportPDF';

export default function HistoryScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t, language } = useLanguage();
  const { savedCases, deleteCase, storageError, resetInaccessibleCases } = usePatient();
  const [sharingId, setSharingId] = useState<string | null>(null);
  const topPad = Platform.OS === 'web' ? 67 : insets.top;

  const handleDelete = (c: SavedCase) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert(t('history.deleteTitle'), t('history.deleteMsg').replace('%s', c.patientRef), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('common.delete'),
        style: 'destructive',
        onPress: () => deleteCase(c.id),
      },
    ]);
  };

  const handleShare = async (c: SavedCase) => {
    if (sharingId) return;
    setSharingId(c.id);
    try {
      // Same recomputed result as the result screen, never the stored snapshot (SA-05).
      const result = computeClinicalResult(c.data, t);
      if (Platform.OS === 'web') {
        await exportCaseAsPDF(c, result, t);
      } else {
        await shareCase(c, result, t);
      }
    } finally {
      setSharingId(null);
    }
  };

  const handleResetStorage = () => {
    Alert.alert(t('history.storageResetTitle'), t('history.storageResetMessage'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('history.storageResetAction'),
        style: 'destructive',
        onPress: async () => {
          try {
            await resetInaccessibleCases();
            Alert.alert(t('history.storageResetDoneTitle'), t('history.storageResetDoneMessage'));
          } catch {
            Alert.alert(t('history.storageResetFailedTitle'), t('history.storageResetFailedMessage'));
          }
        },
      },
    ]);
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    const locale = language === 'en' ? 'en-GB' : 'fr-MA';
    return d.toLocaleDateString(locale, { day: '2-digit', month: 'long', year: 'numeric' });
  };

  const renderItem = ({ item }: { item: SavedCase }) => {
    const result = computeClinicalResult(item.data, t);
    const sub = result.molecularSubtype;
    const subColor = sub ? MOLECULAR_SUBTYPE_COLORS[sub] : colors.mutedForeground;
    const subLabel = sub ? t(`subtypes.${sub}`) : t('history.undefined');
    const stage = result.stage ?? '—';
    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
        onPress={() => router.push({ pathname: '/result', params: { caseId: item.id } })}
        activeOpacity={0.78}
      >
        <View style={[styles.colorStripe, { backgroundColor: subColor }]} />
        <View style={styles.cardBody}>
          <View style={styles.cardTop}>
            <View>
              <Text style={[styles.ref, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                {item.patientRef}
              </Text>
              <Text style={[styles.date, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {formatDate(item.date)}
              </Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity
                onPress={() => handleShare(item)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                disabled={sharingId === item.id}
                style={styles.actionBtn}
              >
                <Ionicons
                  name={sharingId === item.id ? 'hourglass-outline' : 'share-outline'}
                  size={16}
                  color={sharingId === item.id ? colors.primary : colors.mutedForeground}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleDelete(item)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons name="trash-outline" size={16} color={colors.mutedForeground} />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.cardTags}>
            <View style={[styles.badge, { backgroundColor: subColor + '18' }]}>
              <View style={[styles.badgeDot, { backgroundColor: subColor }]} />
              <Text style={[styles.badgeText, { color: subColor, fontFamily: 'Inter-Medium' }]}>
                {subLabel}
              </Text>
            </View>
            <View style={[styles.badge, { backgroundColor: colors.muted }]}>
              <Text style={[styles.badgeText, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
                {stage}
              </Text>
            </View>
            {result.multidisciplinaryRequired && (
              <View style={[styles.badge, { backgroundColor: colors.warning + '18' }]}>
                <Text style={[styles.badgeText, { color: colors.warning, fontFamily: 'Inter-Medium' }]}>
                  RCP
                </Text>
              </View>
            )}
          </View>
          {item.notes && (
            <View style={[styles.notePreview, { backgroundColor: colors.muted }]}>
              <Ionicons name="document-text-outline" size={12} color={colors.mutedForeground} style={{ marginRight: 6, marginTop: 1 }} />
              <Text style={[styles.notePreviewText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]} numberOfLines={1}>
                {item.notes.slice(0, 60)}{item.notes.length > 60 ? '…' : ''}
              </Text>
            </View>
          )}
          <View style={styles.cardFooter}>
            <Text style={[styles.footerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {result.treatmentPlan.length} {t('history.therapeuticSteps')}
            </Text>
            <Ionicons name="chevron-forward" size={14} color={colors.mutedForeground} />
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          {
            backgroundColor: colors.background,
            paddingTop: topPad + 16,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.title, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
          {t('history.title')}
        </Text>
        {savedCases.length > 0 && (
          <View style={[styles.countBadge, { backgroundColor: colors.primary }]}>
            <Text style={[styles.countText, { fontFamily: 'Inter-SemiBold' }]}>
              {savedCases.length}
            </Text>
          </View>
        )}
      </View>

      <FlatList
        data={savedCases}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: Platform.OS === 'web' ? 100 : 80 },
        ]}
        ListHeaderComponent={storageError ? (
          <View style={[styles.storageError, { backgroundColor: colors.warning + '12', borderColor: colors.warning + '45' }]}>
            <View style={styles.storageErrorHeader}>
              <Ionicons name="lock-closed-outline" size={18} color={colors.warning} />
              <Text style={[styles.storageErrorTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                {t('history.storageErrorTitle')}
              </Text>
            </View>
            <Text style={[styles.storageErrorText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('history.storageErrorText')}
            </Text>
            <TouchableOpacity
              style={[styles.storageResetButton, { borderColor: colors.warning + '70' }]}
              onPress={handleResetStorage}
            >
              <Ionicons name="trash-outline" size={14} color={colors.warning} />
              <Text style={[styles.storageResetText, { color: colors.warning, fontFamily: 'Inter-SemiBold' }]}>
                {t('history.storageResetAction')}
              </Text>
            </TouchableOpacity>
          </View>
        ) : null}
        scrollEnabled={!!savedCases.length}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={[styles.emptyIcon, { backgroundColor: colors.muted }]}>
              <Ionicons name="folder-outline" size={32} color={colors.mutedForeground} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
              {t('history.emptyTitle')}
            </Text>
            <Text style={[styles.emptyDesc, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('history.emptyDesc')}
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 12, borderBottomWidth: 1 },
  headerIcon: { marginRight: 10 },
  title: { fontSize: 28, letterSpacing: -0.5, flex: 1 },
  countBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20 },
  countText: { color: '#FFF', fontSize: 13 },
  list: { padding: 20 },
  card: { flexDirection: 'row', borderRadius: 16, borderWidth: 1, overflow: 'hidden', marginBottom: 12 },
  colorStripe: { width: 4 },
  cardBody: { flex: 1, padding: 14 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  actions: { flexDirection: 'row', alignItems: 'center' },
  actionBtn: { marginRight: 14 },
  ref: { fontSize: 15 },
  date: { fontSize: 12, marginTop: 2 },
  cardTags: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  badge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 9, paddingVertical: 4, borderRadius: 20, marginRight: 6, marginBottom: 4 },
  badgeDot: { width: 6, height: 6, borderRadius: 3, marginRight: 5 },
  badgeText: { fontSize: 11 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  footerText: { fontSize: 12 },
  notePreview: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 9, paddingVertical: 5, borderRadius: 8, marginBottom: 10 },
  notePreviewText: { fontSize: 11, lineHeight: 15, flex: 1 },
  empty: { alignItems: 'center', justifyContent: 'center', paddingTop: 80, paddingHorizontal: 40 },
  emptyIcon: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  emptyTitle: { fontSize: 17, textAlign: 'center', marginBottom: 8 },
  emptyDesc: { fontSize: 13, textAlign: 'center', lineHeight: 20 },
  storageError: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 14 },
  storageErrorHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 7 },
  storageErrorTitle: { fontSize: 14, marginLeft: 8, flex: 1 },
  storageErrorText: { fontSize: 12, lineHeight: 18 },
  storageResetButton: { minHeight: 40, borderRadius: 10, borderWidth: 1, marginTop: 11, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  storageResetText: { fontSize: 12, marginLeft: 6 },
});
