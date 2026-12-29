import { Switch as MSwitch } from '@mantine/core';
import type { ReactNode } from 'react';
import { mc, type UIColor, type UISize } from '../color';

export interface SwitchProps {
  label: ReactNode;
  hint?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  /** warning (amber) suits "paused" states */
  color?: UIColor;
  size?: UISize;
  /** Label before the switch (settings rows) or after */
  labelPosition?: 'left' | 'right';
  /** Words inside the track */
  onLabel?: string;
  offLabel?: string;
  disabled?: boolean;
}

/** On/off for settings that apply right away. */
export function Switch({ label, hint, checked, defaultChecked, onChange, color = 'primary', size = 'md', labelPosition = 'left', onLabel, offLabel, disabled }: SwitchProps) {
  return <MSwitch label={label} description={hint} checked={checked} defaultChecked={defaultChecked} onChange={e => onChange?.(e.currentTarget.checked)}
    color={mc(color)} size={size} labelPosition={labelPosition} onLabel={onLabel} offLabel={offLabel} disabled={disabled}
    styles={{ label: { fontWeight: 600 }, body: { justifyContent: 'space-between', gap: 16 } }} />;
}
