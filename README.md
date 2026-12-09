# Cleamy's Notes · 便签集

一个用 [Astro](https://astro.build/) 搭建的个人博客，风格是「手写便签本」：米色纸张质感、手写字体、可拖拽的「笔盒」导航。记录代码学习、英语笔记、阅读思考与生活点滴。

在线站点：<https://blog.aiustar.com>

## 功能特性

- **文章系统**：基于 Astro Content Collections（MD / MDX），支持分类、标签、归档、搜索、上一篇/下一篇、相关文章推荐、阅读进度条与目录。
- **笔盒导航**：可拖拽吸附到屏幕四边、可收起的悬浮导航（PenCaseNav），带 localStorage 记忆。
- **工具箱**：25 个纯浏览器本地运行的小工具（时间戳、农历、字数统计、JSON 格式化、正则测试、房贷计算等），见 `src/data/tools.ts`。
- **英语学习**：生词本增强（VocabEnhance）、间隔重复复习页 `/review`、学习看板 `/stats`。
- **其他页面**：首页瀑布流、相册、书签、友链、时光轴、近况、RSS、sitemap。
- **主题**：深浅色切换、三套强调色（暖棕 / 深蓝 / 森绿）、字号调节，偏好存于 localStorage。
- **SEO**：每页 canonical / OG / Twitter Card，文章页 `BlogPosting` JSON-LD，自动生成 sitemap 与 robots.txt。
- **评论**：Giscus（GitHub Discussions），滚动到评论区时懒加载。
- **macOS 风格菜单栏**：视图 / 帮助两级菜单、快捷命令、搜索入口（⌘K）。

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:4321）
npm run dev

# 生产构建 → dist/
npm run build

# 本地预览构建产物
npm run preview
```

> Node.js 建议 18+。项目当前固定在 `astro@4.16.19`，升级大版本前请先确认插件兼容性。

## 目录结构

```
src/
├── components/       # 组件（笔盒导航、搜索、目录、评论区、AI 面板等）
├── content/blog/     # 文章内容（MD/MDX），按 cprograme / englishh / political / sundries 分类
├── data/             # 全站配置、友链、书签、相册、工具数据
│   └── config.ts     # 邮箱、GitHub/Gitee、AI、Giscus 配置
├── integrations/     # 构建期集成：图片 base 前缀、搜索索引、生词索引
├── layouts/          # BaseLayout（全站统一 head / SEO / 主题脚本）
├── pages/            # 路由页面
├── public/img/       # 图片资源（assets / cpimg / political）
└── styles/           # 全局样式
scripts/              # 辅助脚本（migrate.mjs 等）
```

## 配置说明

所有站点级配置集中在 `src/data/config.ts`：

| 配置项 | 说明 |
|---|---|
| `site` | 邮箱、GitHub、Gitee、RSS 路径 |
| `ai.endpoint` / `ai.model` | AI 助手端点（兼容 OpenAI Chat Completions 格式）。留空时文章页显示「未启用」占位，不渲染面板 |
| `giscus` | 评论区。需在仓库开启 GitHub Discussions，并填写 `repoId` / `categoryId`（可用 [giscus.app](https://giscus.app/) 生成）。当前已配置完成 |

## 写文章

在 `src/content/blog/` 下新建 `.md` / `.mdx` 文件，frontmatter 示例：

```yaml
---
title: 文章标题
description: 一句话摘要
date: 2024-01-01
categories: [分类名]
tags: [标签1, 标签2]
draft: false
---
```

图片统一放在 `public/img/` 下，正文写绝对路径 `/img/xxx.png` 即可——构建时 `src/integrations/baseImg.ts` 会自动为子路径部署补上 base 前缀，本地 dev 无需前缀也能显示。

## 部署

项目 `site` 设为 `https://blog.aiustar.com`，`base` 为 `/`。构建产物在 `dist/`，可直接部署到任意静态托管（Netlify / Vercel / Cloudflare Pages / Nginx 等）。若部署到子路径，修改 `astro.config.mjs` 的 `base` 即可，图片路径由构建集成自动处理。

## 贡献

Fork → 新建 `Feat_xxx` 分支 → 提交 → 发起 Pull Request。
