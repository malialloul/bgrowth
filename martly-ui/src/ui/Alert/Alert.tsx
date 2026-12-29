import { Alert as MAlert } from '@mantine/core';
import type { ReactNode } from 'react';
import { mc, mr, type UIColor, type UIRadius } from '../color';
import { Icon, type IconName } from '../Icon/Icon';

export interface AlertProps {
  children?: ReactNode;
  title?: ReactNode;
  color?: UIColor;
  /** light (tinted) · filled · outline · default */
  variant?: 'light' | 'filled' | 'outline' | 'default';
  icon?: IconName | false;
  radius?: UIRadius;
  /** Shows × and calls onClose */
  onClose?: () => void;
}

const ICON: Record<UIColor, IconName> = { primary: 'info', offer: 'flame', success: 'check', warning: 'alert', danger: 'alert', whatsapp: 'wa', gray: 'info' };

/** A tinted message inside a page or form: guidance, success, a warning or an error. */
export function Alert({ children, title, color = 'primary', variant = 'light', icon, radius = 'md', onClose }: AlertProps) {
  return (
    <MAlert title={title} color={mc(color)} variant={variant} radius={mr(radius)} withCloseButton={!!onClose} onClose={onClose} closeButtonLabel="Close"
      role={color === 'danger' ? 'alert' : 'note'} icon={icon === false ? undefined : <Icon name={icon ?? ICON[color]} size={18} />}
      styles={{ message: { fontSize: 14 }, title: { fontWeight: 700 } }}>
      {children}
    </MAlert>
  );
}
