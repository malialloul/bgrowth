import { Button, Group, Text } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import classes from './Feedback.module.css';

export interface ToastOptions {
  message: string;
  /** Adds an Undo button; runs when it is pressed */
  onUndo?: () => void;
  undoLabel?: string;
  /** Another action, e.g. "Add to collection" after saving */
  action?: { label: string; onClick: () => void };
  /** Seconds on screen (default 5, or 8 with Undo) */
  seconds?: number;
}

/** A short confirmation at the top of the screen. Easy actions get Undo instead of a confirm popup. */
export function toast({ message, onUndo, undoLabel = 'Undo', action, seconds }: ToastOptions) {
  const id = `t${Date.now()}`;
  const btn = (label: string, fn: () => void) => (
    <Button size="compact-sm" variant="subtle" className={classes.toastBtn} onClick={() => { notifications.hide(id); fn(); }}>{label}</Button>
  );
  notifications.show({
    id,
    message: (
      <Group justify="space-between" wrap="nowrap" gap="md">
        <Text size="sm" fw={500}>{message}</Text>
        <Group gap={4} wrap="nowrap">{action && btn(action.label, action.onClick)}{onUndo && btn(undoLabel, onUndo)}</Group>
      </Group>
    ),
    autoClose: (seconds ?? (onUndo ? 8 : 5)) * 1000,
    withCloseButton: false,
    radius: 'md',
    classNames: { root: classes.toast },
  });
  return id;
}
