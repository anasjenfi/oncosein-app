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
import { CAPECITABINE_RENAL_DOSE_MG_M2, capecitabineRenalCategory, parseDecimal } from '@/utils/clinicalCalc';

// ─── Types ────────────────────────────────────────────────────────────────────
type HER2Status = 'negative' | 'positive';
type TumorSubtype = 'triple_negative' | 'luminal_rh_pos';
type PriorChemo = 'anthracycline_taxane' | 'taxane_only' | 'other' | 'none';
type PCRStatus = 'yes' | 'no';
type BRCAStatus = 'positive' | 'negative' | 'unknown';
type CrClCategory = 'normal' | 'mild' | 'moderate' | 'severe';

interface CapecitabineResult {
  eligible: boolean;
  notStandard?: boolean; // shown amber: off-guideline option left to the MDT

  mainReason: string;
  pathway: string;
  criteriaDetail: string[];
  doseInfo?: {
    standard: string;
    reduced?: string;
    cycles: string;
    duration: string;
    note?: string;
  };
  priority?: string;
  warning?: string;
}

// ─── BSA Mosteller ────────────────────────────────────────────────────────────
function calcBSA(weightKg: number, heightCm: number): number {
  return Math.sqrt((weightKg * heightCm) / 3600);
}

// ─── CREATE-X / CBCSG010 Eligibility Logic ────────────────────────────────────
function computeCapecitabine(
  her2: HER2Status | null,
  subtype: TumorSubtype | null,
  priorChemo: PriorChemo | null,
  pCR: PCRStatus | null,
  brca: BRCAStatus | null,
  crcl: number | null,
  bsa: number | null,
  t: (key: string) => string,
): CapecitabineResult {
  if (!her2) {
    return {
      eligible: false,
      mainReason: t('capeCalc.capecitabine.renseignezTousLesParametres'),
      pathway: '',
      criteriaDetail: [],
    };
  }

  // HER2+ exclusion
  if (her2 === 'positive') {
    return {
      eligible: false,
      mainReason: t('capeCalc.capecitabine.her2CapecitabinePostNeoadjuvant'),
      pathway: '',
      criteriaDetail: [
        t('capeCalc.capecitabine.statutHer2PositifCritere'),
        t('capeCalc.capecitabine.pourHer2AvecResidu'),
        t('capeCalc.capecitabine.laCapecitabinePeutEtre'),
      ],
    };
  }

  if (!subtype || !priorChemo || !pCR) {
    return {
      eligible: false,
      mainReason: t('capeCalc.capecitabine.renseignezTousLesParametres'),
      pathway: '',
      criteriaDetail: [],
    };
  }

  // No prior neoadjuvant chemo
  if (priorChemo === 'none') {
    return {
      eligible: false,
      mainReason: t('capeCalc.capecitabine.capecitabineAdjuvantePostNeoadjuvant'),
      pathway: '',
      criteriaDetail: [
        t('capeCalc.capecitabine.chimiotherapieNeoadjuvanteNonRealisee'),
        t('capeCalc.capecitabine.createXEtCbcsg010'),
        t('capeCalc.capecitabine.enAdjuvantDEmblee'),
      ],
    };
  }

  // pCR — not eligible
  if (pCR === 'yes') {
    return {
      eligible: false,
      mainReason: t('capeCalc.capecitabine.pcrObtenuCapecitabineAdjuvante'),
      pathway: subtype === 'triple_negative' ? t('capeCalc.capecitabine.tripleNegatifPcr') : t('capeCalc.capecitabine.rhHer2Pcr'),
      criteriaDetail: [
        t('capeCalc.capecitabine.pcrObtenuYpt0Is'),
        t('capeCalc.capecitabine.createXBeneficeDemontre'),
        subtype === 'triple_negative'
          ? t('capeCalc.capecitabine.tnPcrPronosticFavorable')
          : t('capeCalc.capecitabine.rhHer2PcrContinuer'),
      ],
    };
  }

  // Non-pCR after chemo without anthracycline/taxane backbone
  if (priorChemo === 'other') {
    return {
      eligible: false,
      mainReason: t('capeCalc.capecitabine.protocoleNeoadjuvantSansAnthracycline'),
      pathway: '',
      criteriaDetail: [
        t('capeCalc.capecitabine.protocoleNeoadjuvantSansAnthracycline2'),
        t('capeCalc.capecitabine.createXAnthracyclineTaxane'),
        t('capeCalc.capecitabine.discuterEnRcpDonnees'),
      ],
    };
  }

  // CrCl check
  const crclCat: CrClCategory | null = crcl !== null ? capecitabineRenalCategory(crcl) : null;
  if (crclCat === 'severe') {
    return {
      eligible: false,
      mainReason: t('capeCalc.capecitabine.clairanceALaCreatinine').replace('{0}', String(crcl)),
      pathway: '',
      criteriaDetail: [
        t('capeCalc.capecitabine.crclMlMinContre').replace('{0}', String(crcl)),
        t('capeCalc.capecitabine.laCapecitabineEstA'),
        t('capeCalc.capecitabine.alternativePasDeTraitement'),
        t('capeCalc.capecitabine.siCrcl30Reduction'),
      ],
    };
  }

  // Core eligibility: HER2-, non-pCR, after anthracycline/taxane neoadjuvant
  const isTN = subtype === 'triple_negative';
  const stdDose1250 = bsa ? `${Math.round(1250 * bsa)} mg` : '1250 mg/m²';
  const stdDose1000 = bsa ? `${Math.round(1000 * bsa)} mg` : '1000 mg/m²';
  const reducedDose = bsa ? `${Math.round(CAPECITABINE_RENAL_DOSE_MG_M2 * bsa)} mg` : `${CAPECITABINE_RENAL_DOSE_MG_M2} mg/m²`;

  const doseNote75 = crclCat === 'moderate'
    ? t('capeCalc.capecitabine.crcl3050Ml')
    : undefined;

  if (isTN) {
    const hasBRCA = brca === 'positive';
    const brcaUnknown = brca === 'unknown' || brca === null;

    let priority: string | undefined;
    if (hasBRCA) {
      priority = t('capeCalc.capecitabine.gbrcaDetecteOlaparibAdjuvant');
    } else if (brcaUnknown) {
      priority = t('capeCalc.capecitabine.statutBrcaNonRenseigne');
    }

    return {
      eligible: true,
      mainReason: t('capeCalc.capecitabine.tripleNegatifHer2Non').replace('{0}', String(priorChemo === 'anthracycline_taxane' ? t('capeCalc.capecitabine.anthracyclineTaxane') : t('capeCalc.capecitabine.taxaneSeul'))),
      pathway: t('capeCalc.capecitabine.tripleNegatifPostNeoadjuvant'),
      criteriaDetail: [
        t('capeCalc.capecitabine.her2'),
        t('capeCalc.capecitabine.tripleNegatif'),
        t('capeCalc.capecitabine.chimiotherapieNeoadjuvante').replace('{0}', String(priorChemo === 'anthracycline_taxane' ? 'anthracycline + taxane' : t('capeCalc.capecitabine.taxaneSeul2'))),
        t('capeCalc.capecitabine.residuTumoralApresNeoadjuvant'),
        t('capeCalc.capecitabine.createXMasudaNejm'),
        t('capeCalc.capecitabine.cbcsg010LiLancetOncol'),
        crclCat === 'moderate' ? t('capeCalc.capecitabine.crclMlMinReduction').replace('{0}', String(crcl)) : '',
      ].filter(Boolean),
      doseInfo: {
        standard: crclCat === 'moderate'
          ? t('capeCalc.capecitabine.k2JDoseReduite').replace('{0}', String(reducedDose)).replace('{1}', String(crcl))
          : t('capeCalc.capecitabine.k2JDosePleine').replace('{0}', stdDose1250),
        reduced: crclCat !== 'moderate' ? t('capeCalc.capecitabine.k2JEnAlternative').replace('{0}', String(stdDose1000)) : undefined,
        cycles: t('capeCalc.capecitabine.k8Cycles21Jours'),
        duration: t('capeCalc.capecitabine.k6MoisDemarrerApres'),
        note: t('capeCalc.capecitabine.siRadiochimiotherapiePrevueCapecitabine'),
      },
      priority,
      warning: crclCat === 'moderate' ? t('capeCalc.capecitabine.insuffisanceRenaleModereeCrcl').replace('{0}', String(crcl)) : undefined,
    };
  }

  // RH+/HER2-: CREATE-X HR+ subgroup not significant; guidelines reserve post-neoadjuvant capecitabine for TNBC
  return {
    eligible: false,
    notStandard: true,
    mainReason: t('capeCalc.capecitabine.rhHer2NonPcr'),
    priority: t('capeCalc.capecitabine.rhHer2Alternatives'),
    pathway: t('capeCalc.capecitabine.rhHer2PostNeoadjuvant'),
    criteriaDetail: [
      t('capeCalc.capecitabine.her2'),
      '• RH+ ✓',
      t('capeCalc.capecitabine.chimiotherapieNeoadjuvante').replace('{0}', String(priorChemo === 'anthracycline_taxane' ? 'anthracycline + taxane' : t('capeCalc.capecitabine.taxaneSeul2'))),
      t('capeCalc.capecitabine.residuTumoralApresNeoadjuvant'),
      t('capeCalc.capecitabine.createXSousGroupe'),
      t('capeCalc.capecitabine.seuilDeDecisionHaut'),
      t('capeCalc.capecitabine.alternativeAEvaluerSi'),
      crclCat === 'moderate' ? t('capeCalc.capecitabine.crclMlMinReduction').replace('{0}', String(crcl)) : '',
    ].filter(Boolean),
    doseInfo: {
      standard: crclCat === 'moderate'
        ? t('capeCalc.capecitabine.k2JDoseReduite').replace('{0}', String(reducedDose)).replace('{1}', String(crcl))
        : t('capeCalc.capecitabine.k2JDosePleine').replace('{0}', stdDose1250),
      reduced: crclCat !== 'moderate' ? t('capeCalc.capecitabine.k2JEnAlternative2').replace('{0}', String(stdDose1000)) : undefined,
      cycles: t('capeCalc.capecitabine.k8Cycles21Jours'),
      duration: t('capeCalc.capecitabine.k6MoisEnAssociation'),
      note: t('capeCalc.capecitabine.evaluerLeBeneficeEn'),
    },
    warning: crclCat === 'moderate'
      ? t('capeCalc.capecitabine.insuffisanceRenaleModereeCrcl2').replace('{0}', String(crcl))
      : t('capeCalc.capecitabine.beneficeDeMoindreNiveau'),
  };
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function SelectorRow<T extends string>({
  label, hint, options, value, onChange, colors, accentColor,
}: {
  label: string; hint?: string;
  options: { label: string; value: T; sublabel?: string }[];
  value: T | null; onChange: (v: T) => void;
  colors: ReturnType<typeof useColors>; accentColor: string;
}) {
  return (
    <View style={s.selectorBlock}>
      <Text style={[s.selectorLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{label}</Text>
      {hint ? <Text style={[s.selectorHint, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{hint}</Text> : null}
      <View style={s.selectorRow}>
        {options.map((opt) => {
          const active = value === opt.value;
          return (
            <TouchableOpacity
              key={opt.value}
              onPress={() => onChange(opt.value)}
              style={[s.selectorBtn, { backgroundColor: active ? accentColor : colors.muted, borderColor: active ? accentColor : colors.border, marginRight: 8, marginBottom: 8 }]}
              activeOpacity={0.75}
            >
              <Text style={[s.selectorBtnText, { color: active ? '#fff' : colors.mutedForeground, fontFamily: active ? 'Inter-SemiBold' : 'Inter-Regular' }]}>{opt.label}</Text>
              {opt.sublabel ? <Text style={[s.selectorBtnSub, { color: active ? '#ffffffCC' : colors.mutedForeground + '99', fontFamily: 'Inter-Regular' }]}>{opt.sublabel}</Text> : null}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

function NumericInput({ label, hint, value, onChangeText, unit, placeholder, colors, accent }: {
  label: string; hint?: string; value: string; onChangeText: (v: string) => void;
  unit: string; placeholder: string;
  colors: ReturnType<typeof useColors>; accent: string;
}) {
  return (
    <View style={[s.inputCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[s.inputLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{label}</Text>
      {hint ? <Text style={[s.inputHint, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', marginBottom: 8 }]}>{hint}</Text> : null}
      <View style={s.inputRow}>
        <TextInput
          style={[s.input, { color: colors.text, fontFamily: 'Inter-SemiBold', borderColor: accent + '60' }]}
          value={value}
          onChangeText={onChangeText}
          keyboardType="decimal-pad"
          placeholder={placeholder}
          placeholderTextColor={colors.mutedForeground}
        />
        <Text style={[s.inputUnit, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{unit}</Text>
      </View>
    </View>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
const ACCENT = '#0EA8A0';

export default function CapecitabineCalculator() {
  const colors = useColors();
  const { t } = useLanguage();

  const [her2, setHer2] = useState<HER2Status | null>(null);
  const [subtype, setSubtype] = useState<TumorSubtype | null>(null);
  const [priorChemo, setPriorChemo] = useState<PriorChemo | null>(null);
  const [pCR, setPCR] = useState<PCRStatus | null>(null);
  const [brca, setBrca] = useState<BRCAStatus | null>(null);
  const [weightStr, setWeightStr] = useState('');
  const [heightStr, setHeightStr] = useState('');
  const [crclStr, setCrclStr] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [showBSA, setShowBSA] = useState(false);

  function handleHer2Change(v: HER2Status) { setHer2(v); if (v !== 'negative') { setSubtype(null); setPriorChemo(null); setPCR(null); } }
  function handlePriorChemoChange(v: PriorChemo) { setPriorChemo(v); setPCR(null); }

  const weight = weightStr ? parseDecimal(weightStr) : null;
  const height = heightStr ? parseDecimal(heightStr) : null;
  const bsa = weight && height ? calcBSA(weight, height) : null;
  const crcl = crclStr ? parseDecimal(crclStr) : null;
  const renalCat = crcl !== null ? capecitabineRenalCategory(crcl) : null;

  const showSubtype = her2 === 'negative';
  const showChemo = showSubtype && subtype !== null;
  const showPCR = showChemo && priorChemo && priorChemo !== 'none';
  const showBRCA = showPCR && pCR === 'no' && subtype === 'triple_negative';

  const canCompute = her2 !== null && (
    her2 !== 'negative' || (subtype !== null && priorChemo !== null && pCR !== null)
  );

  const result = canCompute
    ? computeCapecitabine(her2, subtype, priorChemo, pCR, brca, crcl, bsa, t)
    : null;

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.background }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Stack.Screen
        options={{
          title: t('nav.capecitabine'),
          headerBackTitle: t('tabs.tools'),
          headerStyle: { backgroundColor: colors.card },
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 15 },
          headerTintColor: colors.primary,
        }}
      />

      <ScrollView contentContainerStyle={[s.scroll, { paddingBottom: 80 }]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={[s.headerCard, { backgroundColor: ACCENT + '12', borderColor: ACCENT + '30' }]}>
          <View style={[s.headerIcon, { backgroundColor: ACCENT + '20' }]}>
            <Ionicons name="layers-outline" size={22} color={ACCENT} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.headerTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{t('capeCalc.ui.capecitabineAdjuvante')}</Text>
            <Text style={[s.headerSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{t('capeCalc.ui.createXCbcsg010Her2')}</Text>
            <Text style={[s.headerPre, { color: ACCENT, fontFamily: 'Inter-Medium' }]}>{t('capeCalc.ui.tripleNegatifLuminalRh')}</Text>
          </View>
        </View>

        {/* Evidence */}
        <View style={[s.evidenceBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.evidenceTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{t('capeCalc.ui.essaisPivotsCreateX')}</Text>
          {[
            ['CREATE-X TN', t('capeCalc.ui.dfsHr058')],
            [t('capeCalc.ui.createXRh'), t('capeCalc.ui.dfsHr079')],
            ['CBCSG010', t('capeCalc.ui.dfsHr064')],
            [t('capeCalc.ui.doseStandard'), t('capeCalc.ui.k1250MgM2')],
          ].map(([label, value]) => (
            <View key={label as string} style={s.evidenceRow}>
              <View style={[s.evidencePill, { backgroundColor: ACCENT + '15' }]}>
                <Text style={[s.evidencePillText, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{label as string}</Text>
              </View>
              <Text style={[s.evidenceValue, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{value as string}</Text>
            </View>
          ))}
        </View>

        {/* Inputs */}
        <Text style={[s.sectionLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{t('toolScreens.olapParams')}</Text>

        <SelectorRow label={t('toolScreens.capeHER2')}
          options={[
            { label: t('capeCalc.ui.her2Negatif'), value: 'negative' as HER2Status, sublabel: t('capeCalc.ui.ihc01Ou') },
            { label: t('capeCalc.ui.her2Positif'), value: 'positive' as HER2Status, sublabel: t('capeCalc.ui.ihc3OuFish') },
          ]}
          value={her2} onChange={handleHer2Change} colors={colors} accentColor={ACCENT} />

        {showSubtype && (
          <SelectorRow label={t('toolScreens.capeSubtype')}
            options={[
              { label: t('capeCalc.ui.tripleNegatif'), value: 'triple_negative' as TumorSubtype, sublabel: 'RE-/RP-/HER2-' },
              { label: t('capeCalc.ui.luminalRh'), value: 'luminal_rh_pos' as TumorSubtype, sublabel: t('capeCalc.ui.reOuRpHer2') },
            ]}
            value={subtype} onChange={setSubtype} colors={colors} accentColor={ACCENT} />
        )}

        {showChemo && (
          <SelectorRow label={t('toolScreens.capeNeoProto')}
            options={[
              { label: t('capeCalc.ui.anthracyclineTaxane'), value: 'anthracycline_taxane' as PriorChemo, sublabel: 'AC-T, FEC-T, ddAC-T, TCH' },
              { label: t('capeCalc.ui.taxaneSeul'), value: 'taxane_only' as PriorChemo, sublabel: 'TC × 4-6, Taxol ×12' },
              { label: t('capeCalc.ui.autreProtocole'), value: 'other' as PriorChemo, sublabel: t('capeCalc.ui.horsAnthracyclineTaxane') },
              { label: t('capeCalc.ui.pasDeNeoadjuvant'), value: 'none' as PriorChemo },
            ]}
            value={priorChemo} onChange={handlePriorChemoChange} colors={colors} accentColor="#1A7B6E" />
        )}

        {showPCR && (
          <SelectorRow label={t('toolScreens.capePCR')}
            hint={t('capeCalc.ui.ypt0IsYpn0Evaluee')}
            options={[
              { label: t('capeCalc.ui.pcrObtenu'), value: 'yes' as PCRStatus, sublabel: 'ypT0/is ypN0' },
              { label: 'Non-pCR', value: 'no' as PCRStatus, sublabel: t('capeCalc.ui.residuTumoral') },
            ]}
            value={pCR} onChange={setPCR} colors={colors} accentColor="#1A7B6E" />
        )}

        {showBRCA && (
          <SelectorRow label={t('toolScreens.olapGBRCA')}
            hint={t('capeCalc.ui.permetDeHierarchiserOlaparib')}
            options={[
              { label: t('capeCalc.ui.mute'), value: 'positive' as BRCAStatus, sublabel: 'gBRCA1/2+' },
              { label: t('capeCalc.ui.nonMute'), value: 'negative' as BRCAStatus },
              { label: t('capeCalc.ui.nonTeste'), value: 'unknown' as BRCAStatus },
            ]}
            value={brca} onChange={setBrca} colors={colors} accentColor="#E05A8C" />
        )}

        {/* Dose calculation section */}
        <TouchableOpacity onPress={() => setShowBSA(!showBSA)} style={[s.bsaToggle, { backgroundColor: colors.card, borderColor: colors.border }]} activeOpacity={0.75}>
          <Ionicons name="options-outline" size={15} color={ACCENT} style={{ marginRight: 8 }} />
          <Text style={[s.bsaToggleText, { color: colors.text, fontFamily: 'Inter-Medium' }]}>{t('toolScreens.capeDoseCalc')}</Text>
          <Ionicons name={showBSA ? 'chevron-up' : 'chevron-down'} size={15} color={colors.mutedForeground} style={{ marginLeft: 'auto' }} />
        </TouchableOpacity>

        {showBSA && (
          <View>
            <NumericInput label={t('quickDose.weight')} value={weightStr} onChangeText={setWeightStr} unit="kg" placeholder={t('capeCalc.ui.ex62')} colors={colors} accent={ACCENT} />
            <NumericInput label={t('quickDose.height')} value={heightStr} onChangeText={setHeightStr} unit="cm" placeholder={t('capeCalc.ui.ex165')} colors={colors} accent={ACCENT} />
            {bsa !== null && (
              <View style={[s.bsaResult, { backgroundColor: ACCENT + '10', borderColor: ACCENT + '30' }]}>
                <Text style={[s.bsaResultText, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
                  BSA = {bsa.toFixed(2)} m²
                </Text>
                <Text style={[s.bsaResultSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {t('capeCalc.ui.dose1250MgM')}{Math.round(1250 * bsa)}{t('capeCalc.ui.mgBid')}{'\n'}
                  {t('capeCalc.ui.dose1000MgM')}{Math.round(1000 * bsa)}{t('capeCalc.ui.mgBid')}{'\n'}
                  {t('capeCalc.ui.dose75IrModeree')}{Math.round(CAPECITABINE_RENAL_DOSE_MG_M2 * bsa)}{t('capeCalc.ui.mgBid')}
                </Text>
              </View>
            )}
            <NumericInput
              label={t('capeCalc.ui.clairanceCreatinineCockcroft')}
              hint={t('capeCalc.ui.adapteAutomatiquementLaDose')}
              value={crclStr} onChangeText={setCrclStr} unit="mL/min" placeholder={t('capeCalc.ui.ex75')}
              colors={colors} accent={ACCENT} />
            {renalCat && (
              <View style={[s.bsaResult, {
                backgroundColor: renalCat === 'severe' ? '#EF444415' : renalCat === 'moderate' ? '#F59E0B15' : colors.muted,
                borderColor: renalCat === 'severe' ? '#EF444440' : renalCat === 'moderate' ? '#F59E0B40' : colors.border,
              }]}>
                <Text style={[s.bsaResultText, {
                  color: renalCat === 'severe' ? '#EF4444' : renalCat === 'moderate' ? '#F59E0B' : colors.text,
                  fontFamily: 'Inter-Bold',
                }]}>
                  CrCl = {crcl} mL/min — {renalCat === 'normal' ? t('capeCalc.ui.normaleDosePleine') : renalCat === 'moderate' ? t('capeCalc.ui.modereeDose75') : t('capeCalc.ui.severeContreIndique')}
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Result */}
        {result && (
          <View style={[s.resultCard, { backgroundColor: colors.card, borderColor: result.eligible ? ACCENT + '55' : colors.border, borderWidth: result.eligible ? 1.5 : 1 }]}>
            <View style={[s.resultHeader, { backgroundColor: result.eligible ? ACCENT + '12' : result.notStandard ? '#F59E0B12' : colors.muted }]}>
              <Ionicons name={result.eligible ? 'checkmark-circle-outline' : result.notStandard ? 'alert-circle-outline' : 'close-circle-outline'} size={18} color={result.eligible ? ACCENT : result.notStandard ? '#F59E0B' : colors.mutedForeground} style={{ marginRight: 10 }} />
              <View style={{ flex: 1 }}>
                <Text style={[s.verdictText, { color: result.eligible ? ACCENT : result.notStandard ? '#B45309' : colors.mutedForeground, fontFamily: 'Inter-Bold' }]}>
                  {result.eligible ? t('capeCalc.ui.eligibleCapecitabineIndiquee') : result.notStandard ? t('capeCalc.ui.nonStandardRcp') : t('capeCalc.ui.nonEligible')}
                </Text>
                {result.pathway ? <Text style={[s.pathwayText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{result.pathway}</Text> : null}
              </View>
            </View>

            <View style={{ padding: 14 }}>
              <Text style={[s.reasonText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{result.mainReason}</Text>

              {/* Priority alert (BRCA+ → Olaparib preference) */}
              {result.priority && (
                <View style={[s.priorityBox, { backgroundColor: '#E05A8C10', borderColor: '#E05A8C35' }]}>
                  <Ionicons name="alert-circle-outline" size={13} color="#E05A8C" style={{ marginRight: 8, marginTop: 1 }} />
                  <Text style={[s.priorityText, { color: '#9B2C5A', fontFamily: 'Inter-Regular' }]}>{result.priority}</Text>
                </View>
              )}

              {/* Dose info */}
              {result.doseInfo && (
                <View style={[s.doseBox, { backgroundColor: ACCENT + '08', borderColor: ACCENT + '25' }]}>
                  {[
                    { icon: 'water-outline' as const, label: 'Dose', value: result.doseInfo.standard },
                    ...(result.doseInfo.reduced ? [{ icon: 'arrow-down-circle-outline' as const, label: 'Alternative', value: result.doseInfo.reduced }] : []),
                    { icon: 'repeat' as const, label: 'Cycles', value: result.doseInfo.cycles },
                    { icon: 'time-outline' as const, label: t('capeCalc.ui.duree'), value: result.doseInfo.duration },
                  ].map(({ icon, label, value }) => (
                    <View key={label} style={s.doseRow}>
                      <Ionicons name={icon} size={13} color={ACCENT} style={{ marginRight: 6 }} />
                      <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{label} : </Text>
                      <Text style={[s.doseValue, { color: colors.text, fontFamily: 'Inter-Medium', flex: 1 }]}>{value}</Text>
                    </View>
                  ))}
                  {result.doseInfo.note && (
                    <Text style={[s.doseNote, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', marginTop: 6 }]}>
                      ℹ {result.doseInfo.note}
                    </Text>
                  )}
                </View>
              )}

              {result.warning && (
                <View style={[s.warnRow, { backgroundColor: '#F59E0B0A', borderColor: '#F59E0B40' }]}>
                  <Ionicons name="warning-outline" size={12} color="#F59E0B" style={{ marginRight: 6, marginTop: 1 }} />
                  <Text style={[s.warnText, { color: '#92400E', fontFamily: 'Inter-Regular' }]}>{result.warning}</Text>
                </View>
              )}

              <TouchableOpacity onPress={() => setExpanded(!expanded)} style={s.detailToggle} activeOpacity={0.7}>
                <Text style={[s.detailToggleText, { color: ACCENT, fontFamily: 'Inter-Medium' }]}>
                  {expanded ? t('toolScreens.hideCriteria') : t('toolScreens.showCriteria')}
                </Text>
                <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={14} color={ACCENT} style={{ marginLeft: 4 }} />
              </TouchableOpacity>
              {expanded && (
                <View style={[s.detailBox, { backgroundColor: colors.muted, borderColor: colors.border }]}>
                  {result.criteriaDetail.map((line, i) => (
                    <Text key={i} style={[s.detailLine, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{line}</Text>
                  ))}
                </View>
              )}
            </View>
          </View>
        )}

        {/* Practical notes */}
        <View style={[s.notesBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.notesTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{t('capeCalc.ui.pointsPratiquesCapecitabine')}</Text>
          {[
            [t('capeCalc.ui.surveillanceHfs'), t('capeCalc.ui.syndromeMainPiedHand')],
            [t('capeCalc.ui.sequence'), t('capeCalc.ui.debuterApresCicatrisationDe')],
            [t('capeCalc.ui.toxiciteDigestive'), t('capeCalc.ui.diarrheeGrade2Loperamide')],
            ['Interactions', t('capeCalc.ui.anticoagulantsOrauxAvkPotentialisation')],
            [t('capeCalc.ui.grossesse'), t('capeCalc.ui.teratogeneContraceptionEfficaceObligatoire')],
            [t('capeCalc.ui.hierarchieTn'), t('capeCalc.ui.tnGbrcaNonPcr')],
          ].map(([label, detail]) => (
            <View key={label as string} style={s.noteRow}>
              <View style={[s.noteBullet, { backgroundColor: ACCENT }]}>
                <Ionicons name="chevron-forward" size={10} color="#fff" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[s.noteLabel, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{label as string}</Text>
                <Text style={[s.noteDetail, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{detail as string}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={[s.disclaimer, { backgroundColor: colors.warning + '10', borderColor: colors.warning + '30' }]}>
          <Ionicons name="warning-outline" size={13} color={colors.warning} style={{ marginRight: 8, marginTop: 1 }} />
          <Text style={[s.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('capeCalc.ui.outilDAideA')}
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
  evidenceBox: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 20 },
  evidenceTitle: { fontSize: 13, marginBottom: 10 },
  evidenceRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 7 },
  evidencePill: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, marginRight: 10, minWidth: 80, alignItems: 'center' },
  evidencePillText: { fontSize: 10 },
  evidenceValue: { flex: 1, fontSize: 12, lineHeight: 16 },
  sectionLabel: { fontSize: 10, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12 },
  selectorBlock: { marginBottom: 16 },
  selectorLabel: { fontSize: 12, marginBottom: 4 },
  selectorHint: { fontSize: 11, marginBottom: 8, lineHeight: 15 },
  selectorRow: { flexDirection: 'row', flexWrap: 'wrap' },
  selectorBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, borderWidth: 1 },
  selectorBtnText: { fontSize: 13 },
  selectorBtnSub: { fontSize: 10, marginTop: 1 },
  inputCard: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12 },
  inputLabel: { fontSize: 12, marginBottom: 4 },
  inputHint: { fontSize: 11, lineHeight: 15 },
  inputRow: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, fontSize: 18, paddingVertical: 6, paddingHorizontal: 12, borderWidth: 1, borderRadius: 10, marginRight: 10 },
  inputUnit: { fontSize: 14, width: 46 },
  bsaToggle: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  bsaToggleText: { fontSize: 13 },
  bsaResult: { padding: 12, borderRadius: 10, borderWidth: 1, marginBottom: 12 },
  bsaResultText: { fontSize: 14, marginBottom: 4 },
  bsaResultSub: { fontSize: 12, lineHeight: 18 },
  resultCard: { borderRadius: 16, borderWidth: 1, marginBottom: 14, overflow: 'hidden' },
  resultHeader: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  verdictText: { fontSize: 14 },
  pathwayText: { fontSize: 11, marginTop: 2 },
  reasonText: { fontSize: 13, lineHeight: 19, marginBottom: 12 },
  priorityBox: { flexDirection: 'row', padding: 10, borderRadius: 10, borderWidth: 1, marginBottom: 10, alignItems: 'flex-start' },
  priorityText: { flex: 1, fontSize: 12, lineHeight: 17 },
  doseBox: { padding: 12, borderRadius: 10, borderWidth: 1, marginBottom: 10 },
  doseRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
  doseLabel: { fontSize: 12 },
  doseValue: { fontSize: 12 },
  doseNote: { fontSize: 11, lineHeight: 16 },
  warnRow: { flexDirection: 'row', padding: 10, borderRadius: 8, borderWidth: 1, marginBottom: 10, alignItems: 'flex-start' },
  warnText: { flex: 1, fontSize: 11, lineHeight: 16 },
  detailToggle: { flexDirection: 'row', alignItems: 'center', paddingTop: 4 },
  detailToggleText: { fontSize: 12 },
  detailBox: { padding: 12, borderRadius: 10, borderWidth: 1, marginTop: 10 },
  detailLine: { fontSize: 12, lineHeight: 18, marginBottom: 2 },
  notesBox: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 14 },
  notesTitle: { fontSize: 13, marginBottom: 12 },
  noteRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  noteBullet: { width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginRight: 10, marginTop: 1 },
  noteLabel: { fontSize: 12, marginBottom: 2 },
  noteDetail: { fontSize: 11, lineHeight: 15 },
  disclaimer: { flexDirection: 'row', padding: 12, borderRadius: 12, borderWidth: 1, alignItems: 'flex-start' },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
});
