# Neeraj Singh — portfolio site

This repository contains the static source for the portfolio currently published at [neeraj1909.dev](https://neeraj1909.dev). The older [neeraj1909.github.io](https://neeraj1909.github.io/) remains a separate site with its own source repository.

## Source files

- `index.html` — home page and most portfolio copy.
- `projects/index.html` and `research/index.html` — project page and legacy publications redirect.
- `styles.css` — shared layout, typography, and responsive styling; `theme.css` and `theme.js` provide Soft by default and remember any theme the visitor selects.
- `assets/og-preview.png` — social preview image served by the site. `og-preview.svg` is the editable vector artwork used to make it.
- `favicon.svg` — browser icon; `resume/neeraj_cv_software_engineer.pdf` — software engineering résumé supplied for the portfolio. The build copies only this named PDF from `resume/`.
- `build.mjs` — copies the site inputs into `dist/`.
- `sitemap.xml` — lists the canonical public pages; `robots.txt` points crawlers to it.
- `.openai/hosting.json` — Sites project identity and static output configuration (`dist`). Keep the existing project ID when updating this Site.

Edit the source HTML and CSS, not the generated `dist/` copy. Update page titles, descriptions, canonical links, and Open Graph/Twitter metadata in each page's `<head>` when changing page content or its share preview.

XAI-RAG and Indic Research Agent each have an app link and a repository link in `projects/index.html`. Selected Work on the homepage links directly to both live apps and their project entries. After changing a project URL, run `npm run build` and check its destination from both pages.

## Build and preview

Requires Node.js and npm. From this directory:

```sh
npm run build
python3 -m http.server 4173 --directory dist
```

Open <http://localhost:4173/>. The build removes and recreates `dist/`, copying the home page, `projects/`, the legacy publications redirect, shared stylesheet, favicon, only `resume/neeraj_cv_software_engineer.pdf`, `assets/`, `sitemap.xml`, and `robots.txt`. Stop the preview server with Ctrl+C.

Google describes a sitemap as a discovery and crawling hint; it does not guarantee that Google will crawl or index the listed URLs ([Google Search Central](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)).

## Release

The Sites manifest targets the static `dist/` output. For a hosted update, follow the connected Sites workflow: push the intended source revision, save a version from that exact revision, then deploy the saved version. A successful Sites deployment reports the production URL. Local building and previewing do not publish changes. The legacy site is maintained separately.
