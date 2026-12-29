import { Card as MCard, Text, Title, type CardProps as MCardProps } from '@mantine/core';
import type { ReactNode } from 'react';
import classes from './Card.module.css';

export interface CardProps extends Omit<MCardProps, 'title'> {
  title?: ReactNode;
  description?: ReactNode;
  /** Heading level of the title so each page keeps a clean outline */
  level?: 2 | 3 | 4;
  /** Inner padding (false for edge-to-edge lists and media) */
  padded?: boolean;
  /** Actions shown on the title row's end */
  actions?: ReactNode;
  children?: ReactNode;
}

/** The surface everything sits on. */
export function Card({ title, description, level = 3, padded = true, actions, children, className, ...rest }: CardProps) {
  return (
    <MCard {...rest} padding={padded ? 'lg' : 0} className={[classes.root, className].filter(Boolean).join(' ')}>
      {(title || actions) && (
        <div className={classes.head}>
          <div className={classes.titles}>
            {title && <Title order={level} className={classes.title}>{title}</Title>}
            {description && <Text size="sm" c="dimmed">{description}</Text>}
          </div>
          {actions && <div className={classes.actions}>{actions}</div>}
        </div>
      )}
      {children}
    </MCard>
  );
}
