import { render, screen } from '@testing-library/react';
import FarmMap from '@/components/sections/FarmMap';
import { farmZones } from '@/src/pages/farm.content';

// The play garden has its own rendering and is excluded from the isometric map.
const mappedZones = farmZones.filter(({ id }) => id !== 'play');

it('links every farm zone shown on the isometric map to its legend entry', () => {
  render(<FarmMap locale="en" />);
  for (const { id, title } of mappedZones) {
    const link = screen.getByRole('link', { name: new RegExp(title.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) });
    const target = `farm-map-${id}`;
    expect(link).toHaveAttribute('href', `#${target}`);
    expect(document.getElementById(target)).toHaveTextContent(title.en);
  }
  expect(screen.getAllByRole('listitem')).toHaveLength(13);
  expect(screen.getByRole('link', { name: 'Open full-size rendering' })).toHaveAttribute('href', '/assets/images/family-farm-3d-map.webp');
  expect(screen.getByRole('link', { name: 'See the play garden' })).toHaveAttribute('href', '#farm-play');
});

it('localizes the map and its markers in Persian', () => {
  render(<FarmMap locale="fa" />);
  expect(screen.getByRole('heading', { name: 'نقشهٔ سه‌بعدی مزرعه را ببینید' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /حیاط مرکزی آتشدان/ })).toHaveAttribute('href', '#farm-map-fire');
});
