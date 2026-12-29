import type { Meta, StoryObj } from '@storybook/react-vite';
import { SimpleGrid, Text, TextInput } from '@mantine/core';
import { useState } from 'react';
import { ICONS, Icon } from './Icon';

const meta = {
  title: 'Foundations/Icons',
  component: Icon,
  args: { name: 'flame', size: 'lg', flipInRtl: false },
  argTypes: { name: { control: 'select', options: Object.keys(ICONS) }, size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  parameters: { docs: { description: { component: 'lucide-react icons under the names the prototype used (`cart`, `wa`, `cal`…). WhatsApp is drawn in-house. Decorative by default; pass `label` when the icon stands alone.' } } },
} satisfies Meta<typeof Icon>;
export default meta;
export const Playground: StoryObj<typeof meta> = {};

export const AllIcons: StoryObj<typeof meta> = {
  render: function Render() {
    const [q, setQ] = useState('');
    const names = Object.keys(ICONS).filter(n => n.includes(q.toLowerCase())) as (keyof typeof ICONS)[];
    return (
      <>
        <TextInput placeholder="Filter icons" value={q} onChange={e => setQ(e.currentTarget.value)} mb="md" maw={280} />
        <SimpleGrid cols={{ base: 3, sm: 6, md: 8 }}>
          {names.map(n => (
            <div key={n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: 10, border: '1px solid var(--border)', borderRadius: 10, background: 'var(--bg-surface)' }}>
              <Icon name={n} size="lg" /><Text size="xs" c="dimmed">{n}</Text>
            </div>
          ))}
        </SimpleGrid>
      </>
    );
  },
};
