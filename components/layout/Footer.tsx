import Link from 'next/link';
import { farmCopy, farmLinks } from '@/src/pages/farm.content';
import type { Locale } from '@/types';

export default function Footer({ locale }: { locale: Locale }) {
  const { home, book } = farmLinks[locale];
  return (
    <footer className="border-t border-soul/10 bg-[#eeebdf]">
      <div className="container-site flex flex-wrap items-center justify-between gap-6 py-10">
        <div>
          <Link href={home} className="font-display text-2xl">Heaven Flow</Link>
          <p className="mt-2 text-sm text-soul/80">{farmCopy.status[locale]}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6">
          <li><Link href={`${home}#farm-plan`} className="inline-flex min-h-11 items-center underline">{farmCopy.plan[locale]}</Link></li>
          <li><Link href={`${home}#farm-day`} className="inline-flex min-h-11 items-center underline">{farmCopy.day[locale]}</Link></li>
          <li><Link href={`${home}#farm-phases`} className="inline-flex min-h-11 items-center underline">{farmCopy.phases[locale]}</Link></li>
          <li><Link href={book} className="inline-flex min-h-11 items-center underline">{farmCopy.enquiry[locale]}</Link></li>
        </ul>
      </div>
    </footer>
  );
}
