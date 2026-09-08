import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

const SUBTYPES = [
  {
    id: 'lumA',
    label: 'Luminal A',
    color: '#16A34A',
    criteria: [
      'RE [Récepteurs aux Estrogènes] positif et/ou RP [Récepteurs à la Progestérone] positif (≥ 1 % de cellules marquées)',
      'HER2 [Human Epidermal Growth Factor Receptor 2] négatif — IHC [Immunohistochimie] 0 ou 1+, ou FISH [Hybridation Fluorescente In Situ] non amplifié',
      'Ki67 [Indice de Prolifération Cellulaire] bas : < 14 % (seuil SENOREF [Référentiel Marocain] / St-Gallen [Consensus International])',
      'Grade SBR [Scarff-Bloom-Richardson] I ou II',
      'RP [Récepteurs à la Progestérone] > 20 % : argument supplémentaire en faveur du sous-type Luminal A',
    ],
    treatment: [
      'Hormonothérapie 5 à 10 ans : traitement pivot du Luminal A',
      'Tamoxifène 20 mg/j si préménopausée (5 à 10 ans selon le risque)',
      'IA [Inhibiteur d\'Aromatase] (Létrozole, Anastrozole, Exémestane) si postménopausée',
      'Chimiothérapie : non recommandée si N0 [ganglions négatifs] et score génomique bas',
      'Oncotype DX : RS [Recurrence Score] < 26 → pas de chimio (essai TAILORX)',
      'CDK4/6i [Inhibiteur des Kinases CDK4/6] adjuvant si N2–N3 ou N1 à haut risque (essai monarchE)',
    ],
  },
  {
    id: 'lumBm',
    label: 'Luminal B HER2 négatif',
    color: '#F59E0B',
    criteria: [
      'RE [Récepteurs aux Estrogènes] positif et/ou RP [Récepteurs à la Progestérone] positif (≥ 1 %)',
      'HER2 [Récepteur HER2] négatif',
      'Ki67 [Indice de Prolifération] élevé : ≥ 20 % (ou 14–20 % avec grade SBR [Scarff-Bloom-Richardson] III)',
      'Grade SBR II ou III',
      'RP [Récepteurs à la Progestérone] faible (< 20 %) : facteur péjoratif supplémentaire',
    ],
    treatment: [
      'Chimiothérapie adjuvante recommandée : AC-T [Adriamycine-Cyclophosphamide → Taxane] ou TC [Docétaxel-Cyclophosphamide]',
      'Hormonothérapie 5 à 10 ans obligatoire (IA [Inhibiteur d\'Aromatase] ou tamoxifène)',
      'NAC [Chimio Néoadjuvante] si tumeur ≥ 2 cm ou N+ [ganglions positifs] — évalue la chimiosensibilité in vivo',
      'Si résidu tumoral après NAC : capécitabine × 8 cycles (essai CREATE-X)',
      'CDK4/6i [Inhibiteur CDK4/6] adjuvant si N+ haut risque — abemaciclib (essai monarchE)',
    ],
  },
  {
    id: 'lumBp',
    label: 'Luminal B HER2 positif',
    color: '#8B5CF6',
    criteria: [
      'RE [Récepteurs aux Estrogènes] positif et/ou RP [Récepteurs à la Progestérone] positif (≥ 1 %)',
      'HER2 [Human Epidermal Growth Factor Receptor 2] positif — IHC [Immunohistochimie] 3+ ou FISH [Hybridation In Situ] amplifié',
      'Ki67 [Indice de Prolifération] variable',
    ],
    treatment: [
      'Chimiothérapie + trastuzumab [anti-HER2] ± pertuzumab [double blocage HER2]',
      'NAC [Chimio Néoadjuvante] si stade II–III : TCbHP [Docétaxel-Carboplatine-Herceptin-Pertuzumab] ou AC → THP',
      'pCR [Réponse Pathologique Complète] → trastuzumab + pertuzumab adjuvant (1 an)',
      'Non-pCR [pas de réponse complète] → T-DM1 [Trastuzumab emtansine] × 14 cycles (essai KATHERINE)',
      'Hormonothérapie 5 à 10 ans obligatoire après chimio',
    ],
  },
  {
    id: 'her2',
    label: 'HER2 [Récepteur HER2] enrichi',
    color: '#7C3AED',
    criteria: [
      'RE [Récepteurs aux Estrogènes] négatif, RP [Récepteurs à la Progestérone] négatif',
      'HER2 [Human Epidermal Growth Factor Receptor 2] positif — IHC [Immunohistochimie] 3+ ou FISH [Hybridation In Situ] amplifié',
      'Sous-type le plus chimiosensible — taux de pCR [Réponse Complète] élevé sous traitement anti-HER2',
    ],
    treatment: [
      'Chimiothérapie + double blocage HER2 : trastuzumab [Herceptin] + pertuzumab [Perjeta]',
      'NAC [Chimio Néoadjuvante] systématique si stade ≥ IIA : TCbHP [Docétaxel-Carboplatine-Herceptin-Pertuzumab] × 6',
      'pCR [Réponse Complète] : trastuzumab + pertuzumab adjuvant × 1 an',
      'Non-pCR : T-DM1 [Trastuzumab emtansine] × 14 cycles (essai KATHERINE)',
      'T-DXd [Trastuzumab déruxtécan — Enhertu] si rechute après ≥ 1 ligne anti-HER2',
      'LVEF [Fraction d\'Éjection Ventriculaire Gauche] : surveillance trimestrielle obligatoire sous anti-HER2',
    ],
  },
  {
    id: 'tnbc',
    label: 'Triple Négatif — TNBC [Triple Negative Breast Cancer]',
    color: '#EF4444',
    criteria: [
      'RE [Récepteurs aux Estrogènes] négatif (< 1 % de cellules marquées)',
      'RP [Récepteurs à la Progestérone] négatif (< 1 %)',
      'HER2 [Récepteur HER2] négatif — IHC [Immunohistochimie] 0/1+ ou FISH [Hybridation In Situ] non amplifié',
      'Ki67 [Indice de Prolifération] souvent très élevé (> 30 %)',
      'Grade SBR [Scarff-Bloom-Richardson] III dans la majorité des cas',
    ],
    treatment: [
      'NAC [Chimio Néoadjuvante] : pembrolizumab [anti-PD-1] + carboplatine + AC-T [Adriamycine-Cyclo → Taxane] (essai KEYNOTE-522) — stades II–III',
      'pCR [Réponse Complète] : pembrolizumab × 9 cycles adjuvant (1 an)',
      'Non-pCR : capécitabine × 8 cycles (CREATE-X) ± olaparib [PARP-i, Inhibiteur PARP] si gBRCA+ [mutation BRCA germinale]',
      'Test gBRCA [BRCA Germinal] systématique chez toute patiente TNBC',
      'Olaparib [Inhibiteur PARP] 12 mois adjuvant si gBRCA+ haut risque (essai OlympiA)',
      'PD-L1 [Ligand PD-1] CPS [Combined Positive Score] ≥ 10 → pembrolizumab si maladie métastatique (essai KEYNOTE-355)',
    ],
  },
];

const GENOMIC_TESTS = [
  { test: 'Oncotype DX (RS [Recurrence Score])', indication: 'RH+ [Récepteurs Hormonaux+] HER2− N0–N1 · RS < 26 → pas de chimio (TAILORX / RxPONDER)', pays: 'USA/FR' },
  { test: 'MammaPrint (70 gènes)', indication: 'RH+ HER2− N0–N1 · Faible risque génomique → pas de chimio (essai MINDACT)', pays: 'EU' },
  { test: 'Prosigna (PAM50 [Panel 50 gènes])', indication: 'Classification moléculaire intrinsèque · score ROR [Risk of Recurrence]', pays: 'EU/USA' },
  { test: 'EndoPredict (score EPclin [EndoPredict Clinique])', indication: 'RH+ HER2− · combinaison score EP + paramètres cliniques', pays: 'EU' },
];

const HER2_LOW = [
  'HER2-low [HER2 faiblement exprimé] = IHC [Immunohistochimie] 1+ ou IHC 2+ avec FISH [Hybridation In Situ] non amplifié',
  'T-DXd [Trastuzumab déruxtécan — Enhertu] : doublement de la survie vs chimiothérapie standard (essai DESTINY-Breast04)',
  'Reconnu comme catégorie thérapeutique distincte par ESMO [Société Européenne d\'Oncologie Médicale] depuis 2023',
  'À reclasser systématiquement sur la biopsie de rechute métastatique — le statut HER2-low peut changer',
];

export default function SousTypesScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const [open, setOpen] = useState<string | null>('lumA');
  const toggle = (id: string) => setOpen(p => p === id ? null : id);

  return (
    <ScrollView style={[styles.root, { backgroundColor: colors.background }]} contentContainerStyle={styles.scroll}>
      <View style={[styles.heroBadge, { backgroundColor: '#D64E7B12', borderColor: '#D64E7B30', borderWidth: 1 }]}>
        <Text style={[styles.heroText, { color: '#D64E7B', fontFamily: 'Inter-SemiBold' }]}>
          Classification moléculaire par IHC [Immunohistochimie] — Consensus St-Gallen [Conférence Internationale] 2023
        </Text>
        <Text style={[styles.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          RE [Estrogènes], RP [Progestérone], HER2 [Récepteur HER2], Ki67 [Prolifération] : 4 marqueurs définissent le sous-type et guident le traitement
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
              <Text style={[styles.subHead, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>CRITÈRES IHC [IMMUNOHISTOCHIMIE]</Text>
              {st.criteria.map((c, i) => (
                <View key={i} style={styles.bullet}>
                  <View style={[styles.dot, { backgroundColor: st.color }]} />
                  <Text style={[styles.bulletText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{c}</Text>
                </View>
              ))}
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              <Text style={[styles.subHead, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>STRATÉGIE THÉRAPEUTIQUE</Text>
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
        <Text style={[styles.sectionTitle, { color: '#0369A1', fontFamily: 'Inter-Bold' }]}>HER2-Low [HER2 Faiblement Exprimé] — Nouvelle entité ESMO [Société Européenne d\'Oncologie Médicale] 2023</Text>
        {HER2_LOW.map((t, i) => (
          <View key={i} style={styles.bullet}>
            <View style={[styles.dot, { backgroundColor: '#0369A1' }]} />
            <Text style={[styles.bulletText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{t}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: '#7C3AED', fontFamily: 'Inter-Bold' }]}>Tests génomiques (si disponibles)</Text>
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
