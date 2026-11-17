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

function firstLineHer2Pos(brainMets: BrainMets, rh: RhStatus | null, t: (key: string) => string): RegimenCard[] {
  const cards: RegimenCard[] = [
    {
      name: t('her2Met.firstlineher2pos.pertuzumabTrastuzumabDocetaxel'),
      components: t('her2Met.firstlineher2pos.doubleBlocageHer2Taxane'),
      dose: t('her2Met.firstlineher2pos.pertuzumab840MgLoading'),
      trial: 'CLEOPATRA',
      pfsBenefit: t('her2Met.firstlineher2pos.pfsHr062'),
      osBenefit: t('her2Met.firstlineher2pos.osHr068'),
      keyToxicity: t('her2Met.firstlineher2pos.diarrheePTNeutropenie'),
      monitoring: [
        t('her2Met.firstlineher2pos.fevgEttAvantInitiation'),
        t('her2Met.firstlineher2pos.nfsAvantChaqueCycle'),
        t('her2Met.firstlineher2pos.diarrheeLoperamidePreventifSous'),
        t('her2Met.firstlineher2pos.dureeDocetaxel68'),
      ],
      color: '#0EA5E9',
      preferred: true,
    },
    {
      name: t('her2Met.firstlineher2pos.db09Name'),
      components: t('her2Met.firstlineher2pos.db09Components'),
      dose: t('her2Met.firstlineher2pos.db09Dose'),
      trial: 'DESTINY-Breast09',
      pfsBenefit: t('her2Met.firstlineher2pos.db09Pfs'),
      keyToxicity: t('her2Met.firstlineher2pos.db09Tox'),
      monitoring: [
        t('her2Met.secondlineher2pos.ildTdmThoraxSi'),
        t('her2Met.firstlineher2pos.fevgEttAvantInitiation'),
        t('her2Met.secondlineher2pos.nfsAvantChaqueCycle'),
      ],
      color: '#0EA5E9',
      preferred: true,
      note: t('her2Met.firstlineher2pos.db09Note'),
    },
  ];

  if (rh === 'positive') {
    cards.push({
      name: t('her2Met.firstlineher2pos.pertuzumabTrastuzumabPaclitaxelHebdomadaire'),
      components: t('her2Met.firstlineher2pos.alternativeAuDocetaxelProfil'),
      dose: t('her2Met.firstlineher2pos.pertuzumab840Mg420'),
      trial: t('her2Met.firstlineher2pos.peruseCohortePaclitaxel'),
      pfsBenefit: t('her2Met.firstlineher2pos.pfsMediane230'),
      keyToxicity: t('her2Met.firstlineher2pos.neuropathiePeripheriquePaclitaxelDiarrhee'),
      monitoring: [
        t('her2Met.firstlineher2pos.fevgQ3Mois'),
        t('her2Met.firstlineher2pos.neuropathieEvaluationCliniqueChaque'),
        t('her2Met.firstlineher2pos.nfsHebdomadaireCycle1'),
      ],
      color: '#3B82F6',
      note: t('her2Met.firstlineher2pos.optionSiIntoleranceDocetaxel'),
    });
  }

  if (brainMets === 'yes') {
    cards.push({
      name: t('her2Met.firstlineher2pos.tucatinibTrastuzumabCapecitabine'),
      components: t('her2Met.firstlineher2pos.activiteIntracranienneDemontreeHer2climb'),
      dose: t('her2Met.firstlineher2pos.tucatinib300Mg2'),
      trial: t('her2Met.firstlineher2pos.her2climbSousGroupeBrain'),
      pfsBenefit: t('her2Met.firstlineher2pos.pfsHr048'),
      osBenefit: t('her2Met.firstlineher2pos.osHr058'),
      keyToxicity: t('her2Met.firstlineher2pos.diarrheeTucatinibHfsCapecitabine'),
      monitoring: [
        t('her2Met.firstlineher2pos.asatAlatAvantChaque'),
        t('her2Met.firstlineher2pos.bilanHepatiqueHebdomadaireCycles'),
        t('her2Met.firstlineher2pos.diarrheeGrade2Loperamide'),
        t('her2Met.firstlineher2pos.irmCerebraleAM3'),
      ],
      color: '#8B5CF6',
      note: t('her2Met.firstlineher2pos.aConsidererEnPriorite'),
    });
  }

  return cards;
}

function secondLineHer2Pos(priorPertu: PriorPertu, brainMets: BrainMets, t: (key: string) => string): RegimenCard[] {
  return [
    {
      name: t('her2Met.secondlineher2pos.trastuzumabDeruxtecanTDxd'),
      components: t('her2Met.secondlineher2pos.adcHer2DestinyBreast03'),
      dose: t('her2Met.secondlineher2pos.tDxd54'),
      trial: 'DESTINY-Breast03',
      pfsBenefit: t('her2Met.secondlineher2pos.pfsHr028'),
      osBenefit: t('her2Met.secondlineher2pos.osHr064'),
      keyToxicity: t('her2Met.secondlineher2pos.pneumopathieInterstitielleIldGrade'),
      monitoring: [
        t('her2Met.secondlineher2pos.ildTdmThoraxSi'),
        t('her2Met.secondlineher2pos.grade1AsymptomatiqueSurveillance'),
        t('her2Met.secondlineher2pos.grade2InterrompreCorticoides'),
        t('her2Met.secondlineher2pos.grade34Arret'),
        t('her2Met.secondlineher2pos.nfsAvantChaqueCycle'),
        t('her2Met.secondlineher2pos.nauseesAntiemetiqueProphylactiqueSystematique'),
      ],
      color: '#0EA5E9',
      preferred: true,
    },
    {
      name: 'T-DM1 (Trastuzumab Emtansine)',
      components: t('her2Met.secondlineher2pos.adcHer2EmiliaOption'),
      dose: t('her2Met.secondlineher2pos.tDm136'),
      trial: 'EMILIA',
      pfsBenefit: t('her2Met.secondlineher2pos.pfsHr065'),
      osBenefit: t('her2Met.secondlineher2pos.osHr068'),
      keyToxicity: t('her2Met.secondlineher2pos.thrombocytopenieGrade34'),
      monitoring: [
        t('her2Met.secondlineher2pos.nfsAvantChaqueCycle2'),
        t('her2Met.secondlineher2pos.asatAlatAvantChaque'),
        t('her2Met.secondlineher2pos.fevgEttQ3Mois'),
        t('her2Met.secondlineher2pos.neuropathiePeripheriqueEvaluationChaque'),
        t('her2Met.secondlineher2pos.reductionDose30'),
      ],
      color: '#8B5CF6',
      note: t('her2Met.secondlineher2pos.alternativeSiTDxd'),
    },
    ...(brainMets === 'yes' ? [{
      name: t('her2Met.secondlineher2pos.tucatinibTrastuzumabCapecitabine'),
      components: t('her2Met.secondlineher2pos.activiteCerebraleDemontreeA'),
      dose: t('her2Met.secondlineher2pos.tucatinib300Mg2'),
      trial: 'HER2CLIMB',
      pfsBenefit: t('her2Met.secondlineher2pos.pfsHr054'),
      osBenefit: t('her2Met.secondlineher2pos.osHr066'),
      keyToxicity: t('her2Met.secondlineher2pos.diarrheeTucatinibHfsCapecitabine'),
      monitoring: [
        t('her2Met.secondlineher2pos.asatAlatHebdomadaireCycles'),
        t('her2Met.secondlineher2pos.diarrheeGrade2Reduire'),
        t('her2Met.secondlineher2pos.irmCerebraleQ23'),
      ],
      color: '#EC4899',
      preferred: true,
      note: t('her2Met.secondlineher2pos.prefereEnBrainMets'),
    } as RegimenCard] : []),
  ];
}

function thirdPlusLineHer2Pos(
  priorTdxd: PriorTdxd,
  priorTdm1: PriorTdm1,
  priorTucatinib: PriorTucatinib,
  brainMets: BrainMets,
  t: (key: string) => string,
): RegimenCard[] {
  const cards: RegimenCard[] = [];

  if (priorTdxd === 'no') {
    cards.push({
      name: t('her2Met.thirdpluslineher2pos.trastuzumabDeruxtecanTDxd'),
      components: t('her2Met.thirdpluslineher2pos.adcHer2DestinyBreast03'),
      dose: t('her2Met.thirdpluslineher2pos.tDxd54'),
      trial: 'DESTINY-Breast03',
      pfsBenefit: t('her2Met.thirdpluslineher2pos.pfsHr028'),
      osBenefit: t('her2Met.thirdpluslineher2pos.osHr064'),
      keyToxicity: t('her2Met.thirdpluslineher2pos.ildGrade210'),
      monitoring: [
        t('her2Met.thirdpluslineher2pos.tdmThoraxSiToute'),
        t('her2Met.thirdpluslineher2pos.grade2IldInterrompre'),
        t('her2Met.thirdpluslineher2pos.nfsBilanHepatiqueAvant'),
      ],
      color: '#0EA5E9',
      preferred: true,
    });
  }

  if (priorTucatinib === 'no') {
    cards.push({
      name: t('her2Met.thirdpluslineher2pos.tucatinibTrastuzumabCapecitabine'),
      components: t('her2Met.thirdpluslineher2pos.tkiHer2DoubleBlocage'),
      dose: t('her2Met.thirdpluslineher2pos.tucatinib300Mg2'),
      trial: 'HER2CLIMB',
      pfsBenefit: t('her2Met.thirdpluslineher2pos.pfsHr054'),
      osBenefit: t('her2Met.thirdpluslineher2pos.osHr066'),
      keyToxicity: t('her2Met.thirdpluslineher2pos.diarrhee41Grade3'),
      monitoring: [
        t('her2Met.thirdpluslineher2pos.asatAlatHebdomadaireCycles'),
        t('her2Met.thirdpluslineher2pos.diarrheeLoperamideReductionDose'),
        brainMets === 'yes' ? t('her2Met.thirdpluslineher2pos.irmCerebraleQ23') : t('her2Met.thirdpluslineher2pos.nfsJ1ChaqueCycle'),
      ],
      color: '#EC4899',
      ...(brainMets === 'yes' ? { preferred: true, note: t('her2Met.thirdpluslineher2pos.prefereTraverseeBheDocumentee') } : {}),
    });
  }

  cards.push({
    name: t('her2Met.thirdpluslineher2pos.neratinibCapecitabine'),
    components: t('her2Met.thirdpluslineher2pos.tkiHer2PanHer'),
    dose: t('her2Met.thirdpluslineher2pos.neratinib240MgJ'),
    trial: 'NALA',
    pfsBenefit: t('her2Met.thirdpluslineher2pos.pfsHr076'),
    osBenefit: t('her2Met.thirdpluslineher2pos.osNonSignificatifControle'),
    keyToxicity: t('her2Met.thirdpluslineher2pos.diarrheeSevereGrade3'),
    monitoring: [
      t('her2Met.thirdpluslineher2pos.loperamideProphylactiqueSemaines1'),
      t('her2Met.thirdpluslineher2pos.asatAlatAvantInitiation'),
      t('her2Met.thirdpluslineher2pos.diarrheeGrade2Persistante'),
    ],
    color: '#F59E0B',
  });

  cards.push({
    name: t('her2Met.thirdpluslineher2pos.lapatinibCapecitabine'),
    components: t('her2Met.thirdpluslineher2pos.tkiHer2OptionApres'),
    dose: t('her2Met.thirdpluslineher2pos.lapatinib1250Mg'),
    trial: 'EGF100151',
    pfsBenefit: t('her2Met.thirdpluslineher2pos.pfsHr049'),
    keyToxicity: t('her2Met.thirdpluslineher2pos.diarrheeRashAcneiformeHfs'),
    monitoring: [
      t('her2Met.thirdpluslineher2pos.fevgEttAvantInitiation'),
      t('her2Met.thirdpluslineher2pos.nfsBilanHepatiqueAvant'),
      t('her2Met.thirdpluslineher2pos.diarrheeLoperamideDesPremiere'),
    ],
    color: '#6B7280',
    note: t('her2Met.thirdpluslineher2pos.optionEnLAbsence'),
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
  t: (key: string) => string,
): CalcResult | null {
  if (!her2Cat) return null;

  if (her2Cat === 'her2neg') {
    return {
      title: t('her2Met.result.her2AntiHer2Non'),
      subtitle: t('her2Met.result.lesTherapiesAntiHer2'),
      color: '#6B7280',
      isIneligible: true,
      items: [
        t('her2Met.result.rhCdk46Inhibiteur'),
        t('her2Met.result.tripleNegatifChimiotherapiePembrolizumab'),
        t('her2Met.result.gbrcaOlaparibOuTalazoparib'),
        t('her2Met.result.tn2emeLigneSacituzumab'),
      ],
      evidence: t('her2Met.result.absenceDIndicationAnti'),
    };
  }

  if (her2Cat === 'her2low') {
    return {
      title: 'HER2-Low — T-DXd (DESTINY-Breast04)',
      subtitle: t('her2Met.result.ihc1OuIhc'),
      color: '#0EA5E9',
      regimens: [
        {
          name: t('her2Met.result.trastuzumabDeruxtecanTDxd'),
          components: t('her2Met.result.adcHer2DestinyBreast04'),
          dose: t('her2Met.result.tDxd54'),
          trial: 'DESTINY-Breast04',
          pfsBenefit: rh === 'positive'
            ? t('her2Met.result.pfsHr051')
            : t('her2Met.result.pfsHr046'),
          osBenefit: rh === 'positive'
            ? t('her2Met.result.osHr064')
            : t('her2Met.result.osHr046'),
          keyToxicity: t('her2Met.result.ildGrade212'),
          monitoring: [
            t('her2Met.result.ildRisqueLePlus'),
            t('her2Met.result.grade1SurveillanceRapprochee'),
            t('her2Met.result.grade2InterrompreMethylprednisolone'),
            t('her2Met.result.grade3ArretDefinitif'),
            t('her2Met.result.nfsBilanHepatiqueCreatinine'),
            t('her2Met.result.antiemetiqueProphylactiqueObligatoireEmetogenicite'),
            t('her2Met.result.eviterImp3a4FortsKetoconazole'),
          ],
          color: '#0EA5E9',
          preferred: true,
        },
      ],
      contextNote: t('her2Met.result.her2LowEntiteRedefinie'),
      evidence: t('her2Met.result.destinyBreast04ModiEt'),
    };
  }

  if (!line || !brainMets || !rh) return null;

  if (line === 'first') {
    const regimens = firstLineHer2Pos(brainMets, rh, t);
    return {
      title: t('her2Met.result.her2Metastatique1ereLigne'),
      subtitle: t('her2Met.result.doubleBlocageHer2Taxane'),
      color: ACCENT,
      regimens,
      evidence: 'CLEOPATRA (Swain, NEJM 2015) · PERUSE · HER2CLIMB (Murthy, NEJM 2020)',
    };
  }

  if (line === 'second') {
    if (!priorPertu) return null;
    const regimens = secondLineHer2Pos(priorPertu, brainMets, t);
    return {
      title: t('her2Met.result.her2Metastatique2emeLigne'),
      subtitle: t('her2Met.result.tDxdPrefereDestiny'),
      color: ACCENT,
      regimens,
      contextNote: brainMets === 'yes'
        ? t('her2Met.result.metastasesCerebralesActivesDetectees')
        : undefined,
      evidence: t('her2Met.result.destinyBreast03CortesNejm'),
    };
  }

  if (!priorTdxd || !priorTdm1 || !priorTucatinib) return null;
  const regimens = thirdPlusLineHer2Pos(priorTdxd, priorTdm1, priorTucatinib, brainMets, t);
  return {
    title: t('her2Met.result.her2Metastatique3emeLigne'),
    subtitle: t('her2Met.result.sequenceSelonTraitementsAnterieurs'),
    color: ACCENT,
    regimens,
    contextNote: t('her2Met.result.principeFondamentalMaintenirLe'),
    evidence: 'HER2CLIMB (Murthy, NEJM 2020) · NALA (Saura, JCO 2020) · EGF100151',
    warning: priorTdxd === 'yes' && priorTdm1 === 'yes' && priorTucatinib === 'yes'
      ? t('her2Met.result.tousLesAgentsAnti')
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

  const result = computeResult(her2Cat, line, priorPertu, priorTdxd, priorTdm1, priorTucatinib, brainMets, rh, t);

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
            { label: 'CLEOPATRA OS', value: t('her2Met.ui.k16Mois'), sub: 'Pertuz+Tras+Doc', color: ACCENT },
            { label: 'DESTINY-B03 PFS', value: t('her2Met.ui.hr028'), sub: 'T-DXd vs T-DM1', color: '#22C55E' },
            { label: 'HER2CLIMB OS', value: t('her2Met.ui.hr066'), sub: 'Tucatinib', color: '#EC4899' },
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
            sublabel={t('her2Met.ui.reevaluerSurBiopsieMetastatique')}
            options={[
              { value: 'her2pos' as Her2Cat, label: t('her2Met.ui.her2Ihc3Ou') },
              { value: 'her2low' as Her2Cat, label: t('her2Met.ui.her2LowIhc1') },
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
                { value: 'positive' as RhStatus, label: t('her2Met.ui.rhReEtOu') },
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
                { value: 'first' as Line, label: t('her2Met.ui.k1ereLigneMetastatique') },
                { value: 'second' as Line, label: t('her2Met.ui.k2emeLigne') },
                { value: 'third_plus' as Line, label: t('her2Met.ui.k3emeLigneEtAu') },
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
              sublabel={t('her2Met.ui.activesNonTraiteesOu')}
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
                { value: 'yes' as PriorPertu, label: t('her2Met.ui.ouiCleopatraLike') },
                { value: 'no' as PriorPertu, label: t('her2Met.ui.nonExTrastuzumabSeul') },
              ]}
              value={priorPertu}
              onChange={setPriorPertu}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showPriorTdxd && (
            <RadioGroup
              label={t('her2Met.ui.tDxdTrastuzumabDeruxtecan')}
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
              label={t('her2Met.ui.tDm1TrastuzumabEmtansine')}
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
              label={t('her2Met.ui.tucatinibDejaRecu')}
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
                      {t('her2Met.ui.recommandeEnPriorite')}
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
                    <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>{t('her2Met.doseHeading')}</Text>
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
            {t('her2Met.ui.outilDAideA')}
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
