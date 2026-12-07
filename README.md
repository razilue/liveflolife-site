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
Every push to `main` builds and deploys through `.github/workflows/deploy.yml`. To add a form backend, set `PUBLIC_FORM_ENDPOINT` under the repo's Settings → Secrets and variables → Actions → Variables.

### Production (liveflolife.com) — Cloudflare Pages
Done in the Cloudflare account that holds liveflolife.com's DNS:
1. Workers & Pages → Create → Pages → Connect to Git → `razilue/liveflolife-site`, branch `main`.
2. Framework preset: Astro. Build command `npm run build`, output `dist`, root `/`. Node comes from `.node-version` (22). Leave `SITE_URL`/`BASE_PATH` unset (they default to `https://liveflolife.com` and `/`). Optional: `PUBLIC_FORM_ENDPOINT`.
3. Check the `*.pages.dev` URL it gives you.
4. Custom domains → add `liveflolife.com`, then `www.liveflolife.com`. Cloudflare swaps the A/CNAME records for you; it does not touch MX/TXT.
5. Rules → Redirect Rules → `www.liveflolife.com/*` → `https://liveflolife.com/${1}` (301), so there is one canonical host.
6. Every push to `main` redeploys automatically.

`public/_redirects` sends 301s for ~190 old WordPress URLs (posts, listings, landing pages) to the closest new page.

**DNS warning:** keep the Google Workspace MX, SPF and google-site-verification records exactly as they are. Before step 4, screenshot the DNS table so the old site can be restored by putting the old A records back.

## Readable by search and AI tools
- All content is in the static HTML; nothing important is loaded by JavaScript.
- JSON-LD covers the team (RealEstateAgent with the 5.0 / 40-review rating), each brother (Person), the videos (VideoObject), FAQs, breadcrumbs and reviews.
- `/llms.txt` gives a plain-text summary for AI assistants. `/robots.txt` allows search and AI crawlers. `/sitemap-index.xml` is the sitemap.

## Still to confirm with Nick
- Whether the brokerage name must be "Avanti Way Realty LLC", and the Broker Associate / Sales Associate titles.
- That the logo orange (#F7821E) is approved as an accent color.
- Area write-ups in their own words, and a privacy policy reviewed by a lawyer.
- Nick's own RateMyAgent profile, if he has one.
