import { Checkbox as MCheckbox, type CheckboxProps as MCheckboxProps } from '@mantine/core';
import classes from './Choice.module.css';

export interface CheckboxProps extends Omit<MCheckboxProps, 'description'> {
  /** A second line under the label */
  hint?: React.ReactNode;
}

/** A checkbox with its label and an optional hint. */
export function Checkbox({ hint, ...rest }: CheckboxProps) {
  return <MCheckbox {...rest} description={hint} radius="sm" size="md" classNames={{ input: classes.check, label: classes.label, description: classes.hint }} />;
}
