import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
export default defineConfig({
  site: 'https://orchardtech.net',
  output: 'static',
  trailingSlash: 'always',
  integrations: [react(), mdx()],
});
