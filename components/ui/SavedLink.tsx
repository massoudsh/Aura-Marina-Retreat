'use client';

import Link from 'next/link';
import { t } from '@/lib/utils';
import { useSaved } from '@/src/lib/useSaved';
import type { Locale } from '@/types';

const SAVED_HREF: Record<Locale, string> = {
  en: '/en/saved',
  es: '/es/guardados',
  fa: '/fa/ذخیره-شده',
};

export default function SavedLink({ locale }: { locale: Locale }) {
  const { ids, ready } = useSaved();

  return (
    <Link
      href={SAVED_HREF[locale]}
      className="inline-flex items-center gap-2 font-body text-caption text-sage hover:text-soul transition-colors duration-150"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M12 20.5s-7.5-4.6-7.5-9.6A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 7.5 3.5c0 5-7.5 9.6-7.5 9.6Z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="hidden xl:inline">
        {t(locale, { en: 'Saved', es: 'Guardados', fa: 'ذخیره‌ها' })}
      </span>
      {ready && ids.length > 0 && (
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1.5 font-body text-[10px] text-soul tabular-nums">
          {ids.length}
        </span>
      )}
    </Link>
  );
}
