import Image from 'next/image';
import { aloeSteps, gardenQuarters, orchardMix, plantsCopy as copy } from '@/src/pages/farm-plants.content';
import type { Locale } from '@/types';

const orchardColors = ['bg-[#864735]', 'bg-[#526247]', 'bg-[#718052]', 'bg-[#c69644]', 'bg-[#b57c68]'];

export default function FarmPlants({ locale }: { locale: Locale }) {
  const number = new Intl.NumberFormat(locale);
  const total = orchardMix.reduce((sum, tree) => sum + tree.count, 0);

  return (
    <section id="farm-plants" aria-labelledby="farm-plants-title" className="scroll-mt-28 border-y border-soul/10 bg-[#f0ede3] py-16 lg:py-24">
      <div className="container-site">
        <p className="section-label mb-3 text-soul/75">{copy.label[locale]}</p>
        <h2 id="farm-plants-title" className="mb-4 max-w-none font-display text-display-md font-light">{copy.title[locale]}</h2>
        <p className="mb-9 max-w-2xl leading-relaxed text-soul/80">{copy.intro[locale]}</p>

        <article className="mb-6 rounded-xl bg-soul p-5 text-linen sm:p-8">
          <h3 className="mb-3 max-w-none font-display text-3xl font-light text-linen">{copy.aloeTitle[locale]}</h3>
          <p className="mb-6 max-w-3xl leading-relaxed text-linen/90">{copy.aloeIntro[locale]}</p>
          <ol className="grid gap-3 md:grid-cols-3">
            {aloeSteps.map(({ title, detail }) => (
              <li key={title.en} className="rounded-lg border border-linen/20 bg-linen/5 p-4">
                <h4 className="mb-2 text-base font-semibold text-linen">{title[locale]}</h4>
                <p className="text-sm leading-relaxed text-linen/90">{detail[locale]}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm leading-relaxed text-linen/85">{copy.aloeNote[locale]}</p>
        </article>

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="overflow-hidden rounded-xl border border-soul/15 bg-linen">
            <Image src="/assets/images/farm-zone-orchard.webp" alt="" width={900} height={600} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[3/1] w-full object-cover" />
            <div className="p-5 sm:p-6">
              <h3 className="mb-3 max-w-none font-display text-3xl font-light">{copy.orchardTitle[locale]}</h3>
              <p className="mb-5 text-sm leading-relaxed text-soul/80">{copy.orchardNote[locale]}</p>
              <div aria-hidden="true" className="mb-4 flex h-4 gap-0.5 overflow-hidden rounded-full">
                {orchardMix.map(({ id, count }, index) => <span key={id} className={orchardColors[index]} style={{ width: `${count / total * 100}%` }} />)}
              </div>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {orchardMix.map(({ id, count, name }, index) => (
                  <li key={id} className="flex items-center gap-2 text-sm">
                    <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${orchardColors[index]}`} />
                    <span>{name[locale]} <bdi className="font-semibold tabular-nums">{number.format(count)}</bdi></span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="overflow-hidden rounded-xl border border-soul/15 bg-linen">
            <Image src="/assets/images/farm-zone-garden.webp" alt="" width={900} height={600} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[3/1] w-full object-cover" />
            <div className="p-5 sm:p-6">
              <h3 className="mb-3 max-w-none font-display text-3xl font-light">{copy.bedsTitle[locale]}</h3>
              <p className="mb-5 text-sm leading-relaxed text-soul/80">{copy.bedsNote[locale]}</p>
              <ul className="grid grid-cols-2 gap-2">
                {gardenQuarters.map(({ title, detail }) => (
                  <li key={title.en} className="rounded-lg border border-soul/15 bg-[#eceee3] p-3">
                    <div aria-hidden="true" className="mb-2 grid max-w-20 grid-cols-4 gap-1">
                      {[0, 1, 2, 3].map((bed) => <span key={bed} className="h-2 rounded-sm bg-[#718052]" />)}
                    </div>
                    <h4 className="text-sm font-semibold">{title[locale]}</h4>
                    <p className="text-sm leading-relaxed text-soul/80">{detail[locale]}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-soul/80">{copy.habitat[locale]}</p>
            </div>
          </article>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-soul/80">{copy.photoNote[locale]}</p>
        <a href="#farm-phase-1" className="mt-2 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{copy.planLink[locale]}</a>
      </div>
    </section>
  );
}
