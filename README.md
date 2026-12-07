# LiveFloLife — The Shrouder Brothers

Marketing site for LiveFloLife (Justin and Nicholas Shrouder, brokered by Avanti Way Realty). It's a static Astro site with no property search. It introduces the brothers with videos and shows the six areas they serve and their RateMyAgent reviews. Every page has a way to call, text or send a message.

Design: the approved "Dock at dusk" direction. It's mobile-first, with a sticky Call / Text / Message bar on phones.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs dist/
```

## Where things live

| What | File |
|---|---|
| Phone, email, brokerage, licenses, social links, rating | `src/config/site.ts` |
| The six areas | `src/data/areas.ts` |
| Videos (titles, files, YouTube ids) | `src/data/videos.ts` |
| RateMyAgent reviews (verbatim) | `src/data/reviews.ts` |
| Styles (colors, type, layout) | `src/styles/global.css` |
| Pages | `src/pages/` |

### Videos → YouTube
The compressed MP4s in `public/media/video/` play by default. After a clip is uploaded to YouTube, paste its id into the `youtube` field in `src/data/videos.ts`. The players then load a lightweight YouTube embed (youtube-nocookie) only when someone taps play.

### Reviews
`src/data/reviews.ts` holds the 39 reviews from the RateMyAgent packet, word for word. Street addresses and sale prices are left out on purpose; only the city is shown. Update `rating.count` in `site.ts` when the profile total changes.

### Forms
Every form goes to the shared inbox, homes@liveflolife.com.
- **With a backend:** set `PUBLIC_FORM_ENDPOINT` (a Formspree form URL, or a Cloudflare Pages Function at `/api/lead`). The form then POSTs JSON to it and shows an inline thank-you.
- **Without one** (the current GitHub Pages preview): submitting opens the visitor's email app, addressed to homes@liveflolife.com, with the message filled in.

## Deploy

### GitHub Pages (preview)
Run `./scripts/deploy-preview.sh`. It builds with the `/liveflolife-site` base path and pushes the
built files to the `gh-pages` branch, plus a `vercel.json` that stops Vercel from trying to build
that branch (it has no `package.json`). `main`'s `vercel.json` also turns off Vercel for `gh-pages`.

### Production (liveflolife.com) — Vercel
Vercel project `liveflolife-site` is connected to this repo: every push to `main` deploys.
Settings live in `vercel.json` (Astro preset, `dist`, trailing slashes, cache headers, and 301s for
~190 old WordPress URLs). Leave `SITE_URL`/`BASE_PATH` unset in Vercel; optional `PUBLIC_FORM_ENDPOINT`.

Domain: registered at GoDaddy, but its nameservers point to Cloudflare, so DNS records are edited in
**Cloudflare**, not GoDaddy. In Vercel → Domains add `liveflolife.com` (primary) and `www.liveflolife.com`
(redirect to apex), then in Cloudflare DNS set the records Vercel shows (apex A `76.76.21.21`,
`www` CNAME `cname.vercel-dns.com`) as **DNS only** (grey cloud). Keep the Google Workspace MX, SPF and
google-site-verification records exactly as they are.

## Readable by search and AI tools
- All content is in the static HTML; nothing important is loaded by JavaScript.
- JSON-LD covers the team (RealEstateAgent with the 5.0 / 40-review rating), each brother (Person), the videos (VideoObject), FAQs, breadcrumbs and reviews.
- `/llms.txt` gives a plain-text summary for AI assistants. `/robots.txt` allows search and AI crawlers. `/sitemap-index.xml` is the sitemap.

## Still to confirm with Nick
- Whether the brokerage name must be "Avanti Way Realty LLC", and the Broker Associate / Sales Associate titles.
- That the logo orange (#F7821E) is approved as an accent color.
- Area write-ups in their own words, and a privacy policy reviewed by a lawyer.
- Nick's own RateMyAgent profile, if he has one.
