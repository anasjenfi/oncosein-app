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

type Option<T extends string> = { value: T; label: string };

function RadioGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  colors,
  accent,
}: {
  label: string;
  options: Option<T>[];
  value: T | null;
  onChange: (v: T) => void;
  colors: ReturnType<typeof useColors>;
  accent?: string;
}) {
  const a = accent ?? colors.primary;
  return (
    <View style={{ marginBottom: 18 }}>
      <Text style={[rg.label, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>
        {label}
      </Text>
      <View style={rg.row}>
        {options.map((o) => {
          const sel = value === o.value;
          return (
            <TouchableOpacity
              key={o.value}
              style={[
                rg.btn,
                { borderColor: sel ? a : colors.border, backgroundColor: sel ? a + '18' : colors.card },
              ]}
              onPress={() => { Haptics.selectionAsync(); onChange(o.value); }}
              activeOpacity={0.75}
            >
              <Text style={[rg.btnText, { color: sel ? a : colors.mutedForeground, fontFamily: sel ? 'Inter-SemiBold' : 'Inter-Regular' }]}>
                {o.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const rg = StyleSheet.create({
  label: { fontSize: 12, letterSpacing: 0.4, marginBottom: 8, textTransform: 'uppercase' },
  row: { flexDirection: 'row', flexWrap: 'wrap' },
  btn: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10, borderWidth: 1.5, marginRight: 8, marginBottom: 8 },
  btnText: { fontSize: 13 },
});

const ACCENT = '#8B5CF6';

type Her2 = 'positive' | 'negative';
type PcrStatus = 'non_pcr' | 'pcr';
type NeoadjTras = 'yes' | 'no';
type PriorTdm1 = 'yes' | 'no';
type Lvef = 'adequate' | 'low';
type Timing = 'within12w' | 'beyond12w';

interface Result {
  eligible: boolean;
  title: string;
  subtitle: string;
  color: string;
  sections: { heading: string; items: string[] }[];
  evidence: string;
  warning?: string;
}

function compute(
  her2: Her2 | null,
  pcr: PcrStatus | null,
  tras: NeoadjTras | null,
  priorTdm1: PriorTdm1 | null,
  lvef: Lvef | null,
  timing: Timing | null,
  t: (key: string) => string,
): Result | null {
  if (!her2 || !pcr || !tras || !priorTdm1 || !lvef || !timing) return null;

  if (her2 === 'negative') {
    return {
      eligible: false,
      title: t('tdm1Calc.compute.nonEligibleHer2Negatif'),
      subtitle: t('tdm1Calc.compute.tDm1TrastuzumabEmtansine'),
      color: '#6B7280',
      sections: [
        {
          heading: t('tdm1Calc.compute.alternativeSelonLeSous'),
          items: [
            t('tdm1Calc.compute.tripleNegatifNonPcr'),
            t('tdm1Calc.compute.rhHer2GbrcaNon'),
            t('tdm1Calc.compute.rhHer2Cdk46'),
          ],
        },
      ],
      evidence: t('tdm1Calc.compute.katherineVonMinckwitzNejm'),
    };
  }

  if (pcr === 'pcr') {
    return {
      eligible: false,
      title: t('tdm1Calc.compute.nonEligiblePcrAtteinte'),
      subtitle: t('tdm1Calc.compute.katherineConcerneLaMaladie'),
      color: '#22C55E',
      sections: [
        {
          heading: t('tdm1Calc.compute.conduitePourHer2En'),
          items: [
            t('tdm1Calc.compute.trastuzumabAdjuvantPourCompleter'),
            t('tdm1Calc.compute.aphinityAjoutPertuzumabAdjuvant'),
            t('tdm1Calc.compute.rhHormonotherapieAdjuvanteStandard'),
            t('tdm1Calc.compute.neratinibAdjuvantEtenduExtenet'),
          ],
        },
      ],
      evidence: 'KATHERINE (von Minckwitz, NEJM 2019) + APHINITY (Piccart, NEJM 2017)',
    };
  }

  if (tras === 'no') {
    return {
      eligible: false,
      title: t('tdm1Calc.compute.nonEligiblePasDe'),
      subtitle: t('tdm1Calc.compute.katherineRequiertUnTraitement'),
      color: '#F59E0B',
      sections: [
        {
          heading: t('tdm1Calc.compute.conduiteAlternative'),
          items: [
            t('tdm1Calc.compute.initierTrastuzumabAdjuvantPour'),
            t('tdm1Calc.compute.her2HautRisquePn'),
            t('tdm1Calc.compute.rhHormonotherapieAdjuvante'),
          ],
        },
      ],
      evidence: 'KATHERINE (von Minckwitz, NEJM 2019)',
    };
  }

  if (priorTdm1 === 'yes') {
    return {
      eligible: false,
      title: t('tdm1Calc.compute.nonEligibleTDm1'),
      subtitle: t('tdm1Calc.compute.katherineAExcluLes'),
      color: '#EF4444',
      sections: [
        {
          heading: t('tdm1Calc.compute.alternativesADiscuterEn'),
          items: [
            t('tdm1Calc.compute.trastuzumabAdjuvantPourCompleter2'),
            t('tdm1Calc.compute.essaiCliniqueTdm1Tucatinib'),
            t('tdm1Calc.compute.rhHormonotherapieCdk46'),
          ],
        },
      ],
      evidence: t('tdm1Calc.compute.katherineVonMinckwitzNejm2'),
    };
  }

  if (lvef === 'low') {
    return {
      eligible: false,
      title: t('tdm1Calc.compute.contreIndicationFevgInsuffisante'),
      subtitle: t('tdm1Calc.compute.fevg45OuDysfonction'),
      color: '#EF4444',
      sections: [
        {
          heading: t('tdm1Calc.compute.priseEnChargeCardiologique'),
          items: [
            t('tdm1Calc.compute.evaluationCardiologiqueUrgenteOptimiser'),
            t('tdm1Calc.compute.reevaluerFevgApres4'),
            t('tdm1Calc.compute.siFevg50Apres'),
            t('tdm1Calc.compute.trastuzumabIvSeulSi'),
          ],
        },
      ],
      evidence: t('tdm1Calc.compute.katherineVonMinckwitzNejm3'),
      warning: t('tdm1Calc.compute.contreIndicationCardiologiqueAvis'),
    };
  }

  if (timing === 'beyond12w') {
    return {
      eligible: true,
      title: t('tdm1Calc.compute.eligibleTDm1Initiation'),
      subtitle: t('tdm1Calc.compute.katherineDemarrageIdealement12'),
      color: '#F59E0B',
      sections: [
        {
          heading: t('tdm1Calc.compute.protocoleTDm1Katherine'),
          items: [
            t('tdm1Calc.compute.tDm1TrastuzumabEmtansine2'),
            t('tdm1Calc.compute.k14CyclesAuTotal'),
            t('tdm1Calc.compute.initiationDesQuePossible'),
            t('tdm1Calc.compute.reductionDosePalier1'),
            t('tdm1Calc.compute.tdxdAlternative'),
          ],
        },
        {
          heading: t('tdm1Calc.compute.surveillanceSousTDm1'),
          items: [
            t('tdm1Calc.compute.thrombocytopenieNfsAvantChaque'),
            t('tdm1Calc.compute.hepatotoxiciteAsatAlatAvant'),
            t('tdm1Calc.compute.neuropathieEvaluationCliniqueChaque'),
            t('tdm1Calc.compute.fevgEchocardiographieAM3'),
            t('tdm1Calc.compute.pneumopathieInterstitielleTdmThorax'),
          ],
        },
        {
          heading: t('tdm1Calc.compute.efficaciteKatherine'),
          items: [
            t('tdm1Calc.compute.idfsHr050'),
            t('tdm1Calc.compute.idfsA3Ans'),
            t('tdm1Calc.compute.survieGlobaleA7'),
            t('tdm1Calc.compute.beneficeMaintenuQuelQue'),
          ],
        },
      ],
      evidence: t('tdm1Calc.compute.katherineVonMinckwitzEt'),
    };
  }

  return {
    eligible: true,
    title: t('tdm1Calc.compute.eligibleTDm1Adjuvant'),
    subtitle: t('tdm1Calc.compute.maladieResiduelleInvasiveHer2'),
    color: ACCENT,
    sections: [
      {
        heading: t('tdm1Calc.compute.protocoleTDm1Katherine'),
        items: [
          t('tdm1Calc.compute.tDm1TrastuzumabEmtansine2'),
          t('tdm1Calc.compute.k14CyclesAuTotal'),
          t('tdm1Calc.compute.demarrerDansLes12'),
          t('tdm1Calc.compute.reductionDosePalier12'),
          t('tdm1Calc.compute.pasDePreparationBsa'),
          t('tdm1Calc.compute.tdxdAlternative'),
        ],
      },
      {
        heading: t('tdm1Calc.compute.surveillanceSousTDm1'),
        items: [
          t('tdm1Calc.compute.thrombocytopenieToxiciteLaPlus'),
          t('tdm1Calc.compute.interruptionSiPlaquettes75'),
          t('tdm1Calc.compute.repriseADoseReduite'),
          t('tdm1Calc.compute.hepatotoxiciteAsatAlatAvant2'),
          t('tdm1Calc.compute.palier1SiGrade'),
          t('tdm1Calc.compute.neuropathiePeripheriqueEvaluationClinique'),
          t('tdm1Calc.compute.fevgEttAM3'),
          t('tdm1Calc.compute.pneumopathieInterstitielleTdmSi'),
        ],
      },
      {
        heading: t('tdm1Calc.compute.efficaciteKatherine'),
        items: [
          t('tdm1Calc.compute.idfsHr0502'),
          t('tdm1Calc.compute.idfsA3Ans2'),
          t('tdm1Calc.compute.survieGlobaleA72'),
          t('tdm1Calc.compute.beneficeHomogeneRhEt'),
        ],
      },
      {
        heading: t('tdm1Calc.compute.combinaisonsEtAssociations'),
        items: [
          t('tdm1Calc.compute.rhHormonotherapieAdjuvanteApres'),
          t('tdm1Calc.compute.pertuzumabNePasAssocier'),
          t('tdm1Calc.compute.radiotherapiePeutEtreAdministree'),
          t('tdm1Calc.compute.gbrcaTesterSiNon'),
        ],
      },
    ],
    evidence: t('tdm1Calc.compute.katherineVonMinckwitzEt2'),
  };
}

export default function Tdm1Calculator() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [her2, setHer2] = useState<Her2 | null>(null);
  const [pcr, setPcr] = useState<PcrStatus | null>(null);
  const [tras, setTras] = useState<NeoadjTras | null>(null);
  const [priorTdm1, setPriorTdm1] = useState<PriorTdm1 | null>(null);
  const [lvef, setLvef] = useState<Lvef | null>(null);
  const [timing, setTiming] = useState<Timing | null>(null);

  const result = compute(her2, pcr, tras, priorTdm1, lvef, timing, t);

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const showPcr = her2 === 'positive';
  const showTras = showPcr && pcr === 'non_pcr';
  const showPriorTdm1 = showTras && tras === 'yes';
  const showLvef = showPriorTdm1 && priorTdm1 === 'no';
  const showTiming = showLvef && lvef === 'adequate';

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.tdm1'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: ACCENT,
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text },
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        contentContainerStyle={[s.scroll, { paddingTop: Platform.OS === 'web' ? topPad + 16 : 16, paddingBottom: bottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[s.heroCard, { backgroundColor: ACCENT + '10', borderColor: ACCENT + '30' }]}>
          <View style={[s.heroIconWrap, { backgroundColor: ACCENT }]}>
            <Ionicons name="radio-button-on-outline" size={22} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              T-DM1 Adjuvant — KATHERINE
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('tdm1Calc.ui.her2MaladieResiduelleApres')}
            </Text>
          </View>
        </View>

        <View style={[s.formCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.formTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
            {t('toolScreens.tdm1Criteria')}
          </Text>

          <RadioGroup
            label={t('toolScreens.tdm1HER2')}
            options={[
              { value: 'positive' as Her2, label: t('tdm1Calc.ui.her2Ihc3Ou') },
              { value: 'negative' as Her2, label: 'HER2−' },
            ]}
            value={her2}
            onChange={setHer2}
            colors={colors}
            accent={ACCENT}
          />

          {showPcr && (
            <RadioGroup
              label={t('toolScreens.tdm1PathResponse')}
              options={[
                { value: 'non_pcr' as PcrStatus, label: t('tdm1Calc.ui.nonPcrMaladieResiduelle') },
                { value: 'pcr' as PcrStatus, label: t('tdm1Calc.ui.pcrAbsenceDeMaladie') },
              ]}
              value={pcr}
              onChange={setPcr}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showTras && (
            <RadioGroup
              label={t('toolScreens.tdm1Trastuzumab')}
              options={[
                { value: 'yes' as NeoadjTras, label: t('tdm1Calc.ui.ouiPertuzumab') },
                { value: 'no' as NeoadjTras, label: t('common.no') },
              ]}
              value={tras}
              onChange={setTras}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showPriorTdm1 && (
            <RadioGroup
              label={t('toolScreens.tdm1PriorLabel')}
              options={[
                { value: 'no' as PriorTdm1, label: t('toolScreens.tdm1PriorNo') },
                { value: 'yes' as PriorTdm1, label: t('toolScreens.tdm1PriorYes') },
              ]}
              value={priorTdm1}
              onChange={setPriorTdm1}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showLvef && (
            <RadioGroup
              label={t('toolScreens.tdm1LVEF')}
              options={[
                { value: 'adequate' as Lvef, label: t('tdm1Calc.ui.fevg50Normale') },
                { value: 'low' as Lvef, label: t('tdm1Calc.ui.fevg50OuDysfonction') },
              ]}
              value={lvef}
              onChange={setLvef}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showTiming && (
            <RadioGroup
              label={t('toolScreens.tdm1Timing')}
              options={[
                { value: 'within12w' as Timing, label: t('tdm1Calc.ui.k12Semaines') },
                { value: 'beyond12w' as Timing, label: t('tdm1Calc.ui.k12Semaines2') },
              ]}
              value={timing}
              onChange={setTiming}
              colors={colors}
              accent={ACCENT}
            />
          )}
        </View>

        {result && (
          <View style={[s.resultCard, { backgroundColor: result.color + '10', borderColor: result.color + '40' }]}>
            <View style={[s.resultHeader, { borderBottomColor: result.color + '25' }]}>
              <View style={[s.resultIconWrap, { backgroundColor: result.color }]}>
                <Ionicons
                  name={result.eligible ? 'checkmark-circle-outline' : 'close-circle-outline'}
                  size={18}
                  color="#FFFFFF"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[s.resultTitle, { color: result.color, fontFamily: 'Inter-Bold' }]}>
                  {result.title}
                </Text>
                <Text style={[s.resultSubtitle, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {result.subtitle}
                </Text>
              </View>
            </View>

            {result.warning && (
              <View style={[s.warningBanner, { backgroundColor: '#EF444415', borderColor: '#EF444435' }]}>
                <Ionicons name="warning-outline" size={14} color="#EF4444" style={{ marginRight: 8 }} />
                <Text style={[s.warningText, { color: '#EF4444', fontFamily: 'Inter-SemiBold' }]}>
                  {result.warning}
                </Text>
              </View>
            )}

            {result.sections.map((sec, si) => (
              <View key={si} style={s.sectionBlock}>
                <Text style={[s.sectionHeading, { color: result.color, fontFamily: 'Inter-SemiBold' }]}>
                  {sec.heading}
                </Text>
                {sec.items.map((item, ii) => (
                  <View key={ii} style={s.itemRow}>
                    {!item.startsWith('  ·') && !item.startsWith('  ') && (
                      <View style={[s.bullet, { backgroundColor: result.color }]} />
                    )}
                    <Text style={[
                      s.itemText,
                      { color: colors.text, fontFamily: 'Inter-Regular' },
                      (item.startsWith('  ·') || item.startsWith('  ')) && { color: colors.mutedForeground, paddingLeft: 16, fontSize: 12 },
                    ]}>
                      {item.startsWith('  ·') ? item.replace('  ·', '·') : item.startsWith('  ') ? item.trim() : item}
                    </Text>
                  </View>
                ))}
              </View>
            ))}

            <View style={[s.evidenceRow, { borderTopColor: result.color + '25' }]}>
              <Ionicons name="book-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 6, marginTop: 1 }} />
              <Text style={[s.evidenceText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {result.evidence}
              </Text>
            </View>
          </View>
        )}

        <View style={[s.disclaimerBox, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={12} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('tdm1Calc.ui.outilDAideA')}
          </Text>
        </View>

        <TouchableOpacity
          style={[s.backBtn, { borderColor: ACCENT, backgroundColor: ACCENT + '12' }]}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back-outline" size={16} color={ACCENT} style={{ marginRight: 8 }} />
          <Text style={[s.backBtnText, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>
            {t('toolScreens.tdm1BackBtn')}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16 },
  heroCard: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 16 },
  heroIconWrap: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  heroTitle: { fontSize: 16 },
  heroSub: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  formCard: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 16 },
  formTitle: { fontSize: 17, marginBottom: 18 },
  resultCard: { borderRadius: 16, borderWidth: 1.5, overflow: 'hidden', marginBottom: 16 },
  resultHeader: { flexDirection: 'row', alignItems: 'flex-start', padding: 16, borderBottomWidth: 1 },
  resultIconWrap: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12, marginTop: 2 },
  resultTitle: { fontSize: 15 },
  resultSubtitle: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  warningBanner: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginTop: 12, padding: 10, borderRadius: 10, borderWidth: 1 },
  warningText: { fontSize: 12, flex: 1, lineHeight: 17 },
  sectionBlock: { paddingHorizontal: 16, paddingTop: 14 },
  sectionHeading: { fontSize: 11, letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 8 },
  itemRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 7 },
  bullet: { width: 5, height: 5, borderRadius: 2.5, marginTop: 7, marginRight: 10, flexShrink: 0 },
  itemText: { flex: 1, fontSize: 13, lineHeight: 19 },
  evidenceRow: { flexDirection: 'row', alignItems: 'flex-start', margin: 16, paddingTop: 12, borderTopWidth: 1 },
  evidenceText: { flex: 1, fontSize: 10, lineHeight: 15 },
  disclaimerBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 16 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnText: { fontSize: 15 },
});
