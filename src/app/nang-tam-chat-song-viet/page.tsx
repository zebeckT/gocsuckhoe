import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nâng tầm chất sống Việt - XNK Trung ương 29',
};

export default function NangTamChatSongVietPage() {
  return (
    <main id="nang-tam-page">
      <section id="hanh-trinh">
        <div className="container">
          <h1>HÀNH TRÌNH NÂNG CAO CHẤT LƯỢNG CUỘC SỐNG NGƯỜI VIỆT</h1>
          <div className="detail">
            <p>
              XNK Trung ương 29 tự hào là một trong những công ty dược phẩm hàng đầu tại Việt Nam, sở hữu hệ
              sinh thái sản phẩm chất lượng tốt, có giá trị thiết thực, đóng góp vào sứ mệnh chung
              nâng tầm chất lượng cuộc sống cho người Việt
            </p>
          </div>
        </div>
      </section>

      <section id="phat-huy">
        <div className="container">
          <div className="content">
            <h2>
              Phát huy
              <br />
              tinh hoa Y Dược
            </h2>
            <div className="detail">
              <p>
                Y Dược cổ truyền và Y Dược hiện đại đều có những ưu điểm, thế mạnh và giá trị riêng.
                Để thực hiện được mục tiêu chăm sóc sức khoẻ một cách vừa an toàn vừa hiệu quả cho
                người tiêu dùng, XNK Trung ương 29 chú trọng kế thừa và phát huy tinh hoa của cả
                hai nền Y Dược cổ truyền và hiện đại.
              </p>
            </div>
            <p>
              <Link href="/duoc-pham" className="btn btn_more">
                Khám phá thêm
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section id="nuoi-duong">
        <div className="container">
          <div className="content">
            <h2>
              Nuôi dưỡng
              <br />
              vẻ đẹp Á Đông
            </h2>
            <div className="detail">
              <p>
                Những dược sĩ, bác sĩ của XNK Trung ương 29 luôn kiên định với triết lý Khoẻ là
                khởi nguồn của Đẹp, đề cao việc nuôi dưỡng và chăm sóc vẻ đẹp tự nhiên, bền vững một
                cách khoa học và an toàn. Từ triết lý đó, XNK Trung ương 29 không ngừng nỗ lực
                nghiên cứu và phát triển nên những sản phẩm chăm sóc sắc đẹp gắn với tinh hoa y dược
                cổ truyền phương Đông lành tính.
              </p>
            </div>
            <p className="text-right">
              <Link href="/duoc-my-pham-va-lam-dep" className="btn btn_more">
                Khám phá thêm
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section id="bo-sung">
        <div className="container">
          <div className="content">
            <h2>
              Chăm sóc sức khoẻ
              <br />
              khoa học
            </h2>
            <div className="detail">
              <p>
                Thực phẩm sức khoẻ là thành tựu tiếp nối trên hành trình không ngừng cải tiến, sáng
                tạo sản phẩm của XNK Trung ương 29, bằng nền tảng chuyên môn Y - Dược, mong muốn
                chắt lọc tinh tuý từ thiên nhiên, để đem đến những giải pháp chăm sóc sức khoẻ dựa
                trên những nghiên cứu khoa học tin cậy cho đông đảo người tiêu dùng Việt.
              </p>
            </div>
            <p className="text-right">
              <Link href="/thuc-pham-suc-khoe" className="btn btn_more">
                Khám phá thêm
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
