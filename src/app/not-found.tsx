import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main>
      <div className="container">
        <div className="content_404">
          <div className="t404">404</div>
          <p className="t404_2">Không tìm thấy trang bạn yêu cầu</p>
          <p style={{ marginTop: '3rem' }}>
            <Link href="/" className="btn btn_more">
              Quay về Trang chủ
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
