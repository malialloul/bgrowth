import { EmptyState as MEmptyState } from '@mantine/core';
import type { ReactNode } from 'react';
import { mc, type UIColor } from '../color';
import { Icon, type IconName } from '../Icon/Icon';

export interface EmptyStateProps {
  title: ReactNode;
  description?: ReactNode;
  icon?: IconName;
  /** The action that fills the empty list */
  action?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /** Grey circle, or a colour */
  color?: UIColor;
  align?: 'center' | 'left';
}

/** What an empty list says, and how to fill it. */
export function EmptyState({ title, description, icon = 'inbox', action, size = 'md', color, align = 'center' }: EmptyStateProps) {
  return (
    <MEmptyState title={title} description={description} size={size} align={align} icon={<Icon name={icon} size={size === 'lg' ? 32 : size === 'sm' ? 20 : 26} />}
      variant={color ? 'light' : undefined} color={mc(color)} withIndicatorBackground py="lg">
      {action && <MEmptyState.Actions>{action}</MEmptyState.Actions>}
    </MEmptyState>
  );
}
