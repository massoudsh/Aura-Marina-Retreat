import FarmPhaseOnePlan from '@/components/sections/FarmPhaseOnePlan';
import {
  farmPhaseCopy,
  farmPhaseOneCallouts,
  farmPhaseOneChecks,
  farmPhaseOneCopy,
  farmPhaseOneItemCount,
  farmPhaseOneRules,
  farmPhaseOneStats,
  farmPhaseOneSystems,
  farmPhaseStatusLabel,
  farmPhases,
} from '@/src/pages/farm.content';
import type { Locale } from '@/types';

export default function FarmPhases({ locale }: { locale: Locale }) {
  const copy = farmPhaseOneCopy;
  const number = new Intl.NumberFormat(locale);
  const zero = locale === 'fa' ? '۰' : '0';
  const phaseNumber = (value: string) => number.format(Number(value)).padStart(2, zero);

  return (
    <section id="farm-phases" aria-labelledby="farm-phases-title" className="scroll-mt-24 bg-soul py-16 text-linen lg:py-24">
      <div className="container-site">
        <p className="section-label mb-3 text-gold">{farmPhaseCopy.label[locale]}</p>
        <h2 id="farm-phases-title" className="mb-4 max-w-3xl font-display text-display-md font-light text-inherit">
          {farmPhaseCopy.title[locale]}
        </h2>
        <p className="mb-10 max-w-3xl leading-relaxed text-linen/80">{farmPhaseCopy.intro[locale]}</p>

        <ol className="grid gap-5 lg:grid-cols-3">
          {farmPhases.map((phase) => (
            <li
              key={phase.id}
              data-phase={phase.id}
              data-status={phase.status}
              className={`flex flex-col rounded-xl border p-6 ${
                phase.status === 'now' ? 'border-gold/60 bg-linen/[0.08]' : 'border-linen/15 bg-linen/[0.04]'
              }`}
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <span aria-hidden="true" className="font-display text-4xl font-light leading-none text-gold">
                  {phaseNumber(phase.number)}
                </span>
                <span
                  className={`rounded-full border px-3 py-1 text-[11px] uppercase tracking-wide ${
                    phase.status === 'now'
                      ? 'border-gold/70 text-gold'
                      : phase.status === 'next'
                        ? 'border-linen/35 text-linen/85'
                        : 'border-dashed border-linen/40 text-linen/75'
                  }`}
                >
                  {farmPhaseStatusLabel[phase.status][locale]}
                </span>
              </div>
              <p className="mb-3 text-xs uppercase tracking-wide text-linen/60">{phase.window[locale]}</p>
              <h3 className="mb-3 max-w-none font-display text-2xl leading-snug text-inherit">{phase.title[locale]}</h3>
              <p className="mb-5 leading-relaxed text-linen/80">{phase.summary[locale]}</p>
              <p className="section-label mb-2 text-linen/55">{farmPhaseCopy.scopeLabel[locale]}</p>
              <ul className="mb-5 grid gap-3">
                {phase.scope.map((item) => (
                  <li key={item.title.en} className="border-s-2 border-gold/40 ps-3">
                    <p className="mb-0.5 text-sm font-medium text-linen">{item.title[locale]}</p>
                    <p className="text-sm leading-relaxed text-linen/70">{item.detail[locale]}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-auto rounded-lg border border-linen/15 bg-soul/50 p-4">
                <p className="section-label mb-1.5 text-gold/90">{farmPhaseCopy.gateLabel[locale]}</p>
                <p className="text-sm leading-relaxed text-linen/80">{phase.gate[locale]}</p>
                {phase.status === 'now' && (
                  <a href="#farm-phase-1" className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-gold underline underline-offset-4">
                    {farmPhaseCopy.dossierLink[locale]}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>

        <article
          id="farm-phase-1"
          aria-labelledby="farm-phase-1-title"
          className="mt-12 scroll-mt-24 rounded-2xl bg-linen p-5 text-soul sm:p-8 lg:p-12"
        >
          <p className="section-label mb-3 text-soul/60">{copy.kicker[locale]}</p>
          <h3 id="farm-phase-1-title" className="mb-4 max-w-3xl font-display text-3xl font-light leading-tight sm:text-4xl">
            {copy.title[locale]}
          </h3>
          <p className="max-w-3xl leading-relaxed text-soul/80">{copy.intro[locale]}</p>

          <dl className="my-8 grid grid-cols-2 gap-x-4 gap-y-6 border-y border-soul/15 py-6 lg:grid-cols-4">
            {farmPhaseOneStats.map((stat) => (
              <div key={stat.value.en} className="flex flex-col-reverse gap-1">
                <dt className="text-sm leading-relaxed text-soul/70">{stat.label[locale]}</dt>
                <dd className="font-display text-3xl font-light leading-none tabular-nums">{stat.value[locale]}</dd>
              </div>
            ))}
          </dl>

          <figure className="mb-10">
            <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="section-label text-soul/55">{copy.planKicker[locale]}</span>
              <h4 className="font-display text-2xl font-light">{copy.drawingTitle[locale]}</h4>
            </div>
            <div className="overflow-hidden rounded-xl border border-soul/15 bg-[#FAF7F0] p-2 sm:p-4">
              <FarmPhaseOnePlan locale={locale} />
            </div>
            <figcaption className="mt-3 max-w-4xl text-sm leading-relaxed text-soul/70">{copy.drawingNote[locale]}</figcaption>
          </figure>

          <div data-block="callouts" className="mb-12">
            <h4 className="mb-4 font-display text-2xl font-light">{copy.calloutsTitle[locale]}</h4>
            <ol className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {farmPhaseOneCallouts.map(({ id, ref, label }) => (
                <li key={id} className="flex items-start gap-3 text-sm leading-snug">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-soul bg-gold text-xs font-semibold tabular-nums text-soul"
                  >
                    {number.format(id)}
                  </span>
                  <span>
                    <bdi className="me-1.5 rounded-sm border border-soul/20 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-soul/75">{ref}</bdi>
                    {label[locale]}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div data-block="schedule" className="mb-12">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
              <div>
                <p className="section-label mb-2 text-soul/55">
                  {copy.systemLabel[locale]} · {number.format(farmPhaseOneSystems.length)}
                </p>
                <h4 className="font-display text-3xl font-light leading-none">{copy.scheduleTitle[locale]}</h4>
              </div>
              <bdi className="rounded-full border border-soul/20 px-4 py-1.5 text-sm font-medium tabular-nums">
                {number.format(farmPhaseOneItemCount)} {copy.itemLabel[locale]}
              </bdi>
            </div>
            <p className="mb-8 max-w-3xl text-sm leading-relaxed text-soul/70">{copy.scheduleNote[locale]}</p>

            <div className="grid gap-8">
              {farmPhaseOneSystems.map((system) => (
                <section key={system.id} data-system={system.id} aria-labelledby={`farm-system-${system.id}`} className="overflow-hidden rounded-xl border border-soul/15">
                  <div className="border-b border-soul/15 bg-[#eeebdf] px-4 py-4 sm:px-5">
                    <div className="mb-1 flex items-center gap-3">
                      <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-md bg-soul text-sm font-semibold text-linen">
                        {system.letter}
                      </span>
                      <h5 id={`farm-system-${system.id}`} className="max-w-none font-display text-2xl font-light leading-none">{system.title[locale]}</h5>
                      <bdi className="ms-auto text-xs tabular-nums text-soul/60">
                        {number.format(system.items.length)} {copy.itemLabel[locale]}
                      </bdi>
                    </div>
                    <p className="text-sm leading-relaxed text-soul/70">{system.note[locale]}</p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[38rem] border-collapse text-start text-sm">
                      <caption className="sr-only">{system.title[locale]}</caption>
                      <thead>
                        <tr className="border-b border-soul/15 text-[11px] uppercase tracking-wide text-soul/55">
                          <th scope="col" className="w-14 px-4 py-2 text-start font-medium sm:px-5">{copy.codeLabel[locale]}</th>
                          <th scope="col" className="w-52 px-2 py-2 text-start font-medium">{copy.itemLabel[locale]}</th>
                          <th scope="col" className="px-2 py-2 text-start font-medium">{copy.specLabel[locale]}</th>
                          <th scope="col" className="w-28 px-4 py-2 text-start font-medium sm:px-5">{copy.qtyLabel[locale]}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {system.items.map((item) => (
                          <tr key={item.code} data-equipment={item.code} className="border-b border-soul/10 last:border-b-0">
                            <td className="px-4 py-3 align-top font-medium tabular-nums text-soul/70 sm:px-5">
                              <bdi>{item.code}</bdi>
                            </td>
                            <th scope="row" className="px-2 py-3 text-start align-top font-medium">{item.name[locale]}</th>
                            <td className="px-2 py-3 align-top leading-relaxed text-soul/75">{item.spec[locale]}</td>
                            <td className="whitespace-nowrap px-4 py-3 align-top tabular-nums sm:px-5">
                              <bdi>{item.qty[locale]}</bdi>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ))}
            </div>
          </div>

          <div className="mb-12 grid gap-8 lg:grid-cols-2">
            <div data-block="contingent" className="rounded-xl border border-dashed border-soul/30 bg-[#f6f3ea] p-5 sm:p-6">
              <h4 className="mb-2 font-display text-2xl font-light leading-snug">{copy.contingentTitle[locale]}</h4>
              <p className="mb-5 text-sm leading-relaxed text-soul/70">{copy.contingentIntro[locale]}</p>
              <ul className="grid gap-4">
                {farmPhaseOneRules.map((rule) => (
                  <li key={rule.title.en} className="border-s-2 border-dashed border-soul/35 ps-3">
                    <p className="mb-0.5 text-sm font-medium">{rule.title[locale]}</p>
                    <p className="text-sm leading-relaxed text-soul/75">{rule.detail[locale]}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div data-block="excluded" className="rounded-xl border border-soul/15 bg-[#eeebdf] p-5 sm:p-6">
              <h4 className="mb-3 font-display text-2xl font-light leading-snug">{copy.notIncludedTitle[locale]}</h4>
              <p className="leading-relaxed text-soul/80">{copy.notIncluded[locale]}</p>
            </div>
          </div>

          <div data-block="checks" className="rounded-xl border border-soul/15 bg-soul p-5 text-linen sm:p-8">
            <p className="section-label mb-2 text-gold">{farmPhaseCopy.gateLabel[locale]}</p>
            <h4 className="mb-2 font-display text-2xl font-light leading-snug text-inherit sm:text-3xl">{copy.checksTitle[locale]}</h4>
            <p className="mb-6 max-w-3xl text-sm leading-relaxed text-linen/75">{copy.checksIntro[locale]}</p>
            <ol className="grid gap-3 sm:grid-cols-2">
              {farmPhaseOneChecks.map((check, index) => (
                <li key={check.en} className="flex items-start gap-3 rounded-lg border border-linen/15 bg-linen/[0.05] p-4">
                  <span
                    aria-hidden="true"
                    className="flex size-7 shrink-0 items-center justify-center rounded-full border border-gold/60 text-xs font-medium tabular-nums text-gold"
                  >
                    {number.format(index + 1)}
                  </span>
                  <span className="text-sm leading-relaxed text-linen/85">{check[locale]}</span>
                </li>
              ))}
            </ol>
          </div>
        </article>
      </div>
    </section>
  );
}
