import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://redowl-studio-hazel.vercel.app',
  integrations: [sitemap()],
});
