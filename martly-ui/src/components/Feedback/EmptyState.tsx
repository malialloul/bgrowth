import { EmptyState as MEmptyState } from '@mantine/core';
import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import classes from './Feedback.module.css';

export interface EmptyStateProps {
  icon?: IconName;
  title: ReactNode;
  description?: ReactNode;
  /** The action that fills the empty list */
  action?: ReactNode;
}

/** What an empty list says, and the action that fills it. */
export function EmptyState({ icon = 'inbox', title, description, action }: EmptyStateProps) {
  return (
    <MEmptyState icon={<Icon name={icon} size="lg" />} title={title} description={description} withIndicatorBackground
      classNames={{ root: classes.empty }} py="xl"
      vars={() => ({ root: { '--empty-state-indicator-bg': 'var(--empty-icon-bg)', '--empty-state-indicator-color': 'var(--empty-icon)' } })}>
      {action && <MEmptyState.Actions>{action}</MEmptyState.Actions>}
    </MEmptyState>
  );
}
