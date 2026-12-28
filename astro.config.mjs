import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// The site is served from the root. Only the deployment workflow sets these, from the Pages
// settings of the repository, because a github.io address includes the name of the repository.
const site = process.env.SITE_ORIGIN || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  // The font file is part of this project, so a build needs no network and visitors
  // never contact a font service.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Atkinson Hyperlegible Next',
      cssVariable: '--font-atkinson',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/AtkinsonHyperlegibleNext-Variable.woff2'],
            weight: '200 800',
            style: 'normal',
          },
        ],
      },
    },
  ],
  vite: {
    build: {
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
});
