import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group, Stack, Text } from '@mantine/core';
import { fn } from 'storybook/test';
import { UI_COLORS, UI_SIZES } from '../color';
import { colorArg, iconArg, radiusArg, sizeArg } from '@/stories/argTypes';
import { Button } from './Button';

const VARIANTS = ['filled', 'light', 'outline', 'default', 'subtle', 'transparent'] as const;
const meta = {
  title: 'UI/Button',
  component: Button,
  args: { children: 'Add to basket', variant: 'filled', color: 'primary', size: 'md', radius: 'md', leftIcon: 'cart', loading: false, disabled: false, fullWidth: false, onClick: fn() },
  argTypes: { variant: { control: 'inline-radio', options: VARIANTS }, color: colorArg, size: sizeArg, radius: radiusArg, leftIcon: iconArg, rightIcon: iconArg },
  parameters: { docs: { description: { component: 'Mantine `Button`. Every look is a prop: `variant`, `color`, `size`, `radius`, icons, `loading`, `fullWidth`, `href`.' } } },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const VariantsByColor: Story = {
  render: args => (
    <Stack gap="xs">
      {UI_COLORS.map(c => (
        <Group key={c} gap="xs" wrap="nowrap"><Text size="xs" w={70} c="dimmed" ff="monospace">{c}</Text>
          {VARIANTS.map(v => <Button key={v} {...args} color={c} variant={v} leftIcon={undefined}>{v}</Button>)}
        </Group>
      ))}
    </Stack>
  ),
};
export const Sizes: Story = { render: args => <Group align="center">{UI_SIZES.map(s => <Button key={s} {...args} size={s}>{s}</Button>)}</Group> };
export const States: Story = {
  render: args => (
    <Stack maw={360}>
      <Button {...args} loading>Loading</Button>
      <Button {...args} disabled>Disabled</Button>
      <Button {...args} fullWidth leftIcon={undefined} rightIcon="right">Full width with arrow</Button>
      <Button {...args} variant="outline" color="danger" leftIcon="trash">Delete</Button>
      <Button {...args} href="#" variant="default" leftIcon="link">As a link</Button>
    </Stack>
  ),
};
