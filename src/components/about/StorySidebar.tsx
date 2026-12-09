'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function StorySidebar() {
  const pathname = usePathname();

  const aboutLinks = [
    { label: 'Câu chuyện XNK Trung ương 29', href: '/ve-chung-toi/cau-chuyen-hoa-linh' },
    {
      label: 'Trung tâm nghiên cứu sản phẩm',
      href: '/ve-chung-toi/trung-tam-nghien-cuu-san-pham',
    },
    { label: 'Nhà máy sản xuất', href: '/ve-chung-toi/nha-may-san-xuat' },
  ];

  return (
    <div className="story_sidebar">
      <div id="fix_sidebar" style={{ position: 'sticky', top: '11rem' }}>
        <ul className="story_menu story_menu__about">
          {aboutLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={pathname === link.href ? 'active' : ''}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="story_menu story_menu__product">
          <li>
            <Link href="/san-pham" className="active">
              Sản phẩm
            </Link>
          </li>
          <li>
            <Link href="/duoc-pham">Dược phẩm</Link>
          </li>
          <li>
            <Link href="/duoc-my-pham-va-lam-dep">
              Dược mỹ phẩm <br />
              &amp; làm đẹp
            </Link>
          </li>
          <li>
            <Link href="/thuc-pham-suc-khoe">Thực phẩm sức khỏe</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
