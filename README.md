# KHUSH landing page (React)

Built from the Figma landing page on the "New Web" page of the KHUSH Pro file.

- React 19 + Vite, Lenis (smooth scroll), Motion (animations)
- Product photos: `public/img` (WebP, made by `tools/optimize.mjs` from Figma exports)
- Product names and prices: `src/data.js`

## Run

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # static site in dist/ (upload to Netlify, Vercel, etc.)

Animations respect the "reduce motion" system setting.
