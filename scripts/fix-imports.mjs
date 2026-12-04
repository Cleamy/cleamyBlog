import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const pagesDir = join(__dirname, '..', 'src', 'pages');

import { readdirSync, statSync } from 'node:fs';

function walk(dir, files = []) {
  for (const f of readdirSync(dir)) {
    const full = join(dir, f);
    const s = statSync(full);
    if (s.isDirectory()) walk(full, files);
    else if (f.endsWith('.astro')) files.push(full);
  }
  return files;
}

const files = walk(pagesDir);

for (const file of files) {
  let content = readFileSync(file, 'utf-8');

  const hasImport = content.includes('import BaseLayout');
  content = content.replace(/import BaseLayout[^;]+;\n?/g, '');

  const relativePath = file.includes('/pages/posts/') || file.includes('\\pages\\posts\\') ||
                       file.includes('/pages/categories/') || file.includes('\\pages\\categories\\') ||
                       file.includes('/pages/tags/') || file.includes('\\pages\\tags\\')
    ? "import BaseLayout from '../../layouts/BaseLayout.astro';"
    : "import BaseLayout from '../layouts/BaseLayout.astro';";

  content = content.replace(/^---\n/, `---\n${relativePath}\n`);

  writeFileSync(file, content, 'utf-8');
  console.log(`Fixed: ${file}`);
}
