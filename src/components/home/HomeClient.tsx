'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { HOME_HERO_SLIDES } from '@/data/home';
import { getFeaturedHomeProducts } from '@/data/products';
import { getHomeNewsPosts } from '@/data/media';
import { FooterElement } from '@/components/layout/Footer';
import { COMPANY } from '@/data/company';

const TOTAL_SECTIONS = 7; // 0: Hero, 1: Nâng tầm, 2: Chuyên môn, 3: Công nghệ, 4: Sản phẩm, 5: Tin tức, 6: Footer

export default function HomeClient() {
  const featuredProducts = getFeaturedHomeProducts();
  const homeNews = getHomeNewsPosts();

  const [isDesktop, setIsDesktop] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const isAnimatingRef = useRef(false);
  const footerSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const checkViewport = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);
      if (!desktop) {
        setActiveIndex(0);
      }
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  // Manage body classes exactly like original fullpage.js (`home`, `fp-viewing-N`, `fp-locked`)
  useEffect(() => {
    document.body.classList.add('home');
    if (isDesktop) {
      document.body.classList.add('fp-locked');
    } else {
      document.body.classList.remove('fp-locked');
    }

    for (let i = 0; i < TOTAL_SECTIONS; i++) {
      document.body.classList.remove(`fp-viewing-${i}`);
    }
    document.body.classList.add(`fp-viewing-${activeIndex}`);

    return () => {
      document.body.classList.remove('home', 'fp-locked');
      for (let i = 0; i < TOTAL_SECTIONS; i++) {
        document.body.classList.remove(`fp-viewing-${i}`);
      }
    };
  }, [isDesktop, activeIndex]);

  // Track the footer's natural height so it can be bottom-aligned on desktop.
  const [footerHeight, setFooterHeight] = useState(0);
  useEffect(() => {
    const el = footerSectionRef.current;
    if (!isDesktop || !el) return;
    const update = () => setFooterHeight(el.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el, { box: 'border-box' });
    return () => ro.disconnect();
  }, [isDesktop]);

  const goToSection = useCallback((nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= TOTAL_SECTIONS || isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setActiveIndex(nextIdx);
    setTimeout(() => {
      isAnimatingRef.current = false;
    }, 800);
  }, []);

  // Wheel & Keyboard fullpage navigation on Desktop
  useEffect(() => {
    if (!isDesktop) return;

    const handleWheel = (e: WheelEvent) => {
      // Do not hijack scroll if a modal is open
      if (document.querySelector('.modal.show') || document.querySelector('.lightbox_modal')) {
        return;
      }
      if (isAnimatingRef.current) {
        e.preventDefault();
        return;
      }

      if (Math.abs(e.deltaY) < 25) return;
      e.preventDefault();
      if (e.deltaY > 0) {
        goToSection(activeIndex + 1);
      } else {
        goToSection(activeIndex - 1);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('.modal.show') || document.querySelector('.lightbox_modal')) {
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goToSection(activeIndex + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goToSection(activeIndex - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSection(0);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDesktop, activeIndex, goToSection]);

  const sectionsContent = (
    <>
      {/* SECTION 0: HERO SLIDER */}
      <section className="section" id="section_slider">
        <div id="slider" className="swiper-container" style={{ position: 'relative', width: '100%' }}>
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            // Swiper cần đủ slide để lặp vòng; với ít slide thì tua về slide đầu.
            loop={HOME_HERO_SLIDES.length > 2}
            rewind={HOME_HERO_SLIDES.length <= 2}
            autoplay={{ delay: 7000, disableOnInteraction: false }}
            slidesPerView={1}
            navigation={{
              nextEl: '.hero_btn_next',
              prevEl: '.hero_btn_prev',
            }}
            pagination={{
              el: '.slider_pagination',
              clickable: true,
            }}
          >
            {HOME_HERO_SLIDES.map((slide) => {
              const inner = (
                <>
                  <div
                    className="image only_pc"
                    style={{ backgroundImage: `url(${slide.pcImage})` }}
                    role="img"
                    aria-label={slide.alt}
                  />
                  <div
                    className="image only_sp"
                    style={{ backgroundImage: `url(${slide.mobileImage})` }}
                    role="img"
                    aria-label={slide.alt}
                  />
                </>
              );

              return (
                <SwiperSlide key={slide.id}>
                  {slide.href ? <Link href={slide.href}>{inner}</Link> : inner}
                </SwiperSlide>
              );
            })}
          </Swiper>

          <div className="swiper-pagination slider_pagination" />
          <div className="container">
            <div className="slider_btn slider_btn_prev hero_btn_prev swiper-button-prev" />
            <div className="slider_btn slider_btn_next hero_btn_next swiper-button-next" />
          </div>
        </div>
      </section>

      {/* SECTION 1: NÂNG TẦM CHẤT SỐNG VIỆT */}
      <section className="section" id="section1">
        <div className="container">
          <div className="section_top_content">
            <div className="section1_brand_header notranslate" translate="no">
              <img src={COMPANY.logoHeader} alt={COMPANY.name} />
              <div>
                <strong>{COMPANY.nameUpper}</strong>
                <span>{COMPANY.englishName}</span>
              </div>
            </div>
            <h2 className="section_top_title">
              Nâng tầm <br className="only_pc" />
              chất sống Việt
            </h2>
            <div className="section_top_text">
              <p>
                Tự hào <b>{COMPANY.name}</b>, tận tâm chăm sóc sức khoẻ người Việt và kết nối giao
                thương bền vững, nỗ lực không ngừng trên hành trình nâng cao chất lượng cuộc sống
                cho mọi người, mọi gia đình trên khắp mọi miền đất nước.
              </p>
            </div>
            <div className="section_top_action">
              <Link className="btn" href="/ve-chung-toi/cau-chuyen-hoa-linh">
                Câu chuyện thương hiệu
              </Link>
              <Link className="btn" href="/dinh-huong">
                Phát triển bền vững
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: NỀN TẢNG CHUYÊN MÔN Y - DƯỢC */}
      <section className="section" id="section2">
        <div className="container">
          <div className="section_top_content">
            <h2 className="section_top_title">
              Nền tảng chuyên <br className="only_pc" />
              môn
              <br className="only_sp" /> Y - Dược
            </h2>
            <div className="section_top_text">
              <p>
                Được thành lập và điều hành bởi đội ngũ thầy thuốc là các dược sĩ, bác sĩ giỏi chuyên
                môn, sản phẩm của <b>XNK Trung ương 29</b> được định hướng chất lượng theo những tiêu
                chuẩn khắt khe trong ngành Y – Dược, yếu tố hiệu quả và an toàn, lành tính luôn được
                đặt lên hàng đầu.
              </p>
            </div>
            <div className="section_top_action">
              <Link className="btn btn_more" href="/ve-chung-toi/trung-tam-nghien-cuu-san-pham">
                Xem thêm
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TIÊN PHONG CÔNG NGHỆ HIỆN ĐẠI */}
      <section className="section" id="section3">
        <div className="container">
          <div className="section_top_content">
            <h2 className="section_top_title">
              Tiên phong <br />
              công nghệ hiện đại
            </h2>
            <div className="section_top_text">
              <p>
                Tiến bộ khoa học, đổi mới công nghệ là đòn bẩy mạnh mẽ giúp doanh nghiệp nâng cao năng
                suất và chất lượng sản phẩm. <strong>XNK Trung ương 29</strong> luôn ưu tiên ứng dụng
                công nghệ tiên tiến, dây chuyền sản xuất hiện đại bậc nhất nhằm đảm bảo tối ưu hoá
                chất lượng sản phẩm.
              </p>
            </div>
            <div className="section_top_action">
              <Link className="btn btn_more" href="/ve-chung-toi/nha-may-san-xuat">
                Xem thêm
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: KHÁM PHÁ SẢN PHẨM */}
      <section className="section" id="section4">
        <div className="container">
          <div className="section_top_content" style={{ paddingBottom: '2rem', paddingTop: '2rem' }}>
            <h2 className="section_top_title">
              Khám phá ngay <span className="sm">các sản phẩm từ XNK Trung ương 29</span>
            </h2>
            <p className="section_top_text">
              Mỗi sản phẩm của <span className="strong">XNK Trung ương 29</span> là cả một câu chuyện
              dài về trái tim nhạy cảm với những vấn đề sức khỏe con người và khối óc nhạy bén trong
              chuyên môn của những người làm nghề Y - Dược.
            </p>
            <div className="section_top_action" style={{ marginTop: '2.4rem' }}>
              <Link className="btn" href="/duoc-pham">
                Dược phẩm
              </Link>
              <Link className="btn" href="/duoc-my-pham-va-lam-dep">
                Dược mỹ phẩm &amp; Làm đẹp
              </Link>
              <Link className="btn" href="/thuc-pham-suc-khoe">
                Thực phẩm sức khỏe
              </Link>
            </div>
          </div>
        </div>

        <div className="slider_wrap">
          <div className="container">
            <div id="slider_product" className="swiper-container">
              <Swiper
                modules={[Autoplay, Navigation]}
                loop
                autoplay={{ delay: 7000, disableOnInteraction: false }}
                slidesPerView={1}
                navigation={{
                  nextEl: '.slider_product_next',
                  prevEl: '.slider_product_prev',
                }}
                breakpoints={{
                  320: { slidesPerView: 1, spaceBetween: 0 },
                  768: { slidesPerView: 3, spaceBetween: 16 },
                  1024: { slidesPerView: 4, spaceBetween: 20 },
                }}
              >
                {featuredProducts.map((product) => (
                  <SwiperSlide key={product.slug}>
                    <div className="product">
                      <Link href={`/san-pham/${product.slug}`}>
                        <div className="image" style={{ height: '21rem', display: 'flex', alignItems: 'center' }}>
                          <img
                            src={product.image}
                            alt={product.fullTitle}
                            style={{ maxHeight: '20rem', width: 'auto', objectFit: 'contain' }}
                          />
                        </div>
                        <div className="detail">
                          <h3 className="name">
                            <span>{product.prefix} </span>
                            {product.name}
                          </h3>
                          <p>{product.shortDesc}</p>
                        </div>
                      </Link>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div className="slider_btn slider_btn_prev slider_product_prev swiper-button-prev" />
            <div className="slider_btn slider_btn_next slider_product_next swiper-button-next" />
          </div>
        </div>
      </section>

      {/* SECTION 5: TIN TỨC - SỰ KIỆN */}
      <section className="section" id="section5">
        <div className="container">
          <div className="section_top_content" style={{ paddingBottom: '2rem', paddingTop: '2rem' }}>
            <h2 className="section_top_title">Tin tức - Sự kiện</h2>
            <p className="section_top_text">
              Đừng bỏ lỡ các <span className="strong">Tin tức - Sự kiện</span> của công ty và thông
              tin truyền thông hữu ích từ nhãn hàng các bạn nhé!
            </p>
          </div>
        </div>

        <div className="slider_wrap">
          <div className="container">
            <div id="slider_news" className="swiper-container">
              <Swiper
                modules={[Autoplay, Navigation]}
                loop
                autoplay={{ delay: 7000, disableOnInteraction: false }}
                slidesPerView={1}
                navigation={{
                  nextEl: '.slider_news_next',
                  prevEl: '.slider_news_prev',
                }}
                breakpoints={{
                  320: { slidesPerView: 1, spaceBetween: 12 },
                  768: { slidesPerView: 2, spaceBetween: 16 },
                  1024: { slidesPerView: 3, spaceBetween: 20 },
                }}
              >
                {homeNews.map((post) => (
                  <SwiperSlide key={post.slug}>
                    <div className="news">
                      <div className="thumbnail">
                        <Link
                          href={`/bai-viet/${post.slug}`}
                          title={post.title}
                          style={
                            !post.thumbnail
                              ? {
                                  background:
                                    '#d6f9ea url(/theme-assets/img/common/duoc-pham-Hoa-Linh.png) center/cover no-repeat',
                                }
                              : undefined
                          }
                        >
                          {post.thumbnail && (
                            <img src={post.thumbnail} alt={post.title} />
                          )}
                        </Link>
                      </div>
                      <div className="detail">
                        <div className="meta">
                          <time className="entry-date date">{post.date}</time>
                        </div>
                        <h3 className="title">
                          <Link href={`/bai-viet/${post.slug}`}>{post.title}</Link>
                        </h3>
                        <p>{post.excerpt}</p>
                        <div className="action">
                          <Link href={`/bai-viet/${post.slug}`}>Xem thêm</Link>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div className="slider_btn slider_btn_prev slider_news_prev swiper-button-prev" />
            <div className="slider_btn slider_btn_next slider_news_next swiper-button-next" />
          </div>
        </div>
      </section>

      {/* SECTION 6: FOOTER */}
      <section
        className="section fp-auto-height"
        id="section_footer"
        ref={footerSectionRef}
      >
        <FooterElement />
      </section>
    </>
  );

  return (
    <>
      <div id="fullpage" className={isDesktop ? 'fp-desktop-mode' : ''}>
        {isDesktop ? (
          <div
            className="fp-track"
            style={{
              // Like fullpage.js `fp-auto-height`: the footer's bottom edge lines up
              // with the viewport bottom instead of its top with the viewport top.
              transform:
                activeIndex === TOTAL_SECTIONS - 1 && footerHeight > 0
                  ? `translate3d(0, calc(-${(TOTAL_SECTIONS - 2) * 100}vh - ${footerHeight}px), 0)`
                  : `translate3d(0, -${activeIndex * 100}vh, 0)`,
            }}
          >
            {sectionsContent}
          </div>
        ) : (
          sectionsContent
        )}
      </div>

      {/* Mouse scroll down indicator */}
      <div
        id="mouse_scroll"
        className={activeIndex === TOTAL_SECTIONS - 1 ? 'hide' : ''}
        role="button"
        aria-label="Cuộn xuống phần tiếp theo"
        style={{ cursor: 'pointer' }}
        onClick={() => {
          if (isDesktop) {
            goToSection(activeIndex + 1);
          } else {
            window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' });
          }
        }}
      />
    </>
  );
}
