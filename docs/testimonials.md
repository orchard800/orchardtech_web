# Reusing client testimonials

Add each quote once in `src/content/testimonials.json`. Use a unique slug for its ID. Replace the placeholders and set `approved` to true only when the client has agreed to the quote and attribution. Rebuild the site after edits.

```json
[
  {
    "id": "client-project",
    "categories": ["development", "support"],
    "quote": "Paste the agreed wording here.",
    "name": "Client name",
    "role": "Job title",
    "company": "Business name",
    "approved": false,
    "order": 1
  }
]
```

Service pages automatically select up to three approved quotes for their category. Choose one or more of `development`, `support`, `consulting` and `infrastructure`. Lower order numbers come first, with ties sorted by ID. Role, company and order are optional. No matches means no section.

## Adding the section to another Astro page

Import the component in the page frontmatter, adjusting the relative path as needed.

```astro
---
import Testimonials from '../components/Testimonials.astro';
---
<Testimonials category="development" />
<Testimonials category="support" tone="green" heading="What our support clients say" limit={2} />
<Testimonials ids={['client-project', 'another-project']} />
```

Use whichever example fits the page. IDs set the display order. When both IDs and a category are supplied, a quote must match both. Use `<Testimonials />` for a selection across all categories.
