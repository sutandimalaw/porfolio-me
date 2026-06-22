import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outputDirectory = fileURLToPath(new URL('../dist/', import.meta.url));

if (!existsSync(outputDirectory)) {
  console.error('dist/ does not exist. Run npm run build first.');
  process.exit(1);
}

const htmlFiles = [];

function collectHtmlFiles(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) collectHtmlFiles(fullPath);
    if (entry.isFile() && entry.name.endsWith('.html')) htmlFiles.push(fullPath);
  }
}

function targetExists(href) {
  const pathname = href.split('#')[0].split('?')[0];
  if (!pathname) return true;

  const relativePath = pathname.replace(/^\//, '');
  if (!relativePath) return existsSync(join(outputDirectory, 'index.html'));
  if (extname(relativePath)) return existsSync(join(outputDirectory, relativePath));

  return (
    existsSync(join(outputDirectory, relativePath)) ||
    existsSync(join(outputDirectory, relativePath, 'index.html')) ||
    existsSync(join(outputDirectory, `${relativePath}.html`))
  );
}

collectHtmlFiles(outputDirectory);

const failures = [];
const internalLinks = new Set();

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  for (const match of html.matchAll(/href=["']([^"']+)["']/g)) {
    const href = match[1];
    if (!href.startsWith('/')) continue;
    internalLinks.add(href);
    if (!targetExists(href)) failures.push(`${file}: ${href}`);
  }
}

if (failures.length > 0) {
  console.error('Broken internal links found:');
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log(`Checked ${internalLinks.size} internal links across ${htmlFiles.length} HTML files.`);
