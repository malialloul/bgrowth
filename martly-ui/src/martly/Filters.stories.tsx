import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group, Stack, Text } from '@mantine/core';
import { useState } from 'react';
import { EMPTY_FILTERS, FilterBar, FiltersSheet, KindsMenu, SortMenu, type FeedFilters } from './Filters';

const SORTS = [{ value: 'rec', label: 'Best match' }, { value: 'top', label: 'Top rated' }, { value: 'new', label: 'Newest' }, { value: 'near', label: 'Nearest' }];
function Demo() {
  const [sort, setSort] = useState('rec'), [open, setOpen] = useState(false), [del, setDel] = useState(false), [sheet, setSheet] = useState(false), [f, setF] = useState<FeedFilters>(EMPTY_FILTERS);
  const count = (f.type ? 1 : 0) + (f.status ? 1 : 0) + (f.delivery ? 1 : 0);
  return (
    <Stack>
      <FilterBar activeCount={count} onOpenFilters={() => setSheet(true)} sort={{ options: SORTS, value: sort, onChange: setSort }}
        quick={[{ key: 'open', label: 'Open now', icon: 'clock', active: open, onToggle: () => setOpen(!open) }, { key: 'del', label: 'Delivers to Saksakiyeh', icon: 'truck', active: del, onToggle: () => setDel(!del) }]}
        onClearAll={() => { setF(EMPTY_FILTERS); setOpen(false); setDel(false); }} />
      <FiltersSheet opened={sheet} onClose={() => setSheet(false)} value={f} onChange={setF} resultCount={12} />
      <Text size="sm" c="dimmed">Filters: {JSON.stringify(f)}</Text>
    </Stack>
  );
}
const meta = {
  title: 'Martly/Filters',
  component: Demo,
  parameters: { docs: { description: { component: 'FilterBar = **Chip + Menu**; SortMenu = Chip + single-choice Menu; KindsMenu = Chip + multi-choice Menu; FiltersSheet = **Popup + Chip + SegmentedControl + Switch**.' } } },
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;
export const BarAndSheet: Story = {};
function Menus() {
  const [s, setS] = useState('rec'), [k, setK] = useState<string[]>([]);
  return <Group><SortMenu options={SORTS} value={s} onChange={setS} /><KindsMenu label="Event" icon="cal" active total={3} value={k} onChange={setK} kinds={[{ value: 'live_music', label: 'Live music', count: 1 }, { value: 'watch_party', label: 'Match screening', count: 1 }, { value: 'workshop', label: 'Workshop', count: 1 }]} /></Group>;
}
export const SortAndKinds: Story = { render: () => <Menus /> };
