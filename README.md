# Sandeep Kumar Burramsetty — Portfolio

Personal site for an AI Software Engineer and Senior .NET Full Stack Developer. The page is a static Vite + React + TypeScript app styled with Tailwind CSS.

All biography, links, dates, project copy, and placeholders live in one file:

`src/data/portfolio.ts`

## Replace the remaining placeholders

Search that file for `EDIT`. Two fields are still open because they are not on the resume:

| What | Where |
| --- | --- |
| GitHub | `profile.githubUrl` is still `https://github.com/your-username`. |
| Euniverse end date | `experience` → Euniverse Technologies → `dates` is `Jan 2024 – [End Date]`. |

Email, phone, LinkedIn, the portrait, and the resume PDF are already filled in. The resume file is `public/Sandeep-Kumar-Burramsetty-Resume.pdf`.

`display.showPlaceholders` is `false`, which hides the site-wide editing note. A field that is still bracketed, or still uses `your-username`, keeps its own Placeholder chip.

Do not add metrics, client names, or technologies that are not on the resume or already confirmed in this file.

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

`npm run build` writes a static site to `dist/`. GitHub Pages is set up in `.github/workflows/pages.yml`. It builds on every push to `main` and publishes the site.

The GitHub repository is [SandeepKumarBurramsetty/SandeepBurramsetty.github.io](https://github.com/SandeepKumarBurramsetty/SandeepBurramsetty.github.io). After the Pages workflow runs, the site is at:

- https://sandeepkumarburramsetty.github.io/SandeepBurramsetty.github.io/
- https://sandeepburramsetty.com once the domain’s DNS points at GitHub Pages

`public/CNAME` is not in the repo yet. Add it back, with the single line `sandeepburramsetty.com`, only after the domain’s DNS points at GitHub. If that file is published first, GitHub sends visitors to the custom domain and the github.io address stops loading.

At the domain registrar, point the name at GitHub Pages:

- `sandeepburramsetty.com` — four A records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `www.sandeepburramsetty.com` — a CNAME record to `sandeepkumarburramsetty.github.io`

Then turn on Enforce HTTPS in the repository’s Pages settings.

If the site is served from a subpath instead, set Vite `base` in `vite.config.ts` before building.

## Stack

- [Vite](https://vite.dev/)
- React 19
- TypeScript
- Tailwind CSS 4
