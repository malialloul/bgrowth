import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group, Stack } from '@mantine/core';
import { UI_COLORS } from '../color';
import { colorArg, iconArg, radiusArg, sizeArg } from '@/stories/argTypes';
import { Badge } from './Badge';

const VARIANTS = ['light', 'filled', 'outline', 'dot', 'default'] as const;
const meta = {
  title: 'UI/Badge',
  component: Badge,
  args: { children: 'Open', variant: 'light', color: 'success', size: 'md', radius: 'full', icon: undefined, fullWidth: false },
  argTypes: { variant: { control: 'inline-radio', options: VARIANTS }, color: colorArg, size: sizeArg, radius: radiusArg, icon: iconArg },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const AllVariants: Story = {
  render: () => <Stack gap="xs">{VARIANTS.map(v => <Group key={v} gap={6}>{UI_COLORS.map(c => <Badge key={c} variant={v} color={c}>{c}</Badge>)}</Group>)}</Stack>,
};
