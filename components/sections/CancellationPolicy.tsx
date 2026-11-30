import { t } from '@/lib/utils';
import { CANCELLATION_TIERS, type CancellationTierId } from '@/src/lib/availability';
import type { Locale } from '@/types';

type TierCopy = Record<Locale, { title: string; detail: string }>;

const TIER_COPY: Record<CancellationTierId, TierCopy> = {
  flexible: {
    en: { title: '14+ days before', detail: 'Full refund, or move your date free of charge.' },
    es: { title: '14+ días antes', detail: 'Reembolso completo, o cambia tu fecha sin coste.' },
    fa: { title: '۱۴ روز یا بیشتر قبل', detail: 'بازپرداخت کامل، یا تغییر تاریخ بدون هزینه.' },
  },
  partial: {
    en: { title: '7–13 days before', detail: '50% refund, or one free date change.' },
    es: { title: '7–13 días antes', detail: '50% de reembolso, o un cambio de fecha gratuito.' },
    fa: { title: '۷ تا ۱۳ روز قبل', detail: '۵۰٪ بازپرداخت، یا یک بار تغییر تاریخ رایگان.' },
  },
  final: {
    en: { title: 'Under 7 days', detail: 'Date change subject to availability.' },
    es: { title: 'Menos de 7 días', detail: 'Cambio de fecha según disponibilidad.' },
    fa: { title: 'کمتر از ۷ روز', detail: 'تغییر تاریخ به‌شرط موجود بودن ظرفیت.' },
  },
};

export default function CancellationPolicy({ locale }: { locale: Locale }) {
  return (
    <section className="bg-linen border-y border-soul/5 py-16">
      <div className="container-site">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="section-label mb-3">
              {t(locale, { en: 'Cancellation policy', es: 'Política de cancelación', fa: 'سیاست لغو' })}
            </p>
            <h2 className="font-display text-3xl text-soul font-light max-w-none">
              {t(locale, {
                en: 'Plans change. We plan for that.',
                es: 'Los planes cambian. Contamos con ello.',
                fa: 'برنامه‌ها تغییر می‌کنند. ما برای آن برنامه داریم.',
              })}
            </h2>
          </div>
          <p className="font-body text-caption text-soul/55 max-w-xs">
            {t(locale, {
              en: 'Written into every booking — not hidden in the fine print.',
              es: 'Incluido en cada reserva — no escondido en la letra pequeña.',
              fa: 'در هر رزرو نوشته می‌شود — نه پنهان در متن ریز.',
            })}
          </p>
        </div>

        <ol className="grid md:grid-cols-3 gap-px bg-soul/10 border border-soul/10">
          {CANCELLATION_TIERS.map((tier, index) => {
            const copy = TIER_COPY[tier.id];
            return (
              <li key={tier.id} className="bg-linen p-7">
                <span className="font-display text-3xl text-gold/70 font-light">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-xl text-soul font-light mt-6 mb-2 max-w-none">
                  {copy[locale].title}
                </h3>
                <p className="font-body text-caption text-soul/65 leading-relaxed">{copy[locale].detail}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
