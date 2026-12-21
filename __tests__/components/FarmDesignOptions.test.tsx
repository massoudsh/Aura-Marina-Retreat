import { render, screen, within } from '@testing-library/react';
import FarmDesignOptions from '@/components/sections/FarmDesignOptions';
import { farmSchemeCriteria, farmSchemes } from '@/src/pages/farm.content';

it('compares four farm models and states the chosen hybrid direction', () => {
  render(<FarmDesignOptions locale="en" />);
  expect(screen.getByRole('heading', { name: 'Four farm models, compared' })).toBeInTheDocument();
  expect(within(screen.getByRole('table')).getAllByRole('row')).toHaveLength(farmSchemeCriteria.length + 1);
  expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(farmSchemes.length);
  expect(screen.getByRole('heading', { name: 'A cortijo–Persian garden hybrid' })).toBeInTheDocument();
  expect(screen.getAllByRole('img', { name: '5 out of 5' })).toHaveLength(4);
});

it('localizes the comparison and scores in Persian', () => {
  render(<FarmDesignOptions locale="fa" />);
  expect(screen.getByRole('heading', { name: 'چهار الگوی مزرعه در مقایسه با هم' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'ترکیبی از کورتیخو و باغ ایرانی' })).toBeInTheDocument();
  expect(screen.getAllByRole('img', { name: '۵ از ۵' })).toHaveLength(4);
});
