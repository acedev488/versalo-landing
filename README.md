# Versalo landing page

One-page site for Versalo, a fictional app that translates Shopify stores into 30 languages. Built with Astro as static HTML.

## Run it

Needs Node 24 (see `.nvmrc`).

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`, and `npm run preview` serves that build.

## Before publishing

Set `site` in `astro.config.mjs` to the public address. The canonical link and the Open Graph image use it.

If the site lives under a path, such as `https://user.github.io/repo/` on GitHub Pages, set `site` to `https://user.github.io` and add `base: '/repo'`.

## Signup form

The form is checked in the browser. A valid signup shows a success message and pushes a `generate_lead` event to `window.dataLayer`. There is no backend, so names and emails are not stored.
