import { Group, Stack, Text } from '@mantine/core';
import { OFFER_ICON, offerKindLabel, type OfferKind } from '@/lib/catalog';
import { useBi, useLang, useT, type Bi } from '@/lib/i18n';
import { fmtDayTime, timeLeft } from '@/lib/time';
import { Badge, Card, Icon, Progress } from '@/ui';
import { PriceTag } from './PriceTag';

export type OfferStage = 'live' | 'soon' | 'ended';
export const offerStage = (start: number, end: number, now = Date.now()): OfferStage => (now < start ? 'soon' : now >= end ? 'ended' : 'live');

export interface OfferCardProps {
  kind: OfferKind; title: Bi; business: Bi; detail?: Bi; price?: number; was?: number; start: number; end: number;
  joined?: number; goal?: number; onOpen?: () => void; now?: number;
}

/** An offer: Card + Badge + Icon + Progress + PriceTag, with Martly's type icon and status. */
export function OfferCard({ kind, title, business, detail, price, was, start, end, joined, goal, onOpen, now = Date.now() }: OfferCardProps) {
  const t = useT(), b = useBi(), lang = useLang();
  const stage = offerStage(start, end, now), urgent = stage === 'live' && end - now < 6 * 3600e3;
  return (
    <Card onClick={onOpen} padding="md" shadow="sm">
      <Stack gap={6} style={{ opacity: stage === 'ended' ? 0.7 : 1 }}>
        <Group gap={8} wrap="nowrap">
          <Badge color="offer" variant="light" radius="sm" size="lg" icon={OFFER_ICON[kind]}>{b(offerKindLabel(kind))}</Badge>
          {stage !== 'live' && <Badge color={stage === 'soon' ? 'primary' : 'gray'}>{stage === 'soon' ? t('Scheduled', 'مجدول') : t('Ended', 'انتهى')}</Badge>}
        </Group>
        <Text fw={700} lineClamp={2}>{b(title)}</Text>
        {price != null && <PriceTag usd={price} was={was} />}
        {detail && <Text size="sm" c="dimmed" lineClamp={2}>{b(detail)}</Text>}
        {kind === 'group' && goal ? <Progress value={((joined ?? 0) / goal) * 100} label={t(`${joined ?? 0} of ${goal} joined`, `انضم ${joined ?? 0} من ${goal}`)} /> : null}
        <Group justify="space-between" gap="xs" wrap="nowrap">
          <Text size="sm" truncate>{b(business)}</Text>
          <Text size="sm" fw={600} c={urgent ? 'var(--destructive)' : undefined} style={{ whiteSpace: 'nowrap', display: 'inline-flex', gap: 4, alignItems: 'center' }}>
            <Icon name="clock" size={14} />
            {stage === 'soon' ? `${t('Starts', 'يبدأ')} ${fmtDayTime(start, lang)}` : stage === 'ended' ? t('Ended', 'انتهى') : `${urgent ? t('Ending soon · ', 'ينتهي قريبًا · ') : ''}${timeLeft(end - now, lang)}`}
          </Text>
        </Group>
        {onOpen && <Text size="sm" fw={600} c="var(--accent-primary)">{t('View details', 'عرض التفاصيل')} ›</Text>}
      </Stack>
    </Card>
  );
}
