import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack, useRouter } from 'expo-router';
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

type Option<T extends string> = { value: T; label: string };

function RadioGroup<T extends string>({
  label,
  sublabel,
  options,
  value,
  onChange,
  colors,
  accent,
}: {
  label: string;
  sublabel?: string;
  options: Option<T>[];
  value: T | null;
  onChange: (v: T) => void;
  colors: ReturnType<typeof useColors>;
  accent?: string;
}) {
  const a = accent ?? colors.primary;
  return (
    <View style={{ marginBottom: 18 }}>
      <Text style={[rg.label, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>
        {label}
      </Text>
      {sublabel && (
        <Text style={[rg.sublabel, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {sublabel}
        </Text>
      )}
      <View style={rg.row}>
        {options.map((o) => {
          const sel = value === o.value;
          return (
            <TouchableOpacity
              key={o.value}
              style={[rg.btn, { borderColor: sel ? a : colors.border, backgroundColor: sel ? a + '18' : colors.card }]}
              onPress={() => { Haptics.selectionAsync(); onChange(o.value); }}
              activeOpacity={0.75}
            >
              <Text style={[rg.btnText, { color: sel ? a : colors.mutedForeground, fontFamily: sel ? 'Inter-SemiBold' : 'Inter-Regular' }]}>
                {o.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const rg = StyleSheet.create({
  label: { fontSize: 12, letterSpacing: 0.4, marginBottom: 4, textTransform: 'uppercase' },
  sublabel: { fontSize: 11, marginBottom: 8, lineHeight: 16 },
  row: { flexDirection: 'row', flexWrap: 'wrap' },
  btn: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10, borderWidth: 1.5, marginRight: 8, marginBottom: 8 },
  btnText: { fontSize: 13 },
});

const ACCENT = '#0EA5E9';

type Her2Cat = 'her2pos' | 'her2low' | 'her2neg';
type Line = 'first' | 'second' | 'third_plus';
type PriorPertu = 'yes' | 'no';
type PriorTdxd = 'yes' | 'no';
type PriorTdm1 = 'yes' | 'no';
type PriorTucatinib = 'yes' | 'no';
type BrainMets = 'yes' | 'no_or_stable';
type RhStatus = 'positive' | 'negative';

interface RegimenCard {
  name: string;
  components: string;
  dose: string;
  trial: string;
  pfsBenefit: string;
  osBenefit?: string;
  keyToxicity: string;
  monitoring: string[];
  color: string;
  preferred?: boolean;
  note?: string;
}

interface CalcResult {
  title: string;
  subtitle: string;
  color: string;
  regimens?: RegimenCard[];
  items?: string[];
  contextNote?: string;
  evidence?: string;
  warning?: string;
  isIneligible?: boolean;
}

function firstLineHer2Pos(brainMets: BrainMets, rh: RhStatus | null): RegimenCard[] {
  const cards: RegimenCard[] = [
    {
      name: 'Pertuzumab + Trastuzumab + Docétaxel',
      components: 'Double blocage HER2 + taxane — standard mondial',
      dose: 'Pertuzumab 840 mg loading → 420 mg Q3W · Trastuzumab 8 mg/kg → 6 mg/kg Q3W · Docétaxel 75–100 mg/m² Q3W',
      trial: 'CLEOPATRA',
      pfsBenefit: 'PFS HR 0,62 (18,7 vs 12,4 mois)',
      osBenefit: 'OS HR 0,68 — 57,1 vs 40,8 mois · Δ OS +16,3 mois',
      keyToxicity: 'Diarrhée (P+T), neutropénie (docétaxel), alopécie',
      monitoring: [
        'FEVG : ETT avant initiation · puis Q3 mois',
        'NFS avant chaque cycle — dose hold si PNN < 1 500/μL',
        'Diarrhée : lopéramide préventif sous pertuzumab',
        'Durée docétaxel : 6–8 cycles → puis pertuzumab + trastuzumab maintenance',
      ],
      color: '#0EA5E9',
      preferred: true,
    },
  ];

  if (rh === 'positive') {
    cards.push({
      name: 'Pertuzumab + Trastuzumab + Paclitaxel hebdomadaire',
      components: 'Alternative au docétaxel — profil toxicité favorable',
      dose: 'Pertuzumab 840 mg → 420 mg Q3W · Trastuzumab 8 → 6 mg/kg Q3W · Paclitaxel 80 mg/m² J1/J8/J15 Q4W',
      trial: 'PERUSE (cohorte paclitaxel)',
      pfsBenefit: 'PFS médiane 23,0 mois (données observationnelles)',
      keyToxicity: 'Neuropathie périphérique (paclitaxel), diarrhée (P+T)',
      monitoring: [
        'FEVG Q3 mois',
        'Neuropathie : évaluation clinique chaque cycle — dose réduite si gr ≥ 2',
        'NFS hebdomadaire cycle 1 puis J1 chaque cycle',
      ],
      color: '#3B82F6',
      note: 'Option si intolérance docétaxel ou neuropathie préexistante légère',
    });
  }

  if (brainMets === 'yes') {
    cards.push({
      name: 'Tucatinib + Trastuzumab + Capécitabine',
      components: 'Activité intracrânienne démontrée — HER2CLIMB',
      dose: 'Tucatinib 300 mg × 2/j continu · Trastuzumab 8 → 6 mg/kg Q3W · Capécitabine 1 000 mg/m² × 2/j J1–J14 Q3W',
      trial: 'HER2CLIMB (sous-groupe brain mets)',
      pfsBenefit: 'PFS HR 0,48 dans sous-groupe métastases cérébrales',
      osBenefit: 'OS HR 0,58 (p = 0,005) en brain mets actives ou stables',
      keyToxicity: 'Diarrhée (tucatinib), HFS (capécitabine), hépatotoxicité',
      monitoring: [
        'ASAT/ALAT avant chaque cycle (hépatotoxicité grade 3 : 5 %)',
        'Bilan hépatique hebdomadaire cycles 1–2 puis J1 cycles suivants',
        'Diarrhée grade ≥ 2 : lopéramide → réduire dose tucatinib',
        'IRM cérébrale à M3 pour évaluer réponse intracrânienne',
      ],
      color: '#8B5CF6',
      note: 'A considérer en priorité si métastases cérébrales actives ou symptomatiques',
    });
  }

  return cards;
}

function secondLineHer2Pos(priorPertu: PriorPertu, brainMets: BrainMets): RegimenCard[] {
  return [
    {
      name: 'Trastuzumab Déruxtécan (T-DXd)',
      components: 'ADC HER2 — DESTINY-Breast03 · Supérieur à T-DM1',
      dose: 'T-DXd 5,4 mg/kg IV Q3W · Pas d\'ajustement BSA — mg/kg poids réel',
      trial: 'DESTINY-Breast03',
      pfsBenefit: 'PFS HR 0,28 (28,8 vs 6,8 mois) — bénéfice exceptionnel',
      osBenefit: 'OS HR 0,64 (p = 0,0037) — mise à jour 2023',
      keyToxicity: 'Pneumopathie interstitielle (ILD) grade ≥ 2 : 10,5 % · Nausées, neutropénie',
      monitoring: [
        'ILD : TDM thorax si dyspnée ou toux — tout grade ILD → traitement spécifique',
        '  · Grade 1 asymptomatique : surveillance rapprochée — poursuivre',
        '  · Grade 2 : interrompre + corticoïdes ≥ 1 mg/kg/j méthylprednisolone',
        '  · Grade 3–4 : arrêt définitif',
        'NFS avant chaque cycle · ASAT/ALAT · bilan hépatique',
        'Nausées : antiémétique prophylactique systématique (5HT3 + dexa)',
      ],
      color: '#0EA5E9',
      preferred: true,
    },
    {
      name: 'T-DM1 (Trastuzumab Emtansine)',
      components: 'ADC HER2 — EMILIA · Option si T-DXd non disponible',
      dose: 'T-DM1 3,6 mg/kg IV Q3W · 14 cycles (métastatique : jusqu\'à progression)',
      trial: 'EMILIA',
      pfsBenefit: 'PFS HR 0,65 (9,6 vs 6,4 mois)',
      osBenefit: 'OS HR 0,68 — 30,9 vs 25,1 mois',
      keyToxicity: 'Thrombocytopénie (grade 3-4 : 13 %), hépatotoxicité, neuropathie',
      monitoring: [
        'NFS avant chaque cycle — dose hold si Plaquettes < 75 000/μL',
        'ASAT/ALAT avant chaque cycle — réduire si grade ≥ 2',
        'FEVG : ETT Q3 mois',
        'Neuropathie périphérique : évaluation chaque cycle',
        'Réduction dose : 3,0 → 2,4 mg/kg',
      ],
      color: '#8B5CF6',
      note: 'Alternative si T-DXd non disponible ou contre-indiqué (ILD préexistante)',
    },
    ...(brainMets === 'yes' ? [{
      name: 'Tucatinib + Trastuzumab + Capécitabine',
      components: 'Activité cérébrale démontrée — à considérer en priorité si brain mets',
      dose: 'Tucatinib 300 mg × 2/j continu · Trastuzumab 6 mg/kg Q3W · Capécitabine 1 000 mg/m² × 2/j J1–14',
      trial: 'HER2CLIMB',
      pfsBenefit: 'PFS HR 0,54 (7,8 vs 5,6 mois)',
      osBenefit: 'OS HR 0,66 (p = 0,005) — 21,9 vs 17,4 mois',
      keyToxicity: 'Diarrhée (tucatinib), HFS (capécitabine), hépatotoxicité',
      monitoring: [
        'ASAT/ALAT hebdomadaire cycles 1–2 puis J1 chaque cycle',
        'Diarrhée grade ≥ 2 → réduire tucatinib palier −1 (250 mg bid) puis 200 mg bid',
        'IRM cérébrale Q2–3 mois pour suivi réponse intracrânienne',
      ],
      color: '#EC4899',
      preferred: true,
      note: 'PRÉFÉRÉ EN BRAIN METS — traversée BHE documentée',
    } as RegimenCard] : []),
  ];
}

function thirdPlusLineHer2Pos(
  priorTdxd: PriorTdxd,
  priorTdm1: PriorTdm1,
  priorTucatinib: PriorTucatinib,
  brainMets: BrainMets,
): RegimenCard[] {
  const cards: RegimenCard[] = [];

  if (priorTdxd === 'no') {
    cards.push({
      name: 'Trastuzumab Déruxtécan (T-DXd)',
      components: 'ADC HER2 — DESTINY-Breast03 · Si non encore utilisé',
      dose: 'T-DXd 5,4 mg/kg IV Q3W',
      trial: 'DESTINY-Breast03',
      pfsBenefit: 'PFS HR 0,28 vs T-DM1',
      osBenefit: 'OS HR 0,64 — à utiliser dès que possible',
      keyToxicity: 'ILD grade ≥ 2 : 10,5 % — surveillance pulmonaire obligatoire',
      monitoring: [
        'TDM thorax si toute dyspnée ou toux inexpliquée',
        'Grade ≥ 2 ILD : interrompre + corticoïdes 1 mg/kg/j',
        'NFS + bilan hépatique avant chaque cycle',
      ],
      color: '#0EA5E9',
      preferred: true,
    });
  }

  if (priorTucatinib === 'no') {
    cards.push({
      name: 'Tucatinib + Trastuzumab + Capécitabine',
      components: 'TKI HER2 + double blocage — HER2CLIMB',
      dose: 'Tucatinib 300 mg × 2/j · Trastuzumab 6 mg/kg Q3W · Capécitabine 1 000 mg/m² × 2/j J1–14',
      trial: 'HER2CLIMB',
      pfsBenefit: 'PFS HR 0,54 (7,8 vs 5,6 mois)',
      osBenefit: 'OS HR 0,66 (21,9 vs 17,4 mois)',
      keyToxicity: 'Diarrhée (41 % grade 3), HFS, hépatotoxicité',
      monitoring: [
        'ASAT/ALAT hebdomadaire cycles 1–2 puis J1 chaque cycle',
        'Diarrhée — lopéramide + réduction dose tucatinib si nécessaire',
        brainMets === 'yes' ? 'IRM cérébrale Q2–3 mois — activité intracrânienne maintenue' : 'NFS J1 chaque cycle',
      ],
      color: '#EC4899',
      ...(brainMets === 'yes' ? { preferred: true, note: 'PRÉFÉRÉ — traversée BHE documentée' } : {}),
    });
  }

  cards.push({
    name: 'Nératinib + Capécitabine',
    components: 'TKI HER2 pan-HER irréversible — NALA',
    dose: 'Nératinib 240 mg/j continu · Capécitabine 750 mg/m² × 2/j J1–14 Q3W',
    trial: 'NALA',
    pfsBenefit: 'PFS HR 0,76 (8,8 vs 6,6 mois) vs lapatinib + capécitabine',
    osBenefit: 'OS non significatif — contrôle SNC amélioré',
    keyToxicity: 'Diarrhée sévère (grade 3 : 24 %) — prophylaxie lopéramide obligatoire',
    monitoring: [
      'Lopéramide prophylactique semaines 1–2 (4 mg × 4/j pendant 14j)',
      'ASAT/ALAT avant initiation et chaque cycle',
      'Diarrhée grade ≥ 2 persistante : réduire nératinib (200 → 160 → 120 mg/j)',
    ],
    color: '#F59E0B',
  });

  cards.push({
    name: 'Lapatinib + Capécitabine',
    components: 'TKI HER2 — option après progression multi-lignes',
    dose: 'Lapatinib 1 250 mg/j continu · Capécitabine 2 000 mg/m²/j J1–14 Q3W',
    trial: 'EGF100151',
    pfsBenefit: 'PFS HR 0,49 (6,2 vs 4,3 mois) vs capécitabine seule',
    keyToxicity: 'Diarrhée, rash acnéiforme, HFS (capécitabine)',
    monitoring: [
      'FEVG : ETT avant initiation et Q3 mois',
      'NFS + bilan hépatique avant chaque cycle',
      'Diarrhée : lopéramide dès première selle molle',
    ],
    color: '#6B7280',
    note: 'Option en l\'absence d\'alternatives — activité modeste en setting multi-traité',
  });

  return cards;
}

function computeResult(
  her2Cat: Her2Cat | null,
  line: Line | null,
  priorPertu: PriorPertu | null,
  priorTdxd: PriorTdxd | null,
  priorTdm1: PriorTdm1 | null,
  priorTucatinib: PriorTucatinib | null,
  brainMets: BrainMets | null,
  rh: RhStatus | null,
): CalcResult | null {
  if (!her2Cat) return null;

  if (her2Cat === 'her2neg') {
    return {
      title: 'HER2− — Anti-HER2 non indiqué',
      subtitle: 'Les thérapies anti-HER2 ne sont pas indiquées en HER2 négatif (IHC 0)',
      color: '#6B7280',
      isIneligible: true,
      items: [
        'RH+ → CDK4/6 inhibiteur + hormonothérapie (MONALEESA/MONARCH)',
        'Triple Négatif → Chimiothérapie ± Pembrolizumab (KEYNOTE-355 si PD-L1 CPS ≥ 10)',
        'gBRCA+ → Olaparib ou Talazoparib (OlympiAD / EMBRACA)',
        'TN 2ème ligne → Sacituzumab govitecan (ASCENT, OS HR 0,59)',
      ],
      evidence: 'Absence d\'indication anti-HER2 en HER2 IHC 0',
    };
  }

  if (her2Cat === 'her2low') {
    return {
      title: 'HER2-Low — T-DXd (DESTINY-Breast04)',
      subtitle: 'IHC 1+ ou IHC 2+ FISH− — T-DXd approuvé FDA/EMA en HER2-low après 1 ligne de chimo',
      color: '#0EA5E9',
      regimens: [
        {
          name: 'Trastuzumab Déruxtécan (T-DXd)',
          components: 'ADC HER2 — DESTINY-Breast04 · Standard HER2-low',
          dose: 'T-DXd 5,4 mg/kg IV Q3W',
          trial: 'DESTINY-Breast04',
          pfsBenefit: rh === 'positive'
            ? 'PFS HR 0,51 (10,1 vs 5,4 mois) — cohorte RH+'
            : 'PFS HR 0,46 (8,5 vs 2,9 mois) — cohorte RH−',
          osBenefit: rh === 'positive'
            ? 'OS HR 0,64 (23,9 vs 17,5 mois) — cohorte RH+'
            : 'OS HR 0,46 (18,2 vs 8,3 mois) — cohorte RH−',
          keyToxicity: 'ILD grade ≥ 2 : 12,1 % · Nausées, neutropénie, fatigue',
          monitoring: [
            'ILD — risque le plus critique : TDM thorax si dyspnée ou toux inexpliquée',
            '  · Grade 1 : surveillance rapprochée sans interruption',
            '  · Grade 2 : interrompre + méthylprednisolone 1 mg/kg/j → progressivement dégressif',
            '  · Grade ≥ 3 : arrêt définitif',
            'NFS + bilan hépatique + créatinine avant chaque cycle',
            'Antiémétique prophylactique obligatoire (emetogenicité modérée à élevée)',
            'Eviter IMP3A4 forts (kétoconazole, clarithromycine)',
          ],
          color: '#0EA5E9',
          preferred: true,
        },
      ],
      contextNote: 'HER2-low : entité redéfinie par DESTINY-Breast04 (Modi, NEJM 2022). Le taux IHC 2+ FISH- représente ~40 % des cancers du sein. Confirmer le statut HER2-low sur la biopsie la plus récente.',
      evidence: 'DESTINY-Breast04 — Modi et al., NEJM 2022 · AMM EMA août 2023',
    };
  }

  if (!line || !brainMets || !rh) return null;

  if (line === 'first') {
    const regimens = firstLineHer2Pos(brainMets, rh);
    return {
      title: 'HER2+ Métastatique — 1ère Ligne',
      subtitle: 'Double blocage HER2 + taxane · Standard CLEOPATRA · OS +16 mois',
      color: ACCENT,
      regimens,
      evidence: 'CLEOPATRA (Swain, NEJM 2015) · PERUSE · HER2CLIMB (Murthy, NEJM 2020)',
    };
  }

  if (line === 'second') {
    if (!priorPertu) return null;
    const regimens = secondLineHer2Pos(priorPertu, brainMets);
    return {
      title: 'HER2+ Métastatique — 2ème Ligne',
      subtitle: 'T-DXd préféré (DESTINY-Breast03, PFS HR 0,28) · Tucatinib si brain mets actives',
      color: ACCENT,
      regimens,
      contextNote: brainMets === 'yes'
        ? 'Métastases cérébrales actives détectées — Tucatinib a démontré un bénéfice OS dans cette population (HER2CLIMB, OS HR 0,58 brain mets)'
        : undefined,
      evidence: 'DESTINY-Breast03 (Cortés, NEJM 2022) · EMILIA (Verma, NEJM 2012) · HER2CLIMB (Murthy, NEJM 2020)',
    };
  }

  if (!priorTdxd || !priorTdm1 || !priorTucatinib) return null;
  const regimens = thirdPlusLineHer2Pos(priorTdxd, priorTdm1, priorTucatinib, brainMets);
  return {
    title: 'HER2+ Métastatique — 3ème Ligne et au-delà',
    subtitle: 'Séquence selon traitements antérieurs · Continuer anti-HER2 au-delà de la progression',
    color: ACCENT,
    regimens,
    contextNote: 'Principe fondamental : maintenir le blocage HER2 à chaque ligne. Changer le partenaire de chimiothérapie ou du TKI, pas le blocage HER2.',
    evidence: 'HER2CLIMB (Murthy, NEJM 2020) · NALA (Saura, JCO 2020) · EGF100151',
    warning: priorTdxd === 'yes' && priorTdm1 === 'yes' && priorTucatinib === 'yes'
      ? 'Tous les agents anti-HER2 standards utilisés — discuter essai clinique ou chimiothérapie seule'
      : undefined,
  };
}

export default function Her2MetastaticCalculator() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [her2Cat, setHer2Cat] = useState<Her2Cat | null>(null);
  const [rh, setRh] = useState<RhStatus | null>(null);
  const [line, setLine] = useState<Line | null>(null);
  const [priorPertu, setPriorPertu] = useState<PriorPertu | null>(null);
  const [priorTdxd, setPriorTdxd] = useState<PriorTdxd | null>(null);
  const [priorTdm1, setPriorTdm1] = useState<PriorTdm1 | null>(null);
  const [priorTucatinib, setPriorTucatinib] = useState<PriorTucatinib | null>(null);
  const [brainMets, setBrainMets] = useState<BrainMets | null>(null);

  const result = computeResult(her2Cat, line, priorPertu, priorTdxd, priorTdm1, priorTucatinib, brainMets, rh);

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const showRh = her2Cat !== null && her2Cat !== 'her2neg';
  const showLine = showRh && rh !== null && her2Cat === 'her2pos';
  const showBrainMets = showLine && line !== null;
  const showPriorPertu = showBrainMets && brainMets !== null && line === 'second';
  const showPriorTdxd = showBrainMets && brainMets !== null && line === 'third_plus';
  const showPriorTdm1 = showPriorTdxd;
  const showPriorTucatinib = showPriorTdxd;

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.her2Metastatic'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: ACCENT,
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text },
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        contentContainerStyle={[s.scroll, { paddingTop: Platform.OS === 'web' ? topPad + 16 : 16, paddingBottom: bottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[s.heroCard, { backgroundColor: ACCENT + '10', borderColor: ACCENT + '30' }]}>
          <View style={[s.heroIconWrap, { backgroundColor: ACCENT }]}>
            <Ionicons name="flash-outline" size={22} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              {t('toolScreens.her2HeroTitle')}
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('toolScreens.her2HeroSub')}
            </Text>
          </View>
        </View>

        <View style={s.statsRow}>
          {[
            { label: 'CLEOPATRA OS', value: '+16 mois', sub: 'Pertuz+Tras+Doc', color: ACCENT },
            { label: 'DESTINY-B03 PFS', value: 'HR 0,28', sub: 'T-DXd vs T-DM1', color: '#22C55E' },
            { label: 'HER2CLIMB OS', value: 'HR 0,66', sub: 'Tucatinib', color: '#EC4899' },
          ].map((stat, i) => (
            <View key={i} style={[s.statCard, { backgroundColor: colors.card, borderColor: colors.border, marginRight: i < 2 ? 8 : 0 }]}>
              <Text style={[s.statValue, { color: stat.color, fontFamily: 'Inter-Bold' }]}>{stat.value}</Text>
              <Text style={[s.statLabel, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{stat.label}</Text>
              <Text style={[s.statSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{stat.sub}</Text>
            </View>
          ))}
        </View>

        <View style={[s.formCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.formTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
            {t('toolScreens.her2ProfileLabel')}
          </Text>

          <RadioGroup
            label={t('toolScreens.her2StatusLabel')}
            sublabel="Réévaluer sur biopsie métastatique si possible — discordance tissu primitif / métastase possible"
            options={[
              { value: 'her2pos' as Her2Cat, label: 'HER2+ (IHC 3+ ou FISH+)' },
              { value: 'her2low' as Her2Cat, label: 'HER2-Low (IHC 1+ ou IHC 2+ FISH−)' },
              { value: 'her2neg' as Her2Cat, label: 'HER2− (IHC 0)' },
            ]}
            value={her2Cat}
            onChange={setHer2Cat}
            colors={colors}
            accent={ACCENT}
          />

          {showRh && (
            <RadioGroup
              label={t('toolScreens.her2RhLabel')}
              options={[
                { value: 'positive' as RhStatus, label: 'RH+ (RE+ et/ou RP+)' },
                { value: 'negative' as RhStatus, label: 'RH−' },
              ]}
              value={rh}
              onChange={setRh}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showLine && (
            <RadioGroup
              label={t('toolScreens.her2LineLabel')}
              options={[
                { value: 'first' as Line, label: '1ère ligne métastatique' },
                { value: 'second' as Line, label: '2ème ligne' },
                { value: 'third_plus' as Line, label: '3ème ligne et au-delà' },
              ]}
              value={line}
              onChange={setLine}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showBrainMets && (
            <RadioGroup
              label={t('toolScreens.her2BrainMets')}
              sublabel="Actives = non traitées ou en progression après radiothérapie"
              options={[
                { value: 'yes' as BrainMets, label: t('toolScreens.her2BrainMetsYes') },
                { value: 'no_or_stable' as BrainMets, label: t('toolScreens.her2BrainMetsNo') },
              ]}
              value={brainMets}
              onChange={setBrainMets}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showPriorPertu && (
            <RadioGroup
              label={t('toolScreens.her2PriorPertuzumab')}
              options={[
                { value: 'yes' as PriorPertu, label: 'Oui (CLEOPATRA-like)' },
                { value: 'no' as PriorPertu, label: 'Non (ex : trastuzumab seul)' },
              ]}
              value={priorPertu}
              onChange={setPriorPertu}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showPriorTdxd && (
            <RadioGroup
              label="T-DXd (trastuzumab déruxtécan) déjà reçu ?"
              options={[
                { value: 'no' as PriorTdxd, label: t('common.no') },
                { value: 'yes' as PriorTdxd, label: t('common.yes') },
              ]}
              value={priorTdxd}
              onChange={setPriorTdxd}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showPriorTdm1 && (
            <RadioGroup
              label="T-DM1 (trastuzumab emtansine) déjà reçu ?"
              options={[
                { value: 'no' as PriorTdm1, label: t('common.no') },
                { value: 'yes' as PriorTdm1, label: t('common.yes') },
              ]}
              value={priorTdm1}
              onChange={setPriorTdm1}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showPriorTucatinib && (
            <RadioGroup
              label="Tucatinib déjà reçu ?"
              options={[
                { value: 'no' as PriorTucatinib, label: t('common.no') },
                { value: 'yes' as PriorTucatinib, label: t('common.yes') },
              ]}
              value={priorTucatinib}
              onChange={setPriorTucatinib}
              colors={colors}
              accent={ACCENT}
            />
          )}
        </View>

        {result?.contextNote && (
          <View style={[s.contextBanner, { backgroundColor: '#8B5CF615', borderColor: '#8B5CF635' }]}>
            <Ionicons name="information-circle-outline" size={14} color="#8B5CF6" style={{ marginRight: 8, marginTop: 1 }} />
            <Text style={[s.contextText, { color: '#8B5CF6', fontFamily: 'Inter-Medium' }]}>
              {result.contextNote}
            </Text>
          </View>
        )}

        {result?.warning && (
          <View style={[s.warningBanner, { backgroundColor: '#EF444415', borderColor: '#EF444435' }]}>
            <Ionicons name="warning-outline" size={14} color="#EF4444" style={{ marginRight: 8 }} />
            <Text style={[s.warningText, { color: '#EF4444', fontFamily: 'Inter-SemiBold' }]}>
              {result.warning}
            </Text>
          </View>
        )}

        {result?.isIneligible && (
          <View style={[s.ineligCard, { backgroundColor: result.color + '10', borderColor: result.color + '35' }]}>
            <View style={[s.ineligHeader, { borderBottomColor: result.color + '25' }]}>
              <View style={[s.ineligIcon, { backgroundColor: result.color }]}>
                <Ionicons name="close-circle-outline" size={18} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[s.ineligTitle, { color: result.color, fontFamily: 'Inter-Bold' }]}>{result.title}</Text>
                <Text style={[s.ineligSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{result.subtitle}</Text>
              </View>
            </View>
            <View style={{ padding: 16 }}>
              {(result.items ?? []).map((item, i) => (
                <View key={i} style={s.itemRow}>
                  <View style={[s.bullet, { backgroundColor: result.color }]} />
                  <Text style={[s.itemText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{item}</Text>
                </View>
              ))}
              {result.evidence && (
                <Text style={[s.evidSmall, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', marginTop: 8 }]}>
                  {result.evidence}
                </Text>
              )}
            </View>
          </View>
        )}

        {result && !result.isIneligible && result.regimens && (
          <>
            <View style={[s.eligBanner, { backgroundColor: result.color + '10', borderColor: result.color + '30' }]}>
              <Ionicons name="checkmark-circle-outline" size={16} color={result.color} style={{ marginRight: 8 }} />
              <View style={{ flex: 1 }}>
                <Text style={[s.eligTitle, { color: result.color, fontFamily: 'Inter-Bold' }]}>
                  {result.title}
                </Text>
                <Text style={[s.eligSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {result.subtitle}
                </Text>
              </View>
            </View>

            {result.regimens.map((reg, ri) => (
              <View key={ri} style={[s.regCard, { backgroundColor: colors.card, borderColor: reg.preferred ? reg.color + '55' : colors.border, borderWidth: reg.preferred ? 1.5 : 1 }]}>
                {reg.preferred && (
                  <View style={[s.prefBanner, { backgroundColor: reg.color + '12', borderBottomColor: reg.color + '25' }]}>
                    <View style={[s.prefDot, { backgroundColor: reg.color }]} />
                    <Text style={[s.prefText, { color: reg.color, fontFamily: 'Inter-SemiBold' }]}>
                      RECOMMANDÉ EN PRIORITÉ
                    </Text>
                  </View>
                )}

                <View style={[s.regHeader, { backgroundColor: reg.color + '08', borderBottomColor: colors.border }]}>
                  <View style={[s.regIconWrap, { backgroundColor: reg.color + '20' }]}>
                    <Ionicons name="flash-outline" size={15} color={reg.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[s.regName, { color: reg.color, fontFamily: 'Inter-Bold' }]}>{reg.name}</Text>
                    <Text style={[s.regComponents, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{reg.components}</Text>
                  </View>
                  <View style={[s.trialBadge, { backgroundColor: reg.color + '15' }]}>
                    <Text style={[s.trialText, { color: reg.color, fontFamily: 'Inter-SemiBold' }]}>{reg.trial}</Text>
                  </View>
                </View>

                <View style={s.regBody}>
                  <View style={[s.doseBox, { backgroundColor: colors.muted, borderRadius: 10 }]}>
                    <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>POSOLOGIE</Text>
                    <Text style={[s.doseText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{reg.dose}</Text>
                  </View>

                  <View style={s.efficacyRow}>
                    <View style={s.efficBlock}>
                      <Text style={[s.efficLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>PFS</Text>
                      <Text style={[s.efficValue, { color: reg.color, fontFamily: 'Inter-SemiBold' }]}>{reg.pfsBenefit}</Text>
                    </View>
                    {reg.osBenefit && (
                      <>
                        <View style={[s.vertDivider, { backgroundColor: colors.border }]} />
                        <View style={s.efficBlock}>
                          <Text style={[s.efficLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>OS</Text>
                          <Text style={[s.efficValue, { color: '#22C55E', fontFamily: 'Inter-SemiBold' }]}>{reg.osBenefit}</Text>
                        </View>
                      </>
                    )}
                  </View>

                  <View style={[s.toxBox, { backgroundColor: '#EF444408', borderColor: '#EF444420', borderWidth: 1 }]}>
                    <Ionicons name="alert-circle-outline" size={12} color="#EF4444" style={{ marginRight: 6 }} />
                    <Text style={[s.toxText, { color: '#EF4444', fontFamily: 'Inter-Medium' }]}>{reg.keyToxicity}</Text>
                  </View>

                  <Text style={[s.monitorLabel, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>SURVEILLANCE</Text>
                  {reg.monitoring.map((m, mi) => (
                    <View key={mi} style={s.monitorRow}>
                      {!m.startsWith('  ·') && <View style={[s.monBullet, { backgroundColor: reg.color }]} />}
                      <Text style={[
                        s.monText,
                        { color: colors.text, fontFamily: 'Inter-Regular' },
                        m.startsWith('  ·') && { color: colors.mutedForeground, paddingLeft: 14, fontSize: 11 },
                      ]}>
                        {m.startsWith('  ·') ? m.replace('  ·', '·') : m}
                      </Text>
                    </View>
                  ))}

                  {reg.note && (
                    <View style={[s.noteBox, { backgroundColor: colors.muted, borderRadius: 8, marginTop: 8 }]}>
                      <Text style={[s.noteText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                        {reg.note}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            ))}

            {result.evidence && (
              <View style={[s.refBox, { backgroundColor: colors.muted }]}>
                <Ionicons name="book-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 6 }} />
                <Text style={[s.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {result.evidence}
                </Text>
              </View>
            )}
          </>
        )}

        <View style={[s.disclaimerBox, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={12} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Outil d'aide à la décision — toute décision doit être validée en RCP. Disponibilité et remboursement variables au Maroc — vérifier auprès de l'ANAM.
          </Text>
        </View>

        <TouchableOpacity
          style={[s.backBtn, { borderColor: ACCENT, backgroundColor: ACCENT + '12' }]}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back-outline" size={16} color={ACCENT} style={{ marginRight: 8 }} />
          <Text style={[s.backBtnText, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>
            {t('toolScreens.tdm1BackBtn')}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16 },
  heroCard: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 12 },
  heroIconWrap: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  heroTitle: { fontSize: 15 },
  heroSub: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  statsRow: { flexDirection: 'row', marginBottom: 14 },
  statCard: { flex: 1, borderRadius: 12, borderWidth: 1, padding: 10, alignItems: 'center' },
  statValue: { fontSize: 14 },
  statLabel: { fontSize: 9, marginTop: 2, textAlign: 'center' },
  statSub: { fontSize: 9, marginTop: 1, textAlign: 'center' },
  formCard: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 16 },
  formTitle: { fontSize: 17, marginBottom: 18 },
  contextBanner: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 14 },
  contextText: { flex: 1, fontSize: 12, lineHeight: 17 },
  warningBanner: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 14 },
  warningText: { flex: 1, fontSize: 12, lineHeight: 17 },
  ineligCard: { borderRadius: 16, borderWidth: 1.5, overflow: 'hidden', marginBottom: 16 },
  ineligHeader: { flexDirection: 'row', alignItems: 'flex-start', padding: 16, borderBottomWidth: 1 },
  ineligIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12, marginTop: 2 },
  ineligTitle: { fontSize: 14 },
  ineligSub: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  itemRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  bullet: { width: 5, height: 5, borderRadius: 2.5, marginTop: 7, marginRight: 10, flexShrink: 0 },
  itemText: { flex: 1, fontSize: 13, lineHeight: 19 },
  evidSmall: { fontSize: 10, lineHeight: 15 },
  eligBanner: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 14 },
  eligTitle: { fontSize: 14 },
  eligSub: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  regCard: { borderRadius: 16, overflow: 'hidden', marginBottom: 14 },
  prefBanner: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 7, borderBottomWidth: 1 },
  prefDot: { width: 6, height: 6, borderRadius: 3, marginRight: 7 },
  prefText: { fontSize: 11, letterSpacing: 0.5 },
  regHeader: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1 },
  regIconWrap: { width: 34, height: 34, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  regName: { fontSize: 14 },
  regComponents: { fontSize: 11, marginTop: 2, lineHeight: 16 },
  trialBadge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 10 },
  trialText: { fontSize: 10 },
  regBody: { padding: 12 },
  doseBox: { padding: 10, marginBottom: 10 },
  doseLabel: { fontSize: 9, letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 4 },
  doseText: { fontSize: 12, lineHeight: 18 },
  efficacyRow: { flexDirection: 'row', marginBottom: 10 },
  efficBlock: { flex: 1 },
  vertDivider: { width: 1, marginHorizontal: 12, alignSelf: 'stretch' },
  efficLabel: { fontSize: 9, letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 3 },
  efficValue: { fontSize: 12, lineHeight: 17 },
  toxBox: { flexDirection: 'row', alignItems: 'center', padding: 8, borderRadius: 8, marginBottom: 10 },
  toxText: { flex: 1, fontSize: 12 },
  monitorLabel: { fontSize: 9, letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 6 },
  monitorRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
  monBullet: { width: 4, height: 4, borderRadius: 2, marginTop: 7, marginRight: 8, flexShrink: 0 },
  monText: { flex: 1, fontSize: 12, lineHeight: 18 },
  noteBox: { padding: 8 },
  noteText: { fontSize: 11, lineHeight: 16 },
  refBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 12 },
  refText: { flex: 1, fontSize: 10, lineHeight: 15 },
  disclaimerBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 16 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnText: { fontSize: 15 },
});
