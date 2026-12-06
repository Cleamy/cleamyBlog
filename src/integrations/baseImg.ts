import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// GitHub Pages 项目站点部署在子路径下时，Astro 的 base 不会改写模板手写的
// 绝对路径图片 src="/img/..."，构建完成后补上 base 前缀。
// 根部署（base '/'）时源路径本就正确，无需改写。
export default function baseImg() {
  let base = '';
  return {
    name: '@local/base-img',
    hooks: {
      'astro:config:done': ({ config }) => {
        base = (config.base || '').replace(/\/$/, '');
      },
      'astro:build:done': ({ dir }) => {
        // CSS 里的 __BASE__ 占位统一替换（根部署时 base 为空 → url(/img/...)）
        const rewriteCss = (file) => {
          const text = fs.readFileSync(file, 'utf8');
          const next = text.replace(/url\((["']?)__BASE__\//g, `url($1${base}/`);
          if (next !== text) fs.writeFileSync(file, next);
        };
        // HTML 里手写的 src="/img/..." 补前缀（根部署跳过）
        const rewriteHtml = (file) => {
          if (!base) return;
          const text = fs.readFileSync(file, 'utf8');
          const next = text.split('src="/img/').join(`src="${base}/img/`);
          if (next !== text) fs.writeFileSync(file, next);
        };
        const walk = (d) => {
          for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
            const full = path.join(d, entry.name);
            if (entry.isDirectory()) walk(full);
            else if (entry.name.endsWith('.css')) rewriteCss(full);
            else if (entry.name.endsWith('.html')) rewriteHtml(full);
          }
        };
        walk(fileURLToPath(dir));
      },
    },
  };
}
