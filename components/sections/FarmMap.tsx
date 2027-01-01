'use client';

import { useState } from 'react';
import Image from 'next/image';
import { t } from '@/lib/utils';
import { farmZones, type Localized } from '@/src/pages/farm.content';
import type { Locale } from '@/types';

// Positions are percentages of the full, uncropped isometric rendering.
const markers = [
  { id: 'orchard', x: 34, y: 22 },
  { id: 'garden', x: 19, y: 39 },
  { id: 'hens', x: 73, y: 25 },
  { id: 'water', x: 42, y: 9.5 },
  { id: 'table', x: 73, y: 55 },
  { id: 'trail', x: 89, y: 59 },
  { id: 'pool', x: 69, y: 73 },
  { id: 'fire', x: 53, y: 41 },
  { id: 'arrival', x: 40, y: 78 },
  { id: 'service-entry', x: 76, y: 16 },
  { id: 'rest', x: 19, y: 56 },
  { id: 'workshop', x: 36, y: 53 },
  { id: 'family', x: 61, y: 11 },
] as const;

type MapPoint = { title: Localized; detail: Localized };

const amenities: Record<'service-entry' | 'rest' | 'workshop' | 'family', MapPoint> = {
  'service-entry': {
    title: { en: 'Separate service gate', es: 'Entrada de servicio separada', fa: 'ورودی جداگانهٔ خدمات' },
    detail: {
      en: 'Trucks, feed and farm vehicles come and go here, kept apart from the guest arrival gate.',
      es: 'Aquí entran y salen camiones, pienso y vehículos de la granja, separados del portón de visitantes.',
      fa: 'کامیون‌ها، خوراک و خودروهای مزرعه از این‌جا رفت‌وآمد می‌کنند، جدا از دروازهٔ ورود مهمانان.',
    },
  },
  rest: {
    title: { en: 'Shaded rest stop', es: 'Descanso a la sombra', fa: 'استراحتگاه سایه‌دار' },
    detail: {
      en: 'A cypress-and-hedge screen with benches along the discovery trail, a cool pause between the garden quarters and the orchard.',
      es: 'Una pantalla de cipreses y setos con bancos junto al sendero, una pausa fresca entre los cuadrantes y el huerto.',
      fa: 'دیوار سبز سرو و پرچین با نیمکت‌هایی در کنار مسیر کشف؛ ایستگاهی خنک میان بخش‌های باغچه و باغستان.',
    },
  },
  workshop: {
    title: { en: 'Workshop & tasting barn', es: 'Taller y sala de cata', fa: 'کارگاه و اتاق چشیدن' },
    detail: {
      en: 'The existing barn, repaired: tool store and a long tasting counter for produce picked that morning.',
      es: 'El cobertizo existente, reparado: almacén de herramientas y un mostrador largo de cata para lo recogido esa mañana.',
      fa: 'انبار موجود که مرمت می‌شود: انبار ابزار و پیشخوان بلند چشیدن برای محصول همان صبح.',
    },
  },
  family: {
    title: { en: 'Family house · private', es: 'Casa de la familia · privada', fa: 'خانهٔ خانواده · خصوصی' },
    detail: {
      en: 'A private home for the family, screened from guest paths and reached by its own drive.',
      es: 'Vivienda privada de la familia, protegida de los caminos de visitantes y con acceso propio.',
      fa: 'خانهٔ خصوصی خانواده، پوشیده از مسیرهای مهمان و با راه مستقل خودش.',
    },
  },
};

const mapImage = '/assets/images/family-farm-3d-map.webp';

export default function FarmMap({ locale }: { locale: Locale }) {
  const number = new Intl.NumberFormat(locale);
  const [open, setOpen] = useState<string | null>(null);

  const points = markers.map((marker, index) => {
    const zone = farmZones.find((item) => item.id === marker.id);
    const point: MapPoint = zone ?? amenities[marker.id as keyof typeof amenities];
    return { ...marker, position: index + 1, title: point.title[locale], detail: point.detail[locale] };
  });

  return (
    <section id="farm-map" aria-labelledby="farm-map-title" className="scroll-mt-24 bg-[#eeebdf] py-14 lg:py-20">
      <div className="container-site">
        <p className="section-label mb-3 text-soul/80">{t(locale, { en: 'Site concept · 5,000 m²', es: 'Concepto del terreno · 5.000 m²', fa: 'طرح مفهومی زمین · ۵٬۰۰۰ مترمربع' })}</p>
        <h2 id="farm-map-title" className="mb-4 max-w-none font-display text-display-md font-light">
          {t(locale, { en: 'Explore the 3D farm map', es: 'Explora el mapa 3D de la granja', fa: 'نقشهٔ سه‌بعدی مزرعه را ببینید' })}
        </h2>
        <p className="mb-6 max-w-3xl text-soul/80">
          {t(locale, { en: 'Hover, tap or focus a numbered point to see it open in place.', es: 'Pasa el cursor, toca o enfoca un punto numerado para abrirlo en el sitio.', fa: 'روی هر نقطهٔ شماره‌دار بایستید، لمس کنید یا فوکوس دهید تا اطلاعاتش همان‌جا باز شود.' })}
        </p>
        <figure className="mx-auto w-full max-w-5xl">
          <div className="relative aspect-video rounded-xl border border-soul/15 bg-[#eeebdf]">
            <Image src={mapImage} alt={t(locale, { en: 'Isometric farm concept with a perimeter trail, a four-quarter garden, an orchard, a central circular fire courtyard, a water court with a separate fish pond, and a plunge pool kept apart from it.', es: 'Vista isométrica con sendero perimetral, huerta de cuatro cuadrantes, huerto frutal, patio circular del fuego, patio del agua con un estanque de peces independiente y una piscina separada.', fa: 'نمای سه‌بعدی مزرعه با مسیر پیرامونی، باغچهٔ چهاربخشی، باغستان، حیاط دایره‌ای آتشدان، حیاط آب با حوضچهٔ جداگانهٔ ماهی و استخر کوچکِ جدا از آن.' })} fill sizes="(min-width: 1280px) 1184px, 94vw" className="object-contain" />
            {points.map(({ id, x, y, title, detail, position }) => {
              const isOpen = open === id;
              const align = x > 65 ? 'right-0' : x < 30 ? 'left-0' : 'left-1/2 -translate-x-1/2';
              const vertical = y < 45 ? 'top-full mt-3' : 'bottom-full mb-3';
              return (
                <div key={id} id={`farm-map-${id}`} className="absolute z-20 size-0" style={{ left: `${x}%`, top: `${y}%` }}>
                  <button
                    type="button"
                    aria-label={`${number.format(position)}. ${title}`}
                    aria-expanded={isOpen}
                    aria-describedby={isOpen ? `farm-map-${id}-detail` : undefined}
                    onClick={() => setOpen(isOpen ? null : id)}
                    onMouseEnter={() => setOpen(id)}
                    onMouseLeave={() => setOpen((current) => (current === id ? null : current))}
                    onFocus={() => setOpen(id)}
                    onBlur={() => setOpen((current) => (current === id ? null : current))}
                    onKeyDown={(event) => {
                      if (event.key === 'Escape') setOpen(null);
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex size-6 items-center justify-center rounded-full border border-white bg-soul text-[10px] font-medium text-white shadow transition-colors hover:bg-white hover:text-soul focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soul sm:size-9 sm:border-2 sm:text-sm"
                  >
                    {number.format(position)}
                  </button>
                  {isOpen && (
                    <div
                      id={`farm-map-${id}-detail`}
                      role="tooltip"
                      className={`pointer-events-none absolute ${align} ${vertical} z-30 w-60 max-w-[calc(100vw-2rem)] rounded-lg border border-soul/20 bg-linen p-3 text-start shadow-xl sm:w-64`}
                    >
                      <h3 className="mb-1 max-w-none font-display text-xl leading-tight">{title}</h3>
                      <p className="text-sm leading-relaxed text-soul/80">{detail}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </figure>
      </div>
    </section>
  );
}
