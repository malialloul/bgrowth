import { Checkbox, Group, Radio, Text } from '@mantine/core';
import type { ReactNode } from 'react';
import { mr, type UIRadius } from '../color';
import { Icon, type IconName } from '../Icon/Icon';
import classes from './ChoiceCard.module.css';

export interface ChoiceOption { value: string; title: ReactNode; hint?: ReactNode; icon?: IconName; disabled?: boolean }

export interface ChoiceCardGroupProps {
  options: ChoiceOption[];
  /** single: pick one · multi: pick several */
  mode?: 'single' | 'multi';
  value: string | string[];
  onChange: (value: any) => void;
  /** Accessible name */
  label: string;
  /** Minimum card width in the grid (px) */
  minWidth?: number;
  /** Show the round/square marker */
  withIndicator?: boolean;
  radius?: UIRadius;
}

/** Big tappable choices in a grid: icon, title, hint. */
export function ChoiceCardGroup({ options, mode = 'single', value, onChange, label, minWidth = 160, withIndicator = false, radius = 'md' }: ChoiceCardGroupProps) {
  const grid = { display: 'grid', gap: 8, gridTemplateColumns: `repeat(auto-fill, minmax(${minWidth}px, 1fr))` } as const;
  const body = (o: ChoiceOption, indicator: ReactNode) => (
    <Group wrap="nowrap" align="flex-start" gap="sm" justify="space-between">
      <Group wrap="nowrap" align="flex-start" gap="sm">
        {o.icon && <span className={classes.icon}><Icon name={o.icon} /></span>}
        <div style={{ minWidth: 0 }}><Text fw={600} lh={1.35}>{o.title}</Text>{o.hint && <Text size="sm" c="dimmed" lh={1.4}>{o.hint}</Text>}</div>
      </Group>
      {withIndicator && indicator}
    </Group>
  );
  if (mode === 'multi') {
    return (
      <Checkbox.Group value={Array.isArray(value) ? value : []} onChange={onChange} aria-label={label}>
        <div style={grid}>{options.map(o => <Checkbox.Card key={o.value} value={o.value} disabled={o.disabled} className={classes.card} radius={mr(radius)}>{body(o, <Checkbox.Indicator />)}</Checkbox.Card>)}</div>
      </Checkbox.Group>
    );
  }
  return (
    <Radio.Group value={String(value)} onChange={onChange} aria-label={label}>
      <div style={grid}>{options.map(o => <Radio.Card key={o.value} value={o.value} disabled={o.disabled} className={classes.card} radius={mr(radius)}>{body(o, <Radio.Indicator />)}</Radio.Card>)}</div>
    </Radio.Group>
  );
}
