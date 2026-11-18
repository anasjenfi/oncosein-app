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

const ACCENT = '#4F46E5';
const ACCENT_LIGHT = '#4F46E512';
const ACCENT_BORDER = '#4F46E530';
const RED = '#EF4444';
const GREEN = '#16A34A';
const AMBER = '#F59E0B';
const TEAL = '#0D9488';
const PINK = '#BE185D';

type Tab = 'eval' | 'local' | 'systemic';

// ─── Sub-components ───────────────────────────────────────────────────────────

function SCard({ title, icon, children, colors, ac }: {
  title: string; icon: string;
  children: React.ReactNode;
  colors: ReturnType<typeof useColors>;
  ac?: string;
}) {
  const col = ac ?? ACCENT;
  return (
    <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={s.cardHdr}>
        <View style={[s.cardIco, { backgroundColor: col + '18' }]}>
          <Ionicons name={icon as any} size={14} color={col} />
        </View>
        <Text style={[s.cardTit, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

type RowLevel = 'critical' | 'warning' | 'highlight' | 'safe' | 'ci';

function Row({ label, detail, level, colors }: {
  label: string; detail?: string; level?: RowLevel;
  colors: ReturnType<typeof useColors>;
}) {
  const dot =
    level === 'critical' || level === 'ci' ? RED :
    level === 'warning' ? AMBER :
    level === 'highlight' ? ACCENT :
    level === 'safe' ? GREEN : colors.mutedForeground;
  const bg =
    level === 'critical' || level === 'ci' ? RED + '08' :
    level === 'highlight' ? ACCENT_LIGHT :
    level === 'safe' ? GREEN + '08' : 'transparent';
  const bc =
    level === 'critical' || level === 'ci' ? RED + '22' :
    level === 'highlight' ? ACCENT_BORDER :
    level === 'safe' ? GREEN + '20' : 'transparent';
  const lc =
    level === 'critical' || level === 'ci' ? RED :
    level === 'highlight' ? ACCENT :
    level === 'safe' ? GREEN : colors.text;
  const ff =
    level === 'highlight' || level === 'critical' || level === 'ci' || level === 'safe'
      ? 'Inter-SemiBold' : 'Inter-Medium';
  return (
    <View style={[s.row, { backgroundColor: bg, borderColor: bc, borderWidth: bg !== 'transparent' ? 1 : 0, borderRadius: 9, marginBottom: 7 }]}>
      <View style={[s.dot, { backgroundColor: dot }]} />
      <View style={{ flex: 1 }}>
        <Text style={[s.rowLbl, { color: lc, fontFamily: ff }]}>{label}</Text>
        {detail ? <Text style={[s.rowDtl, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{detail}</Text> : null}
      </View>
    </View>
  );
}

function Banner({ text, level, colors }: { text: string; level: 'info' | 'warning' | 'critical' | 'safe'; colors: ReturnType<typeof useColors> }) {
  const c = level === 'critical' ? RED : level === 'warning' ? AMBER : level === 'safe' ? GREEN : ACCENT;
  const ic = level === 'critical' ? 'warning-outline' : level === 'warning' ? 'alert-circle-outline' : level === 'safe' ? 'checkmark-circle-outline' : 'information-circle-outline';
  return (
    <View style={[s.banner, { backgroundColor: c + '10', borderColor: c + '30' }]}>
      <Ionicons name={ic as any} size={12} color={c} style={{ marginRight: 7, marginTop: 1 }} />
      <Text style={[s.bannerTxt, { color: c, fontFamily: 'Inter-Medium' }]}>{text}</Text>
    </View>
  );
}

function TrialBadge({ name, colors }: { name: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[s.trial, { backgroundColor: ACCENT_LIGHT, borderColor: ACCENT_BORDER }]}>
      <Text style={[s.trialTxt, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>{name}</Text>
    </View>
  );
}

function GPARow({ score, os, color }: { score: string; os: string; color: string }) {
  const { t } = useLanguage();
  return (
    <View style={[s.gpaRow, { borderColor: color + '35', backgroundColor: color + '08' }]}>
      <View style={[s.gpaScore, { backgroundColor: color }]}>
        <Text style={[s.gpaScoreTxt, { fontFamily: 'Inter-Bold' }]}>{score}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[s.gpaOS, { color, fontFamily: 'Inter-Bold' }]}>{os}</Text>
        <Text style={[s.gpaLbl, { color: '#6B7280', fontFamily: 'Inter-Regular' }]}>{t('brainMets.ui.survieMedianeCbs')}</Text>
      </View>
    </View>
  );
}

function DrugChip({ name, detail, color, colors }: { name: string; detail: string; color: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[s.chip, { borderColor: color + '40', backgroundColor: color + '10' }]}>
      <Text style={[s.chipName, { color, fontFamily: 'Inter-Bold' }]}>{name}</Text>
      <Text style={[s.chipDtl, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{detail}</Text>
    </View>
  );
}

// ─── TAB 1 : Évaluation & Classification ─────────────────────────────────────

function EvalContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  const { t } = useLanguage();
  return (
    <>
      <Banner level="info" colors={colors}
        text={t('brainMets.ui.metastasesCerebralesMc15')} />

      <SCard title={t('brainMets.ui.presentationClinique')} icon="pulse-outline" colors={colors}>
        <Row label={t('brainMets.ui.cephalees50SigneLe')} detail={t('brainMets.ui.cephaleesMatinalesAggraveesAu')} level="highlight" colors={colors} />
        <Row label={t('brainMets.ui.deficitsNeurologiquesFocaux30')} detail={t('brainMets.ui.hemiparesieTroubleDuLangage')} colors={colors} />
        <Row label={t('brainMets.ui.crisesEpileptiques2025')} detail={t('brainMets.ui.focalesOuGeneraliseesToute')} level="warning" colors={colors} />
        <Row label={t('brainMets.ui.troublesCognitifsDeLa')} detail={t('brainMets.ui.alterationMemoireDesorientationRalentissement')} level="warning" colors={colors} />
        <Row label={t('brainMets.ui.syndromeCerebelleuxMetastasesFosse')} detail={t('brainMets.ui.ataxieDysmetrieNystagmusFrequent')} level="critical" colors={colors} />
      </SCard>

      <SCard title={t('brainMets.ui.imagerieIrmCerebraleAvec')} icon="desktop-outline" colors={colors}>
        <Row label={t('brainMets.ui.irmCerebraleAvecGadolinium')} detail={t('brainMets.ui.sequencesT1SansAvec')} level="highlight" colors={colors} />
        <Row label={t('brainMets.ui.specificiteDuRehaussementGadolinium')} detail={t('brainMets.ui.priseDeContrastePeripherique')} colors={colors} />
        <Row label={t('brainMets.ui.irmMedullaireSiSignes')} detail={t('brainMets.ui.rehaussementMeningeNodulesSur')} level="critical" colors={colors} />
        <Row label={t('brainMets.ui.surveillancePostTraitementIrm')} detail={t('brainMets.ui.pseudoProgressionRadioInduite')} level="warning" colors={colors} />
      </SCard>

      <SCard title={t('brainMets.ui.scoreGpaBreastGraded')} icon="bar-chart-outline" colors={colors}>
        <TrialBadge name={t('brainMets.ui.sperdutoPwEtAl')} colors={colors} />
        <View style={[s.gpaTable, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          {/* Published Breast GPA worksheet: Sperduto, J Clin Oncol 2020;38:3773, Table 3 */}
          {[
            ['Variable', '0 point', t('brainMets.ui.k05Point'), '1 point', t('brainMets.ui.k15Point')],
            [t('brainMets.ui.age'), t('brainMets.ui.k60Ans'), t('brainMets.ui.k60Ans2'), '—', '—'],
            ['KPS', '≤ 60', '70–80', '90–100', '—'],
            [t('brainMets.ui.nbMc'), '≥ 2', '1', '—', '—'],
            [t('brainMets.ui.ecm'), t('brainMets.ui.ecmPresent'), t('brainMets.ui.ecmAbsent'), '—', '—'],
            [t('brainMets.ui.sousType'), 'TN', t('brainMets.ui.rhHer2'), '—', 'HER2+'],
          ].map((r, ri) => (
            <View key={ri} style={[s.gpaTableRow, ri === 0 && { backgroundColor: ACCENT_LIGHT }, { borderBottomColor: colors.border, borderBottomWidth: ri < 5 ? 1 : 0 }]}>
              {r.map((cell, ci) => (
                <Text key={ci} style={[s.gpaCell, {
                  color: ri === 0 ? ACCENT : colors.text,
                  fontFamily: ri === 0 || ci === 0 ? 'Inter-SemiBold' : 'Inter-Regular',
                  flex: ci === 0 ? 1.2 : 1,
                }]}>{cell}</Text>
              ))}
            </View>
          ))}
        </View>
        <View style={{ height: 10 }} />
        <GPARow score="0–1" os={t('brainMets.ui.k6Mois')} color={RED} />
        <View style={{ height: 5 }} />
        <GPARow score={t('brainMets.ui.k152')} os={t('brainMets.ui.k13Mois')} color={AMBER} />
        <View style={{ height: 5 }} />
        <GPARow score={t('brainMets.ui.k253')} os={t('brainMets.ui.k24Mois')} color={TEAL} />
        <View style={{ height: 5 }} />
        <GPARow score={t('brainMets.ui.k354')} os={t('brainMets.ui.k36Mois')} color={GREEN} />
        <View style={{ height: 8 }} />
        <Row label={t('brainMets.ui.leGpaBreastEst')} detail={t('brainMets.ui.her2AvecBonKps')} level="highlight" colors={colors} />
      </SCard>

      <SCard title={t('brainMets.ui.classificationDecisionTherapeutique')} icon="layers" colors={colors}>
        <Row label={t('brainMets.ui.lesionsOligometastatiques14')} detail={t('brainMets.ui.traitementLocalPrefereSrs')} level="highlight" colors={colors} />
        <Row label={t('brainMets.ui.lesionsMultiples4Ou')} detail={t('brainMets.ui.wbrtAvecProtectionHippocampique')} level="warning" colors={colors} />
        <Row label={t('brainMets.ui.carcinomatoseLeptomeningeeLmc')} detail={t('brainMets.ui.pronosticSombreOs4')} level="critical" colors={colors} />
        <Row label={t('brainMets.ui.kps60OuGpa')} detail={t('brainMets.ui.wbrtNeBeneficiePas')} level="critical" colors={colors} />
        <Row label={t('brainMets.ui.bilanSystemiqueConcomitantIndispensable')} detail={t('brainMets.ui.statutDExtensionExtra')} level="warning" colors={colors} />
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Sperduto PW, et al. GPA Breast — JCO 2020;38:3773 · ESMO Metastatic Breast Cancer CPG 2021 · NCCN Breast Cancer v3.2024 · Mulvenna P, et al. QUARTZ Trial — Lancet 2016;388:2004
        </Text>
      </View>
    </>
  );
}

// ─── TAB 2 : Traitements Locaux ───────────────────────────────────────────────

function LocalContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  const { t } = useLanguage();
  return (
    <>
      <Banner level="info" colors={colors}
        text={t('brainMets.ui.esmoCategorieIPour')} />

      <SCard title={t('brainMets.ui.radiochirurgieStereotaxiqueSrsStandard')} icon="locate-outline" colors={colors}>
        <TrialBadge name={t('brainMets.ui.ncctgN0574Chang2009')} colors={colors} />
        <Row label={t('brainMets.ui.indicationsSrs14')} detail={t('brainMets.ui.gammaKnifeLeksellLinac')} level="highlight" colors={colors} />
        <Row label={t('brainMets.ui.superioriteNeurocognitiveVsWbrt')} detail={t('brainMets.ui.srsSeuleVsSrs')} level="safe" colors={colors} />
        <Row label={t('brainMets.ui.srsJusquA10')} detail={t('brainMets.ui.essaisJaponaisYamamoto2014')} level="highlight" colors={colors} />
        <Row label={t('brainMets.ui.srsIterativeRetraitementDes')} detail={t('brainMets.ui.avantageMajeurVsWbrt')} level="highlight" colors={colors} />
        <Row label={t('brainMets.ui.pseudoProgressionPostSrs')} detail={t('brainMets.ui.k36MoisPost')} level="warning" colors={colors} />
        <Row label={t('brainMets.ui.radiochirurgieCavitePostChirurgicale')} detail={t('brainMets.ui.apresResectionChirurgicaleSrs')} level="safe" colors={colors} />
      </SCard>

      <SCard title={t('brainMets.ui.chirurgieIndicationsSelectionnees')} icon="cut-outline" colors={colors}>
        <Row label={t('brainMets.ui.resectionLesionUnique3')} detail={t('brainMets.ui.kps70LesionAccessible')} level="highlight" colors={colors} />
        <Row label={t('brainMets.ui.beneficeDeLaResection')} detail={t('brainMets.ui.ncctgN107cBrown2017')} colors={colors} />
        <Row label={t('brainMets.ui.lesionDeLaFosse')} detail={t('brainMets.ui.urgenceChirurgicaleDerivationVentriculaire')} level="critical" colors={colors} />
        <Row label={t('brainMets.ui.contreIndicationsChirurgicales')} detail={t('brainMets.ui.kps60LesionsMultiples')} level="warning" colors={colors} />
      </SCard>

      <SCard title={t('brainMets.ui.radiotherapiePanEncephaliqueWbrt')} icon="flash-outline" colors={colors} ac={AMBER}>
        <Row label={t('brainMets.ui.indicationsWbrt4Lesions')} detail={t('brainMets.ui.k30Gy10Fractions')} level="warning" colors={colors} />
        <Row label={t('brainMets.ui.wbrtAvecEpargneHippocampique')} detail={t('brainMets.ui.hsWbrtDoseReduite')} level="highlight" colors={colors} />
        <Row label={t('brainMets.ui.memantineEbixaWbrtRtog')} detail={t('brainMets.ui.memantine20MgJ')} level="highlight" colors={colors} />
        <Row label={t('brainMets.ui.wbrtProphylactiqueNonRecommandee')} detail={t('brainMets.ui.differenceAvecCbpcCancer')} level="ci" colors={colors} />
        <Row label={t('brainMets.ui.toxicitesWbrtAConnaitre')} detail={t('brainMets.ui.aiguesFatigueCephaleesNausees')} level="warning" colors={colors} />
      </SCard>

      <SCard title={t('brainMets.ui.dexamethasoneProtocolePeriTraitement')} icon="water-outline" colors={colors}>
        <Row label={t('brainMets.ui.indicationToutSymptomeNeurologique')} detail={t('brainMets.ui.k4Mg4J')} level="critical" colors={colors} />
        <Row label={t('brainMets.ui.reductionProgressiveApresRt')} detail={t('brainMets.ui.decroissanceHebdomadaire1612')} level="warning" colors={colors} />
        <Row label={t('brainMets.ui.effetsIndesirablesDeLa')} detail={t('brainMets.ui.diabeteCortisoniqueGlycemieQuotidienne')} level="warning" colors={colors} />
        <Row label={t('brainMets.ui.pneumocystosePcpProphylaxieCotrimoxazole')} detail={t('brainMets.ui.bactrim480Mg1')} level="critical" colors={colors} />
        <Row label={t('brainMets.ui.contreIndicationsRelativesA')} detail={t('brainMets.ui.diabeteDesequilibreHba1c10')} colors={colors} />
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Chang EL, et al. NCCTG N0574 — Lancet Oncol 2009;10:1037 · Brown PD, et al. NCCTG N107C — Lancet Oncol 2017;18:1049 · Gondi V, et al. RTOG 0933 — JCO 2014;32:3810 · Brown PD, et al. NRGCC001 — JAMA 2020;323:1044 · ESMO Metastatic BC CPG 2021
        </Text>
      </View>
    </>
  );
}

// ─── TAB 3 : Traitements Systémiques CNS-Actifs ───────────────────────────────

function SystemicContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  const { t } = useLanguage();
  return (
    <>
      <Banner level="warning" colors={colors}
        text={t('brainMets.ui.laPenetranceDeLa')} />

      <SCard title={t('brainMets.ui.her2AgentsCnsActifs')} icon="star" colors={colors} ac={PINK}>
        <TrialBadge name={t('brainMets.ui.her2climbMurthy20201ere')} colors={colors} />
        <Row label={t('brainMets.ui.tucatinibTrastuzumabCapecitabineStandard')} detail={t('brainMets.ui.her2climb48DesPatientes')} level="safe" colors={colors} />
        <Row label={t('brainMets.ui.posologieTucatinib300Mg')} detail={t('brainMets.ui.avecTrastuzumab6Mg')} level="highlight" colors={colors} />
        <Row label={t('brainMets.ui.tDxdTrastuzumabDeruxtecan')} detail={t('brainMets.ui.destinyBreast03OrrIntracranienne')} level="highlight" colors={colors} />
        <Row label={t('brainMets.ui.lapatinibCapecitabineActiviteCns')} detail={t('brainMets.ui.landscapeTrialLapatinibCape')} level="warning" colors={colors} />
        <Row label={t('brainMets.ui.neratinibCapecitabineNalaTrial')} detail={t('brainMets.ui.nalaDelaiDeLa')} colors={colors} />
        <Row label={t('brainMets.ui.trastuzumabIntrathecalHer2Lmc')} detail={t('brainMets.ui.seriesDeCasReponse')} level="warning" colors={colors} />
        <Row label={t('brainMets.ui.pertuzumabPasDePenetrance')} detail={t('brainMets.ui.pertuzumabAnticorpsMonoclonalPoids')} level="ci" colors={colors} />
      </SCard>

      <SCard title={t('brainMets.ui.tripleNegatifApprocheDes')} icon="locate-outline" colors={colors} ac={RED}>
        <Row label={t('brainMets.ui.chimiotherapiePasDAgent')} detail={t('brainMets.ui.carboplatinePaclitaxelHebdomadaireReference')} level="warning" colors={colors} />
        <Row label={t('brainMets.ui.pembrolizumabKeynote522355')} detail={t('brainMets.ui.igg4AnticorpsMonoclonalNe')} level="ci" colors={colors} />
        <Row label={t('brainMets.ui.rtLocaleSrsChimio')} detail={t('brainMets.ui.controleLocalParSrs')} level="highlight" colors={colors} />
        <Row label={t('brainMets.ui.gbrca12MuteTn')} detail={t('brainMets.ui.olympiadSoloOlaparibOrr')} colors={colors} />
      </SCard>

      <SCard title={t('brainMets.ui.rhHer2McMoins')} icon="trending-up" colors={colors} ac={TEAL}>
        <Row label={t('brainMets.ui.abemaciclibMeilleurePenetranceBhe')} detail={t('brainMets.ui.donneesPrecliniquesEtCas')} level="highlight" colors={colors} />
        <Row label={t('brainMets.ui.hormonotherapieAiFulvestrantPas')} detail={t('brainMets.ui.aContinuerPourControle')} colors={colors} />
        <Row label={t('brainMets.ui.evolutionCerebraleSousHormonotherapie')} detail={t('brainMets.ui.lesMcRhSurviennent')} colors={colors} />
      </SCard>

      <SCard title={t('brainMets.ui.carcinomatoseLeptomeningeeLmc2')} icon="warning-outline" colors={colors} ac={RED}>
        <Banner level="critical" colors={colors} text={t('brainMets.ui.lmcPronosticTresSevere')} />
        <View style={{ height: 6 }} />
        <Row label={t('brainMets.ui.diagnosticIrmCerebraleMedullaire')} detail={t('brainMets.ui.irmRehaussementMeningeNodules')} level="critical" colors={colors} />
        <Row label={t('brainMets.ui.wbrtFocaleSurSites')} detail={t('brainMets.ui.wbrtEtenduePasDe')} level="warning" colors={colors} />
        <Row label={t('brainMets.ui.chimiotherapieIntrathecaleMethotrexateOu')} detail={t('brainMets.ui.mtx15MgIt')} level="warning" colors={colors} />
        <Row label={t('brainMets.ui.her2LmcTrastuzumabIntrathecal')} detail={t('brainMets.ui.trastuzumabItReponseDocumentee')} level="highlight" colors={colors} />
        <Row label={t('brainMets.ui.soinsPalliatifsPrecocesComposante')} detail={t('brainMets.ui.douleurCephaleesRadiculopathiesAntalgiques')} level="critical" colors={colors} />
      </SCard>

      <SCard title={t('brainMets.ui.penetranceBheResumePar')} icon="git-branch" colors={colors}>
        <View style={{ marginBottom: 4 }}>
          <DrugChip name="Tucatinib" detail={t('brainMets.ui.penetranceBheEleveeTki')} color={GREEN} colors={colors} />
          <View style={{ height: 6 }} />
          <DrugChip name={t('brainMets.ui.tDxdTrastuzumabDeruxtecan2')} detail={t('brainMets.ui.activiteCnsCroissanteMecanisme')} color={GREEN} colors={colors} />
          <View style={{ height: 6 }} />
          <DrugChip name="Lapatinib" detail={t('brainMets.ui.penetranceModereeEfficaceMais')} color={TEAL} colors={colors} />
          <View style={{ height: 6 }} />
          <DrugChip name="Abemaciclib (CDK4/6i)" detail={t('brainMets.ui.penetranceBheSuperieureAux')} color={AMBER} colors={colors} />
          <View style={{ height: 6 }} />
          <DrugChip name="Capécitabine" detail={t('brainMets.ui.petiteMoleculeLegereActivite')} color={AMBER} colors={colors} />
          <View style={{ height: 6 }} />
          <DrugChip name="Olaparib (PARP-i)" detail={t('brainMets.ui.faiblePenetranceBheTheorique')} color={AMBER} colors={colors} />
          <View style={{ height: 6 }} />
          <DrugChip name={t('brainMets.ui.trastuzumabPertuzumabAnticorpsIgg')} detail={t('brainMets.ui.poidsMoleculaireEleveNe')} color={RED} colors={colors} />
          <View style={{ height: 6 }} />
          <DrugChip name="Pembrolizumab / CDK4/6i (palbo, ribo)" detail={t('brainMets.ui.pasDePenetranceBhe')} color={RED} colors={colors} />
        </View>
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('brainMets.ui.murthyRkEtAl')}
        </Text>
      </View>
    </>
  );
}

// ─── MAIN SCREEN ─────────────────────────────────────────────────────────────

export default function BrainMetastasis() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('eval');
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const tabs: { id: Tab; label: string }[] = [
    { id: 'eval', label: t('toolScreens.evaluation') },
    { id: 'local', label: t('brainMets.ui.traitementLocal') },
    { id: 'systemic', label: t('brainMets.ui.systemique') },
  ];

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.brain'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: ACCENT,
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 14 },
          headerShadowVisible: false,
        }}
      />
      <ScrollView
        contentContainerStyle={[s.scroll, { paddingBottom: bottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={[s.hero, { backgroundColor: ACCENT_LIGHT, borderColor: ACCENT_BORDER }]}>
          <View style={[s.heroIcon, { backgroundColor: ACCENT }]}>
            <Ionicons name="hardware-chip-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              {t('brainMets.ui.metastasesCerebrales')}
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('brainMets.ui.srsWbrtGpaBreast')}
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View style={{ flexDirection: 'row', marginBottom: 14 }}>
          {[
            { value: t('brainMets.ui.k3050'), label: 'HER2+', sub: t('brainMets.ui.risqueMc') },
            { value: 'SRS', label: t('brainMets.ui.k14Lesions'), sub: 'Standard ESMO' },
            { value: t('brainMets.ui.k47'), label: t('brainMets.ui.orrCereb'), sub: 'Tucatinib HER2+' },
          ].map((st, i) => (
            <View key={i} style={[s.statCard, { backgroundColor: colors.card, borderColor: colors.border, marginRight: i < 2 ? 7 : 0 }]}>
              <Text style={[s.statVal, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{st.value}</Text>
              <Text style={[s.statLbl, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{st.label}</Text>
              <Text style={[s.statSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{st.sub}</Text>
            </View>
          ))}
        </View>

        {/* Key message */}
        <View style={[s.banner, { backgroundColor: RED + '10', borderColor: RED + '30', marginBottom: 14 }]}>
          <Ionicons name="warning-outline" size={12} color={RED} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.bannerTxt, { color: RED, fontFamily: 'Inter-SemiBold' }]}>
            {t('brainMets.ui.touteSymptomatologieNeurologiqueNouvelle')}
          </Text>
        </View>

        {/* Tabs */}
        <View style={[s.tabBar, { backgroundColor: colors.muted, borderRadius: 14 }]}>
          {tabs.map((t) => (
            <TouchableOpacity
              key={t.id}
              style={[s.tabBtn, tab === t.id && [s.tabActive, { backgroundColor: ACCENT, shadowColor: ACCENT }]]}
              onPress={() => { Haptics.selectionAsync(); setTab(t.id); }}
              activeOpacity={0.8}
            >
              <Text style={[s.tabLabel, {
                color: tab === t.id ? '#FFF' : colors.mutedForeground,
                fontFamily: tab === t.id ? 'Inter-Bold' : 'Inter-Regular',
                fontSize: 11,
              }]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ marginBottom: 8 }}>
          {tab === 'eval' && <EvalContent colors={colors} />}
          {tab === 'local' && <LocalContent colors={colors} />}
          {tab === 'systemic' && <SystemicContent colors={colors} />}
        </View>

        <View style={[s.disclaimer, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.disclaimerTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('brainMets.ui.baseSurEsmoMetastatic')}
          </Text>
        </View>

        <TouchableOpacity
          style={[s.backBtn, { borderColor: ACCENT, backgroundColor: ACCENT_LIGHT }]}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back-outline" size={15} color={ACCENT} style={{ marginRight: 8 }} />
          <Text style={[s.backBtnTxt, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.tdm1BackBtn')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16 },
  hero: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 14, marginBottom: 12 },
  heroIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  heroTitle: { fontSize: 15 },
  heroSub: { fontSize: 11, marginTop: 2, lineHeight: 16 },
  statCard: { flex: 1, borderRadius: 12, borderWidth: 1, padding: 10, alignItems: 'center' },
  statVal: { fontSize: 12 },
  statLbl: { fontSize: 9, marginTop: 2, textAlign: 'center' },
  statSub: { fontSize: 9, marginTop: 1, textAlign: 'center' },
  banner: { flexDirection: 'row', alignItems: 'flex-start', padding: 11, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  bannerTxt: { flex: 1, fontSize: 12, lineHeight: 17 },
  tabBar: { flexDirection: 'row', padding: 4, marginBottom: 14 },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 10 },
  tabActive: { shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 4, elevation: 3 },
  tabLabel: { textAlign: 'center' },
  card: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 12 },
  cardHdr: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  cardIco: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  cardTit: { fontSize: 13, flex: 1 },
  row: { flexDirection: 'row', alignItems: 'flex-start', padding: 6 },
  dot: { width: 5, height: 5, borderRadius: 2.5, marginTop: 7, marginRight: 9, flexShrink: 0 },
  rowLbl: { fontSize: 12, lineHeight: 18, marginBottom: 2 },
  rowDtl: { fontSize: 11, lineHeight: 16 },
  trial: { borderRadius: 8, borderWidth: 1, paddingHorizontal: 9, paddingVertical: 4, marginBottom: 10, alignSelf: 'flex-start' },
  trialTxt: { fontSize: 10 },
  gpaTable: { borderRadius: 10, borderWidth: 1, overflow: 'hidden', marginBottom: 8 },
  gpaTableRow: { flexDirection: 'row', paddingVertical: 7, paddingHorizontal: 8 },
  gpaCell: { fontSize: 10, paddingRight: 4 },
  gpaRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 10, borderWidth: 1.5, padding: 10 },
  gpaScore: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 5, marginRight: 12, minWidth: 36, alignItems: 'center' },
  gpaScoreTxt: { color: '#FFF', fontSize: 12 },
  gpaOS: { fontSize: 14 },
  gpaLbl: { fontSize: 10 },
  chip: { borderRadius: 10, borderWidth: 1, padding: 10 },
  chipName: { fontSize: 12, marginBottom: 3 },
  chipDtl: { fontSize: 11, lineHeight: 15 },
  refBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 11, borderRadius: 12, marginBottom: 12 },
  refTxt: { flex: 1, fontSize: 10, lineHeight: 15 },
  disclaimer: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 12 },
  disclaimerTxt: { flex: 1, fontSize: 11, lineHeight: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnTxt: { fontSize: 15 },
});
