import { TextInput, type TextInputProps } from '@mantine/core';
import { Icon, type IconName } from '../Icon/Icon';
import { fieldClassNames, fieldClasses } from './fieldStyles';

export interface TextFieldProps extends Omit<TextInputProps, 'leftSection'> {
  /** Help shown under the label */
  hint?: React.ReactNode;
  icon?: IconName;
  /** Shows "12/20" under the field when maxLength is set */
  showCount?: boolean;
}

/** A one-line text field with label, hint, error and an optional character count. */
export function TextField({ hint, icon, showCount = true, maxLength, value, defaultValue, ...rest }: TextFieldProps) {
  const len = String(value ?? defaultValue ?? '').length;
  const count = showCount && maxLength
    ? <span className={fieldClasses.counter} data-near={len >= maxLength * 0.9 || undefined} aria-live="polite">{len}/{maxLength}</span>
    : null;
  return (
    <TextInput dir="auto" {...rest} value={value} defaultValue={defaultValue} maxLength={maxLength} description={hint} classNames={fieldClassNames}
      leftSection={icon ? <Icon name={icon} size="sm" /> : undefined}
      inputWrapperOrder={['label', 'description', 'input', 'error']}
      rightSection={count} rightSectionWidth={count ? 56 : undefined} />
  );
}
