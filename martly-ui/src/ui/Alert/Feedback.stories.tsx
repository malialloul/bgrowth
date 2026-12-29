import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group, Stack } from '@mantine/core';
import { useState } from 'react';
import { UI_COLORS } from '../color';
import { colorArg, iconArg, radiusArg } from '@/stories/argTypes';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { EmptyState } from '../EmptyState/EmptyState';
import { Progress } from '../Progress/Progress';
import { toast } from '../Toast/toast';
import { Alert } from './Alert';

const meta = {
  title: 'UI/Alert, Toast, EmptyState, Progress',
  component: Alert,
  args: { children: 'Orders are paused. You can still browse.', title: '', color: 'warning', variant: 'light', radius: 'md', icon: undefined },
  argTypes: { color: colorArg, variant: { control: 'inline-radio', options: ['light', 'filled', 'outline', 'default'] }, radius: radiusArg, icon: iconArg },
  render: function R(args) { const [open, setOpen] = useState(true); return <div style={{ maxWidth: 520 }}>{open ? <Alert {...args} title={args.title || undefined} onClose={() => setOpen(false)} /> : <Button variant="default" onClick={() => setOpen(true)}>Show again</Button>}</div>; },
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const AlertColors: Story = { render: () => <Stack maw={520}>{UI_COLORS.map(c => <Alert key={c} color={c}>Alert in {c}</Alert>)}</Stack> };
export const Toasts: Story = {
  render: () => (
    <Group>
      <Button leftIcon="bookmark" onClick={() => toast({ message: 'Saved', onUndo: () => {}, action: { label: 'Add to collection', onClick: () => {} } })}>Save (Undo + action)</Button>
      <Button variant="default" onClick={() => toast({ message: 'Changes saved' })}>Plain</Button>
      <Button variant="light" color="success" onClick={() => toast({ title: 'Order accepted', message: 'Al-Saha Café is preparing it.', color: 'success', icon: 'check', withClose: true })}>Coloured</Button>
      <Button variant="light" color="danger" onClick={() => toast({ message: 'Couldn’t send. Check your connection.', color: 'danger', icon: 'alert', seconds: 0, withClose: true })}>Stays until closed</Button>
    </Group>
  ),
};
export const Empty: Story = {
  name: 'EmptyState',
  render: () => <div style={{ maxWidth: 480 }}><Card><EmptyState icon="filter" title="No posts of this type" description="Try another type or clear the filters." action={<Button>Show all posts</Button>} /></Card></div>,
};
export const ProgressBars: Story = {
  render: () => <Stack maw={420}><Progress value={50} label="4 of 8 joined" /><Progress value={80} color="success" showValue size="md" /><Progress value={35} color="warning" striped animated size="lg" /></Stack>,
};
