# Arnold Curiano — Portfolio

The source for [arnoldcuriano.com](https://arnoldcuriano.com), Arnold Curiano's developer portfolio. Built with Astro, TypeScript, Tailwind CSS 4, and MDX. GitHub Pages hosts the static site.

## Development

Use Node.js 24 and npm (the versions used in CI).

```sh
npm ci
npm run dev
```

Run the same checks as CI before opening a pull request:

```sh
npm run review
```

The `review` script checks formatting, Astro and TypeScript diagnostics, contact Worker tests, and the production build.

## Content and deployment

The LinkedIn brand icon is from [Font Awesome Free](https://fontawesome.com/license/free) (CC BY 4.0).

Pages and components live in `src/`. Blog posts use Markdown or MDX in `src/content/blog/` and Astro Content Collections. Each post has a featured image in `public/writing/`. Static assets live in `public/`.

Work is presented as a text list. The resume PDF in `public/` is available to view and download from the site.

Pushes to `main` deploy through [GitHub Actions](.github/workflows/deploy.yml). The domain is configured in `astro.config.mjs`, GitHub Pages, and Cloudflare DNS. Changes to the domain must stay consistent across those settings.

The standalone design review mockup remains local under `.local/mockup/`. That directory is ignored by Git and excluded from the site build.

The contact form posts to the Cloudflare Worker in `contact-worker/`. Its production configuration needs an Email Service binding named `EMAIL`, a secret named `TURNSTILE_SECRET`, and routes for `/api/contact` on both the apex and `www` domains. The Turnstile secret is stored in Cloudflare, never in this repository. Deploy Worker changes with `npm run deploy:contact` after authenticating Wrangler.

Tag Manager loads only after a visitor allows optional analytics. The published container includes a GA4 tag.
