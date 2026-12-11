import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';
import './pages.css';
import { Header, Footer, Motion, WhatsApp } from '@/components/site';
import { withBase } from '@/lib/base-path';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#120d08',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://solutionsorbital.com'),
  title: {
    default: 'Solutions Orbital | Software Development Company in Pakistan',
    template: '%s | Solutions Orbital',
  },
  description:
    'Solutions Orbital designs, develops and scales custom software, web and mobile apps, AI and automation for ambitious businesses across Pakistan.',
  icons: {
    icon: { url: withBase('/favicon.svg'), type: 'image/svg+xml' },
    apple: { url: withBase('/apple-touch-icon.png'), sizes: '180x180', type: 'image/png' },
  },
  openGraph: {
    type: 'website',
    siteName: 'Solutions Orbital',
    images: ['/images/orbital-sculpture.webp'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsApp />
        <Motion />
      </body>
    </html>
  );
}
