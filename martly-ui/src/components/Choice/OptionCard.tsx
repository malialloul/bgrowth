import { Checkbox, Group, Radio, Text, UnstyledButton } from '@mantine/core';
import { Icon, type IconName } from '../Icon/Icon';
import classes from './Choice.module.css';

export interface OptionCardProps {
  value: string;
  title: React.ReactNode;
  hint?: React.ReactNode;
  icon?: IconName;
  disabled?: boolean;
}

export interface OptionCardGroupProps {
  options: OptionCardProps[];
  /** radio: pick one · check: pick several */
  mode?: 'radio' | 'check';
  value: string | string[];
  onChange: (value: any) => void;
  /** Accessible name of the group */
  label: string;
  /** Minimum card width in the grid */
  minWidth?: number;
}

/** Big tappable choices: icon, title, hint. Used for the post type, delivery method, etc. */
export function OptionCardGroup({ options, mode = 'radio', value, onChange, label, minWidth = 160 }: OptionCardGroupProps) {
  const grid = { display: 'grid', gap: 8, gridTemplateColumns: `repeat(auto-fill, minmax(${minWidth}px, 1fr))` } as const;
  const body = (o: OptionCardProps) => (
    <Group wrap="nowrap" align="flex-start" gap="sm">
      {o.icon && <span className={classes.optIcon}><Icon name={o.icon} /></span>}
      <div style={{ minWidth: 0 }}>
        <Text fw={600} size="md" lh={1.35}>{o.title}</Text>
        {o.hint && <Text size="sm" c="dimmed" lh={1.4}>{o.hint}</Text>}
      </div>
    </Group>
  );
  if (mode === 'check') {
    const v = Array.isArray(value) ? value : [];
    return (
      <Checkbox.Group value={v} onChange={onChange} aria-label={label}>
        <div style={grid}>
          {options.map(o => (
            <Checkbox.Card key={o.value} value={o.value} disabled={o.disabled} className={classes.opt} radius="md">
              <Group wrap="nowrap" align="flex-start" justify="space-between" gap="sm">{body(o)}<Checkbox.Indicator radius="sm" /></Group>
            </Checkbox.Card>
          ))}
        </div>
      </Checkbox.Group>
    );
  }
  return (
    <Radio.Group value={String(value)} onChange={onChange} aria-label={label}>
      <div style={grid}>
        {options.map(o => (
          <Radio.Card key={o.value} value={o.value} disabled={o.disabled} className={classes.opt} radius="md">
            {body(o)}
          </Radio.Card>
        ))}
      </div>
    </Radio.Group>
  );
}

/** A single option card button (for one-off choices outside a group). */
export function OptionCard({ title, hint, icon, active, onClick }: Omit<OptionCardProps, 'value'> & { active?: boolean; onClick?: () => void }) {
  return (
    <UnstyledButton className={classes.opt} data-checked={active || undefined} aria-pressed={active} onClick={onClick}>
      <Group wrap="nowrap" align="flex-start" gap="sm">
        {icon && <span className={classes.optIcon}><Icon name={icon} /></span>}
        <div><Text fw={600}>{title}</Text>{hint && <Text size="sm" c="dimmed">{hint}</Text>}</div>
      </Group>
    </UnstyledButton>
  );
}
