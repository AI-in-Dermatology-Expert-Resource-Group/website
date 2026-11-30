# AI in Dermatology Expert Resource Group: website

Educational site on machine learning and its applications in dermatology.
Built with [Astro](https://astro.build) and deployed to GitHub Pages automatically on every push to `main`.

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

The workflow in `.github/workflows/deploy.yml` builds and publishes the site.

- **One-time setup:** in the repo go to **Settings → Pages** and set **Source** to **GitHub Actions**.
- **Custom domain:** add a file `public/CNAME` containing only the domain (for example `aiderm.org`),
  set the same domain under **Settings → Pages → Custom domain**, and point DNS at GitHub Pages
  ([instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)).
  The build switches from the `/website/` sub-path to the domain root automatically when `public/CNAME` exists.
