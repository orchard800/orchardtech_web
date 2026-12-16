import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
export default defineConfig({
  site: 'https://orchardtech.co.uk',
  output: 'static',
  trailingSlash: 'always',
  redirects: { '/development/web-application-development/': '/development/apps/' },
  integrations: [react(), mdx()],
});
