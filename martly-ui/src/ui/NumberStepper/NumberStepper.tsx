import { ActionIcon, Group, Text } from '@mantine/core';
import { mr, type UIRadius, type UISize } from '../color';
import { Icon } from '../Icon/Icon';

export interface NumberStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  size?: UISize;
  radius?: UIRadius;
  /** What is counted, for screen readers */
  itemLabel?: string;
  /** At the minimum, the − becomes a bin (basket rows) */
  removeAtMin?: boolean;
  disabled?: boolean;
}

const PX = { xs: 28, sm: 32, md: 36, lg: 44, xl: 52 } as const;

/** − value + for quantities. */
export function NumberStepper({ value, onChange, min = 0, max = 99, step = 1, size = 'md', radius = 'md', itemLabel = 'item', removeAtMin, disabled }: NumberStepperProps) {
  const atMin = value - step < min;
  return (
    <Group gap={4} wrap="nowrap" role="group" aria-label={`Quantity of ${itemLabel}`} style={{ background: 'var(--qty-bg)', borderRadius: 12, padding: 3, display: 'inline-flex' }}>
      <ActionIcon variant="default" size={PX[size]} radius={mr(radius)} disabled={disabled || (atMin && !removeAtMin)} onClick={() => onChange(Math.max(min, value - step))}
        aria-label={removeAtMin && atMin ? `Remove ${itemLabel}` : `One less ${itemLabel}`}>
        <Icon name={removeAtMin && atMin ? 'trash' : 'minus'} size={16} />
      </ActionIcon>
      <Text component="output" fw={700} miw={28} ta="center" className="num" aria-live="polite">{value}</Text>
      <ActionIcon variant="default" size={PX[size]} radius={mr(radius)} disabled={disabled || value + step > max} onClick={() => onChange(Math.min(max, value + step))} aria-label={`One more ${itemLabel}`}>
        <Icon name="plus" size={16} />
      </ActionIcon>
    </Group>
  );
}
