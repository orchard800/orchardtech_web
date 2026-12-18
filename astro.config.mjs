import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import { writeFile } from 'node:fs/promises';

const site = 'https://orchardtech.co.uk';
const redirects = { '/development/web-application-development/': '/development/apps/' };

const sitemap = {
  name: 'orchard-sitemap',
  hooks: {
    async 'astro:build:done'({ pages, dir }) {
      const urls = new Set(pages.filter(({ pathname }) => !pathname.replace(/^\//, '').startsWith('hero-preview/')).map(({ pathname }) => new URL(pathname, site).href));
      for (const path of [...Object.keys(redirects), '/404/', '/500/']) {
        urls.delete(new URL(path, site).href);
      }
      const entries = [...urls].sort().map(url =>
        '  <url><loc>' + url.replaceAll('&', '&amp;') + '</loc></url>'
      );
      await writeFile(new URL('sitemap.xml', dir), [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...entries,
        '</urlset>',
        ''
      ].join('\n'));
    }
  }
};

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  redirects,
  integrations: [react(), mdx(), sitemap],
});
