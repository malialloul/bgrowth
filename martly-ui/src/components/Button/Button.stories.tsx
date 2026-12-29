import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group, Stack } from '@mantine/core';
import { fn } from 'storybook/test';
import { ICONS } from '../Icon/Icon';
import { Button } from './Button';

const icons = [undefined, ...Object.keys(ICONS)];
const meta = {
  title: 'Actions/Button',
  component: Button,
  args: { children: 'Add to basket', variant: 'primary', size: 'md', icon: 'cart', onClick: fn() },
  argTypes: {
    variant: { control: 'select', options: ['default', 'primary', 'offer', 'danger', 'dangerOutline', 'ghost', 'whatsapp'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    icon: { control: 'select', options: icons },
    iconEnd: { control: 'select', options: icons },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
  },
  parameters: { docs: { description: { component: 'Built on Mantine `Button`. Colours come from the Martly tokens (`--btn-*`), so light, dark and every variant change in one place.' } } },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: args => (
    <Group gap="sm">
      <Button {...args} variant="primary" icon="cart">Add to basket</Button>
      <Button {...args} variant="default" icon="eye">View offer</Button>
      <Button {...args} variant="offer" icon="flame">See all offers</Button>
      <Button {...args} variant="whatsapp">WhatsApp</Button>
      <Button {...args} variant="ghost" icon="edit">Edit</Button>
      <Button {...args} variant="dangerOutline" icon="x">Cancel order</Button>
      <Button {...args} variant="danger" icon="trash">Delete offer</Button>
    </Group>
  ),
};

export const Sizes: Story = {
  render: args => (
    <Group gap="sm" align="center">
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="md">Medium</Button>
      <Button {...args} size="lg">Large</Button>
    </Group>
  ),
};

export const States: Story = {
  render: args => (
    <Stack gap="sm" maw={360}>
      <Button {...args} loading>Publishing…</Button>
      <Button {...args} disabled>Not available today</Button>
      <Button {...args} fullWidth iconEnd="right" icon={undefined}>Continue</Button>
      <Button {...args} href="#orders" variant="default" icon="bag">Link button</Button>
    </Stack>
  ),
};
