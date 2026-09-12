# SEO Action Plan & Remediation Roadmap: Orbit Solution

**Target Domain**: `https://orbitsolution.site`  
**Generated**: September 12, 2026  
**Status**: All P0, P1, and P2 codebase issues **RESOLVED & VERIFIED**  

---

## Priority Matrix & Implementation Status

| Priority | Focus Area | Impact | Status | Verification Command |
| :--- | :--- | :--- | :---: | :--- |
| **P0 - Critical** | Title tags & Meta Descriptions | Search snippet CTR & relevance | ✅ **Fixed** | `python3 .agent/skills/seo/scripts/parse_html.py orbit/dist/index.html --url https://orbitsolution.site --json` |
| **P0 - Critical** | Canonical Link Tags | Duplicate content prevention | ✅ **Fixed** | Verified in `index.html` & `SEO.jsx` |
| **P0 - Critical** | Missing `robots.txt` | Crawler management & sitemap discovery | ✅ **Fixed** | File verified in `orbit/public/robots.txt` & `orbit/dist/robots.txt` |
| **P0 - Critical** | Missing `sitemap.xml` | Search engine indexing & crawl discovery | ✅ **Fixed** | File verified in `orbit/public/sitemap.xml` & `orbit/dist/sitemap.xml` |
| **P0 - Critical** | Broken links & Missing routes (`/privacy`, `/terms`, `404`) | Crawl dead-ends & user experience | ✅ **Fixed** | Routes created & verified in `App.jsx` |
| **P1 - High** | JSON-LD Structured Data | Rich results & entity knowledge graph | ✅ **Fixed** | `python3 .agent/skills/seo/scripts/validate_schema.py orbit/dist/index.html` |
| **P1 - High** | Render-blocking CSS `@import` | First Contentful Paint (FCP) & LCP | ✅ **Fixed** | Replaced with preconnected font link in `index.html` |
| **P1 - High** | Image Dimensions (CLS) | Cumulative Layout Shift stability | ✅ **Fixed** | Explicit `width` & `height` attributes on Navbar & Footer logos |
| **P2 - Medium** | AI Search Optimization (`llms.txt`) | GEO & Perplexity/ChatGPT citations | ✅ **Fixed** | `orbit/public/llms.txt` & `orbit/public/llms-full.txt` created |
| **P2 - Medium** | Portfolio Empty State | E-E-A-T & verified client proof | ✅ **Fixed** | 4 detailed case studies populated in `Portfolio.jsx` |
| **P2 - Medium** | Open Graph & Twitter Cards | Social media preview rendering | ✅ **Fixed** | Added full social tags in `index.html` & `SEO.jsx` |
| **P3 - Post-Deploy** | Google Search Console Submission | Live indexing trigger | ⏳ **Next Step** | Submit `https://orbitsolution.site/sitemap.xml` via GSC |
| **P3 - Post-Deploy** | Google Business Profile Verification | Local map pack rankings | ⏳ **Next Step** | Verify NAP (Name, Address, Phone) consistency with schema |

---

## Detailed Task Breakdown

### 1. P0 (Critical) — Immediate Search Engine Foundation [COMPLETED]
- [x] **Primary Meta Tags**:
  - Configured descriptive title: `Orbit Solution | Web Development & AI Automation Sri Lanka` (59 characters).
  - Wrote 152-character keyword-rich meta description.
  - Added robots indexation rules (`index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1`).
- [x] **Canonical Tagging**:
  - Added self-referencing canonical URL in `index.html`.
  - Built dynamic canonical resolution in `SEO.jsx` for all subpages.
- [x] **Crawler Configuration (`robots.txt`)**:
  - Configured user-agent access for Googlebot, Bingbot, and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Applebot-Extended, Google-Extended).
  - Added explicit sitemap pointer: `Sitemap: https://orbitsolution.site/sitemap.xml`.
- [x] **XML Sitemap (`sitemap.xml`)**:
  - Generated valid sitemap with all 8 core URLs and proper priorities (`/`, `/services`, `/pricing`, `/portfolio`, `/about`, `/contact`, `/privacy`, `/terms`).
- [x] **Route Resilience & Dead-End Elimination**:
  - Created `Privacy.jsx`, `Terms.jsx`, and `NotFound.jsx` (404 page with `noindex`).
  - Corrected service anchor IDs (`#ai-automation` instead of broken `#AI/Automation`).

### 2. P1 (High) — Technical Performance & Schema [COMPLETED]
- [x] **Structured Data (JSON-LD)**:
  - Added `Organization`, `LocalBusiness` (Sri Lanka NAP), and `WebSite` schema in `index.html`.
  - Added `Service` and `BreadcrumbList` schema in `Services.jsx`.
  - Added `AboutPage`, `CollectionPage`, `ItemList` (Pricing), and `ContactPage` schemas in respective page views.
  - Verified with `validate_schema.py` (0 errors, 0 warnings).
- [x] **Core Web Vitals Font Optimization**:
  - Removed render-blocking `@import` from `index.css`.
  - Implemented preconnected asynchronous Google Fonts in `index.html`.
- [x] **Cumulative Layout Shift (CLS) Fixes**:
  - Assigned explicit `width="56" height="56"` to Navbar logo and `width="44" height="44" loading="lazy"` to Footer logo.

### 3. P2 (Medium) — AI Search & Content Authority [COMPLETED]
- [x] **llms.txt & llms-full.txt**:
  - Published structured documentation compliant with `llmstxt.org` for Perplexity, Gemini, and ChatGPT citation engines.
- [x] **Portfolio & Case Study Enrichment**:
  - Replaced empty `projects = []` array with 4 complete case studies detailing problems, solutions, quantified business outcomes, and technologies.
- [x] **Social Meta Integration**:
  - Configured Open Graph and Twitter Card tags across all pages.

### 4. P3 (Low / Post-Deployment) — Operations Checklist [RECOMMENDED]
- [ ] **Deploy to Hosting**:
  - Run `npm run build` and deploy the `dist/` directory to Vercel, Netlify, or your cloud server.
- [ ] **Google Search Console**:
  - Verify property for `https://orbitsolution.site`.
  - Submit sitemap URL: `https://orbitsolution.site/sitemap.xml`.
  - Inspect URL for homepage to request instant indexing.
- [ ] **Google Business Profile**:
  - Ensure Google Business Profile address and telephone match the schema:
    - Address: Angulana Station Road, Laxapathiya, Moratuwa / Colombo 10400, Sri Lanka
    - Phone: +94 76 772 6096
- [ ] **Local Citations**:
  - Claim business directory listings (RainbowPages, LankaInformation, FindIt.lk) with matching NAP details.
