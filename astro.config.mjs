// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://urban-visual-intelligence-pku.github.io',
  integrations: [
    sitemap({
      // Old /people/ and /projects/ URLs are only redirects to /team/ and /publications/.
      filter: (page) => !/\/(people|projects)\//.test(new URL(page).pathname),
      i18n: { defaultLocale: 'zh', locales: { zh: 'zh-CN', en: 'en' } },
    }),
  ],
});
