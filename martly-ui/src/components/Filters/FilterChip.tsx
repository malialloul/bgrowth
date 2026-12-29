import { UnstyledButton } from '@mantine/core';
import { forwardRef, type ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import classes from './Filters.module.css';

export interface FilterChipProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'children' | 'color' | 'type'> {
  children: ReactNode;
  active?: boolean;
  icon?: IconName;
  /** A number after the label, e.g. how many posts match */
  count?: number;
  /** Shows a ▾ and tells screen readers the chip opens a menu */
  menu?: boolean;
  expanded?: boolean;
  onClick?: () => void;
  disabled?: boolean;
}

/** A filter or choice pill. active fills it with the accent colour. */
export const FilterChip = forwardRef<HTMLButtonElement, FilterChipProps>(function FilterChip(
  { children, active, icon, count, menu, expanded, onClick, disabled, className, ...rest }, ref) {
  return (
    <UnstyledButton ref={ref} className={[classes.chip, className].filter(Boolean).join(' ')} data-active={active || undefined} onClick={onClick} disabled={disabled}
      aria-pressed={menu || rest.role ? undefined : !!active} aria-haspopup={menu ? 'menu' : undefined} aria-expanded={menu ? !!expanded : undefined} {...rest}>
      {icon && <Icon name={icon} size="sm" />}
      <span>{children}</span>
      {count != null && <span className={classes.chipCount}>{count}</span>}
      {menu && <Icon name="down" size={14} className={classes.caret} />}
    </UnstyledButton>
  );
});
