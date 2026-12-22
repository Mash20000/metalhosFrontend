import fs from 'node:fs';

// Fills in the site address and creates robots.txt and sitemap.xml at build time.
export default function seo(siteUrl) {
  const url = siteUrl.replace(/\/$/, '');
  return {
    name: 'seo-files',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', url),
    generateBundle() {
      let slugs = [];
      try {
        const data = JSON.parse(fs.readFileSync(new URL('../backend/data/local-data.json', import.meta.url)));
        slugs = data.services.filter((s) => s.isActive !== false).map((s) => `/services/${s.slug}`);
      } catch { /* backend folder not available: list the main pages only */ }
      const pages = ['/', '/services', '/profile', '/privacy', '/terms', ...slugs];
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source:
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${url}${p}</loc></url>`).join('\n')}\n</urlset>\n` });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source:
        `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /account\n\nSitemap: ${url}/sitemap.xml\n` });
    },
  };
}
