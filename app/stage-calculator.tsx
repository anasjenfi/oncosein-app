import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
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

function computeStage(t: T, n: N, m: M): StageResult | null {
  if (!t || !n || !m) return null;
  if (m === 'M1') return {
    stage: 'IV',
    color: '#EF4444',
    label: 'Stade IV — Métastatique',
    description: 'Maladie métastatique à distance (poumon, foie, os, cerveau…)',
    prognosis5yr: '~ 28 %',
    keyPoints: [
      'Traitement systémique à visée palliative/curative',
      'Décision en RCP multi-disciplinaire obligatoire',
      'Biopsie métastase recommandée si accessible (discordance biologique possible)',
      'Test BRCA si non fait — PARP inhibiteur si muté',
      'Dépistage métastases cérébrales (IRM cérébrale si HER2+ ou TNBC)',
    ],
    nccnCategory: 'Maladie à distance (M1)',
  };
  if (t === 'T4' && n === 'N3') return {
    stage: 'IIIC',
    color: '#F97316',
    label: 'Stade IIIC — Localement avancé',
    description: 'T4 (paroi/peau/inflammatoire) + N3 (≥10 gg / sus-claviculaire)',
    prognosis5yr: '~ 40 %',
    keyPoints: [
      'Chimiothérapie néoadjuvante systématiquement recommandée',
      'Cancer inflammatoire (T4d) : mastectomie obligatoire si chirurgie',
      'PMRT (RT post-mastectomie) obligatoire — Grade A',
      'Réponse complète à la NAC : meilleur pronostic',
    ],
    nccnCategory: 'Localement avancé — T4 N3 M0',
  };
  if (t === 'T4') return {
    stage: 'IIIB',
    color: '#F97316',
    label: 'Stade IIIB — Localement avancé',
    description: `T4 (paroi thoracique / peau / inflammatoire) · ${n}`,
    prognosis5yr: '~ 46 %',
    keyPoints: [
      'Chimiothérapie néoadjuvante indiquée — préférable avant chirurgie',
      'T4d (inflammatoire) : mastectomie après NAC — jamais chirurgie conservatrice',
      'PMRT obligatoire quelle que soit la réponse tumorale',
      'Bilan extension complet : TDM TAP + scintigraphie osseuse ou TEP-scan',
    ],
    nccnCategory: 'Localement avancé — T4 N0-2 M0',
  };
  if (n === 'N3') return {
    stage: 'IIIC',
    color: '#F97316',
    label: 'Stade IIIC — Localement avancé',
    description: `${t} · N3 (≥ 10 ganglions axillaires ou sus-claviculaires)`,
    prognosis5yr: '~ 40 %',
    keyPoints: [
      'NAC fortement recommandée — évalue chimiosensibilité',
      'PMRT obligatoire si mastectomie — Grade A ESMO',
      'Bilan extension obligatoire avant traitement',
      'RCP pré-thérapeutique indispensable',
    ],
    nccnCategory: 'Localement avancé — Tx N3 M0',
  };
  if (n === 'N2') return {
    stage: 'IIIA',
    color: '#F97316',
    label: 'Stade IIIA — Localement avancé',
    description: `${t} · N2 (4–9 ganglions axillaires)`,
    prognosis5yr: '~ 57 %',
    keyPoints: [
      'NAC à discuter selon biologie (TNBC, HER2+ : indiquée)',
      'PMRT recommandée (N2 = ≥ 4 gg) — Grade A',
      'Si chirurgie première : curage axillaire niveaux I–II obligatoire',
      'Bilan extension : TDM TAP + scintigraphie si symptômes',
    ],
    nccnCategory: 'Localement avancé — T1-3 N2 M0',
  };
  if (t === 'T3' && n === 'N1') return {
    stage: 'IIIA',
    color: '#F97316',
    label: 'Stade IIIA — Localement avancé',
    description: 'T3 (> 5 cm) · N1 (1–3 ganglions)',
    prognosis5yr: '~ 57 %',
    keyPoints: [
      'NAC recommandée si TNBC ou HER2+ — évalue chimiosensibilité',
      'PMRT recommandée (T3 + N1) selon RCP',
      'Conservation possible si réponse NAC excellente',
      'Bilan extension si doute clinique',
    ],
    nccnCategory: 'Localement avancé — T3 N1 M0',
  };
  if ((t === 'T2' && n === 'N1') || (t === 'T3' && n === 'N0')) return {
    stage: 'IIB',
    color: '#F59E0B',
    label: 'Stade IIB — Localement non avancé',
    description: t === 'T3' ? 'T3 (> 5 cm) · N0' : 'T2 (2–5 cm) · N1 (1–3 ganglions)',
    prognosis5yr: '~ 72 %',
    keyPoints: [
      'NAC à discuter (TNBC, HER2+ — bénéfice démontré)',
      'Conservation possible selon réponse et localisation',
      'Si N1 : ganglion sentinelle puis curage si positif',
      'PMRT selon N définitif et biologie (N+ sur pièce)',
    ],
    nccnCategory: 'Non avancé — T2N1 ou T3N0 M0',
  };
  if ((t === 'T1' && n === 'N1') || (t === 'T2' && n === 'N0')) return {
    stage: 'IIA',
    color: '#F59E0B',
    label: 'Stade IIA — Précoce',
    description: t === 'T1' ? 'T1 (≤ 2 cm) · N1 (1–3 ganglions)' : 'T2 (2–5 cm) · N0',
    prognosis5yr: '~ 81 %',
    keyPoints: [
      'Chirurgie conservative possible dans la plupart des cas',
      'NAC si TNBC ou HER2+ — permet chirurgie conservatrice T2 volumineuse',
      'Ganglion sentinelle recommandé si N0 clinique',
      'RT après conservation obligatoire',
      'Chimiothérapie adjuvante selon biologie et Ki67',
    ],
    nccnCategory: 'Précoce — T1N1 ou T2N0 M0',
  };
  return {
    stage: 'IA',
    color: '#16A34A',
    label: 'Stade IA — Très précoce',
    description: 'T1 (≤ 2 cm) · N0 · M0',
    prognosis5yr: '~ 99 %',
    keyPoints: [
      'Conservation mammaire préférentielle (tumorectomie + RT)',
      'Ganglion sentinelle en première intention',
      'Chimiothérapie selon biologie : souvent évitée si Luminal A',
      'Oncotype DX / Mammaprint si RH+ HER2- N0 pour décision chimio',
      'Pronostic excellent — survie à 10 ans > 90 %',
    ],
    nccnCategory: 'Très précoce — T1 N0 M0',
  };
}

const T_OPTIONS: { value: T; label: string; sub: string; color: string }[] = [
  { value: 'T1', label: 'T1', sub: '≤ 2 cm', color: '#16A34A' },
  { value: 'T2', label: 'T2', sub: '2 – 5 cm', color: '#F59E0B' },
  { value: 'T3', label: 'T3', sub: '> 5 cm', color: '#F97316' },
  { value: 'T4', label: 'T4', sub: 'Paroi / peau / inflamm.', color: '#EF4444' },
];
const N_OPTIONS: { value: N; label: string; sub: string; color: string }[] = [
  { value: 'N0', label: 'N0', sub: 'Aucun ganglion', color: '#16A34A' },
  { value: 'N1', label: 'N1', sub: '1–3 ganglions', color: '#F59E0B' },
  { value: 'N2', label: 'N2', sub: '4–9 ganglions', color: '#F97316' },
  { value: 'N3', label: 'N3', sub: '≥10 / sus-clav.', color: '#EF4444' },
];
const M_OPTIONS: { value: M; label: string; sub: string; color: string }[] = [
  { value: 'M0', label: 'M0', sub: 'Sans métastase', color: '#16A34A' },
  { value: 'M1', label: 'M1', sub: 'Métastase à distance', color: '#EF4444' },
];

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

  const result = computeStage(tTnm, n, m);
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
            <Text style={[s.heroTitle, { color: '#1A7B6E', fontFamily: 'Inter-Bold' }]}>Classificateur de Stade TNM</Text>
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
          <Picker label={t('toolScreens.stageT')} options={T_OPTIONS} value={tTnm} onSelect={setTTnm} />
          <Picker label={t('toolScreens.stageN')} options={N_OPTIONS} value={n} onSelect={setN} />
          <Picker label={t('toolScreens.stageM')} options={M_OPTIONS} value={m} onSelect={setM} />
        </View>

        {/* Result */}
        {result ? (
          <View style={[s.resultCard, { backgroundColor: result.color + '10', borderColor: result.color + '40' }]}>
            {/* Stage badge */}
            <View style={s.stageBadgeRow}>
              <View style={[s.stageBadge, { backgroundColor: result.color }]}>
                <Text style={[s.stageBadgeTxt, { fontFamily: 'Inter-Bold' }]}>STADE</Text>
                <Text style={[s.stageNum, { fontFamily: 'Inter-Bold' }]}>{result.stage}</Text>
              </View>
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={[s.stageLabel, { color: result.color, fontFamily: 'Inter-Bold' }]}>{result.label}</Text>
                <Text style={[s.stageDesc, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{result.description}</Text>
                <Text style={[s.stageCategory, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>NCCN : {result.nccnCategory}</Text>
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
                Survie globale à 5 ans (SEER) : <Text style={{ color: result.color, fontFamily: 'Inter-Bold' }}>{result.prognosis5yr}</Text>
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
              Sélectionnez T, N et M pour calculer le stade automatiquement
            </Text>
          </View>
        )}

        {/* Reference table */}
        <View style={[s.refCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[s.refCardHead, { borderBottomColor: colors.border }]}>
            <Ionicons name="grid-outline" size={13} color="#1A7B6E" style={{ marginRight: 7 }} />
            <Text style={[s.refCardTitle, { color: '#1A7B6E', fontFamily: 'Inter-SemiBold' }]}>Tableau AJCC 8e Éd. — Correspondances TNM → Stade</Text>
          </View>
          <View style={{ padding: 12 }}>
            {[
              { tnm: 'T1 · N0 · M0', stage: 'IA', color: '#16A34A' },
              { tnm: 'T1 · N1 · M0 ou T2 · N0 · M0', stage: 'IIA', color: '#F59E0B' },
              { tnm: 'T2 · N1 · M0 ou T3 · N0 · M0', stage: 'IIB', color: '#F59E0B' },
              { tnm: 'T3 · N1 · M0 ou T1–T3 · N2 · M0', stage: 'IIIA', color: '#F97316' },
              { tnm: 'T4 · N0–N2 · M0', stage: 'IIIB', color: '#F97316' },
              { tnm: 'Tout T · N3 · M0', stage: 'IIIC', color: '#F97316' },
              { tnm: 'Tout T · Tout N · M1', stage: 'IV', color: '#EF4444' },
            ].map((r, i) => (
              <View key={i} style={[s.refRow, { borderBottomColor: colors.border, borderBottomWidth: i < 6 ? 1 : 0 }]}>
                <Text style={[s.refTnm, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{r.tnm}</Text>
                <View style={[s.refStagePill, { backgroundColor: r.color + '20' }]}>
                  <Text style={[s.refStageTxt, { color: r.color, fontFamily: 'Inter-Bold' }]}>Stade {r.stage}</Text>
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
            Classification anatomique AJCC 8e édition (2018). Le stade pronostique intègre également RE/RP/HER2/grade/Oncotype DX et peut différer du stade anatomique. Valider en RCP.
          </Text>
        </View>

        <TouchableOpacity style={[s.backBtn, { borderColor: '#1A7B6E30', backgroundColor: '#1A7B6E12' }]} onPress={() => router.back()} activeOpacity={0.8}>
          <Ionicons name="arrow-back-outline" size={15} color="#1A7B6E" style={{ marginRight: 8 }} />
          <Text style={[s.backTxt, { color: '#1A7B6E', fontFamily: 'Inter-SemiBold' }]}>Retour</Text>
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
