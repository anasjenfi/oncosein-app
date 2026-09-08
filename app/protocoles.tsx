import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

const CHEMO_PROTOCOLS = [
  {
    id: 'act',
    name: 'AC-T [Adriamycine-Cyclophosphamide → Taxane]',
    indication: 'Référence adjuvant / néoadjuvant — tous sous-types hormonosensibles et TNBC [Triple Négatif]',
    color: '#EF4444',
    cycles: [
      { phase: 'Phase AC × 4 cycles (Jour 1 / toutes les 3 semaines)', detail: 'Doxorubicine [Adriamycine] 60 mg/m² Jour 1 + Cyclophosphamide 600 mg/m² Jour 1' },
      { phase: 'Phase T — Paclitaxel [Taxane] hebdomadaire × 12 (préféré si N+ [ganglions positifs])', detail: 'Paclitaxel 80 mg/m² par semaine × 12 semaines' },
      { phase: 'Phase T — Paclitaxel toutes les 3 semaines × 4 (alternative)', detail: 'Paclitaxel 175 mg/m² / 3 semaines × 4 cycles' },
    ],
    notes: [
      'G-CSF [Facteur de Stimulation des Colonies Granulocytaires] systématique si dose-dense AC-T toutes les 2 semaines (filgrastim ou pegfilgrastim)',
      'LVEF [Fraction d\'Éjection Ventriculaire Gauche] : surveillance par écho avant AC [anthracyclines] (cardiotoxique)',
      'Antiémétiques : sétron [antagoniste 5-HT3] + dexaméthasone + NK1 [antagoniste Neurokinine 1]',
    ],
  },
  {
    id: 'tc',
    name: 'TC × 4–6 [Docétaxel-Cyclophosphamide]',
    indication: 'Alternative sans anthracyclines — Luminal B HER2− [HER2 négatif], antécédent cardiaque, faible risque',
    color: '#F59E0B',
    cycles: [
      { phase: '4 à 6 cycles / 3 semaines', detail: 'Docétaxel [Taxane] 75 mg/m² Jour 1 + Cyclophosphamide 600 mg/m² Jour 1' },
    ],
    notes: [
      'Non inférieur à AC-T pour N0–N1 [ganglions négatifs ou 1–3 positifs] à faible risque (US Oncology Trial 9735)',
      'G-CSF [Facteur de Stimulation des Colonies Granulocytaires] recommandé dès le 1er cycle',
      'Pas de surveillance LVEF [Fraction d\'Éjection] obligatoire — moins cardiotoxique que les anthracyclines',
    ],
  },
  {
    id: 'tch',
    name: 'TCH [Taxane-Carboplatine-Herceptin] (TCbHP) × 6',
    indication: 'HER2+ [Human Epidermal Growth Factor Receptor 2 positif] — Premier choix néoadjuvant sans anthracyclines',
    color: '#8B5CF6',
    cycles: [
      { phase: '6 cycles / 3 semaines — protocole de référence HER2+', detail: 'Docétaxel 75 mg/m² + Carboplatine AUC [Aire Sous la Courbe] 6 + Trastuzumab [Herceptin] 8→6 mg/kg + Pertuzumab [Perjeta] 840→420 mg (dose fixe)' },
    ],
    notes: [
      'BCIRG-006 : non inférieur à AC-TH, moins cardiotoxique — recommandé si LVEF [Fraction d\'Éjection] limite',
      'Pertuzumab [double blocage HER2] : indiqué si stade II–III néoadjuvant',
      'Trastuzumab adjuvant : complète jusqu\'à 12 mois au total (durée standard — essai HERA)',
    ],
  },
  {
    id: 'fec',
    name: 'FEC-D [5-FU + Épirubicine + Cyclo → Docétaxel] (FEC × 3 → Docétaxel × 3)',
    indication: 'Alternative anthracyclines — Luminal B HER2−, TNBC [Triple Négatif], N+ [ganglions positifs]',
    color: '#DC2626',
    cycles: [
      { phase: 'FEC [5-FU + Épirubicine + Cyclophosphamide] × 3 — Jour 1 / 3 semaines', detail: '5-Fluoro-Uracile [5-FU] 500 mg/m² + Épirubicine 100 mg/m² + Cyclophosphamide 500 mg/m²' },
      { phase: 'Docétaxel [Taxane] × 3 — Jour 1 / 3 semaines (phase 2)', detail: 'Docétaxel 100 mg/m² + G-CSF [Facteur de Stimulation Granulocytaire] systématique' },
    ],
    notes: [
      'Épirubicine : moins cardiotoxique que la doxorubicine — dose cumulative max 900 mg/m²',
      'Essais PACS01 et collaborateurs européens confirment l\'efficacité de ce schéma séquentiel',
    ],
  },
  {
    id: 'kn522',
    name: 'KEYNOTE-522 — Pembrolizumab [anti-PD-1] + AC-T',
    indication: 'TNBC [Triple Négatif Breast Cancer] stade II–III — Standard ESMO [Société Européenne d\'Oncologie Médicale] 2023 Grade A',
    color: '#EF4444',
    cycles: [
      { phase: 'Néoadjuvant — Phase 1 × 4 cycles : Paclitaxel + Carboplatine + Pembrolizumab', detail: 'Pembrolizumab [Keytruda] 200 mg (dose fixe) + Carboplatine AUC [Aire Sous la Courbe] 5 + Paclitaxel 80 mg/m² hebdomadaire × 4 cycles (3 semaines)' },
      { phase: 'Néoadjuvant — Phase 2 × 4 cycles : AC + Pembrolizumab', detail: 'Pembrolizumab 200 mg + Doxorubicine [Adriamycine] 60 mg/m² + Cyclophosphamide 600 mg/m²' },
      { phase: 'Adjuvant — Pembrolizumab × 9 cycles (~ 1 an)', detail: 'Pembrolizumab [anti-PD-1] 200 mg toutes les 3 semaines × 9 cycles' },
    ],
    notes: [
      'pCR [Réponse Pathologique Complète] augmentée : 64,8 % vs 51,2 % placebo',
      'EFS [Survie Sans Événement] à 3 ans : 84,5 % vs 76,8 % — bénéfice maintenu quel que soit le statut PD-L1 [Ligand PD-1]',
      'Surveillance irAE [Effets Indésirables liés à l\'Immunothérapie] obligatoire : thyroïde, surrénales, pneumopathie interstitielle',
    ],
  },
];

const HT_PROTOCOLS = [
  { drug: 'Tamoxifène', dose: '20 mg/j par voie orale', indication: 'RH+ [Récepteurs Hormonaux+] préménopausée — 5 ans (extension à 10 ans si N+ [ganglions positifs])', note: 'Contre-indiqué en grossesse · Surveillance endomètre annuelle · Risque TVP [Thrombose Veineuse Profonde]' },
  { drug: 'Létrozole [Fémara]', dose: '2,5 mg/j par voie orale', indication: 'RH+ postménopausée — 5 ans (extension à 10 ans selon risque)', note: 'IA [Inhibiteur d\'Aromatase] non stéroïdien · DEXA [Densitométrie Osseuse] baseline · Bisphosphonate si T-score < −2,5' },
  { drug: 'Anastrozole [Arimidex]', dose: '1 mg/j par voie orale', indication: 'RH+ postménopausée — 5 ans (essai ATAC)', note: 'IA [Inhibiteur d\'Aromatase] non stéroïdien · Équivalent au létrozole · Arthralgies fréquentes' },
  { drug: 'Exémestane [Aromasine]', dose: '25 mg/j par voie orale', indication: 'RH+ postménopausée 2e ligne ou après tamoxifène', note: 'IA [Inhibiteur d\'Aromatase] stéroïdien — mécanisme différent, pas de résistance croisée complète' },
  { drug: 'Goséréline [Zoladex] — Analogue LHRH [Hormone de Libération des Gonadotrophines]', dose: '3,6 mg SC [Sous-Cutané] toutes les 4 semaines', indication: 'Suppression ovarienne chez la femme préménopausée + IA [Inhibiteur d\'Aromatase]', note: 'Essais TEXT/SOFT : supériorité de l\'ovarectomie chimique + IA vs tamoxifène seul si N+ [ganglions+]' },
];

const TARGETED = [
  { drug: 'Trastuzumab [Herceptin — anti-HER2]', dose: '8 mg/kg dose de charge → 6 mg/kg IV toutes les 3 semaines', indication: 'HER2+ [Human Epidermal Growth Factor Receptor 2 positif] adjuvant / néoadjuvant — 1 an', note: 'LVEF [Fraction d\'Éjection Ventriculaire Gauche] tous les 3 mois · Suspendre si LVEF < 50 % ou chute > 10 points symptomatique' },
  { drug: 'Pertuzumab [Perjeta — anti-HER2, double blocage]', dose: '840 mg dose de charge → 420 mg IV toutes les 3 semaines', indication: 'HER2+ stade II–III néoadjuvant · N+ [ganglions positifs] adjuvant (essai APHINITY)', note: 'APHINITY : bénéfice en DFS [Survie Sans Maladie] si N+ · Durée 1 an au total · Dose fixe indépendante du poids' },
  { drug: 'T-DM1 [Trastuzumab emtansine — Kadcyla — conjugué anticorps-médicament]', dose: '3,6 mg/kg IV toutes les 3 semaines', indication: 'Résidu tumoral HER2+ après NAC [Chimio Néoadjuvante] (essai KATHERINE — non-pCR [pas de réponse complète])', note: 'KATHERINE : réduction 50 % du risque de rechute vs trastuzumab · 14 cycles adjuvants · Thrombopénie fréquente' },
  { drug: 'T-DXd [Trastuzumab déruxtécan — Enhertu — conjugué anticorps-médicament]', dose: '5,4 mg/kg IV toutes les 3 semaines', indication: 'HER2+ rechute après ≥ 1 ligne anti-HER2 · HER2-low [HER2 faiblement exprimé] métastatique', note: 'DESTINY-Breast03/04 · Pneumopathie interstitielle [ILD] dans 10–15 % — surveillance respiratoire stricte' },
  { drug: 'Abemaciclib [Verzenio — CDK4/6i, Inhibiteur des Kinases CDK4/6]', dose: '150 mg × 2/j par voie orale', indication: 'RH+ [Récepteurs Hormonaux+] HER2− adjuvant si N+ [ganglions positifs] haut risque — 2 ans (essai monarchE)', note: 'EFS [Survie Sans Événement] bénéfice maintenu à 5 ans · Diarrhée dans 80 % → lopéramide préventif · NFS [Numération Formule Sanguine] mensuelle' },
  { drug: 'Olaparib [Lynparza — PARP-i, Inhibiteur de la PARP (Poly-ADP Ribose Polymérase)]', dose: '300 mg × 2/j par voie orale', indication: 'gBRCA1/2 [mutation BRCA Germinale] muté · RH+ ou TNBC haut risque — 1 an (essai OlympiA)', note: 'OlympiA : réduction de 42 % du risque de rechute · Test gBRCA systématique si éligible · NFS [Numération] mensuelle × 6 mois' },
  { drug: 'Pembrolizumab [Keytruda — anti-PD-1, immunothérapie]', dose: '200 mg IV toutes les 3 semaines (dose fixe)', indication: 'TNBC [Triple Négatif] néoadjuvant + adjuvant (KEYNOTE-522) · PD-L1 [Ligand PD-1] CPS [Combined Positive Score] ≥ 10 si métastatique', note: 'KEYNOTE-522 · irAE [Effets Indésirables liés à l\'Immunothérapie] : thyroïde, corticosurrénale, pneumopathie — surveillance obligatoire' },
];

export default function ProtocolesScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const [open, setOpen] = useState<string | null>('chemo');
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
      <View style={[styles.heroBadge, { backgroundColor: '#F59E0B12', borderColor: '#F59E0B30', borderWidth: 1 }]}>
        <Text style={[styles.heroText, { color: '#F59E0B', fontFamily: 'Inter-SemiBold' }]}>
          Protocoles thérapeutiques — Cancer du Sein
        </Text>
        <Text style={[styles.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          SENOREF [Référentiel Marocain] 2022 · NCCN [National Comprehensive Cancer Network] 2024 · ESMO [Société Européenne d\'Oncologie Médicale] 2023
        </Text>
      </View>

      <Section id="chemo" title="Chimiothérapie — Protocoles standards" color="#EF4444">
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

      <Section id="ht" title="Hormonothérapie — Cancers RH+ [Récepteurs Hormonaux positifs]" color="#16A34A">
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

      <Section id="targeted" title="Thérapies ciblées et Immunothérapie" color="#7C3AED">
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
          Les doses doivent être adaptées à la SC [Surface Corporelle — BSA], la fonction rénale [créatinine, clairance], hépatique [transaminases, bilirubine] et la tolérance individuelle. Toute prescription doit être validée en RCP [Réunion de Concertation Pluridisciplinaire] et conforme au référentiel local.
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
