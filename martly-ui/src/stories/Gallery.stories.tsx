import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import { useState, type ReactNode } from 'react';
import {
  Alert, Avatar, AvatarGroup, Badge, Button, Card, Checkbox, Chip, ChoiceCardGroup, ConfirmDialog, DatePicker, EmptyState, IconButton, Menu,
  NumberStepper, Popover, Popup, Progress, RadioGroup, RichEditor, SegmentedControl, Select, Skeleton, Switch, Tabs, TextInput, Textarea, Tooltip, toast, UI_COLORS,
} from '@/ui';
import {
  ColorChoice, EMPTY_FILTERS, EventCta, FilterBar, FiltersSheet, KindsMenu, OfferCard, OfferCta, PeopleList, Poll, PostCard, PostTypeBadge, PostTypePicker,
  PriceTag, ProductCta, SortMenu, type FeedFilters, type PostTypeValue,
} from '@/martly';
import { CAFE, PEOPLE } from '@/martly/data';

const HR = 3600e3, NOW = Date.now();
function Item({ name, children, wide }: { name: string; children: ReactNode; wide?: boolean }) {
  return (
    <div style={{ gridColumn: wide ? '1 / -1' : undefined, minWidth: 0 }}>
      <Text size="xs" fw={700} c="dimmed" ff="monospace" mb={6}>{name}</Text>
      <div style={{ padding: 14, border: '1px dashed var(--border)', borderRadius: 12, background: 'var(--bg-surface)' }}>{children}</div>
    </div>
  );
}
const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section><Title order={2} fz={20} mb="sm">{title}</Title><SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md" verticalSpacing="lg">{children}</SimpleGrid></section>
);

function UIGallery() {
  const [txt, setTxt] = useState(''), [area, setArea] = useState(''), [city, setCity] = useState<string | null>(null), [cities, setCities] = useState<string[]>([]);
  const [range, setRange] = useState<[string | null, string | null]>([null, null]), [date, setDate] = useState<string | null>(null);
  const [check, setCheck] = useState(true), [sw, setSw] = useState(false), [radio, setRadio] = useState<string | null>('a'), [seg, setSeg] = useState('2h'), [card, setCard] = useState('delivery'), [qty, setQty] = useState(1);
  const [tab, setTab] = useState('posts'), [chip, setChip] = useState(false), [sel, setSel] = useState('rec'), [multi, setMulti] = useState<string[]>([]);
  const [pop, setPop] = useState<null | 'center' | 'bottom' | 'right'>(null), [confirm, setConfirm] = useState(false), [pick, setPick] = useState('b');
  const CITIES = ['Saksakiyeh', 'Saida', 'Nabatieh', 'Ghaziyeh', 'Tyre'];
  return (
    <Stack gap={36} maw={1200}>
      <div><Title order={1} fz={28}>UI components</Title><Text c="dimmed">The general building blocks. Everything here works; change props in each component’s own page.</Text></div>
      <Section title="Buttons & chips">
        <Item name="Button · variants" wide><Group gap="xs">{(['filled', 'light', 'outline', 'default', 'subtle', 'transparent'] as const).map(v => <Button key={v} variant={v}>{v}</Button>)}<Button loading>Loading</Button><Button disabled>Disabled</Button></Group></Item>
        <Item name="Button · colours" wide><Group gap="xs">{UI_COLORS.map(c => <Button key={c} color={c} leftIcon="check">{c}</Button>)}</Group></Item>
        <Item name="IconButton"><Group><IconButton icon="bell" label="Notifications" count={3} /><IconButton icon="plus" label="Add" variant="filled" /><IconButton icon="trash" label="Delete" variant="outline" color="danger" /><IconButton icon="more" label="More" variant="subtle" color="gray" /></Group></Item>
        <Item name="Chip"><Group gap={8}><Chip active={chip} icon="clock" onClick={() => setChip(!chip)}>Open now</Chip><Chip icon="filter" count={2} active>Filters</Chip><Chip withCaret icon="sliders">Sort</Chip><Chip variant="outline" icon="pin" onRemove={() => {}}>Saida</Chip></Group></Item>
        <Item name="Badge"><Group gap={6}>{UI_COLORS.map(c => <Badge key={c} color={c}>{c}</Badge>)}<Badge variant="filled" color="primary" icon="cal">filled</Badge><Badge variant="dot" color="success">dot</Badge></Group></Item>
      </Section>
      <Section title="Inputs">
        <Item name="TextInput"><TextInput label="Offer name" required maxLength={20} value={txt} onChange={setTxt} hint="Shown on the card." /></Item>
        <Item name="TextInput · error"><TextInput label="Mobile" type="tel" leftIcon="phone" error="Add your mobile number." /></Item>
        <Item name="Textarea"><Textarea label="What’s new?" maxLength={300} value={area} onChange={setArea} /></Item>
        <Item name="RichEditor"><RichEditor label="Description" defaultValue="<p>Join the team.</p><ul><li>Make coffee</li><li>Weekends included</li></ul>" /></Item>
        <Item name="Select"><Select label="City" searchable clearable options={CITIES} value={city} onChange={setCity} leftIcon="pin" /></Item>
        <Item name="Select · multiple"><Select label="Cities" multiple options={CITIES} value={cities} onChange={setCities} /></Item>
        <Item name="DatePicker · datetime"><DatePicker mode="datetime" label="Poll ends" futureOnly value={date} onChange={setDate} /></Item>
        <Item name="DatePicker · datetimeRange" wide><DatePicker mode="datetimeRange" required value={range} onChange={setRange} /></Item>
      </Section>
      <Section title="Choice">
        <Item name="Checkbox"><Checkbox label="Take reservations" hint="People can reserve a spot." checked={check} onChange={setCheck} /></Item>
        <Item name="Switch"><Stack><Switch label="WhatsApp updates" checked={sw} onChange={setSw} /><Switch label="Pause orders" color="warning" defaultChecked /></Stack></Item>
        <Item name="RadioGroup"><RadioGroup label="Delivery" value={radio} onChange={setRadio} options={[{ value: 'a', label: 'Delivery' }, { value: 'b', label: 'Pick up' }]} /></Item>
        <Item name="SegmentedControl"><SegmentedControl label="Lifetime" value={seg} onChange={setSeg} options={[{ value: '1h', label: '1 hour' }, { value: '2h', label: '2 hours' }, { value: 'forever', label: 'Forever' }]} /></Item>
        <Item name="NumberStepper"><NumberStepper value={qty} onChange={setQty} removeAtMin itemLabel="manakish" /></Item>
        <Item name="ChoiceCardGroup" wide><ChoiceCardGroup label="How?" value={card} onChange={setCard} options={[{ value: 'delivery', title: 'Delivery', hint: 'To your address', icon: 'truck' }, { value: 'pickup', title: 'Pick up', hint: '20 minutes', icon: 'store' }, { value: 'dine', title: 'Dine in', hint: 'Not now', icon: 'utensils', disabled: true }]} /></Item>
      </Section>
      <Section title="Navigation & menus">
        <Item name="Tabs" wide><Tabs label="Profile" value={tab} onChange={setTab} items={[{ value: 'menu', label: 'Menu', icon: 'utensils' }, { value: 'posts', label: 'Posts', icon: 'msg', count: 6 }, { value: 'offers', label: 'Offers', icon: 'tag', count: 9 }]} /></Item>
        <Item name="Tabs · pills"><Tabs label="Status" variant="pills" value={tab} onChange={setTab} items={[{ value: 'menu', label: 'All' }, { value: 'posts', label: 'Live' }, { value: 'offers', label: 'Ended' }]} /></Item>
        <Item name="Menu · actions"><Menu target={<Button variant="default" rightIcon="down">Actions</Button>} items={[{ label: 'Edit', icon: 'edit' }, { label: 'Share', icon: 'share' }, { label: 'Delete', icon: 'trash', color: 'danger', divider: true }]} /></Item>
        <Item name="Menu · single / multi"><Group><Menu selectable="single" value={sel} onChange={setSel} items={[{ value: 'rec', label: 'Best match' }, { value: 'new', label: 'Newest' }]} target={<Chip withCaret icon="sliders">{sel === 'rec' ? 'Best match' : 'Newest'}</Chip>} />
          <Menu selectable="multi" value={multi} onChange={setMulti} items={[{ value: 'a', label: 'Event' }, { value: 'b', label: 'Workshop' }]} target={<Chip withCaret active={!!multi.length}>Kinds{multi.length ? `: ${multi.length}` : ''}</Chip>} /></Group></Item>
      </Section>
      <Section title="Popups & feedback">
        <Item name="Popup · positions"><Group gap="xs">{(['center', 'bottom', 'right'] as const).map(p => <Button key={p} variant="default" size="sm" onClick={() => setPop(p)}>{p}</Button>)}</Group>
          <Popup opened={!!pop} onClose={() => setPop(null)} position={pop ?? 'center'} title={`Popup · ${pop}`} footer={<Button onClick={() => setPop(null)}>Done</Button>}><Text>Position is a prop.</Text></Popup></Item>
        <Item name="ConfirmDialog"><Button variant="outline" color="danger" leftIcon="trash" onClick={() => setConfirm(true)}>Delete</Button>
          <ConfirmDialog opened={confirm} tone="danger" title="Delete this offer?" message="This can’t be undone." confirmLabel="Delete" onCancel={() => setConfirm(false)} onConfirm={() => { setConfirm(false); toast({ message: 'Deleted' }); }} /></Item>
        <Item name="Popover · Tooltip"><Group><Popover target={<Button variant="default" leftIcon="share">Share</Button>}><Text size="sm">A floating panel.</Text></Popover><Tooltip label="A short hint"><Button variant="subtle">Hover me</Button></Tooltip></Group></Item>
        <Item name="toast()"><Group><Button size="sm" onClick={() => toast({ message: 'Saved', onUndo: () => {} })}>With Undo</Button><Button size="sm" variant="light" color="success" onClick={() => toast({ message: 'Order accepted', color: 'success', icon: 'check' })}>Coloured</Button></Group></Item>
        <Item name="Alert"><Stack gap="xs"><Alert color="primary">Info</Alert><Alert color="warning">Warning</Alert><Alert color="danger" title="Error">Couldn’t save.</Alert></Stack></Item>
        <Item name="EmptyState"><EmptyState icon="filter" title="Nothing here" action={<Button size="sm">Reset</Button>} /></Item>
        <Item name="Progress"><Stack><Progress value={50} label="4 of 8 joined" /><Progress value={80} color="success" showValue /></Stack></Item>
        <Item name="Skeleton"><Group wrap="nowrap" mb="sm"><Skeleton variant="circle" width={40} /><div style={{ flex: 1 }}><Skeleton lines={2} /></div></Group><Skeleton variant="rect" height={80} /></Item>
      </Section>
      <Section title="Display">
        <Item name="Avatar"><Group><Avatar name="Al-Saha Café" /><Avatar name="Nour Fashion" tone={3} status="online" /><Avatar name="Square" radius="md" tone={4} /><AvatarGroup people={PEOPLE.slice(0, 7)} max={3} /></Group></Item>
        <Item name="Card · clickable"><SimpleGrid cols={2}>{['a', 'b'].map(x => <Card key={x} title={`Option ${x}`} selected={pick === x} onClick={() => setPick(x)} padding="md"><Text size="sm">Tap me</Text></Card>)}</SimpleGrid></Item>
        <Item name="Card · footer"><Card title="Lifetime" subtitle="When it disappears" footer={<Button size="sm" variant="light">Change</Button>}><Text size="sm">One topic per card.</Text></Card></Item>
      </Section>
    </Stack>
  );
}

function MartlyGallery() {
  const [f, setF] = useState<FeedFilters>(EMPTY_FILTERS), [sheet, setSheet] = useState(false), [sort, setSort] = useState('rec'), [kinds, setKinds] = useState<string[]>([]);
  const [g, setG] = useState(8), [me, setMe] = useState(false), [v, setV] = useState([14, 10, 13]), [my, setMy] = useState<number | null>(null), [who, setWho] = useState(false);
  const [pt, setPt] = useState<PostTypeValue>({ type: 'event', kind: 'workshop', otherLabel: '' }), [color, setColor] = useState<string | null>('navy');
  const SORTS = [{ value: 'rec', label: 'Best match' }, { value: 'new', label: 'Newest' }];
  return (
    <Stack gap={36} maw={1200}>
      <div><Title order={1} fz={28}>Martly components</Title><Text c="dimmed">Each one is made only from the UI components, styled through their props.</Text></div>
      <Section title="Filters">
        <Item name="FilterBar → Chip + Menu" wide><FilterBar activeCount={(f.type ? 1 : 0) + (f.status ? 1 : 0)} onOpenFilters={() => setSheet(true)} sort={{ options: SORTS, value: sort, onChange: setSort }} quick={[{ key: 'o', label: 'Open now', icon: 'clock', active: f.status === 'open', onToggle: () => setF({ ...f, status: f.status === 'open' ? '' : 'open' }) }]} onClearAll={() => setF(EMPTY_FILTERS)} />
          <FiltersSheet opened={sheet} onClose={() => setSheet(false)} value={f} onChange={setF} resultCount={12} /></Item>
        <Item name="SortMenu · KindsMenu"><Group><SortMenu options={SORTS} value={sort} onChange={setSort} /><KindsMenu label="Event" icon="cal" active total={3} value={kinds} onChange={setKinds} kinds={[{ value: 'live_music', label: 'Live music' }, { value: 'watch_party', label: 'Match screening' }, { value: 'workshop', label: 'Workshop' }]} /></Group></Item>
      </Section>
      <Section title="Offers & posts">
        <Item name="OfferCard → Card + Badge + Progress"><OfferCard kind="bundle" title={{ en: 'Breakfast bundle', ar: 'باقة الفطور' }} business={CAFE.name} price={6} was={6.5} start={NOW - HR} end={NOW + 5 * HR} onOpen={() => {}} /></Item>
        <Item name="OfferCard · group"><OfferCard kind="group" title={{ en: 'Family tray', ar: 'صينية عائلية' }} business={CAFE.name} joined={4} goal={8} price={18} was={24} start={NOW - HR} end={NOW + 26 * HR} onOpen={() => {}} /></Item>
        <Item name="PostTypeBadge → Badge"><Group gap={6}><PostTypeBadge type="event" kind="workshop" /><PostTypeBadge type="opening" /><PostTypeBadge type="offer" kind="bxgy" /><PostTypeBadge type="other" otherLabel="Tip" /></Group></Item>
        <Item name="ProductCta → Card + Button"><ProductCta name={{ en: 'Denim jacket', ar: 'جاكيت جينز' }} price={45} offerTag="−10%" onAdd={() => toast({ message: 'Added', onUndo: () => {} })} /></Item>
        <Item name="OfferCta → Button"><OfferCta live needsPick onView={() => {}} onAdd={() => {}} /></Item>
        <Item name="EventCta → Card + Button"><EventCta reservations capacity={30} reserved={g} interested={9} meReserved={me} onReserve={() => { setMe(!me); setG(g + (me ? -1 : 1)); }} onInterested={() => {}} /></Item>
        <Item name="EventCta · owner → PeopleList in Popup"><EventCta owner reservations capacity={30} reserved={8} interested={5} onSeeWho={() => setWho(true)} />
          <Popup opened={who} onClose={() => setWho(false)} title="Who’s coming"><PeopleList reserved={PEOPLE.slice(0, 8)} interested={PEOPLE.slice(8)} /></Popup></Item>
        <Item name="Poll → Button"><Poll options={[{ en: 'Knefe', ar: 'كنافة' }, { en: 'Mouhalabieh', ar: 'مهلبية' }]} votes={v} myVote={my} onVote={i => { setMy(i); setV(x => x.map((n, j) => (j === i ? n + 1 : n))); }} /></Item>
        <Item name="PriceTag · ColorChoice"><Stack><PriceTag usd={12} was={15} show="both" /><ColorChoice label="Colour" value={color} onChange={setColor} colors={[{ value: 'navy', name: 'Navy', hex: '#1f2a44' }, { value: 'sand', name: 'Sand', hex: '#d8c3a5' }]} /></Stack></Item>
        <Item name="PostTypePicker → ChoiceCardGroup + Chip + TextInput" wide><PostTypePicker value={pt} onChange={setPt} /></Item>
        <Item name="PostCard → Card + Avatar + Badge + IconButton + Button + Menu" wide><div style={{ maxWidth: 560 }}><PostCard business={CAFE} ago="3h" type="update" kind="notice" title={{ en: 'Closed on Thursday', ar: 'مغلق يوم الخميس' }} text={{ en: 'We open again Friday at 10 AM.', ar: 'نعود يوم الجمعة الساعة العاشرة.' }} /></div></Item>
      </Section>
    </Stack>
  );
}

const meta = { title: 'Galleries', component: UIGallery, tags: ['!autodocs'] } satisfies Meta<typeof UIGallery>;
export default meta;
export const AllUIComponents: StoryObj<typeof meta> = { name: 'All UI components' };
export const AllMartlyComponents: StoryObj<typeof meta> = { name: 'All Martly components', render: () => <MartlyGallery /> };
