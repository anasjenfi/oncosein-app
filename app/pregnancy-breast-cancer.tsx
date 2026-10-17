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

const ACCENT = '#BE185D';
const ACCENT_LIGHT = '#BE185D12';
const ACCENT_BORDER = '#BE185D30';
const GREEN = '#16A34A';
const RED = '#EF4444';
const AMBER = '#F59E0B';

type Tab = 'diag' | 'traitement' | 'fertilite';

// ─── Shared sub-components ───────────────────────────────────────────────────

function SCard({ title, icon, children, colors, accentColor }: {
  title: string; icon: string;
  children: React.ReactNode;
  colors: ReturnType<typeof useColors>;
  accentColor?: string;
}) {
  const ac = accentColor ?? ACCENT;
  return (
    <View style={[sc.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={sc.header}>
        <View style={[sc.iconWrap, { backgroundColor: ac + '18' }]}>
          <Ionicons name={icon as any} size={14} color={ac} />
        </View>
        <Text style={[sc.title, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{title}</Text>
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
  const fontFamily =
    level === 'highlight' || level === 'critical' || level === 'ci' || level === 'safe'
      ? 'Inter-SemiBold' : 'Inter-Medium';
  return (
    <View style={[sc.row, { backgroundColor: bg, borderColor: bc, borderWidth: bg !== 'transparent' ? 1 : 0, borderRadius: 9, marginBottom: 7 }]}>
      <View style={[sc.dot, { backgroundColor: dotColor }]} />
      <View style={{ flex: 1 }}>
        <Text style={[sc.rowLabel, { color: labelColor, fontFamily }]}>{label}</Text>
        {detail ? <Text style={[sc.rowDetail, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{detail}</Text> : null}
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

function TrimesterBadge({ label, color }: { label: string; color: string }) {
  return (
    <View style={[sc.trimBadge, { backgroundColor: color + '18', borderColor: color + '35' }]}>
      <Text style={[sc.trimText, { color, fontFamily: 'Inter-Bold' }]}>{label}</Text>
    </View>
  );
}

function Banner({ text, level, colors }: { text: string; level: 'info' | 'warning' | 'critical' | 'safe'; colors: ReturnType<typeof useColors> }) {
  const color = level === 'critical' ? RED : level === 'warning' ? AMBER : level === 'safe' ? GREEN : ACCENT;
  const icon = level === 'critical' ? 'warning-outline' : level === 'warning' ? 'alert-circle-outline' : level === 'safe' ? 'checkmark-circle-outline' : 'information-circle-outline';
  return (
    <View style={[sc.banner, { backgroundColor: color + '10', borderColor: color + '30' }]}>
      <Ionicons name={icon as any} size={12} color={color} style={{ marginRight: 7, marginTop: 1 }} />
      <Text style={[sc.bannerText, { color, fontFamily: 'Inter-Medium' }]}>{text}</Text>
    </View>
  );
}

// ─── TAB 1 : Diagnostic & Évaluation ────────────────────────────────────────

function DiagContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  const { t } = useLanguage();
  return (
    <>
      <Banner level="info" colors={colors}
        text={t('pregnancyBc.ui.cancerAssocieALa')} />

      <SCard title={t('pregnancyBc.ui.epidemiologieParticularites')} icon="bar-chart-outline" colors={colors}>
        <Row label={t('pregnancyBc.ui.incidence13000')} detail={t('pregnancyBc.ui.incidenceEnHausseAvec')} level="highlight" colors={colors} />
        <Row label={t('pregnancyBc.ui.diagnosticSouventRetardeDe')} detail={t('pregnancyBc.ui.mastodynieEngorgementMammairePhysiologique')} level="critical" colors={colors} />
        <Row label={t('pregnancyBc.ui.profilHistologique')} detail={t('pregnancyBc.ui.k6070Rh15')} colors={colors} />
        <Row label={t('pregnancyBc.ui.pronosticIdentiqueStadePour')} detail={t('pregnancyBc.ui.aStadeEgalPas')} level="highlight" colors={colors} />
        <Row label={t('pregnancyBc.ui.decisionDePoursuiteDe')} detail={t('pregnancyBc.ui.lInterruptionDeGrossesse')} level="critical" colors={colors} />
      </SCard>

      <SCard title={t('pregnancyBc.ui.imagerieCeQuiEst')} icon="desktop-outline" colors={colors}>
        <Row label={t('pregnancyBc.ui.echographieMammaire1ereIntention')} detail={t('pregnancyBc.ui.pasDeRadiationDistingue')} level="safe" colors={colors} />
        <Row label={t('pregnancyBc.ui.mammographieProtectionPelvienne')} detail={t('pregnancyBc.ui.doseFoetale003')} level="safe" colors={colors} />
        <Row label={t('pregnancyBc.ui.irmSansInjectionDe')} detail={t('pregnancyBc.ui.securiseeAPartirDu')} level="safe" colors={colors} />
        <Row label={t('pregnancyBc.ui.biopsieCoreBiopsieSous')} detail={t('pregnancyBc.ui.securiseeAToutTerme')} level="safe" colors={colors} />
        <Row label={t('pregnancyBc.ui.tdmTapEviterIrradiation')} detail={t('pregnancyBc.ui.siIndispensableBilanExtension')} level="warning" colors={colors} />
        <Row label={t('pregnancyBc.ui.tepTdmFdgPet')} detail={t('pregnancyBc.ui.radiationFoetaleTeratogenicitePotentielle')} level="ci" colors={colors} />
        <Row label={t('pregnancyBc.ui.scintigraphieOsseuse99mtcAcceptable')} detail={t('pregnancyBc.ui.doseFoetaleEstimee0')} level="warning" colors={colors} />
      </SCard>

      <SCard title={t('pregnancyBc.ui.bilanDExtensionAdapte')} icon="layers" colors={colors}>
        <Row label={t('pregnancyBc.ui.n0CliniquePasDe')} detail={t('pregnancyBc.ui.risqueMetastatiqueIdentiqueA')} colors={colors} />
        <Row label={t('pregnancyBc.ui.nCliniqueOuT3')} detail={t('pregnancyBc.ui.irmHepatiqueSansGadolinium')} level="warning" colors={colors} />
        <Row label={t('pregnancyBc.ui.marqueursTumorauxCa153')} detail={t('pregnancyBc.ui.interpretationDifficilePendantGrossesse')} colors={colors} />
        <Row label={t('pregnancyBc.ui.testGenetiqueGbrcaRecommande')} detail={t('pregnancyBc.ui.peutEtreRealisePendant')} colors={colors} />
      </SCard>

      <SCard title={t('pregnancyBc.ui.organisationEquipeMultidisciplinaire')} icon="people-outline" colors={colors}>
        <Row label={t('pregnancyBc.ui.rcpSpecialiseeCagObligatoire')} detail={t('pregnancyBc.ui.idealementDansCentreDe')} level="critical" colors={colors} />
        <Row label={t('pregnancyBc.ui.informationCompleteDeLa')} detail={t('pregnancyBc.ui.risquesPourLeFoetus')} level="highlight" colors={colors} />
        <Row label={t('pregnancyBc.ui.monitoringObstetricalRenforceSous')} detail={t('pregnancyBc.ui.echographiesObstetricalesToutesLes')} level="critical" colors={colors} />
      </SCard>

      <View style={[sc.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[sc.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Loibl S, et al. ESMO Guidelines — Ann Oncol 2015; 26(suppl 5) · Peccatori FA, et al. ESMO Clinical Practice Guideline 2013 (update 2017) · NCCN Breast Cancer v3.2024 (Breast Cancer in Pregnancy section) · Amant F, et al. Lancet 2012
        </Text>
      </View>
    </>
  );
}

// ─── TAB 2 : Traitements pendant la Grossesse ───────────────────────────────

function TraitContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  const { t } = useLanguage();
  return (
    <>
      <Banner level="critical" colors={colors}
        text={t('pregnancyBc.ui.aucuneChimiotherapieAu1er')} />

      <SCard title={t('pregnancyBc.ui.chirurgiePendantLaGrossesse')} icon="cut-outline" colors={colors}>
        <Row label={t('pregnancyBc.ui.chirurgieMammaireSecuriseeA')} detail={t('pregnancyBc.ui.mastectomieOuChirurgieConservatrice')} level="safe" colors={colors} />
        <Row label={t('pregnancyBc.ui.anesthesieGeneraleSecuriseeA')} detail={t('pregnancyBc.ui.positionEnDecubitusLateral')} level="highlight" colors={colors} />
        <Row label={t('pregnancyBc.ui.ganglionSentinelleSlnbModalites')} detail={t('pregnancyBc.ui.bleuPatenteIsosulfanBlue')} level="warning" colors={colors} />
        <Row label={t('pregnancyBc.ui.curageAxillaireSiCn')} detail={t('pregnancyBc.ui.morbiditeIdentiqueHorsGrossesse')} colors={colors} />
        <Row label={t('pregnancyBc.ui.reconstructionImmediateADifferer')} detail={t('pregnancyBc.ui.diminueLaDureeD')} level="warning" colors={colors} />
      </SCard>

      <SCard title={t('pregnancyBc.ui.chimiotherapieAgentsSurs14')} icon="checkmark-circle-outline" colors={colors} accentColor={GREEN}>
        <Banner level="safe" colors={colors} text={t('pregnancyBc.ui.demarrerAuPlusTot')} />
        <View style={{ height: 6 }} />

        <Row label={t('pregnancyBc.ui.anthracyclinesDoxorubicineEpirubicineSecurisees')} detail={t('pregnancyBc.ui.ac4OuEc')} level="safe" colors={colors} />
        <Row label={t('pregnancyBc.ui.taxanesPaclitaxelDocetaxelAcceptables')} detail={t('pregnancyBc.ui.donneesCroissantes200Cas')} level="safe" colors={colors} />
        <Row label={t('pregnancyBc.ui.cyclophosphamideSecuriseEnT2')} detail={t('pregnancyBc.ui.composantDesProtocolesAc')} level="safe" colors={colors} />
        <Row label={t('pregnancyBc.ui.carboplatineUtilisableSiNecessaire')} detail={t('pregnancyBc.ui.donneesLimiteesMaisRassurantes')} level="highlight" colors={colors} />
        <Row label={t('pregnancyBc.ui.k5FluorouracileFecAcceptable')} detail={t('pregnancyBc.ui.composantDuProtocoleFec')} level="safe" colors={colors} />
        <Row label={t('pregnancyBc.ui.schemasRecommandesEnPratique')} detail={t('pregnancyBc.ui.ac4PaclitaxelQw')} level="highlight" colors={colors} />
      </SCard>

      <SCard title={t('pregnancyBc.ui.agentsContreIndiquesPendant')} icon="close-circle-outline" colors={colors} accentColor={RED}>
        <Banner level="critical" colors={colors} text={t('pregnancyBc.ui.ciAbsoluesNeJamais')} />
        <View style={{ height: 6 }} />

        <Row label={t('pregnancyBc.ui.methotrexateCiAbsolueTout')} detail={t('pregnancyBc.ui.antagonisteFolateTeratogeneMajeur')} level="ci" colors={colors} />
        <Row label={t('pregnancyBc.ui.tamoxifeneCiAbsolue')} detail={t('pregnancyBc.ui.teratogeneAnomaliesGenitalesAmbiguite')} level="ci" colors={colors} />
        <Row label={t('pregnancyBc.ui.inhibiteursDAromataseCi')} detail={t('pregnancyBc.ui.letrozoleAnastrozoleExemestaneBloquent')} level="ci" colors={colors} />
        <Row label={t('pregnancyBc.ui.trastuzumabCiAbsolue')} detail={t('pregnancyBc.ui.oligohydramniosSevereAnhydramniosInsuffisance')} level="ci" colors={colors} />
        <Row label={t('pregnancyBc.ui.pertuzumabCiAbsolue')} detail={t('pregnancyBc.ui.donneesPrecliniquesTeratogenesMecanisme')} level="ci" colors={colors} />
        <Row label={t('pregnancyBc.ui.tDm1TDxd')} detail={t('pregnancyBc.ui.adcPayloadCytotoxiqueFranchit')} level="ci" colors={colors} />
        <Row label={t('pregnancyBc.ui.pembrolizumabImmunotherapiesCiAbsolue')} detail={t('pregnancyBc.ui.checkpointInhibitorsActiventImmunite')} level="ci" colors={colors} />
        <Row label={t('pregnancyBc.ui.cdk46InhibiteursCi')} detail={t('pregnancyBc.ui.palbociclibRibociclibAbemaciclibEmbryotoxiques')} level="ci" colors={colors} />
        <Row label={t('pregnancyBc.ui.olaparibParpInhibiteursCi')} detail={t('pregnancyBc.ui.inhibitionReparationAdnEmbryonnaire')} level="ci" colors={colors} />
      </SCard>

      <SCard title={t('pregnancyBc.ui.radiotherapiePendantLaGrossesse')} icon="flash-outline" colors={colors}>
        <Row label={t('pregnancyBc.ui.rtMammaireContreIndiquee')} detail={t('pregnancyBc.ui.memeAvecProtectionDose')} level="critical" colors={colors} />
        <Row label={t('pregnancyBc.ui.rtPalliativeEnUrgence')} detail={t('pregnancyBc.ui.possibleAvecBlindageSi')} level="warning" colors={colors} />
      </SCard>

      <SCard title={t('pregnancyBc.ui.allaitementSousTraitement')} icon="heart" colors={colors}>
        <Row label={t('pregnancyBc.ui.chimiotherapieCiAL')} detail={t('pregnancyBc.ui.delaiDeSecuriteAttendre')} level="critical" colors={colors} />
        <Row label={t('pregnancyBc.ui.tamoxifeneEtAiCi')} detail={t('pregnancyBc.ui.passageDansLeLait')} level="critical" colors={colors} />
        <Row label={t('pregnancyBc.ui.trastuzumabDeconseille')} detail={t('pregnancyBc.ui.donneesInsuffisantesDeSecurite')} level="warning" colors={colors} />
        <Row label={t('pregnancyBc.ui.tamoxifenePeutEtreRepris')} detail={t('pregnancyBc.ui.positiveTrialRepriseTamoxifene')} level="highlight" colors={colors} />
      </SCard>

      <View style={[sc.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[sc.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('pregnancyBc.ui.esmoCagGuidelines2017')}
        </Text>
      </View>
    </>
  );
}

// ─── TAB 3 : Accouchement, Fertilité & POSITIVE Trial ───────────────────────

function FertiliteContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  const { t } = useLanguage();
  return (
    <>
      <Banner level="info" colors={colors}
        text={t('pregnancyBc.ui.essaiPositiveNejm2023')} />

      <SCard title={t('pregnancyBc.ui.timingDeLAccouchement')} icon="calendar" colors={colors}>
        <Row label={t('pregnancyBc.ui.neJamaisInduirePrematurement')} detail={t('pregnancyBc.ui.leCancerDuSein')} level="critical" colors={colors} />
        <Row label={t('pregnancyBc.ui.termeOptimal3637')} detail={t('pregnancyBc.ui.prematuriteIatrogenePrincipalRisque')} level="highlight" colors={colors} />
        <Row label={t('pregnancyBc.ui.intervalleChimioAccouchementMinimum')} detail={t('pregnancyBc.ui.permetRecuperationNfsMaternelle')} level="critical" colors={colors} />
        <Row label={t('pregnancyBc.ui.modeDAccouchementVoie')} detail={t('pregnancyBc.ui.pasDeModificationDes')} colors={colors} />
        <Row label={t('pregnancyBc.ui.postPartumReprendreLe')} detail={t('pregnancyBc.ui.delaiIdealEntreAccouchement')} level="warning" colors={colors} />
      </SCard>

      <SCard title={t('pregnancyBc.ui.essaiPositiveGrossesseApres')} icon="star" colors={colors}>
        <TrialBadge name="NEJM 2023 — Partridge AH et al. · N Engl J Med 2023;388:1815" colors={colors} />
        <Row label={t('pregnancyBc.ui.questionLInterruptionTemporaire')} level="highlight" colors={colors} />
        <Row label={t('pregnancyBc.ui.population518FemmesRh')} detail={t('pregnancyBc.ui.stadesIIiiTout')} colors={colors} />
        <Row label={t('pregnancyBc.ui.resultatsClesSuiviMedian')} detail={t('pregnancyBc.ui.dfsHr081')} level="safe" colors={colors} />
        <Row label={t('pregnancyBc.ui.k74DesParticipantesOnt')} detail={t('pregnancyBc.ui.tauxDeGrossesseA')} level="safe" colors={colors} />
        <Row label={t('pregnancyBc.ui.protocolePositiveCommentProceder')} detail={t('pregnancyBc.ui.attendre18MoisD')} level="highlight" colors={colors} />
        <Row label={t('pregnancyBc.ui.attentionDonneesDeSuivi')} detail={t('pregnancyBc.ui.rechutesTardivesRhPossibles')} level="warning" colors={colors} />
      </SCard>

      <SCard title={t('pregnancyBc.ui.preservationDeLaFertilite')} icon="locate-outline" colors={colors}>
        <Banner level="critical" colors={colors} text={t('pregnancyBc.ui.consultationOncofertiliteUrgenteDes')} />
        <View style={{ height: 6 }} />
        <Row label={t('pregnancyBc.ui.cryopreservationDEmbryonsFiv')} detail={t('pregnancyBc.ui.efficaciteLaPlusElevee')} level="highlight" colors={colors} />
        <Row label={t('pregnancyBc.ui.cryopreservationDOvocytesMatures')} detail={t('pregnancyBc.ui.efficaciteLegerementInferieureAux')} level="highlight" colors={colors} />
        <Row label={t('pregnancyBc.ui.protocoleDeStimulationOvarienne')} detail={t('pregnancyBc.ui.letrozole255')} level="highlight" colors={colors} />
        <Row label={t('pregnancyBc.ui.cryopreservationDeTissuOvarien')} detail={t('pregnancyBc.ui.pasDeDelaiDe')} level="warning" colors={colors} />
      </SCard>

      <SCard title={t('pregnancyBc.ui.gnrhAgonistePendantChimiotherapie')} icon="shield" colors={colors}>
        <Row label={t('pregnancyBc.ui.gosereline36Mg')} detail={t('pregnancyBc.ui.mecanismeMiseAuRepos')} colors={colors} />
        <Row label="POEMS Trial (NEJM 2015) — TN" detail={t('pregnancyBc.ui.prematureOvarianFailure8')} level="safe" colors={colors} />
        <Row label="PROMISE-GIM6 (JAMA 2011 / J Clin Oncol 2015)" detail={t('pregnancyBc.ui.insuffisanceOvariennePrecoce8')} level="safe" colors={colors} />
        <Row label={t('pregnancyBc.ui.importantLeGnrhAgoniste')} detail={t('pregnancyBc.ui.methodeComplementaireNonExclusive')} level="critical" colors={colors} />
        <Row label={t('pregnancyBc.ui.effetsIndesirablesPendantChimio')} detail={t('pregnancyBc.ui.bouffeesVasomotricesSecheresseVaginale')} colors={colors} />
      </SCard>

      <SCard title={t('pregnancyBc.ui.fertiliteApresTraitementDonnees')} icon="trending-up" colors={colors}>
        <Row label={t('pregnancyBc.ui.grossesseApresCancerDu')} detail={t('pregnancyBc.ui.pasDeSurrisqueDe')} level="safe" colors={colors} />
        <Row label={t('pregnancyBc.ui.grossesseApresCancerDu2')} detail={t('pregnancyBc.ui.lEstrogeneDeGrossesse')} level="safe" colors={colors} />
        <Row label={t('pregnancyBc.ui.grossesseApresCancerDu3')} detail={t('pregnancyBc.ui.trastuzumabDoitEtreTermine')} level="highlight" colors={colors} />
        <Row label={t('pregnancyBc.ui.allaitementApresCancerDu')} detail={t('pregnancyBc.ui.seinIrradieProductionDe')} level="highlight" colors={colors} />
        <Row label={t('pregnancyBc.ui.delaisRecommandesAvantGrossesse')} detail={t('pregnancyBc.ui.rh1824Mois')} level="warning" colors={colors} />
      </SCard>

      <SCard title={t('pregnancyBc.ui.accompagnementPsychosocial')} icon="heart" colors={colors} accentColor={ACCENT}>
        <Row label={t('pregnancyBc.ui.sentimentDeCulpabiliteLa')} detail={t('pregnancyBc.ui.frequentEtIntenseInformation')} level="highlight" colors={colors} />
        <Row label={t('pregnancyBc.ui.anxietePourLeBebe')} detail={t('pregnancyBc.ui.exacerbeeParLesIncertitudes')} colors={colors} />
        <Row label={t('pregnancyBc.ui.deuilSiInterruptionDe')} detail={t('pregnancyBc.ui.imgMedicaleSiTraitement')} level="critical" colors={colors} />
        <Row label={t('pregnancyBc.ui.decisionDeGrossesseFuture')} detail={t('pregnancyBc.ui.nePasPresserLa')} colors={colors} />
      </SCard>

      <View style={[sc.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[sc.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('pregnancyBc.ui.partridgeAhEtAl')}
        </Text>
      </View>
    </>
  );
}

// ─── MAIN SCREEN ─────────────────────────────────────────────────────────────

export default function PregnancyBreastCancer() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('diag');
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const tabs: { id: Tab; label: string }[] = [
    { id: 'diag', label: t('pregnancyBc.ui.diagnostic') },
    { id: 'traitement', label: t('pregnancyBc.ui.traitements') },
    { id: 'fertilite', label: t('pregnancyBc.ui.fertilite') },
  ];

  return (
    <View style={[g.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.pregnancy'),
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
            <Ionicons name="heart-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[g.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              {t('pregnancyBc.ui.cancerDuSeinGrossesse')}
            </Text>
            <Text style={[g.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('pregnancyBc.ui.cancerAssocieALa2')}
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View style={{ flexDirection: 'row', marginBottom: 14 }}>
          {[
            { value: '1/3 000', label: 'grossesses', sub: t('pregnancyBc.ui.cbsAssocie') },
            { value: '≥ 14 SA', label: t('pregnancyBc.ui.chimioAutorisee'), sub: t('pregnancyBc.ui.k2emeTrimestre') },
            { value: t('pregnancyBc.ui.k74'), label: t('pregnancyBc.ui.naissancesVivantes'), sub: t('pregnancyBc.ui.essaiPositive') },
          ].map((st, i) => (
            <View key={i} style={[g.statCard, { backgroundColor: colors.card, borderColor: colors.border, marginRight: i < 2 ? 7 : 0 }]}>
              <Text style={[g.statVal, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{st.value}</Text>
              <Text style={[g.statLbl, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{st.label}</Text>
              <Text style={[g.statSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{st.sub}</Text>
            </View>
          ))}
        </View>

        {/* Trimester indicator */}
        <View style={{ flexDirection: 'row', marginBottom: 14 }}>
          <TrimesterBadge label={t('pregnancyBc.ui.t114SaChimio')} color={RED} />
          <View style={{ width: 8 }} />
          <TrimesterBadge label={t('pregnancyBc.ui.t2T314Sa')} color={GREEN} />
        </View>

        {/* Tabs */}
        <View style={[g.tabBar, { backgroundColor: colors.muted, borderRadius: 14 }]}>
          {tabs.map((t) => (
            <TouchableOpacity
              key={t.id}
              style={[g.tabBtn, tab === t.id && [g.tabActive, { backgroundColor: ACCENT, shadowColor: ACCENT }]]}
              onPress={() => { Haptics.selectionAsync(); setTab(t.id); }}
              activeOpacity={0.8}
            >
              <Text style={[g.tabLabel, {
                color: tab === t.id ? '#FFF' : colors.mutedForeground,
                fontFamily: tab === t.id ? 'Inter-Bold' : 'Inter-Regular',
              }]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ marginBottom: 8 }}>
          {tab === 'diag' && <DiagContent colors={colors} />}
          {tab === 'traitement' && <TraitContent colors={colors} />}
          {tab === 'fertilite' && <FertiliteContent colors={colors} />}
        </View>

        <View style={[g.disclaimer, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[g.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('pregnancyBc.ui.baseSurEsmoCag')}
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
  statVal: { fontSize: 12 },
  statLbl: { fontSize: 9, marginTop: 2, textAlign: 'center' },
  statSub: { fontSize: 9, marginTop: 1, textAlign: 'center' },
  tabBar: { flexDirection: 'row', padding: 4, marginBottom: 14 },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 10 },
  tabActive: { shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 4, elevation: 3 },
  tabLabel: { fontSize: 13, textAlign: 'center' },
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
  trimBadge: { borderRadius: 8, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 5 },
  trimText: { fontSize: 11 },
  banner: { flexDirection: 'row', alignItems: 'flex-start', padding: 10, borderRadius: 10, borderWidth: 1, marginBottom: 6 },
  bannerText: { flex: 1, fontSize: 11, lineHeight: 17 },
  refBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 11, borderRadius: 12, marginBottom: 12 },
  refText: { flex: 1, fontSize: 10, lineHeight: 15 },
});
