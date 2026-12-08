'use client';

import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import StorySidebar from '@/components/about/StorySidebar';
import { CSR_AWARD_SLIDES, QUALITY_AWARD_SLIDES } from '@/data/about';
import { useUI } from '@/context/UIContext';

export default function ThanhTuuDatDuocPage() {
  const [activeTab, setActiveTab] = useState<'san-pham' | 'trach-nhiem'>('san-pham');
  const { openLightbox } = useUI();

  return (
    <main>
      <section className="section">
        <img
          src="/theme-assets/img/about/story_main.jpg"
          alt="Thành tựu đạt được"
          style={{ width: '100%' }}
        />
      </section>

      <section className="section" id="story">
        <div className="container">
          <div className="story_wrap" id="content-wrap">
            <StorySidebar />

            <div className="story_content">
              <div id="trung-tam-nguyen-cuu">
                <div className="row">
                  <div className="col">
                    <div className="col-content">
                      <h1 className="title_double title_thanh_tuu">
                        <b>Sau hơn 20 năm</b>
                        <span>thành lập và phát triển</span>
                      </h1>
                      <div>
                        <p>
                          Dược phẩm Hoa Linh đã không ngừng nỗ lực bằng trí tuệ và sự tận tâm, tạo ra
                          những sản phẩm hữu ích được người tiêu dùng đón nhận, xây dựng một doanh
                          nghiệp bền vững, đóng góp tích cực cho sự phát triển chung của Quốc gia.
                          Những nỗ lực bền bỉ đó đã được đánh giá cao bằng những danh hiệu và giải
                          thưởng do các cơ quan, tổ chức, đơn vị uy tín trao tặng.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="col-content">
                      <figure>
                        <img
                          src="/theme-assets/img/thanh-tuu/thanh-tuu.png"
                          alt="Thành tựu đạt được sau hơn 20 năm thành lập và phát triển"
                          width="397"
                          height="266"
                        />
                      </figure>
                    </div>
                  </div>
                </div>

                <div className="tab_group">
                  <div className="tabs tabs-style1">
                    <a
                      href="#san-pham"
                      className={activeTab === 'san-pham' ? 'active' : ''}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveTab('san-pham');
                      }}
                    >
                      Chất lượng sản phẩm
                    </a>
                    <a
                      href="#trach-nhiem"
                      className={activeTab === 'trach-nhiem' ? 'active' : ''}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveTab('trach-nhiem');
                      }}
                    >
                      Trách nhiệm xã hội
                    </a>
                  </div>
                </div>

                <div className="tabs-wrap tabs-wrap-style1" id="thanh-tuu">
                  {activeTab === 'san-pham' && (
                    <div className="tab-content active" id="san-pham">
                      <div className="content">
                        <div>
                          <p>
                            Với phương châm “Uy tín chất lượng để bền vững”, Dược phẩm Hoa Linh làm
                            ra những sản phẩm bằng kiến thức chuyên môn y dược và công nghệ tiên tiến
                            đem lại những giải pháp mới, hiệu quả chăm sóc và nâng cao sức khoẻ con
                            người, kiến tạo một cuộc sống hạnh phúc. Các sản phẩm của Hoa Linh đã
                            nhận được rất nhiều chứng nhận, giải thưởng thể hiện sự đánh giá cao của
                            các đơn vị chuyên môn cũng như của người tiêu dùng như Giải thưởng Ngôi
                            sao thuốc Việt của Bộ Y tế, Thương hiệu Quốc gia Việt Nam, Hàng Việt Nam
                            chất lượng cao…
                          </p>
                        </div>

                        <div className="slide_award">
                          <Swiper
                            modules={[Autoplay, Navigation]}
                            autoHeight
                            autoplay={{ delay: 7000, disableOnInteraction: false }}
                            navigation={{
                              nextEl: '#ttcl-next',
                              prevEl: '#ttcl-prev',
                            }}
                          >
                            {QUALITY_AWARD_SLIDES.map((group, idx) => (
                              <SwiperSlide key={idx}>
                                <div className="group-year">
                                  {group.years.map((y, yi) => (
                                    <span key={yi}>{y}</span>
                                  ))}
                                </div>
                                <div className="award_group">
                                  {group.awards.map((aw, ai) => (
                                    <div key={ai} className="award">
                                      <a
                                        href={aw.fullImage}
                                        onClick={(e) => {
                                          e.preventDefault();
                                          openLightbox(aw.fullImage, aw.title);
                                        }}
                                      >
                                        <div className="award_img">
                                          <img src={aw.image} alt={aw.title} />
                                        </div>
                                        <div className="award_name">{aw.title}</div>
                                      </a>
                                    </div>
                                  ))}
                                </div>
                              </SwiperSlide>
                            ))}
                          </Swiper>
                          <div className="swiper-buttons">
                            <div className="swiper-button-prev" id="ttcl-prev" />
                            <div className="swiper-button-next" id="ttcl-next" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'trach-nhiem' && (
                    <div className="tab-content active" id="trach-nhiem">
                      <div className="content">
                        <div>
                          <p>
                            Hướng tới sự phát triển bền vững, Dược phẩm Hoa Linh đặc biệt quan tâm
                            đến trách nhiệm của doanh nghiệp đối với cộng đồng xã hội, bảo vệ môi
                            trường, tuân thủ đạo đức kinh doanh và các quy định của địa phương, của
                            ngành, của nhà nước, trở thành một doanh nghiệp không chỉ cung cấp những
                            sản phẩm chất lượng cao, mà còn mang lại đời sống tốt đẹp cho cán bộ nhân
                            viên, góp phần vào sự phát triển của ngành dược phẩm nói riêng và nền
                            kinh tế nước nhà nói chung.
                          </p>
                        </div>

                        <div className="slide_award">
                          <Swiper
                            modules={[Autoplay, Navigation]}
                            autoHeight
                            autoplay={{ delay: 7000, disableOnInteraction: false }}
                            navigation={{
                              nextEl: '#tttn-next',
                              prevEl: '#tttn-prev',
                            }}
                          >
                            {CSR_AWARD_SLIDES.map((group, idx) => (
                              <SwiperSlide key={idx}>
                                <div className="group-year">
                                  {group.years.map((y, yi) => (
                                    <span key={yi}>{y}</span>
                                  ))}
                                </div>
                                <div className="award_group">
                                  {group.awards.map((aw, ai) => (
                                    <div key={ai} className="award">
                                      <a
                                        href={aw.fullImage}
                                        onClick={(e) => {
                                          e.preventDefault();
                                          openLightbox(aw.fullImage, aw.title);
                                        }}
                                      >
                                        <div className="award_img">
                                          <img src={aw.image} alt={aw.title} />
                                        </div>
                                        <div className="award_name">{aw.title}</div>
                                      </a>
                                    </div>
                                  ))}
                                </div>
                              </SwiperSlide>
                            ))}
                          </Swiper>
                          <div className="swiper-buttons">
                            <div className="swiper-button-prev" id="tttn-prev" />
                            <div className="swiper-button-next" id="tttn-next" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
