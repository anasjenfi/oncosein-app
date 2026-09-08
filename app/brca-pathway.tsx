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

const ACCENT = '#D946EF';

type BrcaStatus = 'brca1' | 'brca2' | 'somatic' | 'untested' | 'negative';
type Setting = 'metastatic' | 'adjuvant' | 'prevention';
type Subtype = 'tn' | 'rh_pos' | 'her2pos';
type PriorParp = 'yes' | 'no';
type PriorPlat = 'yes' | 'no';
type PriorLines = 'zero_one' | 'two_plus';

interface ParpCard {
  drug: string;
  dose: string;
  schedule: string;
  trial: string;
  pfsBenefit: string;
  osBenefit?: string;
  keyToxicity: string;
  monitoring: string[];
  color: string;
  preferred?: boolean;
  note?: string;
}

interface CascadeItem {
  relative: string;
  probability: string;
  action: string;
  color: string;
}

interface CalcResult {
  type: 'eligible' | 'adjuvant_redirect' | 'prevention' | 'somatic' | 'untested' | 'ineligible' | 'prior_parp';
  title: string;
  subtitle: string;
  color: string;
  parpCards?: ParpCard[];
  cascadeItems?: CascadeItem[];
  riskItems?: string[];
  items?: string[];
  evidence?: string;
  contextNote?: string;
  warning?: string;
}

function buildCascadeItems(brcaStatus: BrcaStatus): CascadeItem[] {
  const gene = brcaStatus === 'brca1' ? 'BRCA1' : 'BRCA2';
  return [
    {
      relative: 'Enfants (fils & filles)',
      probability: '50 %',
      action: `Test prédictif ${gene} recommandé dès 18 ans · Conseil génétique obligatoire avant test`,
      color: '#EF4444',
    },
    {
      relative: 'Frères & Sœurs',
      probability: '50 %',
      action: `Test prédictif ${gene} · Inclure frères (risque cancer sein homme / prostate)`,
      color: '#F97316',
    },
    {
      relative: 'Parents (père & mère)',
      probability: '50 %',
      action: `Test parental permet identifier la branche transmettrice · Souvent déjà âgés`,
      color: '#F59E0B',
    },
    {
      relative: 'Cousins / cousines (1er degré)',
      probability: '25 %',
      action: `Via oncle/tante porteur(se) · Test conseillé si branche familiale confirmée`,
      color: '#3B82F6',
    },
    {
      relative: 'Nièces & Neveux',
      probability: '25 %',
      action: `Test recommandé après 18 ans · Surveillance mammaire selon résultat`,
      color: '#8B5CF6',
    },
  ];
}

function buildRiskItems(brcaStatus: BrcaStatus): string[] {
  if (brcaStatus === 'brca1') {
    return [
      'Cancer du sein (risque cumulatif 60–85 % à 80 ans) vs 12 % en population générale',
      'Cancer de l\'ovaire / trompes (40–60 %) — risque élevé nécessitant surveillance spécifique',
      'Cancer du sein contro-latéral après 1er cancer (risque annuel ~3–4 %)',
      'Cancer du pancréas (risque légèrement augmenté)',
      'Phénotype tumoral BRCA1 : triple négatif (70–80 %), grade élevé, jeune âge de survenue',
    ];
  }
  return [
    'Cancer du sein (risque cumulatif 45–65 % à 80 ans) vs 12 % en population générale',
    'Cancer de l\'ovaire / trompes (15–25 %) — risque moindre que BRCA1 mais significatif',
    'Cancer du sein chez l\'homme (5–10 % — dépistage mammographique annuel recommandé)',
    'Cancer de la prostate (risque augmenté, formes agressives) — PSA annuel dès 40 ans',
    'Cancer du pancréas (risque 5–10 × population générale)',
    'Phénotype tumoral BRCA2 : souvent RH+ (50 %), grade intermédiaire',
  ];
}

function buildParpCards(subtype: Subtype, priorPlat: PriorPlat, priorLines: PriorLines): ParpCard[] {
  const platNote = priorPlat === 'yes'
    ? 'Antécédent de platine — sensibilité au PARP inhibiteur maintenue si pas de résistance acquise au platine'
    : '';

  const cards: ParpCard[] = [
    {
      drug: 'Olaparib',
      dose: '300 mg × 2/j en continu',
      schedule: 'Comprimés oraux · Pas d\'ajustement selon BSA · Dose fixe',
      trial: subtype === 'tn' ? 'OlympiAD (TN subset)' : 'OlympiAD',
      pfsBenefit: subtype === 'tn'
        ? 'PFS HR 0,43 dans sous-groupe TN (7,0 vs 4,2 mois)'
        : 'PFS HR 0,58 vs chimiothérapie au choix (7,0 vs 4,2 mois)',
      osBenefit: 'OS HR 0,90 — tendance non significative (OlympiAD) · OS HR 0,68 (SOLO-1 setting adjuvant)',
      keyToxicity: 'Anémie (grd3-4 : 22 %), nausées (58 %), fatigue, neutropénie',
      monitoring: [
        'NFS avant initiation puis J1 chaque cycle (Q4 semaines)',
        'Anémie grade ≥ 3 : interrompre jusqu\'à récupération ≥ grd 1 · réduire 250 mg × 2/j',
        '2ème réduction : 200 mg × 2/j',
        'Éviter inhibiteurs CYP3A4 forts (clarithromycine, kétoconazole, itraconazole)',
        'Éviter millepertuis (inducteur CYP3A4)',
        'Créatinine + bilan hépatique avant initiation et chaque cycle',
        'Test grossesse avant initiation — contraception efficace obligatoire',
      ],
      color: ACCENT,
      preferred: true,
      ...(platNote ? { note: platNote } : {}),
    },
    {
      drug: 'Talazoparib',
      dose: '1 mg/j en continu',
      schedule: 'Gélule orale · Ajustement si DFG 30–59 mL/min : 0,75 mg/j',
      trial: 'EMBRACA',
      pfsBenefit: 'PFS HR 0,54 (8,6 vs 5,6 mois) vs chimiothérapie au choix',
      osBenefit: 'OS HR 0,85 — tendance non significative',
      keyToxicity: 'Anémie (grade 3-4 : 39 %) — plus sévère qu\'olaparib · Thrombocytopénie, fatigue',
      monitoring: [
        'NFS hebdomadaire les 3 premiers mois puis J1 chaque cycle',
        'Anémie grade ≥ 3 : interrompre · réduire 0,75 → 0,5 mg/j',
        'Thrombocytopénie grade ≥ 3 : suspendre · réduire si nécessaire',
        'Éviter inhibiteurs P-gp forts (amiodarone, azithromycine, vérapamil)',
        'Ajustement rénal obligatoire si DFG < 60 mL/min',
        'Contraception efficace obligatoire',
      ],
      color: '#8B5CF6',
      note: 'Alternative à l\'olaparib · Profil myélotoxicité plus marqué — choisir selon état hématologique initial',
    },
  ];

  return cards;
}

function computeResult(
  brcaStatus: BrcaStatus | null,
  setting: Setting | null,
  subtype: Subtype | null,
  priorParp: PriorParp | null,
  priorPlat: PriorPlat | null,
  priorLines: PriorLines | null,
): CalcResult | null {
  if (!brcaStatus) return null;

  if (brcaStatus === 'untested') {
    return {
      type: 'untested',
      title: 'Test génétique gBRCA non réalisé',
      subtitle: 'Indications de test — critères de référence en conseil génétique',
      color: '#F59E0B',
      items: [
        'TOUTE patiente avec cancer du sein métastatique → test gBRCA recommandé (ESMO 2023)',
        'Cancer du sein triple négatif, quel que soit l\'âge de survenue',
        'Cancer du sein diagnostiqué avant 40 ans',
        'Cancer du sein bilatéral (synchrone ou métachrone)',
        'Antécédent personnel de cancer de l\'ovaire',
        'Antécédent familial de cancer du sein (< 50 ans), ovaire, pancréas ou prostate agressif',
        'Origine ashkénaze juive (fréquence mutations fondatrices plus élevée)',
        'Cancer du sein chez l\'homme (indication formelle)',
        'Consultation oncogénétique recommandée avant le test — consentement éclairé obligatoire',
      ],
      evidence: 'ESMO Breast Guidelines 2023 · NCCN Hereditary Breast/Ovarian Cancer v3.2024',
    };
  }

  if (brcaStatus === 'negative') {
    return {
      type: 'ineligible',
      title: 'gBRCA1/2 négatif — Autres gènes à considérer',
      subtitle: 'Absence de mutation BRCA germinale — évaluer panel élargi si clinique évocatrice',
      color: '#6B7280',
      items: [
        'Panel génétique élargi si contexte familial fort : PALB2, CHEK2, ATM, RAD51C/D',
        'PALB2 : risque 35–60 % cancer du sein — éligibilité olaparib en cours d\'évaluation',
        'ATM biallélique (somatic) : possible sensibilité aux PARP inhibiteurs',
        'Mutation somatique BRCA (voir catégorie "BRCA somatique") : peut conférer sensibilité',
        'Test NeoGenomic ou équivalent pour analyse de recombinaison homologue (HRD score)',
      ],
      evidence: 'Pas d\'indication aux PARP inhibiteurs approuvés sans mutation BRCA confirmée (germinale ou somatique)',
    };
  }

  if (brcaStatus === 'somatic') {
    return {
      type: 'somatic',
      title: 'Mutation BRCA somatique (tumorale)',
      subtitle: 'Mutation présente uniquement dans la tumeur — pas de risque héréditaire familial',
      color: '#F97316',
      items: [
        'Olaparib : données d\'efficacité plus limitées qu\'en gBRCA — pas d\'AMM formelle en somatique seul',
        'Olaparib en métastatique sein en contexte somatique : données observationnelles favorables',
        'HRD score (BRCA1-like, RAD51) peut guider la décision en RCP',
        'Pas de risque héréditaire pour la famille — conseil génétique pour expliquer la différence',
        'Platine (carboplatine) : activité démontrée en BRCA somatique TN — TNT trial',
        'Discussion en RCP multidisciplinaire avant décision PARP inhibiteur en somatique',
      ],
      evidence: 'Données hétérogènes — décision individuelle en RCP · TNT trial (Tutt, Lancet 2018)',
      contextNote: 'Confirmer statut germinal par test de sang (EDTA) même si somatique tumoral positif — co-existence possible',
    };
  }

  if (!setting) return null;

  if (setting === 'adjuvant') {
    return {
      type: 'adjuvant_redirect',
      title: 'gBRCA+ — Setting Adjuvant (OlympiA)',
      subtitle: 'Olaparib adjuvant après chimiothérapie neoadjuvante ou adjuvante — critères spécifiques',
      color: ACCENT,
      items: [
        'Olaparib 300 mg × 2/j pendant 1 an (OlympiA : iDFS HR 0,58 · OS HR 0,68)',
        'Critères : gBRCA1/2 + stade II–III RH+HER2- non-pCR après neoadj · ou TN stade II–III',
        'Critères complets disponibles dans le calculateur "Olaparib Adjuvant — OlympiA"',
        'Démarrer après achèvement de la chimiothérapie (adjuvante ou fin neoadjuvante)',
        'Peut être combiné à capécitabine (non-pCR TN) et au-delà du trastuzumab en parallèle',
      ],
      evidence: 'OlympiA (Tutt, NEJM 2021) · Mise à jour OS 2023 : HR 0,68 (p = 0,009)',
      warning: 'Utiliser le calculateur Olaparib Adjuvant pour vérifier l\'éligibilité complète',
    };
  }

  if (setting === 'prevention') {
    return {
      type: 'prevention',
      title: `${brcaStatus === 'brca1' ? 'BRCA1' : 'BRCA2'} — Mesures de réduction du risque`,
      subtitle: 'Surveillance intensive et chirurgie prophylactique selon guide INCA / ESMO',
      color: ACCENT,
      cascadeItems: buildCascadeItems(brcaStatus),
      riskItems: buildRiskItems(brcaStatus),
      items: [
        'IRM mammaire annuelle à partir de 30 ans (25 ans si très fort antécédent familial) + mammographie annuelle',
        'Mammographie de dépistage J1 IRM (double lecture) — pas de remplacement',
        'Mastectomie prophylactique bilatérale (MPB) : réduction risque 90–95 % — option après information complète',
        'Annexectomie prophylactique (APR) recommandée entre 35–45 ans selon statut BRCA1/2 et désir de grossesse',
        '  · BRCA1 : APR entre 35–40 ans (risque ovarien élevé 40–60 %)',
        '  · BRCA2 : APR entre 40–45 ans (risque ovarien 15–25 %)',
        'Cancer de l\'ovaire : échographie pelvienne + CA-125 tous les 6 mois si APR non réalisée (sensibilité imparfaite)',
        'Homme BRCA2 : IRM mammaire annuelle dès 40 ans + PSA annuel dès 40 ans',
        'Chimioprévention : tamoxifène 5–10 ans discutable en pré-ménopause (données limitées en BRCA+)',
      ],
      evidence: 'INCA Recommandations 2021 · ESMO Hereditary Breast Cancer Guidelines 2023 · Domchek JAMA 2010 (APR)',
    };
  }

  if (!subtype || !priorParp || !priorPlat || !priorLines) return null;

  if (priorParp === 'yes') {
    return {
      type: 'prior_parp',
      title: 'Progression sous PARP Inhibiteur',
      subtitle: 'Résistance aux PARP inhibiteurs — stratégies de rattrapage',
      color: '#EF4444',
      items: [
        'Chimiothérapie standard : platine si non utilisé (TNT trial — carboplatine en gBRCA+ TN)',
        '  · Carboplatine AUC 6 Q3W ou AUC 1,5–2 hebdomadaire (Calvert)',
        'Sacituzumab govitecan (ASCENT) en TN gBRCA+ : OS HR 0,59 après progression',
        'T-DXd (DESTINY-Breast06 TN) : données préliminaires favorables en HER2-ultralow',
        'Essai clinique : inhibiteurs de voies de résistance (restauration BRCA — "reversion mutations")',
        'Re-biopsie : tester mutations de restauration BRCA (reversion mutations) sur ctDNA',
        '  · Présence de reversion mutations → résistance probable aux platines et PARP inhibiteurs',
        'En RH+HER2- : CDK4/6i + hormonothérapie peut suivre le PARP inhibiteur (séquence non exclusive)',
      ],
      evidence: 'TNT (Tutt, NEJM 2018) · ASCENT (Bardia, NEJM 2021) · Données sur reversion mutations (Quigley, JCO 2017)',
    };
  }

  const parpCards = buildParpCards(subtype, priorPlat, priorLines);
  const subtypeLabel = subtype === 'tn' ? 'Triple Négatif' : subtype === 'rh_pos' ? 'RH+/HER2−' : 'HER2+';

  return {
    type: 'eligible',
    title: `gBRCA+ Métastatique — ${subtypeLabel} · PARP Inhibiteur`,
    subtitle: 'Olaparib ou Talazoparib — monothérapie orale · Résultats PFS supérieurs à chimiothérapie standard',
    color: ACCENT,
    parpCards,
    cascadeItems: buildCascadeItems(brcaStatus),
    evidence: 'OlympiAD (Robson, NEJM 2017) · EMBRACA (Litton, NEJM 2018)',
    contextNote: subtype === 'her2pos'
      ? 'HER2+ gBRCA+ : les PARP inhibiteurs sont approuvés mais les thérapies anti-HER2 (T-DXd, pertuzumab) restent la priorité. PARP inhibiteur en option ultérieure après progression sur anti-HER2.'
      : priorPlat === 'yes'
      ? 'Antécédent de platine : la sensibilité PARP est généralement maintenue si la tumeur était platine-sensible. Résistance au platine → probable résistance croisée aux PARP inhibiteurs.'
      : undefined,
  };
}

export default function BrcaPathway() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [brcaStatus, setBrcaStatus] = useState<BrcaStatus | null>(null);
  const [setting, setSetting] = useState<Setting | null>(null);
  const [subtype, setSubtype] = useState<Subtype | null>(null);
  const [priorParp, setPriorParp] = useState<PriorParp | null>(null);
  const [priorPlat, setPriorPlat] = useState<PriorPlat | null>(null);
  const [priorLines, setPriorLines] = useState<PriorLines | null>(null);

  const result = computeResult(brcaStatus, setting, subtype, priorParp, priorPlat, priorLines);

  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const showSetting = brcaStatus === 'brca1' || brcaStatus === 'brca2';
  const showSubtype = showSetting && setting === 'metastatic';
  const showPriorParp = showSubtype && subtype !== null;
  const showPriorPlat = showPriorParp && priorParp === 'no';
  const showPriorLines = showPriorPlat && priorPlat !== null;

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.brca'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: ACCENT,
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text },
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        contentContainerStyle={[s.scroll, { paddingTop: 16, paddingBottom: bottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[s.heroCard, { backgroundColor: ACCENT + '10', borderColor: ACCENT + '30' }]}>
          <View style={[s.heroIconWrap, { backgroundColor: ACCENT }]}>
            <Ionicons name="git-branch" size={22} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              Voie BRCA — PARP Inhibiteurs &amp; Cascade Familiale
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              gBRCA1/2 · Olaparib · Talazoparib · Réduction du risque · Test familial
            </Text>
          </View>
        </View>

        <View style={s.statsRow}>
          {[
            { label: 'OlympiAD PFS', value: 'HR 0,58', sub: 'Olaparib vs CT', color: ACCENT },
            { label: 'EMBRACA PFS', value: 'HR 0,54', sub: 'Talazoparib vs CT', color: '#8B5CF6' },
            { label: 'OlympiA OS', value: 'HR 0,68', sub: 'Adjuvant BRCA+', color: '#22C55E' },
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
            Statut génétique
          </Text>

          <RadioGroup
            label="Statut gBRCA (germinal — sang)"
            sublabel="Test sur ADN constitutionnel (prise de sang EDTA) — distinct du BRCA somatique (tumeur)"
            options={[
              { value: 'brca1' as BrcaStatus, label: 'gBRCA1 muté' },
              { value: 'brca2' as BrcaStatus, label: 'gBRCA2 muté' },
              { value: 'somatic' as BrcaStatus, label: 'BRCA somatique (tumeur uniquement)' },
              { value: 'untested' as BrcaStatus, label: 'Non testé — indications ?' },
              { value: 'negative' as BrcaStatus, label: 'gBRCA1/2 négatif' },
            ]}
            value={brcaStatus}
            onChange={setBrcaStatus}
            colors={colors}
            accent={ACCENT}
          />

          {showSetting && (
            <RadioGroup
              label="Contexte clinique"
              options={[
                { value: 'metastatic' as Setting, label: 'Maladie métastatique' },
                { value: 'adjuvant' as Setting, label: 'Setting adjuvant / néoadjuvant' },
                { value: 'prevention' as Setting, label: 'Prévention / Porteur sain' },
              ]}
              value={setting}
              onChange={setSetting}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showSubtype && (
            <RadioGroup
              label="Sous-type tumoral"
              options={[
                { value: 'tn' as Subtype, label: 'Triple Négatif (RH−/HER2−)' },
                { value: 'rh_pos' as Subtype, label: 'RH+ / HER2−' },
                { value: 'her2pos' as Subtype, label: 'HER2+' },
              ]}
              value={subtype}
              onChange={setSubtype}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showPriorParp && (
            <RadioGroup
              label="PARP inhibiteur antérieur ?"
              sublabel="Olaparib ou talazoparib déjà reçu (métastatique ou adjuvant)"
              options={[
                { value: 'no' as PriorParp, label: 'Non — naïf PARP inhibiteur' },
                { value: 'yes' as PriorParp, label: 'Oui — déjà reçu' },
              ]}
              value={priorParp}
              onChange={setPriorParp}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showPriorPlat && (
            <RadioGroup
              label="Chimiothérapie à base de platine antérieure ?"
              sublabel="Carboplatine ou cisplatine — sensibilité croisée avec les PARP inhibiteurs"
              options={[
                { value: 'no' as PriorPlat, label: t('common.no') },
                { value: 'yes' as PriorPlat, label: 'Oui — sans résistance documentée au platine' },
              ]}
              value={priorPlat}
              onChange={setPriorPlat}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showPriorLines && (
            <RadioGroup
              label="Lignes antérieures de chimiothérapie"
              sublabel="Dans le setting métastatique uniquement"
              options={[
                { value: 'zero_one' as PriorLines, label: '0 ou 1 ligne antérieure' },
                { value: 'two_plus' as PriorLines, label: '2 lignes ou plus' },
              ]}
              value={priorLines}
              onChange={setPriorLines}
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
          <View style={[s.warningBanner, { backgroundColor: '#F9731615', borderColor: '#F9731635' }]}>
            <Ionicons name="warning-outline" size={14} color="#F97316" style={{ marginRight: 8 }} />
            <Text style={[s.warningText, { color: '#F97316', fontFamily: 'Inter-SemiBold' }]}>
              {result.warning}
            </Text>
          </View>
        )}

        {result && ['untested', 'negative', 'somatic', 'adjuvant_redirect', 'prior_parp'].includes(result.type) && (
          <View style={[s.infoCard, { backgroundColor: result.color + '10', borderColor: result.color + '35' }]}>
            <View style={[s.infoHeader, { borderBottomColor: result.color + '25' }]}>
              <View style={[s.infoIconWrap, { backgroundColor: result.color }]}>
                <Ionicons name={result.type === 'prior_parp' ? 'warning-outline' : 'information-circle-outline'} size={18} color="#FFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[s.infoTitle, { color: result.color, fontFamily: 'Inter-Bold' }]}>{result.title}</Text>
                <Text style={[s.infoSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{result.subtitle}</Text>
              </View>
            </View>
            <View style={{ padding: 16 }}>
              {(result.items ?? []).map((item, i) => (
                <View key={i} style={s.itemRow}>
                  {!item.startsWith('  ·') && <View style={[s.bullet, { backgroundColor: result.color }]} />}
                  <Text style={[
                    s.itemText,
                    { color: colors.text, fontFamily: 'Inter-Regular' },
                    item.startsWith('  ·') && { color: colors.mutedForeground, paddingLeft: 14, fontSize: 11 },
                  ]}>
                    {item.startsWith('  ·') ? item.replace('  ·', '·') : item}
                  </Text>
                </View>
              ))}
              {result.evidence && (
                <View style={[s.evidRow, { borderTopColor: result.color + '25', marginTop: 10 }]}>
                  <Ionicons name="book-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 6 }} />
                  <Text style={[s.evidText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                    {result.evidence}
                  </Text>
                </View>
              )}
            </View>
          </View>
        )}

        {result?.type === 'eligible' && result.parpCards && (
          <>
            <View style={[s.eligBanner, { backgroundColor: ACCENT + '10', borderColor: ACCENT + '30' }]}>
              <Ionicons name="checkmark-circle-outline" size={16} color={ACCENT} style={{ marginRight: 8 }} />
              <View style={{ flex: 1 }}>
                <Text style={[s.eligTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{result.title}</Text>
                <Text style={[s.eligSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{result.subtitle}</Text>
              </View>
            </View>

            {result.parpCards.map((card, ci) => (
              <View key={ci} style={[s.parpCard, { backgroundColor: colors.card, borderColor: card.preferred ? card.color + '55' : colors.border, borderWidth: card.preferred ? 1.5 : 1 }]}>
                {card.preferred && (
                  <View style={[s.prefBanner, { backgroundColor: card.color + '12', borderBottomColor: card.color + '25' }]}>
                    <View style={[s.prefDot, { backgroundColor: card.color }]} />
                    <Text style={[s.prefText, { color: card.color, fontFamily: 'Inter-SemiBold' }]}>
                      RECOMMANDÉ EN 1ER — AMM ESMO 2023
                    </Text>
                  </View>
                )}
                <View style={[s.parpHeader, { borderBottomColor: colors.border, backgroundColor: card.color + '08' }]}>
                  <View style={[s.parpIcon, { backgroundColor: card.color + '20' }]}>
                    <Ionicons name="git-branch" size={15} color={card.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[s.parpName, { color: card.color, fontFamily: 'Inter-Bold' }]}>{card.drug}</Text>
                    <Text style={[s.parpSchedule, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{card.schedule}</Text>
                  </View>
                  <View style={[s.trialBadge, { backgroundColor: card.color + '15' }]}>
                    <Text style={[s.trialText, { color: card.color, fontFamily: 'Inter-SemiBold' }]}>{card.trial}</Text>
                  </View>
                </View>
                <View style={s.parpBody}>
                  <View style={[s.doseBox, { backgroundColor: colors.muted }]}>
                    <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>POSOLOGIE</Text>
                    <Text style={[s.doseText, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{card.dose}</Text>
                  </View>
                  <View style={s.efficRow}>
                    <View style={s.efficBlock}>
                      <Text style={[s.efficLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>PFS</Text>
                      <Text style={[s.efficVal, { color: card.color, fontFamily: 'Inter-SemiBold' }]}>{card.pfsBenefit}</Text>
                    </View>
                    {card.osBenefit && (
                      <>
                        <View style={[s.vDivider, { backgroundColor: colors.border }]} />
                        <View style={s.efficBlock}>
                          <Text style={[s.efficLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>OS</Text>
                          <Text style={[s.efficVal, { color: '#22C55E', fontFamily: 'Inter-SemiBold' }]}>{card.osBenefit}</Text>
                        </View>
                      </>
                    )}
                  </View>
                  <View style={[s.toxBox, { backgroundColor: '#EF444408', borderColor: '#EF444420' }]}>
                    <Ionicons name="alert-circle-outline" size={12} color="#EF4444" style={{ marginRight: 6 }} />
                    <Text style={[s.toxText, { color: '#EF4444', fontFamily: 'Inter-Medium' }]}>{card.keyToxicity}</Text>
                  </View>
                  <Text style={[s.monLabel, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>SURVEILLANCE</Text>
                  {card.monitoring.map((m, mi) => (
                    <View key={mi} style={s.monRow}>
                      {!m.startsWith('2ème') && !m.startsWith('  ') && <View style={[s.monBullet, { backgroundColor: card.color }]} />}
                      <Text style={[
                        s.monText,
                        { color: colors.text, fontFamily: 'Inter-Regular' },
                        (m.startsWith('2ème') || m.startsWith('  ')) && { color: colors.mutedForeground, paddingLeft: 14, fontSize: 11 },
                      ]}>
                        {m}
                      </Text>
                    </View>
                  ))}
                  {card.note && (
                    <View style={[s.noteBox, { backgroundColor: colors.muted }]}>
                      <Text style={[s.noteText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{card.note}</Text>
                    </View>
                  )}
                </View>
              </View>
            ))}
          </>
        )}

        {result?.type === 'prevention' && result.riskItems && (
          <>
            <View style={[s.riskCard, { backgroundColor: '#EF444410', borderColor: '#EF444435' }]}>
              <Text style={[s.sectionHead, { color: '#EF4444', fontFamily: 'Inter-Bold', marginBottom: 12 }]}>
                RISQUES CUMULATIFS — {brcaStatus === 'brca1' ? 'BRCA1' : 'BRCA2'}
              </Text>
              {(result.riskItems ?? []).map((item, i) => (
                <View key={i} style={s.itemRow}>
                  <View style={[s.bullet, { backgroundColor: '#EF4444' }]} />
                  <Text style={[s.itemText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{item}</Text>
                </View>
              ))}
            </View>

            <View style={[s.riskCard, { backgroundColor: ACCENT + '08', borderColor: ACCENT + '30' }]}>
              <Text style={[s.sectionHead, { color: ACCENT, fontFamily: 'Inter-Bold', marginBottom: 12 }]}>
                MESURES DE SURVEILLANCE ET PRÉVENTION
              </Text>
              {(result.items ?? []).map((item, i) => (
                <View key={i} style={s.itemRow}>
                  {!item.startsWith('  ·') && <View style={[s.bullet, { backgroundColor: ACCENT }]} />}
                  <Text style={[
                    s.itemText,
                    { color: colors.text, fontFamily: 'Inter-Regular' },
                    item.startsWith('  ·') && { color: colors.mutedForeground, paddingLeft: 14, fontSize: 11 },
                  ]}>
                    {item.startsWith('  ·') ? item.replace('  ·', '·') : item}
                  </Text>
                </View>
              ))}
              {result.evidence && (
                <View style={[s.evidRow, { borderTopColor: ACCENT + '25', marginTop: 10 }]}>
                  <Ionicons name="book-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 6 }} />
                  <Text style={[s.evidText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{result.evidence}</Text>
                </View>
              )}
            </View>
          </>
        )}

        {(result?.cascadeItems && result.cascadeItems.length > 0) && (
          <View style={[s.cascadeCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={s.cascadeHead}>
              <Ionicons name="people-outline" size={16} color={ACCENT} style={{ marginRight: 8 }} />
              <Text style={[s.sectionHead, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
                TEST EN CASCADE — FAMILLE
              </Text>
            </View>
            <Text style={[s.cascadeSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              Chaque porteur a 50 % de probabilité de transmettre la mutation à ses enfants — test prédictif recommandé après conseil génétique
            </Text>
            {result.cascadeItems.map((ci, idx) => (
              <View key={idx} style={[s.cascadeRow, { borderTopColor: colors.border, borderTopWidth: idx === 0 ? 0 : 1 }]}>
                <View style={[s.cascadeProb, { backgroundColor: ci.color + '15' }]}>
                  <Text style={[s.cascadeProbText, { color: ci.color, fontFamily: 'Inter-Bold' }]}>{ci.probability}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[s.cascadeRel, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{ci.relative}</Text>
                  <Text style={[s.cascadeAction, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{ci.action}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={[s.disclaimerBox, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={12} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Outil d'aide à la décision — toute décision en oncogénétique doit être prise par un généticien et validée en RCP. Disponibilité des tests et traitements variable au Maroc.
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
  infoCard: { borderRadius: 16, borderWidth: 1.5, overflow: 'hidden', marginBottom: 16 },
  infoHeader: { flexDirection: 'row', alignItems: 'flex-start', padding: 16, borderBottomWidth: 1 },
  infoIconWrap: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12, marginTop: 2 },
  infoTitle: { fontSize: 14 },
  infoSub: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  itemRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  bullet: { width: 5, height: 5, borderRadius: 2.5, marginTop: 7, marginRight: 10, flexShrink: 0 },
  itemText: { flex: 1, fontSize: 13, lineHeight: 19 },
  evidRow: { flexDirection: 'row', alignItems: 'flex-start', paddingTop: 10, borderTopWidth: 1 },
  evidText: { flex: 1, fontSize: 10, lineHeight: 15 },
  eligBanner: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 14 },
  eligTitle: { fontSize: 14 },
  eligSub: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  parpCard: { borderRadius: 16, overflow: 'hidden', marginBottom: 14 },
  prefBanner: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 7, borderBottomWidth: 1 },
  prefDot: { width: 6, height: 6, borderRadius: 3, marginRight: 7 },
  prefText: { fontSize: 11, letterSpacing: 0.5 },
  parpHeader: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1 },
  parpIcon: { width: 34, height: 34, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  parpName: { fontSize: 16 },
  parpSchedule: { fontSize: 11, marginTop: 2, lineHeight: 16 },
  trialBadge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 10 },
  trialText: { fontSize: 10 },
  parpBody: { padding: 12 },
  doseBox: { padding: 10, borderRadius: 10, marginBottom: 10 },
  doseLabel: { fontSize: 9, letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 3 },
  doseText: { fontSize: 15 },
  efficRow: { flexDirection: 'row', marginBottom: 10 },
  efficBlock: { flex: 1 },
  vDivider: { width: 1, marginHorizontal: 12, alignSelf: 'stretch' },
  efficLabel: { fontSize: 9, letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 3 },
  efficVal: { fontSize: 12, lineHeight: 17 },
  toxBox: { flexDirection: 'row', alignItems: 'center', padding: 8, borderRadius: 8, borderWidth: 1, marginBottom: 10 },
  toxText: { flex: 1, fontSize: 12 },
  monLabel: { fontSize: 9, letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 6 },
  monRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
  monBullet: { width: 4, height: 4, borderRadius: 2, marginTop: 7, marginRight: 8, flexShrink: 0 },
  monText: { flex: 1, fontSize: 12, lineHeight: 18 },
  noteBox: { padding: 8, borderRadius: 8, marginTop: 8 },
  noteText: { fontSize: 11, lineHeight: 16 },
  riskCard: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 14 },
  sectionHead: { fontSize: 12, letterSpacing: 0.4, textTransform: 'uppercase' },
  cascadeCard: { borderRadius: 16, borderWidth: 1, overflow: 'hidden', marginBottom: 14 },
  cascadeHead: { flexDirection: 'row', alignItems: 'center', padding: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.08)' },
  cascadeSub: { fontSize: 12, lineHeight: 17, paddingHorizontal: 14, paddingBottom: 10 },
  cascadeRow: { flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 14, paddingVertical: 12 },
  cascadeProb: { width: 46, height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12, flexShrink: 0 },
  cascadeProbText: { fontSize: 14 },
  cascadeRel: { fontSize: 13, marginBottom: 3 },
  cascadeAction: { fontSize: 12, lineHeight: 17 },
  disclaimerBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 16 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnText: { fontSize: 15 },
});
