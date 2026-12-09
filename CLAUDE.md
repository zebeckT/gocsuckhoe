# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Next.js 15 App Router + React 19 + TypeScript, npm.

- `npm run dev` — dev server (http://localhost:3000)
- `npm run build` / `npm start` — production build and serve
- `node_modules/.bin/tsc --noEmit` — type check (passes; there is no `typecheck` script)
- `npm run lint` — **not usable as-is**: no ESLint config exists in the repo (the plan mentions `eslint.config.mjs`, but it was never created), so `next lint` will prompt for setup.
- `npm test` — runs `node --test tests/*.test.mjs`, but there is no `tests/` directory, so it exits 0 with zero tests. To test a single module, create a test file first, then run `node --test tests/<name>.test.mjs`.
- `node scripts/verify-routes.mjs` — starts `next start` on port 3456 and checks every route. Run `npm run build` first.
- `node scripts/verify-assets.mjs` — checks that every `/theme-assets/...` and `/uploads/...` path referenced in `src/` exists in `public/`.
- `scripts/build-css.mjs` and `scripts/download-assets.mjs` read from and write to hardcoded absolute paths (`C:\Users\MR.Pac\.gemini\...` scratch folder, `d:\Workspace\HoaLinh`). They are one-off migration tools and will not run from another location without editing. `src/styles/hoalinh-theme.css` has since been edited by hand (rebrand fixes, `#nang-tam-page` scoping, footer lockup), so `build-css.mjs` no longer reproduces it: edit the CSS file directly and do not rerun the generator.
- `scripts/rebrand-images.ps1` and `scripts/fix-banners.ps1` are one-off rebrand tools that paint Logo 29 over images in `public/` in place. They are not idempotent (rerunning paints over their own output), and `fix-banners.ps1` re-downloads the original banners first.

## Architecture

**Content is a static, typed data layer.** There is no backend, CMS, or database. All site content lives in `src/data/*.ts` (`home`, `products`, `media`, `careers`, `about`, `sustainability`, `navigation`), typed by `src/types/index.ts`. Pages import from these modules directly, and `generateStaticParams` pre-renders the dynamic routes (`/san-pham/[slug]`, `/bai-viet/[slug]`, `/co-hoi-nghe-nghiep/[slug]`). The design intent (see `docs/superpowers/specs/`) is to swap these modules for API/CMS fetches later, so keep components reading from `src/data` rather than hardcoding copy.

**Global shell lives in `src/app/layout.tsx`.** It wraps everything in `UIProvider` (`src/context/UIContext.tsx`) and mounts `Header`, `GlobalFooter`, `FixedContact`, and `GlobalModals`. `UIContext` holds all cross-page UI state: search, mobile menu, the marketplace shop modal (Shopee/Lazada/TikTok Shop links are opened through it rather than sold on-site), the job-apply modal, the image lightbox, and a `language` value (`vi | en | zh-CN`). It also resets modals and the mobile menu on every pathname change. Modals and menus are opened through `useUI()`, not with local state in each page.

**Homepage is a custom "fullpage" scroller.** `src/components/home/HomeClient.tsx` implements its own section-by-section scroll with wheel and keyboard handlers. It switches on at `window.innerWidth >= 768` and adds `fp-desktop-mode` / `fp-locked` body classes that the theme CSS depends on. On mobile the sections stack normally. Changes to home layout affect both modes, so test both widths. Other pages do not use this controller.

**Styling is one global theme file plus rem scaling.** `src/styles/hoalinh-theme.css` is the localized copy of the original WordPress theme CSS (with `theme.css`, `lien-he.css`, and `nang-tam.css` concatenated and scoped). It is imported once in the root layout. The root font size scales with the viewport (62.5% on desktop, a vw-based value between 768–1320px, and a different vw-based value below 768px), so `rem` values are viewport-dependent. No CSS framework is used. Prefer the existing theme class names over adding new ones; the page markup mirrors the original site's class structure. Brand colors: `#00a551`, `#8ebe3f`, `#3db04a`, body text `#4f4f4f`. Fonts are loaded via a Google Fonts `<link>` in the layout (Be Vietnam Pro, Roboto Mono).

**Assets are local.** Images and SVGs live under `public/theme-assets/` (theme) and `public/uploads/` (content). `next.config.ts` sets `images.unoptimized: true`, so `next/image` does not optimize. Always reference local `/theme-assets/...` or `/uploads/...` paths; hotlinking `duochoalinh.vn` is intentionally avoided.

**Search is client-side and in-memory.** `src/lib/search.ts` filters products, media posts, and job postings with diacritic-insensitive matching via `normalizeVietnamese` (strips accents, maps `đ`→`d`). `/tim-kiem` (a client page reading `?q=`) calls it in the browser. Use the same normalization for any new search.

**Third-party scripts:** the root layout loads Google Translate (`google_language_translator`, hidden by CSS) and the Swiper CSS. Swiper components are client components. Most interactive pages are `'use client'` (22 files), while data-only pages stay server components. Keep that split when adding pages.

**Language and copy:** the site is Vietnamese (`<html lang="vi">`) and most data strings are Vietnamese. Keep new copy in Vietnamese, with diacritics, to match the existing data.
