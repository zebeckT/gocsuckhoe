export const COMPANY = {
  name: 'Công ty Cổ phần Xuất nhập khẩu Trung ương 29',
  nameUpper: 'CÔNG TY CỔ PHẦN XUẤT NHẬP KHẨU TRUNG ƯƠNG 29',
  shortName: 'XNK Trung ương 29',
  englishName: '29 CENTRAL IMPORT-EXPORT JOINT STOCK COMPANY',
  // Dùng thay cho tên tiếng Việt khi trang được dịch sang ngôn ngữ khác (xem src/lib/brandNameGuard.ts).
  englishNameTitle: '29 Central Import-Export Joint Stock Company',
  englishShortName: '29 Central Import-Export JSC',
  taxCode: '0111682372',
  legalRepresentative: 'Nguyễn Hải Anh',
  foundedDate: '30/10/2026',
  foundedDateText: 'ngày 30 tháng 10 năm 2026',
  issuer: 'Sở Kế hoạch & Đầu tư Thành phố Hà Nội',
  address: 'Số 3 Ngõ 71 Phố Đỗ Quang, Phường Yên Hòa, Quận Cầu Giấy, Thành phố Hà Nội, Việt Nam.',
  // Để trống thì hotline tự ẩn trên toàn site. Số cũ thuộc thương hiệu trước đã được gỡ.
  hotlineDisplay: '' as string,
  hotlineTel: '' as string,
  email: 'lienhe@xnk29.vn',
  recruitmentEmail: 'tuyendung@xnk29.vn',
  logoHeader: '/brand/logo-header-120h.png',
  logoFull: '/brand/logo-website.webp',
  faviconPng: '/brand/favicon-64x64.png',
  faviconIco: '/brand/favicon.ico',
} as const;
