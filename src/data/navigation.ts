import { NavItem, OfficeLocation } from '@/types';
import { COMPANY } from '@/data/company';

export const TOP_HEADER_MENU: NavItem[] = [
  { label: 'Nâng tầm chất sống Việt', href: '/nang-tam-chat-song-viet' },
  { label: 'Truyền thông', href: '/truyen-thong' },
];

export const PRIMARY_MENU: NavItem[] = [
  { label: 'Trang chủ', href: '/' },
  {
    label: 'Về chúng tôi',
    href: '/ve-chung-toi',
    children: [
      { label: 'Nâng tầm chất sống Việt', href: '/nang-tam-chat-song-viet' },
      { label: 'Câu chuyện Hoa Linh', href: '/ve-chung-toi/cau-chuyen-hoa-linh' },
      { label: 'Trung tâm nghiên cứu sản phẩm', href: '/ve-chung-toi/trung-tam-nghien-cuu-san-pham' },
      { label: 'Nhà máy sản xuất', href: '/ve-chung-toi/nha-may-san-xuat' },
      { label: 'Thành tựu đạt được', href: '/ve-chung-toi/thanh-tuu-dat-duoc' },
    ],
  },
  {
    label: 'Sản phẩm',
    href: '/san-pham',
    children: [
      { label: 'Dược phẩm', href: '/duoc-pham' },
      { label: 'Dược mỹ phẩm & Làm đẹp', href: '/duoc-my-pham-va-lam-dep' },
      { label: 'Thực phẩm sức khoẻ', href: '/thuc-pham-suc-khoe' },
    ],
  },
  {
    label: 'Phát triển bền vững',
    href: '/dinh-huong',
    children: [
      { label: 'Định hướng', href: '/dinh-huong' },
      { label: 'Khung hành động', href: '/khung-hanh-dong' },
      { label: 'Hoạt động cụ thể', href: '/hoat-dong-cu-the' },
    ],
  },
  { label: 'Đối tác & phân phối', href: '/doi-tac-va-phan-phoi' },
  {
    label: 'Truyền thông',
    href: '/truyen-thong',
    children: [
      { label: 'Tin tức – Sự kiện', href: '/tin-tuc-su-kien' },
      { label: 'Chiến dịch quảng cáo', href: '/chien-dich-quang-cao' },
      { label: 'Thư viện', href: '/thu-vien' },
      { label: 'Góc Sức Khỏe', href: '/goc-suc-khoe' },
    ],
  },
  {
    label: 'Tuyển dụng',
    href: '/tuyen-dung',
    children: [
      { label: 'Môi trường làm việc', href: '/moi-truong-lam-viec' },
      { label: 'Cơ hội nghề nghiệp', href: '/co-hoi-nghe-nghiep' },
    ],
  },
  { label: 'Liên hệ', href: '/lien-he' },
];

export const FOOTER_MENU_COLUMNS: { title: string; href: string; items: NavItem[] }[] = [
  {
    title: 'Về chúng tôi',
    href: '/ve-chung-toi',
    items: [
      { label: 'Câu chuyện Hoa Linh', href: '/ve-chung-toi/cau-chuyen-hoa-linh' },
      { label: 'Trung tâm nghiên cứu', href: '/ve-chung-toi/trung-tam-nghien-cuu-san-pham' },
      { label: 'Nhà máy sản xuất', href: '/ve-chung-toi/nha-may-san-xuat' },
      { label: 'Thành tựu đạt được', href: '/ve-chung-toi/thanh-tuu-dat-duoc' },
    ],
  },
  {
    title: 'Sản phẩm',
    href: '/san-pham',
    items: [
      { label: 'Dược phẩm', href: '/duoc-pham' },
      { label: 'Dược mỹ phẩm & Làm đẹp', href: '/duoc-my-pham-va-lam-dep' },
      { label: 'Thực phẩm sức khoẻ', href: '/thuc-pham-suc-khoe' },
      { label: 'Đối tác & phân phối', href: '/doi-tac-va-phan-phoi', strong: true },
    ],
  },
  {
    title: 'Truyền thông',
    href: '/truyen-thong',
    items: [
      { label: 'Tin tức – Sự kiện', href: '/tin-tuc-su-kien' },
      { label: 'Chiến dịch quảng cáo', href: '/chien-dich-quang-cao' },
      { label: 'Thư viện', href: '/thu-vien' },
      { label: 'Góc Sức Khỏe', href: '/goc-suc-khoe' },
    ],
  },
  {
    title: 'Tuyển dụng',
    href: '/tuyen-dung',
    items: [
      { label: 'Môi trường làm việc', href: '/moi-truong-lam-viec' },
      { label: 'Cơ hội nghề nghiệp', href: '/co-hoi-nghe-nghiep' },
      { label: 'Liên hệ', href: '/lien-he', strong: true },
    ],
  },
];

export const FOOTER_OFFICES: OfficeLocation[] = [
  {
    title: 'Văn phòng tại Hà Nội',
    companyName: 'CÔNG TY CỔ PHẦN DƯỢC PHẨM HOA LINH',
    address: '56 Trương Công Giai, Phường Cầu Giấy, Thành phố Hà Nội.',
    phone: '(8424) 37676986 – 37556477 – 37557601',
    hotline: '1900.57.1255',
    fax: '(8424) 37556478',
  },
  {
    title: 'Văn phòng tại miền Trung',
    companyName: 'CÔNG TY TNHH MTV DƯỢC PHẨM HOA LINH MIỀN TRUNG',
    address: '308 Nguyễn Phước Lan, Phường Hòa Xuân, TP Đà Nẵng.',
    phone: '(023) 6367 6766',
    fax: '(023) 6367 6755',
  },
  {
    title: 'Văn phòng tại miền Nam',
    companyName: 'CÔNG TY TNHH MTV DƯỢC PHẨM HOA LINH MIỀN NAM',
    address: '18 Nguyễn Thế Lộc, Phường Bảy Hiền, TP Hồ Chí Minh.',
    phone: '(028) 3811 3865',
    fax: '(028) 3811 9029',
  },
];

export const FOOTER_COPYRIGHT_LINKS: NavItem[] = [
  { label: 'Trang chủ Hoa Linh', href: '/' },
  { label: 'Liên hệ', href: '/lien-he' },
  { label: 'Chính sách bảo mật', href: '/chinh-sach-bao-mat' },
  { label: 'Điều khoản sử dụng', href: '/dieu-khoan-su-dung' },
];

export const SOCIAL_AND_SHOP_LINKS = {
  facebook: 'https://www.facebook.com/DuocPhamHoaLinh/',
  youtube: 'https://www.youtube.com/@duocphamhoalinh52',
  messenger: 'https://www.facebook.com/messages/t/144718952326464',
  zalo: 'https://zalo.me/2021048333911592839',
  hotlineDisplay: COMPANY.hotlineDisplay,
  hotlineTel: COMPANY.hotlineTel,
  bctUrl: 'http://online.gov.vn/Home/WebDetails/15241',
  lazada: 'https://www.lazada.vn/shop/duoc-hoa-linh',
  shopee: 'https://shope.ee/10PHv2JmGu',
  tiktokShop: 'https://www.tiktok.com/@duocphamhoalinh',
};
