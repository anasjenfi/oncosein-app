import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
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
import { usePatient } from '@/context/PatientContext';
import { OptionSelector } from '@/components/OptionSelector';
import {
  computeNeoadjuvantAdjuvantPlan,
  getMolecularSubtype,
  MOLECULAR_SUBTYPE_LABEL_KEYS,
  TREATMENT_TYPE_COLORS,
  TREATMENT_TYPE_LABEL_KEYS,
} from '@/constants/clinical';
import type {
  BRCAStatus,
  NeoadjuvantAdjuvantResult,
  NeoadjuvantResponseData,
  PathologicalResponse,
  RCBClass,
  SurgeryType,
  YpNStage,
  YpTStage,
} from '@/constants/clinical';

const TREAT_ICON: Record<string, any> = {
  surgery: 'cut-outline',
  chemo: 'water-outline',
  radio: 'radio',
  hormone: 'thermometer-outline',
  targeted: 'locate-outline',
  immuno: 'shield',
  supportive: 'heart',
};

export default function NeoadjuvantResponseScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { caseId } = useLocalSearchParams<{ caseId: string }>();
  const { savedCases, updateCaseNeoadjuvantResult } = usePatient();
  const scrollRef = useRef<ScrollView>(null);

  const currentCase = caseId === 'latest' ? savedCases[0] : savedCases.find((c) => c.id === caseId);
  const originalData = currentCase?.data;
  const subtype = originalData ? getMolecularSubtype(originalData) : null;
  const isTN = subtype === 'triple_negative';
  const isHER2pos = subtype === 'her2_enriched' || subtype === 'luminal_b_her2_pos';

  const [surgeryType, setSurgeryType] = useState<SurgeryType | null>(null);
  const [pathResponse, setPathResponse] = useState<PathologicalResponse | null>(null);
  const [ypT, setYpT] = useState<YpTStage | null>(null);
  const [ypN, setYpN] = useState<YpNStage | null>(null);
  const [rcbClass, setRcbClass] = useState<RCBClass | null>(null);
  const [pembrolizumabGiven, setPembrolizumabGiven] = useState<boolean | null>(null);
  const [pertuzumabGiven, setPertuzumabGiven] = useState<boolean | null>(null);
  const [brcaStatus, setBrcaStatus] = useState<BRCAStatus>('unknown');
  const [result, setResult] = useState<NeoadjuvantAdjuvantResult | null>(null);

  const hasResidual = pathResponse === 'residual';
  const canSubmit =
    surgeryType !== null &&
    pathResponse !== null &&
    (!hasResidual || (ypT !== null && ypN !== null)) &&
    (!isTN || (isTN && pembrolizumabGiven !== null)) &&
    (!isHER2pos || (isHER2pos && pertuzumabGiven !== null));

  const handleGenerate = () => {
    if (!originalData || !surgeryType || !pathResponse) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const responseData: NeoadjuvantResponseData = {
      surgeryType,
      pathResponse,
      ypT: hasResidual ? ypT : 'ypT0',
      ypN: hasResidual ? ypN : 'ypN0',
      rcbClass: isTN && hasResidual ? rcbClass : null,
      pembrolizumabGiven: pembrolizumabGiven ?? false,
      pertuzumabGiven: pertuzumabGiven ?? false,
      brcaStatus,
    };
    const computed = computeNeoadjuvantAdjuvantPlan(t, originalData, responseData);
    setResult(computed);
    if (currentCase) {
      updateCaseNeoadjuvantResult(currentCase.id, computed);
    }
    setTimeout(() => scrollRef.current?.scrollTo({ y: 0, animated: true }), 100);
  };

  if (!currentCase || !originalData) {
    return (
      <View style={[styles.root, { backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' }]}>
        <Text style={[{ color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('neoResponse.caseNotFound')}
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('toolScreens.neoScreenTitle'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.primary,
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text },
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={[styles.scroll, { paddingBottom: Platform.OS === 'web' ? 120 : insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.contextCard, { backgroundColor: colors.primary + '0F', borderColor: colors.primary + '30', borderWidth: 1 }]}>
          <View style={styles.contextRow}>
            <View style={[styles.contextDot, { backgroundColor: colors.primary }]} />
            <View>
              <Text style={[styles.contextRef, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                {currentCase.patientRef}
              </Text>
              {subtype && (
                <Text style={[styles.contextSubtype, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {t(MOLECULAR_SUBTYPE_LABEL_KEYS[subtype])} · {t('toolScreens.neoContextSub')}
                </Text>
              )}
            </View>
          </View>
          <Text style={[styles.contextDesc, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('toolScreens.neoContextDesc')}
          </Text>
        </View>

        {result && (
          <View style={styles.resultBlock}>
            <View style={[styles.responseBanner, { backgroundColor: result.responseColor + '15', borderColor: result.responseColor + '40', borderWidth: 1.5 }]}>
              <View style={[styles.responseIconWrap, { backgroundColor: result.responseColor + '20' }]}>
                <Ionicons
                  name={result.responseColor === '#22C55E' ? 'checkmark-circle-outline' : 'alert-circle-outline'}
                  size={22}
                  color={result.responseColor}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.responseLabel, { color: result.responseColor, fontFamily: 'Inter-Bold' }]}>
                  {result.responseLabel}
                </Text>
                <Text style={[styles.prognosisNote, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                  {result.prognosisNote}
                </Text>
              </View>
            </View>

            <View style={styles.resultSection}>
              <View style={styles.resultSectionHeader}>
                <Ionicons name="clipboard-outline" size={15} color={colors.primary} style={styles.resultSectionHeaderIcon} />
                <Text style={[styles.resultSectionTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
                  {t('toolScreens.neoAdjuvantPlan')}
                </Text>
              </View>
              {result.adjuvantPlan.map((item, i) => {
                const typeColor = TREATMENT_TYPE_COLORS[item.type];
                return (
                  <View key={i} style={[styles.treatCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                    <View style={[styles.treatHeader, { backgroundColor: typeColor + '10', borderBottomColor: colors.border }]}>
                      <View style={[styles.treatIconWrap, { backgroundColor: typeColor + '20' }]}>
                        <Ionicons name={TREAT_ICON[item.type]} size={14} color={typeColor} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.treatType, { color: typeColor, fontFamily: 'Inter-Medium' }]}>
                          {t(TREATMENT_TYPE_LABEL_KEYS[item.type])}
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
                );
              })}
            </View>

            <View style={[styles.radioCard, { backgroundColor: colors.warning + '0F', borderColor: colors.warning + '35', borderWidth: 1 }]}>
              <View style={styles.radioCardHeader}>
                <Ionicons name="radio-outline" size={15} color={colors.warning} style={styles.radioCardHeaderIcon} />
                <Text style={[styles.radioTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                  {t('toolScreens.neoRadiotherapy')}
                </Text>
              </View>
              <Text style={[styles.radioText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                {result.radiotherapyGuidance}
              </Text>
            </View>

            <View style={[styles.monitorCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.monitorHeader}>
                <Ionicons name="pulse-outline" size={15} color={colors.info} style={styles.monitorHeaderIcon} />
                <Text style={[styles.monitorTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                  {t('toolScreens.neoSurveillance')}
                </Text>
              </View>
              {result.monitoring.map((m, i) => (
                <View key={i} style={styles.monitorRow}>
                  <View style={[styles.monitorDot, { backgroundColor: colors.info }]} />
                  <Text style={[styles.monitorText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                    {m}
                  </Text>
                </View>
              ))}
            </View>

            {result.notes.length > 0 && (
              <View style={[styles.notesBox, { backgroundColor: colors.info + '10', borderColor: colors.info + '30', borderWidth: 1 }]}>
                <View style={styles.notesHeader}>
                  <Ionicons name="information-circle-outline" size={13} color={colors.info} style={styles.notesHeaderIcon} />
                  <Text style={[styles.notesTitle, { color: colors.info, fontFamily: 'Inter-SemiBold' }]}>
                    {t('toolScreens.neoClinicalNotes')}
                  </Text>
                </View>
                {result.notes.map((n, i) => (
                  <Text key={i} style={[styles.noteText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                    • {n}
                  </Text>
                ))}
              </View>
            )}

            <View style={[styles.refBox, { backgroundColor: colors.muted }]}>
              <Ionicons name="book-outline" size={11} color={colors.mutedForeground} style={styles.refBoxIcon} />
              <Text style={[styles.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {result.reference}
              </Text>
            </View>

            <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
            <Text style={[styles.modifyPrompt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('toolScreens.neoModifyPrompt')}
            </Text>
          </View>
        )}

        <Text style={[styles.formTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
          {result ? t('toolScreens.neoFormTitleRecalc') : t('toolScreens.neoFormTitle')}
        </Text>

        <View style={styles.form}>
          <OptionSelector
            label={t('toolScreens.neoSurgeryLabel')}
            required
            value={surgeryType}
            onChange={(v) => setSurgeryType(v as SurgeryType)}
            columns={2}
            style={{ marginBottom: 20 }}
            options={[
              { value: 'conservative', label: t('neoResponse.surgeryConservative'), sublabel: t('neoResponse.surgeryConservativeSub') },
              { value: 'mastectomy', label: t('neoResponse.surgeryMastectomy'), sublabel: t('neoResponse.surgeryMastectomySub') },
            ]}
          />

          <OptionSelector
            label={t('toolScreens.neoPathResponse')}
            required
            value={pathResponse}
            onChange={(v) => {
              setPathResponse(v as PathologicalResponse);
              if (v === 'pcr') { setYpT(null); setYpN(null); setRcbClass(null); }
            }}
            columns={2}
            style={{ marginBottom: 20 }}
            options={[
              { value: 'pcr', label: t('neoResponse.pathPcr'), sublabel: 'ypT0/Tis ypN0', color: '#22C55E' },
              { value: 'residual', label: t('neoResponse.pathResidual'), sublabel: t('neoResponse.pathResidualSub'), color: '#EF4444' },
            ]}
          />

          {hasResidual && (
            <>
              <OptionSelector
                label={t('toolScreens.neoYpT')}
                required
                value={ypT}
                onChange={(v) => setYpT(v as YpTStage)}
                columns={3}
                style={{ marginBottom: 20 }}
                options={[
                  { value: 'ypT0', label: 'ypT0', sublabel: t('neoResponse.ypT0Sub') },
                  { value: 'ypT1', label: 'ypT1', sublabel: '≤ 2 cm' },
                  { value: 'ypT2', label: 'ypT2', sublabel: '2–5 cm', color: '#F59E0B' },
                  { value: 'ypT3', label: 'ypT3', sublabel: '> 5 cm', color: '#F97316' },
                  { value: 'ypT4', label: 'ypT4', sublabel: t('neoResponse.ypT4Sub'), color: '#EF4444' },
                ]}
              />
              <OptionSelector
                label={t('toolScreens.neoYpN')}
                required
                value={ypN}
                onChange={(v) => setYpN(v as YpNStage)}
                columns={2}
                style={{ marginBottom: 20 }}
                options={[
                  { value: 'ypN0', label: 'ypN0', sublabel: t('neoResponse.ypN0Sub') },
                  { value: 'ypN1', label: 'ypN1', sublabel: t('neoResponse.ypN1Sub'), color: '#F59E0B' },
                  { value: 'ypN2', label: 'ypN2', sublabel: t('neoResponse.ypN2Sub'), color: '#F97316' },
                  { value: 'ypN3', label: 'ypN3', sublabel: t('neoResponse.ypN3Sub'), color: '#EF4444' },
                ]}
              />
              {isTN && (
                <OptionSelector
                  label={t('toolScreens.neoRCB')}
                  value={rcbClass}
                  onChange={(v) => setRcbClass(v as RCBClass)}
                  columns={3}
                  style={{ marginBottom: 20 }}
                  options={[
                    { value: 'rcb1', label: 'RCB I', sublabel: t('neoResponse.rcb1Sub'), color: '#F59E0B' },
                    { value: 'rcb2', label: 'RCB II', sublabel: t('neoResponse.rcb2Sub'), color: '#F97316' },
                    { value: 'rcb3', label: 'RCB III', sublabel: t('neoResponse.rcb3Sub'), color: '#EF4444' },
                  ]}
                />
              )}
            </>
          )}

          {isTN && (
            <OptionSelector
              label={t('toolScreens.neoPembrolizumab')}
              required
              value={pembrolizumabGiven === null ? null : pembrolizumabGiven ? 'yes' : 'no'}
              onChange={(v) => setPembrolizumabGiven(v === 'yes')}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'no', label: t('common.no'), sublabel: t('neoResponse.pembroNoSub') },
                { value: 'yes', label: t('common.yes'), sublabel: 'KEYNOTE-522', color: '#06B6D4' },
              ]}
            />
          )}

          {isHER2pos && (
            <OptionSelector
              label={t('toolScreens.neoPertuzumab')}
              required
              value={pertuzumabGiven === null ? null : pertuzumabGiven ? 'yes' : 'no'}
              onChange={(v) => setPertuzumabGiven(v === 'yes')}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'no', label: t('common.no'), sublabel: t('neoResponse.pertuNoSub') },
                { value: 'yes', label: t('common.yes'), sublabel: t('neoResponse.pertuYesSub'), color: '#3B82F6' },
              ]}
            />
          )}

          <OptionSelector
            label={t('toolScreens.neoBRCA')}
            value={brcaStatus}
            onChange={(v) => setBrcaStatus(v as BRCAStatus)}
            columns={3}
            options={[
              { value: 'negative', label: t('neoResponse.brcaNegative'), sublabel: 'BRCA−', color: '#22C55E' },
              { value: 'positive', label: t('neoResponse.brcaPositive'), sublabel: 'BRCA+', color: '#EF4444' },
              { value: 'unknown', label: t('neoResponse.brcaUnknown'), sublabel: t('neoResponse.brcaUnknownSub') },
            ]}
          />
        </View>

        <TouchableOpacity
          style={[
            styles.generateBtn,
            { backgroundColor: canSubmit ? colors.primary : colors.muted },
          ]}
          onPress={handleGenerate}
          disabled={!canSubmit}
          activeOpacity={0.85}
        >
          <Ionicons
            name="checkmark-circle-outline"
            size={18}
            color={canSubmit ? '#FFFFFF' : colors.mutedForeground}
            style={styles.generateBtnIcon}
          />
          <Text
            style={[
              styles.generateBtnText,
              {
                color: canSubmit ? '#FFFFFF' : colors.mutedForeground,
                fontFamily: 'Inter-SemiBold',
              },
            ]}
          >
            {result ? t('toolScreens.neoRecalcBtn') : t('toolScreens.neoGenerateBtn')}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16 },
  contextCard: { borderRadius: 14, padding: 14, marginBottom: 18 },
  contextRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  contextDot: { width: 12, height: 12, borderRadius: 6, marginRight: 10 },
  contextRef: { fontSize: 15 },
  contextSubtype: { fontSize: 12, marginTop: 2 },
  contextDesc: { fontSize: 12, lineHeight: 18 },
  resultBlock: { marginBottom: 18 },
  responseBanner: { flexDirection: 'row', alignItems: 'flex-start', padding: 14, borderRadius: 14, marginBottom: 14 },
  responseIconWrap: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginTop: 2, marginRight: 12 },
  responseLabel: { fontSize: 16 },
  prognosisNote: { fontSize: 12, lineHeight: 18, marginTop: 4 },
  resultSection: { marginBottom: 14 },
  resultSectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  resultSectionHeaderIcon: { marginRight: 8 },
  resultSectionTitle: { fontSize: 17 },
  treatCard: { borderRadius: 14, borderWidth: 1, overflow: 'hidden', marginBottom: 10 },
  treatHeader: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderBottomWidth: 1 },
  treatIconWrap: { width: 30, height: 30, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginTop: 1, marginRight: 10 },
  treatType: { fontSize: 11 },
  treatTitle: { fontSize: 14, marginTop: 1 },
  treatDetails: { padding: 12 },
  detailRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  detailBullet: { width: 5, height: 5, borderRadius: 2.5, marginTop: 6, marginRight: 10 },
  detailText: { flex: 1, fontSize: 13, lineHeight: 19 },
  radioCard: { borderRadius: 14, padding: 14, marginBottom: 14 },
  radioCardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  radioCardHeaderIcon: { marginRight: 8 },
  radioTitle: { fontSize: 14 },
  radioText: { fontSize: 12, lineHeight: 18 },
  monitorCard: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 14 },
  monitorHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  monitorHeaderIcon: { marginRight: 8 },
  monitorTitle: { fontSize: 14 },
  monitorRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6 },
  monitorDot: { width: 5, height: 5, borderRadius: 2.5, marginTop: 6, marginRight: 8 },
  monitorText: { flex: 1, fontSize: 12, lineHeight: 18 },
  notesBox: { borderRadius: 14, padding: 12, marginBottom: 14 },
  notesHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  notesHeaderIcon: { marginRight: 6 },
  notesTitle: { fontSize: 13 },
  noteText: { fontSize: 12, lineHeight: 18, marginBottom: 4 },
  refBox: { borderRadius: 12, padding: 10, flexDirection: 'row', marginBottom: 14 },
  refBoxIcon: { marginRight: 6 },
  refText: { flex: 1, fontSize: 10, lineHeight: 16 },
  dividerLine: { height: 1, marginBottom: 14 },
  modifyPrompt: { fontSize: 12, textAlign: 'center' },
  formTitle: { fontSize: 20, letterSpacing: -0.3, marginBottom: 18 },
  form: {},
  generateBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 15, borderRadius: 14, marginTop: 4 },
  generateBtnIcon: { marginRight: 8 },
  generateBtnText: { fontSize: 16 },
});
