'use client';

import React, { useState } from 'react';
import StorySidebar from '@/components/about/StorySidebar';
import {
  CORE_VALUES,
  STORY_GREETING,
  STORY_OVERVIEW,
} from '@/data/about';

type StoryTabId =
  | 'loi-chao'
  | 'gioi-thieu-chung'
  | 'tam-nhin'
  | 'su-menh'
  | 'gia-tri-cot-loi';

const STORY_TABS: { id: StoryTabId; label: string }[] = [
  { id: 'loi-chao', label: 'Lời chào' },
  { id: 'gioi-thieu-chung', label: 'Giới thiệu chung' },
  { id: 'tam-nhin', label: 'Tầm nhìn' },
  { id: 'su-menh', label: 'Sứ mệnh' },
  { id: 'gia-tri-cot-loi', label: 'Giá trị cốt lõi' },
];

export default function CauChuyenHoaLinhPage() {
  const [activeTab, setActiveTab] = useState<StoryTabId>('loi-chao');

  return (
    <main>
      <section className="section">
        <img
          src="/theme-assets/img/about/story_main.jpg"
          alt="Câu chuyện XNK Trung ương 29"
          style={{ width: '100%' }}
        />
      </section>

      <section className="section" id="story">
        <div className="container">
          <div className="story_wrap" id="content-wrap">
            <StorySidebar />

            <div className="story_content">
              <div className="scroll_wrap tab_group">
                <div className="scroll_content">
                  <div className="tabs" id="tabs_cau_chuyen">
                    {STORY_TABS.map((tab) => (
                      <a
                        key={tab.id}
                        href={`#${tab.id}`}
                        className={activeTab === tab.id ? 'active' : ''}
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveTab(tab.id);
                        }}
                      >
                        {tab.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="tabs-wrap" id="cau-chuyen-hoa-linh">
                {/* Lời chào */}
                <div
                  className={`tab-content ${activeTab === 'loi-chao' ? 'active' : ''}`}
                  id="loi-chao"
                >
                  <div className="content">
                    {STORY_GREETING.map((para, idx) => (
                      <p key={idx} style={{ marginBottom: '1.6rem' }}>
                        {idx === 0 || idx === STORY_GREETING.length - 1 ? (
                          <strong>{para}</strong>
                        ) : (
                          para
                        )}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Giới thiệu chung */}
                <div
                  className={`tab-content ${activeTab === 'gioi-thieu-chung' ? 'active' : ''}`}
                  id="gioi-thieu-chung"
                >
                  <div className="content">
                    {STORY_OVERVIEW.map((para, idx) => (
                      <p key={idx} style={{ marginBottom: '1.6rem' }}>
                        {para}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Tầm nhìn */}
                <div
                  className={`tab-content ${activeTab === 'tam-nhin' ? 'active' : ''}`}
                  id="tam-nhin"
                >
                  <h3 className="text-center">
                    Công ty Cổ phần Xuất nhập khẩu Trung ương 29 xác định mục tiêu trở thành một trong những
                    công ty Dược phẩm hàng đầu của Việt Nam trong việc
                  </h3>
                  <div className="tamnhin">
                    <div className="item">
                      <div className="icon">
                        <img
                          src="/theme-assets/img/about/tamnhin1.svg"
                          alt="Cung cấp những sản phẩm chất lượng cao"
                        />
                      </div>
                      <div className="text">
                        <p>
                          <span className="strong">Cung cấp</span>
                          <br className="only_pc" /> những sản phẩm chất lượng cao, dịch vụ tốt.
                        </p>
                      </div>
                    </div>
                    <div className="item">
                      <div className="icon">
                        <img
                          src="/theme-assets/img/about/tamnhin2.svg"
                          alt="Nỗ lực phát triển sản phẩm riêng"
                        />
                      </div>
                      <div className="text">
                        <p>
                          <span className="strong">Nỗ lực phát triển</span>
                          <br className="only_pc" /> tập trung vào các
                          <br className="only_pc" /> sản phẩm riêng của XNK Trung ương 29, luôn hướng tới vị
                          trí dẫn đầu trong dòng sản phẩm đó.
                        </p>
                      </div>
                    </div>
                    <div className="item">
                      <div className="icon">
                        <img
                          src="/theme-assets/img/about/tamnhin3.svg"
                          alt="Mở rộng và nâng cao hệ thống phân phối"
                        />
                      </div>
                      <div className="text">
                        <p>
                          <span className="strong">
                            Mở rộng và
                            <br className="only_pc" /> nâng cao
                          </span>{' '}
                          hệ thống phân phối, cung ứng trên toàn quốc.
                        </p>
                      </div>
                    </div>
                    <div className="item">
                      <div className="icon">
                        <img
                          src="/theme-assets/img/about/tamnhin4.svg"
                          alt="Xây dựng môi trường làm việc chuyên nghiệp"
                        />
                      </div>
                      <div className="text">
                        <p>
                          <span className="strong">Xây dựng</span> một môi trường làm việc chuyên
                          nghiệp, <span className="strong">đào tạo</span> đội ngũ cán bộ có chuyên
                          môn giỏi, nhiệt tình và có trách nhiệm.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sứ mệnh */}
                <div
                  className={`tab-content ${activeTab === 'su-menh' ? 'active' : ''}`}
                  id="su-menh"
                >
                  <div className="sumenh_group">
                    <div className="sumenh">
                      <div className="sumenh_voi">Với Khách hàng</div>
                      <div className="noidung_sumenh">
                        Tạo ra những sản phẩm chất lượng tốt nhất, góp phần chăm sóc sức khỏe và
                        nâng cao chất lượng cuộc sống.
                      </div>
                      <div className="bieutuong_sumenh">
                        <img
                          src="/theme-assets/img/about/sumenh1.svg"
                          alt="Sứ mệnh với Khách hàng"
                        />
                      </div>
                    </div>
                    <div className="sumenh">
                      <div className="sumenh_voi">
                        Với nhân viên,
                        <br /> người lao động
                      </div>
                      <div className="noidung_sumenh">
                        Tạo môi trường làm việc thân thiện, gắn bó, gần gũi như gia đình. Giúp nhân
                        viên phát triển bản thân, có thu nhập ổn định và tăng dần.
                      </div>
                      <div className="bieutuong_sumenh">
                        <img
                          src="/theme-assets/img/about/sumenh3.svg"
                          alt="Sứ mệnh Với nhân viên, người lao động"
                        />
                      </div>
                    </div>
                    <div className="sumenh">
                      <div className="sumenh_voi">Với Quốc gia</div>
                      <div className="noidung_sumenh">
                        Góp phần xây dựng Thương hiệu Quốc gia, nâng cao chất lượng và uy tín Thương
                        hiệu sản phẩm Việt Nam.
                      </div>
                      <div className="bieutuong_sumenh">
                        <img
                          src="/theme-assets/img/about/sumenh2.svg"
                          alt="Sứ mệnh Với Quốc gia"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Giá trị cốt lõi */}
                <div
                  className={`tab-content ${activeTab === 'gia-tri-cot-loi' ? 'active' : ''}`}
                  id="gia-tri-cot-loi"
                >
                  <img
                    src="/theme-assets/img/about/gia_tri_cot_loi-2026.png"
                    alt="Giá trị cốt lõi"
                    width="610"
                  />
                  {CORE_VALUES.map((val) => (
                    <React.Fragment key={val.title}>
                      <h3>{val.title}</h3>
                      <ul>
                        <li>{val.description}</li>
                      </ul>
                    </React.Fragment>
                  ))}
                  <div style={{ clear: 'both' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
