import fs from 'node:fs';
import path from 'node:path';

const SCRATCH_DIR = 'C:\\Users\\MR.Pac\\.gemini\\antigravity\\brain\\e9c8cb37-8287-46d2-bb35-cb649b5e2c3c\\scratch';
const PROJECT_ROOT = 'd:\\Workspace\\HoaLinh';

function localizeCss(css) {
  return css.replace(
    /(?:https?:)?\/\/duochoalinh\.vn\/wp-content\/themes\/hoalinh\/assets\/+([^"')\s?]+)/g,
    (_, rel) => `/theme-assets/${rel.replace(/^\/+/, '')}`
  );
}

const themeCss = localizeCss(fs.readFileSync(path.join(SCRATCH_DIR, 'theme.css'), 'utf8'));
const lienHeCss = localizeCss(fs.readFileSync(path.join(SCRATCH_DIR, 'lien-he.css'), 'utf8'));

// Scope nang-tam.css generic `section{...}` rules under `#nang-tam-page` so they don't pollute other pages!
let nangTamCss = localizeCss(fs.readFileSync(path.join(SCRATCH_DIR, 'nang-tam.css'), 'utf8'));
nangTamCss = nangTamCss
  .replace(/(^|[{}])section(\s*[{.]|\s+h2)/g, '$1#nang-tam-page section$2');

const extraCss = `
/* Next.js & Swiper v11 compatibility + Fullpage smooth transitions */
html {
  scroll-behavior: smooth;
}

body.fp-locked {
  overflow: hidden;
  padding-top: 0 !important;
}

#fullpage.fp-desktop-mode {
  height: 100vh;
  overflow: hidden;
  position: relative;
}

#fullpage.fp-desktop-mode .fp-track {
  transition: transform 0.75s cubic-bezier(0.645, 0.045, 0.355, 1);
  will-change: transform;
}

#fullpage.fp-desktop-mode .section {
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

#fullpage.fp-desktop-mode #section_slider.section {
  padding-top: 9.2rem;
  justify-content: flex-start;
}

#fullpage.fp-desktop-mode #section4.section,
#fullpage.fp-desktop-mode #section5.section {
  padding-top: 9.2rem;
  justify-content: center;
}

#fullpage.fp-desktop-mode #section_footer.section {
  height: auto;
  min-height: 100vh;
  justify-content: flex-end;
  overflow-y: auto;
}

@media screen and (max-width: 767px) {
  #fullpage .section {
    height: auto !important;
    min-height: auto;
    padding-top: 3rem;
    padding-bottom: 3rem;
  }
  #fullpage #section_slider.section {
    padding-top: 0;
    padding-bottom: 0;
  }
  #fullpage #section1.section,
  #fullpage #section2.section,
  #fullpage #section3.section {
    min-height: 56rem;
  }
  #fullpage #section_footer.section {
    padding-top: 0;
    padding-bottom: 0;
  }
}

/* Fix Swiper v11 default button SVG icons hiding so custom background arrows show cleanly */
.slider_btn svg,
.product_cat_slider .swiper-button-next svg,
.product_cat_slider .swiper-button-prev svg,
.slide_award .swiper-button-next svg,
.slide_award .swiper-button-prev svg {
  display: none !important;
}

.slider_btn {
  cursor: pointer;
  z-index: 20;
}

#section_slider .swiper,
#section_slider .swiper-container {
  width: 100%;
  height: 100%;
  position: relative;
}

/* Submenu shadow & pointer improvements */
@media screen and (min-width: 768px) {
  #primary_menu > ul > li.has-sub-menu .sub-menu {
    box-shadow: 0 0.6rem 2rem rgba(0, 0, 0, 0.12);
    z-index: 100;
  }
  #primary_menu > ul > li.has-sub-menu .sub-menu a {
    font-size: 1.35rem;
    padding: 0.4rem 0;
    display: block;
    transition: color 0.2s;
  }
  #primary_menu > ul > li.has-sub-menu .sub-menu a:hover {
    color: #00a551;
  }
}

/* Lightbox modal */
.lightbox_modal {
  position: fixed;
  inset: 0;
  z-index: 10005;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}
.lightbox_modal img {
  max-width: 90vw;
  max-height: 80vh;
  object-fit: contain;
  background: #fff;
  border-radius: 0.8rem;
  padding: 0.8rem;
}
.lightbox_modal .lightbox_caption {
  color: #fff;
  margin-top: 1.5rem;
  font-size: 1.6rem;
  text-align: center;
}
.lightbox_modal .lightbox_close {
  position: absolute;
  top: 2rem;
  right: 2.5rem;
  width: 4.4rem;
  height: 4.4rem;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.5);
  background: rgba(0,0,0,0.5);
  color: #fff;
  font-size: 2.6rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Search page & Policy pages */
.page_banner_simple {
  background: linear-gradient(135deg, #00a551 0%, #8ebe3f 100%);
  color: #fff;
  padding: 5rem 0;
  text-align: center;
}
.page_banner_simple h1 {
  font-size: 3.2rem;
  font-weight: 700;
  margin-bottom: 1rem;
}
.search_tabs {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 3rem;
  border-bottom: 1px solid #e2e2e2;
  padding-bottom: 1.5rem;
  flex-wrap: wrap;
}
.search_tab_btn {
  padding: 0.8rem 2.4rem;
  border-radius: 4rem;
  border: 1px solid #00a551;
  background: #fff;
  color: #00a551;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  font-size: 1.4rem;
  transition: 0.25s;
}
.search_tab_btn.active,
.search_tab_btn:hover {
  background: #00a551;
  color: #fff;
}
.form_feedback_success {
  margin-top: 2rem;
  padding: 1.5rem 2rem;
  border-radius: 1.2rem;
  background: #eaf8ef;
  border: 1px solid #00a551;
  color: #007a3b;
  font-weight: 500;
  text-align: center;
}
.form_feedback_error {
  margin-top: 1.5rem;
  padding: 1.2rem 1.8rem;
  border-radius: 1rem;
  background: #fff2f2;
  border: 1px solid #e53935;
  color: #c62828;
  font-size: 1.4rem;
}

/* Single-row clean, spacious Corporate Header with Flag Language Switcher */
@media screen and (min-width: 768px) {
  body {
    padding-top: 8.2rem;
  }
  #fullpage.fp-desktop-mode #section_slider.section,
  #fullpage.fp-desktop-mode #section4.section,
  #fullpage.fp-desktop-mode #section5.section {
    padding-top: 8.2rem;
  }
  #fullpage #slider .swiper-wrapper .image {
    height: calc(100vh - 8.2rem);
  }
  #site_header.header_single_row {
    background-color: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    filter: drop-shadow(0 0.2rem 0.8rem rgba(0, 0, 0, 0.05));
  }
  #site_header.header_single_row .header_wrap {
    max-width: 1340px;
    padding-left: 2.8rem;
    padding-right: 2.8rem;
    padding-top: 0;
    min-height: 8.2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4rem;
  }
  #site_header.header_single_row .header_logo {
    display: flex;
    align-items: center;
    flex-shrink: 0;
    max-width: none;
    padding: 0;
  }
  #site_header.header_single_row .header_logo .logo {
    width: 18.8rem;
  }
  #site_header.header_single_row .header_right {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    align-self: stretch;
    flex: 1;
    padding-left: 3.2rem;
    position: relative;
  }
  #site_header.header_single_row .header_right::before {
    content: "";
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 1px;
    height: 3.4rem;
    background-color: #e6e6e6;
  }
  #site_header.header_single_row .header_right_bot {
    margin-top: 0;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    align-self: stretch;
    gap: 2.4rem;
  }
  #site_header.header_single_row #primary_menu {
    align-self: stretch;
    display: flex;
    align-items: stretch;
    margin-left: auto;
    margin-right: 0.8rem;
  }
  #site_header.header_single_row #primary_menu > ul {
    align-items: stretch;
    gap: 2.2rem;
  }
  #site_header.header_single_row #primary_menu > ul > li {
    display: flex;
    align-items: center;
  }
  #site_header.header_single_row #primary_menu > ul > li > a {
    padding: 0 0.2rem;
    height: 100%;
    display: flex;
    align-items: center;
    white-space: nowrap;
    font-size: 1.48rem;
    font-weight: 500;
    color: #3a3a3a;
    letter-spacing: -0.01em;
    transition: color 0.2s ease;
  }
  #site_header.header_single_row #primary_menu > ul > li:hover > a,
  #site_header.header_single_row #primary_menu > ul > li.current > a {
    color: #00a551;
  }
  #site_header.header_single_row #primary_menu > ul > li > a::after {
    height: 0.32rem;
    border-radius: 0.3rem 0.3rem 0 0;
  }
  #site_header.header_single_row #primary_menu > ul > li.has-sub-menu .sub-menu {
    width: 24.5rem;
    padding: 1.2rem 1.6rem;
    gap: 0.4rem;
    border-radius: 0.8rem;
    border: 1px solid rgba(0, 0, 0, 0.06);
    box-shadow: 0 1.2rem 2.8rem rgba(0, 0, 0, 0.1);
  }
  #site_header.header_single_row #primary_menu > ul > li.has-sub-menu .sub-menu li a {
    font-size: 1.38rem;
    font-weight: 400;
    color: #4f4f4f;
    padding: 0.65rem 0.8rem;
    border-radius: 0.5rem;
    transition: all 0.2s ease;
  }
  #site_header.header_single_row #primary_menu > ul > li.has-sub-menu .sub-menu li a::after {
    display: none !important;
  }
  #site_header.header_single_row #primary_menu > ul > li.has-sub-menu .sub-menu li a:hover,
  #site_header.header_single_row #primary_menu > ul > li.has-sub-menu .sub-menu li.current a {
    color: #00a551;
    background-color: rgba(0, 165, 81, 0.06);
    font-weight: 500;
  }
}

@media screen and (min-width: 768px) and (max-width: 1180px) {
  #site_header.header_single_row .header_wrap {
    gap: 2rem;
    padding-left: 1.8rem;
    padding-right: 1.8rem;
  }
  #site_header.header_single_row .header_right {
    padding-left: 1.8rem;
  }
  #site_header.header_single_row #primary_menu > ul {
    gap: 1.4rem;
  }
  #site_header.header_single_row #primary_menu > ul > li > a {
    font-size: 1.35rem;
  }
}

.header_actions {
  display: flex;
  align-items: center;
  gap: 1.4rem;
  flex-shrink: 0;
}

.header_actions .btn_search {
  border: none;
  cursor: pointer;
  width: 3.4rem;
  height: 3.4rem;
  border-radius: 50%;
  padding: 0;
  background-color: #f6f8f7;
  background-size: 1.65rem;
  background-position: center;
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.header_actions .btn_search:hover {
  background-color: rgba(0, 165, 81, 0.12);
  transform: translateY(-1px);
}

.language_flags {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  list-style: none;
  margin: 0;
  padding: 0 0 0 1.4rem;
  border-left: 1px solid #e2e2e2;
}

.language_flags li::after {
  content: none !important;
}

.language_flags .flag_btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.3rem;
  border-radius: 0.5rem;
  border: 1.5px solid transparent;
  background: transparent;
  cursor: pointer;
  opacity: 0.68;
  transition: all 0.2s ease;
}

.language_flags .flag_btn svg {
  display: block;
  border-radius: 0.2rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.16);
}

.language_flags .flag_btn:hover,
.language_flags .flag_btn.active {
  opacity: 1;
  transform: translateY(-1px);
}

.language_flags .flag_btn.active {
  border-color: #00a551;
  background-color: rgba(0, 165, 81, 0.08);
}

@media screen and (max-width: 767px) {
  #site_header.header_single_row .header_right_bot {
    flex-direction: column;
    gap: 1.5rem;
  }
  .header_actions {
    width: 100%;
    padding: 1rem 1.5rem;
    justify-content: flex-start;
  }
  .header_actions .btn_search {
    display: none;
  }
  .language_flags {
    border-left: none;
    padding-left: 0;
    gap: 1.2rem;
  }
  .language_flags .flag_btn svg {
    width: 3rem;
    height: 2rem;
  }
}

/* Global Font Enforcement: Be Vietnam Pro everywhere across the entire website */
html,
body,
button,
input,
select,
textarea,
table,
th,
td,
h1,
h2,
h3,
h4,
h5,
h6,
#lich-su-phat-trien .histories .timeline:after,
.post-type-product:not(.acf_content),
.product_content {
  font-family: "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
}

/* Completely remove legacy Hoa Linh background logos & lotus icons so zero overlap ever happens */
.logo,
#fullpage .section_top_content .logo_text,
footer .hoalinh_info .logo_hoalinh a {
  background: none !important;
  background-image: none !important;
  width: auto !important;
  aspect-ratio: auto !important;
  text-indent: 0 !important;
  overflow: visible !important;
}

footer .hoalinh_info .logo_hoalinh a:hover {
  filter: none !important;
  opacity: 0.95;
}

/* Replace Hoa Linh lotus section icons with Logo 29 across Media / Blog / Category titles & News fallback */
.blog_title::before,
.single_ttsk .blog_title::before {
  background: url(/brand/logo-header-120h.png) left center / contain no-repeat !important;
  margin-right: 0.8rem;
}

.post .thumbnail a .post_title {
  background: #0d6e3a url(/brand/post-fallback.png) center / cover no-repeat !important;
}

/* New Brand Logo 29 Lockups (Header, Footer, Home Section 1, Shop Modal) */
.brand_logo_link {
  display: inline-flex;
  align-items: center;
  gap: 1.1rem;
  text-decoration: none;
  color: inherit;
  transition: opacity 0.2s ease;
}

.brand_logo_link:hover {
  opacity: 0.92;
}

.brand_logo_img {
  height: 5.2rem;
  width: auto;
  object-fit: contain;
  flex-shrink: 0;
}

.brand_logo_text {
  display: flex;
  flex-direction: column;
  line-height: 1.22;
}

.brand_logo_text small {
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: #555;
  text-transform: uppercase;
}

.brand_logo_text strong {
  font-size: 1.52rem;
  font-weight: 700;
  color: #008a42;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

@media screen and (max-width: 767px) {
  .brand_logo_img {
    height: 4.2rem;
  }
  .brand_logo_text small {
    font-size: 0.95rem;
  }
  .brand_logo_text strong {
    font-size: 1.32rem;
  }
}

footer .hoalinh_info .logo_hoalinh {
  margin-bottom: 3.6rem;
}

footer .hoalinh_info .logo_hoalinh a.footer_brand_lockup {
  display: inline-flex !important;
  align-items: center;
  gap: 1.8rem;
  text-decoration: none;
  color: #fff;
  max-width: 100%;
}

.footer_brand_lockup .footer_brand_img {
  height: 7.2rem;
  width: auto;
  object-fit: contain;
  background: #ffffff;
  padding: 0.7rem 1rem;
  border-radius: 1.4rem;
  box-shadow: 0 0.4rem 1.4rem rgba(0, 0, 0, 0.18);
  flex-shrink: 0;
}

.footer_brand_lockup .footer_brand_text {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.footer_brand_lockup .footer_brand_text strong {
  font-size: 1.9rem;
  font-weight: 700;
  line-height: 1.3;
  color: #ffffff;
  letter-spacing: 0.01em;
}

.footer_brand_lockup .footer_brand_text span {
  font-size: 1.3rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.92);
  letter-spacing: 0.03em;
}

@media screen and (max-width: 767px) {
  footer .hoalinh_info .logo_hoalinh a.footer_brand_lockup {
    flex-direction: row;
    align-items: center;
    gap: 1.2rem;
  }
  .footer_brand_lockup .footer_brand_img {
    height: 5.4rem;
    padding: 0.5rem 0.7rem;
  }
  .footer_brand_lockup .footer_brand_text strong {
    font-size: 1.45rem;
  }
  .footer_brand_lockup .footer_brand_text span {
    font-size: 1.1rem;
  }
}

.section1_brand_header {
  display: inline-flex;
  align-items: center;
  gap: 1.4rem;
  margin-bottom: 4.5rem;
}

.section1_brand_header img {
  height: 6rem;
  width: auto;
  object-fit: contain;
}

.section1_brand_header strong {
  display: block;
  font-size: 1.7rem;
  font-weight: 700;
  color: #00a551;
  line-height: 1.25;
}

.section1_brand_header span {
  display: block;
  font-size: 1.2rem;
  color: #666;
  font-weight: 500;
  letter-spacing: 0.02em;
}

@media screen and (max-width: 767px) {
  .section1_brand_header {
    margin-bottom: 2rem;
  }
  .section1_brand_header img {
    height: 4.4rem;
  }
  .section1_brand_header strong {
    font-size: 1.35rem;
  }
  .section1_brand_header span {
    font-size: 1.05rem;
  }
}

.modal_brand_logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;
  margin-bottom: 1.8rem;
  text-align: center;
}

.modal_brand_logo img {
  height: 6.4rem;
  width: auto;
  object-fit: contain;
}

.modal_brand_logo strong {
  font-size: 1.5rem;
  color: #00a551;
}
`;

const outDir = path.join(PROJECT_ROOT, 'src', 'styles');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, 'hoalinh-theme.css'),
  `/* Localized Dược Hoa Linh Theme Styles */\n${themeCss}\n\n/* Liên hệ Page Styles */\n#lien-he {\n}\n${lienHeCss}\n\n/* Nâng tầm chất sống Việt Scoped Styles */\n${nangTamCss}\n\n${extraCss}`,
  'utf8'
);

console.log('Generated src/styles/hoalinh-theme.css successfully!');
