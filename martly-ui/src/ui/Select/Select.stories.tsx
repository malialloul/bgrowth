import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '@mantine/core';
import { useState } from 'react';
import { iconArg, radiusArg, sizeArg } from '@/stories/argTypes';
import { Select } from './Select';

const CITIES = ['Saksakiyeh', 'Saida', 'Nabatieh', 'Ghaziyeh', 'Sarafand', 'Adloun', 'Tyre', 'Beirut'];
const meta = {
  title: 'UI/Select (Dropdown)',
  component: Select,
  args: { label: 'City', hint: '', placeholder: 'Pick a city', options: CITIES, multiple: false, searchable: true, clearable: true, native: false, required: false, disabled: false, error: '',
    size: 'md', radius: 'md', variant: 'default', leftIcon: 'pin', dropdownPosition: 'flip', maxValues: undefined },
  argTypes: { size: sizeArg, radius: radiusArg, variant: { control: 'inline-radio', options: ['default', 'filled', 'unstyled'] }, leftIcon: iconArg,
    dropdownPosition: { control: 'inline-radio', options: ['flip', 'bottom', 'top'] }, error: { control: 'text' }, options: { control: 'object' } },
  render: function R(args) {
    const [v, setV] = useState<string | string[] | null>(args.multiple ? [] : null);
    return <div style={{ maxWidth: 420 }}><Select {...args} error={args.error || undefined} value={args.multiple ? (Array.isArray(v) ? v : []) : Array.isArray(v) ? null : v} onChange={setV} /></div>;
  },
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Multiple: Story = { args: { label: 'Cities', multiple: true, maxValues: 3, hint: 'Up to 3' } };
export const Examples: Story = {
  render: function R() {
    const [a, setA] = useState<string | null>('USD'), [g, setG] = useState<string | null>(null);
    return (
      <Stack maw={420}>
        <Select label="Currency" options={['USD', 'LBP']} value={a} onChange={setA} />
        <Select label="Category" searchable value={g} onChange={setG} options={[{ group: 'Food', items: ['Cafés', 'Bakeries', 'Restaurants'] }, { group: 'Shops', items: ['Clothing', 'Electronics'] }]} />
        <Select label="Native picker (phones)" native options={CITIES} value="Saida" onChange={() => {}} />
        <Select label="With error" options={CITIES} value={null} onChange={() => {}} error="Pick a city." />
      </Stack>
    );
  },
};
