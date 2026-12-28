# Hearing Companion website

The marketing and legal website for the Hearing Companion app. It is a static [Astro](https://astro.build) site: plain HTML and CSS, with no client-side JavaScript, cookies, analytics or requests to other servers.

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
| Company, contact, date, App Store, domain and host details | `src/config/site.ts` |
| FAQs (those marked `onLanding` also appear on the home page) | `src/data/faqs.ts` |
| Privacy policy | `src/content/legal/privacy.md` |
| Terms of use | `src/content/legal/terms.md` |
| The two safety statements | `src/data/statements.ts` |
| Sample captions, journal entry and report in the pictures | `src/data/samples.ts` |
| Home page sections | `src/components/home/` |
| Colors, type sizes and spacing | `src/styles/tokens.css` |

A value in `[SQUARE BRACKETS]` is a placeholder. The site highlights it until you replace it. In the legal text and FAQs, `{{supportEmail}}` and similar tokens are filled in from `src/config/site.ts`. A misspelled token stops the build.

While the App Store link is a placeholder, the site says "Coming soon to the App Store". Add the full `https://` link to turn every label into a download link.

## Add the app icon

The site uses a text wordmark, because the app has no finished icon yet. When it does, replace `favicon.svg`, `favicon.png` and `apple-touch-icon.png` in `public/`, and add the icon beside the name in `src/components/SiteHeader.astro`. `src/assets/share.png` is the picture shown when someone shares a link.

## Deploy it

1. Fill in `src/config/site.ts`. The domain is used in page addresses, the sitemap and `robots.txt`.
2. Have a qualified lawyer review both legal pages.
3. Run `npm run build`.
4. Upload `dist/` to any static host, or connect the repository with the build command `npm run build` and the output folder `dist`.
5. Set the host to serve `404.html` for missing pages, and leave its analytics off. The privacy policy says there are none.

## Packages

- `astro`: builds the site
- `@astrojs/sitemap`: writes the sitemap
- `@astrojs/check` and `typescript`: check the code during a build

The typeface is Atkinson Hyperlegible Next, stored in `src/assets/fonts/` with its license.
