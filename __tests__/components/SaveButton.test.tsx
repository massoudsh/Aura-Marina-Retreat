import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SaveButton from '@/components/ui/SaveButton';
import { SAVED_STORAGE_KEY } from '@/src/lib/catalog';

describe('SaveButton', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('starts unsaved', () => {
    render(<SaveButton id="wine-workshop" locale="en" />);
    const button = screen.getByRole('button', { name: /save for later/i });
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });

  it('persists the id when clicked', async () => {
    const user = userEvent.setup();
    render(<SaveButton id="wine-workshop" locale="en" />);

    await user.click(screen.getByRole('button', { name: /save for later/i }));

    expect(JSON.parse(window.localStorage.getItem(SAVED_STORAGE_KEY) ?? '[]')).toEqual(['wine-workshop']);
    expect(screen.getByRole('button', { name: /saved/i })).toHaveAttribute('aria-pressed', 'true');
  });

  it('removes the id when clicked again', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(['wine-workshop']));
    render(<SaveButton id="wine-workshop" locale="en" />);

    await user.click(screen.getByRole('button', { name: /saved/i }));

    expect(JSON.parse(window.localStorage.getItem(SAVED_STORAGE_KEY) ?? '[]')).toEqual([]);
  });

  it('does not duplicate an already-saved id', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(['garden-walk']));
    render(<SaveButton id="garden-walk" locale="en" />);

    await user.click(screen.getByRole('button', { name: /saved/i }));
    await user.click(screen.getByRole('button', { name: /save for later/i }));
    await user.click(screen.getByRole('button', { name: /saved/i }));

    expect(JSON.parse(window.localStorage.getItem(SAVED_STORAGE_KEY) ?? '[]')).toEqual([]);
  });

  it('localizes the label', () => {
    render(<SaveButton id="yacht-charter" locale="fa" />);
    expect(screen.getByRole('button', { name: 'ذخیره برای بعد' })).toBeInTheDocument();
  });
});
