import { render, screen, within } from '@testing-library/react';
import FarmPhases from '@/components/sections/FarmPhases';
import {
  farmPhaseCopy,
  farmPhaseOneCallouts,
  farmPhaseOneChecks,
  farmPhaseOneCopy,
  farmPhaseOneItemCount,
  farmPhaseOneRules,
  farmPhaseOneSystems,
  farmPhases,
} from '@/src/pages/farm.content';

it('lays the farm out in three gated phases on the menu anchor', () => {
  const { container } = render(<FarmPhases locale="en" />);

  const section = container.querySelector('section#farm-phases');
  expect(section).not.toBeNull();
  expect(screen.getByRole('heading', { level: 2, name: farmPhaseCopy.title.en })).toBeInTheDocument();

  const cards = Array.from(container.querySelectorAll('[data-phase]'));
  expect(cards).toHaveLength(3);
  expect(cards.map((card) => card.getAttribute('data-phase'))).toEqual(['phase-1', 'phase-2', 'phase-3']);
  expect(cards.map((card) => card.getAttribute('data-status'))).toEqual(['now', 'next', 'conditional']);
  for (const [index, phase] of farmPhases.entries()) {
    expect(cards[index]).toHaveTextContent(phase.title.en);
    expect(cards[index]).toHaveTextContent(phase.gate.en);
  }
  expect(within(cards[0] as HTMLElement).getByRole('link', { name: farmPhaseCopy.dossierLink.en })).toHaveAttribute('href', '#farm-phase-1');
});

it('gives Phase 1 a full dossier: drawing, callout key, 36 lines of equipment, rules and gate checks', () => {
  const { container } = render(<FarmPhases locale="en" />);

  const dossier = screen.getByRole('article', { name: farmPhaseOneCopy.title.en });
  expect(dossier).toHaveAttribute('id', 'farm-phase-1');
  expect(within(dossier).getByRole('heading', { level: 4, name: farmPhaseOneCopy.drawingTitle.en })).toBeInTheDocument();

  const plan = screen.getByTestId('farm-phase-one-plan');
  expect(plan).toHaveAttribute('viewBox', '0 0 1120 730');
  expect(plan).toHaveAttribute('role', 'img');
  expect(plan.querySelectorAll('[data-callout]')).toHaveLength(farmPhaseOneCallouts.length);
  expect(plan.querySelectorAll('[data-tree]')).toHaveLength(60);
  expect(plan.querySelectorAll('[data-bed]')).toHaveLength(16);
  expect(plan.querySelectorAll('[data-zone]')).toHaveLength(8);
  expect(plan.querySelectorAll('[data-structure]')).toHaveLength(23);

  const key = dossier.querySelector('[data-block="callouts"]');
  expect(key).not.toBeNull();
  expect(within(key as HTMLElement).getAllByRole('listitem')).toHaveLength(15);
  for (const callout of farmPhaseOneCallouts) {
    expect(key).toHaveTextContent(callout.label.en);
  }

  const systems = Array.from(dossier.querySelectorAll('[data-system]'));
  expect(systems).toHaveLength(farmPhaseOneSystems.length);
  expect(systems).toHaveLength(6);
  expect(dossier.querySelectorAll('[data-equipment]')).toHaveLength(farmPhaseOneItemCount);
  expect(farmPhaseOneItemCount).toBe(36);
  for (const [index, system] of farmPhaseOneSystems.entries()) {
    expect(systems[index]).toHaveTextContent(system.title.en);
    for (const item of system.items) {
      expect(within(dossier).getAllByText(item.name.en).length).toBeGreaterThanOrEqual(1);
    }
  }

  const rules = dossier.querySelector('[data-block="contingent"]');
  expect(rules).not.toBeNull();
  expect(within(rules as HTMLElement).getAllByRole('listitem')).toHaveLength(farmPhaseOneRules.length);
  for (const rule of farmPhaseOneRules) {
    expect(rules).toHaveTextContent(rule.title.en);
  }

  const checks = dossier.querySelector('[data-block="checks"]');
  expect(checks).not.toBeNull();
  expect(within(checks as HTMLElement).getAllByRole('listitem')).toHaveLength(farmPhaseOneChecks.length);
  for (const check of farmPhaseOneChecks) {
    expect(checks).toHaveTextContent(check.en);
  }

  expect(within(dossier).getByText(farmPhaseOneCopy.notIncluded.en)).toBeInTheDocument();
});

it('renders the phases and the drawing in Spanish and Persian', () => {
  const { container, unmount } = render(<FarmPhases locale="es" />);
  expect(screen.getByRole('heading', { level: 2, name: farmPhaseCopy.title.es })).toBeInTheDocument();
  expect(container.querySelectorAll('[data-equipment]')).toHaveLength(36);
  expect(container.querySelectorAll('[data-callout]')).toHaveLength(15);
  unmount();

  const { container: fa } = render(<FarmPhases locale="fa" />);
  expect(screen.getByRole('heading', { level: 2, name: farmPhaseCopy.title.fa })).toBeInTheDocument();
  expect(screen.getByRole('article', { name: farmPhaseOneCopy.title.fa })).toBeInTheDocument();
  expect(fa.querySelectorAll('[data-equipment]')).toHaveLength(36);
  for (const callout of farmPhaseOneCallouts) {
    expect(screen.getAllByText(callout.label.fa).length).toBeGreaterThanOrEqual(1);
  }
  for (const phase of farmPhases) {
    expect(screen.getByText(phase.title.fa)).toBeInTheDocument();
  }
});
