# Ayush Chand — Portfolio

Minimal, dark-themed personal portfolio built with React 19, TypeScript, Vite, Tailwind CSS v4, and `lucide-react`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Content & Customization

All copy, links, stack tags, project highlights, coursework, and timeline entries live in `src/data/portfolio.ts`.

- Set `identity.email` (e.g. `"you@example.com"`) to enable the Email button automatically.
- Place your resume at `public/resume.pdf` and set `identity.resumeUrl` to `"/resume.pdf"` to enable the Download Resume button automatically.

## Deployment

Configured with `base: '/'` in `vite.config.ts` for root-path deployment on **Vercel** (`npm run build`, output directory `dist`).

If you ever switch to a **GitHub Pages** project site (`https://<user>.github.io/<repo>/`), update `base` in `vite.config.ts` to `'/<repo>/'`.

## GitHub Profile Assets

The separate `github-profile/` folder contains a standalone dark-themed SVG card (`portfolio-card.svg`) and profile `README.md` intended to be copied into the separate public `ayushchand-14all` GitHub profile repository. Do not overwrite this app's root `README.md` with it.
