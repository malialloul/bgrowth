import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack, Text } from '@mantine/core';
import { useState } from 'react';
import { Card } from '../Card/Card';
import { Note } from '../Feedback/Note';
import { PostTypePicker, type PostTypeValue } from './PostTypePicker';

const meta = {
  title: 'Martly/PostTypePicker',
  component: PostTypePicker,
  args: { value: { type: null, kind: '', otherLabel: '' }, onChange: () => {}, locked: false, error: '' },
  parameters: { docs: { description: { component: 'First step of "New post": an `OptionCardGroup` of post types, then the kinds on one line. "Other" asks for a name of up to 10 characters.' } } },
  render: function Render(args) {
    const [v, setV] = useState<PostTypeValue>(args.locked ? { type: 'event', kind: 'event', otherLabel: '' } : args.value);
    return (
      <Card style={{ maxWidth: 640 }}>
        <Stack>
          {args.locked && <Note>8 reserved and 9 interested, so the type stays as it is. You can still change the text and photos.</Note>}
          <PostTypePicker {...args} value={v} onChange={setV} error={args.error || undefined} />
          <Text size="sm" c="dimmed">Value: {JSON.stringify(v)}</Text>
        </Stack>
      </Card>
    );
  },
} satisfies Meta<typeof PostTypePicker>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Locked: Story = { args: { locked: true } };
export const MissingType: Story = { args: { error: 'Pick a post type.' } };
