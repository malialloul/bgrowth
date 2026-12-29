import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '@mantine/core';
import { useState } from 'react';
import { TextField } from './TextField';
import { TextAreaField } from './TextAreaField';
import { SelectField } from './SelectField';
import { SearchField } from './SearchField';

const meta = {
  title: 'Inputs/TextField',
  component: TextField,
  args: { label: 'Offer name', placeholder: 'e.g. Breakfast bundle', hint: 'Shown on the offer card.', maxLength: 20, required: true, error: '' },
  argTypes: { maxLength: { control: { type: 'number', min: 0, max: 200 } }, icon: { control: 'select', options: [undefined, 'search', 'phone', 'mail', 'tag'] } },
  render: function Render(args) {
    const [v, setV] = useState('');
    return <div style={{ maxWidth: 420 }}><TextField {...args} value={v} onChange={e => setV(e.currentTarget.value)} error={args.error || undefined} /></div>;
  },
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithError: Story = { args: { error: 'Add a name for the offer.' } };

export const AllFields: Story = {
  render: function Render() {
    const [txt, setTxt] = useState('Fresh knefe every Friday morning.');
    const [sel, setSel] = useState<string | null>('USD');
    const [q, setQ] = useState('');
    return (
      <Stack maw={420}>
        <SearchField value={q} onChange={setQ} placeholder="Search businesses" />
        <TextField label="Mobile number" icon="phone" placeholder="+961" hint="The shop uses it to confirm your order." />
        <TextAreaField label="What’s new?" maxLength={500} value={txt} onChange={e => setTxt(e.currentTarget.value)} />
        <SelectField label="Currency" data={['USD', 'LBP']} value={sel} onChange={setSel} allowDeselect={false} />
        <SelectField label="City" searchable placeholder="Pick a city" data={['Saksakiyeh', 'Saida', 'Nabatieh', 'Ghaziyeh', 'Sarafand', 'Adloun', 'Tyre']} />
      </Stack>
    );
  },
};
