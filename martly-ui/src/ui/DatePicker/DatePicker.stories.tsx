import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack, Text } from '@mantine/core';
import { useState } from 'react';
import { radiusArg, sizeArg } from '@/stories/argTypes';
import { DatePicker } from './DatePicker';

const meta = {
  title: 'UI/DatePicker',
  component: DatePicker,
  args: { mode: 'datetimeRange', label: 'When', required: true, futureOnly: true, clearable: true, dropdownType: 'popover', size: 'md', radius: 'md', error: '', startLabel: 'Starts', endLabel: 'Ends' },
  argTypes: { mode: { control: 'inline-radio', options: ['date', 'datetime', 'time', 'range', 'datetimeRange'] }, dropdownType: { control: 'inline-radio', options: ['popover', 'modal'] },
    size: sizeArg, radius: radiusArg, error: { control: 'text' }, value: { control: false } },
  parameters: { docs: { description: { component: 'Mantine dates. `mode` picks date, date+time, time, a date range, or start+end with time (the end can\'t be before the start).' } } },
  render: function R(args) {
    const [v, setV] = useState<any>(args.mode === 'range' || args.mode === 'datetimeRange' ? [null, null] : null);
    const val = args.mode === 'range' || args.mode === 'datetimeRange' ? (Array.isArray(v) ? v : [null, null]) : Array.isArray(v) ? null : v;
    return <div style={{ maxWidth: 560 }}><DatePicker {...args} error={args.error || undefined} value={val} onChange={setV} /><Text size="xs" c="dimmed" mt="sm">Value: {JSON.stringify(val)}</Text></div>;
  },
} satisfies Meta<typeof DatePicker>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const EndBeforeStart: Story = { args: { futureOnly: false }, render: () => <div style={{ maxWidth: 560 }}><DatePicker mode="datetimeRange" futureOnly={false} value={['2027-01-05 18:00:00', '2027-01-05 17:00:00']} onChange={() => {}} /></div> };
export const AllModes: Story = {
  render: function R() {
    const [a, setA] = useState<string | null>(null), [b, setB] = useState<string | null>(null), [c, setC] = useState(''), [d, setD] = useState<[string | null, string | null]>([null, null]);
    return (
      <Stack maw={420}>
        <DatePicker mode="date" label="Birthday" value={a} onChange={setA} />
        <DatePicker mode="datetime" label="Poll ends" futureOnly value={b} onChange={setB} hint="Optional" />
        <DatePicker mode="time" label="Opens at" value={c} onChange={setC} />
        <DatePicker mode="range" label="Report period" value={d} onChange={setD} />
      </Stack>
    );
  },
};
