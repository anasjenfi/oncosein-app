/**
 * OncoSein — hardcoded French literal sweep
 *
 * Save as: scripts/check-hardcoded-fr.ts
 * Run as:  npx tsx scripts/check-hardcoded-fr.ts [--verbose] [--strict] [file-filter]
 *
 * check-i18n.ts only compares en.ts / fr.ts, so a screen whose text never goes
 * through t() is invisible to it. This walks the TypeScript AST of every .tsx/.ts
 * file in app/, components/, constants/ (minus constants/translations/), utils/,
 * hooks/ and context/ and counts string literals, template literals and
 * JSX text that look French (accented letter or a common French function word).
 *
 * Excluded: comments (never reach the AST walk), t('key') arguments, import /
 * require specifiers, console.* arguments, type-level literals (`type X = 'Éviter'`),
 * the DATA discriminants listed in KNOWN_DATA, and the FR half of paired
 * bilingual records listed in KNOWN_FR_PROPS.
 *
 *   --verbose   print every flagged literal with its line number
 *   --strict    exit 1 if anything is flagged (for CI once the backlog is 0)
 *   file-filter only report files whose path contains this substring
 */

import * as fs from 'fs';
import * as path from 'path';
import ts from 'typescript';

const ROOT = path.resolve(__dirname, '..');
const DIRS = ['app', 'components', 'constants', 'utils', 'hooks', 'context'];
// The dictionaries themselves are French on purpose.
const EXCLUDE_DIRS = ['constants/translations/'];

// Values used in logic, not shown as-is (or intentionally French). Per file,
// exact match. Add here only with a reason.
const KNOWN_DATA: Record<string, string[]> = {
  // RLevel discriminant; displayed via t('drugInteractions.sevAvoid' / 'sevCaution')
  'app/drug-interactions.tsx': ['Éviter', 'Précaution'],
  // Language picker label: the French option is always written in French
  'app/(tabs)/contact.tsx': ['Français'],
  // Matched against item.title to detect a neoadjuvant plan (FR and EN both checked)
  'app/result.tsx': ['néoadjuvant'],
  // m.startsWith('2ème') styles the FR sub-bullet; the EN value starts with two spaces instead
  'app/brca-pathway.tsx': ['2ème'],
  // Tab id ('diag' | 'traitement' | 'fertilite'); the label is localized
  'app/pregnancy-breast-cancer.tsx': ['traitement'],
};

// Properties holding the FR half of a paired bilingual record (an `xxxEn`
// sibling carries the English). Literals under these keys are data, not leaks.
const KNOWN_FR_PROPS: Record<string, string[]> = {
  // CHANGELOG: date/dateEn, changes/changesEn
  'app/(tabs)/contact.tsx': ['date', 'changes'],
  // Search keywords are bilingual on purpose (matched against FR and EN queries)
  'constants/search-index.ts': ['keywords'],
};

const ACCENTED = /[éèêëàâçôûîïùœÉÈÊËÀÂÇÔÛÎÏÙŒ]/;
// Function words that essentially never occur in English UI text. Deliberately
// excludes "en", "a", "non", "on" (locale codes, English words, "non-inferior").
const FR_WORDS =
  /\b(le|la|les|des|du|au|aux|et|ou|une|est|sont|pour|avec|sans|dans|sur|par|chez|selon|tout|toute|tous|aucun|aucune|oui|ganglions?|risques?|haut|essais?|cliniques?|conduite|envisager|uniquement|prise|sous|normale|protocoles?|chirurgie|ligne|seuil|surveiller|discuter|nouveau|nouvelle|bilan|suivi|hormonothérapie|chimiothérapie|radiothérapie|seins?|femmes?|hommes?|après|avant|si|mois|ans|jours|semaines|patientes?|traitement|recommandée?s?|maladie)\b/i;

const args = process.argv.slice(2);
const verbose = args.includes('--verbose');
const strict = args.includes('--strict');
const filter = args.find((a) => !a.startsWith('--'));

function walkDir(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return walkDir(p);
    return /\.tsx?$/.test(e.name) && !e.name.endsWith('.d.ts') ? [p] : [];
  });
}

function looksFrench(s: string): boolean {
  // "et al." is citation Latin, not French; "sans-serif" is CSS (HTML export templates).
  return ACCENTED.test(s) || FR_WORDS.test(s.replace(/\bet al\b/g, '').replace(/\bsans-serif\b/g, ''));
}

function isTCall(node: ts.Node): boolean {
  if (!ts.isCallExpression(node)) return false;
  const e = node.expression;
  if (ts.isIdentifier(e)) return e.text === 't' || e.text === 'require';
  if (ts.isPropertyAccessExpression(e)) {
    return (ts.isIdentifier(e.expression) && e.expression.text === 'console') || e.name.text === 't';
  }
  return false;
}

/** True if the literal sits somewhere we never want to flag. */
function isExcludedContext(node: ts.Node, frProps: Set<string>): boolean {
  // Identifiers, not text: route paths, and JSX id/name/key attributes (screen names, icons).
  if ((ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) && node.text.startsWith('/')) return true;
  const par = node.parent;
  const ident = (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) && !/\s/.test(node.text);
  if (ident && par && ts.isJsxAttribute(par) && /^(id|name|key|testID|nativeID)$/.test(par.name.getText())) return true;
  if (par && ts.isPropertyAssignment(par) && par.initializer === node && /^(id|route|href|pathname|screen)$/.test(par.name.getText())) return true;
  for (let p = node.parent; p; p = p.parent) {
    if (ts.isPropertyAssignment(p) && ts.isIdentifier(p.name) && frProps.has(p.name.text)) return true;
    if (ts.isImportDeclaration(p) || ts.isExportDeclaration(p)) return true;
    if (ts.isLiteralTypeNode(p) || ts.isTypeNode(p)) return true;
    if (isTCall(p)) return true;
    // Stop climbing at statement level: an enclosing t() further out is irrelevant.
    if (ts.isStatement(p)) return false;
  }
  return false;
}

type Hit = { line: number; text: string };

function scanFile(file: string, rel: string): Hit[] {
  const src = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true,
    file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const known = new Set(KNOWN_DATA[rel] ?? []);
  const frProps = new Set(KNOWN_FR_PROPS[rel] ?? []);
  const hits: Hit[] = [];

  const record = (node: ts.Node, text: string) => {
    const trimmed = text.replace(/\s+/g, ' ').trim();
    if (!trimmed || known.has(trimmed) || !looksFrench(trimmed)) return;
    if (isExcludedContext(node, frProps)) return;
    const { line } = src.getLineAndCharacterOfPosition(node.getStart(src));
    hits.push({ line: line + 1, text: trimmed });
  };

  const visit = (node: ts.Node) => {
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      record(node, node.text);
    } else if (ts.isTemplateExpression(node)) {
      // Count the template once, on its static parts joined.
      record(node, [node.head.text, ...node.templateSpans.map((s) => s.literal.text)].join(' … '));
    } else if (ts.isJsxText(node)) {
      record(node, node.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(src);
  return hits;
}

const relPath = (f: string) => path.relative(ROOT, f).split(path.sep).join('/');
const files = DIRS.flatMap((d) => walkDir(path.join(ROOT, d)))
  .filter((f) => !EXCLUDE_DIRS.some((d) => relPath(f).startsWith(d)))
  .sort();
const results = files
  .map((f) => {
    const rel = relPath(f);
    return { rel, hits: filter && !rel.includes(filter) ? [] : scanFile(f, rel) };
  })
  .filter((r) => r.hits.length)
  .sort((a, b) => b.hits.length - a.hits.length || a.rel.localeCompare(b.rel));

const total = results.reduce((n, r) => n + r.hits.length, 0);

if (!results.length) {
  const scope = filter ? `files matching "${filter}"` : `${DIRS.join('/, ')}/`;
  console.log(`\n✓ No hardcoded French literals in ${scope} (${files.length} files scanned).`);
  process.exit(0);
}

console.log(`\nHardcoded French literals (${files.length} files scanned):\n`);
const width = Math.max(...results.map((r) => r.rel.length));
for (const r of results) {
  console.log(`  ${r.rel.padEnd(width)}  ${String(r.hits.length).padStart(4)}`);
  if (verbose) r.hits.forEach((h) => console.log(`      ${String(h.line).padStart(5)}: ${h.text.slice(0, 100)}`));
}
console.log(`\n  ${'TOTAL'.padEnd(width)}  ${String(total).padStart(4)}  in ${results.length} files`);

process.exit(strict ? 1 : 0);
