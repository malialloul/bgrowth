import { Switch as MSwitch, type SwitchProps as MSwitchProps } from '@mantine/core';
import classes from './Choice.module.css';

export interface SwitchProps extends Omit<MSwitchProps, 'description'> {
  hint?: React.ReactNode;
  /** amber for "paused"-type states (orders paused, shop closed) */
  tone?: 'default' | 'amber';
}

/** On/off toggle for settings that apply right away. */
export function Switch({ hint, tone = 'default', className, ...rest }: SwitchProps) {
  return (
    <MSwitch {...rest} description={hint} size="md" labelPosition="left"
      className={[tone === 'amber' ? classes.amber : '', className].filter(Boolean).join(' ')}
      classNames={{ track: classes.track, label: classes.label, description: classes.hint, body: classes.switchBody }} />
  );
}
