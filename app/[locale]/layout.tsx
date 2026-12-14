import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import { isRtl, type Locale } from '@/types';

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: { locale: Locale };
}

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'es' }, { locale: 'fa' }];
}

export default async function LocaleLayout({ children, params: { locale } }: LocaleLayoutProps) {
  const messages = await getMessages();
  return (
    <div lang={locale} dir={isRtl(locale) ? 'rtl' : 'ltr'}>
      <NextIntlClientProvider messages={messages}>
        <Navigation locale={locale} />
        <main>{children}</main>
        <Footer locale={locale} />
      </NextIntlClientProvider>
    </div>
  );
}
