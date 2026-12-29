import { CloseButton, TextInput, type TextInputProps } from '@mantine/core';
import { Icon } from '../Icon/Icon';
import { useT } from '@/lib/i18n';
import { fieldClassNames } from './fieldStyles';

export interface SearchFieldProps extends Omit<TextInputProps, 'onChange' | 'value'> {
  value: string;
  onChange: (value: string) => void;
}

/** A search box with a clear button. */
export function SearchField({ value, onChange, placeholder, ...rest }: SearchFieldProps) {
  const t = useT();
  return (
    <TextInput dir="auto" {...rest} type="search" value={value} onChange={e => onChange(e.currentTarget.value)} classNames={fieldClassNames}
      placeholder={placeholder ?? t('Search', 'ابحث')} aria-label={rest['aria-label'] ?? placeholder ?? t('Search', 'ابحث')}
      leftSection={<Icon name="search" size="sm" />}
      rightSection={value ? <CloseButton aria-label={t('Clear search', 'امسح البحث')} onClick={() => onChange('')} /> : null} />
  );
}
