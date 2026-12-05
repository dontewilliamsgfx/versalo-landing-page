# Versalo — landing page

A one-page landing page for **Versalo**, a (fictional) Shopify app that translates a storefront into 30 languages in one click. Built as the Part 1 work sample for the ConveyThis AI Marketing Engineer practical task.

Live: https://versalo-landing-page-ohl03l.freebuff.site

## Stack

Hand-written static HTML, CSS and JavaScript. No framework, no build step, no webfonts — the whole page is one `index.html` with inline CSS and ~2 KB of inline JS, served as a static asset behind a tiny Cloudflare Worker. That keeps the page to a single request and the mobile PageSpeed score at 100.

## What it does

- Exact headline: **Sell in 30 languages by Friday**
- Three benefit blocks, a single Starter pricing card at $19/month
- Signup form with name and email. Errors render next to the field (`aria-invalid` + `aria-describedby`); a valid submit shows a success state without a page reload, moves focus to it, and fires
  `window.dataLayer.push({event: "generate_lead", plan: "starter"})`
- Title, meta description, Open Graph (title, description, image, url), Twitter card and canonical link
- Responsive from 390 px up with no horizontal overflow

## Run locally

```bash
python3 -m http.server 3000 --directory public
```

Then open http://localhost:3000.

## Deploy

```bash
# manifest.json describes the Worker entrypoint and the ./public asset directory
```

## Checks performed

- Mobile PageSpeed Insights (performance) — see the submission notes
- 390 px viewport: `document.documentElement.scrollWidth === clientWidth` (no sideways scroll)
- Form: empty name, invalid email, valid email → error placement, success state, `dataLayer` payload
