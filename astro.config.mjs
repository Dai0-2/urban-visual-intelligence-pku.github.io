// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://urbanvis.org',
  // About 8 KB compressed: cheaper inside the page than as requests the first paint waits for.
  build: { inlineStylesheets: 'always' },
  // The same for the page scripts (under 10 KB each); other assets keep Vite's default.
  vite: {
    build: { assetsInlineLimit: (file, content) => (/\.(js|ts|astro)/.test(file) ? content.length < 20_000 : undefined) },
  },
  integrations: [
    sitemap({
      // Old /people/ and /projects/ URLs are only redirects to /team/ and /publications/.
      filter: (page) => !/\/(people|projects)\//.test(new URL(page).pathname),
      i18n: { defaultLocale: 'zh', locales: { zh: 'zh-CN', en: 'en' } },
    }),
  ],
});
