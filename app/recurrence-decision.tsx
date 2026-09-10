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
  esr1: 'true' | 'false' | null;
  pik3ca: 'true' | 'false' | null;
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

function computeRecurrence(data: RecurrenceData): RecurrenceResult {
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
  let title = 'Traitement de la Récurrence / Métastatique';
  let subtitle = '';

  // ── HER2+ / HER2-Low ──────────────────────────────────────────────
  if (isHER2) {
    if (line === 'first') {
      const lines: TreatmentLine[] = [];
      if (!isVisceralCrisis) {
        lines.push({
          name: 'CLEOPATRA (1ère ligne standard)',
          regimen: 'Pertuzumab + Trastuzumab + Docétaxel (ou Paclitaxel) q3w',
          evidence: 'OS médiane > 57 mois (NEJM 2012/2019) — HR 0,66 vs placebo + H + T',
          source: 'CLEOPATRA (NEJM 2012)',
          doi: '10.1056/NEJMoa1113066',
          duration: "Jusqu'à progression ou toxicité non gérable (sans limite à priori)",
          notes: [
            'Vérifier FEVG baseline et à M3, M6, M9 puis q6m',
            'Si toxicité neurosensory grade ≥ 3 : arrêt taxane, maintenir double anti-HER2',
            'Pertuzumab : remboursement au Maroc selon N+ initial ou T4d en néoadjuvant',
          ],
          color: HER2_ACCENT,
          icon: 'water',
          isPreferred: true,
        });
      } else {
        lines.push({
          name: 'Trastuzumab + Taxane (crise viscérale)',
          regimen: 'Trastuzumab + Docétaxel 100 mg/m² q3w — réponse rapide attendue',
          evidence: 'En crise viscérale : chimiothérapie rapide (taxane) avec anti-HER2 — éviter pertuzumab initial si instabilité',
          duration: "Jusqu'à stabilisation puis discuter ajout pertuzumab",
          notes: [
            'Pertuzumab peut être ajouté après stabilisation si accessible',
            'FEVG à M3, M6, M9 puis q6m',
          ],
          color: HER2_ACCENT,
          icon: 'water',
          isPreferred: true,
        });
      }
      blocks.push({ subtitle: '1ère ligne — HER2+ Métastatique', lines });
    } else if (line === 'second') {
      blocks.push({
        subtitle: '2ème ligne — HER2+ Métastatique',
        lines: [
          {
            name: 'T-DXd (Trastuzumab Deruxtecan) — DESTINY-Breast03',
            regimen: 'T-DXd 5,4 mg/kg IV q3w',
            evidence: 'PFS médiane 28,8 mois vs 6,8 mois T-DM1 (HR 0,33) — OS médiane non atteinte vs 47,3 mois',
            source: 'DESTINY-Breast03 (NEJM 2022)',
            doi: '10.1056/NEJMoa2115022',
            duration: "Jusqu'à progression ou toxicité",
            notes: [
              'ILD/pneumopathie : surveillance clinique et radiographique à chaque cycle (toxicité dans 10–15%)',
              'FEVG baseline et à M3, M6 puis q3m',
              'T-DXd actif aussi en HER2-low (IHC 1+ ou 2+/ISH-) — DESTINY-Breast04',
            ],
            color: HER2_ACCENT,
            icon: 'locate',
            isPreferred: true,
          },
          {
            name: 'T-DM1 (Trastuzumab Emtansine) — historique',
            regimen: 'T-DM1 3,6 mg/kg IV J1 = J21',
            evidence: 'EMILIA — PFS 9,6 mois (HR 0,65 vs lapatinib + capécitabine)',
            duration: "Jusqu'à progression",
            notes: [
              'Alternative si T-DXd indisponible ou contre-indiqué (ILD)',
              'Surveillance thrombopénie (grade 3 dans 10%) et neuropathie périphérique',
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
          name: 'Tucatinib + Trastuzumab + Capécitabine — HER2CLIMB',
          regimen: 'Tucatinib 300 mg × 2/j PO + Trastuzumab 6 mg/kg IV q3w + Capécitabine 1000 mg/m² × 2/j J1-14/q3w',
          evidence: 'OS médiane 21,9 mois vs 17,4 mois (HR 0,66) — bénéfice confirmé en métastases cérébrales',
          source: 'HER2CLIMB (NEJM 2020)',
          doi: '10.1056/NEJMoa1914609',
          duration: "Jusqu'à progression",
          notes: [
            'Option préférée si T-DXd épuisé ou indisponible',
            "Diarrhée fréquente (grade 3 dans 12%) — lopéramide prophylactique",
          ],
          color: HER2_ACCENT,
          icon: 'heart',
          isPreferred: true,
        },
      ];
      if (her2Status === 'her2low' && !priorTdxd) {
        lines.unshift({
          name: 'T-DXd — DESTINY-Breast04 (HER2-Low)',
          regimen: 'T-DXd 5,4 mg/kg IV q3w',
          evidence: 'PFS médiane 9,9 mois vs 5,1 mois chimiothérapie (HR 0,50) — RH+ et RH-',
          source: 'DESTINY-Breast04 (NEJM 2022)',
          doi: '10.1056/NEJMoa2203696',
          duration: "Jusqu'à progression",
          notes: [
            'Indication : HER2 IHC 1+ ou 2+/ISH- après échec 1ère ligne',
            'ILD surveillance identique à HER2+',
          ],
          color: HER2_ACCENT,
          icon: 'locate',
          isPreferred: true,
        });
      }
      lines.push({
        name: 'Neratinib + Capécitabine — HER2CLIMB / SUMMIT',
        regimen: 'Neratinib 240 mg/j + Capécitabine 1500 mg/m² × 2/j J1-14/q3w',
        evidence: 'Phase II — bénéfice en résistance multiple à trastuzumab',
        duration: "Jusqu'à progression",
        notes: ["Diarrhée importante — lopéramide obligatoire les 2 premiers cycles"],
        color: '#F59E0B',
        icon: 'flash',
        isPreferred: false,
      });
      blocks.push({ subtitle: '3ème ligne et plus — HER2+', lines });
    }
    // HER2+ brain mets
    if (hasBrainMets) {
      blocks.push({
        subtitle: 'Métastases cérébrales — HER2+',
        lines: [
          {
            name: 'Tucatinib + Trastuzumab + Capécitabine',
            regimen: 'Schéma HER2CLIMB — tucatinib pénètre BHE',
            evidence: 'Survie intracrébrale 9,9 mois vs 4,2 mois (HR 0,32)',
            duration: 'Continue',
            notes: ['SRS ou WBRT selon taille/nombre si symptômes ou progression intracréniale'],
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
        subtitle: 'Hormonothérapie (HER2+ / RH+)',
        lines: [
          {
            name: 'HT en parallèle de l\'anti-HER2',
            regimen: isPostMeno
              ? 'Inhibiteur d\'aromatase (létrozole/anastrozole/exémestane) en continu'
              : 'Tamoxifène 20 mg/j + supression ovarienne si préménopausée',
            evidence: 'Combinaison anti-HER2 + HT prolonge le PFS (BOLERO-1, EGF104900)',
            source: 'EGF104900 (Lancet Oncol 2012)',
            doi: '10.1016/S1470-2045(12)70251-1',
            duration: "Jusqu'à progression de l\'HT ou de l\'anti-HER2",
            notes: [
              'Ne pas arrêter l\'anti-HER2 quand on ajoute l\'HT',
              'Si progression sous HT : fulvestrant + éverolimus (BOLERO-2)',
            ],
            color: '#BE185D',
            icon: 'thermometer',
            isPreferred: true,
          },
        ],
      });
    }
    urgency = 'urgent';
    subtitle = 'Rechute / Métastatique HER2+';
    title = 'HER2+ / HER2-Low — Thérapie Systémique';
  }

  // ── Luminal (HER2-) ───────────────────────────────────────────────
  else if (isLuminal && !isHER2) {
    if (line === 'first') {
      const lines: TreatmentLine[] = [];
      if (isVisceralCrisis) {
        lines.push({
          name: 'Chimiothérapie (crise viscérale)',
          regimen: 'Taxane (docétaxel 75–100 mg/m² q3w ou nab-paclitaxel 100 mg/m² q1w) ± endocrine si stabilisation',
          evidence: 'Crise viscérale : chimiothérapie rapide préférée — endocrine seul trop lent (2–3 mois avant réponse)',
          duration: '6–8 cycles puis discuter transition endocrine + CDK4/6i si réponse',
          notes: [
            'Alternative : capecitabine si patiente fragile (monothérapie orale)',
            'Biphosphonate/dénosumab si MO',
            'Après stabilisation : discuter CDK4/6i + IA (ou OFS + IA + CDK4/6i si pré-ménopausée)',
          ],
          color: '#DC2626',
          icon: 'water',
          isPreferred: true,
        });
      } else if (isPostMeno) {
        lines.push({
          name: 'CDK4/6i + Inhibiteur d\'aromatase (1ère ligne)',
          regimen: 'Palbociclib 125 mg × 21j/28j + Létrozole 2,5 mg/j (ou Anastrozole)',
          evidence: 'PALOMA-2 : PFS 24,8 mois (HR 0,58) — OS HR 0,78 (22,4 mois médiane)',
          source: 'PALOMA-2 (NEJM 2016)',
          doi: '10.1056/NEJMoa1605273',
          duration: "Jusqu'à progression ou toxicité (palbo)",
          notes: [
            'Alternatives CDK4/6i : Ribociclib (MONALEESA-2, OS HR 0,76) ou Abemaciclib (MONARCH-3)',
            'NFS J14/J21 du cycle 1 puis avant chaque cycle',
            'Surveillance QTc si ribociclib (baseline, M1, M3, puis q3m)',
          ],
          color: LUMINAL_ACCENT,
          icon: 'cell-cycle',
          isPreferred: true,
        });
        if (pik3ca === 'true') {
          lines.push({
            name: 'Alpelisib + Fulvestrant (PIK3CA muté) — SOLAR-1',
            regimen: 'Alpelisib 300 mg/j + Fulvestrant 500 mg IM J1, J15, J29 puis q4w',
            evidence: 'PFS 11,0 mois vs 5,7 mois (HR 0,65) — PIK3CA muté après échec CDK4/6i',
            source: 'SOLAR-1 (NEJM 2019)',
            doi: '10.1056/NEJMoa1813904',
            duration: "Jusqu'à progression",
            notes: [
              "Hyperglycémie fréquente (grade 3 dans 25%) — surveillance glycémie à J1, J15, M1, M3",
              'Rash cutané (grade 3 dans 18%) — antihistaminiques prophylactiques',
              'Contre-indiqué si DI antécédents graves',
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
          regimen: 'Goséréline 3,6 mg SC q4w + Létrozole/Anastrozole + Ribociclib 600 mg × 21j/28j',
          evidence: 'OS HR 0,71 (préménopausées) — seul essai validé dans cette population',
          source: 'MONALEESA-7 (NEJM 2018)',
          doi: '10.1056/NEJMoa1814700',
          duration: "Jusqu'à progression",
          notes: [
            'Alternative : OFS + tamoxifène + ribociclib (si CI IA)',
            'OFS injectable q4w ou implant q12m',
            'Surveillance densité osseuse tous les 2 ans',
          ],
          color: LUMINAL_ACCENT,
          icon: 'cell-cycle',
          isPreferred: true,
        });
      }
      blocks.push({ subtitle: '1ère ligne — RH+/HER2- Métastatique', lines });
    } else if (line === 'second') {
      const lines: TreatmentLine[] = [];
      if (priorCdk46) {
        if (esr1 === 'true') {
          lines.push({
            name: 'Elacestrant (EMERALD) — ESR1 muté',
            regimen: 'Elacestrant 345 mg/j PO',
            evidence: 'PFS 3,8 mois vs 1,9 mois (HR 0,55) — ESR1 muté après échec CDK4/6i',
            source: 'EMERALD (NEJM 2022)',
            doi: '10.1056/NEJMoa2208803',
            duration: "Jusqu'à progression",
            notes: [
              'Premier SERM oral sélectif (SERD) à durée d\'action prolongée',
              "Bilan lipidique à J1, M1, M3 — dyslipidémie fréquente",
              'Alternative : fulvestrant IM si élécestrant indisponible',
            ],
            color: '#7C3AED',
            icon: 'flash',
            isPreferred: true,
          });
        }
        if (pik3ca === 'true') {
          lines.push({
            name: 'Alpelisib + Fulvestrant (PIK3CA muté) — SOLAR-1',
            regimen: 'Alpelisib 300 mg/j + Fulvestrant 500 mg IM',
            evidence: 'PFS 11,0 mois vs 5,7 mois (HR 0,65) — PIK3CA muté post-CDK4/6i',
            duration: "Jusqu'à progression",
            notes: ["Hyperglycémie + rash — surveillance étroite"],
            color: '#7C3AED',
            icon: 'flash',
            isPreferred: esr1 === 'false',
          });
        }
        // Endocrine exhausted
        if (lines.length === 0 || esr1 === 'false') {
          lines.push({
            name: 'Chimiothérapie (endocrine épuisé)',
            regimen: 'Capécitabine 1000 mg/m² × 2/j J1-14/q3w × 8 cycles (ou éribuline, vinorelbine)',
            evidence: 'Chimiothérapie standard après épuisement des options endocrine',
            duration: '6-8 cycles puis pause si réponse, ou continue selon tolérance',
            notes: [
              'Alternative : éribuline 1,4 mg/m² J1, J8 q3w (EMBRACE)',
              'Si patiente fragile : vinorelbine oral ou capecitabine dose réduite',
            ],
            color: '#DC2626',
            icon: 'water',
            isPreferred: esr1 === 'false',
          });
        }
      } else {
        lines.push({
          name: 'Chimiothérapie (post-CDK4/6i ou échec rapide)',
          regimen: 'Capécitabine, éribuline, vinorelbine, ou taxane selon historique',
          evidence: 'Post-CDK4/6i : chimiothérapie à discuter si progression rapide (< 6 mois)',
          duration: 'Selon agent choisi',
          notes: [
            'Préménopausée : maintenir OFS + HT sous chimiothérapie si toléré',
            'Biphosphonate ou dénosumab si MO',
          ],
          color: '#DC2626',
          icon: 'water',
          isPreferred: true,
        });
      }
      blocks.push({ subtitle: '2ème ligne — RH+/HER2- Métastatique', lines });
    } else if (line === 'third_plus') {
      const lines: TreatmentLine[] = [];
      if (her2Status === 'her2low' && !priorTdxd) {
        lines.push({
          name: 'T-DXd — DESTINY-Breast04 (HER2-Low)',
          regimen: 'T-DXd 5,4 mg/kg IV q3w',
          evidence: 'PFS médiane 9,9 mois vs 5,1 mois chimiothérapie (HR 0,50) — post-endocrine + post-chimio',
          duration: "Jusqu'à progression",
          notes: [
            'Indication : HER2-low (IHC 1+ ou 2+/ISH-) après échec endocrine + chimio',
            'ILD surveillance identique à HER2+',
          ],
          color: '#0EA5E9',
          icon: 'locate',
          isPreferred: true,
        });
      }
      if (brca === 'positive' && !priorParp) {
        lines.push({
          name: 'Olaparib / Talazoparib (gBRCA+ Luminal) — OlympiAD / EMBRACA',
          regimen: 'Olaparib 300 mg × 2/j PO ou talazoparib 1 mg/j',
          evidence: 'PFS 7,0 mois vs 4,2 mois chimiothérapie (HR 0,58) — gBRCA+ métastatique (tous sous-types)',
          duration: "Jusqu'à progression",
          notes: [
            'Indication : gBRCA1/2 muté — valable pour Luminal aussi (même réglementation EMA/FDA)',
            'NFS mensuelle, surveillance hépatique',
            'Alternative : talazoparib si intolérance olaparib',
          ],
          color: PARP_ACCENT,
          icon: 'dna',
          isPreferred: true,
        });
      }
      lines.push({
        name: 'Sacituzumab Govitécan (TROP-2) — TROPiCS-02',
        regimen: 'Sacituzumab govitecan 10 mg/kg IV J1, J8 q3w',
        evidence: 'PFS 5,5 mois vs 4,0 mois chimiothérapie (HR 0,66) — post-CDK4/6i, post-chimio',
        source: 'TROPiCS-02 (NEJM 2023)',
        doi: '10.1056/NEJMoa2305515',
        duration: "Jusqu'à progression",
        notes: [
          'Toxicités : neutropénie (grade 3 dans 50%), diarrhée (10%), fatigue',
          'G-CSF prophylaxie recommandée cycle 1-2',
          'Alternative : trastuzumab déruxtecan (T-DXd) en HER2-low si épuisement',
        ],
        color: '#8B5CF6',
        icon: 'shield',
        isPreferred: her2Status !== 'her2low' && brca !== 'positive',
      });
      lines.push({
        name: 'Chimiothérapie (séquentielle)',
        regimen: 'Éribuline, gemcitabine, capécitabine, vinorelbine, taxane selon historique',
        evidence: 'Séquence mono-chimiothérapie par agent actif (non anthracycline si dose cumulée atteinte)',
        duration: '6-8 cycles par agent puis pause ou rotation',
        notes: [
          'Biphosphonate/dénosumab si MO continue',
          'Si HER2-low : T-DXd peut être envisagé (DESTINY-Breast04)',
        ],
        color: '#DC2626',
        icon: 'water',
        isPreferred: false,
      });
      blocks.push({ subtitle: '3ème ligne et plus — RH+/HER2-', lines });
    }
    urgency = 'semi_urgent';
    subtitle = 'Rechute / Métastatique RH+/HER2-';
    title = 'RH+/HER2- — Thérapie Endocrine + Séquentielle';
  }

  // ── Triple Négatif ────────────────────────────────────────────────
  else if (isTN) {
    if (line === 'first') {
      const lines: TreatmentLine[] = [];
      if (pd_l1 === 'positive' && !priorPembro) {
        lines.push({
          name: 'Pembrolizumab + Chimiothérapie — KEYNOTE-355',
          regimen: 'Pembrolizumab 200 mg IV q3w + nab-paclitaxel 100 mg/m² (ou paclitaxel, gemcitabine-carboplatine)',
          evidence: 'PD-L1 CPS ≥ 10 : PFS 9,7 mois vs 5,6 mois (HR 0,65) — OS HR 0,67',
          source: 'KEYNOTE-355 (NEJM 2020)',
          doi: '10.1056/NEJMoa2012805',
          duration: "Jusqu'à progression (2 ans maximum pembrolizumab)",
          notes: [
            "Bilan CPS obligatoire avant décision",
            'NFS avant chaque cycle, bilan immunologique (TSH, glycémie) q3m',
            'Alternative : atezolizumab + nab-paclitaxel (IMpassion130) — CPS ≥ 1 (sans AMM systématique)',
          ],
          color: IMMUNO_ACCENT,
          icon: 'shield',
          isPreferred: true,
        });
      } else if (pd_l1 === 'negative' || pd_l1 === 'unknown' || priorPembro) {
        lines.push({
          name: 'Chimiothérapie (1ère ligne)',
          regimen: 'Capécitabine, éribuline, nab-paclitaxel, gemcitabine-carboplatine selon contexte',
          evidence: 'TN sans PD-L1 : chimiothérapie standard (pas de bénéfice immunothérapie démontré)',
          duration: '6-8 cycles puis pause si réponse',
          notes: [
            'Si PD-L1 inconnu : obtenir le bilan PD-L1 avant décision',
            'Alternative : sacituzumab govitecan (ASCENT) — 2ème ligne ou plus',
          ],
          color: '#DC2626',
          icon: 'water',
          isPreferred: true,
        });
      }
      blocks.push({ subtitle: '1ère ligne — Triple Négatif Métastatique', lines });
    } else if (line === 'second') {
      const lines: TreatmentLine[] = [];
      if (brca === 'positive') {
        lines.push({
          name: 'Olaparib (gBRCA1/2 muté) — OlympiAD',
          regimen: 'Olaparib 300 mg × 2/j PO',
          evidence: 'PFS 7,0 mois vs 4,2 mois chimiothérapie (HR 0,58) — gBRCA+ TN métastatique',
          source: 'OlympiAD (NEJM 2017)',
          doi: '10.1056/NEJMoa1706450',
          duration: "Jusqu'à progression",
          notes: [
            'Alternative : talazoparib 1 mg/j (EMBRACA) — même classe, tolérance différente',
            'NFS mensuelle, surveillance hépatique',
            'Si BRCA inconnu : tester obligatoirement avant décision',
            'Prior pembrolizumab n\'affecte pas l\'efficacité du PARP',
          ],
          color: PARP_ACCENT,
          icon: 'dna',
          isPreferred: true,
        });
      }
      lines.push({
        name: 'Sacituzumab Govitécan — ASCENT',
        regimen: 'Sacituzumab govitecan 10 mg/kg IV J1, J8 q3w',
        evidence: 'PFS 5,6 mois vs 1,7 mois (HR 0,41) — OS HR 0,48 vs chimiothérapie',
        source: 'ASCENT (NEJM 2021)',
        doi: '10.1056/NEJMoa2018481',
        duration: "Jusqu'à progression",
        notes: [
          'Option préférée si BRCAwt ou olaparib indisponible',
          'G-CSF prophylaxie cycle 1-2, surveillance neutropénie',
          'Prior pembrolizumab n\'affecte pas l\'efficacité',
        ],
        color: '#8B5CF6',
        icon: 'shield',
        isPreferred: brca !== 'positive',
      });
      blocks.push({ subtitle: '2ème ligne — Triple Négatif', lines });
    } else if (line === 'third_plus') {
      blocks.push({
        subtitle: '3ème ligne et plus — Triple Négatif',
        lines: [
          {
            name: 'Chimiothérapie séquentielle (agent non utilisé)',
            regimen: 'Éribuline, vinorelbine, gemcitabine, taxane selon historique de traitement',
            evidence: 'Séquence mono-chimiothérapie à agents actifs alternés',
            duration: '6-8 cycles par agent',
            notes: [
              'Si T-DXd disponible : discuter en HER2-low (IHC 1+ ou 2+/ISH-) — DESTINY-Breast04',
              'Biphosphonate/dénosumab si MO',
            ],
            color: '#DC2626',
            icon: 'water',
            isPreferred: true,
          },
        ],
      });
    }
    urgency = 'urgent';
    subtitle = 'Rechute / Métastatique Triple Négatif';
    title = 'Triple Négatif — Thérapie Systémique';
  }

  // ── Supportive Care ──────────────────────────────────────────────
  if (boneMets) {
    supportive.push('Dénosumab 120 mg SC q4w ou acide zolédronique 4 mg IV q4w — prévention événements osseux (ONJ < 1%)');
    supportive.push('Calcium 1000 mg + Vit D 800 UI/j — supplémentation osseuse');
    supportive.push('Radiothérapie osseuse ciblée si douleur ou risque de fracture');
  }
  if (hasBrainMets) {
    supportive.push('Anti-épileptiques prophylactiques non systématiques — discuter si crises');
    supportive.push('Corticoïdes (dexaméthasone 4 mg/j) si œdème péritumoral ou symptômes neurologiques');
  }
  if (isVisceralCrisis) {
    supportive.push('Crise viscérale : chimiothérapie de préférence (réponse rapide attendue) — éviter l\'endocrine seul');
  }
  if (isECOG2Plus) {
    supportive.push('ECOG ≥ 2 : privilégier les schémas de monochimiothérapie — éviter les combinaisons agressives');
  }
  if (isMultipleMets) {
    supportive.push('≥ 3 sites métastatiques : maladie de haut risque — discuter RCP multidisciplinaire et biopsie si possible');
  }
  if (supportive.length === 0) {
    supportive.push("Soins de support : gestion douleur, nutrition, psychologie, annonce");
    supportive.push('Biphosphonate ou dénosumab si MO à discuter en RCP');
  }

  // ── Monitoring ───────────────────────────────────────────────────
  monitoring.push('Examen clinique + bilan biologique (NFS, bilan hépatique) tous les cycles');
  if (boneMets) monitoring.push('Calcium, phosphore, créatinine — surveillance néphrotoxicité (zolédronique)');
  if (isTN) monitoring.push("Bilan PD-L1 et BRCA si non réalisé — impacte directement les options thérapeutiques");
  if (isLuminal && !isHER2) monitoring.push("Bilan ESR1 et PIK3CA si progression sous CDK4/6i — guide la 2e ligne");

  return {
    title,
    subtitle,
    blocks,
    supportive,
    monitoring,
    reference: 'ESMO 2024 / SENORIF 2026 / NCCN 2025 · CLEOPATRA · DESTINY-Breast03/04 · HER2CLIMB · PALOMA-2 · MONALEESA-2/7 · MONARCH-3 · SOLAR-1 · TROPiCS-02 · ASCENT · KEYNOTE-355 · OlympiAD · EMBRACA · EMERALD',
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
  const [esr1, setEsr1] = useState<'true' | 'false' | null>(null);
  const [pik3ca, setPik3ca] = useState<'true' | 'false' | null>(null);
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
        text += `   Régimen: ${line.regimen}\n`;
        text += `   Evidence: ${line.evidence}\n`;
        text += `   Durée: ${line.duration}\n`;
        line.notes.forEach(n => { text += `   • ${n}\n`; });
        text += `\n`;
      });
    });
    if (result.supportive.length) {
      text += '--- Soins de Support ---\n';
      result.supportive.forEach(s => { text += `• ${s}\n`; });
      text += '\n';
    }
    if (result.monitoring.length) {
      text += '--- Surveillance ---\n';
      result.monitoring.forEach(m => { text += `• ${m}\n`; });
      text += '\n';
    }
    text += `Références: ${result.reference}\n`;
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
    setResult(computeRecurrence(data));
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
                  Exporter RCP (QR Code)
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
              { value: 'triple_negative', label: 'Triple Négatif', sublabel: 'RH-/HER2-', color: '#DC2626' },
            ]}
          />

          <RadioGroup
            label="Ligne de traitement métastatique"
            required
            value={line}
            onChange={setLine}
            colors={colors}
            accent="#B91C1C"
            columns={3}
            options={[
              { value: 'first', label: '1ère ligne', sublabel: 'Début' },
              { value: 'second', label: '2ème ligne', sublabel: '1ère rechute' },
              { value: 'third_plus', label: '3ème+', sublabel: 'Multiréfractaire' },
            ]}
          />

          <RadioGroup
            label="Statut HER2 actuel"
            required
            value={her2Status}
            onChange={setHer2Status}
            colors={colors}
            accent="#B91C1C"
            columns={3}
            options={[
              { value: 'positive', label: 'HER2+', sublabel: 'IHC 3+ ou 2+/ISH+', color: '#0EA5E9' },
              { value: 'her2low', label: 'HER2-Low', sublabel: 'IHC 1+ ou 2+/ISH-', color: '#64748B' },
              { value: 'negative', label: 'HER2-', sublabel: 'IHC 0', color: '#94A3B8' },
            ]}
          />

          <RadioGroup
            label="Statut ménopausique"
            required
            value={menoStatus}
            onChange={setMenoStatus}
            colors={colors}
            accent="#B91C1C"
            columns={2}
            options={[
              { value: 'pre', label: 'Préménopausée', sublabel: 'Cycles actifs' },
              { value: 'post', label: 'Postménopausée', sublabel: 'IHH' },
            ]}
          />

          <RadioGroup
            label="Crise viscérale / Progression rapide"
            required
            value={visceralCrisis}
            onChange={setVisceralCrisis}
            colors={colors}
            accent="#B91C1C"
            columns={2}
            options={[
              { value: 'no', label: t('common.no'), sublabel: 'Stable / Lente' },
              { value: 'yes', label: t('common.yes'), sublabel: 'Instable / Rapide', color: '#EF4444' },
            ]}
          />

          <RadioGroup
            label="Métastases cérébrales"
            value={brainMets}
            onChange={setBrainMets}
            colors={colors}
            accent="#B91C1C"
            columns={3}
            options={[
              { value: 'no', label: t('common.no') },
              { value: 'yes', label: t('common.yes'), sublabel: 'Associées', color: '#4F46E5' },
              { value: 'only', label: 'Uniquement', sublabel: 'Seules', color: '#4F46E5' },
            ]}
          />

          <Toggle label="Métastases osseuses" value={boneMets} onChange={setBoneMets} colors={colors} accent="#B91C1C" />

          {/* Prior Treatments Multi-Select */}
          <Text style={[styles.formLabel, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
            Traitements antérieurs (métastatique)
          </Text>
          <View style={[styles.priorGrid, { borderColor: colors.border }]}>
            {([
              { key: 'cdk46', label: 'CDK4/6i', desc: 'Palbo/Ribo/Abema', accent: LUMINAL_ACCENT },
              { key: 'endocrine', label: 'Endocrine', desc: 'AI/TAM/Fulvestrant', accent: LUMINAL_ACCENT },
              { key: 'tdxd', label: 'T-DXd', desc: 'Trastuzumab déruxtecan', accent: HER2_ACCENT },
              { key: 'tdm1', label: 'T-DM1', desc: 'Ado-trastuzumab', accent: HER2_ACCENT },
              { key: 'pertuzumab', label: 'Pertuzumab', desc: 'Perjeta', accent: HER2_ACCENT },
              { key: 'parp', label: 'PARPi', desc: 'Olaparib/Talazoparib', accent: PARP_ACCENT },
              { key: 'pembro', label: 'Pembrolizumab', desc: 'Keytruda', accent: IMMUNO_ACCENT },
              { key: 'chemo_metastatic', label: 'Chimio', desc: 'Métastatique', accent: '#DC2626' },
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
                label="Mutation ESR1 (si progression sous CDK4/6i)"
                value={esr1}
                onChange={(v) => setEsr1(v)}
                colors={colors}
                accent={LUMINAL_ACCENT}
                columns={2}
                options={[
                  { value: 'true', label: 'Muté', color: '#7C3AED' },
                  { value: 'false', label: 'Non muté / Inconnu' },
                ]}
              />
              <RadioGroup
                label="Mutation PIK3CA"
                value={pik3ca}
                onChange={(v) => setPik3ca(v)}
                colors={colors}
                accent={LUMINAL_ACCENT}
                columns={2}
                options={[
                  { value: 'true', label: 'Muté', color: '#7C3AED' },
                  { value: 'false', label: 'Non muté / Inconnu' },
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
                  { value: 'positive', label: 'Muté', color: PARP_ACCENT },
                  { value: 'negative', label: 'Non muté', color: '#22C55E' },
                  { value: 'unknown', label: 'Inconnu', color: '#94A3B8' },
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
                  { value: 'unknown', label: 'Inconnu', color: '#94A3B8' },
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
                  { value: 'positive', label: 'Muté', color: PARP_ACCENT },
                  { value: 'negative', label: 'Non muté', color: '#22C55E' },
                  { value: 'unknown', label: 'Inconnu', color: '#94A3B8' },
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
              { value: '0_1', label: 'ECOG 0-1', sublabel: 'Autonome', color: '#22C55E' },
              { value: '2', label: 'ECOG 2', sublabel: 'Ambulatoire', color: '#F59E0B' },
              { value: '3_4', label: 'ECOG 3-4', sublabel: 'Alité', color: '#EF4444' },
            ]}
          />

          {/* Number of metastatic sites */}
          <RadioGroup
            label="Nombre de sites métastatiques"
            value={metSites}
            onChange={setMetSites}
            colors={colors}
            accent="#B91C1C"
            columns={2}
            options={[
              { value: '1_2', label: '1-2 sites', sublabel: 'Limité', color: '#22C55E' },
              { value: '3_plus', label: '3+ sites', sublabel: 'Disseminé', color: '#EF4444' },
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
            {result ? 'Recalculer' : 'Générer le plan thérapeutique'}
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
