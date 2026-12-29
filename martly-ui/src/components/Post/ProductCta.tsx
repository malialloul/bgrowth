import { Text } from '@mantine/core';
import { useBi, useT, type Bi } from '@/lib/i18n';
import { Button } from '../Button/Button';
import { PriceTag } from '../Display/PriceTag';
import classes from './Post.module.css';

export interface ProductCtaProps {
  name: Bi;
  price: number;
  /** A running offer on the item: "−20%", "2+1" */
  offerTag?: string;
  /** A service is booked, not added to the basket */
  service?: boolean;
  available?: boolean;
  /** The business takes orders here. If not, no button (WhatsApp stays in the footer). */
  canOrder?: boolean;
  onAdd?: () => void;
}

/** The catalog item a product post is about, with Add to basket or Book. */
export function ProductCta({ name, price, offerTag, service, available = true, canOrder = true, onAdd }: ProductCtaProps) {
  const t = useT(), b = useBi();
  return (
    <div className={classes.cta}>
      <div className={classes.ctaText}>
        <Text fw={700}>{b(name)}</Text>
        <span style={{ display: 'inline-flex', gap: 8, alignItems: 'baseline' }}>
          <PriceTag usd={price} size="sm" />{offerTag && <Text span size="sm" fw={600} c="var(--accent-offer)">{offerTag}</Text>}
        </span>
      </div>
      {(service || canOrder) && (available
        ? <Button size="sm" variant="primary" icon={service ? 'cal' : 'cart'} onClick={onAdd} ms="auto">{service ? t('Book', 'احجز') : t('Add to basket', 'أضف إلى السلة')}</Button>
        : <Button size="sm" disabled ms="auto">{t('Not available today', 'غير متوفر اليوم')}</Button>)}
    </div>
  );
}
