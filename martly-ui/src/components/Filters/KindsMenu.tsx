import { Checkbox, Menu, Text } from '@mantine/core';
import { useT } from '@/lib/i18n';
import type { IconName } from '../Icon/Icon';
import { FilterChip } from './FilterChip';
import classes from './Filters.module.css';

export interface KindsMenuProps {
  /** The chip's label, e.g. "Event" */
  label: string;
  icon?: IconName;
  kinds: { value: string; label: string; count?: number }[];
  /** Chosen kinds. Empty = all kinds. */
  value: string[];
  onChange: (value: string[]) => void;
  /** The chip itself is on (its type is the one being filtered) */
  active?: boolean;
  total?: number;
}

/** A chip that opens a menu to pick one or more kinds, e.g. Event → Workshop and Opening. */
export function KindsMenu({ label, icon, kinds, value, onChange, active, total }: KindsMenuProps) {
  const t = useT();
  const toggle = (k: string) => {
    const next = value.includes(k) ? value.filter(x => x !== k) : [...value, k];
    onChange(next.length >= kinds.length ? [] : next);
  };
  const chipLabel = active && value.length
    ? `${label}: ${value.length === 1 ? kinds.find(k => k.value === value[0])?.label : t(`${value.length} kinds`, `${value.length} أنواع`)}`
    : label;
  return (
    <Menu closeOnItemClick={false} position="bottom-start" width={240} withinPortal>
      <Menu.Target>
        <FilterChip icon={icon} active={active} menu count={active && value.length ? undefined : total}>{chipLabel}</FilterChip>
      </Menu.Target>
      <Menu.Dropdown aria-label={t(`Kinds of ${label}`, `أنواع ${label}`)}>
        <Menu.Item onClick={() => onChange([])}
          leftSection={<Checkbox checked={!value.length} readOnly tabIndex={-1} size="sm" aria-hidden />}
          rightSection={<Text size="xs" c="dimmed">{total}</Text>} className={classes.menuItem}>
          {t('All kinds', 'كل الأنواع')}{!value.length && <span className="sr-only">{t(', selected', '، محدد')}</span>}
        </Menu.Item>
        {kinds.map(k => (
          <Menu.Item key={k.value} onClick={() => toggle(k.value)}
            leftSection={<Checkbox checked={value.includes(k.value)} readOnly tabIndex={-1} size="sm" aria-hidden />}
            rightSection={k.count != null ? <Text size="xs" c="dimmed">{k.count}</Text> : null} className={classes.menuItem}>
            {k.label}{value.includes(k.value) && <span className="sr-only">{t(', selected', '، محدد')}</span>}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
