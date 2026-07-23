# Hamnah Haq — Portfolio (v2)

Terminal-themed rebuild: React + Vite + Tailwind CSS + Framer Motion.

## Run locally
```
npm install
npm run dev
```

## Build for production
```
npm run build
```
Outputs to `dist/`.

## Deploy
This is a static Vite build, so it deploys directly to Vercel, Netlify, or GitHub Pages.
For Vercel: connect the repo, framework preset "Vite," no extra config needed.

## Before going live
- Replace `public/Hamnah_Haq_CV.pdf` with your real CV (same filename, or update the
  `href`/`download` attributes in `src/components/Nav.jsx` and `src/components/Hero.jsx`).
- Content for skills, experience, education, and projects lives in `src/data.js` —
  edit that file to update any copy without touching component code.
