import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// GitHub Pages 项目站点部署在子路径下：base 不会改写 markdown 与 HTML 里手写的
// 绝对路径图片 src="/img/..."，构建完成后统一补上 base 前缀。
export default function baseImg() {
  let base = '';
  return {
    name: '@local/base-img',
    hooks: {
      'astro:config:done': ({ config }) => {
        base = (config.base || '').replace(/\/$/, '');
      },
      'astro:build:done': ({ dir }) => {
        if (!base) return;
        const dist = fileURLToPath(dir);
        const rewrite = (file) => {
          const text = fs.readFileSync(file, 'utf8');
          const next = text
            .split('src="/img/').join(`src="${base}/img/`)
            .replace(/url\((["']?)__BASE__\//g, `url($1${base}/`);
          if (next !== text) fs.writeFileSync(file, next);
        };
        const walk = (d) => {
          for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
            const full = path.join(d, entry.name);
            if (entry.isDirectory()) walk(full);
            else if (entry.name.endsWith('.html') || entry.name.endsWith('.css')) rewrite(full);
          }
        };
        walk(dist);
      },
    },
  };
}
