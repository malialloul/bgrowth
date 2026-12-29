import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { QuantityStepper } from './QuantityStepper';

const meta = {
  title: 'Choice/QuantityStepper',
  component: QuantityStepper,
  args: { value: 1, onChange: () => {}, min: 0, max: 10, itemLabel: 'Cheese manakish' },
  render: function Render(args) {
    const [q, setQ] = useState(args.value);
    return <QuantityStepper {...args} value={q} onChange={setQ} />;
  },
} satisfies Meta<typeof QuantityStepper>;
export default meta;
export const Playground: StoryObj<typeof meta> = {};
