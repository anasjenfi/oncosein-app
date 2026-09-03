import { fr } from './fr';
import { en } from './en';

export type Lang = 'fr' | 'en';
export type Translations = typeof fr;

const TRANSLATIONS: Record<Lang, Translations> = { fr, en };

export function t(lang: Lang, key: string): string {
  const parts = key.split('.');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let val: any = TRANSLATIONS[lang];
  for (const part of parts) {
    if (val == null) break;
    val = val[part];
  }
  if (typeof val === 'string') return val;
  // fallback to French
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let fb: any = TRANSLATIONS.fr;
  for (const part of parts) {
    if (fb == null) break;
    fb = fb[part];
  }
  return typeof fb === 'string' ? fb : key;
}
