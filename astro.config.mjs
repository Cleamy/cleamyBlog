import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import baseImg from './src/integrations/baseImg';

export default defineConfig({
  site: 'https://cleamy.github.io',
  base: '/cleamyBlog',
  integrations: [
    mdx(),
    sitemap(),
    tailwind({
      applyBaseStyles: false,
    }),
    baseImg(),
  ],
  markdown: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});
