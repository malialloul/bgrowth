import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '@mantine/core';
import { useState } from 'react';
import { iconArg, radiusArg, sizeArg } from '@/stories/argTypes';
import { Textarea } from '../Textarea/Textarea';
import { TextInput } from './TextInput';

const meta = {
  title: 'UI/TextInput & Textarea',
  component: TextInput,
  args: { label: 'Offer name', hint: 'Shown on the offer card.', placeholder: 'e.g. Breakfast bundle', error: '', required: true, disabled: false, readOnly: false,
    type: 'text', size: 'md', radius: 'md', variant: 'default', leftIcon: undefined, maxLength: 20, showCount: true, clearable: false, loading: false },
  argTypes: { type: { control: 'inline-radio', options: ['text', 'email', 'tel', 'url', 'search', 'password', 'number'] }, size: sizeArg, radius: radiusArg,
    variant: { control: 'inline-radio', options: ['default', 'filled', 'unstyled'] }, leftIcon: iconArg, maxLength: { control: 'number' }, error: { control: 'text' } },
  render: function R(args) { const [v, setV] = useState(''); return <div style={{ maxWidth: 420 }}><TextInput {...args} error={args.error || undefined} value={v} onChange={setV} /></div>; },
} satisfies Meta<typeof TextInput>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const WithError: Story = { args: { error: 'Add a name for the offer.' } };
export const Examples: Story = {
  render: function R() {
    const [q, setQ] = useState('manakish'), [t, setT] = useState('');
    return (
      <Stack maw={420}>
        <TextInput type="search" leftIcon="search" placeholder="Search businesses" clearable value={q} onChange={setQ} aria-label="Search" />
        <TextInput label="Mobile number" type="tel" leftIcon="phone" placeholder="+961" hint="The shop uses it to confirm your order." />
        <TextInput label="Password" type="password" />
        <TextInput label="Email" type="email" variant="filled" leftIcon="mail" error="That email doesn’t look right." defaultValue="karim@" />
        <TextInput label="Checking name" loading defaultValue="Al-Saha" />
        <TextInput label="Read only" readOnly defaultValue="Saksakiyeh" />
        <Textarea label="What’s new?" maxLength={500} value={t} onChange={setT} hint="Grows as you type." />
      </Stack>
    );
  },
};
