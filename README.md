# Portfolio — Obsidian Signal

Creative engineering portfolio built with React, TypeScript/TSX, Tailwind CSS, Three.js and Open Runde.

Design, layout and interaction specification: `/home/mahesh/Downloads/portfolio-blueprint.md` (v1.3).  
Implementation plan and reference audit: [PLAN.md](PLAN.md).

## Setup

```bash
npm ci
npm run dev
```

Check before deploy:

```bash
npm run typecheck
npm run build
```

## Deploy to Vercel

Import `https://github.com/Mahesh0002/Portfolio` in Vercel. `vercel.json` sets the Vite framework, `npm ci` install, `npm run build` build, and `dist` output directory. SPA rewrites route all paths to `index.html`.

Alternatively, deploy from this directory with the Vercel CLI:

```bash
npx vercel
npx vercel --prod
```

## Stack

- React 19 + TypeScript (strict)
- Vite 8
- Tailwind CSS v4
- Three.js + React Three Fiber 9
- Motion for React
- Open Runde via `@fontsource/open-runde` (400, 500, 600, 700)
- npm

GTK4, libadwaita and C++ are excluded from this repository.
