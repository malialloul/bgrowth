import { Button, Group, Text } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { mc, type UIColor } from '../color';
import { Icon, type IconName } from '../Icon/Icon';

export interface ToastOptions {
  message: string;
  title?: string;
  /** Leave empty for the dark Martly toast, or give a colour for a coloured stripe */
  color?: UIColor;
  icon?: IconName;
  /** Adds Undo; runs when pressed */
  onUndo?: () => void;
  undoLabel?: string;
  /** Another button, e.g. "Add to collection" */
  action?: { label: string; onClick: () => void };
  /** Seconds on screen (default 5, or 8 with Undo); 0 stays until closed */
  seconds?: number;
  withClose?: boolean;
  loading?: boolean;
}

/** A short message at the top. Easy actions get Undo here instead of a confirm popup. Returns its id. */
export function toast({ message, title, color, icon, onUndo, undoLabel = 'Undo', action, seconds, withClose = false, loading }: ToastOptions) {
  const id = `t${Date.now()}${Math.random().toString(36).slice(2, 6)}`;
  const dark = !color;
  const btn = (l: string, fn: () => void) => (
    <Button key={l} size="compact-sm" variant="subtle" color={dark ? 'gray' : mc(color)} onClick={() => { notifications.hide(id); fn(); }}
      styles={{ root: { fontWeight: 700, color: dark ? 'var(--toast-text)' : undefined, textDecoration: 'underline' } }}>{l}</Button>
  );
  notifications.show({
    id, title, loading, color: mc(color), withCloseButton: withClose, radius: 'md',
    icon: icon ? <Icon name={icon} size={18} /> : undefined,
    autoClose: seconds === 0 ? false : (seconds ?? (onUndo ? 8 : 5)) * 1000,
    message: (
      <Group justify="space-between" wrap="nowrap" gap="md">
        <Text size="sm" fw={500} c={dark ? 'var(--toast-text)' : undefined}>{message}</Text>
        {(action || onUndo) && <Group gap={4} wrap="nowrap">{action && btn(action.label, action.onClick)}{onUndo && btn(undoLabel, onUndo)}</Group>}
      </Group>
    ),
    styles: dark ? { root: { background: 'var(--toast-bg)', border: 0 }, title: { color: 'var(--toast-text)' } } : undefined,
  });
  return id;
}
