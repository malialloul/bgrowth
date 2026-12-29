import { Checkbox, Menu as MMenu, Radio, Text, type FloatingPosition } from '@mantine/core';
import type { ReactElement, ReactNode } from 'react';
import { mc, type UIColor } from '../color';
import { Icon, type IconName } from '../Icon/Icon';

export interface MenuItem {
  value?: string;
  label: ReactNode;
  icon?: IconName;
  /** Small text on the end, e.g. a count or a shortcut */
  right?: ReactNode;
  color?: UIColor;
  disabled?: boolean;
  onClick?: () => void;
  /** A divider before this item */
  divider?: boolean;
  /** A small heading before this item */
  section?: string;
}

export interface MenuProps {
  /** The element that opens it */
  target: ReactElement;
  items: MenuItem[];
  /** none: actions · single: pick one (radio) · multi: pick several (checkboxes) */
  selectable?: 'none' | 'single' | 'multi';
  value?: string | string[];
  onChange?: (value: any) => void;
  position?: FloatingPosition;
  width?: number | 'target';
  withArrow?: boolean;
  /** Close after a pick (default: yes, except multi) */
  closeOnItemClick?: boolean;
  label?: string;
}

/** A dropdown list of actions or choices, opened from any element. Arrow keys move, Esc closes. */
export function Menu({ target, items, selectable = 'none', value, onChange, position = 'bottom-start', width = 220, withArrow, closeOnItemClick, label }: MenuProps) {
  const isOn = (v?: string) => v != null && (Array.isArray(value) ? value.includes(v) : value === v);
  const pick = (it: MenuItem) => {
    it.onClick?.();
    if (selectable === 'single' && it.value != null) onChange?.(it.value);
    if (selectable === 'multi' && it.value != null) {
      const cur = Array.isArray(value) ? value : [];
      onChange?.(cur.includes(it.value) ? cur.filter(x => x !== it.value) : [...cur, it.value]);
    }
  };
  return (
    <MMenu position={position} width={width} withArrow={withArrow} closeOnItemClick={closeOnItemClick ?? selectable !== 'multi'} radius="md" shadow="md">
      <MMenu.Target>{target}</MMenu.Target>
      <MMenu.Dropdown aria-label={label}>
        {items.map((it, i) => (
          <div key={it.value ?? i}>
            {it.divider && <MMenu.Divider />}
            {it.section && <MMenu.Label>{it.section}</MMenu.Label>}
            <MMenu.Item disabled={it.disabled} color={mc(it.color)} onClick={() => pick(it)} mih={40}
              leftSection={selectable === 'multi' ? <Checkbox checked={isOn(it.value)} readOnly tabIndex={-1} size="xs" aria-hidden />
                : selectable === 'single' ? <Radio checked={isOn(it.value)} readOnly tabIndex={-1} size="xs" aria-hidden />
                : it.icon ? <Icon name={it.icon} size={16} /> : undefined}
              rightSection={it.right != null ? <Text size="xs" c="dimmed">{it.right}</Text> : undefined}>
              {it.label}{selectable !== 'none' && isOn(it.value) && <span className="sr-only">, selected</span>}
            </MMenu.Item>
          </div>
        ))}
      </MMenu.Dropdown>
    </MMenu>
  );
}
