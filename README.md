# atelier

**A fast, editorial portfolio site for an architecture and interiors studio, built on Next.js 16 and React 19 with Sanity as a headless CMS, and updated within seconds of an editor clicking Publish.**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Sanity](https://img.shields.io/badge/Sanity-headless%20CMS-F03E2F?logo=sanity&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-animations-FFF312?logo=framer&logoColor=black)
![Turbopack](https://img.shields.io/badge/Turbopack-bundler-000000?logo=vercel&logoColor=white)

`atelier` is the production website for **Atelier X Architects**, a studio working across residential, corporate, and retail projects. It is a photo-heavy site where the photographs carry the page, so the engineering goal was simple to state and hard to hit: **feel like a print monograph and load like a static site, while staying fully editable by non-developers.**

The site's content (projects, galleries, hero slides, press, research papers, testimonials, and contact details) lives in Sanity. Pages are prerendered and cached with Next 16 Cache Components, and a signed Sanity webhook invalidates that cache on publish.

---

## Highlights

- **Headless CMS with instant publish**: a single GROQ query feeds the whole site, the result is cached under one tag, and a signature-verified webhook expires it. Editors see changes on their next reload, with no redeploy.
- **Static-first rendering**: every project page is prerendered via `generateStaticParams`. Projects added later render on first visit behind a `<Suspense>` placeholder and are then cached.
- **Editor-controlled art direction**: Sanity crops and focal-point hotspots are translated into cropped CDN URLs, correct post-crop dimensions, and CSS `object-position`, so thumbnails and slides keep the subject in frame.
- **Image pipeline tuned for galleries**: a custom `next/image` loader hands resizing and format negotiation (AVIF/WebP) to Sanity's global image CDN, which skips the cold-start cost of Next's optimizer.
- **Full-screen lightbox**: keyboard (← → Esc), swipe, click-half navigation, and thumbnails. Neighbour preloading and a blur-up from the already-cached thumbnail make the transitions feel instant. It renders through a portal to escape stacking contexts.
- **Signature interactions**: a "window" page loader that frames the real page behind it, a two-layer spring cursor with contextual labels and press-preview cards, an autoplaying hero slider, a live studio-time clock in the footer, and lazy-loaded video that only downloads near the viewport.
- **Accessibility and restraint**: honours `prefers-reduced-motion` in both CSS and JS, the custom cursor only activates on fine pointers, the loader shows once per session, and markup is semantic (`dl`, `fieldset`, `aria-pressed`, `aria-busy`).
- **Lean JS**: Motion is loaded through `LazyMotion` with `strict` mode, so a stray full `motion.*` import fails the build instead of quietly adding weight.

---

## Architecture

```mermaid
flowchart LR
    E[Editor] -- Publish --> S[(Sanity Content Lake)]
    S -- "signed webhook" --> RV["/api/revalidate<br/>verify HMAC · revalidateTag"]
    RV -. "expire 'sanity' tag" .-> C

    subgraph Next["Next.js 16 (App Router · Cache Components)"]
        direction TB
        Q["content.ts<br/>'use cache' · cacheTag('sanity')<br/>one GROQ query → typed models"] --> C[(Next cache)]
        C --> P1["/ (home)"]
        C --> P2["/projects"]
        C --> P3["/projects/[slug]<br/>prerendered"]
        C --> P4["/media-research"]
        C --> P5["/about · /contact"]
    end

    S -- "GROQ (published perspective)" --> Q
    V[Visitor] --> Next
    V -- "images via custom loader" --> CDN[Sanity Image CDN<br/>AVIF / WebP]
```

**Content flow:** `SITE_CONTENT_QUERY` (GROQ) → `getSiteContent()` shapes raw documents into typed `Project`, `Slide`, `Press`, `Paper`, `Testimonial`, and `Contact` models (dropping projects without a cover, de-duplicating gallery photos, resolving references by slug) → Server Components read from the cache through small accessors such as `getProjects()` and `getProject(slug)`.

---

## Key engineering decisions

**One query, one cache entry.** The dataset is a few dozen documents, so the site fetches everything in a single GROQ request and caches it under one tag. This is simpler than per-page queries, makes invalidation trivial (one `revalidateTag`), and means navigation never waits on the CMS.

**Webhook-driven freshness, with a safety net.** Production content is revalidated on publish and also hourly in case a webhook is missed. The webhook expires the tag immediately (`expire: 0`) instead of serving stale-once, so editors see their change on the first reload. Development uses a near-zero revalidate window.

**Read from the API, not Sanity's CDN.** The client uses `useCdn: false` deliberately. The publish webhook fires *before* Sanity's CDN updates, so reading from the CDN could re-cache stale content right after invalidation. Next's cache already provides the edge caching.

**Hand image work to the image CDN.** Gallery photos initially lagged on the first request through Next's optimizer. A custom loader (`fit=max`, `auto=format`, width/quality passthrough) serves resized, format-negotiated images from Sanity's global cache instead. `remotePatterns` is locked to this project's asset path.

**Crops and hotspots computed server-side.** Editor crops are applied in the URL, dimensions are recomputed post-crop (so layout boxes are correct before the image loads), and the hotspot is re-projected into the cropped frame as `object-position`.

**Animations that cannot jank.** The loader animates only `transform` and `opacity` on the compositor thread, so hydration and image decoding cannot make it stutter. It always exits on a timer (never waiting on an animation callback) and caps waiting for `load` at 4.5s. An inline pre-paint script reads `sessionStorage` so returning visitors never see a flash of the loader.

**Long-lived static caching.** Site-owned assets under `/work`, `/brand`, and `/about` get 30-day `Cache-Control` with `stale-while-revalidate`, and optimized images get a 30-day minimum TTL.

---

## Pages

| Route | What it shows |
|---|---|
| `/` | Hero slider (editor-picked projects), about, manifesto, featured projects, media and research, testimonials, contact strip |
| `/projects` | Filterable grid by category (Residential, Corporate, Retail) |
| `/projects/[slug]` | Project facts, description, photo gallery with lightbox, "next project" link, per-project Open Graph image |
| `/media-research` | Press features and published research, with cursor preview cards |
| `/about` | Studio story and founder |
| `/contact` | Separate enquiry forms for clients and for jobs/collaborations |
| `POST /api/revalidate` | Sanity webhook endpoint (HMAC-verified) |

---

## Quickstart

```bash
npm install
npm run dev        # http://localhost:3000
```

The Sanity project ID and dataset are public identifiers with defaults in `src/sanity/client.ts`, and only published content is read, so no token is needed to run locally. Optional environment variables:

| Variable | Purpose |
|---|---|
| `SANITY_PROJECT_ID` / `SANITY_DATASET` | Point at a different Sanity project or dataset |
| `SANITY_REVALIDATE_SECRET` | Shared secret for the publish webhook (required for `/api/revalidate`) |

To enable instant publishing, create a webhook in sanity.io/manage that POSTs to `https://<your-domain>/api/revalidate` with the same secret.

```bash
npm run build && npm start   # production build
npm run lint
```

---

## Project structure

```text
src/
  app/
    layout.tsx              Fonts, pre-paint loader script, global chrome (cursor, loader, nav, footer)
    page.tsx                Home (Server Component)
    projects/               Grid + [slug] prerendered detail pages
    media-research/ about/ contact/
    api/revalidate/route.ts Signed Sanity webhook → revalidateTag
  sanity/
    client.ts               Sanity client and image URL builder
    queries.ts              The single GROQ query
    content.ts              Cached fetch + shaping into typed models
    image-loader.ts         next/image loader for Sanity's image CDN
    types.ts                Site-wide content types
  components/               Loader, Cursor, HeroSlider, Lightbox, ProjectGallery, LazyVideo, ...
  lib/motion.ts             Shared easing curves (one motion signature site-wide)
next.config.ts              Cache Components, image formats/TTL, cache headers, Turbopack
```

---

## Roadmap

- **Server-side contact forms.** Both forms currently compose a pre-filled `mailto:` message for the visitor's email client. The next step is a hosted email service behind a Server Action.
- **Version the Sanity Studio schema** alongside the site (the Studio lives outside this repo today).
- **Retire the pre-CMS content** in `src/data/` and `public/work/`, kept from before the Sanity migration.
- **Fill in social links**, which currently render as placeholders until they are set in Site Settings.
- **Automated checks**: Lighthouse CI budgets and Playwright smoke tests for the lightbox, filters, and webhook route.
