import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '@mantine/core';
import { useState } from 'react';
import { Tabs } from './Tabs';

const meta = {
  title: 'Navigation/Tabs',
  component: Tabs,
  args: {
    label: 'Business profile',
    value: 'posts',
    onChange: () => {},
    sticky: false,
    items: [
      { value: 'menu', label: 'Menu', icon: 'utensils', panel: <Text>Menu items…</Text> },
      { value: 'posts', label: 'Posts', icon: 'msg', count: 6, panel: <Text>Posts…</Text> },
      { value: 'offers', label: 'Offers', icon: 'tag', count: 9, panel: <Text>Offers…</Text> },
      { value: 'reviews', label: 'Reviews', icon: 'star', count: 24, panel: <Text>Reviews…</Text> },
    ],
  },
  parameters: { docs: { description: { component: 'Mantine `Tabs`: arrow keys, Home and End move between tabs; only the open panel is rendered.' } } },
  render: function Render(args) {
    const [v, setV] = useState(args.value);
    return <Tabs {...args} value={v} onChange={setV} />;
  },
} satisfies Meta<typeof Tabs>;
export default meta;
export const Playground: StoryObj<typeof meta> = {};
