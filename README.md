# Hearing Companion website

The marketing and legal website for the Hearing Companion app. It is a static [Astro](https://astro.build) site, published with GitHub Pages. It is at <https://hearinghelper.lixul.com>. It has no cookies, analytics or requests to other servers. The only script runs the light and dark buttons.

## Run it

You need Node.js 22.23.4 or later. Run every command from this folder.

| Command | What it does |
| --- | --- |
| `npm install` | Installs the packages |
| `npm run dev` | Starts the site at `http://localhost:4321` and updates it as you edit |
| `npm run build` | Checks the code, then builds the site into `dist/` |
| `npm run preview` | Serves the built site, so you can check it before you deploy |

## Edit it

| To change | Edit |
| --- | --- |
| Company name, effective date and App Store link | `src/config/site.ts` |
| FAQs (those marked `onLanding` also appear on the home page) | `src/data/faqs.ts` |
| Privacy policy | `src/content/legal/privacy.md` |
| Terms of use | `src/content/legal/terms.md` |
| The two safety statements | `src/data/statements.ts` |
| Sample captions, journal entry and report in the pictures | `src/data/samples.ts` |
| Home page sections | `src/components/home/` |
| Colors, type sizes and spacing | `src/styles/tokens.css` |

In the legal text and FAQs, `{{company}}` and similar names are filled in from `src/config/site.ts` and `src/data/statements.ts`. A misspelled name stops the build.

While `appStoreUrl` is `null`, the site says "Coming soon to the App Store". Set it to the full `https://` link to turn every label into a download link.

For a link to another page, use `sitePath('/faqs/')` in a component. In the legal text and FAQs, write `/faqs/`; the build adapts it if the host serves the site from a folder.

When you change the privacy policy or the terms, change `effectiveDate` too.

## Add the app icon

The site uses a text wordmark, because the app has no finished icon yet. When it does, replace `favicon.svg`, `favicon.png` and `apple-touch-icon.png` in `public/`, and add the icon beside the name in `src/components/SiteHeader.astro`. `src/assets/share.png` is the picture shown when someone shares a link.

## Deploy it

`.github/workflows/deploy.yml` checks, builds and publishes the site each time you push to `main`. You can also start it by hand in the Actions tab.

Before the first run, open the repository on GitHub, go to **Settings > Pages**, and set **Source** to **GitHub Actions**. For a private repository, GitHub Pages needs a paid GitHub plan.

The site is served from the root of `hearinghelper.lixul.com`. To set that up, or to change the domain:

1. In the DNS of `lixul.com`, add a `CNAME` record for `hearinghelper` that points to `qbatch.github.io`.
2. In **Settings > Pages**, enter `hearinghelper.lixul.com` as the custom domain. When GitHub offers it, turn on **Enforce HTTPS**.
3. Run the workflow again. It reads the address from the Pages settings, for the canonical links, the sitemap and `robots.txt`.

A build on your own computer uses the address in `astro.config.mjs`. If the domain changes, change it there and in the app too.

**The app links to `/privacy/`, `/terms/` and `/faqs/`** (`WebsitePage.swift` in `hearing-helper-app`). Do not rename or remove these pages: versions of the app that are already installed keep the old links.

## Packages

- `astro`: builds the site
- `@astrojs/sitemap`: writes the sitemap
- `@astrojs/check` and `typescript`: check the code during a build

The typeface is Atkinson Hyperlegible Next, stored in `src/assets/fonts/` with its license.
