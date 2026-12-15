# Orchard Tech — new Astro website

A clean-slate static website for orchardtech.net. No legacy React SPA, WordPress or running Node server is required on Plesk.

## Development
Use Node 22.23.4+.
```sh
npm ci
npm run check
npm run dev
npm run build
npm run preview
```

## Structure
- src/components: reusable native Astro components; React is available for interactive islands.
- src/layouts: shared page templates and metadata.
- src/styles: design tokens and base CSS.
- src/content: Markdown or MDX insights and case studies, independent of the UI.
- src/pages: routes.

The initial landing page is a **provisional implementation**, not the approved visual mockup. Replace the text wordmark with the approved SVG and implement the exact signed-off layout before launch. Draft example content is not published.

## Plesk
Build locally or in CI (Node 22.23.4+), then deploy the **contents** of dist/ to the verified orchardtech.net document root `/var/www/vhosts/orchardtech.net/httpdocs`. Do not deploy source files, node_modules or credentials. The static site requires no Node extension on Plesk. The new site is live and development continues in situ on orchardtech.net, not the previous Plesk temporary URL. Verify nested routes and mobile navigation after each release. No automatic deployment or DNS changes are configured.

The build uses orchardtech.net as its canonical production origin. A noindex meta tag remains enabled while development continues; removing it for search indexing is a separate release decision. Preserve the subscription's mail, databases and sibling websites during deployment.

## Service pages
The `services` content collection is sourced from `src/content/services.json`. Four category pages and eighteen specialist routes are generated at build time. Homepage cards link to categories; category cards link to individual services.

- Category: `/<category>/`
- Specialist: `/<category>/<slug>/`, e.g. `/support/technical-rescue/` or `/infrastructure/managed-invoiceninja-hosting/`
- Add a service entry with a unique `id`, `kind: "service"`, an existing `category`, a URL-safe `slug`, title, description, overview, icon, tone and order.
- Optional `benefits` (strings) and `faq` (question/answer objects) render automatically when populated.
- Shared template: `src/layouts/ServicePage.astro`; reuse `PageHero`, `ServiceCard` and `ClosingCTA`.

All service content is starter copy for review, particularly managed hosting scope, support terms, pricing and availability. No such terms have been promised. Sitewide noindex remains unchanged. Related case-study links can be added when relevant published case studies are available.

Before deployment, run the normal check and build commands and inspect all generated category and specialist URLs, homepage links, keyboard navigation and mobile layout.
