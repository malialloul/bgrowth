import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group, Text } from '@mantine/core';
import { useState } from 'react';
import { placements } from '@/stories/argTypes';
import { Button } from '../Button/Button';
import { Chip } from '../Chip/Chip';
import { IconButton } from '../IconButton/IconButton';
import { Menu } from './Menu';

const meta = {
  title: 'UI/Menu',
  component: Menu,
  args: {
    target: <Button variant="default" rightIcon="down">Actions</Button>, selectable: 'none', position: 'bottom-start', width: 220, withArrow: false,
    items: [{ label: 'Edit', icon: 'edit' }, { label: 'Share as a post', icon: 'share' }, { label: 'Duplicate', icon: 'copy' }, { label: 'Delete', icon: 'trash', color: 'danger', divider: true }],
  },
  argTypes: { selectable: { control: 'inline-radio', options: ['none', 'single', 'multi'] }, position: { control: 'select', options: placements }, target: { control: false } },
  parameters: { docs: { description: { component: 'Mantine `Menu` opened from any element. `selectable`: actions, pick one (radio) or pick several (checkboxes).' } } },
} satisfies Meta<typeof Menu>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

function Single() {
  const [v, setV] = useState('rec');
  const opts = [{ value: 'rec', label: 'Best match' }, { value: 'top', label: 'Top rated' }, { value: 'new', label: 'Newest' }, { value: 'near', label: 'Nearest' }];
  return <Menu selectable="single" value={v} onChange={setV} items={opts} target={<Chip icon="sliders" withCaret>{opts.find(o => o.value === v)?.label}</Chip>} />;
}
function Multi() {
  const [v, setV] = useState<string[]>([]);
  return (
    <Group>
      <Menu selectable="multi" value={v} onChange={setV} target={<Chip icon="cal" withCaret active={!!v.length}>{v.length ? `Event: ${v.length}` : 'Event'}</Chip>}
        items={[{ value: 'live_music', label: 'Live music', right: 1 }, { value: 'watch_party', label: 'Match screening', right: 1 }, { value: 'workshop', label: 'Workshop', right: 1 }]} />
      <Text size="sm" c="dimmed">{v.join(', ') || 'nothing picked'}</Text>
    </Group>
  );
}
export const Selection: Story = {
  render: () => (
    <Group gap="lg">
      <Single /><Multi />
      <Menu position="bottom-end" target={<span><IconButton icon="more" label="More" variant="subtle" withTooltip={false} /></span>}
        items={[{ section: 'Post', label: 'Copy link', icon: 'link' }, { label: 'Mute business', icon: 'mute' }, { label: 'Report', icon: 'flag', color: 'danger', divider: true }]} />
    </Group>
  ),
};
