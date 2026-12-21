import Image from 'next/image';
import { farmArea, farmCopy, farmZones } from '@/src/pages/farm.content';
import type { Locale } from '@/types';

export default function FarmPlan({ locale }: { locale: Locale }) {
  const number = new Intl.NumberFormat(locale);
  const area = (value: number) => `${number.format(value)} ${locale === 'fa' ? 'مترمربع' : 'm²'}`;

  return (
    <section id="farm-plan" aria-labelledby="farm-plan-title" className="scroll-mt-24 bg-[#eeebdf] py-16 lg:py-24">
      <div className="container-site">
        <p className="section-label mb-3">{farmCopy.plan[locale]}</p>
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="farm-plan-title" className="font-display text-display-md font-light max-w-none">{farmCopy.planTitle[locale]}</h2>
          <bdi className="rounded-full border border-soul/20 bg-linen px-5 py-2 tabular-nums">{area(farmArea)}</bdi>
        </div>
        <p className="mb-8 max-w-2xl text-soul/80">{farmCopy.planNote[locale]}</p>
        <div aria-hidden="true" className="mb-8 flex h-4 gap-1 overflow-hidden rounded-full">
          {farmZones.map((zone) => (
            <div key={zone.id} className={zone.color} style={{ flex: `0 1 ${zone.area / farmArea * 100}%` }} />
          ))}
        </div>
        <ol className="grid gap-px overflow-hidden rounded-xl border border-soul/15 bg-soul/15 sm:grid-cols-2 lg:grid-cols-3">
          {farmZones.map((zone, index) => (
            <li key={zone.id} className="flex flex-col bg-linen">
              <div className="relative aspect-[3/2] bg-[#eeebdf]">
                <Image
                  src={zone.image}
                  alt={zone.imageAlt[locale]}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 48vw, 94vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex items-center justify-between gap-2 text-sm">
                  <span aria-hidden="true" className="inline-flex items-center gap-2 font-medium tabular-nums">
                    <span className={`h-3 w-3 rounded-full ${zone.color}`} />
                    {number.format(index + 1)}
                  </span>
                  <bdi className="font-medium tabular-nums">{area(zone.area)}</bdi>
                </div>
                <h3 className="mb-2 font-display text-2xl max-w-none">{zone.title[locale]}</h3>
                <p className="max-w-prose leading-relaxed text-soul/80">{zone.detail[locale]}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
