import { Text } from '@mantine/core';
import type { ReactNode } from 'react';
import { Button } from '../Button/Button';
import { Popup, type PopupPosition } from './Popup';

export interface ConfirmDialogProps {
  opened: boolean;
  title: ReactNode;
  message: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  /** danger paints the confirm button red */
  tone?: 'primary' | 'danger';
  loading?: boolean;
  position?: PopupPosition;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Asks before a commitment, money or deletion. */
export function ConfirmDialog({ opened, title, message, confirmLabel, cancelLabel = 'Cancel', tone = 'primary', loading, position = 'center', onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <Popup opened={opened} onClose={onCancel} title={title} size="sm" position={position}
      footer={<><Button variant="default" onClick={onCancel}>{cancelLabel}</Button><Button color={tone} loading={loading} onClick={onConfirm} data-autofocus>{confirmLabel}</Button></>}>
      <Text c="dimmed">{message}</Text>
    </Popup>
  );
}
