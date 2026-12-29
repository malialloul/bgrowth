import { Menu } from '@mantine/core';
import { useT } from '@/lib/i18n';
import { Icon } from '../Icon/Icon';
import { FilterChip } from './FilterChip';

export interface SortMenuProps {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}

/** "Best match ▾": how a list is ordered. */
export function SortMenu({ options, value, onChange }: SortMenuProps) {
  const t = useT();
  const cur = options.find(o => o.value === value);
  return (
    <Menu position="bottom-start" width={200}>
      <Menu.Target>
        <FilterChip icon="sliders" menu aria-label={t(`Sort: ${cur?.label}`, `الترتيب: ${cur?.label}`)}>{cur?.label}</FilterChip>
      </Menu.Target>
      <Menu.Dropdown>
        {options.map(o => (
          <Menu.Item key={o.value} onClick={() => onChange(o.value)}
            rightSection={o.value === value ? <Icon name="check" size="sm" /> : null}>
            {o.label}{o.value === value && <span className="sr-only">{t(', selected', '، محدد')}</span>}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
