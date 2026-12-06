import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// 构建后从 dist 渲染产物生成站内搜索索引（标题 + 描述 + slug），
// 写到 dist/js/search-index.json，客户端 SearchPopup 实时子串搜索。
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
              if (title) entries.push({ title, desc, slug, cats });
            }
          }
        };
        walk(dist);
        entries.sort((a, b) => b.title.localeCompare(a.title, 'zh'));
        // 写到 public/ 而非 dist：dev 服务器按 public/ 静态服务，线上构建时 public/ 会被
        // 原样拷进 dist，两个环境都能取到索引。路径用 process.cwd() 而非 import.meta.url
        //（打包后相对解析会跑偏到 src/ 下）。
        const outDir = path.join(process.cwd(), 'public', 'js');
        fs.mkdirSync(outDir, { recursive: true });
        fs.writeFileSync(path.join(outDir, 'search-index.json'), JSON.stringify(entries));
        // eslint-disable-next-line no-console
        console.log(`search-index: ${entries.length} entries -> public/js/search-index.json`);
      },
    },
  };
}
