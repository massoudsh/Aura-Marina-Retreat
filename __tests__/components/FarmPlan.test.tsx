import { render, screen, within } from '@testing-library/react';
import FarmPlan from '@/components/sections/FarmPlan';
import { farmArea, farmZones } from '@/src/pages/farm.content';

it('accounts for exactly 5,000 m² across seven distinct zones', () => {
  expect(farmArea).toBe(5000);
  expect(new Set(farmZones.map(({ id }) => id)).size).toBe(7);
  expect(farmZones.every(({ area }) => area > 0)).toBe(true);
  render(<FarmPlan locale="en" />);
  expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(7);
  expect(screen.getByText('5,000 m²')).toBeInTheDocument();
  expect(screen.getByText(/only if water supply/)).toBeInTheDocument();
});

it('renders the Persian plan with localized area figures', () => {
  render(<FarmPlan locale="fa" />);
  expect(screen.getByRole('heading', { name: 'هفت فضا، یک مزرعهٔ فعال' })).toBeInTheDocument();
  expect(screen.getByText('۵٬۰۰۰ مترمربع')).toBeInTheDocument();
});
