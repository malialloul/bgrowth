import { OFFER_ICON, POST_TYPES, type OfferKind, type PostType } from '@/lib/catalog';
import { useBi } from '@/lib/i18n';
import { Badge } from '@/ui';

export interface PostTypeBadgeProps { type: PostType; kind?: string; otherLabel?: string }

/** What a post is (Event, Hiring, Buy and win…). A Badge with Martly's colours per type. */
export function PostTypeBadge({ type, kind, otherLabel }: PostTypeBadgeProps) {
  const b = useBi(), pt = POST_TYPES[type];
  const label = type === 'other' ? otherLabel || b(pt.label) : kind && pt.kinds[kind] ? b(pt.kinds[kind]) : b(pt.label);
  return <Badge color={type === 'offer' ? 'offer' : type === 'event' ? 'primary' : 'gray'} icon={type === 'offer' && kind ? OFFER_ICON[kind as OfferKind] : pt.icon}>{label}</Badge>;
}
