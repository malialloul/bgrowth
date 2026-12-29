import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group } from '@mantine/core';
import { Avatar } from './Avatar';

const meta = {
  title: 'Display/Avatar',
  component: Avatar,
  args: { name: 'Al-Saha Café', tone: 1, size: 48 },
  argTypes: { tone: { control: 'inline-radio', options: [1, 2, 3, 4, 5] }, size: { control: { type: 'range', min: 24, max: 96, step: 4 } } },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Tones: Story = {
  render: () => (
    <Group>
      {(['Al-Saha Café', 'Furn Al-Day’a', 'Nour Fashion', 'Lens & Light', 'مقهى الساحة'] as const).map((n, i) => <Avatar key={n} name={n} tone={(i + 1) as 1} />)}
    </Group>
  ),
};
