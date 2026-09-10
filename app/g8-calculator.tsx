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

const ACCENT = '#0D9488';
const ACCENT_LIGHT = '#0D948812';
const ACCENT_BORDER = '#0D948830';
const RED = '#EF4444';
const AMBER = '#F59E0B';
const GREEN = '#16A34A';

// ─── G8 Items Definition ─────────────────────────────────────────────────────
// Source: eviQ Geriatric G8 Tool — https://www.eviq.org.au
// Sperduto PW, et al.; validated in oncology by Bellera CA, et al. (Eur J Cancer 2012)

type G8Item = {
  id: string;
  label: string;
  sublabel: string;
  options: { label: string; sub?: string; value: number }[];
};

const buildG8Items = (t: (k: string) => string): G8Item[] => [
  {
    id: 'A',
    label: t('g8Calc.itemA.label'),
    sublabel: t('g8Calc.itemA.sub'),
    options: [
      { label: t('g8Calc.itemA.o1'), sub: t('g8Calc.itemA.o1s'), value: 0 },
      { label: t('g8Calc.itemA.o2'), sub: t('g8Calc.itemA.o2s'), value: 1 },
      { label: t('g8Calc.itemA.o3'), sub: t('g8Calc.itemA.o3s'), value: 2 },
    ],
  },
  {
    id: 'B',
    label: t('g8Calc.itemB.label'),
    sublabel: t('g8Calc.itemB.sub'),
    options: [
      { label: t('g8Calc.itemB.o1'), sub: t('g8Calc.itemB.o1s'), value: 0 },
      { label: t('g8Calc.itemB.o2'), sub: t('g8Calc.itemB.o2s'), value: 1 },
      { label: t('g8Calc.itemB.o3'), sub: t('g8Calc.itemB.o3s'), value: 2 },
      { label: t('g8Calc.itemB.o4'), sub: t('g8Calc.itemB.o4s'), value: 3 },
    ],
  },
  {
    id: 'C',
    label: t('g8Calc.itemC.label'),
    sublabel: t('g8Calc.itemC.sub'),
    options: [
      { label: t('g8Calc.itemC.o1'), sub: t('g8Calc.itemC.o1s'), value: 0 },
      { label: t('g8Calc.itemC.o2'), sub: t('g8Calc.itemC.o2s'), value: 1 },
      { label: t('g8Calc.itemC.o3'), sub: t('g8Calc.itemC.o3s'), value: 2 },
    ],
  },
  {
    id: 'D',
    label: t('g8Calc.itemD.label'),
    sublabel: t('g8Calc.itemD.sub'),
    options: [
      { label: t('g8Calc.itemD.o1'), sub: t('g8Calc.itemD.o1s'), value: 0 },
      { label: t('g8Calc.itemD.o2'), sub: t('g8Calc.itemD.o2s'), value: 1 },
      { label: t('g8Calc.itemD.o3'), sub: t('g8Calc.itemD.o3s'), value: 2 },
    ],
  },
  {
    id: 'E',
    label: t('g8Calc.itemE.label'),
    sublabel: t('g8Calc.itemE.sub'),
    options: [
      { label: t('g8Calc.itemE.o1'), sub: t('g8Calc.itemE.o1s'), value: 0 },
      { label: t('g8Calc.itemE.o2'), sub: t('g8Calc.itemE.o2s'), value: 1 },
      { label: t('g8Calc.itemE.o3'), sub: t('g8Calc.itemE.o3s'), value: 2 },
      { label: t('g8Calc.itemE.o4'), sub: t('g8Calc.itemE.o4s'), value: 3 },
    ],
  },
  {
    id: 'F',
    label: t('g8Calc.itemF.label'),
    sublabel: t('g8Calc.itemF.sub'),
    options: [
      { label: t('g8Calc.itemF.o1'), sub: t('g8Calc.itemF.o1s'), value: 0 },
      { label: t('g8Calc.itemF.o2'), sub: t('g8Calc.itemF.o2s'), value: 1 },
    ],
  },
  {
    id: 'G',
    label: t('g8Calc.itemG.label'),
    sublabel: t('g8Calc.itemG.sub'),
    options: [
      { label: t('g8Calc.itemG.o1'), sub: t('g8Calc.itemG.o1s'), value: 0 },
      { label: t('g8Calc.itemG.o2'), sub: t('g8Calc.itemG.o2s'), value: 0.5 },
      { label: t('g8Calc.itemG.o3'), sub: t('g8Calc.itemG.o3s'), value: 1 },
      { label: t('g8Calc.itemG.o4'), sub: t('g8Calc.itemG.o4s'), value: 2 },
    ],
  },
  {
    id: 'H',
    label: t('g8Calc.itemH.label'),
    sublabel: t('g8Calc.itemH.sub'),
    options: [
      { label: t('g8Calc.itemH.o1'), value: 0 },
      { label: t('g8Calc.itemH.o2'), value: 1 },
      { label: t('g8Calc.itemH.o3'), value: 2 },
    ],
  },
];

// ─── G8 Interpretation ───────────────────────────────────────────────────────
function interpretG8(score: number, t: (k: string) => string): {
  label: string; color: string; recommendation: string; siog: string;
} {
  if (score <= 14) {
    return {
      label: t('g8Calc.positiveLabel'),
      color: RED,
      recommendation: t('g8Calc.positiveRecommendation'),
      siog: t('g8Calc.positiveSiog'),
    };
  }
  return {
    label: t('g8Calc.negativeLabel'),
    color: GREEN,
    recommendation: t('g8Calc.negativeRecommendation'),
    siog: t('g8Calc.negativeSiog'),
  };
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function G8Calculator() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const G8_ITEMS = buildG8Items(t);
  const [answers, setAnswers] = useState<Record<string, number | null>>(
    Object.fromEntries(buildG8Items(t).map((item) => [item.id, null]))
  );
  const [showResult, setShowResult] = useState(false);

  const answered = Object.values(answers).filter((v) => v !== null).length;
  const totalItems = G8_ITEMS.length;
  const allAnswered = answered === totalItems;

  const totalScore = Object.values(answers).reduce<number>(
    (sum, v) => sum + (v ?? 0), 0
  );

  const result = allAnswered ? interpretG8(totalScore, t) : null;

  const handleAnswer = (itemId: string, value: number) => {
    Haptics.selectionAsync();
    setAnswers((prev) => ({ ...prev, [itemId]: value }));
    setShowResult(false);
  };

  const handleCalculate = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setShowResult(true);
  };

  const handleReset = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setAnswers(Object.fromEntries(G8_ITEMS.map((item) => [item.id, null])));
    setShowResult(false);
  };

  const scoreColor =
    !allAnswered ? colors.mutedForeground :
    totalScore <= 14 ? RED :
    totalScore <= 16 ? AMBER : GREEN;

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.g8'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: ACCENT,
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 14 },
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        contentContainerStyle={[s.scroll, { paddingBottom: bottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={[s.hero, { backgroundColor: ACCENT_LIGHT, borderColor: ACCENT_BORDER }]}>
          <View style={[s.heroIcon, { backgroundColor: ACCENT }]}>
            <Ionicons name="checkbox-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              {t('toolScreens.g8HeroTitle')}
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('g8Calc.heroSub')}
            </Text>
          </View>
        </View>

        {/* Progress bar */}
        <View style={[s.progressWrap, { backgroundColor: colors.muted }]}>
          <View style={[s.progressBar, { backgroundColor: ACCENT, width: `${(answered / totalItems) * 100}%` as any }]} />
        </View>
        <Text style={[s.progressLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {answered}/{totalItems} {t('toolScreens.g8QuestionsAnswered')}
        </Text>

        {/* Score display */}
        <View style={[s.scoreBox, { backgroundColor: colors.card, borderColor: allAnswered ? scoreColor + '50' : colors.border }]}>
          <View style={{ flex: 1 }}>
            <Text style={[s.scoreLbl, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
              {t('toolScreens.g8CurrentScore')}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
              <Text style={[s.scoreVal, { color: scoreColor, fontFamily: 'Inter-Bold' }]}>
                {allAnswered ? totalScore.toFixed(1).replace('.0', '') : '—'}
              </Text>
              <Text style={[s.scoreMax, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {' '}/17
              </Text>
            </View>
          </View>
          <View style={[s.thresholdBox, { backgroundColor: RED + '12', borderColor: RED + '30' }]}>
            <Text style={[s.thresholdLbl, { color: RED, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.g8Threshold')}</Text>
            <Text style={[s.thresholdVal, { color: RED, fontFamily: 'Inter-Bold' }]}>≤ 14</Text>
          </View>
        </View>

        {/* Questions */}
        {G8_ITEMS.map((item, idx) => {
          const selected = answers[item.id];
          const isAnswered = selected !== null;
          return (
            <View key={item.id} style={[s.itemCard, {
              backgroundColor: colors.card,
              borderColor: isAnswered ? ACCENT_BORDER : colors.border,
            }]}>
              {/* Item header */}
              <View style={s.itemHeader}>
                <View style={[s.itemBadge, { backgroundColor: isAnswered ? ACCENT : colors.muted }]}>
                  <Text style={[s.itemBadgeTxt, { color: isAnswered ? '#FFF' : colors.mutedForeground, fontFamily: 'Inter-Bold' }]}>
                    {item.id}
                  </Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[s.itemLabel, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
                    {item.label}
                  </Text>
                  <Text style={[s.itemSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                    {item.sublabel}
                  </Text>
                </View>
                {isAnswered && (
                  <View style={[s.itemCheck, { backgroundColor: ACCENT }]}>
                    <Ionicons name="checkmark" size={11} color="#FFF" />
                  </View>
                )}
              </View>

              {/* Options */}
              <View style={s.optionsWrap}>
                {item.options.map((opt, oi) => {
                  const isSelected = selected === opt.value;
                  return (
                    <TouchableOpacity
                      key={oi}
                      style={[s.optBtn, {
                        borderColor: isSelected ? ACCENT : colors.border,
                        backgroundColor: isSelected ? ACCENT_LIGHT : colors.background,
                      }]}
                      onPress={() => handleAnswer(item.id, opt.value)}
                      activeOpacity={0.75}
                    >
                      <View style={{ flex: 1 }}>
                        <Text style={[s.optLabel, {
                          color: isSelected ? ACCENT : colors.text,
                          fontFamily: isSelected ? 'Inter-SemiBold' : 'Inter-Medium',
                        }]}>
                          {opt.label}
                        </Text>
                        {opt.sub ? (
                          <Text style={[s.optSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                            {opt.sub}
                          </Text>
                        ) : null}
                      </View>
                      <View style={[s.optScore, {
                        backgroundColor: isSelected ? ACCENT : colors.muted,
                      }]}>
                        <Text style={[s.optScoreVal, {
                          color: isSelected ? '#FFF' : colors.mutedForeground,
                          fontFamily: 'Inter-Bold',
                        }]}>
                          {opt.value}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Points awarded */}
              {isAnswered && (
                <View style={[s.pointsRow, { backgroundColor: ACCENT_LIGHT, borderColor: ACCENT_BORDER }]}>
                  <Ionicons name="checkmark-circle-outline" size={11} color={ACCENT} style={{ marginRight: 5 }} />
                  <Text style={[s.pointsTxt, { color: ACCENT, fontFamily: 'Inter-Medium' }]}>
                    Item {item.id} : {selected} {selected !== 1 ? t('toolScreens.gPoints') : t('toolScreens.gPoint')}
                  </Text>
                </View>
              )}
            </View>
          );
        })}

        {/* Calculate button */}
        <TouchableOpacity
          style={[s.calcBtn, {
            backgroundColor: allAnswered ? ACCENT : colors.muted,
            opacity: allAnswered ? 1 : 0.6,
          }]}
          onPress={handleCalculate}
          disabled={!allAnswered}
          activeOpacity={0.85}
        >
          <Ionicons name="stats-chart-outline" size={18} color={allAnswered ? '#FFF' : colors.mutedForeground} style={{ marginRight: 10 }} />
          <Text style={[s.calcBtnTxt, {
            color: allAnswered ? '#FFF' : colors.mutedForeground,
            fontFamily: 'Inter-Bold',
          }]}>
            {allAnswered ? t('toolScreens.g8CalculateBtn') : `${t('toolScreens.g8AnswerRemaining')} ${totalItems - answered} ${t('toolScreens.g8QuestionsLeft')}`}
          </Text>
        </TouchableOpacity>

        {/* Result */}
        {showResult && result && (
          <View style={[s.resultCard, { borderColor: result.color + '50', backgroundColor: result.color + '08' }]}>
            {/* Score badge */}
            <View style={s.resultTop}>
              <View style={[s.resultScoreBadge, { backgroundColor: result.color }]}>
                <Text style={[s.resultScoreNum, { fontFamily: 'Inter-Bold' }]}>
                  {totalScore % 1 === 0 ? totalScore : totalScore.toFixed(1)}
                </Text>
                <Text style={[s.resultScoreDenom, { fontFamily: 'Inter-Regular' }]}>/17</Text>
              </View>
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={[s.resultLabel, { color: result.color, fontFamily: 'Inter-Bold' }]}>
                  {result.label}
                </Text>
                <Text style={[s.resultSeuil, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {t('toolScreens.g8ScreeningThreshold')}
                </Text>
              </View>
            </View>

            <View style={[s.resultDivider, { backgroundColor: result.color + '30' }]} />

            {/* Recommendation */}
            <View style={s.resultSection}>
              <Text style={[s.resultSectionTitle, { color: result.color, fontFamily: 'Inter-SemiBold' }]}>
                {t('toolScreens.g8Conduct')}
              </Text>
              <Text style={[s.resultText, { color: colors.text, fontFamily: 'Inter-Medium' }]}>
                {result.recommendation}
              </Text>
            </View>

            <View style={[s.resultDivider, { backgroundColor: result.color + '30' }]} />

            {/* SIOG classification */}
            <View style={s.resultSection}>
              <Text style={[s.resultSectionTitle, { color: result.color, fontFamily: 'Inter-SemiBold' }]}>
                {t('toolScreens.g8SiogClass')}
              </Text>
              <Text style={[s.resultText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                {result.siog}
              </Text>
            </View>

            {totalScore <= 14 && (
              <>
                <View style={[s.resultDivider, { backgroundColor: result.color + '30' }]} />
                <View style={s.resultSection}>
                  <Text style={[s.resultSectionTitle, { color: result.color, fontFamily: 'Inter-SemiBold' }]}>
                    {t('toolScreens.g8EgsDomains')}
                  </Text>
                  {[
                    t('g8Calc.egs1'),
                    t('g8Calc.egs2'),
                    t('g8Calc.egs3'),
                    t('g8Calc.egs4'),
                    t('g8Calc.egs5'),
                    t('g8Calc.egs6'),
                    t('g8Calc.egs7'),
                    t('g8Calc.egs8'),
                  ].map((d, i) => (
                    <View key={i} style={s.egsRow}>
                      <View style={[s.egsDot, { backgroundColor: RED }]} />
                      <Text style={[s.egsText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{d}</Text>
                    </View>
                  ))}
                </View>
              </>
            )}

            {/* Ref */}
            <View style={[s.resultRef, { backgroundColor: colors.muted }]}>
              <Text style={[s.resultRefTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                Bellera CA, et al. — Eur J Cancer 2012;48:3132 · eviQ Geriatric G8 Tool · SIOG/ESMO Grade A
              </Text>
            </View>
          </View>
        )}

        {/* Reset */}
        {(answered > 0 || showResult) && (
          <TouchableOpacity
            style={[s.resetBtn, { borderColor: colors.border }]}
            onPress={handleReset}
            activeOpacity={0.75}
          >
            <Ionicons name="refresh-outline" size={14} color={colors.mutedForeground} style={{ marginRight: 8 }} />
            <Text style={[s.resetTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
              {t('toolScreens.reset')} 
            </Text>
          </TouchableOpacity>
        )}

        <View style={[s.disclaimer, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.disclaimerTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('toolScreens.g8Disclaimer')}
          </Text>
        </View>

        <TouchableOpacity
          style={[s.backBtn, { borderColor: ACCENT, backgroundColor: ACCENT_LIGHT }]}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back-outline" size={15} color={ACCENT} style={{ marginRight: 8 }} />
          <Text style={[s.backBtnTxt, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.back')}</Text>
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
  progressWrap: { borderRadius: 6, height: 6, marginBottom: 6, overflow: 'hidden' },
  progressBar: { height: 6, borderRadius: 6 },
  progressLabel: { fontSize: 11, marginBottom: 14, textAlign: 'right' },
  scoreBox: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, borderWidth: 1.5, padding: 14, marginBottom: 16 },
  scoreLbl: { fontSize: 10, letterSpacing: 0.8, marginBottom: 4 },
  scoreVal: { fontSize: 36 },
  scoreMax: { fontSize: 18 },
  thresholdBox: { alignItems: 'center', borderRadius: 10, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 8 },
  thresholdLbl: { fontSize: 9, letterSpacing: 0.5 },
  thresholdVal: { fontSize: 18, marginTop: 2 },
  itemCard: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 12 },
  itemHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 },
  itemBadge: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 10, flexShrink: 0 },
  itemBadgeTxt: { fontSize: 13 },
  itemLabel: { fontSize: 13 },
  itemSub: { fontSize: 11, lineHeight: 16, marginTop: 2 },
  itemCheck: { width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  optionsWrap: {},
  optBtn: { flexDirection: 'row', alignItems: 'center', borderRadius: 10, borderWidth: 1.5, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 6 },
  optLabel: { fontSize: 12 },
  optSub: { fontSize: 10, marginTop: 1 },
  optScore: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginLeft: 10, flexShrink: 0 },
  optScoreVal: { fontSize: 13 },
  pointsRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 8, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 5, marginTop: 4 },
  pointsTxt: { fontSize: 11 },
  calcBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 15, borderRadius: 14, marginBottom: 14 },
  calcBtnTxt: { fontSize: 15 },
  resultCard: { borderRadius: 16, borderWidth: 2, marginBottom: 14, overflow: 'hidden' },
  resultTop: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  resultScoreBadge: { width: 64, height: 64, borderRadius: 16, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
  resultScoreNum: { color: '#FFF', fontSize: 26 },
  resultScoreDenom: { color: 'rgba(255,255,255,0.75)', fontSize: 14, alignSelf: 'flex-end', marginBottom: 4 },
  resultLabel: { fontSize: 16 },
  resultSeuil: { fontSize: 11, marginTop: 3 },
  resultDivider: { height: 1 },
  resultSection: { padding: 14 },
  resultSectionTitle: { fontSize: 12, letterSpacing: 0.5, marginBottom: 8 },
  resultText: { fontSize: 12, lineHeight: 18 },
  egsRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  egsDot: { width: 5, height: 5, borderRadius: 2.5, marginRight: 8, flexShrink: 0 },
  egsText: { fontSize: 12, flex: 1 },
  resultRef: { padding: 10, margin: 10, borderRadius: 8 },
  resultRefTxt: { fontSize: 10, lineHeight: 14 },
  disclaimer: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 12 },
  disclaimerTxt: { flex: 1, fontSize: 11, lineHeight: 16 },
  resetBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 11, borderRadius: 12, borderWidth: 1, marginBottom: 14 },
  resetTxt: { fontSize: 13 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnTxt: { fontSize: 15 },
});
