# AI in Dermatology Expert Resource Group: website

Educational site on machine learning and its applications in dermatology.
Built with [Astro](https://astro.build) and deployed to Cloudflare automatically on every push to `main`.

## Run it locally

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # production build into dist/
```

## Where things live

| What | Where |
| --- | --- |
| Basics articles | `src/content/learn/*.md` |
| Application articles | `src/content/applications/*.md` |
| Resource links | `src/data/resources.ts` |
| Glossary terms | `src/data/glossary.ts` |
| Site name, nav menu | `src/site.ts` |
| Other pages (home, about, ...) | `src/pages/` |
| Styles | `src/styles/global.css` |
| Browser content editor | `public/admin/` (served at `/admin/`) |

To add a new section, create a folder in `src/content/`, register it in `src/content.config.ts` and
`src/lib/sections.ts`, copy one of the `src/pages/learn/` pages, and add it to `NAV` in `src/site.ts`.

See [CONTRIBUTING.md](CONTRIBUTING.md) for how group members can add and edit content.

## Hosting and custom domain

The site is hosted on **Cloudflare Workers** (static assets) at https://aiderg.org, in a Worker named
`website`. Cloudflare builds and publishes it on every push to `main`.

Cloudflare build settings:

| Setting | Value |
| --- | --- |
| Git repository / branch | `AI-in-Dermatology-Expert-Resource-Group/website`, `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` (reads `wrangler.jsonc`, uploads `dist/`) |
| Node version | read from `.node-version` |
| Custom domains | `aiderg.org`, `www.aiderg.org` (Worker → Settings → Domains & Routes) |

The GitHub workflow in `.github/workflows/check.yml` only checks that the site still builds; it does not deploy.
The site address used for the sitemap and links lives in `astro.config.mjs`.
