import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hect.dev',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({ lastmod: new Date(), filter: (page) => !/\/(og|404|writing\/yolo26-jetson-tx2-tensorrt)$/.test(page.replace(/\/$/, '')) })],
});
