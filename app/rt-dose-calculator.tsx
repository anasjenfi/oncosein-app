import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import {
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

const RED = '#EF4444';
const AMBER = '#F59E0B';
const TEAL = '#1A7B6E';

interface Protocol {
  name: string;
  dose: number;
  fractions: number;
  dosePerFraction: number;
  indication: string;
  oar: { organ: string; limit: string; warn: boolean }[];
  evidence: string;
}

const PROTOCOLS: Protocol[] = [
  {
    name: 'Conventionnel (50 Gy + boost)',
    dose: 50,
    fractions: 25,
    dosePerFraction: 2,
    indication: 'Standard après tumorectomie (tous stades)',
    oar: [
      { organ: 'Cœur (V25)', limit: '< 10%', warn: false },
      { organ: 'Poumon (V20)', limit: '< 20%', warn: false },
      { organ: 'Thyroïde (V5)', limit: '< 30%', warn: false },
    ],
    evidence: 'START A/B · Whelan et al. 2002',
  },
  {
    name: 'Hypofractionnée START B (40 Gy/15 fr)',
    dose: 40,
    fractions: 15,
    dosePerFraction: 2.67,
    indication: 'Conservation mammaire (stade I-II, ≥ 50 ans)',
    oar: [
      { organ: 'Cœur (V25)', limit: '< 10%', warn: false },
      { organ: 'Poumon (V20)', limit: '< 20%', warn: false },
    ],
    evidence: 'START B (Lancet 2008) · 10-yr non-inferiority',
  },
  {
    name: 'Hypofractionnée FAST-Forward (26 Gy/5 fr)',
    dose: 26,
    fractions: 5,
    dosePerFraction: 5.2,
    indication: 'Conservation mammaire (stade I-II, post-ménopausée)',
    oar: [
      { organ: 'Cœur (V25)', limit: '< 5%', warn: true },
      { organ: 'Poumon (V20)', limit: '< 15%', warn: false },
    ],
    evidence: 'FAST-Forward (Lancet 2020) · 5-yr non-inferiority',
  },
  {
    name: 'PMRT (50 Gy/25 fr) + boost ganglionnaire',
    dose: 50,
    fractions: 25,
    dosePerFraction: 2,
    indication: 'Post-mastectomie (N+ ≥ 4, T ≥ 5 cm, T3-4)',
    oar: [
      { organ: 'Cœur (V25)', limit: '< 5%', warn: true },
      { organ: 'Poumon (V20)', limit: '< 15%', warn: true },
      { organ: 'Thyroïde', limit: 'Dose minimale', warn: false },
    ],
    evidence: 'Overgaard et al. · PMRT meta-analysis',
  },
  {
    name: 'Boost tumorectomie (10-16 Gy/5-8 fr)',
    dose: 16,
    fractions: 8,
    dosePerFraction: 2,
    indication: 'Boost sur le lit tumoral après 50 Gy/25 fr',
    oar: [
      { organ: 'Peau (grade 3)', limit: '< 5%', warn: false },
      { organ: 'Cœur (proximité)', limit: 'DIBH si gauche', warn: true },
    ],
    evidence: 'EORTC 22881 · 4% réduction récidive locale',
  },
  {
    name: 'Post-néoadjuvant (50 Gy/25 fr)',
    dose: 50,
    fractions: 25,
    dosePerFraction: 2,
    indication: 'Tumorectomie après NAC (stade II-III)',
    oar: [
      { organ: 'Cœur (V25)', limit: '< 10%', warn: false },
      { organ: 'Poumon (V20)', limit: '< 20%', warn: false },
    ],
    evidence: 'NCCN/ESMO 2024 · même indications qu\'adjuvant',
  },
];

export default function RTDoseCalculatorScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<number | null>(null);
  const topPad = Platform.OS === 'web' ? 67 : insets.top;

  const p = selected !== null ? PROTOCOLS[selected] : null;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: topPad + 16, paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, { backgroundColor: '#EA580C' + '12', borderColor: '#EA580C' + '30' }]}>
          <Ionicons name="nuclear-outline" size={28} color="#EA580C" />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={[styles.headerTitle, { color: '#EA580C', fontFamily: 'Inter-Bold' }]}>
              RT — Protocoles & Doses OAR
            </Text>
            <Text style={[styles.headerSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('toolScreens.rtSubtitle')}
            </Text>
          </View>
        </View>

        {/* Protocol list */}
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
          {t('toolScreens.rtProtocolsHeader')}
        </Text>
        {PROTOCOLS.map((proto, i) => {
          const isSel = selected === i;
          return (
            <TouchableOpacity
              key={i}
              style={[styles.protoCard, {
                backgroundColor: isSel ? '#EA580C' + '12' : colors.card,
                borderColor: isSel ? '#EA580C' : colors.border,
              }]}
              onPress={() => { Haptics.selectionAsync(); setSelected(i); }}
              activeOpacity={0.7}
            >
              <View style={{ flex: 1 }}>
                <Text style={[styles.protoName, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                  {proto.name}
                </Text>
                <Text style={[styles.protoDose, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {proto.dose} Gy / {proto.fractions} fr · {proto.dosePerFraction} Gy/fr
                </Text>
                <Text style={[styles.protoInd, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {proto.indication}
                </Text>
              </View>
              <Ionicons
                name={isSel ? 'radio-button-on' : 'radio-button-off'}
                size={18}
                color={isSel ? '#EA580C' : colors.mutedForeground}
              />
            </TouchableOpacity>
          );
        })}

        {/* OAR details */}
        {p && (
          <View style={[styles.oarCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.oarTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
              <Ionicons name="shield-half-outline" size={14} color={TEAL} />  {t('toolScreens.rtOAR')}
            </Text>
            {p.oar.map((o, i) => (
              <View key={i} style={[styles.oarRow, { borderBottomColor: colors.border }]}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.oarOrgan, { color: colors.text, fontFamily: 'Inter-Medium' }]}>
                    {o.organ}
                  </Text>
                  <Text style={[styles.oarLimit, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                    {t('toolScreens.rtLimit')} : {o.limit}
                  </Text>
                </View>
                {o.warn && (
                  <View style={[styles.oarWarn, { backgroundColor: AMBER + '18' }]}>
                    <Text style={[styles.oarWarnText, { color: AMBER, fontFamily: 'Inter-SemiBold' }]}>
                      Alert
                    </Text>
                  </View>
                )}
              </View>
            ))}

            <View style={[styles.evidence, { backgroundColor: colors.muted }]}>
              <Text style={[styles.evidenceText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                <Ionicons name="book-outline" size={10} color={colors.mutedForeground} />  {p.evidence}
              </Text>
            </View>

            {/* Dose calculator */}
            <View style={[styles.doseBox, { backgroundColor: TEAL + '08' }]}>
              <Text style={[styles.doseTitle, { color: TEAL, fontFamily: 'Inter-SemiBold' }]}>
                {t('toolScreens.rtQuickCalc')}
              </Text>
              <Text style={[styles.doseText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                {t('toolScreens.rtTotalDose')} : {p.dose} Gy{'\n'}
                {t('toolScreens.rtFractions')} : {p.fractions}{'\n'}
                Dose par fraction : {p.dosePerFraction} Gy{'\n'}
                BED (α/β=3) : {((p.dosePerFraction * p.dosePerFraction) / 3 + p.dosePerFraction) * p.fractions} Gy
              </Text>
            </View>
          </View>
        )}

        <View style={[styles.disclaimer, { backgroundColor: colors.warning + '12', borderColor: colors.warning + '40' }]}>
          <Ionicons name="warning-outline" size={14} color={colors.warning} style={{ marginTop: 1, marginRight: 8 }} />
          <Text style={[styles.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('toolScreens.rtDisclaimer')}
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
  headerTitle: { fontSize: 16 },
  headerSub: { fontSize: 12, marginTop: 2 },
  sectionLabel: { fontSize: 11, letterSpacing: 1, marginBottom: 10 },
  protoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    marginBottom: 8,
  },
  protoName: { fontSize: 13, flex: 1 },
  protoDose: { fontSize: 11, marginTop: 2 },
  protoInd: { fontSize: 11, marginTop: 1 },
  oarCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
  },
  oarTitle: { fontSize: 14, marginBottom: 10 },
  oarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  oarOrgan: { fontSize: 12 },
  oarLimit: { fontSize: 11, marginTop: 1 },
  oarWarn: {
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  oarWarnText: { fontSize: 10 },
  evidence: {
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
  },
  evidenceText: { fontSize: 11, lineHeight: 16 },
  doseBox: {
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
  },
  doseTitle: { fontSize: 12, marginBottom: 6 },
  doseText: { fontSize: 12, lineHeight: 18 },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
  },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
});
