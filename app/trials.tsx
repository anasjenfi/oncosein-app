import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

type Trial = {
  id: string;
  name: string;
  year: string;
  phase: string;
  indication: string;
  keyResult: string;
  ebm: string;
};

type Category = {
  id: string;
  title: string;
  titleEn: string;
  color: string;
  icon: string;
  trials: Trial[];
};

const CATEGORIES: Category[] = [
  {
    id: 'tnbc',
    title: 'TNBC & Immunothérapie',
    titleEn: 'TNBC & Immunotherapy',
    color: '#EF4444',
    icon: 'shield-checkmark-outline',
    trials: [
      {
        id: 'keynote522',
        name: 'KEYNOTE-522',
        year: '2022',
        phase: 'Phase III',
        indication: 'TNBC stade II–III — Néoadjuvant + Adjuvant',
        keyResult: 'pCR 64,8 % vs 51,2 % placebo · EFS 3 ans 84,5 % vs 76,8 % · Bénéfice indépendant du statut PD-L1',
        ebm: 'ESMO Grade A — Standard de soins TNBC précoce haut risque',
      },
      {
        id: 'keynote355',
        name: 'KEYNOTE-355',
        year: '2021',
        phase: 'Phase III',
        indication: 'TNBC métastatique — 1ère ligne · PD-L1 CPS ≥ 10',
        keyResult: 'PFS 9,7 vs 5,6 mois (PD-L1+) · OS 23,0 vs 16,1 mois si CPS ≥ 10 · Pembrolizumab + nab-Pac ou Gem/Carbo',
        ebm: 'ESMO Grade A — Uniquement si PD-L1 CPS ≥ 10',
      },
      {
        id: 'impassion130',
        name: 'IMpassion130',
        year: '2019',
        phase: 'Phase III',
        indication: 'TNBC métastatique — 1ère ligne · Atézolizumab + nab-Paclitaxel',
        keyResult: 'PFS 7,2 vs 5,5 mois (PD-L1+) · OS non significatif en intention de traiter · IC 95 % sans bénéfice OS global',
        ebm: 'Résultat mixte — Remplacé par KEYNOTE-355 en pratique courante',
      },
      {
        id: 'createx',
        name: 'CREATE-X',
        year: '2017',
        phase: 'Phase III',
        indication: 'TNBC & HER2− avec résidu pathologique après NACT — Adjuvant',
        keyResult: 'DFS à 5 ans 69,8 % vs 56,1 % · OS 78,8 % vs 70,3 % · Capécitabine × 8 cycles après NACT',
        ebm: 'ESMO Grade A — Standard post-NACT si résidu tumoral TNBC/HER2−',
      },
    ],
  },
  {
    id: 'her2',
    title: 'HER2+ — Anti-HER2',
    titleEn: 'HER2+ — Anti-HER2',
    color: '#8B5CF6',
    icon: 'cellular-outline',
    trials: [
      {
        id: 'cleopatra',
        name: 'CLEOPATRA',
        year: '2015',
        phase: 'Phase III',
        indication: 'HER2+ métastatique — 1ère ligne · Pertuzumab + Trastuzumab + Docétaxel',
        keyResult: 'OS 56,5 vs 40,8 mois · PFS 18,7 vs 12,4 mois · Double blocage HER2 — gain OS 15,7 mois',
        ebm: 'ESMO Grade A — Standard 1ère ligne HER2+ métastatique',
      },
      {
        id: 'aphinity',
        name: 'APHINITY',
        year: '2017',
        phase: 'Phase III',
        indication: 'HER2+ précoce — Adjuvant · Pertuzumab + Trastuzumab + chimiothérapie',
        keyResult: 'iDFS à 6 ans 91,6 % vs 89,6 % · Bénéfice maximum si N+ · Faible impact si N0',
        ebm: 'ESMO Grade A — Indiqué si N+ ou haut risque',
      },
      {
        id: 'hera',
        name: 'HERA',
        year: '2006',
        phase: 'Phase III',
        indication: 'HER2+ précoce — Adjuvant · Trastuzumab 1 an vs 2 ans vs observation',
        keyResult: 'DFS à 4 ans 78,6 % vs 72,2 % (1 an vs observation) · 2 ans = pas de bénéfice supplémentaire vs 1 an',
        ebm: 'ESMO Grade A — Standard 12 mois Trastuzumab adjuvant',
      },
      {
        id: 'bcirg006',
        name: 'BCIRG-006',
        year: '2011',
        phase: 'Phase III',
        indication: 'HER2+ précoce — TCH vs AC-TH vs AC-T · Adjuvant',
        keyResult: 'TCH non inférieur à AC-TH en DFS · TCH : cardiotoxicité LVEF < AC-TH · Pas d\'anthracyclines si risque cardiaque',
        ebm: 'ESMO Grade A — TCH privilégié si LVEF limite ou risque cardiaque',
      },
      {
        id: 'emilia',
        name: 'EMILIA (TDM4450g)',
        year: '2013',
        phase: 'Phase III',
        indication: 'HER2+ métastatique — 2e ligne · T-DM1 vs Capécitabine + Lapatinib',
        keyResult: 'PFS 9,6 vs 6,4 mois · OS 30,9 vs 25,1 mois · T-DM1 [Trastuzumab-Emtansine] standard 2L avant T-DXd',
        ebm: 'ESMO Grade A — Supplanté par DESTINY-Breast03 pour la 2e ligne',
      },
      {
        id: 'katherine',
        name: 'KATHERINE',
        year: '2019',
        phase: 'Phase III',
        indication: 'HER2+ précoce avec résidu pathologique — Adjuvant · T-DM1 vs Trastuzumab',
        keyResult: 'iDFS à 3 ans 88,3 % vs 77,0 % · Réduction risque récidive/décès 50 % · T-DM1 × 14 cycles',
        ebm: 'ESMO Grade A — Standard si résidu tumoral après NACT HER2+',
      },
      {
        id: 'destinybreast03',
        name: 'DESTINY-Breast03',
        year: '2022',
        phase: 'Phase III',
        indication: 'HER2+ métastatique — 2e ligne · T-DXd vs T-DM1',
        keyResult: 'PFS 28,8 vs 6,8 mois · OS 52,6 vs 42,7 mois · ORR 79,7 % vs 34,2 % · T-DXd [Trastuzumab-Déruxtecan]',
        ebm: 'ESMO Grade A — Nouveau standard 2e ligne HER2+ métastatique',
      },
      {
        id: 'destinybreast04',
        name: 'DESTINY-Breast04',
        year: '2022',
        phase: 'Phase III',
        indication: 'HER2-low métastatique (IHC 1+ ou 2+/ISH−) — Après 1–2 lignes chimo',
        keyResult: 'PFS 9,9 vs 5,1 mois · OS 23,4 vs 16,8 mois · T-DXd — Nouveau concept HER2-low',
        ebm: 'ESMO Grade A — Définit HER2-low comme nouvelle catégorie thérapeutique',
      },
    ],
  },
  {
    id: 'luminal',
    title: 'Luminal — CDK4/6 & Hormonothérapie',
    titleEn: 'Luminal — CDK4/6 & Endocrine Therapy',
    color: '#16A34A',
    icon: 'leaf-outline',
    trials: [
      {
        id: 'paloma2',
        name: 'PALOMA-2',
        year: '2016',
        phase: 'Phase III',
        indication: 'RH+ HER2− métastatique post-ménopause — 1ère ligne · Palbociclib + Létrozole',
        keyResult: 'PFS 24,8 vs 14,5 mois · Palbociclib [Ibrance] 125 mg J1–21/28 · Standard 1L post-ménopause',
        ebm: 'ESMO Grade A — 1ère ligne Luminal métastatique post-ménopause',
      },
      {
        id: 'paloma3',
        name: 'PALOMA-3',
        year: '2016',
        phase: 'Phase III',
        indication: 'RH+ HER2− métastatique — Résistance hormonothérapie · Palbociclib + Fulvestrant',
        keyResult: 'PFS 9,5 vs 4,6 mois · Bénéfice maintenu pré et post-ménopause (+ suppression ovarienne)',
        ebm: 'ESMO Grade A — Résistance HT ou 2e ligne Luminal métastatique',
      },
      {
        id: 'monarch2',
        name: 'MONARCH-2',
        year: '2017',
        phase: 'Phase III',
        indication: 'RH+ HER2− métastatique — Abémaciclib + Fulvestrant · 1ère/2e ligne',
        keyResult: 'PFS 16,4 vs 9,3 mois · OS 46,7 vs 37,3 mois · Abémaciclib [Verzenio] 150 mg ×2/j continu',
        ebm: 'ESMO Grade A — Seul CDK4/6 avec bénéfice OS validé en 2e ligne',
      },
      {
        id: 'monarch3',
        name: 'MONARCH-3',
        year: '2017',
        phase: 'Phase III',
        indication: 'RH+ HER2− métastatique post-ménopause — 1ère ligne · Abémaciclib + AI',
        keyResult: 'PFS 28,2 vs 14,8 mois · OS HR 0,675 (immature) · Abémaciclib 150 mg ×2/j + Létrozole ou Anastrozole',
        ebm: 'ESMO Grade A — Alternative PALOMA-2 en 1ère ligne',
      },
      {
        id: 'monarche',
        name: 'monarchE',
        year: '2023',
        phase: 'Phase III',
        indication: 'RH+ HER2− précoce haut risque — Adjuvant · Abémaciclib × 2 ans + HT',
        keyResult: 'iDFS à 5 ans 83,6 % vs 76,0 % · Réduction rechute 30 % · Ki67 ≥ 20 % ou N ≥ 4 ou N1–3 + critères sup.',
        ebm: 'ESMO Grade A — Standard adjuvant Luminal B haut risque',
      },
      {
        id: 'monaleesa2',
        name: 'MONALEESA-2',
        year: '2016',
        phase: 'Phase III',
        indication: 'RH+ HER2− métastatique post-ménopause — 1ère ligne · Ribociclib + Létrozole',
        keyResult: 'PFS 25,3 vs 16,0 mois · OS HR 0,76 · Ribociclib [Kisqali] 600 mg J1–21/28',
        ebm: 'ESMO Grade A — 1ère ligne post-ménopause, alternative Palbociclib',
      },
      {
        id: 'monaleesa7',
        name: 'MONALEESA-7',
        year: '2019',
        phase: 'Phase III',
        indication: 'RH+ HER2− métastatique pré-ménopause — 1ère ligne · Ribociclib + Tamoxifène/AI + OAS',
        keyResult: 'PFS 23,8 vs 13,0 mois · OS 58,7 vs 48,0 mois · 1er CDK4/6 à montrer bénéfice OS en pré-ménopause',
        ebm: 'ESMO Grade A — Standard 1ère ligne pré-ménopause Luminal métastatique',
      },
      {
        id: 'monaleesa3',
        name: 'MONALEESA-3',
        year: '2018',
        phase: 'Phase III',
        indication: 'RH+ HER2− métastatique post-ménopause — 1ère/2e ligne · Ribociclib + Fulvestrant',
        keyResult: 'PFS 20,5 vs 12,8 mois · OS 53,7 vs 41,5 mois · Ribociclib + Fulvestrant — 1ère ou 2e ligne',
        ebm: 'ESMO Grade A — 2e ligne post-ménopause en résistance HT',
      },
    ],
  },
  {
    id: 'brca',
    title: 'BRCA / PARP Inhibiteurs',
    titleEn: 'BRCA / PARP Inhibitors',
    color: '#F59E0B',
    icon: 'dna-outline',
    trials: [
      {
        id: 'olympia',
        name: 'OLYMPIA',
        year: '2021',
        phase: 'Phase III',
        indication: 'BRCA1/2 germinal — HER2− haut risque — Adjuvant · Olaparib × 1 an',
        keyResult: 'iDFS à 3 ans 85,9 % vs 77,1 % · OS HR 0,68 · Olaparib [Lynparza] 300 mg ×2/j × 12 mois',
        ebm: 'ESMO Grade A — Standard adjuvant BRCA1/2 germinal haut risque',
      },
      {
        id: 'olympiad',
        name: 'OlympiAD',
        year: '2017',
        phase: 'Phase III',
        indication: 'BRCA1/2 germinal HER2− métastatique — Olaparib vs chimiothérapie standard',
        keyResult: 'PFS 7,0 vs 4,2 mois · ORR 59,9 % vs 28,8 % · Bénéfice maintenu TNBC et Luminal',
        ebm: 'ESMO Grade A — 1ère ligne métastatique BRCA1/2 germinal HER2−',
      },
      {
        id: 'embraca',
        name: 'EMBRACA',
        year: '2018',
        phase: 'Phase III',
        indication: 'BRCA1/2 germinal HER2− métastatique — Talazoparib vs chimiothérapie',
        keyResult: 'PFS 8,6 vs 5,6 mois · ORR 62,6 % vs 27,2 % · Talazoparib [Talzenna] 1 mg/j · Meilleure toxicité hémato',
        ebm: 'ESMO Grade A — Alternative Olaparib, particulièrement TNBC BRCA2',
      },
      {
        id: 'bylieve',
        name: 'BYLieve',
        year: '2020',
        phase: 'Phase II',
        indication: 'RH+ HER2− métastatique PIK3CA muté — Alpelisib + Fulvestrant',
        keyResult: 'CBR 61,4 % (cohorte A post-CDK4/6) · Alpelisib [Piqray] 300 mg/j — Hyperglycémie ++ (52 %)',
        ebm: 'ESMO Grade B — Après progression CDK4/6 si PIK3CA muté (test requis)',
      },
    ],
  },
];

function TrialCard({ trial, color }: { trial: Trial; color: string }) {
  const colors = useColors();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  return (
    <TouchableOpacity
      style={[styles.trialCard, { borderColor: color + '25', borderLeftColor: color, backgroundColor: colors.card }]}
      onPress={() => setOpen(o => !o)}
      activeOpacity={0.82}
    >
      <View style={styles.trialHeader}>
        <View style={styles.trialTitleRow}>
          <Text style={[styles.trialName, { color, fontFamily: 'Inter-Bold' }]}>{trial.name}</Text>
          <View style={[styles.trialBadge, { backgroundColor: color + '15' }]}>
            <Text style={[styles.trialBadgeText, { color, fontFamily: 'Inter-SemiBold' }]}>{trial.phase} · {trial.year}</Text>
          </View>
        </View>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={14} color={colors.mutedForeground} />
      </View>
      <Text style={[styles.trialInd, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{trial.indication}</Text>
      {open && (
        <>
          <View style={[styles.trialResultBox, { backgroundColor: color + '08' }]}>
            <Text style={[styles.trialResultLabel, { color, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.keyResults')}</Text>
            <Text style={[styles.trialResultText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{trial.keyResult}</Text>
          </View>
          <View style={styles.trialEbmRow}>
            <Ionicons name="checkmark-circle-outline" size={12} color={color} style={{ marginRight: 5, marginTop: 1 }} />
            <Text style={[styles.trialEbmText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{trial.ebm}</Text>
          </View>
        </>
      )}
    </TouchableOpacity>
  );
}

function CategorySection({ cat, lang }: { cat: Category; lang: string }) {
  const colors = useColors();
  const [open, setOpen] = useState(true);
  const title = lang === 'en' ? cat.titleEn : cat.title;
  return (
    <View style={styles.catSection}>
      <TouchableOpacity
        style={[styles.catHeader, { backgroundColor: cat.color + '12', borderColor: cat.color + '30' }]}
        onPress={() => setOpen(o => !o)}
        activeOpacity={0.8}
      >
        <View style={[styles.catIconWrap, { backgroundColor: cat.color + '20' }]}>
          <Ionicons name={cat.icon as any} size={16} color={cat.color} />
        </View>
        <Text style={[styles.catTitle, { color: cat.color, fontFamily: 'Inter-Bold' }]}>{title}</Text>
        <View style={[styles.catCount, { backgroundColor: cat.color + '20' }]}>
          <Text style={[styles.catCountText, { color: cat.color, fontFamily: 'Inter-SemiBold' }]}>{cat.trials.length}</Text>
        </View>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={14} color={cat.color} style={{ marginLeft: 8 }} />
      </TouchableOpacity>
      {open && (
        <View style={styles.catTrials}>
          {cat.trials.map(trial => (
            <TrialCard key={trial.id} trial={trial} color={cat.color} />
          ))}
        </View>
      )}
    </View>
  );
}

export default function TrialsScreen() {
  const colors = useColors();
  const router = useRouter();
  const { language } = useLanguage();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={[styles.headerTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
            {language === 'en' ? 'Clinical Trials' : 'Essais Cliniques'}
          </Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {language === 'en' ? 'Key pivotal trials in breast cancer' : 'Essais pivotaux — Cancer du sein'}
          </Text>
        </View>
        <View style={[styles.headerBadge, { backgroundColor: '#2563EB18' }]}>
          <Ionicons name="flask-outline" size={16} color="#2563EB" />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.tapHint, { backgroundColor: colors.primary + '10', borderColor: colors.primary + '30' }]}>
          <Ionicons name="information-circle-outline" size={13} color={colors.primary} style={{ marginRight: 6 }} />
          <Text style={[styles.tapHintText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {language === 'en' ? 'Tap on any trial to expand results and evidence level.' : 'Appuyez sur un essai pour afficher les résultats et le niveau de preuve.'}
          </Text>
        </View>

        {CATEGORIES.map(cat => (
          <CategorySection key={cat.id} cat={cat} lang={language} />
        ))}

        <View style={[styles.disclaimer, { backgroundColor: colors.warning + '12', borderColor: colors.warning + '40' }]}>
          <Ionicons name="warning-outline" size={13} color={colors.warning} style={{ marginRight: 8, marginTop: 1 }} />
          <Text style={[styles.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {language === 'en'
              ? 'Data summarized for clinical reference. Always verify with current ESMO/ASCO guidelines before treatment decisions.'
              : 'Données synthétisées à titre de référence clinique. Vérifiez toujours avec les recommandations ESMO/ASCO actuelles avant toute décision thérapeutique.'}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, paddingTop: 52, borderBottomWidth: 1 },
  backBtn: { marginRight: 12, padding: 4 },
  headerTitle: { fontSize: 17 },
  headerSub: { fontSize: 11, marginTop: 1 },
  headerBadge: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  scroll: { padding: 16, paddingBottom: 40 },
  tapHint: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 10, borderWidth: 1, marginBottom: 16 },
  tapHintText: { flex: 1, fontSize: 11, lineHeight: 16 },
  catSection: { marginBottom: 16 },
  catHeader: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  catIconWrap: { width: 30, height: 30, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  catTitle: { flex: 1, fontSize: 13 },
  catCount: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  catCountText: { fontSize: 11 },
  catTrials: { gap: 8 },
  trialCard: { borderRadius: 12, borderWidth: 1, borderLeftWidth: 3, padding: 12, marginBottom: 2 },
  trialHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 4 },
  trialTitleRow: { flex: 1, flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  trialName: { fontSize: 14 },
  trialBadge: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 8 },
  trialBadgeText: { fontSize: 10 },
  trialInd: { fontSize: 12, lineHeight: 18, marginBottom: 4 },
  trialResultBox: { borderRadius: 8, padding: 10, marginTop: 8, marginBottom: 6 },
  trialResultLabel: { fontSize: 11, marginBottom: 4 },
  trialResultText: { fontSize: 12, lineHeight: 18 },
  trialEbmRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 2 },
  trialEbmText: { flex: 1, fontSize: 11, lineHeight: 16 },
  disclaimer: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, borderWidth: 1, marginTop: 4 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
});
