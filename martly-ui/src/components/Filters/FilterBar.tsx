import { useT } from '@/lib/i18n';
import type { IconName } from '../Icon/Icon';
import { FilterChip } from './FilterChip';
import { SortMenu, type SortMenuProps } from './SortMenu';
import classes from './Filters.module.css';

export interface FilterBarProps {
  /** How many filters are on inside the Filters sheet */
  activeCount: number;
  onOpenFilters: () => void;
  sort: SortMenuProps;
  /** One-tap filters shown in the bar, e.g. Open now */
  quick?: { key: string; label: string; icon?: IconName; active: boolean; onToggle: () => void }[];
  onClearAll?: () => void;
  /** Stays under the top bar while the list scrolls */
  sticky?: boolean;
}

/** Filters · Sort · quick filters · Clear all — the bar above a list. */
export function FilterBar({ activeCount, onOpenFilters, sort, quick = [], onClearAll, sticky }: FilterBarProps) {
  const t = useT();
  const anyOn = activeCount > 0 || quick.some(q => q.active);
  return (
    <div className={[classes.bar, sticky ? classes.sticky : ''].join(' ')} role="toolbar" aria-label={t('Filters', 'التصفية')}>
      <FilterChip icon="filter" active={activeCount > 0} onClick={onOpenFilters} aria-haspopup="dialog">
        {t('Filters', 'التصفية')}{activeCount > 0 && <span className={classes.badge}>{activeCount}</span>}
      </FilterChip>
      <SortMenu {...sort} />
      {quick.map(q => <FilterChip key={q.key} icon={q.icon} active={q.active} onClick={q.onToggle}>{q.label}</FilterChip>)}
      {anyOn && onClearAll && <FilterChip icon="x" onClick={onClearAll}>{t('Clear all', 'مسح الكل')}</FilterChip>}
    </div>
  );
}
