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

const ACCENT = '#B45309';
const ACCENT_LIGHT = '#B4530912';
const ACCENT_BORDER = '#B4530930';
const RED = '#EF4444';
const GREEN = '#16A34A';
const AMBER = '#F59E0B';
const VIOLET = '#7C3AED';

type Tab = 'eval' | 'agents' | 'urgences';

// ─── Sub-components ───────────────────────────────────────────────────────────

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

type RowLevel = 'critical' | 'warning' | 'highlight' | 'safe' | 'ci';

function Row({ label, detail, level, colors }: {
  label: string; detail?: string; level?: RowLevel;
  colors: ReturnType<typeof useColors>;
}) {
  const dotColor =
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
  const labelColor =
    level === 'critical' || level === 'ci' ? RED :
    level === 'highlight' ? ACCENT :
    level === 'safe' ? GREEN : colors.text;
  const fw =
    level === 'highlight' || level === 'critical' || level === 'ci' || level === 'safe'
      ? 'Inter-SemiBold' : 'Inter-Medium';
  return (
    <View style={[s.row, { backgroundColor: bg, borderColor: bc, borderWidth: bg !== 'transparent' ? 1 : 0, borderRadius: 9, marginBottom: 7 }]}>
      <View style={[s.dot, { backgroundColor: dotColor }]} />
      <View style={{ flex: 1 }}>
        <Text style={[s.rowLabel, { color: labelColor, fontFamily: fw }]}>{label}</Text>
        {detail ? <Text style={[s.rowDetail, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{detail}</Text> : null}
      </View>
    </View>
  );
}

function Banner({ text, level, colors }: { text: string; level: 'info' | 'warning' | 'critical' | 'safe'; colors: ReturnType<typeof useColors> }) {
  const color = level === 'critical' ? RED : level === 'warning' ? AMBER : level === 'safe' ? GREEN : ACCENT;
  const icon = level === 'critical' ? 'warning-outline' : level === 'warning' ? 'alert-circle-outline' : level === 'safe' ? 'checkmark-circle-outline' : 'information-circle-outline';
  return (
    <View style={[s.banner, { backgroundColor: color + '10', borderColor: color + '30' }]}>
      <Ionicons name={icon as any} size={12} color={color} style={{ marginRight: 7, marginTop: 1 }} />
      <Text style={[s.bannerText, { color, fontFamily: 'Inter-Medium' }]}>{text}</Text>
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

function MirelRow({ score, label, desc, color }: { score: string; label: string; desc: string; color: string }) {
  return (
    <View style={[s.mirelRow, { borderColor: color + '35', backgroundColor: color + '08' }]}>
      <View style={[s.mirelScore, { backgroundColor: color }]}>
        <Text style={[s.mirelScoreText, { fontFamily: 'Inter-Bold' }]}>{score}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[s.mirelLabel, { color, fontFamily: 'Inter-Bold' }]}>{label}</Text>
        <Text style={[s.mirelDesc, { fontFamily: 'Inter-Regular' }]}>{desc}</Text>
      </View>
    </View>
  );
}

function RenalRow({ crCl, dose, colors }: { crCl: string; dose: string; colors: ReturnType<typeof useColors> }) {
  const isCI = dose.startsWith('CI');
  return (
    <View style={[s.renalRow, { backgroundColor: isCI ? RED + '08' : ACCENT_LIGHT, borderColor: isCI ? RED + '30' : ACCENT_BORDER }]}>
      <Text style={[s.renalCrCl, { color: isCI ? RED : ACCENT, fontFamily: 'Inter-Bold' }]}>{crCl}</Text>
      <Text style={[s.renalDose, { color: isCI ? RED : colors.text, fontFamily: isCI ? 'Inter-SemiBold' : 'Inter-Regular' }]}>{dose}</Text>
    </View>
  );
}

// ─── TAB 1 : Évaluation ──────────────────────────────────────────────────────

function EvalContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  const { t } = useLanguage();
  return (
    <>
      <Banner level="info" colors={colors}
        text={t('boneMets.ui.k6575DesCbs')} />

      <SCard title={t('boneMets.ui.presentationCliniqueSre')} icon="pulse-outline" colors={colors}>
        <ScoreBadge name={t('boneMets.ui.sreSkeletalRelatedEvents')} colors={colors} />
        <Row label={t('boneMets.ui.douleurOsseuseSymptomeLe')} detail={t('boneMets.ui.douleurMecaniqueMouvementOu')} level="highlight" colors={colors} />
        <Row label={t('boneMets.ui.fracturePathologique2025')} detail={t('boneMets.ui.sitesARisqueFemur')} level="critical" colors={colors} />
        <Row label={t('boneMets.ui.compressionMedullaireUrgenceOncologique')} detail={t('boneMets.ui.signeDAlarmeDouleur')} level="critical" colors={colors} />
        <Row label={t('boneMets.ui.hypercalcemieMaligne1020')} detail={t('boneMets.ui.symptomesNauseesPolyurieConfusion')} level="critical" colors={colors} />
      </SCard>

      <SCard title={t('boneMets.ui.imagerieDesMetastasesOsseuses')} icon="desktop-outline" colors={colors}>
        <Row label={t('boneMets.ui.scintigraphieOsseuse99mtcDepistage')} detail={t('boneMets.ui.sensibiliteElevee90Specificite')} level="highlight" colors={colors} />
        <Row label={t('boneMets.ui.tdmScannerOsseuxSpecificite')} detail={t('boneMets.ui.specificite85AnalyseCorticale')} level="highlight" colors={colors} />
        <Row label={t('boneMets.ui.irmGoldStandardCompression')} detail={t('boneMets.ui.sensibilite9095Pour')} colors={colors} />
        <Row label={t('boneMets.ui.tepTdmFdgTn')} detail={t('boneMets.ui.superieureALaScinti')} colors={colors} />
        <Row label={t('boneMets.ui.radiographieStandardAnalyseStructurale')} detail={t('boneMets.ui.lesionLytique1Cm')} colors={colors} />
      </SCard>

      <SCard title={t('boneMets.ui.scoreDeMirelsRisque')} icon="bar-chart-outline" colors={colors}>
        <ScoreBadge name={t('boneMets.ui.mirels1989JBone')} colors={colors} />
        <View style={[s.mirelTable, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          {[
            ['Variable', 'Score 1', 'Score 2', 'Score 3'],
            ['Site', t('boneMets.ui.membresSup'), t('boneMets.ui.membresInf'), t('boneMets.ui.periTroch')],
            [t('boneMets.ui.douleur'), t('boneMets.ui.legere'), t('boneMets.ui.moderee'), t('boneMets.ui.fonctionnelle')],
            [t('boneMets.ui.lesion'), t('boneMets.ui.blastique'), t('boneMets.ui.mixte'), t('boneMets.ui.lytique')],
            [t('boneMets.ui.taille'), '< 1/3 cortex', '1/3–2/3', '> 2/3 cortex'],
          ].map((row, ri) => (
            <View key={ri} style={[s.mirelTableRow, ri === 0 && { backgroundColor: ACCENT_LIGHT }, { borderBottomColor: colors.border, borderBottomWidth: ri < 4 ? 1 : 0 }]}>
              {row.map((cell, ci) => (
                <Text key={ci} style={[s.mirelCell, {
                  color: ri === 0 ? ACCENT : colors.text,
                  fontFamily: ri === 0 || ci === 0 ? 'Inter-SemiBold' : 'Inter-Regular',
                  flex: ci === 0 ? 1.1 : 1,
                }]}>{cell}</Text>
              ))}
            </View>
          ))}
        </View>
        <View style={{ height: 10 }} />
        <MirelRow score="≤ 6" label={t('boneMets.ui.risqueFaibleTraitementConservateur')} desc={t('boneMets.ui.radiochimiotherapieAntalgiquesAgentsOsseux')} color={GREEN} />
        <View style={{ height: 6 }} />
        <MirelRow score="7–8" label={t('boneMets.ui.risqueIntermediaireDiscuterEn')} desc={t('boneMets.ui.chirurgiePreventiveADiscuter')} color={AMBER} />
        <View style={{ height: 6 }} />
        <MirelRow score="≥ 9" label={t('boneMets.ui.risqueEleveChirurgieProphylactique')} desc={t('boneMets.ui.osteosyntheseOuProtheseAvant')} color={RED} />
      </SCard>

      <SCard title={t('boneMets.ui.biomarqueursDuRemodelageOsseux')} icon="trending-up" colors={colors}>
        <Row label={t('boneMets.ui.ctxITelopeptideC')} detail={t('boneMets.ui.marqueurPreditLeRisque')} colors={colors} />
        <Row label={t('boneMets.ui.phosphataseAlcalineOsseusePal')} detail={t('boneMets.ui.eleveeSiMetastasesCondensantes')} colors={colors} />
        <Row label={t('boneMets.ui.ntxUrinaireTelopeptideN')} detail={t('boneMets.ui.marqueurDeResorptionOsseuse')} colors={colors} />
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Mirels H, et al. J Bone Joint Surg Am 1989;71:1211 · Coleman RE, et al. Ann Oncol 2020;31:1650 · ESMO Metastatic Breast Cancer CPG 2021 · NCCN Breast Cancer v3.2024 · Theriault RL, et al. JCO 2014
        </Text>
      </View>
    </>
  );
}

// ─── TAB 2 : Agents Osseux ───────────────────────────────────────────────────

function AgentsContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  const { t } = useLanguage();
  return (
    <>
      <Banner level="info" colors={colors}
        text={t('boneMets.ui.touteMetastaseOsseuseConfirmee')} />

      <SCard title={t('boneMets.ui.bilanDentairePreTraitement')} icon="warning-outline" colors={colors} accentColor={RED}>
        <Banner level="critical" colors={colors} text={t('boneMets.ui.neJamaisDemarrerUn')} />
        <View style={{ height: 6 }} />
        <Row label={t('boneMets.ui.panoramiqueDentaireExamenOdf')} detail={t('boneMets.ui.avantToutAgentOsseux')} level="critical" colors={colors} />
        <Row label={t('boneMets.ui.traitementsDentairesInvasifsPrealables')} detail={t('boneMets.ui.extractionsImplantsChirurgieParodontale')} level="critical" colors={colors} />
        <Row label={t('boneMets.ui.hygieneBuccoDentaireRenforcee')} detail={t('boneMets.ui.brossage2JFil')} level="warning" colors={colors} />
        <Row label={t('boneMets.ui.facteursDeRisqueMajores')} detail={t('boneMets.ui.chimioConcomitanteCorticotherapieProlongee')} level="warning" colors={colors} />
        <Row label={t('boneMets.ui.priseEnChargeDe')} detail={t('boneMets.ui.grade1BainsDe')} level="critical" colors={colors} />
      </SCard>

      <SCard title={t('boneMets.ui.acideZoledroniqueZometa4')} icon="water-outline" colors={colors}>
        <ScoreBadge name={t('boneMets.ui.esmoGradeIaNccn')} colors={colors} />
        <Row label={t('boneMets.ui.posologieStandard4Mg')} detail={t('boneMets.ui.q4SemainesLes12')} level="highlight" colors={colors} />
        <Row label={t('boneMets.ui.ajustementRenalObligatoireCockcroft')} level="critical" colors={colors} />
        <View style={{ marginBottom: 8 }}>
          <RenalRow crCl="> 60 mL/min" dose={t('boneMets.ui.k40MgDose')} colors={colors} />
          <RenalRow crCl="50–60 mL/min" dose={t('boneMets.ui.k35Mg')} colors={colors} />
          <RenalRow crCl="40–49 mL/min" dose={t('boneMets.ui.k33Mg')} colors={colors} />
          <RenalRow crCl="30–39 mL/min" dose={t('boneMets.ui.k30Mg')} colors={colors} />
          <RenalRow crCl="< 30 mL/min" dose={t('boneMets.ui.ciAbsolueUtiliserDenosumab')} colors={colors} />
        </View>
        <Row label={t('boneMets.ui.hydratationAvantPerfusion500')} detail={t('boneMets.ui.creatinineSeriqueAvantChaque')} level="warning" colors={colors} />
        <Row label={t('boneMets.ui.calciumVitamineDSupplementation')} detail={t('boneMets.ui.calcium500MgJ')} level="highlight" colors={colors} />
        <Row label={t('boneMets.ui.zoomTrialHortobagyi2017')} detail={t('boneMets.ui.nonInferioriteConfirmeePour')} colors={colors} />
      </SCard>

      <SCard title={t('boneMets.ui.denosumabXgeva120Mg')} icon="shield" colors={colors} accentColor={VIOLET}>
        <ScoreBadge name={t('boneMets.ui.etude20050103Stopeck2010')} colors={colors} />
        <Row label={t('boneMets.ui.posologie120MgSc')} detail={t('boneMets.ui.k1ereInjectionD1J8')} level="highlight" colors={colors} />
        <Row label={t('boneMets.ui.superioriteVsAcideZoledronique')} detail={t('boneMets.ui.etude20050103TnbcRh')} level="highlight" colors={colors} />
        <Row label={t('boneMets.ui.attentionArretBrutalInterdit')} detail={t('boneMets.ui.arretDenosumabSansRelais')} level="critical" colors={colors} />
        <Row label={t('boneMets.ui.hypocalcemiePlusFrequenteQu')} detail={t('boneMets.ui.calcemieCorrigeeAvantChaque')} level="warning" colors={colors} />
        <Row label={t('boneMets.ui.onjMemeRisqueQu')} detail={t('boneMets.ui.bilanDentaireIdentiqueMeme')} level="warning" colors={colors} />
      </SCard>

      <SCard title={t('boneMets.ui.choixEntreAcideZoledronique')} icon="git-branch" colors={colors}>
        {[
          { label: t('boneMets.ui.crcl60MlMin'), choice: t('boneMets.ui.acideZoledronique4Mg'), color: ACCENT },
          { label: 'CrCl 30–60 mL/min', choice: t('boneMets.ui.zaDoseReduiteOu'), color: AMBER },
          { label: t('boneMets.ui.crcl30MlMin'), choice: t('boneMets.ui.denosumab120MgSc'), color: VIOLET },
          { label: t('boneMets.ui.veineDifficileRefusIv'), choice: t('boneMets.ui.denosumab120MgSc2'), color: VIOLET },
          { label: t('boneMets.ui.grossesseOuSouhaitDe'), choice: t('boneMets.ui.aucunAgentOsseuxDifferer'), color: RED },
          { label: t('boneMets.ui.preventionFractureScoreMirels'), choice: t('boneMets.ui.chirurgieProphylactiqueRtAgent'), color: RED },
        ].map((r, i) => (
          <View key={i} style={[s.choiceRow, { borderColor: colors.border }]}>
            <View style={{ flex: 1 }}>
              <Text style={[s.choiceSit, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{r.label}</Text>
              <Text style={[s.choiceDec, { color: r.color, fontFamily: 'Inter-SemiBold' }]}>{r.choice}</Text>
            </View>
          </View>
        ))}
      </SCard>

      <SCard title={t('boneMets.ui.radiotherapieAntalgiqueDesMetastases')} icon="flash-outline" colors={colors}>
        <Row label={t('boneMets.ui.efficaciteAntalgique6080')} detail={t('boneMets.ui.delaiDAction2')} level="highlight" colors={colors} />
        <Row label={t('boneMets.ui.doseUnique8Gy')} detail={t('boneMets.ui.k8Gy1Efficacite')} level="highlight" colors={colors} />
        <Row label={t('boneMets.ui.fractionnementCourt20Gy')} detail={t('boneMets.ui.vertebres20Gy5')} level="warning" colors={colors} />
        <Row label={t('boneMets.ui.radiotherapieStereotaxiqueOsseuseSbrt')} detail={t('boneMets.ui.k13MetastasesOsseuses')} colors={colors} />
        <Row label={t('boneMets.ui.samariumRadium223Xofigo')} detail={t('boneMets.ui.ammCancerDeProstate')} colors={colors} />
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('boneMets.ui.stopeckAtEtAl')}
        </Text>
      </View>
    </>
  );
}

// ─── TAB 3 : Urgences ────────────────────────────────────────────────────────

function UrgencesContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  const { t } = useLanguage();
  return (
    <>
      <Banner level="critical" colors={colors}
        text={t('boneMets.ui.compressionMedullaireEtHypercalcemie')} />

      <SCard title={t('boneMets.ui.compressionMedullaireProtocoleUrgence')} icon="warning-outline" colors={colors} accentColor={RED}>
        <Row label={t('boneMets.ui.urgenceIrmMedullaireEntier')} detail={t('boneMets.ui.signesDAlarmeDouleur')} level="critical" colors={colors} />
        <Row label={t('boneMets.ui.etape1DexamethasoneImmediate')} detail={t('boneMets.ui.k16MgJIv')} level="critical" colors={colors} />
        <Row label={t('boneMets.ui.etape2RadiotherapieDecompressive')} detail={t('boneMets.ui.indicationMajoriteDesCompressions')} level="critical" colors={colors} />
        <Row label={t('boneMets.ui.etape3ChirurgieDecompressive')} detail={t('boneMets.ui.instabiliteVertebraleMecaniqueScore')} level="warning" colors={colors} />
        <Row label={t('boneMets.ui.pronosticFonctionnelLaMarche')} detail={t('boneMets.ui.marcheConserveeAvantTraitement')} level="critical" colors={colors} />
        <Row label={t('boneMets.ui.scoreDeStabiliteVertebrale')} detail={t('boneMets.ui.evalueInstabiliteDecisionChirurgicale')} level="highlight" colors={colors} />
        <Row label={t('boneMets.ui.vertebroplastieKyphoplastie')} detail={t('boneMets.ui.indicationsFractureTassementVertebrale')} colors={colors} />
      </SCard>

      <SCard title={t('boneMets.ui.hypercalcemieMaligneProtocoleTraitement')} icon="pulse-outline" colors={colors} accentColor={VIOLET}>
        <View style={[s.caTable, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          {[
            [t('boneMets.ui.severite'), t('boneMets.ui.caCorrige'), t('boneMets.ui.urgence')],
            [t('boneMets.ui.legere'), t('boneMets.ui.k27530'), t('boneMets.ui.traitementAmbulatoire')],
            [t('boneMets.ui.moderee'), t('boneMets.ui.k3035'), t('boneMets.ui.hospitalisation')],
            [t('boneMets.ui.severe'), t('boneMets.ui.k35MmolL'), t('boneMets.ui.urgenceVitale')],
          ].map((row, ri) => (
            <View key={ri} style={[s.caTableRow, ri === 0 && { backgroundColor: VIOLET + '15' }, { borderBottomColor: colors.border, borderBottomWidth: ri < 3 ? 1 : 0 }]}>
              <Text style={[s.caCell, { color: ri === 3 ? RED : ri === 0 ? VIOLET : colors.text, fontFamily: ri === 0 || ri === 3 ? 'Inter-SemiBold' : 'Inter-Regular', flex: 1 }]}>{row[0]}</Text>
              <Text style={[s.caCell, { color: ri === 0 ? VIOLET : colors.text, fontFamily: ri === 0 ? 'Inter-SemiBold' : 'Inter-Regular', flex: 1.4 }]}>{row[1]}</Text>
              <Text style={[s.caCell, { color: ri === 3 ? RED : ri === 0 ? VIOLET : AMBER, fontFamily: ri === 0 || ri === 3 ? 'Inter-SemiBold' : 'Inter-Medium', flex: 1.6 }]}>{row[2]}</Text>
            </View>
          ))}
        </View>
        <View style={{ height: 10 }} />
        <Row label={t('boneMets.ui.formuleCalciumCorrigeCa')} detail={t('boneMets.ui.toujoursCorrigerLaCalcemie')} level="highlight" colors={colors} />
        <Row label={t('boneMets.ui.etape1HyperhydratationNacl')} detail={t('boneMets.ui.dilutionCalciqueCalciureseForcee')} level="critical" colors={colors} />
        <Row label={t('boneMets.ui.etape2AcideZoledronique')} detail={t('boneMets.ui.delaiDAction24')} level="critical" colors={colors} />
        <Row label={t('boneMets.ui.calcitonine48Ui')} detail={t('boneMets.ui.reductionRapideCa0')} level="highlight" colors={colors} />
        <Row label={t('boneMets.ui.denosumab120MgSc3')} detail={t('boneMets.ui.etudeAmg162Efficacite')} level="highlight" colors={colors} />
        <Row label={t('boneMets.ui.cinacalcetMimparaSiPthrp')} detail={t('boneMets.ui.rareHypercalcemiePthrpMediee')} colors={colors} />
        <Row label={t('boneMets.ui.dialyseHypercalcemieRefractaireAvec')} detail={t('boneMets.ui.dernierRecoursCa4')} level="warning" colors={colors} />
      </SCard>

      <SCard title={t('boneMets.ui.fracturePathologiquePriseEn')} icon="cut-outline" colors={colors}>
        <Row label={t('boneMets.ui.fractureCompleteDesMembres')} detail={t('boneMets.ui.osteosyntheseEnclouageCentromedullairePlaque')} level="critical" colors={colors} />
        <Row label={t('boneMets.ui.fractureVertebraleSansCompression')} detail={t('boneMets.ui.kyphoplastieRestaureHauteurVertebrale')} level="warning" colors={colors} />
        <Row label={t('boneMets.ui.fractureHumeraleProximale')} detail={t('boneMets.ui.protheseHumerale50Ans')} colors={colors} />
        <Row label={t('boneMets.ui.rtPostOperatoireSystematique')} detail={t('boneMets.ui.commenceAJ14Post')} level="highlight" colors={colors} />
        <Row label={t('boneMets.ui.contreIndicationALa')} detail={t('boneMets.ui.rtPalliativeSeuleOrtheses')} level="warning" colors={colors} />
      </SCard>

      <SCard title={t('boneMets.ui.douleurOsseusePriseEn')} icon="heart" colors={colors}>
        <Row label={t('boneMets.ui.paliersOmsAdaptationRapide')} detail={t('boneMets.ui.palierIParacetamolPalier')} level="highlight" colors={colors} />
        <Row label={t('boneMets.ui.ainsEnCbsMetastatique')} detail={t('boneMets.ui.efficacesSurDouleursOsseuses')} level="warning" colors={colors} />
        <Row label={t('boneMets.ui.corticoidesDexamethasone48')} detail={t('boneMets.ui.efficacesRapidement2448h')} colors={colors} />
        <Row label={t('boneMets.ui.bisphosphonatesEtDenosumabOnt')} detail={t('boneMets.ui.delai24Semaines')} colors={colors} />
        <Row label={t('boneMets.ui.soinsDeSupportKinesitherapie')} detail={t('boneMets.ui.neJamaisDissocierLe')} colors={colors} />
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('boneMets.ui.esmoSupportiveCareGuidelines')}
        </Text>
      </View>
    </>
  );
}

// ─── MAIN SCREEN ─────────────────────────────────────────────────────────────

export default function BoneMetastasis() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('eval');
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const tabs: { id: Tab; label: string }[] = [
    { id: 'eval', label: t('toolScreens.evaluation') },
    { id: 'agents', label: t('toolScreens.boneAgents') },
    { id: 'urgences', label: t('toolScreens.boneUrgences') },
  ];

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.bone'),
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
            <Ionicons name="layers-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              {t('boneMets.ui.metastasesOsseuses')}
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('boneMets.ui.scoreDeMirelsZa')}
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View style={{ flexDirection: 'row', marginBottom: 14 }}>
          {[
            { value: t('boneMets.ui.k6575'), label: t('boneMets.ui.desCbsMet'), sub: t('boneMets.ui.ontDesMo') },
            { value: '≥ 9', label: 'Score Mirels', sub: t('boneMets.ui.chirurgieProphyl') },
            { value: '< 24 h', label: t('boneMets.ui.compressionMed'), sub: t('boneMets.ui.irmDexa') },
          ].map((st, i) => (
            <View key={i} style={[s.statCard, { backgroundColor: colors.card, borderColor: colors.border, marginRight: i < 2 ? 7 : 0 }]}>
              <Text style={[s.statVal, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{st.value}</Text>
              <Text style={[s.statLbl, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{st.label}</Text>
              <Text style={[s.statSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{st.sub}</Text>
            </View>
          ))}
        </View>

        {/* Alert */}
        <View style={[s.banner, { backgroundColor: RED + '10', borderColor: RED + '30', marginBottom: 14 }]}>
          <Ionicons name="warning-outline" size={12} color={RED} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.bannerText, { color: RED, fontFamily: 'Inter-SemiBold' }]}>
            {t('boneMets.ui.bilanDentaireObligatoireAvant')}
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
          {tab === 'agents' && <AgentsContent colors={colors} />}
          {tab === 'urgences' && <UrgencesContent colors={colors} />}
        </View>

        <View style={[s.disclaimer, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('boneMets.ui.baseSurEsmoBone')}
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
  mirelTable: { borderRadius: 10, borderWidth: 1, overflow: 'hidden', marginBottom: 8 },
  mirelTableRow: { flexDirection: 'row', paddingVertical: 7, paddingHorizontal: 8 },
  mirelCell: { fontSize: 10, paddingRight: 4 },
  mirelRow: { flexDirection: 'row', alignItems: 'flex-start', borderRadius: 10, borderWidth: 1.5, padding: 10, marginBottom: 4 },
  mirelScore: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 5, marginRight: 12, minWidth: 32, alignItems: 'center', justifyContent: 'center' },
  mirelScoreText: { color: '#FFF', fontSize: 12 },
  mirelLabel: { fontSize: 12, marginBottom: 3 },
  mirelDesc: { fontSize: 10, lineHeight: 15, color: '#6B7280' },
  renalRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderRadius: 8, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 7, marginBottom: 5 },
  renalCrCl: { fontSize: 11 },
  renalDose: { fontSize: 11 },
  choiceRow: { borderBottomWidth: 1, paddingVertical: 9 },
  choiceSit: { fontSize: 11, lineHeight: 16, marginBottom: 2 },
  choiceDec: { fontSize: 12 },
  caTable: { borderRadius: 10, borderWidth: 1, overflow: 'hidden', marginBottom: 8 },
  caTableRow: { flexDirection: 'row', paddingVertical: 8, paddingHorizontal: 8 },
  caCell: { fontSize: 10, paddingRight: 4 },
  disclaimer: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 12 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnText: { fontSize: 15 },
  refBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 11, borderRadius: 12, marginBottom: 12 },
  refText: { flex: 1, fontSize: 10, lineHeight: 15 },
});
