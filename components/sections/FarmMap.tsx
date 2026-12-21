import Image from 'next/image';
import { t } from '@/lib/utils';
import { farmZones } from '@/src/pages/farm.content';
import type { Locale } from '@/types';

// Positions are percentages of the full, uncropped isometric rendering.
const markers = [
  { id: 'orchard', x: 34, y: 23 },
  { id: 'garden', x: 21, y: 41 },
  { id: 'hens', x: 74, y: 28 },
  { id: 'fish', x: 84, y: 43 },
  { id: 'retreat', x: 73, y: 56 },
  { id: 'systems', x: 49, y: 12 },
  { id: 'trails', x: 92, y: 59 },
  { id: 'pool', x: 69, y: 73 },
  { id: 'fire', x: 53, y: 41 },
  { id: 'entry', x: 40, y: 77 },
  { id: 'service-entry', x: 76, y: 18 },
  { id: 'rest', x: 19, y: 56 },
  { id: 'wellness', x: 39, y: 55 },
] as const;

const amenities = {
  entry: { en: 'Guest welcome gate', es: 'Entrada de visitantes', fa: 'ورودی مهمانان' },
  'service-entry': { en: 'Separate service gate', es: 'Entrada de servicio separada', fa: 'ورودی جداگانهٔ خدمات' },
  rest: { en: 'Shaded rest stop', es: 'Descanso a la sombra', fa: 'استراحتگاه سایه‌دار' },
  wellness: { en: 'Movement and retreat space', es: 'Espacio de movimiento y retiro', fa: 'فضای حرکات آرام و خلوت' },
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
          {t(locale, { en: 'Follow the running loop around the farm, gather at the central fire courtyard, or find the guest pool and the separate fish pilot.', es: 'Sigue el circuito perimetral, descubre el patio central con fogón y localiza la piscina y el piloto de acuicultura separado.', fa: 'مسیر دو را دور مزرعه دنبال کنید و حیاط مرکزی آتشدان، استخر مهمانان و بخش جداگانهٔ پرورش آزمایشی ماهی را پیدا کنید.' })}
        </p>
        <p className="mb-6 max-w-3xl text-soul/80">
          {t(locale, { en: 'The play garden — padel court, hedge maze and volleyball lawn — has its own concept rendering.', es: 'El jardín de juego —pista de pádel, laberinto de setos y voleibol— tiene su propia vista conceptual.', fa: 'باغ بازی — زمین پدل، هزارتو و زمین والیبال — تصویر مفهومی جداگانه‌ای دارد.' })}{' '}
          <a href="#farm-play" className="underline">
            {t(locale, { en: 'See the play garden', es: 'Ver el jardín de juego', fa: 'دیدن باغ بازی' })}
          </a>
        </p>
        <figure>
          <div className="relative aspect-video overflow-hidden rounded-xl border border-soul/15 bg-linen">
            <Image src={mapImage} alt={t(locale, { en: 'Isometric farm concept with a perimeter track, central circular courtyard and a separate pool and fish pond.', es: 'Vista isométrica con circuito perimetral, patio circular central, piscina y estanque separados.', fa: 'نمای سه‌بعدی مزرعه با مسیر پیرامونی، حیاط دایره‌ای مرکزی، استخر و حوض جداگانهٔ ماهی.' })} fill sizes="(min-width: 1280px) 1184px, 94vw" className="object-contain" />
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
