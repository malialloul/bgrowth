import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { colorArg, radiusArg, sizeArg } from '@/stories/argTypes';
import { SegmentedControl } from './SegmentedControl';

const meta = {
  title: 'UI/SegmentedControl',
  component: SegmentedControl,
  args: { label: 'Lifetime', value: '2h', onChange: () => {}, size: 'md', radius: 'md', color: undefined, fullWidth: true, orientation: 'horizontal', disabled: false,
    options: [{ value: '1h', label: '1 hour' }, { value: '2h', label: '2 hours' }, { value: 'custom', label: 'Custom' }, { value: 'forever', label: 'Forever' }] },
  argTypes: { size: sizeArg, radius: radiusArg, color: colorArg, orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] } },
  render: function R(args) { const [v, setV] = useState(args.value); return <div style={{ maxWidth: 460 }}><SegmentedControl {...args} value={v} onChange={setV} /></div>; },
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Filled: Story = { args: { color: 'primary' } };
