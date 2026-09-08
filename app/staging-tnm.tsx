import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

const T_CAT = [
  { code: 'Tx', desc: 'Tumeur primitive non évaluable' },
  { code: 'T0', desc: 'Pas de tumeur primitive décelable' },
  { code: 'Tis', desc: 'Carcinome in situ : DCIS [Carcinome Canalaire In Situ] / LCIS [Carcinome Lobulaire In Situ] / maladie de Paget sans tumeur associée' },
  { code: 'T1', desc: 'Tumeur ≤ 2 cm dans sa plus grande dimension' },
  { code: '  T1mi', desc: 'Micro-invasion ≤ 0,1 cm' },
  { code: '  T1a', desc: '0,1 cm < tumeur ≤ 0,5 cm' },
  { code: '  T1b', desc: '0,5 cm < tumeur ≤ 1 cm' },
  { code: '  T1c', desc: '1 cm < tumeur ≤ 2 cm' },
  { code: 'T2', desc: '2 cm < tumeur ≤ 5 cm' },
  { code: 'T3', desc: 'Tumeur > 5 cm' },
  { code: 'T4', desc: 'Extension à la paroi thoracique et/ou à la peau (ulcération ou nodules cutanés)' },
  { code: '  T4a', desc: 'Extension à la paroi thoracique (hors muscle pectoral)' },
  { code: '  T4b', desc: 'Ulcération, nodules satellites cutanés homolatéraux, peau d\'orange' },
  { code: '  T4c', desc: 'T4a + T4b associés' },
  { code: '  T4d', desc: 'Cancer inflammatoire : érythème + œdème couvrant ≥ 1/3 du sein' },
];

const N_CAT = [
  { code: 'N0', desc: 'Pas d\'envahissement ganglionnaire régional' },
  { code: 'N1', desc: '1 à 3 ganglions axillaires homolatéraux positifs, ou mammaire interne avec micrométastase détectée par ganglion sentinelle' },
  { code: 'N2', desc: '4 à 9 ganglions axillaires homolatéraux positifs, ou mammaire interne cliniquement détectable sans ganglion axillaire (N2b)' },
  { code: 'N3', desc: '≥ 10 ganglions axillaires, ou ganglions sous-claviculaires [niveau III axillaire], ou sus-claviculaires homolatéraux' },
];

const M_CAT = [
  { code: 'M0', desc: 'Pas de métastase à distance détectable' },
  { code: 'cM0(i+)', desc: 'Cellules tumorales circulantes [CTC] ou disséminées [CTD] sans signe clinique ou radiologique de métastase' },
  { code: 'M1', desc: 'Métastases à distance décelables (os, foie, poumon, cerveau, etc.)' },
];

const STAGES = [
  { stade: '0', tnm: 'Tis · N0 · M0', sg5: '~99 %', ttt: 'Chirurgie + RT [Radiothérapie] ± tamoxifène (DCIS [Carcinome Canalaire In Situ])' },
  { stade: 'IA', tnm: 'T1 · N0 · M0', sg5: '~99 %', ttt: 'Chirurgie ± RT ± HT [Hormonothérapie] selon biologie tumorale' },
  { stade: 'IB', tnm: 'T0–T1 · N1mi · M0', sg5: '~99 %', ttt: 'Chirurgie · biopsie du ganglion sentinelle obligatoire' },
  { stade: 'IIA', tnm: 'T1N1 ou T2N0 · M0', sg5: '~81 %', ttt: 'Chimio ± RT · conservation chirurgicale possible' },
  { stade: 'IIB', tnm: 'T2N1 ou T3N0 · M0', sg5: '~72 %', ttt: 'NAC [Chimio Néoadjuvante] si TNBC [Triple Négatif] ou HER2+ · PMRT [RT Pariétale Post-Mastectomie] si N+' },
  { stade: 'IIIA', tnm: 'T3N1 · T1–T3N2 · M0', sg5: '~57 %', ttt: 'NAC [Chimio Néoadjuvante] recommandée · PMRT Grade A' },
  { stade: 'IIIB', tnm: 'T4 N0–N2 · M0', sg5: '~46 %', ttt: 'NAC [Chimio Néoadjuvante] obligatoire · PMRT · cancer inflammatoire inclus' },
  { stade: 'IIIC', tnm: 'Tout T · N3 · M0', sg5: '~40 %', ttt: 'NAC · PMRT · RCP [Réunion de Concertation Pluridisciplinaire] obligatoire' },
  { stade: 'IV', tnm: 'Tout T · Tout N · M1', sg5: '~28 %', ttt: 'Traitement systémique · soins palliatifs · bilan d\'extension complet' },
];

const BILAN_EXTENSION = [
  { exam: 'TDM [Scanner] TAP [Thorax-Abdomen-Pelvis] + cérébral', indication: 'Stade III–IV systématique ; stade II si symptômes évocateurs' },
  { exam: 'Scintigraphie osseuse', indication: 'N+ ou T ≥ 3 cm ou signes cliniques osseux (douleurs, fractures)' },
  { exam: 'TEP-TDM [Tomographie par Émission de Positons] au ¹⁸F-FDG', indication: 'Alternative au bilan standard · recommandé si HER2+ stade II–IV' },
  { exam: 'IRM [Imagerie par Résonance Magnétique] mammaire', indication: 'Sein dense, carcinome lobulaire, BRCA+, discordance radio-anatomopathologique' },
  { exam: 'Échographie hépatique + Radiographie pulmonaire', indication: 'Bilan minimum si TDM [Scanner] non disponible' },
];

export default function StagingTNMScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const [open, setOpen] = useState<string | null>('T');
  const toggle = (s: string) => setOpen(p => p === s ? null : s);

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
          Classification TNM [Tumeur · Ganglion · Métastase] — AJCC [American Joint Committee on Cancer] Cancer Staging Manual 8e édition (2018)
        </Text>
      </View>

      <Section id="T" title="Tumeur primitive (T)" color="#1A7B6E">
        {T_CAT.map(r => (
          <View key={r.code} style={[styles.row, { borderBottomColor: colors.border }]}>
            <Text style={[styles.code, { color: '#1A7B6E', fontFamily: 'Inter-Bold' }]}>{r.code}</Text>
            <Text style={[styles.desc, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{r.desc}</Text>
          </View>
        ))}
      </Section>

      <Section id="N" title="Ganglions régionaux (N)" color="#0369A1">
        {N_CAT.map(r => (
          <View key={r.code} style={[styles.row, { borderBottomColor: colors.border }]}>
            <Text style={[styles.code, { color: '#0369A1', fontFamily: 'Inter-Bold' }]}>{r.code}</Text>
            <Text style={[styles.desc, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{r.desc}</Text>
          </View>
        ))}
      </Section>

      <Section id="M" title="Métastases à distance (M)" color="#7C3AED">
        {M_CAT.map(r => (
          <View key={r.code} style={[styles.row, { borderBottomColor: colors.border }]}>
            <Text style={[styles.code, { color: '#7C3AED', fontFamily: 'Inter-Bold' }]}>{r.code}</Text>
            <Text style={[styles.desc, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{r.desc}</Text>
          </View>
        ))}
      </Section>

      <Section id="stages" title="Groupes de stades AJCC 8e — SG [Survie Globale] à 5 ans (SEER [USA])" color="#D64E7B">
        <View style={styles.tableHeader}>
          <Text style={[styles.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 0.6 }]}>Stade</Text>
          <Text style={[styles.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 1.4 }]}>T·N·M</Text>
          <Text style={[styles.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 0.6 }]}>SG 5 ans</Text>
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
            Traitement par stade : voir colonne ci-dessous (appuyer pour déplier)
          </Text>
          {STAGES.map(s => (
            <View key={s.stade + '_ttt'} style={[styles.row, { borderBottomColor: colors.border }]}>
              <Text style={[styles.code, { color: '#D64E7B', fontFamily: 'Inter-Bold' }]}>Stade {s.stade}</Text>
              <Text style={[styles.desc, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{s.ttt}</Text>
            </View>
          ))}
        </View>
      </Section>

      <Section id="bilan" title="Bilan d'extension recommandé — SENOREF [Référentiel Marocain] / NCCN [National Comprehensive Cancer Network]" color="#F59E0B">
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
          La classification pTNM [anatomopathologique] prime sur la cTNM [clinique]. Toute décision thérapeutique doit être validée en RCP [Réunion de Concertation Pluridisciplinaire].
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
