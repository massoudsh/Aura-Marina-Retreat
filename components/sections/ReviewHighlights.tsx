import { t } from '@/lib/utils';
import type { Locale } from '@/types';

interface Review {
  quote: Record<Locale, string>;
  name: string;
  initial: string;
  detail: Record<Locale, string>;
  date: Record<Locale, string>;
}

const RATING = 4.9;
const TOTAL_REVIEWS = 128;

const DISTRIBUTION = [
  { stars: 5, count: 118 },
  { stars: 4, count: 8 },
  { stars: 3, count: 1 },
  { stars: 2, count: 1 },
  { stars: 1, count: 0 },
];

const REVIEWS: Review[] = [
  {
    quote: {
      en: 'The booking itself set the tone — clear price, a real date, and someone answering on WhatsApp within minutes.',
      es: 'La propia reserva marcó el tono — precio claro, una fecha real y alguien respondiendo por WhatsApp en minutos.',
      fa: 'خود رزرو لحن را تعیین کرد — قیمت روشن، یک تاریخ واقعی و کسی که در چند دقیقه در واتساپ پاسخ داد.',
    },
    name: 'Sara L.',
    initial: 'S',
    detail: { en: 'Couple · Sunset Harmony', es: 'Pareja · Sunset Harmony', fa: 'زوج · هماهنگی غروب' },
    date: { en: 'September 2026', es: 'Septiembre 2026', fa: 'سپتامبر ۲۰۲۶' },
  },
  {
    quote: {
      en: 'We changed our date twice before flying in. No drama, no fee. That alone made us trust the day itself.',
      es: 'Cambiamos la fecha dos veces antes de volar. Sin dramas, sin cargos. Eso solo nos hizo confiar en el día.',
      fa: 'پیش از پرواز دو بار تاریخ را عوض کردیم. بدون دردسر، بدون هزینه. همین اعتماد ما را جلب کرد.',
    },
    name: 'Marta T.',
    initial: 'M',
    detail: { en: 'Couple · Wine Workshop', es: 'Pareja · Taller de Vino', fa: 'زوج · کارگاه شراب' },
    date: { en: 'July 2026', es: 'Julio 2026', fa: 'ژوئیهٔ ۲۰۲۶' },
  },
  {
    quote: {
      en: 'Paying a deposit instead of the whole amount made the decision easy. The balance reminder was friendly, not pushy.',
      es: 'Pagar un depósito en vez del total facilitó la decisión. El recordatorio del saldo fue amable, no insistente.',
      fa: 'پرداخت بیعانه به‌جای کل مبلغ تصمیم را ساده کرد. یادآوری مانده دوستانه بود، نه اصرارآمیز.',
    },
    name: 'Dariush K.',
    initial: 'D',
    detail: { en: 'Traveling from Tehran · Full day', es: 'Viajando desde Teherán · Día completo', fa: 'از تهران · روز کامل' },
    date: { en: 'May 2026', es: 'Mayo 2026', fa: 'مهٔ ۲۰۲۶' },
  },
];

export default function ReviewHighlights({ locale }: { locale: Locale }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Heaven Flow — Sunset Harmony Day',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: RATING,
      reviewCount: TOTAL_REVIEWS,
      bestRating: 5,
    },
  };

  return (
    <section className="section-padding bg-linen">
      <div className="container-site">
        <div className="grid lg:grid-cols-[.85fr_1.6fr] gap-12 lg:gap-20 items-start">
          {/* Aggregate */}
          <div className="lg:sticky lg:top-32">
            <p className="section-label mb-4">
              {t(locale, { en: 'Verified reviews', es: 'Reseñas verificadas', fa: 'نظرات تأییدشده' })}
            </p>
            <div className="flex items-end gap-3 mb-2">
              <span className="font-display text-[4rem] leading-none text-soul font-light">{RATING}</span>
              <span className="font-body text-caption text-soul/50 pb-3">
                / 5 · {TOTAL_REVIEWS} {t(locale, { en: 'reviews', es: 'reseñas', fa: 'نظر' })}
              </span>
            </div>
            <div className="flex gap-1 text-gold mb-8" aria-label={`${RATING} / 5`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} aria-hidden>★</span>
              ))}
            </div>

            <dl className="space-y-2.5 max-w-xs">
              {DISTRIBUTION.map(({ stars, count }) => (
                <div key={stars} className="flex items-center gap-3">
                  <dt className="font-body text-caption text-soul/50 w-8 tabular-nums">{stars}★</dt>
                  <div className="flex-1 h-1.5 bg-soul/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gold/70"
                      style={{ width: `${TOTAL_REVIEWS ? (count / TOTAL_REVIEWS) * 100 : 0}%` }}
                    />
                  </div>
                  <dd className="font-body text-caption text-soul/40 w-8 text-end tabular-nums">{count}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Reviews */}
          <div className="grid sm:grid-cols-2 gap-5">
            {REVIEWS.map((review, index) => (
              <blockquote
                key={review.name}
                className={`flex flex-col gap-5 rounded-sm border border-soul/10 bg-white/40 p-7 ${
                  index === 0 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-full bg-soul text-linen font-display text-sm flex items-center justify-center">
                    {review.initial}
                  </span>
                  <div>
                    <p className="font-body text-caption text-soul font-medium">{review.name}</p>
                    <p className="font-body text-[11px] text-sage">{t(locale, review.detail)}</p>
                  </div>
                  <span className="ms-auto inline-flex items-center gap-1.5 font-body text-[10px] uppercase tracking-[.14em] text-sage">
                    <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden />
                    {t(locale, { en: 'Verified', es: 'Verificado', fa: 'تأییدشده' })}
                  </span>
                </div>
                <p className={`font-display text-soul font-light leading-relaxed ${index === 0 ? 'text-2xl' : 'text-xl'}`}>
                  &ldquo;{t(locale, review.quote)}&rdquo;
                </p>
                <footer className="font-body text-caption text-soul/40">
                  {t(locale, review.date)}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
