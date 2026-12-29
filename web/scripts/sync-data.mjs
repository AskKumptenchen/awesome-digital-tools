// Sync generated data from the repository into the Next.js app.
// Run automatically before `dev` and `build` (predev / prebuild).
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const webDir = join(here, '..');
const repo = join(webDir, '..');
const website = join(repo, 'website');
const dataOut = join(webDir, 'src', 'data');
const fontsOut = join(webDir, 'src', 'fonts');
const publicOut = join(webDir, 'public');

mkdirSync(join(dataOut, 'docs'), { recursive: true });
mkdirSync(fontsOut, { recursive: true });
mkdirSync(publicOut, { recursive: true });

function copy(src, dest) {
  if (!existsSync(src)) {
    console.warn(`[sync] missing: ${src}`);
    return;
  }
  mkdirSync(dirname(dest), { recursive: true });
  cpSync(src, dest);
}

// Server-side data
copy(join(website, 'catalog.json'), join(dataOut, 'catalog.json'));
copy(join(website, 'categories.json'), join(dataOut, 'categories.json'));
copy(join(website, 'search-index.json'), join(dataOut, 'search-index.json'));
copy(join(repo, 'data', 'taxonomy.json'), join(dataOut, 'taxonomy.json'));

// Collections + comparisons (JSON facts, one file per entry)
for (const [kind, dir] of [['collections', 'collections'], ['comparisons', 'comparisons']]) {
  const srcDir = join(repo, kind);
  const items = [];
  if (existsSync(srcDir)) {
    for (const name of readdirSync(srcDir).filter((n) => n.endsWith('.json')).sort()) {
      items.push(JSON.parse(readFileSync(join(srcDir, name), 'utf8')));
    }
  }
  writeFileSync(join(dataOut, `${dir}.json`), JSON.stringify(items, null, 2));
}

// Docs markdown
for (const file of ['CONTRIBUTING.md', 'AGENTS.md']) {
  copy(join(repo, file), join(dataOut, 'docs', file));
}
for (const file of ['SUBMIT.md', 'METHODOLOGY.md', 'VERIFICATION.md', 'LISTING_POLICY.md', 'BADGE.md']) {
  copy(join(repo, 'docs', file), join(dataOut, 'docs', file));
}

// Fonts (next/font/local reads them from src)
const fontDir = join(website, 'assets', 'fonts');
if (existsSync(fontDir)) {
  for (const name of readdirSync(fontDir).filter((n) => n.endsWith('.woff2'))) {
    cpSync(join(fontDir, name), join(fontsOut, name));
  }
}

// Public downloads / assets
for (const file of ['catalog.jsonl', 'catalog.csv', 'schema.json', 'llms.txt', 'llms-full.txt', 'feed.xml', 'robots.txt']) {
  copy(join(website, file), join(publicOut, file));
}
copy(join(website, 'assets', 'og.png'), join(publicOut, 'og.png'));
copy(join(website, 'assets', 'widget.js'), join(publicOut, 'assets', 'widget.js'));
copy(join(website, 'assets', 'favicon.svg'), join(publicOut, 'favicon.svg'));
copy(join(website, 'catalog.json'), join(publicOut, 'catalog.json'));

const catalog = JSON.parse(readFileSync(join(website, 'catalog.json'), 'utf8'));
console.log(`[sync] ${catalog.count} tools, generated ${catalog.generated_at}`);
