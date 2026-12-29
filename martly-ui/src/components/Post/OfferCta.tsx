import { Group } from '@mantine/core';
import { useT } from '@/lib/i18n';
import { Button } from '../Button/Button';

export interface OfferCtaProps {
  live: boolean;
  /** Group offers are joined, not bought */
  group?: boolean;
  /** The business takes orders */
  canBuy?: boolean;
  /** The offer covers several items or a whole order: the person picks in the shop ("Order now") */
  needsPick?: boolean;
  onView?: () => void;
  onAdd?: () => void;
}

/** View offer, plus Add to basket / Order now / Join when the offer is live. */
export function OfferCta({ live, group, canBuy = true, needsPick, onView, onAdd }: OfferCtaProps) {
  const t = useT();
  return (
    <Group gap={8} px={16} pb={12}>
      <Button size="sm" icon="eye" onClick={onView}>{t('View offer', 'عرض التفاصيل')}</Button>
      {live && canBuy && (group
        ? <Button size="sm" variant="primary" icon="users" onClick={onAdd}>{t('Join', 'انضم')}</Button>
        : <Button size="sm" variant="primary" icon={needsPick ? 'bag' : 'cart'} onClick={onAdd}>{needsPick ? t('Order now', 'اطلب الآن') : t('Add to basket', 'أضف إلى السلة')}</Button>)}
    </Group>
  );
}
