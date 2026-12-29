import { Button as MButton, type ButtonProps as MButtonProps } from '@mantine/core';
import type { MouseEventHandler, ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import classes from './Button.module.css';

export type ButtonVariant = 'default' | 'primary' | 'offer' | 'danger' | 'dangerOutline' | 'ghost' | 'whatsapp';

export interface ButtonProps extends Omit<MButtonProps, 'variant' | 'size' | 'leftSection' | 'rightSection' | 'children'> {
  children?: ReactNode;
  /** default · primary (the main action) · offer · danger (final, removes something) · dangerOutline (risky, not final) · ghost · whatsapp */
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  /** Icon before the label */
  icon?: IconName;
  /** Icon after the label (flips in right-to-left for arrows) */
  iconEnd?: IconName;
  /** Renders a link */
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
}

const MANTINE_VARIANT: Record<ButtonVariant, MButtonProps['variant']> = {
  default: 'default', primary: 'filled', offer: 'filled', danger: 'filled', dangerOutline: 'outline', ghost: 'subtle', whatsapp: 'outline',
};
const HEIGHT = { sm: 36, md: 44, lg: 52 } as const;

/* Martly tokens for each variant, applied through Mantine's own CSS variables */
const VARS: Record<ButtonVariant, Record<string, string>> = {
  default: { '--button-bg': 'var(--btn-bg)', '--button-color': 'var(--btn-text)', '--button-bd': '1px solid var(--btn-border)', '--button-hover': 'var(--btn-hover-bg)' },
  primary: { '--button-bg': 'var(--btn-primary-bg)', '--button-color': 'var(--btn-primary-text)', '--button-bd': '1px solid transparent', '--button-hover': 'color-mix(in srgb, var(--btn-primary-bg) 88%, black)' },
  offer: { '--button-bg': 'var(--btn-offer-bg)', '--button-color': 'var(--btn-offer-text)', '--button-bd': '1px solid transparent', '--button-hover': 'color-mix(in srgb, var(--btn-offer-bg) 85%, var(--bg-canvas))' },
  danger: { '--button-bg': 'var(--btn-danger-bg)', '--button-color': 'var(--btn-danger-text)', '--button-bd': '1px solid transparent', '--button-hover': 'color-mix(in srgb, var(--btn-danger-bg) 88%, black)' },
  dangerOutline: { '--button-bg': 'transparent', '--button-color': 'var(--btn-danger-o-text)', '--button-bd': '1px solid var(--btn-danger-o-border)', '--button-hover': 'var(--btn-danger-o-hover-bg)' },
  ghost: { '--button-bg': 'transparent', '--button-color': 'var(--text-primary)', '--button-bd': '1px solid transparent', '--button-hover': 'var(--bg-elevated)' },
  whatsapp: { '--button-bg': 'var(--bg-surface)', '--button-color': 'var(--btn-wa-text)', '--button-bd': '1px solid var(--btn-wa-border)', '--button-hover': 'var(--wa-bubble)' },
};

/** The action button. One primary button per screen area; danger only for actions that remove something. */
export function Button({ variant = 'default', size = 'md', icon, iconEnd, href, className, children, type = 'button', ...rest }: ButtonProps) {
  const iconSize = size === 'sm' ? 'sm' : 'md';
  const shared = {
    ...rest,
    variant: MANTINE_VARIANT[variant],
    vars: () => ({ root: VARS[variant] }),
    h: HEIGHT[size],
    px: size === 'sm' ? 12 : size === 'lg' ? 22 : 16,
    fz: size === 'lg' ? 16 : 14,
    className: [classes.root, classes[variant], className].filter(Boolean).join(' '),
    leftSection: variant === 'whatsapp' ? <Icon name="wa" size={iconSize} /> : icon ? <Icon name={icon} size={iconSize} /> : undefined,
    rightSection: iconEnd ? <Icon name={iconEnd} size={iconSize} flipInRtl={iconEnd === 'right' || iconEnd === 'left'} /> : undefined,
  };
  return href != null
    ? <MButton component="a" href={href} {...shared}>{children}</MButton>
    : <MButton type={type} {...shared}>{children}</MButton>;
}
