import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const SRC = path.join(import.meta.dirname, '..', 'src');

function sourceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return sourceFiles(p);
    return /\.(ts|tsx)$/.test(e.name) ? [p] : [];
  });
}

// Tên thương hiệu cũ không được xuất hiện trong nội dung hiển thị.
// Slug, tên file ảnh và class CSS dùng dạng "hoa-linh"/"hoalinh" nên không bị bắt.
// Kèm các kênh liên hệ cũ (mạng xã hội, sàn TMĐT, hotline) đã được gỡ.
const LEGACY_BRAND =
  /Hoa\s+Linh|hoalinhpharma|DuocPhamHoaLinh|@duocphamhoalinh|shop\/duoc-hoa-linh|1900 ?57 ?1255|WebDetails\/15241/i;

test('src không còn tên hoặc email của thương hiệu cũ', () => {
  const hits = [];
  for (const file of sourceFiles(SRC)) {
    fs.readFileSync(file, 'utf8')
      .split('\n')
      .forEach((line, i, lines) => {
        // Bắt cả trường hợp tên bị ngắt sang dòng tiếp theo trong JSX.
        const joined = line + ' ' + (lines[i + 1] ?? '').trimStart();
        if (LEGACY_BRAND.test(line) || /Hoa\s*$/.test(line) && LEGACY_BRAND.test(joined)) {
          hits.push(`${path.relative(SRC, file)}:${i + 1}: ${line.trim()}`);
        }
      });
  }
  assert.deepEqual(hits, [], `Còn tên thương hiệu cũ:\n${hits.join('\n')}`);
});
