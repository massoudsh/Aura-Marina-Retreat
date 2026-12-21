import type { Metadata } from 'next';
import localFont from 'next/font/local';
import '../src/styles/tokens.css';
import './globals.css';

// Fonts are self-hosted from `app/fonts/` (the same woff2 files Google Fonts
// serves) so production builds never depend on reaching fonts.googleapis.com.
const cormorant = localFont({
  src: [
    { path: './fonts/cormorant-latin-normal.woff2', weight: '300 700', style: 'normal' },
    { path: './fonts/cormorant-latin-italic.woff2', weight: '300 700', style: 'italic' },
  ],
  variable: '--font-display',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

const dmSans = localFont({
  src: './fonts/dm-sans-latin.woff2',
  weight: '100 1000',
  variable: '--font-body',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

const vazirmatnArabic = localFont({
  src: './fonts/vazirmatn-arabic.woff2',
  weight: '100 900',
  variable: '--font-fa-arabic',
  display: 'swap',
});

const vazirmatnLatin = localFont({
  src: './fonts/vazirmatn-latin.woff2',
  weight: '100 900',
  variable: '--font-fa-latin',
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
      <body
        className={`${cormorant.variable} ${dmSans.variable} ${vazirmatnArabic.variable} ${vazirmatnLatin.variable} bg-linen text-soul antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
