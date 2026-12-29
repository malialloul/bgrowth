import { Drawer, Group, Modal, ScrollArea } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import type { ReactNode } from 'react';
import classes from './Overlay.module.css';

export interface SheetProps {
  opened: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  /** Buttons pinned at the bottom (Clear all · Show 12 posts) */
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

/** The popup panel: a bottom sheet on phones, a centred dialog on wider screens. Esc and the backdrop close it. */
export function Sheet({ opened, onClose, title, children, footer, size = 'md' }: SheetProps) {
  const phone = useMediaQuery('(max-width: 48em)');
  const foot = footer ? <Group className={classes.footer} justify="flex-end" gap="sm" wrap="nowrap">{footer}</Group> : null;
  const common = { opened, onClose, title, classNames: { content: classes.content, header: classes.header, title: classes.title, body: classes.body }, closeButtonProps: { 'aria-label': 'Close' } };
  if (phone) {
    return (
      <Drawer {...common} position="bottom" size="auto" scrollAreaComponent={ScrollArea.Autosize} styles={{ content: { maxHeight: '92dvh' } }}>
        <div className={classes.scroll}>{children}</div>{foot}
      </Drawer>
    );
  }
  return (
    <Modal {...common} size={size === 'sm' ? 420 : size === 'lg' ? 720 : 560} scrollAreaComponent={ScrollArea.Autosize}>
      <div className={classes.scroll}>{children}</div>{foot}
    </Modal>
  );
}
