import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import {
  Clipboard,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';
import { usePatient } from '@/context/PatientContext';
import { computeClinicalResult } from '@/constants/clinical';

const TEAL = '#1A7B6E';

export default function ExportDataScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { savedCases: stored } = usePatient();
  const { t } = useLanguage();
  // Exports use the same recomputed result as the result screen, never the stored snapshot (SA-05).
  const savedCases = stored.map((c) => ({ ...c, result: computeClinicalResult(c.data, t) }));
  const [exported, setExported] = useState(false);
  const topPad = Platform.OS === 'web' ? 67 : insets.top;

  const exportCSV = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const headers = t('exportData.csvHeaders') + '\n';
    const unknown = t('exportData.unknownLabel');
    const rows = savedCases.map(c => {
      const r = c.result;
      return `${c.date.substring(0,10)},${c.data.patientAge},${r.stage || 'N/A'},${r.molecularSubtype || 'N/A'},${c.data.brcaStatus || 'N/A'},${r.treatmentPlan.map(tx => tx.title).join(';')}`;
    }).join('\n');
    const csv = headers + rows;
    Clipboard.setString(csv);
    setExported(true);
    setTimeout(() => setExported(false), 3000);
  };

  const exportJSON = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const anonymized = savedCases.map(c => ({
      date: c.date.substring(0,10),
      age: c.data.patientAge,
      stage: c.result.stage,
      subtype: c.result.molecularSubtype,
      brca: c.data.brcaStatus,
      meno: c.data.menoStatus,
      tStage: c.data.tStage,
      nStage: c.data.nStage,
      mStage: c.data.mStage,
      treatments: c.result.treatmentPlan.map(tx => tx.type),
    }));
    Clipboard.setString(JSON.stringify(anonymized, null, 2));
    setExported(true);
    setTimeout(() => setExported(false), 3000);
  };

  const unknown = t('exportData.unknownLabel');
  const stats = {
    total: savedCases.length,
    byStage: {} as Record<string, number>,
    bySubtype: {} as Record<string, number>,
    byBrca: {} as Record<string, number>,
  };
  savedCases.forEach(c => {
    const s = c.result.stage || unknown;
    stats.byStage[s] = (stats.byStage[s] || 0) + 1;
    const sub = c.result.molecularSubtype || unknown;
    stats.bySubtype[sub] = (stats.bySubtype[sub] || 0) + 1;
    const b = c.data.brcaStatus || unknown;
    stats.byBrca[b] = (stats.byBrca[b] || 0) + 1;
  });

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: topPad + 16, paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, { backgroundColor: TEAL + '12', borderColor: TEAL + '30' }]}>
          <Ionicons name="cloud-upload-outline" size={28} color={TEAL} />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={[styles.headerTitle, { color: TEAL, fontFamily: 'Inter-Bold' }]}>
              {t('exportData.screenTitle')}
            </Text>
            <Text style={[styles.headerSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('exportData.headerSub')}
            </Text>
          </View>
        </View>

        <View style={[styles.statsCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.statsTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
            <Ionicons name="stats-chart-outline" size={14} color={TEAL} style={{ marginRight: 6 }} />
            {t('exportData.statsTitle')}
          </Text>
          <Text style={[styles.statsSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {stats.total} {t('exportData.statsSubPrefix')}
          </Text>

          <View style={styles.statGrid}>
            <View style={[styles.statBox, { backgroundColor: colors.muted }]}>
              <Text style={[styles.statValue, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{stats.total}</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {t('exportData.totalLabel')}
              </Text>
            </View>
            {Object.entries(stats.byStage).map(([k, v]) => (
              <View key={k} style={[styles.statBox, { backgroundColor: colors.muted }]}>
                <Text style={[styles.statValue, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{v}</Text>
                <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {t('exportData.stagePrefix')} {k}
                </Text>
              </View>
            ))}
            {Object.entries(stats.bySubtype).map(([k, v]) => (
              <View key={k} style={[styles.statBox, { backgroundColor: colors.muted }]}>
                <Text style={[styles.statValue, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{v}</Text>
                <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{k}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.exportCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.exportTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
            {t('exportData.exportTitle')}
          </Text>
          <Text style={[styles.exportDesc, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('exportData.exportDesc')}
          </Text>

          <TouchableOpacity
            style={[styles.btn, { backgroundColor: TEAL }]}
            onPress={exportCSV}
            activeOpacity={0.85}
          >
            <Ionicons name="document-text-outline" size={16} color="#FFF" style={{ marginRight: 8 }} />
            <Text style={[styles.btnText, { color: '#FFF', fontFamily: 'Inter-SemiBold' }]}>
              {t('exportData.exportCSV')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, { backgroundColor: colors.info }]}
            onPress={exportJSON}
            activeOpacity={0.85}
          >
            <Ionicons name="code-outline" size={16} color="#FFF" style={{ marginRight: 8 }} />
            <Text style={[styles.btnText, { color: '#FFF', fontFamily: 'Inter-SemiBold' }]}>
              {t('exportData.exportJSON')}
            </Text>
          </TouchableOpacity>

          {exported && (
            <View style={[styles.success, { backgroundColor: colors.success + '15' }]}>
              <Ionicons name="checkmark-circle-outline" size={16} color={colors.success} style={{ marginRight: 6 }} />
              <Text style={[styles.successText, { color: colors.success, fontFamily: 'Inter-SemiBold' }]}>
                {t('exportData.copied')}
              </Text>
            </View>
          )}
        </View>

        <View style={[styles.secure, { backgroundColor: colors.warning + '12', borderColor: colors.warning + '40' }]}>
          <Ionicons name="shield-checkmark-outline" size={14} color={colors.warning} style={{ marginTop: 1, marginRight: 8 }} />
          <Text style={[styles.secureText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            <Text style={{ fontFamily: 'Inter-SemiBold' }}>{t('exportData.securityLabel')} </Text>
            {t('exportData.securityText')}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 16 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 16,
  },
  headerTitle: { fontSize: 18 },
  headerSub: { fontSize: 12, marginTop: 2 },
  statsCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
  },
  statsTitle: { fontSize: 14, marginBottom: 4 },
  statsSub: { fontSize: 12, marginBottom: 12 },
  statGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  statBox: {
    width: '30%',
    borderRadius: 10,
    padding: 10,
    marginRight: '3%',
    marginBottom: 8,
    alignItems: 'center',
  },
  statValue: { fontSize: 18 },
  statLabel: { fontSize: 10, marginTop: 2 },
  exportCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
  },
  exportTitle: { fontSize: 14, marginBottom: 6 },
  exportDesc: { fontSize: 12, lineHeight: 17, marginBottom: 12 },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  btnText: { fontSize: 14 },
  success: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    borderRadius: 10,
    marginTop: 4,
  },
  successText: { fontSize: 12 },
  secure: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
  },
  secureText: { flex: 1, fontSize: 11, lineHeight: 16 },
});
