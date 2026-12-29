import { Group, Text, UnstyledButton } from '@mantine/core';
import { OFFER_ICON, offerKindLabel, type OfferKind } from '@/lib/catalog';
import { useBi, useLang, useT, type Bi } from '@/lib/i18n';
import { fmtDayTime, timeLeft } from '@/lib/time';
import { Badge } from '../Badge/Badge';
import { PriceTag } from '../Display/PriceTag';
import { Icon } from '../Icon/Icon';
import classes from './Offer.module.css';

export type OfferStage = 'live' | 'soon' | 'ended';

export interface OfferCardProps {
  kind: OfferKind;
  title: Bi;
  business: Bi;
  /** "2 manakish + 1 coffee", "−20% on orders from 50 USD" */
  detail?: Bi;
  price?: number;
  was?: number;
  start: number;
  end: number;
  /** Group offers: how many joined out of the goal */
  joined?: number;
  goal?: number;
  /** Shows "View details ›" so people know the card opens */
  onOpen?: () => void;
  /** Fix "now" (stories, tests) */
  now?: number;
}

export const offerStage = (start: number, end: number, now = Date.now()): OfferStage => (now < start ? 'soon' : now >= end ? 'ended' : 'live');

/** An offer: a type icon, then the details. Shows when it starts, how long is left, or that it ended. */
export function OfferCard({ kind, title, business, detail, price, was, start, end, joined, goal, onOpen, now = Date.now() }: OfferCardProps) {
  const t = useT(), b = useBi(), lang = useLang();
  const stage = offerStage(start, end, now);
  const urgent = stage === 'live' && end - now < 6 * 3600e3;
  return (
    <UnstyledButton className={classes.card} data-stage={stage} onClick={onOpen} aria-label={`${b(title)}, ${b(business)}`}>
      <Group gap={8} wrap="nowrap" className={classes.head}>
        <span className={classes.mark} aria-hidden><Icon name={OFFER_ICON[kind]} size="sm" /></span>
        <Text size="sm" fw={600}>{b(offerKindLabel(kind))}</Text>
        {stage !== 'live' && <Badge tone={stage === 'soon' ? 'accent' : 'neutral'} ms="auto">{stage === 'soon' ? t('Scheduled', 'مجدول') : t('Ended', 'انتهى')}</Badge>}
      </Group>
      <Text fw={700} size="md" lineClamp={2} className={classes.title}>{b(title)}</Text>
      {price != null && <PriceTag usd={price} was={was} />}
      {detail && <Text size="sm" c="dimmed" lineClamp={2}>{b(detail)}</Text>}
      {kind === 'group' && goal ? (
        <div className={classes.progress} role="img" aria-label={t(`${joined ?? 0} of ${goal} joined`, `انضم ${joined ?? 0} من ${goal}`)}>
          <span style={{ width: `${Math.min(100, ((joined ?? 0) / goal) * 100)}%` }} />
        </div>
      ) : null}
      <Group justify="space-between" mt="auto" gap="xs" wrap="nowrap">
        <Text size="sm" truncate>{b(business)}</Text>
        <Text size="sm" fw={600} className={urgent ? classes.urgent : undefined} style={{ whiteSpace: 'nowrap', display: 'inline-flex', gap: 4, alignItems: 'center' }}>
          <Icon name="clock" size={14} />
          {stage === 'soon' ? `${t('Starts', 'يبدأ')} ${fmtDayTime(start, lang)}` : stage === 'ended' ? t('Ended', 'انتهى') : `${urgent ? t('Ending soon · ', 'ينتهي قريبًا · ') : ''}${timeLeft(end - now, lang)}`}
        </Text>
      </Group>
      {onOpen && <Text size="sm" fw={600} c="var(--accent-primary)">{t('View details', 'عرض التفاصيل')} ›</Text>}
    </UnstyledButton>
  );
}
