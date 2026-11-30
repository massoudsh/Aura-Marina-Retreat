import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import ValueProps from '@/components/sections/ValueProps';
import MarketReadyFeatures from '@/components/sections/MarketReadyFeatures';
import PackageTeaser from '@/components/sections/PackageTeaser';
import BookingBanner from '@/components/sections/BookingBanner';
import ReviewHighlights from '@/components/sections/ReviewHighlights';
import Gallery from '@/components/sections/Gallery';
import FAQSection from '@/components/sections/FAQSection';
import { FadeIn } from '@/components/ui/FadeIn';
import { homeContent } from '@/src/pages/home.content';
import { siteImages } from '@/src/lib/images';
import type { Locale } from '@/types';

export async function generateMetadata({ params: { locale } }: { params: { locale: Locale } }): Promise<Metadata> {
  const content = homeContent.hero[locale];
  return {
    title: 'Heaven Flow Málaga | Wine, Yoga & Coastal Cuisine',
    description: content.h2,
    alternates: {
      canonical: `/${locale}`,
      languages: { en: '/en', es: '/es', fa: '/fa' },
    },
  };
}

export default async function HomePage({ params: { locale } }: { params: { locale: Locale } }) {
  const hero    = homeContent.hero[locale];
  const pillars = homeContent.valueProp[locale];
  const pkg     = homeContent.packageTeaser[locale];
  const banner  = homeContent.bookingBanner[locale];

  return (
    <>
      <Hero
        label="Heaven Flow"
        h1={hero.h1}
        h2={hero.h2}
        cta={{ text: hero.cta, href: hero.ctaHref }}
        imageSrc={siteImages.retreatCoupleYacht}
        imageAlt="A couple moving from the garden to the sea at golden hour — Heaven Flow experience"
        fullscreen
      />

      <FadeIn>
        <MarketReadyFeatures locale={locale} />
      </FadeIn>

      <FadeIn>
        <ValueProps pillars={pillars} locale={locale} />
      </FadeIn>

      <FadeIn delay={0.1}>
        <PackageTeaser
          label={pkg.label}
          title={pkg.title}
          description={pkg.description}
          priceFrom={pkg.priceFrom}
          priceEur={395}
          cta={{ text: pkg.cta, href: pkg.ctaHref }}
          imageSrc={siteImages.dayJourney}
          locale={locale}
          saveId="sunset-harmony"
        />
      </FadeIn>

      <Gallery locale={locale} />

      <FadeIn>
        <ReviewHighlights locale={locale} />
      </FadeIn>

      <FAQSection locale={locale} />

      <BookingBanner
        headline={banner.headline}
        sub={banner.sub}
        cta={{ text: banner.cta, href: banner.ctaHref }}
        note={banner.note}
        imageSrc={siteImages.homeCoast}
      />
    </>
  );
}
