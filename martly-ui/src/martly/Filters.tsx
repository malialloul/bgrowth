import { Group, Stack, Text } from '@mantine/core';
import { POST_TYPES, POST_TYPE_ORDER, type PostType } from '@/lib/catalog';
import { useBi, useT } from '@/lib/i18n';
import { Button, Chip, Menu, Popup, SegmentedControl, Switch, type IconName } from '@/ui';

/* ---------- Sort: a Chip that opens a single-choice Menu ---------- */
export interface SortMenuProps { options: { value: string; label: string }[]; value: string; onChange: (v: string) => void }
export function SortMenu({ options, value, onChange }: SortMenuProps) {
  const cur = options.find(o => o.value === value);
  return <Menu selectable="single" value={value} onChange={onChange} items={options.map(o => ({ value: o.value, label: o.label }))} width={200}
    target={<Chip icon="sliders" withCaret aria-haspopup="menu">{cur?.label}</Chip>} />;
}

/* ---------- Kinds: a Chip that opens a multi-choice Menu ---------- */
export interface KindsMenuProps { label: string; icon?: IconName; kinds: { value: string; label: string; count?: number }[]; value: string[]; onChange: (v: string[]) => void; active?: boolean; total?: number }
export function KindsMenu({ label, icon, kinds, value, onChange, active, total }: KindsMenuProps) {
  const t = useT();
  const chipLabel = active && value.length ? `${label}: ${value.length === 1 ? kinds.find(k => k.value === value[0])?.label : t(`${value.length} kinds`, `${value.length} أنواع`)}` : label;
  return (
    <Menu selectable="multi" value={value} onChange={(v: string[]) => onChange(v.length >= kinds.length ? [] : v)} label={t(`Kinds of ${label}`, `أنواع ${label}`)} width={240}
      items={kinds.map(k => ({ value: k.value, label: k.label, right: k.count }))}
      target={<Chip icon={icon} active={active} withCaret count={active && value.length ? undefined : total} aria-haspopup="menu">{chipLabel}</Chip>} />
  );
}

/* ---------- The bar above a list: Filters · Sort · quick filters · Clear all ---------- */
export interface FilterBarProps {
  activeCount: number; onOpenFilters: () => void; sort: SortMenuProps;
  quick?: { key: string; label: string; icon?: IconName; active: boolean; onToggle: () => void }[];
  onClearAll?: () => void; sticky?: boolean;
}
export function FilterBar({ activeCount, onOpenFilters, sort, quick = [], onClearAll, sticky }: FilterBarProps) {
  const t = useT(), anyOn = activeCount > 0 || quick.some(q => q.active);
  return (
    <Group gap={8} wrap="nowrap" role="toolbar" aria-label={t('Filters', 'التصفية')}
      style={{ overflowX: 'auto', scrollbarWidth: 'none', paddingBlock: 6, ...(sticky ? { position: 'sticky', top: 'var(--toph, 0px)', zIndex: 12, background: 'var(--bg-canvas)' } : null) }}>
      <Chip icon="filter" active={activeCount > 0} count={activeCount || undefined} onClick={onOpenFilters} aria-haspopup="dialog">{t('Filters', 'التصفية')}</Chip>
      <SortMenu {...sort} />
      {quick.map(q => <Chip key={q.key} icon={q.icon} active={q.active} onClick={q.onToggle}>{q.label}</Chip>)}
      {anyOn && onClearAll && <Chip icon="x" onClick={onClearAll}>{t('Clear all', 'مسح الكل')}</Chip>}
    </Group>
  );
}

/* ---------- The Filters sheet: Popup + Chips + SegmentedControl + Switch ---------- */
export interface FeedFilters { type: PostType | ''; kinds: string[]; status: '' | 'open' | 'closed'; delivery: boolean }
export const EMPTY_FILTERS: FeedFilters = { type: '', kinds: [], status: '', delivery: false };
export interface FiltersSheetProps { opened: boolean; onClose: () => void; value: FeedFilters; onChange: (v: FeedFilters) => void; resultCount: number; area?: string }
export function FiltersSheet({ opened, onClose, value, onChange, resultCount, area = 'Saksakiyeh' }: FiltersSheetProps) {
  const t = useT(), b = useBi();
  const kinds = value.type && value.type !== 'other' ? Object.entries(POST_TYPES[value.type].kinds) : [];
  return (
    <Popup opened={opened} onClose={onClose} title={t('Filters', 'التصفية')} footerAlign="stretch"
      footer={<><Button variant="default" onClick={() => onChange(EMPTY_FILTERS)}>{t('Clear all', 'مسح الكل')}</Button><Button onClick={onClose}>{t(`Show ${resultCount} posts`, `عرض ${resultCount} منشورًا`)}</Button></>}>
      <Stack gap="lg">
        <div>
          <Text fw={700} mb={8}>{t('Post type', 'نوع المنشور')}</Text>
          <Group gap={8}>
            <Chip active={!value.type} onClick={() => onChange({ ...value, type: '', kinds: [] })}>{t('All', 'الكل')}</Chip>
            {POST_TYPE_ORDER.map(k => <Chip key={k} icon={POST_TYPES[k].icon} active={value.type === k} onClick={() => onChange({ ...value, type: k, kinds: [] })}>{b(POST_TYPES[k].label)}</Chip>)}
          </Group>
          {kinds.length > 1 && (
            <>
              <Text fw={600} size="sm" mt="md" mb={8}>{t('Kinds', 'الأنواع')} <Text span size="xs" c="dimmed">{t('· pick one or more', '· اختر واحدًا أو أكثر')}</Text></Text>
              <Group gap={8}>{kinds.map(([k, l]) => {
                const on = value.kinds.includes(k);
                return <Chip key={k} active={on} icon={on ? 'check' : undefined} onClick={() => { const n = on ? value.kinds.filter(x => x !== k) : [...value.kinds, k]; onChange({ ...value, kinds: n.length >= kinds.length ? [] : n }); }}>{b(l)}</Chip>;
              })}</Group>
            </>
          )}
        </div>
        <div>
          <Text fw={700} mb={8}>{t('Status', 'الحالة')}</Text>
          <SegmentedControl label={t('Status', 'الحالة')} value={value.status} onChange={v => onChange({ ...value, status: v as FeedFilters['status'] })}
            options={[{ value: '', label: t('Any', 'الكل') }, { value: 'open', label: t('Open now', 'مفتوح الآن') }, { value: 'closed', label: t('Closed now', 'مغلق الآن') }]} />
        </div>
        <Switch label={t(`Delivers to ${area}`, `يوصّل إلى ${area}`)} checked={value.delivery} onChange={v => onChange({ ...value, delivery: v })} />
      </Stack>
    </Popup>
  );
}
