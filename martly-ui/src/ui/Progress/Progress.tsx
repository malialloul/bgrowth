import { Group, Progress as MProgress, Text } from '@mantine/core';
import { mc, type UIColor, type UISize } from '../color';

export interface ProgressProps {
  /** 0–100 */
  value: number;
  color?: UIColor;
  size?: UISize;
  /** Text above the bar, e.g. "4 of 8 joined" */
  label?: string;
  /** Show the percent on the end */
  showValue?: boolean;
  striped?: boolean;
  animated?: boolean;
}

/** How far something has got: people joined a group offer, profile completed. */
export function Progress({ value, color = 'primary', size = 'sm', label, showValue, striped, animated }: ProgressProps) {
  return (
    <div>
      {(label || showValue) && <Group justify="space-between" mb={4}>{label && <Text size="sm">{label}</Text>}{showValue && <Text size="sm" fw={600} className="num">{Math.round(value)}%</Text>}</Group>}
      <MProgress value={value} color={mc(color)} size={size} radius="xl" striped={striped} animated={animated} aria-label={label ?? `${Math.round(value)}%`} />
    </div>
  );
}
