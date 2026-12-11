import type { Lang } from '../i18n';
import type { GuideSection } from './guides';

/**
 * News & policy updates. One JSON file per article in src/data/news/, named
 * YYYY-MM-DD-slug.json. Articles with "draft": true are left out of the build.
 * Write every article in our own words and link the original reports in
 * "sources"; never paste text from the source.
 */
export interface NewsCopy {
  title: string;
  description: string;
  sections: GuideSection[];
}
export interface NewsArticle {
  slug: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  draft?: boolean;
  sources: { name: string; url: string }[];
  en: NewsCopy;
  zh: NewsCopy;
}

const files = import.meta.glob<NewsArticle>('./news/*.json', { eager: true, import: 'default' });

/** Published articles, newest first. */
export const news: NewsArticle[] = Object.values(files)
  .filter((a) => !a.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

export const newsSlugs = news.map((a) => a.slug);

export function formatNewsDate(date: string, lang: Lang): string {
  const d = new Date(`${date}T00:00:00+08:00`);
  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-MY', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Kuala_Lumpur',
  }).format(d);
}
