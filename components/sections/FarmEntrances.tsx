import { farmAccess, farmGates, farmInputs } from '@/src/pages/farm.content';
import type { Locale } from '@/types';

export default function FarmEntrances({ locale }: { locale: Locale }) {
  const number = new Intl.NumberFormat(locale);

  return (
    <section id="farm-access" aria-labelledby="farm-access-title" className="scroll-mt-24 bg-[#eeebdf] py-16 lg:py-24">
      <div className="container-site">
        <p className="section-label mb-3">{farmAccess.label[locale]}</p>
        <h2 id="farm-access-title" className="mb-4 max-w-3xl font-display text-display-md font-light">
          {farmAccess.title[locale]}
        </h2>
        <p className="mb-10 max-w-3xl text-soul/80">{farmAccess.intro[locale]}</p>

        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 id="farm-gates-title" className="mb-4 font-display text-3xl font-light">{farmAccess.gatesTitle[locale]}</h3>
            <ol aria-labelledby="farm-gates-title" className="grid gap-4">
              {farmGates.map((gate, index) => (
                <li key={gate.id} className="rounded-lg border border-soul/15 bg-linen p-5">
                  <div className="mb-1 flex items-start gap-3">
                    <span aria-hidden="true" className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-soul text-xs tabular-nums text-white">
                      {number.format(index + 1)}
                    </span>
                    <h4 className="max-w-none font-display text-xl">{gate.title[locale]}</h4>
                  </div>
                  <p className="ps-10 leading-relaxed text-soul/80">{gate.detail[locale]}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 id="farm-inputs-title" className="mb-4 font-display text-3xl font-light">{farmAccess.inputsTitle[locale]}</h3>
            <ul aria-labelledby="farm-inputs-title" className="grid gap-3">
              {farmInputs.map((input) => (
                <li key={input.title.en} className="flex gap-3 rounded-md bg-linen px-4 py-3">
                  <span aria-hidden="true" className="mt-0.5 shrink-0 font-medium text-soul/70">✓</span>
                  <div>
                    <p className="font-medium">{input.title[locale]}</p>
                    <p className="leading-relaxed text-soul/80">{input.detail[locale]}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-soul/70">{farmAccess.inputsNote[locale]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
