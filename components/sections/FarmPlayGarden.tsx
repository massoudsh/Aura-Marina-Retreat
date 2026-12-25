'use client';

import { useState } from 'react';
import Image from 'next/image';
import { farmPlay, farmPlayFeatures } from '@/src/pages/farm.content';
import type { Locale } from '@/types';

const playImage = '/assets/images/family-farm-play-garden.webp';

export default function FarmPlayGarden({ locale }: { locale: Locale }) {
  const number = new Intl.NumberFormat(locale);
  const [open, setOpen] = useState<string | null>(null);

  const pictured = farmPlayFeatures.filter(
    (feature): feature is typeof feature & { x: number; y: number } =>
      typeof feature.x === 'number' && typeof feature.y === 'number',
  );
  const markers = pictured.map((feature, index) => ({ ...feature, position: index + 1 }));
  const unpictured = farmPlayFeatures.filter(
    (feature) => typeof feature.x !== 'number' || typeof feature.y !== 'number',
  );

  return (
    <section id="farm-play" aria-labelledby="farm-play-title" className="scroll-mt-24 bg-linen py-16 lg:py-24">
      <div className="container-site">
        <p className="section-label mb-3">{farmPlay.label[locale]}</p>
        <h2 id="farm-play-title" className="mb-4 max-w-none font-display text-display-md font-light">
          {farmPlay.title[locale]}
        </h2>
        <p className="mb-8 max-w-3xl text-soul/80">{farmPlay.intro[locale]}</p>
        <figure className="mx-auto w-full max-w-3xl">
          <div className="relative aspect-square rounded-xl border border-soul/15 bg-[#eeebdf]">
            <Image
              src={playImage}
              alt={farmPlay.imageAlt[locale]}
              fill
              sizes="(min-width: 768px) 768px, 94vw"
              className="rounded-xl object-cover"
            />
            {markers.map(({ id, x, y, title, detail, planned, pictured: isPictured, position }) => {
              const isOpen = open === id;
              const align = x > 65 ? 'right-0' : x < 30 ? 'left-0' : 'left-1/2 -translate-x-1/2';
              const vertical = y < 45 ? 'top-full mt-3' : 'bottom-full mb-3';
              return (
                <div
                  key={id}
                  id={`farm-play-${id}`}
                  className="absolute z-20 size-0"
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <button
                    type="button"
                    aria-label={`${number.format(position)}. ${title[locale]}`}
                    aria-expanded={isOpen}
                    aria-describedby={isOpen ? `farm-play-${id}-detail` : undefined}
                    onClick={() => setOpen(isOpen ? null : id)}
                    onMouseEnter={() => setOpen(id)}
                    onMouseLeave={() => setOpen((current) => (current === id ? null : current))}
                    onFocus={() => setOpen(id)}
                    onBlur={() => setOpen((current) => (current === id ? null : current))}
                    onKeyDown={(event) => {
                      if (event.key === 'Escape') setOpen(null);
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex size-7 items-center justify-center rounded-full border border-white bg-soul text-xs font-medium text-white shadow transition-colors hover:bg-white hover:text-soul focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soul sm:size-9 sm:border-2 sm:text-sm"
                  >
                    {number.format(position)}
                  </button>
                  {isOpen && (
                    <div
                      id={`farm-play-${id}-detail`}
                      role="tooltip"
                      className={`pointer-events-none absolute ${align} ${vertical} z-30 w-60 max-w-[calc(100vw-2rem)] rounded-lg border border-soul/20 bg-linen p-3 text-start shadow-xl sm:w-64`}
                    >
                      <div className="mb-1.5 flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-wide text-soul/70">
                        {planned && (
                          <span className="rounded-full border border-soul/25 px-2 py-0.5">{farmPlay.planned[locale]}</span>
                        )}
                        {isPictured === false && (
                          <span className="rounded-full border border-dashed border-soul/30 px-2 py-0.5">
                            {farmPlay.notPictured[locale]}
                          </span>
                        )}
                      </div>
                      <h3 className="mb-1 max-w-none font-display text-xl leading-tight">{title[locale]}</h3>
                      <p className="text-sm leading-relaxed text-soul/80">{detail[locale]}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 text-sm text-soul/80">
            <span>{farmPlay.note[locale]}</span>
            <a href={playImage} className="inline-flex min-h-11 items-center underline">
              {farmPlay.fullSize[locale]}
            </a>
          </figcaption>
          {unpictured.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-2 text-xs text-soul/75">
              {unpictured.map(({ id, title, planned }) => (
                <li key={id} className="rounded-full border border-dashed border-soul/30 px-3 py-1">
                  {title[locale]}
                  <span className="mx-1.5 opacity-50">·</span>
                  {farmPlay.notPictured[locale]}
                  {planned && (
                    <>
                      <span className="mx-1.5 opacity-50">·</span>
                      {farmPlay.planned[locale]}
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
        </figure>
      </div>
    </section>
  );
}
