/**
 * OncoSein — i18n key parity check
 *
 * Save as: scripts/check-i18n.ts
 * Run as:  npx tsx scripts/check-i18n.ts
 *
 * Exits 1 if en.ts is missing any key present in fr.ts, so a half-translated
 * screen cannot reach a production build. Matching line counts prove nothing —
 * only key-set comparison does.
 */

import { fr } from '../constants/translations/fr';
import { en } from '../constants/translations/en';

type Dict = Record<string, unknown>;

function flatten(obj: Dict, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([k, v]) =>
    v !== null && typeof v === 'object' && !Array.isArray(v)
      ? flatten(v as Dict, `${prefix}${k}.`)
      : [`${prefix}${k}`]
  );
}

const frKeys = new Set(flatten(fr as Dict));
const enKeys = new Set(flatten(en as Dict));

const missing = [...frKeys].filter((k) => !enKeys.has(k)).sort();
const orphaned = [...enKeys].filter((k) => !frKeys.has(k)).sort();

// Flag a value formatted with the OTHER language's number conventions, or a
// French-accented word that leaked into the English dictionary.
//
//   English: thousands = comma  (1,250)      decimal = period (0.43)
//   French:  thousands = thin space (1 250)  decimal = comma  (0,43)
//
// Each dictionary is audited against its OWN locale — a different pattern per
// file, not one shared regex. `(?!\d)` keeps a real thousands group (1,250 —
// three trailing digits) from being read as a decimal, which is what produced
// the old false positives on correct English values like `1,250 mg/m²`.
const ACCENTED = /[éèêëàâçôûîïùœÉÈÊÀÇÔÎÏÛŒ]/;

// en.ts: a space or period grouping exactly 3 digits (1 250 / 1.250), a comma
// used as a decimal (0,43), or a space before "%", is French typography.
const EN_NUMERIC = /\d[ .]\d{3}(?!\d)|\d,\d{1,2}(?!\d)|\s%/;

// fr.ts: a comma grouping exactly 3 digits (1,250) is an English thousands
// separator. NB: period-as-decimal (2.5 → 2,5) is NOT enforced here — the
// current fr.ts dose strings and CTCAE version tags use periods throughout
// (`2.5 mg/j`, `1.23 mg/m²`, `v6.0`); catching those needs a dedicated fr.ts
// decimal sweep, not this parity check.
const FR_NUMERIC = /\d,\d{3}(?!\d)/;

function auditValues(
  obj: Dict,
  opts: { numeric: RegExp; accents: boolean },
  prefix = '',
): string[] {
  return Object.entries(obj).flatMap(([k, v]) => {
    const path = `${prefix}${k}`;
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      return auditValues(v as Dict, opts, `${path}.`);
    }
    if (typeof v !== 'string') return [];
    const flags: string[] = [];
    if (opts.accents && ACCENTED.test(v)) flags.push('accented');
    if (opts.numeric.test(v)) flags.push('numeric-locale');
    return flags.length ? [`${path}  [${flags.join(', ')}]  "${v.slice(0, 70)}"`] : [];
  });
}

const suspicious = [
  ...auditValues(en as Dict, { numeric: EN_NUMERIC, accents: true }).map((s) => `en.ts  ${s}`),
  ...auditValues(fr as Dict, { numeric: FR_NUMERIC, accents: false }).map((s) => `fr.ts  ${s}`),
];

let failed = false;

if (missing.length) {
  console.error(`\n✗ Missing in en.ts (${missing.length}) — these fall back to French silently:`);
  missing.forEach((k) => console.error(`    ${k}`));
  failed = true;
}

if (orphaned.length) {
  console.error(`\n✗ Orphaned in en.ts (${orphaned.length}) — no matching fr.ts key:`);
  orphaned.forEach((k) => console.error(`    ${k}`));
  failed = true;
}

if (suspicious.length) {
  console.warn(`\n⚠ Suspicious values (${suspicious.length}) — wrong-locale number typography or a leaked accented word:`);
  suspicious.forEach((s) => console.warn(`    ${s}`));
  // Warning only at first — flip to `failed = true` once the backlog is cleared.
}

if (!failed && !suspicious.length) {
  console.log(`\n✓ i18n parity OK — ${frKeys.size} keys, fr/en aligned.`);
}

process.exit(failed ? 1 : 0);
