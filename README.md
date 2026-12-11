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

## Deploy (Cloudflare, free)
Live at https://alma-ammis.almaammis.workers.dev

```
npx wrangler login   # once
npm run deploy       # builds and uploads dist/ as static files (wrangler.jsonc)
```
When the domain is bought, add it in Cloudflare (Workers › alma-ammis › Domains) and set `site` in `astro.config.mjs`.

## Fonts
Self-hosted in `public/fonts/` (no Google Fonts request): Fraunces fixed to its Soft style
(SOFT 100, opsz 30) and Source Sans 3, both cut to Latin only. Licences in `public/fonts/LICENSE.txt` (SIL OFL 1.1).
