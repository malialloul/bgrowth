import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack, Text } from '@mantine/core';
import { useState } from 'react';
import { Card } from '@/ui';
import { PostTypePicker, type PostTypeValue } from './PostTypePicker';

const meta = {
  title: 'Martly/PostTypePicker',
  component: PostTypePicker,
  args: { value: { type: null, kind: '', otherLabel: '' }, onChange: () => {}, locked: '', error: '' },
  parameters: { docs: { description: { component: 'Built from **ChoiceCardGroup + Chip + TextInput + Alert**.' } } },
  render: function R(args) {
    const [v, setV] = useState<PostTypeValue>(args.locked ? { type: 'event', kind: 'live_music', otherLabel: '' } : args.value);
    return <div style={{ maxWidth: 640 }}><Card><Stack><PostTypePicker {...args} locked={args.locked || undefined} error={args.error || undefined} value={v} onChange={setV} /><Text size="xs" c="dimmed">{JSON.stringify(v)}</Text></Stack></Card></div>;
  },
} satisfies Meta<typeof PostTypePicker>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Locked: Story = { args: { locked: '8 reserved and 9 interested, so the type stays as it is. You can still change the text and photos.' } };
export const MissingType: Story = { args: { error: 'Pick a post type.' } };
