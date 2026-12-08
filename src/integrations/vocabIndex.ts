import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const decodeEntities = (s) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

const cellToText = (html) =>
  decodeEntities(html.replace(/<br\s*\/?>/gi, '；').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();

// 构建后从 dist 的文章页里抽出所有单词表，生成复习/统计页要用的词库：
// [{ w: 单词, m: 释义, s: 文章 slug, t: 文章标题 }]
export default function vocabIndex() {
  return {
    name: '@local/vocab-index',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const dist = fileURLToPath(dir);
        const postsDir = path.join(dist, 'posts');
        const entries = [];
        const seen = new Set();

        const walk = (d) => {
          for (const e of fs.readdirSync(d, { withFileTypes: true })) {
            const f = path.join(d, e.name);
            if (e.isDirectory()) walk(f);
            else if (e.name === 'index.html' && d.startsWith(postsDir)) {
              const html = fs.readFileSync(f, 'utf8');
              const body = html.match(/data-post-body[^>]*>([\s\S]*?)<!-- \/post-body -->/)?.[1];
              if (!body) continue;

              const title = (html.match(/<title>([^<|]+?)\s*(?:\|)?\s*Cleamy/)?.[1] || '')
                .replace(/\s*\|\s*$/, '').trim();
              const slug = path.relative(postsDir, d).split(path.sep).join('/');

              for (const table of body.match(/<table[\s\S]*?<\/table>/g) || []) {
                const head = table.match(/<thead[\s\S]*?<\/thead>/)?.[0] || '';
                const names = [...head.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) =>
                  cellToText(m[1]).toLowerCase()
                );
                const wordIdx = names.indexOf('word');
                const meaningIdx = names.indexOf('meaning');
                if (wordIdx === -1 || meaningIdx === -1) continue;

                const tbody = table.match(/<tbody[\s\S]*?<\/tbody>/)?.[0] || '';
                for (const row of tbody.match(/<tr[\s\S]*?<\/tr>/g) || []) {
                  const cells = [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) => m[1]);
                  const word = cellToText(cells[wordIdx] || '');
                  const meaning = cellToText(cells[meaningIdx] || '');
                  if (!word) continue;
                  const key = slug + "\u0000" + word;
                  if (seen.has(key)) continue;
                  seen.add(key);
                  entries.push({ w: word, m: meaning, s: slug, t: title });
                }
              }
            }
          }
        };
        walk(dist);

        const json = JSON.stringify(entries);
        const publicDir = path.join(process.cwd(), 'public', 'js');
        fs.mkdirSync(publicDir, { recursive: true });
        fs.writeFileSync(path.join(publicDir, 'vocab-index.json'), json);
        const distOut = path.join(dist, 'js');
        if (fs.existsSync(distOut)) fs.writeFileSync(path.join(distOut, 'vocab-index.json'), json);
        // eslint-disable-next-line no-console
        console.log(`vocab-index: ${entries.length} words -> public/js/vocab-index.json`);
      },
    },
  };
}
