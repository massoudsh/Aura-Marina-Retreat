'use client';

import Image from 'next/image';
import Link from 'next/link';
import { formatToman, t } from '@/lib/utils';
import { CATALOG } from '@/src/lib/catalog';
import { useSaved } from '@/src/lib/useSaved';
import type { Locale } from '@/types';

const money = (amount: number) =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(amount);

export default function SavedList({ locale }: { locale: Locale }) {
  const { ids, ready, remove } = useSaved();
  const items = CATALOG.filter((item) => ids.includes(item.id));

  if (!ready) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center" aria-busy="true">
        <span className="font-body text-caption text-soul/40">
          {t(locale, { en: 'Loading…', es: 'Cargando…', fa: 'در حال بارگذاری…' })}
        </span>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-site max-w-xl mx-auto py-28 text-center">
        <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-gold/40">
          <svg viewBox="0 0 24 24" className="h-7 w-7 text-gold" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
            <path d="M12 20.5s-7.5-4.6-7.5-9.6A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 7.5 3.5c0 5-7.5 9.6-7.5 9.6Z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="font-display text-display-lg text-soul font-light max-w-none mb-4">
          {t(locale, {
            en: 'Nothing saved yet.',
            es: 'Todavía no has guardado nada.',
            fa: 'هنوز چیزی ذخیره نکرده‌اید.',
          })}
        </h2>
        <p className="font-body text-body-lg text-soul/60 mb-10 max-w-prose-luxury mx-auto">
          {t(locale, {
            en: 'Tap the heart on any experience to keep it here while you decide.',
            es: 'Toca el corazón en cualquier experiencia para guardarla mientras decides.',
            fa: 'برای نگه‌داشتن هر تجربه در اینجا، روی قلب آن بزنید.',
          })}
        </p>
        <Link
          href={t(locale, { en: '/en/experiences', es: '/es/experiencias', fa: '/fa/تجربه‌ها' })}
          className="btn btn-secondary"
        >
          {t(locale, { en: 'Browse experiences', es: 'Ver experiencias', fa: 'مشاهدهٔ تجربه‌ها' })}
        </Link>
      </div>
    );
  }

  return (
    <div className="container-site py-20 lg:py-28">
      <div className="grid md:grid-cols-2 gap-8">
        {items.map((item) => {
          const toman = item.priceEur === undefined ? null : formatToman(item.priceEur);
          return (
            <article key={item.id} className="group rounded-sm border border-soul/10 bg-white/40 overflow-hidden">
              <div className="relative aspect-[16/10]">
                <Image src={item.image} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                <button
                  type="button"
                  onClick={() => remove(item.id)}
                  aria-label={t(locale, { en: 'Remove from saved', es: 'Quitar de guardados', fa: 'حذف از ذخیره‌ها' })}
                  className="absolute top-3 end-3 h-9 w-9 rounded-full bg-linen/90 text-soul hover:bg-linen transition-colors"
                >
                  ×
                </button>
              </div>
              <div className="p-7">
                <p className="font-body text-[10px] uppercase tracking-[.18em] text-sage mb-3">{t(locale, item.meta)}</p>
                <h3 className="font-display text-2xl text-soul font-light mb-2 max-w-none">{t(locale, item.title)}</h3>
                <p className="font-body text-caption text-soul/65 leading-relaxed mb-6">{t(locale, item.blurb)}</p>
                <div className="flex items-center justify-between border-t border-soul/10 pt-4">
                  <div>
                    {item.priceEur !== undefined && (
                      <p className="font-body text-soul">{money(item.priceEur)}</p>
                    )}
                    {toman && (
                      <p className="font-body text-[11px] text-soul/45">
                        {t(locale, { en: `≈ ${toman} toman`, es: `≈ ${toman} tomanes`, fa: `≈ ${toman} تومان` })}
                      </p>
                    )}
                  </div>
                  <Link href={t(locale, item.href)} className="font-body text-caption text-soul underline decoration-gold underline-offset-4 hover:text-gold transition-colors">
                    {t(locale, { en: 'View', es: 'Ver', fa: 'مشاهده' })}
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
