# Kunj Company — kunj.company

The studio website of Kunj Company: small products for a calmer life.
Astro (static, zero client JS) on Vercel.

## Develop
```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # astro build + scripts/check-site.mjs (fails on SEO problems)
npm run indexnow   # after a production deploy
```

## Where things live
- `src/data/site.ts` — studio facts (name, description, founder, socials, newsletter, donate). Empty values are hidden.
- `src/data/products.ts` — every product (facts, FAQs, SEO). Assets in `public/products/<slug>/`.
- `src/data/pages.ts` — titles/descriptions of static pages. `src/data/comparisons.ts` — comparison pages.
- `src/content/journal/*.md` — journal posts.
- `src/lib/schema.ts` — JSON-LD (`https://kunj.company/#organization` is the studio entity).
- Generated: `robots.txt`, `llms.txt`, `llms-full.txt`, `sitemap*.xml`, `rss.xml`, `urls.txt`, `/og/*.png`.

## Rules the build enforces
Titles 30–60 chars, descriptions 120–160, one h1, canonical, JSON-LD on every page, no broken links,
"Kunj Company" never shortened to "Kunj", streaming services never named (say "online sources").

Research and plans: `docs/RESEARCH.md`, `docs/SEO-PLAN.md`, `docs/PRODUCT-FACTS.md`.
