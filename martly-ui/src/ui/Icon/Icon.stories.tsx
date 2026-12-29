import type { Meta, StoryObj } from '@storybook/react-vite';
import { SimpleGrid, Text } from '@mantine/core';
import { useState } from 'react';
import { TextInput } from '../TextInput/TextInput';
import { ICONS, Icon } from './Icon';

const meta = {
  title: 'UI/Icon',
  component: Icon,
  args: { name: 'flame', size: 'lg', flipInRtl: false },
  argTypes: { name: { control: 'select', options: Object.keys(ICONS) }, size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof Icon>;
export default meta;
export const Playground: StoryObj<typeof meta> = {};
export const AllIcons: StoryObj<typeof meta> = {
  render: function R() {
    const [q, setQ] = useState('');
    const names = (Object.keys(ICONS) as (keyof typeof ICONS)[]).filter(n => n.includes(q.toLowerCase()));
    return (
      <>
        <div style={{ maxWidth: 280, marginBottom: 12 }}><TextInput type="search" leftIcon="search" placeholder="Filter icons" value={q} onChange={setQ} aria-label="Filter icons" /></div>
        <SimpleGrid cols={{ base: 3, sm: 6, md: 8 }}>
          {names.map(n => <div key={n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: 10, border: '1px solid var(--border)', borderRadius: 10, background: 'var(--bg-surface)' }}><Icon name={n} size="lg" /><Text size="xs" c="dimmed">{n}</Text></div>)}
        </SimpleGrid>
      </>
    );
  },
};
