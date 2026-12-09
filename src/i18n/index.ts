import en from './en.json';
import zh from './zh.json';

export const dictionaries = { en, zh } as const;
export type Lang = keyof typeof dictionaries;
export const defaultLang: Lang = 'en';
export const supportedLangs: Lang[] = ['en', 'zh'];

/** URL prefix for each language. English lives at the root, Chinese under /zh/. */
export const langPrefix: Record<Lang, string> = { en: '', zh: '/zh' };
/** Value for <html lang> and hreflang. */
export const htmlLang: Record<Lang, string> = { en: 'en', zh: 'zh-CN' };

export function getDictionary(lang: Lang) {
  return dictionaries[lang] ?? dictionaries[defaultLang];
}

export function langFromPath(pathname: string): Lang {
  return pathname === '/zh' || pathname.startsWith('/zh/') ? 'zh' : 'en';
}

/** Path without the language prefix, always with leading and trailing slash. */
export function basePath(pathname: string): string {
  let p = pathname.replace(/^\/zh(?=\/|$)/, '');
  if (!p.startsWith('/')) p = '/' + p;
  if (!p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) p += '/';
  return p;
}

/** Build a site-internal URL for the given language. */
export function localizePath(path: string, lang: Lang): string {
  const [pathOnly, hash = ''] = path.split('#');
  const base = basePath(pathOnly);
  const url = langPrefix[lang] + base;
  return hash ? `${url}#${hash}` : url;
}

function lookup(dict: unknown, key: string): unknown {
  return key.split('.').reduce<unknown>((acc, part) => {
    if (acc && typeof acc === 'object' && part in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, dict);
}

/**
 * Per-request i18n helpers. Text is resolved at build time so every page ships
 * its real copy in the HTML (search engines and no-JS visitors see it).
 */
export function useI18n(url: URL) {
  const lang = langFromPath(url.pathname);
  const dict = getDictionary(lang);
  /** Translated string. Falls back to English, then to the key itself. */
  const t = (key: string): string => {
    const val = lookup(dict, key) ?? lookup(dictionaries[defaultLang], key);
    return typeof val === 'string' ? val : key;
  };
  /** Translated non-string value (arrays / objects). */
  const tr = <T = unknown>(key: string): T => {
    return (lookup(dict, key) ?? lookup(dictionaries[defaultLang], key)) as T;
  };
  /** Internal link in the current language. */
  const l = (path: string) => localizePath(path, lang);
  return { lang, t, tr, l, dict };
}
