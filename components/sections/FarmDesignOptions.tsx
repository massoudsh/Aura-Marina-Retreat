import { farmDesign, farmSchemeCriteria, farmSchemes } from '@/src/pages/farm.content';
import type { Locale } from '@/types';

export default function FarmDesignOptions({ locale }: { locale: Locale }) {
  const number = new Intl.NumberFormat(locale);
  const scoreLabel = (score: number) => farmDesign.scoreLabel[locale].replace('{n}', number.format(score));

  return (
    <section id="farm-design" aria-labelledby="farm-design-title" className="scroll-mt-24 bg-linen py-16 text-soul lg:py-24">
      <div className="container-site">
        <p className="section-label mb-3">{farmDesign.label[locale]}</p>
        <h2 id="farm-design-title" className="mb-4 max-w-3xl font-display text-display-md font-light">
          {farmDesign.title[locale]}
        </h2>
        <p className="mb-10 max-w-3xl text-soul/80">{farmDesign.intro[locale]}</p>

        <div className="mb-12 overflow-x-auto rounded-xl border border-soul/15">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <caption className="sr-only">{farmDesign.tableCaption[locale]}</caption>
            <thead>
              <tr className="bg-[#f6f3ea]">
                <th scope="col" className="p-4 text-start align-bottom font-medium">{farmDesign.schemeColumn[locale]}</th>
                {farmSchemes.map((scheme) => (
                  <th key={scheme.id} scope="col" className="p-4 text-start align-bottom font-normal">
                    <span className="block font-display text-lg leading-snug">{scheme.title[locale]}</span>
                    <span className="mt-1 block text-xs text-soul/70">{scheme.region[locale]}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {farmSchemeCriteria.map((criterion) => (
                <tr key={criterion.id} className="border-t border-soul/10">
                  <th scope="row" className="p-4 text-start font-normal text-soul/85">{criterion.label[locale]}</th>
                  {farmSchemes.map((scheme) => (
                    <td key={scheme.id} className="p-4">
                      <span role="img" aria-label={scoreLabel(scheme.scores[criterion.id])} className="inline-flex items-center gap-1">
                        {Array.from({ length: 5 }, (_, dot) => (
                          <span key={dot} aria-hidden="true" className={`size-2.5 rounded-full ${dot < scheme.scores[criterion.id] ? 'bg-soul' : 'bg-soul/20'}`} />
                        ))}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="mb-12 grid gap-6 md:grid-cols-2">
          {farmSchemes.map((scheme) => (
            <li key={scheme.id} className="rounded-xl border border-soul/15 bg-[#f6f3ea] p-6">
              <p className="section-label mb-2 text-soul/70">{scheme.region[locale]}</p>
              <h3 className="mb-2 max-w-none font-display text-2xl">{scheme.title[locale]}</h3>
              <p className="mb-4 leading-relaxed text-soul/80">{scheme.summary[locale]}</p>
              <dl className="grid gap-1 text-sm">
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-medium">{farmDesign.borrowLabel[locale]}:</dt>
                  <dd className="text-soul/80">{scheme.borrow[locale]}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-medium">{farmDesign.leaveLabel[locale]}:</dt>
                  <dd className="text-soul/80">{scheme.leave[locale]}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>

        <div className="rounded-xl bg-soul p-6 text-linen sm:p-8 lg:p-10">
          <p className="section-label mb-3 text-gold">{farmDesign.chosenLabel[locale]}</p>
          <h3 className="mb-3 max-w-none font-display text-3xl font-light text-linen">{farmDesign.chosenTitle[locale]}</h3>
          <p className="max-w-3xl leading-relaxed text-linen/90">{farmDesign.chosenBody[locale]}</p>
        </div>
      </div>
    </section>
  );
}
