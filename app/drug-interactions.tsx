import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

const AC = '#7C3AED';
const AL = '#7C3AED12';
const AB = '#7C3AED30';

const TABS = ['CYP3A4', 'CYP2D6', 'Tamox.', 'Urgences'] as const;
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

// Severity grades are stable data discriminants (also key RL_COLOR); only the
// badge label is localized.
type RLevel = 'CI' | 'Éviter' | 'Précaution' | 'OK';
const RL_COLOR: Record<RLevel, string> = {
  CI: '#EF4444', Éviter: '#F97316', Précaution: '#F59E0B', OK: '#16A34A',
};
const severityLabel = (a: RLevel, t: (k: string) => string): string =>
  a === 'CI' ? 'CI' : a === 'OK' ? 'OK' : a === 'Éviter' ? t('drugInteractions.sevAvoid') : t('drugInteractions.sevCaution');

function InterTable({ rows }: {
  rows: { drug: string; molecule: string; effect: string; action: RLevel }[]
}) {
  const colors = useColors();
  const { t } = useLanguage();
  return (
    <View>
      <View style={[s.tableHead, { backgroundColor: colors.muted }]}>
        <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 2 }]}>{t('drugInteractions.thDrug')}</Text>
        <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 3 }]}>{t('drugInteractions.thEffect')}</Text>
        <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 1 }]}>{t('drugInteractions.thAction')}</Text>
      </View>
      {rows.map((r, i) => (
        <View key={i} style={[s.tableRow, { borderBottomColor: colors.border }, i % 2 === 0 ? { backgroundColor: colors.muted + '40' } : {}]}>
          <View style={{ flex: 2 }}>
            <Text style={[s.td, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{r.drug}</Text>
            <Text style={[s.tdSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{r.molecule}</Text>
          </View>
          <Text style={[s.td, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', flex: 3, lineHeight: 16 }]}>{r.effect}</Text>
          <View style={[s.actionBadge, { backgroundColor: RL_COLOR[r.action] + '20' }]}>
            <Text style={[s.actionTxt, { color: RL_COLOR[r.action], fontFamily: 'Inter-Bold' }]}>{severityLabel(r.action, t)}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

export default function DrugInteractionsScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('CYP3A4');
  const bp = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{
        title: t('nav.interactions'),
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: AC,
        headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 14 },
        headerShadowVisible: false,
      }} />

      <ScrollView contentContainerStyle={[s.scroll, { paddingBottom: bp }]} showsVerticalScrollIndicator={false}>

        <View style={[s.hero, { backgroundColor: AL, borderColor: AB }]}>
          <View style={[s.heroIcon, { backgroundColor: AC }]}>
            <Ionicons name="flash-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: AC, fontFamily: 'Inter-Bold' }]}>{t('drugInteractions.heroTitle')}</Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('drugInteractions.heroSub')}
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

        {/* ── CYP3A4 ─── */}
        {tab === 'CYP3A4' && (
          <>
            <Alert text={t('drugInteractions.cyp3a4.intro')} level="warn" />

            <SCard title={t('drugInteractions.cyp3a4.inhibTitle')} icon="warning-outline" >
              <InterTable rows={[
                { drug: t('drugInteractions.cyp3a4.i1d'), molecule: t('drugInteractions.cyp3a4.i1m'), effect: t('drugInteractions.cyp3a4.i1e'), action: 'Éviter' },
                { drug: t('drugInteractions.cyp3a4.i2d'), molecule: t('drugInteractions.cyp3a4.i2m'), effect: t('drugInteractions.cyp3a4.i2e'), action: 'CI' },
                { drug: t('drugInteractions.cyp3a4.i3d'), molecule: t('drugInteractions.cyp3a4.i3m'), effect: t('drugInteractions.cyp3a4.i3e'), action: 'CI' },
                { drug: t('drugInteractions.cyp3a4.i4d'), molecule: t('drugInteractions.cyp3a4.i4m'), effect: t('drugInteractions.cyp3a4.i4e'), action: 'CI' },
                { drug: t('drugInteractions.cyp3a4.i5d'), molecule: t('drugInteractions.cyp3a4.i5m'), effect: t('drugInteractions.cyp3a4.i5e'), action: 'CI' },
                { drug: t('drugInteractions.cyp3a4.i6d'), molecule: t('drugInteractions.cyp3a4.i6m'), effect: t('drugInteractions.cyp3a4.i6e'), action: 'Précaution' },
                { drug: t('drugInteractions.cyp3a4.i7d'), molecule: t('drugInteractions.cyp3a4.i7m'), effect: t('drugInteractions.cyp3a4.i7e'), action: 'Éviter' },
                { drug: t('drugInteractions.cyp3a4.i8d'), molecule: t('drugInteractions.cyp3a4.i8m'), effect: t('drugInteractions.cyp3a4.i8e'), action: 'Éviter' },
              ]} />
            </SCard>

            <SCard title={t('drugInteractions.cyp3a4.indTitle')} icon="trending-down-outline" >
              <InterTable rows={[
                { drug: t('drugInteractions.cyp3a4.n1d'), molecule: t('drugInteractions.cyp3a4.n1m'), effect: t('drugInteractions.cyp3a4.n1e'), action: 'CI' },
                { drug: t('drugInteractions.cyp3a4.n2d'), molecule: t('drugInteractions.cyp3a4.n2m'), effect: t('drugInteractions.cyp3a4.n2e'), action: 'Éviter' },
                { drug: t('drugInteractions.cyp3a4.n3d'), molecule: t('drugInteractions.cyp3a4.n3m'), effect: t('drugInteractions.cyp3a4.n3e'), action: 'Éviter' },
                { drug: t('drugInteractions.cyp3a4.n4d'), molecule: t('drugInteractions.cyp3a4.n4m'), effect: t('drugInteractions.cyp3a4.n4e'), action: 'CI' },
                { drug: t('drugInteractions.cyp3a4.n5d'), molecule: t('drugInteractions.cyp3a4.n5m'), effect: t('drugInteractions.cyp3a4.n5e'), action: 'Précaution' },
              ]} />
              <Alert text={t('drugInteractions.cyp3a4.indAlert')} level="info" />
            </SCard>

            <SCard title={t('drugInteractions.cyp3a4.abemaTitle')} icon="pulse-outline" >
              <Alert text={t('drugInteractions.cyp3a4.abemaAlert')} level="info" />
            </SCard>
          </>
        )}

        {/* ── CYP2D6 ─── */}
        {tab === 'CYP2D6' && (
          <>
            <Alert text={t('drugInteractions.cyp2d6.intro')} level="warn" />

            <SCard title={t('drugInteractions.cyp2d6.tableTitle')} icon="warning-outline" >
              <InterTable rows={[
                { drug: t('drugInteractions.cyp2d6.r1d'), molecule: t('drugInteractions.cyp2d6.r1m'), effect: t('drugInteractions.cyp2d6.r1e'), action: 'CI' },
                { drug: t('drugInteractions.cyp2d6.r2d'), molecule: t('drugInteractions.cyp2d6.r2m'), effect: t('drugInteractions.cyp2d6.r2e'), action: 'CI' },
                { drug: t('drugInteractions.cyp2d6.r3d'), molecule: t('drugInteractions.cyp2d6.r3m'), effect: t('drugInteractions.cyp2d6.r3e'), action: 'Éviter' },
                { drug: t('drugInteractions.cyp2d6.r4d'), molecule: t('drugInteractions.cyp2d6.r4m'), effect: t('drugInteractions.cyp2d6.r4e'), action: 'Précaution' },
                { drug: t('drugInteractions.cyp2d6.r5d'), molecule: t('drugInteractions.cyp2d6.r5m'), effect: t('drugInteractions.cyp2d6.r5e'), action: 'Précaution' },
                { drug: t('drugInteractions.cyp2d6.r6d'), molecule: t('drugInteractions.cyp2d6.r6m'), effect: t('drugInteractions.cyp2d6.r6e'), action: 'OK' },
                { drug: t('drugInteractions.cyp2d6.r7d'), molecule: t('drugInteractions.cyp2d6.r7m'), effect: t('drugInteractions.cyp2d6.r7e'), action: 'Précaution' },
                { drug: t('drugInteractions.cyp2d6.r8d'), molecule: t('drugInteractions.cyp2d6.r8m'), effect: t('drugInteractions.cyp2d6.r8e'), action: 'Précaution' },
                { drug: t('drugInteractions.cyp2d6.r9d'), molecule: t('drugInteractions.cyp2d6.r9m'), effect: t('drugInteractions.cyp2d6.r9e'), action: 'Éviter' },
                { drug: t('drugInteractions.cyp2d6.r10d'), molecule: t('drugInteractions.cyp2d6.r10m'), effect: t('drugInteractions.cyp2d6.r10e'), action: 'Précaution' },
              ]} />
            </SCard>

            <SCard title={t('drugInteractions.cyp2d6.recTitle')} icon="checkmark-circle-outline" >
              {[
                { drug: t('drugInteractions.cyp2d6.rec1d'), note: t('drugInteractions.cyp2d6.rec1n'), color: '#16A34A' },
                { drug: t('drugInteractions.cyp2d6.rec2d'), note: t('drugInteractions.cyp2d6.rec2n'), color: '#16A34A' },
                { drug: t('drugInteractions.cyp2d6.rec3d'), note: t('drugInteractions.cyp2d6.rec3n'), color: '#16A34A' },
                { drug: t('drugInteractions.cyp2d6.rec4d'), note: t('drugInteractions.cyp2d6.rec4n'), color: '#F59E0B' },
              ].map((r, i) => (
                <View key={i} style={[s.recRow, { borderBottomColor: colors.border }]}>
                  <View style={[s.recDot, { backgroundColor: r.color }]} />
                  <View style={{ flex: 1 }}>
                    <Text style={[s.recDrug, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{r.drug}</Text>
                    <Text style={[s.recNote, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{r.note}</Text>
                  </View>
                </View>
              ))}
            </SCard>
          </>
        )}

        {/* ── Tamoxifène ─── */}
        {tab === 'Tamox.' && (
          <>
            <Alert text={t('drugInteractions.tamox.intro')} level="info" />

            <SCard title={t('drugInteractions.tamox.tableTitle')} icon="layers" >
              <InterTable rows={[
                { drug: t('drugInteractions.tamox.r1d'), molecule: t('drugInteractions.tamox.r1m'), effect: t('drugInteractions.tamox.r1e'), action: 'Précaution' },
                { drug: t('drugInteractions.tamox.r2d'), molecule: t('drugInteractions.tamox.r2m'), effect: t('drugInteractions.tamox.r2e'), action: 'CI' },
                { drug: t('drugInteractions.tamox.r3d'), molecule: t('drugInteractions.tamox.r3m'), effect: t('drugInteractions.tamox.r3e'), action: 'CI' },
                { drug: t('drugInteractions.tamox.r4d'), molecule: t('drugInteractions.tamox.r4m'), effect: t('drugInteractions.tamox.r4e'), action: 'CI' },
                { drug: t('drugInteractions.tamox.r5d'), molecule: t('drugInteractions.tamox.r5m'), effect: t('drugInteractions.tamox.r5e'), action: 'Précaution' },
                { drug: t('drugInteractions.tamox.r6d'), molecule: t('drugInteractions.tamox.r6m'), effect: t('drugInteractions.tamox.r6e'), action: 'Précaution' },
              ]} />
            </SCard>

            <SCard title={t('drugInteractions.aiTable.title')} icon="pulse-outline" >
              <InterTable rows={[
                { drug: t('drugInteractions.aiTable.r1d'), molecule: t('drugInteractions.aiTable.r1m'), effect: t('drugInteractions.aiTable.r1e'), action: 'CI' },
                { drug: t('drugInteractions.aiTable.r2d'), molecule: t('drugInteractions.aiTable.r2m'), effect: t('drugInteractions.aiTable.r2e'), action: 'CI' },
                { drug: t('drugInteractions.aiTable.r3d'), molecule: t('drugInteractions.aiTable.r3m'), effect: t('drugInteractions.aiTable.r3e'), action: 'Éviter' },
                { drug: t('drugInteractions.aiTable.r4d'), molecule: t('drugInteractions.aiTable.r4m'), effect: t('drugInteractions.aiTable.r4e'), action: 'Éviter' },
              ]} />
            </SCard>
          </>
        )}

        {/* ── Urgences ─── */}
        {tab === 'Urgences' && (
          <>
            <Alert text={t('drugInteractions.urg.intro')} level="red" />

            <SCard title={t('drugInteractions.urg.title')} icon="warning-outline" >
              {[
                {
                  title: t('drugInteractions.urg.u1t'),
                  risk: t('drugInteractions.urg.u1r'),
                  action: t('drugInteractions.urg.u1a'),
                  color: '#EF4444',
                },
                {
                  title: t('drugInteractions.urg.u2t'),
                  risk: t('drugInteractions.urg.u2r'),
                  action: t('drugInteractions.urg.u2a'),
                  color: '#EF4444',
                },
                {
                  title: t('drugInteractions.urg.u3t'),
                  risk: t('drugInteractions.urg.u3r'),
                  action: t('drugInteractions.urg.u3a'),
                  color: '#EF4444',
                },
                {
                  title: t('drugInteractions.urg.u4t'),
                  risk: t('drugInteractions.urg.u4r'),
                  action: t('drugInteractions.urg.u4a'),
                  color: '#EF4444',
                },
                {
                  title: t('drugInteractions.urg.u5t'),
                  risk: t('drugInteractions.urg.u5r'),
                  action: t('drugInteractions.urg.u5a'),
                  color: '#F97316',
                },
                {
                  title: t('drugInteractions.urg.u6t'),
                  risk: t('drugInteractions.urg.u6r'),
                  action: t('drugInteractions.urg.u6a'),
                  color: '#F59E0B',
                },
              ].map((item, i) => (
                <View key={i} style={[s.urgCard, { borderLeftColor: item.color, borderLeftWidth: 4, backgroundColor: item.color + '08', marginBottom: 10, borderRadius: 10, padding: 12 }]}>
                  <Text style={[s.urgTitle, { color: item.color, fontFamily: 'Inter-Bold' }]}>{item.title}</Text>
                  <Text style={[s.urgRisk, { color: colors.text, fontFamily: 'Inter-Medium' }]}>{t('drugInteractions.urg.riskLabel')} {item.risk}</Text>
                  <Text style={[s.urgAction, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{t('drugInteractions.urg.actionLabel')} {item.action}</Text>
                </View>
              ))}
            </SCard>

            <View style={[s.refBox, { backgroundColor: colors.muted }]}>
              <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {t('drugInteractions.ref')}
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
  tableRow: { flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 8, paddingVertical: 9, borderBottomWidth: 1 },
  td: { fontSize: 11 },
  tdSub: { fontSize: 10, marginTop: 1 },
  actionBadge: { paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8, alignSelf: 'center', minWidth: 60, alignItems: 'center' },
  actionTxt: { fontSize: 10 },
  recRow: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 10, borderBottomWidth: 1 },
  recDot: { width: 8, height: 8, borderRadius: 4, marginTop: 5, marginRight: 10, flexShrink: 0 },
  recDrug: { fontSize: 12 },
  recNote: { fontSize: 11, marginTop: 2, lineHeight: 16 },
  urgCard: {},
  urgTitle: { fontSize: 12, marginBottom: 4 },
  urgRisk: { fontSize: 11, marginBottom: 3 },
  urgAction: { fontSize: 11, lineHeight: 16 },
  refBox: { padding: 10, borderRadius: 10, marginBottom: 14 },
  refTxt: { fontSize: 10, lineHeight: 15 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backTxt: { fontSize: 15 },
});
