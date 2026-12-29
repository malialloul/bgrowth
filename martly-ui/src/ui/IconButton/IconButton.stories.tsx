import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group } from '@mantine/core';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { colorArg, radiusArg, sizeArg } from '@/stories/argTypes';
import { ICONS } from '../Icon/Icon';
import { IconButton } from './IconButton';

const meta = {
  title: 'UI/IconButton',
  component: IconButton,
  args: { icon: 'bell', label: 'Notifications', variant: 'default', color: 'primary', size: 'md', radius: 'md', count: 3, pressed: false, withTooltip: true, tooltipPosition: 'top', loading: false, disabled: false, onClick: fn() },
  argTypes: { icon: { control: 'select', options: Object.keys(ICONS) }, variant: { control: 'inline-radio', options: ['filled', 'light', 'outline', 'default', 'subtle', 'transparent'] },
    color: colorArg, size: sizeArg, radius: radiusArg, tooltipPosition: { control: 'inline-radio', options: ['top', 'bottom', 'left', 'right'] }, count: { control: { type: 'number', min: 0, max: 200 } } },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
function Toggle() { const [on, setOn] = useState(false); return <IconButton icon="bookmark" label={on ? 'Saved' : 'Save'} pressed={on} onClick={() => setOn(!on)} />; }
export const Examples: Story = {
  render: () => (
    <Group>
      <IconButton icon="bell" label="Notifications" count={3} />
      <IconButton icon="cart" label="Basket" count={120} variant="light" />
      <IconButton icon="plus" label="New post" variant="filled" />
      <IconButton icon="trash" label="Delete" variant="outline" color="danger" />
      <IconButton icon="more" label="More" variant="subtle" color="gray" />
      <IconButton icon="wa" label="WhatsApp" variant="light" color="whatsapp" radius="full" />
      <Toggle />
    </Group>
  ),
};
