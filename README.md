# Sweet Star Serviced Apartments — Tabuk (Management Website Proposal)

Bilingual (Arabic RTL default / English LTR) hospitality website prototype prepared by **NetVentures** (`https://netventures.online`) for management review of **Sweet Star Serviced Apartments** (`سويت ستار للشقق المخدومة`) in Tabuk, Saudi Arabia.

## Tech Stack
- React 19 + TypeScript
- Vite + Tailwind CSS v4
- React Router (`react-router-dom`)
- Lucide Icons (`lucide-react`)
- Motion (`motion/react`)

## Project Structure
- `src/data/property.ts` — Centralized property configuration, configurable display name, address, phone, reputation snapshot, and `previewMode` toggle.
- `src/data/apartments.ts` — Three verified accommodation categories (`Two-Bedroom Apartment`, `Basic King Room`, `Deluxe Apartment`) mapped to room-specific authentic photographs.
- `src/data/amenities.ts` — Verified property-wide and selected-unit facilities.
- `src/data/gallery.ts` — Verified local WebP photography manifest.
- `src/data/tabuk.ts` — Local Tabuk destinations and Google Maps directions links.
- `src/locales/ar.json` & `src/locales/en.json` — Complete Arabic and English localization dictionaries.
- `public/images/` — Optimized WebP property photographs organized by area (`exterior`, `lobby`, `rooms`, `apartments`, `kitchens`, `bathrooms`).

## Local Development & Build
```bash
npm install
npm run dev
npm run lint
npm run build
```

## Deployment Readiness
- **Vercel**: Configured via `vercel.json` SPA rewrites.
- **Cloudflare Pages**: Configured via `public/_redirects`.
- **Search Indexing**: Intentionally set to `noindex, nofollow` (`index.html` + `public/robots.txt`) until management authorizes public launch.
