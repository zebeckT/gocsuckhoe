'use client';

import React from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { PRODUCT_CATEGORIES, getProductsByCategory } from '@/data/products';
import { ProductMainCategory } from '@/types';

const CATEGORY_ORDER: ProductMainCategory[] = [
  'duoc-pham',
  'duoc-my-pham-va-lam-dep',
  'thuc-pham-suc-khoe',
];

export default function SanPhamPage() {
  return (
    <main>
      {CATEGORY_ORDER.map((catSlug) => {
        const cat = PRODUCT_CATEGORIES[catSlug];
        const items = getProductsByCategory(catSlug);

        return (
          <section key={catSlug} className="product_cat_section" id={catSlug}>
            <div className="product_cat_content">
              <div className="container">
                <div className="product_cat_desc">
                  <h2>
                    <span>{cat.name}</span>
                    <span className="en">{cat.englishName}</span>
                  </h2>
                  <div className="description">
                    <p>{cat.description}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="product_cat_slider">
              <div className="container">
                <div className="swiper-container" id={`slide_${catSlug}`}>
                  <Swiper
                    modules={[Autoplay, Navigation, Pagination]}
                    autoplay={{ delay: 7000, disableOnInteraction: false }}
                    slidesPerView={1}
                    navigation={{
                      nextEl: `.next_${catSlug}`,
                      prevEl: `.prev_${catSlug}`,
                    }}
                    pagination={{
                      el: `.pagination_${catSlug}`,
                      clickable: true,
                    }}
                    breakpoints={{
                      768: { slidesPerView: 3, spaceBetween: 12 },
                      1024: { slidesPerView: 4, spaceBetween: 20 },
                    }}
                  >
                    {items.map((prod) => (
                      <SwiperSlide key={prod.slug}>
                        <Link href={`/san-pham/${prod.slug}`} title={prod.fullTitle}>
                          <div className="product">
                            <div className="image">
                              <img src={prod.image} alt={prod.fullTitle} />
                            </div>
                            <div className="detail">
                              {prod.prefix}
                              <span className="name">{prod.name}</span>
                            </div>
                          </div>
                        </Link>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>

                <div className={`swiper-pagination pagination_${catSlug}`} />
                <div className={`swiper-button-prev prev_${catSlug}`} />
                <div className={`swiper-button-next next_${catSlug}`} />

                <div className="product_cat_action text-center">
                  <Link href={`/${catSlug}`} className="btn btn_more">
                    Xem tất cả
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </main>
  );
}
