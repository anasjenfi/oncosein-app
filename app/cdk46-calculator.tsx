import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';
import { parseDecimal } from '@/utils/clinicalCalc';

// ─── Types ────────────────────────────────────────────────────────────────────
type NStage = 'N0' | 'N1' | 'N2plus';
type Grade = 1 | 2 | 3;
type TStage = 'T1' | 'T2' | 'T3' | 'T4';

interface Eligibility {
  eligible: boolean;
  reason: string;
  criteriaDetail: string[];
  dose: string;
  duration: string;
  trial: string;
  warning?: string;
}

// ─── monarchE / NATALEE logic (SENORIF 2026) ─────────────────────────────────
type TFn = (k: string) => string;

const nDesc = (nStage: NStage, t: TFn) =>
  nStage === 'N0' ? t('cdk46Calc.crit.n0') : nStage === 'N1' ? t('cdk46Calc.crit.n1') : t('cdk46Calc.crit.n2');

function computeAbemaciclib(
  nStage: NStage,
  grade: Grade | null,
  tStage: TStage | null,
  t: TFn,
): Eligibility {
  const isN2plus = nStage === 'N2plus';
  const isN1 = nStage === 'N1';
  const isGrade3 = grade === 3;
  const isT3plus = tStage === 'T3' || tStage === 'T4';

  const byN2 = isN2plus;
  const byN1High = isN1 && (isGrade3 || isT3plus);
  const eligible = byN2 || byN1High;

  let reason = '';
  const met: string[] = [];
  const unmet: string[] = [];

  if (byN2) {
    reason = t('cdk46Calc.abema.reasonN2');
    met.push(t('cdk46Calc.crit.pN2'));
  } else if (byN1High) {
    const factors = [isGrade3 ? t('cdk46Calc.crit.gradeIII') : '', isT3plus ? t('cdk46Calc.crit.pT3plus') : ''].filter(Boolean);
    reason = `pN1 + [${factors.join(t('cdk46Calc.crit.orSep'))}] — ${t('cdk46Calc.abema.critMet')}`;
    met.push(t('cdk46Calc.crit.pN1'));
    if (isGrade3) met.push(t('cdk46Calc.crit.sbrIII'));
    if (isT3plus) met.push(t('cdk46Calc.crit.pT3orpT4'));
  } else if (isN1) {
    reason = t('cdk46Calc.abema.reasonN1Low');
    met.push(t('cdk46Calc.crit.pN1'));
    if (!isGrade3) unmet.push(t('cdk46Calc.crit.gradeIIIabsent'));
    if (!isT3plus) unmet.push(t('cdk46Calc.crit.pT3plusAbsent'));
  } else {
    reason = t('cdk46Calc.abema.reasonN0');
    unmet.push(t('cdk46Calc.abema.n0NotIndicated'));
  }

  return {
    eligible,
    reason,
    criteriaDetail: [
      `• N+ : ${nDesc(nStage, t)} ${isN2plus ? '✓ ' + t('cdk46Calc.crit.met') : ''}`,
      `• ${t('cdk46Calc.crit.sbrGrade')} : ${grade ?? t('cdk46Calc.crit.notSet')} ${isGrade3 ? '✓' : grade ? '✗' : ''}`,
      `• pT : ${tStage ?? t('cdk46Calc.crit.notSet')} ${isT3plus ? '✓' : tStage ? '✗' : ''}`,
      ...(met.length ? [`${t('cdk46Calc.crit.factorsPresent')} : ${met.join(', ')}`] : []),
      ...(unmet.length ? [`${t('cdk46Calc.crit.factorsMissing')} : ${unmet.join(', ')}`] : []),
    ],
    dose: t('cdk46Calc.abema.dose'),
    duration: t('cdk46Calc.abema.duration'),
    trial: t('cdk46Calc.abema.trial'),
    warning: undefined,
  };
}

function computeRibociclib(
  nStage: NStage,
  grade: Grade | null,
  tStage: TStage | null,
  ki67: number | null,
  oncotype: number | null,
  t: TFn,
): Eligibility {
  const isN1plus = nStage === 'N1' || nStage === 'N2plus';
  const isT3plus = tStage === 'T3' || tStage === 'T4';
  const isT2N0 = tStage === 'T2' && nStage === 'N0';
  const isGrade3 = grade === 3;
  const highKi67 = ki67 !== null && ki67 > 20;
  const highOncotype = oncotype !== null && oncotype >= 26;

  const byN1 = isN1plus;
  const byT3 = isT3plus;
  const byT2N0risk = isT2N0 && (isGrade3 || highKi67 || highOncotype);
  const eligible = byN1 || byT3 || byT2N0risk;

  let reason = '';
  const met: string[] = [];
  const unmet: string[] = [];

  if (byN1) {
    reason = `${nStage === 'N2plus' ? '≥ 4' : '1-3'} ${t('cdk46Calc.ribo.reasonNodes')}`;
    met.push(nStage === 'N2plus' ? t('cdk46Calc.crit.pN2short') : t('cdk46Calc.crit.pN1'));
  } else if (byT3) {
    reason = `${tStage} — ${t('cdk46Calc.ribo.reasonT3')}`;
    met.push(t('cdk46Calc.crit.pT3orpT4'));
  } else if (byT2N0risk) {
    const factors = [
      isGrade3 ? t('cdk46Calc.crit.gradeIII') : '',
      highKi67 ? `Ki67 ${ki67}% (> 20%)` : '',
      highOncotype ? `Oncotype RS ${oncotype} (≥ 26)` : '',
    ].filter(Boolean);
    reason = `pT2N0 + [${factors.join(' / ')}] — ${t('cdk46Calc.ribo.critMet')}`;
    met.push('pT2N0');
    met.push(...factors);
  } else {
    if (nStage === 'N0' && tStage === 'T2') {
      reason = t('cdk46Calc.ribo.reasonT2N0NoRisk');
      if (!isGrade3) unmet.push(t('cdk46Calc.crit.gradeIIIabsentShort'));
      if (ki67 !== null && ki67 <= 20) unmet.push(`Ki67 ${ki67}% ≤ 20%`);
      if (ki67 === null) unmet.push(t('cdk46Calc.crit.ki67NotSet'));
      if (oncotype !== null && oncotype < 26) unmet.push(`Oncotype RS ${oncotype} < 26`);
    } else if (nStage === 'N0' && (tStage === 'T1' || !tStage)) {
      reason = t('cdk46Calc.ribo.reasonT1N0');
      unmet.push(t('cdk46Calc.ribo.n0t1LowRisk'));
    } else {
      reason = t('cdk46Calc.ribo.reasonNotMet');
    }
  }

  return {
    eligible,
    reason,
    criteriaDetail: [
      `• N+ : ${nDesc(nStage, t)} ${isN1plus ? '✓' : ''}`,
      `• pT : ${tStage ?? t('cdk46Calc.crit.notSet')} ${isT3plus ? '✓' : ''}`,
      `• ${t('cdk46Calc.crit.sbrGrade')} : ${grade ?? t('cdk46Calc.crit.notSet')} ${isGrade3 ? '✓' : ''}`,
      `• Ki67 : ${ki67 !== null ? `${ki67}%` : t('cdk46Calc.crit.notSet')} ${highKi67 ? '✓ > 20%' : ki67 !== null ? '✗ ≤ 20%' : ''}`,
      `• Oncotype RS : ${oncotype !== null ? oncotype : t('cdk46Calc.crit.notSet')} ${highOncotype ? '✓ ≥ 26' : oncotype !== null ? `✗ < 26` : ''}`,
      ...(met.length ? [`${t('cdk46Calc.crit.critMetLabel')} : ${met.join(', ')}`] : []),
      ...(unmet.length ? [`${t('cdk46Calc.crit.missingLabel')} : ${unmet.join(', ')}`] : []),
    ],
    dose: t('cdk46Calc.ribo.dose'),
    duration: t('cdk46Calc.ribo.duration'),
    trial: t('cdk46Calc.ribo.trial'),
    warning: t('cdk46Calc.ribo.warning'),
  };
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function SelectorRow<T extends string | number>({
  label,
  options,
  value,
  onChange,
  colors,
  accentColor,
}: {
  label: string;
  options: { label: string; value: T }[];
  value: T | null;
  onChange: (v: T) => void;
  colors: ReturnType<typeof useColors>;
  accentColor: string;
}) {
  return (
    <View style={s.selectorBlock}>
      <Text style={[s.selectorLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
        {label}
      </Text>
      <View style={s.selectorRow}>
        {options.map((opt) => {
          const active = value === opt.value;
          return (
            <TouchableOpacity
              key={String(opt.value)}
              onPress={() => onChange(opt.value)}
              style={[
                s.selectorBtn,
                {
                  backgroundColor: active ? accentColor : colors.muted,
                  borderColor: active ? accentColor : colors.border,
                  marginRight: 8,
                  marginBottom: 8,
                },
              ]}
              activeOpacity={0.75}
            >
              <Text style={[
                s.selectorBtnText,
                { color: active ? '#fff' : colors.mutedForeground, fontFamily: active ? 'Inter-SemiBold' : 'Inter-Regular' },
              ]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

function ResultCard({
  drug,
  trial,
  color,
  eligibility,
  colors,
}: {
  drug: string;
  trial: string;
  color: string;
  eligibility: Eligibility | null;
  colors: ReturnType<typeof useColors>;
}) {
  const [expanded, setExpanded] = useState(false);
  const { t } = useLanguage();

  if (!eligibility) {
    return (
      <View style={[s.resultCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={[s.resultHeader, { backgroundColor: color + '12' }]}>
          <View style={[s.drugDot, { backgroundColor: color }]} />
          <Text style={[s.drugName, { color, fontFamily: 'Inter-Bold' }]}>{drug}</Text>
          <Text style={[s.trialTag, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{trial}</Text>
        </View>
        <View style={{ padding: 14 }}>
          <Text style={[s.pendingText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('cdk46Calc.pendingEval')}
          </Text>
        </View>
      </View>
    );
  }

  const { eligible, reason, criteriaDetail, dose, duration, warning } = eligibility;

  return (
    <View style={[s.resultCard, { backgroundColor: colors.card, borderColor: eligible ? color + '50' : colors.border, borderWidth: eligible ? 1.5 : 1 }]}>
      <View style={[s.resultHeader, { backgroundColor: color + '12' }]}>
        <View style={[s.drugDot, { backgroundColor: color }]} />
        <Text style={[s.drugName, { color, fontFamily: 'Inter-Bold' }]}>{drug}</Text>
        <Text style={[s.trialTag, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{trial}</Text>
      </View>

      <View style={{ padding: 14 }}>
        <View style={[
          s.verdictBadge,
          { backgroundColor: eligible ? color + '15' : colors.muted, borderColor: eligible ? color + '40' : colors.border },
        ]}>
          <Ionicons
            name={eligible ? 'checkmark-circle-outline' : 'close-circle-outline'}
            size={16}
            color={eligible ? color : colors.mutedForeground}
            style={{ marginRight: 8 }}
          />
          <Text style={[
            s.verdictText,
            { color: eligible ? color : colors.mutedForeground, fontFamily: 'Inter-SemiBold' },
          ]}>
            {eligible ? t('cdk46Calc.verdictEligible') : t('cdk46Calc.verdictNotEligible')}
          </Text>
        </View>

        <Text style={[s.reasonText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
          {reason}
        </Text>

        {eligible && (
          <View style={[s.doseBox, { backgroundColor: color + '08', borderColor: color + '25' }]}>
            <View style={s.doseRow}>
              <Ionicons name="water-outline" size={13} color={color} style={{ marginRight: 6, marginTop: 1 }} />
              <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{t('toolScreens.doseLabel')}</Text>
              <Text style={[s.doseValue, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{dose}</Text>
            </View>
            <View style={s.doseRow}>
              <Ionicons name="time-outline" size={13} color={color} style={{ marginRight: 6, marginTop: 1 }} />
              <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{t('cdk46Calc.durationLabel')} </Text>
              <Text style={[s.doseValue, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{duration}</Text>
            </View>
          </View>
        )}

        {warning && (
          <View style={[s.warnRow, { borderColor: '#F59E0B40', backgroundColor: '#F59E0B0A' }]}>
            <Ionicons name="warning-outline" size={12} color="#F59E0B" style={{ marginRight: 6, marginTop: 1 }} />
            <Text style={[s.warnText, { color: '#92400E', fontFamily: 'Inter-Regular' }]}>{warning}</Text>
          </View>
        )}

        <TouchableOpacity
          onPress={() => setExpanded(!expanded)}
          style={s.detailToggle}
          activeOpacity={0.7}
        >
          <Text style={[s.detailToggleText, { color: color, fontFamily: 'Inter-Medium' }]}>
            {expanded ? t('toolScreens.hideCriteria') : t('toolScreens.showCriteria')}
          </Text>
          <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={14} color={color} style={{ marginLeft: 4 }} />
        </TouchableOpacity>

        {expanded && (
          <View style={[s.detailBox, { backgroundColor: colors.muted, borderColor: colors.border }]}>
            {criteriaDetail.map((line, i) => (
              <Text
                key={i}
                style={[s.detailLine, { color: colors.text, fontFamily: 'Inter-Regular' }]}
              >
                {line}
              </Text>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function CDK46Calculator() {
  const colors = useColors();
  const { t } = useLanguage();

  const [nStage, setNStage] = useState<NStage | null>(null);
  const [grade, setGrade] = useState<Grade | null>(null);
  const [tStage, setTStage] = useState<TStage | null>(null);
  const [ki67Str, setKi67Str] = useState('');
  const [oncotypeStr, setOncotypeStr] = useState('');

  const ki67 = ki67Str !== '' ? parseDecimal(ki67Str) : null;
  const oncotype = oncotypeStr !== '' ? parseDecimal(oncotypeStr) : null;

  const canCompute = nStage !== null && grade !== null && tStage !== null;

  const abema = canCompute ? computeAbemaciclib(nStage!, grade!, tStage!, t) : null;
  const ribo = canCompute ? computeRibociclib(nStage!, grade!, tStage!, ki67, oncotype, t) : null;

  const ABEMA_COLOR = '#8B5CF6';
  const RIBO_COLOR = '#3B82F6';

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Stack.Screen
        options={{
          title: t('nav.cdk46'),
          headerBackTitle: t('cdk46Calc.backTitle'),
          headerStyle: { backgroundColor: colors.card },
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 15 },
          headerTintColor: colors.primary,
        }}
      />

      <ScrollView
        contentContainerStyle={[s.scroll, { paddingBottom: 80 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[s.headerCard, { backgroundColor: '#8B5CF6' + '12', borderColor: '#8B5CF6' + '30' }]}>
          <View style={[s.headerIcon, { backgroundColor: '#8B5CF6' + '20' }]}>
            <Ionicons name="pulse-outline" size={22} color="#8B5CF6" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.headerTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
              {t('toolScreens.cdk46EligTitle')}
            </Text>
            <Text style={[s.headerSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('cdk46Calc.headerSub')}
            </Text>
            <Text style={[s.headerPre, { color: '#8B5CF6', fontFamily: 'Inter-Medium' }]}>
              {t('cdk46Calc.headerPre')}
            </Text>
          </View>
        </View>

        {/* Prerequisites warning */}
        <View style={[s.prereqBox, { backgroundColor: colors.warning + '10', borderColor: colors.warning + '35' }]}>
          <Ionicons name="information-circle-outline" size={13} color={colors.warning} style={{ marginRight: 8, marginTop: 1 }} />
          <Text style={[s.prereqText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
            {t('cdk46Calc.prereqA')}{' '}
            <Text style={{ fontFamily: 'Inter-SemiBold' }}>RH+/HER2-</Text>{t('cdk46Calc.prereqB')}{' '}
            <Text style={{ fontFamily: 'Inter-SemiBold' }}>{t('cdk46Calc.prereqC')}</Text>{t('cdk46Calc.prereqD')}
          </Text>
        </View>

        {/* Section label */}
        <Text style={[s.sectionLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
          {t('toolScreens.cdk46Params')}
        </Text>

        {/* N stage */}
        <SelectorRow
          label={t('toolScreens.cdk46NLabel')}
          options={[
            { label: t('cdk46Calc.optN0'), value: 'N0' as NStage },
            { label: t('cdk46Calc.optN1'), value: 'N1' as NStage },
            { label: t('cdk46Calc.optN2'), value: 'N2plus' as NStage },
          ]}
          value={nStage}
          onChange={setNStage}
          colors={colors}
          accentColor="#1A7B6E"
        />

        {/* T stage */}
        <SelectorRow
          label={t('toolScreens.cdk46TLabel')}
          options={[
            { label: 'pT1', value: 'T1' as TStage },
            { label: 'pT2', value: 'T2' as TStage },
            { label: 'pT3', value: 'T3' as TStage },
            { label: 'pT4', value: 'T4' as TStage },
          ]}
          value={tStage}
          onChange={setTStage}
          colors={colors}
          accentColor="#1A7B6E"
        />

        {/* Grade */}
        <SelectorRow
          label={t('toolScreens.cdk46GradeLabel')}
          options={[
            { label: 'Grade I', value: 1 as Grade },
            { label: 'Grade II', value: 2 as Grade },
            { label: 'Grade III', value: 3 as Grade },
          ]}
          value={grade}
          onChange={setGrade}
          colors={colors}
          accentColor="#1A7B6E"
        />

        {/* Ki67 input */}
        <View style={[s.inputCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.inputLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
            {t('cdk46Calc.ki67Label')}
          </Text>
          <View style={s.inputRow}>
            <TextInput
              style={[s.input, { color: colors.text, fontFamily: 'Inter-SemiBold', borderColor: colors.border }]}
              value={ki67Str}
              onChangeText={setKi67Str}
              keyboardType="decimal-pad"
              placeholder={t('cdk46Calc.egPlaceholder25')}
              placeholderTextColor={colors.mutedForeground}
            />
            <Text style={[s.inputUnit, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>%</Text>
          </View>
          <Text style={[s.inputHint, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('cdk46Calc.ki67Hint')}
          </Text>
        </View>

        {/* Oncotype DX input */}
        <View style={[s.inputCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.inputLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
            {t('cdk46Calc.oncotypeLabel')}
          </Text>
          <View style={s.inputRow}>
            <TextInput
              style={[s.input, { color: colors.text, fontFamily: 'Inter-SemiBold', borderColor: colors.border }]}
              value={oncotypeStr}
              onChangeText={setOncotypeStr}
              keyboardType="decimal-pad"
              placeholder={t('cdk46Calc.egPlaceholder28')}
              placeholderTextColor={colors.mutedForeground}
            />
            <Text style={[s.inputUnit, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>RS</Text>
          </View>
          <Text style={[s.inputHint, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('cdk46Calc.oncotypeHint')}
          </Text>
        </View>

        {/* Status prompt */}
        {!canCompute && (
          <View style={[s.pendingCard, { backgroundColor: colors.muted, borderColor: colors.border }]}>
            <Ionicons name="pencil-outline" size={16} color={colors.mutedForeground} style={{ marginRight: 10 }} />
            <Text style={[s.pendingText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('toolScreens.cdk46FillParams')}
            </Text>
          </View>
        )}

        {/* Results */}
        {canCompute && (
          <>
            <Text style={[s.sectionLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium', marginTop: 4 }]}>
              {t('toolScreens.cdk46Results')}
            </Text>

            <ResultCard
              drug="Abemaciclib (Verzenio®)"
              trial="monarchE"
              color={ABEMA_COLOR}
              eligibility={abema}
              colors={colors}
            />

            <ResultCard
              drug="Ribociclib (Kisqali®)"
              trial="NATALEE"
              color={RIBO_COLOR}
              eligibility={ribo}
              colors={colors}
            />
          </>
        )}

        {/* Palbociclib warning box */}
        <View style={[s.palbBox, { backgroundColor: colors.destructive + '08', borderColor: colors.destructive + '30' }]}>
          <View style={s.palbRow}>
            <Ionicons name="remove-circle-outline" size={15} color={colors.destructive} style={{ marginRight: 8 }} />
            <Text style={[s.palbTitle, { color: colors.destructive, fontFamily: 'Inter-Bold' }]}>
              {t('cdk46Calc.palbTitle')}
            </Text>
          </View>
          <Text style={[s.palbText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('cdk46Calc.palbText')}
          </Text>
        </View>

        {/* Sequence reminder */}
        <View style={[s.seqBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.seqTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
            {t('toolScreens.cdk46Sequence')}
          </Text>
          {[
            [t('cdk46Calc.seq1step'), t('cdk46Calc.seq1detail')],
            [t('cdk46Calc.seq2step'), t('cdk46Calc.seq2detail')],
            [t('cdk46Calc.seq3step'), t('cdk46Calc.seq3detail')],
            [t('cdk46Calc.seq4step'), t('cdk46Calc.seq4detail')],
          ].map(([step, detail], i) => (
            <View key={i} style={s.seqRow}>
              <View style={[s.seqBullet, { backgroundColor: '#1A7B6E' }]}>
                <Text style={[s.seqNum, { fontFamily: 'Inter-Bold' }]}>{i + 1}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[s.seqStep, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{step}</Text>
                <Text style={[s.seqDetail, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{detail}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Disclaimer */}
        <View style={[s.disclaimer, { backgroundColor: colors.warning + '10', borderColor: colors.warning + '30' }]}>
          <Ionicons name="warning-outline" size={13} color={colors.warning} style={{ marginRight: 8, marginTop: 1 }} />
          <Text style={[s.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('toolScreens.cdk46Disclaimer')}
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  scroll: { paddingHorizontal: 16, paddingTop: 16 },
  headerCard: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 16, borderWidth: 1, marginBottom: 12 },
  headerIcon: { width: 46, height: 46, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  headerTitle: { fontSize: 15, marginBottom: 1 },
  headerSub: { fontSize: 12, marginBottom: 2 },
  headerPre: { fontSize: 11 },
  prereqBox: { flexDirection: 'row', padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 20, alignItems: 'flex-start' },
  prereqText: { flex: 1, fontSize: 12, lineHeight: 18 },
  sectionLabel: { fontSize: 10, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12 },
  selectorBlock: { marginBottom: 16 },
  selectorLabel: { fontSize: 12, marginBottom: 8 },
  selectorRow: { flexDirection: 'row', flexWrap: 'wrap' },
  selectorBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, borderWidth: 1 },
  selectorBtnText: { fontSize: 13 },
  inputCard: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12 },
  inputLabel: { fontSize: 12, marginBottom: 8 },
  inputRow: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, fontSize: 18, paddingVertical: 6, paddingHorizontal: 12, borderWidth: 1, borderRadius: 10, marginRight: 10 },
  inputUnit: { fontSize: 14, width: 30 },
  inputHint: { fontSize: 11, marginTop: 8, lineHeight: 15 },
  pendingCard: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 16 },
  pendingText: { fontSize: 13, flex: 1, lineHeight: 18 },
  resultCard: { borderRadius: 16, borderWidth: 1, marginBottom: 14, overflow: 'hidden' },
  resultHeader: { flexDirection: 'row', alignItems: 'center', padding: 12, paddingHorizontal: 14 },
  drugDot: { width: 8, height: 8, borderRadius: 4, marginRight: 8 },
  drugName: { fontSize: 14, marginRight: 8 },
  trialTag: { fontSize: 11 },
  verdictBadge: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 10, borderWidth: 1, marginBottom: 10 },
  verdictText: { fontSize: 13, flex: 1 },
  reasonText: { fontSize: 13, lineHeight: 19, marginBottom: 12 },
  doseBox: { padding: 12, borderRadius: 10, borderWidth: 1, marginBottom: 10 },
  doseRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 4 },
  doseLabel: { fontSize: 12 },
  doseValue: { fontSize: 12, flex: 1 },
  warnRow: { flexDirection: 'row', padding: 10, borderRadius: 8, borderWidth: 1, marginBottom: 10, alignItems: 'flex-start' },
  warnText: { flex: 1, fontSize: 11, lineHeight: 16 },
  detailToggle: { flexDirection: 'row', alignItems: 'center', paddingTop: 4 },
  detailToggleText: { fontSize: 12 },
  detailBox: { padding: 12, borderRadius: 10, borderWidth: 1, marginTop: 10 },
  detailLine: { fontSize: 12, lineHeight: 18, marginBottom: 2 },
  palbBox: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 14 },
  palbRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  palbTitle: { fontSize: 13, flex: 1 },
  palbText: { fontSize: 12, lineHeight: 18 },
  seqBox: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 14 },
  seqTitle: { fontSize: 13, marginBottom: 12 },
  seqRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 },
  seqBullet: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginRight: 12, marginTop: 1 },
  seqNum: { fontSize: 11, color: '#fff' },
  seqStep: { fontSize: 13, marginBottom: 2 },
  seqDetail: { fontSize: 11, lineHeight: 15 },
  disclaimer: { flexDirection: 'row', padding: 12, borderRadius: 12, borderWidth: 1, alignItems: 'flex-start', marginTop: 4 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
});
