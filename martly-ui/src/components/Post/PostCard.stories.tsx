import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '@mantine/core';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { toast } from '../Feedback/toast';
import { Sheet } from '../Overlay/Sheet';
import { CAFE, BAKERY, FASHION, PEOPLE } from './data';
import { EventCta } from './EventCta';
import { OfferCta } from './OfferCta';
import { PeopleList } from './PeopleList';
import { Poll } from './Poll';
import { PostCard } from './PostCard';
import { ProductCta } from './ProductCta';

const HR = 3600e3, DAY = 24 * HR, NOW = Date.now();
const at = (days: number, h: number, m = 0) => { const d = new Date(NOW + days * DAY); d.setHours(h, m, 0, 0); return +d; };

const meta = {
  title: 'Martly/PostCard',
  component: PostCard,
  args: {
    business: CAFE, ago: '3h', type: 'update', kind: 'notice', title: { en: 'Closed for stocktaking on Thursday', ar: 'مغلق للجرد يوم الخميس' },
    text: { en: 'We’re closed all day Thursday to count stock. We open again Friday at 10 AM.', ar: 'نغلق طوال يوم الخميس لجرد البضاعة. نعود يوم الجمعة الساعة العاشرة صباحًا.' },
    photos: 0, saved: false, comments: 2, own: false, onWhatsApp: fn(), onCall: fn(), onShare: fn(),
  },
  argTypes: { type: { control: 'select', options: ['product', 'portfolio', 'update', 'event', 'engage', 'offer', 'other'] }, photos: { control: { type: 'range', min: 0, max: 4 } } },
  decorators: [Story => <div style={{ maxWidth: 560 }}><Story /></div>],
} satisfies Meta<typeof PostCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Announcement: Story = {};

export const Product: Story = {
  args: { business: FASHION, type: 'product', kind: 'back', title: undefined, photos: 2, text: { en: 'The denim jacket is back in every size. It sold out in two days last time!', ar: 'جاكيت الجينز رجع بكل المقاسات. نفد خلال يومين المرة الماضية!' } },
  render: args => <PostCard {...args} cta={<ProductCta name={{ en: 'Denim jacket', ar: 'جاكيت جينز' }} price={45} offerTag="−10%" onAdd={() => toast({ message: 'Added to your basket', onUndo: () => {} })} />} />,
};

export const Offer: Story = {
  args: { type: 'offer', kind: 'bxgy', title: undefined, start: NOW - HR, end: NOW + 2 * DAY, text: { en: 'Buy two cheese manakish and the third is on us.', ar: 'اشترِ منقوشتين جبنة والثالثة علينا.' } },
  render: args => <PostCard {...args} cta={<OfferCta live needsPick onView={() => {}} onAdd={() => toast({ message: 'Pick your items in the shop. The offer applies in your basket.' })} />} />,
};

function EventStory(args: React.ComponentProps<typeof PostCard>) {
  const [going, setGoing] = useState(8), [int, setInt] = useState(9), [me, setMe] = useState(false), [meI, setMeI] = useState(false);
  return (
    <PostCard {...args} cta={
      <EventCta reservations capacity={30} reserved={going} interested={int} meReserved={me} meInterested={meI}
        onInterested={() => { setMeI(!meI); setInt(int + (meI ? -1 : 1)); }}
        onReserve={() => {
          if (me) { setMe(false); setGoing(going - 1); toast({ message: 'Reservation cancelled', onUndo: () => { setMe(true); setGoing(g => g + 1); } }); }
          else { setMe(true); setGoing(going + 1); toast({ message: 'Spot reserved. The business can see your name and contact.', onUndo: () => { setMe(false); setGoing(g => g - 1); } }); }
        }} />
    } />
  );
}
export const Event: Story = {
  args: { type: 'event', kind: 'event', title: undefined, photos: 2, start: at(2, 20), end: at(2, 23, 30), place: { en: 'Al-Saha Café terrace', ar: 'تراس مقهى الساحة' }, text: { en: 'Oud night on the terrace this Saturday. Reserve your table, spots are limited.', ar: 'سهرة عود على التراس هذا السبت. احجز طاولتك، الأماكن محدودة.' } },
  render: args => <EventStory {...args} />,
};

function OwnerEvent(args: React.ComponentProps<typeof PostCard>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <PostCard {...args} own cta={<EventCta owner reservations capacity={30} reserved={8} interested={5} onSeeWho={() => setOpen(true)} />} />
      <Sheet opened={open} onClose={() => setOpen(false)} title="Who’s coming"><PeopleList reserved={PEOPLE.slice(0, 8)} interested={PEOPLE.slice(8)} /></Sheet>
    </>
  );
}
export const EventOwnerView: Story = { ...Event, name: 'Event (business’s own view)', render: args => <OwnerEvent {...args} /> };

function PollStory(args: React.ComponentProps<typeof PostCard>) {
  const [votes, setVotes] = useState([14, 10, 13]), [mine, setMine] = useState<number | null>(null);
  return <PostCard {...args} cta={<Poll options={[{ en: 'Pistachio knefe', ar: 'كنافة بالفستق' }, { en: 'Rose mouhalabieh', ar: 'مهلبية بماء الورد' }, { en: 'Mango cheesecake', ar: 'تشيز كيك بالمانجو' }]}
    votes={votes} myVote={mine} endsAt={NOW + 3 * DAY} onVote={i => { setMine(i); setVotes(v => v.map((n, j) => (j === i ? n + 1 : n))); toast({ message: 'Thanks for voting' }); }} />} />;
}
export const PollPost: Story = {
  name: 'Poll',
  args: { type: 'engage', kind: 'poll', title: undefined, text: { en: 'Help us pick next week’s special! Which one should we make?', ar: 'ساعدونا نختار طبق الأسبوع الجاي!' } },
  render: args => <PollStory {...args} />,
};

export const Hiring: Story = {
  args: { business: BAKERY, type: 'update', kind: 'hiring', title: undefined, end: NOW + 10 * DAY, text: { en: 'We’re hiring a delivery driver with a motorbike for the morning shift, 5 to 11 AM. Send us a message.', ar: 'نبحث عن سائق توصيل مع دراجة نارية للدوام الصباحي. راسلنا.' } },
};

export const OtherType: Story = {
  name: 'Other (custom type)',
  args: { type: 'other', otherLabel: 'Tip', title: undefined, text: { en: 'Phone getting hot while charging? Take the case off and avoid fast charging in the sun.', ar: 'هاتفك يسخن وقت الشحن؟ شيل الغطاء وتجنّب الشحن السريع تحت الشمس.' } },
};

export const Feed: Story = {
  render: args => (
    <Stack>
      <EventStory {...args} {...Event.args} title={undefined} />
      <PostCard {...args} />
      <PollStory {...args} {...PollPost.args} title={undefined} />
    </Stack>
  ),
};
