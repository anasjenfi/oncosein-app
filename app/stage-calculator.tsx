import { seerLabel, seerStageFromTNM } from '@/utils/seerSurvival';
import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

type T = 'T1' | 'T2' | 'T3' | 'T4' | null;
type N = 'N0' | 'N1' | 'N2' | 'N3' | null;
type M = 'M0' | 'M1' | null;

type StageResult = {
  stage: string;
  color: string;
  label: string;
  description: string;
  prognosis5yr: string;
  keyPoints: string[];
  nccnCategory: string;
};

// prognosis5yr = SEER 5-year relative survival by summary stage (utils/seerSurvival.ts).
function computeStage(tumor: T, n: N, m: M, t: (key: string) => string): StageResult | null {
  const r = computeStageBase(tumor, n, m, t);
  if (!r) return r;
  return { ...r, prognosis5yr: seerLabel(seerStageFromTNM(String(tumor), String(n), String(m)), t) };
}

function computeStageBase(tumor: T, n: N, m: M, t: (key: string) => string): StageResult | null {
  if (!tumor || !n || !m) return null;
  if (m === 'M1') return {
    stage: 'IV',
    color: '#EF4444',
    label: t('stageCalculator.labelIV'),
    description: t('stageCalculator.iv.description'),
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.iv.kp1'),
      t('stageCalculator.iv.kp2'),
      t('stageCalculator.iv.kp3'),
      t('stageCalculator.iv.kp4'),
      t('stageCalculator.iv.kp5'),
    ],
    nccnCategory: t('stageCalculator.iv.nccn'),
  };
  if (tumor === 'T4' && n === 'N3') return {
    stage: 'IIIC',
    color: '#F97316',
    label: t('stageCalculator.labelIIIC'),
    description: t('stageCalculator.iiicT4N3.description'),
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.iiicT4N3.kp1'),
      t('stageCalculator.iiicT4N3.kp2'),
      t('stageCalculator.iiicT4N3.kp3'),
      t('stageCalculator.iiicT4N3.kp4'),
    ],
    nccnCategory: t('stageCalculator.iiicT4N3.nccn'),
  };
  if (tumor === 'T4') return {
    stage: 'IIIB',
    color: '#F97316',
    label: t('stageCalculator.labelIIIB'),
    description: `${t('stageCalculator.iiib.description')} · ${n}`,
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.iiib.kp1'),
      t('stageCalculator.iiib.kp2'),
      t('stageCalculator.iiib.kp3'),
      t('stageCalculator.iiib.kp4'),
    ],
    nccnCategory: t('stageCalculator.iiib.nccn'),
  };
  if (n === 'N3') return {
    stage: 'IIIC',
    color: '#F97316',
    label: t('stageCalculator.labelIIIC'),
    description: `${tumor} · ${t('stageCalculator.iiicN3.description')}`,
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.iiicN3.kp1'),
      t('stageCalculator.iiicN3.kp2'),
      t('stageCalculator.iiicN3.kp3'),
      t('stageCalculator.iiicN3.kp4'),
    ],
    nccnCategory: t('stageCalculator.iiicN3.nccn'),
  };
  if (n === 'N2') return {
    stage: 'IIIA',
    color: '#F97316',
    label: t('stageCalculator.labelIIIA'),
    description: `${tumor} · ${t('stageCalculator.iiiaN2.description')}`,
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.iiiaN2.kp1'),
      t('stageCalculator.iiiaN2.kp2'),
      t('stageCalculator.iiiaN2.kp3'),
      t('stageCalculator.iiiaN2.kp4'),
    ],
    nccnCategory: t('stageCalculator.iiiaN2.nccn'),
  };
  if (tumor === 'T3' && n === 'N1') return {
    stage: 'IIIA',
    color: '#F97316',
    label: t('stageCalculator.labelIIIA'),
    description: t('stageCalculator.iiiaT3N1.description'),
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.iiiaT3N1.kp1'),
      t('stageCalculator.iiiaT3N1.kp2'),
      t('stageCalculator.iiiaT3N1.kp3'),
      t('stageCalculator.iiiaT3N1.kp4'),
    ],
    nccnCategory: t('stageCalculator.iiiaT3N1.nccn'),
  };
  if ((tumor === 'T2' && n === 'N1') || (tumor === 'T3' && n === 'N0')) return {
    stage: 'IIB',
    color: '#F59E0B',
    label: t('stageCalculator.labelIIB'),
    description: tumor === 'T3' ? 'T3 (> 5 cm) · N0' : t('stageCalculator.iib.descriptionT2N1'),
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.iib.kp1'),
      t('stageCalculator.iib.kp2'),
      t('stageCalculator.iib.kp3'),
      t('stageCalculator.iib.kp4'),
      t('stageCalculator.iib.kp5'),
    ],
    nccnCategory: t('stageCalculator.iib.nccn'),
  };
  if ((tumor === 'T1' && n === 'N1') || (tumor === 'T2' && n === 'N0')) return {
    stage: 'IIA',
    color: '#F59E0B',
    label: t('stageCalculator.labelIIA'),
    description: tumor === 'T1' ? t('stageCalculator.iia.descriptionT1N1') : 'T2 (2–5 cm) · N0',
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.iia.kp1'),
      t('stageCalculator.iia.kp2'),
      t('stageCalculator.iia.kp3'),
      t('stageCalculator.iia.kp4'),
      t('stageCalculator.iia.kp5'),
    ],
    nccnCategory: t('stageCalculator.iia.nccn'),
  };
  return {
    stage: 'IA',
    color: '#16A34A',
    label: t('stageCalculator.labelIA'),
    description: 'T1 (≤ 2 cm) · N0 · M0',
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.ia.kp1'),
      t('stageCalculator.ia.kp2'),
      t('stageCalculator.ia.kp3'),
      t('stageCalculator.ia.kp4'),
      t('stageCalculator.ia.kp5'),
    ],
    nccnCategory: t('stageCalculator.ia.nccn'),
  };
}

type Option<V> = { value: V; label: string; sub: string; color: string };

const buildOptions = (t: (key: string) => string) => ({
  T: [
    { value: 'T1', label: 'T1', sub: '≤ 2 cm', color: '#16A34A' },
    { value: 'T2', label: 'T2', sub: '2 – 5 cm', color: '#F59E0B' },
    { value: 'T3', label: 'T3', sub: '> 5 cm', color: '#F97316' },
    { value: 'T4', label: 'T4', sub: t('stageCalculator.opt.t4'), color: '#EF4444' },
  ] as Option<T>[],
  N: [
    { value: 'N0', label: 'N0', sub: t('stageCalculator.opt.n0'), color: '#16A34A' },
    { value: 'N1', label: 'N1', sub: t('stageCalculator.opt.n1'), color: '#F59E0B' },
    { value: 'N2', label: 'N2', sub: t('stageCalculator.opt.n2'), color: '#F97316' },
    { value: 'N3', label: 'N3', sub: t('stageCalculator.opt.n3'), color: '#EF4444' },
  ] as Option<N>[],
  M: [
    { value: 'M0', label: 'M0', sub: t('stageCalculator.opt.m0'), color: '#16A34A' },
    { value: 'M1', label: 'M1', sub: t('stageCalculator.opt.m1'), color: '#EF4444' },
  ] as Option<M>[],
});

function Picker<Opt extends string>({ label, options, value, onSelect }: {
  label: string;
  options: { value: Opt | null; label: string; sub: string; color: string }[];
  value: Opt | null;
  onSelect: (v: Opt) => void;
}) {
  const colors = useColors();
  const { t } = useLanguage();
  return (
    <View style={p.group}>
      <Text style={[p.label, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{label}</Text>
      <View style={p.row}>
        {options.map((o) => {
          const sel = value === o.value;
          return (
            <TouchableOpacity
              key={String(o.value)}
              style={[p.btn, { borderColor: sel ? o.color : colors.border, backgroundColor: sel ? o.color + '18' : colors.card }]}
              onPress={() => onSelect(o.value as Opt)}
              activeOpacity={0.75}
            >
              <Text style={[p.btnLabel, { color: sel ? o.color : colors.text, fontFamily: 'Inter-Bold' }]}>{o.label}</Text>
              <Text style={[p.btnSub, { color: sel ? o.color + 'CC' : colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{o.sub}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const p = StyleSheet.create({
  group: { marginBottom: 18 },
  label: { fontSize: 13, marginBottom: 10 },
  row: { flexDirection: 'row', flexWrap: 'wrap' },
  btn: { borderWidth: 1.5, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 8, alignItems: 'center', marginRight: 8, marginBottom: 8, minWidth: 76 },
  btnLabel: { fontSize: 16 },
  btnSub: { fontSize: 9, marginTop: 2, textAlign: 'center' },
});

export default function StageCalculatorScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tTnm, setTTnm] = useState<T>(null);
  const [n, setN] = useState<N>(null);
  const [m, setM] = useState<M>(null);
  const bp = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const OPTIONS = useMemo(() => buildOptions(t), [t]);
  const result = computeStage(tTnm, n, m, t);
  const progress = [tTnm, n, m].filter(Boolean).length;

  const stageNum = result ? (result.stage.startsWith('IV') ? 4 : result.stage.startsWith('III') ? 3 : result.stage.startsWith('II') ? 2 : 1) : 0;

  const reset = () => { setTTnm(null); setN(null); setM(null); };

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{
        title: t('nav.stageCalc'),
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: '#1A7B6E',
        headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 14 },
        headerShadowVisible: false,
      }} />

      <ScrollView contentContainerStyle={[s.scroll, { paddingBottom: bp }]} showsVerticalScrollIndicator={false}>

        {/* Hero */}
        <View style={[s.hero, { backgroundColor: '#1A7B6E12', borderColor: '#1A7B6E30' }]}>
          <View style={[s.heroIcon, { backgroundColor: '#1A7B6E' }]}>
            <Ionicons name="layers-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: '#1A7B6E', fontFamily: 'Inter-Bold' }]}>{t('stageCalculator.heroTitle')}</Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('toolScreens.stageSub')}
            </Text>
          </View>
        </View>

        {/* Progress */}
        <View style={[s.progressBar, { backgroundColor: colors.muted }]}>
          <View style={[s.progressFill, { width: `${(progress / 3) * 100}%` as any, backgroundColor: '#1A7B6E' }]} />
        </View>
        <Text style={[s.progressTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {progress}/3 {t('toolScreens.stageProgress')}
        </Text>

        {/* Pickers */}
        <View style={[s.pickerCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Picker label={t('toolScreens.stageT')} options={OPTIONS.T} value={tTnm} onSelect={setTTnm} />
          <Picker label={t('toolScreens.stageN')} options={OPTIONS.N} value={n} onSelect={setN} />
          <Picker label={t('toolScreens.stageM')} options={OPTIONS.M} value={m} onSelect={setM} />
        </View>

        {/* Result */}
        {result ? (
          <View style={[s.resultCard, { backgroundColor: result.color + '10', borderColor: result.color + '40' }]}>
            {/* Stage badge */}
            <View style={s.stageBadgeRow}>
              <View style={[s.stageBadge, { backgroundColor: result.color }]}>
                <Text style={[s.stageBadgeTxt, { fontFamily: 'Inter-Bold' }]}>{t('stageCalculator.stageBadge')}</Text>
                <Text style={[s.stageNum, { fontFamily: 'Inter-Bold' }]}>{result.stage}</Text>
              </View>
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={[s.stageLabel, { color: result.color, fontFamily: 'Inter-Bold' }]}>{result.label}</Text>
                <Text style={[s.stageDesc, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{result.description}</Text>
                <Text style={[s.stageCategory, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{t('stageCalculator.nccnPrefix')}{result.nccnCategory}</Text>
              </View>
            </View>

            {/* Progress bars */}
            <View style={[s.stageMeter, { backgroundColor: colors.muted + '60', borderRadius: 8, padding: 12, marginTop: 12 }]}>
              <Text style={[s.meterLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{t('toolScreens.stageSeverity')}</Text>
              <View style={[s.meterTrack, { backgroundColor: colors.border }]}>
                {[1, 2, 3, 4].map((i) => (
                  <View key={i} style={[s.meterSegment, {
                    backgroundColor: i <= stageNum ? (i === 1 ? '#16A34A' : i === 2 ? '#F59E0B' : i === 3 ? '#F97316' : '#EF4444') : colors.muted,
                    borderRadius: i === 1 ? 4 : i === 4 ? 4 : 0,
                  }]} />
                ))}
              </View>
              <View style={s.meterLabels}>
                {['I', 'II', 'III', 'IV'].map((l, i) => (
                  <Text key={l} style={[s.meterLbl, { color: i + 1 <= stageNum ? '#FFF' : colors.mutedForeground, fontFamily: i + 1 <= stageNum ? 'Inter-Bold' : 'Inter-Regular' }]}>{l}</Text>
                ))}
              </View>
            </View>

            {/* Survie */}
            <View style={[s.survivalRow, { backgroundColor: result.color + '15', borderRadius: 10, padding: 11, marginTop: 10 }]}>
              <Ionicons name="trending-up-outline" size={13} color={result.color} style={{ marginRight: 8 }} />
              <Text style={[s.survivalTxt, { color: colors.text, fontFamily: 'Inter-Medium' }]}>
                {t('stageCalculator.os5')}<Text style={{ color: result.color, fontFamily: 'Inter-Bold' }}>{result.prognosis5yr}</Text>
              </Text>
            </View>

            {/* Key points */}
            <View style={{ marginTop: 12 }}>
              <Text style={[s.kpTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.stageKeyPoints')}</Text>
              {result.keyPoints.map((kp, i) => (
                <View key={i} style={s.kpRow}>
                  <Ionicons name="chevron-forward" size={12} color={result.color} style={{ marginRight: 7, marginTop: 3 }} />
                  <Text style={[s.kpTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{kp}</Text>
                </View>
              ))}
            </View>
          </View>
        ) : (
          <View style={[s.emptyCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="layers-outline" size={32} color={colors.mutedForeground} style={{ marginBottom: 10 }} />
            <Text style={[s.emptyTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
              {t('stageCalculator.empty')}
            </Text>
          </View>
        )}

        {/* Reference table */}
        <View style={[s.refCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[s.refCardHead, { borderBottomColor: colors.border }]}>
            <Ionicons name="grid-outline" size={13} color="#1A7B6E" style={{ marginRight: 7 }} />
            <Text style={[s.refCardTitle, { color: '#1A7B6E', fontFamily: 'Inter-SemiBold' }]}>{t('stageCalculator.refTitle')}</Text>
          </View>
          <View style={{ padding: 12 }}>
            {[
              { tnm: 'T1 · N0 · M0', stage: 'IA', color: '#16A34A' },
              { tnm: t('stageCalculator.ref.iia'), stage: 'IIA', color: '#F59E0B' },
              { tnm: t('stageCalculator.ref.iib'), stage: 'IIB', color: '#F59E0B' },
              { tnm: t('stageCalculator.ref.iiia'), stage: 'IIIA', color: '#F97316' },
              { tnm: 'T4 · N0–N2 · M0', stage: 'IIIB', color: '#F97316' },
              { tnm: t('stageCalculator.ref.iiic'), stage: 'IIIC', color: '#F97316' },
              { tnm: t('stageCalculator.ref.iv'), stage: 'IV', color: '#EF4444' },
            ].map((r, i) => (
              <View key={i} style={[s.refRow, { borderBottomColor: colors.border, borderBottomWidth: i < 6 ? 1 : 0 }]}>
                <Text style={[s.refTnm, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{r.tnm}</Text>
                <View style={[s.refStagePill, { backgroundColor: r.color + '20' }]}>
                  <Text style={[s.refStageTxt, { color: r.color, fontFamily: 'Inter-Bold' }]}>{t('stageCalculator.stageWord')} {r.stage}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {result && (
          <TouchableOpacity style={[s.resetBtn, { borderColor: '#1A7B6E30', backgroundColor: '#1A7B6E10' }]} onPress={reset} activeOpacity={0.8}>
            <Ionicons name="refresh-outline" size={14} color="#1A7B6E" style={{ marginRight: 8 }} />
            <Text style={[s.resetTxt, { color: '#1A7B6E', fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.stageNewCalc')}</Text>
          </TouchableOpacity>
        )}

        <View style={[s.disclaimer, { backgroundColor: colors.muted }]}>
          <Text style={[s.disclaimerTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('stageCalculator.disclaimer')}
          </Text>
        </View>

        <TouchableOpacity style={[s.backBtn, { borderColor: '#1A7B6E30', backgroundColor: '#1A7B6E12' }]} onPress={() => router.back()} activeOpacity={0.8}>
          <Ionicons name="arrow-back-outline" size={15} color="#1A7B6E" style={{ marginRight: 8 }} />
          <Text style={[s.backTxt, { color: '#1A7B6E', fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.back')}</Text>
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
  progressBar: { height: 6, borderRadius: 3, overflow: 'hidden', marginBottom: 6 },
  progressFill: { height: 6 },
  progressTxt: { fontSize: 11, marginBottom: 14 },
  pickerCard: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 14 },
  resultCard: { borderRadius: 16, borderWidth: 1.5, padding: 16, marginBottom: 14 },
  stageBadgeRow: { flexDirection: 'row', alignItems: 'flex-start' },
  stageBadge: { borderRadius: 14, paddingVertical: 10, paddingHorizontal: 14, alignItems: 'center', minWidth: 72 },
  stageBadgeTxt: { color: '#FFF', fontSize: 10, letterSpacing: 1 },
  stageNum: { color: '#FFF', fontSize: 28, marginTop: 2 },
  stageLabel: { fontSize: 14, marginBottom: 3 },
  stageDesc: { fontSize: 11, lineHeight: 16, marginBottom: 3 },
  stageCategory: { fontSize: 10 },
  stageMeter: {},
  meterLabel: { fontSize: 10, marginBottom: 6 },
  meterTrack: { flexDirection: 'row', height: 20, borderRadius: 6, overflow: 'hidden', marginBottom: 4 },
  meterSegment: { flex: 1, marginHorizontal: 1 },
  meterLabels: { flexDirection: 'row' },
  meterLbl: { flex: 1, textAlign: 'center', fontSize: 11 },
  survivalRow: { flexDirection: 'row', alignItems: 'center' },
  survivalTxt: { flex: 1, fontSize: 12 },
  kpTitle: { fontSize: 12, marginBottom: 8 },
  kpRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6 },
  kpTxt: { flex: 1, fontSize: 11, lineHeight: 17 },
  emptyCard: { borderRadius: 14, borderWidth: 1, padding: 30, alignItems: 'center', marginBottom: 14 },
  emptyTxt: { fontSize: 13, textAlign: 'center', lineHeight: 20 },
  refCard: { borderRadius: 14, borderWidth: 1, overflow: 'hidden', marginBottom: 14 },
  refCardHead: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1 },
  refCardTitle: { fontSize: 11 },
  refRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 9 },
  refTnm: { flex: 1, fontSize: 11 },
  refStagePill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  refStageTxt: { fontSize: 11 },
  resetBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5, marginBottom: 12 },
  resetTxt: { fontSize: 14 },
  disclaimer: { padding: 10, borderRadius: 10, marginBottom: 12 },
  disclaimerTxt: { fontSize: 10, lineHeight: 15 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backTxt: { fontSize: 15 },
});
