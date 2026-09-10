import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

const buildSubtypes = (t: (k: string) => string) => [
  {
    id: 'lumA',
    label: t('sousTypes.lumA.label'),
    color: '#16A34A',
    criteria: [t('sousTypes.lumA.c1'), t('sousTypes.lumA.c2'), t('sousTypes.lumA.c3'), t('sousTypes.lumA.c4'), t('sousTypes.lumA.c5')],
    treatment: [t('sousTypes.lumA.x1'), t('sousTypes.lumA.x2'), t('sousTypes.lumA.x3'), t('sousTypes.lumA.x4'), t('sousTypes.lumA.x5'), t('sousTypes.lumA.x6')],
  },
  {
    id: 'lumBm',
    label: t('sousTypes.lumBm.label'),
    color: '#F59E0B',
    criteria: [t('sousTypes.lumBm.c1'), t('sousTypes.lumBm.c2'), t('sousTypes.lumBm.c3'), t('sousTypes.lumBm.c4'), t('sousTypes.lumBm.c5')],
    treatment: [t('sousTypes.lumBm.x1'), t('sousTypes.lumBm.x2'), t('sousTypes.lumBm.x3'), t('sousTypes.lumBm.x4'), t('sousTypes.lumBm.x5')],
  },
  {
    id: 'lumBp',
    label: t('sousTypes.lumBp.label'),
    color: '#8B5CF6',
    criteria: [t('sousTypes.lumBp.c1'), t('sousTypes.lumBp.c2'), t('sousTypes.lumBp.c3')],
    treatment: [t('sousTypes.lumBp.x1'), t('sousTypes.lumBp.x2'), t('sousTypes.lumBp.x3'), t('sousTypes.lumBp.x4'), t('sousTypes.lumBp.x5')],
  },
  {
    id: 'her2',
    label: t('sousTypes.her2.label'),
    color: '#7C3AED',
    criteria: [t('sousTypes.her2.c1'), t('sousTypes.her2.c2'), t('sousTypes.her2.c3')],
    treatment: [t('sousTypes.her2.x1'), t('sousTypes.her2.x2'), t('sousTypes.her2.x3'), t('sousTypes.her2.x4'), t('sousTypes.her2.x5'), t('sousTypes.her2.x6')],
  },
  {
    id: 'tnbc',
    label: t('sousTypes.tnbc.label'),
    color: '#EF4444',
    criteria: [t('sousTypes.tnbc.c1'), t('sousTypes.tnbc.c2'), t('sousTypes.tnbc.c3'), t('sousTypes.tnbc.c4'), t('sousTypes.tnbc.c5')],
    treatment: [t('sousTypes.tnbc.x1'), t('sousTypes.tnbc.x2'), t('sousTypes.tnbc.x3'), t('sousTypes.tnbc.x4'), t('sousTypes.tnbc.x5'), t('sousTypes.tnbc.x6')],
  },
];

const buildGenomic = (t: (k: string) => string) => [
  { test: t('sousTypes.genomic.t1'), indication: t('sousTypes.genomic.i1'), pays: 'USA/FR' },
  { test: t('sousTypes.genomic.t2'), indication: t('sousTypes.genomic.i2'), pays: 'EU' },
  { test: t('sousTypes.genomic.t3'), indication: t('sousTypes.genomic.i3'), pays: 'EU/USA' },
  { test: t('sousTypes.genomic.t4'), indication: t('sousTypes.genomic.i4'), pays: 'EU' },
];

const buildHer2Low = (t: (k: string) => string) => [
  t('sousTypes.her2low.p1'), t('sousTypes.her2low.p2'), t('sousTypes.her2low.p3'), t('sousTypes.her2low.p4'),
];

export default function SousTypesScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const [open, setOpen] = useState<string | null>('lumA');
  const toggle = (id: string) => setOpen(p => p === id ? null : id);
  const SUBTYPES = buildSubtypes(t);
  const GENOMIC_TESTS = buildGenomic(t);
  const HER2_LOW = buildHer2Low(t);

  return (
    <ScrollView style={[styles.root, { backgroundColor: colors.background }]} contentContainerStyle={styles.scroll}>
      <View style={[styles.heroBadge, { backgroundColor: '#D64E7B12', borderColor: '#D64E7B30', borderWidth: 1 }]}>
        <Text style={[styles.heroText, { color: '#D64E7B', fontFamily: 'Inter-SemiBold' }]}>
          {t('sousTypes.heroTitle')}
        </Text>
        <Text style={[styles.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('sousTypes.heroSub')}
        </Text>
      </View>

      {SUBTYPES.map(st => (
        <View key={st.id} style={[styles.card, { borderColor: st.color + '40', borderWidth: 1.5 }]}>
          <TouchableOpacity
            style={[styles.cardHeader, { backgroundColor: st.color + '15' }]}
            onPress={() => toggle(st.id)}
            activeOpacity={0.78}
          >
            <View style={[styles.colorDot, { backgroundColor: st.color }]} />
            <Text style={[styles.cardTitle, { color: st.color, fontFamily: 'Inter-Bold' }]}>{st.label}</Text>
            <Ionicons name={open === st.id ? 'chevron-up' : 'chevron-down'} size={16} color={st.color} />
          </TouchableOpacity>
          {open === st.id && (
            <View style={styles.cardBody}>
              <Text style={[styles.subHead, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>{t('sousTypes.criteriaHead')}</Text>
              {st.criteria.map((c, i) => (
                <View key={i} style={styles.bullet}>
                  <View style={[styles.dot, { backgroundColor: st.color }]} />
                  <Text style={[styles.bulletText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{c}</Text>
                </View>
              ))}
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              <Text style={[styles.subHead, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>{t('sousTypes.treatmentHead')}</Text>
              {st.treatment.map((t, i) => (
                <View key={i} style={styles.bullet}>
                  <Ionicons name="checkmark" size={12} color={st.color} style={{ marginTop: 3, marginRight: 8 }} />
                  <Text style={[styles.bulletText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{t}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      ))}

      <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: '#0369A1', fontFamily: 'Inter-Bold' }]}>{t('sousTypes.her2lowTitle')}</Text>
        {HER2_LOW.map((item, i) => (
          <View key={i} style={styles.bullet}>
            <View style={[styles.dot, { backgroundColor: '#0369A1' }]} />
            <Text style={[styles.bulletText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{item}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: '#7C3AED', fontFamily: 'Inter-Bold' }]}>{t('sousTypes.genomicTitle')}</Text>
        {GENOMIC_TESTS.map(g => (
          <View key={g.test} style={[styles.genomicRow, { borderBottomColor: colors.border }]}>
            <Text style={[styles.genomicName, { color: '#7C3AED', fontFamily: 'Inter-SemiBold' }]}>{g.test}</Text>
            <Text style={[styles.genomicInd, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{g.indication}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 40 },
  heroBadge: { borderRadius: 12, padding: 14, marginBottom: 14 },
  heroText: { fontSize: 13, marginBottom: 4 },
  heroSub: { fontSize: 12, lineHeight: 17 },
  card: { borderRadius: 14, marginBottom: 10, overflow: 'hidden' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 13 },
  colorDot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  cardTitle: { fontSize: 15, flex: 1 },
  cardBody: { paddingHorizontal: 14, paddingBottom: 14 },
  subHead: { fontSize: 10, letterSpacing: 0.8, marginTop: 10, marginBottom: 6 },
  bullet: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
  dot: { width: 6, height: 6, borderRadius: 3, marginTop: 6, marginRight: 8 },
  bulletText: { flex: 1, fontSize: 13, lineHeight: 19 },
  divider: { height: 1, marginVertical: 10 },
  section: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 10 },
  sectionTitle: { fontSize: 13, marginBottom: 10 },
  genomicRow: { borderBottomWidth: 1, paddingVertical: 8 },
  genomicName: { fontSize: 12, marginBottom: 2 },
  genomicInd: { fontSize: 12, lineHeight: 17 },
});
