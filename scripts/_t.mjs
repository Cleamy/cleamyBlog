import fs from 'node:fs';

const dirs = fs.readdirSync('dist/posts').slice(0, 8);
let ok = 0;
for (const d of dirs) {
  const h = fs.readFileSync(`dist/posts/${d}/index.html`, 'utf8');
  const m = h.match(/<title>([^<|]+?)\s*(?:\|)?\s*Cleamy/);
  if (m && m[1].trim()) ok++;
  else console.log('MISS:', d, h.slice(h.indexOf('<title>'), h.indexOf('<title>') + 50));
}
console.log('sampled', dirs.length, 'titled', ok);
