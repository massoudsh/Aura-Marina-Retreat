import { render, screen, within } from '@testing-library/react';
import FarmPlants from '@/components/sections/FarmPlants';
import { plantsCopy } from '@/src/pages/farm-plants.content';
import { orchardGroups, orchardMix, orchardTreeCount } from '@/src/pages/farm-orchard.content';
import { farmPhaseOneSystems } from '@/src/pages/farm.content';

it('shows a three-step aloe trial and links to the Phase 1 plan', () => {
  render(<FarmPlants locale="en" />);
  const section = screen.getByRole('region', { name: plantsCopy.title.en });
  expect(section).toHaveAttribute('id', 'farm-plants');
  const trial = screen.getByRole('heading', { name: plantsCopy.aloeTitle.en }).closest('article')!;
  expect(within(trial).getAllByRole('listitem')).toHaveLength(3);
  expect(trial).toHaveTextContent(plantsCopy.aloeNote.en);
  expect(within(section).getByRole('link', { name: plantsCopy.planLink.en })).toHaveAttribute('href', '#farm-phase-1');
});

it('keeps the orchard mix aligned with the Phase 1 tree schedule', () => {
  const schedule = farmPhaseOneSystems.flatMap(({ items }) => items).find(({ code }) => code === 'D1');
  expect(orchardTreeCount).toBe(60);
  expect(orchardGroups.map(({ count }) => count)).toEqual([33, 27]);
  expect(new Set(orchardMix.map(({ id }) => id)).size).toBe(14);
  for (const { name, count } of orchardMix) expect(schedule?.spec.en.toLowerCase()).toContain(`${name.en.toLowerCase()} ${count}`);
});

it.each(['fa', 'es'] as const)('shows localized planting details and all four crop groups in %s', (locale) => {
  render(<FarmPlants locale={locale} />);
  expect(screen.getByRole('heading', { name: plantsCopy.aloeTitle[locale] })).toBeInTheDocument();
  expect(screen.getByText(plantsCopy.photoNote[locale])).toBeInTheDocument();
  const garden = screen.getByRole('heading', { name: plantsCopy.bedsTitle[locale] }).closest('article')!;
  expect(within(garden).getAllByRole('listitem')).toHaveLength(4);
  const citrus = screen.getByRole('region', { name: orchardGroups[0].title[locale] });
  const other = screen.getByRole('region', { name: orchardGroups[1].title[locale] });
  expect(within(citrus).getAllByRole('listitem')).toHaveLength(5);
  expect(within(other).getAllByRole('listitem')).toHaveLength(9);
  expect(citrus.textContent).toContain(new Intl.NumberFormat(locale, { style: 'percent' }).format(0.55));
  for (const id of ['sweet-cherry', 'sour-cherry', 'hawthorn']) {
    expect(within(other).getByText(orchardMix.find((tree) => tree.id === id)!.name[locale])).toBeInTheDocument();
  }
});
