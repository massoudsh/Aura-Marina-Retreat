'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { farmAccess, farmCopy, farmDesign, farmLinks, farmPlay } from '@/src/pages/farm.content';
import { LOCALES, type Locale } from '@/types';

export default function Navigation({ locale }: { locale: Locale }) {
  const { home, book } = farmLinks[locale];
  const pathname = usePathname() ?? '';
  const onEnquiry = pathname === book || pathname === encodeURI(book);
  const sections = [
    { id: 'farm-map', label: locale === 'fa' ? 'نقشهٔ سه‌بعدی' : locale === 'es' ? 'Mapa 3D' : '3D map', wide: false },
    { id: 'farm-design', label: farmDesign.nav[locale], wide: true },
    { id: 'farm-play', label: farmPlay.nav[locale], wide: false },
    { id: 'farm-plan', label: farmCopy.plan[locale], wide: false },
    { id: 'farm-day', label: farmCopy.day[locale], wide: false },
    { id: 'farm-phases', label: farmCopy.phases[locale], wide: false },
    { id: 'farm-access', label: farmAccess.nav[locale], wide: true },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-sticky border-b border-soul/10 bg-linen/95 backdrop-blur-sm">
      <nav className="container-site flex min-h-20 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2">
        <Link href={home} className="flex min-h-11 items-center gap-2 text-soul">
          <Image src="/flowhaven-mark.svg" alt="" width={32} height={32} className="rounded-full" />
          <span className="font-display text-xl">Heaven Flow</span>
        </Link>
        <ul className="hidden items-center gap-4 lg:flex">
          {sections.map(({ id, label, wide }) => (
            <li key={id} className={wide ? 'hidden xl:block' : undefined}>
              <Link href={`${home}#${id}`} className="inline-flex min-h-11 items-center text-sm hover:underline">{label}</Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 sm:gap-4">
          <ul className="flex" aria-label={locale === 'fa' ? 'زبان' : locale === 'es' ? 'Idioma' : 'Language'}>
            {LOCALES.map((code) => (
              <li key={code}>
                <Link href={farmLinks[code][onEnquiry ? 'book' : 'home']} hrefLang={code} lang={code} aria-current={code === locale ? 'true' : undefined} className={`inline-flex min-h-11 min-w-11 items-center justify-center text-xs ${code === locale ? 'font-medium underline' : 'text-soul/75 hover:underline'}`}>
                  {code.toUpperCase()}
                </Link>
              </li>
            ))}
          </ul>
          {!onEnquiry && <Link href={book} className="btn btn-primary hidden min-h-11 px-4 py-2 sm:inline-flex">{farmCopy.enquiry[locale]}</Link>}
        </div>
      </nav>
    </header>
  );
}
