import { Group, Text, UnstyledButton } from '@mantine/core';
import { useT } from '@/lib/i18n';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import classes from './Post.module.css';

export interface EventCtaProps {
  /** The business takes reservations */
  reservations: boolean;
  /** Number of spots; 0 or empty = no limit */
  capacity?: number;
  reserved: number;
  interested: number;
  meReserved?: boolean;
  meInterested?: boolean;
  ended?: boolean;
  /** The business looking at its own event: shows who's coming */
  owner?: boolean;
  onReserve?: () => void;
  onInterested?: () => void;
  onSeeWho?: () => void;
}

/** Spots left, Interested and Reserve on an event post. Full or ended events can't be reserved. */
export function EventCta({ reservations, capacity = 0, reserved, interested, meReserved, meInterested, ended, owner, onReserve, onInterested, onSeeWho }: EventCtaProps) {
  const t = useT();
  const full = capacity > 0 && reserved >= capacity;
  const left = capacity > 0 ? Math.max(0, capacity - reserved) : null;
  const headline = !reservations ? t('No reservation needed', 'لا حاجة للحجز')
    : left != null ? (full ? t('Fully booked', 'اكتمل الحجز') : t(`${left} of ${capacity} spots left`, `بقي ${left} من ${capacity} مكانًا`))
    : t(`${reserved} reserved`, `${reserved} حجزوا`);
  const info = (
    <div className={classes.ctaText}>
      <Text fw={700}>{headline}</Text>
      <Text size="sm" c="dimmed">{t(`${interested} interested`, `${interested} مهتمًا`)}{owner && reservations ? ` · ${t(`${reserved} reserved`, `${reserved} حجزوا`)}` : ''}</Text>
    </div>
  );
  if (owner) {
    return (
      <UnstyledButton className={classes.cta} onClick={onSeeWho} aria-haspopup="dialog">
        {info}<span className={classes.seeWho}>{t('See who', 'اعرض الأسماء')}<Icon name="right" size="sm" flipInRtl /></span>
      </UnstyledButton>
    );
  }
  return (
    <div className={classes.cta}>
      {info}
      <Group gap={8} ms="auto" wrap="wrap">
        {ended ? <Button size="sm" disabled>{t('Ended', 'انتهت')}</Button> : (
          <>
            <Button size="sm" icon={meInterested ? 'check' : 'star'} aria-pressed={!!meInterested} onClick={onInterested}
              className={meInterested ? classes.on : undefined}>{t('Interested', 'مهتم')}</Button>
            {reservations && (meReserved
              ? <Button size="sm" variant="primary" icon="check" onClick={onReserve}>{t('Reserved · Cancel', 'محجوز · إلغاء')}</Button>
              : <Button size="sm" variant="primary" icon="cal" disabled={full} onClick={onReserve}>{full ? t('Full', 'مكتمل') : t('Reserve', 'احجز')}</Button>)}
          </>
        )}
      </Group>
    </div>
  );
}
