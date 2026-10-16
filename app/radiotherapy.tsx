import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

const AC = '#EA580C';
const AL = '#EA580C12';
const AB = '#EA580C30';

const TABS = ['Indications', 'Doses', 'Post-NAC', 'Volumes'] as const;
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

function Alert({ text, level = 'warn' }: { text: string; level?: 'warn' | 'info' | 'red' }) {
  const colors = useColors();
  const c = level === 'red' ? '#EF4444' : level === 'warn' ? '#F59E0B' : AC;
  return (
    <View style={[s.alert, { backgroundColor: c + '12', borderColor: c + '30' }]}>
      <Ionicons name={level === 'red' ? 'warning-outline' : 'information-circle-outline'} size={13} color={c} style={{ marginRight: 8, marginTop: 1 }} />
      <Text style={[s.alertTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{text}</Text>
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

function Bullet({ text, color }: { text: string; color?: string }) {
  const colors = useColors();
  return (
    <View style={s.bullet}>
      <View style={[s.dot, { backgroundColor: color ?? AC }]} />
      <Text style={[s.bulletTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{text}</Text>
    </View>
  );
}

export default function RadiotherapyScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('Indications');
  const bp = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{
        title: t('nav.radiotherapy'),
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: AC,
        headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 14 },
        headerShadowVisible: false,
      }} />

      <ScrollView contentContainerStyle={[s.scroll, { paddingBottom: bp }]} showsVerticalScrollIndicator={false}>

        <View style={[s.hero, { backgroundColor: AL, borderColor: AB }]}>
          <View style={[s.heroIcon, { backgroundColor: AC }]}>
            <Ionicons name="radio-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: AC, fontFamily: 'Inter-Bold' }]}>{t('radiotherapy.ui.radiotherapieCancerDuSein')}</Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('radiotherapy.ui.esmo2019Nccn2024')}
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

        {/* ── Indications ─── */}
        {tab === 'Indications' && (
          <>
            <SCard title={t('radiotherapy.ui.traitementConservateurIndicationsRt')} icon="checkmark-circle-outline">
              <Alert text={t('radiotherapy.ui.rtDuSeinEntier')} level="warn" />
              <Bullet text={t('radiotherapy.ui.touteChirurgieConservatriceTumorectomie')} color="#16A34A" />
              <Bullet text={t('radiotherapy.ui.dcisTraiteChirurgicalementRt')} color="#16A34A" />
              <Bullet text={t('radiotherapy.ui.margesSainesR0Boost')} />
              <Bullet text={t('radiotherapy.ui.margesPositivesApresConservation')} color="#F59E0B" />
            </SCard>

            <SCard title={t('radiotherapy.ui.postMastectomiePmrtIndications')} icon="layers">
              <Alert text={t('radiotherapy.ui.pmrtPostMastectomyRadiation')} level="info" />
              {[
                { ind: t('radiotherapy.ui.t3T4Tumeur5'), level: 'Grade A', color: '#16A34A' },
                { ind: t('radiotherapy.ui.k4GanglionsAxillairesPositifs'), level: 'Grade A', color: '#16A34A' },
                { ind: t('radiotherapy.ui.k13GanglionsPositifs'), level: 'Grade B', color: '#F59E0B' },
                { ind: t('radiotherapy.ui.margesChirurgicalesEnvahiesR1'), level: 'Grade A', color: '#16A34A' },
                { ind: t('radiotherapy.ui.cancerDuSeinInflammatoire'), level: 'Grade A', color: '#16A34A' },
                { ind: t('radiotherapy.ui.reconstructionProthetiquePossibleAvec'), level: 'Info', color: '#0EA5E9' },
              ].map((r, i) => (
                <View key={i} style={[s.indRow, { borderBottomColor: colors.border }]}>
                  <Text style={[s.indTxt, { color: colors.text, fontFamily: 'Inter-Regular', flex: 1 }]}>{r.ind}</Text>
                  <View style={[s.gradeBadge, { backgroundColor: r.color + '20' }]}>
                    <Text style={[s.gradeTxt, { color: r.color, fontFamily: 'Inter-Bold' }]}>{r.level}</Text>
                  </View>
                </View>
              ))}
            </SCard>

            <SCard title={t('radiotherapy.ui.rtGanglionnaireIrradiationRegionale')} icon="git-branch">
              <Bullet text={t('radiotherapy.ui.susClaviculaireChaineMammaire')} color="#16A34A" />
              <Bullet text={t('radiotherapy.ui.axillaireNiveauIiiSi')} color="#F59E0B" />
              <Bullet text={t('radiotherapy.ui.chaineMammaireInterneControverse')} />
              <Bullet text={t('radiotherapy.ui.rtSusClaviculaireSystematique')} color="#16A34A" />
            </SCard>

            <SCard title={t('radiotherapy.ui.contreIndicationsALa')} icon="close-circle-outline">
              <Bullet text={t('radiotherapy.ui.ciAbsolueGrossesseSurtout')} color="#EF4444" />
              <Bullet text={t('radiotherapy.ui.ciRelativeIrradiationThoracique')} color="#F59E0B" />
              <Bullet text={t('radiotherapy.ui.maladieConnectiveActivePrudence')} color="#F59E0B" />
            </SCard>
          </>
        )}

        {/* ── Doses ─── */}
        {tab === 'Doses' && (
          <>
            <Alert text={t('radiotherapy.ui.lHypofractionationEstDesormais')} level="info" />

            <SCard title={t('radiotherapy.ui.schemasDoseSeinEntier')} icon="layers">
              <View style={[s.tableHead, { backgroundColor: colors.muted }]}>
                <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 2 }]}>{t('radiotherapy.ui.protocole')}</Text>
                <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 1 }]}>Dose</Text>
                <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 1 }]}>{t('radiotherapy.ui.seances')}</Text>
              </View>
              {[
                [t('radiotherapy.ui.fastForward2020Nouveau'), '26 Gy', t('radiotherapy.ui.k5Fx1Sem')],
                [t('radiotherapy.ui.startBStandardEsmo'), '40 Gy/15 fx', t('radiotherapy.ui.k3Semaines')],
                [t('radiotherapy.ui.normofractionneHistorique'), '50 Gy/25 fx', t('radiotherapy.ui.k5Semaines')],
                [t('radiotherapy.ui.importLowPartiel'), t('radiotherapy.ui.k3640GyPartiel'), t('radiotherapy.ui.k15Fx3Sem')],
              ].map(([proto, dose, fx], i) => (
                <View key={i} style={[s.tableRow, { borderBottomColor: colors.border }, i % 2 === 0 ? { backgroundColor: colors.muted + '40' } : {}]}>
                  <Text style={[s.td, { color: colors.text, fontFamily: i < 2 ? 'Inter-SemiBold' : 'Inter-Regular', flex: 2 }]}>{proto}</Text>
                  <Text style={[s.td, { color: i < 2 ? AC : colors.text, fontFamily: 'Inter-Bold', flex: 1 }]}>{dose}</Text>
                  <Text style={[s.td, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', flex: 1 }]}>{fx}</Text>
                </View>
              ))}
            </SCard>

            <SCard title={t('radiotherapy.ui.boostLitTumoralIndications')} icon="locate-outline">
              <Alert text={t('radiotherapy.ui.leBoostReduitLe')} level="info" />
              <Row label={t('radiotherapy.ui.doseBoostStandard')} value="16 Gy / 8 fx" sub={t('radiotherapy.ui.apresNormofractionne50Gy')} />
              <Row label={t('radiotherapy.ui.boostApresHypo')} value="10–16 Gy / 4–8 fx" sub={t('radiotherapy.ui.synchroneOuSequentielEn')} />
              <Row label={t('radiotherapy.ui.boostSimultaneSib')} value="48–50 Gy + 57–60 Gy" sub={t('radiotherapy.ui.techniqueAvanceeImrtCentres')} />
              <View style={{ marginTop: 10 }}>
                <Text style={[s.subhead, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{t('radiotherapy.ui.indicationsBoostEortc22881')}</Text>
                <Bullet text={t('radiotherapy.ui.age50AnsFort')} color="#16A34A" />
                <Bullet text={t('radiotherapy.ui.gradeSbrIii')} color="#F59E0B" />
                <Bullet text={t('radiotherapy.ui.tnbcHer2Ki67Eleve')} color="#F59E0B" />
                <Bullet text={t('radiotherapy.ui.margesR0Proches2')} color="#EF4444" />
              </View>
            </SCard>

            <SCard title={t('radiotherapy.ui.rtPostMastectomieDoses')} icon="layers">
              <Row label={t('radiotherapy.ui.paroiThoracique')} value="40–50 Gy" sub={t('radiotherapy.ui.hypofractionnePossible40Gy')} />
              <Row label={t('radiotherapy.ui.regionsGanglionnaires')} value="40–50 Gy" sub={t('radiotherapy.ui.susClaviculaireChaineMammaire2')} />
              <Row label={t('radiotherapy.ui.boostParoiR1')} value="+10–16 Gy" sub={t('radiotherapy.ui.siMargesMicroscopiquementEnvahies')} warn />
            </SCard>

            <SCard title={t('radiotherapy.ui.interactionsRtSystemique')} icon="warning-outline">
              <Alert text={t('radiotherapy.ui.trastuzumabPeutEtreMaintenu')} level="warn" />
              <Row label="Trastuzumab + RT" value="Compatible" sub={t('radiotherapy.ui.heraMaintienPossible')} />
              <Row label="Anthracyclines + RT" value="CI" sub={t('radiotherapy.ui.toxiciteCardiaqueCumuleeSequencer')} warn />
              <Row label={t('radiotherapy.ui.capecitabineRtSein')} value={t('radiotherapy.ui.eviter')} sub={t('radiotherapy.ui.radiodermiteSevereMucite')} warn />
              <Row label="CDK4/6i + RT" value={t('radiotherapy.ui.suspendre')} sub={t('radiotherapy.ui.suspendreCdk46iPendant')} warn />
            </SCard>
          </>
        )}

        {/* ── Post-NAC ─── */}
        {tab === 'Post-NAC' && (
          <>
            <Alert text={t('radiotherapy.ui.laDecisionDeRt')} level="warn" />

            <SCard title={t('radiotherapy.ui.algorithmeRtPostNac')} icon="git-branch">
              {[
                { scenario: t('radiotherapy.ui.cn0Ypn0PcrAxillaire'), rt: t('radiotherapy.ui.rtSeinEntierBoost'), note: t('radiotherapy.ui.standardVolumesHabituelsConservation') },
                { scenario: t('radiotherapy.ui.cnYpn0ReponseGanglionnaire'), rt: t('radiotherapy.ui.rtSeinRtGanglionnaire'), note: t('radiotherapy.ui.irradiationRegionaleRecommandeeEsmo') },
                { scenario: t('radiotherapy.ui.cnYpnGanglionsResiduels'), rt: t('radiotherapy.ui.rtSeinRtGanglionnaire2'), note: t('radiotherapy.ui.indicationFormellePmrtSi') },
                { scenario: t('radiotherapy.ui.cn0YpnUpgradeInattendu'), rt: t('radiotherapy.ui.rtGanglionnaireADiscuter'), note: t('radiotherapy.ui.rcpSelonNombreGanglions') },
              ].map((r, i) => (
                <View key={i} style={[s.scenRow, { borderBottomColor: colors.border }]}>
                  <Text style={[s.scenTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{r.scenario}</Text>
                  <Text style={[s.scenRT, { color: AC, fontFamily: 'Inter-Bold' }]}>{r.rt}</Text>
                  <Text style={[s.scenNote, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{r.note}</Text>
                </View>
              ))}
            </SCard>

            <SCard title={t('radiotherapy.ui.postMastectomieApresNac')} icon="layers">
              <Alert text={t('radiotherapy.ui.leStatutGanglionnaireInitial')} level="info" />
              <Bullet text={t('radiotherapy.ui.ct3Ct4AuDiagnostic')} color="#16A34A" />
              <Bullet text={t('radiotherapy.ui.cnInitialementPmrtRecommandee')} color="#16A34A" />
              <Bullet text={t('radiotherapy.ui.ypn1N3ResiduGanglionnaire')} color="#EF4444" />
              <Bullet text={t('radiotherapy.ui.ct1Ct2Cn0Pas')} color="#F59E0B" />
            </SCard>

            <SCard title={t('radiotherapy.ui.timingRtChirurgieSystemique')} icon="calendar">
              <Row label={t('radiotherapy.ui.rtApresChirurgieConservatrice')} value={t('radiotherapy.ui.k8Semaines')} sub={t('radiotherapy.ui.apresCicatrisationComplete')} />
              <Row label={t('radiotherapy.ui.rtChimiotherapieAdjuvante')} value={t('radiotherapy.ui.sequentiel')} sub={t('radiotherapy.ui.rtApresChimioAdj')} />
              <Row label="RT + trastuzumab" value={t('radiotherapy.ui.concomitantOk')} sub={t('radiotherapy.ui.maintienTrastuzumabPendantRt')} />
              <Row label={t('radiotherapy.ui.rtHormonotherapie')} value={t('radiotherapy.ui.concomitantOk')} sub={t('radiotherapy.ui.tamoxifeneOuIaPendant')} />
              <Row label="RT + CDK4/6i" value={t('radiotherapy.ui.suspendreCdk46i')} sub={t('radiotherapy.ui.repriseApresFinRt')} warn />
            </SCard>
          </>
        )}

        {/* ── Volumes ─── */}
        {tab === 'Volumes' && (
          <>
            <SCard title={t('radiotherapy.ui.ctvVolumesCiblesCliniques')} icon="scan-outline">
              {[
                { vol: t('radiotherapy.ui.ctvSeinEntier'), def: t('radiotherapy.ui.tissuGlandulaireMammaireVisible') },
                { vol: t('radiotherapy.ui.ctvParoiThoracique'), def: t('radiotherapy.ui.postMastectomiePeauAnterieure') },
                { vol: t('radiotherapy.ui.ctvLitTumoral'), def: t('radiotherapy.ui.clipsChirurgicauxSeromeLit') },
                { vol: t('radiotherapy.ui.ctvSusClaviculaire'), def: t('radiotherapy.ui.noeudsSclNiveauxI') },
                { vol: t('radiotherapy.ui.ctvMammaireInterne'), def: t('radiotherapy.ui.vaisseauxMammairesInternesEspaces') },
                { vol: t('radiotherapy.ui.ctvAxillaireRare'), def: t('radiotherapy.ui.noeudsAxillairesResiduelsSi') },
              ].map((r, i) => (
                <View key={i} style={[s.volRow, { borderBottomColor: colors.border }]}>
                  <Text style={[s.volTitle, { color: AC, fontFamily: 'Inter-SemiBold' }]}>{r.vol}</Text>
                  <Text style={[s.volDef, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{r.def}</Text>
                </View>
              ))}
            </SCard>

            <SCard title={t('radiotherapy.ui.organesARisqueOar')} icon="shield">
              <View style={[s.tableHead, { backgroundColor: colors.muted }]}>
                <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 1 }]}>OAR</Text>
                <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 2 }]}>{t('radiotherapy.ui.contrainteNormofractionne')}</Text>
              </View>
              {[
                [t('radiotherapy.ui.coeurCbsGauche'), t('radiotherapy.ui.dmean48Gy')],
                [t('radiotherapy.ui.poumonIpsilateral'), t('radiotherapy.ui.v2020V1035')],
                [t('radiotherapy.ui.seinControlateral'), t('radiotherapy.ui.dmean3GyEviter')],
                [t('radiotherapy.ui.moelleEpiniere'), 'Dmax < 45 Gy'],
                [t('radiotherapy.ui.plexusBrachial'), 'Dmax < 60 Gy (ALARA)'],
                [t('radiotherapy.ui.thyroide'), t('radiotherapy.ui.dmean25GySi')],
              ].map(([oar, constraint], i) => (
                <View key={i} style={[s.tableRow, { borderBottomColor: colors.border }, i % 2 === 0 ? { backgroundColor: colors.muted + '40' } : {}]}>
                  <Text style={[s.td, { color: colors.text, fontFamily: 'Inter-SemiBold', flex: 1 }]}>{oar}</Text>
                  <Text style={[s.td, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', flex: 2 }]}>{constraint}</Text>
                </View>
              ))}
              <Alert text={t('radiotherapy.ui.cbsGaucheRtAvec')} level="warn" />
            </SCard>

            <View style={[s.refBox, { backgroundColor: colors.muted }]}>
              <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {t('radiotherapy.ui.refMurrayBruntA')}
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
  tableHead: { flexDirection: 'row', paddingHorizontal: 8, paddingVertical: 7, borderRadius: 6, marginBottom: 4 },
  th: { fontSize: 10, letterSpacing: 0.4 },
  tableRow: { flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 8, paddingVertical: 9, borderBottomWidth: 1 },
  td: { fontSize: 11, lineHeight: 16 },
  indRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1 },
  indTxt: { fontSize: 11, lineHeight: 16 },
  gradeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginLeft: 8 },
  gradeTxt: { fontSize: 10 },
  scenRow: { paddingVertical: 11, borderBottomWidth: 1 },
  scenTitle: { fontSize: 12, marginBottom: 3 },
  scenRT: { fontSize: 13, marginBottom: 2 },
  scenNote: { fontSize: 11, lineHeight: 16 },
  subhead: { fontSize: 12, marginBottom: 8, marginTop: 4 },
  volRow: { paddingVertical: 10, borderBottomWidth: 1 },
  volTitle: { fontSize: 12, marginBottom: 4 },
  volDef: { fontSize: 11, lineHeight: 17 },
  refBox: { padding: 10, borderRadius: 10, marginBottom: 14 },
  refTxt: { fontSize: 10, lineHeight: 15 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backTxt: { fontSize: 15 },
});
