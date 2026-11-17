import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import * as Haptics from 'expo-haptics';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { exportCaseAsPDF, exportRCPAsPDF, shareCase } from '@/utils/exportPDF';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';
import { usePatient } from '@/context/PatientContext';
import type { SavedCase } from '@/context/PatientContext';
import {
  MOLECULAR_SUBTYPE_COLORS,
  TREATMENT_TYPE_COLORS,
  computeClinicalResult,
  type AssessmentData,
  type ClinicalResult,
  type FollowUpPhase,
} from '@/constants/clinical';

const PHASE_COLORS: Record<FollowUpPhase, string> = {
  treatment: '#8B5CF6',
  early: '#F59E0B',
  mid: '#3B82F6',
  late: '#1A7B6E',
  longterm: '#6B7280',
};

function hasNeoadjuvantInPlan(result: ClinicalResult): boolean {
  return result.treatmentPlan.some(
    (item) => item.title.toLowerCase().includes('néoadjuvant') || item.title.toLowerCase().includes('neoadjuvant')
  );
}

const APP_VERSION = Constants.expoConfig?.version ?? '';

const URGENCY_COLORS: Record<string, string> = {
  urgent: '#EF4444',
  semi_urgent: '#F59E0B',
  routine: '#22C55E',
};

const GRADE_ROMAN = ['I', 'II', 'III'];

function PatientSummaryCard({
  data,
  stage,
  colors,
}: {
  data: AssessmentData;
  stage?: string;
  colors: ReturnType<typeof useColors>;
}) {
  const { t } = useLanguage();

  const histotypeLabels: Record<string, string> = {
    dcis: t('result.histotypeDcis'),
    lcis: t('result.histotypeLcis'),
    cci: t('result.histotypeCci'),
    cli: t('result.histotypeCli'),
    other_invasive: t('result.histotypeOther'),
  };

  const menoLabels: Record<string, string> = {
    premenopausal: t('result.menoPremenopause'),
    postmenopausal: t('result.menoPostmenopause'),
    unknown: t('result.menoUnknown'),
  };

  const ki67Labels: Record<string, string> = {
    low: t('result.ki67Low'),
    intermediate: t('result.ki67Mid'),
    high: t('result.ki67High'),
  };

  type Chip = { label: string; color: string };
  const chips: Chip[] = [];

  if (data.reStatus)
    chips.push({ label: `RE${data.reStatus === 'positive' ? '+' : '−'}`, color: data.reStatus === 'positive' ? '#22C55E' : '#9CA3AF' });
  if (data.rpStatus)
    chips.push({ label: `RP${data.rpStatus === 'positive' ? '+' : '−'}`, color: data.rpStatus === 'positive' ? '#22C55E' : '#9CA3AF' });
  if (data.her2Status) {
    const sym = data.her2Status === 'positive' ? '+' : data.her2Status === 'equivocal' ? '±' : '−';
    const col = data.her2Status === 'positive' ? '#8B5CF6' : data.her2Status === 'equivocal' ? '#F59E0B' : '#9CA3AF';
    chips.push({ label: `HER2${sym}`, color: col });
  }
  if (data.ki67) {
    const col = data.ki67 === 'high' ? '#EF4444' : data.ki67 === 'intermediate' ? '#F59E0B' : '#22C55E';
    chips.push({ label: ki67Labels[data.ki67], color: col });
  }
  if (data.gradeSBR) {
    const col = data.gradeSBR === 3 ? '#EF4444' : data.gradeSBR === 2 ? '#F59E0B' : '#22C55E';
    chips.push({ label: `Grade SBR ${GRADE_ROMAN[data.gradeSBR - 1]}`, color: col });
  }

  const tnmParts = ([data.tStage, data.nStage, data.mStage] as (string | null)[]).filter(Boolean) as string[];

  type RiskFlag = { icon: string; label: string; color: string };
  const riskFlags: RiskFlag[] = [];
  if (data.familyHistory) riskFlags.push({ icon: 'people-outline', label: t('result.familyHistoryFlag'), color: '#F59E0B' });
  if (data.personalHistory) riskFlags.push({ icon: 'person-outline', label: t('result.personalHistoryFlag'), color: '#F97316' });
  if (data.brcaStatus === 'positive') riskFlags.push({ icon: 'git-branch', label: t('result.brcaMutated'), color: '#8B5CF6' });
  else if (data.brcaStatus === 'unknown') riskFlags.push({ icon: 'help-circle', label: t('result.brcaUnknownFlag'), color: '#6B7280' });

  return (
    <View style={[sc.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[sc.header, { borderBottomColor: colors.border }]}>
        <Ionicons name="clipboard-outline" size={13} color={colors.primary} style={{ marginRight: 7 }} />
        <Text style={[sc.headerLabel, { color: colors.primary, fontFamily: 'Inter-SemiBold' }]}>
          {t('result.clinicalSummary')}
        </Text>
      </View>

      <View style={sc.body}>
        <Text style={[sc.patientLine, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
          {t('result.patientAgePrefix')} {data.patientAge} {t('result.patientAgeSuffix')}  ·  {data.sex === 'male' ? t('quickDose.male') : menoLabels[data.menoStatus]}
        </Text>

        {data.histotype && (
          <Text style={[sc.histotype, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {histotypeLabels[data.histotype]}
          </Text>
        )}

        {chips.length > 0 && (
          <View style={sc.chipRow}>
            {chips.map((chip, i) => (
              <View
                key={i}
                style={[sc.chip, { backgroundColor: chip.color + '18', borderColor: chip.color + '45', marginRight: 6, marginBottom: 5 }]}
              >
                <Text style={[sc.chipText, { color: chip.color, fontFamily: 'Inter-Bold' }]}>
                  {chip.label}
                </Text>
              </View>
            ))}
          </View>
        )}

        {(tnmParts.length > 0 || stage) && (
          <View style={[sc.tnmRow, { borderTopColor: colors.border }]}>
            {tnmParts.map((tn, i) => (
              <View key={i} style={[sc.tnmPill, { backgroundColor: colors.muted, marginRight: 6 }]}>
                <Text style={[sc.tnmText, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{tn}</Text>
              </View>
            ))}
            {stage && (
              <>
                {tnmParts.length > 0 && <Ionicons name="arrow-forward-outline" size={12} color={colors.mutedForeground} style={{ marginRight: 6 }} />}
                <View style={[sc.stagePill, { backgroundColor: colors.primary + '14', borderColor: colors.primary + '40' }]}>
                  <Text style={[sc.stageText, { color: colors.primary, fontFamily: 'Inter-Bold' }]}>{stage}</Text>
                </View>
              </>
            )}
          </View>
        )}

        {riskFlags.length > 0 && (
          <View style={[sc.riskRow, { borderTopColor: colors.border }]}>
            {riskFlags.map((r, i) => (
              <View key={i} style={[sc.riskChip, { backgroundColor: r.color + '12', marginRight: 8, marginBottom: 4 }]}>
                <Ionicons name={r.icon as any} size={11} color={r.color} style={{ marginRight: 5 }} />
                <Text style={[sc.riskText, { color: r.color, fontFamily: 'Inter-Medium' }]}>{r.label}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

const sc = StyleSheet.create({
  card: { borderRadius: 16, borderWidth: 1, marginBottom: 16, overflow: 'hidden' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1 },
  headerLabel: { fontSize: 11, letterSpacing: 0.8 },
  body: { paddingHorizontal: 14, paddingTop: 12, paddingBottom: 4 },
  patientLine: { fontSize: 15, marginBottom: 4 },
  histotype: { fontSize: 12, marginBottom: 10, lineHeight: 17 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 4 },
  chip: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 8, borderWidth: 1 },
  chipText: { fontSize: 12 },
  tnmRow: { flexDirection: 'row', alignItems: 'center', paddingTop: 10, marginTop: 6, borderTopWidth: 1, paddingBottom: 10, flexWrap: 'wrap' },
  tnmPill: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  tnmText: { fontSize: 13 },
  stagePill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, borderWidth: 1 },
  stageText: { fontSize: 13 },
  riskRow: { flexDirection: 'row', flexWrap: 'wrap', paddingTop: 10, marginTop: 2, borderTopWidth: 1, paddingBottom: 8 },
  riskChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  riskText: { fontSize: 11 },
});

const CATEGORY_ICON: Record<string, string> = {
  imaging: 'image',
  biology: 'activity',
  pathology: 'file-text',
  cardio: 'heart',
  genetics: 'git-branch',
  fertility: 'sun',
};

export default function ResultScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t, language } = useLanguage();
  const { caseId } = useLocalSearchParams<{ caseId: string }>();
  const { savedCases, updateCaseNotes } = usePatient();
  const [currentCase, setCurrentCase] = useState<SavedCase | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [followupView, setFollowupView] = useState<'doctor' | 'patient'>('doctor');
  const [exporting, setExporting] = useState(false);
  const [sharing, setSharing] = useState(false);

  const urgencyLabel = (level: string): string => {
    if (level === 'urgent') return t('result.urgentLabel');
    if (level === 'semi_urgent') return t('result.semiUrgentLabel');
    return t('result.routineLabel');
  };

  useEffect(() => {
    if (caseId === 'latest') {
      setCurrentCase(savedCases[0] ?? null);
    } else {
      setCurrentCase(savedCases.find((c) => c.id === caseId) ?? null);
    }
  }, [caseId, savedCases]);

  useEffect(() => {
    setNoteDraft(currentCase?.notes ?? '');
  }, [currentCase?.id]);

  // One source for the screen and every export: recomputed from the saved inputs with the current rules and language.
  const result = currentCase ? computeClinicalResult(currentCase.data, t) : null;

  const subtypeLabels: Record<string, string> = {
    luminal_a: t('clinical.subtype.luminalA'),
    luminal_b_her2_neg: t('clinical.subtype.luminalBNeg'),
    luminal_b_her2_pos: t('clinical.subtype.luminalBPos'),
    her2_enriched: t('clinical.subtype.her2Enriched'),
    triple_negative: t('clinical.subtype.tripleNeg'),
  };

  const treatTypeLabels: Record<string, string> = {
    surgery: t('clinical.treatType.surgery'),
    chemo: t('clinical.treatType.chemo'),
    radio: t('clinical.treatType.radio'),
    hormone: t('clinical.treatType.hormone'),
    targeted: t('clinical.treatType.targeted'),
    immuno: t('clinical.treatType.immuno'),
    supportive: t('clinical.treatType.supportive'),
  };

  useEffect(() => {
    if (currentCase) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  }, [currentCase?.id]);

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  if (!result || !currentCase) {
    return (
      <View style={[styles.root, { backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' }]}>
        <Text style={[styles.loading, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('result.loading')}
        </Text>
      </View>
    );
  }

  const subColor = result.molecularSubtype
    ? MOLECULAR_SUBTYPE_COLORS[result.molecularSubtype]
    : colors.primary;
  const subLabel = result.molecularSubtype
    ? subtypeLabels[result.molecularSubtype]
    : null;

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(language === 'en' ? 'en-GB' : 'fr-MA', { day: '2-digit', month: 'long', year: 'numeric' });

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('result.screenTitle'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.primary,
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text },
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: Platform.OS === 'web' ? topPad + 16 : 16, paddingBottom: bottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.summaryHeader}>
            <View>
              <Text style={[styles.patientRef, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
                {currentCase.patientRef}
              </Text>
              <Text style={[styles.summaryDate, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {formatDate(currentCase.date)}
              </Text>
            </View>
            <View style={[styles.urgencyBadge, { backgroundColor: URGENCY_COLORS[result.urgencyLevel] + '18' }]}>
              <View style={[styles.urgencyDot, { backgroundColor: URGENCY_COLORS[result.urgencyLevel] }]} />
              <Text style={[styles.urgencyText, { color: URGENCY_COLORS[result.urgencyLevel], fontFamily: 'Inter-SemiBold' }]}>
                {urgencyLabel(result.urgencyLevel)}
              </Text>
            </View>
          </View>

          {subLabel && (
            <View style={[styles.subtypeRow, { backgroundColor: subColor + '12', borderRadius: 10, padding: 12 }]}>
              <View style={[styles.subtypeDot, { backgroundColor: subColor }]} />
              <View>
                <Text style={[styles.subtypeLabel, { color: subColor, fontFamily: 'Inter-Bold' }]}>
                  {subLabel}
                </Text>
                {result.stage && (
                  <Text style={[styles.stageText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                    {result.stage}
                  </Text>
                )}
              </View>
            </View>
          )}

          {result.brcaPositive && (
            <View style={[styles.brcaBanner, { backgroundColor: '#8B5CF615', borderColor: '#8B5CF630' }]}>
              <View style={styles.brcaBannerLeft}>
                <View style={[styles.brcaBannerIconWrap, { backgroundColor: '#8B5CF6' }]}>
                  <Ionicons name="git-branch" size={13} color="#FFFFFF" />
                </View>
                <View>
                  <Text style={[styles.brcaBannerTitle, { color: '#8B5CF6', fontFamily: 'Inter-Bold' }]}>
                    {t('result.brcaBannerTitle')}
                  </Text>
                  <Text style={[styles.brcaBannerSub, { color: '#8B5CF6CC', fontFamily: 'Inter-Regular' }]}>
                    {t('result.brcaBannerSub')}
                  </Text>
                </View>
              </View>
            </View>
          )}

          {result.youngPatientRisk && (
            <View style={[styles.youngRiskBanner, { backgroundColor: '#EF444415', borderColor: '#EF444430' }]}>
              <View style={styles.youngRiskLeft}>
                <View style={[styles.youngRiskIconWrap, { backgroundColor: '#EF4444' }]}>
                  <Ionicons name="warning-outline" size={13} color="#FFFFFF" />
                </View>
                <View>
                  <Text style={[styles.youngRiskTitle, { color: '#EF4444', fontFamily: 'Inter-Bold' }]}>
                    {t('result.youngRiskTitle')}
                  </Text>
                  <Text style={[styles.youngRiskSub, { color: '#EF4444CC', fontFamily: 'Inter-Regular' }]}>
                    {t('result.youngRiskSub')}
                  </Text>
                </View>
              </View>
            </View>
          )}

          {result.imagingManagement && (
            <View style={[styles.managementBox, { backgroundColor: colors.primary + '10', borderRadius: 10, padding: 12 }]}>
              <Text style={[styles.managementTitle, { color: colors.primary, fontFamily: 'Inter-SemiBold' }]}>
                {t('result.managementTitle')}
              </Text>
              <Text style={[styles.managementText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                {result.imagingManagement}
              </Text>
              {result.followUpRecommendation && (
                <Text style={[styles.followupText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {result.followUpRecommendation}
                </Text>
              )}
            </View>
          )}

          {result.multidisciplinaryRequired && (
            <View style={[styles.rcpBanner, { backgroundColor: colors.accent + '12', borderColor: colors.accent + '30' }]}>
              <Ionicons name="people-outline" size={16} color={colors.accent} style={styles.rcpBannerIcon} />
              <Text style={[styles.rcpText, { color: colors.accent, fontFamily: 'Inter-SemiBold' }]}>
                {t('result.rcpRequired')}
              </Text>
            </View>
          )}
        </View>

        <PatientSummaryCard data={currentCase.data} stage={result.stage} colors={colors} />

        {currentCase.data.patientAge >= 65 && (
          <TouchableOpacity
            style={[styles.geriatricAlert, { backgroundColor: '#0D948810', borderColor: '#0D948840' }]}
            onPress={() => router.push('/g8-calculator' as any)}
            activeOpacity={0.8}
          >
            <View style={styles.geriatricAlertLeft}>
              <View style={[styles.geriatricAlertIcon, { backgroundColor: '#0D9488' }]}>
                <Ionicons name="checkbox-outline" size={15} color="#FFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.geriatricAlertTitle, { color: '#0D9488', fontFamily: 'Inter-Bold' }]}>
                  {t('result.geriatricAlertTitle')}
                </Text>
                <Text style={[styles.geriatricAlertSub, { color: '#0D9488BB', fontFamily: 'Inter-Regular' }]}>
                  {t('result.geriatricAlertSub')}
                </Text>
              </View>
            </View>
            <View style={[styles.geriatricAlertArrow, { backgroundColor: '#0D948820' }]}>
              <Ionicons name="chevron-forward" size={14} color="#0D9488" />
            </View>
          </TouchableOpacity>
        )}

        {result.additionalExams.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="search-outline" size={16} color={colors.warning} style={styles.sectionHeaderIcon} />
              <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
                {t('result.additionalExams')}
              </Text>
              <View style={[styles.countPill, { backgroundColor: colors.warning + '18' }]}>
                <Text style={[styles.countPillText, { color: colors.warning, fontFamily: 'Inter-SemiBold' }]}>
                  {result.additionalExams.length}
                </Text>
              </View>
            </View>

            {result.additionalExams.map((exam, i) => (
              <View
                key={i}
                style={[styles.examCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              >
                <View style={styles.examTop}>
                  <View style={[styles.examIconWrap, { backgroundColor: URGENCY_COLORS[exam.urgency] + '15' }]}>
                    <Ionicons name={CATEGORY_ICON[exam.category] as any} size={16} color={URGENCY_COLORS[exam.urgency]} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.examName, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                      {exam.name}
                    </Text>
                    <View style={[styles.urgencyMini, { backgroundColor: URGENCY_COLORS[exam.urgency] + '18' }]}>
                      <Text style={[styles.urgencyMiniText, { color: URGENCY_COLORS[exam.urgency], fontFamily: 'Inter-Medium' }]}>
                        {urgencyLabel(exam.urgency)}
                      </Text>
                    </View>
                  </View>
                </View>
                <Text style={[styles.examIndication, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {exam.indication}
                </Text>
              </View>
            ))}
          </View>
        )}

        {result.treatmentPlan.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="git-commit-outline" size={16} color={colors.primary} style={styles.sectionHeaderIcon} />
              <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
                {t('result.treatmentSequence')}
              </Text>
              <View style={[styles.countPill, { backgroundColor: colors.primary + '18' }]}>
                <Text style={[styles.countPillText, { color: colors.primary, fontFamily: 'Inter-SemiBold' }]}>
                  {result.treatmentPlan.length} {t('result.stepsLabel')}
                </Text>
              </View>
            </View>
            <Text style={{ color: colors.mutedForeground, fontFamily: 'Inter-Regular', fontSize: 12, lineHeight: 17, marginBottom: 10 }}>
              {t('result.sequenceNote')}
            </Text>

            {result.treatmentPlan.map((item, i) => {
              const typeColor = TREATMENT_TYPE_COLORS[item.type];
              const isFirst = i === 0;
              const isLast = i === result.treatmentPlan.length - 1;
              return (
                <View key={i} style={[styles.treatStep, isLast ? {} : { marginBottom: 0 }]}>
                  <View style={styles.stepLeft}>
                    <View style={[
                      styles.stepCircle,
                      isFirst
                        ? { backgroundColor: typeColor, borderColor: typeColor }
                        : { backgroundColor: colors.background, borderColor: typeColor + '90' },
                    ]}>
                      <Text style={[styles.stepNum, { color: isFirst ? '#fff' : typeColor, fontFamily: 'Inter-Bold' }]}>
                        {i + 1}
                      </Text>
                    </View>
                    {!isLast && (
                      <View style={[styles.stepLine, { backgroundColor: colors.border }]} />
                    )}
                  </View>

                  <View style={[
                    styles.treatCard,
                    {
                      backgroundColor: colors.card,
                      borderColor: isFirst ? typeColor + '55' : colors.border,
                      borderWidth: isFirst ? 1.5 : 1,
                      marginBottom: isLast ? 0 : 14,
                    },
                  ]}>
                    {isFirst && (
                      <View style={[styles.priorityBanner, { backgroundColor: typeColor + '12', borderBottomColor: typeColor + '25' }]}>
                        <View style={[styles.priorityDot, { backgroundColor: typeColor }]} />
                        <Text style={[styles.priorityText, { color: typeColor, fontFamily: 'Inter-SemiBold' }]}>
                          {t('result.priorityLabel')}
                        </Text>
                      </View>
                    )}
                    {!isFirst && (
                      <View style={[styles.sequenceBanner, { backgroundColor: colors.muted, borderBottomColor: colors.border }]}>
                        <Text style={[styles.sequenceText, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
                          {t('result.stepPrefix')} {i + 1}
                        </Text>
                      </View>
                    )}
                    <View style={[styles.treatHeader, { backgroundColor: typeColor + '10', borderBottomColor: colors.border }]}>
                      <View style={[styles.treatIconWrap, { backgroundColor: typeColor + '20' }]}>
                        <Ionicons name={TREAT_ICON[item.type]} size={14} color={typeColor} />
                      </View>
                      <View>
                        <Text style={[styles.treatType, { color: typeColor, fontFamily: 'Inter-Medium' }]}>
                          {treatTypeLabels[item.type]}
                        </Text>
                        <Text style={[styles.treatTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                          {item.title}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.treatDetails}>
                      {item.details.map((d, di) => (
                        <View key={di} style={styles.detailRow}>
                          <View style={[styles.detailBullet, { backgroundColor: typeColor }]} />
                          <Text style={[styles.detailText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                            {d}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {result.followUpSchedule && result.followUpSchedule.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="calendar-outline" size={16} color="#3B82F6" style={styles.sectionHeaderIcon} />
              <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
                {t('result.followupTitle')}
              </Text>
            </View>

            <View style={[styles.followupToggle, { backgroundColor: colors.muted }]}>
              <TouchableOpacity
                style={[styles.toggleBtn, followupView === 'doctor' && { backgroundColor: colors.card, shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 4, shadowOffset: { width: 0, height: 1 }, elevation: 2 }]}
                onPress={() => setFollowupView('doctor')}
                activeOpacity={0.8}
              >
                <Ionicons name="person-circle-outline" size={13} color={followupView === 'doctor' ? colors.primary : colors.mutedForeground} style={{ marginRight: 5 }} />
                <Text style={[styles.toggleBtnText, { color: followupView === 'doctor' ? colors.primary : colors.mutedForeground, fontFamily: followupView === 'doctor' ? 'Inter-SemiBold' : 'Inter-Regular' }]}>
                  {t('result.doctorView')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.toggleBtn, followupView === 'patient' && { backgroundColor: colors.card, shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 4, shadowOffset: { width: 0, height: 1 }, elevation: 2 }]}
                onPress={() => setFollowupView('patient')}
                activeOpacity={0.8}
              >
                <Ionicons name="heart-outline" size={13} color={followupView === 'patient' ? '#EC4899' : colors.mutedForeground} style={{ marginRight: 5 }} />
                <Text style={[styles.toggleBtnText, { color: followupView === 'patient' ? '#EC4899' : colors.mutedForeground, fontFamily: followupView === 'patient' ? 'Inter-SemiBold' : 'Inter-Regular' }]}>
                  {t('result.patientView')}
                </Text>
              </TouchableOpacity>
            </View>

            {result.followUpSchedule.map((period, i) => {
              const phaseColor = PHASE_COLORS[period.phase];
              const items = followupView === 'doctor' ? period.doctorTasks : period.patientAlerts;
              return (
                <View key={i} style={[styles.followupPeriod, { backgroundColor: colors.card, borderColor: colors.border, marginBottom: 10 }]}>
                  <View style={[styles.followupPeriodHeader, { borderBottomColor: colors.border, backgroundColor: phaseColor + '0D' }]}>
                    <View style={[styles.followupPhaseDot, { backgroundColor: phaseColor }]} />
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.followupPeriodTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
                        {period.period}
                      </Text>
                      <Text style={[styles.followupInterval, { color: phaseColor, fontFamily: 'Inter-Medium' }]}>
                        {period.interval}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.followupPeriodBody}>
                    {items.map((task, ti) => (
                      <View key={ti} style={[styles.followupRow, ti < items.length - 1 && { marginBottom: 8 }]}>
                        <View style={[styles.followupRowDot, { backgroundColor: followupView === 'doctor' ? colors.primary : '#EC4899' }]} />
                        <Text style={[styles.followupRowText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                          {task}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {result.notes.length > 0 && (
          <View style={[styles.notesBox, { backgroundColor: colors.info + '10', borderColor: colors.info + '30', borderWidth: 1 }]}>
            <View style={styles.notesHeader}>
              <Ionicons name="information-circle-outline" size={14} color={colors.info} style={styles.notesHeaderIcon} />
              <Text style={[styles.notesTitle, { color: colors.info, fontFamily: 'Inter-SemiBold' }]}>
                {t('result.clinicalNotes')}
              </Text>
            </View>
            {result.notes.map((n, i) => (
              <Text key={i} style={[styles.noteText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                • {n}
              </Text>
            ))}
          </View>
        )}

        <View style={[styles.refBox, { backgroundColor: colors.muted, borderRadius: 12 }]}>
          <Ionicons name="book-outline" size={12} color={colors.mutedForeground} style={styles.refBoxIcon} />
          <Text style={[styles.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {result.reference}
            {'\n'}
            {t('result.recomputedNote').replace('{0}', APP_VERSION)}
          </Text>
        </View>

        {currentCase && hasNeoadjuvantInPlan(result) && (
          <TouchableOpacity
            style={[styles.neoadjBtn, { backgroundColor: colors.accent }]}
            onPress={() =>
              router.push({
                pathname: '/neoadjuvant-response',
                params: { caseId: currentCase.id },
              })
            }
            activeOpacity={0.85}
          >
            <Ionicons name="refresh-outline" size={18} color="#FFFFFF" style={styles.neoadjBtnIcon} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.neoadjBtnTitle, { fontFamily: 'Inter-SemiBold' }]}>
                {t('result.neoadjTitle')}
              </Text>
              <Text style={[styles.neoadjBtnSub, { fontFamily: 'Inter-Regular' }]}>
                {t('result.neoadjSub')}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="rgba(255,255,255,0.75)" style={styles.neoadjChevron} />
          </TouchableOpacity>
        )}

        {Platform.OS === 'web' && currentCase && (
          <>
            <TouchableOpacity
              style={[styles.exportBtn, { borderColor: colors.primary, backgroundColor: colors.primary + '12', marginBottom: 8 }]}
              onPress={async () => {
                if (!currentCase) return;
                setExporting(true);
                try {
                  await exportCaseAsPDF(currentCase, result, t);
                } finally {
                  setExporting(false);
                }
              }}
              activeOpacity={0.8}
              disabled={exporting}
            >
              <Ionicons name="download-outline" size={17} color={colors.primary} style={{ marginRight: 9 }} />
              <Text style={[styles.exportBtnText, { color: colors.primary, fontFamily: 'Inter-SemiBold' }]}>
                {exporting ? t('result.exporting') : t('result.exportPDF')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.exportBtn, { borderColor: '#1A7B6E', backgroundColor: '#1A7B6E' + '10', marginBottom: 12 }]}
              onPress={async () => {
                if (!currentCase) return;
                setExporting(true);
                try {
                  await exportRCPAsPDF(currentCase, result, t);
                } finally {
                  setExporting(false);
                }
              }}
              activeOpacity={0.8}
              disabled={exporting}
            >
              <Ionicons name="airplane-outline" size={17} color="#1A7B6E" style={{ marginRight: 9 }} />
              <Text style={[styles.exportBtnText, { color: '#1A7B6E', fontFamily: 'Inter-SemiBold' }]}>
                {exporting ? t('result.exporting') : t('result.exportRCP')}
              </Text>
            </TouchableOpacity>
          </>
        )}

        {Platform.OS !== 'web' && currentCase && (
          <TouchableOpacity
            style={[styles.exportBtn, { borderColor: colors.primary, backgroundColor: colors.primary + '12', marginBottom: 12 }]}
            onPress={async () => {
              if (!currentCase) return;
              setSharing(true);
              try {
                await shareCase(currentCase, result, t);
              } finally {
                setSharing(false);
              }
            }}
            activeOpacity={0.8}
            disabled={sharing}
          >
            <Ionicons name="share-social-outline" size={17} color={colors.primary} style={{ marginRight: 9 }} />
            <Text style={[styles.exportBtnText, { color: colors.primary, fontFamily: 'Inter-SemiBold' }]}>
              {sharing ? t('result.sharing') : t('result.shareReport')}
            </Text>
          </TouchableOpacity>
        )}

        {currentCase && (
          <View style={[styles.notesEditor, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }]}>
            <View style={styles.notesEditorHeader}>
              <Ionicons name="create-outline" size={14} color={colors.primary} style={{ marginRight: 6 }} />
              <Text style={[styles.notesEditorTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                {t('result.clinicalNotes')}
              </Text>
            </View>
            <TextInput
              style={[
                styles.notesInput,
                {
                  color: colors.text,
                  fontFamily: 'Inter-Regular',
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                },
              ]}
              multiline
              numberOfLines={3}
              placeholder={t('result.notesPlaceholder')}
              placeholderTextColor={colors.mutedForeground}
              value={noteDraft}
              onChangeText={setNoteDraft}
              textAlignVertical="top"
            />
            <TouchableOpacity
              style={[styles.notesSaveBtn, { backgroundColor: colors.primary }]}
              onPress={async () => {
                await updateCaseNotes(currentCase.id, noteDraft.trim());
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              }}
              activeOpacity={0.85}
            >
              <Ionicons name="checkmark-outline" size={14} color="#FFFFFF" style={{ marginRight: 6 }} />
              <Text style={[styles.notesSaveText, { fontFamily: 'Inter-SemiBold' }]}>
                {t('result.saveNote')}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity
          style={[styles.newBtn, { backgroundColor: colors.primary }]}
          onPress={() => router.push('/assessment')}
          activeOpacity={0.85}
        >
          <Ionicons name="add-circle-outline" size={18} color="#FFFFFF" style={styles.newBtnIcon} />
          <Text style={[styles.newBtnText, { fontFamily: 'Inter-SemiBold' }]}>
            {t('result.newAssessment')}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const TREAT_ICON: Record<string, any> = {
  surgery: 'cut-outline',
  chemo: 'water-outline',
  radio: 'radio',
  hormone: 'thermometer-outline',
  targeted: 'locate-outline',
  immuno: 'shield',
  supportive: 'heart',
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16 },
  loading: { fontSize: 16 },
  summaryCard: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 16 },
  summaryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  patientRef: { fontSize: 20, letterSpacing: -0.3 },
  summaryDate: { fontSize: 12, marginTop: 2 },
  urgencyBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  urgencyDot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  urgencyText: { fontSize: 12 },
  subtypeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  subtypeDot: { width: 14, height: 14, borderRadius: 7, marginRight: 12 },
  subtypeLabel: { fontSize: 16 },
  stageText: { fontSize: 12, marginTop: 2 },
  managementBox: { marginBottom: 12 },
  managementTitle: { fontSize: 12, letterSpacing: 0.5, marginBottom: 6 },
  managementText: { fontSize: 14, lineHeight: 20 },
  followupText: { fontSize: 12, lineHeight: 18, marginTop: 4 },
  brcaBanner: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  brcaBannerLeft: { flexDirection: 'row', alignItems: 'center' },
  brcaBannerIconWrap: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  brcaBannerTitle: { fontSize: 13 },
  brcaBannerSub: { fontSize: 11, marginTop: 1 },
  youngRiskBanner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  youngRiskLeft: { flexDirection: 'row', alignItems: 'center' },
  youngRiskIconWrap: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  youngRiskTitle: { fontSize: 13 },
  youngRiskSub: { fontSize: 11, marginTop: 1 },
  rcpBanner: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 10, borderWidth: 1 },
  rcpBannerIcon: { marginRight: 8 },
  rcpText: { fontSize: 13 },
  geriatricAlert: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, borderWidth: 1.5, padding: 12, marginBottom: 16 },
  geriatricAlertLeft: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  geriatricAlertIcon: { width: 32, height: 32, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginRight: 10, flexShrink: 0 },
  geriatricAlertTitle: { fontSize: 12 },
  geriatricAlertSub: { fontSize: 10, lineHeight: 15, marginTop: 2 },
  geriatricAlertArrow: { width: 26, height: 26, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  section: { marginBottom: 16 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  sectionHeaderIcon: { marginRight: 8 },
  sectionTitle: { fontSize: 17, flex: 1 },
  countPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 },
  countPillText: { fontSize: 12 },
  examCard: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 10 },
  examTop: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  examIconWrap: { width: 34, height: 34, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginTop: 2, marginRight: 10 },
  examName: { fontSize: 14, flex: 1 },
  urgencyMini: { marginTop: 4, alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  urgencyMiniText: { fontSize: 10 },
  examIndication: { fontSize: 12, lineHeight: 18 },
  treatStep: { flexDirection: 'row', alignItems: 'stretch' },
  stepLeft: { alignItems: 'center', width: 36, marginRight: 10 },
  stepCircle: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', borderWidth: 2 },
  stepNum: { fontSize: 13 },
  stepLine: { width: 2, flex: 1, minHeight: 16, marginTop: 4 },
  priorityBanner: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 7, borderBottomWidth: 1 },
  priorityDot: { width: 6, height: 6, borderRadius: 3, marginRight: 7 },
  priorityText: { fontSize: 11, letterSpacing: 0.5 },
  sequenceBanner: { paddingHorizontal: 12, paddingVertical: 6, borderBottomWidth: 1 },
  sequenceText: { fontSize: 11, letterSpacing: 0.3 },
  treatCard: { flex: 1, borderRadius: 14, borderWidth: 1, overflow: 'hidden' },
  treatHeader: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderBottomWidth: 1 },
  treatIconWrap: { width: 30, height: 30, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginTop: 1, marginRight: 10 },
  treatType: { fontSize: 11, letterSpacing: 0.3 },
  treatTitle: { fontSize: 14, marginTop: 1 },
  treatDetails: { padding: 12 },
  detailRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  detailBullet: { width: 5, height: 5, borderRadius: 2.5, marginTop: 6, marginRight: 10 },
  detailText: { flex: 1, fontSize: 13, lineHeight: 19 },
  followupToggle: { flexDirection: 'row', padding: 4, borderRadius: 12, marginBottom: 12 },
  toggleBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 9, borderRadius: 9 },
  toggleBtnText: { fontSize: 14 },
  followupPeriod: { borderRadius: 14, borderWidth: 1, overflow: 'hidden' },
  followupPeriodHeader: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1 },
  followupPhaseDot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  followupPeriodTitle: { fontSize: 14 },
  followupInterval: { fontSize: 11, marginTop: 2 },
  followupPeriodBody: { padding: 12 },
  followupRow: { flexDirection: 'row', alignItems: 'flex-start' },
  followupRowDot: { width: 5, height: 5, borderRadius: 2.5, marginTop: 7, marginRight: 9, flexShrink: 0 },
  followupRowText: { flex: 1, fontSize: 12, lineHeight: 19 },
  notesBox: { padding: 14, borderRadius: 14, marginBottom: 16 },
  notesHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  notesHeaderIcon: { marginRight: 6 },
  notesTitle: { fontSize: 13 },
  noteText: { fontSize: 12, lineHeight: 19, marginBottom: 4 },
  notesEditor: { borderRadius: 14, padding: 14, marginBottom: 16 },
  notesEditorHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  notesEditorTitle: { fontSize: 13, letterSpacing: 0.2 },
  notesInput: { borderRadius: 10, borderWidth: 1, padding: 10, fontSize: 13, lineHeight: 18, minHeight: 72, textAlignVertical: 'top' as any },
  notesSaveBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 10, paddingVertical: 10, borderRadius: 10 },
  notesSaveText: { color: '#FFFFFF', fontSize: 13, letterSpacing: 0.2 },
  refBox: { flexDirection: 'row', padding: 12, alignItems: 'flex-start', marginBottom: 16 },
  refBoxIcon: { marginRight: 8 },
  refText: { flex: 1, fontSize: 10, lineHeight: 16 },
  neoadjBtn: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 14, marginBottom: 16 },
  neoadjBtnIcon: { marginRight: 12 },
  neoadjBtnTitle: { color: '#FFFFFF', fontSize: 15 },
  neoadjBtnSub: { color: 'rgba(255,255,255,0.75)', fontSize: 12, marginTop: 2 },
  neoadjChevron: { marginLeft: 4 },
  exportBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  exportBtnText: { fontSize: 15 },
  newBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 14 },
  newBtnIcon: { marginRight: 8 },
  newBtnText: { color: '#FFFFFF', fontSize: 16 },
});
