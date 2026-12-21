import { render, screen } from '@testing-library/react';
import FarmPlayGarden from '@/components/sections/FarmPlayGarden';
import { farmPlayFeatures } from '@/src/pages/farm.content';

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

it('links pictured play-garden features to their entries and flags concept additions', () => {
  render(<FarmPlayGarden locale="en" />);
  for (const { id, title, x, y } of farmPlayFeatures) {
    const target = `farm-play-${id}`;
    if (typeof x === 'number' && typeof y === 'number') {
      const link = screen.getByRole('link', { name: new RegExp(escape(title.en)) });
      expect(link).toHaveAttribute('href', `#${target}`);
    } else {
      expect(screen.queryByRole('link', { name: new RegExp(escape(title.en)) })).not.toBeInTheDocument();
    }
    expect(document.getElementById(target)).toHaveTextContent(title.en);
  }
  expect(screen.getAllByRole('listitem')).toHaveLength(5);
  expect(screen.getAllByText('Concept addition · not in this rendering')).toHaveLength(2);
  expect(screen.getByText('Planned')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Open full-size rendering' })).toHaveAttribute('href', '/assets/images/family-farm-play-garden.webp');
});

it('localizes the play garden in Persian', () => {
  render(<FarmPlayGarden locale="fa" />);
  expect(screen.getByRole('heading', { name: 'پدل، هزارتوی پیوسته، صخرهٔ مسابقه‌ای و آتشدان در قلب آن' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'صخرهٔ بزرگ مسابقه‌ای' })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /صخرهٔ بزرگ مسابقه‌ای/ })).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: /هزارتوی پیوسته و قابل پیاده‌روی/ })).toHaveAttribute('href', '#farm-play-maze');
  expect(screen.getByRole('heading', { name: 'زمین والیبال' })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /زمین والیبال/ })).not.toBeInTheDocument();
  expect(screen.getByText('پیشنهادی')).toBeInTheDocument();
  expect(screen.getAllByText('افزودهٔ طرح · در این تصویر نیست')).toHaveLength(2);
});
