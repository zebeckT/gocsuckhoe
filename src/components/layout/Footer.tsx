'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FOOTER_COPYRIGHT_LINKS,
  FOOTER_MENU_COLUMNS,
  HAS_SOCIAL_LINKS,
  SOCIAL_AND_SHOP_LINKS,
} from '@/data/navigation';
import { COMPANY } from '@/data/company';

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
                      Phát huy tinh hoa thương mại &amp; Y - Dược
                      <br />
                      Kết nối chuỗi cung ứng chuẩn quốc tế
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
                <Link className="footer_brand_lockup" href="/">
                  <img
                    src={COMPANY.logoFull}
                    alt={COMPANY.name}
                    className="footer_brand_img"
                  />
                  <div className="footer_brand_text notranslate" translate="no">
                    <strong>{COMPANY.nameUpper}</strong>
                    <span>{COMPANY.englishName}</span>
                  </div>
                </Link>
              </div>

              <div className="hoalinh_offices">
                <div className="office">
                  <div className="widget">
                    <div className="widget_title">Trụ sở chính</div>
                    <div className="widget_content">
                      <p>
                        <span className="strong">Đơn vị:</span> {COMPANY.nameUpper}
                        <br />
                        <span className="strong">Địa chỉ:</span> {COMPANY.address}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="office">
                  <div className="widget">
                    <div className="widget_title">Thông tin đăng ký doanh nghiệp</div>
                    <div className="widget_content">
                      <p>
                        <span className="strong">Mã số thuế:</span> {COMPANY.taxCode}
                        <br />
                        <span className="strong">Đại diện pháp luật:</span>{' '}
                        {COMPANY.legalRepresentative}
                        <br />
                        <span className="strong">Ngày hoạt động:</span> {COMPANY.foundedDate}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="office">
                  <div className="widget">
                    <div className="widget_title">Thông tin giao dịch</div>
                    <div className="widget_content">
                      <p>
                        <span className="strong">Tên quốc tế:</span> {COMPANY.englishName}
                        <br />
                        {COMPANY.hotlineDisplay && (
                          <>
                            <span className="strong">Hotline:</span> {COMPANY.hotlineDisplay}
                            <br />
                          </>
                        )}
                        <span className="strong">Email:</span> {COMPANY.email}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mạng xã hội và hotline: kênh nào chưa có (để trống trong src/data) thì ẩn.
                Huy hiệu Bộ Công Thương cũng đã bị gỡ vì mã đăng ký cũ thuộc doanh nghiệp khác. */}
            {(HAS_SOCIAL_LINKS || COMPANY.hotlineDisplay) && (
              <div className="hoalinh_connect">
                <div className="connect_group">
                  {HAS_SOCIAL_LINKS && (
                    <div className="connect">
                      <div className="connect_title">Kết nối với chúng tôi</div>
                      <div className="socials">
                        {SOCIAL_AND_SHOP_LINKS.facebook && (
                          <a
                            className="imgbg facebook"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={SOCIAL_AND_SHOP_LINKS.facebook}
                          >
                            Facebook
                          </a>
                        )}
                        {SOCIAL_AND_SHOP_LINKS.youtube && (
                          <a
                            className="imgbg youtube"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={SOCIAL_AND_SHOP_LINKS.youtube}
                          >
                            Youtube
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {COMPANY.hotlineDisplay && (
                    <div className="connect">
                      <div className="connect_title">Chăm sóc khách hàng</div>
                      <div className="hotline">
                        <a href={`tel:${COMPANY.hotlineTel}`}>
                          <span className="icon icon-hotline">Hotline</span>
                          <div className="txt">
                            <small>Hotline</small>
                            <strong>{COMPANY.hotlineDisplay}</strong>
                          </div>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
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
            <p className="strong copyright">
              Bản quyền thuộc về {COMPANY.name} © 2026.
            </p>
            <p>Người đại diện pháp luật / Chịu trách nhiệm nội dung: {COMPANY.legalRepresentative}</p>
          </div>
          <div className="bot_right">
            <p>
              Mã số doanh nghiệp / Mã số thuế: {COMPANY.taxCode}
              <br />
              {COMPANY.issuer} cấp, hoạt động từ {COMPANY.foundedDateText}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function GlobalFooter() {
  const pathname = usePathname();
  if (pathname === '/') {
    return null;
  }
  return <FooterElement />;
}
