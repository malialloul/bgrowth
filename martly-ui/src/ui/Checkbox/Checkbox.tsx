import { Checkbox as MCheckbox } from '@mantine/core';
import type { ReactNode } from 'react';
import { mc, type UIColor, type UISize } from '../color';

export interface CheckboxProps {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  /** Some, not all, of a group are on */
  indeterminate?: boolean;
  color?: UIColor;
  size?: UISize;
  labelPosition?: 'left' | 'right';
  disabled?: boolean;
}

/** A checkbox with its label, an optional hint and error. */
export function Checkbox({ label, hint, error, checked, defaultChecked, onChange, indeterminate, color = 'primary', size = 'md', labelPosition = 'right', disabled }: CheckboxProps) {
  return <MCheckbox label={label} description={hint} error={error} checked={checked} defaultChecked={defaultChecked} indeterminate={indeterminate}
    onChange={e => onChange?.(e.currentTarget.checked)} color={mc(color)} size={size} radius="sm" labelPosition={labelPosition} disabled={disabled}
    styles={{ label: { fontWeight: 600 } }} />;
}
