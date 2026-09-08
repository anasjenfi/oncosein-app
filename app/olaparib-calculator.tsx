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
type BRCAStatus = 'positive' | 'negative' | 'unknown';
type HER2Status = 'negative' | 'positive';
type TumorSubtype = 'triple_negative' | 'luminal_rh_pos';
type ChemoSetting = 'neoadjuvant' | 'adjuvant' | 'none';
type PCRStatus = 'yes' | 'no';
type TStage = 'T1' | 'T2' | 'T3' | 'T4';
type NStage = 'N0' | 'N1' | 'N2plus';

interface OlaparibResult {
  eligible: boolean;
  mainReason: string;
  pathway: string;
  criteriaDetail: string[];
  warning?: string;
}

// ─── OlympiA Eligibility Logic (SENORIF 2026 / OlympiA trial) ─────────────────
function computeOlaparib(
  brca: BRCAStatus,
  her2: HER2Status,
  subtype: TumorSubtype | null,
  setting: ChemoSetting | null,
  pCR: PCRStatus | null,
  cpseEG: number | null,
  tStage: TStage | null,
  nStage: NStage | null,
): OlaparibResult {
  // ── Absolute exclusion criteria ──────────────────────────────────────────
  if (brca !== 'positive') {
    return {
      eligible: false,
      mainReason: brca === 'unknown'
        ? 'Statut BRCA germinale inconnu — test BRCA obligatoire avant toute décision'
        : 'Mutation germinale BRCA1/2 absente — Olaparib non indiqué en adjuvant (OlympiA : gBRCA1/2 uniquement)',
      pathway: '',
      criteriaDetail: [
        '• gBRCA1/2 : NÉGATIF ou non testé — critère obligatoire non rempli',
        'L\'olaparib adjuvant n\'a de bénéfice démontré que chez les patientes gBRCA1/2 mutées (OlympiA)',
        brca === 'unknown' ? 'Orienter vers consultation d\'oncogénétique en urgence (délai < 4 semaines si chimiothérapie planifiée)' : '',
      ].filter(Boolean),
    };
  }

  if (her2 === 'positive') {
    return {
      eligible: false,
      mainReason: 'HER2+ : Olaparib adjuvant non indiqué — OlympiA a exclu les tumeurs HER2+',
      pathway: '',
      criteriaDetail: [
        '• Statut HER2 : POSITIF — critère d\'exclusion OlympiA',
        'Pour les tumeurs HER2+, le traitement post-néoadjuvant est T-DM1 si résidu tumoral (KATHERINE)',
        'Olaparib peut être envisagé en situation métastatique si gBRCA+ et progression sous anti-HER2 (selon guideline)',
      ],
    };
  }

  if (!subtype || !setting) {
    return {
      eligible: false,
      mainReason: 'Renseignez tous les paramètres pour évaluer l\'éligibilité',
      pathway: '',
      criteriaDetail: [],
    };
  }

  if (setting === 'none') {
    return {
      eligible: false,
      mainReason: 'Olaparib adjuvant nécessite qu\'une chimiothérapie (néo)adjuvante ait été réalisée',
      pathway: '',
      criteriaDetail: [
        '• Chimiothérapie : non réalisée — critère OlympiA non rempli',
        'OlympiA : Olaparib démarré après la fin de la chimiothérapie et de la radiothérapie',
        'En l\'absence de chimiothérapie, l\'Olaparib n\'a pas été évalué en adjuvant',
      ],
    };
  }

  // ── Triple Négatif gBRCA+ ─────────────────────────────────────────────────
  if (subtype === 'triple_negative') {
    if (setting === 'neoadjuvant') {
      if (pCR === 'yes') {
        return {
          eligible: false,
          mainReason: 'pCR obtenu après néoadjuvant — Olaparib non recommandé en cas de réponse complète chez le TN gBRCA+',
          pathway: 'Triple Négatif · Néoadjuvant',
          criteriaDetail: [
            '• gBRCA1/2 : MUTÉ ✓',
            '• HER2- ✓',
            '• Triple Négatif ✓',
            '• Néoadjuvant avec pCR : ✗ — OlympiA indique une réduction relative du risque dans le groupe non-pCR',
            'En cas de pCR TN : le pronostic est bon, l\'ajout d\'olaparib n\'a pas de bénéfice démontré dans ce groupe',
            'Si KEYNOTE-522 réalisé avec pembrolizumab : continuer pembrolizumab × 9 cycles adjuvants',
          ],
          warning: 'Confirmer en RCP — les données long terme pour pCR + gBRCA sont en cours d\'analyse',
        };
      }
      if (pCR === 'no') {
        return {
          eligible: true,
          mainReason: 'Triple Négatif gBRCA1/2 muté avec résidu tumoral après néoadjuvant — ÉLIGIBLE OlympiA',
          pathway: 'Triple Négatif · Néoadjuvant · Non-pCR',
          criteriaDetail: [
            '• gBRCA1/2 : MUTÉ ✓',
            '• HER2- ✓',
            '• Triple Négatif ✓',
            '• Néoadjuvant avec résidu tumoral (non-pCR) ✓',
            'Critère OlympiA rempli — réduction du risque de récidive invasive de 42% (HR 0,57)',
            'Note : si pembrolizumab administré en néoadjuvant (KEYNOTE-522), ajouter pembrolizumab × 9 cycles en concomitant (schémas compatibles)',
          ],
        };
      }
      return {
        eligible: false,
        mainReason: 'Préciser le statut de réponse histologique (pCR / non-pCR) après néoadjuvant',
        pathway: 'Triple Négatif · Néoadjuvant',
        criteriaDetail: ['• Statut pCR : non renseigné'],
      };
    }

    if (setting === 'adjuvant') {
      const isT2plus = tStage === 'T2' || tStage === 'T3' || tStage === 'T4';
      const isN1plus = nStage === 'N1' || nStage === 'N2plus';
      const eligible = isT2plus || isN1plus;

      return {
        eligible,
        mainReason: eligible
          ? `Triple Négatif gBRCA1/2 muté · ${isN1plus ? `${nStage === 'N2plus' ? '≥ 4 N+' : '1-3 N+'}` : ''} ${isT2plus ? `pT${tStage?.replace('T', '')}` : ''} — ÉLIGIBLE OlympiA en adjuvant`
          : 'pT1N0 TN gBRCA+ — risque trop faible pour l\'indication OlympiA en adjuvant',
        pathway: 'Triple Négatif · Adjuvant d\'emblée',
        criteriaDetail: [
          '• gBRCA1/2 : MUTÉ ✓',
          '• HER2- ✓',
          '• Triple Négatif ✓',
          '• Adjuvant (sans néoadjuvant)',
          `• pT : ${tStage ?? 'non renseigné'} ${isT2plus ? '✓ ≥ pT2' : tStage ? '✗ pT1' : ''}`,
          `• pN : ${nStage === 'N0' ? 'N0' : nStage === 'N1' ? '1-3 N+' : '≥ 4 N+'} ${isN1plus ? '✓ ≥ pN1' : '✗ N0'}`,
          eligible
            ? 'Critère OlympiA adjuvant rempli : pT2+ OU ≥ pN1'
            : 'pT1N0 : le risque résiduel est faible — OlympiA ne démontre pas de bénéfice dans ce groupe',
        ],
        warning: eligible
          ? 'Démarrer après la fin de la radiothérapie — ne pas administrer concomitant avec chimiothérapie'
          : undefined,
      };
    }
  }

  // ── RH+/HER2- (Luminal) gBRCA+ ───────────────────────────────────────────
  if (subtype === 'luminal_rh_pos') {
    if (setting === 'neoadjuvant') {
      if (pCR === 'yes') {
        return {
          eligible: false,
          mainReason: 'pCR obtenu — Olaparib non indiqué en adjuvant pour RH+/HER2- gBRCA+ en cas de réponse complète',
          pathway: 'RH+/HER2- · Néoadjuvant · pCR',
          criteriaDetail: [
            '• gBRCA1/2 : MUTÉ ✓',
            '• HER2- ✓',
            '• RH+ ✓',
            '• Néoadjuvant avec pCR : ✗ — CPS-EG non calculable (pas de résidu)',
            'En cas de pCR RH+HER2- : l\'hormonothérapie ± CDK4/6i adjuvant est la stratégie standard',
          ],
        };
      }
      if (pCR === 'no') {
        const hasCpseEG = cpseEG !== null;
        const cpseEligible = hasCpseEG && cpseEG >= 3;

        return {
          eligible: cpseEligible,
          mainReason: cpseEligible
            ? `RH+/HER2- gBRCA1/2 muté · non-pCR · CPS-EG ${cpseEG} (≥ 3) — ÉLIGIBLE OlympiA`
            : hasCpseEG
              ? `RH+/HER2- gBRCA1/2 muté · non-pCR · CPS-EG ${cpseEG} (< 3) — Non éligible OlympiA (risque insuffisant)`
              : 'RH+/HER2- gBRCA1/2 muté · non-pCR — Calculer le score CPS-EG pour finaliser l\'éligibilité',
          pathway: 'RH+/HER2- · Néoadjuvant · Non-pCR',
          criteriaDetail: [
            '• gBRCA1/2 : MUTÉ ✓',
            '• HER2- ✓',
            '• RH+ ✓',
            '• Néoadjuvant avec résidu tumoral (non-pCR) ✓',
            `• Score CPS-EG : ${hasCpseEG ? cpseEG : 'non renseigné'} ${cpseEligible ? '✓ ≥ 3' : hasCpseEG ? '✗ < 3' : '— requis'}`,
            'CPS-EG = Clinical Pathological Stage + Estrogen Receptor + Grade (MD Anderson calculator)',
            hasCpseEG && !cpseEligible
              ? `CPS-EG ${cpseEG} < 3 : risque résiduel insuffisant pour justifier l\'olaparib selon OlympiA`
              : !hasCpseEG
                ? 'Calculer le score CPS-EG sur https://www3.mdanderson.org/app/medcalc/cps-eg/'
                : '',
          ].filter(Boolean),
          warning: cpseEligible
            ? 'Démarrer après la fin de la radiothérapie — en association avec l\'hormonothérapie'
            : undefined,
        };
      }
      return {
        eligible: false,
        mainReason: 'Préciser le statut de réponse histologique (pCR / non-pCR)',
        pathway: 'RH+/HER2- · Néoadjuvant',
        criteriaDetail: ['• Statut pCR : non renseigné — requis pour RH+/HER2-'],
      };
    }

    if (setting === 'adjuvant') {
      const isN2plus = nStage === 'N2plus';

      return {
        eligible: isN2plus,
        mainReason: isN2plus
          ? 'RH+/HER2- gBRCA1/2 muté · ≥ 4 N+ — ÉLIGIBLE OlympiA adjuvant'
          : `RH+/HER2- gBRCA1/2 muté · ${nStage === 'N0' ? 'N0' : '1-3 N+'} — Critère OlympiA adjuvant non atteint (seuil : ≥ 4 N+)`,
        pathway: 'RH+/HER2- · Adjuvant d\'emblée',
        criteriaDetail: [
          '• gBRCA1/2 : MUTÉ ✓',
          '• HER2- ✓',
          '• RH+ ✓',
          '• Adjuvant (sans néoadjuvant)',
          `• pN : ${nStage === 'N0' ? 'N0' : nStage === 'N1' ? '1-3 N+' : '≥ 4 N+ (pN2+)'} ${isN2plus ? '✓ critère OlympiA rempli' : '✗ seuil non atteint'}`,
          isN2plus
            ? 'OlympiA adjuvant RH+HER2- : ≥ 4 N+ confirmé — réduction du risque de récidive invasive 42% (HR 0,58)'
            : 'OlympiA RH+HER2- en adjuvant : critère ≥ 4 N+ requis. Pour 1-3 N+, envisager abemaciclib (monarchE) ± olaparib si néoadjuvant non-pCR + CPS-EG ≥ 3',
          !isN2plus && nStage === 'N1'
            ? 'Alternative pour N1 haut risque : discuter traitement néoadjuvant pour permettre l\'évaluation pCR + CPS-EG'
            : '',
        ].filter(Boolean),
        warning: isN2plus
          ? 'Si indication CDK4/6i (abemaciclib) concomitante : l\'olaparib est à privilégier — bénéfice en OS démontré dans OlympiA (HR 0,68) vs absence de données OS pour abemaciclib adjuvant à ce jour'
          : undefined,
      };
    }
  }

  return {
    eligible: false,
    mainReason: 'Paramètres insuffisants pour évaluer l\'éligibilité',
    pathway: '',
    criteriaDetail: [],
  };
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function SelectorRow<T extends string>({
  label,
  hint,
  options,
  value,
  onChange,
  colors,
  accentColor,
}: {
  label: string;
  hint?: string;
  options: { label: string; value: T; sublabel?: string }[];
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
      {hint ? (
        <Text style={[s.selectorHint, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {hint}
        </Text>
      ) : null}
      <View style={s.selectorRow}>
        {options.map((opt) => {
          const active = value === opt.value;
          return (
            <TouchableOpacity
              key={opt.value}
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
              {opt.sublabel ? (
                <Text style={[s.selectorBtnSub, { color: active ? '#ffffffCC' : colors.mutedForeground + '99', fontFamily: 'Inter-Regular' }]}>
                  {opt.sublabel}
                </Text>
              ) : null}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
const ACCENT = '#E05A8C';

export default function OlaparibCalculator() {
  const colors = useColors();
  const { t } = useLanguage();

  const [brca, setBrca] = useState<BRCAStatus | null>(null);
  const [her2, setHer2] = useState<HER2Status | null>(null);
  const [subtype, setSubtype] = useState<TumorSubtype | null>(null);
  const [setting, setSetting] = useState<ChemoSetting | null>(null);
  const [pCR, setPCR] = useState<PCRStatus | null>(null);
  const [cpseEGStr, setCpseEGStr] = useState('');
  const [tStage, setTStage] = useState<TStage | null>(null);
  const [nStage, setNStage] = useState<NStage | null>(null);

  const cpseEG = cpseEGStr !== '' ? parseFloat(cpseEGStr) : null;

  // Reset dependent fields when upstream changes
  function handleBrcaChange(v: BRCAStatus) {
    setBrca(v);
    if (v !== 'positive') { setHer2(null); setSubtype(null); setSetting(null); setPCR(null); }
  }
  function handleHer2Change(v: HER2Status) {
    setHer2(v);
    if (v !== 'negative') { setSubtype(null); setSetting(null); setPCR(null); }
  }
  function handleSettingChange(v: ChemoSetting) {
    setSetting(v);
    setPCR(null);
    setCpseEGStr('');
  }

  const showSubtype = brca === 'positive' && her2 === 'negative';
  const showSetting = showSubtype && subtype !== null;
  const showPCR = showSetting && setting === 'neoadjuvant';
  const showCpseEG = showPCR && pCR === 'no' && subtype === 'luminal_rh_pos';
  const showStaging = showSetting && setting === 'adjuvant';

  const canCompute = brca !== null && (
    brca !== 'positive' ||
    (her2 !== null && (
      her2 !== 'negative' ||
      (subtype !== null && setting !== null && (
        setting !== 'neoadjuvant' || pCR !== null
      ))
    ))
  );

  const result = canCompute
    ? computeOlaparib(brca!, her2 ?? 'negative', subtype, setting, pCR, cpseEG, tStage, nStage)
    : null;

  const [expanded, setExpanded] = useState(false);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Stack.Screen
        options={{
          title: t('nav.olaparib'),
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
        <View style={[s.headerCard, { backgroundColor: ACCENT + '12', borderColor: ACCENT + '30' }]}>
          <View style={[s.headerIcon, { backgroundColor: ACCENT + '20' }]}>
            <Ionicons name="radio-button-on-outline" size={22} color={ACCENT} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.headerTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
              {t('toolScreens.olapHeroTitle')}
            </Text>
            <Text style={[s.headerSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              OlympiA trial — gBRCA1/2 · HER2- · SENORIF 2026
            </Text>
            <Text style={[s.headerPre, { color: ACCENT, fontFamily: 'Inter-Medium' }]}>
              Triple Négatif · Luminal RH+/HER2-
            </Text>
          </View>
        </View>

        {/* Evidence box */}
        <View style={[s.evidenceBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.evidenceTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
            OlympiA (Tutt, NEJM 2021 — 4 ans de suivi)
          </Text>
          {[
            ['iDFS', 'HR 0,58 — réduction récidive invasive 42%'],
            ['DDFS', 'HR 0,57 — réduction métastases distantes 43%'],
            ['OS', 'HR 0,68 — bénéfice en survie globale à 4 ans (p = 0,009)'],
            ['Dose', '300 mg × 2/j × 12 mois — après chimio et radiothérapie'],
          ].map(([label, value]) => (
            <View key={label} style={s.evidenceRow}>
              <View style={[s.evidencePill, { backgroundColor: ACCENT + '15' }]}>
                <Text style={[s.evidencePillText, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{label}</Text>
              </View>
              <Text style={[s.evidenceValue, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{value}</Text>
            </View>
          ))}
        </View>

        {/* BRCA status */}
        <Text style={[s.sectionLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
          {t('toolScreens.olapParams')}
        </Text>

        <SelectorRow
          label={t('toolScreens.olapGBRCA')}
          hint="Test en sang périphérique — mutation germinale pathogène confirmée"
          options={[
            { label: 'MUTÉ', value: 'positive' as BRCAStatus, sublabel: 'gBRCA1 ou gBRCA2' },
            { label: 'Non muté', value: 'negative' as BRCAStatus },
            { label: 'Non testé', value: 'unknown' as BRCAStatus },
          ]}
          value={brca}
          onChange={handleBrcaChange}
          colors={colors}
          accentColor={ACCENT}
        />

        {brca === 'positive' && (
          <SelectorRow
            label={t('toolScreens.olapHER2')}
            options={[
              { label: 'HER2 négatif', value: 'negative' as HER2Status, sublabel: 'IHC 0-1 ou FISH-' },
              { label: 'HER2 positif', value: 'positive' as HER2Status, sublabel: 'IHC 3+ ou FISH+' },
            ]}
            value={her2}
            onChange={handleHer2Change}
            colors={colors}
            accentColor={ACCENT}
          />
        )}

        {showSubtype && (
          <SelectorRow
            label={t('toolScreens.olapSubtype')}
            options={[
              { label: 'Triple Négatif', value: 'triple_negative' as TumorSubtype, sublabel: 'RE-/RP-/HER2-' },
              { label: 'Luminal RH+', value: 'luminal_rh_pos' as TumorSubtype, sublabel: 'RE+ ou RP+, HER2-' },
            ]}
            value={subtype}
            onChange={setSubtype}
            colors={colors}
            accentColor={ACCENT}
          />
        )}

        {showSetting && (
          <SelectorRow
            label={t('toolScreens.olapChemoCtx')}
            options={[
              { label: 'Néoadjuvante', value: 'neoadjuvant' as ChemoSetting, sublabel: 'Avant chirurgie' },
              { label: 'Adjuvante', value: 'adjuvant' as ChemoSetting, sublabel: 'Après chirurgie' },
              { label: 'Pas de chimio', value: 'none' as ChemoSetting },
            ]}
            value={setting}
            onChange={handleSettingChange}
            colors={colors}
            accentColor="#1A7B6E"
          />
        )}

        {showPCR && (
          <SelectorRow
            label={t('toolScreens.olapPCR')}
            hint="ypT0ypN0 ou ypT0/is ypN0 selon définition de l'essai"
            options={[
              { label: 'pCR obtenu', value: 'yes' as PCRStatus, sublabel: 'ypT0/is ypN0' },
              { label: 'Non-pCR', value: 'no' as PCRStatus, sublabel: 'Résidu tumoral' },
            ]}
            value={pCR}
            onChange={setPCR}
            colors={colors}
            accentColor="#1A7B6E"
          />
        )}

        {showCpseEG && (
          <View style={[s.inputCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[s.inputLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
              {t('toolScreens.olapCPSEG')}
            </Text>
            <View style={s.inputRow}>
              <TextInput
                style={[s.input, { color: colors.text, fontFamily: 'Inter-SemiBold', borderColor: colors.border }]}
                value={cpseEGStr}
                onChangeText={setCpseEGStr}
                keyboardType="decimal-pad"
                placeholder="ex : 3"
                placeholderTextColor={colors.mutedForeground}
              />
              <Text style={[s.inputUnit, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>pts</Text>
            </View>
            <View style={[s.cpseLinkBox, { backgroundColor: ACCENT + '0A', borderColor: ACCENT + '25' }]}>
              <Ionicons name="open-outline" size={12} color={ACCENT} style={{ marginRight: 6 }} />
              <Text style={[s.cpseLink, { color: ACCENT, fontFamily: 'Inter-Regular' }]}>
                Calcul CPS-EG : mdanderson.org/app/medcalc/cps-eg/
              </Text>
            </View>
            <Text style={[s.inputHint, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              Seuil OlympiA RH+/HER2- néoadjuvant : CPS-EG ≥ 3
            </Text>
          </View>
        )}

        {showStaging && (
          <>
            <SelectorRow
              label="Stade tumoral définitif (pT)"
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
            <SelectorRow
              label="Envahissement ganglionnaire définitif (pN)"
              options={[
                { label: 'N0', value: 'N0' as NStage },
                { label: 'N1 (1-3 N+)', value: 'N1' as NStage },
                { label: 'N2+ (≥ 4 N+)', value: 'N2plus' as NStage },
              ]}
              value={nStage}
              onChange={setNStage}
              colors={colors}
              accentColor="#1A7B6E"
            />
          </>
        )}

        {/* Result card */}
        {result && (
          <View style={[
            s.resultCard,
            {
              backgroundColor: colors.card,
              borderColor: result.eligible ? ACCENT + '55' : colors.border,
              borderWidth: result.eligible ? 1.5 : 1,
            },
          ]}>
            <View style={[s.resultHeader, { backgroundColor: result.eligible ? ACCENT + '12' : colors.muted }]}>
              <Ionicons
                name={result.eligible ? 'checkmark-circle-outline' : 'close-circle-outline'}
                size={18}
                color={result.eligible ? ACCENT : colors.mutedForeground}
                style={{ marginRight: 10 }}
              />
              <View style={{ flex: 1 }}>
                <Text style={[
                  s.verdictText,
                  { color: result.eligible ? ACCENT : colors.mutedForeground, fontFamily: 'Inter-Bold' },
                ]}>
                  {result.eligible ? 'ÉLIGIBLE — Olaparib indiqué' : 'NON ÉLIGIBLE'}
                </Text>
                {result.pathway ? (
                  <Text style={[s.pathwayText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                    {result.pathway}
                  </Text>
                ) : null}
              </View>
            </View>

            <View style={{ padding: 14 }}>
              <Text style={[s.reasonText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                {result.mainReason}
              </Text>

              {result.eligible && (
                <View style={[s.doseBox, { backgroundColor: ACCENT + '08', borderColor: ACCENT + '25' }]}>
                  <View style={s.doseRow}>
                    <Ionicons name="water-outline" size={13} color={ACCENT} style={{ marginRight: 6 }} />
                    <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>Dose : </Text>
                    <Text style={[s.doseValue, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>Olaparib 300 mg × 2/j en continu</Text>
                  </View>
                  <View style={s.doseRow}>
                    <Ionicons name="time-outline" size={13} color={ACCENT} style={{ marginRight: 6 }} />
                    <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>Durée : </Text>
                    <Text style={[s.doseValue, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>12 mois — après chimio et radiothérapie</Text>
                  </View>
                  <View style={s.doseRow}>
                    <Ionicons name="information-circle-outline" size={13} color={ACCENT} style={{ marginRight: 6 }} />
                    <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>Essai : </Text>
                    <Text style={[s.doseValue, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>OlympiA — Tutt, NEJM 2021</Text>
                  </View>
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
                    <Text key={i} style={[s.detailLine, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                      {line}
                    </Text>
                  ))}
                </View>
              )}
            </View>
          </View>
        )}

        {/* Key notes box */}
        <View style={[s.notesBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.notesTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
            Points clés — Olaparib adjuvant
          </Text>
          {[
            ['Séquence', 'Après chimio (néo)adjuvante complète + radiothérapie — ne jamais débuter pendant la chimio'],
            ['Association', 'RH+ : débuter hormonothérapie en concomitant (tamoxifène ou IA selon statut ménopausique)'],
            ['vs CDK4/6i', 'Si éligible Olaparib ET Abemaciclib (monarchE) : privilégier Olaparib (OS démontrée vs absence données OS monarchE)'],
            ['Surveillance', 'NFS mensuelle · Tolérance digestive et fatigue · Éviter grossesse (tératogène)'],
            ['Oncogénétique', 'Test BRCA sur sang périphérique systématique : TN < 60 ans, tous RH+ N+ avec indication chimio'],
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

        {/* Disclaimer */}
        <View style={[s.disclaimer, { backgroundColor: colors.warning + '10', borderColor: colors.warning + '30' }]}>
          <Ionicons name="warning-outline" size={13} color={colors.warning} style={{ marginRight: 8, marginTop: 1 }} />
          <Text style={[s.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Outil d'aide à la décision — toute indication d'Olaparib doit être validée en RCP et confirmée par un test BRCA germinale certifié (laboratoire accrédité).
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
  evidenceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  evidencePill: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, marginRight: 10, minWidth: 46, alignItems: 'center' },
  evidencePillText: { fontSize: 11 },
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
  inputLabel: { fontSize: 12, marginBottom: 8 },
  inputRow: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, fontSize: 18, paddingVertical: 6, paddingHorizontal: 12, borderWidth: 1, borderRadius: 10, marginRight: 10 },
  inputUnit: { fontSize: 14, width: 30 },
  inputHint: { fontSize: 11, marginTop: 8, lineHeight: 15 },
  cpseLinkBox: { flexDirection: 'row', alignItems: 'center', padding: 8, borderRadius: 8, borderWidth: 1, marginTop: 8 },
  cpseLink: { fontSize: 11, flex: 1 },
  resultCard: { borderRadius: 16, borderWidth: 1, marginBottom: 14, overflow: 'hidden' },
  resultHeader: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  verdictText: { fontSize: 14 },
  pathwayText: { fontSize: 11, marginTop: 2 },
  reasonText: { fontSize: 13, lineHeight: 19, marginBottom: 12 },
  doseBox: { padding: 12, borderRadius: 10, borderWidth: 1, marginBottom: 10 },
  doseRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
  doseLabel: { fontSize: 12 },
  doseValue: { fontSize: 12, flex: 1 },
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
