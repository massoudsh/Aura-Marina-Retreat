'use client';

import { useState } from 'react';
import { intlLocale, t } from '@/lib/utils';
import { MAX_GUESTS, type Session } from '@/src/lib/availability';
import type { Locale } from '@/types';

interface AvailabilityCalendarProps {
  sessions: Session[];
  locale: Locale;
  bookHref: string;
}

function formatPart(iso: string, locale: Locale, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(intlLocale(locale), { ...options, timeZone: 'UTC' }).format(
    new Date(`${iso}T00:00:00Z`)
  );
}

export default function AvailabilityCalendar({ sessions, locale, bookHref }: AvailabilityCalendarProps) {
  const [selected, setSelected] = useState(0);
  const session = sessions[selected];

  if (!session) return null;

  return (
    <section className="section-padding bg-linen">
      <div className="container-site">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <p className="section-label mb-4">
              {t(locale, { en: 'Live availability', es: 'Disponibilidad en vivo', fa: 'ظرفیت زنده' })}
            </p>
            <h2 className="font-display text-display-lg text-soul font-light max-w-none">
              {t(locale, {
                en: 'Choose the day that fits.',
                es: 'Elige el día que te encaja.',
                fa: 'روزی را انتخاب کنید که مناسب شماست.',
              })}
            </h2>
          </div>
          <p className="font-body text-caption text-soul/60 max-w-sm">
            {t(locale, {
              en: `Every session is capped at ${MAX_GUESTS} guests. Spots shown are updated daily.`,
              es: `Cada sesión se limita a ${MAX_GUESTS} huéspedes. Las plazas se actualizan a diario.`,
              fa: `هر جلسه حداکثر ${MAX_GUESTS} مهمان دارد. ظرفیت‌ها روزانه به‌روز می‌شوند.`,
            })}
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.6fr_1fr] gap-8 items-start">
          {/* Date strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {sessions.map((item, index) => {
              const isActive = index === selected;
              const isLast = item.status === 'last';
              return (
                <button
                  key={item.iso}
                  type="button"
                  onClick={() => setSelected(index)}
                  aria-pressed={isActive}
                  className={`text-start rounded-sm border p-4 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2 ${
                    isActive
                      ? 'border-soul bg-soul text-linen'
                      : 'border-soul/15 bg-white/40 text-soul hover:border-gold/60'
                  }`}
                >
                  <span className={`font-body text-[10px] uppercase tracking-[.18em] ${isActive ? 'text-linen/60' : 'text-sage'}`}>
                    {formatPart(item.iso, locale, { weekday: 'short' })}
                  </span>
                  <span className="font-display text-3xl font-light block leading-tight mt-1">
                    {formatPart(item.iso, locale, { day: 'numeric' })}
                  </span>
                  <span className={`font-body text-caption ${isActive ? 'text-linen/60' : 'text-soul/55'}`}>
                    {formatPart(item.iso, locale, { month: 'short' })}
                  </span>
                  <span
                    className={`mt-3 inline-flex items-center gap-1.5 font-body text-[11px] ${
                      isLast
                        ? isActive ? 'text-gold' : 'text-terra'
                        : isActive ? 'text-linen/70' : 'text-sage'
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${isLast ? 'bg-terra' : 'bg-sage'}`} aria-hidden />
                    {isLast
                      ? t(locale, { en: 'Last spots', es: 'Últimas plazas', fa: 'آخرین جای‌ها' })
                      : t(locale, { en: 'Available', es: 'Disponible', fa: 'موجود' })}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected summary */}
          <aside className="bg-soul text-linen rounded-sm p-8">
            <p className="section-label mb-4">
              {t(locale, { en: 'Your date', es: 'Tu fecha', fa: 'تاریخ شما' })}
            </p>
            <p className="font-display text-2xl font-light mb-1">
              {formatPart(session.iso, locale, { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
            <p className="font-body text-caption text-linen/60 mb-6">
              {t(locale, {
                en: `${session.spotsLeft} of ${MAX_GUESTS} spots left`,
                es: `Quedan ${session.spotsLeft} de ${MAX_GUESTS} plazas`,
                fa: `${session.spotsLeft} از ${MAX_GUESTS} جای باقی مانده`,
              })}
            </p>

            <ul className="space-y-3 font-body text-caption text-linen/70 mb-8">
              {[
                t(locale, { en: 'Instant confirmation', es: 'Confirmación inmediata', fa: 'تأیید فوری' }),
                t(locale, { en: 'Free cancellation up to 14 days before', es: 'Cancelación gratuita hasta 14 días antes', fa: 'لغو رایگان تا ۱۴ روز پیش از موعد' }),
                t(locale, { en: 'Deposit or 3 installments', es: 'Depósito o 3 cuotas', fa: 'بیعانه یا ۳ قسط' }),
              ].map((label) => (
                <li key={label} className="flex items-start gap-3">
                  <span className="text-gold mt-0.5" aria-hidden>✓</span>
                  <span>{label}</span>
                </li>
              ))}
            </ul>

            <a href={`${bookHref}?date=${session.iso}`} className="btn btn-primary w-full justify-center">
              {t(locale, {
                en: 'Hold this date',
                es: 'Reservar esta fecha',
                fa: 'این تاریخ را رزرو کن',
              })}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
