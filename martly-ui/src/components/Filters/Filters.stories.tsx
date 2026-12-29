import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group, Stack, Text } from '@mantine/core';
import { useState } from 'react';
import { FilterBar } from './FilterBar';
import { FilterChip } from './FilterChip';
import { KindsMenu } from './KindsMenu';
import { SortMenu } from './SortMenu';

const SORTS = [
  { value: 'rec', label: 'Best match' }, { value: 'top', label: 'Top rated' }, { value: 'new', label: 'Newest' },
  { value: 'views', label: 'Most viewed' }, { value: 'near', label: 'Nearest' },
];

const meta = {
  title: 'Navigation/Filters',
  component: FilterChip,
  args: { children: 'Open now', icon: 'clock', active: false, count: undefined, menu: false },
  argTypes: { icon: { control: 'select', options: [undefined, 'clock', 'truck', 'star', 'filter', 'cal'] } },
} satisfies Meta<typeof FilterChip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Chip: Story = {
  render: function Render(args) {
    const [on, setOn] = useState(!!args.active);
    return <FilterChip {...args} active={on} onClick={() => setOn(!on)} />;
  },
};

export const Sort: Story = {
  render: function Render() {
    const [s, setS] = useState('rec');
    return <SortMenu options={SORTS} value={s} onChange={setS} />;
  },
};

export const KindsMenuChip: Story = {
  name: 'Kinds menu (multi-select)',
  render: function Render() {
    const [v, setV] = useState<string[]>([]);
    return (
      <Stack>
        <Group>
          <KindsMenu label="Event" icon="cal" active total={3} value={v} onChange={setV}
            kinds={[{ value: 'event', label: 'Event', count: 1 }, { value: 'opening', label: 'Opening', count: 1 }, { value: 'workshop', label: 'Workshop', count: 1 }]} />
          <KindsMenu label="Offer" icon="flame" total={5} value={[]} onChange={() => {}}
            kinds={[{ value: 'item', label: 'Discount', count: 2 }, { value: 'bxgy', label: 'Buy and win', count: 1 }, { value: 'bundle', label: 'Bundle', count: 1 }, { value: 'group', label: 'Group offer', count: 1 }]} />
        </Group>
        <Text size="sm" c="dimmed">Event kinds chosen: {v.join(', ') || 'all'}</Text>
      </Stack>
    );
  },
};

export const Bar: Story = {
  name: 'Filter bar',
  render: function Render() {
    const [sort, setSort] = useState('rec');
    const [open, setOpen] = useState(false);
    const [del, setDel] = useState(false);
    const [count, setCount] = useState(1);
    return (
      <Stack>
        <FilterBar activeCount={count} onOpenFilters={() => setCount(c => (c + 1) % 4)} sort={{ options: SORTS, value: sort, onChange: setSort }}
          quick={[
            { key: 'open', label: 'Open now', icon: 'clock', active: open, onToggle: () => setOpen(!open) },
            { key: 'del', label: 'Delivers to Saksakiyeh', icon: 'truck', active: del, onToggle: () => setDel(!del) },
            { key: 'rate', label: '4.5★ & up', icon: 'star', active: false, onToggle: () => {} },
          ]}
          onClearAll={() => { setOpen(false); setDel(false); setCount(0); }} />
        <Text size="sm" c="dimmed">Tap Filters to change the count (in the app it opens the Filters sheet).</Text>
      </Stack>
    );
  },
};
