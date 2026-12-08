'use client';

import React from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { PostCard } from '@/components/media/PostCard';
import { MEDIA_CATEGORIES, getPostsByCategory } from '@/data/media';
import { MediaCategorySlug } from '@/types';

const MEDIA_SECTIONS: MediaCategorySlug[] = [
  'tin-tuc-su-kien',
  'chien-dich-quang-cao',
  'thu-vien',
  'goc-suc-khoe',
];

export default function TruyenThongPage() {
  return (
    <main id="blog">
      <div className="container">
        <h1 className="hide_title">Truyền thông</h1>
      </div>

      {MEDIA_SECTIONS.map((catSlug) => {
        const cat = MEDIA_CATEGORIES[catSlug];
        const posts = getPostsByCategory(catSlug);
        const topPost = posts[0];
        const sliderPosts = posts.length > 1 ? posts.slice(1) : posts;

        return (
          <section key={catSlug} id={`category_${catSlug}`}>
            <div className="container">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                }}
              >
                <h2 className="blog_title">
                  <Link href={`/${catSlug}`} style={{ color: 'inherit' }}>
                    <span>{cat.title}</span>
                  </Link>
                </h2>
                <Link
                  href={`/${catSlug}`}
                  className="btn btn_more btn_more_nobg"
                  style={{ marginBottom: '2rem' }}
                >
                  Xem tất cả
                </Link>
              </div>

              {topPost && <PostCard post={topPost} isTopFeatured />}

              {sliderPosts.length > 0 && (
                <div className="slide_blog">
                  <div className="swiper-container" id={`slide_${catSlug}`}>
                    <Swiper
                      modules={[Autoplay, Navigation]}
                      loop={sliderPosts.length > 3}
                      autoplay={{ delay: 7000, disableOnInteraction: false }}
                      slidesPerView={1}
                      navigation={{
                        nextEl: `.next_${catSlug}`,
                        prevEl: `.prev_${catSlug}`,
                      }}
                      breakpoints={{
                        768: { slidesPerView: 3, spaceBetween: 8 },
                      }}
                    >
                      {sliderPosts.map((p) => (
                        <SwiperSlide key={p.slug}>
                          <PostCard post={p} />
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>
                  <div className={`slider_btn slider_btn_prev prev_${catSlug} swiper-button-prev`} />
                  <div className={`slider_btn slider_btn_next next_${catSlug} swiper-button-next`} />
                </div>
              )}
            </div>
          </section>
        );
      })}
    </main>
  );
}
