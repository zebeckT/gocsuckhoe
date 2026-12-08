'use client';

import React from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import SustainabilityHero from '@/components/sustainability/SustainabilityHero';
import {
  SUSTAINABILITY_FEATURED_SLIDES,
  SUSTAINABILITY_OTHER_ACTIVITIES,
} from '@/data/sustainability';

export default function HoatDongCuThePage() {
  return (
    <main>
      <SustainabilityHero />

      <section className="content_ptbv" id="phat-trien-ben-vung">
        <div className="tab_title">
          <h2>Hoạt động nổi bật</h2>
        </div>

        <div className="tab_title">
          <div className="container container-min">
            <div className="content">
              <div className="content_slide" id="slide_hoatdong">
                <Swiper
                  modules={[Autoplay, Navigation]}
                  loop
                  autoplay={{ delay: 7000, disableOnInteraction: false }}
                  slidesPerView={1}
                  navigation={{
                    nextEl: '.next_hoatdong',
                    prevEl: '.prev_hoatdong',
                  }}
                >
                  {SUSTAINABILITY_FEATURED_SLIDES.map((slide) => (
                    <SwiperSlide key={slide.slug + slide.title}>
                      <div className="image">
                        <img
                          src={slide.image}
                          alt={slide.title}
                          style={{ maxHeight: '48rem', objectFit: 'cover', width: '100%' }}
                        />
                      </div>
                      <h2 className="title">{slide.title}</h2>
                      <p className="action text-center">
                        <Link className="btn btn_more" href={`/bai-viet/${slide.slug}`}>
                          Xem thêm
                        </Link>
                      </p>
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div className="slider_btn slider_btn_hoatdong slider_btn_prev swiper-button-prev prev_hoatdong" />
                <div className="slider_btn slider_btn_hoatdong slider_btn_next swiper-button-next next_hoatdong" />
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <h2 className="title-hoatdong">
            <span>Hoạt động khác</span>
          </h2>
          <div className="list_hoatdong">
            {SUSTAINABILITY_OTHER_ACTIVITIES.map((act, idx) => (
              <div key={idx} className="hoatdong">
                <div className="detail">
                  <h3 className="title">{act.title}</h3>
                  <div className="excerpt">
                    <p>{act.excerpt}</p>
                  </div>
                  <p>
                    <Link
                      className="btn btn_more btn_more_nobg"
                      href={`/bai-viet/${act.slug}`}
                    >
                      Xem thêm
                    </Link>
                  </p>
                </div>
                <Link
                  className="thumbnail"
                  href={`/bai-viet/${act.slug}`}
                  title={act.title}
                >
                  <img src={act.thumbnail} alt={act.title} />
                  <span>
                    <b>+</b>
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
