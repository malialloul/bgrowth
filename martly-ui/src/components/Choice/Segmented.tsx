import { SegmentedControl, type SegmentedControlProps } from '@mantine/core';
import classes from './Choice.module.css';

export interface SegmentedProps extends Omit<SegmentedControlProps, 'data'> {
  /** Two to five exclusive options */
  options: { value: string; label: React.ReactNode; disabled?: boolean }[];
  /** Accessible name of the group */
  label: string;
}

/** Two to five exclusive options in one track. */
export function Segmented({ options, label, fullWidth = true, ...rest }: SegmentedProps) {
  return (
    <SegmentedControl {...rest} data={options} fullWidth={fullWidth} radius="md" aria-label={label}
      classNames={{ root: classes.segRoot, indicator: classes.segIndicator, label: classes.segLabel }} />
  );
}
