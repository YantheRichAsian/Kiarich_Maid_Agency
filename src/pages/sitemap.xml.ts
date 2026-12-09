import type { APIRoute } from 'astro';
import { routes } from '../data/routes';
import { htmlLang, localizePath, supportedLangs } from '../i18n';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://kiarich.com.my');
  const abs = (path: string) => new URL(path, origin).href;
  const entries = routes.flatMap((route) =>
    supportedLangs.map((lang) => {
      const alternates = supportedLangs
        .map((alt) => `    <xhtml:link rel="alternate" hreflang="${htmlLang[alt]}" href="${abs(localizePath(route, alt))}" />`)
        .join('\n');
      return [
        '  <url>',
        `    <loc>${abs(localizePath(route, lang))}</loc>`,
        alternates,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(localizePath(route, 'en'))}" />`,
        '  </url>',
      ].join('\n');
    }),
  );
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
