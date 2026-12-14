# Sokrat Lapa — personal website

Next.js (App Router) + Tailwind CSS v4. Every page is pre-rendered as static HTML for SEO.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Where things live

| Path | What |
| --- | --- |
| `content/site.ts` | **All copy**: contact, stats, projects, experience, stack. Edit this to update the site. |
| `components/` | One component per page section (`Hero`, `Work`, `Approach`, `Experience`, `Toolkit`, `Contact`), plus the shared `Section` wrapper. |
| `app/globals.css` | Design tokens (colours, fonts) and three small utilities: `label`, `card`, `accent-serif`. |
| `app/layout.tsx` | Fonts, SEO metadata and `Person` structured data. |
| `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx` | Sitemap, robots.txt and the social preview image. |

## Before going live

Set `NEXT_PUBLIC_SITE_URL` to your domain (e.g. `https://yourdomain.com`) in your hosting environment, so canonical URLs, the sitemap and social previews point to it. Then submit `/sitemap.xml` in Google Search Console.
