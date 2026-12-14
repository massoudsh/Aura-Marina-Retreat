import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import FarmMap from '@/components/sections/FarmMap';
import FarmPlan from '@/components/sections/FarmPlan';
import FarmSequence from '@/components/sections/FarmSequence';
import { farmCopy, farmDay, farmLinks, farmPhases } from '@/src/pages/farm.content';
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
      <section className="bg-linen pb-12 pt-28 sm:pt-32 lg:pb-20">
        <div className="container-site grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <p className="section-label mb-5 text-soul/80">{farmCopy.label[locale]}</p>
            <h1 className="mb-6 max-w-none font-display text-display-xl font-light">{farmCopy.title[locale]}</h1>
            <p className="mb-6 max-w-xl text-body-lg leading-relaxed text-soul/80">{farmCopy.intro[locale]}</p>
            <a href="#farm-map" className="btn btn-primary min-h-11">{locale === 'fa' ? 'دیدن نقشهٔ سه‌بعدی' : locale === 'es' ? 'Ver mapa 3D' : 'View the 3D map'}</a>
            <p className="mt-4 text-sm font-medium text-soul/75">{farmCopy.status[locale]}</p>
          </div>
          <figure>
            <div className="relative aspect-[6/5] overflow-hidden rounded-xl bg-soul/10">
              <Image src="/assets/images/farm-garden-inspiration.webp" alt="" fill priority sizes="(min-width: 1024px) 48vw, 95vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-sm text-soul/75">{farmCopy.imageNote[locale]}</figcaption>
          </figure>
        </div>
      </section>
      <FarmMap locale={locale} />
      <FarmPlan locale={locale} />
      <FarmSequence id="farm-day" title={farmCopy.day[locale]} items={localize(farmDay)} />
      <FarmSequence id="farm-phases" title={farmCopy.phases[locale]} items={localize(farmPhases)} dark />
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
