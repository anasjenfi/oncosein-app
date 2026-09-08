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
function computeAbemaciclib(
  nStage: NStage,
  grade: Grade | null,
  tStage: TStage | null,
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
    reason = '≥ 4 ganglions envahis (pN2+) — critère monarchE rempli';
    met.push('pN2+ (≥ 4 ganglions)');
  } else if (byN1High) {
    const factors = [isGrade3 ? 'Grade III' : '', isT3plus ? 'pT3+' : ''].filter(Boolean);
    reason = `pN1 + [${factors.join(' ou ')}] — critère monarchE rempli`;
    met.push('pN1 (1-3 ganglions)');
    if (isGrade3) met.push('Grade SBR III');
    if (isT3plus) met.push('pT3 ou pT4');
  } else if (isN1) {
    reason = 'pN1 présent mais facteur de risque supplémentaire absent';
    met.push('pN1 (1-3 ganglions)');
    if (!isGrade3) unmet.push('Grade III (absent)');
    if (!isT3plus) unmet.push('pT3+ (absent)');
  } else {
    reason = 'Critères monarchE non remplis (N0 sans envahissement ganglionnaire)';
    unmet.push('N0 : pas d\'envahissement ganglionnaire — abemaciclib non indiqué');
  }

  return {
    eligible,
    reason,
    criteriaDetail: [
      `• N+ : ${nStage === 'N0' ? 'N0' : nStage === 'N1' ? '1-3 ganglions (pN1)' : '≥ 4 ganglions (pN2+)'} ${isN2plus ? '✓ critère rempli' : ''}`,
      `• Grade SBR : ${grade ?? 'non renseigné'} ${isGrade3 ? '✓' : grade ? '✗' : ''}`,
      `• pT : ${tStage ?? 'non renseigné'} ${isT3plus ? '✓' : tStage ? '✗' : ''}`,
      ...(met.length ? [`Facteurs présents : ${met.join(', ')}`] : []),
      ...(unmet.length ? [`Facteurs manquants : ${unmet.join(', ')}`] : []),
    ],
    dose: '150 mg × 2/j en continu',
    duration: '2 ans — démarrer après la fin de la radiothérapie',
    trial: 'monarchE (Johnston, NEJM 2023) — iDFS HR 0,664 à 5 ans',
    warning: undefined,
  };
}

function computeRibociclib(
  nStage: NStage,
  grade: Grade | null,
  tStage: TStage | null,
  ki67: number | null,
  oncotype: number | null,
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
    reason = `${nStage === 'N2plus' ? '≥ 4' : '1-3'} ganglions envahis — critère NATALEE rempli`;
    met.push(nStage === 'N2plus' ? 'pN2+' : 'pN1 (1-3 ganglions)');
  } else if (byT3) {
    reason = `${tStage} — ≥ pT3 : critère NATALEE rempli`;
    met.push(`pT3 ou pT4`);
  } else if (byT2N0risk) {
    const factors = [
      isGrade3 ? 'Grade III' : '',
      highKi67 ? `Ki67 ${ki67}% (> 20%)` : '',
      highOncotype ? `Oncotype RS ${oncotype} (≥ 26)` : '',
    ].filter(Boolean);
    reason = `pT2N0 + [${factors.join(' / ')}] — critère NATALEE rempli`;
    met.push('pT2N0');
    met.push(...factors);
  } else {
    if (nStage === 'N0' && tStage === 'T2') {
      reason = 'pT2N0 mais aucun facteur de risque additionnel (grade, Ki67, Oncotype)';
      if (!isGrade3) unmet.push('Grade III absent');
      if (ki67 !== null && ki67 <= 20) unmet.push(`Ki67 ${ki67}% ≤ 20%`);
      if (ki67 === null) unmet.push('Ki67 non renseigné');
      if (oncotype !== null && oncotype < 26) unmet.push(`Oncotype RS ${oncotype} < 26`);
    } else if (nStage === 'N0' && (tStage === 'T1' || !tStage)) {
      reason = 'pT1N0 : critères NATALEE non remplis';
      unmet.push('N0 + T1 : risque trop faible pour NATALEE');
    } else {
      reason = 'Critères NATALEE non remplis';
    }
  }

  return {
    eligible,
    reason,
    criteriaDetail: [
      `• N+ : ${nStage === 'N0' ? 'N0' : nStage === 'N1' ? '1-3 ganglions (pN1)' : '≥ 4 ganglions (pN2+)'} ${isN1plus ? '✓' : ''}`,
      `• pT : ${tStage ?? 'non renseigné'} ${isT3plus ? '✓' : ''}`,
      `• Grade SBR : ${grade ?? 'non renseigné'} ${isGrade3 ? '✓' : ''}`,
      `• Ki67 : ${ki67 !== null ? `${ki67}%` : 'non renseigné'} ${highKi67 ? '✓ > 20%' : ki67 !== null ? '✗ ≤ 20%' : ''}`,
      `• Oncotype RS : ${oncotype !== null ? oncotype : 'non renseigné'} ${highOncotype ? '✓ ≥ 26' : oncotype !== null ? `✗ < 26` : ''}`,
      ...(met.length ? [`Critères remplis : ${met.join(', ')}`] : []),
      ...(unmet.length ? [`Manquants : ${unmet.join(', ')}`] : []),
    ],
    dose: '400 mg/j (3 semaines sur 4)',
    duration: '3 ans — démarrer après la fin de la radiothérapie',
    trial: 'NATALEE (Slamon, NEJM 2024) — iDFS HR 0,749 à 3 ans',
    warning: 'Sous réserve du remboursement — non accordé en France fin 2025',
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
            Renseignez les paramètres ci-dessus pour évaluer l'éligibilité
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
            {eligible ? 'ÉLIGIBLE — Indication retenue' : 'NON ÉLIGIBLE — Critères insuffisants'}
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
              <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>Durée : </Text>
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

  const ki67 = ki67Str !== '' ? parseFloat(ki67Str) : null;
  const oncotype = oncotypeStr !== '' ? parseFloat(oncotypeStr) : null;

  const canCompute = nStage !== null && grade !== null && tStage !== null;

  const abema = canCompute ? computeAbemaciclib(nStage!, grade!, tStage!) : null;
  const ribo = canCompute ? computeRibociclib(nStage!, grade!, tStage!, ki67, oncotype) : null;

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
          headerBackTitle: 'Outils',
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
              Abemaciclib (monarchE) · Ribociclib (NATALEE)
            </Text>
            <Text style={[s.headerPre, { color: '#8B5CF6', fontFamily: 'Inter-Medium' }]}>
              RH+/HER2- uniquement · SENORIF 2026
            </Text>
          </View>
        </View>

        {/* Prerequisites warning */}
        <View style={[s.prereqBox, { backgroundColor: colors.warning + '10', borderColor: colors.warning + '35' }]}>
          <Ionicons name="information-circle-outline" size={13} color={colors.warning} style={{ marginRight: 8, marginTop: 1 }} />
          <Text style={[s.prereqText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
            Prérequis obligatoires : tumeur{' '}
            <Text style={{ fontFamily: 'Inter-SemiBold' }}>RH+/HER2-</Text>, chirurgie avec anatomopathologie définitive,{' '}
            <Text style={{ fontFamily: 'Inter-SemiBold' }}>chimiothérapie (néo)adjuvante réalisée</Text>. Ces agents sont contre-indiqués si HER2+.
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
            { label: 'N0 (0 ganglion)', value: 'N0' as NStage },
            { label: 'N1 (1–3 N+)', value: 'N1' as NStage },
            { label: 'N2+ (≥ 4 N+)', value: 'N2plus' as NStage },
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
            Ki67 (index de prolifération) — utilisé pour NATALEE
          </Text>
          <View style={s.inputRow}>
            <TextInput
              style={[s.input, { color: colors.text, fontFamily: 'Inter-SemiBold', borderColor: colors.border }]}
              value={ki67Str}
              onChangeText={setKi67Str}
              keyboardType="decimal-pad"
              placeholder="ex : 25"
              placeholderTextColor={colors.mutedForeground}
            />
            <Text style={[s.inputUnit, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>%</Text>
          </View>
          <Text style={[s.inputHint, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Seuil NATALEE : Ki67 {'>'} 20% (pour pT2N0 uniquement)
          </Text>
        </View>

        {/* Oncotype DX input */}
        <View style={[s.inputCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.inputLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
            Score Oncotype DX (RS) — optionnel · NATALEE pT2N0
          </Text>
          <View style={s.inputRow}>
            <TextInput
              style={[s.input, { color: colors.text, fontFamily: 'Inter-SemiBold', borderColor: colors.border }]}
              value={oncotypeStr}
              onChangeText={setOncotypeStr}
              keyboardType="decimal-pad"
              placeholder="ex : 28"
              placeholderTextColor={colors.mutedForeground}
            />
            <Text style={[s.inputUnit, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>RS</Text>
          </View>
          <Text style={[s.inputHint, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Seuil NATALEE : Oncotype DX RS ≥ 26 (pour pT2N0 uniquement)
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
              Palbociclib (Ibrance®) — Aucune indication adjuvante
            </Text>
          </View>
          <Text style={[s.palbText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Le palbociclib n'a démontré aucun bénéfice en situation adjuvante (PALLAS, PENELOPE-B). Son utilisation en adjuvant est contre-recommandée — Grade A (SENORIF 2026 / ESMO 2024).
          </Text>
        </View>

        {/* Sequence reminder */}
        <View style={[s.seqBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.seqTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
            {t('toolScreens.cdk46Sequence')}
          </Text>
          {[
            ['Chimio (néo)adjuvante', 'EC → Taxanes ou schéma dose-dense'],
            ['Chirurgie + Anatomopathologie', 'pTNM définitif, grade, Ki67, statut RE/RP/HER2'],
            ['Radiothérapie', '40,05 Gy/15 fr — standard SENORIF 2026'],
            ['CDK4/6i + HT', 'Démarrer après la fin de la RT, en association avec l\'IA ou tamoxifène'],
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
