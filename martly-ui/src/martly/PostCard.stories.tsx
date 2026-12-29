import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '@mantine/core';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Popup, toast } from '@/ui';
import { CAFE, BAKERY, FASHION, PEOPLE } from './data';
import { EventCta, OfferCta, Poll, ProductCta } from './PostCtas';
import { PeopleList } from './PeopleList';
import { PostCard } from './PostCard';

const HR = 3600e3, DAY = 24 * HR, NOW = Date.now();
const at = (d: number, h: number, m = 0) => { const x = new Date(NOW + d * DAY); x.setHours(h, m, 0, 0); return +x; };

const meta = {
  title: 'Martly/PostCard',
  component: PostCard,
  args: { business: CAFE, ago: '3h', type: 'update', kind: 'notice', title: { en: 'Closed for stocktaking on Thursday', ar: 'مغلق للجرد يوم الخميس' },
    text: { en: 'We’re closed all day Thursday to count stock. We open again Friday at 10 AM.', ar: 'نغلق طوال يوم الخميس لجرد البضاعة. نعود يوم الجمعة الساعة العاشرة صباحًا.' },
    photos: 0, saved: false, comments: 2, own: false, onWhatsApp: fn(), onCall: fn(), onShare: fn(), onReport: fn() },
  argTypes: { type: { control: 'select', options: ['product', 'portfolio', 'update', 'event', 'engage', 'offer', 'other'] }, photos: { control: { type: 'range', min: 0, max: 4 } } },
  parameters: { docs: { description: { component: 'Built from **Card, Avatar, Badge, IconButton, Button and Menu**. The action area under the text is a slot: ProductCta, OfferCta, EventCta or Poll.' } } },
  decorators: [S => <div style={{ maxWidth: 560 }}><S /></div>],
} satisfies Meta<typeof PostCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Announcement: Story = {};
export const Product: Story = {
  args: { business: FASHION, type: 'product', kind: 'back', title: undefined, photos: 2, text: { en: 'The denim jacket is back in every size.', ar: 'جاكيت الجينز رجع بكل المقاسات.' } },
  render: a => <PostCard {...a} cta={<ProductCta name={{ en: 'Denim jacket', ar: 'جاكيت جينز' }} price={45} offerTag="−10%" onAdd={() => toast({ message: 'Added to your basket', onUndo: () => {} })} />} />,
};
export const Offer: Story = {
  args: { type: 'offer', kind: 'bxgy', title: undefined, start: NOW - HR, end: NOW + 2 * DAY, text: { en: 'Buy two cheese manakish and the third is on us.', ar: 'اشترِ منقوشتين جبنة والثالثة علينا.' } },
  render: a => <PostCard {...a} cta={<OfferCta live needsPick onView={() => {}} onAdd={() => toast({ message: 'Pick your items in the shop.' })} />} />,
};
function EventDemo(a: React.ComponentProps<typeof PostCard>) {
  const [g, setG] = useState(8), [i, setI] = useState(9), [me, setMe] = useState(false), [mi, setMi] = useState(false);
  return <PostCard {...a} cta={<EventCta reservations capacity={30} reserved={g} interested={i} meReserved={me} meInterested={mi}
    onInterested={() => { setMi(!mi); setI(i + (mi ? -1 : 1)); }}
    onReserve={() => { setMe(!me); setG(g + (me ? -1 : 1)); toast({ message: me ? 'Reservation cancelled' : 'Spot reserved. The business can see your name and contact.', onUndo: () => { setMe(me); setG(g); } }); }} />} />;
}
export const Event: Story = {
  args: { type: 'event', kind: 'live_music', title: undefined, photos: 2, start: at(2, 20), end: at(2, 23, 30), place: { en: 'Al-Saha Café terrace', ar: 'تراس مقهى الساحة' }, text: { en: 'Oud night on the terrace. Reserve your table.', ar: 'سهرة عود على التراس. احجز طاولتك.' } },
  render: a => <EventDemo {...a} />,
};
function OwnerDemo(a: React.ComponentProps<typeof PostCard>) {
  const [open, setOpen] = useState(false);
  return (<><PostCard {...a} own cta={<EventCta owner reservations capacity={30} reserved={8} interested={5} onSeeWho={() => setOpen(true)} />} />
    <Popup opened={open} onClose={() => setOpen(false)} title="Who’s coming"><PeopleList reserved={PEOPLE.slice(0, 8)} interested={PEOPLE.slice(8)} /></Popup></>);
}
export const EventOwnerView: Story = { ...Event, name: 'Event (business’s own view)', render: a => <OwnerDemo {...a} /> };
function PollDemo(a: React.ComponentProps<typeof PostCard>) {
  const [v, setV] = useState([14, 10, 13]), [m, setM] = useState<number | null>(null);
  return <PostCard {...a} cta={<Poll options={[{ en: 'Pistachio knefe', ar: 'كنافة بالفستق' }, { en: 'Rose mouhalabieh', ar: 'مهلبية بماء الورد' }, { en: 'Mango cheesecake', ar: 'تشيز كيك بالمانجو' }]}
    votes={v} myVote={m} endsAt={NOW + 3 * DAY} onVote={i => { setM(i); setV(x => x.map((n, j) => (j === i ? n + 1 : n))); }} />} />;
}
export const PollPost: Story = { name: 'Poll', args: { type: 'engage', kind: 'poll', title: undefined, text: { en: 'Help us pick next week’s special!', ar: 'ساعدونا نختار طبق الأسبوع!' } }, render: a => <PollDemo {...a} /> };
export const Opening: Story = { args: { business: BAKERY, type: 'opening', kind: undefined, title: undefined, end: undefined, text: { en: 'We’re hiring a delivery driver for the morning shift.', ar: 'نبحث عن سائق توصيل للدوام الصباحي.' } } };
export const OtherType: Story = { name: 'Other (custom type)', args: { type: 'other', otherLabel: 'Tip', title: undefined, text: { en: 'Take the case off while fast charging.', ar: 'شيل الغطاء وقت الشحن السريع.' } } };
export const Feed: Story = { render: a => <Stack><EventDemo {...a} {...Event.args} title={undefined} /><PostCard {...a} /><PollDemo {...a} {...PollPost.args} title={undefined} /></Stack> };
