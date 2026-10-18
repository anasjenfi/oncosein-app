// SEER 5-year relative survival, female breast cancer, by SEER summary stage.
// Source: SEER Cancer Stat Facts — Female Breast Cancer (SEER 21 excl. IL, 2016–2022).
// https://seer.cancer.gov/statfacts/html/breast.html
export type SeerStage = 'localized' | 'regional' | 'distant';

export const SEER_5Y: Record<SeerStage, string> = {
  localized: '100',
  regional: '87.5',
  distant: '33.8',
};

/** Map anatomic T/N/M to SEER summary stage (in situ is not included in SEER invasive figures). */
export function seerStageFromTNM(t: string, n: string, m: string): SeerStage {
  if (m === 'M1') return 'distant';
  if (n !== 'N0' || t === 'T4') return 'regional';
  return 'localized';
}

/** "87.5 %" in the active language. */
export function seerPct(stage: SeerStage, tr: (k: string) => string): string {
  const v = SEER_5Y[stage];
  return `${tr('seer.decimalSep') === ',' ? v.replace('.', ',') : v}${tr('seer.pct')}`;
}

/** "87.5 % (regional)" in the active language. */
export function seerLabel(stage: SeerStage, tr: (k: string) => string): string {
  return `${seerPct(stage, tr)} (${tr('seer.' + stage)})`;
}
