import { NavItem } from '@/types';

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
      { label: 'Câu chuyện XNK Trung ương 29', href: '/ve-chung-toi/cau-chuyen-hoa-linh' },
      { label: 'Trung tâm nghiên cứu sản phẩm', href: '/ve-chung-toi/trung-tam-nghien-cuu-san-pham' },
      { label: 'Nhà máy sản xuất', href: '/ve-chung-toi/nha-may-san-xuat' },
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
      { label: 'Câu chuyện thương hiệu', href: '/ve-chung-toi/cau-chuyen-hoa-linh' },
      { label: 'Trung tâm nghiên cứu', href: '/ve-chung-toi/trung-tam-nghien-cuu-san-pham' },
      { label: 'Nhà máy & Năng lực', href: '/ve-chung-toi/nha-may-san-xuat' },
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

export const FOOTER_COPYRIGHT_LINKS: NavItem[] = [
  { label: 'Trang chủ', href: '/' },
  { label: 'Liên hệ', href: '/lien-he' },
  { label: 'Chính sách bảo mật', href: '/chinh-sach-bao-mat' },
  { label: 'Điều khoản sử dụng', href: '/dieu-khoan-su-dung' },
];

// Kênh mạng xã hội, chat và mua hàng online của công ty.
// Để trống ('') thì kênh đó tự ẩn trên toàn site. Các link cũ thuộc thương hiệu
// trước đã được gỡ; điền link của công ty vào đây khi có.
export const SOCIAL_AND_SHOP_LINKS: Record<
  'facebook' | 'youtube' | 'messenger' | 'zalo' | 'lazada' | 'shopee' | 'tiktokShop',
  string
> = {
  facebook: '',
  youtube: '',
  messenger: '',
  zalo: '',
  lazada: '',
  shopee: '',
  tiktokShop: '',
};

export const HAS_SOCIAL_LINKS = Boolean(SOCIAL_AND_SHOP_LINKS.facebook || SOCIAL_AND_SHOP_LINKS.youtube);
export const HAS_SHOP_LINKS = Boolean(
  SOCIAL_AND_SHOP_LINKS.lazada || SOCIAL_AND_SHOP_LINKS.shopee || SOCIAL_AND_SHOP_LINKS.tiktokShop,
);
