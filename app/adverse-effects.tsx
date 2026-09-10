import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

const AC = '#B45309';
const AL = '#B4530912';
const AB = '#B4530930';

const TABS = ['CDK4/6i', 'HT', 'Anti-HER2', 'Immuno'] as const;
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

type GradeColor = '1' | '2' | '3' | '4';
const GC: Record<GradeColor, string> = { '1': '#16A34A', '2': '#F59E0B', '3': '#F97316', '4': '#EF4444' };

function ToxTable({ rows }: {
  rows: { tox: string; freq: string; grade: GradeColor; management: string }[]
}) {
  const colors = useColors();
  const { t } = useLanguage();
  return (
    <View>
      <View style={[s.tableHead, { backgroundColor: colors.muted }]}>
        <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 2 }]}>{t('adverseEffects.thTox')}</Text>
        <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 1 }]}>{t('adverseEffects.thFreq')}</Text>
        <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 1 }]}>{t('adverseEffects.thGrade')}</Text>
      </View>
      {rows.map((r, i) => (
        <View key={i}>
          <View style={[s.tableRow, { borderBottomColor: colors.border }, i % 2 === 0 ? { backgroundColor: colors.muted + '40' } : {}]}>
            <Text style={[s.td, { color: colors.text, fontFamily: 'Inter-SemiBold', flex: 2 }]}>{r.tox}</Text>
            <Text style={[s.td, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', flex: 1 }]}>{r.freq}</Text>
            <View style={[s.gradePill, { backgroundColor: GC[r.grade] + '20', flex: 1 }]}>
              <Text style={[s.gradeTxt, { color: GC[r.grade], fontFamily: 'Inter-Bold' }]}>Gr {r.grade}</Text>
            </View>
          </View>
          <View style={[s.mgmtRow, { backgroundColor: colors.background, borderBottomColor: colors.border }]}>
            <Ionicons name="arrow-forward-outline" size={10} color={AC} style={{ marginRight: 6, marginTop: 2 }} />
            <Text style={[s.mgmtTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{r.management}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

export default function AdverseEffectsScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('CDK4/6i');
  const bp = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{
        title: t('nav.adverse'),
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: AC,
        headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 14 },
        headerShadowVisible: false,
      }} />

      <ScrollView contentContainerStyle={[s.scroll, { paddingBottom: bp }]} showsVerticalScrollIndicator={false}>

        <View style={[s.hero, { backgroundColor: AL, borderColor: AB }]}>
          <View style={[s.heroIcon, { backgroundColor: AC }]}>
            <Ionicons name="shield-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: AC, fontFamily: 'Inter-Bold' }]}>{t('adverseEffects.heroTitle')}</Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('adverseEffects.heroSub')}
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

        {tab === 'CDK4/6i' && (
          <>
            <SCard title={t('adverseEffects.palbo.title')} icon="pulse-outline" >
              <ToxTable rows={[
                { tox: t('adverseEffects.palbo.r1t'), freq: '~80 %', grade: '3', management: t('adverseEffects.palbo.r1m') },
                { tox: t('adverseEffects.palbo.r2t'), freq: '~40 %', grade: '2', management: t('adverseEffects.palbo.r2m') },
                { tox: t('adverseEffects.palbo.r3t'), freq: '~25 %', grade: '1', management: t('adverseEffects.palbo.r3m') },
                { tox: t('adverseEffects.palbo.r4t'), freq: '~18 %', grade: '1', management: t('adverseEffects.palbo.r4m') },
                { tox: t('adverseEffects.palbo.r5t'), freq: '~5 %', grade: '3', management: t('adverseEffects.palbo.r5m') },
              ]} />
            </SCard>

            <SCard title={t('adverseEffects.ribo.title')} icon="pulse-outline" >
              <Alert text={t('adverseEffects.ribo.alert')} level="warn" />
              <ToxTable rows={[
                { tox: t('adverseEffects.ribo.r1t'), freq: t('adverseEffects.ribo.r1f'), grade: '3', management: t('adverseEffects.ribo.r1m') },
                { tox: t('adverseEffects.ribo.r2t'), freq: '~75 %', grade: '3', management: t('adverseEffects.ribo.r2m') },
                { tox: t('adverseEffects.ribo.r3t'), freq: '~10 %', grade: '2', management: t('adverseEffects.ribo.r3m') },
                { tox: t('adverseEffects.ribo.r4t'), freq: '~20 %', grade: '2', management: t('adverseEffects.ribo.r4m') },
              ]} />
            </SCard>

            <SCard title={t('adverseEffects.abema.title')} icon="pulse-outline" >
              <Alert text={t('adverseEffects.abema.alert')} level="warn" />
              <ToxTable rows={[
                { tox: t('adverseEffects.abema.r1t'), freq: t('adverseEffects.abema.r1f'), grade: '3', management: t('adverseEffects.abema.r1m') },
                { tox: t('adverseEffects.abema.r2t'), freq: '~40 %', grade: '2', management: t('adverseEffects.abema.r2m') },
                { tox: t('adverseEffects.abema.r3t'), freq: '~3 %', grade: '3', management: t('adverseEffects.abema.r3m') },
                { tox: t('adverseEffects.abema.r4t'), freq: '~3 %', grade: '2', management: t('adverseEffects.abema.r4m') },
                { tox: t('adverseEffects.abema.r5t'), freq: '~98 %', grade: '1', management: t('adverseEffects.abema.r5m') },
              ]} />
            </SCard>
          </>
        )}

        {tab === 'HT' && (
          <>
            <SCard title={t('adverseEffects.tam.title')} icon="thermometer-outline" >
              <ToxTable rows={[
                { tox: t('adverseEffects.tam.r1t'), freq: '~50 %', grade: '2', management: t('adverseEffects.tam.r1m') },
                { tox: t('adverseEffects.tam.r2t'), freq: t('adverseEffects.tam.r2f'), grade: '3', management: t('adverseEffects.tam.r2m') },
                { tox: t('adverseEffects.tam.r3t'), freq: t('adverseEffects.tam.r3f'), grade: '4', management: t('adverseEffects.tam.r3m') },
                { tox: t('adverseEffects.tam.r4t'), freq: '~30 %', grade: '2', management: t('adverseEffects.tam.r4m') },
                { tox: t('adverseEffects.tam.r5t'), freq: '< 1 %', grade: '2', management: t('adverseEffects.tam.r5m') },
              ]} />
            </SCard>

            <SCard title={t('adverseEffects.ai.title')} icon="thermometer-outline" >
              <ToxTable rows={[
                { tox: t('adverseEffects.ai.r1t'), freq: '~47 %', grade: '2', management: t('adverseEffects.ai.r1m') },
                { tox: t('adverseEffects.ai.r2t'), freq: t('adverseEffects.ai.r2f'), grade: '2', management: t('adverseEffects.ai.r2m') },
                { tox: t('adverseEffects.ai.r3t'), freq: '~40 %', grade: '2', management: t('adverseEffects.ai.r3m') },
                { tox: t('adverseEffects.ai.r4t'), freq: '~35 %', grade: '1', management: t('adverseEffects.ai.r4m') },
                { tox: t('adverseEffects.ai.r5t'), freq: t('adverseEffects.ai.r5f'), grade: '1', management: t('adverseEffects.ai.r5m') },
              ]} />
            </SCard>

            <SCard title={t('adverseEffects.ofs.title')} icon="flash-outline" >
              <Alert text={t('adverseEffects.ofs.alert')} level="warn" />
              <ToxTable rows={[
                { tox: t('adverseEffects.ofs.r1t'), freq: '~70 %', grade: '3', management: t('adverseEffects.ofs.r1m') },
                { tox: t('adverseEffects.ofs.r2t'), freq: '~20 %', grade: '2', management: t('adverseEffects.ofs.r2m') },
                { tox: t('adverseEffects.ofs.r3t'), freq: '~25 %', grade: '2', management: t('adverseEffects.ofs.r3m') },
                { tox: t('adverseEffects.ofs.r4t'), freq: '~30 %', grade: '1', management: t('adverseEffects.ofs.r4m') },
              ]} />
            </SCard>
          </>
        )}

        {tab === 'Anti-HER2' && (
          <>
            <SCard title={t('adverseEffects.tras.title')} icon="flash-outline" >
              <ToxTable rows={[
                { tox: t('adverseEffects.tras.r1t'), freq: '~4–7 %', grade: '3', management: t('adverseEffects.tras.r1m') },
                { tox: t('adverseEffects.tras.r2t'), freq: t('adverseEffects.tras.r2f'), grade: '2', management: t('adverseEffects.tras.r2m') },
                { tox: t('adverseEffects.tras.r3t'), freq: '~25 %', grade: '1', management: t('adverseEffects.tras.r3m') },
              ]} />
            </SCard>

            <SCard title={t('adverseEffects.tdxd.title')} icon="warning-outline" >
              <Alert text={t('adverseEffects.tdxd.alert')} level="red" />
              <ToxTable rows={[
                { tox: t('adverseEffects.tdxd.r1t'), freq: t('adverseEffects.tdxd.r1f'), grade: '4', management: t('adverseEffects.tdxd.r1m') },
                { tox: t('adverseEffects.tdxd.r2t'), freq: '~75 %', grade: '2', management: t('adverseEffects.tdxd.r2m') },
                { tox: t('adverseEffects.tdxd.r3t'), freq: '~25 %', grade: '2', management: t('adverseEffects.tdxd.r3m') },
                { tox: t('adverseEffects.tdxd.r4t'), freq: '~45 %', grade: '2', management: t('adverseEffects.tdxd.r4m') },
                { tox: t('adverseEffects.tdxd.r5t'), freq: '~20 %', grade: '2', management: t('adverseEffects.tdxd.r5m') },
              ]} />
            </SCard>

            <SCard title={t('adverseEffects.tuca.title')} icon="locate-outline" >
              <ToxTable rows={[
                { tox: t('adverseEffects.tuca.r1t'), freq: '~81 %', grade: '3', management: t('adverseEffects.tuca.r1m') },
                { tox: t('adverseEffects.tuca.r2t'), freq: '~63 %', grade: '3', management: t('adverseEffects.tuca.r2m') },
                { tox: t('adverseEffects.tuca.r3t'), freq: '~15 %', grade: '2', management: t('adverseEffects.tuca.r3m') },
                { tox: t('adverseEffects.tuca.r4t'), freq: '~58 %', grade: '1', management: t('adverseEffects.tuca.r4m') },
              ]} />
            </SCard>
          </>
        )}

        {tab === 'Immuno' && (
          <>
            <Alert text={t('adverseEffects.immunoIntro')} level="warn" />

            <SCard title={t('adverseEffects.pembro.title')} icon="shield" >
              <ToxTable rows={[
                { tox: t('adverseEffects.pembro.r1t'), freq: '~13 %', grade: '2', management: t('adverseEffects.pembro.r1m') },
                { tox: t('adverseEffects.pembro.r2t'), freq: '~20 %', grade: '2', management: t('adverseEffects.pembro.r2m') },
                { tox: t('adverseEffects.pembro.r3t'), freq: '~5 %', grade: '3', management: t('adverseEffects.pembro.r3m') },
                { tox: t('adverseEffects.pembro.r4t'), freq: '~5 %', grade: '3', management: t('adverseEffects.pembro.r4m') },
                { tox: t('adverseEffects.pembro.r5t'), freq: '~3 %', grade: '2', management: t('adverseEffects.pembro.r5m') },
                { tox: t('adverseEffects.pembro.r6t'), freq: '~1 %', grade: '3', management: t('adverseEffects.pembro.r6m') },
              ]} />
            </SCard>

            <SCard title={t('adverseEffects.irae.title')} icon="git-branch" >
              {[
                { grade: t('adverseEffects.irae.g1'), action: t('adverseEffects.irae.a1'), color: '#16A34A' },
                { grade: t('adverseEffects.irae.g2'), action: t('adverseEffects.irae.a2'), color: '#F59E0B' },
                { grade: t('adverseEffects.irae.g3'), action: t('adverseEffects.irae.a3'), color: '#F97316' },
                { grade: t('adverseEffects.irae.g4'), action: t('adverseEffects.irae.a4'), color: '#EF4444' },
              ].map((r, i) => (
                <View key={i} style={[s.gradeBlock, { borderLeftColor: r.color, borderLeftWidth: 3, backgroundColor: r.color + '08', marginBottom: 8, borderRadius: 10, padding: 11 }]}>
                  <Text style={[s.gradeLabel, { color: r.color, fontFamily: 'Inter-Bold' }]}>{r.grade}</Text>
                  <Text style={[s.gradeAction, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{r.action}</Text>
                </View>
              ))}
            </SCard>

            <View style={[s.refBox, { backgroundColor: colors.muted }]}>
              <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {t('adverseEffects.ref')}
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
  alert: { flexDirection: 'row', padding: 11, borderRadius: 10, borderWidth: 1, marginBottom: 10, alignItems: 'flex-start' },
  alertTxt: { flex: 1, fontSize: 12, lineHeight: 18 },
  tableHead: { flexDirection: 'row', paddingHorizontal: 8, paddingVertical: 7, borderRadius: 6, marginBottom: 4 },
  th: { fontSize: 10, letterSpacing: 0.4 },
  tableRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 8, borderBottomWidth: 0 },
  td: { fontSize: 11 },
  gradePill: { paddingHorizontal: 6, paddingVertical: 3, borderRadius: 8, alignItems: 'center' },
  gradeTxt: { fontSize: 10 },
  mgmtRow: { flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 8, paddingVertical: 7, borderBottomWidth: 1 },
  mgmtTxt: { flex: 1, fontSize: 10, lineHeight: 15, fontStyle: 'italic' },
  gradeBlock: {},
  gradeLabel: { fontSize: 12, marginBottom: 3 },
  gradeAction: { fontSize: 11, lineHeight: 17 },
  refBox: { padding: 10, borderRadius: 10, marginBottom: 14 },
  refTxt: { fontSize: 10, lineHeight: 15 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backTxt: { fontSize: 15 },
});
