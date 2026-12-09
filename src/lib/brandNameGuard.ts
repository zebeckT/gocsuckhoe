import { COMPANY } from '@/data/company';

/**
 * Google Translate dịch tên công ty mỗi chỗ một kiểu ("Central Import-Export Office 29",
 * "Department No. 29"...). Khi trang được dịch sang ngôn ngữ khác tiếng Việt, hàm này thay tên
 * tiếng Việt trong nội dung bằng tên tiếng Anh chính thức *trước* khi Google dịch. Google giữ
 * nguyên tên riêng tiếng Anh và vẫn dịch trọn câu, nên câu văn không bị cắt vụn.
 *
 * Chỉ sửa giá trị chữ của nút có sẵn (không thêm/bớt phần tử), và trả lại chữ gốc khi về tiếng Việt.
 * Vùng đã đánh dấu `notranslate` (logo, tên ở header/footer) được giữ nguyên.
 */

// Tên đầy đủ đứng trước để được ưu tiên khớp trước tên viết tắt.
const NAME_PATTERN = /(công ty (?:cổ phần|cp) (?:xuất nhập khẩu|xnk) trung ương 29)|(xnk trung ương 29)/giu;
const SKIP_SELECTOR = '.notranslate,[translate="no"],script,style,noscript,textarea,input,select,code,pre';

export const BRAND_NAME_EN = {
  full: COMPANY.englishNameTitle,
  short: COMPANY.englishShortName,
};

/**
 * Phần tử chứa tên đã đổi. Khi khôi phục bản gốc, Google gắn lại nút chữ *mới* mang nội dung
 * nó đã lưu (tức tên tiếng Anh), nên phải nhớ phần tử cha rồi đổi ngược bên trong nó.
 */
const touched = new Set<Element>();

const BACK_TO_VI: Array<[string, string]> = [
  [COMPANY.englishNameTitle.toUpperCase(), COMPANY.nameUpper],
  [COMPANY.englishNameTitle, COMPANY.name],
  [COMPANY.englishShortName.toUpperCase(), COMPANY.shortName.toLocaleUpperCase('vi')],
  [COMPANY.englishShortName, COMPANY.shortName],
];

function toVietnamese(text: string): string {
  return BACK_TO_VI.reduce((acc, [en, vi]) => acc.split(en).join(vi), text);
}

function textNodesUnder(start: Node): Text[] {
  const walker = document.createTreeWalker(start, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) =>
      n.parentElement && !n.parentElement.closest(SKIP_SELECTOR)
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT,
  });
  const out: Text[] = [];
  for (let n = walker.nextNode(); n; n = walker.nextNode()) out.push(n as Text);
  return out;
}

function toEnglish(text: string): string {
  return text.replace(NAME_PATTERN, (match: string, full: string | undefined) => {
    const en = full ? BRAND_NAME_EN.full : BRAND_NAME_EN.short;
    // Giữ kiểu chữ in hoa của tiêu đề viết hoa toàn bộ.
    return match === match.toLocaleUpperCase('vi') ? en.toUpperCase() : en;
  });
}

/** Đổi tên công ty sang tên tiếng Anh trong mọi nút chữ bên dưới `root`. */
export function protectBrandNames(root: Node) {
  if (typeof document === 'undefined') return;
  const start = root.nodeType === Node.TEXT_NODE ? root.parentNode : root;
  if (!start) return;
  if (start instanceof Element && start.closest(SKIP_SELECTOR)) return;

  for (const node of textNodesUnder(start)) {
    const value = node.nodeValue ?? '';
    NAME_PATTERN.lastIndex = 0;
    if (!NAME_PATTERN.test(value)) continue;
    node.nodeValue = toEnglish(value);
    if (node.parentElement) touched.add(node.parentElement);
  }
}

/** Trả lại tên tiếng Việt trong các phần tử đã đổi (bỏ các phần tử đã rời khỏi trang). */
export function restoreBrandNames() {
  touched.forEach((el) => {
    if (!el.isConnected) {
      touched.delete(el);
      return;
    }
    for (const node of textNodesUnder(el)) {
      const value = node.nodeValue ?? '';
      const vi = toVietnamese(value);
      if (vi !== value) node.nodeValue = vi;
    }
  });
}

/** Xoá danh sách phần tử đã đổi (gọi khi đã chắc chắn trang hiển thị lại tiếng Việt). */
export function forgetBrandNames() {
  touched.clear();
}

/** Ngôn ngữ Google Translate đang lưu trong cookie (`googtrans=/vi/en`). */
export function readTranslateCookie(): string | null {
  if (typeof document === 'undefined') return null;
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/vi\/([^;]+)/);
  return m ? decodeURIComponent(m[1]) : null;
}
