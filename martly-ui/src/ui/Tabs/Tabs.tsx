import { Tabs as MTabs } from '@mantine/core';
import type { ReactNode } from 'react';
import { mc, type UIColor } from '../color';
import { Icon, type IconName } from '../Icon/Icon';
import classes from './Tabs.module.css';

export interface TabItem { value: string; label: ReactNode; icon?: IconName; count?: number; disabled?: boolean; panel?: ReactNode }

export interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (value: string) => void;
  /** underline · pills · outline */
  variant?: 'default' | 'pills' | 'outline';
  color?: UIColor;
  orientation?: 'horizontal' | 'vertical';
  /** Tabs share the full width */
  grow?: boolean;
  /** The row stays at the top while the page scrolls */
  sticky?: boolean;
  /** Keep hidden panels in the page (for forms) */
  keepMounted?: boolean;
  /** Accessible name */
  label: string;
}

/** Tabs that switch panels. Arrow keys, Home and End move between them. */
export function Tabs({ items, value, onChange, variant = 'default', color = 'primary', orientation = 'horizontal', grow, sticky, keepMounted = false, label }: TabsProps) {
  return (
    <MTabs value={value} onChange={v => v && onChange(v)} variant={variant} color={mc(color)} orientation={orientation} keepMounted={keepMounted} radius="md"
      classNames={{ tab: classes.tab }}>
      <MTabs.List aria-label={label} grow={grow} className={[classes.list, sticky ? classes.sticky : ''].join(' ')}>
        {items.map(t => (
          <MTabs.Tab key={t.value} value={t.value} disabled={t.disabled} leftSection={t.icon ? <Icon name={t.icon} size={16} /> : undefined}
            rightSection={t.count != null ? <span className={classes.count}>{t.count}</span> : undefined}>{t.label}</MTabs.Tab>
        ))}
      </MTabs.List>
      {items.map(t => t.panel != null && <MTabs.Panel key={t.value} value={t.value} p="md">{t.panel}</MTabs.Panel>)}
    </MTabs>
  );
}
