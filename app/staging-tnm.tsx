import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';
import { seerPct } from '@/utils/seerSurvival';

const buildT = (t: (k: string) => string) => [
  { code: 'Tx', desc: t('stagingTnm.t.tx') },
  { code: 'T0', desc: t('stagingTnm.t.t0') },
  { code: 'Tis', desc: t('stagingTnm.t.tis') },
  { code: 'T1', desc: t('stagingTnm.t.t1') },
  { code: '  T1mi', desc: t('stagingTnm.t.t1mi') },
  { code: '  T1a', desc: t('stagingTnm.t.t1a') },
  { code: '  T1b', desc: t('stagingTnm.t.t1b') },
  { code: '  T1c', desc: t('stagingTnm.t.t1c') },
  { code: 'T2', desc: t('stagingTnm.t.t2') },
  { code: 'T3', desc: t('stagingTnm.t.t3') },
  { code: 'T4', desc: t('stagingTnm.t.t4') },
  { code: '  T4a', desc: t('stagingTnm.t.t4a') },
  { code: '  T4b', desc: t('stagingTnm.t.t4b') },
  { code: '  T4c', desc: t('stagingTnm.t.t4c') },
  { code: '  T4d', desc: t('stagingTnm.t.t4d') },
];

const buildN = (t: (k: string) => string) => [
  { code: 'N0', desc: t('stagingTnm.n.n0') },
  { code: 'N1', desc: t('stagingTnm.n.n1') },
  { code: 'N2', desc: t('stagingTnm.n.n2') },
  { code: 'N3', desc: t('stagingTnm.n.n3') },
];

const buildM = (t: (k: string) => string) => [
  { code: 'M0', desc: t('stagingTnm.m.m0') },
  { code: 'cM0(i+)', desc: t('stagingTnm.m.cm0') },
  { code: 'M1', desc: t('stagingTnm.m.m1') },
];

const buildStages = (t: (k: string) => string) => [
  { stade: '0', tnm: 'Tis · N0 · M0', sg5: '—', ttt: t('stagingTnm.stages.s0') },
  { stade: 'IA', tnm: 'T1 · N0 · M0', sg5: seerPct('localized', t), ttt: t('stagingTnm.stages.sIA') },
  { stade: 'IB', tnm: 'T0–T1 · N1mi · M0', sg5: seerPct('regional', t), ttt: t('stagingTnm.stages.sIB') },
  { stade: 'IIA', tnm: t('stagingTnm.stages.tnmIIA'), sg5: `${seerPct('localized', t)} / ${seerPct('regional', t)}`, ttt: t('stagingTnm.stages.sIIA') },
  { stade: 'IIB', tnm: t('stagingTnm.stages.tnmIIB'), sg5: `${seerPct('localized', t)} / ${seerPct('regional', t)}`, ttt: t('stagingTnm.stages.sIIB') },
  { stade: 'IIIA', tnm: 'T3N1 · T1–T3N2 · M0', sg5: seerPct('regional', t), ttt: t('stagingTnm.stages.sIIIA') },
  { stade: 'IIIB', tnm: 'T4 N0–N2 · M0', sg5: seerPct('regional', t), ttt: t('stagingTnm.stages.sIIIB') },
  { stade: 'IIIC', tnm: t('stagingTnm.stages.tnmIIIC'), sg5: seerPct('regional', t), ttt: t('stagingTnm.stages.sIIIC') },
  { stade: 'IV', tnm: t('stagingTnm.stages.tnmIV'), sg5: seerPct('distant', t), ttt: t('stagingTnm.stages.sIV') },
];

const buildBilan = (t: (k: string) => string) => [
  { exam: t('stagingTnm.bilan.e1'), indication: t('stagingTnm.bilan.i1') },
  { exam: t('stagingTnm.bilan.e2'), indication: t('stagingTnm.bilan.i2') },
  { exam: t('stagingTnm.bilan.e3'), indication: t('stagingTnm.bilan.i3') },
  { exam: t('stagingTnm.bilan.e4'), indication: t('stagingTnm.bilan.i4') },
  { exam: t('stagingTnm.bilan.e5'), indication: t('stagingTnm.bilan.i5') },
];

export default function StagingTNMScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const [open, setOpen] = useState<string | null>('T');
  const toggle = (s: string) => setOpen(p => p === s ? null : s);
  const T_CAT = buildT(t);
  const N_CAT = buildN(t);
  const M_CAT = buildM(t);
  const STAGES = buildStages(t);
  const BILAN_EXTENSION = buildBilan(t);

  const Section = ({ id, title, color, children }: { id: string; title: string; color: string; children: React.ReactNode }) => (
    <View style={[styles.section, { borderColor: colors.border }]}>
      <TouchableOpacity style={[styles.sectionHeader, { backgroundColor: color + '12' }]} onPress={() => toggle(id)} activeOpacity={0.78}>
        <Text style={[styles.sectionTitle, { color, fontFamily: 'Inter-Bold' }]}>{title}</Text>
        <Ionicons name={open === id ? 'chevron-up' : 'chevron-down'} size={16} color={color} />
      </TouchableOpacity>
      {open === id && <View style={styles.sectionBody}>{children}</View>}
    </View>
  );

  return (
    <ScrollView style={[styles.root, { backgroundColor: colors.background }]} contentContainerStyle={styles.scroll}>
      <View style={[styles.heroBadge, { backgroundColor: '#1A7B6E18', borderColor: '#1A7B6E40', borderWidth: 1 }]}>
        <Text style={[styles.heroText, { color: '#1A7B6E', fontFamily: 'Inter-Regular' }]}>
          {t('stagingTnm.hero')}
        </Text>
      </View>

      <Section id="T" title={t('stagingTnm.sectionT')} color="#1A7B6E">
        {T_CAT.map(r => (
          <View key={r.code} style={[styles.row, { borderBottomColor: colors.border }]}>
            <Text style={[styles.code, { color: '#1A7B6E', fontFamily: 'Inter-Bold' }]}>{r.code}</Text>
            <Text style={[styles.desc, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{r.desc}</Text>
          </View>
        ))}
      </Section>

      <Section id="N" title={t('stagingTnm.sectionN')} color="#0369A1">
        {N_CAT.map(r => (
          <View key={r.code} style={[styles.row, { borderBottomColor: colors.border }]}>
            <Text style={[styles.code, { color: '#0369A1', fontFamily: 'Inter-Bold' }]}>{r.code}</Text>
            <Text style={[styles.desc, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{r.desc}</Text>
          </View>
        ))}
      </Section>

      <Section id="M" title={t('stagingTnm.sectionM')} color="#7C3AED">
        {M_CAT.map(r => (
          <View key={r.code} style={[styles.row, { borderBottomColor: colors.border }]}>
            <Text style={[styles.code, { color: '#7C3AED', fontFamily: 'Inter-Bold' }]}>{r.code}</Text>
            <Text style={[styles.desc, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{r.desc}</Text>
          </View>
        ))}
      </Section>

      <Section id="stages" title={t('stagingTnm.sectionStages')} color="#D64E7B">
        <View style={styles.tableHeader}>
          <Text style={[styles.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 0.6 }]}>{t('stagingTnm.thStage')}</Text>
          <Text style={[styles.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 1.4 }]}>T·N·M</Text>
          <Text style={[styles.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 0.6 }]}>{t('stagingTnm.thOs5')}</Text>
        </View>
        {STAGES.map(s => (
          <View key={s.stade} style={[styles.tableRow, { borderBottomColor: colors.border }]}>
            <View style={[styles.stageBadge, { backgroundColor: '#D64E7B18', flex: 0.6 }]}>
              <Text style={[styles.stageCode, { color: '#D64E7B', fontFamily: 'Inter-Bold' }]}>{s.stade}</Text>
            </View>
            <Text style={[styles.td, { color: colors.text, fontFamily: 'Inter-Regular', flex: 1.4 }]}>{s.tnm}</Text>
            <Text style={[styles.td, { color: '#1A7B6E', fontFamily: 'Inter-SemiBold', flex: 0.6 }]}>{s.sg5}</Text>
          </View>
        ))}
        <View style={{ paddingHorizontal: 14, paddingTop: 6, paddingBottom: 10 }}>
          <Text style={[styles.desc, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', fontSize: 11 }]}>
            {t('stagingTnm.seerNote')}{'\n'}{t('stagingTnm.tttHint')}
          </Text>
          {STAGES.map(s => (
            <View key={s.stade + '_ttt'} style={[styles.row, { borderBottomColor: colors.border }]}>
              <Text style={[styles.code, { color: '#D64E7B', fontFamily: 'Inter-Bold' }]}>{t('stagingTnm.stageWord')} {s.stade}</Text>
              <Text style={[styles.desc, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{s.ttt}</Text>
            </View>
          ))}
        </View>
      </Section>

      <Section id="bilan" title={t('stagingTnm.sectionBilan')} color="#F59E0B">
        {BILAN_EXTENSION.map(b => (
          <View key={b.exam} style={[styles.bilanRow, { borderBottomColor: colors.border }]}>
            <Text style={[styles.bilanExam, { color: '#F59E0B', fontFamily: 'Inter-SemiBold' }]}>{b.exam}</Text>
            <Text style={[styles.bilanInd, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{b.indication}</Text>
          </View>
        ))}
      </Section>

      <View style={[styles.disclaimer, { backgroundColor: colors.warning + '12', borderColor: colors.warning + '40' }]}>
        <Ionicons name="warning-outline" size={13} color={colors.warning} style={{ marginRight: 8, marginTop: 1 }} />
        <Text style={[styles.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('stagingTnm.disclaimer')}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 40 },
  heroBadge: { borderRadius: 12, padding: 12, marginBottom: 16 },
  heroText: { fontSize: 12, lineHeight: 18 },
  section: { borderRadius: 14, borderWidth: 1, marginBottom: 12, overflow: 'hidden' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 12 },
  sectionTitle: { fontSize: 13, flex: 1, marginRight: 8 },
  sectionBody: { paddingBottom: 4 },
  row: { flexDirection: 'row', paddingHorizontal: 14, paddingVertical: 9, borderBottomWidth: 1, alignItems: 'flex-start' },
  code: { fontSize: 12, width: 68, flexShrink: 0 },
  desc: { fontSize: 12, flex: 1, lineHeight: 18 },
  tableHeader: { flexDirection: 'row', paddingHorizontal: 14, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  th: { fontSize: 11, letterSpacing: 0.4 },
  tableRow: { flexDirection: 'row', paddingHorizontal: 14, paddingVertical: 9, borderBottomWidth: 1, alignItems: 'center' },
  stageBadge: { paddingHorizontal: 6, paddingVertical: 3, borderRadius: 6, alignSelf: 'flex-start' },
  stageCode: { fontSize: 12 },
  td: { fontSize: 12, lineHeight: 17, paddingLeft: 8 },
  bilanRow: { paddingHorizontal: 14, paddingVertical: 9, borderBottomWidth: 1 },
  bilanExam: { fontSize: 12, marginBottom: 2 },
  bilanInd: { fontSize: 12, lineHeight: 17 },
  disclaimer: { flexDirection: 'row', borderRadius: 12, borderWidth: 1, padding: 12, alignItems: 'flex-start', marginTop: 4 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
});
