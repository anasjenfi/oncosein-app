// Pure clinical formulas shared by screens and tested by scripts/test-calculators.ts.

/** Reads a typed number. Accepts "," or "." as the decimal separator (French keyboards); anything else gives NaN, never a truncated prefix (parseFloat("1,5") = 1). */
export function parseDecimal(text: string): number {
  const s = text.trim();
  return /^(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(s) ? Number(s.replace(',', '.')) : NaN;
}

export type CreatUnit = 'mg/dL' | 'mg/L' | 'µmol/L';

/** Creatinine converted to mg/dL (1 mg/dL = 10 mg/L = 88.4 µmol/L), or null outside a plausible 0.2–15 mg/dL (wrong unit or typo). */
export function creatinineMgDl(value: number, unit: CreatUnit): number | null {
  const mgDl = unit === 'µmol/L' ? value / 88.4 : unit === 'mg/L' ? value / 10 : value;
  return mgDl >= 0.2 && mgDl <= 15 ? mgDl : null;
}

/** Nottingham Prognostic Index: 0.2 × size (cm) + grade (1–3) + nodal score (1 = N0, 2 = 1–3 nodes, 3 = ≥ 4 nodes). Size is entered in mm. */
export function computeNPI(sizeMm: number, grade: number, nodeScore: number): number {
  return 0.2 * (sizeMm / 10) + grade + nodeScore;
}

export type NpiGroup = 'excellent' | 'good' | 'moderate' | 'poor';

/** Galea 1992 groups: ≤ 2.4 excellent, ≤ 3.4 good, ≤ 5.4 moderate, > 5.4 poor. */
export function npiGroup(npi: number): NpiGroup {
  if (npi <= 2.4) return 'excellent';
  if (npi <= 3.4) return 'good';
  if (npi <= 5.4) return 'moderate';
  return 'poor';
}

/** Capecitabine and renal function (Xeloda SmPC §4.2, §4.3): CrCl > 50 mL/min full dose; 30–50 → 75 % of the 1250 mg/m² starting dose = 950 mg/m² BID; < 30 contraindicated. */
export function capecitabineRenalCategory(crcl: number): 'normal' | 'moderate' | 'severe' {
  if (crcl > 50) return 'normal';
  if (crcl >= 30) return 'moderate';
  return 'severe';
}
export const CAPECITABINE_RENAL_DOSE_MG_M2 = 950;

/** Calvert formula with the GFR (CrCl) capped at 125 mL/min. */
export function calvertDose(auc: number, crCl: number): number {
  return auc * (Math.min(crCl, 125) + 25);
}
