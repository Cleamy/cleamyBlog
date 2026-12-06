import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import searchIndex from './src/integrations/searchIndex';

export default defineConfig({
  site: 'https://blog.aiustar.com',
  base: '/',
  integrations: [
    mdx(),
    sitemap(),
    tailwind({
      applyBaseStyles: false,
    }),
    searchIndex(),
  ],
  markdown: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});
