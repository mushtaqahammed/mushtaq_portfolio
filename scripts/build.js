// Dependency-free build for this static HTML/CSS portfolio.
// Validates every local asset reference, then copies only what the site uses
// into dist/ so no stale or unused file is ever shipped to production.

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'style.css'), 'utf8');

const isLocal = (value) =>
  value &&
  !value.startsWith('#') &&
  !value.startsWith('//') &&
  !/^[a-z][a-z\d+.-]*:/i.test(value);

const refs = [
  ...[...html.matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]),
  ...[...css.matchAll(/url\(\s*["']?([^)"']+)["']?\s*\)/gi)].map((m) => m[1]),
];

const localAssets = [...new Set(refs.filter(isLocal).map((ref) => ref.split(/[?#]/)[0]))];
const missing = localAssets.filter((ref) => !fs.existsSync(path.join(root, ref)));

if (missing.length > 0) {
  console.error('Build failed — missing local assets:');
  for (const file of missing) console.error(`  - ${file}`);
  process.exit(1);
}

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

const copy = (relativePath) => {
  const source = path.resolve(root, relativePath);
  const target = path.resolve(output, relativePath);

  if (!source.startsWith(root + path.sep)) {
    throw new Error(`Refusing to copy outside project root: ${relativePath}`);
  }
  if (!target.startsWith(output + path.sep)) {
    throw new Error(`Refusing to write outside output directory: ${relativePath}`);
  }

  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
};

for (const file of ['index.html', 'style.css', 'scripts/main.js']) {
  copy(file);
}

for (const asset of localAssets) {
  if (asset !== 'index.html' && asset !== 'style.css' && asset !== 'scripts/main.js') {
    copy(asset);
  }
}

console.log(`Build complete: ${path.relative(root, output)} (${localAssets.length} local asset references verified)`);
