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

function buildCascadeItems(brcaStatus: BrcaStatus, t: (key: string) => string): CascadeItem[] {
  const gene = brcaStatus === 'brca1' ? 'BRCA1' : 'BRCA2';
  return [
    {
      relative: t('brcaPathway.cascadeitems.enfantsFilsFilles'),
      probability: t('brcaPathway.cascadeitems.k50'),
      action: t('brcaPathway.cascadeitems.testPredictifRecommandeDes').replace('{0}', String(gene)),
      color: '#EF4444',
    },
    {
      relative: t('brcaPathway.cascadeitems.freresSoeurs'),
      probability: t('brcaPathway.cascadeitems.k50'),
      action: t('brcaPathway.cascadeitems.testPredictifInclureFreres').replace('{0}', String(gene)),
      color: '#F97316',
    },
    {
      relative: t('brcaPathway.cascadeitems.parentsPereMere'),
      probability: t('brcaPathway.cascadeitems.k50'),
      action: t('brcaPathway.cascadeitems.testParentalPermetIdentifier'),
      color: '#F59E0B',
    },
    {
      relative: t('brcaPathway.cascadeitems.cousinsCousines1erDegre'),
      probability: t('brcaPathway.cascadeitems.k25'),
      action: t('brcaPathway.cascadeitems.viaOncleTantePorteur'),
      color: '#3B82F6',
    },
    {
      relative: t('brcaPathway.cascadeitems.niecesNeveux'),
      probability: t('brcaPathway.cascadeitems.k25'),
      action: t('brcaPathway.cascadeitems.testRecommandeApres18'),
      color: '#8B5CF6',
    },
  ];
}

function buildRiskItems(brcaStatus: BrcaStatus, t: (key: string) => string): string[] {
  if (brcaStatus === 'brca1') {
    return [
      t('brcaPathway.riskitems.cancerDuSeinRisque'),
      t('brcaPathway.riskitems.cancerDeLOvaire'),
      t('brcaPathway.riskitems.cancerDuSeinContro'),
      t('brcaPathway.riskitems.cancerDuPancreasRisque'),
      t('brcaPathway.riskitems.phenotypeTumoralBrca1Triple'),
    ];
  }
  return [
    t('brcaPathway.riskitems.cancerDuSeinRisque2'),
    t('brcaPathway.riskitems.cancerDeLOvaire2'),
    t('brcaPathway.riskitems.cancerDuSeinChez'),
    t('brcaPathway.riskitems.cancerDeLaProstate'),
    t('brcaPathway.riskitems.cancerDuPancreasRisque2'),
    t('brcaPathway.riskitems.phenotypeTumoralBrca2Souvent'),
  ];
}

function buildParpCards(subtype: Subtype, priorPlat: PriorPlat, priorLines: PriorLines, t: (key: string) => string): ParpCard[] {
  const platNote = priorPlat === 'yes'
    ? t('brcaPathway.parpcards.antecedentDePlatineSensibilite')
    : '';

  const cards: ParpCard[] = [
    {
      drug: 'Olaparib',
      dose: t('brcaPathway.parpcards.k300Mg2J'),
      schedule: t('brcaPathway.parpcards.comprimesOrauxPasD'),
      trial: subtype === 'tn' ? 'OlympiAD (TN subset)' : 'OlympiAD',
      pfsBenefit: subtype === 'tn'
        ? t('brcaPathway.parpcards.pfsHr043')
        : t('brcaPathway.parpcards.pfsHr058'),
      osBenefit: t('brcaPathway.parpcards.osHr090'),
      keyToxicity: t('brcaPathway.parpcards.anemieGrd3422'),
      monitoring: [
        t('brcaPathway.parpcards.nfsAvantInitiationPuis'),
        t('brcaPathway.parpcards.anemieGrade3Interrompre'),
        t('brcaPathway.parpcards.k2emeReduction200Mg'),
        t('brcaPathway.parpcards.eviterInhibiteursCyp3a4Forts'),
        t('brcaPathway.parpcards.eviterMillepertuisInducteurCyp3a4'),
        t('brcaPathway.parpcards.creatinineBilanHepatiqueAvant'),
        t('brcaPathway.parpcards.testGrossesseAvantInitiation'),
      ],
      color: ACCENT,
      preferred: true,
      ...(platNote ? { note: platNote } : {}),
    },
    {
      drug: 'Talazoparib',
      dose: t('brcaPathway.parpcards.k1MgJEn'),
      schedule: t('brcaPathway.parpcards.geluleOraleAjustementSi'),
      trial: 'EMBRACA',
      pfsBenefit: t('brcaPathway.parpcards.pfsHr054'),
      osBenefit: t('brcaPathway.parpcards.osHr085'),
      keyToxicity: t('brcaPathway.parpcards.anemieGrade34'),
      monitoring: [
        t('brcaPathway.parpcards.nfsHebdomadaireLes3'),
        t('brcaPathway.parpcards.anemieGrade3Interrompre2'),
        t('brcaPathway.parpcards.thrombocytopenieGrade3Suspendre'),
        t('brcaPathway.parpcards.eviterInhibiteursPGp'),
        t('brcaPathway.parpcards.ajustementRenalObligatoireSi'),
        t('brcaPathway.parpcards.contraceptionEfficaceObligatoire'),
      ],
      color: '#8B5CF6',
      note: t('brcaPathway.parpcards.alternativeALOlaparib'),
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
  t: (key: string) => string,
): CalcResult | null {
  if (!brcaStatus) return null;

  if (brcaStatus === 'untested') {
    return {
      type: 'untested',
      title: t('brcaPathway.result.testGenetiqueGbrcaNon'),
      subtitle: t('brcaPathway.result.indicationsDeTestCriteres'),
      color: '#F59E0B',
      items: [
        t('brcaPathway.result.toutePatienteAvecCancer'),
        t('brcaPathway.result.cancerDuSeinTriple'),
        t('brcaPathway.result.cancerDuSeinDiagnostique'),
        t('brcaPathway.result.cancerDuSeinBilateral'),
        t('brcaPathway.result.antecedentPersonnelDeCancer'),
        t('brcaPathway.result.antecedentFamilialDeCancer'),
        t('brcaPathway.result.origineAshkenazeJuiveFrequence'),
        t('brcaPathway.result.cancerDuSeinChez'),
        t('brcaPathway.result.consultationOncogenetiqueRecommandeeAvant'),
      ],
      evidence: 'ESMO Breast Guidelines 2023 · NCCN Hereditary Breast/Ovarian Cancer v3.2024',
    };
  }

  if (brcaStatus === 'negative') {
    return {
      type: 'ineligible',
      title: t('brcaPathway.result.gbrca12NegatifAutres'),
      subtitle: t('brcaPathway.result.absenceDeMutationBrca'),
      color: '#6B7280',
      items: [
        t('brcaPathway.result.panelGenetiqueElargiSi'),
        t('brcaPathway.result.palb2Risque3560'),
        t('brcaPathway.result.atmBialleliqueSomaticPossible'),
        t('brcaPathway.result.mutationSomatiqueBrcaVoir'),
        t('brcaPathway.result.testNeogenomicOuEquivalent'),
      ],
      evidence: t('brcaPathway.result.pasDIndicationAux'),
    };
  }

  if (brcaStatus === 'somatic') {
    return {
      type: 'somatic',
      title: t('brcaPathway.result.mutationBrcaSomatiqueTumorale'),
      subtitle: t('brcaPathway.result.mutationPresenteUniquementDans'),
      color: '#F97316',
      items: [
        t('brcaPathway.result.olaparibDonneesDEfficacite'),
        t('brcaPathway.result.olaparibEnMetastatiqueSein'),
        t('brcaPathway.result.hrdScoreBrca1Like'),
        t('brcaPathway.result.pasDeRisqueHereditaire'),
        t('brcaPathway.result.platineCarboplatineActiviteDemontree'),
        t('brcaPathway.result.discussionEnRcpMultidisciplinaire'),
      ],
      evidence: t('brcaPathway.result.donneesHeterogenesDecisionIndividuelle'),
      contextNote: t('brcaPathway.result.confirmerStatutGerminalPar'),
    };
  }

  if (!setting) return null;

  if (setting === 'adjuvant') {
    return {
      type: 'adjuvant_redirect',
      title: t('brcaPathway.result.gbrcaSettingAdjuvantOlympia'),
      subtitle: t('brcaPathway.result.olaparibAdjuvantApresChimiotherapie'),
      color: ACCENT,
      items: [
        t('brcaPathway.result.olaparib300Mg2'),
        t('brcaPathway.result.criteresGbrca12Stade'),
        t('brcaPathway.result.criteresCompletsDisponiblesDans'),
        t('brcaPathway.result.demarrerApresAchevementDe'),
        t('brcaPathway.result.peutEtreCombineA'),
      ],
      evidence: t('brcaPathway.result.olympiaTuttNejm2021'),
      warning: t('brcaPathway.result.utiliserLeCalculateurOlaparib'),
    };
  }

  if (setting === 'prevention') {
    return {
      type: 'prevention',
      title: t('brcaPathway.result.mesuresDeReductionDu').replace('{0}', String(brcaStatus === 'brca1' ? 'BRCA1' : 'BRCA2')),
      subtitle: t('brcaPathway.result.surveillanceIntensiveEtChirurgie'),
      color: ACCENT,
      cascadeItems: buildCascadeItems(brcaStatus, t),
      riskItems: buildRiskItems(brcaStatus, t),
      items: [
        t('brcaPathway.result.irmMammaireAnnuelleA'),
        t('brcaPathway.result.mammographieDeDepistageJ1'),
        t('brcaPathway.result.mastectomieProphylactiqueBilateraleMpb'),
        t('brcaPathway.result.annexectomieProphylactiqueAprRecommandee'),
        t('brcaPathway.result.brca1AprEntre35'),
        t('brcaPathway.result.brca2AprEntre40'),
        t('brcaPathway.result.cancerDeLOvaire'),
        t('brcaPathway.result.hommeBrca2IrmMammaire'),
        t('brcaPathway.result.chimiopreventionTamoxifene510'),
      ],
      evidence: t('brcaPathway.result.incaRecommandations2021Esmo'),
    };
  }

  if (!subtype || !priorParp || !priorPlat || !priorLines) return null;

  if (priorParp === 'yes') {
    return {
      type: 'prior_parp',
      title: t('brcaPathway.result.progressionSousParpInhibiteur'),
      subtitle: t('brcaPathway.result.resistanceAuxParpInhibiteurs'),
      color: '#EF4444',
      items: [
        t('brcaPathway.result.chimiotherapieStandardPlatineSi'),
        t('brcaPathway.result.carboplatineAuc6Q3w'),
        t('brcaPathway.result.sacituzumabGovitecanAscentEn'),
        t('brcaPathway.result.tDxdDestinyBreast06'),
        t('brcaPathway.result.essaiCliniqueInhibiteursDe'),
        t('brcaPathway.result.reBiopsieTesterMutations'),
        t('brcaPathway.result.presenceDeReversionMutations'),
        t('brcaPathway.result.enRhHer2Cdk4'),
      ],
      evidence: t('brcaPathway.result.tntTuttNejm2018'),
    };
  }

  const parpCards = buildParpCards(subtype, priorPlat, priorLines, t);
  const subtypeLabel = subtype === 'tn' ? t('brcaPathway.result.tripleNegatif') : subtype === 'rh_pos' ? 'RH+/HER2−' : 'HER2+';

  return {
    type: 'eligible',
    title: t('brcaPathway.result.gbrcaMetastatiqueParpInhibiteur').replace('{0}', String(subtypeLabel)),
    subtitle: t('brcaPathway.result.olaparibOuTalazoparibMonotherapie'),
    color: ACCENT,
    parpCards,
    cascadeItems: buildCascadeItems(brcaStatus, t),
    evidence: 'OlympiAD (Robson, NEJM 2017) · EMBRACA (Litton, NEJM 2018)',
    contextNote: subtype === 'her2pos'
      ? t('brcaPathway.result.her2GbrcaLesParp')
      : priorPlat === 'yes'
      ? t('brcaPathway.result.antecedentDePlatineLa')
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

  const result = computeResult(brcaStatus, setting, subtype, priorParp, priorPlat, priorLines, t);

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
              {t('brcaPathway.ui.voieBrcaParpInhibiteurs')}
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('brcaPathway.ui.gbrca12OlaparibTalazoparib')}
            </Text>
          </View>
        </View>

        <View style={s.statsRow}>
          {[
            { label: 'OlympiAD PFS', value: t('brcaPathway.ui.hr058'), sub: 'Olaparib vs CT', color: ACCENT },
            { label: 'EMBRACA PFS', value: t('brcaPathway.ui.hr054'), sub: 'Talazoparib vs CT', color: '#8B5CF6' },
            { label: 'OlympiA OS', value: t('brcaPathway.ui.hr068'), sub: 'Adjuvant BRCA+', color: '#22C55E' },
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
            {t('brcaPathway.ui.statutGenetique')}
          </Text>

          <RadioGroup
            label={t('brcaPathway.ui.statutGbrcaGerminalSang')}
            sublabel={t('brcaPathway.ui.testSurAdnConstitutionnel')}
            options={[
              { value: 'brca1' as BrcaStatus, label: t('brcaPathway.ui.gbrca1Mute') },
              { value: 'brca2' as BrcaStatus, label: t('brcaPathway.ui.gbrca2Mute') },
              { value: 'somatic' as BrcaStatus, label: t('brcaPathway.ui.brcaSomatiqueTumeurUniquement') },
              { value: 'untested' as BrcaStatus, label: t('brcaPathway.ui.nonTesteIndications') },
              { value: 'negative' as BrcaStatus, label: t('brcaPathway.ui.gbrca12Negatif') },
            ]}
            value={brcaStatus}
            onChange={setBrcaStatus}
            colors={colors}
            accent={ACCENT}
          />

          {showSetting && (
            <RadioGroup
              label={t('brcaPathway.ui.contexteClinique')}
              options={[
                { value: 'metastatic' as Setting, label: t('brcaPathway.ui.maladieMetastatique') },
                { value: 'adjuvant' as Setting, label: t('brcaPathway.ui.settingAdjuvantNeoadjuvant') },
                { value: 'prevention' as Setting, label: t('brcaPathway.ui.preventionPorteurSain') },
              ]}
              value={setting}
              onChange={setSetting}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showSubtype && (
            <RadioGroup
              label={t('brcaPathway.ui.sousTypeTumoral')}
              options={[
                { value: 'tn' as Subtype, label: t('brcaPathway.ui.tripleNegatifRhHer2') },
                { value: 'rh_pos' as Subtype, label: t('brcaPathway.ui.rhHer2') },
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
              label={t('brcaPathway.ui.parpInhibiteurAnterieur')}
              sublabel={t('brcaPathway.ui.olaparibOuTalazoparibDeja')}
              options={[
                { value: 'no' as PriorParp, label: t('brcaPathway.ui.nonNaifParpInhibiteur') },
                { value: 'yes' as PriorParp, label: t('brcaPathway.ui.ouiDejaRecu') },
              ]}
              value={priorParp}
              onChange={setPriorParp}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showPriorPlat && (
            <RadioGroup
              label={t('brcaPathway.ui.chimiotherapieABaseDe')}
              sublabel={t('brcaPathway.ui.carboplatineOuCisplatineSensibilite')}
              options={[
                { value: 'no' as PriorPlat, label: t('common.no') },
                { value: 'yes' as PriorPlat, label: t('brcaPathway.ui.ouiSansResistanceDocumentee') },
              ]}
              value={priorPlat}
              onChange={setPriorPlat}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showPriorLines && (
            <RadioGroup
              label={t('brcaPathway.ui.lignesAnterieuresDeChimiotherapie')}
              sublabel={t('brcaPathway.ui.dansLeSettingMetastatique')}
              options={[
                { value: 'zero_one' as PriorLines, label: t('brcaPathway.ui.k0Ou1Ligne') },
                { value: 'two_plus' as PriorLines, label: t('brcaPathway.ui.k2LignesOuPlus') },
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
                      {t('brcaPathway.ui.recommandeEn1erAmm')}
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
                    <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>{t('brcaPathway.doseHeading')}</Text>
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
                {t('brcaPathway.ui.risquesCumulatifs')}{brcaStatus === 'brca1' ? 'BRCA1' : 'BRCA2'}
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
                {t('brcaPathway.ui.mesuresDeSurveillanceEt')}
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
                {t('brcaPathway.ui.testEnCascadeFamille')}
              </Text>
            </View>
            <Text style={[s.cascadeSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('brcaPathway.ui.chaquePorteurA50')}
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
            {t('brcaPathway.ui.outilDAideA')}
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
