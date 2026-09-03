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

const STEPS = ['Patiente', 'Imagerie', 'Anapath.', 'Staging'];

const NEED_ANAPATH_BIRADS: BiRads[] = ['4A', '4B', '4C', '5', '6'];

const BIRADS_OPTIONS: { value: BiRads; label: string; sublabel: string }[] = [
  { value: '0', label: 'ACR 0', sublabel: 'Incomplet' },
  { value: '1', label: 'ACR 1', sublabel: 'Normal' },
  { value: '2', label: 'ACR 2', sublabel: 'Bénin' },
  { value: '3', label: 'ACR 3', sublabel: 'Probab. bénin' },
  { value: '4A', label: 'ACR 4A', sublabel: 'Suspect faible' },
  { value: '4B', label: 'ACR 4B', sublabel: 'Suspect inter.' },
  { value: '4C', label: 'ACR 4C', sublabel: 'Suspect fort' },
  { value: '5', label: 'ACR 5', sublabel: '≥95% malin' },
  { value: '6', label: 'ACR 6', sublabel: 'Prouvé malin' },
];

const HISTOTYPE_OPTIONS: { value: Histotype; label: string; sublabel?: string }[] = [
  { value: 'cci', label: 'Carcinome canalaire invasif', sublabel: 'CCI — type le plus fréquent' },
  { value: 'cli', label: 'Carcinome lobulaire invasif', sublabel: 'CLI — IRM recommandée' },
  { value: 'dcis', label: 'Carcinome in situ (CCIS)', sublabel: 'Non invasif' },
  { value: 'lcis', label: 'Carcinome lobulaire in situ', sublabel: 'Lésion à risque' },
  { value: 'other_invasive', label: 'Autre carcinome invasif', sublabel: 'Mucineux, tubuleux…' },
];

const initialData = (): AssessmentData => ({
  patientAge: 0,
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
  const { saveCase } = usePatient();

  const [step, setStep] = useState(0);
  const [data, setData] = useState<AssessmentData>(initialData());
  const [ageText, setAgeText] = useState('');

  const needsAnapath = NEED_ANAPATH_BIRADS.includes(data.birads);
  const maxStep = needsAnapath ? 3 : 1;

  const set = <K extends keyof AssessmentData>(key: K, val: AssessmentData[K]) => {
    setData((prev) => ({ ...prev, [key]: val }));
  };

  const canAdvance = (): boolean => {
    if (step === 0) return ageText.length > 0 && Number(ageText) > 0 && data.menoStatus !== 'unknown';
    if (step === 1) return data.birads !== null;
    if (step === 2) {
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
    const finalData: AssessmentData = { ...data, patientAge: age };
    const result = computeClinicalResult(finalData);
    const ref = `Patient #${Date.now().toString().slice(-5)}`;
    await saveCase(ref, finalData, result);
    router.replace({ pathname: '/result', params: { caseId: 'latest' } });
  };

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const visibleSteps = needsAnapath ? STEPS : ['Patiente', 'Imagerie'];

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      <Stack.Screen
        options={{
          title: 'Nouvelle évaluation',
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
              Informations patient
            </Text>

            <View style={styles.field}>
              <Text style={[styles.fieldLabel, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                Âge de la patiente <Text style={{ color: colors.accent }}>*</Text>
              </Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text, fontFamily: 'Inter-Regular' }]}
                placeholder="Ex: 45"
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
                    Patiente ≥ 65 ans — Évaluation Gériatrique Requise
                  </Text>
                  <Text style={[styles.geriatricBannerSub, { color: '#0D9488CC', fontFamily: 'Inter-Regular' }]}>
                    SIOG/ESMO Grade A · Score G8 ≤ 14/17 = EGS complète · Appuyer pour ouvrir le calculateur G8
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#0D9488" />
              </TouchableOpacity>
            )}

            <OptionSelector
              label="Statut ménopausique"
              required
              value={data.menoStatus}
              onChange={(v) => set('menoStatus', v as MenoStatus)}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'premenopausal', label: 'Préménopausée' },
                { value: 'postmenopausal', label: 'Postménopausée' },
              ]}
            />

            <OptionSelector
              label="Antécédents familiaux"
              value={data.familyHistory ? 'yes' : 'no'}
              onChange={(v) => set('familyHistory', v === 'yes')}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'no', label: 'Non', sublabel: 'Pas d\'ATCD connu' },
                { value: 'yes', label: 'Oui', sublabel: 'Cancer sein/ovaire familial', color: '#F59E0B' },
              ]}
            />

            <OptionSelector
              label="ATCD personnel de cancer du sein"
              value={data.personalHistory ? 'yes' : 'no'}
              onChange={(v) => set('personalHistory', v === 'yes')}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'no', label: 'Non' },
                { value: 'yes', label: 'Oui', color: '#EF4444' },
              ]}
            />

            <OptionSelector
              label="Statut BRCA (si disponible)"
              value={data.brcaStatus ?? 'unknown'}
              onChange={(v) => set('brcaStatus', v as BRCAStatus)}
              columns={3}
              options={[
                { value: 'unknown', label: 'Non testé', sublabel: 'Inconnu' },
                { value: 'negative', label: 'BRCA–', sublabel: 'Test négatif', color: '#22C55E' },
                { value: 'positive', label: 'BRCA+', sublabel: 'Muté', color: '#EF4444' },
              ]}
            />
          </View>
        )}

        {step === 1 && (
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
              Classification BI-RADS
            </Text>
            <Text style={[styles.stepDesc, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              Sélectionnez la classification BI-RADS du bilan d'imagerie mammaire (mammographie + échographie).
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
                  BI-RADS {data.birads} : pas de biopsie indiquée. Les recommandations de suivi seront générées directement.
                </Text>
              </View>
            )}

            {needsAnapath && (
              <View style={[styles.infoBox, { backgroundColor: colors.warning + '12', borderColor: colors.warning + '30', borderWidth: 1 }]}>
                <Ionicons name="alert-circle-outline" size={16} color={colors.warning} style={styles.infoBoxIcon} />
                <Text style={[styles.infoText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                  BI-RADS {data.birads} : biopsie indiquée. Veuillez compléter les données anatomopathologiques.
                </Text>
              </View>
            )}
          </View>
        )}

        {step === 2 && (
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
              Anatomopathologie
            </Text>

            <OptionSelector
              label="Type histologique"
              required
              value={data.histotype}
              onChange={(v) => set('histotype', v as Histotype)}
              columns={1}
              style={{ marginBottom: 20 }}
              options={HISTOTYPE_OPTIONS}
            />

            <OptionSelector
              label="Grade SBR"
              required
              value={data.gradeSBR}
              onChange={(v) => set('gradeSBR', Number(v) as GradeSBR)}
              columns={3}
              style={{ marginBottom: 20 }}
              options={[
                { value: 1, label: 'Grade I', sublabel: 'Bien diff.' },
                { value: 2, label: 'Grade II', sublabel: 'Moyen. diff.', color: '#F59E0B' },
                { value: 3, label: 'Grade III', sublabel: 'Peu diff.', color: '#EF4444' },
              ]}
            />

            <OptionSelector
              label="Récepteurs Estrogènes (RE)"
              required
              value={data.reStatus}
              onChange={(v) => set('reStatus', v as HormonalStatus)}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'positive', label: 'RE+', sublabel: 'Positif', color: '#22C55E' },
                { value: 'negative', label: 'RE−', sublabel: 'Négatif', color: '#EF4444' },
              ]}
            />

            <OptionSelector
              label="Récepteurs Progestérone (RP)"
              required
              value={data.rpStatus}
              onChange={(v) => set('rpStatus', v as HormonalStatus)}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'positive', label: 'RP+', sublabel: 'Positif', color: '#22C55E' },
                { value: 'negative', label: 'RP−', sublabel: 'Négatif', color: '#EF4444' },
              ]}
            />

            <OptionSelector
              label="Statut HER2 (IHC)"
              required
              value={data.her2Status}
              onChange={(v) => set('her2Status', v as Her2Status)}
              columns={3}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'negative', label: 'HER2−', sublabel: '0 ou 1+', color: '#22C55E' },
                { value: 'equivocal', label: 'Équivoque', sublabel: '2+ → FISH', color: '#F59E0B' },
                { value: 'positive', label: 'HER2+', sublabel: '3+', color: '#EF4444' },
              ]}
            />

            <OptionSelector
              label="Ki67"
              required
              value={data.ki67}
              onChange={(v) => set('ki67', v as Ki67Level)}
              columns={3}
              options={[
                { value: 'low', label: 'Bas', sublabel: '<14%', color: '#22C55E' },
                { value: 'intermediate', label: 'Interméd.', sublabel: '14-20%', color: '#F59E0B' },
                { value: 'high', label: 'Élevé', sublabel: '>20%', color: '#EF4444' },
              ]}
            />
          </View>
        )}

        {step === 3 && (
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
              Classification TNM
            </Text>
            <Text style={[styles.stepDesc, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              Selon l'examen clinique, l'imagerie et les résultats histologiques.
            </Text>

            <OptionSelector
              label="Taille tumorale (T)"
              required
              value={data.tStage}
              onChange={(v) => set('tStage', v as TStage)}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'T1', label: 'T1', sublabel: '≤ 2 cm' },
                { value: 'T2', label: 'T2', sublabel: '2 - 5 cm', color: '#F59E0B' },
                { value: 'T3', label: 'T3', sublabel: '> 5 cm', color: '#F97316' },
                { value: 'T4', label: 'T4', sublabel: 'Paroi / peau / inflamm.', color: '#EF4444' },
              ]}
            />

            <OptionSelector
              label="Ganglions axillaires (N)"
              required
              value={data.nStage}
              onChange={(v) => set('nStage', v as NStage)}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'N0', label: 'N0', sublabel: 'Aucun ganglion' },
                { value: 'N1', label: 'N1', sublabel: '1 à 3 ganglions', color: '#F59E0B' },
                { value: 'N2', label: 'N2', sublabel: '4 à 9 ganglions', color: '#F97316' },
                { value: 'N3', label: 'N3', sublabel: '≥10 / sus-clav.', color: '#EF4444' },
              ]}
            />

            <OptionSelector
              label="Métastases à distance (M)"
              required
              value={data.mStage}
              onChange={(v) => set('mStage', v as MStage)}
              columns={2}
              style={{ marginBottom: 20 }}
              options={[
                { value: 'M0', label: 'M0', sublabel: 'Pas de métastase' },
                { value: 'M1', label: 'M1', sublabel: 'Métastase à distance', color: '#EF4444' },
              ]}
            />

            {data.tStage && data.nStage && data.mStage && (() => {
              const t = data.tStage;
              const n = data.nStage;
              const m = data.mStage;
              let stage = '';
              let color = '#16A34A';
              let survie = '';
              if (m === 'M1') { stage = 'IV'; color = '#EF4444'; survie = '~28 %'; }
              else if (t === 'T4' && n === 'N3') { stage = 'IIIC'; color = '#F97316'; survie = '~40 %'; }
              else if (t === 'T4') { stage = 'IIIB'; color = '#F97316'; survie = '~46 %'; }
              else if (n === 'N3') { stage = 'IIIC'; color = '#F97316'; survie = '~40 %'; }
              else if (n === 'N2') { stage = 'IIIA'; color = '#F97316'; survie = '~57 %'; }
              else if (t === 'T3' && n === 'N1') { stage = 'IIIA'; color = '#F97316'; survie = '~57 %'; }
              else if ((t === 'T2' && n === 'N1') || (t === 'T3' && n === 'N0')) { stage = 'IIB'; color = '#F59E0B'; survie = '~72 %'; }
              else if ((t === 'T1' && n === 'N1') || (t === 'T2' && n === 'N0')) { stage = 'IIA'; color = '#F59E0B'; survie = '~81 %'; }
              else { stage = 'IA'; color = '#16A34A'; survie = '~99 %'; }
              return (
                <View style={[styles.stageBanner, { backgroundColor: color + '12', borderColor: color + '40' }]}>
                  <View style={[styles.stageBadge, { backgroundColor: color }]}>
                    <Text style={[styles.stageBadgeLabel, { fontFamily: 'Inter-SemiBold' }]}>STADE</Text>
                    <Text style={[styles.stageBadgeNum, { fontFamily: 'Inter-Bold' }]}>{stage}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.stageBannerTitle, { color, fontFamily: 'Inter-Bold' }]}>
                      Stade {stage} — AJCC 8e édition
                    </Text>
                    <Text style={[styles.stageBannerSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                      {t} · {n} · {m} · SG à 5 ans : {survie}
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
            {step === 0 ? 'Annuler' : 'Retour'}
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
            {step >= maxStep ? 'Générer le plan' : 'Suivant'}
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
