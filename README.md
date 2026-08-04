# Krish Mittal — Luxury Photography & Cinematography Website

A cinematic Next.js portfolio site for Krish Mittal: wedding photography and films, brand/product
shoots, and content creation. Built from the project PRD/TRD with a black / warm-ivory / beige /
gold design system and Playfair Display + Montserrat typography.

## Tech Stack

- **Framework:** Next.js 15 (App Router, TypeScript, `src/` directory)
- **Styling:** Tailwind CSS v4 (CSS-based `@theme`, no `tailwind.config.ts`)
- **Fonts:** Playfair Display + Montserrat, self-hosted via `@fontsource/*`
  (not `next/font/google` — see [Fonts](#fonts) below)
- **Animation:** Framer Motion, GSAP (installed, ready to use in sections)
- **Forms:** react-hook-form + zod (`@hookform/resolvers`)
- **Media:** Cloudinary (`cloudinary`, `next-cloudinary`) for image/video hosting
- **Hosting target:** Vercel

## Getting Started

Requires Node.js 20+ (built and tested on Node 22.22.2 / npm 10.9.7).

```bash
npm install
npm run dev       # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start       # serve the production build locally
npm run lint         # ESLint
```

## Folder Structure

```
krish-mittal/
├── src/
│   ├── app/                     # Next.js App Router routes
│   │   ├── (marketing)/         # Public marketing pages, grouped (no URL segment)
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   ├── films/
│   │   │   ├── portfolio/
│   │   │   │   └── [category]/  # Dynamic portfolio category pages
│   │   │   └── testimonials/
│   │   ├── api/contact/         # Contact form API route
│   │   ├── layout.tsx           # Root layout — fonts, header/footer, base metadata
│   │   ├── page.tsx             # Home page
│   │   ├── globals.css          # Design tokens + global styles (Tailwind v4 @theme)
│   │   ├── sitemap.ts           # Dynamic sitemap.xml
│   │   └── robots.ts            # robots.txt
│   ├── components/
│   │   ├── ui/                  # Button, Container, SectionHeading — design primitives
│   │   ├── layout/               # SiteHeader, SiteFooter
│   │   └── forms/                # ContactForm (client component)
│   ├── sections/                 # Page-section components, grouped by page (home/, about/, ...)
│   ├── lib/                       # site-config.ts (nav/categories/services/contact),
│   │                              # seo.ts (metadata + JSON-LD helper), utils.ts (cn())
│   ├── types/                     # Shared TypeScript types (MediaAsset, Testimonial, etc.)
│   └── hooks/                     # (empty — add scroll/animation hooks here as needed)
├── public/
│   ├── images/{wedding,haldi,mehndi,cocktail,reception,prewedding,products,fashion,team,logos,branding}/
│   ├── videos/{wedding,commercial,reels,hero}/
│   ├── icons/
│   └── fonts/                     # reserved; fonts currently ship via @fontsource in node_modules
├── content/                        # reserved for structured content (e.g. testimonials JSON/MDX)
├── styles/                         # reserved for any non-Tailwind global stylesheets
└── docs/                           # reserved for internal project docs
```

## Design System

Defined in `src/app/globals.css` as CSS custom properties, then mapped into Tailwind's `@theme`
so they're usable as utility classes (`bg-ink`, `text-gold`, `bg-beige/40`, etc.):

| Token | Value | Use |
|---|---|---|
| `--ink` | `#0b0b0a` | Near-black — primary text, dark sections |
| `--paper` | `#faf8f4` | Warm ivory — page background |
| `--beige` | `#e9dfd0` | Warm beige — alternate section background |
| `--stone` | `#cbc7bd` | Light warm gray |
| `--gold` | `#b08d57` | Accent — CTAs, hover states, dividers |
| `--gold-soft` | `#d9c8a4` | Low-intensity gold — hairlines |

Type: `--display-font` (Playfair Display, headings) and `--body-font` (Montserrat, body).
Spacing follows an 8-point grid (`--space-1` … `--space-16`). Motion utilities: `.curtain`
(page/section reveal), `.hairline` (gold divider), and a shared `--ease-cinematic` easing curve.
Reduced-motion is respected globally via `prefers-reduced-motion`.

### Fonts

This environment's sandbox network can't reach `fonts.googleapis.com`, so the site uses
`@fontsource/playfair-display` and `@fontsource/montserrat` (self-hosted, npm-distributed font
files) instead of `next/font/google`. This is a deliberate, permanent choice — not a workaround to
revert later — since self-hosting avoids a Google Fonts request on every page load and keeps
Lighthouse scores higher. If you'd rather use `next/font/google`, it's a straightforward swap in
`src/app/layout.tsx`, but only do so if the deploy target can reach Google's font CDN.

## Environment Variables

No environment variables are required to run the site as scaffolded — the contact form currently
logs submissions server-side (see `src/app/api/contact/route.ts`). Before going live, wire up real
delivery and add:

```bash
# .env.local (create this file — it's gitignored by default)

# Cloudinary — required for the /admin photo uploader and for real photos to
# appear on /portfolio and the homepage gallery. Without these, both fall back
# to placeholder blocks and the site still builds and runs fine.
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Admin login — required to use /admin at all. Pick a strong password and a
# long random secret (e.g. `openssl rand -hex 32`). Without these, /admin/login
# will return a clear "not configured" error instead of a silent failure.
ADMIN_PASSWORD=
ADMIN_SESSION_SECRET=

# Contact form delivery (pick one and wire it into src/app/api/contact/route.ts)
RESEND_API_KEY=
# or
SENDGRID_API_KEY=
CONTACT_TO_EMAIL=

# Site URL (used in metadata, sitemap, JSON-LD — update src/lib/site-config.ts `url` too)
NEXT_PUBLIC_SITE_URL=https://www.krishmittal.com
```

`src/lib/site-config.ts` also hardcodes placeholder contact details (WhatsApp number, phone,
email, Instagram, Maps link, site URL) — update these before launch.

## Media Admin (`/admin`)

Krish can upload both photos and videos directly from the browser — no code changes or
redeploy needed.

- **Sign in** at `/admin/login` with the password set in `ADMIN_PASSWORD`.
- **Upload**: toggle between Photos and Films, pick a category, and choose one or more files.
  Photos go to Cloudinary under `photos/<category>/`; videos go under `videos/<filmCategory>/`.
- **Delete**: hover any existing item in the dashboard grid to remove it.
- **Where uploads show up**:
  - Photos → the matching `/portfolio/<category>` page and the homepage's "Recent Work" gallery.
  - Videos → the matching category section on `/films` and the homepage's "Featured Film" (most
    recent upload across all film categories).
  - All of these read directly from Cloudinary and revalidate every 5 minutes (ISR), so a new
    upload appears on the live site shortly after — no rebuild required.

**Upload architecture — direct signed uploads, not through our server.** The browser doesn't send
files to our Next.js server at all. Instead: the dashboard asks `/api/admin/upload-signature` for
a short-lived signed signature (folder + timestamp, signed with `CLOUDINARY_API_SECRET` — the
secret itself never reaches the browser), then uploads the file straight to Cloudinary's API using
that signature. This matters most for video: serverless functions (Vercel included) cap request
body size, so routing large video files through our own API route would fail past a few MB. Direct
signed upload has no such limit — bounded only by your Cloudinary plan (dashboard enforces 15MB
for photos and 300MB for video client-side as a sanity check, but Cloudinary's own plan limits are
the real ceiling — check your plan if a video is rejected).

**How access is protected:** `/admin/*` and `/api/admin/*` are gated by `src/middleware.ts`,
which checks for a signed, expiring session cookie (HMAC-signed via Web Crypto, no external auth
library). Logging in exchanges `ADMIN_PASSWORD` for that cookie; sessions last 12 hours. This is
intentionally simple — a single shared password for one admin user — rather than a full
multi-user auth system, since only Krish needs access. If that changes, swap in a proper auth
provider (e.g. Clerk, Auth.js) rather than extending this. The signature endpoint also validates
the requested folder against a strict pattern (`photos/<slug>` or `videos/<slug>` only), so a
signed-in session can't be used to write outside those two trees.

**If `ADMIN_PASSWORD`/`ADMIN_SESSION_SECRET` or the Cloudinary vars aren't set**, `/admin` and its
API routes return a clear "not configured" error instead of failing silently or insecurely — and
the public site keeps working normally with placeholder galleries/film cards in the meantime.

**Note on this environment:** the actual browser-to-Cloudinary upload couldn't be tested
end-to-end from this sandbox (its network egress doesn't reach `api.cloudinary.com`, and there's
no real browser here to run the client-side upload code). Everything else was tested directly
against the running production server: auth gating on every `/admin` and `/api/admin/*` route,
login/logout, the signature endpoint's folder validation (path traversal, invalid categories, and
disallowed top-level folders all correctly rejected) and its real signature output once fed fake-
but-present Cloudinary credentials, and the "not configured" error paths when credentials are
absent. Once real Cloudinary credentials are set on your host, do one live test upload of each
type (photo and video) to confirm the full path before handing this off to Krish.



1. Push this repo to GitHub/GitLab/Bitbucket.
2. In Vercel, **Add New Project** → import the repo → framework preset auto-detects **Next.js**.
3. Add the environment variables above under **Project Settings → Environment Variables**
   (set for Production, Preview, and Development as appropriate).
4. Deploy. Vercel builds with `next build` and serves via its edge network automatically —
   no custom build command needed.
5. Point your domain (e.g. `krishmittal.com`) at the Vercel project under
   **Project Settings → Domains**, then update `NEXT_PUBLIC_SITE_URL` and
   `src/lib/site-config.ts` → `url` to match.
6. Re-run Lighthouse against the production URL and confirm Performance / Accessibility / SEO /
   Best Practices are all >95 per the PRD's non-functional requirements.

## Media Fallback (before Cloudinary is configured)

The site isn't deployed yet and Cloudinary isn't connected, so as a stand-in for now, `wedding`
and `haldi` show **real photos** from Krish's own archive (pulled from his Google Drive, resized
for web) instead of empty placeholder blocks:

- `public/images/wedding/wedding-001.jpg` through `wedding-008.jpg` (8 photos)
- `public/images/haldi/haldi-001.jpg` (1 photo)

This is wired through `src/lib/local-media.ts`, which both the homepage gallery
(`FeaturedGallery.tsx`) and every `/portfolio/<category>` page check as a fallback whenever
Cloudinary returns no results for that category. **Once Cloudinary is configured and real photos
are uploaded via `/admin`, Cloudinary results take over automatically** — `local-media.ts` is only
ever shown when Cloudinary comes back empty, so nothing needs to be removed or toggled off later.
Categories with no entry in `local-media.ts` (everything except wedding/haldi right now) still show
the plain placeholder grid until either Cloudinary has photos or more local samples are added.

To add more local sample photos for other categories, drop resized JPGs into
`public/images/<category>/` and add matching entries to the `localMedia` object in
`src/lib/local-media.ts` (id, src, alt, width, height — width/height should match the actual file,
since `next/image` uses them for layout).

## Face Recognition (`/find-me`)

A guest uploads a selfie; the site finds every admin-uploaded photo they appear in. This runs
entirely without a paid face-recognition API — it uses **face-api.js** (open-source, runs via
TensorFlow.js), so there's no per-image cost beyond what Cloudinary already charges for storage.

**How it works, end to end:**

1. **Indexing (admin side):** every time a photo is uploaded via `/admin`, the browser runs face
   detection on it right after the Cloudinary upload completes (`src/lib/face-client.ts` →
   `computeAllFaceDescriptors`). Each detected face becomes a 128-number descriptor. These get
   POSTed to `/api/admin/face-index`, which stores them in **one JSON file on Cloudinary**
   (`face-index/index`, resource type `raw`) — there's no database in this project, so this file
   *is* the face index. Deleting a photo in `/admin` also removes its entry.
2. **Searching (guest side):** on `/find-me`, a visitor uploads a selfie. Face detection runs
   **in their browser** (same models, same library) to compute one descriptor. That descriptor —
   not the photo — is POSTed to `/api/face-search`, which fetches the index file, compares the
   visitor's descriptor against every stored one by Euclidean distance, and returns photos whose
   closest match is under a threshold (`MATCH_THRESHOLD = 0.55` in
   `src/app/api/face-search/route.ts` — lower is stricter; face-api.js's own convention treats
   anything under ~0.6 as the same person for its pretrained model).

**Privacy, by design, not just policy:** the guest's actual selfie photo is never uploaded,
stored, or sent anywhere — only the 128-number descriptor leaves their browser. The `/find-me`
page states this plainly. Worth knowing if you're operating in a jurisdiction with biometric-data
rules (India's DPDP Act 2023 treats biometric data as sensitive personal data, for example) —
this design already minimizes what's collected, but a link to a real privacy policy on that page
would be a reasonable next step before heavy public use.

**Model files:** `public/models/` (~6.8MB total) holds the pretrained weights for three models —
tiny face detector, 68-point face landmarks, and the face recognition/descriptor model — pulled
from the face-api.js project's own release weights. They're static files, downloaded once by each
visitor's browser and cached after that.

**Known limitations, stated plainly:**
- **Scale:** the whole index is one JSON file fetched in full on every search. Fine for a few
  hundred photos; if this gallery grows into the thousands, that file gets large and search gets
  slower — at that point it'd need a real vector index (e.g. Postgres + pgvector, or a hosted
  vector DB) instead of a single JSON blob.
- **Concurrent uploads:** the index is read-modified-written on each upload. Two admin uploads
  finishing at the exact same instant could overwrite each other's entry. Unlikely for a
  single-admin dashboard; would need a real datastore to fully rule out.
- **Accuracy wasn't tested end-to-end in this environment.** This sandbox has no real browser, so
  I couldn't run an actual selfie through actual face detection and confirm real matches. What
  *was* verified directly: the distance math (`descriptorDistance`) against hand-computed
  expected values, every API route's auth gating and input validation (rejects wrong-length
  descriptors, requires admin auth for indexing, works without auth for search), the model files
  serving correctly as static assets, and a clean production build with zero warnings. Do a real
  test — upload a few photos with a visible face via `/admin`, then try `/find-me` with a selfie
  of that same person — before relying on this for guests.

## Maintenance Notes

- **Adding real media:** The easiest path is the `/admin` uploader (see above) — it goes
  straight to Cloudinary and shows up on the site automatically. You can also drop static assets
  into `public/images/<category>/` for anything that should never change (e.g. logos, hero
  poster frames) and reference them directly; `next.config.ts` already allows `res.cloudinary.com`
  as a remote image source for everything else.
- **Films page video uploads:** now wired up the same way as photos — see the Media Admin
  section above. Cloudinary auto-generates each video's poster frame, so there's nothing extra to
  upload per video beyond the file itself; a custom title/location can be added later via
  Cloudinary's context metadata if needed.
- **Lightbox / gallery filtering:** Portfolio and category pages currently render placeholder
  grids. Phase 2 work is wiring a lightbox (e.g. `yet-another-react-lightbox` or a custom Framer
  Motion modal) and client-side category/search filtering.
- **Instagram feed:** `src/sections/home/InstagramFeed.tsx` has a placeholder grid — connect to
  the Instagram Graph API or an embed service (e.g. Behold, SnapWidget) for a live feed.
- **Google Reviews:** `src/app/(marketing)/testimonials/page.tsx` has static sample reviews —
  swap in the Google Places API or an embedded reviews widget for live data.
- **Contact form delivery:** `src/app/api/contact/route.ts` only logs submissions. Wire it to an
  email provider (Resend/SendGrid) and/or a CRM or Google Sheet before launch.
- **New portfolio category:** add it to `portfolioCategories` in `src/lib/site-config.ts` —
  `generateStaticParams` on the `[category]` route picks it up automatically.
- **SEO:** every page's `<title>`, description, OpenGraph/Twitter tags, and canonical URL are set
  via `buildMetadata()` in `src/lib/seo.ts` — pass a new `title`/`description`/`path` per page.
  Update `keywords` in `src/lib/site-config.ts` with the client's actual city/service area, per
  the PRD's note that target keywords need local refinement.
- **Design tokens:** all colors, fonts, and spacing live in `src/app/globals.css`. Change a hex
  value there once and it propagates everywhere (including Tailwind utility classes like
  `bg-ink`, `text-gold`).
- **Face recognition tuning:** if `/find-me` returns too many wrong matches, lower
  `MATCH_THRESHOLD` in `src/app/api/face-search/route.ts` (stricter); if it's missing real
  matches, raise it slightly. See the Face Recognition section above for the full picture.

## Development Phases (per PRD)

- **Phase 1** (this scaffold): project structure, design system, routing, SEO/metadata
  infrastructure — done.
- **Phase 2:** real portfolio/film media, gallery lightbox, category filtering + search.
- **Phase 3:** contact form email delivery, WhatsApp/Instagram integrations, keyword-refined SEO.
- **Phase 4:** performance optimization, QA (see PRD's QA checklist), production deployment.
