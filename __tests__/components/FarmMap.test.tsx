import { render, screen } from '@testing-library/react';
import FarmMap from '@/components/sections/FarmMap';
import { farmZones } from '@/src/pages/farm.content';

it('links every farm zone and amenity marker to its legend entry', () => {
  render(<FarmMap locale="en" />);
  for (const { id, title } of farmZones) {
    const link = screen.getByRole('link', { name: new RegExp(title.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) });
    const target = `farm-map-${id}`;
    expect(link).toHaveAttribute('href', `#${target}`);
    expect(document.getElementById(target)).toHaveTextContent(title.en);
  }
  expect(screen.getAllByRole('listitem')).toHaveLength(13);
  expect(screen.getByRole('link', { name: 'Open full-size rendering' })).toHaveAttribute('href', '/assets/images/family-farm-3d-map.webp');
});

it('localizes the map and its markers in Persian', () => {
  render(<FarmMap locale="fa" />);
  expect(screen.getByRole('heading', { name: 'نقشهٔ سه‌بعدی مزرعه را ببینید' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /حیاط مرکزی آتشدان/ })).toHaveAttribute('href', '#farm-map-fire');
});
