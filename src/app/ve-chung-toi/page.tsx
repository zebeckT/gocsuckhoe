import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Về chúng tôi - Dược Hoa Linh',
};

export default function AboutUsPage() {
  return (
    <main id="about">
      <section className="hero">
        <img
          src="/theme-assets/img/about/main.jpg"
          alt="Top 5 công ty Đông Dược uy tín Việt Nam"
          style={{ width: '100%' }}
        />
      </section>

      <section className="section" id="cau-chuyen-hoa-linh">
        <div className="container">
          <div className="about_wrap">
            <div className="about_content">
              <h2 className="about_title">
                Câu chuyện <span className="strong">Hoa Linh</span>
              </h2>
              <p>
                Mỗi một vùng đất với vị trí địa lí khác nhau, đặc điểm môi trường khí hậu khác nhau,
                tài nguyên thiên nhiên khác nhau, sẽ nuôi dưỡng nên những con người với đặc trưng
                sinh học, thói quen sinh hoạt khác nhau, dẫn đến nhu cầu chăm sóc sức khoẻ khác nhau.
                Dựa trên quy luật đó, đồng thời hiểu rõ về bệnh học và đặc điểm thể chất con người
                bằng chuyên môn y học, nắm vững dược lý và cơ chế tác dụng, kỹ thuật bào chế dược
                phẩm bằng chuyên môn dược học, các bác sĩ, dược sĩ ngay từ khi sáng lập Hoa Linh đã
                bắt đầu nghiên cứu, chắt lọc tinh hoa trong tự nhiên để tạo ra những sản phẩm phù hợp
                với cơ địa và tập quán sinh hoạt của người Á Đông.
              </p>
              <p style={{ marginTop: '2.5rem' }}>
                <Link className="btn btn_more" href="/ve-chung-toi/cau-chuyen-hoa-linh">
                  Tìm hiểu thêm về Hoa Linh
                </Link>
              </p>
            </div>
            <div className="about_image">
              <img
                src="/theme-assets/img/about/cau_chuyen.png"
                alt="Câu chuyện Hoa Linh"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="trung-tam-nghien-cuu">
        <div className="container">
          <div className="about_wrap">
            <div className="about_content">
              <h2 className="about_title">
                Trung tâm
                <br />
                <span className="strong">nghiên cứu sản phẩm</span>
              </h2>
              <p>
                Trung tâm nghiên cứu sản phẩm của Hoa Linh không ngừng cập nhật những thành tựu
                nghiên cứu mới nhất trên thế giới, học hỏi và ứng dụng hiệu quả vào việc cải tiến,
                phát triển sản phẩm, hướng đến mục tiêu tạo ra những sản phẩm chăm sóc sức khoẻ ưu
                việt nhất trong dòng sản phẩm cùng loại.
              </p>
              <p style={{ marginTop: '2.5rem' }}>
                <Link className="btn btn_more" href="/ve-chung-toi/trung-tam-nghien-cuu-san-pham">
                  Xem thêm
                </Link>
              </p>
            </div>
            <div className="about_image">
              <img
                src="/theme-assets/img/about/trung_tam.png"
                alt="Trung tâm nghiên cứu sản phẩm"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section_has_img_bg" id="nha-may-san-xuat">
        <div className="section_inn">
          <div className="container">
            <div className="about_wrap">
              <div className="about_content">
                <h2 className="about_title">
                  <span className="strong">Nhà máy</span> sản xuất
                </h2>
                <p>
                  Dược phẩm Hoa Linh có hai nhà máy đặt tại KCN Phùng, Hà Nội và KCN Đồng Văn, Hà
                  Nam được đầu tư dây chuyền sản xuất hiện đại bậc nhất Việt Nam, các nhà máy đều{' '}
                  <span className="strong">đạt chứng nhận GMP, GLP, GSP, CGMP</span> và{' '}
                  <span className="strong">tiêu chuẩn ISO 9001:2015</span>
                </p>
                <p style={{ marginTop: '2.5rem' }}>
                  <Link className="btn btn_more" href="/ve-chung-toi/nha-may-san-xuat">
                    Xem thêm
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
        <img
          className="img_bg only_pc"
          src="/theme-assets/img/about/nha_may.jpg"
          width="1920"
          height="465"
          alt="Nhà máy sản xuất"
          style={{ width: '100%' }}
        />
        <img
          className="only_sp"
          src="/theme-assets/img/about/nha_may_sp.jpg"
          width="360"
          height="200"
          alt="Nhà máy sản xuất"
        />
      </section>

      <section className="section section_has_img_bg" id="thanh-tuu">
        <div className="section_inn">
          <div className="container">
            <div className="about_wrap">
              <div className="about_content">
                <h2 className="about_title">
                  <span className="strong">Thành tựu</span> đạt được
                </h2>
                <p>
                  Những thành tựu Hoa Linh đạt được nhờ sự đóng góp công sức, trí tuệ, tâm huyết của
                  toàn bộ đội ngũ Cán bộ Nhân viên Dược phẩm Hoa Linh. Đó là niềm tự hào chung của
                  chúng tôi và cũng là lời chứng thực cho Uy tín chất lượng của sản phẩm Dược phẩm
                  Hoa Linh.
                </p>
                <p style={{ marginTop: '2.5rem' }}>
                  <Link className="btn btn_more" href="/ve-chung-toi/thanh-tuu-dat-duoc">
                    Xem thêm
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
        <img
          className="img_bg only_pc"
          src="/theme-assets/img/about/thanh_tuu.jpg"
          width="1920"
          height="693"
          alt="Thành tựu đạt được"
          style={{ width: '100%' }}
        />
        <img
          className="only_sp"
          src="/theme-assets/img/about/thanh_tuu_sp.jpg"
          width="360"
          height="200"
          alt="Thành tựu đạt được"
        />
      </section>
    </main>
  );
}
