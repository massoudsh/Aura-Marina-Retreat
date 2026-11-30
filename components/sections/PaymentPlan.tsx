'use client';

import { useState } from 'react';
import { formatToman, t } from '@/lib/utils';
import { MAX_GUESTS, PAYMENT_PLANS, splitPayment, type PaymentPlanId } from '@/src/lib/availability';
import type { Locale } from '@/types';

interface PaymentPlanProps {
  priceEur: number;
  locale: Locale;
  bookHref: string;
}

const PLAN_ORDER: PaymentPlanId[] = ['full', 'deposit', 'installments'];

const money = (amount: number) =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);

export default function PaymentPlan({ priceEur, locale, bookHref }: PaymentPlanProps) {
  const [guests, setGuests] = useState(2);
  const [planId, setPlanId] = useState<PaymentPlanId>('deposit');

  const total = priceEur * guests;
  const breakdown = splitPayment(total, PAYMENT_PLANS[planId]);
  const toman = formatToman(breakdown.total);

  const planCopy: Record<PaymentPlanId, { title: string; note: string }> = {
    full: {
      title: t(locale, { en: 'Pay in full', es: 'Pagar al completo', fa: 'پرداخت کامل' }),
      note: t(locale, {
        en: 'Confirms your date immediately.',
        es: 'Confirma tu fecha de inmediato.',
        fa: 'تاریخ شما را فوراً تأیید می‌کند.',
      }),
    },
    deposit: {
      title: t(locale, { en: '30% deposit', es: '30% de depósito', fa: '۳۰٪ بیعانه' }),
      note: t(locale, {
        en: 'Balance due 14 days before your day.',
        es: 'Saldo a pagar 14 días antes de tu día.',
        fa: 'مانده ۱۴ روز پیش از روز شما پرداخت می‌شود.',
      }),
    },
    installments: {
      title: t(locale, { en: '3 installments', es: '3 cuotas', fa: '۳ قسط' }),
      note: t(locale, {
        en: 'Split evenly across three months.',
        es: 'Dividido a partes iguales en tres meses.',
        fa: 'به‌طور مساوی در سه ماه تقسیم می‌شود.',
      }),
    },
  };

  return (
    <section className="section-padding bg-soul">
      <div className="container-site">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start">
          <div>
            <p className="section-label mb-4">
              {t(locale, { en: 'Transparent pricing', es: 'Precio transparente', fa: 'قیمت شفاف' })}
            </p>
            <h2 className="font-display text-display-lg text-linen font-light max-w-none mb-6">
              {t(locale, {
                en: 'Reserve now. Pay your way.',
                es: 'Reserva ahora. Paga a tu manera.',
                fa: 'همین حالا رزرو کنید. به روش خودتان پرداخت کنید.',
              })}
            </h2>
            <p className="font-body text-body-lg text-linen/65 leading-relaxed max-w-prose-luxury mb-8">
              {t(locale, {
                en: 'Every price below is the full amount — no booking fee, no card surcharge, no surprise at the door.',
                es: 'Cada precio es el importe total — sin gastos de reserva, sin recargo de tarjeta, sin sorpresas.',
                fa: 'هر قیمتی که می‌بینید مبلغ کامل است — بدون هزینهٔ رزرو، بدون کارمزد کارت، بدون غافلگیری.',
              })}
            </p>

            {/* Guests */}
            <div className="flex items-center gap-4 mb-8">
              <span className="font-body text-caption uppercase tracking-[.18em] text-linen/50">
                {t(locale, { en: 'Guests', es: 'Huéspedes', fa: 'مهمانان' })}
              </span>
              <div className="flex items-center gap-1 border border-gold/30 rounded-pill p-1">
                <button
                  type="button"
                  onClick={() => setGuests((n) => Math.max(1, n - 1))}
                  disabled={guests <= 1}
                  aria-label={t(locale, { en: 'Fewer guests', es: 'Menos huéspedes', fa: 'کاهش مهمان' })}
                  className="h-8 w-8 rounded-full text-linen disabled:opacity-30 hover:bg-linen/10 transition-colors"
                >
                  −
                </button>
                <span className="font-body text-linen w-8 text-center tabular-nums" aria-live="polite">{guests}</span>
                <button
                  type="button"
                  onClick={() => setGuests((n) => Math.min(MAX_GUESTS, n + 1))}
                  disabled={guests >= MAX_GUESTS}
                  aria-label={t(locale, { en: 'More guests', es: 'Más huéspedes', fa: 'افزایش مهمان' })}
                  className="h-8 w-8 rounded-full text-linen disabled:opacity-30 hover:bg-linen/10 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Plans */}
            <div className="space-y-2.5" role="radiogroup" aria-label={t(locale, { en: 'Payment plan', es: 'Plan de pago', fa: 'طرح پرداخت' })}>
              {PLAN_ORDER.map((id) => {
                const active = id === planId;
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setPlanId(id)}
                    className={`w-full text-start flex items-start gap-4 rounded-sm border p-4 transition-colors duration-150 ${
                      active ? 'border-gold bg-linen/5' : 'border-linen/15 hover:border-linen/35'
                    }`}
                  >
                    <span
                      className={`mt-1 h-4 w-4 shrink-0 rounded-full border flex items-center justify-center ${
                        active ? 'border-gold' : 'border-linen/40'
                      }`}
                      aria-hidden
                    >
                      {active && <span className="h-2 w-2 rounded-full bg-gold" />}
                    </span>
                    <span>
                      <span className="font-body text-linen block">{planCopy[id].title}</span>
                      <span className="font-body text-caption text-linen/50">{planCopy[id].note}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Breakdown */}
          <aside className="bg-linen rounded-sm p-8 lg:p-10">
            <p className="section-label mb-6">
              {t(locale, { en: 'Your total', es: 'Tu total', fa: 'مجموع شما' })}
            </p>

            <dl className="space-y-3 font-body text-caption text-soul/70 border-b border-soul/10 pb-5 mb-5">
              <div className="flex items-baseline justify-between gap-4">
                <dt>
                  {t(locale, {
                    en: `${money(priceEur)} × ${guests} ${guests === 1 ? 'guest' : 'guests'}`,
                    es: `${money(priceEur)} × ${guests} ${guests === 1 ? 'huésped' : 'huéspedes'}`,
                    fa: `${money(priceEur)} × ${guests} مهمان`,
                  })}
                </dt>
                <dd className="tabular-nums">{money(total)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt>{t(locale, { en: 'Booking fee', es: 'Gastos de reserva', fa: 'هزینهٔ رزرو' })}</dt>
                <dd className="text-sage">{t(locale, { en: 'None', es: 'Ninguno', fa: 'ندارد' })}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt>{t(locale, { en: 'Local taxes', es: 'Impuestos locales', fa: 'مالیات محلی' })}</dt>
                <dd className="text-sage">{t(locale, { en: 'Included', es: 'Incluidos', fa: 'شامل می‌شود' })}</dd>
              </div>
            </dl>

            <div className="flex items-baseline justify-between gap-4 mb-1">
              <span className="font-body text-caption uppercase tracking-[.18em] text-soul/50">
                {t(locale, { en: 'Total', es: 'Total', fa: 'مجموع' })}
              </span>
              <span className="font-display text-4xl text-soul font-light tabular-nums">{money(total)}</span>
            </div>
            {toman && (
              <p className="font-body text-caption text-soul/50 text-end mb-6">
                {t(locale, {
                  en: `≈ ${toman} toman`,
                  es: `≈ ${toman} tomanes`,
                  fa: `≈ ${toman} تومان`,
                })}
              </p>
            )}

            <div className="bg-soul/[.04] rounded-sm p-5 mb-6">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-body text-caption text-soul/60">
                  {t(locale, { en: 'Due today', es: 'A pagar hoy', fa: 'قابل پرداخت امروز' })}
                </span>
                <span className="font-display text-2xl text-soul font-light tabular-nums">{money(breakdown.dueNow)}</span>
              </div>
              {breakdown.later.length > 0 && (
                <p className="font-body text-caption text-soul/55 mt-2">
                  {breakdown.later.length === 1
                    ? t(locale, {
                        en: `Then ${money(breakdown.later[0])} — 14 days before your day.`,
                        es: `Después ${money(breakdown.later[0])} — 14 días antes de tu día.`,
                        fa: `سپس ${money(breakdown.later[0])} — ۱۴ روز پیش از روز شما.`,
                      })
                    : t(locale, {
                        en: `Then 2 × ${money(breakdown.later[0])} — monthly.`,
                        es: `Después 2 × ${money(breakdown.later[0])} — mensual.`,
                        fa: `سپس ۲ × ${money(breakdown.later[0])} — ماهانه.`,
                      })}
                </p>
              )}
            </div>

            <a href={bookHref} className="btn btn-secondary w-full justify-center">
              {t(locale, { en: 'Continue to booking', es: 'Continuar a la reserva', fa: 'ادامه به رزرو' })}
            </a>
            <p className="font-body text-caption text-soul/45 text-center mt-4">
              {t(locale, {
                en: 'No card is charged until we confirm your date.',
                es: 'No se cobra ninguna tarjeta hasta confirmar tu fecha.',
                fa: 'تا زمان تأیید تاریخ، هیچ مبلغی از کارت کسر نمی‌شود.',
              })}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
