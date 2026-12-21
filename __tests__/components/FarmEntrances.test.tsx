import { render, screen, within } from '@testing-library/react';
import FarmEntrances from '@/components/sections/FarmEntrances';
import { farmGates, farmInputs } from '@/src/pages/farm.content';

it('lists the four entrances and the eight inputs the family must supply', () => {
  render(<FarmEntrances locale="en" />);
  const [gates, inputs] = screen.getAllByRole('list');
  expect(within(gates).getAllByRole('listitem')).toHaveLength(farmGates.length);
  expect(within(inputs).getAllByRole('listitem')).toHaveLength(farmInputs.length);
  expect(within(gates).getByText('Guest welcome gate')).toBeInTheDocument();
  expect(within(gates).getByText('Fire & emergency access')).toBeInTheDocument();
  expect(within(inputs).getByText('Water rights & dry-season yield')).toBeInTheDocument();
  expect(screen.getByText(/not a permit application/)).toBeInTheDocument();
});

it('localizes the gates and inputs in Persian', () => {
  render(<FarmEntrances locale="fa" />);
  expect(screen.getByRole('heading', { name: 'چهار دروازه، و آنچه پیش از شروع لازم داریم' })).toBeInTheDocument();
  expect(screen.getByText('دروازهٔ خوشامد مهمانان')).toBeInTheDocument();
  expect(screen.getByText('حقابه و تأمین آب در فصل خشک')).toBeInTheDocument();
});
