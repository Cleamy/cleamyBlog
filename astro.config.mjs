import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import searchIndex from './src/integrations/searchIndex';
import baseImg from './src/integrations/baseImg';

export default defineConfig({
  site: 'https://blog.aiustar.com',
  base: '/',
  integrations: [
    mdx(),
    sitemap(),
    tailwind({
      applyBaseStyles: false,
    }),
    baseImg(),
    searchIndex(),
  ],
  markdown: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});
