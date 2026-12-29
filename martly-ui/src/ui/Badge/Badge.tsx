import { Badge as MBadge } from '@mantine/core';
import type { ReactNode } from 'react';
import { mc, mr, type UIColor, type UIRadius, type UISize } from '../color';
import { Icon, type IconName } from '../Icon/Icon';

export interface BadgeProps {
  children?: ReactNode;
  /** light (tinted, default) · filled · outline · dot · default */
  variant?: 'light' | 'filled' | 'outline' | 'dot' | 'default';
  color?: UIColor;
  size?: UISize;
  radius?: UIRadius;
  icon?: IconName;
  /** Stretches to its container */
  fullWidth?: boolean;
}

/** A small label or status. Pair the colour with words: colour alone isn't enough. */
export function Badge({ variant = 'light', color = 'gray', size = 'md', radius = 'full', icon, children, fullWidth }: BadgeProps) {
  return (
    <MBadge variant={variant} color={variant === 'default' ? undefined : mc(color)} size={size} radius={mr(radius)} tt="none" fullWidth={fullWidth}
      leftSection={icon ? <Icon name={icon} size={size === 'xs' || size === 'sm' ? 12 : 14} /> : undefined}
      styles={{ root: { fontWeight: 600, letterSpacing: 0 } }}>
      {children}
    </MBadge>
  );
}
