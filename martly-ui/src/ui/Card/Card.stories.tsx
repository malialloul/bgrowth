import type { Meta, StoryObj } from '@storybook/react-vite';
import { SimpleGrid, Text } from '@mantine/core';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { radiusArg } from '@/stories/argTypes';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';
import { Card } from './Card';

const meta = {
  title: 'UI/Card',
  component: Card,
  args: { title: 'Lifetime', subtitle: 'The post disappears when it expires.', padding: 'lg', radius: 'lg', shadow: 'sm', withBorder: true, selected: false, level: 3 },
  argTypes: { padding: { control: 'inline-radio', options: ['none', 'sm', 'md', 'lg'] }, shadow: { control: 'inline-radio', options: ['none', 'sm', 'md', 'lg'] }, radius: radiusArg, level: { control: 'inline-radio', options: [2, 3, 4] } },
  render: args => (
    <div style={{ maxWidth: 420 }}>
      <Card {...args} actions={<IconButton icon="edit" label="Edit" variant="subtle" size="sm" />} footer={<Button size="sm" variant="light">Change</Button>}>
        <Text size="sm">Cards hold one topic: a form section, a list, a summary.</Text>
      </Card>
    </div>
  ),
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
function Selectable() {
  const [v, setV] = useState('b');
  return (
    <SimpleGrid cols={{ base: 1, sm: 3 }} maw={900}>
      {['a', 'b', 'c'].map(x => <Card key={x} title={`Plan ${x.toUpperCase()}`} subtitle="Tap to choose" selected={v === x} onClick={() => setV(x)}><Text size="sm">Clickable, selectable card</Text></Card>)}
    </SimpleGrid>
  );
}
export const Clickable: Story = { render: () => <Selectable /> };
export const WithImage: Story = {
  render: () => (
    <div style={{ maxWidth: 320 }}>
      <Card padding="md" onClick={fn()} image={<div style={{ height: 140, background: 'var(--tone-3)' }} />} title="Al-Saha Café" subtitle="Café · Saksakiyeh"><Text size="sm">Media on top, edge to edge.</Text></Card>
    </div>
  ),
};
