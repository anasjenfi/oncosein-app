import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';
import {
  getPrognosis,
  PROG_STAGE_LABEL_KEYS,
  PROG_SUBTYPE_LABEL_KEYS,
  PROG_SUBTYPE_COLORS,
  type ProgStage,
  type ProgSubtype,
} from '@/constants/clinical-tools';

const STAGES: ProgStage[] = ['I', 'II', 'III', 'IV'];

const SUBTYPES: ProgSubtype[] = [
  'luminal_a',
  'luminal_b_her2_neg',
  'luminal_b_her2_pos',
  'her2_enriched',
  'triple_negative',
];

function ProgBar({ value, color, size = 'normal' }: { value: number; color: string; size?: 'normal' | 'large' }) {
  const h = size === 'large' ? 12 : 8;
  return (
    <View style={{ width: '100%', height: h, backgroundColor: '#E5E7EB', borderRadius: h / 2, overflow: 'hidden' }}>
      <View
        style={{ width: `${value}%` as any, height: '100%', backgroundColor: color, borderRadius: h / 2 }}
      />
    </View>
  );
}

function MetricCard({
  label,
  sublabel,
  value,
  color,
  colors,
  dim,
}: {
  label: string;
  sublabel: string;
  value: number;
  color: string;
  colors: ReturnType<typeof useColors>;
  dim?: boolean;
}) {
  return (
    <View
      style={[
        p.metricCard,
        {
          backgroundColor: dim ? colors.muted : color + '0D',
          borderColor: dim ? colors.border : color + '30',
        },
      ]}
    >
      <Text style={[p.metricLabel, { color: dim ? colors.mutedForeground : color, fontFamily: 'Inter-SemiBold' }]}>
        {label}
      </Text>
      <Text style={[p.metricSublabel, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
        {sublabel}
      </Text>
      {dim ? (
        <Text style={[p.metricNA, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>N/A</Text>
      ) : (
        <>
          <Text style={[p.metricValue, { color, fontFamily: 'Inter-Bold' }]}>{value}%</Text>
          <ProgBar value={value} color={color} size="large" />
        </>
      )}
    </View>
  );
}

export default function PrognosisScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const [stage, setStage] = useState<ProgStage | null>(null);
  const [subtype, setSubtype] = useState<ProgSubtype | null>(null);

  const prognosis = stage && subtype ? getPrognosis(stage, subtype) : null;
  const subtypeColor = subtype ? PROG_SUBTYPE_COLORS[subtype] : colors.primary;
  const isIV = stage === 'IV';

  const STAGE_COLORS: Record<ProgStage, string> = {
    I: '#22C55E',
    II: '#F59E0B',
    III: '#F97316',
    IV: '#EF4444',
  };

  return (
    <>
      <Stack.Screen options={{ title: t('nav.prognosis') }} />
      <ScrollView
        style={[p.root, { backgroundColor: colors.background }]}
        contentContainerStyle={p.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={[p.infoBox, { backgroundColor: '#3B82F610', borderColor: '#3B82F630' }]}>
          <Ionicons name="information-circle-outline" size={13} color="#3B82F6" style={{ marginRight: 8, marginTop: 1 }} />
          <Text style={[p.infoText, { color: '#1E40AF', fontFamily: 'Inter-Regular' }]}>
            {t('toolScreens.prognosisInfoBox')}
          </Text>
        </View>

        <Text style={[p.sectionTitle, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
          {t('toolScreens.prognosisClinStage')}
        </Text>
        <View style={p.stageRow}>
          {STAGES.map((st) => {
            const sc = STAGE_COLORS[st];
            const active = stage === st;
            return (
              <TouchableOpacity
                key={st}
                style={[
                  p.stageBtn,
                  {
                    backgroundColor: active ? sc : colors.card,
                    borderColor: active ? sc : colors.border,
                    marginRight: st !== 'IV' ? 8 : 0,
                  },
                ]}
                onPress={() => setStage(active ? null : st)}
                activeOpacity={0.8}
              >
                <Text
                  style={[p.stageBtnLabel, { color: active ? '#FFFFFF' : colors.mutedForeground, fontFamily: 'Inter-Medium' }]}
                >
                  {t('prognosisScreen.stageWord')}
                </Text>
                <Text
                  style={[p.stageBtnValue, { color: active ? '#FFFFFF' : colors.text, fontFamily: 'Inter-Bold' }]}
                >
                  {st}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={[p.sectionTitle, { color: colors.mutedForeground, fontFamily: 'Inter-Medium', marginTop: 20 }]}>
          {t('toolScreens.prognosisSubtype')}
        </Text>
        {SUBTYPES.map((st) => {
          const sc = PROG_SUBTYPE_COLORS[st];
          const active = subtype === st;
          return (
            <TouchableOpacity
              key={st}
              style={[
                p.subtypeCard,
                {
                  backgroundColor: active ? sc + '12' : colors.card,
                  borderColor: active ? sc : colors.border,
                  marginBottom: 8,
                },
              ]}
              onPress={() => setSubtype(active ? null : st)}
              activeOpacity={0.8}
            >
              <View style={[p.subtypeDot, { backgroundColor: sc }]} />
              <Text
                style={[p.subtypeLabel, { color: active ? sc : colors.text, fontFamily: active ? 'Inter-SemiBold' : 'Inter-Regular' }]}
              >
                {t(PROG_SUBTYPE_LABEL_KEYS[st])}
              </Text>
              {active && <Ionicons name="checkmark-circle-outline" size={16} color={sc} />}
            </TouchableOpacity>
          );
        })}

        {prognosis && (
          <>
            <View style={[p.separator, { backgroundColor: colors.border }]} />

            <View style={[p.resultHeader, { backgroundColor: subtypeColor + '10', borderColor: subtypeColor + '30' }]}>
              <View>
                <Text style={[p.resultTitle, { color: subtypeColor, fontFamily: 'Inter-Bold' }]}>
                  {t(PROG_SUBTYPE_LABEL_KEYS[subtype!])}  —  {t(PROG_STAGE_LABEL_KEYS[stage!])}
                </Text>
                <Text style={[p.resultSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {t('prognosisScreen.resultSub')}
                </Text>
              </View>
            </View>

            <Text style={[p.metricGroupLabel, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>
              {t('toolScreens.prognosisOS')}
            </Text>
            <View style={p.metricRow}>
              <View style={{ flex: 1, marginRight: 10 }}>
                <MetricCard label={t('prognosisScreen.os5Label')} sublabel={t('prognosisScreen.osSub')} value={prognosis.os5} color="#1A7B6E" colors={colors} />
              </View>
              <View style={{ flex: 1 }}>
                <MetricCard label={t('prognosisScreen.os10Label')} sublabel={t('prognosisScreen.osSub')} value={prognosis.os10} color="#1A7B6E" colors={colors} />
              </View>
            </View>

            <Text style={[p.metricGroupLabel, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', marginTop: 14 }]}>
              {t('toolScreens.prognosisPFS')}
            </Text>
            <View style={p.metricRow}>
              <View style={{ flex: 1, marginRight: 10 }}>
                <MetricCard label={t('prognosisScreen.dfs5Label')} sublabel={t('prognosisScreen.dfsSub')} value={prognosis.dfs5} color="#3B82F6" colors={colors} dim={isIV} />
              </View>
              <View style={{ flex: 1 }}>
                <MetricCard label={t('prognosisScreen.dfs10Label')} sublabel={t('prognosisScreen.dfsSub')} value={prognosis.dfs10} color="#3B82F6" colors={colors} dim={isIV} />
              </View>
            </View>
            {isIV && (
              <View style={[p.ivBanner, { backgroundColor: '#1E3A5F18', borderColor: '#1E3A5F30' }]}>
                <Ionicons name="information-circle" size={16} color="#3B82F6" style={{ marginRight: 10, marginTop: 2 }} />
                <View style={{ flex: 1 }}>
                  <Text style={[p.ivBannerTitle, { color: '#1E40AF', fontFamily: 'Inter-SemiBold' }]}>
                    {t('prognosisScreen.ivBannerTitle')}
                  </Text>
                  <Text style={[p.ivBannerText, { color: '#1E40AF', fontFamily: 'Inter-Regular' }]}>
                    {t('prognosisScreen.ivBannerText')}
                  </Text>
                </View>
              </View>
            )}

            <View style={[p.factorsBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[p.factorsTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                {t('toolScreens.prognosisModulators')}
              </Text>
              {[
                { icon: 'alert-circle-outline', color: '#EF4444', text: t('prognosisScreen.factor1') },
                { icon: 'alert-circle-outline', color: '#8B5CF6', text: t('prognosisScreen.factor2') },
                { icon: 'alert-circle-outline', color: '#F59E0B', text: t('prognosisScreen.factor3') },
                { icon: 'checkmark-circle-outline', color: '#22C55E', text: t('prognosisScreen.factor4') },
                { icon: 'checkmark-circle-outline', color: '#22C55E', text: t('prognosisScreen.factor5') },
              ].map((fac, i) => (
                <View key={i} style={[p.factorRow, i > 0 && { marginTop: 8 }]}>
                  <Ionicons name={fac.icon as any} size={13} color={fac.color} style={{ marginRight: 8, marginTop: 2 }} />
                  <Text style={[p.factorText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', flex: 1 }]}>
                    {fac.text}
                  </Text>
                </View>
              ))}
            </View>
          </>
        )}

        <View style={[p.footer, { borderTopColor: colors.border }]}>
          <Text style={[p.footerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('prognosisScreen.sources')}
          </Text>
          <Text style={[p.footerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', marginTop: 4 }]}>
            {t('prognosisScreen.disclaimer')}
          </Text>
        </View>
      </ScrollView>
    </>
  );
}

const p = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 },
  infoBox: { flexDirection: 'row', padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 20 },
  infoText: { flex: 1, fontSize: 11, lineHeight: 16 },
  sectionTitle: { fontSize: 11, letterSpacing: 0.8, marginBottom: 12 },
  separator: { height: 1, marginVertical: 20 },
  stageRow: { flexDirection: 'row' },
  stageBtn: { flex: 1, alignItems: 'center', paddingVertical: 12, borderRadius: 12, borderWidth: 1.5 },
  stageBtnLabel: { fontSize: 10 },
  stageBtnValue: { fontSize: 22, letterSpacing: -0.5 },
  subtypeCard: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 12, borderWidth: 1 },
  subtypeDot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  subtypeLabel: { flex: 1, fontSize: 14 },
  resultHeader: { padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 20 },
  resultTitle: { fontSize: 15 },
  resultSub: { fontSize: 11, marginTop: 3 },
  metricGroupLabel: { fontSize: 11, letterSpacing: 0.5, marginBottom: 10 },
  metricRow: { flexDirection: 'row' },
  metricCard: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 4 },
  metricLabel: { fontSize: 13 },
  metricSublabel: { fontSize: 10, marginTop: 2, marginBottom: 8 },
  metricValue: { fontSize: 32, letterSpacing: -1, marginBottom: 8 },
  metricNA: { fontSize: 22, marginTop: 8, marginBottom: 12 },
  ivNote: { fontSize: 11, lineHeight: 15, marginTop: 4, marginBottom: 8 },
  ivBanner: { flexDirection: 'row', padding: 14, borderRadius: 14, borderWidth: 1, marginTop: 8, marginBottom: 4 },
  ivBannerTitle: { fontSize: 12, marginBottom: 4 },
  ivBannerText: { fontSize: 11, lineHeight: 16 },
  factorsBox: { borderRadius: 14, borderWidth: 1, padding: 14, marginTop: 8 },
  factorsTitle: { fontSize: 13, marginBottom: 10 },
  factorRow: { flexDirection: 'row', alignItems: 'flex-start' },
  factorText: { fontSize: 12, lineHeight: 17 },
  footer: { borderTopWidth: 1, paddingTop: 16, marginTop: 20 },
  footerText: { fontSize: 10, lineHeight: 15 },
});
