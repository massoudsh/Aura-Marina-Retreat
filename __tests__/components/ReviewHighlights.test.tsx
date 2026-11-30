import { render, screen } from '@testing-library/react';
import ReviewHighlights from '@/components/sections/ReviewHighlights';

describe('ReviewHighlights', () => {
  it('renders the aggregate rating and review count', () => {
    render(<ReviewHighlights locale="en" />);
    expect(screen.getByText('4.9')).toBeInTheDocument();
    expect(screen.getByText(/128 reviews/)).toBeInTheDocument();
  });

  it('renders three verified reviews', () => {
    render(<ReviewHighlights locale="en" />);
    expect(screen.getAllByText('Verified')).toHaveLength(3);
    expect(screen.getByText('Sara L.')).toBeInTheDocument();
  });

  it('localizes for Spanish and Persian', () => {
    const { unmount } = render(<ReviewHighlights locale="es" />);
    expect(screen.getByText(/128 reseñas/)).toBeInTheDocument();
    unmount();

    render(<ReviewHighlights locale="fa" />);
    expect(screen.getByText(/128 نظر/)).toBeInTheDocument();
    expect(screen.getByText('نظرات تأییدشده')).toBeInTheDocument();
  });

  it('emits aggregateRating structured data', () => {
    const { container } = render(<ReviewHighlights locale="en" />);
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script?.textContent).toContain('"ratingValue":4.9');
    expect(script?.textContent).toContain('"reviewCount":128');
  });
});
