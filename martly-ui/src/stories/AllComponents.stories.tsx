import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import { useState, type ReactNode } from 'react';
import { useT } from '@/lib/i18n';
import { Avatar } from '@/components/Avatar/Avatar';
import { Badge } from '@/components/Badge/Badge';
import { Button } from '@/components/Button/Button';
import { Card } from '@/components/Card/Card';
import { Checkbox } from '@/components/Choice/Checkbox';
import { ColorChoice } from '@/components/Choice/ColorChoice';
import { OptionCardGroup } from '@/components/Choice/OptionCard';
import { QuantityStepper } from '@/components/Choice/QuantityStepper';
import { Segmented } from '@/components/Choice/Segmented';
import { Switch } from '@/components/Choice/Switch';
import { KeyValue } from '@/components/Display/KeyValue';
import { PriceTag } from '@/components/Display/PriceTag';
import { EmptyState } from '@/components/Feedback/EmptyState';
import { Note } from '@/components/Feedback/Note';
import { Skeleton } from '@/components/Feedback/Skeleton';
import { toast } from '@/components/Feedback/toast';
import { DateTimeRange } from '@/components/Fields/DateTimeRange';
import { SearchField } from '@/components/Fields/SearchField';
import { SelectField } from '@/components/Fields/SelectField';
import { TextAreaField } from '@/components/Fields/TextAreaField';
import { TextField } from '@/components/Fields/TextField';
import { FilterBar } from '@/components/Filters/FilterBar';
import { FilterChip } from '@/components/Filters/FilterChip';
import { KindsMenu } from '@/components/Filters/KindsMenu';
import { SortMenu } from '@/components/Filters/SortMenu';
import { Icon, ICONS } from '@/components/Icon/Icon';
import { IconButton } from '@/components/IconButton/IconButton';
import { OfferCard } from '@/components/Offer/OfferCard';
import { ConfirmDialog } from '@/components/Overlay/ConfirmDialog';
import { Sheet } from '@/components/Overlay/Sheet';
import { CAFE, PEOPLE } from '@/components/Post/data';
import { EventCta } from '@/components/Post/EventCta';
import { OfferCta } from '@/components/Post/OfferCta';
import { PeopleList } from '@/components/Post/PeopleList';
import { Poll } from '@/components/Post/Poll';
import { PostCard } from '@/components/Post/PostCard';
import { PostTypeBadge } from '@/components/Post/PostTypeBadge';
import { PostTypePicker, type PostTypeValue } from '@/components/Post/PostTypePicker';
import { ProductCta } from '@/components/Post/ProductCta';
import { Tabs } from '@/components/Tabs/Tabs';

const HR = 3600e3, NOW = Date.now();

/** One labelled box per component */
function Item({ name, children, wide }: { name: string; children: ReactNode; wide?: boolean }) {
  return (
    <div style={{ gridColumn: wide ? '1 / -1' : undefined, display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
      <Text size="xs" fw={700} c="dimmed" ff="monospace">{name}</Text>
      <div style={{ padding: 14, border: '1px dashed var(--border)', borderRadius: 12, background: 'var(--bg-surface)', minWidth: 0 }}>{children}</div>
    </div>
  );
}
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <Title order={2} fz={20} mb="sm">{title}</Title>
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md" verticalSpacing="lg">{children}</SimpleGrid>
    </section>
  );
}

function AllComponents() {
  const t = useT();
  const [txt, setTxt] = useState('');
  const [area, setArea] = useState('');
  const [q, setQ] = useState('');
  const [sel, setSel] = useState<string | null>('USD');
  const [range, setRange] = useState<{ start: string | null; end: string | null }>({ start: null, end: null });
  const [check, setCheck] = useState(true);
  const [sw, setSw] = useState(false);
  const [seg, setSeg] = useState('2h');
  const [opt, setOpt] = useState('delivery');
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState<string | null>('navy');
  const [tab, setTab] = useState('posts');
  const [chip, setChip] = useState(false);
  const [sort, setSort] = useState('rec');
  const [kinds, setKinds] = useState<string[]>([]);
  const [sheet, setSheet] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [people, setPeople] = useState(false);
  const [going, setGoing] = useState(8), [me, setMe] = useState(false), [int, setInt] = useState(9), [meI, setMeI] = useState(false);
  const [votes, setVotes] = useState([14, 10, 13]), [vote, setVote] = useState<number | null>(null);
  const [pt, setPt] = useState<PostTypeValue>({ type: 'event', kind: 'workshop', otherLabel: '' });

  return (
    <Stack gap={40} maw={1200}>
      <div>
        <Title order={1} fz={30}>{t('All components', 'كل المكوّنات')}</Title>
        <Text c="dimmed">{t('Every Martly component on one page. They all work: type, tap, open and close. Theme and language are in the toolbar.', 'كل مكوّنات مارتلي بصفحة وحدة، وكلها شغّالة: اكتب، اضغط، افتح وسكّر. الثيم واللغة من الشريط فوق.')}</Text>
      </div>

      <Section title={t('Foundations', 'الأساسيات')}>
        <Item name="Icon" wide>
          <Group gap="md">{(Object.keys(ICONS) as (keyof typeof ICONS)[]).slice(0, 40).map(n => <Icon key={n} name={n} label={n} />)}</Group>
        </Item>
      </Section>

      <Section title={t('Actions', 'الأزرار')}>
        <Item name="Button" wide>
          <Group gap="sm">
            <Button variant="primary" icon="cart" onClick={() => toast({ message: t('Added to your basket', 'أُضيف إلى سلتك'), onUndo: () => {} })}>{t('Add to basket', 'أضف إلى السلة')}</Button>
            <Button icon="eye">{t('View offer', 'عرض التفاصيل')}</Button>
            <Button variant="offer" icon="flame">{t('See all offers', 'كل العروض')}</Button>
            <Button variant="whatsapp">WhatsApp</Button>
            <Button variant="ghost" icon="edit">{t('Edit', 'تعديل')}</Button>
            <Button variant="dangerOutline" icon="x">{t('Cancel order', 'إلغاء الطلب')}</Button>
            <Button variant="danger" icon="trash">{t('Delete', 'حذف')}</Button>
            <Button size="sm" loading>{t('Saving', 'جارٍ الحفظ')}</Button>
            <Button size="sm" disabled>{t('Not available', 'غير متوفر')}</Button>
          </Group>
        </Item>
        <Item name="IconButton">
          <Group><IconButton icon="bell" label={t('Notifications', 'الإشعارات')} count={3} /><IconButton icon="phone" label={t('Call', 'اتصل')} /><IconButton icon="more" label={t('More', 'المزيد')} variant="ghost" /><IconButton icon="plus" label={t('New post', 'منشور جديد')} variant="primary" /></Group>
        </Item>
      </Section>

      <Section title={t('Inputs', 'الحقول')}>
        <Item name="TextField"><TextField label={t('Offer name', 'اسم العرض')} required maxLength={20} value={txt} onChange={e => setTxt(e.currentTarget.value)} hint={t('Shown on the offer card.', 'يظهر على كرت العرض.')} /></Item>
        <Item name="TextAreaField"><TextAreaField label={t('What’s new?', 'ما الجديد؟')} maxLength={500} value={area} onChange={e => setArea(e.currentTarget.value)} /></Item>
        <Item name="SelectField"><SelectField label={t('Currency', 'العملة')} data={['USD', 'LBP']} value={sel} onChange={setSel} allowDeselect={false} /></Item>
        <Item name="SearchField"><SearchField value={q} onChange={setQ} placeholder={t('Search businesses', 'ابحث عن الأنشطة')} /></Item>
        <Item name="TextField (error)"><TextField label={t('Mobile number', 'رقم الموبايل')} icon="phone" error={t('Add your mobile number.', 'أضف رقم موبايلك.')} /></Item>
        <Item name="DateTimeRange" wide><DateTimeRange required start={range.start} end={range.end} onChange={setRange} /></Item>
      </Section>

      <Section title={t('Choice', 'الاختيارات')}>
        <Item name="Checkbox"><Checkbox label={t('Take reservations', 'استقبال الحجوزات')} hint={t('People can reserve a spot.', 'يمكن للناس حجز مكان.')} checked={check} onChange={e => setCheck(e.currentTarget.checked)} /></Item>
        <Item name="Switch"><Stack><Switch label={t('WhatsApp updates', 'تحديثات واتساب')} checked={sw} onChange={e => setSw(e.currentTarget.checked)} /><Switch label={t('Pause orders', 'إيقاف الطلبات')} tone="amber" defaultChecked /></Stack></Item>
        <Item name="Segmented"><Segmented label={t('Lifetime', 'المدة')} value={seg} onChange={setSeg} options={[{ value: '1h', label: t('1 hour', 'ساعة') }, { value: '2h', label: t('2 hours', 'ساعتان') }, { value: 'forever', label: t('Forever', 'دائم') }]} /></Item>
        <Item name="OptionCardGroup" wide>
          <OptionCardGroup label={t('How do you want it?', 'كيف تريده؟')} value={opt} onChange={setOpt} options={[
            { value: 'delivery', title: t('Delivery', 'توصيل'), hint: t('To your saved address', 'إلى عنوانك'), icon: 'truck' },
            { value: 'pickup', title: t('Pick up', 'استلام'), hint: t('Ready in 20 minutes', 'جاهز خلال 20 دقيقة'), icon: 'store' },
            { value: 'dinein', title: t('Dine in', 'في المحل'), hint: t('Not available now', 'غير متاح الآن'), icon: 'utensils', disabled: true }]} />
        </Item>
        <Item name="QuantityStepper"><QuantityStepper value={qty} onChange={setQty} itemLabel={t('Cheese manakish', 'منقوشة جبنة')} /></Item>
        <Item name="ColorChoice"><ColorChoice label={t('Colour', 'اللون')} value={color} onChange={setColor} colors={[{ value: 'navy', name: t('Navy', 'كحلي'), hex: '#1f2a44' }, { value: 'sand', name: t('Sand', 'رملي'), hex: '#d8c3a5' }, { value: 'white', name: t('White', 'أبيض'), hex: '#ffffff' }, { value: 'olive', name: t('Olive', 'زيتي'), hex: '#6b7041', soldOut: true }]} /></Item>
      </Section>

      <Section title={t('Navigation', 'التنقّل')}>
        <Item name="Tabs" wide>
          <Tabs label={t('Business profile', 'صفحة المحل')} value={tab} onChange={setTab} items={[
            { value: 'menu', label: t('Menu', 'القائمة'), icon: 'utensils', panel: <Text>{t('Menu items…', 'أصناف القائمة…')}</Text> },
            { value: 'posts', label: t('Posts', 'المنشورات'), icon: 'msg', count: 6, panel: <Text>{t('Posts…', 'المنشورات…')}</Text> },
            { value: 'offers', label: t('Offers', 'العروض'), icon: 'tag', count: 9, panel: <Text>{t('Offers…', 'العروض…')}</Text> }]} />
        </Item>
        <Item name="FilterChip · SortMenu · KindsMenu">
          <Group gap={8}>
            <FilterChip icon="clock" active={chip} onClick={() => setChip(!chip)}>{t('Open now', 'مفتوح الآن')}</FilterChip>
            <SortMenu value={sort} onChange={setSort} options={[{ value: 'rec', label: t('Best match', 'الأنسب') }, { value: 'new', label: t('Newest', 'الأحدث') }, { value: 'near', label: t('Nearest', 'الأقرب') }]} />
            <KindsMenu label={t('Event', 'فعالية')} icon="cal" active total={3} value={kinds} onChange={setKinds}
              kinds={[{ value: 'event', label: t('Event', 'فعالية'), count: 1 }, { value: 'opening', label: t('Opening', 'افتتاح'), count: 1 }, { value: 'workshop', label: t('Workshop', 'ورشة'), count: 1 }]} />
          </Group>
        </Item>
        <Item name="FilterBar" wide>
          <FilterBar activeCount={chip ? 1 : 0} onOpenFilters={() => setSheet(true)} sort={{ value: sort, onChange: setSort, options: [{ value: 'rec', label: t('Best match', 'الأنسب') }, { value: 'new', label: t('Newest', 'الأحدث') }] }}
            quick={[{ key: 'open', label: t('Open now', 'مفتوح الآن'), icon: 'clock', active: chip, onToggle: () => setChip(!chip) }, { key: 'del', label: t('Delivers to Saksakiyeh', 'يوصّل إلى السكسكية'), icon: 'truck', active: false, onToggle: () => {} }]}
            onClearAll={() => setChip(false)} />
        </Item>
      </Section>

      <Section title={t('Feedback', 'الرسائل')}>
        <Item name="Note"><Stack gap="xs"><Note tone="info">{t('Saves on this post are kept.', 'تبقى المحفوظات على هذا المنشور.')}</Note><Note tone="ok">{t('Your order was sent.', 'أُرسل طلبك.')}</Note><Note tone="warn">{t('Orders are paused.', 'الطلبات متوقفة.')}</Note><Note tone="danger">{t('This offer ended.', 'انتهى هذا العرض.')}</Note></Stack></Item>
        <Item name="EmptyState"><EmptyState icon="filter" title={t('No posts of this type', 'لا منشورات من هذا النوع')} action={<Button variant="primary" size="sm">{t('Show all posts', 'اعرض كل المنشورات')}</Button>} /></Item>
        <Item name="Skeleton"><Group wrap="nowrap" mb="sm"><Skeleton shape="circle" width={40} /><div style={{ flex: 1 }}><Skeleton lines={2} /></div></Group><Skeleton shape="rect" height={90} /></Item>
        <Item name="toast()"><Group><Button size="sm" variant="primary" icon="bookmark" onClick={() => toast({ message: t('Saved', 'تم الحفظ'), onUndo: () => {}, action: { label: t('Add to collection', 'أضف إلى مجموعة'), onClick: () => {} } })}>{t('Save with Undo', 'احفظ مع تراجع')}</Button><Button size="sm" onClick={() => toast({ message: t('Changes saved', 'تم حفظ التعديلات') })}>{t('Plain toast', 'رسالة عادية')}</Button></Group></Item>
      </Section>

      <Section title={t('Overlays', 'النوافذ')}>
        <Item name="Sheet">
          <Button variant="primary" icon="filter" onClick={() => setSheet(true)}>{t('Open filters', 'افتح التصفية')}</Button>
          <Sheet opened={sheet} onClose={() => setSheet(false)} title={t('Filters', 'التصفية')} footer={<><Button onClick={() => setChip(false)}>{t('Clear all', 'مسح الكل')}</Button><Button variant="primary" onClick={() => setSheet(false)}>{t('Show 12 posts', 'عرض 12 منشورًا')}</Button></>}>
            <Stack><Text fw={700}>{t('Status', 'الحالة')}</Text><Segmented label={t('Status', 'الحالة')} value={chip ? 'open' : ''} onChange={v => setChip(v === 'open')} options={[{ value: '', label: t('Any', 'الكل') }, { value: 'open', label: t('Open now', 'مفتوح الآن') }]} /></Stack>
          </Sheet>
        </Item>
        <Item name="ConfirmDialog">
          <Button variant="dangerOutline" icon="trash" onClick={() => setConfirm(true)}>{t('Delete offer', 'احذف العرض')}</Button>
          <ConfirmDialog opened={confirm} danger title={t('Delete this offer?', 'حذف هذا العرض؟')} message={t('This can’t be undone.', 'لا يمكن التراجع عن ذلك.')} confirmLabel={t('Delete offer', 'احذف العرض')}
            onCancel={() => setConfirm(false)} onConfirm={() => { setConfirm(false); toast({ message: t('Offer deleted', 'تم حذف العرض') }); }} />
        </Item>
      </Section>

      <Section title={t('Display', 'العرض')}>
        <Item name="Badge"><Group gap={6}><Badge tone="open">{t('Open', 'مفتوح')}</Badge><Badge tone="closed">{t('Closed', 'مغلق')}</Badge><Badge tone="offer" icon="gift">{t('Buy and win', 'اشترِ واربح')}</Badge><Badge tone="accent" icon="cal">{t('Event', 'فعالية')}</Badge><Badge tone="danger">{t('Cancelled', 'ملغى')}</Badge><Badge tone="group" icon="users">{t('Group offer', 'عرض جماعي')}</Badge></Group></Item>
        <Item name="Avatar"><Group>{['Al-Saha Café', 'Furn Al-Day’a', 'Nour Fashion', 'مقهى الساحة'].map((n, i) => <Avatar key={n} name={n} tone={(i + 1) as 1} />)}</Group></Item>
        <Item name="PriceTag"><Stack gap="xs"><PriceTag usd={6} was={6.5} /><PriceTag usd={12} show="both" /><PriceTag usd={12} show="lbp" /></Stack></Item>
        <Item name="Card"><Card title={t('Lifetime', 'المدة')} description={t('The post disappears when it expires.', 'يختفي المنشور عند انتهاء مدته.')}><Text size="sm">{t('One topic per card.', 'موضوع واحد لكل كرت.')}</Text></Card></Item>
        <Item name="KeyValue"><KeyValue items={[[t('Status', 'الحالة'), t('Accepted', 'مقبول')], [t('Phone', 'الهاتف'), <bdi dir="ltr" key="p">+961 70 100 200</bdi>], [t('Total', 'المجموع'), <PriceTag key="t" usd={12} size="sm" />]]} /></Item>
      </Section>

      <Section title={t('Martly', 'مكوّنات مارتلي')}>
        <Item name="OfferCard"><OfferCard kind="bundle" title={{ en: 'Breakfast bundle', ar: 'باقة الفطور' }} business={CAFE.name} price={6} was={6.5} detail={{ en: 'Za’atar + cheese manakish + espresso', ar: 'منقوشة زعتر + جبنة + إسبريسو' }} start={NOW - HR} end={NOW + 5 * HR} onOpen={() => {}} /></Item>
        <Item name="OfferCard (group)"><OfferCard kind="group" title={{ en: 'Family breakfast tray', ar: 'صينية فطور عائلية' }} business={CAFE.name} joined={4} goal={8} price={18} was={24} start={NOW - HR} end={NOW + 26 * HR} onOpen={() => {}} /></Item>
        <Item name="OfferCard (scheduled)"><OfferCard kind="bxgy" title={{ en: 'Buy 2, get 1 free', ar: 'اشترِ 2 واحصل على 1 مجانًا' }} business={CAFE.name} start={NOW + 20 * HR} end={NOW + 60 * HR} onOpen={() => {}} /></Item>
        <Item name="PostTypeBadge"><Group gap={6}><PostTypeBadge type="event" kind="workshop" /><PostTypeBadge type="update" kind="hiring" /><PostTypeBadge type="offer" kind="bxgy" /><PostTypeBadge type="engage" kind="poll" /><PostTypeBadge type="other" otherLabel={t('Tip', 'نصيحة')} /></Group></Item>
        <Item name="ProductCta"><ProductCta name={{ en: 'Denim jacket', ar: 'جاكيت جينز' }} price={45} offerTag="−10%" onAdd={() => toast({ message: t('Added to your basket', 'أُضيف إلى سلتك'), onUndo: () => {} })} /></Item>
        <Item name="OfferCta"><OfferCta live needsPick onView={() => {}} onAdd={() => {}} /></Item>
        <Item name="EventCta">
          <EventCta reservations capacity={30} reserved={going} interested={int} meReserved={me} meInterested={meI}
            onInterested={() => { setMeI(!meI); setInt(int + (meI ? -1 : 1)); }}
            onReserve={() => { setMe(!me); setGoing(going + (me ? -1 : 1)); toast({ message: me ? t('Reservation cancelled', 'أُلغي الحجز') : t('Spot reserved', 'تم حجز مكانك') }); }} />
        </Item>
        <Item name="EventCta (owner) · PeopleList">
          <EventCta owner reservations capacity={30} reserved={8} interested={5} onSeeWho={() => setPeople(true)} />
          <Sheet opened={people} onClose={() => setPeople(false)} title={t('Who’s coming', 'من سيحضر')}><PeopleList reserved={PEOPLE.slice(0, 8)} interested={PEOPLE.slice(8)} /></Sheet>
        </Item>
        <Item name="Poll">
          <Poll options={[{ en: 'Pistachio knefe', ar: 'كنافة بالفستق' }, { en: 'Rose mouhalabieh', ar: 'مهلبية بماء الورد' }, { en: 'Mango cheesecake', ar: 'تشيز كيك بالمانجو' }]} votes={votes} myVote={vote} endsAt={NOW + 72 * HR}
            onVote={i => { setVote(i); setVotes(v => v.map((n, j) => (j === i ? n + 1 : n))); }} />
        </Item>
        <Item name="PostTypePicker" wide><PostTypePicker value={pt} onChange={setPt} /></Item>
        <Item name="PostCard" wide>
          <div style={{ maxWidth: 560 }}>
            <PostCard business={CAFE} ago="3h" type="update" kind="notice" title={{ en: 'Closed for stocktaking on Thursday', ar: 'مغلق للجرد يوم الخميس' }}
              text={{ en: 'We’re closed all day Thursday to count stock. We open again Friday at 10 AM.', ar: 'نغلق طوال يوم الخميس لجرد البضاعة. نعود يوم الجمعة الساعة العاشرة صباحًا.' }} onWhatsApp={() => {}} />
          </div>
        </Item>
      </Section>
    </Stack>
  );
}

const meta = {
  title: 'All components',
  component: AllComponents,
  parameters: { docs: { description: { component: 'Every Martly component on one page, all working.' } } },
  tags: ['!autodocs'],
} satisfies Meta<typeof AllComponents>;
export default meta;
export const Gallery: StoryObj<typeof meta> = { name: 'All components' };
