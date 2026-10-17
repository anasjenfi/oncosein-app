import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

const AC = '#DC2626';
const AL = '#DC262612';
const AB = '#DC262630';

const TABS = ['LVEF', 'QTc', 'HFA-ICOS'] as const;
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

function Alert({ text, level = 'warn' }: { text: string; level?: 'warn' | 'info' | 'red' }) {
  const colors = useColors();
  const c = level === 'red' ? '#EF4444' : level === 'warn' ? '#F59E0B' : colors.primary;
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

export default function CardiotoxicityScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('LVEF');
  const bp = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{
        title: t('nav.cardio'),
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: AC,
        headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 14 },
        headerShadowVisible: false,
      }} />

      <ScrollView contentContainerStyle={[s.scroll, { paddingBottom: bp }]} showsVerticalScrollIndicator={false}>

        {/* Hero */}
        <View style={[s.hero, { backgroundColor: AL, borderColor: AB }]}>
          <View style={[s.heroIcon, { backgroundColor: AC }]}>
            <Ionicons name="heart-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: AC, fontFamily: 'Inter-Bold' }]}>{t('cardiotox.ui.cardiotoxiciteOncologique')}</Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('cardiotox.ui.hfaIcos2020Esc')}
            </Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={[s.tabBar, { backgroundColor: colors.muted }]}>
          {TABS.map((t) => (
            <TouchableOpacity
              key={t}
              style={[s.tabBtn, tab === t && { backgroundColor: colors.card }]}
              onPress={() => setTab(t)} activeOpacity={0.75}
            >
              <Text style={[s.tabTxt, { color: tab === t ? AC : colors.mutedForeground, fontFamily: tab === t ? 'Inter-Bold' : 'Inter-Medium' }]}>
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ─── TAB: LVEF ─────────────────────────────────────── */}
        {tab === 'LVEF' && (
          <>
            <Alert text={t('cardiotox.ui.evaluerLaFevgBasale')} level="warn" />

            <SCard title={t('cardiotox.ui.seuilsLvefDecisionsTherapeutiques')} icon="pulse-outline" >
              <Row label={t('cardiotox.ui.lvefNormale')} value={t('cardiotox.ui.k55')} sub={t('cardiotox.ui.seuilDeDemarrageDu')} />
              <Row label={t('cardiotox.ui.baisseSignificative')} value={t('cardiotox.ui.k10Pts')} sub={t('cardiotox.ui.memeSiLvefReste')} warn />
              <Row label={t('cardiotox.ui.arretTemporaire')} value={t('cardiotox.ui.k50')} sub={t('cardiotox.ui.arreterLeTraitementReevaluer')} warn />
              <Row label={t('cardiotox.ui.arretDefinitif')} value={t('cardiotox.ui.k40')} sub={t('cardiotox.ui.arretDefinitifTrastuzumabPertuzumab')} warn />
            </SCard>

            <SCard title={t('cardiotox.ui.intervallesDEchocardiographie')} icon="calendar" >
              <View style={[s.tableHead, { backgroundColor: colors.muted }]}>
                <Text style={[s.thCell, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 2 }]}>Agent</Text>
                <Text style={[s.thCell, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 3 }]}>{t('cardiotox.ui.schemaDeSurveillance')}</Text>
              </View>
              {[
                ['Anthracyclines', t('cardiotox.ui.basaleApresFinDe')],
                ['Trastuzumab (adj.)', t('cardiotox.ui.basaleQ3MoisPendant')],
                ['Pertuzumab + Tras.', t('cardiotox.ui.basaleQ3MoisFin')],
                ['T-DXd', t('cardiotox.ui.basaleTousLes2')],
                [t('cardiotox.ui.anthracyTras'), t('cardiotox.ui.basaleApresAnthracyQ3')],
                [t('cardiotox.ui.cdk46Inhibiteurs'), t('cardiotox.ui.pasDeSurveillanceLvef')],
                [t('cardiotox.ui.capecitabine'), t('cardiotox.ui.surveillanceSiCardiopathiePreexistante')],
              ].map(([agent, schema], i) => (
                <View key={i} style={[s.tableRow, { borderBottomColor: colors.border }, i % 2 === 0 ? { backgroundColor: colors.muted + '50' } : {}]}>
                  <Text style={[s.tdCell, { color: colors.text, fontFamily: 'Inter-SemiBold', flex: 2 }]}>{agent}</Text>
                  <Text style={[s.tdCell, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', flex: 3 }]}>{schema}</Text>
                </View>
              ))}
            </SCard>

            <SCard title={t('cardiotox.ui.conduiteATenirSelon')} icon="warning-outline" >
              <Alert text={t('cardiotox.ui.lvef4049Chute')} level="warn" />
              <Alert text={t('cardiotox.ui.lvef40ArretDefinitif')} level="red" />
              <View style={{ marginTop: 6 }}>
                <Bullet text={t('cardiotox.ui.iecEnalaprilOuAra2')} />
                <Bullet text={t('cardiotox.ui.betabloquantsCarvedilolProtecteursA')} />
                <Bullet text={t('cardiotox.ui.avisCardiologiqueSystematiqueSi')} />
                <Bullet text={t('cardiotox.ui.nbLaCardiotoxiciteAu')} />
              </View>
            </SCard>

            <SCard title={t('cardiotox.ui.cardiotoxiciteCumuleeAnthracyclines')} icon="layers" >
              <Row label={t('cardiotox.ui.doxorubicine')} value="< 360 mg/m²" sub={t('cardiotox.ui.risqueCardiaqueCumulatif')} />
              <Row label={t('cardiotox.ui.epirubicine')} value="< 900 mg/m²" sub={t('cardiotox.ui.doseCumulativeMaximale')} />
              <Row label={t('cardiotox.ui.risqueA360Mg')} value={t('cardiotox.ui.k7')} sub={t('cardiotox.ui.doxoAugmenteAvecDose')} warn />
              <Row label={t('cardiotox.ui.risqueA550Mg')} value={t('cardiotox.ui.k26')} sub={t('cardiotox.ui.risqueCardiotoxSevereCumulatif')} warn />
              <Alert text={t('cardiotox.ui.facteursDeRisqueAdditionnels')} level="info" />
            </SCard>
          </>
        )}

        {/* ─── TAB: QTc ──────────────────────────────────────── */}
        {tab === 'QTc' && (
          <>
            <Alert text={t('cardiotox.ui.mesurerLEcgBasal')} level="warn" />

            <SCard title={t('cardiotox.ui.formuleDeFridericia')} icon="pulse-outline" >
              <View style={[s.formulaBox, { backgroundColor: colors.muted, borderColor: colors.border }]}>
                <Text style={[s.formulaTxt, { color: AC, fontFamily: 'Inter-Bold' }]}>QTcF = QT / ∛RR</Text>
                <Text style={[s.formulaSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {t('cardiotox.ui.rrEnSecondesRr')}{'\n'}
                  {t('cardiotox.ui.normaleQtcf450Ms')}
                </Text>
              </View>
            </SCard>

            <SCard title={t('cardiotox.ui.ribociclibKisqaliSchemaDe')} icon="calendar" >
              <Row label={t('cardiotox.ui.ecgBasal')} value={t('cardiotox.ui.obligatoire')} sub={t('cardiotox.ui.avantPremiereDoseDoit')} />
              <Row label={t('cardiotox.ui.cycle1J15')} value="ECG" sub={t('cardiotox.ui.apres14JoursDe')} />
              <Row label={t('cardiotox.ui.debutCycle2')} value="ECG" sub={t('cardiotox.ui.avantDoseDuCycle')} />
              <Row label={t('cardiotox.ui.puisChaque2Cycles')} value="ECG" sub={t('cardiotox.ui.siQtcfStable')} />
              <Row label={t('cardiotox.ui.siQtcf481500')} value="Interruption" sub={t('cardiotox.ui.reduireDoseD1')} warn />
              <Row label={t('cardiotox.ui.siQtcf500Ms')} value={t('cardiotox.ui.riboQtc500Action')} sub={t('cardiotox.ui.riboQtc500Detail')} warn />
              <Alert text={t('cardiotox.ui.eviterMedicamentsAllongeantLe')} level="warn" />
            </SCard>

            <SCard title={t('cardiotox.ui.tucatinibTukysaSurveillanceQtc')} icon="flash-outline" >
              <Row label={t('cardiotox.ui.ecgBasal')} value={t('cardiotox.ui.nonRequisRcp')} sub={t('cardiotox.ui.surtoutSiFacteursDe')} />
              <Row label={t('cardiotox.ui.allongementQtc')} value={t('cardiotox.ui.faibleRisque')} sub={t('cardiotox.ui.k1EnMonotherapieAttention')} />
              <Row label={t('cardiotox.ui.siQtcf500Ms')} value={t('cardiotox.ui.suspension')} sub={t('cardiotox.ui.evaluationCardiologiqueAvantReintroduction')} warn />
              <Alert text={t('cardiotox.ui.capecitabineSeulePeutAllonger')} level="info" />
            </SCard>

            <SCard title={t('cardiotox.ui.medicamentsAEviterInteractions')} icon="warning-outline" >
              {[
                [t('cardiotox.ui.antibiotiques'), t('cardiotox.ui.azithromycineClarithromycineFluoroquinolonesCiproflox'), '#EF4444'],
                [t('cardiotox.ui.antifongiques'), t('cardiotox.ui.fluconazoleItraconazoleVoriconazoleInh'), '#EF4444'],
                [t('cardiotox.ui.antiemetiques'), t('cardiotox.ui.ondansetron16MgIv'), '#F59E0B'],
                [t('cardiotox.ui.antidepresseurs'), 'Citalopram > 20 mg, escitalopram > 10 mg', '#F59E0B'],
                [t('cardiotox.ui.antipsychotiques'), t('cardiotox.ui.risperidoneOlanzapineSurveillerEcg'), '#F59E0B'],
                [t('cardiotox.ui.antiarythmiques'), t('cardiotox.ui.amiodaroneSotalolQuinidineCi'), '#EF4444'],
              ].map(([classe, exemples, color], i) => (
                <View key={i} style={[s.interRow, { borderBottomColor: colors.border }]}>
                  <View style={[s.interBadge, { backgroundColor: (color as string) + '15' }]}>
                    <Text style={[s.interBadgeTxt, { color: color as string, fontFamily: 'Inter-SemiBold' }]}>{classe}</Text>
                  </View>
                  <Text style={[s.interDesc, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{exemples}</Text>
                </View>
              ))}
            </SCard>
          </>
        )}

        {/* ─── TAB: HFA-ICOS ─────────────────────────────────── */}
        {tab === 'HFA-ICOS' && (
          <>
            <Alert text={t('cardiotox.ui.stratificationDuRisqueCardiaque')} level="info" />

            <SCard title={t('cardiotox.ui.facteursDeRisqueBaseline')} icon="shield" >
              <View style={[s.tableHead, { backgroundColor: colors.muted }]}>
                <Text style={[s.thCell, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 1 }]}>{t('cardiotox.ui.categorie')}</Text>
                <Text style={[s.thCell, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 2 }]}>{t('cardiotox.ui.facteurs')}</Text>
              </View>
              {[
                [t('cardiotox.ui.cardiaques'), t('cardiotox.ui.insuffisanceCardiaqueLvef50')],
                [t('cardiotox.ui.vasculaires'), t('cardiotox.ui.htaNonControleeMtev')],
                [t('cardiotox.ui.metaboliques'), t('cardiotox.ui.diabeteType2Dyslipidemie')],
                [t('cardiotox.ui.comportementaux'), t('cardiotox.ui.tabagismeActifSedentariteAlcool')],
                [t('cardiotox.ui.traitement'), t('cardiotox.ui.atcdAnthracyclinesRtMediastin')],
                [t('cardiotox.ui.demographiques'), t('cardiotox.ui.age65AnsSexe')],
              ].map(([cat, factors], i) => (
                <View key={i} style={[s.tableRow, { borderBottomColor: colors.border }, i % 2 === 0 ? { backgroundColor: colors.muted + '50' } : {}]}>
                  <Text style={[s.tdCell, { color: colors.text, fontFamily: 'Inter-SemiBold', flex: 1 }]}>{cat}</Text>
                  <Text style={[s.tdCell, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', flex: 2 }]}>{factors}</Text>
                </View>
              ))}
            </SCard>

            <SCard title={t('cardiotox.ui.scoreDeRisqueHfa')} icon="bar-chart-outline" >
              {[
                { level: t('cardiotox.ui.tresBas'), color: '#16A34A', criteria: t('cardiotox.ui.k0FacteurDeRisque'), action: t('cardiotox.ui.echocardiographieBasaleRecommandeeSurveillance') },
                { level: t('cardiotox.ui.bas'), color: '#65A30D', criteria: t('cardiotox.ui.k12FacteursDe'), action: t('cardiotox.ui.echocardiographieBasaleObligatoireSurveillance') },
                { level: t('cardiotox.ui.modere'), color: '#F59E0B', criteria: t('cardiotox.ui.k3FacteursMineursOu'), action: t('cardiotox.ui.avisCardiologiqueAvantTraitement') },
                { level: t('cardiotox.ui.eleve'), color: '#EF4444', criteria: t('cardiotox.ui.k2FacteursMajeursAtcd'), action: t('cardiotox.ui.avisCardioOncologiqueObligatoire') },
              ].map((r, i) => (
                <View key={i} style={[s.riskRow, { borderBottomColor: colors.border }]}>
                  <View style={[s.riskBadge, { backgroundColor: r.color }]}>
                    <Text style={[s.riskBadgeTxt, { fontFamily: 'Inter-Bold' }]}>{r.level}</Text>
                  </View>
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={[s.riskCrit, { color: colors.text, fontFamily: 'Inter-Medium' }]}>{r.criteria}</Text>
                    <Text style={[s.riskAction, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{r.action}</Text>
                  </View>
                </View>
              ))}
            </SCard>

            <SCard title={t('cardiotox.ui.cardioprotectionMesuresPreventives')} icon="heart" >
              <Bullet text={t('cardiotox.ui.iecEnalapril25')} />
              <Bullet text={t('cardiotox.ui.betabloquantCarvedilol3125')} color="#F59E0B" />
              <Bullet text={t('cardiotox.ui.statinesEffetCardioprotecteurDocumente')} color="#16A34A" />
              <Bullet text={t('cardiotox.ui.dexrazoxaneReducteurDeCardiotoxicite')} color="#0EA5E9" />
              <Bullet text={t('cardiotox.ui.controleStrictHtaDt2')} color="#F59E0B" />
            </SCard>

            <View style={[s.refBox, { backgroundColor: colors.muted }]}>
              <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {t('cardiotox.ui.refLyonArEt')}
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
  tabTxt: { fontSize: 13 },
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
  tableHead: { flexDirection: 'row', paddingHorizontal: 10, paddingVertical: 7, borderRadius: 6, marginBottom: 4 },
  thCell: { fontSize: 10, letterSpacing: 0.4 },
  tableRow: { flexDirection: 'row', paddingHorizontal: 10, paddingVertical: 9, borderBottomWidth: 1 },
  tdCell: { fontSize: 11, lineHeight: 16 },
  formulaBox: { borderRadius: 10, borderWidth: 1, padding: 14, alignItems: 'center' },
  formulaTxt: { fontSize: 20, letterSpacing: 1, marginBottom: 8 },
  formulaSub: { fontSize: 11, lineHeight: 17, textAlign: 'center' },
  interRow: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 9, borderBottomWidth: 1 },
  interBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginRight: 10, minWidth: 90, alignItems: 'center' },
  interBadgeTxt: { fontSize: 11 },
  interDesc: { flex: 1, fontSize: 11, lineHeight: 16 },
  riskRow: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 11, borderBottomWidth: 1 },
  riskBadge: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: 8, minWidth: 70, alignItems: 'center' },
  riskBadgeTxt: { color: '#FFF', fontSize: 11 },
  riskCrit: { fontSize: 11, lineHeight: 16, marginBottom: 4 },
  riskAction: { fontSize: 10, lineHeight: 15 },
  refBox: { padding: 10, borderRadius: 10, marginBottom: 14 },
  refTxt: { fontSize: 10, lineHeight: 15 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backTxt: { fontSize: 15 },
});
