'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FOOTER_COPYRIGHT_LINKS,
  FOOTER_MENU_COLUMNS,
  FOOTER_OFFICES,
  SOCIAL_AND_SHOP_LINKS,
} from '@/data/navigation';

export function FooterElement() {
  const pathname = usePathname();

  return (
    <footer>
      <div className="footer_top">
        <div className="container">
          <div className="footer_content">
            <div className="intro_menu">
              <div className="intro">
                <div className="widget">
                  <div className="widget_title">
                    <Link href="/nang-tam-chat-song-viet">Nâng tầm chất sống Việt</Link>
                  </div>
                  <div className="widget_content">
                    <p>
                      Phát huy tinh hoa Y - Dược
                      <br />
                      Nuôi dưỡng vẻ đẹp Á Đông
                      <br />
                      Chăm sóc sức khoẻ khoa học
                      <br />
                      Phát triển bền vững
                    </p>
                  </div>
                </div>
              </div>

              <div className="menu">
                {FOOTER_MENU_COLUMNS.map((col) => (
                  <div key={col.title} className="widget widget_menu">
                    <div className="widget_title">
                      <Link href={col.href}>{col.title}</Link>
                    </div>
                    <div className="widget_content">
                      <ul>
                        {col.items.map((item) => (
                          <li
                            key={item.href}
                            className={`${item.strong ? 'strong' : ''} ${
                              pathname === item.href ? 'current' : ''
                            }`.trim()}
                          >
                            <Link href={item.href}>{item.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hoalinh_info">
              <div className="logo_hoalinh">
                <Link className="imgbg" href="/">
                  Dược Phẩm Hoa Linh
                </Link>
              </div>
              <div className="hoalinh_offices">
                {FOOTER_OFFICES.map((office) => (
                  <div key={office.title} className="office">
                    <div className="widget">
                      <div className="widget_title">{office.title}</div>
                      <div className="widget_content">
                        <p>
                          <span className="strong">Địa chỉ:</span> {office.address}
                          <br />
                          <span className="strong">Điện thoại:</span> {office.phone}
                          <br />
                          <span className="strong">Fax:</span> {office.fax}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hoalinh_connect">
              <div className="connect_group">
                <div className="connect">
                  <div className="connect_title">Kết nối với chúng tôi</div>
                  <div className="socials">
                    <a
                      className="imgbg facebook"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={SOCIAL_AND_SHOP_LINKS.facebook}
                    >
                      Facebook Hoa Linh
                    </a>
                    <a
                      className="imgbg youtube"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={SOCIAL_AND_SHOP_LINKS.youtube}
                    >
                      Youtube Hoa Linh
                    </a>
                  </div>
                </div>

                <div className="connect">
                  <div className="connect_title">Chăm sóc khách hàng</div>
                  <div className="hotline">
                    <a href={`tel:${SOCIAL_AND_SHOP_LINKS.hotlineTel}`}>
                      <span className="icon icon-hotline">Hotline</span>
                      <div className="txt">
                        <small>Hotline</small>
                        <strong>{SOCIAL_AND_SHOP_LINKS.hotlineDisplay}</strong>
                      </div>
                    </a>
                  </div>
                </div>
              </div>

              <div className="bct">
                <a
                  className="imgbg"
                  href={SOCIAL_AND_SHOP_LINKS.bctUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                >
                  Đã thông báo bộ công thương
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer_bot">
        <div className="container">
          <div className="bot_left">
            <ul id="menu-chan-trang-copyright">
              {FOOTER_COPYRIGHT_LINKS.map((link) => (
                <li
                  key={link.href}
                  className={pathname === link.href ? 'current' : ''}
                >
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
            <p className="strong copyright">Bản quyền thuộc về Hoa Linh 2023.</p>
            <p>Người chịu trách nhiệm nội dung: Nguyễn Thị Đức Tâm</p>
          </div>
          <div className="bot_right">
            <p>
              Số giấy chứng nhận đăng ký doanh nghiệp: 0101225867
              <br />
              Sở Kế Hoạch &amp; Đầu Tư Tp. Hà Nội cấp lần đầu ngày 18 tháng 10 năm 2001
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function GlobalFooter() {
  const pathname = usePathname();
  // On Homepage ('/'), the footer is rendered inside #fullpage as section 6 (#section_footer) matching the original site!
  if (pathname === '/') {
    return null;
  }
  return <FooterElement />;
}
