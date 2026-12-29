import { Button as MButton } from '@mantine/core';
import type { MouseEventHandler, ReactNode } from 'react';
import { mc, mr, type UIColor, type UIRadius, type UISize } from '../color';
import { Icon, type IconName } from '../Icon/Icon';

export type ButtonVariant = 'filled' | 'light' | 'outline' | 'default' | 'subtle' | 'transparent';

export interface ButtonProps {
  children?: ReactNode;
  /** filled (main action) · light · outline · default (white with a border) · subtle · transparent */
  variant?: ButtonVariant;
  /** primary · offer · success · warning · danger · whatsapp · gray */
  color?: UIColor;
  size?: UISize;
  radius?: UIRadius;
  /** Icon before the label */
  leftIcon?: IconName;
  /** Icon after the label (arrows flip in right-to-left) */
  rightIcon?: IconName;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  /** Turns the button into a link */
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  className?: string;
  'aria-label'?: string;
  'aria-pressed'?: boolean;
  'aria-haspopup'?: 'dialog' | 'menu' | 'listbox' | boolean;
}

const ICON = { xs: 14, sm: 16, md: 18, lg: 20, xl: 22 } as const;

/** A button. Variant, colour, size, radius and icons are all props. */
export function Button({ variant = 'filled', color = 'primary', size = 'md', radius = 'md', leftIcon, rightIcon, href, type = 'button', children, ...rest }: ButtonProps) {
  const common = {
    ...rest,
    variant,
    color: variant === 'default' ? undefined : mc(color),
    size,
    radius: mr(radius),
    leftSection: leftIcon ? <Icon name={leftIcon} size={ICON[size]} /> : undefined,
    rightSection: rightIcon ? <Icon name={rightIcon} size={ICON[size]} flipInRtl={rightIcon === 'right' || rightIcon === 'left'} /> : undefined,
    styles: { root: { fontWeight: 600 } },
  };
  return href != null ? <MButton component="a" href={href} {...common}>{children}</MButton> : <MButton type={type} {...common}>{children}</MButton>;
}
