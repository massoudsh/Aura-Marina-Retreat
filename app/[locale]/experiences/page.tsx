import type { Metadata } from 'next';
import Image from 'next/image';
import Hero from '@/components/sections/Hero';
import BookingBanner from '@/components/sections/BookingBanner';
import AvailabilityCalendar from '@/components/sections/AvailabilityCalendar';
import CancellationPolicy from '@/components/sections/CancellationPolicy';
import PaymentPlan from '@/components/sections/PaymentPlan';
import SaveButton from '@/components/ui/SaveButton';
import { getUpcomingSessions } from '@/src/lib/availability';
import { experiencesContent } from '@/src/pages/experiences.content';
import { homeContent } from '@/src/pages/home.content';
import { siteImages } from '@/src/lib/images';
import { formatToman, t } from '@/lib/utils';
import type { Locale } from '@/types';

export async function generateMetadata({ params: { locale } }: { params: { locale: Locale } }): Promise<Metadata> {
  const titles: Record<Locale, string> = {
    en: 'The Sunset Harmony Package | Full-Day Peaceful Experience in Málaga',
    es: 'El Paquete Sunset Harmony | Experiencia de Paz de Día Completo en Málaga',
    fa: 'پکیج هماهنگی غروب | تجربهٔ آرام یک روز کامل در مالاگا',
  };
  const descs: Record<Locale, string> = {
    en: 'Yoga at dawn, Sommelier wine tasting, and a chef\'s table lunch overlooking the Málaga bay. From €395.',
    es: 'Yoga al amanecer, cata de vino con sommelier y almuerzo de chef con vistas a la bahía de Málaga. Desde €395.',
    fa: 'یوگا در سپیده‌دم، چشایی شراب با سوملیه و ناهار سرآشپز با چشم‌انداز خلیج مالاگا. از ۳۹۵ یورو.',
  };
  return {
    title: titles[locale],
    description: descs[locale],
    alternates: { languages: { en: '/en/experiences', es: '/es/experiencias', fa: '/fa/تجربه‌ها' } },
  };
}

export default function ExperiencesPage({ params: { locale } }: { params: { locale: Locale } }) {
  const hero      = experiencesContent.hero[locale];
  const narrative = experiencesContent.narrative[locale];
  const included  = experiencesContent.inclusions[locale];
  const pricing   = experiencesContent.pricing[locale];
  const timeline  = experiencesContent.timeline[locale];
  const addOns    = experiencesContent.addOns[locale];
  const banner    = homeContent.bookingBanner[locale];
  const bookHref  = t(locale, { en: '/en/book', es: '/es/reservar', fa: '/fa/رزرو' });
  const sessions  = getUpcomingSessions();

  return (
    <>
      <Hero
        label={hero.label}
        h1={hero.h1}
        h2={hero.sub}
        imageSrc={siteImages.experiencesYoga}
        imageAlt="Morning yoga session on the Málaga terrace"
      />

      {/* Narrative */}
      <section className="section-padding bg-linen">
        <div className="container-site max-w-3xl mx-auto space-y-6">
          {narrative.map((para, i) => (
            <p key={i} className={`font-body text-body-lg text-soul leading-relaxed ${i === 0 ? 'narrative-text' : ''}`}>
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* Day Timeline */}
      <section className="section-padding bg-soul">
        <div className="container-site">
          <p className="section-label mb-12 text-center">
            {t(locale, { en: 'Your Day', es: 'Tu Día', fa: 'روز شما' })}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gold/20">
            {timeline.map((item, i) => (
              <div key={i} className="bg-soul p-8 flex flex-col gap-2">
                <span className="font-body text-gold text-sm font-medium tracking-widest">{item.time}</span>
                <span className="font-display text-linen text-xl font-light">{item.event}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AvailabilityCalendar sessions={sessions} locale={locale} bookHref={bookHref} />

      <CancellationPolicy locale={locale} />

      {/* What's Included */}
      <section className="section-padding bg-linen">
        <div className="container-site grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="section-label mb-6">
              {t(locale, { en: 'What Is Included', es: 'Qué Incluye', fa: 'چه چیزی شامل می‌شود' })}
            </p>
            <ul className="space-y-4">
              {included.map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="text-gold mt-1 shrink-0">—</span>
                  <span className="font-body text-body-lg text-soul">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pricing */}
          <div className="bg-soul p-12 rounded-sm shadow-deep">
            <p className="section-label mb-4">{pricing.label}</p>
            <p className="font-display text-4xl text-linen font-light mb-2">{pricing.price}</p>
            {formatToman(395) && (
              <p className="font-body text-caption text-linen/60 mb-2">
                {t(locale, {
                  en: `≈ ${formatToman(395)} toman per person`,
                  es: `≈ ${formatToman(395)} tomanes por persona`,
                  fa: `≈ ${formatToman(395)} تومان برای هر نفر`,
                })}
              </p>
            )}
            <p className="font-body text-caption text-sage mb-10">{pricing.note}</p>
            <a href={t(locale, { en: '/en/book', es: '/es/reservar', fa: '/fa/رزرو' })} className="btn btn-primary w-full justify-center mb-4">
              {pricing.cta}
            </a>
            <a href={`${t(locale, { en: '/en/book', es: '/es/reservar', fa: '/fa/رزرو' })}?type=private`} className="btn btn-ghost w-full justify-center">
              {pricing.ctaSecondary}
            </a>
          </div>
        </div>
      </section>

      <PaymentPlan priceEur={395} locale={locale} bookHref={bookHref} />

      {/* Add-On Experiences */}
      <section className="section-padding bg-soul">
        <div className="container-site max-w-4xl mx-auto">
          <p className="section-label mb-4 text-center">{addOns.label}</p>
          <p className="font-body text-body-lg text-linen/60 max-w-2xl mx-auto mb-16 text-center">
            {addOns.intro}
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {addOns.items.map((item, i) => {
              const addOnImage = i === 0 ? siteImages.experiencesGardenWalk : siteImages.experiencesYachtCharter;
              return (
                <div key={i} className="bg-soul border border-gold/20 rounded-sm overflow-hidden">
                  <div className="relative w-full aspect-[4/3]">
                    <Image
                      src={addOnImage}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="font-display text-2xl text-linen font-light mb-3">{item.title}</h3>
                    <p className="font-body text-body-lg text-linen/70 leading-relaxed mb-6">{item.body}</p>
                    <div className="flex items-center justify-between gap-4 border-t border-gold/20 pt-4">
                      <div className="flex flex-col gap-1">
                        <span className="font-body text-caption text-sage uppercase tracking-widest">{item.duration}</span>
                        <span className="font-body text-gold font-medium">{item.price}</span>
                      </div>
                      <SaveButton id={i === 0 ? 'garden-walk' : 'yacht-charter'} locale={locale} tone="ghost" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <BookingBanner
        headline={banner.headline}
        sub={banner.sub}
        cta={{ text: banner.cta, href: banner.ctaHref }}
        note={banner.note}
        imageSrc={siteImages.experiencesSavasana}
      />
    </>
  );
}
