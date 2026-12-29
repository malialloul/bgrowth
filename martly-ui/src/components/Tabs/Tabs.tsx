import { Tabs as MTabs } from '@mantine/core';
import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import classes from './Tabs.module.css';

export interface TabItem { value: string; label: ReactNode; icon?: IconName; count?: number; disabled?: boolean; panel?: ReactNode }

export interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (value: string) => void;
  /** The tab row stays under the top bar while the page scrolls */
  sticky?: boolean;
  /** Accessible name of the tab list */
  label: string;
}

/** Underlined tabs that switch panels. Arrow keys, Home and End move between tabs. */
export function Tabs({ items, value, onChange, sticky, label }: TabsProps) {
  return (
    <MTabs vars={() => ({ root: { '--tabs-color': 'var(--tab-active)' } })} value={value} onChange={v => v && onChange(v)} keepMounted={false} classNames={{ list: classes.list, tab: classes.tab }}>
      <MTabs.List aria-label={label} className={sticky ? classes.sticky : undefined}>
        {items.map(t => (
          <MTabs.Tab key={t.value} value={t.value} disabled={t.disabled} leftSection={t.icon ? <Icon name={t.icon} size="sm" /> : undefined}
            rightSection={t.count != null ? <span className={classes.count}>{t.count}</span> : undefined}>
            {t.label}
          </MTabs.Tab>
        ))}
      </MTabs.List>
      {items.map(t => t.panel != null && <MTabs.Panel key={t.value} value={t.value} pt="md">{t.panel}</MTabs.Panel>)}
    </MTabs>
  );
}
