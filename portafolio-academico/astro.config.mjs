import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://ponchy-k.github.io',
  base: '/PrograAvanzada-Personal',
  integrations: [tailwind()],
});
