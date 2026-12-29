import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group, Stack, Text } from '@mantine/core';
import { useState } from 'react';
import { colorArg, iconArg, sizeArg } from '@/stories/argTypes';
import { Chip } from './Chip';

const meta = {
  title: 'UI/Chip',
  component: Chip,
  args: { children: 'Open now', active: false, variant: 'subtle', color: 'primary', size: 'sm', icon: 'clock', count: undefined, withCaret: false, disabled: false },
  argTypes: { variant: { control: 'inline-radio', options: ['subtle', 'outline', 'light'] }, color: colorArg, size: sizeArg, icon: iconArg, count: { control: 'number' } },
  render: function R(args) { const [on, setOn] = useState(!!args.active); return <Chip {...args} active={on} onClick={() => setOn(!on)} />; },
} satisfies Meta<typeof Chip>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

function Removable() {
  const [tags, setTags] = useState(['Saida', 'Nabatieh', 'Tyre']);
  return <Group gap={8}>{tags.map(t => <Chip key={t} variant="outline" icon="pin" onRemove={() => setTags(tags.filter(x => x !== t))}>{t}</Chip>)}{!tags.length && <Text size="sm" c="dimmed">All removed</Text>}</Group>;
}
function SingleGroup() {
  const [v, setV] = useState('all');
  return <Group gap={8}>{['all', 'live', 'scheduled', 'ended'].map(x => <Chip key={x} active={v === x} onClick={() => setV(x)}>{x}</Chip>)}</Group>;
}
export const Examples: Story = {
  render: () => (
    <Stack>
      <Group gap={8}><Chip active>Active</Chip><Chip>Subtle</Chip><Chip variant="outline">Outline</Chip><Chip variant="light">Light</Chip><Chip disabled>Disabled</Chip></Group>
      <Group gap={8}><Chip icon="filter" count={2} active>Filters</Chip><Chip icon="sliders" withCaret>Best match</Chip><Chip icon="cal" withCaret active>Event: Workshop</Chip><Chip color="offer" active icon="flame">Offers</Chip></Group>
      <SingleGroup />
      <Removable />
    </Stack>
  ),
};
