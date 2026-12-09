'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PRIMARY_MENU } from '@/data/navigation';
import { COMPANY } from '@/data/company';
import { LanguageCode, useUI } from '@/context/UIContext';
import { NavItem } from '@/types';

function isMenuItemActive(pathname: string, item: NavItem): boolean {
  if (item.href === '/') {
    return pathname === '/';
  }
  if (pathname === item.href || pathname.startsWith(`${item.href}/`)) {
    return true;
  }
  if (item.children) {
    return item.children.some(
      (child) => pathname === child.href || pathname.startsWith(`${child.href}/`)
    );
  }
  return false;
}

function FlagIcon({ code }: { code: LanguageCode }) {
  if (code === 'vi') {
    return (
      <svg viewBox="0 0 30 20" width="24" height="16" aria-hidden="true">
        <rect width="30" height="20" rx="2" fill="#DA251D" />
        <polygon
          fill="#FFFF00"
          points="15,4.2 16.45,8.65 21.15,8.65 17.35,11.4 18.8,15.85 15,13.1 11.2,15.85 12.65,11.4 8.85,8.65 13.55,8.65"
        />
      </svg>
    );
  }

  if (code === 'en') {
    return (
      <svg viewBox="0 0 60 40" width="24" height="16" aria-hidden="true">
        <clipPath id="uk-clip">
          <rect width="60" height="40" rx="4" />
        </clipPath>
        <g clipPath="url(#uk-clip)">
          <rect width="60" height="40" fill="#012169" />
          <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" strokeWidth="8" />
          <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="4" />
          <path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" strokeWidth="12" />
          <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="7" />
        </g>
      </svg>
    );
  }

  // zh-CN
  return (
    <svg viewBox="0 0 30 20" width="24" height="16" aria-hidden="true">
      <rect width="30" height="20" rx="2" fill="#DE2910" />
      <polygon
        fill="#FFDE00"
        points="6,2.8 6.85,5.4 9.6,5.4 7.38,7.0 8.22,9.6 6,8.0 3.78,9.6 4.62,7.0 2.4,5.4 5.15,5.4"
      />
      <circle cx="11.2" cy="2.6" r="0.75" fill="#FFDE00" />
      <circle cx="12.8" cy="4.6" r="0.75" fill="#FFDE00" />
      <circle cx="12.6" cy="7.2" r="0.75" fill="#FFDE00" />
      <circle cx="10.8" cy="9.2" r="0.75" fill="#FFDE00" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { openSearch, toggleMobileMenu, language, setLanguage } = useUI();
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({});

  const toggleSubmenu = (href: string) => {
    setOpenSubmenus((prev) => ({ ...prev, [href]: !prev[href] }));
  };

  const languages: { code: LanguageCode; title: string }[] = [
    { code: 'vi', title: 'Tiếng Việt' },
    { code: 'en', title: 'English' },
    { code: 'zh-CN', title: '中文' },
  ];

  return (
    <header id="site_header" className="header_single_row">
      <div className="container header_wrap">
        <div className="header_logo">
          <button
            type="button"
            className="btn_menu"
            onClick={toggleMobileMenu}
            aria-label="Mở menu điều hướng"
            style={{ border: 'none', cursor: 'pointer' }}
          >
            Menu
          </button>
          <Link href="/" className="brand_logo_link" aria-label={`${COMPANY.name} - Trang chủ`}>
            <img
              src={COMPANY.logoHeader}
              alt={COMPANY.name}
              className="brand_logo_img"
            />
            <span className="brand_logo_text notranslate" translate="no">
              <small>CÔNG TY CỔ PHẦN</small>
              <strong>{COMPANY.shortName.toUpperCase()}</strong>
            </span>
          </Link>
          <button
            type="button"
            className="btn_search"
            onClick={openSearch}
            aria-label="Tìm kiếm"
            style={{ border: 'none', cursor: 'pointer' }}
          >
            Search
          </button>
        </div>

        <div className="header_right">
          <div className="header_right_bot">
            <div id="primary_menu">
              <ul id="menu-menu-chinh">
                {PRIMARY_MENU.map((item) => {
                  const active = isMenuItemActive(pathname, item);
                  const hasChildren = Boolean(item.children && item.children.length > 0);
                  const isExpandedMobile = Boolean(openSubmenus[item.href]);

                  return (
                    <li
                      key={item.label}
                      className={`${hasChildren ? 'has-sub-menu' : ''} ${
                        active ? 'current' : ''
                      }`.trim()}
                    >
                      <Link
                        href={item.href}
                        aria-current={pathname === item.href ? 'page' : undefined}
                      >
                        {item.label}
                      </Link>
                      {hasChildren && (
                        <>
                          <span
                            className="toggle-submenu"
                            role="button"
                            tabIndex={0}
                            aria-label={`Mở danh mục con ${item.label}`}
                            onClick={() => toggleSubmenu(item.href)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                toggleSubmenu(item.href);
                              }
                            }}
                          >
                            Show
                          </span>
                          <ul
                            className="sub-menu"
                            style={
                              isExpandedMobile
                                ? { display: 'flex' }
                                : undefined
                            }
                          >
                            {item.children!.map((sub) => (
                              <li
                                key={sub.href}
                                className={pathname === sub.href ? 'current' : ''}
                              >
                                <Link href={sub.href}>{sub.label}</Link>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="header_actions">
              <button
                type="button"
                className="btn_search"
                onClick={openSearch}
                aria-label="Mở hộp thoại tìm kiếm"
              >
                Search
              </button>

              <ul id="language" className="language_flags skiptranslate">
                {languages.map((lang) => (
                  <li key={lang.code}>
                    <button
                      type="button"
                      title={lang.title}
                      aria-label={`Chuyển ngôn ngữ: ${lang.title}`}
                      className={`flag_btn ${language === lang.code ? 'active' : ''}`}
                      onClick={() => setLanguage(lang.code)}
                    >
                      <FlagIcon code={lang.code} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
