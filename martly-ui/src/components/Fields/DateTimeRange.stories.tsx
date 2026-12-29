import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { DateTimeRange } from './DateTimeRange';

const meta = {
  title: 'Inputs/DateTimeRange',
  component: DateTimeRange,
  args: { start: null, end: null, onChange: () => {}, required: true, endOnly: false, futureOnly: true },
  parameters: { docs: { description: { component: 'Two Mantine `DateTimePicker`s. The end picker can\'t go before the start, and a bad pair shows "The end must be after the start." Used for offers, events (required) and polls (end only).' } } },
  render: function Render(args) {
    const [r, setR] = useState<{ start: string | null; end: string | null }>({ start: args.start, end: args.end });
    return <div style={{ maxWidth: 560 }}><DateTimeRange {...args} start={r.start} end={r.end} onChange={setR} /></div>;
  },
} satisfies Meta<typeof DateTimeRange>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Event: Story = {};
export const PollEndOnly: Story = { args: { endOnly: true, required: false, endLabel: 'Voting ends (optional)' } };
export const EndBeforeStart: Story = { args: { start: '2027-01-05 18:00:00', end: '2027-01-05 17:00:00', futureOnly: false } };
