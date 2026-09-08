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

const ACCENT = '#F97316';

type RhStatus = 'positive' | 'negative';
type Her2Status = 'negative' | 'positive';
type MenoStatus = 'post' | 'pre';
type LineOfTherapy = 'first' | 'second' | 'post_cdk46';
type EsrMut = 'mutated' | 'wildtype' | 'unknown';
type Pik3caMut = 'mutated' | 'wildtype' | 'unknown';

interface DrugCard {
  drug: string;
  partner: string;
  dose: string;
  schedule: string;
  trial: string;
  pfsBenefit: string;
  osBenefit?: string;
  keyToxicity: string;
  monitoring: string[];
  color: string;
  preferred?: boolean;
}

interface CalcResult {
  type: 'ineligible' | 'agents' | 'post_progression';
  title: string;
  subtitle: string;
  color: string;
  drugs?: DrugCard[];
  alternativeItems?: string[];
  contextNote?: string;
  evidence?: string;
  warning?: string;
}

function buildFirstLineDrugs(meno: MenoStatus): DrugCard[] {
  const partner = meno === 'post'
    ? 'Létrozole ou Anastrozole 1 mg/j'
    : 'Létrozole 2,5 mg/j + OFS (Goséréline 3,6 mg SC/28j)';

  return [
    {
      drug: 'Ribociclib',
      partner,
      dose: '600 mg/j J1–21',
      schedule: 'Cycle 28 jours (3 sem ON / 1 sem OFF)',
      trial: meno === 'post' ? 'MONALEESA-2' : 'MONALEESA-7',
      pfsBenefit: meno === 'post' ? 'PFS HR 0,56 (25,3 vs 16,0 mois)' : 'PFS HR 0,55 (23,8 vs 13,0 mois)',
      osBenefit: meno === 'post' ? 'OS HR 0,76 (p = 0,008) — 63,9 vs 51,4 mois' : 'OS HR 0,71 (p = 0,003)',
      keyToxicity: 'Neutropénie gr3-4 (59 %), prolongation QTc',
      monitoring: [
        'NFS J1, J14 cycle 1 · puis J1 cycles suivants',
        'ECG (QTc) avant initiation et J14 C1 · puis J1 chaque cycle',
        'QTc > 480 ms : suspendre · > 500 ms : arrêt définitif',
        'Éviter inhibiteurs CYP3A4 forts (clarithromycine, kétoconazole)',
      ],
      color: '#8B5CF6',
      preferred: true,
    },
    {
      drug: 'Abemaciclib',
      partner: meno === 'post' ? 'Létrozole ou Anastrozole 1 mg/j' : 'Létrozole 2,5 mg/j + OFS (Goséréline)',
      dose: '150 mg × 2/j',
      schedule: 'Continu (sans semaine d\'arrêt)',
      trial: 'MONARCH-3',
      pfsBenefit: 'PFS HR 0,54 (28,2 vs 14,8 mois)',
      osBenefit: 'OS HR 0,75 (ESMO 2023, p = 0,0137)',
      keyToxicity: 'Diarrhée gr3 (9–13 %), neutropénie modérée',
      monitoring: [
        'NFS J1, J14, J28 cycle 1 · puis J1 cycles suivants',
        'Lopéramide préventif dès 1ère selle molle',
        'Dose hold si diarrhée persistante gr ≥ 2 malgré lopéramide',
        'ASAT/ALAT · hépatotoxicité grade 3 : arrêt temporaire',
      ],
      color: '#F59E0B',
    },
    {
      drug: 'Palbociclib',
      partner,
      dose: '125 mg/j J1–21',
      schedule: 'Cycle 28 jours (3 sem ON / 1 sem OFF)',
      trial: 'PALOMA-2',
      pfsBenefit: 'PFS HR 0,58 (27,6 vs 14,5 mois)',
      osBenefit: 'OS non significatif (données matures)',
      keyToxicity: 'Neutropénie gr3-4 (66 %), fatigue',
      monitoring: [
        'NFS J1, J14, J21 cycle 1 · puis J1, J14 cycle 2 · puis J1 cycles suivants',
        'Dose hold si Plaquettes < 50 000/μL ou PNN < 1 000/μL gr4',
        'Pas de monitoring ECG requis',
        'Pas de bénéfice OS démontré — à noter si choix entre ribociclib/abemaciclib disponibles',
      ],
      color: '#3B82F6',
    },
  ];
}

function buildSecondLineDrugs(): DrugCard[] {
  return [
    {
      drug: 'Ribociclib',
      partner: 'Fulvestrant 500 mg IM J1, J15 C1 · puis J1 chaque cycle',
      dose: '600 mg/j J1–21',
      schedule: 'Cycle 28 jours',
      trial: 'MONALEESA-3',
      pfsBenefit: 'PFS HR 0,59 (20,5 vs 12,8 mois) — 1ère et 2ème ligne',
      osBenefit: 'OS HR 0,72 (p = 0,002) — 53,7 vs 41,5 mois',
      keyToxicity: 'Neutropénie gr3-4 (57 %), QTc',
      monitoring: [
        'NFS J1, J14 cycle 1 · puis J1 chaque cycle',
        'ECG (QTc) avant initiation et J14 C1 · puis J1 chaque cycle',
        'QTc > 480 ms : pause · > 500 ms : arrêt',
        'Injection fulvestrant site fessier IM lente — 2 injections × 2,5 mL',
      ],
      color: '#8B5CF6',
      preferred: true,
    },
    {
      drug: 'Abemaciclib',
      partner: 'Fulvestrant 500 mg IM J1, J15 C1 · puis J1 chaque cycle',
      dose: '150 mg × 2/j',
      schedule: 'Continu',
      trial: 'MONARCH-2',
      pfsBenefit: 'PFS HR 0,55 (16,4 vs 9,3 mois)',
      osBenefit: 'OS HR 0,76 (p = 0,01) — 46,7 vs 37,3 mois',
      keyToxicity: 'Diarrhée gr3 (13 %), neutropénie modérée',
      monitoring: [
        'NFS J1, J14, J28 C1 · puis J1 cycles suivants',
        'Lopéramide préventif dès 1ère selle molle',
        'Réduire dose si diarrhée gr ≥ 2 persistante',
        'ASAT/ALAT avant initiation et chaque cycle',
      ],
      color: '#F59E0B',
    },
    {
      drug: 'Palbociclib',
      partner: 'Fulvestrant 500 mg IM',
      dose: '125 mg/j J1–21',
      schedule: 'Cycle 28 jours',
      trial: 'PALOMA-3',
      pfsBenefit: 'PFS HR 0,53 (9,5 vs 4,6 mois)',
      osBenefit: 'OS HR 0,81 (non significatif)',
      keyToxicity: 'Neutropénie gr3-4 (66 %), fatigue',
      monitoring: [
        'NFS J1, J14, J21 C1 · puis J1, J14 C2 · puis J1',
        'Dose hold si PNN < 1 000/μL grade 4',
        'Pas de monitoring ECG requis',
      ],
      color: '#3B82F6',
    },
  ];
}

function computeResult(
  rh: RhStatus | null,
  her2: Her2Status | null,
  meno: MenoStatus | null,
  line: LineOfTherapy | null,
  esr: EsrMut | null,
  pik3ca: Pik3caMut | null,
): CalcResult | null {
  if (!rh || !her2) return null;

  if (rh === 'negative') {
    return {
      type: 'ineligible',
      title: 'Non éligible — Récepteurs hormonaux négatifs',
      subtitle: 'Les CDK4/6 inhibiteurs ne sont indiqués qu\'en association avec l\'hormonothérapie (RH+)',
      color: '#6B7280',
      alternativeItems: [
        'Triple Négatif → Chimiothérapie ± Pembrolizumab (KEYNOTE-522/355)',
        'gBRCA+ → Olaparib/Talazoparib (OlympiAD / EMBRACA)',
        'TN 2ème ligne → Sacituzumab govitecan (ASCENT)',
      ],
      evidence: 'CDK4/6i indiqués uniquement en RH+/HER2-',
    };
  }

  if (her2 === 'positive') {
    return {
      type: 'ineligible',
      title: 'Indication spécifique HER2+',
      subtitle: 'En HER2+, les CDK4/6i ne sont pas l\'approche standard de première intention',
      color: '#F59E0B',
      alternativeItems: [
        '1ère ligne HER2+ : Pertuzumab + Trastuzumab + Taxane (CLEOPATRA)',
        '2ème ligne HER2+ : T-DM1 (EMILIA) ou Tucatinib + Trastuzumab + Capécitabine (HER2CLIMB)',
        '3ème ligne+ HER2+ : Trastuzumab Deruxtecan (DESTINY-Breast03)',
        'HER2+ RH+ : Abemaciclib + fulvestrant possible en monTrAL mais hors schéma standard',
      ],
      evidence: 'CLEOPATRA · EMILIA · HER2CLIMB · DESTINY-Breast03',
    };
  }

  if (!meno || !line) return null;

  if (line === 'post_cdk46') {
    if (!esr || !pik3ca) return null;

    const items: string[] = [];

    if (esr === 'mutated') {
      items.push(
        'Elacestrant (EMERALD) : dégradeur ER oral · OS HR 0,75 dans ESR1-muté · 345 mg/j en continu',
        'Capivasertib + Fulvestrant (CAPItello-291) : si AKT1 muté ou PTEN perdu · PFS HR 0,50',
      );
    } else if (esr === 'wildtype') {
      items.push(
        'Fulvestrant seul ou Exemestane ± Everolimus (BOLERO-2)',
        'Capivasertib + Fulvestrant si AKT1 muté ou PTEN perdu (CAPItello-291)',
      );
    } else {
      items.push(
        'Effectuer séquençage ESR1 (ctDNA plasmatique — ddPCR ou NGS)',
        'Si ESR1 muté → Elacestrant (EMERALD) ou Capivasertib + Fulvestrant',
        'Si ESR1 non muté → Everolimus + Exemestane ou Capivasertib',
      );
    }

    if (pik3ca === 'mutated') {
      items.push(
        'Alpelisib 300 mg/j + Fulvestrant (SOLAR-1) : PIK3CA muté · PFS HR 0,65 · contrôle glycémie obligatoire',
        'Inavolisib + Palbociclib + Fulvestrant (INAVO120) : PFS HR 0,43 · en attente approbation EMA',
      );
    } else if (pik3ca === 'unknown') {
      items.push('Tester PIK3CA (tissu ou ctDNA) — détermine éligibilité alpelisib');
    }

    items.push(
      'Chimiothérapie : si progression rapide ou crise viscérale — Capécitabine, Vinorelbine, Eribuline',
      'gBRCA+ non testé → tester — éligible Olaparib/Talazoparib en métastatique',
    );

    return {
      type: 'post_progression',
      title: 'Progression sous CDK4/6 inhibiteur',
      subtitle: 'Stratégies après CDK4/6i — selon biologie moléculaire',
      color: '#EF4444',
      alternativeItems: items,
      contextNote: esr === 'mutated'
        ? 'Mutation ESR1 confirmée — Elacestrant en priorité si disponible'
        : esr === 'wildtype'
        ? 'ESR1 non muté — voie PIK3CA/AKT à explorer'
        : 'Profil moléculaire incomplet — réaliser NGS/ctDNA avant décision',
      evidence: 'EMERALD (Bidard, NEJM 2022) · CAPItello-291 (Turner, NEJM 2023) · SOLAR-1 · INAVO120',
    };
  }

  const drugs = line === 'first' ? buildFirstLineDrugs(meno) : buildSecondLineDrugs();
  const lineLabel = line === 'first' ? '1ère ligne' : '2ème ligne (après IA)';
  const menoNote = meno === 'pre'
    ? 'Pré-ménopausée : suppression ovarienne (OFS) obligatoire — Goséréline 3,6 mg SC J1 chaque cycle'
    : '';

  return {
    type: 'agents',
    title: `CDK4/6 Inhibiteurs — RH+/HER2- Métastatique · ${lineLabel}`,
    subtitle: '3 agents disponibles — données d\'OS disponibles pour ribociclib et abemaciclib',
    color: ACCENT,
    drugs,
    contextNote: menoNote || undefined,
    evidence: line === 'first'
      ? 'MONALEESA-2/7 · MONARCH-3 · PALOMA-2'
      : 'MONALEESA-3 · MONARCH-2 · PALOMA-3',
  };
}

export default function Cdk46MetastaticCalculator() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [rh, setRh] = useState<RhStatus | null>(null);
  const [her2, setHer2] = useState<Her2Status | null>(null);
  const [meno, setMeno] = useState<MenoStatus | null>(null);
  const [line, setLine] = useState<LineOfTherapy | null>(null);
  const [esr, setEsr] = useState<EsrMut | null>(null);
  const [pik3ca, setPik3ca] = useState<Pik3caMut | null>(null);

  const result = computeResult(rh, her2, meno, line, esr, pik3ca);

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const showHer2 = rh !== null;
  const showMeno = rh === 'positive' && her2 === 'negative';
  const showLine = showMeno && meno !== null;
  const showPostCdk = showLine && line === 'post_cdk46';
  const showEsr = showPostCdk;
  const showPik3ca = showPostCdk;

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.cdk46Metastatic'),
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
            <Ionicons name="pulse-outline" size={22} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              {t('toolScreens.cdk46mHeroTitle')}
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              RH+/HER2- · Palbociclib · Ribociclib · Abemaciclib · Post-CDK4/6i
            </Text>
          </View>
        </View>

        <View style={[s.statsRow]}>
          {[
            { label: 'Ribociclib OS', value: 'HR 0,76', sub: 'MONALEESA-2', color: '#8B5CF6' },
            { label: 'Abemaciclib OS', value: 'HR 0,75', sub: 'MONARCH-3', color: '#F59E0B' },
            { label: 'Palbociclib PFS', value: 'HR 0,58', sub: 'PALOMA-2', color: '#3B82F6' },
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
            {t('toolScreens.cdk46mProfileTitle')}
          </Text>

          <RadioGroup
            label={t('toolScreens.cdk46mRH')}
            sublabel={t('toolScreens.cdk46mRHsub')}
            options={[
              { value: 'positive' as RhStatus, label: 'RH+ (RE+ et/ou RP+)' },
              { value: 'negative' as RhStatus, label: 'RH−' },
            ]}
            value={rh}
            onChange={setRh}
            colors={colors}
            accent={ACCENT}
          />

          {showHer2 && (
            <RadioGroup
              label={t('toolScreens.cdk46mHER2')}
              options={[
                { value: 'negative' as Her2Status, label: 'HER2− (IHC 0–1+ ou FISH−)' },
                { value: 'positive' as Her2Status, label: 'HER2+ (IHC 3+ ou FISH+)' },
              ]}
              value={her2}
              onChange={setHer2}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showMeno && (
            <RadioGroup
              label={t('toolScreens.cdk46mMeno')}
              sublabel={t('toolScreens.cdk46mMenoSub')}
              options={[
                { value: 'post' as MenoStatus, label: 'Post-ménopausée' },
                { value: 'pre' as MenoStatus, label: 'Pré / peri-ménopausée' },
              ]}
              value={meno}
              onChange={setMeno}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showLine && (
            <RadioGroup
              label={t('toolScreens.cdk46mLine')}
              options={[
                { value: 'first' as LineOfTherapy, label: '1ère ligne métastatique' },
                { value: 'second' as LineOfTherapy, label: '2ème ligne — après IA (sans CDK4/6i préalable)' },
                { value: 'post_cdk46' as LineOfTherapy, label: 'Progression sous CDK4/6 inhibiteur' },
              ]}
              value={line}
              onChange={setLine}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showEsr && (
            <RadioGroup
              label={t('toolScreens.cdk46mESR')}
              sublabel={t('toolScreens.cdk46mESRsub')}
              options={[
                { value: 'mutated' as EsrMut, label: 'ESR1 muté (D538G, Y537S, etc.)' },
                { value: 'wildtype' as EsrMut, label: 'ESR1 non muté' },
                { value: 'unknown' as EsrMut, label: 'Non testé / résultat inconnu' },
              ]}
              value={esr}
              onChange={setEsr}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showPik3ca && (
            <RadioGroup
              label={t('toolScreens.cdk46mPIK3CA')}
              sublabel={t('toolScreens.cdk46mPIK3CAsub')}
              options={[
                { value: 'mutated' as Pik3caMut, label: 'PIK3CA muté' },
                { value: 'wildtype' as Pik3caMut, label: 'PIK3CA non muté / PTEN perte' },
                { value: 'unknown' as Pik3caMut, label: 'Non testé' },
              ]}
              value={pik3ca}
              onChange={setPik3ca}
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

        {result?.type === 'ineligible' && (
          <View style={[s.ineligCard, { backgroundColor: result.color + '10', borderColor: result.color + '35' }]}>
            <View style={[s.ineligHeader, { borderBottomColor: result.color + '25' }]}>
              <View style={[s.ineligIcon, { backgroundColor: result.color }]}>
                <Ionicons name="close-circle-outline" size={18} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[s.ineligTitle, { color: result.color, fontFamily: 'Inter-Bold' }]}>
                  {result.title}
                </Text>
                <Text style={[s.ineligSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {result.subtitle}
                </Text>
              </View>
            </View>
            <View style={{ padding: 16 }}>
              {(result.alternativeItems ?? []).map((item, i) => (
                <View key={i} style={s.altRow}>
                  <View style={[s.altBullet, { backgroundColor: result.color }]} />
                  <Text style={[s.altText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{item}</Text>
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

        {result?.type === 'post_progression' && (
          <View style={[s.ineligCard, { backgroundColor: '#EF444410', borderColor: '#EF444435' }]}>
            <View style={[s.ineligHeader, { borderBottomColor: '#EF444425' }]}>
              <View style={[s.ineligIcon, { backgroundColor: '#EF4444' }]}>
                <Ionicons name="warning-outline" size={18} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[s.ineligTitle, { color: '#EF4444', fontFamily: 'Inter-Bold' }]}>
                  {result.title}
                </Text>
                <Text style={[s.ineligSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {result.subtitle}
                </Text>
              </View>
            </View>
            <View style={{ padding: 16 }}>
              <Text style={[s.sectionHeading, { color: '#EF4444', fontFamily: 'Inter-SemiBold', marginBottom: 10 }]}>
                {t('toolScreens.cdk46mOptions')}
              </Text>
              {(result.alternativeItems ?? []).map((item, i) => (
                <View key={i} style={s.altRow}>
                  <View style={[s.altBullet, { backgroundColor: '#EF4444' }]} />
                  <Text style={[s.altText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{item}</Text>
                </View>
              ))}
              {result.evidence && (
                <View style={[s.evidRow, { borderTopColor: '#EF444425', marginTop: 12 }]}>
                  <Ionicons name="book-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 6 }} />
                  <Text style={[s.evidSmall, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                    {result.evidence}
                  </Text>
                </View>
              )}
            </View>
          </View>
        )}

        {result?.type === 'agents' && result.drugs && (
          <>
            <View style={[s.eligBanner, { backgroundColor: ACCENT + '10', borderColor: ACCENT + '30' }]}>
              <Ionicons name="checkmark-circle-outline" size={16} color={ACCENT} style={{ marginRight: 8 }} />
              <Text style={[s.eligBannerText, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>
                {result.title}
              </Text>
            </View>

            {result.drugs.map((drug, di) => (
              <View key={di} style={[s.drugCard, { backgroundColor: colors.card, borderColor: drug.preferred ? drug.color + '60' : colors.border, borderWidth: drug.preferred ? 1.5 : 1 }]}>
                {drug.preferred && (
                  <View style={[s.preferredBanner, { backgroundColor: drug.color + '12', borderBottomColor: drug.color + '25' }]}>
                    <View style={[s.preferredDot, { backgroundColor: drug.color }]} />
                    <Text style={[s.preferredText, { color: drug.color, fontFamily: 'Inter-SemiBold' }]}>
                      PRÉFÉRÉ — Données OS les plus robustes
                    </Text>
                  </View>
                )}

                <View style={[s.drugHeader, { backgroundColor: drug.color + '08', borderBottomColor: colors.border }]}>
                  <View style={[s.drugIconWrap, { backgroundColor: drug.color + '20' }]}>
                    <Ionicons name="pulse-outline" size={16} color={drug.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[s.drugName, { color: drug.color, fontFamily: 'Inter-Bold' }]}>
                      {drug.drug}
                    </Text>
                    <Text style={[s.drugPartner, { color: colors.text, fontFamily: 'Inter-Medium' }]}>
                      + {drug.partner}
                    </Text>
                  </View>
                  <View style={[s.trialBadge, { backgroundColor: drug.color + '15' }]}>
                    <Text style={[s.trialBadgeText, { color: drug.color, fontFamily: 'Inter-SemiBold' }]}>
                      {drug.trial}
                    </Text>
                  </View>
                </View>

                <View style={s.drugBody}>
                  <View style={s.doseRow}>
                    <View style={s.doseBlock}>
                      <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>DOSE</Text>
                      <Text style={[s.doseValue, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{drug.dose}</Text>
                      <Text style={[s.schedText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{drug.schedule}</Text>
                    </View>
                    <View style={[s.divider, { backgroundColor: colors.border }]} />
                    <View style={s.doseBlock}>
                      <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>EFFICACITÉ</Text>
                      <Text style={[s.pfsBenefit, { color: drug.color, fontFamily: 'Inter-SemiBold' }]}>{drug.pfsBenefit}</Text>
                      {drug.osBenefit && (
                        <Text style={[s.osBenefit, { color: colors.text, fontFamily: 'Inter-Medium' }]}>{drug.osBenefit}</Text>
                      )}
                    </View>
                  </View>

                  <View style={[s.toxRow, { backgroundColor: '#EF444408', borderColor: '#EF444420', borderWidth: 1 }]}>
                    <Ionicons name="alert-circle-outline" size={12} color="#EF4444" style={{ marginRight: 6 }} />
                    <Text style={[s.toxText, { color: '#EF4444', fontFamily: 'Inter-Medium' }]}>
                      {drug.keyToxicity}
                    </Text>
                  </View>

                  <Text style={[s.monitorLabel, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>
                    SURVEILLANCE
                  </Text>
                  {drug.monitoring.map((m, mi) => (
                    <View key={mi} style={s.monitorRow}>
                      <View style={[s.monitorBullet, { backgroundColor: drug.color }]} />
                      <Text style={[s.monitorText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{m}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}

            <View style={[s.refBox, { backgroundColor: colors.muted, borderRadius: 12, padding: 12, marginBottom: 12 }]}>
              <Ionicons name="book-outline" size={12} color={colors.mutedForeground} style={{ marginRight: 6 }} />
              <Text style={[s.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {result.evidence}
              </Text>
            </View>
          </>
        )}

        <View style={[s.disclaimerBox, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={12} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Outil d'aide à la décision — toute décision doit être validée en RCP. Vérifier la disponibilité et le remboursement de chaque agent au Maroc.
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
  statValue: { fontSize: 16 },
  statLabel: { fontSize: 10, marginTop: 2, textAlign: 'center' },
  statSub: { fontSize: 9, marginTop: 1 },
  formCard: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 16 },
  formTitle: { fontSize: 17, marginBottom: 18 },
  contextBanner: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 14 },
  contextText: { flex: 1, fontSize: 12, lineHeight: 17 },
  eligBanner: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 14 },
  eligBannerText: { fontSize: 13, flex: 1, lineHeight: 18 },
  ineligCard: { borderRadius: 16, borderWidth: 1.5, overflow: 'hidden', marginBottom: 16 },
  ineligHeader: { flexDirection: 'row', alignItems: 'flex-start', padding: 16, borderBottomWidth: 1 },
  ineligIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12, marginTop: 2 },
  ineligTitle: { fontSize: 14 },
  ineligSub: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  altRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  altBullet: { width: 5, height: 5, borderRadius: 2.5, marginTop: 7, marginRight: 10, flexShrink: 0 },
  altText: { flex: 1, fontSize: 13, lineHeight: 19 },
  evidRow: { flexDirection: 'row', alignItems: 'flex-start', paddingTop: 10, borderTopWidth: 1 },
  evidSmall: { flex: 1, fontSize: 10, lineHeight: 15 },
  sectionHeading: { fontSize: 11, letterSpacing: 0.5, textTransform: 'uppercase' },
  drugCard: { borderRadius: 16, overflow: 'hidden', marginBottom: 14 },
  preferredBanner: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 7, borderBottomWidth: 1 },
  preferredDot: { width: 6, height: 6, borderRadius: 3, marginRight: 7 },
  preferredText: { fontSize: 11, letterSpacing: 0.5 },
  drugHeader: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1 },
  drugIconWrap: { width: 34, height: 34, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  drugName: { fontSize: 16 },
  drugPartner: { fontSize: 12, marginTop: 2, lineHeight: 17 },
  trialBadge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 10 },
  trialBadgeText: { fontSize: 11 },
  drugBody: { padding: 12 },
  doseRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  doseBlock: { flex: 1 },
  divider: { width: 1, marginHorizontal: 12, alignSelf: 'stretch' },
  doseLabel: { fontSize: 9, letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 3 },
  doseValue: { fontSize: 15 },
  schedText: { fontSize: 11, marginTop: 2, lineHeight: 16 },
  pfsBenefit: { fontSize: 12, lineHeight: 18 },
  osBenefit: { fontSize: 11, marginTop: 3, lineHeight: 16 },
  toxRow: { flexDirection: 'row', alignItems: 'center', padding: 8, borderRadius: 8, marginBottom: 10 },
  toxText: { flex: 1, fontSize: 12 },
  monitorLabel: { fontSize: 9, letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 6 },
  monitorRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
  monitorBullet: { width: 4, height: 4, borderRadius: 2, marginTop: 7, marginRight: 8, flexShrink: 0 },
  monitorText: { flex: 1, fontSize: 12, lineHeight: 18 },
  refBox: { flexDirection: 'row', alignItems: 'flex-start' },
  refText: { flex: 1, fontSize: 10, lineHeight: 15 },
  disclaimerBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 16 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnText: { fontSize: 15 },
});
