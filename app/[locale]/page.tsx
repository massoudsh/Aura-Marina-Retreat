import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import FarmDesignOptions from '@/components/sections/FarmDesignOptions';
import FarmEntrances from '@/components/sections/FarmEntrances';
import FarmMap from '@/components/sections/FarmMap';
import FarmPhases from '@/components/sections/FarmPhases';
import FarmPlayGarden from '@/components/sections/FarmPlayGarden';
import FarmPlan from '@/components/sections/FarmPlan';
import FarmPlants from '@/components/sections/FarmPlants';
import FarmSequence from '@/components/sections/FarmSequence';
import { farmCopy, farmDay, farmLinks } from '@/src/pages/farm.content';
import { plantsCopy } from '@/src/pages/farm-plants.content';
import type { Locale } from '@/types';

export function generateMetadata({ params: { locale } }: { params: { locale: Locale } }): Metadata {
  return {
    title: { absolute: farmCopy.label[locale] },
    description: farmCopy.intro[locale],
    alternates: { canonical: farmLinks[locale].home, languages: { en: '/en', es: '/es', fa: '/fa' } },
  };
}

export default function HomePage({ params: { locale } }: { params: { locale: Locale } }) {
  const localize = (items: typeof farmDay) => items.map(({ title, detail }) => ({ title: title[locale], detail: detail[locale] }));

  return (
    <>
      <section className="relative isolate flex min-h-[min(48rem,100svh)] flex-col justify-end overflow-hidden bg-soul pb-10 pt-56 text-linen sm:pt-72 lg:pb-14 lg:pt-40">
        <Image src="/assets/images/family-farm-hero.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[62%_center] sm:object-center" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-soul via-soul/70 to-transparent" />
        <div className="container-site w-full">
          <div className="max-w-xl rounded-xl bg-soul/80 p-6 sm:p-8">
            <p className="section-label mb-4 text-gold">{farmCopy.label[locale]}</p>
            <h1 className="mb-5 max-w-none font-display text-[clamp(2.5rem,6vw,4rem)] font-light leading-tight text-linen">{farmCopy.title[locale]}</h1>
            <p className="mb-6 text-body-lg leading-relaxed text-linen/90">{farmCopy.intro[locale]}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href="#farm-map" className="btn btn-primary min-h-11 hover:text-linen">{locale === 'fa' ? 'دیدن نقشهٔ سه‌بعدی' : locale === 'es' ? 'Ver mapa 3D' : 'View the 3D map'}</a>
              <a href="#farm-plants" className="inline-flex min-h-11 items-center text-sm font-medium text-linen underline underline-offset-4">{plantsCopy.label[locale]}</a>
            </div>
            <p className="mt-4 text-sm font-medium text-linen/90">{farmCopy.status[locale]}</p>
          </div>
        </div>
      </section>
      <FarmDesignOptions locale={locale} />
      <FarmMap locale={locale} />
      <FarmPlayGarden locale={locale} />
      <FarmPlan locale={locale} />
      <FarmPlants locale={locale} />
      <FarmSequence id="farm-day" title={farmCopy.day[locale]} items={localize(farmDay)} />
      <FarmPhases locale={locale} />
      <FarmEntrances locale={locale} />
      <section className="bg-linen py-16 text-center lg:py-24">
        <div className="container-site">
          <h2 className="mb-4 max-w-none font-display text-display-md font-light">{farmCopy.enquiry[locale]}</h2>
          <p className="mx-auto mb-6 max-w-xl text-soul/80">{farmCopy.enquiryNote[locale]}</p>
          <Link href={farmLinks[locale].book} className="btn btn-primary min-h-11">{farmCopy.enquiry[locale]}</Link>
        </div>
      </section>
    </>
  );
}
