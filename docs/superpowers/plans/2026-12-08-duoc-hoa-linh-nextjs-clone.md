# Dược Hoa Linh Next.js Frontend Clone Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a pixel-accurate 1:1 Next.js (App Router + TypeScript) frontend clone of `https://duochoalinh.vn/` covering the homepage, shared layout/modals, and all 20+ subpage routes with local static assets and cleanly separated typed data modules.

**Architecture:** Next.js App Router with TypeScript in `d:\Workspace\HoaLinh`, using `next/font/google` (`Be Vietnam Pro`, `Roboto Mono`), Swiper React for carousels, a custom React `HomeFullpage` scroll controller on desktop (`>=768px`), localized theme CSS & downloaded assets in `public/`, and structured typed datasets in `src/data/`.

**Tech Stack:** Next.js 15/16 (App Router), React 19, TypeScript, `swiper`, Vitest (or Node test runner) for data/search/route verification, ESLint.

**Spec:** `d:\Workspace\HoaLinh\docs\superpowers\specs\2026-12-08-duoc-hoa-linh-nextjs-clone-design.md`

## Global Constraints
- Brand colors: `#00a551` (primary green), `#8ebe3f` (accent lime green), `#3db04a` (tab green), `#4f4f4f` (body text).
- Responsive root `rem` scaling (`62.5%` desktop, `0.7575757576vw` between 768–1320px, `2.7777777778vw` mobile `<768px`) matching original theme CSS.
- Every internal link in Header, Footer, Home, and Subpages must resolve to an internal Next.js route without 404s or escaping back to `https://duochoalinh.vn/`.
- All theme background/icon assets referenced in CSS must be downloaded locally into `public/theme-assets/` so no broken icons or hotlink failures occur.

## Review Focus
- Broken CSS background asset URLs (`url(//duochoalinh.vn/...)`) if any theme image is missed during download.
- Scroll locking bug when navigating from Homepage (`/` with fullpage scroll) to a regular subpage (`/san-pham`, `/lien-he`) via SPA `<Link>`.
- Empty or diacritic-insensitive Vietnamese search queries in `/tim-kiem?q=...` returning proper matches or graceful empty state.
- Dynamic slug lookup for `/san-pham/[slug]`, `/bai-viet/[slug]`, and `/co-hoi-nghe-nghiep/[slug]` calling `notFound()` cleanly on unknown slugs while resolving all linked items.
- Mobile menu & modal overlay state resetting cleanly on route change.

---

### Task 1: Project Scaffolding & Local Asset Pipeline

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`
- Create: `scripts/download-assets.mjs`
- Create: `src/styles/hoalinh-theme.css`

- [ ] **Step 1: Initialize Next.js TypeScript project & install `swiper`**
- [ ] **Step 2: Build and run `scripts/download-assets.mjs` to extract and download all theme images/SVGs (`public/theme-assets/...`) and key upload images (`public/uploads/...`) from `duochoalinh.vn`, rewriting CSS URLs to local paths**
- [ ] **Step 3: Combine `theme.css`, `lien-he.css`, and `nang-tam.css` into `src/styles/hoalinh-theme.css` with all local `/theme-assets/...` paths and Next.js compatibility fixes**
- [ ] **Step 4: Verify zero missing CSS asset files via asset verification check**

### Task 2: TypeScript Models & Complete Structured Data Layer

**Files:**
- Create: `src/types/index.ts`
- Create: `src/data/navigation.ts`
- Create: `src/data/company.ts`
- Create: `src/data/home.ts`
- Create: `src/data/about.ts`
- Create: `src/data/products.ts`
- Create: `src/data/sustainability.ts`
- Create: `src/data/media.ts`
- Create: `src/data/careers.ts`
- Create: `src/lib/search.ts`

- [ ] **Step 1: Define interfaces for `MenuItem`, `HeroSlide`, `Product`, `ProductCategory`, `Ingredient`, `Post`, `AwardSlide`, `TimelineItem`, `JobPosting`, `OfficeInfo`**
- [ ] **Step 2: Populate authentic Hoa Linh datasets extracted from the live site (all 3 product categories + detailed products with ingredients, news/media posts across 4 categories, sustainability pillars/framework/activities, story tabs & 2001–2026 history timeline, awards, job postings, offices)**
- [ ] **Step 3: Implement Vietnamese diacritic-tolerant search helper `searchSiteContent(query: string)` in `src/lib/search.ts`**

### Task 3: Shared Layout, UI Context, Header, Footer, Fixed Contact & Modals

**Files:**
- Create: `src/context/UIContext.tsx`
- Create: `src/components/layout/Header.tsx`
- Create: `src/components/layout/Footer.tsx`
- Create: `src/components/layout/FixedContact.tsx`
- Create: `src/components/layout/SearchModal.tsx`
- Create: `src/components/layout/ShopChannelsModal.tsx`
- Create: `src/components/layout/ApplyJobModal.tsx`
- Create: `src/components/layout/Breadcrumb.tsx`
- Create: `src/components/common/LightboxModal.tsx`
- Create: `src/app/layout.tsx`
- Create: `src/app/not-found.tsx`

- [ ] **Step 1: Create `UIContext` managing `isSearchOpen`, `isShopModalOpen`, `applyJobTitle`, `isMobileMenuOpen`, `language`, and `lightboxImage`, auto-closing modals/menu on pathname changes**
- [ ] **Step 2: Implement `Header` (2-tier desktop nav, active route underline, dropdown submenus, mobile drawer + accordion toggles, `VN / EN / 中文` switcher, search trigger)**
- [ ] **Step 3: Implement `Footer` (intro + 4 menu columns, Hoa Linh logo + 3 regional offices, Facebook/YouTube + Hotline `1900 57 1255` + Bộ Công Thương badge, bottom legal bar)**
- [ ] **Step 4: Implement `FixedContact` (pulsing Buy Now / Messenger / Zalo icons), `SearchModal`, `ShopChannelsModal` (Lazada / Shopee / TikTok Shop), `ApplyJobModal`, `LightboxModal`, and `not-found.tsx`**

### Task 4: Homepage Fullpage Experience & Carousels (`/`)

**Files:**
- Create: `src/components/home/HomeClient.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Build `HomeClient` with 6 full-viewport sections on Desktop (`>=768px`) with smooth wheel/keyboard/touch section transitions, `#mouse_scroll` indicator hiding on footer section, and natural scroll on Mobile (`<768px`)**
- [ ] **Step 2: Build Hero Banner Swiper (`#slider` with PC & Mobile background images), Featured Products Swiper (`#slider_product`, 4 columns PC / 1 Mobile), and News-Events Swiper (`#slider_news`, 3 columns PC / 1 Mobile) plus Sections 1, 2, 3 with exact headings, icons, backgrounds, and CTA buttons**
- [ ] **Step 3: Ensure clean unmount restoring normal document scrolling when leaving `/`**

### Task 5: Brand Story, About Us & Sustainability Pages

**Files:**
- Create: `src/components/about/StorySidebar.tsx`
- Create: `src/app/nang-tam-chat-song-viet/page.tsx`
- Create: `src/app/ve-chung-toi/page.tsx`
- Create: `src/app/ve-chung-toi/cau-chuyen-hoa-linh/page.tsx`
- Create: `src/app/ve-chung-toi/trung-tam-nghien-cuu-san-pham/page.tsx`
- Create: `src/app/ve-chung-toi/nha-may-san-xuat/page.tsx`
- Create: `src/app/ve-chung-toi/thanh-tuu-dat-duoc/page.tsx`
- Create: `src/components/sustainability/SustainabilityHero.tsx`
- Create: `src/app/phat-trien-ben-vung/page.tsx`
- Create: `src/app/dinh-huong/page.tsx`
- Create: `src/app/khung-hanh-dong/page.tsx`
- Create: `src/app/hoat-dong-cu-the/page.tsx`
- Create: `src/app/doi-tac-va-phan-phoi/page.tsx`

- [ ] **Step 1: Implement `/nang-tam-chat-song-viet` (4 full-bleed sections: Hành trình, Phát huy tinh hoa Y Dược, Nuôi dưỡng vẻ đẹp Á Đông, Chăm sóc sức khỏe khoa học)**
- [ ] **Step 2: Implement `/ve-chung-toi` overview and the 4 subpages sharing `StorySidebar`: `cau-chuyen-hoa-linh` (6 interactive tabs including vertical-year history timeline), `trung-tam-nghien-cuu-san-pham`, `nha-may-san-xuat` (with 4 international certificate badges), and `thanh-tuu-dat-duoc` (2 tabs + Swiper award sliders + Lightbox preview)**
- [ ] **Step 3: Implement Sustainability pages (`dinh-huong` 5 pillars, `khung-hanh-dong` 5 interactive diagram sub-tabs, `hoat-dong-cu-the` Swiper + hover list, `phat-trien-ben-vung` entry) and `/doi-tac-va-phan-phoi`**

### Task 6: Products Hub, Category Grids & Dynamic Product Detail Pages

**Files:**
- Create: `src/components/products/ProductCategorySlider.tsx`
- Create: `src/components/products/ProductGridCard.tsx`
- Create: `src/components/products/ProductDetailClient.tsx`
- Create: `src/app/san-pham/page.tsx`
- Create: `src/app/duoc-pham/page.tsx`
- Create: `src/app/duoc-my-pham-va-lam-dep/page.tsx`
- Create: `src/app/thuc-pham-suc-khoe/page.tsx`
- Create: `src/app/san-pham/[slug]/page.tsx`

- [ ] **Step 1: Implement `/san-pham` overview page with 3 category banners (`#duoc-pham`, `#duoc-my-pham-va-lam-dep`, `#thuc-pham-suc-khoe`) and 4-column Swiper sliders**
- [ ] **Step 2: Implement `/duoc-pham`, `/thuc-pham-suc-khoe`, and `/duoc-my-pham-va-lam-dep` (including sticky sub-category filter bar `#product_cat_tab` for 6 personal care groups and 4-column shelf rows `.products`)**
- [ ] **Step 3: Implement `/san-pham/[slug]` with sticky main + thumbnail Swiper gallery, Lightbox zoom, 2-column herbal ingredient tables (`.table_thanhphan`), circular herbal ingredient gallery, usage/dosage details, and related products slider**

### Task 7: Media/News, Careers, Contact, Search & Legal Pages

**Files:**
- Create: `src/components/media/PostCard.tsx`
- Create: `src/components/media/MediaCategoryListing.tsx`
- Create: `src/app/truyen-thong/page.tsx`
- Create: `src/app/tin-tuc-su-kien/page.tsx`
- Create: `src/app/chien-dich-quang-cao/page.tsx`
- Create: `src/app/thu-vien/page.tsx`
- Create: `src/app/goc-suc-khoe/page.tsx`
- Create: `src/app/bai-viet/[slug]/page.tsx`
- Create: `src/app/tuyen-dung/page.tsx`
- Create: `src/app/moi-truong-lam-viec/page.tsx`
- Create: `src/app/co-hoi-nghe-nghiep/page.tsx`
- Create: `src/app/co-hoi-nghe-nghiep/[slug]/page.tsx`
- Create: `src/app/lien-he/page.tsx`
- Create: `src/app/tim-kiem/page.tsx`
- Create: `src/app/chinh-sach-bao-mat/page.tsx`
- Create: `src/app/dieu-khoan-su-dung/page.tsx`

- [ ] **Step 1: Implement `/truyen-thong` hub (4 category sections, each with featured `.post.top` + 3-column Swiper) and the 4 category archive pages with pagination**
- [ ] **Step 2: Implement `/bai-viet/[slug]` article detail page with breadcrumb, formatted content, related posts sidebar, and Hoa Linh YouTube video widget**
- [ ] **Step 3: Implement `/tuyen-dung`, `/moi-truong-lam-viec` (2 SVG icon tabs), `/co-hoi-nghe-nghiep` (location/department filter + job table), and `/co-hoi-nghe-nghiep/[slug]` (job detail + "Ứng tuyển ngay" modal trigger)**
- [ ] **Step 4: Implement `/lien-he` (hero + hotline + 3 company cards + validated interactive contact form), `/tim-kiem` search results page, and legal pages (`/chinh-sach-bao-mat`, `/dieu-khoan-su-dung`)**

### Task 8: End-to-End Build, Route Verification & Quality Check

**Files:**
- Create: `scripts/verify-routes.mjs`

- [ ] **Step 1: Run TypeScript typecheck (`npx tsc --noEmit`) and production build (`npm run build`) and fix any issues**
- [ ] **Step 2: Start local server and run automated route & asset verification across all 24+ routes confirming HTTP 200 and zero broken local asset references**
