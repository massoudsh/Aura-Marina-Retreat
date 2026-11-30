import Image from 'next/image';
import SaveButton from '@/components/ui/SaveButton';
import { formatToman, t } from '@/lib/utils';
import type { Locale } from '@/types';

interface PackageTeaserProps {
  label: string;
  title: string;
  description: string;
  priceFrom: string;
  priceEur?: number;
  cta: { text: string; href: string };
  imageSrc: string;
  locale: Locale;
  saveId?: string;
}

export default function PackageTeaser({ label, title, description, priceFrom, priceEur, cta, imageSrc, locale, saveId }: PackageTeaserProps) {
  const toman = priceEur === undefined ? null : formatToman(priceEur);
  return (
    <section className="section-padding bg-soul">
      <div className="container-site grid lg:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-deep order-2 lg:order-1 group">
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-soul/35 to-transparent" />
          <span className="absolute bottom-5 left-5 font-body text-[10px] text-linen uppercase tracking-[.2em]">Málaga · Full day</span>
        </div>

        {/* Content */}
        <div className="order-1 lg:order-2">
          <p className="section-label mb-4">{label}</p>
          <h2 className="font-display text-display-lg text-linen font-light mb-6 max-w-none">{title}</h2>
          <p className="font-body text-body-lg text-linen/70 max-w-prose-luxury mb-8">{description}</p>
          <p className="font-display text-3xl text-gold font-light italic mb-3">{priceFrom}</p>
          {toman && (
            <p className="font-body text-caption text-linen/60 mb-3">
              {t(locale, {
                en: `≈ ${toman} toman per person`,
                es: `≈ ${toman} tomanes por persona`,
                fa: `≈ ${toman} تومان برای هر نفر`,
              })}
            </p>
          )}
          <p className="font-body text-caption text-linen/50 mb-10">
            {t(locale, {
              en: 'Deposit and balance timing agreed personally before confirmation.',
              es: 'El depósito y el calendario del saldo se acuerdan personalmente antes de confirmar.',
              fa: 'زمان‌بندی بیعانه و مانده پیش از تأیید به‌صورت شخصی توافق می‌شود.',
            })}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a href={cta.href} className="btn btn-primary">{cta.text}</a>
            {saveId && <SaveButton id={saveId} locale={locale} tone="ghost" />}
          </div>
        </div>
      </div>
    </section>
  );
}
