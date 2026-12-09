'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  forgetBrandNames,
  protectBrandNames,
  readTranslateCookie,
  restoreBrandNames,
} from '@/lib/brandNameGuard';

export type LanguageCode = 'vi' | 'en' | 'zh-CN';

interface LightboxState {
  src: string;
  caption?: string;
}

interface UIContextType {
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  isShopModalOpen: boolean;
  openShopModal: () => void;
  closeShopModal: () => void;
  applyJobTitle: string | null;
  openApplyModal: (jobTitle: string) => void;
  closeApplyModal: () => void;
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  lightbox: LightboxState | null;
  openLightbox: (src: string, caption?: string) => void;
  closeLightbox: () => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isShopModalOpen, setIsShopModalOpen] = useState(false);
  const [applyJobTitle, setApplyJobTitle] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [language, setLanguageState] = useState<LanguageCode>('vi');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  // Close mobile menu and modals when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    setIsShopModalOpen(false);
    setApplyJobTitle(null);
    setLightbox(null);
  }, [pathname]);

  // Toggle open_menu class on body just like original script.js
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('open_menu');
    } else {
      document.body.classList.remove('open_menu');
    }
    return () => {
      document.body.classList.remove('open_menu');
    };
  }, [isMobileMenuOpen]);

  // Escape key closes modals/lightbox
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsShopModalOpen(false);
        setApplyJobTitle(null);
        setLightbox(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Khôi phục ngôn ngữ Google Translate đã chọn từ lần trước (cookie googtrans).
  useEffect(() => {
    const saved = readTranslateCookie();
    if (saved === 'en' || saved === 'zh-CN') setLanguageState(saved);
  }, []);

  // Khi trang đang được dịch: đổi tên công ty sang tên tiếng Anh chính thức để Google không dịch
  // sai, kể cả nội dung mới xuất hiện sau khi chuyển trang hoặc mở tab.
  useEffect(() => {
    if (language === 'vi') {
      // Google gắn lại nội dung gốc không đồng bộ, nên đổi ngược thêm vài lần cho chắc.
      restoreBrandNames();
      const t1 = setTimeout(restoreBrandNames, 400);
      const t2 = setTimeout(() => {
        restoreBrandNames();
        forgetBrandNames();
      }, 1500);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
    protectBrandNames(document.body);
    const observer = new MutationObserver((records) => {
      for (const r of records) r.addedNodes.forEach((n) => protectBrandNames(n));
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [language]);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    // Đổi tên công ty trước khi Google bắt đầu dịch.
    if (lang !== 'vi') protectBrandNames(document.body);
    // Trigger Google Translate cookie if user wants automatic translation just like original flags.js
    if (typeof document !== 'undefined') {
      if (lang === 'vi') {
        // Dùng nút "Hiển thị bản gốc" (ẩn) của Google để khôi phục nội dung gốc. Chọn 'vi' trong
        // combo khiến Google "dịch" Việt→Việt, và lần chọn ngôn ngữ kế tiếp không dịch nữa.
        const restoreBtn = Array.from(document.querySelectorAll('iframe'))
          .map((f) => {
            try {
              return f.contentDocument;
            } catch {
              return null;
            }
          })
          .map((d) => d?.querySelector<HTMLElement>('[id$=".restore"]'))
          .find(Boolean);
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        if (restoreBtn) {
          restoreBtn.click();
          restoreBrandNames();
          return;
        }
        restoreBrandNames();
      } else {
        document.cookie = `googtrans=/vi/${lang}; path=/`;
      }
      const gtCombo = document.querySelector('.goog-te-combo') as HTMLSelectElement | null;
      if (gtCombo) {
        gtCombo.value = lang;
        gtCombo.dispatchEvent(new Event('change'));
      }
    }
  };

  return (
    <UIContext.Provider
      value={{
        isSearchOpen,
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        isShopModalOpen,
        openShopModal: () => setIsShopModalOpen(true),
        closeShopModal: () => setIsShopModalOpen(false),
        applyJobTitle,
        openApplyModal: (jobTitle: string) => setApplyJobTitle(jobTitle),
        closeApplyModal: () => setApplyJobTitle(null),
        isMobileMenuOpen,
        toggleMobileMenu: () => setIsMobileMenuOpen((prev) => !prev),
        closeMobileMenu: () => setIsMobileMenuOpen(false),
        language,
        setLanguage,
        lightbox,
        openLightbox: (src, caption) => setLightbox({ src, caption }),
        closeLightbox: () => setLightbox(null),
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error('useUI must be used within UIProvider');
  }
  return ctx;
}
