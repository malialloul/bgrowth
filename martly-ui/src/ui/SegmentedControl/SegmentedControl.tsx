import { SegmentedControl as MSeg } from '@mantine/core';
import type { ReactNode } from 'react';
import { mc, mr, type UIColor, type UIRadius, type UISize } from '../color';

export interface SegmentedControlProps {
  options: { value: string; label: ReactNode; disabled?: boolean }[];
  value: string;
  onChange: (value: string) => void;
  /** Accessible name */
  label: string;
  size?: UISize;
  radius?: UIRadius;
  /** Leave empty for the white "card" look; give a colour for a filled indicator */
  color?: UIColor;
  fullWidth?: boolean;
  orientation?: 'horizontal' | 'vertical';
  disabled?: boolean;
}

/** Two to five exclusive options in one track. */
export function SegmentedControl({ options, value, onChange, label, size = 'md', radius = 'md', color, fullWidth = true, orientation = 'horizontal', disabled }: SegmentedControlProps) {
  return <MSeg data={options} value={value} onChange={onChange} aria-label={label} size={size} radius={mr(radius)} color={mc(color)}
    fullWidth={fullWidth} orientation={orientation} disabled={disabled} styles={{ label: { fontWeight: 600 } }} />;
}
