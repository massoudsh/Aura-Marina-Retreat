import { fireEvent, render, screen, within } from '@testing-library/react';
import FarmPlayGarden from '@/components/sections/FarmPlayGarden';
import { farmPlayFeatures } from '@/src/pages/farm.content';

const pictured = farmPlayFeatures.filter(
  (feature) => typeof feature.x === 'number' && typeof feature.y === 'number',
);
const unpictured = farmPlayFeatures.filter(
  (feature) => typeof feature.x !== 'number' || typeof feature.y !== 'number',
);

it('shows each pictured feature in a hover card on its numbered marker, with no side list', () => {
  render(<FarmPlayGarden locale="en" />);

  const buttons = screen.getAllByRole('button');
  expect(buttons).toHaveLength(pictured.length);
  expect(buttons[0]).toHaveAccessibleName(`1. ${pictured[0].title.en}`);
  expect(buttons[1]).toHaveAccessibleName(`2. ${pictured[1].title.en}`);
  expect(buttons[2]).toHaveAccessibleName(`3. ${pictured[2].title.en}`);
  for (const feature of pictured) {
    expect(screen.queryByText(feature.detail.en)).not.toBeInTheDocument();
  }

  fireEvent.mouseEnter(buttons[0]);
  expect(screen.getByRole('tooltip')).toHaveTextContent(pictured[0].title.en);
  expect(screen.getByRole('tooltip')).toHaveTextContent(pictured[0].detail.en);
  fireEvent.mouseLeave(buttons[0]);
  expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

  fireEvent.focus(buttons[1]);
  expect(screen.getByRole('tooltip')).toHaveTextContent(pictured[1].detail.en);
  fireEvent.keyDown(buttons[1], { key: 'Escape' });
  expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  fireEvent.blur(buttons[1]);

  fireEvent.click(buttons[2]);
  expect(screen.getByRole('tooltip')).toHaveTextContent(pictured[2].title.en);
  fireEvent.click(buttons[2]);
  expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

  const chips = screen.getByRole('list');
  expect(within(chips).getAllByRole('listitem')).toHaveLength(unpictured.length);
  for (const feature of unpictured) {
    expect(within(chips).getByText(feature.title.en, { exact: false })).toBeInTheDocument();
  }
  expect(within(chips).getAllByText('Concept addition · not in this rendering', { exact: false })).toHaveLength(2);
  expect(within(chips).getByText('Planned', { exact: false })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Open full-size rendering' })).toHaveAttribute(
    'href',
    '/assets/images/family-farm-play-garden.webp',
  );
});

it('localizes the play garden hover cards and honesty chips in Persian', () => {
  render(<FarmPlayGarden locale="fa" />);
  expect(screen.getByRole('heading', { name: 'پدل، هزارتوی پیوسته، صخرهٔ مسابقه‌ای و آتشدان در قلب آن' })).toBeInTheDocument();

  const buttons = screen.getAllByRole('button');
  expect(buttons).toHaveLength(pictured.length);
  expect(buttons[1]).toHaveAccessibleName(`۲. ${pictured[1].title.fa}`);

  fireEvent.mouseEnter(buttons[1]);
  expect(screen.getByRole('tooltip')).toHaveTextContent(pictured[1].title.fa);
  expect(screen.getByRole('tooltip')).toHaveTextContent(pictured[1].detail.fa);
  fireEvent.mouseLeave(buttons[1]);

  const chips = screen.getByRole('list');
  expect(within(chips).getAllByText('افزودهٔ طرح · در این تصویر نیست', { exact: false })).toHaveLength(2);
  expect(within(chips).getByText('پیشنهادی', { exact: false })).toBeInTheDocument();
});
