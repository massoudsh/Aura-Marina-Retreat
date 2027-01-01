import { fireEvent, render, screen, within } from '@testing-library/react';
import FarmMap from '@/components/sections/FarmMap';
import { farmZones } from '@/src/pages/farm.content';

// The play garden has its own rendering and is excluded from the isometric map.
const mappedZones = farmZones.filter(({ id }) => id !== 'play');

it('shows each mapped zone in a card right at its numbered marker, with no list or caption', () => {
  render(<FarmMap locale="en" />);

  const buttons = screen.getAllByRole('button');
  expect(buttons).toHaveLength(13);
  const orchard = mappedZones.find(({ id }) => id === 'orchard')!;
  const garden = mappedZones.find(({ id }) => id === 'garden')!;
  const hens = mappedZones.find(({ id }) => id === 'hens')!;
  expect(buttons[0]).toHaveAccessibleName(`1. ${orchard.title.en}`);
  expect(buttons[1]).toHaveAccessibleName(`2. ${garden.title.en}`);
  expect(buttons[2]).toHaveAccessibleName(`3. ${hens.title.en}`);

  for (const { id, title, detail } of mappedZones) {
    const marker = document.getElementById(`farm-map-${id}`);
    expect(marker).not.toBeNull();
    expect(within(marker!).getByRole('button')).toHaveAccessibleName(new RegExp(title.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    expect(screen.queryByText(title.en)).not.toBeInTheDocument();
    expect(screen.queryByText(detail.en)).not.toBeInTheDocument();
  }

  fireEvent.mouseEnter(buttons[0]);
  expect(screen.getByRole('tooltip')).toHaveTextContent(orchard.title.en);
  expect(screen.getByRole('tooltip')).toHaveTextContent(orchard.detail.en);
  fireEvent.mouseLeave(buttons[0]);
  expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

  fireEvent.focus(buttons[2]);
  expect(screen.getByRole('tooltip')).toHaveTextContent(hens.detail.en);
  fireEvent.keyDown(buttons[2], { key: 'Escape' });
  expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  fireEvent.blur(buttons[2]);

  fireEvent.click(buttons[1]);
  expect(screen.getByRole('tooltip')).toHaveTextContent(garden.title.en);
  fireEvent.click(buttons[1]);
  expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

  expect(screen.queryByRole('list')).not.toBeInTheDocument();
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
});

it('localizes the map and its markers in Persian', () => {
  render(<FarmMap locale="fa" />);
  expect(screen.getByRole('heading', { name: 'نقشهٔ سه‌بعدی مزرعه را ببینید' })).toBeInTheDocument();
  const fire = screen.getByRole('button', { name: /حیاط مرکزی آتشدان/ });
  fireEvent.focus(fire);
  expect(screen.getByRole('tooltip')).toHaveTextContent('حیاط مرکزی آتشدان');
});
