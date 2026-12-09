# 图片路径审计报告

扫描时间：2026-12-06 ｜ 复核更新：2026-12-08

## 概述
- 文章文件总数：173
- 图片引用总数：220
- 去重后引用路径：158
- 缺失引用：1 处（已于 2026-12-08 修复）

## 引用路径前缀分布
文章图片引用以 `/img/...` 绝对路径为主，分布在三个目录：
- `/img/assets/`：通用配图（约 21 MB）
- `/img/cpimg/`：C 语言系列配图（约 11 MB）
- `/img/political/`：政治/考研系列配图（约 20 MB）

## 子路径部署影响
**不会 404。** 全部文章图片引用为 `/img/...` 绝对路径，Astro 的 `base` 不会改写模板手写路径；
已通过 `src/integrations/baseImg.ts` 在 `astro:build:done` 阶段统一补 base 前缀。
新文章直接写 `/img/...` 即可，构建自动修正（本地 dev 无前缀也能显示）。

## 缺失图片（已修复）
旧版本报告 `/img/cpimg/常见的ascii码值.png` 缺失。经核查，实际文件名为
`常见的ascii码制.png`（「码制」非「码值」），系文章 `src/content/blog/cprograme/4-常量与变量.md`
中的引用写错。已于 2026-12-08 将引用更正为正确文件名，裂图问题解决。

## 冗余副本清理（已完成）
扫描发现 70 个无引用的副本文件（`xxx(1).png`、`xxx copy.jpg`、`favicon copy.png`、
`friend_404 copy.gif` 等），经全量引用扫描确认**无一被文章或代码引用**，
已于 2026-12-08 删除，释放约 8 MB 空间。删除清单备份于
`/root/.codebuddy/artifact/deleted-images.txt`（仅本地临时备份）。

## 站内占位内容复核
- `src/pages/contact.astro`：✅ 已实现完整联系页（邮箱复制、GitHub、issue、RSS），非 TODO。
- `src/pages/now.astro`：✅ 已实现近况页（最近在写 / 在学 / 在折腾），非 TODO。
- 仍为示例占位的：`src/data/friends.ts` 中 3 条友链（`placeholder: true`），待替换为真实友链。

## 结论
- 图片引用路径无需批量修复（由构建集成处理）。
- 裂图已修复，冗余副本已清理。
- 唯一待人工补充的是真实友链名单。
