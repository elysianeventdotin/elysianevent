import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import './globals.css';
import Aurora from '@/components/Aurora';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import WhatsAppChat from '@/components/WhatsAppChat';
import { MotionProvider } from '@/components/Motion';
import JsonLd from '@/components/JsonLd';
import { brand } from '@/lib/brand';
import { businessLd, pageMeta, pages } from '@/lib/seo';
const sans = Manrope({ subsets: ['latin'], variable: '--f-sans', display: 'swap' });
export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  ...pageMeta(pages.home),
  applicationName: brand.full, authors: [{ name: brand.full, url: brand.url }], creator: brand.full, publisher: brand.full, category: 'Event management and catering',
  alternates: undefined,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  icons: { icon: [{ url: '/icons/icon-48.png', sizes: '48x48', type: 'image/png' }, { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }], apple: '/icons/apple-touch-icon.png' },
};
export const viewport: Viewport = { themeColor: '#0A1811' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ivory focus:p-3">Skip to content</a>
        <JsonLd data={businessLd} />
        <MotionProvider>
        <Aurora /><SmoothScroll /><Nav />
        <main id="main" className="overflow-x-clip">{children}</main>
        <Footer /><WhatsAppChat />
        </MotionProvider>
      </body>
    </html>
  );
}
