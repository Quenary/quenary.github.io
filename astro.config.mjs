import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://quenary.github.io',
  i18n: {
    locales: ['en', 'ru'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
