import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '@mantine/core';
import { useState } from 'react';
import { Checkbox } from './Checkbox';
import { Switch } from './Switch';

const meta = {
  title: 'Choice/Checkbox & Switch',
  component: Checkbox,
  args: { label: 'Take reservations', hint: 'People can reserve a spot. You see their name and phone.', disabled: false },
  render: function Render(args) {
    const [c, setC] = useState(true);
    const [s, setS] = useState(false);
    const [p, setP] = useState(true);
    return (
      <Stack maw={460} gap="lg">
        <Checkbox {...args} checked={c} onChange={e => setC(e.currentTarget.checked)} />
        <Switch label="WhatsApp order updates" hint="Get a message when the shop accepts or rejects your order." checked={s} onChange={e => setS(e.currentTarget.checked)} disabled={args.disabled} />
        <Switch label="Pause orders" hint="Customers can still browse." tone="amber" checked={p} onChange={e => setP(e.currentTarget.checked)} disabled={args.disabled} />
      </Stack>
    );
  },
} satisfies Meta<typeof Checkbox>;
export default meta;
export const Playground: StoryObj<typeof meta> = {};
