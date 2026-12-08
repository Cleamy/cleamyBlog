import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BODY_LIMIT = 2000;

const decodeEntities = (s) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

const htmlToText = (html) =>
  decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/g, ' ')
      .replace(/<style[\s\S]*?<\/style>/g, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();

// 构建后从 dist 渲染产物生成站内搜索索引（标题 + 描述 + 分类 + 标签 + 正文摘录），
// 写到 dist/js/search-index.json，客户端 SearchPopup 用 Fuse.js 做模糊搜索。
export default function searchIndex() {
  return {
    name: '@local/search-index',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const dist = fileURLToPath(dir);
        const postsDir = path.join(dist, 'posts');
        const entries = [];

        const walk = (d) => {
          for (const e of fs.readdirSync(d, { withFileTypes: true })) {
            const f = path.join(d, e.name);
            if (e.isDirectory()) walk(f);
            else if (e.name === 'index.html' && d.startsWith(postsDir)) {
              const html = fs.readFileSync(f, 'utf8');
              const title = (html.match(/<title>([^<|]+?)\s*(?:\|)?\s*Cleamy/)?.[1] || '')
                .replace(/\s*\|\s*$/, '').trim();
              const desc = (html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '').trim();
              const slug = path.relative(postsDir, d).split(path.sep).join('/');
              const catsM = html.match(/\/categories\/([^"&<]+)/);
              const cats = catsM ? [decodeURIComponent(catsM[1])] : [];
              const tags = [...new Set([...html.matchAll(/\/tags\/([^"&<]+)/g)].map((m) => decodeURIComponent(m[1])))];
              const bodyHtml = html.match(/data-post-body[^>]*>([\s\S]*?)<!-- \/post-body -->/)?.[1] || '';
              const body = htmlToText(bodyHtml).slice(0, BODY_LIMIT);
              if (title) entries.push({ title, desc, slug, cats, tags, body });
            }
          }
        };
        walk(dist);
        entries.sort((a, b) => b.title.localeCompare(a.title, 'zh'));
        // 写到 public/ 而非 dist：dev 服务器按 public/ 静态服务，线上构建时 public/ 会被
        // 原样拷进 dist，两个环境都能取到索引。路径用 process.cwd() 而非 import.meta.url
        //（打包后相对解析会跑偏到 src/ 下）。
        const json = JSON.stringify(entries);
        const outDir = path.join(process.cwd(), 'public', 'js');
        fs.mkdirSync(outDir, { recursive: true });
        fs.writeFileSync(path.join(outDir, 'search-index.json'), json);
        // 同时覆盖 dist 里的同名文件：public/ 是在构建阶段拷进 dist 的，本次构建新生成的
        // 索引不会自动出现在 dist，直接写一份避免线上索引比内容慢一拍。
        const distOut = path.join(dist, 'js');
        if (fs.existsSync(distOut)) fs.writeFileSync(path.join(distOut, 'search-index.json'), json);
        // eslint-disable-next-line no-console
        console.log(`search-index: ${entries.length} entries -> public/js/search-index.json`);
      },
    },
  };
}
