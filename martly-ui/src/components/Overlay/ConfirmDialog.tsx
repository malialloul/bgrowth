import { Group, Modal, Text } from '@mantine/core';
import type { ReactNode } from 'react';
import { useT } from '@/lib/i18n';
import { Button } from '../Button/Button';
import classes from './Overlay.module.css';

export interface ConfirmDialogProps {
  opened: boolean;
  title: ReactNode;
  /** What will happen, in plain words */
  message: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  /** Red confirm button, for actions that remove something */
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Asks before a commitment, money or deletion. Easy, undoable actions use a toast with Undo instead. */
export function ConfirmDialog({ opened, title, message, confirmLabel, cancelLabel, danger, onConfirm, onCancel }: ConfirmDialogProps) {
  const t = useT();
  return (
    <Modal opened={opened} onClose={onCancel} title={title} size={420} classNames={{ title: classes.title, content: classes.content }}
      closeButtonProps={{ 'aria-label': t('Close', 'إغلاق') }}>
      <Text size="md" c="dimmed">{message}</Text>
      <Group justify="flex-end" mt="lg" gap="sm">
        <Button onClick={onCancel}>{cancelLabel ?? t('Cancel', 'إلغاء')}</Button>
        <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm} data-autofocus>{confirmLabel}</Button>
      </Group>
    </Modal>
  );
}
