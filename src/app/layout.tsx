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

export const metadata: Metadata = {
  title: 'Dược Hoa Linh - Uy tín chất lượng, để bền vững',
  description:
    'Tự hào Dược phẩm Hoa Linh, với những trái tim sáng tựa hoa sen, tận tâm chăm sóc sức khoẻ người Việt, nỗ lực không ngừng trên hành trình nâng cao chất lượng cuộc sống cho mọi người, mọi gia đình trên khắp mọi miền đất nước.',
  icons: {
    icon: '/uploads/2024/06/favicon.png',
    apple: '/uploads/2024/06/favicon.png',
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
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500;1,700&family=Roboto+Mono:wght@500&display=swap"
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
