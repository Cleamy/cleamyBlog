import fs from 'node:fs';
import path from 'node:path';

const cats = {};
const tags = {};
let total = 0;
let noCat = 0;
let noTag = 0;

function parseFrontmatter(file) {
  const text = fs.readFileSync(file, 'utf8');
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const block = m[1];
  const out = {};
  const keys = ['title', 'date', 'tags', 'categories', 'description'];
  for (const key of keys) {
    const km = block.match(new RegExp(`^${key}:\\s*(\\[[^\\]]*\\]|\\r?\\n(?:\\s+- .*)+)`, 'm'));
    if (km) {
      let v = km[1];
      if (v.startsWith('[')) {
        v = v.replace(/^\[|\]$/g, '');
        out[key] = v.split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
      } else {
        out[key] = v.split('\n').map((s) => s.trim().replace(/^-\s*/, '').replace(/^['"]|['"]$/g, '')).filter(Boolean);
      }
    }
  }
  return out;
}

(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const f = path.join(d, e.name);
    if (e.isDirectory()) walk(f);
    else if (/\.(md|mdx)$/.test(e.name)) {
      total++;
      const fm = parseFrontmatter(f);
      const c = fm.categories || [];
      const t = fm.tags || [];
      if (!c.length) noCat++;
      if (!t.length) noTag++;
      c.forEach((x) => (cats[x] = (cats[x] || 0) + 1));
      t.forEach((x) => (tags[x] = (tags[x] || 0) + 1));
    }
  }
})('src/content/blog');

console.log(`文章总数: ${total}，无分类: ${noCat}，无标签: ${noTag}`);
console.log('分类：');
Object.entries(cats).sort((a, b) => b[1] - a[1]).forEach(([c, n]) => console.log(`  ${c}: ${n} (${(n / total * 100).toFixed(1)}%)`));
console.log(`标签数: ${Object.keys(tags).length}`);
