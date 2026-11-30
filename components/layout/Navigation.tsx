'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import SavedLink from '@/components/ui/SavedLink';
import { ui } from '@/src/components/ui.copy';
import { LOCALES, type Locale } from '@/types';

const ROUTES: Record<string, Record<Locale, string>> = {
  experiences: { en: '/en/experiences', es: '/es/experiencias', fa: '/fa/تجربه‌ها' },
  journey:     { en: '/en/journey',     es: '/es/viaje',        fa: '/fa/سفر' },
  dining:      { en: '/en/dining',      es: '/es/cocina',       fa: '/fa/غذا' },
  winery:      { en: '/en/winery',      es: '/es/bodega',       fa: '/fa/شراب‌سازی' },
  about:       { en: '/en/about',       es: '/es/nosotros',     fa: '/fa/درباره-ما' },
  book:        { en: '/en/book',        es: '/es/reservar',     fa: '/fa/رزرو' },
};

const NAV_LINKS = (locale: Locale) => {
  const n = ui.nav[locale];
  return [
    { label: n.experience, href: ROUTES.experiences[locale] },
    { label: n.journey,    href: ROUTES.journey[locale] },
    { label: n.dining,     href: ROUTES.dining[locale] },
    { label: n.winery,     href: ROUTES.winery[locale] },
    { label: n.about,      href: ROUTES.about[locale] },
  ];
};

export default function Navigation({ locale }: { locale: Locale }) {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const pathname = usePathname() ?? '';
  const nav      = ui.nav[locale];

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const bookHref = ROUTES.book[locale];

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-sticky transition-all duration-300 ease-brand',
          scrolled ? 'bg-linen/95 backdrop-blur-sm shadow-subtle' : 'bg-transparent'
        )}
      >
        <nav className="container-site h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-3 text-soul hover:text-gold transition-colors duration-150">
            <Image src="/flowhaven-mark.svg" alt="" width={32} height={32} className="rounded-full" priority />
            <span className="font-display text-xl font-light tracking-wider">Heaven Flow</span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS(locale).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'font-body text-caption font-medium uppercase tracking-[0.12em] transition-colors duration-150',
                    pathname === item.href || pathname.startsWith(`${item.href}/`) ? 'text-gold' : 'text-soul hover:text-gold'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right: Lang toggle + CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <SavedLink locale={locale} />
            <LocaleSwitcher locale={locale} />
            <Link href={bookHref} className="btn btn-primary py-2.5 px-6 text-xs">
              {nav.book}
            </Link>
          </div>

          {/* Mobile burger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-3 rounded-full hover:bg-soul/5 transition-colors"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-label={ui.accessibility[locale].menuOpen}
          >
            <span className="w-6 h-px bg-soul block" />
            <span className="w-6 h-px bg-soul block" />
            <span className="w-4 h-px bg-soul block" />
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-modal bg-soul flex flex-col animate-fade-in">
          <div className="container-site h-20 flex items-center justify-between">
            <div className="flex items-center gap-3 text-linen">
              <Image src="/flowhaven-mark.svg" alt="" width={32} height={32} className="rounded-full" priority />
              <span className="font-display text-xl font-light">Heaven Flow</span>
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              className="text-linen/80 hover:text-linen hover:bg-linen/10 rounded-full p-2 text-3xl leading-none transition-colors"
              aria-label={ui.accessibility[locale].menuClose}
            >
              ×
            </button>
          </div>
          <ul className="flex flex-col gap-8 px-6 py-12 flex-1">
            {NAV_LINKS(locale).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-4xl text-linen font-light hover:text-gold transition-colors duration-150"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="container-site pb-12 flex items-center gap-6">
            <Link href={bookHref} onClick={() => setMenuOpen(false)} className="btn btn-primary flex-1 justify-center">
              {nav.book}
            </Link>
            <SavedLink locale={locale} />
            <LocaleSwitcher locale={locale} />
          </div>
        </div>
      )}

      {/* Mobile sticky book bar (hidden on /book) */}
      {!pathname.includes('/book') && !pathname.includes('/رزرو') && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-sticky bg-linen border-t border-gold/20 p-4">
          <Link href={bookHref} className="btn btn-primary w-full justify-center">
            {nav.book}
          </Link>
        </div>
      )}
    </>
  );
}

function LocaleSwitcher({ locale }: { locale: Locale }) {
  return (
    <div className="flex items-center gap-3">
      {LOCALES.map((code) => (
        <Link
          key={code}
          href={`/${code}`}
          hrefLang={code}
          aria-current={code === locale ? 'true' : undefined}
          className={cn(
            'font-body text-caption uppercase tracking-widest transition-colors duration-150',
            code === locale ? 'text-gold' : 'text-sage hover:text-soul'
          )}
        >
          {code.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
