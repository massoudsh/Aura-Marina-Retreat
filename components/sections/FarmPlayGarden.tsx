import Image from 'next/image';
import { farmPlay, farmPlayFeatures } from '@/src/pages/farm.content';
import type { Locale } from '@/types';

const playImage = '/assets/images/family-farm-play-garden.webp';

export default function FarmPlayGarden({ locale }: { locale: Locale }) {
  const number = new Intl.NumberFormat(locale);
  const markers = farmPlayFeatures
    .map((feature, index) => ({ ...feature, position: index + 1 }))
    .filter(
      (feature): feature is typeof feature & { x: number; y: number } =>
        typeof feature.x === 'number' && typeof feature.y === 'number',
    );

  return (
    <section id="farm-play" aria-labelledby="farm-play-title" className="scroll-mt-24 bg-linen py-16 lg:py-24">
      <div className="container-site">
        <p className="section-label mb-3">{farmPlay.label[locale]}</p>
        <h2 id="farm-play-title" className="mb-4 max-w-none font-display text-display-md font-light">
          {farmPlay.title[locale]}
        </h2>
        <p className="mb-8 max-w-3xl text-soul/80">{farmPlay.intro[locale]}</p>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)] lg:items-start">
          <figure>
            <div className="relative aspect-square overflow-hidden rounded-xl border border-soul/15 bg-[#eeebdf]">
              <Image
                src={playImage}
                alt={farmPlay.imageAlt[locale]}
                fill
                sizes="(min-width: 1024px) 760px, 94vw"
                className="object-cover"
              />
              {markers.map(({ id, x, y, title, position }) => (
                <a
                  key={id}
                  href={`#farm-play-${id}`}
                  aria-label={`${number.format(position)}. ${title[locale]}`}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className="absolute flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-soul text-xs font-medium text-white shadow hover:bg-white hover:text-soul focus-visible:z-10 sm:size-9 sm:border-2 sm:text-sm"
                >
                  {number.format(position)}
                </a>
              ))}
            </div>
            <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 text-sm text-soul/80">
              <span>{farmPlay.note[locale]}</span>
              <a href={playImage} className="inline-flex min-h-11 items-center underline">
                {farmPlay.fullSize[locale]}
              </a>
            </figcaption>
          </figure>
          <ol className="grid gap-3">
            {farmPlayFeatures.map(({ id, title, detail, planned, pictured }, index) => (
              <li
                key={id}
                id={`farm-play-${id}`}
                className="scroll-mt-28 rounded-lg border border-soul/15 bg-[#f6f3ea] p-4 target:ring-2 target:ring-soul"
              >
                <div className="mb-2 flex items-center gap-2 text-sm">
                  <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-soul text-xs text-white">
                    {number.format(index + 1)}
                  </span>
                  {planned && (
                    <span className="rounded-full border border-soul/25 px-2 py-0.5 text-[11px] uppercase tracking-wide text-soul/75">
                      {farmPlay.planned[locale]}
                    </span>
                  )}
                  {pictured === false && (
                    <span className="rounded-full border border-dashed border-soul/30 px-2 py-0.5 text-[11px] uppercase tracking-wide text-soul/75">
                      {farmPlay.notPictured[locale]}
                    </span>
                  )}
                </div>
                <h3 className="mb-1 font-display text-2xl max-w-none">{title[locale]}</h3>
                <p className="leading-relaxed text-soul/80">{detail[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
