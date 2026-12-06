---
title: "Making a contact form work on a static site"
description: "How the portfolio connects a static form to a Cloudflare Worker, Turnstile verification, and email delivery."
publishedAt: 2026-12-06
tags: [Cloudflare, Forms]
image: /writing/contact-form.png
imageAlt: "Pixel art showing a message passing through verification to an inbox"
---

GitHub Pages can serve a form, but it cannot process a submission or send email on its own. The portfolio keeps the page static and sends submissions to a small Cloudflare Worker at `/api/contact`.

## Validate before sending

The Worker accepts only `POST` requests to the contact endpoint from the site's allowed hosts. It reads the expected form fields, trims them, applies length limits, and rejects missing required values. It also checks the Turnstile token with Cloudflare before calling the email service.

The verification checks the token's success, action, and hostname. That keeps a valid token from a different page or host from being treated as a portfolio contact submission. The Worker returns a clear error when verification or delivery fails; the page still offers a direct email link.

## Keep the boundary clear

The public site contains the form and the Turnstile site key. The private Turnstile secret stays in the Worker's environment, and the email binding is configured there too. No browser-side code should be trusted to decide whether a message is safe to send.

The form is deliberately small. It asks for the details needed to understand an inquiry, while the server enforces the limits that protect the delivery path. The result is a static portfolio with a working contact route, without adding a database or a general-purpose application server.
