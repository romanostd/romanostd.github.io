# Romano Stedile, portfolio

Live at [romanostd.github.io](https://romanostd.github.io), in English and [Portuguese](https://romanostd.github.io/pt/).

Built with Angular 22. Both languages are prerendered to static HTML, so the content is there before any JavaScript runs.

The drawings are SVGs written by code: `npm run draw` runs a small isometric kit (`tools/iso.mjs`) and saves every case cover, the scene on the first screen and the logo.

## Run it

Needs Node 22.22.3 or later in the 22 line, or Node 24.15 or later.

```bash
npm ci
npm start      # http://localhost:4200
npm test
npm run build  # static files in dist/portfolio-web/browser
```

## Change the content

All text lives in `src/app/content`: `en.ts` and `pt.ts` share one type, and a test fails if their structure differs. To show an email link, fill in `CONTACT_EMAIL` in `content.ts`.

## Deploy

Every push to `main` runs the tests, builds the site and deploys it to GitHub Pages.

The previous version (Angular 13) is in the `angular-13` branch.
