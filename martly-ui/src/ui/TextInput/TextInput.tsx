import { CloseButton, Loader, PasswordInput, TextInput as MTextInput } from '@mantine/core';
import { mr } from '../color';
import { fieldOrder, type FieldBase } from '../fieldProps';
import { Icon, type IconName } from '../Icon/Icon';

export interface TextInputProps extends FieldBase {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  type?: 'text' | 'email' | 'tel' | 'url' | 'search' | 'password' | 'number';
  leftIcon?: IconName;
  /** Shows "12/20" when maxLength is set */
  maxLength?: number;
  showCount?: boolean;
  /** An × to empty the field */
  clearable?: boolean;
  loading?: boolean;
  autoComplete?: string;
  inputMode?: 'text' | 'numeric' | 'tel' | 'email' | 'search' | 'url' | 'decimal';
}

/** A one-line field: label, hint, error, icon, counter, clear button and password toggle are all props. */
export function TextInput({ value, defaultValue, onChange, type = 'text', leftIcon, maxLength, showCount = true, clearable, loading, hint, radius = 'md', size = 'md', ...rest }: TextInputProps) {
  const len = String(value ?? defaultValue ?? '').length;
  const right = loading ? <Loader size="xs" />
    : clearable && value ? <CloseButton size="sm" aria-label="Clear" onClick={() => onChange?.('')} />
    : maxLength && showCount ? <span style={{ fontSize: 12, color: len >= maxLength * 0.9 ? 'var(--status-closed)' : 'var(--text-secondary)', fontVariantNumeric: 'tabular-nums' }} aria-live="polite">{len}/{maxLength}</span>
    : undefined;
  const common = {
    ...rest, value, defaultValue, maxLength, size, radius: mr(radius), description: hint, inputWrapperOrder: fieldOrder, dir: 'auto' as const,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => onChange?.(e.currentTarget.value),
    leftSection: leftIcon ? <Icon name={leftIcon} size={16} /> : undefined,
  };
  if (type === 'password') return <PasswordInput {...common} />;
  return <MTextInput {...common} type={type} rightSection={right} rightSectionWidth={maxLength && showCount && !clearable ? 56 : undefined} />;
}
