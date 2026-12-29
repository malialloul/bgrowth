import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group } from '@mantine/core';
import { ICONS } from '../Icon/Icon';
import { Badge } from './Badge';

const meta = {
  title: 'Display/Badge',
  component: Badge,
  args: { children: 'Open', tone: 'open', icon: undefined },
  argTypes: {
    tone: { control: 'select', options: ['open', 'closed', 'paused', 'offer', 'accent', 'danger', 'neutral', 'group'] },
    icon: { control: 'select', options: [undefined, ...Object.keys(ICONS)] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Tones: Story = {
  render: () => (
    <Group gap="xs">
      <Badge tone="open">Open</Badge>
      <Badge tone="closed">Closed · opens 05:00</Badge>
      <Badge tone="paused" icon="pause">Orders paused</Badge>
      <Badge tone="offer" icon="gift">Buy and win</Badge>
      <Badge tone="accent" icon="cal">Event</Badge>
      <Badge tone="danger">Cancelled</Badge>
      <Badge tone="neutral" icon="bell">Announcement</Badge>
      <Badge tone="group" icon="users">Group offer</Badge>
    </Group>
  ),
};
