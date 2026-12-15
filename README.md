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

The footer shows a visitor count. A browser is counted once. The “Ask about me” button answers from the portfolio content on this page.

## Deploy

The site is hosted on GitHub Pages from [SandeepKumarBurramsetty/SandeepBurramsetty.github.io](https://github.com/SandeepKumarBurramsetty/SandeepBurramsetty.github.io). `.github/workflows/pages.yml` builds on every push to `main`. GitHub Pages is the right host here: the pipeline is already in place, the site is static, and Pages issues the HTTPS certificate for a custom domain.

`public/CNAME` contains `sandeepburramsetty.com`. That is the canonical host. GitHub redirects `www.sandeepburramsetty.com` to that apex when both names point at Pages.

Until those DNS records exist, the published site remains at https://sandeepkumarburramsetty.github.io/SandeepBurramsetty.github.io/. After the custom domain is verified, Pages serves the same files at https://sandeepburramsetty.com/.

### DNS

Add these records at whoever manages DNS for the domain. The steps are the same on any registrar; only the screen labels differ.

| Host | Type | Value |
| --- | --- | --- |
| `@` (apex) | A | `185.199.108.153` |
| `@` (apex) | A | `185.199.109.153` |
| `@` (apex) | A | `185.199.110.153` |
| `@` (apex) | A | `185.199.111.153` |
| `www` | CNAME | `sandeepkumarburramsetty.github.io` |

Remove any other A, AAAA, or CNAME records on `@` and `www` that point somewhere else. Do not put a CNAME on the apex if the registrar also asks for the A records above.

### HTTPS and verification

1. Push to `main` so `public/CNAME` is in the deployed site.
2. Open the repository **Settings → Pages**.
3. Confirm the custom domain shows `sandeepburramsetty.com`. If it does not, enter that name and save. Leave **Source** set to **GitHub Actions**.
4. Wait until GitHub reports the DNS check as successful. That can take from a few minutes to 24 hours.
5. Turn on **Enforce HTTPS**. GitHub provisions the certificate. Do not enable it before the DNS check succeeds, or the certificate request can fail.

`www` should then redirect to `https://sandeepburramsetty.com/`.

## Stack

- [Vite](https://vite.dev/)
- React 19
- TypeScript
- Tailwind CSS 4
