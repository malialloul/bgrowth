import { Group, Radio, Stack } from '@mantine/core';
import type { ReactNode } from 'react';
import { mc, type UIColor, type UISize } from '../color';

export interface RadioGroupProps {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  options: { value: string; label: ReactNode; hint?: ReactNode; disabled?: boolean }[];
  value: string | null;
  onChange: (value: string) => void;
  orientation?: 'vertical' | 'horizontal';
  color?: UIColor;
  size?: UISize;
  required?: boolean;
}

/** Pick exactly one from a short list. */
export function RadioGroup({ label, hint, error, options, value, onChange, orientation = 'vertical', color = 'primary', size = 'md', required }: RadioGroupProps) {
  const Wrap = orientation === 'horizontal' ? Group : Stack;
  return (
    <Radio.Group label={label} description={hint} error={error} value={value} onChange={onChange} withAsterisk={required}>
      <Wrap gap="sm" mt="xs">
        {options.map(o => <Radio key={o.value} value={o.value} label={o.label} description={o.hint} disabled={o.disabled} color={mc(color)} size={size} styles={{ label: { fontWeight: 600 } }} />)}
      </Wrap>
    </Radio.Group>
  );
}
