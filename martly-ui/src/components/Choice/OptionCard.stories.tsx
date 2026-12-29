import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack, Text } from '@mantine/core';
import { useState } from 'react';
import { OptionCardGroup } from './OptionCard';

const meta = {
  title: 'Choice/OptionCard',
  component: OptionCardGroup,
  args: {
    label: 'How do you want it?',
    mode: 'radio',
    minWidth: 180,
    value: 'delivery',
    onChange: () => {},
    options: [
      { value: 'delivery', title: 'Delivery', hint: 'To your saved address', icon: 'truck' },
      { value: 'pickup', title: 'Pick up', hint: 'Ready in about 20 minutes', icon: 'store' },
      { value: 'dinein', title: 'Dine in', hint: 'Not available now', icon: 'utensils', disabled: true },
    ],
  },
  argTypes: { mode: { control: 'inline-radio', options: ['radio', 'check'] } },
  parameters: { docs: { description: { component: 'Mantine `Radio.Card` (pick one) or `Checkbox.Card` (pick several) in a responsive grid.' } } },
  render: function Render(args) {
    const [one, setOne] = useState<string>('delivery');
    const [many, setMany] = useState<string[]>(['delivery']);
    return (
      <Stack maw={640}>
        <OptionCardGroup {...args} value={args.mode === 'check' ? many : one} onChange={args.mode === 'check' ? setMany : setOne} />
        <Text size="sm" c="dimmed">Chosen: {args.mode === 'check' ? many.join(', ') || 'none' : one}</Text>
      </Stack>
    );
  },
} satisfies Meta<typeof OptionCardGroup>;
export default meta;
export const Playground: StoryObj<typeof meta> = {};
