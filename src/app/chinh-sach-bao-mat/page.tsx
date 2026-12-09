import React from 'react';
import type { Metadata } from 'next';
import Breadcrumb from '@/components/layout/Breadcrumb';
import { COMPANY } from '@/data/company';

export const metadata: Metadata = {
  title: `Chính sách bảo mật - ${COMPANY.name}`,
};

export default function ChinhSachBaoMatPage() {
  return (
    <main>
      <Breadcrumb
        items={[
          { label: 'Trang chủ', href: '/' },
          { label: 'Chính sách bảo mật' },
        ]}
      />
      <section className="section_page">
        <div className="container post-content" style={{ marginTop: 0 }}>
          <h1 id="entry-title" style={{ marginBottom: '2.5rem' }}>
            CHÍNH SÁCH BẢO MẬT THÔNG TIN
          </h1>
          <p style={{ marginBottom: '1.6rem' }}>
            <strong>{COMPANY.name}</strong> cam kết tôn trọng và bảo mật những thông tin mang tính
            riêng tư của Quý khách hàng, đối tác và ứng viên khi truy cập, liên hệ hoặc ứng tuyển
            trên website chính thức của công ty.
          </p>
          <h2>1. Mục đích và phạm vi thu thập thông tin</h2>
          <p style={{ marginBottom: '1.6rem' }}>
            Thông tin cá nhân mà chúng tôi thu thập qua biểu mẫu Liên hệ hoặc Ứng tuyển (bao gồm Họ
            tên, Email, Số điện thoại, Địa chỉ, Hồ sơ ứng tuyển) chỉ được sử dụng nhằm mục đích phản
            hồi yêu cầu tư vấn chăm sóc khách hàng, hợp tác thương mại, hỗ trợ thông tin sản phẩm
            hoặc phục vụ quy trình tuyển dụng nhân sự nội bộ của <strong>{COMPANY.name}</strong>.
          </p>
          <h2>2. Thời gian lưu trữ và cam kết bảo mật</h2>
          <p style={{ marginBottom: '1.6rem' }}>
            Dữ liệu cá nhân của Quý khách được bảo mật tuyệt đối trên hệ thống nội bộ của công ty và
            không chia sẻ, mua bán hay trao đổi cho bất kỳ bên thứ ba nào khác khi chưa có sự đồng ý
            của Quý khách, ngoại trừ trường hợp theo yêu cầu của cơ quan Nhà nước có thẩm quyền theo
            quy định pháp luật Việt Nam.
          </p>
          <h2>3. Thông tin liên hệ đơn vị quản lý</h2>
          <p>
            <strong>{COMPANY.nameUpper}</strong>
            <br />
            Tên quốc tế: {COMPANY.englishName}
            <br />
            Mã số thuế: {COMPANY.taxCode} – Người đại diện pháp luật: {COMPANY.legalRepresentative}
            <br />
            Địa chỉ trụ sở: {COMPANY.address}
            {COMPANY.hotlineDisplay && (
              <>
                <br />
                Hotline Chăm sóc khách hàng: {COMPANY.hotlineDisplay}
              </>
            )}
          </p>
        </div>
      </section>
    </main>
  );
}
