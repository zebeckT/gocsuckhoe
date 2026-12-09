'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Thumbs } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { Product } from '@/types';
import { useUI } from '@/context/UIContext';
import { HAS_SHOP_LINKS } from '@/data/navigation';

export default function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const { openLightbox, openShopModal } = useUI();

  const galleryImages =
    product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  return (
    <>
      <section className="product_section">
        <div className="container">
          <div className="product_wrap" id="content-wrap">
            {/* Sticky Gallery Column */}
            <div className="product_gallery">
              <div id="fix_sidebar" style={{ position: 'sticky', top: '11rem' }}>
                <div className="gallery">
                  <div className="swiper-container" id="slide_gallery">
                    <Swiper
                      modules={[Autoplay, Thumbs]}
                      loop={galleryImages.length > 1}
                      slidesPerView={1}
                      autoplay={{ delay: 7000, disableOnInteraction: false }}
                      thumbs={{
                        swiper:
                          thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
                      }}
                    >
                      {galleryImages.map((imgSrc, idx) => (
                        <SwiperSlide key={idx}>
                          <div className="image">
                            <a
                              href={imgSrc}
                              onClick={(e) => {
                                e.preventDefault();
                                openLightbox(imgSrc, product.fullTitle);
                              }}
                            >
                              <img src={imgSrc} alt={product.fullTitle} />
                            </a>
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>

                  {galleryImages.length > 1 && (
                    <div className="swiper" id="slide_gallery_thumb">
                      <Swiper
                        onSwiper={setThumbsSwiper}
                        spaceBetween={10}
                        slidesPerView={3}
                        watchSlidesProgress
                      >
                        {galleryImages.map((imgSrc, idx) => (
                          <SwiperSlide key={idx}>
                            <div className="image">
                              <img src={imgSrc} alt={`${product.fullTitle} ${idx + 1}`} />
                            </div>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    </div>
                  )}
                </div>

                {HAS_SHOP_LINKS && (
                  <div className="product_meta">
                    <a
                      href="#mua-hang"
                      onClick={(e) => {
                        e.preventDefault();
                        openShopModal();
                      }}
                      style={{ backgroundColor: '#8ebe3f', color: '#fff', fontWeight: 600 }}
                    >
                      Mua hàng chính hãng
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Product Info Column */}
            <div className="product_info">
              <div className="product_content">
                <h1>{product.fullTitle}</h1>
                <p>
                  <strong>
                    <em>{product.tagline || product.shortDesc}</em>
                  </strong>
                </p>

                {product.specs && product.specs.length > 0 && (
                  <p style={{ marginTop: '1.5rem' }}>
                    <strong>Quy cách: </strong>
                    {product.specs.join(' | ')}
                  </p>
                )}

                {product.ingredientsLeft && product.ingredientsRight && (
                  <>
                    <h2 className="title_thanhphan">Thành phần</h2>
                    {product.formulaNote && (
                      <p>
                        <strong>
                          <em>{product.formulaNote}</em>
                        </strong>
                      </p>
                    )}
                    <div className="table_thanhphan">
                      <table>
                        <tbody>
                          {product.ingredientsLeft.map((ing, i) => (
                            <tr key={i}>
                              <td>
                                {ing.name} {ing.latin && <em>{ing.latin}</em>}
                              </td>
                              <td>{ing.amount}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <table>
                        <tbody>
                          {product.ingredientsRight.map((ing, i) => (
                            <tr key={i}>
                              <td>
                                {ing.name} {ing.latin && <em>{ing.latin}</em>}
                              </td>
                              <td>{ing.amount}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}

                {product.herbGallery && product.herbGallery.length > 0 && (
                  <div className="gallery">
                    {product.herbGallery.map((herb, i) => (
                      <dl key={i} className="gallery-item">
                        <dt className="gallery-icon landscape">
                          <a
                            href={herb.fullImage || herb.image}
                            onClick={(e) => {
                              e.preventDefault();
                              openLightbox(herb.fullImage || herb.image, herb.name);
                            }}
                          >
                            <img src={herb.image} alt={herb.name} />
                            <span style={{ fontSize: '1.3rem' }}>{herb.name}</span>
                          </a>
                        </dt>
                      </dl>
                    ))}
                  </div>
                )}

                {product.sections && product.sections.length > 0 ? (
                  product.sections.map((sec, idx) => (
                    <div key={idx}>
                      <h2>{sec.heading}</h2>
                      {sec.paragraphs.map((p, pi) => (
                        <p key={pi} style={{ marginBottom: '1.2rem' }}>
                          {p}
                        </p>
                      ))}
                      {sec.bullets && (
                        <ul>
                          {sec.bullets.map((b, bi) => (
                            <li key={bi} style={{ marginBottom: '0.6rem' }}>
                              {b}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))
                ) : (
                  <>
                    <h2>Thông tin chi tiết sản phẩm</h2>
                    <p>{product.shortDesc}</p>
                    <p style={{ marginTop: '1.5rem' }}>
                      Sản phẩm được nghiên cứu và sản xuất bởi{' '}
                      <strong>Công ty Cổ phần Xuất nhập khẩu Trung ương 29</strong> trên dây chuyền hiện đại
                      đạt tiêu chuẩn quốc tế GMP-WHO, CGMP, ISO 9001:2015, đảm bảo chất lượng, hiệu
                      quả và tính an toàn lành tính cho người sử dụng.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="product_related">
          <div className="container">
            <h2 className="product_related_title">Sản phẩm liên quan</h2>
          </div>
          <div className="product_cat_slider">
            <div className="container">
              <div className="swiper-container" id="slide_related">
                <Swiper
                  modules={[Autoplay, Navigation]}
                  autoplay={{ delay: 7000, disableOnInteraction: false }}
                  slidesPerView={1}
                  navigation={{
                    nextEl: '.next_related',
                    prevEl: '.prev_related',
                  }}
                  breakpoints={{
                    768: { slidesPerView: 3, spaceBetween: 12 },
                    1024: { slidesPerView: 4, spaceBetween: 20 },
                  }}
                >
                  {relatedProducts.map((rel) => (
                    <SwiperSlide key={rel.slug}>
                      <Link href={`/san-pham/${rel.slug}`} title={rel.fullTitle}>
                        <div className="product">
                          <div className="image">
                            <img src={rel.image} alt={rel.fullTitle} />
                          </div>
                          <div className="detail">
                            {rel.prefix}
                            <span className="name">{rel.name}</span>
                          </div>
                        </div>
                      </Link>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
              <div className="swiper-button-prev prev_related" />
              <div className="swiper-button-next next_related" />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
