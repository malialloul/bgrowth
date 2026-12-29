import { OFFER_ICON, POST_TYPES, type OfferKind, type PostType } from '@/lib/catalog';
import { useBi } from '@/lib/i18n';
import { Badge } from '../Badge/Badge';

export interface PostTypeBadgeProps {
  type: PostType;
  kind?: string;
  /** The name a business gave an "Other" post (max 10 characters) */
  otherLabel?: string;
}

/** Shows what a post is: Event, Hiring, Buy and win… */
export function PostTypeBadge({ type, kind, otherLabel }: PostTypeBadgeProps) {
  const b = useBi();
  const pt = POST_TYPES[type];
  const label = type === 'other' ? otherLabel || b(pt.label) : kind && pt.kinds[kind] ? b(pt.kinds[kind]) : b(pt.label);
  const icon = type === 'offer' && kind ? OFFER_ICON[kind as OfferKind] : pt.icon;
  return <Badge tone={type === 'offer' ? 'offer' : type === 'event' ? 'accent' : 'neutral'} icon={icon}>{label}</Badge>;
}
