export type BiRads = '0' | '1' | '2' | '3' | '4A' | '4B' | '4C' | '5' | '6';
export type MenoStatus = 'premenopausal' | 'postmenopausal' | 'unknown';
export type Histotype = 'dcis' | 'lcis' | 'cci' | 'cli' | 'other_invasive';
export type GradeSBR = 1 | 2 | 3;
export type HormonalStatus = 'positive' | 'negative';
export type Her2Status = 'negative' | 'equivocal' | 'positive';
export type Ki67Level = 'low' | 'intermediate' | 'high';
export type TStage = 'T1' | 'T2' | 'T3' | 'T4';
export type NStage = 'N0' | 'N1' | 'N2' | 'N3';
export type MStage = 'M0' | 'M1';
export type UrgencyLevel = 'routine' | 'urgent' | 'semi_urgent';

export type MolecularSubtype =
  | 'luminal_a'
  | 'luminal_b_her2_neg'
  | 'luminal_b_her2_pos'
  | 'her2_enriched'
  | 'triple_negative';

export type BRCAStatus = 'positive' | 'negative' | 'unknown';

export interface AssessmentData {
  patientAge: number;
  menoStatus: MenoStatus;
  familyHistory: boolean;
  personalHistory: boolean;
  brcaStatus?: BRCAStatus;
  birads: BiRads;
  histotype: Histotype | null;
  gradeSBR: GradeSBR | null;
  reStatus: HormonalStatus | null;
  rpStatus: HormonalStatus | null;
  her2Status: Her2Status | null;
  ki67: Ki67Level | null;
  tStage: TStage | null;
  nStage: NStage | null;
  mStage: MStage | null;
}

export interface AdditionalExam {
  name: string;
  indication: string;
  urgency: UrgencyLevel;
  category: 'imaging' | 'biology' | 'pathology' | 'cardio' | 'genetics' | 'fertility';
}

export interface TreatmentItem {
  title: string;
  details: string[];
  type: 'surgery' | 'chemo' | 'radio' | 'hormone' | 'targeted' | 'immuno' | 'supportive';
}

export type FollowUpPhase = 'treatment' | 'early' | 'mid' | 'late' | 'longterm';

export interface FollowUpPeriod {
  phase: FollowUpPhase;
  period: string;
  interval: string;
  doctorTasks: string[];
  patientAlerts: string[];
}

export interface ClinicalResult {
  biopsyRequired: boolean;
  imagingManagement?: string;
  followUpRecommendation?: string;
  molecularSubtype?: MolecularSubtype;
  stage?: string;
  additionalExams: AdditionalExam[];
  treatmentPlan: TreatmentItem[];
  followUpSchedule?: FollowUpPeriod[];
  youngPatientRisk?: boolean;
  brcaPositive?: boolean;
  multidisciplinaryRequired: boolean;
  urgencyLevel: UrgencyLevel;
  notes: string[];
  reference: string;
}

export function getMolecularSubtype(data: AssessmentData): MolecularSubtype | null {
  if (!data.reStatus || !data.rpStatus || !data.her2Status || !data.ki67) return null;
  const hrPositive = data.reStatus === 'positive' || data.rpStatus === 'positive';
  const her2Pos = data.her2Status === 'positive';
  const her2Neg = data.her2Status === 'negative';
  const ki67Low = data.ki67 === 'low';
  const ki67High = data.ki67 === 'high' || data.ki67 === 'intermediate';

  if (!hrPositive && her2Neg) return 'triple_negative';
  if (!hrPositive && her2Pos) return 'her2_enriched';
  if (hrPositive && her2Pos) return 'luminal_b_her2_pos';
  if (hrPositive && her2Neg) {
    if (ki67Low && data.rpStatus === 'positive' && (data.gradeSBR === 1 || data.gradeSBR === 2)) {
      return 'luminal_a';
    }
    return 'luminal_b_her2_neg';
  }
  return null;
}

export function getStage(tFn: (key: string) => string, tStage: TStage | null, n: NStage | null, m: MStage | null): string {
  if (!tStage || !n || !m) return tFn('clinical.stage.undefined');
  if (m === 'M1') return tFn('clinical.stage.iv');
  // AJCC 8th edition — anatomical stage groups
  if (n === 'N3') return tFn('clinical.stage.iiic');
  if (tStage === 'T4') return tFn('clinical.stage.iiib');
  if (n === 'N2') return tFn('clinical.stage.iiia');
  if (tStage === 'T3') return n === 'N0' ? tFn('clinical.stage.iib') : tFn('clinical.stage.iiia');
  if (tStage === 'T2') return n === 'N0' ? tFn('clinical.stage.iia') : tFn('clinical.stage.iib');
  if (tStage === 'T1') return n === 'N0' ? tFn('clinical.stage.ia') : tFn('clinical.stage.iia');
  return tFn('clinical.stage.undefined');
}

export function getBiRadsManagement(tFn: (key: string) => string, birads: BiRads): { biopsyRequired: boolean; management: string; followUp: string; urgency: UrgencyLevel } {
  switch (birads) {
    case '0':
      return { biopsyRequired: false, management: tFn('clinical.birads.management0'), followUp: tFn('clinical.birads.followup0'), urgency: 'semi_urgent' };
    case '1':
      return { biopsyRequired: false, management: tFn('clinical.birads.management1'), followUp: tFn('clinical.birads.followup1'), urgency: 'routine' };
    case '2':
      return { biopsyRequired: false, management: tFn('clinical.birads.management2'), followUp: tFn('clinical.birads.followup2'), urgency: 'routine' };
    case '3':
      return { biopsyRequired: false, management: tFn('clinical.birads.management3'), followUp: tFn('clinical.birads.followup3'), urgency: 'routine' };
    case '4A':
      return { biopsyRequired: true, management: tFn('clinical.birads.management4a'), followUp: tFn('clinical.birads.followup4a'), urgency: 'semi_urgent' };
    case '4B':
      return { biopsyRequired: true, management: tFn('clinical.birads.management4b'), followUp: tFn('clinical.birads.followup4b'), urgency: 'semi_urgent' };
    case '4C':
      return { biopsyRequired: true, management: tFn('clinical.birads.management4c'), followUp: tFn('clinical.birads.followup4c'), urgency: 'urgent' };
    case '5':
      return { biopsyRequired: true, management: tFn('clinical.birads.management5'), followUp: tFn('clinical.birads.followup5'), urgency: 'urgent' };
    case '6':
      return { biopsyRequired: false, management: tFn('clinical.birads.management6'), followUp: tFn('clinical.birads.followup6'), urgency: 'urgent' };
  }
}

export function computeAdditionalExams(tFn: (key: string) => string, data: AssessmentData): AdditionalExam[] {
  const exams: AdditionalExam[] = [];
  const isInvasive = data.histotype && data.histotype !== 'dcis' && data.histotype !== 'lcis';

  if (data.her2Status === 'equivocal') {
    exams.push({ name: tFn('clinical.exam.fishHer2Name'), indication: tFn('clinical.exam.fishHer2Indication'), urgency: 'urgent', category: 'pathology' });
  }

  const hasHighTStage = data.tStage === 'T3' || data.tStage === 'T4';
  const hasHighNStage = data.nStage === 'N2' || data.nStage === 'N3';
  const isMetastatic = data.mStage === 'M1';
  const isLobularHighStage = data.histotype === 'cli' && (data.tStage === 'T2' || data.tStage === 'T3');
  const needsExtensionBilan = isInvasive && (hasHighTStage || hasHighNStage || isMetastatic || isLobularHighStage);

  if (needsExtensionBilan) {
    exams.push({ name: tFn('clinical.exam.ctapName'), indication: tFn('clinical.exam.ctapIndication'), urgency: 'urgent', category: 'imaging' });
    exams.push({ name: tFn('clinical.exam.boneScanName'), indication: tFn('clinical.exam.boneScanIndication'), urgency: 'urgent', category: 'imaging' });
  }

  const needsMRI = isInvasive && (
    data.histotype === 'cli' ||
    (data.tStage === 'T2' || data.tStage === 'T3')
  );

  if (needsMRI) {
    exams.push({ name: tFn('clinical.exam.mriName'), indication: data.histotype === 'cli' ? tFn('clinical.exam.mriIndicationLobular') : tFn('clinical.exam.mriIndicationOther'), urgency: 'semi_urgent', category: 'imaging' });
  }

  const subtype = getMolecularSubtype(data);
  const needsChemo = isInvasive && (
    subtype === 'triple_negative' ||
    subtype === 'her2_enriched' ||
    subtype === 'luminal_b_her2_pos' ||
    subtype === 'luminal_b_her2_neg'
  );

  if (needsChemo) {
    exams.push({ name: tFn('clinical.exam.echoName'), indication: tFn('clinical.exam.echoIndication'), urgency: 'semi_urgent', category: 'cardio' });
    exams.push({ name: tFn('clinical.exam.biologyName'), indication: tFn('clinical.exam.biologyIndication'), urgency: 'semi_urgent', category: 'biology' });
  }

  const needsGenetics = isInvasive && (
    data.patientAge < 40 ||
    data.familyHistory ||
    (subtype === 'triple_negative' && data.patientAge < 60) ||
    data.personalHistory
  );

  if (needsGenetics) {
    exams.push({ name: tFn('clinical.exam.geneticsName'), indication: data.patientAge < 40 ? tFn('clinical.exam.geneticsIndicationAge') : data.familyHistory ? tFn('clinical.exam.geneticsIndicationFamily') : tFn('clinical.exam.geneticsIndicationOther'), urgency: 'semi_urgent', category: 'genetics' });
  }

  if (isInvasive && data.menoStatus === 'premenopausal' && data.patientAge < 40) {
    exams.push({ name: tFn('clinical.exam.fertilityName'), indication: tFn('clinical.exam.fertilityIndication'), urgency: 'urgent', category: 'fertility' });
  }

  return exams;
}

export function computeTreatmentPlan(tFn: (key: string) => string, data: AssessmentData): TreatmentItem[] {
  const items: TreatmentItem[] = [];
  const subtype = getMolecularSubtype(data);
  const isInvasive = data.histotype && data.histotype !== 'dcis' && data.histotype !== 'lcis';

  // Numeric staging helpers
  const tNum = data.tStage === 'T1' ? 1 : data.tStage === 'T2' ? 2 : data.tStage === 'T3' ? 3 : data.tStage === 'T4' ? 4 : 0;
  const nNum = data.nStage === 'N0' ? 0 : data.nStage === 'N1' ? 1 : data.nStage === 'N2' ? 2 : data.nStage === 'N3' ? 3 : 0;

  // Staging risk booleans
  const isTNM_LowRisk = tNum === 1 && nNum === 0 && data.mStage === 'M0';
  const isHighStage = tNum >= 3 || nNum >= 2;
  const isNodePos = nNum >= 1;
  const isMetastatic = data.mStage === 'M1';
  const isPreMeno = data.menoStatus === 'premenopausal';
  const isPostMeno = data.menoStatus === 'postmenopausal';
  const isYoung = data.patientAge > 0 && data.patientAge < 40;
  const isElderly = data.patientAge >= 70;
  const isBRCA = data.brcaStatus === 'positive';

  // Subtype booleans
  const isHER2pos = subtype === 'her2_enriched' || subtype === 'luminal_b_her2_pos';
  const isLuminal = subtype === 'luminal_a' || subtype === 'luminal_b_her2_neg' || subtype === 'luminal_b_her2_pos';
  const isTN = subtype === 'triple_negative';

  // ── DCIS ──────────────────────────────────────────────────
  if (data.histotype === 'dcis') {
    items.push({
      title: tFn('clinical.tx.dcis.surgTitle'),
      type: 'surgery',
      details: [
        tFn('clinical.tx.dcis.surgD1'),
        tFn('clinical.tx.dcis.surgD2'),
        tFn('clinical.tx.dcis.surgD3'),
        tFn('clinical.tx.dcis.surgD4'),
      ],
    });
    items.push({
      title: tFn('clinical.tx.dcis.radioTitle'),
      type: 'radio',
      details: [
        tFn('clinical.tx.dcis.radioD1'),
        tFn('clinical.tx.dcis.radioD2'),
        tFn('clinical.tx.dcis.radioD3'),
        tFn('clinical.tx.dcis.radioD4'),
      ],
    });
    if (data.reStatus === 'positive') {
      items.push({
        title: tFn('clinical.tx.dcis.hormoneTitle'),
        type: 'hormone',
        details: [
          isPreMeno ? tFn('clinical.tx.dcis.hormoneDPreMeno') : tFn('clinical.tx.dcis.hormoneDPostMeno'),
          tFn('clinical.tx.dcis.hormoneD2'),
        ],
      });
    }
    return items;
  }

  // ── LCIS ──────────────────────────────────────────────────
  if (data.histotype === 'lcis') {
    items.push({
      title: tFn('clinical.tx.lcis.title'),
      type: 'surgery',
      details: [
        tFn('clinical.tx.lcis.d1'),
        tFn('clinical.tx.lcis.d2'),
        tFn('clinical.tx.lcis.d3'),
        tFn('clinical.tx.lcis.d4'),
        tFn('clinical.tx.lcis.d5'),
      ],
    });
    return items;
  }

  if (!isInvasive) return items;

  // ── STAGE IV — METASTATIC ─────────────────────────────────
  if (isMetastatic) {
    items.push({
      title: tFn('clinical.tx.meta.supportTitle'),
      type: 'supportive',
      details: [
        tFn('clinical.tx.meta.supportD1'),
        tFn('clinical.tx.meta.supportD2'),
        tFn('clinical.tx.meta.supportD3'),
        tFn('clinical.tx.meta.supportD4'),
        tFn('clinical.tx.meta.supportD5'),
      ],
    });

    if (subtype === 'luminal_a' || subtype === 'luminal_b_her2_neg') {
      items.push({
        title: tFn('clinical.tx.meta.lumHormoneTitle'),
        type: 'hormone',
        details: [
          isPreMeno ? tFn('clinical.tx.meta.lumHormoneDPreMeno') : tFn('clinical.tx.meta.lumHormoneDPostMeno'),
          tFn('clinical.tx.meta.lumHormoneD2'),
          isBRCA ? tFn('clinical.tx.meta.lumHormoneDbrca') : '',
          tFn('clinical.tx.meta.lumHormoneD4'),
          tFn('clinical.tx.meta.lumHormoneD5'),
        ].filter(Boolean) as string[],
      });
    }

    if (isHER2pos) {
      items.push({
        title: tFn('clinical.tx.meta.her2Title'),
        type: 'targeted',
        details: [
          tFn('clinical.tx.meta.her2D1'),
          tFn('clinical.tx.meta.her2D2'),
          tFn('clinical.tx.meta.her2D3'),
          tFn('clinical.tx.meta.her2D4'),
          isLuminal ? tFn('clinical.tx.meta.her2DLuminal') : '',
        ].filter(Boolean) as string[],
      });
    }

    if (isTN) {
      items.push({
        title: tFn('clinical.tx.meta.tnTitle'),
        type: 'chemo',
        details: [
          tFn('clinical.tx.meta.tnD1'),
          tFn('clinical.tx.meta.tnD2'),
          isBRCA ? tFn('clinical.tx.meta.tnDbrca') : tFn('clinical.tx.meta.tnDwild'),
          tFn('clinical.tx.meta.tnD4'),
          tFn('clinical.tx.meta.tnD5'),
        ].filter(Boolean) as string[],
      });
    }
    return items;
  }

  // ──────────────────────────────────────────────────────────
  // SÉNORIF 2026 — INDICATIONS DE CHIMIOTHÉRAPIE NÉOADJUVANTE
  // HER2+ (her2_enriched ou luminal_b_her2_pos) : T ≥ T2 OU N ≥ N1
  // Triple Négatif : T ≥ T2 OU N ≥ N1  (T1cN0 à discuter selon contexte)
  // Luminal B HER2- : (T ≥ T2 ET N ≥ N1) OU T ≥ T3
  // Luminal A : pas de CNA standard sauf T4 ou localement avancé inopérable
  // Tous : T3/T4 ou N2/N3 → néoadjuvant systématiquement discuté
  // ──────────────────────────────────────────────────────────
  const preferNeoadjuvant =
    isHighStage ||
    (isHER2pos && (tNum >= 2 || nNum >= 1)) ||
    (isTN && (tNum >= 2 || nNum >= 1)) ||
    (subtype === 'luminal_b_her2_neg' && ((tNum >= 2 && nNum >= 1) || tNum >= 3));

  // ── NEOADJUVANT ───────────────────────────────────────────
  if (preferNeoadjuvant) {
    if (isHER2pos) {
      items.push({
        title: tFn('clinical.tx.neoadj.her2Title'),
        type: 'chemo',
        details: [
          tFn('clinical.tx.neoadj.her2D1'),
          tFn('clinical.tx.neoadj.her2D2'),
          tFn('clinical.tx.neoadj.her2D3'),
          tFn('clinical.tx.neoadj.her2D4'),
          tFn('clinical.tx.neoadj.her2D5'),
          tFn('clinical.tx.neoadj.her2D6'),
        ],
      });
    } else if (isTN) {
      items.push({
        title: tFn('clinical.tx.neoadj.tnTitle'),
        type: 'chemo',
        details: [
          tFn('clinical.tx.neoadj.tnD1'),
          tFn('clinical.tx.neoadj.tnD2'),
          tFn('clinical.tx.neoadj.tnD3'),
          tFn('clinical.tx.neoadj.tnD4'),
          tFn('clinical.tx.neoadj.tnD5'),
          tFn('clinical.tx.neoadj.tnD6'),
        ],
      });
    } else {
      items.push({
        title: tFn('clinical.tx.neoadj.lumTitle'),
        type: 'chemo',
        details: [
          tFn('clinical.tx.neoadj.lumD1'),
          tFn('clinical.tx.neoadj.lumD2'),
          tFn('clinical.tx.neoadj.lumD3'),
          tFn('clinical.tx.neoadj.lumD4'),
          tFn('clinical.tx.neoadj.lumD5'),
        ],
      });
    }
  }

  // ── SURGERY ───────────────────────────────────────────────
  const surgeryConservative = !isHighStage && tNum <= 2;
  items.push({
    title: tFn('clinical.tx.surgery.title'),
    type: 'surgery',
    details: [
      surgeryConservative
        ? tFn('clinical.tx.surgery.conservative')
        : tFn('clinical.tx.surgery.mastectomy'),
      preferNeoadjuvant
        ? tFn('clinical.tx.surgery.timingNeoadj')
        : tFn('clinical.tx.surgery.timingDirect'),
      nNum === 0
        ? tFn('clinical.tx.surgery.axillaryN0')
        : preferNeoadjuvant
          ? tFn('clinical.tx.surgery.axillaryPostNeoadj')
          : tFn('clinical.tx.surgery.axillaryCurage'),
      tFn('clinical.tx.surgery.reconstruction'),
      ...(isBRCA ? [tFn('clinical.tx.surgery.brca')] : []),
    ],
  });

  // ── RADIOTHERAPY ──────────────────────────────────────────
  const boostIndicated = data.patientAge < 50 ||
    (data.patientAge >= 50 && (data.gradeSBR === 3 || isTN));
  const nodalRT = isNodePos || isHighStage;
  const wallRTafterMasto = tNum >= 3 || (tNum === 4) ||
    (!surgeryConservative && (isNodePos || isHighStage));

  items.push({
    title: tFn('clinical.tx.radio.title'),
    type: 'radio',
    details: [
      surgeryConservative
        ? tFn('clinical.tx.radio.conservativeRT')
        : wallRTafterMasto
          ? tFn('clinical.tx.radio.mastoWallRT')
          : tFn('clinical.tx.radio.mastoDiscuss'),
      nodalRT
        ? tFn('clinical.tx.radio.nodalPos')
        : (surgeryConservative && (tNum >= 3 || (isYoung && data.gradeSBR === 3)))
          ? tFn('clinical.tx.radio.nodalOption')
          : tFn('clinical.tx.radio.nodalNeg'),
      surgeryConservative && boostIndicated
        ? tFn('clinical.tx.radio.boostYes')
        : surgeryConservative
          ? tFn('clinical.tx.radio.boostNo')
          : '',
      !nodalRT && surgeryConservative && !boostIndicated
        ? tFn('clinical.tx.radio.ultraHypo')
        : '',
    ].filter(Boolean) as string[],
  });

  // ── LUMINAL A ─────────────────────────────────────────────
  if (subtype === 'luminal_a') {
    items.push({
      title: tFn('clinical.tx.lumA.hormoneTitle'),
      type: 'hormone',
      details: [
        isPreMeno
          ? (isHighStage || isNodePos || isYoung
            ? tFn('clinical.tx.lumA.hormoneDPreMenoHigh')
            : tFn('clinical.tx.lumA.hormoneDPreMenoLow'))
          : tFn('clinical.tx.lumA.hormoneDPostMeno'),
        (isPostMeno || !isPreMeno) && (nNum >= 2 || (data.gradeSBR === 3 && isNodePos))
          ? tFn('clinical.tx.lumA.hormoneD2ExtendHigh')
          : isPreMeno && (isHighStage || isNodePos)
            ? tFn('clinical.tx.lumA.hormoneD2ExtendPre')
            : tFn('clinical.tx.lumA.hormoneD2Standard'),
        isPostMeno && isNodePos ? tFn('clinical.tx.lumA.hormoneD3Bisphos') : '',
      ].filter(Boolean) as string[],
    });

    const lumaT2N0GradeII = tNum === 2 && nNum === 0 && data.gradeSBR === 2 && !isYoung && !isHighStage;
    if (lumaT2N0GradeII) {
      items.push({
        title: tFn('clinical.tx.lumA.genomicTitle'),
        type: 'chemo',
        details: [
          tFn('clinical.tx.lumA.genomicD1'),
          tFn('clinical.tx.lumA.genomicD2'),
          tFn('clinical.tx.lumA.genomicD3'),
          tFn('clinical.tx.lumA.genomicD4'),
          tFn('clinical.tx.lumA.genomicD5'),
        ],
      });
    }
    const lumaChemoIndicated = !isTNM_LowRisk && !lumaT2N0GradeII && (
      isHighStage || isNodePos || isYoung || data.gradeSBR === 3
    );
    if (lumaChemoIndicated) {
      items.push({
        title: tFn('clinical.tx.lumA.chemoTitle'),
        type: 'chemo',
        details: [
          isYoung
            ? tFn('clinical.tx.lumA.chemoDYoung')
            : isNodePos
              ? tFn('clinical.tx.lumA.chemoDNodePos')
              : tFn('clinical.tx.lumA.chemoDOther'),
          isNodePos
            ? (nNum >= 2
              ? tFn('clinical.tx.lumA.chemoDDenseDose')
              : tFn('clinical.tx.lumA.chemoDStandard'))
            : tFn('clinical.tx.lumA.chemoDNoAnthracy'),
          tFn('clinical.tx.lumA.chemoDGenomic'),
          isPreMeno && isNodePos ? tFn('clinical.tx.lumA.chemoDRxponder') : '',
        ].filter(Boolean) as string[],
      });
    }

    if (!isHER2pos && (nNum >= 2 || (isNodePos && data.gradeSBR === 3))) {
      items.push({
        title: tFn('clinical.tx.lumA.cdk46Title'),
        type: 'targeted',
        details: [
          tFn('clinical.tx.lumA.cdk46D1'),
          tFn('clinical.tx.lumA.cdk46D2'),
          tFn('clinical.tx.lumA.cdk46D3'),
          tFn('clinical.tx.lumA.cdk46D4'),
          tFn('clinical.tx.lumA.cdk46D5'),
        ],
      });
    }
  }

  // ── LUMINAL B HER2- ───────────────────────────────────────
  if (subtype === 'luminal_b_her2_neg') {
    items.push({
      title: tFn('clinical.tx.lumBNeg.chemoTitle'),
      type: 'chemo',
      details: [
        !preferNeoadjuvant
          ? (isNodePos ? tFn('clinical.tx.lumBNeg.chemoDNodePos') : tFn('clinical.tx.lumBNeg.chemoDN0'))
          : tFn('clinical.tx.lumBNeg.chemoDNeoadjDone'),
        isElderly ? tFn('clinical.tx.lumBNeg.chemoDElderly') : tFn('clinical.tx.lumBNeg.chemoDNoAnthracy'),
        tFn('clinical.tx.lumBNeg.chemoDGenomic'),
        isPreMeno && isNodePos ? tFn('clinical.tx.lumBNeg.chemoDRxponder') : '',
      ].filter(Boolean) as string[],
    });

    items.push({
      title: tFn('clinical.tx.lumBNeg.hormoneTitle'),
      type: 'hormone',
      details: [
        isPreMeno
          ? (isHighStage || isNodePos || isYoung
            ? tFn('clinical.tx.lumBNeg.hormoneDPreMenoHigh')
            : tFn('clinical.tx.lumBNeg.hormoneDPreMenoLow'))
          : tFn('clinical.tx.lumBNeg.hormoneDPostMeno'),
        isPostMeno && isNodePos ? tFn('clinical.tx.lumBNeg.hormoneDBisphos') : '',
      ].filter(Boolean) as string[],
    });

    if (nNum >= 2 || (isNodePos && (data.gradeSBR === 3 || tNum >= 3))) {
      items.push({
        title: tFn('clinical.tx.lumBNeg.cdk46Title'),
        type: 'targeted',
        details: [
          tFn('clinical.tx.lumBNeg.cdk46D1'),
          tFn('clinical.tx.lumBNeg.cdk46D2'),
          tFn('clinical.tx.lumBNeg.cdk46D3'),
          tFn('clinical.tx.lumBNeg.cdk46D4'),
        ],
      });
    }

    if (isBRCA) {
      items.push({
        title: tFn('clinical.tx.lumBNeg.parpTitle'),
        type: 'targeted',
        details: [
          tFn('clinical.tx.lumBNeg.parpD1'),
          tFn('clinical.tx.lumBNeg.parpD2'),
          tFn('clinical.tx.lumBNeg.parpD3'),
          tFn('clinical.tx.lumBNeg.parpD4'),
          tFn('clinical.tx.lumBNeg.parpD5'),
          tFn('clinical.tx.lumBNeg.parpD6'),
        ],
      });
    }
  }

  // ── HER2+ ─────────────────────────────────────────────────
  if (isHER2pos) {
    if (!preferNeoadjuvant) {
      items.push({
        title: tFn('clinical.tx.her2plus.chemoTitle'),
        type: 'chemo',
        details: [
          isTNM_LowRisk ? tFn('clinical.tx.her2plus.chemoDLowRisk') : tFn('clinical.tx.her2plus.chemoDStandard'),
          isNodePos ? tFn('clinical.tx.her2plus.chemoDNodePos') : '',
          isElderly ? tFn('clinical.tx.her2plus.chemoDElderly') : tFn('clinical.tx.her2plus.chemoDNoAnthracy'),
        ].filter(Boolean) as string[],
      });
    }

    items.push({
      title: tFn('clinical.tx.her2plus.targetedTitle'),
      type: 'targeted',
      details: [
        preferNeoadjuvant ? tFn('clinical.tx.her2plus.targetedDNeoadjPertu') : tFn('clinical.tx.her2plus.targetedDAdjuvant'),
        preferNeoadjuvant
          ? tFn('clinical.tx.her2plus.targetedDNeoadjTDM1')
          : (isNodePos ? tFn('clinical.tx.her2plus.targetedDNodePos') : tFn('clinical.tx.her2plus.targetedDN0')),
        tFn('clinical.tx.her2plus.targetedDEcho'),
      ],
    });

    if (subtype === 'luminal_b_her2_pos') {
      items.push({
        title: tFn('clinical.tx.her2plus.hormoneTitle'),
        type: 'hormone',
        details: [
          isPreMeno
            ? (isHighStage || isNodePos || isYoung
              ? tFn('clinical.tx.her2plus.hormoneDPreMenoHigh')
              : tFn('clinical.tx.her2plus.hormoneDPreMenoLow'))
            : tFn('clinical.tx.her2plus.hormoneDPostMeno'),
          tFn('clinical.tx.her2plus.hormoneDConcomitant'),
          nNum >= 2 || (data.gradeSBR === 3 && isNodePos)
            ? tFn('clinical.tx.her2plus.hormoneD2ExtendHigh')
            : tFn('clinical.tx.her2plus.hormoneD2ExtendDiscuss'),
          isPostMeno && isNodePos ? tFn('clinical.tx.her2plus.hormoneDBisphos') : '',
        ].filter(Boolean) as string[],
      });
    }
  }

  // ── TRIPLE NEGATIVE ───────────────────────────────────────
  if (isTN) {
    if (!preferNeoadjuvant) {
      items.push({
        title: tFn('clinical.tx.tn.chemoTitle'),
        type: 'chemo',
        details: [
          isTNM_LowRisk ? tFn('clinical.tx.tn.chemoDLowRisk') : tFn('clinical.tx.tn.chemoDDense'),
          isElderly ? tFn('clinical.tx.tn.chemoDElderly') : tFn('clinical.tx.tn.chemoDNoAnthracy'),
          isBRCA && !isTNM_LowRisk ? tFn('clinical.tx.tn.chemoDbrca') : (!isBRCA ? tFn('clinical.tx.tn.chemoDGenetics') : ''),
        ].filter(Boolean) as string[],
      });
    }

    items.push({
      title: isBRCA ? tFn('clinical.tx.tn.targetedTitleBrca') : tFn('clinical.tx.tn.targetedTitle'),
      type: 'targeted',
      details: [
        isBRCA ? tFn('clinical.tx.tn.targetedDbrca') : tFn('clinical.tx.tn.targetedDnoBrca'),
        preferNeoadjuvant ? tFn('clinical.tx.tn.targetedDNeoadjPembro') : tFn('clinical.tx.tn.targetedDNoPembro'),
        isBRCA ? tFn('clinical.tx.tn.targetedDBrcaRRSO') : tFn('clinical.tx.tn.targetedDNoBrcaGenetics'),
      ],
    });
  }

  return items;
}

export function computeFollowUp(tFn: (key: string) => string, data: AssessmentData): FollowUpPeriod[] {
  const subtype = getMolecularSubtype(data);
  const isMetastatic = data.mStage === 'M1';
  const isHighStage = data.tStage === 'T3' || data.tStage === 'T4' || data.nStage === 'N2' || data.nStage === 'N3';
  const hasHER2 = subtype === 'her2_enriched' || subtype === 'luminal_b_her2_pos';
  const hasHormone = subtype === 'luminal_a' || subtype === 'luminal_b_her2_neg' || subtype === 'luminal_b_her2_pos';
  const isTN = subtype === 'triple_negative';
  const onAromataseInhibitor = hasHormone && data.menoStatus === 'postmenopausal';
  const onTamoxifen = hasHormone && data.menoStatus === 'premenopausal';

  if (isMetastatic) {
    return [{
      phase: 'treatment',
      period: tFn('clinical.fu.metaPeriod'),
      interval: tFn('clinical.fu.metaInterval'),
      doctorTasks: [
        tFn('clinical.fu.metaDT1'),
        tFn('clinical.fu.metaDT2'),
        tFn('clinical.fu.metaDT3'),
        tFn('clinical.fu.metaDT4'),
        tFn('clinical.fu.metaDT5'),
      ],
      patientAlerts: [
        tFn('clinical.fu.metaPA1'),
        tFn('clinical.fu.metaPA2'),
        tFn('clinical.fu.metaPA3'),
        tFn('clinical.fu.metaPA4'),
        tFn('clinical.fu.metaPA5'),
      ],
    }];
  }

  const periods: FollowUpPeriod[] = [];

  const treatmentDoctor: string[] = [
    tFn('clinical.fu.treatDT1'),
    tFn('clinical.fu.treatDT2'),
    tFn('clinical.fu.treatDT3'),
    tFn('clinical.fu.treatDT4'),
  ];
  if (hasHER2) {
    treatmentDoctor.push(tFn('clinical.fu.treatDT5HER2'));
  }
  treatmentDoctor.push(tFn('clinical.fu.treatDT6'));

  periods.push({
    phase: 'treatment',
    period: tFn('clinical.fu.treatPeriod'),
    interval: tFn('clinical.fu.treatInterval'),
    doctorTasks: treatmentDoctor,
    patientAlerts: [
      tFn('clinical.fu.treatPA1'),
      tFn('clinical.fu.treatPA2'),
      tFn('clinical.fu.treatPA3'),
      tFn('clinical.fu.treatPA4'),
      tFn('clinical.fu.treatPA5'),
    ],
  });

  const earlyDoctor: string[] = [
    tFn('clinical.fu.earlyDT1'),
    tFn('clinical.fu.earlyDT2'),
    tFn('clinical.fu.earlyDT3'),
    tFn('clinical.fu.earlyDT4'),
  ];
  if (hasHER2) earlyDoctor.push(tFn('clinical.fu.earlyDT5HER2'));
  if (isTN) earlyDoctor.push(tFn('clinical.fu.earlyDT6TN'));
  if (data.brcaStatus === 'positive') earlyDoctor.push(tFn('clinical.fu.earlyDT7BRCA'));

  periods.push({
    phase: 'early',
    period: tFn('clinical.fu.earlyPeriod'),
    interval: tFn('clinical.fu.earlyInterval'),
    doctorTasks: earlyDoctor,
    patientAlerts: [
      tFn('clinical.fu.earlyPA1'),
      tFn('clinical.fu.earlyPA2'),
      tFn('clinical.fu.earlyPA3'),
      tFn('clinical.fu.earlyPA4'),
      tFn('clinical.fu.earlyPA5'),
    ],
  });

  const midDoctor: string[] = [
    tFn('clinical.fu.midDT1'),
    tFn('clinical.fu.midDT2'),
    tFn('clinical.fu.midDT3'),
  ];
  if (onAromataseInhibitor) {
    midDoctor.push(tFn('clinical.fu.midDT4AI'));
    midDoctor.push(tFn('clinical.fu.midDT5AI'));
    midDoctor.push(tFn('clinical.fu.midDT6AI'));
  }
  if (hasHER2) midDoctor.push(tFn('clinical.fu.midDT7HER2'));
  if (data.brcaStatus === 'positive') midDoctor.push(tFn('clinical.fu.midDT8BRCA'));

  periods.push({
    phase: 'mid',
    period: tFn('clinical.fu.midPeriod'),
    interval: tFn('clinical.fu.midInterval'),
    doctorTasks: midDoctor,
    patientAlerts: [
      tFn('clinical.fu.midPA1'),
      onAromataseInhibitor ? tFn('clinical.fu.midPA2AI') : tFn('clinical.fu.midPA2Tamox'),
      tFn('clinical.fu.midPA3'),
      tFn('clinical.fu.midPA4'),
    ],
  });

  const lateDoctor: string[] = [
    tFn('clinical.fu.lateDT1'),
    tFn('clinical.fu.lateDT2'),
    onAromataseInhibitor ? tFn('clinical.fu.lateDT3AI') : tFn('clinical.fu.lateDT3Tamox'),
    tFn('clinical.fu.lateDT4'),
  ];
  if (isHighStage) lateDoctor.push(tFn('clinical.fu.lateDT5High'));
  else lateDoctor.push(tFn('clinical.fu.lateDT5Low'));

  periods.push({
    phase: 'late',
    period: tFn('clinical.fu.latePeriod'),
    interval: tFn('clinical.fu.lateInterval'),
    doctorTasks: lateDoctor,
    patientAlerts: [
      tFn('clinical.fu.latePA1'),
      tFn('clinical.fu.latePA2'),
      tFn('clinical.fu.latePA3'),
      tFn('clinical.fu.latePA4'),
    ],
  });

  const longtermDoctor: string[] = [
    tFn('clinical.fu.longtermDT1'),
    tFn('clinical.fu.longtermDT2'),
    onTamoxifen ? tFn('clinical.fu.longtermDT3Tamox') : tFn('clinical.fu.longtermDT3Std'),
    tFn('clinical.fu.longtermDT4'),
  ];
  if (isTN || data.familyHistory || data.patientAge < 40) {
    longtermDoctor.push(tFn('clinical.fu.longtermDT5TN'));
  }
  if (data.brcaStatus === 'positive') {
    longtermDoctor.push(tFn('clinical.fu.longtermDT6BRCA'));
    longtermDoctor.push(tFn('clinical.fu.longtermDT7BRCA'));
  }

  periods.push({
    phase: 'longterm',
    period: tFn('clinical.fu.longtermPeriod'),
    interval: tFn('clinical.fu.longtermInterval'),
    doctorTasks: longtermDoctor,
    patientAlerts: [
      onTamoxifen ? tFn('clinical.fu.longtermPA1Tamox') : tFn('clinical.fu.longtermPA1Other'),
      tFn('clinical.fu.longtermPA2'),
      tFn('clinical.fu.longtermPA3'),
      tFn('clinical.fu.longtermPA4'),
    ],
  });

  return periods;
}

export function computeClinicalResult(data: AssessmentData, tFn: (key: string) => string): ClinicalResult {
  const biRadsInfo = getBiRadsManagement(tFn, data.birads);
  const isConfirmedCancer = ['4A', '4B', '4C', '5', '6'].includes(data.birads) && data.histotype !== null;
  const subtype = isConfirmedCancer ? getMolecularSubtype(data) : null;
  const stage = isConfirmedCancer ? getStage(tFn, data.tStage, data.nStage, data.mStage) : undefined;
  const additionalExams = isConfirmedCancer ? computeAdditionalExams(tFn, data) : [];
  const treatmentPlan = isConfirmedCancer ? computeTreatmentPlan(tFn, data) : [];
  const followUpSchedule = isConfirmedCancer ? computeFollowUp(tFn, data) : undefined;
  const needsRCP = isConfirmedCancer && (
    data.mStage === 'M1' ||
    data.tStage === 'T3' ||
    data.tStage === 'T4' ||
    data.nStage === 'N2' ||
    data.nStage === 'N3' ||
    subtype === 'triple_negative' ||
    subtype === 'her2_enriched'
  );

  const youngPatientRisk = isConfirmedCancer && data.patientAge > 0 && data.patientAge < 40;
  const brcaPositive = isConfirmedCancer && data.brcaStatus === 'positive';

  const notes: string[] = [];
  if (!isConfirmedCancer && biRadsInfo.biopsyRequired) {
    notes.push(tFn('clinical.notes.completeBiopsy'));
  }
  if (youngPatientRisk) {
    notes.push(tFn('clinical.notes.youngPatient'));
    if (subtype && ['luminal_a', 'luminal_b_her2_neg', 'luminal_b_her2_pos'].includes(subtype)) {
      notes.push(tFn('clinical.notes.youngHormone'));
    }
    notes.push(tFn('clinical.notes.youngMRI'));
  }
  if (brcaPositive) {
    notes.push(tFn('clinical.notes.brcaRisk'));
    notes.push(tFn('clinical.notes.brcaRRSO'));
    notes.push(tFn('clinical.notes.brcaSurveillance'));
  }
  if (subtype === 'luminal_b_her2_neg' && data.ki67 === 'intermediate') {
    notes.push(tFn('clinical.notes.ki67Intermediate'));
  }
  if (data.histotype === 'cli') {
    notes.push(tFn('clinical.notes.lobular'));
  }

  return {
    biopsyRequired: biRadsInfo.biopsyRequired,
    imagingManagement: !isConfirmedCancer ? biRadsInfo.management : undefined,
    followUpRecommendation: !isConfirmedCancer ? biRadsInfo.followUp : undefined,
    molecularSubtype: subtype ?? undefined,
    stage,
    additionalExams,
    treatmentPlan,
    followUpSchedule,
    youngPatientRisk,
    brcaPositive,
    multidisciplinaryRequired: !!needsRCP,
    urgencyLevel: biRadsInfo.urgency,
    notes,
    reference: tFn('clinical.reference'),
  };
}

export const MOLECULAR_SUBTYPE_LABELS: Record<MolecularSubtype, string> = {
  luminal_a: 'Luminal A',
  luminal_b_her2_neg: 'Luminal B (HER2−)',
  luminal_b_her2_pos: 'Luminal B (HER2+)',
  her2_enriched: 'HER2 enrichi (non luminal)',
  triple_negative: 'Triple Négatif',
};

export const MOLECULAR_SUBTYPE_COLORS: Record<MolecularSubtype, string> = {
  luminal_a: '#22C55E',
  luminal_b_her2_neg: '#F59E0B',
  luminal_b_her2_pos: '#F97316',
  her2_enriched: '#8B5CF6',
  triple_negative: '#EF4444',
};

export const TREATMENT_TYPE_COLORS: Record<TreatmentItem['type'], string> = {
  surgery: '#1A7B6E',
  chemo: '#8B5CF6',
  radio: '#F59E0B',
  hormone: '#EC4899',
  targeted: '#3B82F6',
  immuno: '#06B6D4',
  supportive: '#6B7280',
};

export const TREATMENT_TYPE_LABELS: Record<TreatmentItem['type'], string> = {
  surgery: 'Chirurgie',
  chemo: 'Chimiothérapie',
  radio: 'Radiothérapie',
  hormone: 'Hormonothérapie',
  targeted: 'Thérapie Ciblée',
  immuno: 'Immunothérapie',
  supportive: 'Soins de support',
};

export type PathologicalResponse = 'pcr' | 'residual';
export type RCBClass = 'rcb1' | 'rcb2' | 'rcb3';
export type SurgeryType = 'conservative' | 'mastectomy';
export type YpTStage = 'ypT0' | 'ypT1' | 'ypT2' | 'ypT3' | 'ypT4';
export type YpNStage = 'ypN0' | 'ypN1' | 'ypN2' | 'ypN3';

export interface NeoadjuvantResponseData {
  surgeryType: SurgeryType;
  pathResponse: PathologicalResponse;
  ypT: YpTStage | null;
  ypN: YpNStage | null;
  rcbClass: RCBClass | null;
  pembrolizumabGiven: boolean;
  pertuzumabGiven: boolean;
  brcaStatus: BRCAStatus;
}

export interface NeoadjuvantAdjuvantResult {
  responseLabel: string;
  responseColor: string;
  prognosisNote: string;
  adjuvantPlan: TreatmentItem[];
  radiotherapyGuidance: string;
  monitoring: string[];
  notes: string[];
  reference: string;
}

export function computeNeoadjuvantAdjuvantPlan(
  original: AssessmentData,
  response: NeoadjuvantResponseData
): NeoadjuvantAdjuvantResult {
  const subtype = getMolecularSubtype(original);
  const isPCR = response.pathResponse === 'pcr';
  const isHER2pos = subtype === 'her2_enriched' || subtype === 'luminal_b_her2_pos';
  const isLuminal = subtype === 'luminal_a' || subtype === 'luminal_b_her2_neg' || subtype === 'luminal_b_her2_pos';
  const isTN = subtype === 'triple_negative';
  const isPreMeno = original.menoStatus === 'premenopausal';
  const initiallyNodePos = original.nStage !== 'N0';
  const highInitialStage = original.tStage === 'T3' || original.tStage === 'T4' || original.nStage === 'N2' || original.nStage === 'N3';
  const residualNodePos = response.ypN === 'ypN1' || response.ypN === 'ypN2' || response.ypN === 'ypN3';
  const highRCB = response.rcbClass === 'rcb2' || response.rcbClass === 'rcb3';

  const adjuvantPlan: TreatmentItem[] = [];
  const notes: string[] = [];

  const responseLabel = isPCR ? 'Réponse Complète Pathologique (pCR)' : 'Maladie Résiduelle';
  const responseColor = isPCR ? '#22C55E' : highRCB ? '#EF4444' : '#F59E0B';
  const prognosisNote = isPCR
    ? isTN
      ? 'pCR après néoadjuvant pour cancer triple négatif : pronostic significativement amélioré. EFS à 3 ans > 85% (KEYNOTE-522).'
      : isHER2pos
      ? 'pCR après néoadjuvant HER2+ : excellent pronostic. iDFS à 5 ans > 85%.'
      : 'Réponse complète pathologique obtenue. Surveiller la tolérance hormonothérapie.'
    : isTN
    ? response.rcbClass === 'rcb3'
      ? 'Maladie résiduelle étendue (RCB III) : risque élevé de récidive. Traitement adjuvant intensif recommandé.'
      : 'Maladie résiduelle (RCB II) : capécitabine adjuvante réduit significativement le risque de récidive (CREATE-X).'
    : isHER2pos
    ? 'Maladie résiduelle HER2+ après néoadjuvant : T-DM1 adjuvant réduit le risque de récidive invasive de 50% (KATHERINE).'
    : 'Maladie résiduelle après néoadjuvant : optimiser l\'hormonothérapie adjuvante.';

  if (isHER2pos) {
    if (isPCR) {
      adjuvantPlan.push({
        title: 'Anti-HER2 adjuvant (après pCR)',
        type: 'targeted',
        details: [
          response.pertuzumabGiven
            ? 'Compléter trastuzumab + pertuzumab jusqu\'à 12 mois au total (APHINITY si N+ initial)'
            : 'Compléter trastuzumab jusqu\'à 12 mois au total',
          'Surveillance FEVG par échocardiographie tous les 3 mois',
          initiallyNodePos
            ? 'Si N+ initial et pertuzumab non donné : discuter ajout pertuzumab pour compléter 12 mois (APHINITY)'
            : 'Pas d\'escalade thérapeutique nécessaire après pCR',
        ],
      });
    } else {
      adjuvantPlan.push({
        title: 'T-DM1 (Trastuzumab Emtansine) — KATHERINE',
        type: 'targeted',
        details: [
          'T-DM1 3,6 mg/kg IV J1 = J21 × 14 cycles (environ 14 mois)',
          'Remplace le trastuzumab standard : NE PAS combiner avec trastuzumab seul',
          'Réduction du risque de récidive invasive de 50% vs trastuzumab (KATHERINE trial)',
          'Toxicités à surveiller : thrombopénie, neuropathie périphérique, élévation des transaminases',
          'Surveillance FEVG tous les 3 mois',
        ],
      });
      if (isLuminal) {
        notes.push('Après T-DM1 : discuter neratinib × 12 mois (ExteNET) chez les patientes HR+ HER2+ à haut risque.');
      }
    }
    if (isLuminal) {
      adjuvantPlan.push({
        title: 'Hormonothérapie adjuvante',
        type: 'hormone',
        details: [
          isPCR
            ? (isPreMeno
              ? 'Tamoxifène ± agoniste LH-RH × 5-10 ans (démarrer en parallèle de l\'anti-HER2)'
              : 'Inhibiteur d\'aromatase × 5-10 ans (démarrer en parallèle de l\'anti-HER2)')
            : (isPreMeno
              ? 'Tamoxifène ± OFS (goséréline) × 5-10 ans — démarrer PENDANT ou APRÈS T-DM1'
              : 'Inhibiteur d\'aromatase × 5-10 ans — démarrer PENDANT ou APRÈS T-DM1'),
          'Durée prolongée à 10 ans si N+ initial ou haut risque',
        ],
      });
    }
  }

  if (isTN) {
    if (isPCR) {
      if (response.pembrolizumabGiven) {
        adjuvantPlan.push({
          title: 'Pembrolizumab adjuvant — KEYNOTE-522',
          type: 'immuno',
          details: [
            'Pembrolizumab 200 mg IV q3w × 9 cycles adjuvants (≈ 27 semaines)',
            'Continuer indépendamment de la réponse pathologique (pCR ou résidu)',
            'Arrêt si toxicité immunologique de grade ≥ 3',
            'Surveillance : bilan thyroïdien, glycémie, transaminases tous les 3 cycles',
          ],
        });
      } else {
        adjuvantPlan.push({
          title: 'Surveillance post-pCR (Triple Négatif)',
          type: 'supportive',
          details: [
            'pCR = excellent pronostic pour le cancer triple négatif — pas de chimiothérapie adjuvante supplémentaire',
            'Consultation d\'oncogénétique si non réalisée (BRCA1/2)',
            'Olaparib adjuvant si BRCA1/2 muté (OlympiA) : discuter à ce stade',
            'Suivi rapproché : examen clinique + mammographie annuelle',
          ],
        });
      }
    } else {
      adjuvantPlan.push({
        title: 'Capécitabine adjuvante — CREATE-X',
        type: 'chemo',
        details: [
          'Capécitabine 1250 mg/m² × 2/j, J1-14 / J21 × 8 cycles (6 mois)',
          'Réduction significative du risque de récidive et de décès (CREATE-X, HR 0.61)',
          'Réduction de dose à 1000 mg/m² × 2/j si syndrome main-pied ou toxicité digestive',
          'Bilan pré-traitement : NFS, créatinine, DPD si disponible',
        ],
      });
      if (response.pembrolizumabGiven) {
        adjuvantPlan.push({
          title: 'Pembrolizumab adjuvant (continuation) — KEYNOTE-522',
          type: 'immuno',
          details: [
            'Pembrolizumab 200 mg IV q3w × 9 cycles — continuer indépendamment du résidu',
            'Peut être donné en séquentiel ou en parallèle de la capécitabine',
            'Surveillance immunologique obligatoire (thyroïde, foie, glycémie)',
          ],
        });
      }
      if (response.brcaStatus === 'positive') {
        adjuvantPlan.push({
          title: 'Olaparib adjuvant — OlympiA',
          type: 'targeted',
          details: [
            'Olaparib 300 mg × 2/j × 12 mois — après chimiothérapie adjuvante (dont capécitabine)',
            'Réduction du risque de récidive invasive de 42% chez les patientes BRCA1/2 mutées (OlympiA)',
            'Toxicités : anémie, nausées, fatigue — surveillance NFS tous les mois',
            'Indication : germline BRCA1/2 muté + haut risque de récidive',
          ],
        });
      } else if (response.brcaStatus === 'unknown') {
        notes.push('Résultat BRCA non disponible : obtenir le résultat de la consultation d\'oncogénétique — olaparib indiqué si BRCA1/2 muté.');
      }
    }
  }

  if (isLuminal && !isHER2pos) {
    if (isPCR) {
      adjuvantPlan.push({
        title: 'Hormonothérapie adjuvante standard',
        type: 'hormone',
        details: [
          isPreMeno
            ? 'Tamoxifène 20 mg/j × 5-10 ans ± agoniste LH-RH si haut risque'
            : 'Inhibiteur d\'aromatase (létrozole/anastrozole) × 5 ans',
          initiallyNodePos
            ? 'Discuter abemaciclib (Verzenio) × 2 ans si N+ initial (monarchE) — réduit risque récidive de 30%'
            : 'Surveillance clinique et mammographique annuelle',
        ],
      });
    } else {
      adjuvantPlan.push({
        title: 'Hormonothérapie adjuvante optimisée',
        type: 'hormone',
        details: [
          isPreMeno
            ? 'OFS (goséréline) + Inhibiteur d\'aromatase × 5-10 ans (SOFT/TEXT trials)'
            : 'Inhibiteur d\'aromatase × 5-10 ans — extension à 10 ans recommandée si N+ ou grade III',
          residualNodePos || highInitialStage
            ? 'Abemaciclib (Verzenio) 150 mg × 2/j × 2 ans (monarchE) — fortement recommandé si N+ ou haut risque Ki67'
            : 'Discuter abemaciclib si facteurs de risque supplémentaires (grade III, Ki67 élevé)',
          'Biphosphonates (acide zolédronique 4 mg IV q6m × 5 ans) si postménopausée ou sous OFS — réduction du risque de récidive osseuse',
        ],
      });
      if (residualNodePos || highInitialStage) {
        notes.push('Abemaciclib (monarchE) : indication validée si ≥ 4 ganglions OU 1-3 ganglions + grade III OU Ki67 ≥ 20%. Vérifier éligibilité.');
      }
    }
  }

  const radiotherapyGuidance = response.surgeryType === 'conservative'
    ? 'Radiothérapie du sein entier obligatoire après chirurgie conservatrice : 40 Gy en 15 fractions (ou 50 Gy/25 fr). Boost sur lit tumoral si âge < 50 ans ou grade III. Irradiation ganglionnaire si N+ initial ou résidu ganglionnaire.'
    : residualNodePos || highInitialStage
    ? 'Radiothérapie pariétale obligatoire après mastectomie si N+ au bilan final ou initial T3/T4. Irradiation des aires ganglionnaires (axillaire, sus-claviculaire, mammaire interne).'
    : 'Radiothérapie après mastectomie à discuter en RCP selon les facteurs de risque initiaux et la réponse obtenue. Non systématique si pCR + N0 initial.';

  const monitoring = [
    'Examen clinique tous les 3-6 mois pendant 2 ans, puis annuellement',
    'Mammographie ± échographie annuelle (ipsi et controlatérale si conservatrice)',
    isHER2pos ? 'FEVG : échocardiographie tous les 3 mois pendant anti-HER2, puis à 6 mois et 12 mois après arrêt' : '',
    isTN && response.pembrolizumabGiven ? 'Bilan immunologique (TSH, glycémie, bilan hépatique) avant chaque cycle pembrolizumab' : '',
    isLuminal && !isHER2pos ? 'Densité osseuse (ostéodensitométrie) si inhibiteur d\'aromatase ou OFS — tous les 2 ans' : '',
    'Bilan sanguin : NFS + bilan hépatique avant chaque cycle de chimiothérapie',
  ].filter(Boolean) as string[];

  return {
    responseLabel,
    responseColor,
    prognosisNote,
    adjuvantPlan,
    radiotherapyGuidance,
    monitoring,
    notes,
    reference: 'KATHERINE trial (NEJM 2019) · CREATE-X trial (NEJM 2017) · KEYNOTE-522 (NEJM 2022) · OlympiA trial (NEJM 2021) · monarchE trial (JCO 2022) · APHINITY trial · Référentiel Marocain 2022 · SENORIF 2025-2026',
  };
}
