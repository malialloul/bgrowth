import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group, Stack } from '@mantine/core';
import { useState } from 'react';
import { Card } from '@/ui';
import { ColorChoice } from './ColorChoice';
import { PEOPLE } from './data';
import { PeopleList } from './PeopleList';
import { PostTypeBadge } from './PostTypeBadge';
import { PriceTag } from './PriceTag';

const meta = { title: 'Martly/Small parts', component: PriceTag, args: { usd: 6, was: 6.5, show: 'usd', rate: 89500, size: 'md' },
  argTypes: { show: { control: 'inline-radio', options: ['usd', 'lbp', 'both'] }, size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } } } satisfies Meta<typeof PriceTag>;
export default meta;
type Story = StoryObj<typeof meta>;
export const PriceTagStory: Story = { name: 'PriceTag' };
export const PostTypeBadges: Story = { render: () => <Group gap={6}><PostTypeBadge type="event" kind="workshop" /><PostTypeBadge type="update" kind="hiring" /><PostTypeBadge type="update" kind="notice" /><PostTypeBadge type="offer" kind="bxgy" /><PostTypeBadge type="offer" kind="group" /><PostTypeBadge type="engage" kind="poll" /><PostTypeBadge type="product" kind="back" /><PostTypeBadge type="other" otherLabel="Tip" /></Group> };
export const WhosComing: Story = { render: () => <div style={{ maxWidth: 480 }}><Card><PeopleList reserved={PEOPLE.slice(0, 8)} interested={PEOPLE.slice(8)} /></Card></div> };
function Colors() { const [v, setV] = useState<string | null>('navy'); return <ColorChoice label="Colour" value={v} onChange={setV} colors={[{ value: 'navy', name: 'Navy', hex: '#1f2a44' }, { value: 'sand', name: 'Sand', hex: '#d8c3a5' }, { value: 'white', name: 'White', hex: '#ffffff' }, { value: 'olive', name: 'Olive', hex: '#6b7041', soldOut: true }]} />; }
export const ColorChoiceStory: Story = { name: 'ColorChoice', render: () => <Stack><Colors /></Stack> };
