# KERNVEX website — interactive frontend demo

React + Vite, frontend only. `npm install`, then `npm run dev` (http://localhost:5173) or `npm run build`.

## Where things live
- Brand/legal name, contact placeholders: `src/config/brand.js` (legal name pending KERNVEX confirmation).
- Content: `src/data/` (6 divisions, 15 capabilities, sample products, industries).
- Images: `src/data/imageRegister.js` — free Unsplash photos sourced from the discovery links in the brief,
  with photographer, page link and placement. Served responsively (auto WebP/AVIF, lazy-loaded) and badged
  "Illustrative" on the site. The full register is visible at `/image-credits`.
  To use a genuine KERNVEX photo, put it in `public/images/` and give the entry `src: '/images/…'`.
- Director portraits are deliberately placeholders — company-supplied only (Appendix D).
- Logo: supplied master in `brand/kernvex-logo-master.jpg`. Web variants in `public/`: `logo.png` (transparent, light backgrounds) and `logo-light.png` (dark backgrounds: black lettering shown white, blue unchanged). Used via `src/components/Logo.jsx`. Swap in an SVG master when KERNVEX supplies one.
- Smooth scrolling: `src/components/SmoothScroll.jsx` (Lenis; disabled for reduced-motion users).

## Demo behaviour
- RFQ, contact and careers forms validate input, enforce file type/size/count limits, generate a reference
  number and store the record in browser localStorage only. No email is sent and nothing leaves the browser.

## Out of scope for this build (brief §10–12)
CMS, SEO/security/hosting work and the additional features list. Responsive design is included.
