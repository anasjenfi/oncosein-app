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
            <Text style={[s.heroTitle, { color: AC, fontFamily: 'Inter-Bold' }]}>Cardiotoxicité Oncologique</Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              HFA-ICOS 2020 · ESC 2022 · ESMO 2020 · Surveillance LVEF et QTc selon le traitement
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
            <Alert text="Évaluer la FEVG basale avant tout traitement cardiotoxique. Échocardiographie de référence obligatoire avant anthracyclines, trastuzumab, T-DXd ou pertuzumab." level="warn" />

            <SCard title="Seuils LVEF — Décisions Thérapeutiques" icon="pulse-outline" >
              <Row label="LVEF normale" value="≥ 55 %" sub="Seuil de démarrage du traitement" />
              <Row label="Baisse significative" value="≥ 10 pts" sub="Même si LVEF reste > 50 % → surveillance rapprochée" warn />
              <Row label="Arrêt temporaire" value="< 50 %" sub="Arrêter le traitement · réévaluer à 4–6 semaines" warn />
              <Row label="Arrêt définitif" value="< 40 %" sub="Arrêt définitif trastuzumab/pertuzumab" warn />
            </SCard>

            <SCard title="Intervalles d'Échocardiographie" icon="calendar" >
              <View style={[s.tableHead, { backgroundColor: colors.muted }]}>
                <Text style={[s.thCell, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 2 }]}>Agent</Text>
                <Text style={[s.thCell, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 3 }]}>Schéma de surveillance</Text>
              </View>
              {[
                ['Anthracyclines', 'Basale · Après fin de traitement · Puis annuelle × 5 ans'],
                ['Trastuzumab (adj.)', 'Basale · q3 mois pendant traitement · 6 mois après fin'],
                ['Pertuzumab + Tras.', 'Basale · q3 mois · Fin de traitement · +6 mois'],
                ['T-DXd', 'Basale · Tous les 2 cycles si LVEF < 60 % baseline · q4 cycles sinon'],
                ['Anthracy. + Tras.', 'Basale · Après anthracy. · q3 mois trastuzumab · 1 an post-fin'],
                ['CDK4/6 inhibiteurs', 'Pas de surveillance LVEF systématique (cardiotox. < 1 %)'],
                ['Capécitabine', 'Surveillance si cardiopathie préexistante (vasospasme)'],
              ].map(([agent, schema], i) => (
                <View key={i} style={[s.tableRow, { borderBottomColor: colors.border }, i % 2 === 0 ? { backgroundColor: colors.muted + '50' } : {}]}>
                  <Text style={[s.tdCell, { color: colors.text, fontFamily: 'Inter-SemiBold', flex: 2 }]}>{agent}</Text>
                  <Text style={[s.tdCell, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', flex: 3 }]}>{schema}</Text>
                </View>
              ))}
            </SCard>

            <SCard title="Conduite à Tenir selon la Baisse de LVEF" icon="warning-outline" >
              <Alert text="LVEF 40–49 % (chute ≥ 10 pts vs baseline) : arrêt temporaire + traitement cardiologique (BB, IEC) + rééval. à 4–6 semaines. Reprendre si retour ≥ 50 % et asymptomatique." level="warn" />
              <Alert text="LVEF < 40 % : arrêt définitif trastuzumab/pertuzumab envisagé (ESC 2022). Maintenir T-DXd uniquement si bénéfice > risque — décision en RCP cardio-oncologique." level="red" />
              <View style={{ marginTop: 6 }}>
                <Bullet text="IEC (énalapril) ou ARA2 : initier dès LVEF < 50 %" />
                <Bullet text="Bêtabloquants (carvédilol) : protecteurs, à associer si LVEF < 45 %" />
                <Bullet text="Avis cardiologique systématique si LVEF < 50 %" />
                <Bullet text="NB : la cardiotoxicité au trastuzumab est généralement RÉVERSIBLE (≠ anthracyclines)" />
              </View>
            </SCard>

            <SCard title="Cardiotoxicité Cumulée — Anthracyclines" icon="layers" >
              <Row label="Doxorubicine" value="< 360 mg/m²" sub="Risque cardiaque cumulatif" />
              <Row label="Épirubicine" value="< 900 mg/m²" sub="Dose cumulative maximale" />
              <Row label="Risque à 360 mg/m²" value="~ 7 %" sub="Doxo · augmente avec dose, âge, RT médiastin" warn />
              <Row label="Risque à 550 mg/m²" value="~ 26 %" sub="Risque cardiotox. sévère cumulatif" warn />
              <Alert text="Facteurs de risque additionnels : HTA, DT2, obésité, tabagisme, irradiation médiastinale préalable, âge > 65 ans, ATCD cardiaques." level="info" />
            </SCard>
          </>
        )}

        {/* ─── TAB: QTc ──────────────────────────────────────── */}
        {tab === 'QTc' && (
          <>
            <Alert text="Mesurer l'ECG basal avant ribociclib et tucatinib. Utiliser la formule de Fridericia (QTcF = QT / ∛RR). Seuil d'arrêt : QTcF > 500 ms ou allongement > 60 ms vs baseline." level="warn" />

            <SCard title="Formule de Fridericia" icon="pulse-outline" >
              <View style={[s.formulaBox, { backgroundColor: colors.muted, borderColor: colors.border }]}>
                <Text style={[s.formulaTxt, { color: AC, fontFamily: 'Inter-Bold' }]}>QTcF = QT / ∛RR</Text>
                <Text style={[s.formulaSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  RR en secondes (RR = 60 / FC) · QT en ms · Résultat en ms{'\n'}
                  Normale : QTcF ≤ 450 ms (homme) / ≤ 470 ms (femme)
                </Text>
              </View>
            </SCard>

            <SCard title="Ribociclib (Kisqali) — Schéma de Surveillance QTc" icon="calendar" >
              <Row label="ECG Basal" value="Obligatoire" sub="Avant première dose · doit être ≤ 450 ms" />
              <Row label="Cycle 1 J15" value="ECG" sub="Après 14 jours de traitement" />
              <Row label="Début cycle 2" value="ECG" sub="Avant dose du cycle 2" />
              <Row label="Puis chaque 2 cycles" value="ECG" sub="Si QTcF stable" />
              <Row label="Si QTcF 481–500 ms" value="Interruption" sub="Réduire dose d'1 palier si réintroduction · ECG répété" warn />
              <Row label="Si QTcF > 500 ms" value="Arrêt définitif" sub="Ou allongement > 60 ms vs baseline" warn />
              <Alert text="Éviter médicaments allongeant le QT (azithromycine, halopéridol, méthadone, antimycotiques azolés, antiémétiques : ondansétron > 32 mg IV)." level="warn" />
            </SCard>

            <SCard title="Tucatinib (Tukysa) — Surveillance QTc" icon="flash-outline" >
              <Row label="ECG Basal" value="Recommandé" sub="Surtout si facteurs de risque QTc" />
              <Row label="Allongement QTc" value="Faible risque" sub="< 1 % en monothérapie · attention si association cape" />
              <Row label="Si QTcF > 500 ms" value="Suspension" sub="Évaluation cardiologique avant réintroduction" warn />
              <Alert text="Capécitabine seule peut allonger légèrement le QTc. Surveiller ECG si association tucatinib + capécitabine chez patiente à risque." level="info" />
            </SCard>

            <SCard title="Médicaments à Éviter / Interactions QTc" icon="warning-outline" >
              {[
                ['Antibiotiques', 'Azithromycine, clarithromycine, fluoroquinolones (ciproflox, lévoflox)', '#EF4444'],
                ['Antifongiques', 'Fluconazole, itraconazole, voriconazole (+ inh. CYP3A4)', '#EF4444'],
                ['Antiémétiques', 'Ondansétron > 16 mg IV, dropéridol, halopéridol', '#F59E0B'],
                ['Antidépresseurs', 'Citalopram > 20 mg, escitalopram > 10 mg', '#F59E0B'],
                ['Antipsychotiques', 'Rispéridone, olanzapine — surveiller ECG', '#F59E0B'],
                ['Antiarythmiques', 'Amiodarone, sotalol, quinidine — CI relative', '#EF4444'],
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
            <Alert text="Stratification du risque cardiaque AVANT traitement (HFA-ICOS 2020). Évaluation systématique recommandée pour tout traitement potentiellement cardiotoxique." level="info" />

            <SCard title="Facteurs de Risque Baseline — HFA-ICOS" icon="shield" >
              <View style={[s.tableHead, { backgroundColor: colors.muted }]}>
                <Text style={[s.thCell, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 1 }]}>Catégorie</Text>
                <Text style={[s.thCell, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 2 }]}>Facteurs</Text>
              </View>
              {[
                ['Cardiaques', 'Insuffisance cardiaque, LVEF < 50 %, cardiomyopathie, coronaropathie active, arythmie, valvulopathie sévère'],
                ['Vasculaires', 'HTA non contrôlée, MTEV, AVC/AIT < 12 mois, AOMI'],
                ['Métaboliques', 'Diabète type 2, dyslipidémie, obésité (IMC > 30), IRC (DFG < 60)'],
                ['Comportementaux', 'Tabagisme actif, sédentarité, alcool > 14U/sem'],
                ['Traitement', 'ATCD anthracyclines, RT médiastin/thoracique gauche, greffe CSH'],
                ['Démographiques', 'Âge ≥ 65 ans, sexe masculin (cancer du sein chez l\'homme : plus rare mais plus grave)'],
              ].map(([cat, factors], i) => (
                <View key={i} style={[s.tableRow, { borderBottomColor: colors.border }, i % 2 === 0 ? { backgroundColor: colors.muted + '50' } : {}]}>
                  <Text style={[s.tdCell, { color: colors.text, fontFamily: 'Inter-SemiBold', flex: 1 }]}>{cat}</Text>
                  <Text style={[s.tdCell, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', flex: 2 }]}>{factors}</Text>
                </View>
              ))}
            </SCard>

            <SCard title="Score de Risque HFA-ICOS" icon="bar-chart-outline" >
              {[
                { level: 'Très bas', color: '#16A34A', criteria: '0 facteur de risque · Pas d\'ATCD cardiaque · Traitement de faible cardiotox.', action: 'Échocardiographie basale recommandée. Surveillance standard.' },
                { level: 'Bas', color: '#65A30D', criteria: '1–2 facteurs de risque mineurs · Pas d\'ATCD cardiaque', action: 'Échocardiographie basale obligatoire. Surveillance renforcée.' },
                { level: 'Modéré', color: '#F59E0B', criteria: '≥ 3 facteurs mineurs OU 1 facteur majeur · Ou ATCD cardiaque stable', action: 'Avis cardiologique avant traitement. Optimisation CV. Surveillance rapprochée.' },
                { level: 'Élevé', color: '#EF4444', criteria: '≥ 2 facteurs majeurs · ATCD ICC · LVEF < 50 % · Cardiotox. préalable', action: 'Avis cardio-oncologique OBLIGATOIRE. RCP. Bénéfice/risque individuel. Traitement cardioprotecteur.' },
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

            <SCard title="Cardioprotection — Mesures Préventives" icon="heart" >
              <Bullet text="IEC (énalapril 2,5 → 10 mg/j) : indiqué si dose anthracy. élevée ou risque modéré-élevé" />
              <Bullet text="Bêtabloquant (carvédilol 3,125 → 12,5 mg × 2/j) : si LVEF borderline ou cardiopathie préexistante" color="#F59E0B" />
              <Bullet text="Statines : effet cardioprotecteur documenté (études PREVENT, OVERCOME)" color="#16A34A" />
              <Bullet text="Dexrazoxane : réducteur de cardiotoxicité anthracyclines en rechute (usage limité)" color="#0EA5E9" />
              <Bullet text="Contrôle strict HTA, DT2, dyslipidémie avant démarrage" color="#F59E0B" />
            </SCard>

            <View style={[s.refBox, { backgroundColor: colors.muted }]}>
              <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                Ref : Lyon AR, et al. ESC 2022 Cardio-Oncology Guidelines · Lancellotti P, et al. HFA-ICOS 2020 · Zamorano JL, et al. ESC Position Paper 2016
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
