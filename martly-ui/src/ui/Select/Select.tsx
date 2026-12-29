import { MultiSelect, NativeSelect, Select as MSelect } from '@mantine/core';
import { mr } from '../color';
import { fieldOrder, type FieldBase } from '../fieldProps';
import { Icon, type IconName } from '../Icon/Icon';

export type SelectOption = string | { value: string; label: string; disabled?: boolean } | { group: string; items: (string | { value: string; label: string })[] };

export interface SelectProps extends FieldBase {
  options: SelectOption[];
  /** One value, or several with multiple */
  value?: string | string[] | null;
  onChange?: (value: any) => void;
  /** Pick several (shows pills) */
  multiple?: boolean;
  /** Type to filter the list */
  searchable?: boolean;
  clearable?: boolean;
  /** The phone's own picker (best for short lists on mobile) */
  native?: boolean;
  leftIcon?: IconName;
  maxValues?: number;
  nothingFound?: string;
  /** Where the list opens */
  dropdownPosition?: 'bottom' | 'top' | 'flip';
}

/** A dropdown to pick one or several options. Searchable, clearable, grouped, or the native picker. */
export function Select({ options, value, onChange, multiple, searchable, clearable, native, leftIcon, maxValues, nothingFound = 'Nothing found', dropdownPosition = 'flip', hint, radius = 'md', size = 'md', ...rest }: SelectProps) {
  const common = {
    ...rest, size, radius: mr(radius), description: hint, inputWrapperOrder: fieldOrder,
    leftSection: leftIcon ? <Icon name={leftIcon} size={16} /> : undefined,
  };
  if (native) {
    const flat = options.flatMap(o => (typeof o === 'object' && 'group' in o ? o.items : [o])) as (string | { value: string; label: string })[];
    return <NativeSelect {...common} data={flat} value={(value as string) ?? ''} onChange={e => onChange?.(e.currentTarget.value)} rightSection={<Icon name="down" size={16} />} />;
  }
  const combo = { radius: 'md', shadow: 'md', position: dropdownPosition === 'flip' ? undefined : dropdownPosition, middlewares: { flip: dropdownPosition === 'flip', shift: true } } as const;
  if (multiple) {
    return <MultiSelect {...common} data={options as never} value={(value as string[]) ?? []} onChange={onChange} searchable={searchable} clearable={clearable}
      maxValues={maxValues} nothingFoundMessage={nothingFound} comboboxProps={combo} hidePickedOptions={false} />;
  }
  return <MSelect {...common} data={options as never} value={(value as string) ?? null} onChange={onChange} searchable={searchable} clearable={clearable}
    nothingFoundMessage={nothingFound} comboboxProps={combo} allowDeselect={!!clearable} rightSection={clearable && value ? undefined : <Icon name="down" size={16} />} />;
}
