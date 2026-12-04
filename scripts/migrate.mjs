import { readFileSync, writeFileSync, mkdirSync, existsSync, cpSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, basename, extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const sourceDir = join(root, '..', 'source', '_posts');
const targetDir = join(root, 'src', 'content', 'blog');

function walkSync(dir, fileList = []) {
  const files = readdirSync(dir);
  for (const file of files) {
    const fullPath = join(dir, file);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      walkSync(fullPath, fileList);
    } else if (/\.(md|MD)$/.test(file)) {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: content };

  const fmText = match[1];
  const body = match[2];
  const data = {};
  let currentKey = null;
  let currentList = null;

  for (const line of fmText.split(/\r?\n/)) {
    const listMatch = line.match(/^\s*-\s+(.+)$/);
    if (listMatch && currentKey) {
      if (currentList) {
        currentList.push(listMatch[1].trim().replace(/^["']|["']$/g, ''));
      }
      continue;
    }

    const kvMatch = line.match(/^(\w+):\s*(.*)$/);
    if (kvMatch) {
      if (currentKey && currentList) {
        data[currentKey] = currentList;
      }
      currentKey = kvMatch[1];
      const value = kvMatch[2].trim();
      if (value === '') {
        currentList = [];
      } else {
        data[currentKey] = value.replace(/^["']|["']$/g, '');
        currentKey = null;
        currentList = null;
      }
    }
  }
  if (currentKey && currentList) {
    data[currentKey] = currentList;
  }

  return { data, body };
}

function cleanHexoSyntax(body) {
  let result = body;

  result = result.replace(/\{%\s*post_path\s+'([^']+)'\s*%\}/g, '/posts/$1/');
  result = result.replace(/\{%\s*post_path\s+"([^"]+)"\s*%\}/g, '/posts/$1/');

  result = result.replace(/\{%\s*([a-zA-Z_]+)(.*?)%\}/g, (match, tag, args) => {
    if (tag === 'quote' || tag === 'endquote' || tag === 'raw' || tag === 'endraw') return '';
    if (tag === 'img') {
      const src = args.match(/src=([^\s]+)/);
      const alt = args.match(/alt=([^\s]+)/);
      if (src) return `![${alt ? alt[1] : ''}](${src[1]})`;
    }
    if (tag === 'link') {
      const url = args.match(/url=([^\s]+)/);
      const text = args.match(/text=([^\s]+)/);
      if (url) return `[${text ? text[1] : url[1]}](${url[1]})`;
    }
    return '';
  });

  result = result.replace(/<!--\s*more\s*-->/g, '');
  result = result.replace(/<!--.*?-->/gs, '');

  result = result.replace(/^>\s*#/gm, '#');
  result = result.replace(/^>\s{0,2}/gm, '');

  result = result.replace(/\u2b50|⭐|✨|📌|📝|🔗|👉|👈|👇|👆|💡|🔥|💻|📖/g, '');

  result = result.replace(/\n{3,}/g, '\n\n');

  return result.trim();
}

function buildNewFrontmatter(data) {
  const lines = ['---'];
  if (data.title) lines.push(`title: "${String(data.title).replace(/"/g, '\\"')}"`);
  if (data.description) lines.push(`description: "${String(data.description).replace(/"/g, '\\"')}"`);
  if (data.date) {
    let d = String(data.date).replace(/^(\d{4}-\d{1,2}-\d{1,2})\s+(\d{1,2}:\d{2}:\d{2}).*$/, '$1T$2');
    if (!d.includes('T')) {
      d = d.replace(/^(\d{4}-\d{1,2}-\d{1,2}).*$/, '$1');
    }
    lines.push(`date: ${d}`);
  }
  if (data.updated) {
    lines.push(`updated: ${data.updated}`);
  }
  if (Array.isArray(data.tags) && data.tags.length > 0) {
    lines.push('tags:');
    data.tags.forEach(t => lines.push(`  - ${t}`));
  }
  if (Array.isArray(data.categories) && data.categories.length > 0) {
    lines.push('categories:');
    data.categories.forEach(c => lines.push(`  - ${c}`));
  }
  lines.push('---');
  return lines.join('\n');
}

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fa5]+/g, '-')
    .replace(/^-|-$/g, '');
}

const files = walkSync(sourceDir);
console.log(`Found ${files.length} markdown files`);

let successCount = 0;
let errorCount = 0;

for (const filePath of files) {
  try {
    const raw = readFileSync(filePath, 'utf-8');
    const { data, body } = parseFrontmatter(raw);

    const cleanedBody = cleanHexoSyntax(body);
    const newFm = buildNewFrontmatter(data);

    const relPath = relative(sourceDir, filePath);
    const ext = extname(relPath);
    const withoutExt = relPath.slice(0, -ext.length);

    let titleSlug = data.title ? slugify(String(data.title)) : slugify(basename(withoutExt));
    const segments = withoutExt.split(/[\\/]/);
    const categoryPath = segments.slice(0, -1).join('/');

    let targetSubdir;
    if (categoryPath) {
      targetSubdir = join(targetDir, categoryPath);
    } else {
      targetSubdir = targetDir;
    }

    if (!existsSync(targetSubdir)) {
      mkdirSync(targetSubdir, { recursive: true });
    }

    const targetFile = join(targetSubdir, `${titleSlug}.md`);
    const finalContent = `${newFm}\n\n${cleanedBody}\n`;

    writeFileSync(targetFile, finalContent, 'utf-8');
    successCount++;
  } catch (err) {
    console.error(`Error processing ${filePath}:`, err.message);
    errorCount++;
  }
}

console.log(`\nMigration complete!`);
console.log(`  Success: ${successCount}`);
console.log(`  Failed: ${errorCount}`);

const imgSource = join(root, '..', 'source', 'img');
const imgTarget = join(root, 'public', 'img');
if (existsSync(imgSource)) {
  if (!existsSync(imgTarget)) mkdirSync(imgTarget, { recursive: true });
  cpSync(imgSource, imgTarget, { recursive: true });
  console.log(`  Images copied from source/img to public/img`);
}
