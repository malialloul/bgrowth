import { ActionIcon, Indicator, Tooltip } from '@mantine/core';
import type { MouseEventHandler } from 'react';
import { mc, mr, type UIColor, type UIRadius, type UISize } from '../color';
import { Icon, type IconName } from '../Icon/Icon';

export interface IconButtonProps {
  icon: IconName;
  /** Accessible name; also the tooltip */
  label: string;
  variant?: 'filled' | 'light' | 'outline' | 'default' | 'subtle' | 'transparent';
  color?: UIColor;
  size?: UISize;
  radius?: UIRadius;
  /** A number bubble (unread, basket). 0 hides it. */
  count?: number;
  /** For toggles like Save or Mute */
  pressed?: boolean;
  withTooltip?: boolean;
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
  loading?: boolean;
  disabled?: boolean;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
}

const PX = { xs: 28, sm: 36, md: 44, lg: 52, xl: 60 } as const;
const IC = { xs: 14, sm: 16, md: 20, lg: 22, xl: 26 } as const;

/** A square button with only an icon. Always has a label for screen readers. */
export function IconButton({ icon, label, variant = 'default', color = 'primary', size = 'md', radius = 'md', count, pressed, withTooltip = true, tooltipPosition = 'top', href, ...rest }: IconButtonProps) {
  const v = pressed && (variant === 'default' || variant === 'subtle') ? 'light' : variant;
  const props = { ...rest, variant: v, color: v === 'default' ? undefined : mc(color), size: PX[size], radius: mr(radius), 'aria-label': label, 'aria-pressed': pressed };
  const btn = href != null
    ? <ActionIcon component="a" href={href} {...props}><Icon name={icon} size={IC[size]} /></ActionIcon>
    : <ActionIcon {...props}><Icon name={icon} size={IC[size]} /></ActionIcon>;
  const withCount = count ? <Indicator label={count > 99 ? '99+' : count} size={18} offset={4} color={mc('offer')} aria-hidden styles={{ indicator: { fontWeight: 700 } }}>{btn}</Indicator> : btn;
  return withTooltip ? <Tooltip label={label} position={tooltipPosition} openDelay={400} withArrow>{withCount}</Tooltip> : withCount;
}
