import site from '../data/site.json';
import routes from '../data/routes.json';
const projEs = Object.values(import.meta.glob('../content/es/proyectos/*.json', { eager: true }) as Record<string, any>).map((m) => m.default.slug);
export function GET() {
  const R: any = routes.routes;
  const ids = Object.keys(R.es);
  const urls = ids.flatMap((id) => (['es', 'en'] as const).map((l) => {
    const o = l === 'es' ? 'en' : 'es';
    return `<url><loc>${site.baseUrl}${R[l][id]}</loc><xhtml:link rel="alternate" hreflang="${l}" href="${site.baseUrl}${R[l][id]}"/><xhtml:link rel="alternate" hreflang="${o}" href="${site.baseUrl}${R[o][id]}"/></url>`;
  }));
  const extra = projEs.flatMap((s) => [`<url><loc>${site.baseUrl}/es/casos-proyectos/${s}/</loc><xhtml:link rel="alternate" hreflang="es" href="${site.baseUrl}/es/casos-proyectos/${s}/"/><xhtml:link rel="alternate" hreflang="en" href="${site.baseUrl}/en/cases-projects/${s}/"/></url>`, `<url><loc>${site.baseUrl}/en/cases-projects/${s}/</loc><xhtml:link rel="alternate" hreflang="en" href="${site.baseUrl}/en/cases-projects/${s}/"/><xhtml:link rel="alternate" hreflang="es" href="${site.baseUrl}/es/casos-proyectos/${s}/"/></url>`]);
  urls.push(...extra);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
}
