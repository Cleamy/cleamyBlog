import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  // 最终对外域名，影响 sitemap / canonical / RSS 的绝对地址
  site: 'https://blog.aiustar.com',

  // 本地预览、直接访问 github.io 时走子路径；CI 部署时置空
  base: process.env.PAGES_BASE || '/cleamyBlog',

  integrations: [
    mdx(),
    sitemap(),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  markdown: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});
