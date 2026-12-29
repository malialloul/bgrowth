import { Group, Text } from '@mantine/core';
import { useBi, useLang, useT, type Bi } from '@/lib/i18n';
import { fmtDayTime } from '@/lib/time';
import { Button, Card, Icon } from '@/ui';
import { PriceTag } from './PriceTag';
import classes from './martly.module.css';

/* ---------- Product: the catalog item the post is about ---------- */
export interface ProductCtaProps { name: Bi; price: number; offerTag?: string; service?: boolean; available?: boolean; canOrder?: boolean; onAdd?: () => void }
export function ProductCta({ name, price, offerTag, service, available = true, canOrder = true, onAdd }: ProductCtaProps) {
  const t = useT(), b = useBi();
  return (
    <div className={classes.cta}>
      <Card padding="sm" shadow="none" radius="md">
        <Group justify="space-between" wrap="wrap" gap="sm">
          <div><Text fw={700}>{b(name)}</Text><Group gap={8}><PriceTag usd={price} size="sm" />{offerTag && <Text size="sm" fw={600}>{offerTag}</Text>}</Group></div>
          {(service || canOrder) && (available
            ? <Button size="sm" leftIcon={service ? 'cal' : 'cart'} onClick={onAdd}>{service ? t('Book', 'احجز') : t('Add to basket', 'أضف إلى السلة')}</Button>
            : <Button size="sm" variant="default" disabled>{t('Not available today', 'غير متوفر اليوم')}</Button>)}
        </Group>
      </Card>
    </div>
  );
}

/* ---------- Offer: view it, then add / order / join ---------- */
export interface OfferCtaProps { live: boolean; group?: boolean; canBuy?: boolean; needsPick?: boolean; onView?: () => void; onAdd?: () => void }
export function OfferCta({ live, group, canBuy = true, needsPick, onView, onAdd }: OfferCtaProps) {
  const t = useT();
  return (
    <Group gap={8} className={classes.ctaRow}>
      <Button size="sm" variant="default" leftIcon="eye" onClick={onView}>{t('View offer', 'عرض التفاصيل')}</Button>
      {live && canBuy && (group
        ? <Button size="sm" leftIcon="users" onClick={onAdd}>{t('Join', 'انضم')}</Button>
        : <Button size="sm" leftIcon={needsPick ? 'bag' : 'cart'} onClick={onAdd}>{needsPick ? t('Order now', 'اطلب الآن') : t('Add to basket', 'أضف إلى السلة')}</Button>)}
    </Group>
  );
}

/* ---------- Event: spots, Interested, Reserve; the business sees who ---------- */
export interface EventCtaProps {
  reservations: boolean; capacity?: number; reserved: number; interested: number; meReserved?: boolean; meInterested?: boolean;
  ended?: boolean; owner?: boolean; onReserve?: () => void; onInterested?: () => void; onSeeWho?: () => void;
}
export function EventCta({ reservations, capacity = 0, reserved, interested, meReserved, meInterested, ended, owner, onReserve, onInterested, onSeeWho }: EventCtaProps) {
  const t = useT();
  const full = capacity > 0 && reserved >= capacity, left = capacity > 0 ? Math.max(0, capacity - reserved) : null;
  const head = !reservations ? t('No reservation needed', 'لا حاجة للحجز') : left != null ? (full ? t('Fully booked', 'اكتمل الحجز') : t(`${left} of ${capacity} spots left`, `بقي ${left} من ${capacity} مكانًا`)) : t(`${reserved} reserved`, `${reserved} حجزوا`);
  const info = <div><Text fw={700}>{head}</Text><Text size="sm" c="dimmed">{t(`${interested} interested`, `${interested} مهتمًا`)}{owner && reservations ? ` · ${t(`${reserved} reserved`, `${reserved} حجزوا`)}` : ''}</Text></div>;
  return (
    <div className={classes.cta}>
      <Card padding="sm" shadow="none" radius="md" onClick={owner ? onSeeWho : undefined}>
        <Group justify="space-between" wrap="wrap" gap="sm">
          {info}
          {owner ? <Text size="sm" fw={600} c="var(--accent-primary)" style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}>{t('See who', 'اعرض الأسماء')}<Icon name="right" size={16} flipInRtl /></Text>
            : ended ? <Button size="sm" variant="default" disabled>{t('Ended', 'انتهت')}</Button>
            : (
              <Group gap={8}>
                <Button size="sm" variant={meInterested ? 'light' : 'default'} leftIcon={meInterested ? 'check' : 'star'} aria-pressed={!!meInterested} onClick={onInterested}>{t('Interested', 'مهتم')}</Button>
                {reservations && (meReserved
                  ? <Button size="sm" variant="light" leftIcon="check" onClick={onReserve}>{t('Reserved · Cancel', 'محجوز · إلغاء')}</Button>
                  : <Button size="sm" leftIcon="cal" disabled={full} onClick={onReserve}>{full ? t('Full', 'مكتمل') : t('Reserve', 'احجز')}</Button>)}
              </Group>
            )}
        </Group>
      </Card>
    </div>
  );
}

/* ---------- Poll: one vote, results after voting or when it closes ---------- */
export interface PollProps { options: Bi[]; votes: number[]; myVote?: number | null; endsAt?: number | null; showResults?: boolean; onVote?: (i: number) => void; now?: number }
export function Poll({ options, votes, myVote, endsAt, showResults, onVote, now = Date.now() }: PollProps) {
  const t = useT(), b = useBi(), lang = useLang();
  const total = votes.reduce((a, v) => a + v, 0), closed = !!endsAt && endsAt <= now, results = closed || showResults || myVote != null;
  const pct = (i: number) => (total ? Math.round((votes[i] / total) * 100) : 0);
  return (
    <div className={classes.poll} role="group" aria-label={t('Poll', 'تصويت')}>
      {options.map((o, i) => results ? (
        <div key={i} className={classes.pollRow} data-mine={myVote === i || undefined}>
          <span className={classes.pollBar} style={{ width: `${pct(i)}%` }} />
          <span className={classes.pollLabel}>{myVote === i && <Icon name="check" size={16} />}{b(o)}</span><b className="num">{pct(i)}%</b>
        </div>
      ) : <Button key={i} variant="default" fullWidth onClick={() => onVote?.(i)}>{b(o)}</Button>)}
      <Text size="sm" c="dimmed">
        {t(`${total} ${total === 1 ? 'vote' : 'votes'}`, `${total} صوت`)}
        {closed ? ` · ${t('Voting closed', 'انتهى التصويت')}` : endsAt ? ` · ${t('Voting closes', 'ينتهي التصويت')} ${fmtDayTime(endsAt, lang)}` : ''}
        {!results ? ` · ${t('Tap an option to vote', 'اضغط على خيار لتصوّت')}` : ''}
      </Text>
    </div>
  );
}
