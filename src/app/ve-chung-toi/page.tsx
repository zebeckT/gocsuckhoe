import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Về chúng tôi - XNK Trung ương 29',
};

export default function AboutUsPage() {
  return (
    <main id="about">
      <section className="section" id="cau-chuyen-hoa-linh">
        <div className="container">
          <div className="about_wrap">
            <div className="about_content">
              <h2 className="about_title">
                Câu chuyện <span className="strong">XNK Trung ương 29</span>
              </h2>
              <p>
                Mỗi một vùng đất với vị trí địa lí khác nhau, đặc điểm môi trường khí hậu khác nhau,
                tài nguyên thiên nhiên khác nhau, sẽ nuôi dưỡng nên những con người với đặc trưng
                sinh học, thói quen sinh hoạt khác nhau, dẫn đến nhu cầu chăm sóc sức khoẻ khác nhau.
                Dựa trên quy luật đó, đồng thời hiểu rõ về bệnh học và đặc điểm thể chất con người
                bằng chuyên môn y học, nắm vững dược lý và cơ chế tác dụng, kỹ thuật bào chế dược
                phẩm bằng chuyên môn dược học, các bác sĩ, dược sĩ ngay từ khi sáng lập XNK Trung ương 29 đã
                bắt đầu nghiên cứu, chắt lọc tinh hoa trong tự nhiên để tạo ra những sản phẩm phù hợp
                với cơ địa và tập quán sinh hoạt của người Á Đông.
              </p>
              <p style={{ marginTop: '2.5rem' }}>
                <Link className="btn btn_more" href="/ve-chung-toi/cau-chuyen-hoa-linh">
                  Tìm hiểu thêm về XNK Trung ương 29
                </Link>
              </p>
            </div>
            <div className="about_image">
              <img
                src="/theme-assets/img/about/cau_chuyen.png"
                alt="Câu chuyện XNK Trung ương 29"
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
                Trung tâm nghiên cứu sản phẩm của XNK Trung ương 29 không ngừng cập nhật những thành tựu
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
                  XNK Trung ương 29 có hai nhà máy đặt tại KCN Phùng, Hà Nội và KCN Đồng Văn, Hà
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

    </main>
  );
}
