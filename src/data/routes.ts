import { areaSlugs } from './areas';
import { guideSlugs } from './guides';
import { newsSlugs } from './news';

/** Every indexable page (path without language prefix). Used by the sitemap. */
export const routes: string[] = [
  '/',
  '/about/',
  '/services/',
  '/packages/',
  '/hiring-process/',
  '/documents/',
  '/faq/',
  '/reviews/',
  '/guides/',
  ...guideSlugs.map((slug) => `/guides/${slug}/`),
  '/news/',
  ...newsSlugs.map((slug) => `/news/${slug}/`),
  ...areaSlugs.map((slug) => `/${slug}/`),
  '/contact/',
];
