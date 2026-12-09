import React from 'react';
import type { Metadata } from 'next';
import StorySidebar from '@/components/about/StorySidebar';

export const metadata: Metadata = {
  title: 'Nhà máy sản xuất - XNK Trung ương 29',
};

export default function NhaMaySanXuatPage() {
  return (
    <main>
      <section className="section">
        <img
          src="/theme-assets/img/about/story_main.jpg"
          alt="Nhà máy sản xuất XNK Trung ương 29"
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
                      <h1 className="title_double">
                        Chú trọng
                        <b>đầu tư sản xuất</b>
                      </h1>
                      <p>
                        Cùng với sự phát triển và mở rộng quy mô doanh nghiệp, XNK Trung ương 29 không ngừng
                        đầu tư cho hoạt động sản xuất từ cơ sở vật chất, máy móc thiết bị đến hệ
                        thống quản trị, nguồn lực con người nhằm đáp ứng nhu cầu ngày càng cao về
                        năng suất và sản lượng và đặc biệt là đảm bảo chất lượng sản phẩm.
                      </p>
                    </div>
                  </div>
                  <div className="col">
                    <div className="col-content">
                      <figure>
                        <img
                          src="/theme-assets/img/nha-may-san-xuat/img1.png"
                          alt="Nhà máy sản xuất"
                          width="397"
                          height="266"
                        />
                      </figure>
                    </div>
                  </div>
                </div>

                <div className="content content-lg">
                  <h2 className="green-title">
                    Hai nhà máy <strong>quy mô lớn</strong>
                  </h2>
                  <p style={{ marginBottom: '2rem' }}>
                    XNK Trung ương 29 hiện có 2 nhà máy với quy mô lớn tại Khu công nghiệp Phùng, Hà
                    Nội và Khu công nghiệp Đồng Văn, Hà Nam. Các nhà máy của XNK Trung ương 29 áp
                    dụng công nghệ sản xuất tiên tiến hàng đầu trên thế giới. Đội ngũ quản lý là
                    những dược sĩ giỏi chuyên môn và 100% công nhân hoàn thành chương trình đào tạo
                    dược tá.
                  </p>
                  <img
                    src="/theme-assets/img/nha-may-san-xuat/img2.png"
                    alt="Hai nhà máy quy mô lớn"
                    width="872"
                    height="334"
                  />
                </div>

                <div className="row">
                  <div className="col">
                    <div className="col-content">
                      <h3 className="green-title">
                        Ứng dụng
                        <br />
                        <span className="strong">công nghệ hiện đại</span>
                      </h3>
                      <p>
                        XNK Trung ương 29 hiện vận hành nhiều dây chuyền sản xuất hiện đại tự động hoá, sử
                        dụng các công nghệ và thiết bị tiên tiến để tăng năng suất, chất lượng sản
                        phẩm. Quy trình sản xuất được tiêu chuẩn hoá, tối ưu hoá và được tuân thủ
                        chặt chẽ, hệ thống kiểm tra và kiểm định chất lượng được tích hợp vào quy
                        trình sản xuất để đảm bảo mọi sản phẩm đáp ứng các tiêu chuẩn chất lượng
                        nghiêm ngặt trong ngành.
                        <br />
                        Hệ thống lưu kho hiện đại, tuân thủ các tiêu chuẩn quốc tế về yêu cầu lưu
                        trữ, bảo quản nguyên liệu cũng như thành phẩm.
                      </p>
                    </div>
                  </div>
                  <div className="col">
                    <div className="col-content">
                      <figure>
                        <img
                          src="/theme-assets/img/nha-may-san-xuat/img3.png"
                          alt="Ứng dụng công nghệ hiện đại"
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
                          src="/theme-assets/img/nha-may-san-xuat/img4.png"
                          alt="Nguyên liệu tiêu chuẩn dược điển"
                          width="397"
                          height="266"
                        />
                      </figure>
                    </div>
                  </div>
                  <div className="col">
                    <div className="col-content">
                      <h3 className="green-title">
                        Nguyên liệu
                        <br />
                        <span className="strong">tiêu chuẩn dược điển</span>
                      </h3>
                      <p>
                        Để tối ưu chất lượng sản phẩm, bên cạnh việc đầu tư công nghệ sản xuất, XNK
                        Trung ương 29 còn chú trọng lựa chọn nguyên liệu đầu vào. Nguồn nguyên liệu có xuất xứ
                        từ những đối tác uy tín trên thế giới, đạt những tiêu chuẩn đã được chuẩn hoá
                        trong các tài liệu chuyên ngành trong nước và quốc tế như Dược điển Việt Nam,
                        Trung Quốc, Mỹ, Anh, Nhật Bản... Nguyên liệu nguồn gốc tự nhiên thảo dược
                        phải có chứng nhận Ecocert, GACP...
                      </p>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col">
                    <div className="col-content">
                      <h3 className="green-title">
                        Chứng nhận <br className="only_sp" />
                        <span className="strong">tiêu chuẩn quốc tế</span>
                      </h3>
                      <p>
                        Các nhà máy sản xuất của XNK Trung ương 29 đạt các tiêu chuẩn quốc tế về
                        thực hành tốt sản xuất thuốc, sản xuất mỹ phẩm, thực hành tốt bảo quản thuốc,
                        thực hành tốt kiểm nghiệm GMP - WHO, CGMP, GSP, GLP; đăng ký cơ sở FDA Hoa Kỳ
                        và đạt tiêu chuẩn quốc tế về hệ thống quản lý chất lượng sản phẩm, an toàn
                        thực phẩm, quản lý chất lượng trang thiết bị y tế ISO 9001:2015, ISO
                        13485:2016, ISO 22000:2018, HACCP.
                      </p>
                    </div>
                  </div>
                  <div className="col">
                    <div className="col-content content-chung-nhan">
                      <div className="list-chung-nhan">
                        <div className="item">
                          <img
                            src="/theme-assets/img/nha-may-san-xuat/chung-nhan01.png"
                            alt="Chứng nhận tiêu chuẩn quốc tế 1"
                            height="90"
                            width="200"
                          />
                        </div>
                        <div className="item">
                          <img
                            src="/theme-assets/img/nha-may-san-xuat/chung-nhan02.png"
                            alt="Chứng nhận tiêu chuẩn quốc tế 2"
                            height="90"
                            width="200"
                          />
                        </div>
                        <div className="item">
                          <img
                            src="/theme-assets/img/nha-may-san-xuat/chung-nhan03.png"
                            alt="Chứng nhận tiêu chuẩn quốc tế 3"
                            height="90"
                            width="200"
                          />
                        </div>
                        <div className="item">
                          <img
                            src="/theme-assets/img/nha-may-san-xuat/chung-nhan04.png"
                            alt="Chứng nhận tiêu chuẩn quốc tế 4"
                            height="90"
                            width="200"
                          />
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
