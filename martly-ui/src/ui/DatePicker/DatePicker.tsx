import { DateInput, DatePickerInput, DateTimePicker, TimeInput } from '@mantine/dates';
import { Group, Text } from '@mantine/core';
import { mr } from '../color';
import { fieldOrder, type FieldBase } from '../fieldProps';
import { Icon } from '../Icon/Icon';

export type DateMode = 'date' | 'datetime' | 'time' | 'range' | 'datetimeRange';

export interface DatePickerProps extends FieldBase {
  /** date · datetime · time · range (two dates) · datetimeRange (start and end with time) */
  mode?: DateMode;
  /** "YYYY-MM-DD", "YYYY-MM-DD HH:mm:ss" or "HH:mm"; for ranges [start, end] */
  value?: string | null | [string | null, string | null];
  onChange?: (value: any) => void;
  minDate?: string | Date;
  maxDate?: string | Date;
  /** No dates before today */
  futureOnly?: boolean;
  clearable?: boolean;
  /** How the value is shown, dayjs format */
  format?: string;
  /** Labels for the two fields of datetimeRange */
  startLabel?: string;
  endLabel?: string;
  /** Message when the end is before the start */
  orderError?: string;
  /** Open the calendar in a popup (phones) or a dropdown */
  dropdownType?: 'popover' | 'modal';
}

/** Date, date and time, time, or a range. A range can never end before it starts. */
export function DatePicker({ mode = 'date', value, onChange, minDate, maxDate, futureOnly, clearable = true, format, startLabel = 'Starts', endLabel = 'Ends',
  orderError = 'The end must be after the start.', dropdownType = 'popover', hint, radius = 'md', size = 'md', label, error, required, ...rest }: DatePickerProps) {
  const min = futureOnly ? new Date() : minDate;
  const common = { ...rest, size, radius: mr(radius), description: hint, inputWrapperOrder: fieldOrder, required, dropdownType, clearable };
  if (mode === 'time') return <TimeInput {...common} label={label} error={error} value={(value as string) ?? ''} onChange={e => onChange?.(e.currentTarget.value)} leftSection={<Icon name="clock" size={16} />} />;
  if (mode === 'date') return <DateInput {...common} label={label} error={error} value={(value as string) ?? null} onChange={onChange} minDate={min} maxDate={maxDate} valueFormat={format ?? 'ddd D MMM YYYY'} leftSection={<Icon name="cal" size={16} />} />;
  if (mode === 'datetime') return <DateTimePicker {...common} label={label} error={error} value={(value as string) ?? null} onChange={onChange} minDate={min} maxDate={maxDate} valueFormat={format ?? 'ddd D MMM, HH:mm'} leftSection={<Icon name="cal" size={16} />} />;
  if (mode === 'range') {
    const v = (Array.isArray(value) ? value : [null, null]) as [string | null, string | null];
    return <DatePickerInput {...common} type="range" label={label} error={error} value={v} onChange={onChange} minDate={min} maxDate={maxDate} valueFormat={format ?? 'D MMM YYYY'} leftSection={<Icon name="cal" size={16} />} />;
  }
  const [s, e] = (Array.isArray(value) ? value : [null, null]) as [string | null, string | null];
  const bad = !!s && !!e && e <= s;
  return (
    <div>
      {label && <Text fw={600} size="sm" mb={6}>{label}{required && <Text span c="var(--destructive)"> *</Text>}</Text>}
      <Group grow align="flex-start" gap="md" wrap="wrap">
        <DateTimePicker {...common} label={startLabel} withAsterisk={required} value={s} onChange={v => onChange?.([v, e])} minDate={min} maxDate={e ?? maxDate}
          valueFormat={format ?? 'ddd D MMM, HH:mm'} leftSection={<Icon name="cal" size={16} />} style={{ minWidth: 220 }} />
        <DateTimePicker {...common} label={endLabel} withAsterisk={required} value={e} onChange={v => onChange?.([s, v])} minDate={s ? new Date(s) : min} maxDate={maxDate}
          valueFormat={format ?? 'ddd D MMM, HH:mm'} leftSection={<Icon name="clock" size={16} />} error={bad ? orderError : undefined} style={{ minWidth: 220 }} />
      </Group>
      {error && !bad && <Text size="sm" c="var(--error-text)" mt={6} role="alert">{error}</Text>}
    </div>
  );
}
