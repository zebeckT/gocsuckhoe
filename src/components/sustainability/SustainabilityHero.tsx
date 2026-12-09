'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SustainabilityHero() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Định hướng', href: '/dinh-huong' },
    { label: 'Khung hành động', href: '/khung-hanh-dong' },
    { label: 'Hoạt động cụ thể', href: '/hoat-dong-cu-the' },
  ];

  return (
    <section className="phat-trien">
      <div className="container">
        <div className="wrap">
          <div className="content">
            <h1 className="title_phat-trien">
              Phát triển <b>bền vững</b>
            </h1>
            <div className="detail">
              <p>
                Là một doanh nghiệp Dược phẩm, với sứ mệnh nâng cao chất lượng cuộc sống người Việt,
                XNK Trung ương 29 triển khai những hoạt động kinh doanh theo định hướng phát triển bền vững,
                đảm bảo hài hoà giữa sự tăng trưởng kinh tế, tiến bộ xã hội và bảo vệ môi trường. Từ
                đó đóng góp vào sự phát triển bền vững của Việt Nam nói riêng và Thế giới nói chung.
              </p>
            </div>
          </div>

          <div className="menu">
            <ul id="menu-phat-trien-ben-vung">
              {navItems.map((item) => {
                const isCurrent =
                  pathname === item.href ||
                  (pathname === '/phat-trien-ben-vung' && item.href === '/dinh-huong');
                return (
                  <li key={item.href} className={isCurrent ? 'current' : ''}>
                    <Link href={item.href} aria-current={isCurrent ? 'page' : undefined}>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
