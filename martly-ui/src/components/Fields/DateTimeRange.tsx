import { DateTimePicker } from '@mantine/dates';
import { Group, Text } from '@mantine/core';
import { Icon } from '../Icon/Icon';
import { useT } from '@/lib/i18n';
import { fieldClassNames } from './fieldStyles';

export interface DateTimeRangeProps {
  start: string | null;
  end: string | null;
  onChange: (range: { start: string | null; end: string | null }) => void;
  startLabel?: string;
  endLabel?: string;
  /** Both dates must be filled */
  required?: boolean;
  /** Show only the end (polls, hiring posts) */
  endOnly?: boolean;
  /** No dates before now */
  futureOnly?: boolean;
  error?: string;
}

/** Start and end date with time. The end can never be before the start. */
export function DateTimeRange({ start, end, onChange, startLabel, endLabel, required, endOnly, futureOnly = true, error }: DateTimeRangeProps) {
  const t = useT();
  const bad = !!start && !!end && end <= start;
  const now = new Date();
  return (
    <div>
      <Group grow align="flex-start" gap="md" wrap="wrap">
        {!endOnly && (
          <DateTimePicker label={startLabel ?? t('Starts', 'يبدأ')} value={start} withAsterisk={required} clearable={!required}
            onChange={v => onChange({ start: v, end })} minDate={futureOnly ? now : undefined} maxDate={end ?? undefined}
            leftSection={<Icon name="cal" size="sm" />} classNames={fieldClassNames} valueFormat="ddd D MMM, HH:mm" style={{ minWidth: 220 }} />
        )}
        <DateTimePicker label={endLabel ?? t('Ends', 'ينتهي')} value={end} withAsterisk={required} clearable={!required}
          onChange={v => onChange({ start, end: v })} minDate={start ? new Date(start) : futureOnly ? now : undefined}
          leftSection={<Icon name="clock" size="sm" />} classNames={fieldClassNames} valueFormat="ddd D MMM, HH:mm"
          error={bad ? t('The end must be after the start.', 'يجب أن يكون الانتهاء بعد البدء.') : undefined} style={{ minWidth: 220 }} />
      </Group>
      {error && !bad && <Text size="sm" c="var(--error-text)" mt={6} role="alert">{error}</Text>}
    </div>
  );
}
