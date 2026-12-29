import { Drawer, Group, Modal, ScrollArea } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import type { ReactNode } from 'react';
import { mr, type UIRadius } from '../color';
import classes from './Popup.module.css';

export type PopupPosition = 'auto' | 'center' | 'top' | 'bottom' | 'left' | 'right' | 'fullscreen';

export interface PopupProps {
  opened: boolean;
  onClose: () => void;
  title?: ReactNode;
  children?: ReactNode;
  /** Buttons pinned at the bottom */
  footer?: ReactNode;
  /** auto: bottom sheet on phones, centred on wider screens · center · top · bottom · left · right · fullscreen */
  position?: PopupPosition;
  /** Width (center/top) or height/width (sheets): xs–xl, a number of px, or "auto" */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'auto' | number;
  radius?: UIRadius;
  withCloseButton?: boolean;
  closeOnClickOutside?: boolean;
  closeOnEscape?: boolean;
  /** Blur behind the popup, in px */
  overlayBlur?: number;
  /** Footer buttons: stretched (phones) or at the end */
  footerAlign?: 'end' | 'stretch' | 'between';
  closeLabel?: string;
}

const W = { xs: 320, sm: 420, md: 560, lg: 720, xl: 900 } as const;

/** One popup for every case: a centred dialog, a sheet from any side, or full screen. Esc and the backdrop close it. */
export function Popup({ opened, onClose, title, children, footer, position = 'auto', size = 'md', radius = 'xl', withCloseButton = true,
  closeOnClickOutside = true, closeOnEscape = true, overlayBlur = 0, footerAlign = 'end', closeLabel = 'Close' }: PopupProps) {
  const phone = useMediaQuery('(max-width: 48em)');
  const pos = position === 'auto' ? (phone ? 'bottom' : 'center') : position;
  const foot = footer ? (
    <Group className={classes.footer} data-align={footerAlign} gap="sm" wrap="nowrap" justify={footerAlign === 'between' ? 'space-between' : 'flex-end'}>{footer}</Group>
  ) : null;
  const common = {
    opened, onClose, title, withCloseButton, closeOnClickOutside, closeOnEscape, radius: mr(radius),
    overlayProps: { blur: overlayBlur, backgroundOpacity: 0.5 },
    closeButtonProps: { 'aria-label': closeLabel },
    scrollAreaComponent: ScrollArea.Autosize,
    classNames: { content: classes.content, header: classes.header, title: classes.title, body: classes.body },
  };
  const inner = <><div className={classes.scroll}>{children}</div>{foot}</>;
  if (pos === 'bottom' || pos === 'left' || pos === 'right') {
    const s = typeof size === 'number' ? size : size === 'auto' ? 'auto' : pos === 'bottom' ? 'auto' : W[size];
    const { scrollAreaComponent: _sa, ...drawerProps } = common;
    void _sa;
    return <Drawer {...drawerProps} position={pos} size={s} styles={pos === 'bottom' && s === 'auto' ? { content: { height: 'auto', width: '100%', maxHeight: '92dvh', flex: '0 0 auto' } } : pos === 'bottom' ? { content: { maxHeight: '92dvh' } } : undefined}>{inner}</Drawer>;
  }
  return (
    <Modal {...common} fullScreen={pos === 'fullscreen'} centered={pos === 'center'} yOffset={pos === 'top' ? '6dvh' : undefined}
      size={typeof size === 'number' ? size : size === 'auto' ? 'auto' : W[size]}>
      {inner}
    </Modal>
  );
}
