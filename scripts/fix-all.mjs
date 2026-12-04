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

const langMap = {
  'cc': 'cpp', 'CC': 'cpp', 'c++': 'cpp', 'C++': 'cpp', 'cxx': 'cpp',
  'Java': 'java', 'JAVA': 'java',
  'C语言': 'c', 'c语言': 'c', 'C': 'c',
  'bash': 'bash', 'shell': 'sh', 'sh': 'sh',
  'js': 'javascript', 'JS': 'javascript', 'javascript': 'javascript',
  'ts': 'typescript', 'TS': 'typescript',
  'py': 'python', 'PY': 'python',
  'yml': 'yaml', 'YML': 'yaml',
  'jsonc': 'json',
  'plaintext': 'text', 'text': 'text', 'txt': 'text',
};

function fixContent(content) {
  let result = content;

  result = result.replace(/!\[([^\]]*)\]\(([a-zA-Z]:\\[^)]+)\)/g, '');

  result = result.replace(/!\[([^\]]*)\]\(\.\.\/\.\.\/img\/([^)]+)\)/g, '![$1](/img/$2)');
  result = result.replace(/!\[([^\]]*)\]\(\.\.\/img\/([^)]+)\)/g, '![$1](/img/$2)');
  result = result.replace(/!\[([^\]]*)\]\(\.\/img\/([^)]+)\)/g, '![$1](/img/$2)');
  result = result.replace(/!\[([^\]]*)\]\(\.\/\.\.\/img\/([^)]+)\)/g, '![$1](/img/$2)');
  result = result.replace(/!\[([^\]]*)\]\(img\/([^)]+)\)/g, '![$1](/img/$2)');
  result = result.replace(/!\[([^\]]*)\]\(\.\/?img\.(png|jpg|jpeg|gif|svg|webp)\)/gi, '');
  result = result.replace(/!\[([^\]]*)\]\(\.\.\/img\.(png|jpg|jpeg|gif|svg|webp)\)/gi, '');
  result = result.replace(/!\[([^\]]*)\]\(img\.(png|jpg|jpeg|gif|svg|webp)\)/gi, '');
  result = result.replace(/!\[([^\]]*)\]\(\.\.\/\.\.\/img\.(png|jpg|jpeg|gif|svg|webp)\)/gi, '');

  result = result.replace(/D:[/\\]Compile[/\\]PersonPlog[/\\]hexogithubO[/\\]source[/\\]img[/\\]/gi, '/img/');
  result = result.replace(/D:[/\\][^)\s]+/g, '');

  result = result.replace(/!\[([^\]]*)\]\(\s*([^/\s)]+\.(png|jpg|jpeg|gif|svg|webp))\s*\)/gi, '![$1](/img/$2)');

  result = result.replace(/```\s*([\w#+\-]+)\s*\n/g, (match, lang) => {
    const lowerLang = lang.toLowerCase();
    const fixed = langMap[lang] || langMap[lowerLang] || lowerLang;
    return `\`\`\`${fixed}\n`;
  });

  result = result.replace(/\n{3,}/g, '\n\n');

  return result;
}

const files = walkSync(blogDir);
let fixedCount = 0;
let errorFiles = [];

for (const file of files) {
  try {
    const original = readFileSync(file, 'utf-8');
    const fixed = fixContent(original);
    if (original !== fixed) {
      writeFileSync(file, fixed, 'utf-8');
      fixedCount++;
    }
  } catch (err) {
    errorFiles.push({ file, error: err.message });
  }
}

console.log(`Fixed ${fixedCount} files`);
if (errorFiles.length > 0) {
  console.log(`Errors: ${errorFiles.length}`);
  errorFiles.forEach((e) => console.log(`  ${e.file}: ${e.error}`));
}
