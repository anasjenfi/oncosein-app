import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

const SBR_CRITERIA = [
  {
    critere: '1. Formation tubulaire / glandulaire',
    scores: [
      { score: '1 pt', desc: '> 75 % de tubes bien formés' },
      { score: '2 pts', desc: '10–75 % de tubes formés' },
      { score: '3 pts', desc: '< 10 % de tubes formés' },
    ],
  },
  {
    critere: '2. Pléomorphisme nucléaire [variation de taille et forme des noyaux]',
    scores: [
      { score: '1 pt', desc: 'Noyaux réguliers, petits, uniformes' },
      { score: '2 pts', desc: 'Variabilité modérée de taille et de forme' },
      { score: '3 pts', desc: 'Forte variabilité — noyaux vésiculeux, nucléoles proéminents' },
    ],
  },
  {
    critere: '3. Activité mitotique (comptée sur 10 HPF [High Power Field — champs à grossissement ×40])',
    scores: [
      { score: '1 pt', desc: '≤ 5 mitoses / 10 HPF [champs microscopiques ×40]' },
      { score: '2 pts', desc: '6–10 mitoses / 10 HPF' },
      { score: '3 pts', desc: '> 10 mitoses / 10 HPF' },
    ],
  },
];

const SBR_GRADES = [
  { grade: 'Grade I', score: '3–5 pts', diff: 'Bien différencié', risk: 'Bas', color: '#16A34A' },
  { grade: 'Grade II', score: '6–7 pts', diff: 'Modérément différencié', risk: 'Intermédiaire', color: '#F59E0B' },
  { grade: 'Grade III', score: '8–9 pts', diff: 'Peu différencié', risk: 'Élevé', color: '#EF4444' },
];

const IHC_RE_RP = [
  { seuil: 'Positif', val: '≥ 1 % de cellules tumorales marquées au niveau du noyau', note: 'Score H-score ou score d\'Allred utilisé selon le laboratoire' },
  { seuil: 'Négatif', val: '< 1 % de cellules marquées', note: 'Pas de bénéfice attendu de l\'hormonothérapie [traitement hormonal]' },
  { seuil: 'RE [Estrogènes] 1–9 %', val: 'Zone grise — comportement souvent proche du TNBC [Triple Négatif]', note: 'St-Gallen [Consensus 2023] : certains laboratoires classent RE 1–9 % comme RE négatif' },
];

const HER2_IHC = [
  { score: 'IHC [Immunohistochimie] 0', interp: 'HER2 négatif', detail: 'Absence de marquage membranaire', action: 'Pas de traitement anti-HER2 standard · peut être HER2-ultra-low' },
  { score: 'IHC 1+', interp: 'HER2 négatif (HER2-low)', detail: 'Marquage membranaire faible et incomplet (< 10 % des cellules)', action: 'HER2-low [faiblement exprimé] → éligible T-DXd [Trastuzumab déruxtécan] si métastatique' },
  { score: 'IHC 2+', interp: 'Équivoque [résultat intermédiaire]', detail: 'Marquage modéré complet ou fort incomplet', action: 'FISH [Hybridation Fluorescente In Situ] / CISH [Hybridation Chromogénique In Situ] obligatoire' },
  { score: 'IHC 3+', interp: 'HER2 positif', detail: 'Marquage fort et complet > 10 % des cellules tumorales', action: 'Traitement anti-HER2 indiqué : trastuzumab ± pertuzumab' },
];

const FISH_RESULTS = [
  { resultat: 'Ratio HER2/CEP17 [Centromère Chr.17] ≥ 2,0 ET copies HER2 ≥ 4 signaux/cellule', interp: 'HER2 amplifié → POSITIF' },
  { resultat: 'Ratio HER2/CEP17 ≥ 2,0 ET copies HER2 < 4 signaux/cellule', interp: 'HER2 amplifié → POSITIF (cas 1 selon ASCO/CAP [Collège des Pathologistes])' },
  { resultat: 'Ratio HER2/CEP17 < 2,0 ET copies HER2 ≥ 6 signaux/cellule', interp: 'ISH [Hybridation In Situ] dual — répéter IHC [Immunohistochimie] sur autre bloc' },
  { resultat: 'Ratio HER2/CEP17 < 2,0 ET copies HER2 < 4 signaux/cellule', interp: 'HER2 non amplifié → NÉGATIF' },
];

const KI67 = [
  { seuil: '< 14 %', interp: 'Bas — en faveur du sous-type Luminal A', impact: 'Chimiothérapie non recommandée si N0 [ganglions négatifs]' },
  { seuil: '14–19 %', interp: 'Intermédiaire — zone grise diagnostique', impact: 'Décision selon grade SBR [Scarff-Bloom-Richardson], N [ganglions], taille tumorale' },
  { seuil: '20–29 %', interp: 'Élevé — en faveur du sous-type Luminal B', impact: 'Chimiothérapie adjuvante recommandée' },
  { seuil: '≥ 30 %', interp: 'Très élevé — prolifération rapide', impact: 'NAC [Chimio Néoadjuvante] ou chimio adjuvante obligatoire' },
];

const TYPES_HISTO = [
  { type: 'Carcinome canalaire infiltrant de type NST [No Special Type — type non spécifique]', freq: '70–80 %', note: 'Type le plus fréquent — anciennement appelé carcinome canalaire infiltrant non autrement spécifié' },
  { type: 'Carcinome lobulaire infiltrant', freq: '5–15 %', note: 'Bilatéral dans 10–20 % des cas · IRM [Imagerie par Résonance Magnétique] indispensable' },
  { type: 'Carcinome mucineux [colloïde]', freq: '2–3 %', note: 'Pronostic favorable · souvent RE+ [Estrogènes+] · faible grade' },
  { type: 'Carcinome tubulaire', freq: '1–2 %', note: 'Excellent pronostic · N0 [ganglions négatifs] fréquent · grade I' },
  { type: 'Carcinome médullaire', freq: '1 %', note: 'Souvent TNBC [Triple Négatif] · associé à BRCA1 [gène de susceptibilité]' },
  { type: 'Carcinome métaplasique', freq: '< 1 %', note: 'TNBC [Triple Négatif] · mauvais pronostic · chimiorésistance relative' },
];

export default function AnatomopathologieScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const [open, setOpen] = useState<string | null>('sbr');
  const toggle = (id: string) => setOpen(p => p === id ? null : id);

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
          Anatomopathologie — Critères diagnostiques et pronostiques
        </Text>
        <Text style={[styles.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Classification OMS [Organisation Mondiale de la Santé] 2022 · Consensus St-Gallen 2023 · Recommandations SENOREF [Référentiel Marocain de Sénologie]
        </Text>
      </View>

      <Section id="sbr" title="Grade SBR [Scarff-Bloom-Richardson modifié] — Score histopronostique" color="#8B5CF6">
        <View style={[styles.infoBox, { backgroundColor: '#8B5CF610' }]}>
          <Text style={[styles.infoText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Chaque critère est coté de 1 à 3 points. Le total (3 à 9 points) détermine le grade.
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

      <Section id="re_rp" title="RE [Récepteurs aux Estrogènes] / RP [Récepteurs à la Progestérone]" color="#16A34A">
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

      <Section id="her2" title="Évaluation HER2 [Human Epidermal Growth Factor Receptor 2] — IHC et FISH/CISH" color="#7C3AED">
        <Text style={[styles.subHead, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>IHC [Immunohistochimie] — 1re intention</Text>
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
        <Text style={[styles.subHead, { color: colors.mutedForeground, fontFamily: 'Inter-Medium', marginTop: 10 }]}>FISH [Hybridation Fluorescente In Situ] / CISH [Hybridation Chromogénique] — si IHC 2+ équivoque</Text>
        {FISH_RESULTS.map(f => (
          <View key={f.resultat} style={[styles.fishRow, { borderBottomColor: colors.border }]}>
            <Text style={[styles.fishR, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{f.resultat}</Text>
            <Text style={[styles.fishI, { color: '#7C3AED', fontFamily: 'Inter-SemiBold' }]}>{f.interp}</Text>
          </View>
        ))}
      </Section>

      <Section id="ki67" title="Ki67 [Indice de Prolifération Cellulaire] — Marqueur de prolifération" color="#F59E0B">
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

      <Section id="types" title="Types histologiques (OMS [Organisation Mondiale de la Santé] 2022)" color="#0369A1">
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
          Le compte-rendu anatomopathologique doit inclure : type histologique, grade SBR [Scarff-Bloom-Richardson], RE/RP [Récepteurs Hormonaux] (% et intensité), HER2 (IHC [Immunohistochimie] ± FISH [Hybridation In Situ]), Ki67 [Prolifération], emboles vasculo-lymphatiques, marges chirurgicales.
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
