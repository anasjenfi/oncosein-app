// Anatomic stage (AJCC 8th) + SEER survival — pure logic, no React (tested by scripts/test-calculators.ts).
import { seerLabel, seerStageFromTNM } from '../utils/seerSurvival';

/** AJCC 8th anatomic stage group for T1–T4 / N0–N3 / M0–M1 (used by the stage calculator and the assessment). */
export function anatomicStageGroup(t: string, n: string, m: string): 'IA' | 'IIA' | 'IIB' | 'IIIA' | 'IIIB' | 'IIIC' | 'IV' {
  if (m === 'M1') return 'IV';
  if (n === 'N3') return 'IIIC';
  if (t === 'T4') return 'IIIB';
  if (n === 'N2') return 'IIIA';
  if (t === 'T3' && n === 'N1') return 'IIIA';
  if ((t === 'T2' && n === 'N1') || (t === 'T3' && n === 'N0')) return 'IIB';
  if ((t === 'T1' && n === 'N1') || (t === 'T2' && n === 'N0')) return 'IIA';
  return 'IA';
}

export type T = 'T1' | 'T2' | 'T3' | 'T4' | null;
export type N = 'N0' | 'N1' | 'N2' | 'N3' | null;
export type M = 'M0' | 'M1' | null;

export type StageResult = {
  stage: string;
  color: string;
  label: string;
  description: string;
  prognosis5yr: string;
  keyPoints: string[];
  nccnCategory: string;
};

// prognosis5yr = SEER 5-year relative survival by summary stage (utils/seerSurvival.ts).
export function computeStage(tumor: T, n: N, m: M, t: (key: string) => string): StageResult | null {
  const r = computeStageBase(tumor, n, m, t);
  if (!r) return r;
  return { ...r, prognosis5yr: seerLabel(seerStageFromTNM(String(tumor), String(n), String(m)), t) };
}

function computeStageBase(tumor: T, n: N, m: M, t: (key: string) => string): StageResult | null {
  if (!tumor || !n || !m) return null;
  if (m === 'M1') return {
    stage: 'IV',
    color: '#EF4444',
    label: t('stageCalculator.labelIV'),
    description: t('stageCalculator.iv.description'),
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.iv.kp1'),
      t('stageCalculator.iv.kp2'),
      t('stageCalculator.iv.kp3'),
      t('stageCalculator.iv.kp4'),
      t('stageCalculator.iv.kp5'),
    ],
    nccnCategory: t('stageCalculator.iv.nccn'),
  };
  if (tumor === 'T4' && n === 'N3') return {
    stage: 'IIIC',
    color: '#F97316',
    label: t('stageCalculator.labelIIIC'),
    description: t('stageCalculator.iiicT4N3.description'),
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.iiicT4N3.kp1'),
      t('stageCalculator.iiicT4N3.kp2'),
      t('stageCalculator.iiicT4N3.kp3'),
      t('stageCalculator.iiicT4N3.kp4'),
    ],
    nccnCategory: t('stageCalculator.iiicT4N3.nccn'),
  };
  if (tumor === 'T4') return {
    stage: 'IIIB',
    color: '#F97316',
    label: t('stageCalculator.labelIIIB'),
    description: `${t('stageCalculator.iiib.description')} · ${n}`,
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.iiib.kp1'),
      t('stageCalculator.iiib.kp2'),
      t('stageCalculator.iiib.kp3'),
      t('stageCalculator.iiib.kp4'),
    ],
    nccnCategory: t('stageCalculator.iiib.nccn'),
  };
  if (n === 'N3') return {
    stage: 'IIIC',
    color: '#F97316',
    label: t('stageCalculator.labelIIIC'),
    description: `${tumor} · ${t('stageCalculator.iiicN3.description')}`,
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.iiicN3.kp1'),
      t('stageCalculator.iiicN3.kp2'),
      t('stageCalculator.iiicN3.kp3'),
      t('stageCalculator.iiicN3.kp4'),
    ],
    nccnCategory: t('stageCalculator.iiicN3.nccn'),
  };
  if (n === 'N2') return {
    stage: 'IIIA',
    color: '#F97316',
    label: t('stageCalculator.labelIIIA'),
    description: `${tumor} · ${t('stageCalculator.iiiaN2.description')}`,
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.iiiaN2.kp1'),
      t('stageCalculator.iiiaN2.kp2'),
      t('stageCalculator.iiiaN2.kp3'),
      t('stageCalculator.iiiaN2.kp4'),
    ],
    nccnCategory: t('stageCalculator.iiiaN2.nccn'),
  };
  if (tumor === 'T3' && n === 'N1') return {
    stage: 'IIIA',
    color: '#F97316',
    label: t('stageCalculator.labelIIIA'),
    description: t('stageCalculator.iiiaT3N1.description'),
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.iiiaT3N1.kp1'),
      t('stageCalculator.iiiaT3N1.kp2'),
      t('stageCalculator.iiiaT3N1.kp3'),
      t('stageCalculator.iiiaT3N1.kp4'),
    ],
    nccnCategory: t('stageCalculator.iiiaT3N1.nccn'),
  };
  if ((tumor === 'T2' && n === 'N1') || (tumor === 'T3' && n === 'N0')) return {
    stage: 'IIB',
    color: '#F59E0B',
    label: t('stageCalculator.labelIIB'),
    description: tumor === 'T3' ? 'T3 (> 5 cm) · N0' : t('stageCalculator.iib.descriptionT2N1'),
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.iib.kp1'),
      t('stageCalculator.iib.kp2'),
      t('stageCalculator.iib.kp3'),
      t('stageCalculator.iib.kp4'),
      t('stageCalculator.iib.kp5'),
    ],
    nccnCategory: t('stageCalculator.iib.nccn'),
  };
  if ((tumor === 'T1' && n === 'N1') || (tumor === 'T2' && n === 'N0')) return {
    stage: 'IIA',
    color: '#F59E0B',
    label: t('stageCalculator.labelIIA'),
    description: tumor === 'T1' ? t('stageCalculator.iia.descriptionT1N1') : 'T2 (2–5 cm) · N0',
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.iia.kp1'),
      t('stageCalculator.iia.kp2'),
      t('stageCalculator.iia.kp3'),
      t('stageCalculator.iia.kp4'),
      t('stageCalculator.iia.kp5'),
    ],
    nccnCategory: t('stageCalculator.iia.nccn'),
  };
  return {
    stage: 'IA',
    color: '#16A34A',
    label: t('stageCalculator.labelIA'),
    description: 'T1 (≤ 2 cm) · N0 · M0',
    prognosis5yr: '',
    keyPoints: [
      t('stageCalculator.ia.kp1'),
      t('stageCalculator.ia.kp2'),
      t('stageCalculator.ia.kp3'),
      t('stageCalculator.ia.kp4'),
      t('stageCalculator.ia.kp5'),
    ],
    nccnCategory: t('stageCalculator.ia.nccn'),
  };
}

