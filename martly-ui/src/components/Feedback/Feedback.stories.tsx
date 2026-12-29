import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group, Stack } from '@mantine/core';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { EmptyState } from './EmptyState';
import { Note } from './Note';
import { Skeleton } from './Skeleton';
import { toast } from './toast';

const meta = {
  title: 'Feedback/Note',
  component: Note,
  args: { tone: 'info', children: '8 reserved and 9 interested, so the type, date and place stay as they are. You can still change the text and photos.', title: '' },
  argTypes: { tone: { control: 'inline-radio', options: ['info', 'ok', 'warn', 'danger'] } },
  render: args => <div style={{ maxWidth: 520 }}><Note {...args} title={args.title || undefined} /></div>,
} satisfies Meta<typeof Note>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Tones: Story = {
  render: () => (
    <Stack maw={520}>
      <Note tone="info">Saves and questions already on this post are kept.</Note>
      <Note tone="ok">Your order was sent. The shop will confirm it.</Note>
      <Note tone="warn">Orders are paused. You can still browse.</Note>
      <Note tone="danger">This offer ended and can’t be shared.</Note>
    </Stack>
  ),
};

export const Empty: StoryObj<typeof EmptyState> = {
  name: 'EmptyState',
  render: () => (
    <Card style={{ maxWidth: 480 }}>
      <EmptyState icon="filter" title="No posts of this type" description="Try another type or clear the filters." action={<Button variant="primary">Show all posts</Button>} />
    </Card>
  ),
};

export const Loading: StoryObj<typeof Skeleton> = {
  name: 'Skeleton',
  render: () => (
    <Card style={{ maxWidth: 480 }}>
      <Group wrap="nowrap" mb="md"><Skeleton shape="circle" width={40} /><div style={{ flex: 1 }}><Skeleton lines={2} /></div></Group>
      <Skeleton shape="rect" height={180} />
    </Card>
  ),
};

function ToastDemo() {
  const [saved, setSaved] = useState(false);
  return (
    <Stack maw={420}>
      <Group>
        <Button variant="primary" icon="bookmark" onClick={() => { setSaved(true); toast({ message: 'Saved', onUndo: () => setSaved(false), action: { label: 'Add to collection', onClick: () => {} } }); }}>Save post</Button>
        <Button icon="cal" onClick={() => toast({ message: 'Spot reserved. The business can see your name and contact.', onUndo: () => {} })}>Reserve</Button>
        <Button onClick={() => toast({ message: 'Changes saved' })}>Plain toast</Button>
      </Group>
      <Note tone={saved ? 'ok' : 'info'}>{saved ? 'The post is saved. Press Undo in the toast to take it back.' : 'Not saved.'}</Note>
    </Stack>
  );
}
export const Toast: Story = { name: 'Toast with Undo', render: () => <ToastDemo /> };
