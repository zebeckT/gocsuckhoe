'use client';

import React, { useState } from 'react';
import SustainabilityHero from '@/components/sustainability/SustainabilityHero';

type FrameworkTab =
  | 'voi-san-pham-dich-vu'
  | 'voi-can-bo-nhan-vien'
  | 'voi-doi-tac'
  | 'voi-moi-truong'
  | 'voi-xa-hoi';

const FRAMEWORK_TABS: { id: FrameworkTab; label: string }[] = [
  { id: 'voi-san-pham-dich-vu', label: 'Với sản phẩm, dịch vụ' },
  { id: 'voi-can-bo-nhan-vien', label: 'Với cán bộ nhân viên' },
  { id: 'voi-doi-tac', label: 'Với đối tác' },
  { id: 'voi-moi-truong', label: 'Với môi trường' },
  { id: 'voi-xa-hoi', label: 'Với xã hội' },
];

export default function KhungHanhDongPage() {
  const [activeTab, setActiveTab] = useState<FrameworkTab>('voi-san-pham-dich-vu');

  return (
    <main>
      <SustainabilityHero />

      <section className="content_ptbv" id="phat-trien-ben-vung">
        <div className="tab-content active" id="khung-hanh-dong">
          <div className="tab_title">
            <h2>
              Khung hành động
              <span>phát triển bền vững</span>
            </h2>
          </div>

          <div className="container container-min">
            <div className="content">
              <b>
                Dược phẩm Hoa Linh xây dựng khung hành động dựa trên Định hướng phát triển bền vững,
                trách nhiệm xã hội
              </b>{' '}
              (Corporate Social Responsibility - CSR) và <b>bộ 3 tiêu chuẩn ESG</b> (Environment –
              môi trường, Social – xã hội và Governance – quản trị doanh nghiệp) đo lường những yếu
              tố liên quan đến hoạt động phát triển bền vững của doanh nghiệp:
            </div>
          </div>

          <div className="khd">
            <div className="container">
              <div className="scroll_wrap">
                <div className="scroll_content">
                  <div className="tabs">
                    {FRAMEWORK_TABS.map((t) => (
                      <a
                        key={t.id}
                        href={`#${t.id}`}
                        className={activeTab === t.id ? 'active' : ''}
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveTab(t.id);
                        }}
                      >
                        {t.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="content">
                <div className="tabs-wrap" id="hanh-dong">
                  {/* Tab 1: Với sản phẩm, dịch vụ */}
                  <div
                    className={`tab-content ${
                      activeTab === 'voi-san-pham-dich-vu' ? 'active' : ''
                    }`}
                    id="voi-san-pham-dich-vu"
                  >
                    <div className="detail">
                      <div className="item">
                        <div className="inn">
                          <p>
                            Nghiên cứu tỉ mỉ, cẩn trọng, đề cao tính hiệu quả, an toàn, lành tính
                            của sản phẩm
                          </p>
                        </div>
                      </div>
                      <div className="item">
                        <div className="inn">
                          <p>
                            Ứng dụng công nghệ hiện đại, tiêu chuẩn hoá quy trình sản xuất đảm bảo
                            chất lượng sản phẩm, tăng năng suất lao động
                          </p>
                        </div>
                      </div>
                      <div className="item">
                        <div className="inn">
                          <p>
                            Kiểm soát chặt chẽ nguyên liệu đầu vào, đảm bảo có nguồn gốc xuất xứ từ
                            những đối tác uy tín, đạt chuẩn Dược điển Việt Nam, Trung Quốc, Mỹ, Anh,
                            Nhật Bản... Thảo dược có chứng nhận Ecocert, GACP...
                          </p>
                        </div>
                      </div>
                      <div className="item">
                        <div className="inn">
                          <p>
                            Đạt các tiêu chuẩn quốc tế GMP - WHO, CGMP, GSP, GLP; hệ thống quản lý
                            chất lượng ISO 9001:2015, ISO 13485:2016, ISO 22000, HACCP.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="img">
                      <img
                        src="/theme-assets/img/phat-trien-ben-vung/voi-san-pham-dich-vu.png"
                        alt="Khung hành động Với sản phẩm, dịch vụ"
                        width="462"
                        height="650"
                      />
                    </div>
                  </div>

                  {/* Tab 2: Với cán bộ nhân viên */}
                  <div
                    className={`tab-content ${
                      activeTab === 'voi-can-bo-nhan-vien' ? 'active' : ''
                    }`}
                    id="voi-can-bo-nhan-vien"
                  >
                    <div className="detail">
                      <div className="item">
                        <div className="inn">
                          <p>Thực hiện các chính sách lương thưởng công bằng, minh bạch</p>
                        </div>
                      </div>
                      <div className="item">
                        <div className="inn">
                          <p>
                            Đảm bảo mọi lợi ích của người lao động theo đúng quy định của pháp luật
                          </p>
                        </div>
                      </div>
                      <div className="item">
                        <div className="inn">
                          <p>
                            Thực hiện chăm sóc sức khoẻ người lao động thông qua khám sức khoẻ định
                            kỳ hàng năm
                          </p>
                        </div>
                      </div>
                      <div className="item">
                        <div className="inn">
                          <p>
                            Tổ chức các chương trình đào tạo nội bộ và bên ngoài, tạo điều kiện cho
                            cán bộ nhân viên nâng cao kiến thức, phát triển bản thân.
                          </p>
                        </div>
                      </div>
                      <div className="item">
                        <div className="inn">
                          <p>
                            Tổ chức công đoàn đại diện và bảo vệ quyền lợi người lao động, chăm lo
                            đầy đủ các phúc lợi đời sống CBNV.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="img">
                      <img
                        src="/theme-assets/img/phat-trien-ben-vung/voi-can-bo-nhan-vien.png"
                        alt="Khung hành động Với cán bộ, nhân viên"
                        width="358"
                        height="358"
                      />
                    </div>
                  </div>

                  {/* Tab 3: Với đối tác */}
                  <div
                    className={`tab-content ${activeTab === 'voi-doi-tac' ? 'active' : ''}`}
                    id="voi-doi-tac"
                  >
                    <div className="detail">
                      <div className="item">
                        <div className="inn">
                          <p>Hợp tác trên cơ sở vì lợi ích của nhau</p>
                        </div>
                      </div>
                      <div className="item">
                        <div className="inn">
                          <p>
                            Hợp đồng minh bạch, tuân thủ mọi quy định của Nhà nước và pháp luật Việt
                            Nam
                          </p>
                        </div>
                      </div>
                      <div className="item">
                        <div className="inn">
                          <p>Đề cao tính cam kết, đảm bảo uy tín trong hợp tác</p>
                        </div>
                      </div>
                      <div className="item">
                        <div className="inn">
                          <p>Đề cao trách nhiệm xã hội trong hoạt động hợp tác.</p>
                        </div>
                      </div>
                    </div>
                    <div className="img">
                      <img
                        src="/theme-assets/img/phat-trien-ben-vung/voi-doi-tac.png"
                        alt="Khung hành động đối tác"
                        width="295"
                        height="278"
                      />
                    </div>
                  </div>

                  {/* Tab 4: Với môi trường */}
                  <div
                    className={`tab-content ${activeTab === 'voi-moi-truong' ? 'active' : ''}`}
                    id="voi-moi-truong"
                  >
                    <div className="detail">
                      <div className="item">
                        <div className="inn">
                          <p>
                            Ưu tiên phát triển các sản phẩm có nguồn gốc từ thảo dược thiên nhiên,
                            lành tính và an toàn cho sức khoẻ, thân thiện với môi trường
                          </p>
                        </div>
                      </div>
                      <div className="item">
                        <div className="inn">
                          <p>
                            Tiết kiệm năng lượng, tài nguyên nước trong sản xuất thông qua quản lý
                            chặt chẽ và cải tiến quy trình hiệu quả
                          </p>
                        </div>
                      </div>
                      <div className="item">
                        <div className="inn">
                          <p>
                            Ưu tiên các dạng bao bì có tỉ lệ tái chế, tái sử dụng cao, giảm thiểu rác
                            thải ra môi trường
                          </p>
                        </div>
                      </div>
                      <div className="item">
                        <div className="inn">
                          <p>Xử lý nước thải, chất thải theo quy định của Nhà nước</p>
                        </div>
                      </div>
                      <div className="item">
                        <div className="inn">
                          <p>
                            Tích cực tham gia, ủng hộ các chương trình, hoạt động có ý nghĩa bảo vệ
                            môi trường.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="img">
                      <img
                        src="/theme-assets/img/phat-trien-ben-vung/voi-moi-truong.png"
                        alt="Khung hành động với môi trường"
                        width="745"
                        height="575"
                      />
                    </div>
                  </div>

                  {/* Tab 5: Với xã hội */}
                  <div
                    className={`tab-content ${activeTab === 'voi-xa-hoi' ? 'active' : ''}`}
                    id="voi-xa-hoi"
                  >
                    <div className="content">
                      <div className="content_slide hanh-dong-voi-xa-hoi">
                        <div className="swiper-slide slide1">
                          <div className="item">
                            <p>Thực hiện đầy đủ mọi nghĩa vụ của doanh nghiệp đối với Nhà nước</p>
                          </div>
                        </div>
                        <div className="swiper-slide slide2">
                          <div className="item">
                            <p>
                              Ưu tiên bảo vệ, hỗ trợ người yếu thế trong xã hội như phụ nữ, trẻ em,
                              người dân vùng cao… thông qua Học bổng nữ thầy thuốc tương lai, Tủ
                              thuốc Bảo Thanh miền núi, khám chữa bệnh miễn phí cho đồng bào vùng
                              cao…
                            </p>
                          </div>
                        </div>
                        <div className="swiper-slide slide3">
                          <div className="item">
                            <p>
                              Tích cực tham gia các hoạt động hỗ trợ cộng đồng, đóng góp cho xã hội
                              như: hỗ trợ đồng bào bị thiên tai lũ lụt, quỹ phòng chống dịch bệnh,
                              quỹ vì biển đảo, hiến máu nhân đạo…
                            </p>
                          </div>
                        </div>
                        <div className="swiper-slide slide4">
                          <div className="item">
                            <p>
                              Sẵn sàng phối hợp với các cơ quan, tổ chức trong nước và quốc tế như Bộ
                              Giáo dục và Đào tạo, Hội Liên hiệp Phụ nữ Việt Nam, Tổng Liên đoàn Lao
                              động Việt Nam, Hội Khuyến học Việt Nam… triển khai các chương trình vì
                              cộng đồng.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
