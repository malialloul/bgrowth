import { Card as MCard, Group, Text, Title, UnstyledButton } from '@mantine/core';
import type { ReactNode } from 'react';
import { mr, type UIRadius } from '../color';
import classes from './Card.module.css';

export interface CardProps {
  children?: ReactNode;
  title?: ReactNode;
  subtitle?: ReactNode;
  /** Buttons at the end of the title row */
  actions?: ReactNode;
  /** A row at the bottom, separated by a line */
  footer?: ReactNode;
  /** Media on top, edge to edge */
  image?: ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  radius?: UIRadius;
  shadow?: 'none' | 'sm' | 'md' | 'lg';
  withBorder?: boolean;
  /** The whole card is a button */
  onClick?: () => void;
  href?: string;
  /** Highlighted with the accent border */
  selected?: boolean;
  /** Heading level of the title */
  level?: 2 | 3 | 4;
}

const PAD = { none: 0, sm: 'sm', md: 'md', lg: 'lg' } as const;

/** A surface for one topic: optional media, title row, content and footer. Can be clickable or selected. */
export function Card({ children, title, subtitle, actions, footer, image, padding = 'lg', radius = 'lg', shadow = 'sm', withBorder = true, onClick, href, selected, level = 3 }: CardProps) {
  const clickable = !!(onClick || href);
  const body = (
    <MCard padding={PAD[padding]} radius={mr(radius)} shadow={shadow === 'none' ? undefined : shadow} withBorder={withBorder}
      className={classes.card} data-clickable={clickable || undefined} data-selected={selected || undefined}>
      {image && <MCard.Section mb={padding === 'none' ? 0 : 'md'}>{image}</MCard.Section>}
      {(title || actions) && (
        <Group justify="space-between" align="flex-start" wrap="nowrap" mb={children ? 'sm' : 0}>
          <div style={{ minWidth: 0 }}>
            {title && <Title order={level} fz={16} lh={1.35}>{title}</Title>}
            {subtitle && <Text size="sm" c="dimmed">{subtitle}</Text>}
          </div>
          {actions && <Group gap={6} wrap="nowrap">{actions}</Group>}
        </Group>
      )}
      {children}
      {footer && <MCard.Section withBorder inheritPadding py="sm" mt="md">{footer}</MCard.Section>}
    </MCard>
  );
  if (href) return <a href={href} className={classes.hit}>{body}</a>;
  if (onClick) return <UnstyledButton onClick={onClick} className={classes.hit} aria-pressed={selected}>{body}</UnstyledButton>;
  return body;
}
