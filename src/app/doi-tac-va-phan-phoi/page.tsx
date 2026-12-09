import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Đối tác & Phân phối - XNK Trung ương 29',
};

export default function DoiTacVaPhanPhoiPage() {
  return (
    <main>
      <section id="doi-tac" className="section_bg_content">
        <div className="container">
          <div className="content">
            <h1 className="title">Đối tác</h1>
            <p>
              Với kim chỉ nam “Uy tín, chất lượng để bền vững”, XNK Trung ương 29 trân trọng những
              đối tác uy tín trong nước và quốc tế, đã cùng XNK Trung ương 29 kiến tạo những sản phẩm chất
              lượng, chăm sóc sức khoẻ con người một cách an toàn và hiệu quả. Trong nghiên cứu, XNK Trung
              ương 29 tự hào vì có được sự hợp tác tích cực với các chuyên gia, cố vấn trong và ngoài
              nước, các bệnh viện, hội ngành nghề chuyên môn hàng đầu như: Bệnh viện Phụ sản Trung
              Ương, Viện Răng hàm mặt Trung Ương, Viện Da liễu Trung Ương, Bệnh viện Đại học Y Hà
              Nội, Viện Y Học Cổ Truyền, Hội phụ sản Việt Nam…; trong sản xuất, XNK Trung ương 29 ưu tiên các
              đối tác cung cấp nguyên liệu uy tín, công bố tiêu chuẩn minh bạch, đạt các tiêu chí đã
              được chuẩn hoá trong các tài liệu chuyên ngành trong và ngoài nước như dược điển Việt
              Nam, Mỹ, Anh, Trung Quốc, Nhật Bản…, các đối tác cung cấp máy móc thiết bị hiện đại từ
              Thụy Sĩ, các nước Châu Âu, Khối G7... với công nghệ tiên tiến giúp nâng cao năng suất
              và đảm bảo tối ưu chất lượng.
            </p>
          </div>
        </div>
      </section>

      <section id="phan-phoi" className="section_bg_content section_bg_content-right">
        <div className="container">
          <div className="content">
            <h2 className="title">Phân phối</h2>
            <p>
              Các sản phẩm của XNK Trung ương 29 đã có mặt trên khắp mọi miền đất nước. Ở rất nhiều
              gia đình Việt Nam, từ nông thôn đến thành thị, trong tủ thuốc cá nhân, trên kệ đồ dùng
              trong phòng tắm đều có một vài sản phẩm in hình chiếc logo nhỏ với hai màu trắng và
              xanh lá, nổi bật hình bông sen tinh khiết. XNK Trung ương 29 biết ơn gần 100 đơn vị phân phối,
              100.000 nhà thuốc, cửa hàng tiêu dùng, siêu thị trải rộng khắp 63 tỉnh thành đã tin
              tưởng hợp tác, làm cầu nối thân thiết đưa sản phẩm của XNK Trung ương 29 đến tay hàng triệu
              người tiêu dùng Việt Nam. Không chỉ quen thuộc với người tiêu dùng trong nước, những
              sản phẩm của XNK Trung ương 29 còn vươn xa ra thế giới, chăm sóc người tiêu dùng tại các quốc
              gia như: Đài Loan, Hàn Quốc, Lào, Malaysia… Sản phẩm của XNK Trung ương 29 cũng đã có mặt trên
              các sàn thương mại điện tử trong nước và quốc tế, sẵn sàng cho kỷ nguyên phân phối
              không biên giới trên toàn cầu.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
