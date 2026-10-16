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

const ACCENT = '#DC2626';
const ACCENT_LIGHT = '#DC262615';
const ACCENT_BORDER = '#DC262630';

type Tab = 'neo' | 'adj' | 'met';

// ─── shared sub-components ───────────────────────────────────────────────────

function SectionCard({ title, icon, children, colors }: {
  title: string; icon: string;
  children: React.ReactNode;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={[sc.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={sc.header}>
        <View style={[sc.iconWrap, { backgroundColor: ACCENT_LIGHT }]}>
          <Ionicons name={icon as any} size={14} color={ACCENT} />
        </View>
        <Text style={[sc.title, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

function Row({ label, detail, level, colors }: {
  label: string; detail?: string;
  level?: 'critical' | 'important' | 'info' | 'highlight';
  colors: ReturnType<typeof useColors>;
}) {
  const dotColor =
    level === 'critical' ? '#EF4444' :
    level === 'highlight' ? ACCENT :
    level === 'important' ? '#F59E0B' : colors.mutedForeground;
  const bg = level === 'critical' ? '#EF444408' : level === 'highlight' ? ACCENT_LIGHT : 'transparent';
  const brd = level === 'critical' ? '#EF444420' : level === 'highlight' ? ACCENT_BORDER : 'transparent';
  return (
    <View style={[sc.row, { backgroundColor: bg, borderColor: brd, borderWidth: bg !== 'transparent' ? 1 : 0, borderRadius: 9, marginBottom: 7 }]}>
      <View style={[sc.dot, { backgroundColor: dotColor }]} />
      <View style={{ flex: 1 }}>
        <Text style={[sc.rowLabel, { color: level === 'critical' ? '#EF4444' : level === 'highlight' ? ACCENT : colors.text, fontFamily: level === 'highlight' || level === 'critical' ? 'Inter-SemiBold' : 'Inter-Medium' }]}>
          {label}
        </Text>
        {detail ? (
          <Text style={[sc.rowDetail, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {detail}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

function TrialBadge({ name, colors }: { name: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[sc.trial, { backgroundColor: ACCENT_LIGHT, borderColor: ACCENT_BORDER }]}>
      <Text style={[sc.trialText, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>{name}</Text>
    </View>
  );
}

function StatRow({ stats, colors }: { stats: { label: string; value: string }[]; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={{ flexDirection: 'row', marginBottom: 10 }}>
      {stats.map((s, i) => (
        <View key={i} style={[sc.statCell, { backgroundColor: colors.background, borderColor: colors.border, marginRight: i < stats.length - 1 ? 6 : 0 }]}>
          <Text style={[sc.statVal, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{s.value}</Text>
          <Text style={[sc.statLbl, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{s.label}</Text>
        </View>
      ))}
    </View>
  );
}

// ─── TAB CONTENT ─────────────────────────────────────────────────────────────

function NeoContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  const { t } = useLanguage();
  return (
    <>
      <View style={[g.alertBanner, { backgroundColor: '#16A34A12', borderColor: '#16A34A35' }]}>
        <Ionicons name="star-outline" size={12} color="#16A34A" style={{ marginRight: 7, marginTop: 1 }} />
        <Text style={[g.alertText, { color: '#16A34A', fontFamily: 'Inter-Medium' }]}>
          {t('tnbcHub.ui.standardDeSoinsTn')}
        </Text>
      </View>

      <SectionCard title={t('tnbcHub.ui.keynote522StandardActuel')} icon="shield"  colors={colors}>
        <TrialBadge name="NEJM 2022 · FDA 2021 · ESMO Grade A" colors={colors} />
        <StatRow stats={[
          { label: 'pCR Pembro', value: t('tnbcHub.ui.k648') },
          { label: 'pCR Placebo', value: t('tnbcHub.ui.k512') },
          { label: 'ΔpCR', value: t('tnbcHub.ui.k136Pts') },
        ]} colors={colors} />
        <StatRow stats={[
          { label: t('tnbcHub.ui.efsHr5Ans'), value: t('tnbcHub.ui.k063') },
          { label: t('tnbcHub.ui.efsA5Ans'), value: t('tnbcHub.ui.k813') },
          { label: 'OS HR', value: t('tnbcHub.ui.k066') },
        ]} colors={colors} />
        <Row label={t('tnbcHub.ui.eligibiliteT2n02Cm')} level="highlight" colors={colors} />
        <Row label={t('tnbcHub.ui.statutPdL1Non')} detail={t('tnbcHub.ui.beneficeDemontreQuelqueSoit')} level="critical" colors={colors} />
        <Row label={t('tnbcHub.ui.schemaNeoadjuvant8Cycles')} detail={t('tnbcHub.ui.phase1Pembro200')} colors={colors} />
        <Row label={t('tnbcHub.ui.surveillanceIraeObligatoire')} detail={t('tnbcHub.ui.bilanThyroidienTshAvant')} level="important" colors={colors} />
        <Row label={t('tnbcHub.ui.contreIndicationsAbsoluesA')} detail={t('tnbcHub.ui.maladieAutoImmuneActive')} level="critical" colors={colors} />
      </SectionCard>

      <SectionCard title={t('tnbcHub.ui.geparnuevoDurvalumabProtocoleRecherche')} icon="git-branch"  colors={colors}>
        <TrialBadge name={t('tnbcHub.ui.jamaOncol2019Lancet')} colors={colors} />
        <StatRow stats={[
          { label: t('tnbcHub.ui.pcrDurval'), value: t('tnbcHub.ui.k534') },
          { label: 'pCR Placebo', value: t('tnbcHub.ui.k442') },
          { label: 'ΔpCR', value: t('tnbcHub.ui.k92Pts') },
        ]} colors={colors} />
        <Row label={t('tnbcHub.ui.durvalumab750MgQ2w')} colors={colors} />
        <Row label={t('tnbcHub.ui.dfsTendancePositiveMais')} detail={t('tnbcHub.ui.donneesOsNonMatures')} level="important" colors={colors} />
        <Row label={t('tnbcHub.ui.atezolizumabImpassion031AlternativeInvestigationnelle')} detail={t('tnbcHub.ui.pcr58Vs41')} colors={colors} />
      </SectionCard>

      <SectionCard title={t('tnbcHub.ui.chimioNeoadjuvanteStandardCi')} icon="layers"  colors={colors}>
        <Row label={t('tnbcHub.ui.ac4Docetaxel4')} detail={t('tnbcHub.ui.carboplatineAuc5Q3wEnvisageable')} colors={colors} />
        <Row label="Dose-dense (ddAC-ddT)" detail={t('tnbcHub.ui.ddAcQ2w4')} colors={colors} />
        <Row label={t('tnbcHub.ui.preTraitementBrca12')} detail={t('tnbcHub.ui.platinesCarboplatineCisplatineCarboplatine')} level="important" colors={colors} />
      </SectionCard>

      <SectionCard title={t('tnbcHub.ui.evaluationDeLaReponse')} icon="bar-chart-outline"  colors={colors}>
        <Row label={t('tnbcHub.ui.irmMammaireMidTraitement')} detail={t('tnbcHub.ui.evalueLaReponseRadiologique')} level="important" colors={colors} />
        <Row label={t('tnbcHub.ui.definitionPcrYpt0Is')} detail={t('tnbcHub.ui.absenceDeCarcinomeInvasif')} colors={colors} />
        <Row label={t('tnbcHub.ui.timingChirurgical36')} colors={colors} />
      </SectionCard>

      <View style={[g.evidBox, { backgroundColor: colors.muted }]}>
        <Text style={[g.evidText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('tnbcHub.ui.schmidPEtAl')}
        </Text>
      </View>
    </>
  );
}

function AdjContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  const { t } = useLanguage();
  return (
    <>
      <View style={[g.alertBanner, { backgroundColor: ACCENT_LIGHT, borderColor: ACCENT_BORDER }]}>
        <Ionicons name="warning-outline" size={12} color={ACCENT} style={{ marginRight: 7, marginTop: 1 }} />
        <Text style={[g.alertText, { color: ACCENT, fontFamily: 'Inter-Medium' }]}>
          {t('tnbcHub.ui.leTraitementAdjuvantTn')}
        </Text>
      </View>

      <SectionCard title={t('tnbcHub.ui.siNeoadjuvantAvecPembrolizumab')} icon="shield"  colors={colors}>
        <Row label={t('tnbcHub.ui.pcrAtteintePembrolizumabAdjuvant')} detail={t('tnbcHub.ui.suiteLogiqueDuBras')} level="highlight" colors={colors} />
        <Row label={t('tnbcHub.ui.nonPcrApresNeo')} detail={t('tnbcHub.ui.donneesCreateXNon')} level="important" colors={colors} />
        <Row label={t('tnbcHub.ui.siGbrca12Olaparib')} detail={t('tnbcHub.ui.combinaisonPembroAdjOlaparib')} level="important" colors={colors} />
      </SectionCard>

      <SectionCard title={t('tnbcHub.ui.capecitabineCreateXSans')} icon="layers"  colors={colors}>
        <TrialBadge name={t('tnbcHub.ui.nejm2017SousGroupe')} colors={colors} />
        <StatRow stats={[
          { label: 'DFS HR (TN)', value: t('tnbcHub.ui.k070') },
          { label: 'OS HR (TN)', value: t('tnbcHub.ui.k052') },
          { label: t('tnbcHub.ui.duree'), value: '8 cycles' },
        ]} colors={colors} />
        <Row label={t('tnbcHub.ui.indicationResiduInvasifNon')} level="highlight" colors={colors} />
        <Row label={t('tnbcHub.ui.dose1250MgM')} detail={t('tnbcHub.ui.reduireA1000Mg')} colors={colors} />
        <Row label={t('tnbcHub.ui.beneficeOsMassifDans')} detail={t('tnbcHub.ui.analyseCbcsg010AsiatiquesConfirme')} level="critical" colors={colors} />
        <Row label={t('tnbcHub.ui.toxicitesPrincipalesASurveiller')} detail={t('tnbcHub.ui.syndromePiedMainHfs')} level="important" colors={colors} />
      </SectionCard>

      <SectionCard title={t('tnbcHub.ui.sacituzumabGovitecanEver132')} icon="locate-outline"  colors={colors}>
        <TrialBadge name={t('tnbcHub.ui.phaseIiiEnCours')} colors={colors} />
        <Row label={t('tnbcHub.ui.indicationInvestigationnelleNonPcr')} detail={t('tnbcHub.ui.ever132Nct04230109Sacituzumab')} level="important" colors={colors} />
        <Row label={t('tnbcHub.ui.nePasPrescrireHors')} level="critical" colors={colors} />
      </SectionCard>

      <SectionCard title="Olaparib — OlympiA (gBRCA1/2+)" icon="git-branch"  colors={colors}>
        <TrialBadge name={t('tnbcHub.ui.nejm2021UpdateAsco')} colors={colors} />
        <StatRow stats={[
          { label: 'iDFS HR', value: t('tnbcHub.ui.k058') },
          { label: 'OS HR', value: t('tnbcHub.ui.k068') },
          { label: t('tnbcHub.ui.duree'), value: t('tnbcHub.ui.k12Ans') },
        ]} colors={colors} />
        <Row label={t('tnbcHub.ui.eligibiliteTnGbrca12')} level="highlight" colors={colors} />
        <Row label={t('tnbcHub.ui.doseFixe300Mg')} detail={t('tnbcHub.ui.nfsMensuel6Mois')} colors={colors} />
        <Row label={t('tnbcHub.ui.siPembroAdjEn')} level="important" colors={colors} />
      </SectionCard>

      <View style={[g.evidBox, { backgroundColor: colors.muted }]}>
        <Text style={[g.evidText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Masuda N, et al. CREATE-X — N Engl J Med 2017; 376:2147 · Tutt ANJ, et al. OlympiA — N Engl J Med 2021; 384:2394 · Schmid P, et al. KEYNOTE-522 adjuvant update ASCO 2023
        </Text>
      </View>
    </>
  );
}

function MetContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  const { t } = useLanguage();
  return (
    <>
      <View style={[g.alertBanner, { backgroundColor: '#7C3AED12', borderColor: '#7C3AED30' }]}>
        <Ionicons name="git-branch" size={12} color="#7C3AED" style={{ marginRight: 7, marginTop: 1 }} />
        <Text style={[g.alertText, { color: '#7C3AED', fontFamily: 'Inter-Medium' }]}>
          {t('tnbcHub.ui.decisionDe1ereLigne')}
        </Text>
      </View>

      <SectionCard title={t('tnbcHub.ui.k1ereLignePembrolizumabChimio')} icon="shield"  colors={colors}>
        <TrialBadge name="NEJM 2022 · FDA 2021 (CPS ≥ 10) · EMA 2022" colors={colors} />
        <StatRow stats={[
          { label: 'OS HR (CPS≥10)', value: t('tnbcHub.ui.k073') },
          { label: 'mOS Pembro', value: t('tnbcHub.ui.k230M') },
          { label: 'mOS Placebo', value: t('tnbcHub.ui.k161M') },
        ]} colors={colors} />
        <Row label={t('tnbcHub.ui.pdL1Cps10')} level="highlight" colors={colors} detail={t('tnbcHub.ui.beneficeOsDemontreUniquement')} />
        <Row label={t('tnbcHub.ui.chimiotherapieDePartenaire3')} detail={t('tnbcHub.ui.nabPaclitaxel100Mg')} colors={colors} />
        <Row label={t('tnbcHub.ui.pembrolizumab200MgQ3w')} colors={colors} />
        <Row label={t('tnbcHub.ui.siProgressionSousPembro')} detail={t('tnbcHub.ui.arreterPembrolizumabPasserA')} level="important" colors={colors} />
      </SectionCard>

      <SectionCard title={t('tnbcHub.ui.k1ereLigneGbrca12')} icon="locate-outline"  colors={colors}>
        <Row label={t('tnbcHub.ui.olaparib300MgBid')} detail={t('tnbcHub.ui.pfsHr058')} level="highlight" colors={colors} />
        <Row label={t('tnbcHub.ui.talazoparib1MgJ')} detail={t('tnbcHub.ui.pfsHr054')} colors={colors} />
        <Row label={t('tnbcHub.ui.brcaPdL1Cps')} detail={t('tnbcHub.ui.parpInhibiteurEnSequence')} level="important" colors={colors} />
        <Row label={t('tnbcHub.ui.brcaSansPdL1')} colors={colors} />
      </SectionCard>

      <SectionCard title={t('tnbcHub.ui.k2emeLigneSacituzumabGovitecan')} icon="flash-outline"  colors={colors}>
        <TrialBadge name="NEJM 2021 · FDA 2020 · EMA 2021 — GAME CHANGER" colors={colors} />
        <StatRow stats={[
          { label: 'OS HR', value: t('tnbcHub.ui.k048') },
          { label: 'mOS SGT', value: t('tnbcHub.ui.k121M') },
          { label: t('tnbcHub.ui.mosChimio'), value: t('tnbcHub.ui.k67M') },
        ]} colors={colors} />
        <StatRow stats={[
          { label: 'PFS HR', value: t('tnbcHub.ui.k041') },
          { label: 'mPFS SGT', value: t('tnbcHub.ui.k56M') },
          { label: t('tnbcHub.ui.mpfsChimio'), value: t('tnbcHub.ui.k17M') },
        ]} colors={colors} />
        <Row label={t('tnbcHub.ui.agentAdcAntiTrop')} level="highlight" colors={colors} detail={t('tnbcHub.ui.expressionTrop2Non')} />
        <Row label={t('tnbcHub.ui.dose10MgKg')} colors={colors} />
        <Row label={t('tnbcHub.ui.eligibiliteAscent2Lignes')} detail={t('tnbcHub.ui.enPratiqueEnFrance')} level="important" colors={colors} />
        <Row label={t('tnbcHub.ui.testUgt1a128Avant')} detail={t('tnbcHub.ui.homozygotes282810')} level="critical" colors={colors} />
        <Row label={t('tnbcHub.ui.toxicitesCritiquesAGerer')} detail={t('tnbcHub.ui.neutropenieG3451')} level="critical" colors={colors} />
        <Row label={t('tnbcHub.ui.ildPneumoniteRare2')} detail={t('tnbcHub.ui.dyspneeNouvelleTdmThorax')} level="important" colors={colors} />
      </SectionCard>

      <SectionCard title={t('tnbcHub.ui.k2emeLigneTDxd')} icon="pulse-outline"  colors={colors}>
        <TrialBadge name="DB06 — ASCO 2024 · Extension HER2-ultralow (2024)" colors={colors} />
        <Row label={t('tnbcHub.ui.statutHer2LowOu')} detail={t('tnbcHub.ui.her2LowIhc1')} level="critical" colors={colors} />
        <Row label={t('tnbcHub.ui.db06TnHer2Low')} detail={t('tnbcHub.ui.pfsHr063')} level="highlight" colors={colors} />
        <Row label={t('tnbcHub.ui.tDxd54')} colors={colors} />
        <Row label={t('tnbcHub.ui.ildPneumoniteToxiciteDe')} detail={t('tnbcHub.ui.incidenceDb04G12')} level="critical" colors={colors} />
        <Row label={t('tnbcHub.ui.enAttenteApprobationEma')} detail={t('tnbcHub.ui.disponibleCompassionateUseOu')} level="important" colors={colors} />
      </SectionCard>

      <SectionCard title={t('tnbcHub.ui.k3emeLigneEtPlus')} icon="ellipsis-horizontal-outline"  colors={colors}>
        <Row label={t('tnbcHub.ui.eribulineEmbracePrefereEn')} detail={t('tnbcHub.ui.osHr081')} level="highlight" colors={colors} />
        <Row label={t('tnbcHub.ui.capecitabine10001250Mg')} detail={t('tnbcHub.ui.optionOraleBienToleree')} colors={colors} />
        <Row label={t('tnbcHub.ui.vinorelbine25MgM')} detail={t('tnbcHub.ui.alternativeOraleDisponibleNeutropenie')} colors={colors} />
        <Row label={t('tnbcHub.ui.platineCisplatineCarboplatineSi')} detail={t('tnbcHub.ui.rr3040En')} colors={colors} />
        <Row label={t('tnbcHub.ui.essaiCliniqueFortementRecommande')} level="critical" colors={colors} detail={t('tnbcHub.ui.accesAuxNouvellesMolecules')} />
      </SectionCard>

      <SectionCard title={t('tnbcHub.ui.sequenceTherapeutiqueRecommandee')} icon="git-commit-outline"  colors={colors}>
        <Row label={t('tnbcHub.ui.k1lPdL1Cps')} level="highlight" colors={colors} />
        <Row label={t('tnbcHub.ui.k1lGbrcaPdL1')} colors={colors} />
        <Row label={t('tnbcHub.ui.k1lPdL1Non')} colors={colors} />
        <Row label={t('tnbcHub.ui.her2LowUltralowTn')} level="important" colors={colors} />
        <Row label={t('tnbcHub.ui.performanceStatusPs2')} level="critical" colors={colors} />
      </SectionCard>

      <View style={[g.evidBox, { backgroundColor: colors.muted }]}>
        <Text style={[g.evidText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('tnbcHub.ui.bardiaAEtAl')}
        </Text>
      </View>
    </>
  );
}

// ─── MAIN SCREEN ─────────────────────────────────────────────────────────────

export default function TnbcHub() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('neo');
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const tabs: { id: Tab; label: string; short: string }[] = [
    { id: 'neo', label: t('tnbcHub.ui.neoadjuvant'), short: t('tnbcHub.ui.neo') },
    { id: 'adj', label: 'Adjuvant', short: 'Adj' },
    { id: 'met', label: t('tnbcHub.ui.metastatique'), short: t('tnbcHub.ui.met') },
  ];

  return (
    <View style={[g.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.tnbc'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: ACCENT,
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 14 },
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        contentContainerStyle={[g.scroll, { paddingBottom: bottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={[g.hero, { backgroundColor: ACCENT_LIGHT, borderColor: ACCENT_BORDER }]}>
          <View style={[g.heroIcon, { backgroundColor: ACCENT }]}>
            <Ionicons name="radio-button-on-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[g.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              {t('tnbcHub.ui.cancerDuSeinTriple')}
            </Text>
            <Text style={[g.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('tnbcHub.ui.erPrHer215')}
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View style={{ flexDirection: 'row', marginBottom: 14 }}>
          {[
            { label: t('tnbcHub.ui.desCbs'), value: t('tnbcHub.ui.k15'), sub: t('tnbcHub.ui.incidenceTn') },
            { label: 'pCR K522', value: t('tnbcHub.ui.k648'), sub: '+Pembrolizumab' },
            { label: 'OS ASCENT', value: t('tnbcHub.ui.k121M'), sub: '2L Sacituzumab' },
          ].map((s, i) => (
            <View key={i} style={[g.statCard, { backgroundColor: colors.card, borderColor: colors.border, marginRight: i < 2 ? 7 : 0 }]}>
              <Text style={[g.statVal, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{s.value}</Text>
              <Text style={[g.statLabel, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{s.label}</Text>
              <Text style={[g.statSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{s.sub}</Text>
            </View>
          ))}
        </View>

        {/* Tabs */}
        <View style={[g.tabBar, { backgroundColor: colors.muted, borderRadius: 14 }]}>
          {tabs.map((t) => (
            <TouchableOpacity
              key={t.id}
              style={[
                g.tabBtn,
                tab === t.id && [g.tabBtnActive, { backgroundColor: ACCENT, shadowColor: ACCENT }],
              ]}
              onPress={() => { Haptics.selectionAsync(); setTab(t.id); }}
              activeOpacity={0.8}
            >
              <Text style={[
                g.tabLabel,
                { color: tab === t.id ? '#FFF' : colors.mutedForeground, fontFamily: tab === t.id ? 'Inter-Bold' : 'Inter-Regular' },
              ]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Content */}
        <View style={{ marginBottom: 8 }}>
          {tab === 'neo' && <NeoContent colors={colors} />}
          {tab === 'adj' && <AdjContent colors={colors} />}
          {tab === 'met' && <MetContent colors={colors} />}
        </View>

        {/* Disclaimer */}
        <View style={[g.disclaimer, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[g.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('tnbcHub.ui.outilDAideA')}
          </Text>
        </View>

        <TouchableOpacity
          style={[g.backBtn, { borderColor: ACCENT, backgroundColor: ACCENT_LIGHT }]}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back-outline" size={15} color={ACCENT} style={{ marginRight: 8 }} />
          <Text style={[g.backBtnText, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.tdm1BackBtn')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

// ─── STYLES ──────────────────────────────────────────────────────────────────

const g = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16 },
  hero: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 14, marginBottom: 12 },
  heroIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  heroTitle: { fontSize: 15 },
  heroSub: { fontSize: 11, marginTop: 2, lineHeight: 16 },
  statCard: { flex: 1, borderRadius: 12, borderWidth: 1, padding: 10, alignItems: 'center' },
  statVal: { fontSize: 14 },
  statLabel: { fontSize: 9, marginTop: 2, textAlign: 'center' },
  statSub: { fontSize: 9, marginTop: 1, textAlign: 'center' },
  tabBar: { flexDirection: 'row', padding: 4, marginBottom: 14 },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 10 },
  tabBtnActive: { shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 4, elevation: 3 },
  tabLabel: { fontSize: 13 },
  alertBanner: { flexDirection: 'row', alignItems: 'flex-start', padding: 11, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  alertText: { flex: 1, fontSize: 12, lineHeight: 17 },
  evidBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 11, borderRadius: 12, marginBottom: 12 },
  evidText: { flex: 1, fontSize: 10, lineHeight: 15 },
  disclaimer: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 12 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnText: { fontSize: 15 },
});

const sc = StyleSheet.create({
  card: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 12 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  iconWrap: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  title: { fontSize: 13, flex: 1 },
  row: { flexDirection: 'row', alignItems: 'flex-start', padding: 6 },
  dot: { width: 5, height: 5, borderRadius: 2.5, marginTop: 7, marginRight: 9, flexShrink: 0 },
  rowLabel: { fontSize: 12, lineHeight: 18, marginBottom: 2 },
  rowDetail: { fontSize: 11, lineHeight: 16 },
  trial: { borderRadius: 8, borderWidth: 1, paddingHorizontal: 9, paddingVertical: 4, marginBottom: 10, alignSelf: 'flex-start' },
  trialText: { fontSize: 10 },
  statCell: { flex: 1, borderRadius: 9, borderWidth: 1, padding: 8, alignItems: 'center' },
  statVal: { fontSize: 13 },
  statLbl: { fontSize: 9, marginTop: 2, textAlign: 'center' },
});
