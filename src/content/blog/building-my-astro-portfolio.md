---
title: "Building my portfolio with Astro"
description: "How I structured a lightweight portfolio around real projects, readable typography, and a small amount of JavaScript."
publishedAt: 2026-12-06
tags: [Astro, Frontend]
image: /writing/astro-portfolio.png
imageAlt: "Pixel art showing source files becoming a website layout"
---

The portfolio has a straightforward job: make my work easy to scan and give people a direct way to contact me. I built it with Astro, TypeScript, and Tailwind CSS 4, keeping most of the site as static HTML.

## Start with the work

The projects are text rows rather than a wall of cards. Each row gives the name and the technology context already available for that project. Where a public URL exists, the row links to it. This lets the list grow without forcing every project into the same screenshot or case study format.

The layout changes with the screen. On wider screens, section and project group headings can stay in view while their content scrolls. On phones, everything returns to a normal single-column reading order. The sticky behavior uses CSS rather than scroll listeners.

## Use JavaScript where it has a job

The site uses JavaScript for interactions that need it, including the mobile navigation, theme choice, analytics consent, and the interactive lanyard. The project list and writing pages do not need client-side rendering. Blog posts live in Markdown and are built into static routes through Astro Content Collections.

## Keep the review loop short

Before changes go live, `npm run review` checks formatting, Astro and TypeScript diagnostics, contact Worker tests, and the production build. A push to `main` then runs the GitHub Pages deployment workflow. That sequence is part of the portfolio: the repository should be as clear to inspect as the page itself.
