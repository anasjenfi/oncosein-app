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
type HER2Status = 'negative' | 'positive';
type TumorSubtype = 'triple_negative' | 'luminal_rh_pos';
type PriorChemo = 'anthracycline_taxane' | 'taxane_only' | 'other' | 'none';
type PCRStatus = 'yes' | 'no';
type BRCAStatus = 'positive' | 'negative' | 'unknown';
type CrClCategory = 'normal' | 'mild' | 'moderate' | 'severe';

interface CapecitabineResult {
  eligible: boolean;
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

// ─── CrCl Category ────────────────────────────────────────────────────────────
function getCrClCategory(crcl: number): CrClCategory {
  if (crcl >= 51) return 'normal';
  if (crcl >= 31) return 'moderate';
  if (crcl >= 10) return 'severe';
  return 'severe';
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
): CapecitabineResult {
  if (!her2) {
    return {
      eligible: false,
      mainReason: 'Renseignez tous les paramètres pour évaluer l\'éligibilité',
      pathway: '',
      criteriaDetail: [],
    };
  }

  // HER2+ exclusion
  if (her2 === 'positive') {
    return {
      eligible: false,
      mainReason: 'HER2+ : Capécitabine post-néoadjuvant non indiquée selon CREATE-X (HER2- exclusivement)',
      pathway: '',
      criteriaDetail: [
        '• Statut HER2 : POSITIF — critère d\'exclusion CREATE-X / CBCSG010',
        'Pour HER2+ avec résidu tumoral après néoadjuvant : T-DM1 × 14 cycles (KATHERINE, HR 0,50)',
        'La capécitabine peut être envisagée en contexte métastatique HER2+ (XELODA + lapatinib / trastuzumab)',
      ],
    };
  }

  if (!subtype || !priorChemo || !pCR) {
    return {
      eligible: false,
      mainReason: 'Renseignez tous les paramètres pour évaluer l\'éligibilité',
      pathway: '',
      criteriaDetail: [],
    };
  }

  // No prior neoadjuvant chemo
  if (priorChemo === 'none') {
    return {
      eligible: false,
      mainReason: 'Capécitabine adjuvante post-néoadjuvant requiert qu\'une chimiothérapie néoadjuvante ait été réalisée',
      pathway: '',
      criteriaDetail: [
        '• Chimiothérapie néoadjuvante : non réalisée — critère CREATE-X non rempli',
        'CREATE-X et CBCSG010 n\'évaluent que le contexte post-néoadjuvant avec résidu tumoral',
        'En adjuvant d\'emblée sans néoadjuvant, la capécitabine n\'a pas d\'indication validée de niveau I',
      ],
    };
  }

  // pCR — not eligible
  if (pCR === 'yes') {
    return {
      eligible: false,
      mainReason: 'pCR obtenu — Capécitabine adjuvante non indiquée en cas de réponse histologique complète',
      pathway: subtype === 'triple_negative' ? 'Triple Négatif · pCR' : 'RH+/HER2- · pCR',
      criteriaDetail: [
        '• pCR obtenu (ypT0/is ypN0) : critère CREATE-X non rempli',
        'CREATE-X : bénéfice démontré uniquement dans le groupe résidu tumoral (non-pCR)',
        subtype === 'triple_negative'
          ? 'TN pCR : pronostic favorable — pas d\'intensification adjuvante. Si KEYNOTE-522 : continuer pembrolizumab × 9 cycles adjuvants'
          : 'RH+/HER2- pCR : continuer l\'hormonothérapie ± CDK4/6i selon critères (monarchE/NATALEE)',
      ],
    };
  }

  // Non-pCR after chemo without anthracycline/taxane backbone
  if (priorChemo === 'other') {
    return {
      eligible: false,
      mainReason: 'Protocole néoadjuvant sans anthracycline ni taxane — CREATE-X n\'est pas applicable dans ce contexte',
      pathway: '',
      criteriaDetail: [
        '• Protocole néoadjuvant : sans anthracycline ni taxane — population CREATE-X différente',
        'CREATE-X : anthracycline ± taxane chez 74% des patientes, tous les patients avaient des taxanes',
        'Discuter en RCP — données limitées pour extrapoler le bénéfice dans ce contexte',
      ],
    };
  }

  // CrCl check
  const crclCat: CrClCategory | null = crcl !== null ? getCrClCategory(crcl) : null;
  if (crclCat === 'severe') {
    return {
      eligible: false,
      mainReason: `Clairance à la créatinine ${crcl} mL/min < 30 mL/min — Capécitabine contre-indiquée (élimination rénale : métabolite actif 5-FU accumulé)`,
      pathway: '',
      criteriaDetail: [
        `• CrCl : ${crcl} mL/min — CONTRE-INDICATION absolue si CrCl < 30 mL/min`,
        'La capécitabine est à ~70% éliminée par voie rénale (métabolite FBAL)',
        'Alternative : pas de traitement adjuvant standard validé avec ce niveau d\'insuffisance rénale',
        'Si CrCl ≥ 30 : réduction de dose à 75% obligatoire selon RCP',
      ],
    };
  }

  // Core eligibility: HER2-, non-pCR, after anthracycline/taxane neoadjuvant
  const isTN = subtype === 'triple_negative';
  const stdDose1250 = bsa ? `${Math.round(1250 * bsa)} mg` : '1250 mg/m²';
  const stdDose1000 = bsa ? `${Math.round(1000 * bsa)} mg` : '1000 mg/m²';
  const reducedDose = bsa ? `${Math.round(1000 * bsa * 0.75)} mg` : '750 mg/m²';

  const doseNote75 = crclCat === 'moderate'
    ? 'CrCl 30–50 mL/min : réduction de dose à 75% obligatoire par RCP'
    : undefined;

  if (isTN) {
    const hasBRCA = brca === 'positive';
    const brcaUnknown = brca === 'unknown' || brca === null;

    let priority: string | undefined;
    if (hasBRCA) {
      priority = 'gBRCA+ détecté : Olaparib adjuvant (OlympiA) est préférable à la capécitabine — bénéfice en survie globale démontré (HR 0,68). Capécitabine possible si Olaparib non accessible.';
    } else if (brcaUnknown) {
      priority = 'Statut BRCA non renseigné : tester gBRCA1/2 avant de finaliser le plan adjuvant — si muté, Olaparib est préférable selon SENORIF 2026.';
    }

    return {
      eligible: true,
      mainReason: `Triple Négatif HER2- · non-pCR après néoadjuvant · ${priorChemo === 'anthracycline_taxane' ? 'Anthracycline + Taxane' : 'Taxane seul'} — ÉLIGIBLE Capécitabine adjuvante (CREATE-X / CBCSG010)`,
      pathway: 'Triple Négatif · Post-néoadjuvant · Non-pCR',
      criteriaDetail: [
        '• HER2- ✓',
        '• Triple Négatif ✓',
        `• Chimiothérapie néoadjuvante (${priorChemo === 'anthracycline_taxane' ? 'anthracycline + taxane' : 'taxane seul'}) ✓`,
        '• Résidu tumoral après néoadjuvant (non-pCR) ✓',
        'CREATE-X (Masuda, NEJM 2017) : DFS HR 0,58 ; OS HR 0,41 (bénéfice en survie globale significatif)',
        'CBCSG010 (Li, Lancet Oncol 2021) : DFS HR 0,64 (population asiatique, résultats comparables)',
        crclCat === 'moderate' ? `CrCl ${crcl} mL/min : réduction de dose à 75% obligatoire` : '',
      ].filter(Boolean),
      doseInfo: {
        standard: crclCat === 'moderate'
          ? `${reducedDose} × 2/j (dose réduite 75% — CrCl ${crcl} mL/min)`
          : `${stdDose1250} × 2/j (dose pleine 1250 mg/m²)`,
        reduced: crclCat !== 'moderate' ? `${stdDose1000} × 2/j en alternative (1000 mg/m² — meilleure tolérance)` : undefined,
        cycles: '8 cycles × 21 jours (j1–j14, repos j15–j21)',
        duration: '6 mois — démarrer après cicatrisation chirurgicale et radiothérapie',
        note: 'Si radiochimiothérapie prévue : capécitabine peut être utilisée en radiosensibilisation (825 mg/m² × 2/j en continu)',
      },
      priority,
      warning: crclCat === 'moderate' ? `Insuffisance rénale modérée (CrCl ${crcl} mL/min) : dose 75% obligatoire — NFS + créatinine mensuelle + surveillance HFS` : undefined,
    };
  }

  // RH+/HER2-
  return {
    eligible: true,
    mainReason: `RH+/HER2- · non-pCR après néoadjuvant — ÉLIGIBLE Capécitabine adjuvante (CREATE-X sous-groupe RH+)`,
    pathway: 'RH+/HER2- · Post-néoadjuvant · Non-pCR',
    criteriaDetail: [
      '• HER2- ✓',
      '• RH+ ✓',
      `• Chimiothérapie néoadjuvante (${priorChemo === 'anthracycline_taxane' ? 'anthracycline + taxane' : 'taxane seul'}) ✓`,
      '• Résidu tumoral après néoadjuvant (non-pCR) ✓',
      'CREATE-X sous-groupe RH+ : DFS HR 0,79 (IC 95% 0,58–1,08) — bénéfice de moindre amplitude vs TN',
      'Seuil de décision : haut risque résiduel recommandé (ypN+, grade 3, Ki67 élevé, CPS-EG ≥ 3)',
      'Alternative à évaluer : si gBRCA+ et CPS-EG ≥ 3 → Olaparib (OlympiA) préférable',
      crclCat === 'moderate' ? `CrCl ${crcl} mL/min : réduction de dose à 75% obligatoire` : '',
    ].filter(Boolean),
    doseInfo: {
      standard: crclCat === 'moderate'
        ? `${reducedDose} × 2/j (dose réduite 75% — CrCl ${crcl} mL/min)`
        : `${stdDose1250} × 2/j (dose pleine 1250 mg/m²)`,
      reduced: crclCat !== 'moderate' ? `${stdDose1000} × 2/j en alternative (meilleure tolérance, données SENORIF)` : undefined,
      cycles: '8 cycles × 21 jours (j1–j14, repos j15–j21)',
      duration: '6 mois — en association avec l\'hormonothérapie adjuvante',
      note: 'Évaluer le bénéfice en RCP : le HR de 0,79 reste dans les IC 95% incluant 1,0 pour le sous-groupe RH+',
    },
    warning: crclCat === 'moderate'
      ? `Insuffisance rénale modérée (CrCl ${crcl} mL/min) : dose 75% obligatoire`
      : 'Bénéfice de moindre niveau de preuve pour RH+/HER2- vs TN — décision à valider en RCP selon profil de risque',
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

  const weight = weightStr ? parseFloat(weightStr) : null;
  const height = heightStr ? parseFloat(heightStr) : null;
  const bsa = weight && height ? calcBSA(weight, height) : null;
  const crcl = crclStr ? parseFloat(crclStr) : null;

  const showSubtype = her2 === 'negative';
  const showChemo = showSubtype && subtype !== null;
  const showPCR = showChemo && priorChemo && priorChemo !== 'none';
  const showBRCA = showPCR && pCR === 'no' && subtype === 'triple_negative';

  const canCompute = her2 !== null && (
    her2 !== 'negative' || (subtype !== null && priorChemo !== null && pCR !== null)
  );

  const result = canCompute
    ? computeCapecitabine(her2, subtype, priorChemo, pCR, brca, crcl, bsa)
    : null;

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.background }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Stack.Screen
        options={{
          title: t('nav.capecitabine'),
          headerBackTitle: 'Outils',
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
            <Text style={[s.headerTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>Capécitabine Adjuvante</Text>
            <Text style={[s.headerSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>CREATE-X · CBCSG010 — HER2- · Résidu tumoral post-néoadjuvant</Text>
            <Text style={[s.headerPre, { color: ACCENT, fontFamily: 'Inter-Medium' }]}>Triple Négatif · Luminal RH+/HER2-</Text>
          </View>
        </View>

        {/* Evidence */}
        <View style={[s.evidenceBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.evidenceTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>Essais pivots — CREATE-X & CBCSG010</Text>
          {[
            ['CREATE-X TN', 'DFS HR 0,58 ; OS HR 0,41 — bénéfice en survie globale (NEJM 2017)'],
            ['CREATE-X RH+', 'DFS HR 0,79 — bénéfice modéré, seuil d\'IC non franchi'],
            ['CBCSG010', 'DFS HR 0,64 — confirmé en population asiatique (Lancet Oncol 2021)'],
            ['Dose standard', '1250 mg/m² × 2/j — j1–j14 / 21j × 8 cycles (6 mois)'],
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
            { label: 'HER2 négatif', value: 'negative' as HER2Status, sublabel: 'IHC 0-1 ou FISH-' },
            { label: 'HER2 positif', value: 'positive' as HER2Status, sublabel: 'IHC 3+ ou FISH+' },
          ]}
          value={her2} onChange={handleHer2Change} colors={colors} accentColor={ACCENT} />

        {showSubtype && (
          <SelectorRow label={t('toolScreens.capeSubtype')}
            options={[
              { label: 'Triple Négatif', value: 'triple_negative' as TumorSubtype, sublabel: 'RE-/RP-/HER2-' },
              { label: 'Luminal RH+', value: 'luminal_rh_pos' as TumorSubtype, sublabel: 'RE+ ou RP+, HER2-' },
            ]}
            value={subtype} onChange={setSubtype} colors={colors} accentColor={ACCENT} />
        )}

        {showChemo && (
          <SelectorRow label={t('toolScreens.capeNeoProto')}
            options={[
              { label: 'Anthracycline + Taxane', value: 'anthracycline_taxane' as PriorChemo, sublabel: 'AC-T, FEC-T, ddAC-T, TCH' },
              { label: 'Taxane seul', value: 'taxane_only' as PriorChemo, sublabel: 'TC × 4-6, Taxol ×12' },
              { label: 'Autre protocole', value: 'other' as PriorChemo, sublabel: 'Hors anthracycline/taxane' },
              { label: 'Pas de néoadjuvant', value: 'none' as PriorChemo },
            ]}
            value={priorChemo} onChange={handlePriorChemoChange} colors={colors} accentColor="#1A7B6E" />
        )}

        {showPCR && (
          <SelectorRow label={t('toolScreens.capePCR')}
            hint="ypT0/is ypN0 — évaluée sur la pièce opératoire"
            options={[
              { label: 'pCR obtenu', value: 'yes' as PCRStatus, sublabel: 'ypT0/is ypN0' },
              { label: 'Non-pCR', value: 'no' as PCRStatus, sublabel: 'Résidu tumoral' },
            ]}
            value={pCR} onChange={setPCR} colors={colors} accentColor="#1A7B6E" />
        )}

        {showBRCA && (
          <SelectorRow label={t('toolScreens.olapGBRCA')}
            hint="Permet de hiérarchiser Olaparib vs Capécitabine si TN non-pCR"
            options={[
              { label: 'MUTÉ', value: 'positive' as BRCAStatus, sublabel: 'gBRCA1/2+' },
              { label: 'Non muté', value: 'negative' as BRCAStatus },
              { label: 'Non testé', value: 'unknown' as BRCAStatus },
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
            <NumericInput label="Poids" value={weightStr} onChangeText={setWeightStr} unit="kg" placeholder="ex : 62" colors={colors} accent={ACCENT} />
            <NumericInput label="Taille" value={heightStr} onChangeText={setHeightStr} unit="cm" placeholder="ex : 165" colors={colors} accent={ACCENT} />
            {bsa !== null && (
              <View style={[s.bsaResult, { backgroundColor: ACCENT + '10', borderColor: ACCENT + '30' }]}>
                <Text style={[s.bsaResultText, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
                  BSA = {bsa.toFixed(2)} m²
                </Text>
                <Text style={[s.bsaResultSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  Dose 1250 mg/m² : {Math.round(1250 * bsa)} mg × 2/j{'\n'}
                  Dose 1000 mg/m² : {Math.round(1000 * bsa)} mg × 2/j{'\n'}
                  Dose 75% (IR modérée) : {Math.round(1250 * bsa * 0.75)} mg × 2/j
                </Text>
              </View>
            )}
            <NumericInput
              label="Clairance créatinine (Cockcroft)"
              hint="Adapte automatiquement la dose recommandée"
              value={crclStr} onChangeText={setCrclStr} unit="mL/min" placeholder="ex : 75"
              colors={colors} accent={ACCENT} />
            {crcl !== null && (
              <View style={[s.bsaResult, {
                backgroundColor: crcl < 30 ? '#EF444415' : crcl < 51 ? '#F59E0B15' : colors.muted,
                borderColor: crcl < 30 ? '#EF444440' : crcl < 51 ? '#F59E0B40' : colors.border,
              }]}>
                <Text style={[s.bsaResultText, {
                  color: crcl < 30 ? '#EF4444' : crcl < 51 ? '#F59E0B' : colors.text,
                  fontFamily: 'Inter-Bold',
                }]}>
                  CrCl = {crcl} mL/min — {crcl >= 51 ? 'Normale (dose pleine)' : crcl >= 30 ? 'Modérée (dose 75%)' : 'Sévère (CONTRE-INDIQUÉ)'}
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Result */}
        {result && (
          <View style={[s.resultCard, { backgroundColor: colors.card, borderColor: result.eligible ? ACCENT + '55' : colors.border, borderWidth: result.eligible ? 1.5 : 1 }]}>
            <View style={[s.resultHeader, { backgroundColor: result.eligible ? ACCENT + '12' : colors.muted }]}>
              <Ionicons name={result.eligible ? 'checkmark-circle-outline' : 'close-circle-outline'} size={18} color={result.eligible ? ACCENT : colors.mutedForeground} style={{ marginRight: 10 }} />
              <View style={{ flex: 1 }}>
                <Text style={[s.verdictText, { color: result.eligible ? ACCENT : colors.mutedForeground, fontFamily: 'Inter-Bold' }]}>
                  {result.eligible ? 'ÉLIGIBLE — Capécitabine indiquée' : 'NON ÉLIGIBLE'}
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
                    { icon: 'time-outline' as const, label: 'Durée', value: result.doseInfo.duration },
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
                  {expanded ? 'Masquer le détail' : 'Voir le détail des critères'}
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
          <Text style={[s.notesTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>Points pratiques — Capécitabine</Text>
          {[
            ['Surveillance HFS', 'Syndrome main-pied (Hand-Foot Syndrome) : échelle NCI-CTCAE grades 1-3 — crème émolliente préventive dès j1'],
            ['Séquence', 'Débuter après cicatrisation de la plaie et fin de la radiothérapie — compatible avec l\'hormonothérapie'],
            ['Toxicité digestive', 'Diarrhée grade 2 : lopéramide + réduction de dose 25% — grade 3 : arrêt temporaire'],
            ['Interactions', 'Anticoagulants oraux (AVK) : potentialisation, INR à surveiller hebdomadairement au départ'],
            ['Grossesse', 'Tératogène — contraception efficace obligatoire pendant traitement et ≥ 6 mois après arrêt'],
            ['Hiérarchie TN', 'TN gBRCA+ non-pCR : Olaparib > Capécitabine (OS OlympiA). Si KEYNOTE-522 : pembrolizumab adjuvant concurrent possible'],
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
            Outil d'aide à la décision — toute prescription de capécitabine doit être validée en RCP, avec vérification du bilan rénal, hépatique et hématologique avant démarrage.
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
