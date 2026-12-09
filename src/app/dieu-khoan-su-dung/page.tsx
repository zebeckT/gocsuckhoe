import React from 'react';
import type { Metadata } from 'next';
import Breadcrumb from '@/components/layout/Breadcrumb';
import { COMPANY } from '@/data/company';

export const metadata: Metadata = {
  title: `Điều khoản sử dụng - ${COMPANY.name}`,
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
            <strong>{COMPANY.name}</strong> ({COMPANY.englishName} – MST: {COMPANY.taxCode}). Khi
            truy cập và sử dụng thông tin trên website này, Quý khách đồng ý tuân thủ các điều khoản
            dưới đây.
          </p>
          <h2>1. Bản quyền và thương hiệu</h2>
          <p style={{ marginBottom: '1.6rem' }}>
            Biểu trưng thương hiệu 29, nhận diện hình ảnh và các nội dung bài viết chuyên môn đăng
            tải trên website thuộc quyền quản lý và sử dụng hợp pháp của{' '}
            <strong>{COMPANY.nameUpper}</strong>.
          </p>
          <h2>2. Tính chất thông tin chuyên môn</h2>
          <p style={{ marginBottom: '1.6rem' }}>
            Các thông tin về danh mục sản phẩm và bài viết tại chuyên mục Góc Sức Khỏe mang tính
            chất cung cấp kiến thức tham khảo và giới thiệu sản phẩm phân phối chính hãng. Đối với
            các sản phẩm chăm sóc sức khỏe, người dùng vui lòng đọc kỹ hướng dẫn sử dụng trước khi
            dùng hoặc tham khảo ý kiến bác sĩ, dược sĩ chuyên môn.
          </p>
          <h2>3. Thông tin pháp lý doanh nghiệp</h2>
          <p>
            <strong>{COMPANY.nameUpper}</strong>
            <br />
            Mã số doanh nghiệp: {COMPANY.taxCode} – Đại diện pháp luật: {COMPANY.legalRepresentative}
            <br />
            Trụ sở chính: {COMPANY.address}
          </p>
        </div>
      </section>
    </main>
  );
}
