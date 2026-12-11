# Alma Ammis — photography portfolio

One static page, built with [Astro](https://astro.build). No framework JavaScript is shipped;
the only script is a tiny lightbox and the WhatsApp booking form.

## Edit content
Everything Alma may change is in `src/data/site.ts`: texts, contact, galleries, services, testimonials.

- **Add a photo:** put the original (largest) JPG in `src/assets/photos/`, then add it to a gallery in `site.ts`.
  The build makes small WebP versions automatically. Never pre-shrink photos.
- **Instagram:** set `contact.instagram` and the line appears.
- **Testimonials:** add entries; the section stays hidden while the list is empty.

## Run
```
npm install
npm run dev       # http://localhost:4321
npm run build     # output in dist/
npm run preview   # serve dist/ locally
```

## Deploy (Cloudflare Pages, free)
Connect the repo, build command `npm run build`, output directory `dist`.
Then set the real domain in `astro.config.mjs` (`site`).

## Fonts
Self-hosted in `public/fonts/` (no Google Fonts request): Fraunces fixed to its Soft style
(SOFT 100, opsz 30) and Source Sans 3, both cut to Latin only. Licences in `public/fonts/LICENSE.txt` (SIL OFL 1.1).
