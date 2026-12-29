import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Segmented } from './Segmented';

const meta = {
  title: 'Choice/Segmented',
  component: Segmented,
  args: {
    label: 'Lifetime',
    options: [{ value: '1h', label: '1 hour' }, { value: '2h', label: '2 hours' }, { value: 'custom', label: 'Custom' }, { value: 'forever', label: 'Forever' }],
    fullWidth: true,
    disabled: false,
  },
  render: function Render(args) {
    const [v, setV] = useState('2h');
    return <div style={{ maxWidth: 460 }}><Segmented {...args} value={v} onChange={setV} /></div>;
  },
} satisfies Meta<typeof Segmented>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Status: Story = { args: { label: 'Status', options: [{ value: '', label: 'Any' }, { value: 'open', label: 'Open now' }, { value: 'closed', label: 'Closed now' }] } };
