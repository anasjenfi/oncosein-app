import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Clipboard,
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
import { exportRCPAsPDF } from '@/utils/exportPDF';
import type { SavedCase } from '@/context/PatientContext';

// ─── Types ──────────────────────────────────────────────────────────────────

type MolecularSubtype =
  | 'luminal_a'
  | 'luminal_b_her2_neg'
  | 'luminal_b_her2_pos'
  | 'her2_enriched'
  | 'triple_negative';

type LineOfTherapy = 'first' | 'second' | 'third_plus';

type MenoStatus = 'pre' | 'post';

type Her2Status = 'positive' | 'her2low' | 'negative';

type BrainMeta = 'no' | 'yes' | 'only';

type VisceralCrisis = 'no' | 'yes';

type PD_L1 = 'positive' | 'negative' | 'unknown';

type BRCAStatus = 'positive' | 'negative' | 'unknown';

type Biomarker = 'true' | 'false' | 'unknown'; // mutated / wild type / not tested

type ECOGStatus = '0_1' | '2' | '3_4';

type MetSites = '1_2' | '3_plus';

type PriorTreatment =
  | 'cdk46'
  | 'endocrine'
  | 'tdxd'
  | 'tdm1'
  | 'pertuzumab'
  | 'parp'
  | 'pembro'
  | 'chemo_metastatic';

interface RecurrenceData {
  subtype: MolecularSubtype | null;
  line: LineOfTherapy | null;
  her2Status: Her2Status | null;
  menoStatus: MenoStatus | null;
  visceralCrisis: VisceralCrisis | null;
  brainMets: BrainMeta | null;
  priorTreatments: PriorTreatment[];
  esr1: Biomarker | null;
  pik3ca: Biomarker | null;
  pd_l1: PD_L1 | null;
  brca: BRCAStatus | null;
  boneMets: boolean;
  ecog: ECOGStatus | null;
  metSites: MetSites | null;
}

interface TreatmentLine {
  name: string;
  regimen: string;
  evidence: string;
  duration: string;
  notes: string[];
  color: string;
  icon: string;
  isPreferred: boolean;
  source?: string;
  doi?: string;
}

interface ResultBlock {
  subtitle: string;
  lines: TreatmentLine[];
  warning?: string;
}

interface RecurrenceResult {
  title: string;
  subtitle: string;
  blocks: ResultBlock[];
  supportive: string[];
  monitoring: string[];
  reference: string;
  urgency: 'routine' | 'urgent' | 'semi_urgent';
}

// ─── Shared RadioGroup ─────────────────────────────────────────────────

type Option<T extends string> = { value: T; label: string; sublabel?: string; color?: string };

function RadioGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  colors,
  accent,
  required,
  columns = 2,
}: {
  label: string;
  options: Option<T>[];
  value: T | null;
  onChange: (v: T) => void;
  colors: ReturnType<typeof useColors>;
  accent?: string;
  required?: boolean;
  columns?: number;
}) {
  const a = accent ?? colors.primary;
  return (
    <View style={{ marginBottom: 18 }}>
      <Text style={[rg.label, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>
        {label} {required && <Text style={{ color: '#EF4444' }}>*</Text>}
      </Text>
      <View style={[rg.row, { flexDirection: columns >= 3 ? 'row' : 'row', flexWrap: 'wrap' }]}>
        {options.map((o) => {
          const sel = value === o.value;
          const optColor = o.color ?? a;
          return (
            <TouchableOpacity
              key={o.value}
              style={[
                rg.btn,
                {
                  borderColor: sel ? optColor : colors.border,
                  backgroundColor: sel ? optColor + '18' : colors.card,
                  width: columns === 3 ? '31%' : columns === 2 ? '48%' : undefined,
                },
              ]}
              onPress={() => { Haptics.selectionAsync(); onChange(o.value); }}
              activeOpacity={0.75}
            >
              <Text style={[rg.btnText, { color: sel ? optColor : colors.mutedForeground, fontFamily: sel ? 'Inter-SemiBold' : 'Inter-Regular' }]}>
                {o.label}
              </Text>
              {o.sublabel && (
                <Text style={[rg.sublabel, { color: sel ? optColor : colors.mutedForeground, fontFamily: 'Inter-Regular', opacity: 0.8 }]}>
                  {o.sublabel}
                </Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const rg = StyleSheet.create({
  label: { fontSize: 12, letterSpacing: 0.4, marginBottom: 6, textTransform: 'uppercase' },
  row: { flexDirection: 'row', flexWrap: 'wrap' },
  btn: { paddingHorizontal: 12, paddingVertical: 9, borderRadius: 10, borderWidth: 1.5, marginRight: 6, marginBottom: 6 },
  btnText: { fontSize: 13 },
  sublabel: { fontSize: 10, marginTop: 2 },
});

// ─── Toggle ──────────────────────────────────────────────────────────

function Toggle({
  label, value, onChange, colors, accent,
}: {
  label: string; value: boolean; onChange: (v: boolean) => void;
  colors: ReturnType<typeof useColors>; accent?: string;
}) {
  const a = accent ?? colors.primary;
  return (
    <TouchableOpacity
      style={[tg.row, { borderColor: value ? a : colors.border, backgroundColor: value ? a + '10' : colors.card }]}
      onPress={() => { Haptics.selectionAsync(); onChange(!value); }}
      activeOpacity={0.75}
    >
      <View style={[tg.dot, { backgroundColor: value ? a : colors.border, borderColor: value ? a : colors.border }]}>
        {value && <Ionicons name="checkmark" size={10} color="#FFFFFF" />}
      </View>
      <Text style={[tg.label, { color: colors.text, fontFamily: value ? 'Inter-SemiBold' : 'Inter-Regular' }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const tg = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 10, borderWidth: 1.5, marginBottom: 8 },
  dot: { width: 20, height: 20, borderRadius: 6, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  label: { fontSize: 13, flex: 1 },
});

// ─── Decision Engine ──────────────────────────────────────────────────

const HER2_ACCENT = '#0EA5E9';
const TN_ACCENT = '#DC2626';
const LUMINAL_ACCENT = '#F97316';
const PARP_ACCENT = '#D946EF';
const IMMUNO_ACCENT = '#06B6D4';

function computeRecurrence(data: RecurrenceData, t: (key: string) => string): RecurrenceResult {
  const { subtype, line, her2Status, menoStatus, visceralCrisis, brainMets,
    priorTreatments, esr1, pik3ca, pd_l1, brca, boneMets, ecog, metSites } = data;

  const isLuminal = subtype === 'luminal_a' || subtype === 'luminal_b_her2_neg' || subtype === 'luminal_b_her2_pos';
  const isHER2 = subtype === 'her2_enriched' || subtype === 'luminal_b_her2_pos';
  const isTN = subtype === 'triple_negative';
  const isPostMeno = menoStatus === 'post';
  const isPreMeno = menoStatus === 'pre';
  const hasBrainMets = brainMets === 'yes' || brainMets === 'only';
  const isVisceralCrisis = visceralCrisis === 'yes';
  const isECOG2Plus = ecog === '2' || ecog === '3_4';
  const isMultipleMets = metSites === '3_plus';

  const priorCdk46 = priorTreatments.includes('cdk46');
  const priorTdxd = priorTreatments.includes('tdxd');
  const priorTdm1 = priorTreatments.includes('tdm1');
  const priorPertuzumab = priorTreatments.includes('pertuzumab');
  const priorParp = priorTreatments.includes('parp');
  const priorPembro = priorTreatments.includes('pembro');
  const priorEndocrine = priorTreatments.includes('endocrine');
  const priorChemoMetastatic = priorTreatments.includes('chemo_metastatic');

  const blocks: ResultBlock[] = [];
  const supportive: string[] = [];
  const monitoring: string[] = [];
  const notes: string[] = [];
  let urgency: 'routine' | 'urgent' | 'semi_urgent' = 'urgent';
  let title = t('recurrence.recurrence.traitementDeLaRecurrence');
  let subtitle = '';

  // gBRCA HR+/HER2−: olaparib or talazoparib from the second line (OlympiAD, EMBRACA)
  const parpLine = (isPreferred = true): TreatmentLine => ({
    name: 'Olaparib / Talazoparib (gBRCA+ Luminal) — OlympiAD / EMBRACA',
    regimen: t('recurrence.recurrence.olaparib300Mg2'),
    evidence: t('recurrence.recurrence.pfs70Mois'),
    duration: t('recurrence.recurrence.jusquAProgression'),
    notes: [
      t('recurrence.recurrence.indicationGbrca12Mute'),
      t('recurrence.recurrence.nfsMensuelleSurveillanceHepatique'),
      t('recurrence.recurrence.alternativeTalazoparibSiIntolerance'),
    ],
    color: PARP_ACCENT,
    icon: 'dna',
    isPreferred,
  });

  // ── HER2+ / HER2-Low ──────────────────────────────────────────────
  if (isHER2) {
    if (line === 'first') {
      const lines: TreatmentLine[] = [];
      if (!isVisceralCrisis) {
        lines.push({
          name: t('recurrence.recurrence.cleopatra1ereLigneStandard'),
          regimen: t('recurrence.recurrence.pertuzumabTrastuzumabDocetaxelOu'),
          evidence: t('recurrence.recurrence.osMediane57Mois'),
          source: 'CLEOPATRA (NEJM 2012)',
          doi: '10.1056/NEJMoa1113066',
          duration: t('recurrence.recurrence.jusquAProgressionOu'),
          notes: [
            t('recurrence.recurrence.verifierFevgBaselineEt'),
            t('recurrence.recurrence.siToxiciteNeurosensoryGrade'),
            t('recurrence.recurrence.pertuzumabRemboursementAuMaroc'),
          ],
          color: HER2_ACCENT,
          icon: 'water',
          isPreferred: true,
        });
        lines.push({
          name: t('recurrence.recurrence.db09Name'),
          regimen: t('recurrence.recurrence.db09Regimen'),
          evidence: t('recurrence.recurrence.db09Evidence'),
          source: 'DESTINY-Breast09',
          duration: t('recurrence.recurrence.jusquAProgression'),
          notes: [
            t('recurrence.recurrence.checkAvailability'),
            t('recurrence.recurrence.ildPneumopathieSurveillanceClinique'),
          ],
          color: HER2_ACCENT,
          icon: 'locate',
          isPreferred: true,
        });
      } else {
        lines.push({
          name: t('recurrence.recurrence.trastuzumabTaxaneCriseViscerale'),
          regimen: t('recurrence.recurrence.trastuzumabDocetaxel100Mg'),
          evidence: t('recurrence.recurrence.enCriseVisceraleChimiotherapie'),
          duration: t('recurrence.recurrence.jusquAStabilisationPuis'),
          notes: [
            t('recurrence.recurrence.pertuzumabPeutEtreAjoute'),
            t('recurrence.recurrence.fevgAM3M6'),
          ],
          color: HER2_ACCENT,
          icon: 'water',
          isPreferred: true,
        });
      }
      blocks.push({ subtitle: t('recurrence.recurrence.k1ereLigneHer2Metastatique'), lines });
    } else if (line === 'second') {
      blocks.push({
        subtitle: t('recurrence.recurrence.k2emeLigneHer2Metastatique'),
        lines: [
          {
            name: 'T-DXd (Trastuzumab Deruxtecan) — DESTINY-Breast03',
            regimen: t('recurrence.recurrence.tDxd54'),
            evidence: t('recurrence.recurrence.pfsMediane288'),
            source: 'DESTINY-Breast03 (NEJM 2022)',
            doi: '10.1056/NEJMoa2115022',
            duration: t('recurrence.recurrence.jusquAProgressionOu2'),
            notes: [
              t('recurrence.recurrence.ildPneumopathieSurveillanceClinique'),
              t('recurrence.recurrence.fevgBaselineEtA'),
              t('recurrence.recurrence.tDxdActifAussi'),
            ],
            color: HER2_ACCENT,
            icon: 'locate',
            isPreferred: true,
          },
          {
            name: t('recurrence.recurrence.tDm1TrastuzumabEmtansine'),
            regimen: t('recurrence.recurrence.tDm136'),
            evidence: t('recurrence.recurrence.emiliaPfs96'),
            duration: t('recurrence.recurrence.jusquAProgression'),
            notes: [
              t('recurrence.recurrence.alternativeSiTDxd'),
              t('recurrence.recurrence.surveillanceThrombopenieGrade3'),
            ],
            color: '#8B5CF6',
            icon: 'shield',
            isPreferred: false,
          },
        ],
      });
    } else if (line === 'third_plus') {
      const lines: TreatmentLine[] = [
        {
          name: t('recurrence.recurrence.tucatinibTrastuzumabCapecitabineHer2climb'),
          regimen: t('recurrence.recurrence.tucatinib300Mg2'),
          evidence: t('recurrence.recurrence.osMediane219'),
          source: 'HER2CLIMB (NEJM 2020)',
          doi: '10.1056/NEJMoa1914609',
          duration: t('recurrence.recurrence.jusquAProgression'),
          notes: [
            t('recurrence.recurrence.optionPrefereeSiT'),
            t('recurrence.recurrence.diarrheeFrequenteGrade3'),
          ],
          color: HER2_ACCENT,
          icon: 'heart',
          isPreferred: true,
        },
      ];
      if (her2Status === 'her2low' && !priorTdxd) {
        lines.unshift({
          name: 'T-DXd — DESTINY-Breast04 (HER2-Low)',
          regimen: t('recurrence.recurrence.tDxd54'),
          evidence: t('recurrence.recurrence.pfsMediane99'),
          source: 'DESTINY-Breast04 (NEJM 2022)',
          doi: '10.1056/NEJMoa2203696',
          duration: t('recurrence.recurrence.jusquAProgression'),
          notes: [
            t('recurrence.recurrence.indicationHer2Ihc1'),
            t('recurrence.recurrence.ildSurveillanceIdentiqueA'),
          ],
          color: HER2_ACCENT,
          icon: 'locate',
          isPreferred: true,
        });
      }
      lines.push({
        name: t('recurrence.recurrence.neratinibCapecitabineHer2climbSummit'),
        regimen: t('recurrence.recurrence.neratinib240MgJ'),
        evidence: t('recurrence.recurrence.phaseIiBeneficeEn'),
        duration: t('recurrence.recurrence.jusquAProgression'),
        notes: [t('recurrence.recurrence.diarrheeImportanteLoperamideObligatoire')],
        color: '#F59E0B',
        icon: 'flash',
        isPreferred: false,
      });
      blocks.push({ subtitle: t('recurrence.recurrence.k3emeLigneEtPlus'), lines });
    }
    // HER2+ brain mets
    if (hasBrainMets) {
      blocks.push({
        subtitle: t('recurrence.recurrence.metastasesCerebralesHer2'),
        lines: [
          {
            name: t('recurrence.recurrence.tucatinibTrastuzumabCapecitabine'),
            regimen: t('recurrence.recurrence.schemaHer2climbTucatinibPenetre'),
            evidence: t('recurrence.recurrence.survieIntracrebrale99'),
            duration: 'Continue',
            notes: [t('recurrence.recurrence.srsOuWbrtSelon')],
            color: '#4F46E5',
            icon: 'brain',
            isPreferred: true,
          },
        ],
      });
    }
    // HER2+ + luminal: add endocrine
    if (isLuminal) {
      blocks.push({
        subtitle: t('recurrence.recurrence.hormonotherapieHer2Rh'),
        lines: [
          {
            name: t('recurrence.recurrence.htEnParalleleDe'),
            regimen: isPostMeno
              ? t('recurrence.recurrence.inhibiteurDAromataseLetrozole')
              : t('recurrence.recurrence.tamoxifene20MgJ'),
            evidence: t('recurrence.recurrence.combinaisonAntiHer2Ht'),
            source: 'EGF104900 (Lancet Oncol 2012)',
            doi: '10.1016/S1470-2045(12)70251-1',
            duration: t('recurrence.recurrence.jusquAProgressionDe'),
            notes: [
              t('recurrence.recurrence.nePasArreterL'),
              t('recurrence.recurrence.siProgressionSousHt'),
            ],
            color: '#BE185D',
            icon: 'thermometer',
            isPreferred: true,
          },
        ],
      });
    }
    urgency = 'urgent';
    subtitle = t('recurrence.recurrence.rechuteMetastatiqueHer2');
    title = t('recurrence.recurrence.her2Her2LowTherapie');
  }

  // ── Luminal (HER2-) ───────────────────────────────────────────────
  else if (isLuminal && !isHER2) {
    if (line === 'first') {
      const lines: TreatmentLine[] = [];
      if (isVisceralCrisis) {
        lines.push({
          name: t('recurrence.recurrence.chimiotherapieCriseViscerale'),
          regimen: t('recurrence.recurrence.taxaneDocetaxel75100'),
          evidence: t('recurrence.recurrence.criseVisceraleChimiotherapieRapide'),
          duration: t('recurrence.recurrence.k68CyclesPuis'),
          notes: [
            t('recurrence.recurrence.alternativeCapecitabineSiPatiente'),
            t('recurrence.recurrence.biphosphonateDenosumabSiMo'),
            t('recurrence.recurrence.apresStabilisationDiscuterCdk4'),
          ],
          color: '#DC2626',
          icon: 'water',
          isPreferred: true,
        });
      } else if (isPostMeno) {
        lines.push({
          name: t('recurrence.recurrence.cdk46iInhibiteurD'),
          regimen: t('recurrence.recurrence.palbociclib125Mg21j'),
          evidence: t('recurrence.recurrence.paloma2Pfs24'),
          source: 'PALOMA-2 (NEJM 2016)',
          doi: '10.1056/NEJMoa1605273',
          duration: t('recurrence.recurrence.jusquAProgressionOu3'),
          notes: [
            t('recurrence.recurrence.alternativesCdk46iRibociclib'),
            t('recurrence.recurrence.nfsJ14J21Du'),
            t('recurrence.recurrence.surveillanceQtcSiRibociclib'),
          ],
          color: LUMINAL_ACCENT,
          icon: 'cell-cycle',
          isPreferred: true,
        });
        if (pik3ca === 'true') {
          lines.push({
            name: t('recurrence.recurrence.alpelisibFulvestrantPik3caMute'),
            regimen: t('recurrence.recurrence.alpelisib300MgJ'),
            evidence: t('recurrence.recurrence.pfs110Mois'),
            source: 'SOLAR-1 (NEJM 2019)',
            doi: '10.1056/NEJMoa1813904',
            duration: t('recurrence.recurrence.jusquAProgression'),
            notes: [
              t('recurrence.recurrence.hyperglycemieFrequenteGrade3'),
              t('recurrence.recurrence.rashCutaneGrade3'),
              t('recurrence.recurrence.contreIndiqueSiDi'),
            ],
            color: '#7C3AED',
            icon: 'flash',
            isPreferred: false,
          });
        }
      } else {
        // Premenopausal
        lines.push({
          name: 'OFS + IA + CDK4/6i — MONALEESA-7',
          regimen: t('recurrence.recurrence.gosereline36Mg'),
          evidence: t('recurrence.recurrence.osHr071'),
          source: 'MONALEESA-7 (NEJM 2018)',
          doi: '10.1056/NEJMoa1814700',
          duration: t('recurrence.recurrence.jusquAProgression'),
          notes: [
            t('recurrence.recurrence.alternativeOfsTamoxifeneRibociclib'),
            t('recurrence.recurrence.ofsInjectableQ4wOu'),
            t('recurrence.recurrence.surveillanceDensiteOsseuseTous'),
          ],
          color: LUMINAL_ACCENT,
          icon: 'cell-cycle',
          isPreferred: true,
        });
      }
      blocks.push({ subtitle: t('recurrence.recurrence.k1ereLigneRhHer2'), lines });
    } else if (line === 'second') {
      // Endocrine-based options first; chemotherapy only for visceral crisis or rapid progression (ESMO MBC, NCCN)
      const lines: TreatmentLine[] = [];
      if (!priorCdk46) {
        lines.push({
          name: t('recurrence.recurrence.cdk46FulvName'),
          regimen: t('recurrence.recurrence.cdk46FulvRegimen'),
          evidence: t('recurrence.recurrence.cdk46FulvEvidence'),
          source: 'MONALEESA-3 (NEJM 2020) · MONARCH-2 (JAMA Oncol 2020) · PALOMA-3 (NEJM 2015)',
          duration: t('recurrence.recurrence.jusquAProgression'),
          notes: [
            t('recurrence.recurrence.nfsJ14J21Du'),
            t('recurrence.recurrence.surveillanceQtcSiRibociclib'),
          ],
          color: LUMINAL_ACCENT,
          icon: 'cell-cycle',
          isPreferred: !isVisceralCrisis,
        });
      } else {
        if (esr1 === 'true') {
          lines.push({
            name: t('recurrence.recurrence.elacestrantEmeraldEsr1Mute'),
            regimen: t('recurrence.recurrence.elacestrant345MgJ'),
            evidence: t('recurrence.recurrence.pfs38Mois'),
            source: 'EMERALD (NEJM 2022)',
            doi: '10.1056/NEJMoa2208803',
            duration: t('recurrence.recurrence.jusquAProgression'),
            notes: [
              t('recurrence.recurrence.premierSermOralSelectif'),
              t('recurrence.recurrence.bilanLipidiqueAJ1'),
              t('recurrence.recurrence.alternativeFulvestrantImSi'),
            ],
            color: '#7C3AED',
            icon: 'flash',
            isPreferred: !isVisceralCrisis,
          });
          lines.push({
            name: t('recurrence.recurrence.imluName'),
            regimen: t('recurrence.recurrence.imluRegimen'),
            evidence: t('recurrence.recurrence.imluEvidence'),
            source: 'EMBER-3',
            duration: t('recurrence.recurrence.jusquAProgression'),
            notes: [t('recurrence.recurrence.checkAvailability')],
            color: '#7C3AED',
            icon: 'flash',
            isPreferred: !isVisceralCrisis,
          });
        }
        if (pik3ca === 'true') {
          lines.push({
            name: t('recurrence.recurrence.capiName'),
            regimen: t('recurrence.recurrence.capiRegimen'),
            evidence: t('recurrence.recurrence.capiEvidence'),
            source: 'CAPItello-291 (NEJM 2023)',
            duration: t('recurrence.recurrence.jusquAProgression'),
            notes: [t('recurrence.recurrence.capiNote')],
            color: '#7C3AED',
            icon: 'flash',
            isPreferred: !isVisceralCrisis,
          });
          lines.push({
            name: t('recurrence.recurrence.alpelisibFulvestrantPik3caMute'),
            regimen: t('recurrence.recurrence.alpelisib300MgJ2'),
            evidence: t('recurrence.recurrence.pfs110Mois2'),
            duration: t('recurrence.recurrence.jusquAProgression'),
            notes: [t('recurrence.recurrence.hyperglycemieRashSurveillanceEtroite')],
            color: '#7C3AED',
            icon: 'flash',
            isPreferred: false,
          });
        }
        lines.push({
          name: t('recurrence.recurrence.everoName'),
          regimen: t('recurrence.recurrence.everoRegimen'),
          evidence: t('recurrence.recurrence.everoEvidence'),
          source: 'BOLERO-2 (NEJM 2012)',
          duration: t('recurrence.recurrence.jusquAProgression'),
          notes: [t('recurrence.recurrence.everoNote')],
          color: LUMINAL_ACCENT,
          icon: 'cell-cycle',
          isPreferred: !isVisceralCrisis && esr1 !== 'true' && pik3ca !== 'true',
        });
      }
      if (brca === 'positive' && !priorParp) lines.push(parpLine(priorCdk46 && !isVisceralCrisis));
      lines.push({
        name: t('recurrence.recurrence.chimiotherapiePostCdk46i'),
        regimen: t('recurrence.recurrence.capecitabine1000MgM'),
        evidence: t('recurrence.recurrence.postCdk46iChimiotherapie'),
        duration: t('recurrence.recurrence.k68CyclesPuis2'),
        notes: [
          t('recurrence.recurrence.alternativeEribuline14'),
          t('recurrence.recurrence.siPatienteFragileVinorelbine'),
          t('recurrence.recurrence.premenopauseeMaintenirOfsHt'),
        ],
        color: '#DC2626',
        icon: 'water',
        isPreferred: isVisceralCrisis,
      });
      const untested = (v: Biomarker | null) => v !== 'true' && v !== 'false';
      blocks.push({
        subtitle: t('recurrence.recurrence.k2emeLigneRhHer2'),
        lines,
        warning: priorCdk46 && (untested(esr1) || untested(pik3ca)) ? t('recurrence.recurrence.testCtdnaWarning') : undefined,
      });
    } else if (line === 'third_plus') {
      const lines: TreatmentLine[] = [];
      if (her2Status === 'her2low' && !priorTdxd) {
        lines.push({
          name: 'T-DXd — DESTINY-Breast04 (HER2-Low)',
          regimen: t('recurrence.recurrence.tDxd54'),
          evidence: t('recurrence.recurrence.pfsMediane992'),
          duration: t('recurrence.recurrence.jusquAProgression'),
          notes: [
            t('recurrence.recurrence.indicationHer2LowIhc'),
            t('recurrence.recurrence.ildSurveillanceIdentiqueA'),
          ],
          color: '#0EA5E9',
          icon: 'locate',
          isPreferred: true,
        });
      }
      if (brca === 'positive' && !priorParp) lines.push(parpLine());
      lines.push({
        name: t('recurrence.recurrence.datoName'),
        regimen: t('recurrence.recurrence.datoRegimen'),
        evidence: t('recurrence.recurrence.datoEvidence'),
        source: 'TROPION-Breast01',
        duration: t('recurrence.recurrence.jusquAProgression'),
        notes: [
          t('recurrence.recurrence.checkAvailability'),
          t('recurrence.recurrence.datoNote'),
        ],
        color: '#8B5CF6',
        icon: 'shield',
        isPreferred: false,
      });
      lines.push({
        name: t('recurrence.recurrence.sacituzumabGovitecanTrop2'),
        regimen: t('recurrence.recurrence.sacituzumabGovitecan10Mg'),
        evidence: t('recurrence.recurrence.pfs55Mois'),
        source: 'TROPiCS-02 (NEJM 2023)',
        doi: '10.1056/NEJMoa2305515',
        duration: t('recurrence.recurrence.jusquAProgression'),
        notes: [
          t('recurrence.recurrence.toxicitesNeutropenieGrade3'),
          t('recurrence.recurrence.gCsfProphylaxieRecommandee'),
          t('recurrence.recurrence.alternativeTrastuzumabDeruxtecanT'),
        ],
        color: '#8B5CF6',
        icon: 'shield',
        isPreferred: her2Status !== 'her2low' && brca !== 'positive',
      });
      lines.push({
        name: t('recurrence.recurrence.chimiotherapieSequentielle'),
        regimen: t('recurrence.recurrence.eribulineGemcitabineCapecitabineVinorelbine'),
        evidence: t('recurrence.recurrence.sequenceMonoChimiotherapiePar'),
        duration: t('recurrence.recurrence.k68CyclesPar'),
        notes: [
          t('recurrence.recurrence.biphosphonateDenosumabSiMo2'),
          t('recurrence.recurrence.siHer2LowT'),
        ],
        color: '#DC2626',
        icon: 'water',
        isPreferred: false,
      });
      blocks.push({ subtitle: t('recurrence.recurrence.k3emeLigneEtPlus2'), lines });
    }
    urgency = 'semi_urgent';
    subtitle = t('recurrence.recurrence.rechuteMetastatiqueRhHer2');
    title = t('recurrence.recurrence.rhHer2TherapieEndocrine');
  }

  // ── Triple Négatif ────────────────────────────────────────────────
  else if (isTN) {
    if (line === 'first') {
      const lines: TreatmentLine[] = [];
      if (pd_l1 === 'positive' && !priorPembro) {
        lines.push({
          name: t('recurrence.recurrence.pembrolizumabChimiotherapieKeynote355'),
          regimen: t('recurrence.recurrence.pembrolizumab200MgIv'),
          evidence: t('recurrence.recurrence.pdL1Cps10'),
          source: 'KEYNOTE-355 (NEJM 2020)',
          doi: '10.1056/NEJMoa2012805',
          duration: t('recurrence.recurrence.jusquAProgression2'),
          notes: [
            t('recurrence.recurrence.bilanCpsObligatoireAvant'),
            t('recurrence.recurrence.nfsAvantChaqueCycle'),
            t('recurrence.recurrence.alternativeAtezolizumabNabPaclitaxel'),
          ],
          color: IMMUNO_ACCENT,
          icon: 'shield',
          isPreferred: true,
        });
        lines.push({
          name: t('recurrence.recurrence.sgPembroName'),
          regimen: t('recurrence.recurrence.sgPembroRegimen'),
          evidence: t('recurrence.recurrence.sgPembroEvidence'),
          source: 'ASCENT-04/KEYNOTE-D19',
          duration: t('recurrence.recurrence.jusquAProgression'),
          notes: [
            t('recurrence.recurrence.checkAvailability'),
            t('recurrence.recurrence.gCsfProphylaxieRecommandee'),
          ],
          color: '#8B5CF6',
          icon: 'shield',
          isPreferred: true,
        });
      } else if (pd_l1 === 'negative' || pd_l1 === 'unknown' || priorPembro) {
        // ASCENT-03: sacituzumab for patients who are not PD-(L)1 candidates; chemotherapy stays as alternative
        const sgFirst = pd_l1 === 'negative' || priorPembro;
        if (sgFirst) {
          lines.push({
            name: t('recurrence.recurrence.sgMonoName'),
            regimen: t('recurrence.recurrence.sgMonoRegimen'),
            evidence: t('recurrence.recurrence.sgMonoEvidence'),
            source: 'ASCENT-03',
            duration: t('recurrence.recurrence.jusquAProgression'),
            notes: [
              t('recurrence.recurrence.checkAvailability'),
              t('recurrence.recurrence.gCsfProphylaxieRecommandee'),
            ],
            color: '#8B5CF6',
            icon: 'shield',
            isPreferred: true,
          });
        }
        lines.push({
          name: t('recurrence.recurrence.chimiotherapie1ereLigne'),
          regimen: t('recurrence.recurrence.capecitabineEribulineNabPaclitaxel'),
          evidence: t('recurrence.recurrence.tnSansPdL1'),
          duration: t('recurrence.recurrence.k68CyclesPuis3'),
          notes: [
            t('recurrence.recurrence.siPdL1Inconnu'),
            t('recurrence.recurrence.alternativeSacituzumabGovitecanAscent'),
          ],
          color: '#DC2626',
          icon: 'water',
          isPreferred: !sgFirst,
        });
      }
      blocks.push({ subtitle: t('recurrence.recurrence.k1ereLigneTripleNegatif'), lines });
    } else if (line === 'second') {
      const lines: TreatmentLine[] = [];
      if (brca === 'positive') {
        lines.push({
          name: t('recurrence.recurrence.olaparibGbrca12Mute'),
          regimen: t('recurrence.recurrence.olaparib300Mg22'),
          evidence: t('recurrence.recurrence.pfs70Mois2'),
          source: 'OlympiAD (NEJM 2017)',
          doi: '10.1056/NEJMoa1706450',
          duration: t('recurrence.recurrence.jusquAProgression'),
          notes: [
            t('recurrence.recurrence.alternativeTalazoparib1Mg'),
            t('recurrence.recurrence.nfsMensuelleSurveillanceHepatique'),
            t('recurrence.recurrence.siBrcaInconnuTester'),
            t('recurrence.recurrence.priorPembrolizumabNAffecte'),
          ],
          color: PARP_ACCENT,
          icon: 'dna',
          isPreferred: true,
        });
      }
      lines.push({
        name: t('recurrence.recurrence.sacituzumabGovitecanAscent'),
        regimen: t('recurrence.recurrence.sacituzumabGovitecan10Mg'),
        evidence: t('recurrence.recurrence.pfs56Mois'),
        source: 'ASCENT (NEJM 2021)',
        doi: '10.1056/NEJMoa2018481',
        duration: t('recurrence.recurrence.jusquAProgression'),
        notes: [
          t('recurrence.recurrence.optionPrefereeSiBrcawt'),
          t('recurrence.recurrence.gCsfProphylaxieCycle'),
          t('recurrence.recurrence.priorPembrolizumabNAffecte2'),
        ],
        color: '#8B5CF6',
        icon: 'shield',
        isPreferred: brca !== 'positive',
      });
      blocks.push({ subtitle: t('recurrence.recurrence.k2emeLigneTripleNegatif'), lines });
    } else if (line === 'third_plus') {
      blocks.push({
        subtitle: t('recurrence.recurrence.k3emeLigneEtPlus3'),
        lines: [
          {
            name: t('recurrence.recurrence.chimiotherapieSequentielleAgentNon'),
            regimen: t('recurrence.recurrence.eribulineVinorelbineGemcitabineTaxane'),
            evidence: t('recurrence.recurrence.sequenceMonoChimiotherapieA'),
            duration: t('recurrence.recurrence.k68CyclesPar2'),
            notes: [
              t('recurrence.recurrence.siTDxdDisponible'),
              t('recurrence.recurrence.biphosphonateDenosumabSiMo'),
            ],
            color: '#DC2626',
            icon: 'water',
            isPreferred: true,
          },
        ],
      });
    }
    urgency = 'urgent';
    subtitle = t('recurrence.recurrence.rechuteMetastatiqueTripleNegatif');
    title = t('recurrence.recurrence.tripleNegatifTherapieSystemique');
  }

  // ── Supportive Care ──────────────────────────────────────────────
  if (boneMets) {
    supportive.push(t('recurrence.recurrence.denosumab120MgSc'));
    supportive.push(t('recurrence.recurrence.calcium1000MgVit'));
    supportive.push(t('recurrence.recurrence.radiotherapieOsseuseCibleeSi'));
  }
  if (hasBrainMets) {
    supportive.push(t('recurrence.recurrence.antiEpileptiquesProphylactiquesNon'));
    supportive.push(t('recurrence.recurrence.corticoidesDexamethasone4Mg'));
  }
  if (isVisceralCrisis) {
    supportive.push(t('recurrence.recurrence.criseVisceraleChimiotherapieDe'));
  }
  if (isECOG2Plus) {
    supportive.push(t('recurrence.recurrence.ecog2PrivilegierLes'));
  }
  if (isMultipleMets) {
    supportive.push(t('recurrence.recurrence.k3SitesMetastatiquesMaladie'));
  }
  if (supportive.length === 0) {
    supportive.push(t('recurrence.recurrence.soinsDeSupportGestion'));
    supportive.push(t('recurrence.recurrence.biphosphonateOuDenosumabSi2'));
  }

  // ── Monitoring ───────────────────────────────────────────────────
  monitoring.push(t('recurrence.recurrence.examenCliniqueBilanBiologique'));
  if (boneMets) monitoring.push(t('recurrence.recurrence.calciumPhosphoreCreatinineSurveillance'));
  if (isTN) monitoring.push(t('recurrence.recurrence.bilanPdL1Et'));
  if (isLuminal && !isHER2) monitoring.push(t('recurrence.recurrence.bilanEsr1EtPik3ca'));

  return {
    title,
    subtitle,
    blocks,
    supportive,
    monitoring,
    reference: 'ESMO 2024 / SENORIF 2025-2026 / NCCN 2025 · CLEOPATRA · DESTINY-Breast03/04 · HER2CLIMB · PALOMA-2 · MONALEESA-2/7 · MONARCH-3 · SOLAR-1 · TROPiCS-02 · ASCENT · KEYNOTE-355 · OlympiAD · EMBRACA · EMERALD',
    urgency,
  };
}

// ─── Screen ──────────────────────────────────────────────────────────

export default function RecurrenceDecisionScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [subtype, setSubtype] = useState<MolecularSubtype | null>(null);
  const [line, setLine] = useState<LineOfTherapy | null>(null);
  const [her2Status, setHer2Status] = useState<Her2Status | null>(null);
  const [menoStatus, setMenoStatus] = useState<MenoStatus | null>(null);
  const [visceralCrisis, setVisceralCrisis] = useState<VisceralCrisis | null>(null);
  const [brainMets, setBrainMets] = useState<BrainMeta | null>(null);
  const [boneMets, setBoneMets] = useState<boolean>(false);
  const [priorTreatments, setPriorTreatments] = useState<PriorTreatment[]>([]);
  const [esr1, setEsr1] = useState<Biomarker | null>(null);
  const [pik3ca, setPik3ca] = useState<Biomarker | null>(null);
  const [pd_l1, setPd_l1] = useState<PD_L1 | null>(null);
  const [brca, setBrca] = useState<BRCAStatus | null>(null);
  const [ecog, setEcog] = useState<ECOGStatus | null>(null);
  const [metSites, setMetSites] = useState<MetSites | null>(null);
  const [result, setResult] = useState<RecurrenceResult | null>(null);

  const togglePrior = (t: PriorTreatment) => {
    setPriorTreatments(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);
  };

  const handleReset = () => {
    setSubtype(null);
    setLine(null);
    setHer2Status(null);
    setMenoStatus(null);
    setVisceralCrisis(null);
    setBrainMets(null);
    setBoneMets(false);
    setPriorTreatments([]);
    setEsr1(null);
    setPik3ca(null);
    setPd_l1(null);
    setBrca(null);
    setEcog(null);
    setMetSites(null);
    setResult(null);
  };

  const handleCopyPlan = () => {
    if (!result) return;
    let text = `${result.title}\n${result.subtitle}\n\n`;
    result.blocks.forEach(block => {
      text += `--- ${block.subtitle} ---\n`;
      block.lines.forEach(line => {
        text += `${line.isPreferred ? '★ ' : '  '}${line.name}\n`;
        text += t('recurrence.ui.regimen').replace('{0}', String(line.regimen));
        text += `   Evidence: ${line.evidence}\n`;
        text += t('recurrence.ui.duree').replace('{0}', String(line.duration));
        line.notes.forEach(n => { text += `   • ${n}\n`; });
        text += `\n`;
      });
    });
    if (result.supportive.length) {
      text += t('recurrence.ui.soinsDeSupport');
      result.supportive.forEach(s => { text += `• ${s}\n`; });
      text += '\n';
    }
    if (result.monitoring.length) {
      text += t('recurrence.ui.surveillance');
      result.monitoring.forEach(m => { text += `• ${m}\n`; });
      text += '\n';
    }
    text += t('recurrence.ui.references').replace('{0}', String(result.reference));
    Clipboard.setString(text);
  };

  const handleExportRCP = async () => {
    if (!result) return;
    const sc: SavedCase = {
      id: 'rcp-' + Date.now(),
      date: new Date().toISOString(),
      patientRef: 'RCP-' + Date.now().toString().slice(-4),
      data: {
        patientAge: 50, menoStatus: 'unknown', personalHistory: false, familyHistory: false, birads: '0', brcaStatus: 'unknown', histotype: null, gradeSBR: null, reStatus: null, rpStatus: null, her2Status: null, ki67: null, tStage: null, nStage: null, mStage: null
      },
      result: result as any,
    };
    await exportRCPAsPDF(sc, sc.result, t);
  };

  const isLuminal = subtype === 'luminal_a' || subtype === 'luminal_b_her2_neg' || subtype === 'luminal_b_her2_pos';
  const isHER2 = subtype === 'her2_enriched' || subtype === 'luminal_b_her2_pos';
  const isTN = subtype === 'triple_negative';

  const canSubmit =
    subtype !== null &&
    line !== null &&
    her2Status !== null &&
    menoStatus !== null &&
    visceralCrisis !== null;

  const handleGenerate = () => {
    if (!canSubmit) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const data: RecurrenceData = {
      subtype,
      line,
      her2Status,
      menoStatus,
      visceralCrisis,
      brainMets,
      boneMets,
      priorTreatments,
      esr1,
      pik3ca,
      pd_l1,
      brca,
      ecog,
      metSites,
    };
    setResult(computeRecurrence(data, t));
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.recurrence'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.primary,
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text },
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: Platform.OS === 'web' ? 120 : insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[styles.headerCard, { backgroundColor: '#B91C1C' + '10', borderColor: '#B91C1C' + '30' }]}>
          <View style={[styles.headerIcon, { backgroundColor: '#B91C1C' + '18' }]}>
            <Ionicons name="alert-circle-outline" size={24} color="#B91C1C" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.headerTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
              {t('toolScreens.recDecisionTitle')}
            </Text>
            <Text style={[styles.headerSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('toolScreens.recDecisionSub')}
            </Text>
          </View>
        </View>

        {/* Result */}
        {result && (
          <View style={styles.resultBlock}>
            <View style={[styles.resultBanner, { backgroundColor: result.urgency === 'urgent' ? '#EF4444' + '12' : '#F59E0B' + '12', borderColor: result.urgency === 'urgent' ? '#EF4444' + '35' : '#F59E0B' + '35' }]}>
              <View style={[styles.resultBannerIcon, { backgroundColor: result.urgency === 'urgent' ? '#EF4444' + '20' : '#F59E0B' + '20' }]}>
                <Ionicons name="alert-circle-outline" size={20} color={result.urgency === 'urgent' ? '#EF4444' : '#F59E0B'} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.resultBannerTitle, { color: result.urgency === 'urgent' ? '#EF4444' : '#F59E0B', fontFamily: 'Inter-Bold' }]}>
                  {result.title}
                </Text>
                <Text style={[styles.resultBannerSub, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                  {result.subtitle}
                </Text>
              </View>
            </View>

            {result.blocks.map((block, bi) => (
              <View key={bi} style={styles.block}>
                <Text style={[styles.blockTitle, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>
                  {block.subtitle}
                </Text>
                {block.lines.map((line, li) => (
                  <View
                    key={li}
                    style={[
                      styles.lineCard,
                      {
                        backgroundColor: colors.card,
                        borderColor: line.isPreferred ? line.color + '50' : colors.border,
                        borderWidth: line.isPreferred ? 2 : 1,
                      },
                    ]}
                  >
                    <View style={styles.lineHeader}>
                      <View style={[styles.lineIcon, { backgroundColor: line.color + '18' }]}>
                        <Ionicons name={line.icon as any} size={14} color={line.color} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Text style={[styles.lineName, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                            {line.name}
                          </Text>
                          {line.isPreferred && (
                            <View style={[styles.preferredBadge, { backgroundColor: line.color + '18' }]}>
                              <Text style={[styles.preferredBadgeText, { color: line.color, fontFamily: 'Inter-SemiBold' }]}>
                                {t('toolScreens.preferred')}
                              </Text>
                            </View>
                          )}
                        </View>
                        <Text style={[styles.lineRegimen, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
                          {line.regimen}
                        </Text>
                      </View>
                    </View>
                    <View style={[styles.evidenceBox, { backgroundColor: line.color + '08' }]}>
                      <Ionicons name="document-text-outline" size={12} color={line.color} style={{ marginRight: 6, marginTop: 2 }} />
                      <Text style={[styles.lineEvidence, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                        {line.evidence}
                      </Text>
                    </View>
                    <View style={styles.lineMeta}>
                      <Ionicons name="time-outline" size={12} color={colors.mutedForeground} style={{ marginRight: 4 }} />
                      <Text style={[styles.lineMetaText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                        {line.duration}
                      </Text>
                    </View>
                    {(line.source || line.doi) && (
                      <View style={[styles.sourceBadge, { backgroundColor: colors.muted }]}>
                        <Ionicons name="document-text-outline" size={10} color={colors.mutedForeground} style={{ marginRight: 4 }} />
                        <Text style={[styles.sourceText, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]} numberOfLines={1}>
                          {line.source || ''}{line.doi ? ` · DOI: ${line.doi}` : ''}
                        </Text>
                      </View>
                    )}
                    {line.notes.map((note, ni) => (
                      <View key={ni} style={styles.noteRow}>
                        <View style={[styles.noteDot, { backgroundColor: line.color }]} />
                        <Text style={[styles.noteText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                          {note}
                        </Text>
                      </View>
                    ))}
                  </View>
                ))}
              </View>
            ))}

            {/* Supportive */}
            {result.supportive.length > 0 && (
              <View style={[styles.supportiveCard, { backgroundColor: colors.warning + '08', borderColor: colors.warning + '25', borderWidth: 1 }]}>
                <View style={styles.supportiveHeader}>
                  <Ionicons name="heart-outline" size={15} color={colors.warning} style={{ marginRight: 8 }} />
                  <Text style={[styles.supportiveTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                    {t('toolScreens.recSupport')}
                  </Text>
                </View>
                {result.supportive.map((s, i) => (
                  <View key={i} style={styles.supportiveRow}>
                    <View style={[styles.supportiveDot, { backgroundColor: colors.warning }]} />
                    <Text style={[styles.supportiveText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                      {s}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* Monitoring */}
            {result.monitoring.length > 0 && (
              <View style={[styles.monitorCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={styles.monitorHeader}>
                  <Ionicons name="pulse-outline" size={15} color={colors.info} style={{ marginRight: 8 }} />
                  <Text style={[styles.monitorTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                    {t('toolScreens.surveillanceLabel')}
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
            )}

            {/* Reference */}
            <View style={[styles.refBox, { backgroundColor: colors.muted }]}>
              <Ionicons name="book-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 6, marginTop: 1 }} />
              <Text style={[styles.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {result.reference}
              </Text>
            </View>

            {/* RCP Export Button */}
            {Platform.OS === 'web' && (
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: '#1A7B6E' + '12', borderColor: '#1A7B6E', borderWidth: 1, marginBottom: 18 }]}
                onPress={handleExportRCP}
                activeOpacity={0.85}
              >
                <Ionicons name="airplane-outline" size={15} color="#1A7B6E" style={{ marginRight: 6 }} />
                <Text style={[styles.actionBtnText, { color: '#1A7B6E', fontFamily: 'Inter-SemiBold' }]}>
                  {t('recurrence.ui.exporterRcpQrCode')}
                </Text>
              </TouchableOpacity>
            )}

            {/* Reset + Copy Plan Buttons */}
            <View style={{ flexDirection: 'row', marginBottom: 18 }}>
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: colors.muted, borderColor: colors.border, borderWidth: 1 }]}
                onPress={handleReset}
                activeOpacity={0.85}
              >
                <Ionicons name="trash-outline" size={15} color={colors.mutedForeground} style={{ marginRight: 6 }} />
                <Text style={[styles.actionBtnText, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>
                  {t('toolScreens.reset')}
                </Text>
              </TouchableOpacity>
              <View style={{ width: 10 }} />
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: '#1A7B6E' }]}
                onPress={handleCopyPlan}
                activeOpacity={0.85}
              >
                <Ionicons name="copy-outline" size={15} color="#FFFFFF" style={{ marginRight: 6 }} />
                <Text style={[styles.actionBtnText, { color: '#FFFFFF', fontFamily: 'Inter-SemiBold' }]}>
                  {t('toolScreens.copyPlan')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Form */}
        <Text style={[styles.formTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
          {result ? t('toolScreens.params') : t('toolScreens.relapseChars')}
        </Text>

        <View style={styles.form}>
          <RadioGroup
            label={t('toolScreens.olapSubtype')}
            required
            value={subtype}
            onChange={(v) => {
              setSubtype(v);
              if (v === 'triple_negative') { setHer2Status('negative'); }
              setPd_l1(null);
              setBrca(null);
            }}
            colors={colors}
            accent="#B91C1C"
            columns={2}
            options={[
              { value: 'luminal_a', label: 'Luminal A', sublabel: 'RH+/HER2-' },
              { value: 'luminal_b_her2_neg', label: 'Luminal B', sublabel: 'RH+/HER2-' },
              { value: 'luminal_b_her2_pos', label: 'Luminal B', sublabel: 'RH+/HER2+' },
              { value: 'her2_enriched', label: 'HER2+', sublabel: 'HER2 Enriched' },
              { value: 'triple_negative', label: t('recurrence.ui.tripleNegatif'), sublabel: 'RH-/HER2-', color: '#DC2626' },
            ]}
          />

          <RadioGroup
            label={t('recurrence.ui.ligneDeTraitementMetastatique')}
            required
            value={line}
            onChange={setLine}
            colors={colors}
            accent="#B91C1C"
            columns={3}
            options={[
              { value: 'first', label: t('recurrence.ui.k1ereLigne'), sublabel: t('recurrence.ui.debut') },
              { value: 'second', label: t('recurrence.ui.k2emeLigne'), sublabel: t('recurrence.ui.k1ereRechute') },
              { value: 'third_plus', label: t('recurrence.ui.k3eme'), sublabel: t('recurrence.ui.multirefractaire') },
            ]}
          />

          <RadioGroup
            label={t('recurrence.ui.statutHer2Actuel')}
            required
            value={her2Status}
            onChange={setHer2Status}
            colors={colors}
            accent="#B91C1C"
            columns={3}
            options={[
              { value: 'positive', label: 'HER2+', sublabel: t('recurrence.ui.ihc3Ou2'), color: '#0EA5E9' },
              { value: 'her2low', label: 'HER2-Low', sublabel: t('recurrence.ui.ihc1Ou2'), color: '#64748B' },
              { value: 'negative', label: 'HER2-', sublabel: 'IHC 0', color: '#94A3B8' },
            ]}
          />

          <RadioGroup
            label={t('recurrence.ui.statutMenopausique')}
            required
            value={menoStatus}
            onChange={setMenoStatus}
            colors={colors}
            accent="#B91C1C"
            columns={2}
            options={[
              { value: 'pre', label: t('recurrence.ui.premenopausee'), sublabel: t('recurrence.ui.cyclesActifs') },
              { value: 'post', label: t('recurrence.ui.postmenopausee'), sublabel: 'IHH' },
            ]}
          />

          <RadioGroup
            label={t('recurrence.ui.criseVisceraleProgressionRapide')}
            required
            value={visceralCrisis}
            onChange={setVisceralCrisis}
            colors={colors}
            accent="#B91C1C"
            columns={2}
            options={[
              { value: 'no', label: t('common.no'), sublabel: t('recurrence.ui.stableLente') },
              { value: 'yes', label: t('common.yes'), sublabel: t('recurrence.ui.instableRapide'), color: '#EF4444' },
            ]}
          />

          <RadioGroup
            label={t('recurrence.ui.metastasesCerebrales')}
            value={brainMets}
            onChange={setBrainMets}
            colors={colors}
            accent="#B91C1C"
            columns={3}
            options={[
              { value: 'no', label: t('common.no') },
              { value: 'yes', label: t('common.yes'), sublabel: t('recurrence.ui.associees'), color: '#4F46E5' },
              { value: 'only', label: t('recurrence.ui.uniquement'), sublabel: t('recurrence.ui.seules'), color: '#4F46E5' },
            ]}
          />

          <Toggle label={t('recurrence.ui.metastasesOsseuses')} value={boneMets} onChange={setBoneMets} colors={colors} accent="#B91C1C" />

          {/* Prior Treatments Multi-Select */}
          <Text style={[styles.formLabel, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
            {t('recurrence.ui.traitementsAnterieursMetastatique')}
          </Text>
          <View style={[styles.priorGrid, { borderColor: colors.border }]}>
            {([
              { key: 'cdk46', label: 'CDK4/6i', desc: 'Palbo/Ribo/Abema', accent: LUMINAL_ACCENT },
              { key: 'endocrine', label: 'Endocrine', desc: 'AI/TAM/Fulvestrant', accent: LUMINAL_ACCENT },
              { key: 'tdxd', label: 'T-DXd', desc: t('recurrence.ui.trastuzumabDeruxtecan'), accent: HER2_ACCENT },
              { key: 'tdm1', label: 'T-DM1', desc: 'Ado-trastuzumab', accent: HER2_ACCENT },
              { key: 'pertuzumab', label: 'Pertuzumab', desc: 'Perjeta', accent: HER2_ACCENT },
              { key: 'parp', label: 'PARPi', desc: 'Olaparib/Talazoparib', accent: PARP_ACCENT },
              { key: 'pembro', label: 'Pembrolizumab', desc: 'Keytruda', accent: IMMUNO_ACCENT },
              { key: 'chemo_metastatic', label: t('recurrence.ui.chimio'), desc: t('recurrence.ui.metastatique'), accent: '#DC2626' },
            ] as { key: PriorTreatment; label: string; desc: string; accent: string }[]).map((t) => (
              <TouchableOpacity
                key={t.key}
                activeOpacity={0.7}
                onPress={() => togglePrior(t.key)}
                style={[
                  styles.priorChip,
                  { borderColor: priorTreatments.includes(t.key) ? t.accent : colors.border },
                  priorTreatments.includes(t.key) && { backgroundColor: t.accent + '15' },
                ]}
              >
                <Ionicons
                  name={priorTreatments.includes(t.key) ? 'checkbox' : 'square-outline'}
                  size={16}
                  color={priorTreatments.includes(t.key) ? t.accent : colors.mutedForeground}
                  style={{ marginRight: 6 }}
                />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: 'Inter-SemiBold', fontSize: 12, color: priorTreatments.includes(t.key) ? t.accent : colors.text }}>
                    {t.label}
                  </Text>
                  <Text style={{ fontFamily: 'Inter-Regular', fontSize: 10, color: colors.mutedForeground, marginTop: 1 }}>
                    {t.desc}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>


          {/* Luminal conditionals */}
          {isLuminal && !isHER2 && (
            <>
              <RadioGroup
                label={t('recurrence.ui.mutationEsr1SiProgression')}
                value={esr1}
                onChange={(v) => setEsr1(v)}
                colors={colors}
                accent={LUMINAL_ACCENT}
                columns={3}
                options={[
                  { value: 'true', label: t('recurrence.ui.mute'), color: '#7C3AED' },
                  { value: 'false', label: t('recurrence.ui.nonMute') },
                  { value: 'unknown', label: t('recurrence.ui.nonTeste') },
                ]}
              />
              <RadioGroup
                label={t('recurrence.ui.mutationPik3ca')}
                value={pik3ca}
                onChange={(v) => setPik3ca(v)}
                colors={colors}
                accent={LUMINAL_ACCENT}
                columns={3}
                options={[
                  { value: 'true', label: t('recurrence.ui.mute'), color: '#7C3AED' },
                  { value: 'false', label: t('recurrence.ui.nonMute') },
                  { value: 'unknown', label: t('recurrence.ui.nonTeste') },
                ]}
              />
              <RadioGroup
                label="BRCA1/BRCA2"
                value={brca}
                onChange={setBrca}
                colors={colors}
                accent={LUMINAL_ACCENT}
                columns={3}
                options={[
                  { value: 'positive', label: t('recurrence.ui.mute'), color: PARP_ACCENT },
                  { value: 'negative', label: t('recurrence.ui.nonMute'), color: '#22C55E' },
                  { value: 'unknown', label: t('recurrence.ui.inconnu'), color: '#94A3B8' },
                ]}
              />
            </>
          )}

          {/* TN conditionals */}
          {isTN && (
            <>
              <RadioGroup
                label="PD-L1 (CPS)"
                value={pd_l1}
                onChange={setPd_l1}
                colors={colors}
                accent={TN_ACCENT}
                columns={3}
                options={[
                  { value: 'positive', label: 'CPS ≥ 10', color: IMMUNO_ACCENT },
                  { value: 'negative', label: 'CPS < 10', color: '#94A3B8' },
                  { value: 'unknown', label: t('recurrence.ui.inconnu'), color: '#94A3B8' },
                ]}
              />
              <RadioGroup
                label="BRCA1/BRCA2"
                value={brca}
                onChange={setBrca}
                colors={colors}
                accent={TN_ACCENT}
                columns={3}
                options={[
                  { value: 'positive', label: t('recurrence.ui.mute'), color: PARP_ACCENT },
                  { value: 'negative', label: t('recurrence.ui.nonMute'), color: '#22C55E' },
                  { value: 'unknown', label: t('recurrence.ui.inconnu'), color: '#94A3B8' },
                ]}
              />
            </>
          )}

          {/* ECOG / Performance status */}
          <RadioGroup
            label="ECOG / Performance status"
            value={ecog}
            onChange={setEcog}
            colors={colors}
            accent="#B91C1C"
            columns={3}
            options={[
              { value: '0_1', label: 'ECOG 0-1', sublabel: t('recurrence.ui.autonome'), color: '#22C55E' },
              { value: '2', label: 'ECOG 2', sublabel: t('recurrence.ui.ambulatoire'), color: '#F59E0B' },
              { value: '3_4', label: 'ECOG 3-4', sublabel: t('recurrence.ui.alite'), color: '#EF4444' },
            ]}
          />

          {/* Number of metastatic sites */}
          <RadioGroup
            label={t('recurrence.ui.nombreDeSitesMetastatiques')}
            value={metSites}
            onChange={setMetSites}
            colors={colors}
            accent="#B91C1C"
            columns={2}
            options={[
              { value: '1_2', label: '1-2 sites', sublabel: t('recurrence.ui.limite'), color: '#22C55E' },
              { value: '3_plus', label: '3+ sites', sublabel: t('recurrence.ui.dissemine'), color: '#EF4444' },
            ]}
          />
        </View>

        <TouchableOpacity
          style={[styles.generateBtn, { backgroundColor: canSubmit ? '#B91C1C' : colors.muted }]}
          onPress={handleGenerate}
          disabled={!canSubmit}
          activeOpacity={0.85}
        >
          <Ionicons
            name={result ? "refresh-circle-outline" : "checkmark-circle-outline"}
            size={18}
            color={canSubmit ? '#FFFFFF' : colors.mutedForeground}
            style={styles.generateBtnIcon}
          />
          <Text
            style={[
              styles.generateBtnText,
              { color: canSubmit ? '#FFFFFF' : colors.mutedForeground, fontFamily: 'Inter-SemiBold' },
            ]}
          >
            {result ? t('recurrence.ui.recalculer') : t('recurrence.ui.genererLePlanTherapeutique')}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16 },
  headerCard: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 18 },
  headerIcon: { width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  headerTitle: { fontSize: 18 },
  headerSub: { fontSize: 12, marginTop: 2, lineHeight: 18 },
  resultBlock: { marginBottom: 18 },
  resultBanner: { flexDirection: 'row', alignItems: 'flex-start', padding: 14, borderRadius: 14, borderWidth: 1.5, marginBottom: 16 },
  resultBannerIcon: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginTop: 2, marginRight: 12 },
  resultBannerTitle: { fontSize: 16 },
  resultBannerSub: { fontSize: 12, lineHeight: 18, marginTop: 4 },
  block: { marginBottom: 14 },
  blockTitle: { fontSize: 11, letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 10 },
  lineCard: { borderRadius: 14, padding: 14, marginBottom: 10 },
  lineHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  lineIcon: { width: 30, height: 30, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginTop: 1, marginRight: 10, flexShrink: 0 },
  lineName: { fontSize: 14, flex: 1 },
  preferredBadge: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 8, marginLeft: 8 },
  preferredBadgeText: { fontSize: 10 },
  lineRegimen: { fontSize: 12, lineHeight: 17, marginTop: 2 },
  evidenceBox: { flexDirection: 'row', padding: 10, borderRadius: 10, marginBottom: 8 },
  lineEvidence: { flex: 1, fontSize: 12, lineHeight: 17 },
  lineMeta: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  lineMetaText: { fontSize: 11, lineHeight: 16 },
  sourceBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginBottom: 8, alignSelf: 'flex-start' },
  sourceText: { fontSize: 9 },
  noteRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
  noteDot: { width: 4, height: 4, borderRadius: 2, marginTop: 6, marginRight: 8, flexShrink: 0 },
  noteText: { flex: 1, fontSize: 12, lineHeight: 17 },
  supportiveCard: { borderRadius: 14, padding: 14, marginBottom: 14 },
  supportiveHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  supportiveTitle: { fontSize: 14 },
  supportiveRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6 },
  supportiveDot: { width: 4, height: 4, borderRadius: 2, marginTop: 6, marginRight: 8, flexShrink: 0 },
  supportiveText: { flex: 1, fontSize: 12, lineHeight: 18 },
  monitorCard: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 14 },
  monitorHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  monitorTitle: { fontSize: 14 },
  monitorRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6 },
  monitorDot: { width: 4, height: 4, borderRadius: 2, marginTop: 6, marginRight: 8, flexShrink: 0 },
  monitorText: { flex: 1, fontSize: 12, lineHeight: 18 },
  refBox: { borderRadius: 12, padding: 10, flexDirection: 'row', marginBottom: 14 },
  refText: { flex: 1, fontSize: 10, lineHeight: 16 },
  formTitle: { fontSize: 20, letterSpacing: -0.3, marginBottom: 18 },
  form: {},
  generateBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 15, borderRadius: 14, marginTop: 4 },
  generateBtnIcon: { marginRight: 8 },
  generateBtnText: { fontSize: 16 },
  actionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderRadius: 12 },
  actionBtnText: { fontSize: 14 },
  formLabel: { fontSize: 14, marginBottom: 8, marginTop: 4 },
  priorGrid: { flexDirection: 'row', flexWrap: 'wrap', borderRadius: 14, borderWidth: 1, padding: 10, marginBottom: 8 },
  priorChip: { flexDirection: 'row', alignItems: 'center', width: '48%', borderRadius: 10, borderWidth: 1, padding: 8, marginBottom: 6, marginRight: '4%' },
});
