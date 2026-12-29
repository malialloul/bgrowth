import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group, Stack, Text } from '@mantine/core';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { Segmented } from '../Choice/Segmented';
import { FilterChip } from '../Filters/FilterChip';
import { toast } from '../Feedback/toast';
import { ConfirmDialog } from './ConfirmDialog';
import { Sheet } from './Sheet';

const meta = {
  title: 'Overlays/Sheet',
  component: Sheet,
  args: { opened: false, onClose: () => {}, title: 'Filters', size: 'md', children: null },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  parameters: { docs: { description: { component: 'Mantine `Drawer` (bottom) on phones, `Modal` on wider screens. Resize the canvas or use the viewport toolbar to see both.' } } },
  render: function Render(args) {
    const [open, setOpen] = useState(false);
    const [status, setStatus] = useState('');
    const [type, setType] = useState('');
    return (
      <>
        <Button variant="primary" icon="filter" onClick={() => setOpen(true)}>Open filters</Button>
        <Sheet {...args} opened={open} onClose={() => setOpen(false)}
          footer={<><Button onClick={() => { setStatus(''); setType(''); }}>Clear all</Button><Button variant="primary" onClick={() => setOpen(false)}>Show 12 posts</Button></>}>
          <Stack gap="lg">
            <div>
              <Text fw={700} mb={8}>Post type</Text>
              <Group gap={8}>
                {['All', 'Product or service', 'Portfolio', 'Update', 'Event', 'Engage', 'Offer'].map(t => (
                  <FilterChip key={t} active={(type || 'All') === t} onClick={() => setType(t === 'All' ? '' : t)}>{t}</FilterChip>
                ))}
              </Group>
            </div>
            <div>
              <Text fw={700} mb={8}>Status</Text>
              <Segmented label="Status" value={status} onChange={setStatus} options={[{ value: '', label: 'Any' }, { value: 'open', label: 'Open now' }, { value: 'closed', label: 'Closed now' }]} />
            </div>
            <Text c="dimmed" size="sm">Long content scrolls inside the sheet while the footer stays put.</Text>
          </Stack>
        </Sheet>
      </>
    );
  },
} satisfies Meta<typeof Sheet>;
export default meta;
export const Playground: StoryObj<typeof meta> = {};

function ConfirmDemo({ danger }: { danger: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant={danger ? 'dangerOutline' : 'primary'} icon={danger ? 'trash' : 'send'} onClick={() => setOpen(true)}>{danger ? 'Delete offer' : 'Place order'}</Button>
      <ConfirmDialog opened={open} danger={danger}
        title={danger ? 'Delete this offer?' : 'Place this order?'}
        message={danger ? 'People who saved it will no longer see it. This can’t be undone.' : 'Al-Saha Café gets your order and confirms it on WhatsApp. Total 12.00 USD.'}
        confirmLabel={danger ? 'Delete offer' : 'Place order'}
        onCancel={() => setOpen(false)} onConfirm={() => { setOpen(false); toast({ message: danger ? 'Offer deleted' : 'Order sent' }); }} />
    </>
  );
}
export const Confirm: StoryObj<typeof meta> = {
  name: 'ConfirmDialog',
  render: () => <Group><ConfirmDemo danger /><ConfirmDemo danger={false} /></Group>,
};
