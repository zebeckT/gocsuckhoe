'use client';

import React, { useState } from 'react';

export default function MoiTruongLamViecPage() {
  const [activeTab, setActiveTab] = useState<'dao-tao' | 'che-do'>('dao-tao');

  return (
    <main>
      <section id="moi-truong-lam-viec" className="section_bg_content">
        <div className="container">
          <div className="content">
            <h1 className="title">Môi trường làm việc</h1>
            <p>
              Tại XNK Trung ương 29, chúng tôi đề cao thế mạnh và giá trị riêng của mỗi cá nhân.
              Công ty hiểu giá trị của mỗi người, để mỗi cá nhân đều được phát huy tối đa năng lực
              sáng tạo, khẳng định bản thân và luôn được ghi nhận xứng đáng. Tất cả cùng nhau đoàn
              kết, cố gắng xây dựng một môi trường làm việc đảm bảo chuyên nghiệp, đề cao trách
              nhiệm, thúc đẩy sáng tạo, là sức mạnh nội lực giúp ngôi nhà chung XNK Trung ương 29 ngày càng
              thịnh vượng.
            </p>
          </div>
        </div>
      </section>

      <section id="mtlv">
        <div className="container">
          <div className="scroll_wrap tab_group">
            <div className="scroll_content">
              <div className="tabs">
                <a
                  href="#dao-tao-va-phat-trien"
                  className={activeTab === 'dao-tao' ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab('dao-tao');
                  }}
                >
                  <svg width="27" height="23" viewBox="0 0 27 23" fill="none">
                    <path d="M14.1459 0.930168L26.8666 8.85754L25.5147 9.71788V15.433H23.6096V10.9469L19.3694 13.5894C19.861 13.8352 20.2297 14.1425 20.5985 14.4497C21.5202 15.2486 22.0733 16.2933 22.0733 17.338C22.0733 18.9358 20.9672 20.2877 19.2465 21.2095C17.7716 22.0084 15.7437 22.5 13.47 22.5C11.2577 22.5 9.22974 22.0084 7.75488 21.2095C6.03421 20.2877 4.92806 18.9358 4.92806 17.338C4.92806 16.2933 5.41968 15.3101 6.28002 14.5112C6.64873 14.1425 7.14035 13.8352 7.63197 13.5894L0.134766 8.85754L13.47 0.5L14.1459 0.930168ZM16.8498 15.1257L13.47 17.2151L10.1515 15.1257C9.22974 15.433 8.43085 15.8631 7.93923 16.2933C7.57052 16.662 7.38616 17.0307 7.38616 17.338C7.38616 17.9525 7.93923 18.567 8.86102 19.0587C10.0286 19.6732 11.6878 20.1034 13.47 20.1034C15.3135 20.1034 16.9728 19.6732 18.0789 19.0587C19.0007 18.567 19.6152 17.9525 19.6152 17.338C19.6152 16.9693 19.3694 16.6006 19.0007 16.2318C18.5091 15.8017 17.7716 15.433 16.8498 15.1257ZM18.3862 6.46089L13.47 3.38827L4.7437 8.85754L13.47 14.3883L22.2577 8.85754L18.3862 6.46089Z" />
                  </svg>
                  <span>Đào tạo và Phát triển</span>
                </a>

                <a
                  href="#che-do-va-chinh-sach"
                  className={activeTab === 'che-do' ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab('che-do');
                  }}
                >
                  <svg width="33" height="33" viewBox="0 0 33 33" fill="none">
                    <path d="M30.5 18.5004C30.502 17.4991 30.2534 16.5131 29.7768 15.6325C29.3002 14.7518 28.6107 14.0045 27.7713 13.4585C26.9319 12.9126 25.9692 12.5854 24.9709 12.5068C23.9726 12.4282 22.9706 12.6007 22.0561 13.0086C21.1415 13.4165 20.3436 14.0467 19.7351 14.842C19.1266 15.6372 18.7267 16.5721 18.572 17.5614C18.4173 18.5507 18.5127 19.563 18.8495 20.5061C19.1862 21.4491 19.7536 22.2928 20.5 22.9604V30.5004L24.5 28.6078L28.5 30.5004V22.9604C29.1287 22.3998 29.6318 21.7127 29.9765 20.9441C30.3211 20.1755 30.4995 19.3427 30.5 18.5004ZM26.5 27.3404L24.5 26.3937L22.5 27.3404V24.1504C23.7925 24.6172 25.2075 24.6172 26.5 24.1504V27.3404ZM24.5 22.5004C23.7089 22.5004 22.9355 22.2658 22.2777 21.8263C21.6199 21.3868 21.1072 20.762 20.8045 20.0311C20.5017 19.3002 20.4225 18.496 20.5768 17.72C20.7312 16.9441 21.1122 16.2314 21.6716 15.672C22.231 15.1126 22.9437 14.7316 23.7196 14.5773C24.4956 14.4229 25.2998 14.5021 26.0307 14.8049C26.7616 15.1076 27.3863 15.6203 27.8259 16.2781C28.2654 16.9359 28.5 17.7093 28.5 18.5004C28.4988 19.5609 28.077 20.5776 27.3271 21.3275C26.5772 22.0774 25.5605 22.4992 24.5 22.5004Z" />
                    <path d="M16.5 14.5H9.5V16.5H16.5V14.5Z" />
                    <path d="M19.5 8.5H9.5V10.5H19.5V8.5Z" />
                    <path d="M6.5 30.5C5.96974 30.4994 5.46135 30.2886 5.0864 29.9136C4.71145 29.5386 4.50056 29.0303 4.5 28.5V4.5C4.50056 3.96974 4.71145 3.46135 5.0864 3.0864C5.46135 2.71145 5.96974 2.50056 6.5 2.5H22.5C23.0303 2.50056 23.5386 2.71145 23.9136 3.0864C24.2886 3.46135 24.4994 3.96974 24.5 4.5V8.5H22.5V4.5H6.5V28.5H16.5V30.5H6.5Z" />
                  </svg>
                  <span>Chế độ và Chính sách</span>
                </a>
              </div>
            </div>
          </div>

          <div className="tabs-wrap" id="mtlvwr">
            <div
              className={`tab-content ${activeTab === 'dao-tao' ? 'active' : ''}`}
              id="dao-tao-va-phat-trien"
            >
              <div className="content">
                <p style={{ marginBottom: '1.5rem' }}>
                  XNK Trung ương 29 hết sức chú trọng việc đào tạo, trau dồi kiến thức và phát huy năng lực
                  của mỗi CBNV trong Công ty. Tùy vào từng vị trí, bản chất công việc, năng lực và
                  nguyện vọng của mỗi nhân viên, Công ty sẽ có kế hoạch đào tạo phù hợp nhằm nâng
                  cao trình độ, kỹ năng cho từng vị trí công việc:
                </p>
                <p style={{ marginBottom: '1rem' }}>
                  <strong>1. Công ty đào tạo:</strong>
                </p>
                <p style={{ marginBottom: '1rem' }}>
                  - Đào tạo tại chỗ: Người mới được tuyển dụng (nhân viên mới) nội dung đào tạo bao
                  gồm phổ biến nội quy, chính sách của Công ty và các hướng dẫn về chuyên môn nghiệp
                  vụ. Người chuyển đổi vị trí công việc được hướng dẫn nghiệp vụ ở vị trí mới.
                </p>
                <p style={{ marginBottom: '1.5rem' }}>
                  - Đào tạo nội bộ định kỳ: Hàng năm, XNK Trung ương 29 thường tổ chức đào tạo văn hóa doanh
                  nghiệp và kiểm tra kiến thức sản phẩm.
                </p>
                <p style={{ marginBottom: '2.5rem' }}>
                  <strong>2. Đào tạo bên ngoài:</strong> Công ty khuyến khích các CBNV chủ động tìm
                  kiếm các khóa học, chương trình học phù hợp nhất với nhu cầu phát triển chuyên môn
                  và được Ban Giám đốc xem xét hỗ trợ học phí.
                </p>
                <img
                  src="/theme-assets/img/common/dao-tao-va-phat-trien.png"
                  alt="Đào tạo và Phát triển"
                  width="972"
                  height="478"
                />
              </div>
            </div>

            <div
              className={`tab-content ${activeTab === 'che-do' ? 'active' : ''}`}
              id="che-do-va-chinh-sach"
            >
              <div className="content">
                <ul style={{ lineHeight: 2 }}>
                  <li>
                    Chế độ lương, thưởng hấp dẫn cạnh tranh so với thị trường lao động để thu hút
                    nhân tài.
                  </li>
                  <li>
                    Chế độ nghỉ phép, lễ, việc riêng hưởng lương theo quy định của Pháp luật.
                  </li>
                  <li>Chính sách du lịch, team building: đầy đủ và đều đặn hàng năm.</li>
                  <li>
                    Chế độ đãi ngộ phúc lợi: các chế độ hấp dẫn, đầy đủ quyền lợi cho tất cả CBNV
                    Công ty từ Ban Lãnh đạo đến CBNV.
                  </li>
                  <li>
                    Chế độ công đoàn: thăm hỏi, quà sinh nhật, quà và thưởng cho Đoàn viên các dịp
                    trong năm.
                  </li>
                  <li>Chế độ công tác phí: mức hợp lý theo từng vị trí công việc.</li>
                  <li>
                    Chính sách đào tạo, hỗ trợ đào tạo: Công ty dành Quỹ đầu tư cho Đào tạo để nâng
                    cao năng lực CBNV.
                  </li>
                  <li>
                    Cơ hội phát triển bản thân tại Công ty: rất nhiều vị trí Quản lý của XNK Trung ương 29
                    được đề bạt từ các CBNV nội bộ.
                  </li>
                  <li>Chế độ BHXH, BHYT, BHTN: theo quy định của pháp luật.</li>
                  <li>Chính sách khen thưởng đột xuất khác khi CBNV có thành tích đặc biệt.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
