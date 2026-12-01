# Callacy Public Site — Full Codebase Analysis & Reference

> **Purpose:** Persistent architectural reference for the `callacy-public-site` repository (`https://callacy.com`). Use this document to quickly orient on project structure, routing, regionalization, build pipelines, Cloudflare edge functions, and maintenance workflows.

---

## 1. Project Overview & Tech Stack

**Callacy** (`callacy-public-site`) is the multi-region public marketing, documentation, SEO content, and interactive demo website for **Callacy AI** (an AI phone agent / virtual receptionist SaaS platform whose main application lives at `https://app.callacy.com`).

### Core Stack
| Layer | Technology |
| :--- | :--- |
| **Framework** | React `18.3.1` + TypeScript `5.6.3` |
| **Build Tool** | Vite `5.4.10` (`@vitejs/plugin-react`, `vite-plugin-image-optimizer`) |
| **Routing** | `wouter` `3.3.5` (client-side SPA routing, heavily code-split via `React.lazy`) |
| **Styling** | Tailwind CSS `3.4.15` (`tailwindcss-animate`, `@tailwindcss/typography`, `@tailwindcss/line-clamp`) |
| **UI Primitives** | Radix UI (`accordion`, `collapsible`, `label`, `scroll-area`, `select`, `tabs`, `toast`) |
| **Animations** | Framer Motion `11.11.17` (`LazyMotion` + `domAnimation`) & custom CSS keyframes |
| **Icons** | `lucide-react` `0.453.0`, `react-icons` `5.3.0` |
| **SEO / Head** | `react-helmet-async`, custom `useSEO()` hook, Cloudflare `HTMLRewriter`, build-time `prerender.mjs` |
| **Hosting & Edge** | Cloudflare Pages + Cloudflare Pages Functions (`functions/_middleware.ts`, `functions/api/*`) |
| **Image Pipeline** | `sharp` `0.34.5` + `svgo` `4.0.1` + `scripts/generate-webp.mjs` + `scripts/post-build.mjs` |
| **CI/CD** | GitHub Actions (`.github/workflows/main.yml` — Node 20 build verification on `main`/`master`) |

---

## 2. High-Level Architecture & Multi-Region Strategy

The site serves **5 geographic markets** from a single codebase and domain (`https://callacy.com`):

| Market | URL Prefix | HTML `lang` | Currency | Tax Note | Landing Component |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **United States (Default)** | `/` | `en-US` | USD (`$`) | `excl. taxes` | `src/pages/landing.tsx` |
| **Australia** | `/au` | `en-AU` | AUD (`A$`) | `excl. GST` | `src/pages/landing.tsx` (`countryConfig.au`) |
| **United Kingdom** | `/uk` | `en-GB` | GBP (`£`) | `excl. VAT` | `src/pages/uklanding.tsx` |
| **Canada** | `/ca` | `en-CA` | CAD (`C$`) | `excl. taxes` | `src/pages/calanding.tsx` |
| **New Zealand** | `/nz` | `en-NZ` | NZD (`NZ$`) | `excl. GST` | `src/pages/nzlanding.tsx` |

### How Regionalization Works
1. **Edge Geo-Redirect (`functions/_middleware.ts`)**: Uses Cloudflare's `request.cf.country` header to `302` redirect `/` to `/uk`, `/au`, `/nz`, or `/ca`, and enforces `?country=<code>` on `/pricing`.
2. **Centralized Pricing Config (`src/lib/country-pricing.ts`)**: Defines `COUNTRY_CONFIGS` containing per-country PAYG, Starter, and Professional monthly/annual pricing, overage rates, page titles, and meta descriptions.
3. **Regional Landing Data Packs (`src/countrydata/{ca,nz,uk}/`)**: Canada, New Zealand, and UK each have dedicated localized data files (`feature-section.data.ts`, `industriesSectionData.ts`, `productionSectionData.ts`, `workflowSectionData.ts`, `workflowsSectionData.ts`) consumed by `src/components/rlanding/*`.
4. **Regional Verticals**: US, AU, and UK each maintain dedicated industry and solution page directories (`usindustries/`, `industries/` [AU], `ukindustries/`, `ussolutions/`, `solutions/` [AU], `uksolutions/`).
5. **Runtime Locale Sync (`src/App.tsx`)**: `LangManager` updates `document.documentElement.lang` on every route change.

---

## 3. Directory & File Map

```text
Callacy/
├── index.html                      # Entry HTML: theme anti-flash, deferred GTM & Turnstile, LCP preload, critical CSS
├── package.json                    # Scripts: dev, generate-webp, prebuild, build, preview
├── vite.config.ts                  # Alias (@ -> ./src), image optimizer, manual Rollup vendor chunking
├── tailwind.config.ts              # Class-based dark mode, custom viz/deep/ink alpha tokens, fonts
├── tsconfig*.json                  # TypeScript project references (app + node)
├── BUNDLE_ANALYSIS_REPORT.md       # Historical bundle audit
├── PERFORMANCE_OPTIMIZATIONS.md    # Historical perf optimization log
├── .github/workflows/main.yml      # CI build check (Node 20)
│
├── functions/                      # Cloudflare Pages Functions (Edge Runtime)
│   ├── _middleware.ts              # Geo-redirects, HTMLRewriter SEO meta injection, dynamic API blog SSR-shell & sitemap injection
│   └── api/affiliate-apply.ts      # POST /api/affiliate-apply: magic-byte CV validation + HMAC-SHA256 forwarding
│
├── scripts/                        # Build & Asset Automation
│   ├── generate-webp.mjs           # Prebuild: sharp-based responsive WebP & industry card (480/900/nav) generator
│   ├── prerender.mjs               # Build: generates static dist/<route>/index.html files with per-route meta tags
│   ├── post-build.mjs              # Build: strips duplicate PNGs from dist/ where a .webp sibling exists
│   ├── generate-sitemap.js         # Generates public/sitemap.xml from static routes + blog/comparison files
│   └── create-us-content-list.ps1  # Helper PowerShell script for US content auditing
│
├── public/                         # Static assets, media, sitemaps, Cloudflare rules
│   ├── _headers                    # Security headers (strict CSP, HSTS, X-Frame-Options) + immutable asset caching
│   ├── _redirects                  # 301 SEO slug redirects + SPA fallback (/* /index.html 200)
│   ├── robots.txt                  # Search & AI crawler rules + regional sitemap index
│   ├── llms.txt                    # Comprehensive LLM-friendly product & architecture summary
│   ├── sitemap.xml, au/sitemap.xml # Static sitemaps (extended dynamically at edge by _middleware.ts)
│   ├── assets/, BlogPictures/, industries/, authors/, New/  # WebP/PNG/MP4/WebM/MPEG media
│
├── docs/
│   └── navbar-content-audit.csv    # Navigation content audit spreadsheet
│
└── src/
    ├── main.tsx                    # React root, HelmetProvider, ErrorBoundary, vite:preloadError chunk-recovery listener
    ├── App.tsx                     # Master router (~1,192 lines), lazy imports, global managers & overlays
    ├── index.css                   # Tailwind layers, CSS variables, dark-mode red bloom, mobile perf overrides (~2,560 lines)
    │
    ├── config/
    │   └── routes.ts               # Public route registry with sitemap priority & changefreq
    │
    ├── lib/                        # Core Utilities & Clients
    │   ├── api.ts                  # APP_BASE, APP_WS_BASE, APP_LOGIN, APP_SIGNUP constants
    │   ├── blogApi.ts              # Client for SEO Automation Blog API (region site keys, fetchers, types)
    │   ├── country-pricing.ts      # Regional pricing, currencies, tax notes, and route prefixes
    │   ├── seo.ts                  # useSEO() hook (meta tags, canonical, Product/AggregateRating JSON-LD)
    │   ├── containment.ts          # CSS containment style presets (layout/style/paint)
    │   └── utils.ts                # cn() class-merging utility (clsx + tailwind-merge)
    │
    ├── hooks/
    │   ├── use-live-voice.ts       # WebSocket real-time PCM16 microphone/playback voice demo hook
    │   ├── use-reduced-motion.ts   # Mobile / prefers-reduced-motion animation gating
    │   └── use-toast.ts            # Radix toast state manager
    │
    ├── data/                       # Static Content & Catalogues
    │   ├── areaCodes.ts            # US area code directory data
    │   ├── blog-posts.ts           # Hand-written blog catalogue metadata
    │   ├── case-studies.ts         # Customer case studies data
    │   ├── industry-guides.ts      # Industry guide metadata
    │   ├── testimonials.ts         # Customer testimonials
    │   └── industries/ (12 files)  # Structured data for vertical pages (dental, hvac, plumbing, vet, etc.)
    │
    ├── countrydata/                # Regional Landing Copy (ca/, nz/, uk/ — 5 files each)
    │
    ├── components/                 # Reusable & Feature Components
    │   ├── public-page-layout.tsx  # Standard wrapper (PublicHeader + main.pt-20 + PublicFooter + meta sync)
    │   ├── error-boundary.tsx      # React ErrorBoundary with automatic stale-chunk reload protection
    │   ├── Hero.tsx, HeroVisuals.tsx, conversation-demo.tsx, vibe-builder-widget-demo.tsx, ...
    │   ├── promo-popup.tsx, cookie-consent.tsx, demo-signup-modal.tsx
    │   ├── layout/                 # public-header.tsx, public-footer.tsx
    │   ├── landing/ (15 files)     # US/AU landing sections (DemoSection, ServiceShowcase, VoicePickerSection, FAQ, Pricing, etc.)
    │   ├── rlanding/ (7 files)     # Regional (UK/CA/NZ) landing sections
    │   ├── blog/ (11 files)        # BlogHero, BlogArticleSidebar, TableOfContents, VoiceDemo, ExploreAISummary, etc.
    │   ├── chat/ (3 files)         # Offline FAQ chatbot widget, synonym retrieval engine, knowledge base
    │   ├── how-it-works/ (7 files) # Interactive workflow timeline & graphics
    │   ├── Industry/, Solution/, comparison/, case-studies/, resources/
    │   └── ui/ (13 files)          # shadcn/Radix UI primitives
    │
    └── pages/                      # Route Views (all lazy-loaded in App.tsx)
        ├── (50 top-level pages)    # landing, calanding, uklanding, nzlanding, pricing, about, contact, affiliates, docs, legal, area-code, etc.
        ├── blog/ (181 files)       # Hand-written TSX blog posts + api-blog-post.tsx (dynamic API renderer)
        ├── comparisonblogs/ (26)   # Competitor comparison pages (callacy-vs-smith-ai, callacy-vs-dialzara, etc.)
        ├── alternatives/           # Dynamic /alternative/:slug template + data
        ├── case-studies/ (6)       # Individual customer case study pages
        ├── trending-articles/ (2)  # Topical/trending landing articles
        ├── industries/ (29)        # AU industry vertical pages
        ├── usindustries/ (25)      # US industry vertical pages
        ├── ukindustries/ (29)      # UK industry vertical pages
        ├── solutions/ (23)         # AU solution vertical pages
        ├── ussolutions/ (24)       # US solution vertical pages
        └── uksolutions/ (24)       # UK solution vertical pages
```

---

## 4. Routing & Global App Lifecycle (`src/main.tsx` & `src/App.tsx`)

### Startup & Error Recovery (`src/main.tsx`)
- Lazily loads `App.tsx` inside `<HelmetProvider>`, `<ErrorBoundary>`, and `<Suspense>`.
- Listens to `window.addEventListener("vite:preloadError", ...)` to automatically trigger `reloadForChunkError()` when a user hits a stale hashed chunk after a new deploy.
- `ErrorBoundary` (`src/components/error-boundary.tsx`) is keyed by `location` in `App.tsx` so navigating away recovers automatically, and guards auto-reloads with a 10-second `sessionStorage` window (`callacy:chunk-reloaded-at`) to prevent reload loops.

### Global Route-Aware Managers in `App.tsx`
Every route renders alongside these global controllers:
1. **`BloomManager`**: Toggles `no-site-bloom` on `<html>` for `/blog` and `/industries` routes (all regions) to suppress the site-wide dark-mode red background glow where pages supply their own backdrop or need clean reading contrast.
2. **`CanonicalManager`**: Updates `<link rel="canonical">` to `https://callacy.com${location}` on navigation.
3. **`ScrollToTop`**: Instant scroll to `(0, 0)` on route transitions.
4. **`LangManager`**: Syncs `<html lang="...">` (`en-AU`, `en-GB`, `en-NZ`, `en-CA`, or `en-US`).
5. **Lazy Global Overlays**: `PromoPopupController`, `CookieConsentBanner`, `ChatWidget`, and `DeferredToaster` (mounted after 2s or first user interaction).

### Route Matching Order
1. Core regional landing, pricing, how-it-works, comparison, and static pages (`/`, `/uk`, `/au`, `/nz`, `/ca`, `/pricing`, `/affiliates`, `/case-studies/*`, etc.).
2. Solutions & Industries verticals for US (`/solutions/*`, `/industries/*`), AU (`/au/solutions/*`, `/au/industries/*`), and UK (`/uk/solutions/*`, `/uk/industries/*`).
3. Area Code directory (`/area-code` and `/area-code/:code`).
4. Hand-written blog posts (`/blog/*` and `/au/blog/*`).
5. **Catch-all Dynamic SEO API Blogs** (`ApiBlogPost` for all `BLOG_REGIONS`: `""`, `au`, `ca`, `nz`, `uk`) — placed **after** hand-written routes so custom TSX posts take precedence.
6. Fallback `<NotFound />` component (region-aware links for `/au` vs `/`).

---

## 5. Core Features & Subsystems

### A. Real-Time Browser Voice Demo (`src/hooks/use-live-voice.ts`)
- Connects via WebSocket to `wss://app.callacy.com` (`APP_WS_BASE`).
- Captures browser microphone audio via `AudioContext` + `ScriptProcessorNode`, resamples to **16kHz PCM16** (base64-encoded) for upstream transmission.
- Decodes downstream **24kHz PCM16** base64 chunks into queued `AudioBufferSourceNode` playback.
- Buffers incoming AI audio until microphone permission is granted so the AI doesn't speak over the permission prompt.
- Used across the Hero, `conversation-demo.tsx`, `VoicePickerSection.tsx`, and `vibe-builder-widget-demo.tsx` (custom demo agent builder).

### B. Offline On-Site AI Assistant (`src/components/chat/`)
- **Zero-network, synchronous retrieval engine** (`chatbot-engine.ts` + `chatbot-knowledge.ts` + `chat-widget.tsx`).
- Normalizes queries, removes stopwords, expands terms via a domain synonym map (e.g., `cheap -> price/pricing/cost`, `tradies -> trades/tradie`), and scores against static KB entries.
- Region-aware: injects regional pricing responses (`REGION_PRICING_ENTRY`) and returns clickable internal links + quick-reply suggestion chips.

### C. Hybrid Blog & SEO Automation Engine
The site combines two blog sources seamlessly:
1. **Static Hand-Written TSX Articles** (`src/pages/blog/` — 181 files): Custom layouts using `src/components/blog/*` (`BlogHero`, `TableOfContents`, `useTocAutoScroll`, `VoiceDemo`, `ExploreAISummary`, `SharePost`).
2. **Dynamic SEO Automation API** (`src/lib/blogApi.ts` + `src/pages/blog/api-blog-post.tsx`):
   - Fetches published articles from `${VITE_BLOG_API_BASE || "https://app.callacy.com"}/api/seo/v1/blogs` using public per-region site keys (`BLOG_SITE_KEYS`).
   - At the edge (`functions/_middleware.ts`), requests to `/blog`, `/au/blog`, `/uk/blog`, `/ca/blog`, `/nz/blog`, their `:slug` pages, and regional `sitemap.xml` files dynamically fetch live API articles and inject crawlable HTML (`<main>` + `<title>` + meta tags + sitemap `<url>` entries) via `HTMLRewriter` before React hydrates.

### D. Affiliate Application Intake (`functions/api/affiliate-apply.ts`)
- Same-origin `POST /api/affiliate-apply` endpoint accepting `multipart/form-data`.
- Validates optional CV uploads (≤ 10 MB, `.pdf`/`.doc`/`.docx`) using **binary magic-byte sniffing** (`%PDF-`, OLE header, ZIP header) rather than trusting client MIME types.
- Signs the JSON payload with `HMAC-SHA256("${timestamp}.${sha256(body)}", AFFILIATE_INGEST_SECRET)` and forwards to `https://affiliate.callacy.com/api/affiliate/applications/intake`.
- Fails closed (`503`) if `AFFILIATE_INGEST_SECRET` is unset.

---

## 6. Build Pipeline, Edge Config & Performance

### Build Pipeline (`npm run build`)
Executing `npm run build` runs 5 sequential steps:
1. **`prebuild` (`node scripts/generate-webp.mjs`)**: Uses `sharp` to generate display-sized WebP variants (`RESIZE_TASKS`), responsive 3:4 & 4:3 industry card crops (`-480.webp`, `-900.webp`, `-nav.webp`), and converts remaining PNG/JPG assets in `public/` to WebP.
2. **`tsc -b`**: Full TypeScript type-check across project references.
3. **`vite build`**: Bundles with `esnext` target, `esbuild` minification, CSS code splitting, `ViteImageOptimizer`, and manual vendor chunks (`vendor-react`, `vendor-motion`, `vendor-router`, `vendor-helmet`, `vendor-icons`, `vendor-react-icons`, `vendor-radix`). *Note: `components/landing/` is intentionally excluded from manual chunking to preserve `React.lazy()` below-the-fold splitting.*
4. **`node scripts/prerender.mjs`**: Writes per-route `dist/<route>/index.html` files with baked-in `<title>`, `<meta name="description">`, `og:*`, and `<link rel="canonical">`.
5. **`node scripts/post-build.mjs`**: Deletes `.png` files from `dist/` whenever a `.webp` sibling exists to slim deployment size.

### Security & Caching (`public/_headers` & `public/_redirects`)
- **Strict CSP** in `_headers` allowing Cloudflare Turnstile/Insights, GTM/GA4/Google Ads, Meta Pixel, YouTube embeds, Google Fonts, `app.callacy.com` (`https` + `wss`), `ipapi.co`, and SEO automation APIs.
- **Immutable 1-year caching** for `/assets/*`, `/*.js`, `/*.css`; `no-cache` for HTML shells.
- **`_redirects`** manages 12 permanent `301` SEO slug redirects and the `/* /index.html 200` SPA fallback.

### Frontend Performance Techniques
- **Theme Anti-Flash**: Inline `<script>` in `index.html` applies `.dark` from `localStorage['callacy-theme']` before first paint.
- **Deferred Third-Party Scripts**: GTM (`GTM-M4ZVW4Q7`) and Cloudflare Turnstile only load on first user interaction or after a 9-second fallback timeout.
- **LCP Optimization**: Desktop preload for `/whitebg.webp` (`fetchpriority="high"`), inline critical CSS in `index.html`, non-blocking Google Fonts stylesheet (`Manrope` & `Space Grotesk`).
- **Rendering Containment**: `.cv-auto` (`content-visibility: auto; contain-intrinsic-size: auto 700px`), `src/lib/containment.ts`, and mobile (`max-width: 768px`) animation/blur downgrades in `src/index.css`.

---

## 7. Styling & Theming System

- **Dark Mode**: Class-based (`darkMode: ["class"]` in `tailwind.config.ts`), persisted in `localStorage` under `callacy-theme`.
- **Design Tokens**:
  - Standard semantic CSS variables (`--background`, `--foreground`, `--primary`, `--card`, `--border`, etc.) defined in `src/index.css`.
  - Brand palette mapped to Tailwind `red` (`brand: colors.red`).
  - Alpha-capable visualization tokens: `viz`, `deep`, `ink` (`rgb(var(--viz-rgb) / <alpha-value>)`) for translucent call UI effects.
- **Fonts**: `Manrope` (`--font-sans`) and `Space Grotesk` (`--font-display`).

---

## 8. External Services & Environment Variables

| Variable / Endpoint | Scope | Purpose |
| :--- | :--- | :--- |
| `VITE_BLOG_API_BASE` | Frontend (optional) | Overrides default `https://app.callacy.com` for SEO blog API |
| `AFFILIATE_INGEST_SECRET` | Cloudflare Pages Env | Server-side HMAC-SHA256 secret for `/api/affiliate-apply` |
| `https://app.callacy.com` / `wss://app.callacy.com` | Runtime | Auth (`/login`, `/signup`), live voice demo WebSocket, SEO blog API |
| `https://affiliate.callacy.com` | Edge Function | Upstream affiliate application intake queue |
| `GTM-M4ZVW4Q7` | `index.html` | Google Tag Manager container |
| Cloudflare Turnstile | `index.html` | Bot protection on public forms |

---

## 9. Known Technical Debt, Quirks & Maintenance Notes

Keep these in mind when modifying or refactoring the codebase:

1. **Fragmented Route & Meta Registries**: Route metadata is currently duplicated across **4 places**:
   - `src/App.tsx` (actual SPA routes)
   - `functions/_middleware.ts` (`ROUTE_META` map for edge HTMLRewriter)
   - `scripts/prerender.mjs` (`routes` array for build-time static HTML)
   - `src/config/routes.ts` & `scripts/generate-sitemap.js` (sitemap entries)
   *Adding a new page requires updating `App.tsx` and, for full SEO parity, `_middleware.ts` / `prerender.mjs` / sitemaps.*
2. **Route Typos & Duplicates in `src/App.tsx`**:
   - Typo route: `/bsalog/automated-vehicle-lockout-dispatch-ai` (line 1076)
   - Duplicate routes: `/comparison/callacy-vs-dialzara` (lines 698 & 723) and `/au/blog/ai-receptionist-medical-clinics-australia` (lines 1016 & 1158)
   - Typo industry path: `/au/industries/automative` alongside `/au/industries/automotive` (also present in `prerender.mjs` and `/industries/resturant` in `prerender.mjs` vs `/industries/restaurants` in `App.tsx`)
3. **Duplicated Live Voice Hook**: As noted in `src/hooks/use-live-voice.ts`, the WebSocket audio hook is still inlined separately in `conversation-demo.tsx`, `rlanding/conversation-demo.tsx`, `Hero.tsx`, and `rlanding/Hero.tsx` — consolidate these onto `use-live-voice.ts` when refactoring.
4. **Stray Assets & Build Artifacts in Repo**:
   - Two PNG files sit directly in `src/` (`how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook*.png`).
   - `dist/` and `*.tsbuildinfo` are tracked in the repo; avoid accidentally committing stale build outputs unless intentional for deployment.
5. **Retired Industry Guides**: `/guide` and `/guides/:industry/:blog` are commented out in `src/App.tsx` (lines 954–958) while their page files remain in `src/pages/` for potential revival.
6. **Large Monolithic Files**: `src/App.tsx` (~1,192 lines) and `src/index.css` (~2,560 lines) are prime candidates for modularization (e.g., splitting route tables by region/feature).

---

## 10. Quick Reference: Common Developer Tasks

### Run Locally
```bash
npm install
npm run dev          # Starts Vite dev server at http://localhost:5173
```
*(Note: Cloudflare Pages Functions in `functions/` do not execute under plain `vite`; use `wrangler pages dev` to test geo-redirects, `_middleware.ts`, or `/api/affiliate-apply` locally.)*

### Production Build & Preview
```bash
npm run build        # WebP gen -> tsc -> vite build -> prerender -> PNG cleanup
npm run preview      # Preview dist/ locally
```

### Add a New Hand-Written Blog Post
1. Create `src/pages/blog/<slug>.tsx` using components from `src/components/blog/`.
2. Add WebP imagery to `public/BlogPictures/` (or add PNG/JPG and run `npm run generate-webp`).
3. Register the lazy import & `<Route>` in `src/App.tsx` (before the `BLOG_REGIONS` catch-all).
4. Add metadata to `src/data/blog-posts.ts`, `functions/_middleware.ts` (`ROUTE_META`), `scripts/prerender.mjs`, and `src/config/routes.ts`.

### Update Regional Pricing
- Edit `src/lib/country-pricing.ts` (`COUNTRY_CONFIGS`) — updates both landing pages and `/pricing` across all 5 regions.
- Also update `REGION_PRICING_ENTRY` in `src/components/chat/chatbot-knowledge.ts` if pricing numbers change so the offline chatbot stays accurate.
