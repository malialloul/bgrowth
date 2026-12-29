import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '@mantine/core';
import { useState } from 'react';
import { colorArg } from '@/stories/argTypes';
import { Tabs } from './Tabs';

const meta = {
  title: 'UI/Tabs',
  component: Tabs,
  args: {
    label: 'Business profile', value: 'posts', onChange: () => {}, variant: 'default', color: 'primary', orientation: 'horizontal', grow: false, sticky: false, keepMounted: false,
    items: [
      { value: 'menu', label: 'Menu', icon: 'utensils', panel: <Text>Menu items…</Text> },
      { value: 'posts', label: 'Posts', icon: 'msg', count: 6, panel: <Text>Posts…</Text> },
      { value: 'offers', label: 'Offers', icon: 'tag', count: 9, panel: <Text>Offers…</Text> },
      { value: 'reviews', label: 'Reviews', icon: 'star', count: 24, panel: <Text>Reviews…</Text> },
      { value: 'about', label: 'About', disabled: true, panel: <Text>About…</Text> },
    ],
  },
  argTypes: { variant: { control: 'inline-radio', options: ['default', 'pills', 'outline'] }, color: colorArg, orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] }, items: { control: 'object' } },
  render: function R(args) { const [v, setV] = useState(args.value); return <Tabs {...args} value={v} onChange={setV} />; },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Pills: Story = { args: { variant: 'pills' } };
export const Vertical: Story = { args: { orientation: 'vertical', variant: 'pills' } };
