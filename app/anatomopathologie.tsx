import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

const buildSbrCriteria = (t: (k: string) => string) => [
  {
    critere: t('anatomopath.sbr.c1'),
    scores: [
      { score: '1 pt', desc: t('anatomopath.sbr.c1s1') },
      { score: '2 pts', desc: t('anatomopath.sbr.c1s2') },
      { score: '3 pts', desc: t('anatomopath.sbr.c1s3') },
    ],
  },
  {
    critere: t('anatomopath.sbr.c2'),
    scores: [
      { score: '1 pt', desc: t('anatomopath.sbr.c2s1') },
      { score: '2 pts', desc: t('anatomopath.sbr.c2s2') },
      { score: '3 pts', desc: t('anatomopath.sbr.c2s3') },
    ],
  },
  {
    critere: t('anatomopath.sbr.c3'),
    scores: [
      { score: '1 pt', desc: t('anatomopath.sbr.c3s1') },
      { score: '2 pts', desc: t('anatomopath.sbr.c3s2') },
      { score: '3 pts', desc: t('anatomopath.sbr.c3s3') },
    ],
  },
];

const buildSbrGrades = (t: (k: string) => string) => [
  { grade: 'Grade I', score: '3–5 pts', diff: t('anatomopath.grade.diff1'), risk: t('anatomopath.grade.risk1'), color: '#16A34A' },
  { grade: 'Grade II', score: '6–7 pts', diff: t('anatomopath.grade.diff2'), risk: t('anatomopath.grade.risk2'), color: '#F59E0B' },
  { grade: 'Grade III', score: '8–9 pts', diff: t('anatomopath.grade.diff3'), risk: t('anatomopath.grade.risk3'), color: '#EF4444' },
];

const buildReRp = (t: (k: string) => string) => [
  { seuil: t('anatomopath.rerp.k1'), val: t('anatomopath.rerp.v1'), note: t('anatomopath.rerp.n1') },
  { seuil: t('anatomopath.rerp.k2'), val: t('anatomopath.rerp.v2'), note: t('anatomopath.rerp.n2') },
  { seuil: t('anatomopath.rerp.k3'), val: t('anatomopath.rerp.v3'), note: t('anatomopath.rerp.n3') },
];

const buildHer2Ihc = (t: (k: string) => string) => [
  { score: 'IHC [Immunohistochimie] 0', interp: t('anatomopath.her2.i0'), detail: t('anatomopath.her2.d0'), action: t('anatomopath.her2.a0') },
  { score: 'IHC 1+', interp: t('anatomopath.her2.i1'), detail: t('anatomopath.her2.d1'), action: t('anatomopath.her2.a1') },
  { score: 'IHC 2+', interp: t('anatomopath.her2.i2'), detail: t('anatomopath.her2.d2'), action: t('anatomopath.her2.a2') },
  { score: 'IHC 3+', interp: t('anatomopath.her2.i3'), detail: t('anatomopath.her2.d3'), action: t('anatomopath.her2.a3') },
];

const buildFish = (t: (k: string) => string) => [
  { resultat: t('anatomopath.fish.r1'), interp: t('anatomopath.fish.i1') },
  { resultat: t('anatomopath.fish.r2'), interp: t('anatomopath.fish.i2') },
  { resultat: t('anatomopath.fish.r3'), interp: t('anatomopath.fish.i3') },
  { resultat: t('anatomopath.fish.r4'), interp: t('anatomopath.fish.i4') },
  { resultat: t('anatomopath.fish.r5'), interp: t('anatomopath.fish.i5') },
];

const buildKi67 = (t: (k: string) => string) => [
  { seuil: '< 14 %', interp: t('anatomopath.ki67.i1'), impact: t('anatomopath.ki67.p1') },
  { seuil: '14–19 %', interp: t('anatomopath.ki67.i2'), impact: t('anatomopath.ki67.p2') },
  { seuil: '20–29 %', interp: t('anatomopath.ki67.i3'), impact: t('anatomopath.ki67.p3') },
  { seuil: '≥ 30 %', interp: t('anatomopath.ki67.i4'), impact: t('anatomopath.ki67.p4') },
];

const buildTypes = (t: (k: string) => string) => [
  { type: t('anatomopath.types.t1'), freq: '70–80 %', note: t('anatomopath.types.n1') },
  { type: t('anatomopath.types.t2'), freq: '5–15 %', note: t('anatomopath.types.n2') },
  { type: t('anatomopath.types.t3'), freq: '2–3 %', note: t('anatomopath.types.n3') },
  { type: t('anatomopath.types.t4'), freq: '1–2 %', note: t('anatomopath.types.n4') },
  { type: t('anatomopath.types.t5'), freq: '1 %', note: t('anatomopath.types.n5') },
  { type: t('anatomopath.types.t6'), freq: '< 1 %', note: t('anatomopath.types.n6') },
];

export default function AnatomopathologieScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const [open, setOpen] = useState<string | null>('sbr');
  const toggle = (id: string) => setOpen(p => p === id ? null : id);
  const SBR_CRITERIA = buildSbrCriteria(t);
  const SBR_GRADES = buildSbrGrades(t);
  const IHC_RE_RP = buildReRp(t);
  const HER2_IHC = buildHer2Ihc(t);
  const FISH_RESULTS = buildFish(t);
  const KI67 = buildKi67(t);
  const TYPES_HISTO = buildTypes(t);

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
      <View style={[styles.heroBadge, { backgroundColor: '#8B5CF618', borderColor: '#8B5CF630', borderWidth: 1 }]}>
        <Text style={[styles.heroText, { color: '#8B5CF6', fontFamily: 'Inter-SemiBold' }]}>
          {t('anatomopath.heroTitle')}
        </Text>
        <Text style={[styles.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('anatomopath.heroSub')}
        </Text>
      </View>

      <Section id="sbr" title={t('anatomopath.sectionSbr')} color="#8B5CF6">
        <View style={[styles.infoBox, { backgroundColor: '#8B5CF610' }]}>
          <Text style={[styles.infoText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('anatomopath.sbrInfo')}
          </Text>
        </View>
        {SBR_CRITERIA.map(c => (
          <View key={c.critere} style={[styles.criteriaBlock, { borderBottomColor: colors.border }]}>
            <Text style={[styles.criteriaTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{c.critere}</Text>
            {c.scores.map(s => (
              <View key={s.score} style={styles.scoreRow}>
                <View style={[styles.scoreBadge, { backgroundColor: '#8B5CF620' }]}>
                  <Text style={[styles.scoreVal, { color: '#8B5CF6', fontFamily: 'Inter-Bold' }]}>{s.score}</Text>
                </View>
                <Text style={[styles.scoreDesc, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{s.desc}</Text>
              </View>
            ))}
          </View>
        ))}
        <View style={styles.gradeTable}>
          {SBR_GRADES.map(g => (
            <View key={g.grade} style={[styles.gradeRow, { borderBottomColor: colors.border, borderLeftColor: g.color }]}>
              <Text style={[styles.gradeLabel, { color: g.color, fontFamily: 'Inter-Bold' }]}>{g.grade}</Text>
              <Text style={[styles.gradeSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{g.score} · {g.diff}</Text>
              <View style={[styles.riskBadge, { backgroundColor: g.color + '18' }]}>
                <Text style={[styles.riskText, { color: g.color, fontFamily: 'Inter-SemiBold' }]}>{g.risk}</Text>
              </View>
            </View>
          ))}
        </View>
      </Section>

      <Section id="re_rp" title={t('anatomopath.sectionReRp')} color="#16A34A">
        {IHC_RE_RP.map(r => (
          <View key={r.seuil} style={[styles.row, { borderBottomColor: colors.border }]}>
            <Text style={[styles.rowKey, { color: '#16A34A', fontFamily: 'Inter-Bold' }]}>{r.seuil}</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.rowVal, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{r.val}</Text>
              <Text style={[styles.rowNote, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{r.note}</Text>
            </View>
          </View>
        ))}
      </Section>

      <Section id="her2" title={t('anatomopath.sectionHer2')} color="#7C3AED">
        <Text style={[styles.subHead, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{t('anatomopath.her2SubIhc')}</Text>
        {HER2_IHC.map(h => (
          <View key={h.score} style={[styles.row, { borderBottomColor: colors.border }]}>
            <Text style={[styles.rowKey, { color: '#7C3AED', fontFamily: 'Inter-Bold' }]}>{h.score}</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.rowVal, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{h.interp}</Text>
              <Text style={[styles.rowNote, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{h.detail}</Text>
              <Text style={[styles.rowNote, { color: '#7C3AED', fontFamily: 'Inter-Regular', marginTop: 2 }]}>{h.action}</Text>
            </View>
          </View>
        ))}
        <Text style={[styles.subHead, { color: colors.mutedForeground, fontFamily: 'Inter-Medium', marginTop: 10 }]}>{t('anatomopath.her2SubFish')}</Text>
        {FISH_RESULTS.map(f => (
          <View key={f.resultat} style={[styles.fishRow, { borderBottomColor: colors.border }]}>
            <Text style={[styles.fishR, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{f.resultat}</Text>
            <Text style={[styles.fishI, { color: '#7C3AED', fontFamily: 'Inter-SemiBold' }]}>{f.interp}</Text>
          </View>
        ))}
      </Section>

      <Section id="ki67" title={t('anatomopath.sectionKi67')} color="#F59E0B">
        {KI67.map(k => (
          <View key={k.seuil} style={[styles.row, { borderBottomColor: colors.border }]}>
            <Text style={[styles.rowKey, { color: '#F59E0B', fontFamily: 'Inter-Bold' }]}>{k.seuil}</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.rowVal, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{k.interp}</Text>
              <Text style={[styles.rowNote, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{k.impact}</Text>
            </View>
          </View>
        ))}
      </Section>

      <Section id="types" title={t('anatomopath.sectionTypes')} color="#0369A1">
        {TYPES_HISTO.map(t => (
          <View key={t.type} style={[styles.row, { borderBottomColor: colors.border }]}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.rowVal, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{t.type}</Text>
              <Text style={[styles.rowNote, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{t.freq} — {t.note}</Text>
            </View>
          </View>
        ))}
      </Section>

      <View style={[styles.disclaimer, { backgroundColor: colors.warning + '12', borderColor: colors.warning + '40' }]}>
        <Ionicons name="warning-outline" size={13} color={colors.warning} style={{ marginRight: 8, marginTop: 1 }} />
        <Text style={[styles.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('anatomopath.disclaimer')}
        </Text>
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
  section: { borderRadius: 14, borderWidth: 1, marginBottom: 12, overflow: 'hidden' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 12 },
  sectionTitle: { fontSize: 13, flex: 1, marginRight: 8 },
  sectionBody: { paddingBottom: 8 },
  infoBox: { margin: 14, borderRadius: 8, padding: 10 },
  infoText: { fontSize: 12, lineHeight: 17 },
  criteriaBlock: { paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1 },
  criteriaTitle: { fontSize: 12, marginBottom: 6 },
  scoreRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  scoreBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginRight: 10 },
  scoreVal: { fontSize: 12 },
  scoreDesc: { flex: 1, fontSize: 12, lineHeight: 17 },
  gradeTable: { paddingHorizontal: 14, paddingVertical: 8 },
  gradeRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderLeftWidth: 3, paddingLeft: 10, marginBottom: 4, borderRadius: 4 },
  gradeLabel: { fontSize: 13, width: 70 },
  gradeSub: { flex: 1, fontSize: 12 },
  riskBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  riskText: { fontSize: 11 },
  subHead: { fontSize: 10, letterSpacing: 0.8, paddingHorizontal: 14, paddingTop: 10, marginBottom: 4 },
  row: { flexDirection: 'row', paddingHorizontal: 14, paddingVertical: 9, borderBottomWidth: 1, alignItems: 'flex-start' },
  rowKey: { fontSize: 12, width: 80, flexShrink: 0 },
  rowVal: { fontSize: 13 },
  rowNote: { fontSize: 11, lineHeight: 16, marginTop: 2 },
  fishRow: { paddingHorizontal: 14, paddingVertical: 8, borderBottomWidth: 1 },
  fishR: { fontSize: 11, lineHeight: 16, marginBottom: 2 },
  fishI: { fontSize: 12 },
  disclaimer: { flexDirection: 'row', borderRadius: 12, borderWidth: 1, padding: 12, alignItems: 'flex-start' },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
});
