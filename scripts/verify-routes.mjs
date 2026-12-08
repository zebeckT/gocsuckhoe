import http from 'node:http';
import { spawn } from 'node:child_process';

const PORT = 3456;
const ROUTES = [
  '/',
  '/nang-tam-chat-song-viet',
  '/ve-chung-toi',
  '/ve-chung-toi/cau-chuyen-hoa-linh',
  '/ve-chung-toi/trung-tam-nghien-cuu-san-pham',
  '/ve-chung-toi/nha-may-san-xuat',
  '/ve-chung-toi/thanh-tuu-dat-duoc',
  '/san-pham',
  '/duoc-pham',
  '/duoc-my-pham-va-lam-dep',
  '/thuc-pham-suc-khoe',
  '/san-pham/thuoc-ho-bo-phe-bao-thanh',
  '/san-pham/da-huong-mem-min',
  '/san-pham/kem-danh-rang-duoc-lieu-ngoc-chau-chuyen-gia',
  '/san-pham/duong-nhat-bao-cham-soc-toan-dien',
  '/phat-trien-ben-vung',
  '/dinh-huong',
  '/khung-hanh-dong',
  '/hoat-dong-cu-the',
  '/doi-tac-va-phan-phoi',
  '/truyen-thong',
  '/tin-tuc-su-kien',
  '/chien-dich-quang-cao',
  '/thu-vien',
  '/goc-suc-khoe',
  '/bai-viet/tu-dau-moc-thuong-hieu-quoc-gia-den-khat-vong-nang-tam-chat-song-viet-cua-duoc-pham-hoa-linh',
  '/tuyen-dung',
  '/moi-truong-lam-viec',
  '/co-hoi-nghe-nghiep',
  '/co-hoi-nghe-nghiep/quan-ly-nhan-hang-nganh-hang-duoc-pham',
  '/lien-he',
  '/tim-kiem?q=bao+thanh',
  '/chinh-sach-bao-mat',
  '/dieu-khoan-su-dung',
  '/theme-assets/img/common/logo.png',
  '/uploads/2026/09/KV-Hoa-Linh-25-nam_-Banner-website-PC.png',
];

function fetchRoute(route) {
  return new Promise((resolve) => {
    const req = http.get(`http://127.0.0.1:${PORT}${route}`, (res) => {
      let size = 0;
      res.on('data', (chunk) => {
        size += chunk.length;
      });
      res.on('end', () => {
        resolve({ route, status: res.statusCode, size });
      });
    });
    req.on('error', (err) => {
      resolve({ route, status: 0, error: err.message });
    });
  });
}

async function waitForServer(retries = 25) {
  for (let i = 0; i < retries; i++) {
    const r = await fetchRoute('/');
    if (r.status === 200) return true;
    await new Promise((res) => setTimeout(res, 500));
  }
  return false;
}

async function main() {
  const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT)], {
    stdio: 'pipe',
  });

  try {
    const ready = await waitForServer();
    if (!ready) {
      console.error('Server failed to start in time');
      process.exitCode = 1;
      return;
    }

    let failed = 0;
    for (const route of ROUTES) {
      const res = await fetchRoute(route);
      if (res.status !== 200) {
        console.error(`FAIL [${res.status}] ${route}`, res.error || '');
        failed++;
      } else {
        console.log(`OK   [${res.status}] ${route} (${res.size} bytes)`);
      }
    }

    if (failed > 0) {
      console.error(`${failed} routes failed!`);
      process.exitCode = 1;
    } else {
      console.log(`ALL ${ROUTES.length} routes & static assets returned HTTP 200!`);
    }
  } finally {
    server.kill();
  }
}

main();
