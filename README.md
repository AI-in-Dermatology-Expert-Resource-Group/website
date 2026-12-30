# AI in Dermatology Expert Resource Group

Educational site on machine learning and its applications in dermatology.
Built with [Astro](https://astro.build) and deployed to Cloudflare automatically on every push to `main`.

## Run it locally

Use Node.js 24, as specified in `.node-version`.

```sh
npm ci --ignore-scripts
npm run dev        # http://localhost:4321
npm run build      # production build into dist/
npm test           # built pages, media, privacy and headers
npm run preview    # static Astro preview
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
| Shared navigation, footer and browser data controls | `src/layouts/Base.astro` |
| Learning maps, topic videos and transcripts | `public/learning/` |
| Dataset catalog and attribution | `public/data.js` and `public/previews.js` |
| Interactions and styles | `public/scripts/` and `public/styles/` |

To add a new section, create a folder in `src/content/`, register it in `src/content.config.ts` and
`src/lib/sections.ts`, copy one of the `src/pages/learn/` pages, and add it to `NAV` in `src/site.ts`.

See [CONTRIBUTING.md](CONTRIBUTING.md) for how group members can add and edit content.

## Privacy and release checks

This is a static site. It has no accounts, database, analytics or server API. Topic completion,
paper bookmarks and the tour preference are stored in the browser. The last selected topic
is specific to a tab. The footer’s **Browser data** dialog clears the site's saved items.
YouTube and publication links open external sites only when the reader follows them.

Cloudflare applies `public/_headers` to deployed assets. Check these headers on a preview
that honors the file before release. The development server does not enforce these rules.
Keep scripts, fonts and images local. Confirm reuse permissions and credit before adding
images. Remove camera and editing metadata while preserving the required attribution.

The scoped overrides in `package.json` select patched selector libraries for SVGO.
Revisit these when SVGO updates its dependency ranges. Tests exercise SVG optimization.

## Hosting and custom domain

The site is hosted on **Cloudflare Workers** (static assets) at https://aiderg.org, in a Worker named
`website`. Cloudflare builds and publishes it on every push to `main`.

Cloudflare build settings

| Setting | Value |
| --- | --- |
| Git repository / branch | `AI-in-Dermatology-Expert-Resource-Group/website`, `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` (reads `wrangler.jsonc`, uploads `dist/`) |
| Node version | read from `.node-version` |
| Custom domains | `aiderg.org`, `www.aiderg.org` (Worker → Settings → Domains & Routes) |

The GitHub workflow in `.github/workflows/check.yml` builds the site, runs tests and checks dependency advisories. Cloudflare handles deployment.
The site address used for the sitemap and links lives in `astro.config.mjs`.
