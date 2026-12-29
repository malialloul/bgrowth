import { Select, type SelectProps } from '@mantine/core';
import { Icon } from '../Icon/Icon';
import { fieldClassNames } from './fieldStyles';

export interface SelectFieldProps extends SelectProps {
  hint?: React.ReactNode;
}

/** Pick one option from a list. Searchable when the list is long. */
export function SelectField({ hint, comboboxProps, ...rest }: SelectFieldProps) {
  return (
    <Select {...rest} description={hint} classNames={fieldClassNames} inputWrapperOrder={['label', 'description', 'input', 'error']}
      rightSection={<Icon name="down" size="sm" />} comboboxProps={{ radius: 'md', shadow: 'md', ...comboboxProps }} />
  );
}
