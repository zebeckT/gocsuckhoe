import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = 'd:\\Workspace\\HoaLinh';
const PUBLIC_DIR = path.join(PROJECT_ROOT, 'public');

function collectFiles(dir, extList) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(collectFiles(fullPath, extList));
    } else if (extList.some((ext) => entry.name.endsWith(ext))) {
      results.push(fullPath);
    }
  }
  return results;
}

const srcFiles = collectFiles(path.join(PROJECT_ROOT, 'src'), ['.ts', '.tsx', '.css']);
const assetRegex = /\/(?:theme-assets|uploads)\/[^"')\s`?]+/g;

const referenced = new Set();
for (const file of srcFiles) {
  const content = fs.readFileSync(file, 'utf8');
  let m;
  while ((m = assetRegex.exec(content)) !== null) {
    if (!m[0].includes('${')) {
      referenced.add(m[0]);
    }
  }
}

const missing = [];
for (const ref of referenced) {
  const diskPath = path.join(PUBLIC_DIR, ...ref.replace(/^\//, '').split('/'));
  if (!fs.existsSync(diskPath) || fs.statSync(diskPath).size === 0) {
    missing.push(ref);
  }
}

console.log(`Checked ${referenced.size} local asset references across src/.`);
if (missing.length > 0) {
  console.error(`Missing ${missing.length} assets:`, missing);
  process.exit(1);
} else {
  console.log('ALL 100% referenced local assets exist and are non-empty!');
}
