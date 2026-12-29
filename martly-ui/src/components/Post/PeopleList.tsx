import { Group, Text, UnstyledButton } from '@mantine/core';
import { useState } from 'react';
import { useT } from '@/lib/i18n';
import { Avatar } from '../Avatar/Avatar';
import { EmptyState } from '../Feedback/EmptyState';
import { FilterChip } from '../Filters/FilterChip';
import { IconButton } from '../IconButton/IconButton';
import classes from './Post.module.css';

export interface Person { id: string; name: string; phone?: string; address?: string; tone?: 1 | 2 | 3 | 4 | 5 }

export interface PeopleListProps {
  reserved: Person[];
  interested: Person[];
  /** The event takes reservations (otherwise only Interested shows) */
  reservations?: boolean;
  onPerson?: (p: Person) => void;
}

/** Who's coming to an event: Reserved and Interested, with phone, address and a call button. */
export function PeopleList({ reserved, interested, reservations = true, onPerson }: PeopleListProps) {
  const t = useT();
  const [tab, setTab] = useState<'res' | 'int'>(reservations ? 'res' : 'int');
  const list = tab === 'res' ? reserved : interested;
  return (
    <div>
      {reservations && (
        <Group gap={8} mb="md" role="tablist" aria-label={t('People', 'الأشخاص')}>
          <FilterChip active={tab === 'res'} count={reserved.length} onClick={() => setTab('res')} role="tab" aria-selected={tab === 'res'}>{t('Reserved', 'حجزوا')}</FilterChip>
          <FilterChip active={tab === 'int'} count={interested.length} onClick={() => setTab('int')} role="tab" aria-selected={tab === 'int'}>{t('Interested', 'مهتمون')}</FilterChip>
        </Group>
      )}
      {list.length ? (
        <ul className={classes.people}>
          {list.map(p => (
            <li key={p.id} className={classes.person}>
              <UnstyledButton className={classes.personHit} onClick={() => onPerson?.(p)}>
                <Avatar name={p.name} tone={p.tone} decorative />
                <span className={classes.personText}>
                  <Text fw={700}>{p.name}</Text>
                  {p.phone && <Text size="sm"><bdi dir="ltr">{p.phone}</bdi></Text>}
                  {p.address && <Text size="sm" c="dimmed">{p.address}</Text>}
                </span>
              </UnstyledButton>
              {p.phone && <IconButton icon="phone" label={t(`Call ${p.name}`, `اتصل بـ${p.name}`)} href={`tel:${p.phone.replace(/[^+\d]/g, '')}`} withTooltip={false} />}
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState icon="users" title={tab === 'res' ? t('No reservations yet', 'لا حجوزات بعد') : t('No one has tapped Interested yet', 'لم يضغط أحد «مهتم» بعد')} />
      )}
    </div>
  );
}
