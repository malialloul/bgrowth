import type { IconName } from '@/ui/Icon/Icon';

type T = { en: string; ar: string };
const s = (en: string, ar: string): T => ({ en, ar });

export type PostType = 'product' | 'portfolio' | 'update' | 'event' | 'opening' | 'engage' | 'offer' | 'other';
export type OfferKind = 'item' | 'threshold' | 'bxgy' | 'bundle' | 'ayce' | 'group';

/** The post types a business can pick, with their kinds. Same list as the prototype. */
export const POST_TYPES: Record<PostType, { icon: IconName; label: T; hint: T; kinds: Record<string, T> }> = {
  product: { icon: 'bag', label: s('Product or service', 'منتج أو خدمة'), hint: s('An item from your catalog', 'صنف من الكتالوج'), kinds: { show: s('Showcase', 'عرض منتج'), new: s('New arrival', 'وصل جديد'), back: s('Back in stock', 'عاد متوفرًا') } },
  portfolio: { icon: 'image', label: s('Portfolio', 'أعمالنا'), hint: s('Before and after, or work you did', 'قبل وبعد، أو عمل أنجزته'), kinds: { before: s('Before & after', 'قبل وبعد'), work: s('Our work', 'من أعمالنا') } },
  update: { icon: 'bell', label: s('Update', 'تحديث'), hint: s('News or hours', 'خبر أو دوام'), kinds: { notice: s('Announcement', 'إعلان'), hours: s('Hours change', 'تغيير الدوام') } },
  event: { icon: 'cal', label: s('Event', 'فعالية'), hint: s('With a date, place and reservations', 'بموعد ومكان وحجز'), kinds: { live_music: s('Live music', 'موسيقى وسهرة'), watch_party: s('Match screening', 'عرض مباريات'), open_night: s('Open food night', 'ليلة مفتوحة'), workshop: s('Workshop or class', 'ورشة عمل'), popup_market: s('Pop-up or bazaar', 'بازار ومعرض'), launch_opening: s('Opening or launch', 'افتتاح أو إطلاق'), kids_family: s('Kids & family', 'أنشطة عائلية وأولاد'), game_night: s('Game or trivia night', 'ليلة ألعاب وتحديات'), community_meetup: s('Meetup or talk', 'لقاء أو أمسية'), tasting: s('Tasting', 'جلسة تذوق'), other: s('Other', 'أخرى') } },
  opening: { icon: 'briefcase', label: s('Opening', 'وظيفة شاغرة'), hint: s('A job you’re hiring for', 'وظيفة تبحث لها عن موظف'), kinds: {} },
  engage: { icon: 'msg', label: s('Engage', 'تفاعل'), hint: s('Poll, behind the scenes or a shoutout', 'تصويت أو كواليس أو شكر لزبون'), kinds: { poll: s('Poll', 'تصويت'), bts: s('Behind the scenes', 'من الكواليس'), shout: s('Customer shoutout', 'من زبائننا') } },
  offer: { icon: 'flame', label: s('Offer', 'عرض'), hint: s('Attach one of your offers', 'أرفق أحد عروضك'), kinds: { item: s('Discount', 'خصم'), threshold: s('Order discount', 'خصم على الطلب'), bxgy: s('Buy and win', 'اشترِ واربح'), bundle: s('Bundle', 'باقة'), ayce: s('All you can eat', 'أكل مفتوح'), group: s('Group offer', 'عرض جماعي') } },
  other: { icon: 'more', label: s('Other', 'أخرى'), hint: s('Name your own type', 'سمِّ نوعًا خاصًا بك'), kinds: {} },
};
export const POST_TYPE_ORDER: PostType[] = ['product', 'portfolio', 'update', 'event', 'opening', 'engage', 'offer', 'other'];
export const OTHER_TYPE_MAX = 10;

export const OFFER_ICON: Record<OfferKind, IconName> = { item: 'tag', threshold: 'percent', bxgy: 'gift', bundle: 'box', ayce: 'utensils', group: 'users' };
export const offerKindLabel = (k: OfferKind) => POST_TYPES.offer.kinds[k];
