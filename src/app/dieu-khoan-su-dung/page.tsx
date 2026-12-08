import React from 'react';
import type { Metadata } from 'next';
import Breadcrumb from '@/components/layout/Breadcrumb';

export const metadata: Metadata = {
  title: 'Điều khoản sử dụng - Dược Hoa Linh',
};

export default function DieuKhoanSuDungPage() {
  return (
    <main>
      <Breadcrumb
        items={[
          { label: 'Trang chủ', href: '/' },
          { label: 'Điều khoản sử dụng' },
        ]}
      />
      <section className="section_page">
        <div className="container post-content" style={{ marginTop: 0 }}>
          <h1 id="entry-title" style={{ marginBottom: '2.5rem' }}>
            ĐIỀU KHOẢN SỬ DỤNG WEBSITE
          </h1>
          <p style={{ marginBottom: '1.6rem' }}>
            Chào mừng Quý khách đến với website thông tin chính thức của{' '}
            <strong>Công ty Cổ phần Dược phẩm Hoa Linh</strong>. Khi truy cập và sử dụng thông tin
            trên website này, Quý khách đồng ý tuân thủ các điều khoản dưới đây.
          </p>
          <h2>1. Bản quyền và thương hiệu</h2>
          <p style={{ marginBottom: '1.6rem' }}>
            Mọi nhãn hiệu, biểu tượng logo Hoa Linh, Dạ Hương, Bảo Thanh, Ngọc Châu, Nguyên Xuân,
            Nguyên Vương, Bảo Bảo cùng hình ảnh, bài viết chuyên môn trên website đều thuộc quyền sở
            hữu trí tuệ hợp pháp của Công ty Cổ phần Dược phẩm Hoa Linh.
          </p>
          <h2>2. Tính chất thông tin chuyên môn Y - Dược</h2>
          <p style={{ marginBottom: '1.6rem' }}>
            Các thông tin về sản phẩm và bài viết tại chuyên mục Góc Sức Khỏe mang tính chất cung
            cấp kiến thức tham khảo và giới thiệu sản phẩm chính hãng. Đối với các sản phẩm thuốc,
            người dùng vui lòng đọc kỹ hướng dẫn sử dụng trước khi dùng hoặc tham khảo ý kiến bác
            sĩ, dược sĩ chuyên môn.
          </p>
          <h2>3. Kênh phân phối trực tuyến chính hãng</h2>
          <p>
            Website cung cấp liên kết trực tiếp tới các gian hàng chính hãng (Official Mall) của
            Dược phẩm Hoa Linh trên Shopee, Lazada và TikTok Shop thông qua nút Mua hàng. Quý khách
            vui lòng kiểm tra đúng gian hàng chính hãng để đảm bảo quyền lợi và chất lượng sản phẩm.
          </p>
        </div>
      </section>
    </main>
  );
}
