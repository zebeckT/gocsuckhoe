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
  .replace(/(^|[}])section(\s*[{.]|\s+h2)/g, '$1#nang-tam-page section$2');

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
`;

const outDir = path.join(PROJECT_ROOT, 'src', 'styles');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, 'hoalinh-theme.css'),
  `/* Localized Dược Hoa Linh Theme Styles */\n${themeCss}\n\n/* Liên hệ Page Styles */\n#lien-he {\n}\n${lienHeCss}\n\n/* Nâng tầm chất sống Việt Scoped Styles */\n${nangTamCss}\n\n${extraCss}`,
  'utf8'
);

console.log('Generated src/styles/hoalinh-theme.css successfully!');
