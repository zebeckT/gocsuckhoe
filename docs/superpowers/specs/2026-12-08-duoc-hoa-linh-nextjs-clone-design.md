# Tài liệu Thiết kế (Design Doc): Xây dựng lại Frontend Dược Phẩm Hoa Linh (`duochoalinh.vn`) trên Next.js

## 1. Mục đích & Bối cảnh (Intent & Why)
- **Mục tiêu:** Xây dựng lại toàn bộ giao diện Frontend của trang web chính thức **Công ty Cổ phần Dược phẩm Hoa Linh (`https://duochoalinh.vn/`)** bằng **Next.js (App Router + TypeScript)** với độ tương đồng giao diện 1:1 so với bản gốc, đồng thời tách sạch lớp dữ liệu để dễ dàng kết nối CMS / Backend API trong tương lai.
- **Quy mô (Work Size):** Dự án hoàn chỉnh (Full Multi-page Frontend Application) bao gồm khung Layout dùng chung, Trang chủ fullpage 6 phân đoạn và toàn bộ 20+ tuyến trang (routes) trong hệ thống điều hướng chính, chân trang và trang chi tiết động.

## 2. Mục tiêu, Phi mục tiêu & Điều cần tránh (Goals, Non-Goals, Anti-Goals)
### Mục tiêu (Goals)
- Tái tạo chuẩn xác hệ thống nhận diện thị giác của Dược phẩm Hoa Linh: font `Be Vietnam Pro` & `Roboto Mono`, bảng màu thương hiệu (`#00a551` xanh đậm, `#8ebe3f` xanh lá mạ, `#3db04a` xanh tab, `#4f4f4f` chữ chính), tỉ lệ chữ/khoảng cách `rem` responsive theo viewport giống hệt bản gốc trên cả Desktop (`>= 768px`) và Mobile (`< 768px`).
- Tải về toàn bộ tài nguyên tĩnh của giao diện (logo, icon SVG, hình nền section, ảnh banner, ảnh sản phẩm & tin tức tiêu biểu) lưu local trong `public/` để ứng dụng chạy độc lập, nhanh, không bị gãy ảnh hoặc chặn hotlink từ máy chủ WordPress cũ.
- Dựng đầy đủ tất cả các trang có trong Header, Top Menu, Footer và luồng điều hướng chi tiết (Chi tiết sản phẩm, Chi tiết bài viết tin tức, Chi tiết vị trí tuyển dụng, Tìm kiếm, Chính sách).
- Thay thế hoàn toàn jQuery, Contact Form 7, Fancybox cũ bằng **React Client Components**, **Swiper React** và **Lightbox/Modal React** mượt mà, chuẩn TypeScript.
- Tổ chức toàn bộ dữ liệu mock có cấu trúc rõ ràng trong `src/data/` kèm TypeScript interfaces trong `src/types/` để sẵn sàng thay bằng lời gọi `fetch` tới API/CMS.

### Phi mục tiêu (Non-Goals)
- Không xây dựng hệ quản trị nội dung (Admin CMS / WordPress backend) hay cơ sở dữ liệu thật trong phạm vi hiện tại.
- Không tích hợp cổng thanh toán giỏ hàng nội bộ (vì bản gốc Hoa Linh cũng không bán trực tiếp trên web mà mở Modal điều hướng sang Shopee Mall, Lazada Mall và TikTok Shop chính hãng).
- Không nhúng các mã theo dõi quảng cáo của bên thứ ba từ web cũ (Google Tag Manager, Admicro, reCAPTCHA key riêng của domain cũ).

### Điều cần tránh (Anti-Goals)
- Không để các liên kết trên Header/Footer dẫn tới trang 404 hoặc trỏ ngược ra domain ngoài `duochoalinh.vn` làm thoát khỏi ứng dụng Next.js.
- Không giữ lại lỗi cuộn kẹt hoặc xung đột DOM giữa `fullpage.js` kiểu cũ với điều hướng SPA của Next.js App Router.
- Không dùng emoji hay icon tự chế thay cho bộ SVG chuẩn của Hoa Linh.

## 3. Ràng buộc kỹ thuật (Constraints)
- **Framework:** Next.js (phiên bản ổn định mới nhất với App Router, React, TypeScript) đặt trực tiếp tại thư mục gốc `d:\Workspace\HoaLinh`.
- **Quản lý gói:** `npm` (hoặc `pnpm` nếu có sẵn; ưu tiên `npm` tiêu chuẩn cho Next.js).
- **Tài nguyên hình ảnh:** Toàn bộ đường dẫn `url(//duochoalinh.vn/wp-content/themes/hoalinh/assets/...)` trong CSS gốc sẽ được chuẩn hóa về `/theme-assets/...` trong `public/theme-assets/`, và ảnh nội dung (uploads) được tải về `/uploads/...` hoặc cấu hình `images.remotePatterns` dự phòng.

## 4. Các phương án đã cân nhắc & Lựa chọn (Approaches)
1. **Phương án A (Đã được người dùng chọn):** Next.js App Router + TypeScript + Kế thừa hệ CSS/Design Tokens gốc của Hoa Linh (được chuẩn hóa, module hóa và sửa toàn bộ đường dẫn asset về local) + Swiper React + Tách lớp dữ liệu `src/data/`.
   - *Ưu điểm:* Giữ độ chính xác giao diện 99–100% đến từng chi tiết đồ họa phức tạp (timeline lịch sử chữ dọc, sơ đồ 5 nhánh Khung hành động, nền cắt lớp sản phẩm), tải trang cực nhanh, kiến trúc React sạch.
2. **Phương án B (Loại):** Viết lại toàn bộ 120KB CSS gốc sang utility classes của Tailwind CSS. Dễ lệch các bố cục đồ họa bất đối xứng và pseudo-elements đặc trưng của bản gốc.
3. **Phương án C (Loại):** Redesign lại UI/UX theo phong cách mới. Không đáp ứng đúng yêu cầu clone toàn bộ giao diện hiện tại.

## 5. Kiến trúc ứng dụng & Chi tiết các quyết định kỹ thuật

### 5.1. Cấu trúc thư mục dự kiến
```text
d:\Workspace\HoaLinh\
├── public/
│   ├── theme-assets/          # Toàn bộ img, svg, bg từ wp-content/themes/hoalinh/assets/img/
│   └── uploads/               # Ảnh banner, sản phẩm, tin tức, thành tựu tải từ wp-content/uploads/
├── scripts/
│   └── download-assets.mjs    # Script tự động tải & kiểm tra toàn bộ asset từ web gốc về local
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout: Google Fonts (Be Vietnam Pro, Roboto Mono), Header, Footer, Modals, FixedContact
│   │   ├── globals.css        # Hệ thống CSS chuẩn hóa từ theme gốc + sửa lỗi responsive/router
│   │   ├── page.tsx           # Trang chủ (Fullpage 6 sections + 3 Swiper sliders + Mouse scroll indicator)
│   │   ├── tim-kiem/page.tsx  # Trang kết quả tìm kiếm (?q=...) cho sản phẩm & bài viết
│   │   ├── nang-tam-chat-song-viet/page.tsx
│   │   ├── ve-chung-toi/
│   │   │   ├── page.tsx                             # Tổng quan Về chúng tôi (4 khối lớn)
│   │   │   ├── cau-chuyen-hoa-linh/page.tsx         # Sidebar sticky + 6 Tabs (Lời chào, Giới thiệu, Tầm nhìn, Sứ mệnh, Giá trị cốt lõi, Lịch sử phát triển timeline)
│   │   │   ├── trung-tam-nghien-cuu-san-pham/page.tsx
│   │   │   ├── nha-may-san-xuat/page.tsx
│   │   │   └── thanh-tuu-dat-duoc/page.tsx          # Slider giải thưởng chất lượng & trách nhiệm cộng đồng theo mốc năm
│   │   ├── san-pham/
│   │   │   └── page.tsx                             # Tổng quan 3 ngành hàng + 3 Swiper carousels
│   │   ├── duoc-pham/page.tsx                       # Danh mục Dược phẩm (Banner + Breadcrumb + Lưới sản phẩm có kệ gỗ & quy cách)
│   │   ├── duoc-my-pham-va-lam-dep/page.tsx         # Danh mục Dược mỹ phẩm & Làm đẹp (kèm tab lọc nhãn hàng sticky)
│   │   ├── thuc-pham-suc-khoe/page.tsx              # Danh mục Thực phẩm sức khỏe
│   │   ├── san-pham/[slug]/page.tsx                 # Trang chi tiết sản phẩm động (Gallery + Thumbs + Lightbox + Bảng thành phần 2 cột + Dược liệu tròn + Sản phẩm liên quan)
│   │   ├── phat-trien-ben-vung/page.tsx             # Điều hướng/Tổng quan Phát triển bền vững
│   │   ├── dinh-huong/page.tsx                      # Phát triển bền vững - Tab Định hướng (5 trụ cột)
│   │   ├── khung-hanh-dong/page.tsx                 # Phát triển bền vững - Tab Khung hành động (5 sub-tabs đồ họa: Sản phẩm, CBNV, Đối tác, Môi trường, Xã hội)
│   │   ├── hoat-dong-cu-the/page.tsx                # Phát triển bền vững - Tab Hoạt động cụ thể (Slider + Danh sách hoạt động hover hiệu ứng)
│   │   ├── doi-tac-va-phan-phoi/page.tsx            # Khối Đối tác + Lá bay + Khối Phân phối
│   │   ├── truyen-thong/page.tsx                    # Trung tâm Truyền thông (4 chuyên mục: Tin tức - Sự kiện, Chiến dịch quảng cáo, Thư viện, Góc sức khỏe)
│   │   ├── tin-tuc-su-kien/page.tsx                 # Danh sách bài viết chuyên mục + Phân trang
│   │   ├── chien-dich-quang-cao/page.tsx
│   │   ├── thu-vien/page.tsx
│   │   ├── goc-suc-khoe/page.tsx
│   │   ├── bai-viet/[slug]/page.tsx                 # Trang chi tiết bài viết tin tức/hoạt động + Sidebar bài viết liên quan & Video
│   │   ├── tuyen-dung/page.tsx                      # Tổng quan Tuyển dụng (2 khối Môi trường làm việc & Cơ hội nghề nghiệp)
│   │   ├── moi-truong-lam-viec/page.tsx             # Tabs văn hóa & chế độ đãi ngộ tại Hoa Linh
│   │   ├── co-hoi-nghe-nghiep/
│   │   │   ├── page.tsx                             # Bộ lọc nơi làm việc/ngành nghề + Bảng vị trí tuyển dụng
│   │   │   └── [slug]/page.tsx                      # Chi tiết tin tuyển dụng + Nút "Ứng tuyển ngay" mở Modal nộp CV
│   │   ├── lien-he/page.tsx                         # Banner Liên hệ + Hotline + Hệ thống 3 công ty/chi nhánh + Form liên hệ có trạng thái gửi
│   │   ├── chinh-sach-bao-mat/page.tsx              # Trang thông tin pháp lý ở Footer
│   │   ├── dieu-khoan-su-dung/page.tsx              # Trang điều khoản sử dụng ở Footer
│   │   └── not-found.tsx                            # Giao diện 404 theo đúng style `.content_404` của web gốc
│   ├── components/
│   │   ├── layout/            # Header, Footer, FixedContact, SearchModal, ShopChannelsModal, ApplyJobModal, Breadcrumb
│   │   ├── home/              # HomeFullpageWrapper, HeroSlider, ProductSlider, NewsSlider
│   │   ├── about/             # StorySidebar, StoryTabs, AwardSliders
│   │   ├── products/          # CategorySectionSlider, ProductCard, ProductGallery, StickyBrandTabs
│   │   ├── sustainability/    # SustainabilityHero, ActionFrameworkTabs, ActivitySlider
│   │   ├── media/             # MediaCategorySection, PostCard, FeaturedPost, Pagination
│   │   └── common/            # LightboxModal, ContactForm
│   ├── context/
│   │   └── UIContext.tsx      # Quản lý đóng/mở SearchModal, ShopChannelsModal, ApplyJobModal, MobileMenu, Language state (VN/EN/中文)
│   ├── data/                  # Dữ liệu chuẩn trích xuất trực tiếp từ duochoalinh.vn
│   │   ├── navigation.ts
│   │   ├── home.ts
│   │   ├── about.ts
│   │   ├── products.ts
│   │   ├── sustainability.ts
│   │   ├── media.ts
│   │   ├── careers.ts
│   │   └── company.ts
│   └── types/
│       └── index.ts
```

### 5.2. Xử lý các cơ chế tương tác đặc thù (Quyết định của Builder)
1. **Hiệu ứng Fullpage trên Trang chủ (`/`):**
   - Trên Desktop (`>= 768px`), trang gốc dùng `fullpage.js` cuộn từng màn hình (`100vh`) qua 6 section (Hero Slider -> Nâng tầm chất sống Việt -> Nền tảng Y Dược -> Tiên phong công nghệ -> Sản phẩm -> Tin tức -> Footer auto-height) kèm biểu tượng chuột `#mouse_scroll` tự ẩn khi xuống tới Footer.
   - Trong Next.js, ta xây dựng component `HomeFullpage` chuyên biệt bằng React wheel/touch/keyboard handler mượt mà (hoặc CSS snap kết hợp state section index) mô phỏng chính xác hành vi `fp-viewing-0` và ẩn/hiện `#mouse_scroll` mà không làm hỏng history hay kẹt scroll khi người dùng chuyển sang trang con qua `<Link>`. Trên Mobile (`< 768px`), tự động chuyển về cuộn tự nhiên đúng như `responsiveWidth: 768` của bản gốc.
2. **Đường dẫn URL (Routing):**
   - Các link danh mục & trang tĩnh giữ nguyên slug gốc (`/ve-chung-toi/cau-chuyen-hoa-linh`, `/duoc-pham`, `/lien-he`...).
   - Để tránh xung đột catch-all ở cấp gốc giữa slug sản phẩm và slug bài viết khi mở rộng về sau, chi tiết sản phẩm đặt tại `/san-pham/[slug]` và chi tiết bài viết đặt tại `/bai-viet/[slug]` (đồng thời có thể hỗ trợ redirect/lookup thông minh nếu cần). Mọi liên kết sản phẩm/tin tức trong toàn bộ ứng dụng đều trỏ thống nhất về các route nội bộ này.
3. **Chuyển đổi ngôn ngữ (`VN / EN / 中文`):**
   - Bản gốc dùng widget Google Translate ẩn (`#google_language_translator`) kích hoạt qua 3 nút `VN / EN / 中文` trên Header. Ta sẽ giữ nguyên giao diện 3 nút ngôn ngữ kèm trạng thái active và tích hợp cơ chế chuyển ngữ tương thích trên client (kèm fallback sạch không gây lỗi hydration của React).
4. **Form Liên hệ, Form Ứng tuyển & Tìm kiếm:**
   - Hoạt động hoàn chỉnh phía client: kiểm tra dữ liệu bắt buộc (Họ tên, Email, Điện thoại, đính kèm file CV), hiển thị thông báo gửi thành công trực quan; ô Tìm kiếm trong `#modal_search` điều hướng sang `/tim-kiem?q=...` lọc thực tế trên danh sách Sản phẩm & Bài viết.
5. **Lightbox xem ảnh (thay thế Fancybox):**
   - Xây dựng `LightboxModal` nhẹ bằng React cho phép bấm phóng to ảnh sản phẩm, ảnh dược liệu thành phần, bằng khen thành tựu và thư viện ảnh y hệt Fancybox của bản gốc.
