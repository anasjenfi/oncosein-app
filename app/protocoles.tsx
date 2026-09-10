import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

const buildChemo = (t: (k: string) => string) => [
  {
    id: 'act',
    name: t('protocoles.chemo.act.name'),
    indication: t('protocoles.chemo.act.ind'),
    color: '#EF4444',
    cycles: [
      { phase: t('protocoles.chemo.act.c1p'), detail: t('protocoles.chemo.act.c1d') },
      { phase: t('protocoles.chemo.act.c2p'), detail: t('protocoles.chemo.act.c2d') },
      { phase: t('protocoles.chemo.act.c3p'), detail: t('protocoles.chemo.act.c3d') },
    ],
    notes: [t('protocoles.chemo.act.n1'), t('protocoles.chemo.act.n2'), t('protocoles.chemo.act.n3')],
  },
  {
    id: 'tc',
    name: t('protocoles.chemo.tc.name'),
    indication: t('protocoles.chemo.tc.ind'),
    color: '#F59E0B',
    cycles: [
      { phase: t('protocoles.chemo.tc.c1p'), detail: t('protocoles.chemo.tc.c1d') },
    ],
    notes: [t('protocoles.chemo.tc.n1'), t('protocoles.chemo.tc.n2'), t('protocoles.chemo.tc.n3')],
  },
  {
    id: 'tch',
    name: t('protocoles.chemo.tch.name'),
    indication: t('protocoles.chemo.tch.ind'),
    color: '#8B5CF6',
    cycles: [
      { phase: t('protocoles.chemo.tch.c1p'), detail: t('protocoles.chemo.tch.c1d') },
    ],
    notes: [t('protocoles.chemo.tch.n1'), t('protocoles.chemo.tch.n2'), t('protocoles.chemo.tch.n3')],
  },
  {
    id: 'fec',
    name: t('protocoles.chemo.fec.name'),
    indication: t('protocoles.chemo.fec.ind'),
    color: '#DC2626',
    cycles: [
      { phase: t('protocoles.chemo.fec.c1p'), detail: t('protocoles.chemo.fec.c1d') },
      { phase: t('protocoles.chemo.fec.c2p'), detail: t('protocoles.chemo.fec.c2d') },
    ],
    notes: [t('protocoles.chemo.fec.n1'), t('protocoles.chemo.fec.n2')],
  },
  {
    id: 'kn522',
    name: t('protocoles.chemo.kn.name'),
    indication: t('protocoles.chemo.kn.ind'),
    color: '#EF4444',
    cycles: [
      { phase: t('protocoles.chemo.kn.c1p'), detail: t('protocoles.chemo.kn.c1d') },
      { phase: t('protocoles.chemo.kn.c2p'), detail: t('protocoles.chemo.kn.c2d') },
      { phase: t('protocoles.chemo.kn.c3p'), detail: t('protocoles.chemo.kn.c3d') },
    ],
    notes: [t('protocoles.chemo.kn.n1'), t('protocoles.chemo.kn.n2'), t('protocoles.chemo.kn.n3')],
  },
];

const buildHt = (t: (k: string) => string) => [
  { drug: t('protocoles.ht.tam.drug'), dose: t('protocoles.ht.tam.dose'), indication: t('protocoles.ht.tam.ind'), note: t('protocoles.ht.tam.note') },
  { drug: t('protocoles.ht.let.drug'), dose: t('protocoles.ht.let.dose'), indication: t('protocoles.ht.let.ind'), note: t('protocoles.ht.let.note') },
  { drug: t('protocoles.ht.ana.drug'), dose: t('protocoles.ht.ana.dose'), indication: t('protocoles.ht.ana.ind'), note: t('protocoles.ht.ana.note') },
  { drug: t('protocoles.ht.exe.drug'), dose: t('protocoles.ht.exe.dose'), indication: t('protocoles.ht.exe.ind'), note: t('protocoles.ht.exe.note') },
  { drug: t('protocoles.ht.gos.drug'), dose: t('protocoles.ht.gos.dose'), indication: t('protocoles.ht.gos.ind'), note: t('protocoles.ht.gos.note') },
];

const buildTargeted = (t: (k: string) => string) => [
  { drug: t('protocoles.tgt.tra.drug'), dose: t('protocoles.tgt.tra.dose'), indication: t('protocoles.tgt.tra.ind'), note: t('protocoles.tgt.tra.note') },
  { drug: t('protocoles.tgt.per.drug'), dose: t('protocoles.tgt.per.dose'), indication: t('protocoles.tgt.per.ind'), note: t('protocoles.tgt.per.note') },
  { drug: t('protocoles.tgt.tdm1.drug'), dose: t('protocoles.tgt.tdm1.dose'), indication: t('protocoles.tgt.tdm1.ind'), note: t('protocoles.tgt.tdm1.note') },
  { drug: t('protocoles.tgt.tdxd.drug'), dose: t('protocoles.tgt.tdxd.dose'), indication: t('protocoles.tgt.tdxd.ind'), note: t('protocoles.tgt.tdxd.note') },
  { drug: t('protocoles.tgt.abe.drug'), dose: t('protocoles.tgt.abe.dose'), indication: t('protocoles.tgt.abe.ind'), note: t('protocoles.tgt.abe.note') },
  { drug: t('protocoles.tgt.ola.drug'), dose: t('protocoles.tgt.ola.dose'), indication: t('protocoles.tgt.ola.ind'), note: t('protocoles.tgt.ola.note') },
  { drug: t('protocoles.tgt.pem.drug'), dose: t('protocoles.tgt.pem.dose'), indication: t('protocoles.tgt.pem.ind'), note: t('protocoles.tgt.pem.note') },
];

export default function ProtocolesScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const [open, setOpen] = useState<string | null>('chemo');
  const toggle = (id: string) => setOpen(p => p === id ? null : id);
  const CHEMO_PROTOCOLS = buildChemo(t);
  const HT_PROTOCOLS = buildHt(t);
  const TARGETED = buildTargeted(t);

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
      <View style={[styles.heroBadge, { backgroundColor: '#F59E0B12', borderColor: '#F59E0B30', borderWidth: 1 }]}>
        <Text style={[styles.heroText, { color: '#F59E0B', fontFamily: 'Inter-SemiBold' }]}>
          {t('protocoles.heroTitle')}
        </Text>
        <Text style={[styles.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('protocoles.heroSub')}
        </Text>
      </View>

      <Section id="chemo" title={t('protocoles.sectionChemo')} color="#EF4444">
        {CHEMO_PROTOCOLS.map(p => (
          <View key={p.id} style={[styles.protoCard, { borderColor: p.color + '30', borderLeftColor: p.color, backgroundColor: colors.card }]}>
            <View style={styles.protoHeader}>
              <Text style={[styles.protoName, { color: p.color, fontFamily: 'Inter-Bold' }]}>{p.name}</Text>
            </View>
            <Text style={[styles.protoInd, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{p.indication}</Text>
            {p.cycles.map(c => (
              <View key={c.phase} style={[styles.cycleRow, { backgroundColor: p.color + '08' }]}>
                <Text style={[styles.cyclePhase, { color: p.color, fontFamily: 'Inter-SemiBold' }]}>{c.phase}</Text>
                <Text style={[styles.cycleDetail, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{c.detail}</Text>
              </View>
            ))}
            {p.notes.map((n, i) => (
              <View key={i} style={styles.note}>
                <Ionicons name="information-circle-outline" size={11} color={colors.mutedForeground} style={{ marginTop: 2, marginRight: 6 }} />
                <Text style={[styles.noteText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{n}</Text>
              </View>
            ))}
          </View>
        ))}
      </Section>

      <Section id="ht" title={t('protocoles.sectionHt')} color="#16A34A">
        {HT_PROTOCOLS.map(h => (
          <View key={h.drug} style={[styles.drugCard, { borderBottomColor: colors.border }]}>
            <View style={styles.drugHeader}>
              <Text style={[styles.drugName, { color: '#16A34A', fontFamily: 'Inter-Bold' }]}>{h.drug}</Text>
              <Text style={[styles.drugDose, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{h.dose}</Text>
            </View>
            <Text style={[styles.drugInd, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{h.indication}</Text>
            <Text style={[styles.drugNote, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{h.note}</Text>
          </View>
        ))}
      </Section>

      <Section id="targeted" title={t('protocoles.sectionTargeted')} color="#7C3AED">
        {TARGETED.map(t => (
          <View key={t.drug} style={[styles.drugCard, { borderBottomColor: colors.border }]}>
            <View style={styles.drugHeader}>
              <Text style={[styles.drugName, { color: '#7C3AED', fontFamily: 'Inter-Bold' }]}>{t.drug}</Text>
              <Text style={[styles.drugDose, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{t.dose}</Text>
            </View>
            <Text style={[styles.drugInd, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{t.indication}</Text>
            <Text style={[styles.drugNote, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{t.note}</Text>
          </View>
        ))}
      </Section>

      <View style={[styles.disclaimer, { backgroundColor: colors.warning + '12', borderColor: colors.warning + '40' }]}>
        <Ionicons name="warning-outline" size={13} color={colors.warning} style={{ marginRight: 8, marginTop: 1 }} />
        <Text style={[styles.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('protocoles.disclaimer')}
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
  sectionBody: { paddingHorizontal: 12, paddingBottom: 12, paddingTop: 4 },
  protoCard: { borderRadius: 12, borderWidth: 1, borderLeftWidth: 4, padding: 12, marginBottom: 10 },
  protoHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  protoName: { fontSize: 14, flex: 1 },
  protoInd: { fontSize: 12, lineHeight: 17, marginBottom: 8 },
  cycleRow: { borderRadius: 8, padding: 10, marginBottom: 6 },
  cyclePhase: { fontSize: 12, marginBottom: 3 },
  cycleDetail: { fontSize: 12, lineHeight: 17 },
  note: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 4 },
  noteText: { flex: 1, fontSize: 11, lineHeight: 16 },
  drugCard: { borderBottomWidth: 1, paddingVertical: 12 },
  drugHeader: { marginBottom: 4 },
  drugName: { fontSize: 13, marginBottom: 2 },
  drugDose: { fontSize: 11 },
  drugInd: { fontSize: 12, lineHeight: 17, marginBottom: 3 },
  drugNote: { fontSize: 11, lineHeight: 16 },
  disclaimer: { flexDirection: 'row', borderRadius: 12, borderWidth: 1, padding: 12, alignItems: 'flex-start' },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
});
