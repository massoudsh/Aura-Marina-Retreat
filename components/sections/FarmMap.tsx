import Image from 'next/image';
import { t } from '@/lib/utils';
import { farmZones } from '@/src/pages/farm.content';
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

const amenities = {
  'service-entry': { en: 'Separate service gate', es: 'Entrada de servicio separada', fa: 'ورودی جداگانهٔ خدمات' },
  rest: { en: 'Shaded rest stop', es: 'Descanso a la sombra', fa: 'استراحتگاه سایه‌دار' },
  workshop: { en: 'Workshop & tasting barn', es: 'Taller y sala de cata', fa: 'کارگاه و اتاق چشیدن' },
  family: { en: 'Family house · private', es: 'Casa de la familia · privada', fa: 'خانهٔ خانواده · خصوصی' },
};

const mapImage = '/assets/images/family-farm-3d-map.webp';

export default function FarmMap({ locale }: { locale: Locale }) {
  const number = new Intl.NumberFormat(locale);
  const points = markers.map((marker) => ({
    ...marker,
    label: farmZones.find((zone) => zone.id === marker.id)?.title[locale]
      ?? amenities[marker.id as keyof typeof amenities][locale],
  }));

  return (
    <section id="farm-map" aria-labelledby="farm-map-title" className="scroll-mt-24 bg-[#eeebdf] py-14 lg:py-20">
      <div className="container-site">
        <p className="section-label mb-3 text-soul/80">{t(locale, { en: 'Site concept · 5,000 m²', es: 'Concepto del terreno · 5.000 m²', fa: 'طرح مفهومی زمین · ۵٬۰۰۰ مترمربع' })}</p>
        <h2 id="farm-map-title" className="mb-4 max-w-none font-display text-display-md font-light">
          {t(locale, { en: 'Explore the 3D farm map', es: 'Explora el mapa 3D de la granja', fa: 'نقشهٔ سه‌بعدی مزرعه را ببینید' })}
        </h2>
        <p className="mb-6 max-w-3xl text-soul/80">
          {t(locale, { en: 'Follow the discovery trail past the four-quarter garden and the orchard, gather at the central fire courtyard, or find the water court, plunge pool, workshop barn and the private family house.', es: 'Sigue el sendero de descubrimiento por la huerta de cuatro cuadrantes y el huerto, reúnete en el patio central del fuego o localiza el patio del agua, la piscina, el taller y la casa privada de la familia.', fa: 'مسیر کشف را از کنار باغچهٔ چهاربخشی و باغستان دنبال کنید، در حیاط مرکزی آتشدان جمع شوید یا حیاط آب، استخر کوچک، کارگاه و خانهٔ خصوصی خانواده را پیدا کنید.' })}
        </p>
        <p className="mb-6 max-w-3xl text-soul/80">
          {t(locale, { en: 'The play garden — padel court, one continuous walkable hedge maze, competition boulder and planned volleyball lawn — has its own concept rendering; the same fire courtyard, maze and boulder are carried into the main farm background. The fish pond sits apart from the pool and play garden.', es: 'El jardín de juego —pista de pádel, un laberinto de setos continuo y transitable, roca de competición y voleibol previsto— tiene su propia vista conceptual; el mismo patio del fuego, el laberinto y la roca aparecen en la imagen principal de la granja. El estanque de peces queda separado de la piscina y del jardín de juego.', fa: 'باغ بازی — زمین پدل، یک هزارتوی پیوستهٔ قابل پیاده‌روی، صخرهٔ بزرگ مسابقه‌ای و زمین والیبال پیشنهادی — تصویر مفهومی جداگانه‌ای دارد؛ همین حیاط آتشدان، هزارتو و صخره در تصویر اصلی پس‌زمینهٔ مزرعه هم دیده می‌شوند. حوضچهٔ ماهی جدا از استخر و باغ بازی قرار دارد.' })}{' '}
          <a href="#farm-play" className="underline">
            {t(locale, { en: 'See the play garden', es: 'Ver el jardín de juego', fa: 'دیدن باغ بازی' })}
          </a>
        </p>
        <figure>
          <div className="relative aspect-video overflow-hidden rounded-xl border border-soul/15 bg-linen">
            <Image src={mapImage} alt={t(locale, { en: 'Isometric farm concept with a perimeter trail, a four-quarter garden, an orchard, a central circular fire courtyard, a water court with a separate fish pond, and a plunge pool kept apart from it.', es: 'Vista isométrica con sendero perimetral, huerta de cuatro cuadrantes, huerto frutal, patio circular del fuego, patio del agua con un estanque de peces independiente y una piscina separada.', fa: 'نمای سه‌بعدی مزرعه با مسیر پیرامونی، باغچهٔ چهاربخشی، باغستان، حیاط دایره‌ای آتشدان، حیاط آب با حوضچهٔ جداگانهٔ ماهی و استخر کوچکِ جدا از آن.' })} fill sizes="(min-width: 1280px) 1184px, 94vw" className="object-contain" />
            {points.map(({ id, x, y, label }, index) => (
              <a key={id} href={`#farm-map-${id}`} aria-label={`${number.format(index + 1)}. ${label}`}
                style={{ left: `${x}%`, top: `${y}%` }}
                className="absolute flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-soul text-[10px] font-medium text-white shadow hover:bg-white hover:text-soul focus-visible:z-10 sm:size-9 sm:border-2 sm:text-sm">
                {number.format(index + 1)}
              </a>
            ))}
          </div>
          <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 text-sm text-soul/80">
            <span>{t(locale, { en: 'Illustrative rendering, not to scale and not a survey.', es: 'Vista ilustrativa, sin escala; no es un levantamiento.', fa: 'تصویر مفهومی، بدون مقیاس و نه نقشهٔ برداشت زمین.' })}</span>
            <a href={mapImage} className="inline-flex min-h-11 items-center underline">{t(locale, { en: 'Open full-size rendering', es: 'Abrir imagen a tamaño completo', fa: 'باز کردن تصویر در اندازهٔ کامل' })}</a>
          </figcaption>
        </figure>
        <ol className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {points.map(({ id, label }, index) => (
            <li key={id} id={`farm-map-${id}`} className="flex scroll-mt-28 items-center gap-3 rounded-md bg-linen px-3 py-2 target:ring-2 target:ring-soul">
              <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-soul text-xs text-white">{number.format(index + 1)}</span>
              {label}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
