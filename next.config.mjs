import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./lib/i18n.ts');

// Keep pre-pivot links usable without advertising the old coastal packages.
const legacyPaths = {
  en: ['journey', 'experiences', 'dining', 'winery', 'about', 'saved', 'book/confirmation'],
  es: ['viaje', 'experiencias', 'cocina', 'bodega', 'nosotros', 'guardados', 'reservar/confirmacion'],
  fa: ['سفر', 'تجربه‌ها', 'غذا', 'شراب‌سازی', 'درباره-ما', 'ذخیره-شده', 'رزرو/تأیید'],
};
const farmRedirects = Object.entries(legacyPaths).flatMap(([locale, paths]) => {
  const anchors = ['#farm-day', '#farm-day', '#farm-day', '#farm-plan'];
  const canonicalPaths = legacyPaths.en;
  return paths.flatMap((path, index) => [...new Set([path, canonicalPaths[index]])].map((alias) => ({
    source: encodeURI(`/${locale}/${alias}`),
    destination: `/${locale}${anchors[index] ?? ''}`,
    permanent: false,
  })));
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Self-contained server bundle for the Docker runtime stage.
  output: 'standalone',
  webpack: (config) => {
    config.output.hashFunction = 'xxhash64';
    return config;
  },
  images: {
    formats: ['image/webp'],
    deviceSizes: [640, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  experimental: {
    optimizeCss: true,
  },
  async redirects() {
    return [
      { source: '/', destination: '/en', permanent: false },
      ...farmRedirects,
    ];
  },
};

export default withNextIntl(nextConfig);
