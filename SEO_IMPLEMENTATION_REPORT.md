# NovaVerse Esports SEO implementation and acceptance

The production origin is `https://www.novaverseesports.in`. The code changes are in the local repository. The live audit measured the earlier deployment. Production release and first-party search verification remain owner actions.

## Acceptance

| Area | Status | Evidence or remaining dependency |
|---|---|---|
| Production DNS, TLS and canonical host | COMPLETE | HTTPS www returned 200 with valid TLS. Apex HTTPS and HTTP www redirect permanently and preserve paths and queries. |
| Single-hop apex HTTP redirect | OWNER_ACTION_REQUIRED | Vercel first upgrades HTTP on the apex and then redirects to www. Assess changes in the linked project without adding an app-level redirect loop. |
| Sitemap and robots | PARTIAL | The build served both native files with the correct content types and HTTP 200. All 17 sitemap URLs returned 200. Both endpoints returned 404 on the earlier live deployment. |
| Page metadata and social previews | PARTIAL | Verified unique titles and descriptions, absolute canonicals, Open Graph dimensions, Twitter cards and crawlable server HTML on nine landing and legal routes and eight articles. The square brand favicon and 1200 × 630 share image returned 200. Live previews need verification. |
| Private and preview indexing | PARTIAL | The preview host emitted noindex and its robots response omitted the sitemap. Admin routes have explicit noindex headers and metadata. Vercel preview aliases and authenticated admin workflows need live checks. |
| Rendering, content and links | PARTIAL | Native metadata and article markup are server-rendered. All existing public route paths are preserved. Placeholder links were removed. A headless Edge check confirmed the menu, blog filter, mocked form error and success, and homepage content with JavaScript disabled. Approved EWS copy, case studies, and current legal terms require owner review. |
| Structured data | PARTIAL | Local regression parsed 32 Organization, WebSite, WebPage, AboutPage, ContactPage, CollectionPage, Service, BlogPosting and BreadcrumbList JSON-LD nodes. The official code-snippet checks did not produce a confirmed result. Rerun the public tools against the released URLs. |
| Event/Video rich results and extra sitemaps | NOT_APPLICABLE | There are no public event detail pages with full event facts. The home video is a decorative background and there is no dedicated, indexable watch page. |
| Keyword research | PARTIAL | Qualitative public search evidence and a keyword map are included. Demand, location-specific positions and competition scores require authorized data. |
| Backlinks | OWNER_ACTION_REQUIRED | Prospects and tailored drafts are recorded. Referring-domain export, EWS confirmation and external outreach authorization are outstanding. |
| Google Search Console | OWNER_ACTION_REQUIRED | Verify domain ownership with the real TXT record, submit the live sitemap, inspect canonical URLs and request indexing where appropriate. |
| Bing and IndexNow | OWNER_ACTION_REQUIRED | Bing verification or authorized import, sitemap submission, and the live IndexNow key and first accepted batch are outstanding. The local key route returned the exact fixture under the canonical host and 404 on preview. A release or CMS operator runs the notification command. |
| Analytics | OWNER_ACTION_REQUIRED | Set the real production GA4 identifier after configuring the stream and reviewing the existing policy. The integration waits for opt-in and omits form fields. |
| Local search listing | OWNER_ACTION_REQUIRED | Confirm Business Profile eligibility before any listing. The audit found no verified business address or qualifying operating setup in the repository. |
| Actual indexing, selected canonicals and rankings | OWNER_ACTION_REQUIRED | Public search surfaced several brand URLs. Ownership reports are needed for engine-specific conclusions. |
| HTTP regression | COMPLETE | Local production-mode checks passed for 17 URLs, 17 internal link targets and 32 JSON-LD nodes, including browser-style and crawler user agents, trailing-slash normalization and real HTTP 404s. |
| CI | PARTIAL | The GitHub Actions workflow runs lint, build and the HTTP regression suite. Workflow execution and branch protection on the remote repository remain unverified. |
| Build and type checking | COMPLETE | `npm run lint`, `tsc --noEmit --incremental false` and `npm run build` passed. The final build also ran the Next.js type check. |
| Responsive and performance verification | PARTIAL | Browser tests covered seven landing routes at 390, 768 and 1440 pixels with no horizontal overflow or page errors. Edge selected the mobile video at the two narrower viewports and the desktop file at 1440 pixels. Live rerun and real-user field measurement follow release. Performance scores are below the brief’s target. |
| Production deployment | OWNER_ACTION_REQUIRED | The repo is linked to Vercel. No authenticated Vercel CLI session was found in the available environment. |

## Measurements

| Measurement | Earlier live deployment | Candidate build |
|---|---|---|
| `/robots.txt` and `/sitemap.xml` | Both 404 | Both 200 |
| Canonical metadata | Missing on sampled landing routes | Verified on 17 URLs |
| Browser/Googlebot/Bingbot home probe | 200/200/200 | 200/200/200 |
| Mobile Lighthouse scores (performance / accessibility / best practices / SEO) | 51 / 96 / 73 / 100 | 62 / 96 / 100 / 100 |
| Mobile LCP / TBT / CLS | 5.31 s / 888 ms / 0 | 1.55 s / 2,856 ms / 0 |
| Desktop Lighthouse scores (performance / accessibility / best practices / SEO) | 89 / 95 / 73 / 100 | 77 / 96 / 100 / 100 |
| Desktop LCP / TBT / CLS | 1.28 s / 25 ms / 0.0055 | 0.60 s / 340 ms / 0 |
| Mobile / desktop transferred bytes reported by Lighthouse | 8,678,980 / 8,736,927 | 2,378,840 / 5,857,546 |
| Hero asset size | 7,718,316 bytes | 1,879,127 bytes mobile / 5,244,803 bytes desktop, plus a 28,062-byte poster |
| Real-user Core Web Vitals | PageSpeed API request returned HTTP 429 | Pending post-release field data |

These are Lighthouse 13.7 lab observations. The candidate ran locally in Edge with the canonical host passed through a local proxy. The first candidate run measured mobile LCP at 5.74 s and attributed most of the observed delay to the heading’s render delay. After moving the hero entrance to CSS and removing hidden duplicate homepage markup, the final candidate measured 1.55 s mobile LCP. Total Blocking Time remained higher than the live samples. It measures blocking during load and cannot establish real-user INP. Network conditions, caching and scripts differed between the Vercel and local runs.

## Files and follow-up

- Crawl and metadata — `next.config.ts`, `src/lib/seo.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`, public page and layout files, and `src/components/SeoStructuredData.tsx`.
- Editorial and links — `src/app/blogs/[slug]/page.tsx`, `src/lib/data/content.ts`, `src/lib/editorial.ts`, `src/app/admin/actions.ts`, the blog components, navigation, footer and service cards.
- Performance and privacy — the root and admin layouts, `src/proxy.ts`, `src/components/Analytics.tsx`, the loading screen, custom cursor, hero component and public media/brand assets.
- Verification — `scripts/check-seo.mjs`, `scripts/indexnow.mjs`, the IndexNow route, `package.json`, `.gitignore` and `.github/workflows/seo.yml`. The existing CommonJS image crop script received a narrow lint annotation so the project-wide lint check passes.

Release and owner steps are in [Search engine setup](SEARCH_ENGINE_SETUP.md). See the [audit](SEO_AUDIT.md), [keyword map](SEO_KEYWORD_MAP.md), [editorial roadmap](SEO_CONTENT_ROADMAP.md) and [backlink strategy](BACKLINK_STRATEGY.md) for supporting evidence and decisions.
