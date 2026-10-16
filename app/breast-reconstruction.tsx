import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

const AC = '#BE185D';
const AL = '#BE185D12';
const AB = '#BE185D30';

const TABS = ['Timing', 'Techniques', 'Oncoplastie', 'CI'] as const;
type Tab = typeof TABS[number];

function SCard({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  const colors = useColors();
  return (
    <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[s.cardHead, { borderBottomColor: colors.border }]}>
        <Ionicons name={icon as any} size={13} color={AC} style={{ marginRight: 7 }} />
        <Text style={[s.cardTitle, { color: AC, fontFamily: 'Inter-SemiBold' }]}>{title}</Text>
      </View>
      <View style={s.cardBody}>{children}</View>
    </View>
  );
}

function Alert({ text, level = 'info' }: { text: string; level?: 'warn' | 'info' | 'red' }) {
  const colors = useColors();
  const c = level === 'red' ? '#EF4444' : level === 'warn' ? '#F59E0B' : AC;
  return (
    <View style={[s.alert, { backgroundColor: c + '12', borderColor: c + '30' }]}>
      <Ionicons name={level === 'red' ? 'warning-outline' : 'information-circle-outline'} size={13} color={c} style={{ marginRight: 8, marginTop: 1 }} />
      <Text style={[s.alertTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{text}</Text>
    </View>
  );
}

function Bullet({ text, color }: { text: string; color?: string }) {
  const colors = useColors();
  return (
    <View style={s.bullet}>
      <View style={[s.dot, { backgroundColor: color ?? AC }]} />
      <Text style={[s.bulletTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{text}</Text>
    </View>
  );
}

function Row({ label, value, sub, warn }: { label: string; value: string; sub?: string; warn?: boolean }) {
  const colors = useColors();
  return (
    <View style={[s.row, { borderBottomColor: colors.border }]}>
      <View style={{ flex: 1 }}>
        <Text style={[s.rowLabel, { color: colors.text, fontFamily: 'Inter-Medium' }]}>{label}</Text>
        {sub ? <Text style={[s.rowSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{sub}</Text> : null}
      </View>
      <Text style={[s.rowVal, { color: warn ? '#EF4444' : colors.text, fontFamily: 'Inter-Bold' }]}>{value}</Text>
    </View>
  );
}

export default function BreastReconstructionScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('Timing');
  const bp = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{
        title: t('nav.reconstruction'),
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: AC,
        headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 14 },
        headerShadowVisible: false,
      }} />

      <ScrollView contentContainerStyle={[s.scroll, { paddingBottom: bp }]} showsVerticalScrollIndicator={false}>

        <View style={[s.hero, { backgroundColor: AL, borderColor: AB }]}>
          <View style={[s.heroIcon, { backgroundColor: AC }]}>
            <Ionicons name="heart-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: AC, fontFamily: 'Inter-Bold' }]}>{t('nav.reconstruction')}</Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('breastRecon.ui.esmo2019Asbrs2022')}
            </Text>
          </View>
        </View>

        <View style={[s.tabBar, { backgroundColor: colors.muted }]}>
          {TABS.map((t) => (
            <TouchableOpacity key={t} style={[s.tabBtn, tab === t && { backgroundColor: colors.card }]}
              onPress={() => setTab(t)} activeOpacity={0.75}>
              <Text style={[s.tabTxt, { color: tab === t ? AC : colors.mutedForeground, fontFamily: tab === t ? 'Inter-Bold' : 'Inter-Medium' }]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {tab === 'Timing' && (
          <>
            <Alert text={t('breastRecon.ui.laReconstructionMammaireDoit')} level="info" />

            <SCard title={t('breastRecon.ui.reconstructionImmediateVsDifferee')} icon="calendar">
              {[
                {
                  type: t('breastRecon.ui.reconstructionImmediateRi'),
                  color: '#16A34A',
                  avantages: [t('breastRecon.ui.meilleurResultatEsthetiqueEnveloppe'), t('breastRecon.ui.uneSeuleAnesthesieGenerale'), t('breastRecon.ui.meilleurVecuPsychologiquePas'), t('breastRecon.ui.skinSparingMastectomyRi')],
                  inconvenients: [t('breastRecon.ui.necessitePlanificationChirurgicaleConjointe'), t('breastRecon.ui.complicationsPeuventRetarderTraitement'), t('breastRecon.ui.rtPostMastectomieDegrade')],
                },
                {
                  type: t('breastRecon.ui.reconstructionDiffereeRd'),
                  color: '#F59E0B',
                  avantages: [t('breastRecon.ui.permetRtSansCompromettre'), t('breastRecon.ui.decisionApresTraitementComplet'), t('breastRecon.ui.tissuDeMeilleureQualite')],
                  inconvenients: [t('breastRecon.ui.deuxTempsOperatoires'), t('breastRecon.ui.retractionCutaneeCicatricesResultat'), t('breastRecon.ui.periodeSansSeinImpact')],
                },
              ].map((r, i) => (
                <View key={i} style={[s.typeBlock, { borderLeftColor: r.color, borderLeftWidth: 3, backgroundColor: r.color + '08', marginBottom: 12, borderRadius: 10, padding: 12 }]}>
                  <Text style={[s.typeTitle, { color: r.color, fontFamily: 'Inter-Bold' }]}>{r.type}</Text>
                  <Text style={[s.subhead, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{t('breastRecon.ui.avantages')}</Text>
                  {r.avantages.map((a, j) => (
                    <View key={j} style={s.bullet}>
                      <View style={[s.dot, { backgroundColor: r.color }]} />
                      <Text style={[s.bulletTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{a}</Text>
                    </View>
                  ))}
                  <Text style={[s.subhead, { color: colors.text, fontFamily: 'Inter-SemiBold', marginTop: 6 }]}>{t('breastRecon.ui.pointsDAttention')}</Text>
                  {r.inconvenients.map((inc, j) => (
                    <View key={j} style={s.bullet}>
                      <View style={[s.dot, { backgroundColor: '#F59E0B' }]} />
                      <Text style={[s.bulletTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{inc}</Text>
                    </View>
                  ))}
                </View>
              ))}
            </SCard>

            <SCard title={t('breastRecon.ui.timingSelonLeTraitement')} icon="time-outline">
              <Row label={t('breastRecon.ui.chimioAdjuvante')} value={t('breastRecon.ui.demarrer6Sem')} sub={t('breastRecon.ui.delaiMaxPostChirurgie')} />
              <Row label={t('breastRecon.ui.rtAdjuvantePrevisible')} value={t('breastRecon.ui.differerImplant')} sub={t('breastRecon.ui.prefererExpanderTemporaireOu')} warn />
              <Row label={t('breastRecon.ui.hormonotherapie')} value={t('breastRecon.ui.compatibleRi')} sub={t('breastRecon.ui.pasDeDelaiSupplementaire')} />
              <Row label={t('breastRecon.ui.trastuzumabAdjuvant')} value={t('breastRecon.ui.compatibleRi')} sub={t('breastRecon.ui.pasDImpactSur')} />
              <Alert text={t('breastRecon.ui.siPmrtInevitableReconstruction')} level="warn" />
            </SCard>
          </>
        )}

        {tab === 'Techniques' && (
          <>
            <SCard title={t('breastRecon.ui.reconstructionProthetiqueImplant')} icon="layers">
              <Alert text={t('breastRecon.ui.techniqueLaPlusUtilisee')} level="info" />
              <Bullet text={t('breastRecon.ui.expanderProtheseDefinitive1')} color="#16A34A" />
              <Bullet text={t('breastRecon.ui.protheseDirecteDirectTo')} color="#16A34A" />
              <Bullet text={t('breastRecon.ui.matriceDermiqueAcellulaireAdm')} />
              <Bullet text={t('breastRecon.ui.reconstructionBilateraleSynchronePossibilite')} color="#8B5CF6" />
              <Alert text={t('breastRecon.ui.rtSurProtheseRisque')} level="warn" />
            </SCard>

            <SCard title={t('breastRecon.ui.reconstructionAutologueLambeaux')} icon="git-branch">
              {[
                {
                  name: t('breastRecon.ui.lambeauDiepDeepInferior'),
                  detail: t('breastRecon.ui.lambeauLibreTissuAbdominal'),
                  indications: t('breastRecon.ui.siRtPrevueRecue'),
                  color: '#16A34A',
                },
                {
                  name: t('breastRecon.ui.lambeauTramTransverseRectus'),
                  detail: t('breastRecon.ui.pediculeTramPediculeOu'),
                  indications: t('breastRecon.ui.alternativeDiepMoinsDe'),
                  color: '#F59E0B',
                },
                {
                  name: t('breastRecon.ui.lambeauGrandDorsalLd'),
                  detail: t('breastRecon.ui.lambeauPediculeTissuDorsal'),
                  indications: t('breastRecon.ui.seinDePetitVolume'),
                  color: '#0EA5E9',
                },
                {
                  name: t('breastRecon.ui.lambeauPapProfundaArtery'),
                  detail: t('breastRecon.ui.lambeauLibreFacePosterieure'),
                  indications: t('breastRecon.ui.patientesMincesInsuffisanceVolume'),
                  color: '#8B5CF6',
                },
              ].map((r, i) => (
                <View key={i} style={[s.techBlock, { borderBottomColor: colors.border }]}>
                  <Text style={[s.techName, { color: r.color, fontFamily: 'Inter-Bold' }]}>{r.name}</Text>
                  <Text style={[s.techDetail, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{r.detail}</Text>
                  <Text style={[s.techInd, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{t('breastRecon.ui.indications')}{r.indications}</Text>
                </View>
              ))}
            </SCard>
          </>
        )}

        {tab === 'Oncoplastie' && (
          <>
            <Alert text={t('breastRecon.ui.lOncoplastiePermetUne')} level="info" />

            <SCard title={t('breastRecon.ui.classificationOncoplastieGrades')} icon="layers">
              {[
                {
                  grade: t('breastRecon.ui.gradeIReconstructionDe'),
                  color: '#16A34A',
                  desc: t('breastRecon.ui.exerese20VolumeGlandulaire'),
                  ind: t('breastRecon.ui.t1T2PetitsMarges'),
                },
                {
                  grade: t('breastRecon.ui.gradeIiRedistributionGlandulaire'),
                  color: '#F59E0B',
                  desc: t('breastRecon.ui.exerese2050Volume'),
                  ind: t('breastRecon.ui.t2VolumineuxLocalisationCentrale'),
                },
                {
                  grade: t('breastRecon.ui.gradeIiiPlastieDe'),
                  color: '#F97316',
                  desc: t('breastRecon.ui.remodelageMajeurDuSein'),
                  ind: t('breastRecon.ui.seinPtoseVolumineuxTumeur'),
                },
                {
                  grade: t('breastRecon.ui.gradeIvMammectomieAvec'),
                  color: '#EF4444',
                  desc: t('breastRecon.ui.mastectomieAvecPreservationEnveloppe'),
                  ind: t('breastRecon.ui.tumeurMultiFocaleBrca'),
                },
              ].map((r, i) => (
                <View key={i} style={[s.gradeBlock, { borderLeftColor: r.color, borderLeftWidth: 3, backgroundColor: r.color + '08', marginBottom: 10, borderRadius: 10, padding: 12 }]}>
                  <Text style={[s.gradeTitle, { color: r.color, fontFamily: 'Inter-Bold' }]}>{r.grade}</Text>
                  <Text style={[s.gradeDesc, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{r.desc}</Text>
                  <Text style={[s.gradeInd, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{t('breastRecon.ui.indications')}{r.ind}</Text>
                </View>
              ))}
            </SCard>

            <SCard title={t('breastRecon.ui.symetrisationsControlaterales')} icon="options-outline">
              <Alert text={t('breastRecon.ui.laSymetrieEstUn')} level="info" />
              <Bullet text={t('breastRecon.ui.reductionControlateraleSiSein')} color={AC} />
              <Bullet text={t('breastRecon.ui.mastopexieControlateraleCorrectionPtose')} />
              <Bullet text={t('breastRecon.ui.augmentationControlateraleImplantSi')} />
              <Bullet text={t('breastRecon.ui.timingImmediat1Temps')} color="#F59E0B" />
            </SCard>
          </>
        )}

        {tab === 'CI' && (
          <>
            <SCard title={t('breastRecon.ui.contreIndicationsALa')} icon="close-circle-outline">
              {[
                { ci: t('breastRecon.ui.cancerDuSeinInflammatoire'), level: t('breastRecon.ui.ciAbsolue'), color: '#EF4444', note: t('breastRecon.ui.mastectomieDePropretePossible') },
                { ci: t('breastRecon.ui.margesDeResectionPositives'), level: t('breastRecon.ui.ciRelative'), color: '#F97316', note: t('breastRecon.ui.risqueDeReIntervention') },
                { ci: t('breastRecon.ui.comorbiditesCardioVasculairesSeveres'), level: t('breastRecon.ui.ciRelative'), color: '#F59E0B', note: t('breastRecon.ui.chirurgieLourdeEvaluationCardiologique') },
                { ci: t('breastRecon.ui.diabeteDesequilibreHba1c8'), level: t('breastRecon.ui.ciRelative'), color: '#F59E0B', note: t('breastRecon.ui.risqueDeNecroseCutanee') },
                { ci: t('breastRecon.ui.tabagismeActif'), level: t('breastRecon.ui.ciRelative'), color: '#F97316', note: t('breastRecon.ui.sevrage46Semaines') },
                { ci: t('breastRecon.ui.obesiteSevereImc35'), level: t('breastRecon.ui.ciRelative'), color: '#F59E0B', note: t('breastRecon.ui.risqueComplicationChirurgicaleEleve') },
                { ci: t('breastRecon.ui.pmrtCertaineImplantSeul'), level: t('breastRecon.ui.ciRelative'), color: '#F97316', note: t('breastRecon.ui.prefererExpanderOuLambeau') },
              ].map((r, i) => (
                <View key={i} style={[s.ciRow, { borderBottomColor: colors.border }]}>
                  <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 3 }}>
                      <View style={[s.ciBadge, { backgroundColor: r.color + '18' }]}>
                        <Text style={[s.ciBadgeTxt, { color: r.color, fontFamily: 'Inter-Bold' }]}>{r.level}</Text>
                      </View>
                    </View>
                    <Text style={[s.ciTxt, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{r.ci}</Text>
                    <Text style={[s.ciNote, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{r.note}</Text>
                  </View>
                </View>
              ))}
            </SCard>

            <SCard title={t('breastRecon.ui.facteursPejoratifsAOptimiser')} icon="checkbox-outline">
              <Row label={t('breastRecon.ui.sevrageTabac')} value={t('breastRecon.ui.k46Semaines')} sub={t('breastRecon.ui.reduitNecroseInfectionEchec')} />
              <Row label={t('breastRecon.ui.hba1cCible')} value={t('breastRecon.ui.k75')} sub={t('breastRecon.ui.dt2ControleStrictAvant')} />
              <Row label={t('breastRecon.ui.poidsIdeal')} value={t('breastRecon.ui.imc30')} sub={t('breastRecon.ui.perte510Si')} />
              <Row label={t('breastRecon.ui.albuminePreoperatoire')} value="> 35 g/L" sub={t('breastRecon.ui.evaluationNutritionnelleNutritionPreoperatoire')} />
              <Row label={t('breastRecon.ui.arretAnticoagulants')} value={t('breastRecon.ui.selonProtocole')} sub={t('breastRecon.ui.relaisHbpmSelonRisque')} />
              <Alert text={t('breastRecon.ui.laReconstructionMammaireNe')} level="warn" />
            </SCard>

            <View style={[s.refBox, { backgroundColor: colors.muted }]}>
              <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {t('breastRecon.ui.refAsbrs2022Consensus')}
              </Text>
            </View>
          </>
        )}

        <TouchableOpacity style={[s.backBtn, { borderColor: AB, backgroundColor: AL }]} onPress={() => router.back()} activeOpacity={0.8}>
          <Ionicons name="arrow-back-outline" size={15} color={AC} style={{ marginRight: 8 }} />
          <Text style={[s.backTxt, { color: AC, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.back')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16 },
  hero: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 14, marginBottom: 14 },
  heroIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  heroTitle: { fontSize: 15 },
  heroSub: { fontSize: 10, marginTop: 2, lineHeight: 15 },
  tabBar: { flexDirection: 'row', borderRadius: 12, padding: 4, marginBottom: 16 },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 9 },
  tabTxt: { fontSize: 12 },
  card: { borderRadius: 14, borderWidth: 1, marginBottom: 14, overflow: 'hidden' },
  cardHead: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1 },
  cardTitle: { fontSize: 12, letterSpacing: 0.3 },
  cardBody: { padding: 14 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1 },
  rowLabel: { fontSize: 12 },
  rowSub: { fontSize: 10, marginTop: 2 },
  rowVal: { fontSize: 13, marginLeft: 10 },
  alert: { flexDirection: 'row', padding: 11, borderRadius: 10, borderWidth: 1, marginBottom: 10, alignItems: 'flex-start' },
  alertTxt: { flex: 1, fontSize: 12, lineHeight: 18 },
  bullet: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 7 },
  dot: { width: 5, height: 5, borderRadius: 2.5, marginTop: 6, marginRight: 9, flexShrink: 0 },
  bulletTxt: { flex: 1, fontSize: 12, lineHeight: 18 },
  typeBlock: {},
  typeTitle: { fontSize: 13, marginBottom: 6 },
  subhead: { fontSize: 11, marginBottom: 5 },
  techBlock: { paddingVertical: 11, borderBottomWidth: 1 },
  techName: { fontSize: 12, marginBottom: 3 },
  techDetail: { fontSize: 11, lineHeight: 17, marginBottom: 3 },
  techInd: { fontSize: 10 },
  gradeBlock: {},
  gradeTitle: { fontSize: 12, marginBottom: 4 },
  gradeDesc: { fontSize: 11, lineHeight: 17, marginBottom: 3 },
  gradeInd: { fontSize: 10 },
  ciRow: { paddingVertical: 11, borderBottomWidth: 1 },
  ciBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 5 },
  ciBadgeTxt: { fontSize: 10 },
  ciTxt: { fontSize: 12, marginBottom: 2 },
  ciNote: { fontSize: 11, lineHeight: 16 },
  refBox: { padding: 10, borderRadius: 10, marginBottom: 14 },
  refTxt: { fontSize: 10, lineHeight: 15 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backTxt: { fontSize: 15 },
});
