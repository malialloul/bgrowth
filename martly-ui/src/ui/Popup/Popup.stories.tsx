import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group, Stack, Text } from '@mantine/core';
import { useState } from 'react';
import { radiusArg } from '@/stories/argTypes';
import { Button } from '../Button/Button';
import { TextInput } from '../TextInput/TextInput';
import { toast } from '../Toast/toast';
import { ConfirmDialog } from './ConfirmDialog';
import { Popup, type PopupPosition } from './Popup';

const POS: PopupPosition[] = ['auto', 'center', 'top', 'bottom', 'left', 'right', 'fullscreen'];
const meta = {
  title: 'UI/Popup',
  component: Popup,
  args: { opened: false, onClose: () => {}, title: 'Edit offer', position: 'auto', size: 'md', radius: 'xl', withCloseButton: true, closeOnClickOutside: true, closeOnEscape: true, overlayBlur: 0, footerAlign: 'end' },
  argTypes: { position: { control: 'inline-radio', options: POS }, size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg', 'xl', 'auto'] }, radius: radiusArg,
    footerAlign: { control: 'inline-radio', options: ['end', 'stretch', 'between'] }, overlayBlur: { control: { type: 'range', min: 0, max: 8 } } },
  parameters: { docs: { description: { component: 'Mantine `Modal` (center, top, fullscreen) or `Drawer` (bottom, left, right). `auto` = bottom sheet on phones, centred on wider screens.' } } },
  render: function R(args) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)} leftIcon="edit">Open popup ({args.position})</Button>
        <Popup {...args} opened={open} onClose={() => setOpen(false)}
          footer={<><Button variant="default" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={() => { setOpen(false); toast({ message: 'Changes saved' }); }}>Save</Button></>}>
          <Stack><TextInput label="Offer name" maxLength={20} defaultValue="Breakfast bundle" /><Text size="sm" c="dimmed">Change position, size and footer in Controls.</Text></Stack>
        </Popup>
      </>
    );
  },
} satisfies Meta<typeof Popup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

function AllPositions() {
  const [pos, setPos] = useState<PopupPosition | null>(null);
  return (
    <>
      <Group>{POS.map(p => <Button key={p} variant="default" onClick={() => setPos(p)}>{p}</Button>)}</Group>
      <Popup opened={!!pos} onClose={() => setPos(null)} position={pos ?? 'center'} title={`Position: ${pos}`} footer={<Button onClick={() => setPos(null)}>Done</Button>}>
        <Text>Opened from the {pos} position.</Text>
      </Popup>
    </>
  );
}
export const Positions: Story = { render: () => <AllPositions /> };

function Confirm({ tone }: { tone: 'primary' | 'danger' }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant={tone === 'danger' ? 'outline' : 'filled'} color={tone} leftIcon={tone === 'danger' ? 'trash' : 'send'} onClick={() => setOpen(true)}>{tone === 'danger' ? 'Delete offer' : 'Place order'}</Button>
      <ConfirmDialog opened={open} tone={tone} title={tone === 'danger' ? 'Delete this offer?' : 'Place this order?'} message={tone === 'danger' ? 'This can’t be undone.' : 'Total 12.00 USD.'}
        confirmLabel={tone === 'danger' ? 'Delete offer' : 'Place order'} onCancel={() => setOpen(false)} onConfirm={() => { setOpen(false); toast({ message: 'Done' }); }} />
    </>
  );
}
export const ConfirmDialogs: Story = { render: () => <Group><Confirm tone="danger" /><Confirm tone="primary" /></Group> };
