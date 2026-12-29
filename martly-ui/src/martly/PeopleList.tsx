import { Group, Text, UnstyledButton } from '@mantine/core';
import { useState } from 'react';
import { useT } from '@/lib/i18n';
import { Avatar, Chip, EmptyState, IconButton } from '@/ui';
import classes from './martly.module.css';

export interface Person { id: string; name: string; phone?: string; address?: string; tone?: 1 | 2 | 3 | 4 | 5 }
export interface PeopleListProps { reserved: Person[]; interested: Person[]; reservations?: boolean; onPerson?: (p: Person) => void }

/** Who's coming to an event: Chips for the two lists, Avatars, phone, address and a call IconButton. */
export function PeopleList({ reserved, interested, reservations = true, onPerson }: PeopleListProps) {
  const t = useT();
  const [tab, setTab] = useState<'res' | 'int'>(reservations ? 'res' : 'int');
  const list = tab === 'res' ? reserved : interested;
  return (
    <div>
      {reservations && (
        <Group gap={8} mb="md" role="tablist">
          <Chip role="tab" aria-selected={tab === 'res'} active={tab === 'res'} count={reserved.length} onClick={() => setTab('res')}>{t('Reserved', 'حجزوا')}</Chip>
          <Chip role="tab" aria-selected={tab === 'int'} active={tab === 'int'} count={interested.length} onClick={() => setTab('int')}>{t('Interested', 'مهتمون')}</Chip>
        </Group>
      )}
      {list.length ? (
        <div role="list">
          {list.map(p => (
            <div key={p.id} role="listitem" className={classes.person}>
              <UnstyledButton onClick={() => onPerson?.(p)} style={{ display: 'flex', gap: 12, alignItems: 'center', flex: 1, minWidth: 0, padding: '6px 4px', borderRadius: 8 }}>
                <Avatar name={p.name} tone={p.tone} decorative />
                <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                  <Text fw={700}>{p.name}</Text>
                  {p.phone && <Text size="sm"><bdi dir="ltr">{p.phone}</bdi></Text>}
                  {p.address && <Text size="sm" c="dimmed">{p.address}</Text>}
                </span>
              </UnstyledButton>
              {p.phone && <IconButton icon="phone" label={t(`Call ${p.name}`, `اتصل بـ${p.name}`)} href={`tel:${p.phone.replace(/[^+\d]/g, '')}`} withTooltip={false} />}
            </div>
          ))}
        </div>
      ) : <EmptyState icon="users" title={tab === 'res' ? t('No reservations yet', 'لا حجوزات بعد') : t('No one has tapped Interested yet', 'لم يضغط أحد «مهتم» بعد')} />}
    </div>
  );
}
