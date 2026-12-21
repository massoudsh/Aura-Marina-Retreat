import { render, screen } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import Navigation from '@/components/layout/Navigation';

jest.mock('next/navigation', () => ({ usePathname: jest.fn() }));
const mockPathname = jest.mocked(usePathname);

beforeEach(() => {
  mockPathname.mockReturnValue('/en');
});

it('points the English navigation at the farm sections and enquiry', () => {
  render(<Navigation locale="en" />);
  expect(screen.getByRole('link', { name: 'Heaven Flow' })).toHaveAttribute('href', '/en');
  expect(screen.getByRole('link', { name: 'Play garden' })).toHaveAttribute('href', '/en#farm-play');
  expect(screen.getByRole('link', { name: 'The farm plan' })).toHaveAttribute('href', '/en#farm-plan');
  expect(screen.getByRole('link', { name: 'A day on the farm' })).toHaveAttribute('href', '/en#farm-day');
  expect(screen.getByRole('link', { name: 'How we’ll start' })).toHaveAttribute('href', '/en#farm-phases');
  expect(screen.getByRole('link', { name: 'Design study' })).toHaveAttribute('href', '/en#farm-design');
  expect(screen.getByRole('link', { name: 'Access & needs' })).toHaveAttribute('href', '/en#farm-access');
  expect(screen.getByRole('link', { name: 'Ask about the farm' })).toHaveAttribute('href', '/en/book');
});

it('uses localized Spanish and Persian enquiry URLs', () => {
  const { rerender } = render(<Navigation locale="es" />);
  expect(screen.getByRole('link', { name: 'Consulta sobre la granja' })).toHaveAttribute('href', '/es/reservar');
  rerender(<Navigation locale="fa" />);
  expect(decodeURI(screen.getByRole('link', { name: 'پرس‌وجو دربارهٔ مزرعه' }).getAttribute('href')!)).toBe('/fa/رزرو');
  expect(screen.getByRole('link', { name: 'FA' })).toHaveAttribute('aria-current', 'true');
});

it('keeps locale switches on the enquiry form', () => {
  mockPathname.mockReturnValue(encodeURI('/fa/رزرو'));
  render(<Navigation locale="fa" />);
  expect(screen.getByRole('link', { name: 'EN' })).toHaveAttribute('href', '/en/book');
  expect(screen.getByRole('link', { name: 'ES' })).toHaveAttribute('href', '/es/reservar');
  expect(screen.queryByRole('link', { name: 'پرس‌وجو دربارهٔ مزرعه' })).not.toBeInTheDocument();
});
