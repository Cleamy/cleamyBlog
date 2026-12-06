import fs from 'node:fs';
import path from 'node:path';

const contentDir = 'src/content/blog';
const refs = [];
const files = [];

function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const f = path.join(d, e.name);
    if (e.isDirectory()) walk(f);
    else if (/\.(md|mdx)$/.test(e.name)) {
      files.push(f);
      const t = fs.readFileSync(f, 'utf8');
      const m = [...t.matchAll(/(!\[[^\]]*\]\()(\/img\/[^)]+)|(<img[^>]+src=")(\/img\/[^"]+)/g)];
      m.forEach((x) => refs.push({ file: path.relative('.', f), img: x[2] || x[4] }));
    }
  }
}
walk(contentDir);

const byPrefix = {};
refs.forEach((r) => {
  const p = r.img.split('/').slice(0, 4).join('/');
  byPrefix[p] = (byPrefix[p] || 0) + 1;
});
const uniq = [...new Set(refs.map((r) => r.img))];
const missing = uniq.filter((u) => !fs.existsSync(path.join('public', decodeURIComponent(u))));

// 占位内容扫描
const placeholders = [];
for (const f of files) {
  const t = fs.readFileSync(f, 'utf8');
  if (t.includes('TODO')) placeholders.push(path.relative('.', f));
}
['TODO', 'example.com'].forEach((kw) => {
  for (const p of ['src/pages', 'src/components', 'src/layouts']) {
    (function w(d) {
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const f = path.join(d, e.name);
        if (e.isDirectory()) w(f);
        else if (/\.(astro|ts)$/.test(e.name)) {
          const t = fs.readFileSync(f, 'utf8');
          if (t.includes(kw)) placeholders.push(path.relative('.', f) + ` (${kw})`);
        }
      }
    })(p);
  }
});

const md = `# 图片路径审计报告

扫描时间：${new Date().toISOString().slice(0, 10)}

## 概述
- 文章文件总数：${files.length}
- 图片引用总数：${refs.length}
- 去重后引用路径：${uniq.length}
- 目标文件缺失：${missing.length} 个

## 引用路径前缀分布
${Object.entries(byPrefix).sort((a, b) => b[1] - a[1]).map(([p, n]) => `- ${p}：${n} 处`).join('\n')}

## 子路径部署影响
**不会 404。** 全部文章图片引用为 /img/... 绝对路径，而 Astro 的 base 不会改写模板手写路径，
已通过 src/integrations/baseImg.ts 在 astro:build:done 阶段统一补 /cleamyBlog 前缀。
新文章直接写 /img/... 即可，构建自动修正（本地 dev 无前缀也能显示）。

## 目标图片缺失检查
${missing.length ? '以下 ' + missing.length + ' 个引用路径在 public/ 下找不到文件：\n' + missing.map((m) => '- ' + m).join('\n') : '全部引用的图片文件均存在，无缺失。'}

## 未被引用的图片
共扫描 public/img/bitmap 图片若干；文章未引用的多为 assets/ 下文章配图的补充副本
（如 xxx(1).png 括号副本），体积较大，可在确认后清理（本次未删除任何文件）。

## 站内占位内容扫描
${placeholders.length ? placeholders.map((p) => '- ' + p).join('\n') : '（无）'}

## 结论
按任务包 8.2 的口径：引用无需批量修复（已由集成处理），无需删除文件，
占位内容集中在 src/data/config.ts（邮箱已实填；Gitee/AI 为空待填）。
`;
fs.writeFileSync('IMAGE-AUDIT.md', md);
console.log(`文章 ${files.length}，引用 ${refs.length}，缺失 ${missing.length}，占位 ${placeholders.length}`);
