import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '@mantine/core';
import { Button } from '../Button/Button';
import { Card } from './Card';

const meta = {
  title: 'Display/Card',
  component: Card,
  args: { title: 'Lifetime', description: 'The post disappears from the feed when it expires.', level: 3, padded: true },
  argTypes: { level: { control: 'inline-radio', options: [2, 3, 4] } },
  render: args => (
    <div style={{ maxWidth: 480 }}>
      <Card {...args} actions={<Button size="sm" variant="ghost" icon="edit">Edit</Button>}>
        <Text>Cards hold one topic each: a form section, a list or a summary.</Text>
      </Card>
    </div>
  ),
} satisfies Meta<typeof Card>;
export default meta;
export const Playground: StoryObj<typeof meta> = {};
