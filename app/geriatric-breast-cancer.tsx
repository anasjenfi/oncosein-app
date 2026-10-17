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

const ACCENT = '#0D9488';
const ACCENT_LIGHT = '#0D948812';
const ACCENT_BORDER = '#0D948830';

type Tab = 'eval' | 'hormo' | 'chemo';

// ─── Shared sub-components ───────────────────────────────────────────────────

function SCard({ title, icon, children, colors, accentColor }: {
  title: string; icon: string;
  children: React.ReactNode;
  colors: ReturnType<typeof useColors>;
  accentColor?: string;
}) {
  const ac = accentColor ?? ACCENT;
  return (
    <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={s.cardHeader}>
        <View style={[s.cardIcon, { backgroundColor: ac + '18' }]}>
          <Ionicons name={icon as any} size={14} color={ac} />
        </View>
        <Text style={[s.cardTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

type RowLevel = 'critical' | 'warning' | 'highlight' | 'info';

function Row({ label, detail, level, colors }: {
  label: string; detail?: string; level?: RowLevel;
  colors: ReturnType<typeof useColors>;
}) {
  const dotColor =
    level === 'critical' ? '#EF4444' :
    level === 'warning' ? '#F59E0B' :
    level === 'highlight' ? ACCENT : colors.mutedForeground;
  const bg = level === 'critical' ? '#EF444408' : level === 'highlight' ? ACCENT_LIGHT : 'transparent';
  const bc = level === 'critical' ? '#EF444422' : level === 'highlight' ? ACCENT_BORDER : 'transparent';
  return (
    <View style={[s.row, { backgroundColor: bg, borderColor: bc, borderWidth: bg !== 'transparent' ? 1 : 0, borderRadius: 9, marginBottom: 7 }]}>
      <View style={[s.dot, { backgroundColor: dotColor }]} />
      <View style={{ flex: 1 }}>
        <Text style={[s.rowLabel, {
          color: level === 'critical' ? '#EF4444' : level === 'highlight' ? ACCENT : colors.text,
          fontFamily: level === 'highlight' || level === 'critical' ? 'Inter-SemiBold' : 'Inter-Medium',
        }]}>{label}</Text>
        {detail ? <Text style={[s.rowDetail, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{detail}</Text> : null}
      </View>
    </View>
  );
}

function ScoreBadge({ name, colors }: { name: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[s.badge, { backgroundColor: ACCENT_LIGHT, borderColor: ACCENT_BORDER }]}>
      <Text style={[s.badgeText, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>{name}</Text>
    </View>
  );
}

function StatRow({ stats, colors }: { stats: { label: string; value: string; sub?: string }[]; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={{ flexDirection: 'row', marginBottom: 10 }}>
      {stats.map((s2, i) => (
        <View key={i} style={[s.statCell, { backgroundColor: colors.background, borderColor: colors.border, marginRight: i < stats.length - 1 ? 6 : 0 }]}>
          <Text style={[s.statVal, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{s2.value}</Text>
          <Text style={[s.statLbl, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{s2.label}</Text>
          {s2.sub ? <Text style={[s.statSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{s2.sub}</Text> : null}
        </View>
      ))}
    </View>
  );
}

function ClassChip({ label, desc, color, colors }: {
  label: string; desc: string; color: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={[s.classChip, { borderColor: color + '40', backgroundColor: color + '10' }]}>
      <View style={[s.classDot, { backgroundColor: color }]} />
      <View style={{ flex: 1 }}>
        <Text style={[s.classLabel, { color, fontFamily: 'Inter-Bold' }]}>{label}</Text>
        <Text style={[s.classDesc, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{desc}</Text>
      </View>
    </View>
  );
}

// ─── TAB 1 : Évaluation gériatrique ─────────────────────────────────────────

function EvalContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  const { t } = useLanguage();
  return (
    <>
      <View style={[s.banner, { backgroundColor: ACCENT_LIGHT, borderColor: ACCENT_BORDER }]}>
        <Ionicons name="information-circle-outline" size={12} color={ACCENT} style={{ marginRight: 7, marginTop: 1 }} />
        <Text style={[s.bannerText, { color: ACCENT, fontFamily: 'Inter-Medium' }]}>
          {t('geriatricBc.ui.esmoSiog2021Toute')}
        </Text>
      </View>

      <SCard title={t('geriatricBc.ui.outilDeDepistageG8')} icon="filter"  colors={colors}>
        <ScoreBadge name={t('geriatricBc.ui.siogEsmoGradeA')} colors={colors} />
        <StatRow stats={[
          { label: t('geriatricBc.ui.scoreMax'), value: '17', sub: 'G8 score' },
          { label: t('geriatricBc.ui.seuilAlarme'), value: '≤ 14', sub: t('geriatricBc.ui.egsComplete') },
          { label: t('geriatricBc.ui.sensibilite'), value: t('geriatricBc.ui.k87'), sub: t('geriatricBc.ui.vulnerabilite') },
        ]} colors={colors} />
        <Row label={t('geriatricBc.ui.g81417Evaluation')} level="critical" colors={colors} />
        <Row label={t('geriatricBc.ui.g814PatienteApte')} detail={t('geriatricBc.ui.reevaluerSiComplicationIntercurrente')} level="highlight" colors={colors} />
        <Row label={t('geriatricBc.ui.k8ItemsG8Perte')} detail={t('geriatricBc.ui.scoreEnMoinsDe')} colors={colors} />
      </SCard>

      <SCard title={t('geriatricBc.ui.evaluationGeriatriqueStandardiseeEgs')} icon="clipboard"  colors={colors}>
        <Row label={t('geriatricBc.ui.autonomieAdlKatzEt')} detail={t('geriatricBc.ui.adl6FonctionsDe')} level="highlight" colors={colors} />
        <Row label={t('geriatricBc.ui.comorbiditesCirsGCumulative')} detail={t('geriatricBc.ui.cirsG6Points')} level="warning" colors={colors} />
        <Row label={t('geriatricBc.ui.fonctionCognitiveMocaOu')} detail={t('geriatricBc.ui.moca2630Trouble')} level="critical" colors={colors} />
        <Row label={t('geriatricBc.ui.etatNutritionnelMnaAlbuminemie')} detail={t('geriatricBc.ui.mna17DenutritionConfirmee')} level="warning" colors={colors} />
        <Row label={t('geriatricBc.ui.risqueDeChutesTimed')} detail={t('geriatricBc.ui.tug20SecondesRisque')} colors={colors} />
        <Row label={t('geriatricBc.ui.depressionGds15Geriatric')} detail={t('geriatricBc.ui.gds156Depression')} colors={colors} />
        <Row label={t('geriatricBc.ui.polypharmacieListeMedicamentsInteractions')} detail={t('geriatricBc.ui.k5MedicamentsPolypharmacieVerifier')} level="critical" colors={colors} />
        <Row label={t('geriatricBc.ui.soutienSocialEtEnvironnemental')} detail={t('geriatricBc.ui.evaluerAidantPresentTransport')} colors={colors} />
      </SCard>

      <SCard title={t('geriatricBc.ui.classificationSiogDecisionTherapeutique')} icon="layers"  colors={colors}>
        <ScoreBadge name="SIOG 2021 — Lancet Oncol · ESMO Guidelines 2023" colors={colors} />
        <ClassChip label={t('geriatricBc.ui.patienteFit')} desc={t('geriatricBc.ui.g814PasD')} color="#16A34A" colors={colors} />
        <View style={{ height: 8 }} />
        <ClassChip label={t('geriatricBc.ui.patienteVulnerable')} desc={t('geriatricBc.ui.g814DeficitsCorrigeables')} color="#F59E0B" colors={colors} />
        <View style={{ height: 8 }} />
        <ClassChip label={t('geriatricBc.ui.patienteFragile')} desc={t('geriatricBc.ui.g814DeficitsNon')} color="#EF4444" colors={colors} />
        <View style={{ height: 8 }} />
        <Row label={t('geriatricBc.ui.laCategorieSiogDetermine')} detail={t('geriatricBc.ui.vulnerableFragileLOptimisation')} level="highlight" colors={colors} />
      </SCard>

      <SCard title={t('geriatricBc.ui.bilanPreTherapeutiqueSpecifique')} icon="pulse-outline"  colors={colors}>
        <Row label={t('geriatricBc.ui.clairanceCreatinineCrclCockcroft')} detail={t('geriatricBc.ui.crclSouventSurestimeeChez')} level="critical" colors={colors} />
        <Row label={t('geriatricBc.ui.bilanCardiaqueComplet')} detail={t('geriatricBc.ui.ecgDetectionArythmiesFa')} level="critical" colors={colors} />
        <Row label={t('geriatricBc.ui.nfsBilanHepatiqueAlbuminemie')} detail={t('geriatricBc.ui.reserveMedullaireReduiteApres')} colors={colors} />
        <Row label={t('geriatricBc.ui.bilanOsseuxDexaScan')} detail={t('geriatricBc.ui.tScore25')} level="warning" colors={colors} />
        <Row label={t('geriatricBc.ui.statutHormonalFshEstradiol')} detail={t('geriatricBc.ui.confirmerMenopauseSi60')} colors={colors} />
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Biganzoli L, et al. SIOG-ESMO Breast Cancer Older Adults — Lancet Oncol 2021; 22:e337 · Hurria A, et al. NCCN Older Adult Oncology 2022 · Pallis AG, et al. Ann Oncol 2011 · ESMO Early Breast Cancer CPG 2023
        </Text>
      </View>
    </>
  );
}

// ─── TAB 2 : Chirurgie & Hormonothérapie ────────────────────────────────────

function HormoContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  const { t } = useLanguage();
  return (
    <>
      <View style={[s.banner, { backgroundColor: '#7C3AED12', borderColor: '#7C3AED30' }]}>
        <Ionicons name="cut-outline" size={12} color="#7C3AED" style={{ marginRight: 7, marginTop: 1 }} />
        <Text style={[s.bannerText, { color: '#7C3AED', fontFamily: 'Inter-Medium' }]}>
          {t('geriatricBc.ui.laChirurgieResteLe')}
        </Text>
      </View>

      <SCard title={t('geriatricBc.ui.chirurgieAdaptations65Ans')} icon="cut-outline"  colors={colors} accentColor="#7C3AED">
        <Row label={t('geriatricBc.ui.mastectomieOuChirurgieConservatrice')} detail={t('geriatricBc.ui.bcsRtAdjuvanteMastectomie')} level="highlight" colors={colors} />
        <Row label={t('geriatricBc.ui.ganglionSentinelleSlnbStandard')} detail={t('geriatricBc.ui.soundTrialSlnbVs')} level="highlight" colors={colors} />
        <Row label={t('geriatricBc.ui.anesthesieLocoregionaleFavorisee')} detail={t('geriatricBc.ui.alrRachianesthesiePeriduralPreferee')} level="warning" colors={colors} />
        <Row label={t('geriatricBc.ui.hormonotherapiePremiereHt1Rh')} detail={t('geriatricBc.ui.uniquementSiFragileInoperable')} level="critical" colors={colors} />
        <Row label={t('geriatricBc.ui.letrozole25Mg')} detail={t('geriatricBc.ui.reponseSuperieureAuTamoxifene')} colors={colors} />
      </SCard>

      <SCard title={t('geriatricBc.ui.hormonotherapieAdjuvanteRhPost')} icon="pulse-outline"  colors={colors}>
        <Row label={t('geriatricBc.ui.inhibiteursDAromatase1ere')} detail={t('geriatricBc.ui.letrozole25Mg2')} level="highlight" colors={colors} />
        <Row label={t('geriatricBc.ui.tamoxifene20MgJ')} detail={t('geriatricBc.ui.ciAuxAiOsteoporose')} level="warning" colors={colors} />
        <Row label={t('geriatricBc.ui.dureeHormonotherapie5Ans')} detail={t('geriatricBc.ui.patienteFragile5Ans')} level="warning" colors={colors} />
        <Row label={t('geriatricBc.ui.toxicitesAiSpecifiquesA')} detail={t('geriatricBc.ui.arthralgiesMyalgies40Plus')} level="warning" colors={colors} />
        <Row label={t('geriatricBc.ui.supplementationSystematiqueSousAi')} detail={t('geriatricBc.ui.calcium1000MgJ')} level="critical" colors={colors} />
      </SCard>

      <SCard title={t('geriatricBc.ui.cdk46InhibiteursPatiente')} icon="flash-outline"  colors={colors}>
        <Row label={t('geriatricBc.ui.abemaciclibVerzeniosPrefereChez')} detail={t('geriatricBc.ui.monarcheAdjuvantNHaut')} level="highlight" colors={colors} />
        <Row label={t('geriatricBc.ui.palbociclibIbranceNecessiteNfs')} detail={t('geriatricBc.ui.neutropenieG3466')} level="warning" colors={colors} />
        <Row label={t('geriatricBc.ui.ribociclibKisqaliSurveillanceQtc')} detail={t('geriatricBc.ui.patiente65AnsSouvent')} level="critical" colors={colors} />
        <Row label={t('geriatricBc.ui.doseReduiteDEmblee')} detail={t('geriatricBc.ui.debuterA80De')} colors={colors} />
      </SCard>

      <SCard title={t('geriatricBc.ui.metastatiqueRhHer2Approche')} icon="trending-up"  colors={colors}>
        <Row label={t('geriatricBc.ui.k1ereLigneAiCdk4')} detail={t('geriatricBc.ui.monaleesa3RibociclibFulvestrant')} colors={colors} />
        <Row label={t('geriatricBc.ui.pik3caMuteAlpelisibFulvestrant')} detail={t('geriatricBc.ui.attentionHyperglycemieSevereG3')} level="critical" colors={colors} />
        <Row label={t('geriatricBc.ui.esr1MutePostAi')} detail={t('geriatricBc.ui.erDegradantOs8')} colors={colors} />
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          ESMO Early Breast Cancer CPG 2023 · ESMO Metastatic Breast Cancer CPG 2021 · SIOG Recommendations — Lancet Oncol 2021 · NCCN Older Adult Oncology v2.2024 · RESPECT (Sawaki, J Clin Oncol 2020) · BIG 1-98, ATAC · monarchE (ASCO 2023) · SOLAR-1 (NEJM 2019)
        </Text>
      </View>
    </>
  );
}

// ─── TAB 3 : Chimiothérapie & Thérapies Ciblées ─────────────────────────────

function ChemoContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  const { t } = useLanguage();
  return (
    <>
      <View style={[s.banner, { backgroundColor: '#EF444410', borderColor: '#EF444430' }]}>
        <Ionicons name="warning-outline" size={12} color="#EF4444" style={{ marginRight: 7, marginTop: 1 }} />
        <Text style={[s.bannerText, { color: '#EF4444', fontFamily: 'Inter-Medium' }]}>
          {t('geriatricBc.ui.gCsfProphylactiqueSystematique')}
        </Text>
      </View>

      <SCard title={t('geriatricBc.ui.principesDAdaptationDe')} icon="options-outline"  colors={colors}>
        <Row label={t('geriatricBc.ui.calculDeLaCrcl')} detail={t('geriatricBc.ui.utiliserCockcroftGaultAvec')} level="critical" colors={colors} />
        <Row label={t('geriatricBc.ui.reductionDeDoseInitiale')} detail={t('geriatricBc.ui.esmoSiogCommencerA')} level="highlight" colors={colors} />
        <Row label={t('geriatricBc.ui.gCsfSystematiqueSi')} detail={t('geriatricBc.ui.filgrastim5GKg')} level="critical" colors={colors} />
        <Row label={t('geriatricBc.ui.monitoringHebdomadaireNfsLes')} detail={t('geriatricBc.ui.nadirJ10J14Selon')} level="warning" colors={colors} />
      </SCard>

      <SCard title={t('geriatricBc.ui.protocolesPreferesChezLa')} icon="layers"  colors={colors}>
        <Row label={t('geriatricBc.ui.paclitaxelHebdomadaire80Mg')} detail={t('geriatricBc.ui.moinsDeNeutropenieQue')} level="highlight" colors={colors} />
        <Row label={t('geriatricBc.ui.capecitabineOraleOptionIdeale')} detail={t('geriatricBc.ui.k10001250MgM')} level="highlight" colors={colors} />
        <Row label={t('geriatricBc.ui.tcDocetaxel75Mg')} detail={t('geriatricBc.ui.alternativeAuxAnthracyclinesChez')} colors={colors} />
        <Row label={t('geriatricBc.ui.eviterSiPossibleAc')} detail={t('geriatricBc.ui.cardiotoxiciteDesAnthracyclinesAugmentee')} level="warning" colors={colors} />
        <Row label={t('geriatricBc.ui.cmfCyclophosphamidePoMethotrexate')} detail={t('geriatricBc.ui.protocoleAncienMaisTolerable')} colors={colors} />
      </SCard>

      <SCard title={t('geriatricBc.ui.chimiotherapieNeoadjuvante65Ans')} icon="arrow-forward-outline"  colors={colors}>
        <Row label={t('geriatricBc.ui.keynote522TnPembrolizumab')} detail={t('geriatricBc.ui.sousGroupe65Ans')} level="highlight" colors={colors} />
        <Row label={t('geriatricBc.ui.reduireDEmbleeLa')} detail={t('geriatricBc.ui.paclitaxelQwPrefereAu')} level="warning" colors={colors} />
        <Row label={t('geriatricBc.ui.siProgressionSousChimio')} detail={t('geriatricBc.ui.nePasCompleterA')} colors={colors} />
      </SCard>

      <SCard title={t('geriatricBc.ui.trastuzumabHer2AdaptationGeriatrique')} icon="heart"  colors={colors} accentColor="#EC4899">
        <Row label={t('geriatricBc.ui.memeBeneficeDemontre65')} detail={t('geriatricBc.ui.reductionRisqueRechuteIdentique')} level="highlight" colors={colors} />
        <Row label={t('geriatricBc.ui.surveillanceLvefRenforceeChez')} detail={t('geriatricBc.ui.echocardiographieBaselineTousLes')} level="critical" colors={colors} />
        <Row label={t('geriatricBc.ui.tDm1KatherineAdapte')} detail={t('geriatricBc.ui.plaquettesFrequemmentBassesChez')} level="warning" colors={colors} />
        <Row label={t('geriatricBc.ui.tDxdDestinyBreast03')} detail={t('geriatricBc.ui.ildRisqueSimilaireMais')} level="critical" colors={colors} />
        <Row label={t('geriatricBc.ui.pertuzumabTrastuzumabEnNeoadjuvant')} detail={t('geriatricBc.ui.diarrhee60SurveillanceNutritionnelle')} colors={colors} />
      </SCard>

      <SCard title={t('geriatricBc.ui.immunotherapiePembrolizumab65Ans')} icon="shield"  colors={colors}>
        <Row label={t('geriatricBc.ui.beneficeKeynote522Confirme')} detail={t('geriatricBc.ui.pasDExclusionD')} level="highlight" colors={colors} />
        <Row label={t('geriatricBc.ui.iraePlusDangereuxChez')} detail={t('geriatricBc.ui.insuffisanceSurrenaleAigueDiagnostic')} level="critical" colors={colors} />
        <Row label={t('geriatricBc.ui.thyroiditeImmunologiqueFrequente')} detail={t('geriatricBc.ui.tshT4lAvantChaque')} level="warning" colors={colors} />
        <Row label={t('geriatricBc.ui.contreIndicationsRenforceesChez')} detail={t('geriatricBc.ui.maladieAutoImmuneActive')} level="critical" colors={colors} />
      </SCard>

      <SCard title={t('geriatricBc.ui.olaparibGbrca12Capecitabine')} icon="locate-outline"  colors={colors}>
        <Row label={t('geriatricBc.ui.olaparibOlympiaGbrca12')} detail={t('geriatricBc.ui.sousGroupe65Ans2')} level="highlight" colors={colors} />
        <Row label={t('geriatricBc.ui.capecitabineCreateX65')} detail={t('geriatricBc.ui.reduireDEmbleeA')} level="warning" colors={colors} />
      </SCard>

      <SCard title={t('geriatricBc.ui.soinsDeSupportOncogeriatriques')} icon="person-add-outline"  colors={colors} accentColor="#0D9488">
        <Row label={t('geriatricBc.ui.supportNutritionnelAlimentationEnrichie')} detail={t('geriatricBc.ui.complementsNutritionflavorOrauxOu')} colors={colors} />
        <Row label={t('geriatricBc.ui.reeducationEtPreventionDes')} detail={t('geriatricBc.ui.kinesitherapiePreventiveRenforcementMusculaire')} level="warning" colors={colors} />
        <Row label={t('geriatricBc.ui.soutienCognitifPendantLe')} detail={t('geriatricBc.ui.chimioCognitionChemoBrain')} colors={colors} />
        <Row label={t('geriatricBc.ui.gestionDeLaPolypharmacie')} detail={t('geriatricBc.ui.revisionMedicamenteuseAvantChaque')} level="critical" colors={colors} />
        <Row label={t('geriatricBc.ui.maintienADomicileVs')} detail={t('geriatricBc.ui.evaluerCapaciteDAdministration')} colors={colors} />
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Pallis AG, et al. SIOG — Ann Oncol 2021 · ASCO G-CSF Guideline 2015 · NCCN Breast Cancer + Older Adult Oncology v2.2024 · ECOG 1199 (J Clin Oncol 2008) · OlympiA ASCO 2022 update · ESMO Breast CPG 2023
        </Text>
      </View>
    </>
  );
}

// ─── MAIN SCREEN ─────────────────────────────────────────────────────────────

export default function GeriatricBreastCancer() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('eval');
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const tabs: { id: Tab; label: string }[] = [
    { id: 'eval', label: t('toolScreens.evaluation') },
    { id: 'hormo', label: t('geriatricBc.ui.chirurgieHormo') },
    { id: 'chemo', label: t('geriatricBc.ui.chimioCible') },
  ];

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.geriatric'),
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
            <Ionicons name="people-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              {t('geriatricBc.ui.cancerDuSein60')}
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('geriatricBc.ui.oncogeriatrieG8CgaSiog')}
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View style={{ flexDirection: 'row', marginBottom: 14 }}>
          {[
            { label: t('geriatricBc.ui.desCas'), value: t('geriatricBc.ui.k40'), sub: t('geriatricBc.ui.k65AnsAuDiag') },
            { label: t('geriatricBc.ui.sensibiliteG8'), value: t('geriatricBc.ui.k87'), sub: t('geriatricBc.ui.seuil1417') },
            { label: t('geriatricBc.ui.gCsf65Ans'), value: 'ASCO 1A', sub: t('geriatricBc.ui.touteChimioCyto') },
          ].map((st, i) => (
            <View key={i} style={[s.statCard, { backgroundColor: colors.card, borderColor: colors.border, marginRight: i < 2 ? 7 : 0 }]}>
              <Text style={[s.statVal, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{st.value}</Text>
              <Text style={[s.statLbl2, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{st.label}</Text>
              <Text style={[s.statSub2, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{st.sub}</Text>
            </View>
          ))}
        </View>

        {/* Key alert */}
        <View style={[s.banner, { backgroundColor: '#EF444410', borderColor: '#EF444430', marginBottom: 14 }]}>
          <Ionicons name="warning-outline" size={12} color="#EF4444" style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.bannerText, { color: '#EF4444', fontFamily: 'Inter-SemiBold' }]}>
            {t('geriatricBc.ui.lAgeSeulNe')}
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

        {/* Tab content */}
        <View style={{ marginBottom: 8 }}>
          {tab === 'eval' && <EvalContent colors={colors} />}
          {tab === 'hormo' && <HormoContent colors={colors} />}
          {tab === 'chemo' && <ChemoContent colors={colors} />}
        </View>

        {/* Disclaimer */}
        <View style={[s.disclaimer, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('geriatricBc.ui.guideBaseSurEsmo')}
          </Text>
        </View>

        <TouchableOpacity
          style={[s.backBtn, { borderColor: ACCENT, backgroundColor: ACCENT_LIGHT }]}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back-outline" size={15} color={ACCENT} style={{ marginRight: 8 }} />
          <Text style={[s.backBtnText, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.tdm1BackBtn')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

// ─── STYLES ──────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16 },
  hero: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 14, marginBottom: 12 },
  heroIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  heroTitle: { fontSize: 15 },
  heroSub: { fontSize: 11, marginTop: 2, lineHeight: 16 },
  statCard: { flex: 1, borderRadius: 12, borderWidth: 1, padding: 10, alignItems: 'center' },
  statVal: { fontSize: 13 },
  statLbl2: { fontSize: 9, marginTop: 2, textAlign: 'center' },
  statSub2: { fontSize: 9, marginTop: 1, textAlign: 'center' },
  banner: { flexDirection: 'row', alignItems: 'flex-start', padding: 11, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  bannerText: { flex: 1, fontSize: 12, lineHeight: 17 },
  tabBar: { flexDirection: 'row', padding: 4, marginBottom: 14 },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 10 },
  tabActive: { shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 4, elevation: 3 },
  tabLabel: { textAlign: 'center' },
  card: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 12 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  cardIcon: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  cardTitle: { fontSize: 13, flex: 1 },
  row: { flexDirection: 'row', alignItems: 'flex-start', padding: 6 },
  dot: { width: 5, height: 5, borderRadius: 2.5, marginTop: 7, marginRight: 9, flexShrink: 0 },
  rowLabel: { fontSize: 12, lineHeight: 18, marginBottom: 2 },
  rowDetail: { fontSize: 11, lineHeight: 16 },
  badge: { borderRadius: 8, borderWidth: 1, paddingHorizontal: 9, paddingVertical: 4, marginBottom: 10, alignSelf: 'flex-start' },
  badgeText: { fontSize: 10 },
  statCell: { flex: 1, borderRadius: 9, borderWidth: 1, padding: 8, alignItems: 'center' },
  statLbl: { fontSize: 9, marginTop: 2, textAlign: 'center' },
  statSub: { fontSize: 9, marginTop: 1, textAlign: 'center' },
  classChip: { borderRadius: 12, borderWidth: 1.5, padding: 12, flexDirection: 'row', alignItems: 'flex-start' },
  classDot: { width: 8, height: 8, borderRadius: 4, marginTop: 5, marginRight: 10, flexShrink: 0 },
  classLabel: { fontSize: 13, marginBottom: 3 },
  classDesc: { fontSize: 11, lineHeight: 16 },
  refBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 11, borderRadius: 12, marginBottom: 12 },
  refText: { flex: 1, fontSize: 10, lineHeight: 15 },
  disclaimer: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 12 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnText: { fontSize: 15 },
});
