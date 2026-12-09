import type { Metadata } from 'next';
import Script from 'next/script';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';
import '@/styles/hoalinh-theme.css';
import { UIProvider } from '@/context/UIContext';
import Header from '@/components/layout/Header';
import GlobalFooter from '@/components/layout/Footer';
import FixedContact from '@/components/layout/FixedContact';
import { GlobalModals } from '@/components/layout/GlobalModals';

import { COMPANY } from '@/data/company';

export const metadata: Metadata = {
  title: `${COMPANY.name} - Uy tín chất lượng, để bền vững`,
  description: `${COMPANY.name} - phân phối dược phẩm, dược mỹ phẩm và thực phẩm sức khoẻ chất lượng, uy tín cho người Việt.`,
  icons: {
    icon: [
      { url: COMPANY.faviconIco },
      { url: COMPANY.faviconPng, type: 'image/png', sizes: '64x64' },
    ],
    apple: COMPANY.faviconPng,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400;1,500;1,600;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <UIProvider>
          <Header />
          {children}
          <GlobalFooter />
          <FixedContact />
          <GlobalModals />
        </UIProvider>

        <div id="google_language_translator" style={{ display: 'none' }} />
        <Script id="google-translate-init" strategy="afterInteractive">
          {`
            function googleTranslateElementInit() {
              if (window.google && window.google.translate) {
                window.googleTranslator = new window.google.translate.TranslateElement({
                  pageLanguage: 'vi',
                }, 'google_language_translator');
              }
            }
          `}
        </Script>
        <Script
          src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
