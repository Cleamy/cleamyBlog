# SEO 检查清单

生成时间：2026-12-06 ｜ 构建：`npm run build`（233 页，含 25 个工具页）

## 每类页面 title / description / canonical 现状

| 页面 | title | description | canonical |
|---|---|---|---|
| 文章页 | `{文章标题} - Cleamy's Notes`（由 BaseLayout 统一加后缀） | 取自 frontmatter description | ⚠️ 文章页未单独加canonical（BaseLayout 支持 canonical prop，文章页未传） |
| 首页 | `首页 \| Cleamy's Notes` | Cleamy 的技术便签本… | — |
| 标签页 / 分类页 | `标签名/分类名` | 含篇数 | — |
| 归档页 | `归档` | 所有文章时间轴 | — |
| 工具箱首页 | `工具箱` | Cleamy 的便签工具箱… | `${base}/tools/` ✅ |
| 工具详情页 | `{工具名} - 工具箱 \| Cleamy's Notes` | 每工具独立 description（≥40 字，互不重复） | `${base}/tools/{slug}/` ✅ |
| 时光轴 | `时光轴` | 按年份时间线展示 | ✅ |
| 相册 | `相册` | 瀑布流浏览 | ✅ |
| 书签页 | `书签` | 常用站点导航 | ✅ |
| 友链 | `友链` | 申请说明 + 示例条目 | ✅ |
| 联系页 | `联系我` | 渠道聚合 | ✅ |
| 近况 /now/ | `近况` | 最近在做什么 | — |

## sitemap
- `dist/sitemap-index.xml` 已生成，base `/cleamyBlog` 生效，全部工具页收录（233 个 URL）
- `dist/robots.txt` 存在，指向 sitemap-index.xml

## JSON-LD
- 工具页：`WebApplication` 结构化数据 ✅
- 其余页面：未加（文章页可加 Article 类型，待补）

## 待办（人工）
1. 文章页 canonical 未传（Template 支持了 `canonical` prop，文章页无 props 传入）
2. 文章页 og:image / JSON-LD Article 未加
3. llms.txt 未生成（可选）
