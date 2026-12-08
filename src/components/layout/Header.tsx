'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PRIMARY_MENU, TOP_HEADER_MENU } from '@/data/navigation';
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

export default function Header() {
  const pathname = usePathname();
  const { openSearch, toggleMobileMenu, language, setLanguage } = useUI();
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({});

  const toggleSubmenu = (href: string) => {
    setOpenSubmenus((prev) => ({ ...prev, [href]: !prev[href] }));
  };

  const languages: { code: LanguageCode; label: string }[] = [
    { code: 'vi', label: 'VN' },
    { code: 'en', label: 'EN' },
    { code: 'zh-CN', label: '中文' },
  ];

  return (
    <header id="site_header">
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
          <Link href="/" className="logo" aria-label="Dược Hoa Linh - Trang chủ">
            Dược Hoa Linh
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
          <div className="header_right_top">
            <ul id="menu-top">
              {TOP_HEADER_MENU.map((item) => (
                <li
                  key={item.href}
                  className={pathname === item.href ? 'current' : ''}
                >
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
            <ul id="language" className="language skiptranslate">
              {languages.map((lang) => (
                <li key={lang.code}>
                  <a
                    href={`?language=${lang.code}`}
                    role="button"
                    className={language === lang.code ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      setLanguage(lang.code);
                    }}
                  >
                    {lang.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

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

            <button
              type="button"
              className="btn_search"
              onClick={openSearch}
              aria-label="Mở hộp thoại tìm kiếm"
              style={{ border: 'none', cursor: 'pointer', height: '2rem' }}
            >
              Search
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
