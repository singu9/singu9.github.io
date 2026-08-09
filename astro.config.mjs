// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

import { site } from './src/site.config.ts';

// https://astro.build/config
export default defineConfig({
  // Used to absolutize sitemap / RSS / canonical URLs. Adjust via site.config.ts for your deploy target
  site: site.url,
  integrations: [mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
