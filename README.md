# allensnow-web

Source for [www.allensnow.com](https://www.allensnow.com) — a [Next.js](https://nextjs.org/) (App Router) site
with TypeScript and Tailwind CSS, styled after the LCARS consoles of *Star Trek: The Next Generation*,
statically exported and deployed to GitHub Pages.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

All text, links and images live in `lib/content.ts`. Each entry there becomes a card on the home page,
a sidebar button, and (unless it has `external` set) its own page at `/<slug>`. Images go in
`public/images/`; the resume PDF is `public/media/resume.pdf`.

## Layout

- `components/lcars/Frame.tsx` — the LCARS console (header frame, sidebar, footer) around every page.
- `components/lcars/Panels.tsx` — page headers, sections, pill buttons and home-page cards.
- `components/lcars/Sound.tsx` + `lib/sound.ts` — optional console chirps (Web Audio, off by default).
- `app/globals.css` — the frame geometry (sidebar width, elbow radii, bar thickness) as CSS variables.

## Deployment

Every push to `main` runs `.github/workflows/nextjs.yml`, which builds the static export (`out/`) and
deploys it to GitHub Pages. The repository's Pages source must be set to **GitHub Actions**
(Settings → Pages → Build and deployment). The custom domain is kept in `public/CNAME`.

Firebase Analytics (project `allensnowcom`) loads in production builds only; see `components/Analytics.tsx`.
