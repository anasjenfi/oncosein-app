import { seerLabel, seerStageFromTNM } from '@/utils/seerSurvival';
import { anatomicStageGroup } from '@/constants/staging';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';
import { OptionSelector } from '@/components/OptionSelector';
import { StepProgress } from '@/components/StepProgress';
import { computeClinicalResult } from '@/constants/clinical';
import type {
  AssessmentData,
  BiRads,
  BRCAStatus,
  GradeSBR,
  Her2Status,
  Histotype,
  HormonalStatus,
  Ki67Level,
  MenoStatus,
  MStage,
  NStage,
  TStage,
} from '@/constants/clinical';
import { usePatient } from '@/context/PatientContext';

const NEED_ANAPATH_BIRADS: BiRads[] = ['4A', '4B', '4C', '5', '6'];

const initialData = (): AssessmentData => ({
  patientAge: 0,
  sex: 'female',
  menoStatus: 'unknown' as MenoStatus,
  familyHistory: false,
  personalHistory: false,
  brcaStatus: 'unknown' as BRCAStatus,
  birads: '5' as BiRads,
  histotype: null,
  gradeSBR: null,
  reStatus: null,
  rpStatus: null,
  her2Status: null,
  ki67: null,
  tStage: null,
  nStage: null,
  mStage: null,
});

export default function AssessmentScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { saveCase, storageError } = usePatient();
  const { t } = useLanguage();

  const [step, setStep] = useState(0);
  const [data, setData] = useState<AssessmentData>(initialData());
  const [ageText, setAgeText] = useState('');

  const needsAnapath = NEED_ANAPATH_BIRADS.includes(data.birads);
  // In situ (DCIS/LCIS): no grade/PR/HER2/Ki-67 and no TNM step — only ER drives the DCIS endocrine decision.
  const isInSitu = data.histotype === 'dcis' || data.histotype === 'lcis';
  const maxStep = needsAnapath ? (isInSitu ? 2 : 3) : 1;

  const STEPS = [
    t('assessment.stepPatient'),
    t('assessment.stepImaging'),
    t('assessment.stepAnapath'),
    t('assessment.stepStaging'),
  ];

  const BIRADS_OPTIONS: { value: BiRads; label: string; sublabel: string }[] = [
    { value: '0', label: 'ACR 0', sublabel: t('assessment.birads0Sub') },
    { value: '1', label: 'ACR 1', sublabel: t('assessment.birads1Sub') },
    { value: '2', label: 'ACR 2', sublabel: t('assessment.birads2Sub') },
    { value: '3', label: 'ACR 3', sublabel: t('assessment.birads3Sub') },
    { value: '4A', label: 'ACR 4A', sublabel: t('assessment.birads4aSub') },
    { value: '4B', label: 'ACR 4B', sublabel: t('assessment.birads4bSub') },
    { value: '4C', label: 'ACR 4C', sublabel: t('assessment.birads4cSub') },
    { value: '5', label: 'ACR 5', sublabel: t('assessment.birads5Sub') },
    { value: '6', label: 'ACR 6', sublabel: t('assessment.birads6Sub') },
  ];

  const HISTOTYPE_OPTIONS: { value: Histotype; label: string; sublabel?: string }[] = [
    { value: 'cci', label: t('assessment.cciLabel'), sublabel: t('assessment.cciSub') },
    { value: 'cli', label: t('assessment.cliLabel'), sublabel: t('assessment.cliSub') },
    { value: 'dcis', label: t('assessment.dcisLabel'), sublabel: t('assessment.dcisSub') },
    { value: 'lcis', label: t('assessment.lcisLabel'), sublabel: t('assessment.lcisSub') },
    { value: 'other_invasive', label: t('assessment.otherInvasiveLabel'), sublabel: t('assessment.otherInvasiveSub') },
  ];

  const visibleSteps = needsAnapath ? STEPS.slice(0, maxStep + 1) : [STEPS[0], STEPS[1]];

  const set = <K extends keyof AssessmentData>(key: K, val: AssessmentData[K]) => {
    setData((prev) => ({ ...prev, [key]: val }));
  };

  const canAdvance = (): boolean => {
    if (step === 0) return ageText.length > 0 && Number(ageText) > 0 && (data.sex === 'male' || data.menoStatus !== 'unknown');
    if (step === 1) return data.birads !== null;
    if (step === 2) {
      if (isInSitu) return data.reStatus !== null;
      return (
        data.histotype !== null &&
        data.gradeSBR !== null &&
        data.reStatus !== null &&
        data.rpStatus !== null &&
        data.her2Status !== null &&
        data.ki67 !== null
      );
    }
    if (step === 3) return data.tStage !== null && data.nStage !== null && data.mStage !== null;
    return true;
  };

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (step === 1 && !needsAnapath) {
      handleFinish();
      return;
    }
    if (step < maxStep) {
      setStep((s) => s + 1);
    } else {
      handleFinish();
    }
  };

  const handleBack = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (step === 0) {
      router.back();
    } else {
      setStep((s) => s - 1);
    }
  };

  const handleFinish = async () => {
    const age = Number(ageText);
    // Drop invasive-only answers left over from a histotype change.
    const finalData: AssessmentData = isInSitu
      ? { ...data, patientAge: age, gradeSBR: null, rpStatus: null, her2Status: null, ki67: null, tStage: null, nStage: null, mStage: null }
      : { ...data, patientAge: age };
    const result = computeClinicalResult(finalData, t);
    const ref = `Patient #${Date.now().toString().slice(-5)}`;
    await saveCase(ref, finalData, result);
    // Unreadable stored cases block every write (PatientContext): say so instead of losing the case silently.
    if (storageError && storageError !== 'write-failed') {
      Alert.alert(t('history.caseNotSavedTitle'), t('history.caseNotSavedMessage'));
    }
    router.replace({ pathname: '/result', params: { caseId: 'latest' } });
  };

  const topPad = Platform.OS === 'web' ? 67 : insets.top;

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      <Stack.Screen
        options={{
          title: t('assessment.title'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.primary,
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text },
          headerShadowVisible: false,
        }}
      />

      <View style={{ paddingTop: Platform.OS === 'web' ? topPad : 0 }}>
        <StepProgress steps={visibleSteps} currentStep={step} />
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {step === 0 && (
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
              {t('assessment.patientInfoTitle')}
            </Text>

            <View style={styles.field}>
              <Text style={[styles.fieldLabel, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                {t('assessment.ageLabel')} <Text style={{ color: colors.accent }}>*</Text>
              </Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text, fontFamily: 'Inter-Regular' }]}
                placeholder={t('assessment.agePlaceholder')}
                placeholderTextColor={colors.mutedForeground}
                keyboardType="number-pad"
                value={ageText}
                onChangeText={setAgeText}
                maxLength={3}
              />
            </View>

            {Number(ageText) >= 65 && (
              <TouchableOpacity
                style={[styles.geriatricBanner, { backgroundColor: '#0D948812', borderColor: '#0D948840' }]}
                onPress={() => router.push('/g8-calculator' as any)}
                activeOpacity={0.8}
              >
                <View style={[styles.geriatricIconWrap, { backgroundColor: '#0D9488' }]}>
                  <Ionicons name="checkbox-outline" size={16} color="#FFF" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.geriatricBannerTitle, { color: '#0D9488', fontFamily: 'Inter-Bold' }]}>
                    {t('assessment.geriatricTitle')}
                  </Text>
                  <Text style={[styles.geriatricBannerSub, { color: '#0D9488CC', fontFamily: 'Inter-Regular' }]}>
                    {t('assessment.geriatricSub')}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#0D9488" />
              </TouchableOpacity>
            )}

            <OptionSelector
              label={t('assessment.sexLabel')}
              required
              value={data.sex ?? 'female'}
              onChange={(v) => setData((prev) => ({ ...prev, sex: v as 'female' | 'male', menoStatus: v === 'male' ? 'unknown' : prev.menoStatus }))}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'female', label: t('quickDose.female') },
                { value: 'male', label: t('quickDose.male') },
              ]}
            />

            {data.sex !== 'male' && (
            <OptionSelector
              label={t('assessment.menoStatusLabel')}
              required
              value={data.menoStatus}
              onChange={(v) => set('menoStatus', v as MenoStatus)}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'premenopausal', label: t('assessment.premenopausal') },
                { value: 'postmenopausal', label: t('assessment.postmenopausal') },
              ]}
            />
            )}

            <OptionSelector
              label={t('assessment.familyHistoryLabel')}
              value={data.familyHistory ? 'yes' : 'no'}
              onChange={(v) => set('familyHistory', v === 'yes')}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'no', label: t('common.no'), sublabel: t('assessment.familyHistoryNo') },
                { value: 'yes', label: t('common.yes'), sublabel: t('assessment.familyHistoryYes'), color: '#F59E0B' },
              ]}
            />

            <OptionSelector
              label={t('assessment.personalHistoryLabel')}
              value={data.personalHistory ? 'yes' : 'no'}
              onChange={(v) => set('personalHistory', v === 'yes')}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'no', label: t('common.no') },
                { value: 'yes', label: t('common.yes'), color: '#EF4444' },
              ]}
            />

            <OptionSelector
              label={t('assessment.brcaStatusLabel')}
              value={data.brcaStatus ?? 'unknown'}
              onChange={(v) => set('brcaStatus', v as BRCAStatus)}
              columns={3}
              options={[
                { value: 'unknown', label: t('assessment.brcaUnknownLabel'), sublabel: t('assessment.brcaUnknownSub') },
                { value: 'negative', label: 'BRCA–', sublabel: t('assessment.brcaNegSub'), color: '#22C55E' },
                { value: 'positive', label: 'BRCA+', sublabel: t('assessment.brcaPosSub'), color: '#EF4444' },
              ]}
            />
          </View>
        )}

        {step === 1 && (
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
              {t('assessment.biradsTitle')}
            </Text>
            <Text style={[styles.stepDesc, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('assessment.biradsDesc')}
            </Text>

            <OptionSelector
              value={data.birads}
              onChange={(v) => set('birads', v as BiRads)}
              columns={3}
              style={{ marginBottom: 20 }}
              options={BIRADS_OPTIONS}
            />

            {data.birads && !needsAnapath && (
              <View style={[styles.infoBox, { backgroundColor: colors.primary + '12', borderColor: colors.primary + '30', borderWidth: 1 }]}>
                <Ionicons name="information-circle-outline" size={16} color={colors.primary} style={styles.infoBoxIcon} />
                <Text style={[styles.infoText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                  {t('assessment.biradsNoAnapath').replace('{n}', data.birads)}
                </Text>
              </View>
            )}

            {needsAnapath && (
              <View style={[styles.infoBox, { backgroundColor: colors.warning + '12', borderColor: colors.warning + '30', borderWidth: 1 }]}>
                <Ionicons name="alert-circle-outline" size={16} color={colors.warning} style={styles.infoBoxIcon} />
                <Text style={[styles.infoText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                  {t('assessment.biradsNeedAnapath').replace('{n}', data.birads)}
                </Text>
              </View>
            )}
          </View>
        )}

        {step === 2 && (
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
              {t('assessment.anapathTitle')}
            </Text>

            <OptionSelector
              label={t('assessment.histotypeLabel')}
              required
              value={data.histotype}
              onChange={(v) => set('histotype', v as Histotype)}
              columns={1}
              style={{ marginBottom: 20 }}
              options={HISTOTYPE_OPTIONS}
            />

            {!isInSitu && (
            <OptionSelector
              label={t('assessment.gradeSBRLabel')}
              required
              value={data.gradeSBR}
              onChange={(v) => set('gradeSBR', Number(v) as GradeSBR)}
              columns={3}
              style={{ marginBottom: 20 }}
              options={[
                { value: 1, label: 'Grade I', sublabel: t('assessment.gradeLowSub') },
                { value: 2, label: 'Grade II', sublabel: t('assessment.gradeMidSub'), color: '#F59E0B' },
                { value: 3, label: 'Grade III', sublabel: t('assessment.gradeHighSub'), color: '#EF4444' },
              ]}
            />
            )}

            <OptionSelector
              label={t('assessment.reLabel')}
              required
              value={data.reStatus}
              onChange={(v) => set('reStatus', v as HormonalStatus)}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'positive', label: 'RE+', sublabel: t('assessment.positiveLabel'), color: '#22C55E' },
                { value: 'negative', label: 'RE−', sublabel: t('assessment.negativeLabel'), color: '#EF4444' },
              ]}
            />

            {!isInSitu && (<>
            <OptionSelector
              label={t('assessment.rpLabel')}
              required
              value={data.rpStatus}
              onChange={(v) => set('rpStatus', v as HormonalStatus)}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'positive', label: 'RP+', sublabel: t('assessment.positiveLabel'), color: '#22C55E' },
                { value: 'negative', label: 'RP−', sublabel: t('assessment.negativeLabel'), color: '#EF4444' },
              ]}
            />

            <OptionSelector
              label={t('assessment.her2Label')}
              required
              value={data.her2Status}
              onChange={(v) => set('her2Status', v as Her2Status)}
              columns={3}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'negative', label: 'HER2−', sublabel: '0 / 1+', color: '#22C55E' },
                { value: 'equivocal', label: t('assessment.equivocalLabel'), sublabel: t('assessment.equivocalSub'), color: '#F59E0B' },
                { value: 'positive', label: 'HER2+', sublabel: '3+', color: '#EF4444' },
              ]}
            />

            <OptionSelector
              label={t('assessment.ki67Label')}
              required
              value={data.ki67}
              onChange={(v) => set('ki67', v as Ki67Level)}
              columns={3}
              options={[
                { value: 'low', label: t('assessment.ki67LowLabel'), sublabel: '<14%', color: '#22C55E' },
                { value: 'intermediate', label: t('assessment.ki67MidLabel'), sublabel: '14-20%', color: '#F59E0B' },
                { value: 'high', label: t('assessment.ki67HighLabel'), sublabel: '>20%', color: '#EF4444' },
              ]}
            />
            </>)}
          </View>
        )}

        {step === 3 && (
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
              {t('assessment.tnmTitle')}
            </Text>
            <Text style={[styles.stepDesc, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('assessment.tnmDesc')}
            </Text>

            <OptionSelector
              label={t('assessment.tumorSizeLabel')}
              required
              value={data.tStage}
              onChange={(v) => set('tStage', v as TStage)}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'T1', label: 'T1', sublabel: '≤ 2 cm' },
                { value: 'T2', label: 'T2', sublabel: '2 - 5 cm', color: '#F59E0B' },
                { value: 'T3', label: 'T3', sublabel: '> 5 cm', color: '#F97316' },
                { value: 'T4', label: 'T4', sublabel: t('assessment.t4Sub'), color: '#EF4444' },
              ]}
            />

            <OptionSelector
              label={t('assessment.nodesLabel')}
              required
              value={data.nStage}
              onChange={(v) => set('nStage', v as NStage)}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'N0', label: 'N0', sublabel: t('assessment.n0Sub') },
                { value: 'N1', label: 'N1', sublabel: t('assessment.n1Sub'), color: '#F59E0B' },
                { value: 'N2', label: 'N2', sublabel: t('assessment.n2Sub'), color: '#F97316' },
                { value: 'N3', label: 'N3', sublabel: t('assessment.n3Sub'), color: '#EF4444' },
              ]}
            />

            <OptionSelector
              label={t('assessment.metLabel')}
              required
              value={data.mStage}
              onChange={(v) => set('mStage', v as MStage)}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'M0', label: 'M0', sublabel: t('assessment.m0Sub') },
                { value: 'M1', label: 'M1', sublabel: t('assessment.m1Sub'), color: '#EF4444' },
              ]}
            />

            {data.tStage && data.nStage && data.mStage && (() => {
              const tS = data.tStage;
              const n = data.nStage;
              const m = data.mStage;
              let stage = '';
              let color = '#16A34A';
              let survie = '';
              stage = anatomicStageGroup(String(tS), String(n), String(m));
              color = stage === 'IV' ? '#EF4444' : stage.startsWith('III') ? '#F97316' : stage.startsWith('II') ? '#F59E0B' : '#16A34A';
              survie = seerLabel(seerStageFromTNM(String(tS), String(n), String(m)), t);
              return (
                <View style={[styles.stageBanner, { backgroundColor: color + '12', borderColor: color + '40' }]}>
                  <View style={[styles.stageBadge, { backgroundColor: color }]}>
                    <Text style={[styles.stageBadgeLabel, { fontFamily: 'Inter-SemiBold' }]}>
                      {t('assessment.stageBadge')}
                    </Text>
                    <Text style={[styles.stageBadgeNum, { fontFamily: 'Inter-Bold' }]}>{stage}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.stageBannerTitle, { color, fontFamily: 'Inter-Bold' }]}>
                      {t('assessment.stageOf')} {stage} — {t('assessment.stageEdition')}
                    </Text>
                    <Text style={[styles.stageBannerSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                      {tS} · {n} · {m} · {t('assessment.stageSurvival5y')} : {survie}
                    </Text>
                  </View>
                </View>
              );
            })()}
          </View>
        )}
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            paddingBottom: Platform.OS === 'web' ? 34 : insets.bottom + 12,
          },
        ]}
      >
        <TouchableOpacity
          style={[styles.backBtn, { borderColor: colors.border }]}
          onPress={handleBack}
          activeOpacity={0.75}
        >
          <Ionicons name="chevron-back" size={20} color={colors.text} style={styles.backBtnIcon} />
          <Text style={[styles.backBtnText, { color: colors.text, fontFamily: 'Inter-Medium' }]}>
            {step === 0 ? t('assessment.cancelBtn') : t('nav.back')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.nextBtn,
            { backgroundColor: canAdvance() ? colors.primary : colors.muted },
          ]}
          onPress={handleNext}
          disabled={!canAdvance()}
          activeOpacity={0.85}
        >
          <Text style={[styles.nextBtnText, { color: canAdvance() ? '#FFFFFF' : colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>
            {step >= maxStep ? t('assessment.generatePlanBtn') : t('assessment.nextBtn')}
          </Text>
          {step >= maxStep ? (
            <Ionicons name="checkmark-circle-outline" size={18} color={canAdvance() ? '#FFFFFF' : colors.mutedForeground} />
          ) : (
            <Ionicons name="chevron-forward" size={18} color={canAdvance() ? '#FFFFFF' : colors.mutedForeground} />
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  divider: { height: 1 },
  scroll: { padding: 20, paddingBottom: 20 },
  stepContent: {},
  stepTitle: { fontSize: 22, letterSpacing: -0.4, marginBottom: 20 },
  stepDesc: { fontSize: 13, lineHeight: 20, marginBottom: 12 },
  field: { marginBottom: 20 },
  fieldLabel: { fontSize: 14, marginBottom: 8 },
  input: { borderWidth: 1.5, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 13, fontSize: 15 },
  infoBox: { flexDirection: 'row', padding: 12, borderRadius: 12, alignItems: 'flex-start' },
  infoBoxIcon: { marginRight: 10 },
  infoText: { flex: 1, fontSize: 12, lineHeight: 18 },
  geriatricBanner: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, borderWidth: 1.5, padding: 12, marginBottom: 18 },
  geriatricIconWrap: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12, flexShrink: 0 },
  geriatricBannerTitle: { fontSize: 12 },
  geriatricBannerSub: { fontSize: 10, lineHeight: 15, marginTop: 2 },
  footer: { flexDirection: 'row', padding: 16, borderTopWidth: 1 },
  backBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 13, borderRadius: 12, borderWidth: 1.5, marginRight: 12 },
  backBtnIcon: { marginRight: 4 },
  backBtnText: { fontSize: 15 },
  nextBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 12 },
  nextBtnText: { fontSize: 16, marginRight: 8 },
  stageBanner: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1.5, padding: 12, marginTop: 4 },
  stageBadge: { borderRadius: 12, paddingVertical: 8, paddingHorizontal: 12, alignItems: 'center', marginRight: 14 },
  stageBadgeLabel: { color: '#FFF', fontSize: 9, letterSpacing: 1 },
  stageBadgeNum: { color: '#FFF', fontSize: 24, marginTop: 1 },
  stageBannerTitle: { fontSize: 13, marginBottom: 2 },
  stageBannerSub: { fontSize: 11, lineHeight: 16 },
});
