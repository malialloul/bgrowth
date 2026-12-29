import { Badge as MBadge, type BadgeProps as MBadgeProps } from '@mantine/core';
import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import classes from './Badge.module.css';

export type BadgeTone = 'open' | 'closed' | 'paused' | 'offer' | 'accent' | 'danger' | 'neutral' | 'group';

export interface BadgeProps extends Omit<MBadgeProps, 'variant' | 'leftSection' | 'color' | 'children'> {
  children?: ReactNode;
  /** open (green) · closed / paused (amber) · offer · accent (blue) · danger · neutral · group */
  tone?: BadgeTone;
  icon?: IconName;
}

const TONE: Record<BadgeTone, [string, string]> = {
  open: ['--badge-open-bg', '--badge-open-text'], closed: ['--badge-closed-bg', '--badge-closed-text'], paused: ['--badge-closed-bg', '--badge-closed-text'],
  offer: ['--badge-offer-bg', '--badge-offer-text'], accent: ['--badge-accent-bg', '--badge-accent-text'], danger: ['--badge-danger-bg', '--badge-danger-text'],
  neutral: ['--badge-neutral-bg', '--badge-neutral-text'], group: ['--group-badge-bg', '--group-badge-text'],
};

/** A small status or label pill. Never the only way to show a status: pair the colour with words. */
export function Badge({ tone = 'neutral', icon, className, size = 'md', ...rest }: BadgeProps) {
  return (
    <MBadge {...rest} size={size} radius="xl" tt="none" variant="light"
      vars={() => ({ root: { '--badge-bg': `var(${TONE[tone][0]})`, '--badge-color': `var(${TONE[tone][1]})`, '--badge-bd': '0' } })}
      className={[classes.root, className].filter(Boolean).join(' ')}
      leftSection={icon ? <Icon name={icon} size={14} /> : undefined} />
  );
}
