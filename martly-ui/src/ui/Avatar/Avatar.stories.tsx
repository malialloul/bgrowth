import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group, Stack } from '@mantine/core';
import { radiusArg } from '@/stories/argTypes';
import { Avatar, AvatarGroup } from './Avatar';

const meta = {
  title: 'UI/Avatar',
  component: Avatar,
  args: { name: 'Al-Saha Café', size: 'lg', radius: 'full', tone: 1, status: undefined, src: '' },
  argTypes: { size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg', 'xl'] }, radius: radiusArg, tone: { control: 'inline-radio', options: [1, 2, 3, 4, 5] }, status: { control: 'inline-radio', options: [undefined, 'online', 'offline', 'busy'] } },
  render: args => <Avatar {...args} src={args.src || undefined} />,
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
const P = ['Mohammad Alloul', 'Rima Khalil', 'Hassan Saad', 'Zeinab Hamdan', 'Nadim Fares', 'Joelle Abboud', 'Ali Kanso'].map((name, i) => ({ name, tone: ((i % 5) + 1) as 1 }));
export const SizesTonesGroup: Story = {
  render: () => (
    <Stack>
      <Group>{(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s, i) => <Avatar key={s} name="Nour Fashion" size={s} tone={((i % 5) + 1) as 1} />)}</Group>
      <Group><Avatar name="Square shop" radius="md" size="lg" tone={3} /><Avatar name="Online now" status="online" size="lg" tone={2} /><Avatar name="مقهى الساحة" size="lg" tone={4} /></Group>
      <AvatarGroup people={P} max={4} size="md" />
    </Stack>
  ),
};
