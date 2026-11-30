import type { Metadata } from 'next';
import SavedList from '@/components/sections/SavedList';
import { t } from '@/lib/utils';
import type { Locale } from '@/types';

export async function generateMetadata({ params: { locale } }: { params: { locale: Locale } }): Promise<Metadata> {
  const titles: Record<Locale, string> = {
    en: 'Saved experiences | Heaven Flow Málaga',
    es: 'Experiencias guardadas | Heaven Flow Málaga',
    fa: 'تجربه‌های ذخیره‌شده | هیون فلو مالاگا',
  };
  return {
    title: titles[locale],
    robots: { index: false, follow: true },
    alternates: { languages: { en: '/en/saved', es: '/es/guardados', fa: '/fa/ذخیره-شده' } },
  };
}

export default function SavedPage({ params: { locale } }: { params: { locale: Locale } }) {
  return (
    <div className="min-h-screen bg-linen">
      <div className="bg-soul pt-32 pb-16 px-6">
        <div className="container-site max-w-2xl">
          <p className="section-label mb-4">
            {t(locale, { en: 'Your list', es: 'Tu lista', fa: 'فهرست شما' })}
          </p>
          <h1 className="font-display text-display-xl text-linen font-light mb-4 max-w-none">
            {t(locale, { en: 'Saved experiences', es: 'Experiencias guardadas', fa: 'تجربه‌های ذخیره‌شده' })}
          </h1>
          <p className="font-body text-body-lg text-linen/65">
            {t(locale, {
              en: 'Kept on this device while you decide. Nothing is reserved until you confirm.',
              es: 'Guardado en este dispositivo mientras decides. Nada queda reservado hasta que confirmes.',
              fa: 'تا زمانی که تصمیم بگیرید، در همین دستگاه نگه داشته می‌شود. تا تأیید نکنید چیزی رزرو نمی‌شود.',
            })}
          </p>
        </div>
      </div>

      <SavedList locale={locale} />
    </div>
  );
}
