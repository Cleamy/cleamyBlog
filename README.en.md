# Cleamy's Notes

A personal blog built with [Astro](https://astro.build/), themed as a handwritten sticky-note notebook: paper texture, handwriting fonts, and a draggable "pen case" navigation. It records notes on coding, English learning, reading, and daily life.

Live site: <https://blog.aiustar.com>

## Features

- **Posts**: Astro Content Collections (MD/MDX) with categories, tags, archive, search, prev/next navigation, related posts, reading progress bar and TOC.
- **Pen Case Nav**: a draggable floating navigation that snaps to screen edges, collapsible, with localStorage persistence.
- **Toolbox**: 25 browser-local utilities (timestamp, lunar calendar, word count, JSON formatter, regex tester, mortgage calculator, etc.) — see `src/data/tools.ts`.
- **English learning**: vocabulary enhancement, spaced-repetition review page `/review`, and a stats dashboard `/stats`.
- **More pages**: masonry homepage, gallery, bookmarks, links, timeline, `/now`, RSS and sitemap.
- **Themes**: light/dark mode, three accent colors, font-size control — preferences saved in localStorage.
- **SEO**: per-page canonical / OG / Twitter tags, `BlogPosting` JSON-LD on posts, auto-generated sitemap and robots.txt.
- **Comments**: Giscus (GitHub Discussions), lazy-loaded on scroll.

## Quick start

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output: dist/
npm run preview
```

Node.js 18+ recommended. The project is pinned to `astro@4.16.19`; check plugin compatibility before upgrading.

## Structure

```
src/
├── components/       # UI components
├── content/blog/     # posts (MD/MDX)
├── data/             # site config, links, bookmarks, photos, tools
│   └── config.ts     # email, GitHub/Gitee, AI, Giscus
├── integrations/     # build-time: image base prefix, search index, vocab index
├── layouts/          # BaseLayout (head / SEO / theme)
├── pages/            # routes
├── public/img/       # images
└── styles/           # global CSS
```

## Configuration

Site-wide settings live in `src/data/config.ts` (`site`, `ai`, `giscus`). See the Chinese [README](./README.md) for details.

## Writing posts

Create a `.md`/`.mdx` file under `src/content/blog/` with frontmatter (`title`, `description`, `date`, `categories`, `tags`, `draft`). Put images in `public/img/` and reference them as `/img/xxx.png`; the build integration adds the deploy base prefix automatically.

## Contributing

Fork → create a `Feat_xxx` branch → commit → open a Pull Request.
