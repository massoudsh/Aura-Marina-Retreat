import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AvailabilityCalendar from '@/components/sections/AvailabilityCalendar';
import type { Session } from '@/src/lib/availability';

const sessions: Session[] = [
  { iso: '2026-12-03', spotsLeft: 6, status: 'open' },
  { iso: '2026-12-04', spotsLeft: 2, status: 'last' },
];

describe('AvailabilityCalendar', () => {
  it('renders one selectable button per session', () => {
    render(<AvailabilityCalendar sessions={sessions} locale="en" bookHref="/en/book" />);
    expect(screen.getAllByRole('button', { pressed: false })).toHaveLength(1);
    expect(screen.getAllByRole('button', { pressed: true })).toHaveLength(1);
  });

  it('shows the first session as selected by default', () => {
    render(<AvailabilityCalendar sessions={sessions} locale="en" bookHref="/en/book" />);
    expect(screen.getByRole('link', { name: /hold this date/i })).toHaveAttribute('href', '/en/book?date=2026-12-03');
  });

  it('updates the booking link when another date is chosen', async () => {
    const user = userEvent.setup();
    render(<AvailabilityCalendar sessions={sessions} locale="en" bookHref="/en/book" />);

    await user.click(screen.getByRole('button', { pressed: false }));

    expect(screen.getByRole('link', { name: /hold this date/i })).toHaveAttribute('href', '/en/book?date=2026-12-04');
  });

  it('flags the near-full session', () => {
    render(<AvailabilityCalendar sessions={sessions} locale="en" bookHref="/en/book" />);
    expect(screen.getByText('Last spots')).toBeInTheDocument();
  });

  it('localizes the CTA for Spanish', () => {
    render(<AvailabilityCalendar sessions={sessions} locale="es" bookHref="/es/reservar" />);
    expect(screen.getByRole('link', { name: /reservar esta fecha/i })).toHaveAttribute(
      'href',
      '/es/reservar?date=2026-12-03'
    );
  });

  it('renders nothing for an empty schedule', () => {
    const { container } = render(<AvailabilityCalendar sessions={[]} locale="en" bookHref="/en/book" />);
    expect(container).toBeEmptyDOMElement();
  });
});
