import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

type ToxCategory = 'hemato' | 'digestif' | 'cardio' | 'neuro' | 'cutane' | 'pulmo' | 'immuno' | 'hepato' | 'metabo';

type Grade = {
  desc: string;
  mgmt: string;
};

type ToxEntry = {
  id: string;
  name: string;
  category: ToxCategory;
  icon: string;
  agents: string;
  grades: { g1: Grade; g2: Grade; g3: Grade; g4: Grade };
  doseReductions?: { drug: string; levels: string[] }[];
};

const CAT_COLORS: Record<ToxCategory, string> = {
  hemato: '#DC2626',
  digestif: '#B45309',
  cardio: '#BE185D',
  neuro: '#7C3AED',
  cutane: '#0EA5E9',
  pulmo: '#0891B2',
  immuno: '#D946EF',
  hepato: '#92400E',
  metabo: '#16A34A',
};

const CAT_ICONS: Record<ToxCategory, string> = {
  hemato: 'water-outline',
  digestif: 'medkit-outline',
  cardio: 'heart-outline',
  neuro: 'flash-outline',
  cutane: 'body-outline',
  pulmo: 'cloud-outline',
  immuno: 'shield-outline',
  hepato: 'flask-outline',
  metabo: 'stats-chart-outline',
};

const GRADE_COLORS = ['#16A34A', '#F59E0B', '#EA580C', '#DC2626'];
const GRADE_BG = ['#16A34A18', '#F59E0B18', '#EA580C18', '#DC262618'];
const GRADE_LABELS = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4'];

const buildTOXICITIES = (t: (key: string) => string): ToxEntry[] => [
  // ── HÉMATOLOGIE ─────────────────────────────────────────────────────────────
  {
    id: 'neutro',
    name: t('ctcae.toxicities.neutropenieNeutrophilCountDecreased'),
    category: 'hemato',
    icon: 'water-outline',
    agents: t('ctcae.toxicities.chimioTDm1Cdk4'),
    grades: {
      g1: { desc: t('ctcae.toxicities.anc15001'), mgmt: t('ctcae.toxicities.continuerTraitementAucuneModification') },
      g2: { desc: t('ctcae.toxicities.anc1000500'), mgmt: t('ctcae.toxicities.continuerTraitementEnvisagerG') },
      g3: { desc: t('ctcae.toxicities.anc500100Mm'), mgmt: t('ctcae.toxicities.differerCycleSiPnn') },
      g4: { desc: t('ctcae.toxicities.anc100Mm0'), mgmt: t('ctcae.toxicities.urgenceHospitalisationSiFebrile') },
    },
    doseReductions: [
      { drug: 'Palbociclib', levels: [t('ctcae.toxicities.k125Mg100Mg')] },
      { drug: 'Ribociclib', levels: [t('ctcae.toxicities.k600Mg400Mg')] },
      { drug: 'Abemaciclib', levels: [t('ctcae.toxicities.k150Mg2J')] },
      { drug: 'T-DM1', levels: [t('ctcae.toxicities.k36MgKg')] },
      { drug: t('ctcae.toxicities.eribuline'), levels: [t('ctcae.toxicities.k123MgM')] },
    ],
  },
  {
    id: 'anemie',
    name: t('ctcae.toxicities.anemieAnemia'),
    category: 'hemato',
    icon: 'water-outline',
    agents: t('ctcae.toxicities.olaparibTalazoparibChimioT'),
    grades: {
      g1: { desc: t('ctcae.toxicities.hgbLln100'), mgmt: t('ctcae.toxicities.continuerSurveillanceMensuelleSupplementation') },
      g2: { desc: t('ctcae.toxicities.hgb1008'), mgmt: t('ctcae.toxicities.epoSiEligibleTransfusion') },
      g3: { desc: t('ctcae.toxicities.hgb80G'), mgmt: t('ctcae.toxicities.transfusionCgrPauseTraitement') },
      g4: { desc: t('ctcae.toxicities.consequencesMenacantLePronostic'), mgmt: t('ctcae.toxicities.transfusionUrgenteArretTraitement') },
    },
    doseReductions: [
      { drug: 'Olaparib', levels: [t('ctcae.toxicities.k300Mg2J')] },
      { drug: 'Talazoparib', levels: [t('ctcae.toxicities.k10MgJ')] },
    ],
  },
  {
    id: 'thrombo',
    name: t('ctcae.toxicities.thrombopenieThrombocytopenia'),
    category: 'hemato',
    icon: 'water-outline',
    agents: t('ctcae.toxicities.tDm1GemcitabineCarboplatine'),
    grades: {
      g1: { desc: t('ctcae.toxicities.plaquettesLln75000'), mgmt: t('ctcae.toxicities.continuerEviterAinsEt') },
      g2: { desc: t('ctcae.toxicities.plaquettes7500050'), mgmt: t('ctcae.toxicities.continuerSaufSiHemorragie') },
      g3: { desc: t('ctcae.toxicities.plaquettes5000010'), mgmt: t('ctcae.toxicities.pauseTraitementTransfusionSi') },
      g4: { desc: t('ctcae.toxicities.plaquettes10000Mm'), mgmt: t('ctcae.toxicities.pauseObligatoireTransfusionPlaquettaire') },
    },
    doseReductions: [
      { drug: 'T-DM1', levels: [t('ctcae.toxicities.grade336')] },
      { drug: t('ctcae.toxicities.gemcitabineJ8'), levels: [t('ctcae.toxicities.plq50100G')] },
    ],
  },
  // ── DIGESTIF ─────────────────────────────────────────────────────────────────
  {
    id: 'diarrhee',
    name: t('ctcae.toxicities.diarrheeDiarrhea'),
    category: 'digestif',
    icon: 'medkit-outline',
    agents: t('ctcae.toxicities.capecitabineLapatinibTucatinibNeratinib'),
    grades: {
      g1: { desc: t('ctcae.toxicities.changementDeConsistanceOu'), mgmt: t('ctcae.toxicities.regimeSansResiduHydratation') },
      g2: { desc: t('ctcae.toxicities.k4A6Selles'), mgmt: t('ctcae.toxicities.loperamideHydratationIvSi') },
      g3: { desc: t('ctcae.toxicities.k7SellesJVs'), mgmt: t('ctcae.toxicities.pauseTraitementHospitalisationSi') },
      g4: { desc: t('ctcae.toxicities.consequencesMenacantLePronostic'), mgmt: t('ctcae.toxicities.urgenceHospitalisationUscReanimation') },
    },
    doseReductions: [
      { drug: t('ctcae.toxicities.capecitabine'), levels: [t('ctcae.toxicities.k1250MgM')] },
      { drug: t('ctcae.toxicities.neratinib'), levels: [t('ctcae.toxicities.grade3Persistant5j')] },
      { drug: 'Abemaciclib', levels: [t('ctcae.toxicities.k150Mg2J2')] },
      { drug: t('ctcae.toxicities.lapatinibCape'), levels: [t('ctcae.toxicities.lapat12501')] },
      { drug: 'Sacituzumab govitecan', levels: [t('ctcae.toxicities.diarrheeTardiveGrade3')] },
    ],
  },
  {
    id: 'mucite',
    name: t('ctcae.toxicities.muciteStomatiteMucositisOral'),
    category: 'digestif',
    icon: 'medkit-outline',
    agents: t('ctcae.toxicities.everolimusCapecitabineMethotrexate5'),
    grades: {
      g1: { desc: t('ctcae.toxicities.asymptomatiqueOuSymptomesLegers'), mgmt: t('ctcae.toxicities.bainsDeBoucheAlcalins') },
      g2: { desc: t('ctcae.toxicities.douleurModereeOuUlcere'), mgmt: t('ctcae.toxicities.bainsDeBoucheCorticoides') },
      g3: { desc: t('ctcae.toxicities.douleurSevereInterferantAvec'), mgmt: t('ctcae.toxicities.pauseTraitementSupportNutritionnel') },
      g4: { desc: t('ctcae.toxicities.consequencesMenacantLePronostic2'), mgmt: t('ctcae.toxicities.arretTraitementHospitalisationNutrition') },
    },
    doseReductions: [
      { drug: t('ctcae.toxicities.everolimus'), levels: [t('ctcae.toxicities.grade2105')] },
      { drug: t('ctcae.toxicities.capecitabine'), levels: [t('ctcae.toxicities.k1250MgM2')] },
    ],
  },
  {
    id: 'nausees',
    name: t('ctcae.toxicities.nauseesVomissementsNauseaVomiting'),
    category: 'digestif',
    icon: 'medkit-outline',
    agents: t('ctcae.toxicities.chimioHautementEmetisanteT'),
    grades: {
      g1: { desc: t('ctcae.toxicities.nauseePerteDAppetit'), mgmt: t('ctcae.toxicities.metoclopramide10Mg3') },
      g2: { desc: t('ctcae.toxicities.nauseeApportOralDiminue'), mgmt: t('ctcae.toxicities.ondansetron8Mg2') },
      g3: { desc: t('ctcae.toxicities.nauseeApportOralInsuffisant'), mgmt: t('ctcae.toxicities.pauseTraitementSiPersistant') },
      g4: { desc: t('ctcae.toxicities.consequencesMenacantLePronostic3'), mgmt: t('ctcae.toxicities.hospitalisationIvObligatoireReevaluer') },
    },
    doseReductions: [
      { drug: 'T-DXd', levels: [t('ctcae.toxicities.grade34Persistant')] },
      { drug: 'Olaparib/Talazoparib', levels: [t('ctcae.toxicities.envisagerReduction1Niveau')] },
    ],
  },
  // ── CARDIOLOGIE ───────────────────────────────────────────────────────────────
  {
    id: 'lvef',
    name: t('ctcae.toxicities.dysfonctionCardiaqueLvefLeft'),
    category: 'cardio',
    icon: 'heart-outline',
    agents: t('ctcae.toxicities.trastuzumabPertuzumabTDm1'),
    grades: {
      g1: { desc: t('ctcae.toxicities.lvef50AvecDeclin'), mgmt: t('ctcae.toxicities.continuerTraitementRepeterEcho') },
      g2: { desc: t('ctcae.toxicities.lvef4049Avec'), mgmt: t('ctcae.toxicities.pauseTrastuzumabTDm1') },
      g3: { desc: t('ctcae.toxicities.nouvelleLvef40Insuffisance'), mgmt: t('ctcae.toxicities.arretAntiHer2Referer') },
      g4: { desc: t('ctcae.toxicities.icRefractaireInotropesSupport'), mgmt: t('ctcae.toxicities.arretDefinitifDeTout') },
    },
    doseReductions: [
      { drug: 'Trastuzumab', levels: [t('ctcae.toxicities.pauseSiLvef45')] },
      { drug: 'Anthracyclines (Doxo)', levels: [t('ctcae.toxicities.doseCumulativeDoxo')] },
      { drug: t('ctcae.toxicities.anthracyclinesEpirubicine'), levels: [t('ctcae.toxicities.doseCumulative900Mg')] },
    ],
  },
  {
    id: 'qtc',
    name: t('ctcae.toxicities.allongementQtcElectrocardiogramQt'),
    category: 'cardio',
    icon: 'pulse-outline',
    agents: t('ctcae.toxicities.ribociclibLapatinibEribulineOndansetron'),
    grades: {
      g1: { desc: t('ctcae.toxicities.qtcMoyen450480'), mgmt: t('ctcae.toxicities.continuerAvecSurveillanceEcg') },
      g2: { desc: t('ctcae.toxicities.qtcMoyen481500'), mgmt: t('ctcae.toxicities.pauseRibociclibCorrigerElectrolytes') },
      g3: { desc: t('ctcae.toxicities.qtc500Ms60'), mgmt: t('ctcae.toxicities.arretRibociclibCorrigerElectrolytes') },
      g4: { desc: t('ctcae.toxicities.torsadeDePointesTachycardie'), mgmt: t('ctcae.toxicities.arretDefinitifReanimationSi') },
    },
    doseReductions: [
      { drug: 'Ribociclib', levels: [t('ctcae.toxicities.qtcf481500Ms')] },
    ],
  },
  // ── NEUROLOGIE ────────────────────────────────────────────────────────────────
  {
    id: 'neuro-peri',
    name: t('ctcae.toxicities.neuropathiePeripheriquePeripheralSensory'),
    category: 'neuro',
    icon: 'flash-outline',
    agents: t('ctcae.toxicities.paclitaxelDocetaxelVinorelbineEribuline'),
    grades: {
      g1: { desc: t('ctcae.toxicities.symptomesLegersObservationsCliniques'), mgmt: t('ctcae.toxicities.continuerSurveillanceAChaque') },
      g2: { desc: t('ctcae.toxicities.symptomesModeresLimitantLes'), mgmt: t('ctcae.toxicities.reduireDosePaclitaxelHebdo') },
      g3: { desc: t('ctcae.toxicities.symptomesSeveresLimitantLes'), mgmt: t('ctcae.toxicities.reduireDoseOuDifferer') },
      g4: { desc: t('ctcae.toxicities.consequencesMenacantLePronostic'), mgmt: t('ctcae.toxicities.arretTraitementCausalAvis') },
    },
    doseReductions: [
      { drug: t('ctcae.toxicities.paclitaxelHebdo'), levels: [t('ctcae.toxicities.k80MgM65')] },
      { drug: t('ctcae.toxicities.eribuline'), levels: [t('ctcae.toxicities.grade3123')] },
      { drug: 'Vinorelbine', levels: [t('ctcae.toxicities.grade32520')] },
    ],
  },
  // ── CUTANÉ ────────────────────────────────────────────────────────────────────
  {
    id: 'hfs',
    name: t('ctcae.toxicities.syndromeMainPiedHfs'),
    category: 'cutane',
    icon: 'body-outline',
    agents: t('ctcae.toxicities.capecitabine5FuSacituzumab'),
    grades: {
      g1: { desc: t('ctcae.toxicities.changementsCutanesMinimauxErytheme'), mgmt: t('ctcae.toxicities.continuerTraitementCremeEmolliente') },
      g2: { desc: t('ctcae.toxicities.changementsCutanesDesquamationCloques'), mgmt: t('ctcae.toxicities.reduireDoseCapecitabine1') },
      g3: { desc: t('ctcae.toxicities.changementsCutanesSeveresDesquamation'), mgmt: t('ctcae.toxicities.pauseObligatoireReduire2') },
      g4: { desc: t('ctcae.toxicities.consequencesMenacantLePronostic'), mgmt: t('ctcae.toxicities.arretDefinitifPriseEn') },
    },
    doseReductions: [
      { drug: t('ctcae.toxicities.capecitabine'), levels: [t('ctcae.toxicities.k1250MgM3')] },
    ],
  },
  {
    id: 'rash',
    name: t('ctcae.toxicities.rashEruptionCutaneeRash'),
    category: 'cutane',
    icon: 'body-outline',
    agents: t('ctcae.toxicities.alpelisibCdk46iLapatinib'),
    grades: {
      g1: { desc: t('ctcae.toxicities.asymptomatiqueCtcaeV6'), mgmt: t('ctcae.toxicities.continuerTraitementEmollientsAntihistaminiques') },
      g2: { desc: t('ctcae.toxicities.symptomesLegersMaculesPapules'), mgmt: t('ctcae.toxicities.dermocorticoidesLocauxClasseIii') },
      g3: { desc: t('ctcae.toxicities.maculesPapulesCouvrant50'), mgmt: t('ctcae.toxicities.pauseTraitementDermatologueUrgence') },
      g4: { desc: t('ctcae.toxicities.consequencesMenacantLePronostic'), mgmt: t('ctcae.toxicities.arretDefinitifHospitalisationUsi') },
    },
  },
  // ── PULMONAIRE ────────────────────────────────────────────────────────────────
  {
    id: 'ild',
    name: t('ctcae.toxicities.pneumopathieInterstitielleIldPneumonitis'),
    category: 'pulmo',
    icon: 'cloud-outline',
    agents: t('ctcae.toxicities.tDxdFatalEverolimus'),
    grades: {
      g1: { desc: t('ctcae.toxicities.asymptomatiqueObservationsCliniquesDiagnostiques'), mgmt: t('ctcae.toxicities.tDxdPauseObligatoire') },
      g2: { desc: t('ctcae.toxicities.symptomatiqueInterventionMedicaleIndiquee'), mgmt: t('ctcae.toxicities.pauseTraitementTdmThorax') },
      g3: { desc: t('ctcae.toxicities.symptomesSeveresOxygeneIndique'), mgmt: t('ctcae.toxicities.arretDefinitifTDxd') },
      g4: { desc: t('ctcae.toxicities.compromisRespiratoireMenacantLe'), mgmt: t('ctcae.toxicities.arretDefinitifDeTous') },
    },
    doseReductions: [
      { drug: t('ctcae.toxicities.tDxdCritique'), levels: [t('ctcae.toxicities.grade1PauseReprendre')] },
      { drug: t('ctcae.toxicities.everolimus'), levels: [t('ctcae.toxicities.grade2PauseCorticoides')] },
    ],
  },
  // ── IMMUNOLOGIE (irAE) ────────────────────────────────────────────────────────
  {
    id: 'irae',
    name: t('ctcae.toxicities.effetsImmunoMediesIrae'),
    category: 'immuno',
    icon: 'shield-outline',
    agents: t('ctcae.toxicities.pembrolizumabAtezolizumabToutIci'),
    grades: {
      g1: { desc: t('ctcae.toxicities.reactionAllergiqueInterventionSystemique'), mgmt: t('ctcae.toxicities.continuerImmunotherapieSurveillanceRenforcee') },
      g2: { desc: t('ctcae.toxicities.allergiqueInterventionOraleIndiquee'), mgmt: t('ctcae.toxicities.pausePembrolizumabPrednisone1') },
      g3: { desc: t('ctcae.toxicities.allergiqueBronchospasmeHospitalisationPour'), mgmt: t('ctcae.toxicities.pausePembrolizumabHospitalisationMethylprednisolone') },
      g4: { desc: t('ctcae.toxicities.anaphylaxieConsequencesMenacantLe'), mgmt: t('ctcae.toxicities.arretDefinitifPembrolizumabHospitalisation') },
    },
    doseReductions: [
      { drug: 'Pembrolizumab', levels: [t('ctcae.toxicities.grade2PauseReprendre')] },
    ],
  },
  // ── HÉPATIQUE ────────────────────────────────────────────────────────────────
  {
    id: 'hepato-tox',
    name: t('ctcae.toxicities.hepatotoxiciteAstAltIncreased'),
    category: 'hepato',
    icon: 'flask-outline',
    agents: t('ctcae.toxicities.tDm1RibociclibAlpelisib'),
    grades: {
      g1: { desc: t('ctcae.toxicities.astAltUln3'), mgmt: t('ctcae.toxicities.continuerTraitementSurveillanceBilan') },
      g2: { desc: t('ctcae.toxicities.astAlt30'), mgmt: t('ctcae.toxicities.maintenirOuReduireDose') },
      g3: { desc: t('ctcae.toxicities.astAlt50'), mgmt: t('ctcae.toxicities.pauseTraitementControleBilan') },
      g4: { desc: t('ctcae.toxicities.astAlt200'), mgmt: t('ctcae.toxicities.arretDefinitifTDm1') },
    },
    doseReductions: [
      { drug: 'T-DM1', levels: [t('ctcae.toxicities.grade3PauseGrade')] },
      { drug: 'Ribociclib', levels: [t('ctcae.toxicities.grade3Pause600')] },
      { drug: 'Tucatinib', levels: [t('ctcae.toxicities.grade3300Mg')] },
    ],
  },
  // ── MÉTABOLIQUE ──────────────────────────────────────────────────────────────
  {
    id: 'hyperglycemie',
    name: t('ctcae.toxicities.hyperglycemieAlpelisibBloodGlucose'),
    category: 'metabo',
    icon: 'stats-chart-outline',
    agents: t('ctcae.toxicities.alpelisibPrincipalEverolimusSteroides'),
    grades: {
      g1: { desc: t('ctcae.toxicities.glycemieAJeun5'), mgmt: t('ctcae.toxicities.continuerAlpelisibRegimeAlimentaire') },
      g2: { desc: t('ctcae.toxicities.glycemieAJeun8'), mgmt: t('ctcae.toxicities.continuerAlpelisibDemarrerMetformine') },
      g3: { desc: t('ctcae.toxicities.glycemieAJeun13'), mgmt: t('ctcae.toxicities.pauseAlpelisibMetformineInsuline') },
      g4: { desc: t('ctcae.toxicities.glycemie278Mmol'), mgmt: t('ctcae.toxicities.arretDefinitifAlpelisibUrgence') },
    },
    doseReductions: [
      { drug: 'Alpelisib', levels: [t('ctcae.toxicities.k300MgJ250')] },
    ],
  },
];


function GradeRow({ label, grade, idx }: { label: string; grade: Grade; idx: number }) {
  const colors = useColors();
  const { t } = useLanguage();
  const c = GRADE_COLORS[idx];
  const bg = GRADE_BG[idx];
  return (
    <View style={[s.gradeRow, { borderColor: colors.border }]}>
      <View style={[s.gradeHeader, { backgroundColor: bg }]}>
        <View style={[s.gradeCircle, { backgroundColor: c }]}>
          <Text style={[s.gradeNum, { fontFamily: 'Inter-Bold' }]}>{idx + 1}</Text>
        </View>
        <Text style={[s.gradeLabel, { color: c, fontFamily: 'Inter-SemiBold' }]}>{label}</Text>
      </View>
      <View style={s.gradeParts}>
        <View style={s.gradePart}>
          <Text style={[s.gradePartTitle, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.definition')}</Text>
          <Text style={[s.gradePartTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{grade.desc}</Text>
        </View>
        <View style={[s.gradePart, { borderTopWidth: 1, borderTopColor: colors.border }]}>
          <Text style={[s.gradePartTitle, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.management')}</Text>
          <Text style={[s.gradePartTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{grade.mgmt}</Text>
        </View>
      </View>
    </View>
  );
}

function ToxCard({ entry }: { entry: ToxEntry }) {
  const [open, setOpen] = useState(false);
  const colors = useColors();
  const { t } = useLanguage();
  const ac = CAT_COLORS[entry.category];
  const CAT_LABELS: Record<ToxCategory, string> = {
    hemato: t('toolScreens.catHemato'),
    digestif: t('toolScreens.catDigestif'),
    cardio: t('toolScreens.catCardio'),
    neuro: t('toolScreens.catNeuro'),
    cutane: t('toolScreens.catCutane'),
    pulmo: t('toolScreens.catPulmo'),
    immuno: t('toolScreens.catImmuno'),
    hepato: t('toolScreens.catHepato'),
    metabo: t('toolScreens.catMetabo'),
  };

  return (
    <TouchableOpacity
      style={[s.card, { backgroundColor: colors.card, borderColor: open ? ac + '80' : colors.border }]}
      onPress={() => setOpen(o => !o)}
      activeOpacity={0.85}
    >
      <View style={s.cardHeader}>
        <View style={[s.iconBox, { backgroundColor: ac + '18' }]}>
          <Ionicons name={CAT_ICONS[entry.category] as any} size={17} color={ac} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[s.toxName, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{entry.name}</Text>
          <Text style={[s.toxAgents, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]} numberOfLines={open ? undefined : 1}>
            {entry.agents}
          </Text>
          <View style={[s.catTag, { backgroundColor: ac + '18' }]}>
            <Text style={[s.catTagTxt, { color: ac, fontFamily: 'Inter-SemiBold' }]}>{CAT_LABELS[entry.category]}</Text>
          </View>
        </View>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color={colors.mutedForeground} style={{ marginLeft: 4 }} />
      </View>

      {open && (
        <View style={[s.detail, { borderTopColor: colors.border }]}>
          <GradeRow label="Grade 1" grade={entry.grades.g1} idx={0} />
          <GradeRow label="Grade 2" grade={entry.grades.g2} idx={1} />
          <GradeRow label="Grade 3" grade={entry.grades.g3} idx={2} />
          <GradeRow label="Grade 4" grade={entry.grades.g4} idx={3} />

          {entry.doseReductions && entry.doseReductions.length > 0 && (
            <View style={[s.reductionBox, { backgroundColor: '#7C3AED10', borderColor: '#7C3AED30' }]}>
              <View style={s.reductionHeader}>
                <Ionicons name="git-commit-outline" size={13} color="#7C3AED" />
                <Text style={[s.reductionTitle, { color: '#7C3AED', fontFamily: 'Inter-SemiBold' }]}>
                  {t('toolScreens.doseReductionsLabel')}
                </Text>
              </View>
              {entry.doseReductions.map((dr, i) => (
                <View key={i} style={s.reductionItem}>
                  <Text style={[s.reductionDrug, { color: '#7C3AED', fontFamily: 'Inter-SemiBold' }]}>{dr.drug}</Text>
                  {dr.levels.map((l, j) => (
                    <View key={j} style={s.reductionLevel}>
                      <View style={[s.dot, { backgroundColor: '#7C3AED' }]} />
                      <Text style={[s.reductionLevelTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{l}</Text>
                    </View>
                  ))}
                </View>
              ))}
              {entry.category === 'hemato' && (
                <Text style={[s.reductionLevelTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', marginTop: 6 }]}>
                  {t('toolScreens.labelGradesNote')}
                </Text>
              )}
            </View>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
}

export default function CtcaeGradingScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const TOXICITIES = useMemo(() => buildTOXICITIES(t), [t]);
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<ToxCategory | 'all'>('all');

  const FILTERS: { key: ToxCategory | 'all'; label: string }[] = [
    { key: 'all', label: t('toolScreens.filterAll') },
    { key: 'hemato', label: t('toolScreens.catHematoShort') },
    { key: 'digestif', label: t('toolScreens.catDigestifShort') },
    { key: 'cardio', label: t('toolScreens.catCardioShort') },
    { key: 'neuro', label: t('toolScreens.catNeuroShort') },
    { key: 'cutane', label: t('toolScreens.catCutaneShort') },
    { key: 'pulmo', label: t('toolScreens.catPulmoShort') },
    { key: 'immuno', label: t('toolScreens.catImmunoShort') },
    { key: 'hepato', label: t('toolScreens.catHepatoShort') },
    { key: 'metabo', label: t('toolScreens.catMetaboShort') },
  ];

  const catLabels: Record<ToxCategory, string> = {
    hemato: t('toolScreens.catHemato'),
    digestif: t('toolScreens.catDigestif'),
    cardio: t('toolScreens.catCardio'),
    neuro: t('toolScreens.catNeuro'),
    cutane: t('toolScreens.catCutane'),
    pulmo: t('toolScreens.catPulmo'),
    immuno: t('toolScreens.catImmuno'),
    hepato: t('toolScreens.catHepato'),
    metabo: t('toolScreens.catMetabo'),
  };

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return TOXICITIES.filter(tox => {
      if (activeFilter !== 'all' && tox.category !== activeFilter) return false;
      if (!q) return true;
      return (
        tox.name.toLowerCase().includes(q) ||
        tox.agents.toLowerCase().includes(q) ||
        catLabels[tox.category].toLowerCase().includes(q) ||
        tox.grades.g3.mgmt.toLowerCase().includes(q) ||
        tox.grades.g4.mgmt.toLowerCase().includes(q)
      );
    });
  }, [query, activeFilter, catLabels]);

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <View style={[s.topBar, { paddingTop: insets.top + 8, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <Text style={[s.title, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
          {t('nav.ctcae')}
        </Text>
        <Text style={[s.subtitle, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {TOXICITIES.length} {t('toolScreens.ctcaeSub')}
        </Text>
        <View style={[s.searchBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={16} color={colors.mutedForeground} style={{ marginRight: 8 }} />
          <TextInput
            style={[s.searchInput, { color: colors.text, fontFamily: 'Inter-Regular' }]}
            placeholder={t('toolScreens.searchToxPlaceholder')}
            placeholderTextColor={colors.mutedForeground}
            value={query}
            onChangeText={setQuery}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={16} color={colors.mutedForeground} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[s.filterBar, { borderBottomColor: colors.border }]}
        contentContainerStyle={{ paddingHorizontal: 14, paddingVertical: 10 }}
      >
        {FILTERS.map(f => {
          const isActive = activeFilter === f.key;
          const ac = f.key === 'all' ? colors.primary : CAT_COLORS[f.key as ToxCategory];
          return (
            <TouchableOpacity
              key={f.key}
              style={[s.filterPill, { backgroundColor: isActive ? ac : ac + '18', borderColor: isActive ? ac : 'transparent' }]}
              onPress={() => setActiveFilter(f.key as ToxCategory | 'all')}
            >
              <Text style={[s.filterPillTxt, { color: isActive ? '#fff' : ac, fontFamily: isActive ? 'Inter-SemiBold' : 'Inter-Medium' }]}>
                {f.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[s.list, { paddingBottom: insets.bottom + 24 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View style={s.empty}>
            <Ionicons name="search-outline" size={32} color={colors.mutedForeground} />
            <Text style={[s.emptyTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('toolScreens.noResultsFor')} « {query} »
            </Text>
          </View>
        ) : (
          filtered.map(t => <ToxCard key={t.id} entry={t} />)
        )}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  topBar: { paddingHorizontal: 16, paddingBottom: 10, borderBottomWidth: 1 },
  title: { fontSize: 20, marginBottom: 2 },
  subtitle: { fontSize: 11, marginBottom: 10 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 10 : 6,
  },
  searchInput: { flex: 1, fontSize: 14 },
  filterBar: { flexGrow: 0, borderBottomWidth: 1 },
  filterPill: {
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 6,
    marginRight: 8,
    borderWidth: 1.5,
  },
  filterPillTxt: { fontSize: 12.5 },
  list: { padding: 14 },
  card: {
    borderRadius: 12,
    borderWidth: 1.5,
    marginBottom: 10,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    flexShrink: 0,
  },
  toxName: { fontSize: 15, marginBottom: 2 },
  toxAgents: { fontSize: 11.5, marginBottom: 5, lineHeight: 16 },
  catTag: { borderRadius: 5, paddingHorizontal: 7, paddingVertical: 3, alignSelf: 'flex-start' },
  catTagTxt: { fontSize: 10.5 },
  detail: { borderTopWidth: 1, paddingHorizontal: 10, paddingTop: 8, paddingBottom: 10 },
  gradeRow: {
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 8,
    overflow: 'hidden',
  },
  gradeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  gradeCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  gradeNum: { fontSize: 12, color: '#fff' },
  gradeLabel: { fontSize: 12 },
  gradeParts: {},
  gradePart: { paddingHorizontal: 10, paddingVertical: 8 },
  gradePartTitle: { fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 },
  gradePartTxt: { fontSize: 12.5, lineHeight: 18 },
  reductionBox: { borderRadius: 8, borderWidth: 1, padding: 10, marginTop: 4 },
  reductionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  reductionTitle: { fontSize: 12, marginLeft: 6 },
  reductionItem: { marginBottom: 8 },
  reductionDrug: { fontSize: 12, marginBottom: 4 },
  reductionLevel: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 3 },
  dot: { width: 5, height: 5, borderRadius: 3, marginTop: 6, marginRight: 7, flexShrink: 0 },
  reductionLevelTxt: { fontSize: 12, lineHeight: 17, flex: 1 },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyTxt: { fontSize: 14, marginTop: 12 },
});
