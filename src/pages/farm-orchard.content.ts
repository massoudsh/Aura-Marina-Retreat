import type { Locale } from '@/types';

const fruit = (id: string, count: number, fa: string, en: string, es: string) => ({ id, count, name: { fa, en, es } });

export const orchardGroups = [
  {
    id: 'citrus', color: 'bg-[#ac763a]', title: { fa: 'مرکبات', en: 'Citrus', es: 'Cítricos' },
    trees: [
      fruit('orange', 12, 'پرتقال', 'Orange', 'Naranjo'),
      fruit('mandarin', 8, 'نارنگی', 'Mandarin', 'Mandarino'),
      fruit('lemon', 7, 'لیموترش', 'Lemon', 'Limonero'),
      fruit('bitter-orange', 4, 'نارنج', 'Bitter orange', 'Naranjo amargo'),
      fruit('grapefruit', 2, 'گریپ‌فروت', 'Grapefruit', 'Pomelo'),
    ],
  },
  {
    id: 'other', color: 'bg-[#55654a]', title: { fa: 'دیگر درختان میوه', en: 'Other fruit trees', es: 'Otros frutales' },
    trees: [
      fruit('pomegranate', 6, 'انار', 'Pomegranate', 'Granado'),
      fruit('fig', 4, 'انجیر', 'Fig', 'Higuera'),
      fruit('olive', 3, 'زیتون', 'Olive', 'Olivo'),
      fruit('quince', 3, 'به', 'Quince', 'Membrillero'),
      fruit('sweet-cherry', 3, 'گیلاس', 'Sweet cherry', 'Cerezo dulce'),
      fruit('sour-cherry', 3, 'آلبالو', 'Sour cherry', 'Guindo'),
      fruit('apple', 2, 'سیب', 'Apple', 'Manzano'),
      fruit('pear', 2, 'گلابی', 'Pear', 'Peral'),
      fruit('hawthorn', 1, 'ولیک', 'Hawthorn', 'Espino albar'),
    ],
  },
].map((group) => ({ ...group, count: group.trees.reduce((sum, tree) => sum + tree.count, 0) }));

export const orchardMix = orchardGroups.flatMap(({ trees }) => trees);
export const orchardTreeCount = orchardMix.reduce((sum, tree) => sum + tree.count, 0);

export function orchardSchedule(locale: Locale) {
  const number = new Intl.NumberFormat(locale);
  return orchardGroups.map(({ title, count, trees }) => (
    `${title[locale]} ${number.format(count)}: ${trees.map(({ name, count }) => `${name[locale]} ${number.format(count)}`).join(locale === 'fa' ? '، ' : ', ')}`
  )).join(locale === 'fa' ? '؛ ' : '; ');
}
