# SEO 检查清单

更新时间：2026-12-08 ｜ 构建：`npm run build`（236 页，含 25 个工具页）

> 本次更新修正了旧版清单的过时结论：文章页的 canonical、og:image 与 JSON-LD 现均已由代码生成。

## 每类页面 title / description / canonical 现状

| 页面 | title | description | canonical |
|---|---|---|---|
| 文章页 | `{文章标题} \| Cleamy's Notes`（BaseLayout 统一加后缀） | 取自 frontmatter description | ✅ `posts/[slug].astro` 显式传入 `canonical` |
| 首页 | `首页 \| Cleamy's Notes` | Cleamy 的技术便签本… | ✅ BaseLayout 自动生成 |
| 标签页 / 分类页 | `标签名/分类名` | 含篇数 | ✅ 自动生成 |
| 归档页 | `归档` | 所有文章时间轴 | ✅ 自动生成 |
| 工具箱首页 | `工具箱` | Cleamy 的便签工具箱… | ✅ `${base}/tools/` |
| 工具详情页 | `{工具名} - 工具箱 \| Cleamy's Notes` | 每工具独立 description（≥40 字，互不重复） | ✅ `${base}/tools/{slug}/` |
| 时光轴 | `时光轴` | 按年份时间线展示 | ✅ 自动生成 |
| 相册 | `相册` | 瀑布流浏览 | ✅ 自动生成 |
| 书签页 | `书签` | 常用站点导航 | ✅ 自动生成 |
| 友链 | `友链` | 申请说明 + 示例条目 | ✅ 自动生成 |
| 联系页 | `联系我` | 渠道聚合 | ✅ `${base}/contact/` |
| 近况 /now/ | `近况` | 最近在做什么 | ✅ 自动生成 |

说明：BaseLayout 在未显式传 `canonical` 时会用 `new URL(Astro.url.pathname, Astro.site)` 自动生成 canonical，因此所有页面都有 canonical，无需逐页传参。

## OG / Twitter Card
- BaseLayout 统一输出 `og:site_name` / `og:type` / `og:title` / `og:description` / `og:url` / `og:image` / `og:locale` 与 twitter 对应标签。
- 文章页 `ogType="article"`；默认 og:image 为 `img/assets/15.png`，可由页面通过 `ogImage` prop 覆盖。

## sitemap
- `dist/sitemap-index.xml` 由 `@astrojs/sitemap` 生成，`site` 为 `https://blog.aiustar.com`，收录全部 236 个 URL。
- `dist/robots.txt` 存在并指向 sitemap-index.xml。

## JSON-LD
- 文章页：`BlogPosting`（headline / description / datePublished / author / mainEntityOfPage / keywords）✅
- 工具页：`WebApplication` 结构化数据 ✅
- 其余页面：暂无（首页等可加 `WebSite` 类型，可选）

## 待办（可选）
1. 首页可加 `WebSite` + `SearchAction` JSON-LD。
2. `llms.txt` 未生成（面向 LLM 的站点索引，可选）。
3. 文章页可设置更具代表性的 per-post `ogImage`（当前用统一默认图）。
