'use client';

import { t } from '@/lib/utils';
import { useSaved } from '@/src/lib/useSaved';
import type { Locale } from '@/types';

interface SaveButtonProps {
  id: string;
  locale: Locale;
  /** `solid` for light surfaces, `ghost` for images and dark sections. */
  tone?: 'solid' | 'ghost';
}

export default function SaveButton({ id, locale, tone = 'solid' }: SaveButtonProps) {
  const { isSaved, toggle, ready } = useSaved();
  const saved = ready && isSaved(id);

  const label = saved
    ? t(locale, { en: 'Saved', es: 'Guardado', fa: 'ذخیره شد' })
    : t(locale, { en: 'Save for later', es: 'Guardar para después', fa: 'ذخیره برای بعد' });

  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      aria-pressed={saved}
      aria-label={label}
      title={label}
      className={`inline-flex items-center gap-2 rounded-pill border px-4 py-2 font-body text-caption transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2 ${
        tone === 'ghost'
          ? saved
            ? 'border-gold bg-soul/60 text-gold'
            : 'border-linen/40 bg-soul/30 text-linen hover:border-linen'
          : saved
            ? 'border-gold bg-gold/10 text-soul'
            : 'border-soul/20 text-soul/70 hover:border-soul/50'
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill={saved ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden
      >
        <path d="M12 20.5s-7.5-4.6-7.5-9.6A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 7.5 3.5c0 5-7.5 9.6-7.5 9.6Z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>{label}</span>
    </button>
  );
}
