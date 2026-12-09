import React from 'react';
import type { Metadata } from 'next';
import StorySidebar from '@/components/about/StorySidebar';

export const metadata: Metadata = {
  title: 'Trung tâm nghiên cứu sản phẩm - XNK Trung ương 29',
};

export default function TrungTamNghienCuuPage() {
  return (
    <main>
      <section className="section">
        <img
          src="/theme-assets/img/about/story_main.jpg"
          alt="Trung tâm nghiên cứu sản phẩm"
          style={{ width: '100%' }}
        />
      </section>

      <section className="section" id="story">
        <div className="container">
          <div className="story_wrap" id="content-wrap">
            <StorySidebar />

            <div className="story_content">
              <div id="trung-tam-nguyen-cuu">
                <h1 className="title_double">
                  Lấy chất lượng
                  <b>làm kim chỉ nam</b>
                </h1>
                <div className="content content_about">
                  <p style={{ marginBottom: '2rem' }}>
                    Lấy chất lượng sản phẩm làm kim chỉ nam cho sự phát triển doanh nghiệp,
                    XNK Trung ương 29 đặc biệt chú trọng hoạt động nghiên cứu sản phẩm. Với sự nỗ
                    lực không ngừng, Trung tâm nghiên cứu của XNK Trung ương 29 ngày càng hoàn thiện
                    hơn về mọi mặt.
                  </p>
                  <img
                    src="/theme-assets/img/ttnc/ttnc1.png"
                    alt="Lấy chất lượng sản phẩm làm kim chỉ nam"
                    width="873"
                    height="333"
                  />
                </div>

                <div className="row">
                  <div className="col">
                    <div className="col-content">
                      <h3 className="green-title">
                        Đội ngũ dược sĩ
                        <br />
                        <span className="strong">giỏi chuyên môn</span>
                      </h3>
                      <p style={{ marginBottom: '1.5rem' }}>
                        XNK Trung ương 29 có đội ngũ cán bộ nghiên cứu là các Dược sĩ không những giỏi chuyên
                        môn, được đào tạo tại các trường Đại học danh tiếng trong và ngoài nước, mà
                        còn hết sức tâm huyết, ý thức làm nghề chuyên nghiệp, luôn tuân thủ những
                        tiêu chuẩn khắt khe trong ngành, đặt tính an toàn và hiệu quả của sản phẩm
                        lên hàng đầu.
                      </p>
                      <figure>
                        <img
                          src="/theme-assets/img/ttnc/ttnc2.png"
                          alt="Đội ngũ dược sĩ giỏi chuyên môn"
                          width="397"
                          height="266"
                        />
                      </figure>
                    </div>
                  </div>
                  <div className="col">
                    <div className="col-content">
                      <h3 className="green-title">
                        Phát triển
                        <br />
                        <span className="strong">những sản phẩm ưu việt</span>
                      </h3>
                      <p style={{ marginBottom: '1.5rem' }}>
                        Chức năng và nhiệm vụ của Trung tâm nghiên cứu XNK Trung ương 29 là cải tiến các sản
                        phẩm hiện có nhằm đáp ứng tối đa nhu cầu của khách hàng, đồng thời nghiên
                        cứu, sáng tạo và phát triển những sản phẩm mới ưu việt đem lại những giá trị
                        thiết thực cho người tiêu dùng.
                      </p>
                      <figure>
                        <img
                          src="/theme-assets/img/ttnc/ttnc3.png"
                          alt="Phát triển những sản phẩm ưu việt"
                          width="397"
                          height="266"
                        />
                      </figure>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col">
                    <div className="col-content">
                      <h3 className="green-title">
                        Nghiên cứu tỉ mỉ <br className="only_sp" />
                        <span className="strong">đa phương diện</span>
                      </h3>
                      <p>
                        Trên nền tảng chuyên môn Y - Dược, song song với việc nghiên cứu các sản
                        phẩm dược phẩm, XNK Trung ương 29 còn phát triển các thương hiệu dược mỹ phẩm, thực
                        phẩm sức khoẻ chất lượng chuẩn quốc tế, chăm sóc thể chất và vẻ đẹp con
                        người, nâng cao chất lượng cuộc sống.
                        <br />
                        Để tối ưu chất lượng của sản phẩm, mọi yếu tố liên quan đến sản phẩm đều
                        được nghiên cứu kỹ lưỡng, tỉ mỉ. Bắt đầu từ đặc điểm sinh học con người, khí
                        hậu, thổ nhưỡng, phong tục tập quán, thói quen sinh hoạt, tiếp đến là nguyên
                        liệu, công nghệ, bao bì, quy trình sản xuất… Tất cả đều được xem xét, tính
                        toán, thử nghiệm cẩn trọng để hướng tới mục tiêu tối đa tính an toàn và hiệu
                        quả.
                      </p>
                    </div>
                  </div>
                  <div className="col col-img">
                    <div className="col-content">
                      <figure>
                        <img
                          src="/theme-assets/img/ttnc/ttnc4.png"
                          alt="Nghiên cứu tỉ mỉ đa phương diện"
                          width="397"
                          height="266"
                        />
                      </figure>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col col-img">
                    <div className="col-content">
                      <figure>
                        <img
                          src="/theme-assets/img/ttnc/ttnc5.png"
                          alt="Hợp tác để không ngừng hoàn thiện"
                          width="397"
                          height="266"
                        />
                      </figure>
                    </div>
                  </div>
                  <div className="col">
                    <div className="col-content">
                      <h3 className="green-title">
                        Hợp tác <br />
                        <span className="strong">để không ngừng hoàn thiện</span>
                      </h3>
                      <p>
                        Bên cạnh đó, đội ngũ nghiên cứu của Trung tâm luôn cập nhật những kiến thức,
                        công nghệ mới nhất từ các hội thảo, các công trình nghiên cứu, các thành tựu
                        khoa học trên thế giới, đồng thời{' '}
                        <b>
                          hợp tác với các chuyên gia, cố vấn chuyên môn hàng đầu trong và ngoài
                          nước, các bệnh viện, hội ngành nghề uy tín như: Bệnh viện Phụ sản Trung
                          Ương, Viện Răng hàm mặt Trung Ương, Viện Da liễu Trung Ương, Viện Y Học Cổ
                          Truyền, Hội phụ sản Việt Nam….
                        </b>
                      </p>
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
