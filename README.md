# Sandeep Kumar Burramsetty — Portfolio

Personal site for an AI Software Engineer and Senior .NET Full Stack Developer. The page is a static Vite + React + TypeScript app styled with Tailwind CSS.

All biography, links, dates, project copy, and placeholders live in one file:

`src/data/portfolio.ts`

## Replace the placeholders

Search that file for `EDIT`.

| What | Where |
| --- | --- |
| Email, GitHub, LinkedIn | `profile.email`, `profile.githubUrl`, `profile.linkedinUrl` |
| Resume | Add your PDF under `public/`, then set `profile.resumeUrl` (for example `"/resume.pdf"`). The current file is `public/resume-placeholder.pdf`. |
| Current role start date | `experience` → United Wholesale Mortgage → `dates`. Replace `[Start Date]`. |
| Previous role | Company, dates, summary, and contributions on the Senior .NET Full Stack Developer entry. When it is real, set `placeholder: false`. |
| Measured impact | Each project has `measuredImpact`. Replace the bracketed sentence only with a figure you can verify. |

Bracketed text such as `[Previous company]` means the words are still yours to write.

`display.showPlaceholders` controls the editing chrome:

- `true` shows “Placeholder” chips, the unfinished previous role, and empty measured-impact slots.
- `false` hides that chrome. Previous roles still marked `placeholder: true` are omitted. A measured-impact line that still contains `[brackets]` is omitted. Sentences you wrote without brackets stay on the page.

Do not add metrics, client names, or technologies that are not confirmed. Leave a bracketed line, or delete it, instead of estimating.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

`npm run build` typechecks and writes a static site to `dist/`.

## Deploy

Upload the contents of `dist/` to any static host: Azure Static Web Apps, Netlify, Cloudflare Pages, GitHub Pages, or S3.

If the site is served from a subpath, set Vite `base` in `vite.config.ts` before building.

## Stack

- [Vite](https://vite.dev/)
- React 19
- TypeScript
- Tailwind CSS 4
