import type { Locale } from '@/types';

export interface CatalogItem {
  id: string;
  title: Record<Locale, string>;
  blurb: Record<Locale, string>;
  meta: Record<Locale, string>;
  href: Record<Locale, string>;
  image: string;
  priceEur?: number;
}

/** Bookable experiences that can be saved for later. */
export const CATALOG: CatalogItem[] = [
  {
    id: 'sunset-harmony',
    title: {
      en: 'Sunset Harmony — full day',
      es: 'Sunset Harmony — día completo',
      fa: 'هماهنگی غروب — روز کامل',
    },
    blurb: {
      en: 'Yoga at dawn, sommelier tasting, and a chef’s table lunch by the sea.',
      es: 'Yoga al amanecer, cata con sommelier y almuerzo del chef junto al mar.',
      fa: 'یوگا در سپیده‌دم، چشایی با سوملیه و ناهار سرآشپز در کنار دریا.',
    },
    meta: { en: 'Full day · 10 guests max', es: 'Día completo · máx. 10', fa: 'روز کامل · حداکثر ۱۰ نفر' },
    href: { en: '/en/experiences', es: '/es/experiencias', fa: '/fa/تجربه‌ها' },
    image: '/assets/images/day-journey.jpg',
    priceEur: 395,
  },
  {
    id: 'wine-workshop',
    title: {
      en: 'Bodega wine workshop',
      es: 'Taller de vino en la Bodega',
      fa: 'کارگاه شراب در شراب‌سازی',
    },
    blurb: {
      en: 'Three movements in the cellar where the wine is actually made.',
      es: 'Tres movimientos en la bodega donde se hace el vino.',
      fa: 'سه حرکت در زیرزمینی که شراب واقعاً ساخته می‌شود.',
    },
    meta: { en: '3.5 hours · 8 guests max', es: '3,5 horas · máx. 8', fa: '۳.۵ ساعت · حداکثر ۸ نفر' },
    href: { en: '/en/winery', es: '/es/bodega', fa: '/fa/شراب‌سازی' },
    image: '/assets/images/winery-cellar.svg',
    priceEur: 185,
  },
  {
    id: 'garden-walk',
    title: {
      en: 'Garden & beach walk',
      es: 'Paseo por el jardín y la playa',
      fa: 'پیاده‌روی باغ و ساحل',
    },
    blurb: {
      en: 'A slow guided walk from the botanical garden down to the shoreline.',
      es: 'Un paseo lento y guiado del jardín botánico a la orilla.',
      fa: 'پیاده‌رویی آهسته و راهنمایی‌شده از باغ گیاهی تا ساحل.',
    },
    meta: { en: '30–45 min · Included', es: '30–45 min · Incluido', fa: '۳۰ تا ۴۵ دقیقه · شامل' },
    href: { en: '/en/experiences', es: '/es/experiencias', fa: '/fa/تجربه‌ها' },
    image: '/assets/images/experiences-garden-walk.jpg',
  },
  {
    id: 'yacht-charter',
    title: {
      en: 'Private yacht charter',
      es: 'Alquiler privado de yate',
      fa: 'اجارهٔ قایق تفریحی خصوصی',
    },
    blurb: {
      en: 'Swimming coves, a sommelier-poured toast at anchor, and sunset from the water.',
      es: 'Calas para nadar, un brindis servido por el sommelier al ancla y atardecer desde el agua.',
      fa: 'خلیج‌های شنا، نان تستی که سوملیه در لنگرگاه می‌ریزد و غروب از روی آب.',
    },
    meta: { en: 'Half or full day · up to 8', es: 'Medio o día completo · hasta 8', fa: 'نیم‌روز یا تمام‌روز · تا ۸ نفر' },
    href: { en: '/en/experiences', es: '/es/experiencias', fa: '/fa/تجربه‌ها' },
    image: '/assets/images/experiences-yacht-charter.jpg',
    priceEur: 950,
  },
];

export const SAVED_STORAGE_KEY = 'hf:saved';
export const SAVED_EVENT = 'hf:saved-change';

export function getCatalogItem(id: string): CatalogItem | undefined {
  return CATALOG.find((item) => item.id === id);
}
