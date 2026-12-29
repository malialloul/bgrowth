import { Button as MButton } from '@mantine/core';
import { forwardRef, type ReactNode } from 'react';
import { mc, type UIColor, type UISize } from '../color';
import { Icon, type IconName } from '../Icon/Icon';
import classes from './Chip.module.css';

export interface ChipProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color' | 'children'> {
  children?: ReactNode;
  /** Selected: filled with the colour */
  active?: boolean;
  /** How an unselected chip looks: outline (border) · light (tinted) · subtle (grey) */
  variant?: 'outline' | 'light' | 'subtle';
  color?: UIColor;
  size?: UISize;
  icon?: IconName;
  /** A number after the label */
  count?: number;
  /** Shows ▾ — the chip opens a menu */
  withCaret?: boolean;
  /** Shows × and calls this when it is pressed */
  onRemove?: () => void;
}

/** A pill for filters and choices. Toggle it with active, give it a count, a caret or a remove button. */
export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { children, active, variant = 'subtle', color = 'primary', size = 'sm', icon, count, withCaret, onRemove, disabled, className, ...rest }, ref) {
  const unselected = variant === 'outline' ? 'default' : variant === 'light' ? 'light' : 'default';
  return (
    <MButton ref={ref} component="button" type="button" radius={999} size={size} disabled={disabled}
      variant={active ? 'filled' : unselected} color={active || variant === 'light' ? mc(color) : undefined}
      className={[classes.chip, !active && variant === 'subtle' ? classes.subtle : '', className].filter(Boolean).join(' ')}
      aria-pressed={rest['aria-haspopup'] || rest.role ? undefined : !!active}
      leftSection={icon ? <Icon name={icon} size={16} /> : undefined}
      rightSection={withCaret ? <Icon name="down" size={14} /> : onRemove ? (
        <span role="button" tabIndex={0} aria-label="Remove" className={classes.remove}
          onClick={e => { e.stopPropagation(); onRemove(); }} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); onRemove(); } }}>
          <Icon name="x" size={14} />
        </span>
      ) : undefined}
      {...rest}>
      {children}{count != null && <span className={classes.count}>{count}</span>}
    </MButton>
  );
});
