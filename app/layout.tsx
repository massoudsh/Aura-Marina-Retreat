import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans, Vazirmatn } from 'next/font/google';
import '../src/styles/tokens.css';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-body',
  display: 'swap',
});

const vazirmatn = Vazirmatn({
  subsets: ['arabic'],
  weight: ['300', '400', '500'],
  variable: '--font-fa',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://flowhaven.co'),
  title: {
    default: 'Heaven Flow | Family Farm Retreat',
    template: '%s | Heaven Flow',
  },
  description:
    'A proposed day retreat on a half-hectare family farm, with a seasonal orchard, kitchen garden and a shared farm table.',
  openGraph: {
    type: 'website',
    siteName: 'Heaven Flow',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${cormorant.variable} ${dmSans.variable} ${vazirmatn.variable} bg-linen text-soul antialiased`}>
        {children}
      </body>
    </html>
  );
}
