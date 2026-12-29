import { ActionIcon, Indicator, Tooltip, type ActionIconProps } from '@mantine/core';
import type { MouseEventHandler } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import classes from './IconButton.module.css';

export interface IconButtonProps extends Omit<ActionIconProps, 'children' | 'variant' | 'size'> {
  icon: IconName;
  /** Accessible name, also shown as a tooltip */
  label: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'ghost' | 'primary';
  /** A number bubble, e.g. unread messages. 0 hides it. */
  count?: number;
  /** Toggle buttons (save, mute) report their state */
  pressed?: boolean;
  /** Show the label as a tooltip on hover and focus */
  withTooltip?: boolean;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
}

const PX = { sm: 36, md: 44, lg: 52 } as const;
const VARS = {
  default: { '--ai-bg': 'var(--iconbtn-bg)', '--ai-color': 'var(--text-primary)', '--ai-bd': '1px solid var(--iconbtn-border)', '--ai-hover': 'var(--iconbtn-hover-bg)' },
  ghost: { '--ai-bg': 'transparent', '--ai-color': 'var(--text-primary)', '--ai-bd': '1px solid transparent', '--ai-hover': 'var(--bg-elevated)' },
  primary: { '--ai-bg': 'var(--accent-primary)', '--ai-color': 'var(--on-accent)', '--ai-bd': '1px solid transparent', '--ai-hover': 'color-mix(in srgb, var(--accent-primary) 88%, black)' },
};

/** A square button with only an icon. Always give it a label. */
export function IconButton({ icon, label, size = 'md', variant = 'default', count, pressed, withTooltip = true, href, className, ...rest }: IconButtonProps) {
  const props = {
    ...rest,
    size: PX[size],
    vars: () => ({ root: pressed ? { ...VARS[variant], '--ai-color': 'var(--iconbtn-pressed)' } : VARS[variant] }),
    variant: variant === 'primary' ? 'filled' : variant === 'ghost' ? 'subtle' : 'default',
    className: [classes.root, classes[variant], className].filter(Boolean).join(' '),
    'aria-label': label,
    'aria-pressed': pressed,
  } as const;
  const btn = href != null
    ? <ActionIcon component="a" href={href} {...props}><Icon name={icon} size={size === 'sm' ? 'sm' : 'md'} /></ActionIcon>
    : <ActionIcon {...props}><Icon name={icon} size={size === 'sm' ? 'sm' : 'md'} /></ActionIcon>;
  const withCount = count ? (
    <Indicator label={count > 99 ? '99+' : count} size={18} offset={4} classNames={{ indicator: classes.count }} aria-hidden>
      {btn}
    </Indicator>
  ) : btn;
  return withTooltip ? <Tooltip label={label} openDelay={400} withArrow>{withCount}</Tooltip> : withCount;
}
