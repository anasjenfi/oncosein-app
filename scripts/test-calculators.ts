/**
 * Regression tests for every OncoSein calculation.
 * Run:  npx tsx scripts/test-calculators.ts   (exit code 1 if any test fails)
 * Expected values are computed by hand from the published formulas, not from the app.
 */
import { computeBSA, computeCrCl, buildPROTOCOLS, computeProtocolDoses } from '../constants/clinical-tools';
import { computeNPI, npiGroup, calvertDose, parseDecimal, creatinineMgDl, capecitabineRenalCategory, CAPECITABINE_RENAL_DOSE_MG_M2 } from '../utils/clinicalCalc';
import { seerStageFromTNM, seerPct, SEER_5Y } from '../utils/seerSurvival';
import { anatomicStageGroup, computeStage } from '../constants/staging';
import { computeClinicalResult, computeNeoadjuvantAdjuvantPlan, type AssessmentData, type NeoadjuvantResponseData } from '../constants/clinical';
import { t as translate } from '../constants/translations';
import { fr } from '../constants/translations/fr';
import { en } from '../constants/translations/en';

let pass = 0;
const failures: string[] = [];
function check(name: string, actual: unknown, expected: unknown, tol = 0) {
  const ok = typeof expected === 'number' && typeof actual === 'number'
    ? Math.abs(actual - expected) <= tol
    : JSON.stringify(actual) === JSON.stringify(expected);
  if (ok) pass++; else failures.push(`✗ ${name}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
}
const tEn = (k: string) => translate('en', k);
const tFr = (k: string) => translate('fr', k);

// ── BSA (Mosteller: √(H × W / 3600)) ──
check('BSA 180 cm / 120 kg', computeBSA(180, 120), 2.4495, 0.0005);
check('BSA 170 cm / 70 kg', computeBSA(170, 70), 1.8181, 0.0005);
check('BSA 160 cm / 55 kg', computeBSA(160, 55), 1.5635, 0.0005);

// ── Cockcroft-Gault ((140 − age) × W × 0.85 if F) / (72 × Cr mg/dL) ──
check('CrCl F 60 y 70 kg Cr 1.0', computeCrCl(60, 70, 1.0, true), 66.11, 0.01);
check('CrCl M 50 y 80 kg Cr 1.2', computeCrCl(50, 80, 1.2, false), 83.33, 0.01);

// ── Typed numbers: decimal comma accepted, malformed input rejected (SA-01) ──
check('parse "1,5"', parseDecimal('1,5'), 1.5);
check('parse "1.5"', parseDecimal('1.5'), 1.5);
check('parse " 0,82 "', parseDecimal(' 0,82 '), 0.82);
check('parse ",5"', parseDecimal(',5'), 0.5);
check('parse "70"', parseDecimal('70'), 70);
for (const bad of ['1.5.2', '1,5,2', '', ',', 'abc', '-1', '1e3', '70kg'])
  check(`parse "${bad}" → NaN`, Number.isNaN(parseDecimal(bad)), true);
check('CrCl F 60 y 70 kg Cr "1,5" = 44.07', computeCrCl(60, 70, parseDecimal('1,5'), true), 44.07, 0.01);

// ── Creatinine units (1 mg/dL = 10 mg/L = 88.4 µmol/L) and plausible range 0.2–15 mg/dL (SA-02) ──
check('Creat 88.4 µmol/L = 1 mg/dL', creatinineMgDl(88.4, 'µmol/L'), 1, 1e-9);
check('Creat 8 mg/L = 0.8 mg/dL', creatinineMgDl(8, 'mg/L'), 0.8, 1e-9);
check('Creat 1.2 mg/dL', creatinineMgDl(1.2, 'mg/dL'), 1.2, 1e-9);
check('Creat 70 typed as mg/dL (µmol/L value) → rejected', creatinineMgDl(70, 'mg/dL'), null);
check('Creat 0.05 mg/dL → rejected', creatinineMgDl(0.05, 'mg/dL'), null);
check('Creat NaN → rejected', creatinineMgDl(NaN, 'µmol/L'), null);

// ── Capecitabine renal cut-offs (Xeloda SmPC §4.2/4.3: > 50 full, 30–50 → 950 mg/m², < 30 contraindicated) (CL-13) ──
for (const [crcl, cat] of [[80, 'normal'], [50.5, 'normal'], [50, 'moderate'], [30.5, 'moderate'], [30, 'moderate'], [29.9, 'severe']] as const)
  check(`Capecitabine CrCl ${crcl} → ${cat}`, capecitabineRenalCategory(crcl), cat);
check('Capecitabine renal dose = 75 % of 1250 mg/m² (label 950)', CAPECITABINE_RENAL_DOSE_MG_M2, 950);

// ── Calvert (CrCl capped at 125) ──
check('Calvert AUC 5, CrCl 80', calvertDose(5, 80), 525);
check('Calvert AUC 6, CrCl 150 → capped 125', calvertDose(6, 150), 900);
check('Calvert AUC 2, CrCl 125', calvertDose(2, 125), 300);

// ── Protocol doses (no BSA/weight caps; T7.1–T7.2) ──
const protocols = buildPROTOCOLS(tEn);
const find = (pred: (name: string) => boolean) => {
  for (const p of protocols) for (const d of p.drugs) if (pred(d.name)) return { p, d };
  throw new Error('drug not found');
};
const tdm1 = find(n => n.includes('T-DM1'));
const tdm1Dose = computeProtocolDoses(tEn, tdm1.p, 2.45, 120).find(d => d.name.includes('T-DM1'))!;
check('T-DM1 3.6 mg/kg × 120 kg = 432 mg (no cap)', tdm1Dose.computedMg, 432);
const ac = protocols.find(p => p.drugs.some(d => d.name === tEn('clinicalTools.protocols.doxorubicine')))!;
const acDoses = computeProtocolDoses(tEn, ac, computeBSA(180, 120), 120);
check('AC doxorubicin 60 mg/m² × 2.45 = 147 mg (no cap)', acDoses[0].computedMg, 147);
check('AC cyclophosphamide 600 mg/m² × 2.45 = 1470 mg', acDoses[1].computedMg, 1470);
const carbo = protocols.find(p => p.drugs.some(d => d.doseUnit === 'AUC'));
if (carbo) {
  const auc = carbo.drugs.find(d => d.doseUnit === 'AUC')!;
  const cd = computeProtocolDoses(tEn, carbo, 1.8, 70, 160).find(d => d.needsCrCl)!;
  check(`Protocol carboplatin AUC ${auc.dose} with CrCl 160 → capped`, cd.computedMg, Math.round((auc.dose as number) * 150));
}

// ── NPI (0.2 × size cm + grade + nodal score) ──
check('NPI 25 mm, G2, 1–3 nodes = 4.5', computeNPI(25, 2, 2), 4.5, 1e-9);
check('NPI 25 mm, G2, 1–3 nodes → moderate', npiGroup(computeNPI(25, 2, 2)), 'moderate');
check('NPI 10 mm, G1, N0 = 2.2 → excellent', npiGroup(computeNPI(10, 1, 1)), 'excellent');
check('NPI 15 mm, G1, 1–3 nodes = 3.3 → good', npiGroup(computeNPI(15, 1, 2)), 'good');
check('NPI 50 mm, G3, ≥ 4 nodes = 7 → poor', npiGroup(computeNPI(50, 3, 3)), 'poor');
check('NPI boundary 2.4 → excellent', npiGroup(2.4), 'excellent');
check('NPI boundary 5.4 → moderate', npiGroup(5.4), 'moderate');

// ── AJCC 8th anatomic stage: full T × N × M grid ──
const oracle: Record<string, string> = {
  T1N0: 'IA', T1N1: 'IIA', T1N2: 'IIIA', T1N3: 'IIIC',
  T2N0: 'IIA', T2N1: 'IIB', T2N2: 'IIIA', T2N3: 'IIIC',
  T3N0: 'IIB', T3N1: 'IIIA', T3N2: 'IIIA', T3N3: 'IIIC',
  T4N0: 'IIIB', T4N1: 'IIIB', T4N2: 'IIIB', T4N3: 'IIIC',
};
for (const T of ['T1', 'T2', 'T3', 'T4'] as const) for (const N of ['N0', 'N1', 'N2', 'N3'] as const) {
  check(`Stage ${T}${N}M0 (shared function)`, anatomicStageGroup(T, N, 'M0'), oracle[T + N]);
  check(`Stage ${T}${N}M0 (stage calculator)`, computeStage(T, N, 'M0', tEn)?.stage, oracle[T + N]);
  check(`Stage ${T}${N}M1`, computeStage(T, N, 'M1', tEn)?.stage, 'IV');
  // SEER summary stage
  const seer = N !== 'N0' || T === 'T4' ? 'regional' : 'localized';
  check(`SEER ${T}${N}M0`, seerStageFromTNM(T, N, 'M0'), seer);
}
check('SEER M1 → distant', seerStageFromTNM('T1', 'N0', 'M1'), 'distant');
check('SEER figures', SEER_5Y, { localized: '100', regional: '87.5', distant: '33.8' });
check('SEER FR decimal comma', seerPct('regional', tFr), '87,5 %');
check('SEER EN', seerPct('regional', tEn), '87.5%');

// ── Translation keys used by the calculators exist in both languages ──
const has = (obj: any, key: string) => key.split('.').reduce((o, k) => (o == null ? o : o[k]), obj) !== undefined;
for (const k of ['npi.groupExcellent', 'npi.groupGood', 'npi.groupModerate', 'npi.groupPoor', 'seer.localized', 'seer.regional', 'seer.distant',
  'stageCalculator.os5', 'clinicalTools.dose.obesityNote', 'toolScreens.cyclesInterval', 'common.reportError', 'common.contentReviewed']) {
  check(`key ${k} (fr)`, has(fr, k), true);
  check(`key ${k} (en)`, has(en, k), true);
}

// ── Decision engine (main assessment): one reference case per fixed rule ──
const caseBase: AssessmentData = {
  patientAge: 55, menoStatus: 'postmenopausal', familyHistory: false, personalHistory: false, brcaStatus: 'negative',
  birads: '5', histotype: 'cci', gradeSBR: 2, reStatus: 'positive', rpStatus: 'positive', her2Status: 'negative',
  ki67: 'low', tStage: 'T1', nStage: 'N0', mStage: 'M0',
};
const caseOf = (o: Partial<AssessmentData>) => computeClinicalResult({ ...caseBase, ...o }, tEn);
const planTypes = (o: Partial<AssessmentData>) => caseOf(o).treatmentPlan.map((i) => i.type).join(' > ');
// CL-01: order of care (chemotherapy before RT, endocrine therapy last)
check('Order Luminal B HER2− T1N1 upfront', planTypes({ ki67: 'high', nStage: 'N1' }), 'surgery > chemo > radio > hormone');
check('Order HER2+ T1N0 upfront', planTypes({ her2Status: 'positive' }), 'surgery > chemo > targeted > radio > hormone');
check('Order TNBC T2N0 neoadjuvant', planTypes({ reStatus: 'negative', rpStatus: 'negative', tStage: 'T2' }), 'chemo > surgery > radio > targeted');

// CL-02: in situ disease gets no invasive outputs
const dcis = caseOf({ histotype: 'dcis', her2Status: 'equivocal', patientAge: 35, menoStatus: 'premenopausal', tStage: 'T1', nStage: 'N0', mStage: 'M0' });
check('DCIS stage 0', dcis.stage, 'Stage 0 (Tis N0 M0)');
check('DCIS no subtype', dcis.molecularSubtype, undefined);
check('DCIS no invasive exams (no ISH, no fertility)', dcis.additionalExams.length, 0);
check('DCIS no young-invasive risk banner', dcis.youngPatientRisk, false);
check('DCIS in situ follow-up only', dcis.followUpSchedule?.map((p) => p.period), [tEn('clinical.fu.insituPeriod')]);
check('LCIS not staged', caseOf({ histotype: 'lcis' }).stage, undefined);

// CL-03: HER2 equivocal → explicit "plan incomplete"; Ki-67 not needed for HER2+ or TNBC
const equivocal = caseOf({ her2Status: 'equivocal', tStage: 'T3' }).treatmentPlan;
check('HER2 equivocal → single pending item', equivocal.map((i) => i.title), [tEn('clinical.tx.pending.title')]);
check('HER2+ without Ki-67 still classified', caseOf({ her2Status: 'positive', ki67: null }).molecularSubtype, 'luminal_b_her2_pos');
check('TNBC without Ki-67 still classified', caseOf({ reStatus: 'negative', rpStatus: 'negative', ki67: null }).molecularSubtype, 'triple_negative');

// CL-04: Luminal A high stage → one chemotherapy item (neoadjuvant), subtype-neutral title
const lumAT3 = caseOf({ tStage: 'T3' }).treatmentPlan.filter((i) => i.type === 'chemo');
check('Luminal A T3N0 → single (neoadjuvant) chemotherapy item', lumAT3.map((i) => i.title), [tEn('clinical.tx.neoadj.lumTitle')]);
check('Neoadjuvant luminal title not "Luminal B"', tEn('clinical.tx.neoadj.lumTitle').includes('Luminal B'), false);

// CL-05: Luminal B HER2− N0 → "to discuss (genomic test)", no regimen; N+ keeps the regimen
const lumBChemo = (o: Partial<AssessmentData>) => caseOf({ ki67: 'high', ...o }).treatmentPlan.find((i) => i.type === 'chemo')!;
check('Luminal B HER2− T1N0 → chemotherapy to discuss', lumBChemo({}).title, tEn('clinical.tx.lumBNeg.chemoTitleN0'));
check('Luminal B HER2− T1N0 → no regimen line', lumBChemo({}).details.some((d) => /EC|AC60|TC/.test(d)), false);
check('Luminal B HER2− T1N1 → regimen kept', lumBChemo({ nStage: 'N1' }).details[0], tEn('clinical.tx.lumBNeg.chemoDNodePos'));

// CL-26: men → tamoxifen (AI only with a GnRH agonist), genetics always offered
const man = caseOf({ sex: 'male', menoStatus: 'unknown' });
check('Man: endocrine therapy = male tamoxifen line', man.treatmentPlan.find((i) => i.type === 'hormone')?.details[0], tEn('clinical.tx.male.adjuvantEt'));
check('Man: no "AI alone" line', man.treatmentPlan.some((i) => i.details.includes(tEn('clinical.tx.lumA.hormoneDPostMeno'))), false);
check('Man: genetics offered', man.additionalExams.some((e) => e.indication === tEn('clinical.exam.geneticsIndicationMale')), true);
check('Man metastatic: male endocrine line', caseOf({ sex: 'male', menoStatus: 'unknown', mStage: 'M1' }).treatmentPlan.find((i) => i.type === 'hormone')?.details[0], tEn('clinical.tx.male.metaEt'));

// CL-22: ASCO-SSO 2024 germline testing (≤ 65 all; > 65 if TNBC, PARP candidate, male, family/personal history)
const genetics = (o: Partial<AssessmentData>) => caseOf(o).additionalExams.find((e) => e.category === 'genetics')?.indication ?? null;
check('Genetics: 60 y, HR+ T1N0 → offered (≤ 65)', genetics({ patientAge: 60 }), tEn('clinical.exam.geneticsIndicationAge'));
check('Genetics: 70 y, HR+ T1N0, no history → not triggered', genetics({ patientAge: 70 }), null);
check('Genetics: 70 y, TNBC → offered', genetics({ patientAge: 70, reStatus: 'negative', rpStatus: 'negative' }), tEn('clinical.exam.geneticsIndicationOther'));
check('Genetics: 70 y, HR+ N2 (PARP candidate) → offered', genetics({ patientAge: 70, nStage: 'N2' }), tEn('clinical.exam.geneticsIndicationOther'));

// CL-17: HR+/HER2− residual disease + gBRCA → olaparib card (CPS-EG ≥ 3 stated)
const residual: NeoadjuvantResponseData = { surgeryType: 'mastectomy', pathResponse: 'residual', ypT: 'ypT2', ypN: 'ypN1', rcbClass: 'rcb2', pembrolizumabGiven: false, pertuzumabGiven: false, brcaStatus: 'positive' };
const lumBT2N1 = { ...caseBase, ki67: 'high' as const, tStage: 'T2' as const, nStage: 'N1' as const };
const olaTitles = (b: NeoadjuvantResponseData['brcaStatus']) => computeNeoadjuvantAdjuvantPlan(tEn, lumBT2N1, { ...residual, brcaStatus: b }).adjuvantPlan.filter((i) => i.title === tEn('clinical.neo.olaTitle'));
check('HR+ residual gBRCA+ → olaparib card', olaTitles('positive').length, 1);
check('HR+ olaparib card states CPS-EG ≥ 3', olaTitles('positive')[0]?.details[0], tEn('clinical.neo.olaHrIndication'));
check('HR+ residual gBRCA− → no olaparib', olaTitles('negative').length, 0);

// CL-09: 2025–2026 approvals shown, flagged, older options kept
const her2Residual = computeNeoadjuvantAdjuvantPlan(tEn, { ...caseBase, her2Status: 'positive', tStage: 'T2', nStage: 'N1' }, { ...residual, brcaStatus: 'negative' }).adjuvantPlan.map((i) => i.title);
check('HER2+ residual → T-DXd (DESTINY-Breast05) then T-DM1 alternative', her2Residual.slice(0, 2), [tEn('clinical.neo.tdxdTitle'), tEn('clinical.neo.tdm1Title')]);
const metaDetails = (o: Partial<AssessmentData>) => caseOf({ mStage: 'M1', ...o }).treatmentPlan.flatMap((i) => i.details);
check('Metastatic HER2+ lists T-DXd + pertuzumab (DB-09)', metaDetails({ her2Status: 'positive' }).includes(tEn('clinical.tx.meta.her2DDb09')), true);
check('Metastatic TNBC lists first-line sacituzumab', metaDetails({ reStatus: 'negative', rpStatus: 'negative' }).includes(tEn('clinical.tx.meta.tnDSacituzumab')), true);
for (const k of ['clinical.tx.neoadj.her2D7', 'clinical.neo.tdxdDose', 'recurrence.recurrence.db09Name', 'recurrence.recurrence.imluName', 'recurrence.recurrence.datoName', 'recurrence.recurrence.sgMonoName'])
  check(`approval flag in ${k} (EN/FR)`, /FDA/.test(tEn(k)) && /FDA/.test(tFr(k)), true);

console.log(`\n${pass} passed, ${failures.length} failed`);
if (failures.length) { console.log(failures.join('\n')); process.exit(1); }
console.log('✓ All calculator tests passed');
