---
title: "Deploying this site with GitHub Pages and Cloudflare"
description: "The small set of repository, domain, and DNS settings behind arnoldcuriano.com."
publishedAt: 2026-12-06
tags: [Deployment, GitHub Pages]
image: /writing/pages-deployment.png
imageAlt: "Pixel art connecting a source folder, website, and domain"
---

This portfolio is a static Astro site. GitHub Pages serves the generated files, while Cloudflare manages DNS for `arnoldcuriano.com`. Keeping those responsibilities separate makes the deployment path easier to reason about.

## One source for the published site

The Astro configuration sets the public site URL to `https://arnoldcuriano.com`. The repository also contains a `CNAME` file for GitHub Pages. The domain settings in Astro, GitHub Pages, and Cloudflare need to agree; changing only one of them can leave visitors on an old or unreachable address.

## Build, then deploy

The deployment workflow runs when a commit reaches `main`. It checks out the repository, builds the Astro site, and deploys the resulting artifact to GitHub Pages. I run the local `npm run review` command before that push so formatting, type checks, tests, and the production build are checked first.

After deployment, I verify more than the workflow's green status: I check the public domain and look for the new page content. A successful build proves the files were produced; the live URL check confirms that visitors can actually receive them.

## Keep private configuration out of the site

The portfolio source is public. The static site contains no contact-form secret. The form's server-side verification and email delivery live in a separate Cloudflare Worker, with its secret stored in Cloudflare. That boundary matters because everything shipped as static HTML or JavaScript can be inspected by a visitor.
