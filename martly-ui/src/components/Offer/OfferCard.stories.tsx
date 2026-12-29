import type { Meta, StoryObj } from '@storybook/react-vite';
import { SimpleGrid } from '@mantine/core';
import { fn } from 'storybook/test';
import { OfferCard } from './OfferCard';

const HR = 3600e3, NOW = Date.now();
const meta = {
  title: 'Martly/OfferCard',
  component: OfferCard,
  args: {
    kind: 'bundle', title: { en: 'Breakfast bundle', ar: 'باقة الفطور' }, business: { en: 'Al-Saha Café', ar: 'مقهى الساحة' },
    detail: { en: '1× Za’atar manakish + 1× Cheese manakish + 1× Espresso', ar: '1× منقوشة زعتر + 1× منقوشة جبنة + 1× إسبريسو' },
    price: 6, was: 6.5, start: NOW - HR, end: NOW + 5 * HR, onOpen: fn(),
  },
  argTypes: {
    kind: { control: 'select', options: ['item', 'threshold', 'bxgy', 'bundle', 'group'] },
    start: { control: 'date' }, end: { control: 'date' },
  },
  render: args => <div style={{ maxWidth: 300 }}><OfferCard {...args} /></div>,
} satisfies Meta<typeof OfferCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const EveryTypeAndStatus: Story = {
  render: () => (
    <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} maw={960}>
      <OfferCard kind="item" title={{ en: 'Coffee hour', ar: 'ساعة القهوة' }} business="Al-Saha Café" detail={{ en: '−20% cappuccino · −15% Arabic coffee', ar: 'خصم 20% كابتشينو · 15% قهوة عربية' }} start={NOW - HR} end={NOW + 2 * HR} onOpen={() => {}} />
      <OfferCard kind="threshold" title={{ en: 'Spend more, save more', ar: 'وفّر أكثر' }} business="Nour Fashion" detail={{ en: '−5% on orders from 50.00 USD', ar: 'خصم 5% على الطلبات من 50.00 دولار' }} start={NOW - 4 * HR} end={NOW + 40 * HR} onOpen={() => {}} />
      <OfferCard kind="bxgy" title={{ en: 'Buy 2, get 1 free', ar: 'اشترِ 2 واحصل على 1 مجانًا' }} business="Al-Saha Café" detail={{ en: 'Cheese manakish: buy 2, get 1 free', ar: 'منقوشة جبنة: اشترِ 2 وخذ 1' }} start={NOW + 20 * HR} end={NOW + 60 * HR} onOpen={() => {}} />
      <OfferCard kind="bundle" title={{ en: 'Breakfast bundle', ar: 'باقة الفطور' }} business="Al-Saha Café" price={6} was={6.5} start={NOW - 30 * HR} end={NOW - HR} onOpen={() => {}} />
      <OfferCard kind="group" title={{ en: 'Family breakfast tray', ar: 'صينية فطور عائلية' }} business="Al-Saha Café" detail={{ en: '8 people · 4 joined', ar: '8 أشخاص · انضم 4' }} joined={4} goal={8} price={18} was={24} start={NOW - HR} end={NOW + 26 * HR} onOpen={() => {}} />
    </SimpleGrid>
  ),
};
