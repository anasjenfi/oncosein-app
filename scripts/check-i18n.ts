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

// Catch English values that are still French, or French typography that
// survived into the English dictionary.
const ACCENTED = /[éèêëàâçôûîïùœÉÈÊÀÇÔÎÏÛŒ]/;
const FRENCH_NUMERIC = /\d,\d|\d\s\d{3}|\s%/;

function auditValues(obj: Dict, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([k, v]) => {
    const path = `${prefix}${k}`;
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      return auditValues(v as Dict, `${path}.`);
    }
    if (typeof v !== 'string') return [];
    const flags: string[] = [];
    if (ACCENTED.test(v)) flags.push('accented');
    if (FRENCH_NUMERIC.test(v)) flags.push('fr-numeric');
    return flags.length ? [`${path}  [${flags.join(', ')}]  "${v.slice(0, 70)}"`] : [];
  });
}

const suspicious = auditValues(en as Dict);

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
  console.warn(`\n⚠ Suspicious English values (${suspicious.length}) — likely untranslated or French typography:`);
  suspicious.forEach((s) => console.warn(`    ${s}`));
  // Warning only at first — flip to `failed = true` once the backlog is cleared.
}

if (!failed && !suspicious.length) {
  console.log(`\n✓ i18n parity OK — ${frKeys.size} keys, fr/en aligned.`);
}

process.exit(failed ? 1 : 0);
