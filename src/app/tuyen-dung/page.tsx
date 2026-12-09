import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tuyển dụng - XNK Trung ương 29',
};

export default function TuyenDungPage() {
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
            <p className="action">
              <Link href="/moi-truong-lam-viec" className="btn btn_more">
                Xem thêm
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section
        id="co-hoi-nghe-nghiep"
        className="section_bg_content section_bg_content-right"
      >
        <div className="container">
          <div className="content">
            <h2 className="title">Cơ hội nghề nghiệp</h2>
            <p>
              Chúng tôi hiểu rằng để thành công, bạn muốn làm việc tại những công ty có môi trường
              làm việc thân thiện, với những cơ hội thăng tiến. Tại XNK Trung ương 29, chúng tôi trao quyền
              cho bạn, hỗ trợ bạn trên con đường phát triển sự nghiệp của mình. Chúng tôi luôn cam
              kết tạo mọi điều kiện thuận lợi nhất giúp bạn đạt được mục tiêu nghề nghiệp, phát huy
              năng lực, khẳng định bản thân, hiện thực hóa những ước mơ, hoài bão. Từ đó, nâng cao
              chất lượng cuộc sống của mỗi cá nhân cũng như xây dựng tập thể XNK Trung ương 29 ngày càng vững
              mạnh.
            </p>
            <p className="action">
              <Link href="/co-hoi-nghe-nghiep" className="btn btn_more">
                Xem thêm
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
