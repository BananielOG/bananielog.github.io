# DriveCalc

Free car calculators for drivers worldwide. Static site, zero dependencies.

- Build: `node build.js` → output in `dist/`
- Preview: `node serve.js` → http://localhost:4321
- Settings (domain, email, AdSense ID): `src/config.js`
- Add a calculator: copy a file in `src/pages/`, change slug/content, rebuild. Sitemap, menu, home grid and footer update automatically.

Hosting: upload `dist/` to any static host (Cloudflare Pages, Netlify, GitHub Pages). `_headers` adds caching and security headers on Cloudflare/Netlify.

AdSense: after approval, set `adsenseClient` (and optional `adSlots: { afterTool: '...', sidebar: '...' }`) in `src/config.js` and rebuild. `ads.txt` is generated automatically. For EEA/UK visitors, enable Google's consent message (AdSense → Privacy & messaging).
