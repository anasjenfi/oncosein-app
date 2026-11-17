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
  t: (key: string) => string,
): OlaparibResult {
  // ── Absolute exclusion criteria ──────────────────────────────────────────
  if (brca !== 'positive') {
    return {
      eligible: false,
      mainReason: brca === 'unknown'
        ? t('olaparibCalc.olaparib.statutBrcaGerminaleInconnu')
        : t('olaparibCalc.olaparib.mutationGerminaleBrca12'),
      pathway: '',
      criteriaDetail: [
        t('olaparibCalc.olaparib.gbrca12NegatifOu'),
        t('olaparibCalc.olaparib.lOlaparibAdjuvantN'),
        brca === 'unknown' ? t('olaparibCalc.olaparib.orienterVersConsultationD') : '',
      ].filter(Boolean),
    };
  }

  if (her2 === 'positive') {
    return {
      eligible: false,
      mainReason: t('olaparibCalc.olaparib.her2OlaparibAdjuvantNon'),
      pathway: '',
      criteriaDetail: [
        t('olaparibCalc.olaparib.statutHer2PositifCritere'),
        t('olaparibCalc.olaparib.pourLesTumeursHer2'),
        t('olaparibCalc.olaparib.olaparibPeutEtreEnvisage'),
      ],
    };
  }

  if (!subtype || !setting) {
    return {
      eligible: false,
      mainReason: t('olaparibCalc.olaparib.renseignezTousLesParametres'),
      pathway: '',
      criteriaDetail: [],
    };
  }

  if (setting === 'none') {
    return {
      eligible: false,
      mainReason: t('olaparibCalc.olaparib.olaparibAdjuvantNecessiteQu'),
      pathway: '',
      criteriaDetail: [
        t('olaparibCalc.olaparib.chimiotherapieNonRealiseeCritere'),
        t('olaparibCalc.olaparib.olympiaOlaparibDemarreApres'),
        t('olaparibCalc.olaparib.enLAbsenceDe'),
      ],
    };
  }

  // ── Triple Négatif gBRCA+ ─────────────────────────────────────────────────
  if (subtype === 'triple_negative') {
    if (setting === 'neoadjuvant') {
      if (pCR === 'yes') {
        return {
          eligible: false,
          mainReason: t('olaparibCalc.olaparib.pcrObtenuApresNeoadjuvant'),
          pathway: t('olaparibCalc.olaparib.tripleNegatifNeoadjuvant'),
          criteriaDetail: [
            t('olaparibCalc.olaparib.gbrca12Mute'),
            t('olaparibCalc.olaparib.her2'),
            t('olaparibCalc.olaparib.tripleNegatif'),
            t('olaparibCalc.olaparib.neoadjuvantAvecPcrOlympia'),
            t('olaparibCalc.olaparib.enCasDePcr'),
            t('olaparibCalc.olaparib.siKeynote522Realise'),
          ],
          warning: t('olaparibCalc.olaparib.confirmerEnRcpLes'),
        };
      }
      if (pCR === 'no') {
        return {
          eligible: true,
          mainReason: t('olaparibCalc.olaparib.tripleNegatifGbrca12'),
          pathway: t('olaparibCalc.olaparib.tripleNegatifNeoadjuvantNon'),
          criteriaDetail: [
            t('olaparibCalc.olaparib.gbrca12Mute'),
            t('olaparibCalc.olaparib.her2'),
            t('olaparibCalc.olaparib.tripleNegatif'),
            t('olaparibCalc.olaparib.neoadjuvantAvecResiduTumoral'),
            t('olaparibCalc.olaparib.critereOlympiaRempliReduction'),
            t('olaparibCalc.olaparib.noteSiPembrolizumabAdministre'),
          ],
        };
      }
      return {
        eligible: false,
        mainReason: t('olaparibCalc.olaparib.preciserLeStatutDe'),
        pathway: t('olaparibCalc.olaparib.tripleNegatifNeoadjuvant'),
        criteriaDetail: [t('olaparibCalc.olaparib.statutPcrNonRenseigne')],
      };
    }

    if (setting === 'adjuvant') {
      const isT2plus = tStage === 'T2' || tStage === 'T3' || tStage === 'T4';
      const isN1plus = nStage === 'N1' || nStage === 'N2plus';
      const eligible = isT2plus || isN1plus;

      return {
        eligible,
        mainReason: eligible
          ? t('olaparibCalc.olaparib.tripleNegatifGbrca122').replace('{0}', String(isN1plus ? `${nStage === 'N2plus' ? '≥ 4 N+' : '1-3 N+'}` : '')).replace('{1}', String(isT2plus ? `pT${tStage?.replace('T', '')}` : ''))
          : t('olaparibCalc.olaparib.pt1n0TnGbrcaRisque'),
        pathway: t('olaparibCalc.olaparib.tripleNegatifAdjuvantD'),
        criteriaDetail: [
          t('olaparibCalc.olaparib.gbrca12Mute'),
          t('olaparibCalc.olaparib.her2'),
          t('olaparibCalc.olaparib.tripleNegatif'),
          t('olaparibCalc.olaparib.adjuvantSansNeoadjuvant'),
          `• pT : ${tStage ?? t('olaparibCalc.olaparib.nonRenseigne')} ${isT2plus ? '✓ ≥ pT2' : tStage ? '✗ pT1' : ''}`,
          `• pN : ${nStage === 'N0' ? 'N0' : nStage === 'N1' ? '1-3 N+' : '≥ 4 N+'} ${isN1plus ? '✓ ≥ pN1' : '✗ N0'}`,
          eligible
            ? t('olaparibCalc.olaparib.critereOlympiaAdjuvantRempli')
            : t('olaparibCalc.olaparib.pt1n0LeRisqueResiduel'),
        ],
        warning: eligible
          ? t('olaparibCalc.olaparib.demarrerApresLaFin')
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
          mainReason: t('olaparibCalc.olaparib.pcrObtenuOlaparibNon'),
          pathway: t('olaparibCalc.olaparib.rhHer2NeoadjuvantPcr'),
          criteriaDetail: [
            t('olaparibCalc.olaparib.gbrca12Mute'),
            t('olaparibCalc.olaparib.her2'),
            '• RH+ ✓',
            t('olaparibCalc.olaparib.neoadjuvantAvecPcrCps'),
            t('olaparibCalc.olaparib.enCasDePcr2'),
          ],
        };
      }
      if (pCR === 'no') {
        const hasCpseEG = cpseEG !== null;
        const cpseEligible = hasCpseEG && cpseEG >= 3;

        return {
          eligible: cpseEligible,
          mainReason: cpseEligible
            ? t('olaparibCalc.olaparib.rhHer2Gbrca12').replace('{0}', String(cpseEG))
            : hasCpseEG
              ? t('olaparibCalc.olaparib.rhHer2Gbrca122').replace('{0}', String(cpseEG))
              : t('olaparibCalc.olaparib.rhHer2Gbrca123'),
          pathway: t('olaparibCalc.olaparib.rhHer2NeoadjuvantNon'),
          criteriaDetail: [
            t('olaparibCalc.olaparib.gbrca12Mute'),
            t('olaparibCalc.olaparib.her2'),
            '• RH+ ✓',
            t('olaparibCalc.olaparib.neoadjuvantAvecResiduTumoral'),
            t('olaparibCalc.olaparib.scoreCpsEg').replace('{0}', String(hasCpseEG ? cpseEG : t('olaparibCalc.olaparib.nonRenseigne'))).replace('{1}', String(cpseEligible ? '✓ ≥ 3' : hasCpseEG ? '✗ < 3' : t('olaparibCalc.olaparib.requis'))),
            'CPS-EG = Clinical Pathological Stage + Estrogen Receptor + Grade (MD Anderson calculator)',
            hasCpseEG && !cpseEligible
              ? t('olaparibCalc.olaparib.cpsEg3Risque').replace('{0}', String(cpseEG))
              : !hasCpseEG
                ? t('olaparibCalc.olaparib.calculerLeScoreCps')
                : '',
          ].filter(Boolean),
          warning: cpseEligible
            ? t('olaparibCalc.olaparib.demarrerApresLaFin2')
            : undefined,
        };
      }
      return {
        eligible: false,
        mainReason: t('olaparibCalc.olaparib.preciserLeStatutDe2'),
        pathway: t('olaparibCalc.olaparib.rhHer2Neoadjuvant'),
        criteriaDetail: [t('olaparibCalc.olaparib.statutPcrNonRenseigne2')],
      };
    }

    if (setting === 'adjuvant') {
      const isN2plus = nStage === 'N2plus';

      return {
        eligible: isN2plus,
        mainReason: isN2plus
          ? t('olaparibCalc.olaparib.rhHer2Gbrca124')
          : t('olaparibCalc.olaparib.rhHer2Gbrca125').replace('{0}', String(nStage === 'N0' ? 'N0' : '1-3 N+')),
        pathway: t('olaparibCalc.olaparib.rhHer2AdjuvantD'),
        criteriaDetail: [
          t('olaparibCalc.olaparib.gbrca12Mute'),
          t('olaparibCalc.olaparib.her2'),
          '• RH+ ✓',
          t('olaparibCalc.olaparib.adjuvantSansNeoadjuvant'),
          `• pN : ${nStage === 'N0' ? 'N0' : nStage === 'N1' ? '1-3 N+' : '≥ 4 N+ (pN2+)'} ${isN2plus ? t('olaparibCalc.olaparib.critereOlympiaRempli') : t('olaparibCalc.olaparib.seuilNonAtteint')}`,
          isN2plus
            ? t('olaparibCalc.olaparib.olympiaAdjuvantRhHer2')
            : t('olaparibCalc.olaparib.olympiaRhHer2En'),
          !isN2plus && nStage === 'N1'
            ? t('olaparibCalc.olaparib.alternativePourN1Haut')
            : '',
        ].filter(Boolean),
        warning: isN2plus
          ? t('olaparibCalc.olaparib.siIndicationCdk46i')
          : undefined,
      };
    }
  }

  return {
    eligible: false,
    mainReason: t('olaparibCalc.olaparib.parametresInsuffisantsPourEvaluer'),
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

  const cpseEG = cpseEGStr !== '' ? parseDecimal(cpseEGStr) : null;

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
    ? computeOlaparib(brca!, her2 ?? 'negative', subtype, setting, pCR, cpseEG, tStage, nStage, t)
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
          headerBackTitle: t('tabs.tools'),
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
              {t('olaparibCalc.ui.olympiaTrialGbrca12')}
            </Text>
            <Text style={[s.headerPre, { color: ACCENT, fontFamily: 'Inter-Medium' }]}>
              {t('olaparibCalc.ui.tripleNegatifLuminalRh')}
            </Text>
          </View>
        </View>

        {/* Evidence box */}
        <View style={[s.evidenceBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.evidenceTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
            {t('olaparibCalc.ui.olympiaTuttNejm2021')}
          </Text>
          {[
            ['iDFS', t('olaparibCalc.ui.hr058Reduction')],
            ['DDFS', t('olaparibCalc.ui.hr057Reduction')],
            ['OS', t('olaparibCalc.ui.hr068Benefice')],
            ['Dose', t('olaparibCalc.ui.k300Mg2J')],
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
          hint={t('olaparibCalc.ui.testEnSangPeripherique')}
          options={[
            { label: t('olaparibCalc.ui.mute'), value: 'positive' as BRCAStatus, sublabel: t('olaparibCalc.ui.gbrca1OuGbrca2') },
            { label: t('olaparibCalc.ui.nonMute'), value: 'negative' as BRCAStatus },
            { label: t('olaparibCalc.ui.nonTeste'), value: 'unknown' as BRCAStatus },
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
              { label: t('olaparibCalc.ui.her2Negatif'), value: 'negative' as HER2Status, sublabel: t('olaparibCalc.ui.ihc01Ou') },
              { label: t('olaparibCalc.ui.her2Positif'), value: 'positive' as HER2Status, sublabel: t('olaparibCalc.ui.ihc3OuFish') },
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
              { label: t('olaparibCalc.ui.tripleNegatif'), value: 'triple_negative' as TumorSubtype, sublabel: 'RE-/RP-/HER2-' },
              { label: t('olaparibCalc.ui.luminalRh'), value: 'luminal_rh_pos' as TumorSubtype, sublabel: t('olaparibCalc.ui.reOuRpHer2') },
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
              { label: t('olaparibCalc.ui.neoadjuvante'), value: 'neoadjuvant' as ChemoSetting, sublabel: t('olaparibCalc.ui.avantChirurgie') },
              { label: t('olaparibCalc.ui.adjuvante'), value: 'adjuvant' as ChemoSetting, sublabel: t('olaparibCalc.ui.apresChirurgie') },
              { label: t('olaparibCalc.ui.pasDeChimio'), value: 'none' as ChemoSetting },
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
            hint={t('olaparibCalc.ui.ypt0ypn0OuYpt0Is')}
            options={[
              { label: t('olaparibCalc.ui.pcrObtenu'), value: 'yes' as PCRStatus, sublabel: 'ypT0/is ypN0' },
              { label: 'Non-pCR', value: 'no' as PCRStatus, sublabel: t('olaparibCalc.ui.residuTumoral') },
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
                placeholder={`${t('toolScreens.exAbbr')} 3`}
                placeholderTextColor={colors.mutedForeground}
              />
              <Text style={[s.inputUnit, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>pts</Text>
            </View>
            <View style={[s.cpseLinkBox, { backgroundColor: ACCENT + '0A', borderColor: ACCENT + '25' }]}>
              <Ionicons name="open-outline" size={12} color={ACCENT} style={{ marginRight: 6 }} />
              <Text style={[s.cpseLink, { color: ACCENT, fontFamily: 'Inter-Regular' }]}>
                {t('olaparibCalc.ui.calculCpsEgMdanderson')}
              </Text>
            </View>
            <Text style={[s.inputHint, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('olaparibCalc.ui.seuilOlympiaRhHer2')}
            </Text>
          </View>
        )}

        {showStaging && (
          <>
            <SelectorRow
              label={t('olaparibCalc.ui.stadeTumoralDefinitifPt')}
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
              label={t('olaparibCalc.ui.envahissementGanglionnaireDefinitifPn')}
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
                  {result.eligible ? t('olaparibCalc.ui.eligibleOlaparibIndique') : t('olaparibCalc.ui.nonEligible')}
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
                    <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{t('olaparibCalc.ui.dose')}</Text>
                    <Text style={[s.doseValue, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{t('olaparibCalc.ui.olaparib300Mg2')}</Text>
                  </View>
                  <View style={s.doseRow}>
                    <Ionicons name="time-outline" size={13} color={ACCENT} style={{ marginRight: 6 }} />
                    <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{t('olaparibCalc.ui.duree')}</Text>
                    <Text style={[s.doseValue, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{t('olaparibCalc.ui.k12MoisApresChimio')}</Text>
                  </View>
                  <View style={s.doseRow}>
                    <Ionicons name="information-circle-outline" size={13} color={ACCENT} style={{ marginRight: 6 }} />
                    <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{t('olaparibCalc.ui.essai')}</Text>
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
                  {expanded ? t('common.hideCriteria') : t('common.showCriteria')}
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
            {t('olaparibCalc.ui.pointsClesOlaparibAdjuvant')}
          </Text>
          {[
            [t('olaparibCalc.ui.sequence'), t('olaparibCalc.ui.apresChimioNeoAdjuvante')],
            [t('olaparibCalc.ui.association'), t('olaparibCalc.ui.rhDebuterHormonotherapieEn')],
            [t('olaparibCalc.ui.vsCdk46i'), t('olaparibCalc.ui.siEligibleOlaparibEt')],
            [t('olaparibCalc.ui.surveillance'), t('olaparibCalc.ui.nfsMensuelleToleranceDigestive')],
            [t('olaparibCalc.ui.oncogenetique'), t('olaparibCalc.ui.testBrcaSurSang')],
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
            {t('olaparibCalc.ui.outilDAideA')}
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
