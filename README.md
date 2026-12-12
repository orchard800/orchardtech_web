# Orchard Tech — new Astro website

A clean-slate static website for orchardtech.net. No legacy React SPA, WordPress or running Node server is required on Plesk.

## Development
Use Node 22.12+.
```sh
npm install
npm run check
npm run dev
npm run build
npm run preview
```
Commit the generated package-lock.json after the first successful install and use npm ci thereafter.

## Structure
- src/components: reusable native Astro components; React is available for interactive islands.
- src/layouts: shared page templates and metadata.
- src/styles: design tokens and base CSS.
- src/content: Markdown or MDX insights and case studies, independent of the UI.
- src/pages: routes.

The initial landing page is a **provisional implementation**, not the approved visual mockup. Replace the text wordmark with the approved SVG and implement the exact signed-off layout before launch. Draft example content is not published.

## Plesk
Build locally or in CI (Node 22.12+), then deploy the **contents** of dist/ to the verified orchardtech.net document root `/var/www/vhosts/orchardtech.net/httpdocs`. Do not deploy source files, node_modules or credentials. The static site requires no Node extension on Plesk. The new site is live and development continues in situ on orchardtech.net, not the previous Plesk temporary URL. Verify nested routes and mobile navigation after each release. No automatic deployment or DNS changes are configured.

The build uses orchardtech.net as its canonical production origin. A noindex meta tag remains enabled while development continues; removing it for search indexing is a separate release decision. Preserve the subscription's mail, databases and sibling websites during deployment.
