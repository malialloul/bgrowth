import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group } from '@mantine/core';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { ICONS } from '../Icon/Icon';
import { IconButton } from './IconButton';

const meta = {
  title: 'Actions/IconButton',
  component: IconButton,
  args: { icon: 'bell', label: 'Notifications', size: 'md', variant: 'default', count: 3, onClick: fn() },
  argTypes: {
    icon: { control: 'select', options: Object.keys(ICONS) },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    variant: { control: 'inline-radio', options: ['default', 'ghost', 'primary'] },
    count: { control: { type: 'number', min: 0, max: 150 } },
  },
  parameters: { docs: { description: { component: 'Mantine `ActionIcon` + `Indicator` + `Tooltip`. The label is the accessible name and the tooltip.' } } },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

function SaveToggle() {
  const [on, setOn] = useState(false);
  return <IconButton icon="bookmark" label={on ? 'Saved' : 'Save'} pressed={on} onClick={() => setOn(!on)} />;
}

export const Examples: Story = {
  render: () => (
    <Group>
      <IconButton icon="bell" label="Notifications" count={3} />
      <IconButton icon="inbox" label="Inbox" count={120} />
      <IconButton icon="phone" label="Call" />
      <IconButton icon="more" label="More options" variant="ghost" />
      <IconButton icon="plus" label="New post" variant="primary" />
      <SaveToggle />
    </Group>
  ),
};
