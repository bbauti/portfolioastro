# bbauti.ar

Personal site. Nuxt 4, prerendered to static HTML with no framework JavaScript, deployed on Cloudflare Pages.

- Content lives in `shared/site.ts`. The pages, the Markdown twins, `llms.txt` and the sitemap all render from it.
- Every page answers with Markdown at the same URL for `Accept: text/markdown` or known AI user agents (`functions/_middleware.ts`), and as `/index.md`, `/work/<slug>.md`.
- `npm run build` writes `dist/` and runs `scripts/check.mjs`, which fails the build if a page lacks its Markdown twin, framework JS ships, or `/cv.pdf` loses its CORS header.

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # dist/
npx wrangler pages dev dist   # Pages runtime, including the Markdown negotiation
```

Cloudflare Pages: build command `npm run build`, output directory `dist`, Node from `.node-version`.
