import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group } from '@mantine/core';
import { Card } from '../Card/Card';
import { Skeleton } from './Skeleton';

const meta = {
  title: 'UI/Skeleton',
  component: Skeleton,
  args: { variant: 'text', lines: 3, width: 320, height: undefined, radius: 'md', animate: true },
  argTypes: { variant: { control: 'inline-radio', options: ['text', 'rect', 'circle'] }, lines: { control: { type: 'range', min: 1, max: 8 } } },
} satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const LoadingPost: Story = {
  render: () => (
    <div style={{ maxWidth: 480 }}><Card>
      <Group wrap="nowrap" mb="md"><Skeleton variant="circle" width={40} /><div style={{ flex: 1 }}><Skeleton lines={2} /></div></Group>
      <Skeleton variant="rect" height={180} /><div style={{ marginTop: 12 }}><Skeleton lines={2} /></div>
    </Card></div>
  ),
};
