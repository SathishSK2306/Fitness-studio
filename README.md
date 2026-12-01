# Muscle Markz Fitness Studio – Website (2 branches, 1 domain)

One domain, two branch websites with **different designs**:

| URL | Branch | Design |
|---|---|---|
| `/` (homepage) | **Velachery** – 100 Feet Road (main branch) | "Iron Red" – dark, sharp, aggressive |
| `/madipakkam/` | **Madipakkam** | "Daylight" – light, warm, editorial, orange |

`/velachery` redirects to `/` (see `vercel.json`).

**Why Velachery shows first on Google:** it is the domain's homepage, has the highest
priority in `sitemap.xml`, and is marked as the main organization in the structured data.
Each page has its own title, description, canonical URL and `ExerciseGym` schema, so Google
can show both. To make it work fully, in each **Google Business Profile** set the website to:
- Velachery listing → `https://<domain>/`
- Madipakkam listing → `https://<domain>/madipakkam/`

## Run locally

```bash
npm install
npm run dev      # Velachery: http://localhost:5173/   Madipakkam: http://localhost:5173/madipakkam/
npm run build    # production build into dist/ (also writes sitemap.xml + robots.txt)
```

## Where to edit

```
site.config.js            the domain (used in SEO tags, sitemap, robots.txt)
index.html                Velachery page title / SEO / Google schema
madipakkam/index.html     Madipakkam page title / SEO / Google schema
src/data/velachery.js     Velachery content: phone, address, services, reviews, photos
src/data/madipakkam.js    Madipakkam content (⚠ placeholders marked TODO)
src/velachery/            Velachery design (components + velachery.css)
src/madipakkam/           Madipakkam design (components + madipakkam.css)
src/shared/               bits used by both (scroll, animations, WhatsApp button)
```

Photos are Unsplash stock for now. Put real photos in `public/images/velachery/` or
`public/images/madipakkam/` and update `IMAGES` in the data files.

## Deploy on Vercel

Import the repo at https://vercel.com/new (Vite is detected: build `npm run build`, output `dist`),
then add the client's domain under **Settings → Domains** and update `site.config.js`.
