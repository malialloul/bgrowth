import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack, Text } from '@mantine/core';
import { useState } from 'react';
import { colorArg, sizeArg } from '@/stories/argTypes';
import { ChoiceCardGroup } from '../ChoiceCard/ChoiceCard';
import { NumberStepper } from '../NumberStepper/NumberStepper';
import { RadioGroup } from '../Radio/Radio';
import { Switch } from '../Switch/Switch';
import { Checkbox } from './Checkbox';

const meta = {
  title: 'UI/Checkbox, Radio, Switch',
  component: Checkbox,
  args: { label: 'Take reservations', hint: 'People can reserve a spot.', error: '', indeterminate: false, color: 'primary', size: 'md', labelPosition: 'right', disabled: false },
  argTypes: { color: colorArg, size: sizeArg, labelPosition: { control: 'inline-radio', options: ['right', 'left'] }, error: { control: 'text' } },
  render: function R(args) {
    const [c, setC] = useState(true), [s, setS] = useState(false), [r, setR] = useState<string | null>('delivery');
    return (
      <Stack maw={460} gap="lg">
        <Checkbox {...args} error={args.error || undefined} checked={c} onChange={setC} />
        <Switch label="WhatsApp updates" hint="Applies right away." color={args.color} size={args.size} disabled={args.disabled} checked={s} onChange={setS} />
        <Switch label="Pause orders" color="warning" size={args.size} defaultChecked onLabel="ON" offLabel="OFF" />
        <RadioGroup label="Delivery" value={r} onChange={setR} color={args.color} size={args.size} options={[{ value: 'delivery', label: 'Delivery', hint: 'To your address' }, { value: 'pickup', label: 'Pick up' }, { value: 'dine', label: 'Dine in', disabled: true }]} />
      </Stack>
    );
  },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

function Cards({ mode }: { mode: 'single' | 'multi' }) {
  const [one, setOne] = useState('delivery'), [many, setMany] = useState<string[]>(['delivery']);
  return (
    <Stack maw={640}>
      <ChoiceCardGroup label="How do you want it?" mode={mode} withIndicator={mode === 'multi'} value={mode === 'multi' ? many : one} onChange={mode === 'multi' ? setMany : setOne}
        options={[{ value: 'delivery', title: 'Delivery', hint: 'To your saved address', icon: 'truck' }, { value: 'pickup', title: 'Pick up', hint: 'Ready in 20 minutes', icon: 'store' }, { value: 'dinein', title: 'Dine in', hint: 'Not available now', icon: 'utensils', disabled: true }]} />
      <Text size="sm" c="dimmed">Chosen: {mode === 'multi' ? many.join(', ') || 'none' : one}</Text>
    </Stack>
  );
}
export const ChoiceCards: Story = { render: () => <Cards mode="single" /> };
export const ChoiceCardsMulti: Story = { render: () => <Cards mode="multi" /> };
function Stepper() { const [q, setQ] = useState(1); return <NumberStepper value={q} onChange={setQ} itemLabel="Cheese manakish" removeAtMin min={0} max={10} />; }
export const NumberStepperStory: Story = { name: 'NumberStepper', render: () => <Stepper /> };
