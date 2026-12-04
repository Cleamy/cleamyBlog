import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const blogDir = join(__dirname, '..', 'src', 'content', 'blog');

function walkSync(dir, fileList = []) {
  const files = readdirSync(dir);
  for (const file of files) {
    const fullPath = join(dir, file);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      walkSync(fullPath, fileList);
    } else if (file.endsWith('.md')) {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

const fixes = [
  [/D:[/\\]Compile[/\\]PersonPlog[/\\]hexogithubO[/\\]source[/\\]img[/\\]/gi, '/img/'],
  [/\.{1,2}\/{1,2}img\//g, '/img/'],
  [/\(\.\.\/\.\.\/img\//g, '(/img/'],
  [/\(\.\.\/img\//g, '(/img/'],
  [/\(\.\/img\//g, '(/img/'],
  [/\(\.\/\.\.\/img\//g, '(/img/'],
];

const langFixes = {
  'cc': 'cpp',
  'CC': 'cpp',
  'Java': 'java',
  'C++': 'cpp',
  'c++': 'cpp',
  'C语言': 'c',
  'c语言': 'c',
  'bash': 'bash',
  'shell': 'sh',
  'sh': 'sh',
};

function fixContent(content) {
  let result = content;

  for (const [pattern, replacement] of fixes) {
    result = result.replace(pattern, replacement);
  }

  result = result.replace(/```([\w+#\-]+)\n/g, (match, lang) => {
    const fixed = langFixes[lang] || lang.toLowerCase();
    if (langFixes[lang] || lang !== lang.toLowerCase()) {
      return `\`\`\`${fixed}\n`;
    }
    return match;
  });

  return result;
}

const files = walkSync(blogDir);
let fixedCount = 0;

for (const file of files) {
  const original = readFileSync(file, 'utf-8');
  const fixed = fixContent(original);
  if (original !== fixed) {
    writeFileSync(file, fixed, 'utf-8');
    fixedCount++;
  }
}

console.log(`Fixed ${fixedCount} files`);
