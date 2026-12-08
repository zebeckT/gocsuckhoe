import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';

const SCRATCH_DIR = 'C:\\Users\\MR.Pac\\.gemini\\antigravity\\brain\\e9c8cb37-8287-46d2-bb35-cb649b5e2c3c\\scratch';
const PROJECT_ROOT = 'd:\\Workspace\\HoaLinh';
const PUBLIC_DIR = path.join(PROJECT_ROOT, 'public');

function downloadFile(url, destPath) {
  return new Promise((resolve) => {
    if (fs.existsSync(destPath) && fs.statSync(destPath).size > 0) {
      return resolve({ url, destPath, status: 'cached' });
    }
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    const req = https.get(
      encodeURI(url),
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/125.0.0.0 Safari/537.36',
        },
      },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          const nextUrl = res.headers.location.startsWith('http')
            ? res.headers.location
            : new URL(res.headers.location, url).toString();
          res.resume();
          return resolve(downloadFile(nextUrl, destPath));
        }
        if (res.statusCode !== 200) {
          res.resume();
          return resolve({ url, destPath, status: `http_${res.statusCode}` });
        }
        const fileStream = fs.createWriteStream(destPath);
        res.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close();
          resolve({ url, destPath, status: 'downloaded' });
        });
        fileStream.on('error', (err) => {
          resolve({ url, destPath, status: `error_${err.message}` });
        });
      }
    );
    req.on('error', (err) => {
      resolve({ url, destPath, status: `error_${err.message}` });
    });
  });
}

async function main() {
  const files = fs.readdirSync(SCRATCH_DIR).filter((f) => f.endsWith('.css') || f.endsWith('.html'));
  const themeAssets = new Set();
  const uploadAssets = new Set();

  const themeRegex = /(?:https?:)?\/\/duochoalinh\.vn\/wp-content\/themes\/hoalinh\/assets\/+([^"')\s?]+)/g;
  const uploadRegex = /(?:https?:)?\/\/duochoalinh\.vn\/wp-content\/uploads\/([^"')\s?]+)/g;

  for (const file of files) {
    const content = fs.readFileSync(path.join(SCRATCH_DIR, file), 'utf8');
    let m;
    while ((m = themeRegex.exec(content)) !== null) {
      const cleanRel = m[1].replace(/^\/+/, '');
      themeAssets.add(cleanRel);
    }
    while ((m = uploadRegex.exec(content)) !== null) {
      const cleanRel = m[1].replace(/^\/+/, '');
      // Skip tiny responsive srcset duplicates (-150x150, -300x..., -768x..., -1024x..., -1536x..., -2048x...) unless explicitly used as main src
      if (!/-\d+x\d+\.(png|jpg|jpeg|webp)$/i.test(cleanRel) || cleanRel.includes('1905x835') || cleanRel.includes('380x380') || cleanRel.includes('250x250') || cleanRel.includes('800x800') || cleanRel.includes('300x600') || cleanRel.includes('600x375') || cleanRel.includes('250c250')) {
        uploadAssets.add(cleanRel);
      }
    }
  }

  // Also grab explicit img src and a href uploads from HTML even if sized
  const explicitUploadSrcRegex = /(?:src|href)=["']https?:\/\/duochoalinh\.vn\/wp-content\/uploads\/([^"'?\s]+)["']/g;
  for (const file of files.filter((f) => f.endsWith('.html'))) {
    const content = fs.readFileSync(path.join(SCRATCH_DIR, file), 'utf8');
    let m;
    while ((m = explicitUploadSrcRegex.exec(content)) !== null) {
      uploadAssets.add(m[1].replace(/^\/+/, ''));
    }
  }

  console.log(`Found ${themeAssets.size} theme assets and ${uploadAssets.size} upload assets.`);

  const tasks = [];
  for (const rel of themeAssets) {
    const url = `https://duochoalinh.vn/wp-content/themes/hoalinh/assets/${rel}`;
    const dest = path.join(PUBLIC_DIR, 'theme-assets', ...rel.split('/'));
    tasks.push({ url, dest });
  }
  for (const rel of uploadAssets) {
    const url = `https://duochoalinh.vn/wp-content/uploads/${rel}`;
    const dest = path.join(PUBLIC_DIR, 'uploads', ...rel.split('/'));
    tasks.push({ url, dest });
  }

  // Run in batches of 10
  const results = [];
  for (let i = 0; i < tasks.length; i += 10) {
    const batch = tasks.slice(i, i + 10);
    const res = await Promise.all(batch.map((t) => downloadFile(t.url, t.dest)));
    results.push(...res);
  }

  const failed = results.filter((r) => r.status !== 'downloaded' && r.status !== 'cached');
  console.log(`Completed: ${results.length - failed.length} succeeded, ${failed.length} failed.`);
  if (failed.length > 0) {
    console.log('Failed items:', failed.slice(0, 15));
  }
}

main();
