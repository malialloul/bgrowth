import { ActionIcon, Group, Text } from '@mantine/core';
import { Icon } from '../Icon/Icon';
import { useT } from '@/lib/i18n';
import classes from './Choice.module.css';

export interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  /** What is being counted, for screen readers: "Cheese manakish" */
  itemLabel: string;
}

/** − value + for quantities in the basket. */
export function QuantityStepper({ value, onChange, min = 0, max = 99, itemLabel }: QuantityStepperProps) {
  const t = useT();
  return (
    <Group gap={4} className={classes.qty} wrap="nowrap" role="group" aria-label={t(`Quantity of ${itemLabel}`, `كمية ${itemLabel}`)}>
      <ActionIcon variant="default" size={36} radius="md" disabled={value <= min} onClick={() => onChange(value - 1)} aria-label={t(`One less ${itemLabel}`, `أنقص ${itemLabel}`)}>
        <Icon name={value === 1 && min === 0 ? 'trash' : 'minus'} size="sm" />
      </ActionIcon>
      <Text component="output" fw={700} miw={28} ta="center" className="num" aria-live="polite">{value}</Text>
      <ActionIcon variant="default" size={36} radius="md" disabled={value >= max} onClick={() => onChange(value + 1)} aria-label={t(`One more ${itemLabel}`, `أضف ${itemLabel}`)}>
        <Icon name="plus" size="sm" />
      </ActionIcon>
    </Group>
  );
}
