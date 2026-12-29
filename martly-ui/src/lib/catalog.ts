import type { IconName } from '@/components/Icon/Icon';

type T = { en: string; ar: string };
const s = (en: string, ar: string): T => ({ en, ar });

export type PostType = 'product' | 'portfolio' | 'update' | 'event' | 'engage' | 'offer' | 'other';
export type OfferKind = 'item' | 'threshold' | 'bxgy' | 'bundle' | 'group';

/** The post types a business can pick, with their kinds. Same list as the prototype. */
export const POST_TYPES: Record<PostType, { icon: IconName; label: T; hint: T; kinds: Record<string, T> }> = {
  product: { icon: 'bag', label: s('Product or service', 'منتج أو خدمة'), hint: s('An item from your catalog', 'صنف من الكتالوج'), kinds: { show: s('Showcase', 'عرض منتج'), new: s('New arrival', 'وصل جديد'), back: s('Back in stock', 'عاد متوفرًا') } },
  portfolio: { icon: 'image', label: s('Portfolio', 'أعمالنا'), hint: s('Before and after, or work you did', 'قبل وبعد، أو عمل أنجزته'), kinds: { before: s('Before & after', 'قبل وبعد'), work: s('Our work', 'من أعمالنا') } },
  update: { icon: 'bell', label: s('Update', 'تحديث'), hint: s('News, hours or hiring', 'خبر أو دوام أو توظيف'), kinds: { notice: s('Announcement', 'إعلان'), hours: s('Hours change', 'تغيير الدوام'), hiring: s('Hiring', 'توظيف') } },
  event: { icon: 'cal', label: s('Event', 'فعالية'), hint: s('With a date, place and reservations', 'بموعد ومكان وحجز'), kinds: { event: s('Event', 'فعالية'), opening: s('Opening', 'افتتاح'), workshop: s('Workshop', 'ورشة') } },
  engage: { icon: 'msg', label: s('Engage', 'تفاعل'), hint: s('Poll, behind the scenes or a shoutout', 'تصويت أو كواليس أو شكر لزبون'), kinds: { poll: s('Poll', 'تصويت'), bts: s('Behind the scenes', 'من الكواليس'), shout: s('Customer shoutout', 'من زبائننا') } },
  offer: { icon: 'flame', label: s('Offer', 'عرض'), hint: s('Attach one of your offers', 'أرفق أحد عروضك'), kinds: { item: s('Discount', 'خصم'), threshold: s('Order discount', 'خصم على الطلب'), bxgy: s('Buy and win', 'اشترِ واربح'), bundle: s('Bundle', 'باقة'), group: s('Group offer', 'عرض جماعي') } },
  other: { icon: 'more', label: s('Other', 'أخرى'), hint: s('Name your own type', 'سمِّ نوعًا خاصًا بك'), kinds: {} },
};
export const POST_TYPE_ORDER: PostType[] = ['product', 'portfolio', 'update', 'event', 'engage', 'offer', 'other'];
export const OTHER_TYPE_MAX = 10;

export const OFFER_ICON: Record<OfferKind, IconName> = { item: 'tag', threshold: 'percent', bxgy: 'gift', bundle: 'box', group: 'users' };
export const offerKindLabel = (k: OfferKind) => POST_TYPES.offer.kinds[k];
