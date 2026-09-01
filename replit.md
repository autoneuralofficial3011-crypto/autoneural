# Autoneural

Marketing website for Autoneural — an AI-first software studio that builds custom AI agents, chatbots, automations, dashboards, and websites for businesses.

## Run & Operate

- `pnpm --filter @workspace/autoneural dev` — run the website (port 3000)
- `PORT=5001 pnpm --filter @workspace/api-server dev` — run the API (Vite proxies `/api` here)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- Optional env for enquiry emails: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_TO`, `MAIL_FROM`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Web: React 19, Vite 7, Tailwind 4, wouter (routing), framer-motion, TanStack Query
- API: Express 5, Zod (`zod/v4`), nodemailer
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (ESM bundle); deployed on Vercel

**No database.** Enquiries are emailed; site content is a TypeScript module.

## Where things live

- `artifacts/autoneural` — the website
  - `src/pages` — one file per route (`Home`, `ServicesPage`, `WebDevelopment`, `AiChatbots`, `IndustriesPage`, `AboutPage`, `ContactPage`)
  - `src/components/home` — page sections, reused across pages
  - `src/components/layout` — `Navbar`, `Footer`, `PageLayout`, `PageHero`, `NewsletterForm`, `ScrollToTop`
  - `src/index.css` — theme source of truth (colours, fonts, shadows)
  - `src/lib/content-fallbacks.ts` — static copy rendered until the API responds
  - `src/lib/seo.ts` — **source of truth for per-page SEO**: titles, descriptions, keywords, structured data, sitemap priorities
  - `src/components/seo/Seo.tsx` — keeps the head correct during client-side navigation
- `artifacts/api-server` — the Express API
  - `src/content/site-content.ts` — **source of truth for site content**
  - `src/routes` — `health`, `leads`, `subscribers`, `content`
  - `src/lib/mailer.ts` — SMTP delivery with graceful degradation
- `lib/api-spec/openapi.yaml` — **API contract**; run codegen after editing
- `lib/api-client-react`, `lib/api-zod` — generated, do not hand-edit
- `api/[...path].ts` — Vercel serverless entry wrapping the Express app
- `deploy/hostinger/public_html` — PHP form handlers + `.htaccess` for Apache hosting
- `scripts/src/build-hostinger.ts` — packages the site + PHP into an upload zip
- `scripts/src/prerender-seo.ts` — post-build pass: writes one HTML file per route with its own head, plus sitemap.xml and robots.txt
- `DEPLOYMENT.md` — Vercel and Hostinger setup, environment variables

## Architecture decisions

- **No database.** The content is small and changes rarely, so it lives in a typed module and enquiries go straight to email. This removes a service to provision, secure, and pay for. The HTTP contract is unchanged if it ever needs one — swap the array reads in `routes/content.ts` for queries.
- **Fallback-first rendering.** Every content component renders static copy immediately and swaps in API data when it arrives (`withFallback`). The site is fully usable if the API is cold or down.
- **The enquiry form never dead-ends.** If SMTP is unconfigured or fails, the API still returns 201 with `delivered: false` and the UI offers a pre-filled Gmail link.
- **Orval emits Zod 4 helpers** but imports from bare `zod`, which resolves to the v3 API on `zod@3.x`. An `afterAllFilesWrite` hook in `lib/api-spec/orval.config.ts` rewrites those imports to `zod/v4`.
- **One Express app, two entry points.** `build.mjs` emits `dist/index.mjs` (ESM standalone listener) and `dist/app.cjs` (bare app, CommonJS) so the same routes serve local dev and Vercel functions. The Vercel one must be CJS or it throws `ERR_REQUIRE_ESM`.
- **Two hosting targets, one frontend.** Vercel runs the Express API as a function; Hostinger has no Node, so `deploy/hostinger/public_html/api/*.php` implements the same JSON contract. Building with `VITE_CONTENT_API=off` disables the content queries there and the site renders from its bundled fallbacks.

## SEO

- Every route ships a **prerendered HTML file** with its own title, description, canonical, OG/Twitter tags and JSON-LD, so crawlers and social scrapers never need to run JavaScript. `Seo.tsx` keeps the head correct after client-side navigation.
- Structured data is a single `@graph` per page: Organization/ProfessionalService + WebSite site-wide, then Service, FAQPage, BreadcrumbList, AboutPage/Person or ContactPage per route.
- FAQ copy lives once in `seo.ts` and feeds both the rendered accordion and the FAQPage schema, so they can never drift apart.
- `sitemap.xml` and `robots.txt` are generated at build time from `PAGES` — never hand-edit them.
- Images are WebP (4.1 MB of PNG became 194 KB), the hero is preloaded, fonts load non-blocking. Measured in production: FCP ~0.9 s, LCP ~1.4 s, CLS 0.

## Product

- Home, Services, Website Development, AI Chatbots & Agents, Industries, About, Contact
- Marketing sections: omnichannel channel explorer, chatbot feature grid, live metrics dashboard, integrations with brand-coloured logos, custom-agent highlight, trust commitments, client results, testimonials, FAQ accordion
- Working forms: enquiry form (name, company, email, **phone**, service, message) and newsletter sign-up, both delivered by email

## User preferences

- Keep the existing visual design, fonts, and background colours — new work must match the current theme, not replace it.
- Prefer real brand colours for third-party logos and channel icons.
- Prioritise content that builds trust: guarantees, security posture, measurable client outcomes, plain-language FAQs.

## Gotchas

- Port 5000 is taken by macOS AirPlay; use 5001 for the API locally.
- After editing `lib/api-spec/openapi.yaml`, run the codegen script — the generated client and Zod packages are committed.
- `SMTP_PASS` must be a Google App Password, never an account password.
- When you change site copy, update both `site-content.ts` and `content-fallbacks.ts`.
- Enquiries go to `priyanshumaity.tech@gmail.com`, `autoneural.official3011@gmail.com`, and `official@autoneural.in`. These are hardcoded as defaults in `mailer.ts` and in `deploy/hostinger/public_html/api/_shared.php` — change both.
- On Hostinger, File Manager hides dotfiles by default. If `.htaccess` is missing after an upload, every route except `/` returns 404.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
