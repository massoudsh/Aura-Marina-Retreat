import { render, screen } from '@testing-library/react';
import FarmPlayGarden from '@/components/sections/FarmPlayGarden';
import { farmPlayFeatures } from '@/src/pages/farm.content';

it('links every play garden marker to its entry and flags the planned volleyball lawn', () => {
  render(<FarmPlayGarden locale="en" />);
  for (const { id, title } of farmPlayFeatures) {
    const link = screen.getByRole('link', { name: new RegExp(title.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) });
    const target = `farm-play-${id}`;
    expect(link).toHaveAttribute('href', `#${target}`);
    expect(document.getElementById(target)).toHaveTextContent(title.en);
  }
  expect(screen.getAllByRole('listitem')).toHaveLength(5);
  expect(screen.getByText('Planned')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Competition boulder/ })).toHaveAttribute('href', '#farm-play-rock');
  expect(screen.getByRole('link', { name: 'Open full-size rendering' })).toHaveAttribute('href', '/assets/images/family-farm-play-garden.webp');
});

it('localizes the play garden in Persian', () => {
  render(<FarmPlayGarden locale="fa" />);
  expect(screen.getByRole('heading', { name: 'پدل، هزارتوی پیوسته، صخرهٔ مسابقه‌ای و آتشدان در قلب آن' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /صخرهٔ بزرگ مسابقه‌ای/ })).toHaveAttribute('href', '#farm-play-rock');
  expect(screen.getByRole('link', { name: /هزارتوی پیوسته و قابل پیاده‌روی/ })).toHaveAttribute('href', '#farm-play-maze');
  expect(screen.getByRole('link', { name: /زمین والیبال/ })).toHaveAttribute('href', '#farm-play-volleyball');
  expect(screen.getByText('پیشنهادی')).toBeInTheDocument();
});
