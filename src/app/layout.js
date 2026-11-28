import { Cormorant_Garamond, Oswald, Work_Sans } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/content/site.config';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  display: 'swap',
  variable: '--font-serif',
});

const sans = Work_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  display: 'swap',
  variable: '--font-sans',
});

const display = Oswald({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  variable: '--font-display',
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.brandName,
  icons: { icon: '/favicon.svg' },
};

export const viewport = {
  themeColor: '#0F1E17',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
