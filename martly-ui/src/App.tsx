import { Container, Group, Stack, Title } from '@mantine/core';
import { useState } from 'react';
import { Button } from './components/Button/Button';
import { FilterBar } from './components/Filters/FilterBar';
import { OfferCard } from './components/Offer/OfferCard';
import { PostCard } from './components/Post/PostCard';
import { CAFE } from './components/Post/data';
import { useT } from './lib/i18n';

const NOW = Date.now(), HR = 3600e3;

/** A small demo screen. The real screens come next; the components live in Storybook. */
export default function App({ lang, setLang, dark, setDark }: { lang: 'en' | 'ar'; setLang: (l: 'en' | 'ar') => void; dark: boolean; setDark: (d: boolean) => void }) {
  const t = useT();
  const [sort, setSort] = useState('rec');
  const [open, setOpen] = useState(false);
  return (
    <Container size={640} py="lg">
      <Group justify="space-between" mb="lg">
        <Title order={1} fz={28}>{t('Feed', 'الرئيسية')}</Title>
        <Group gap="xs">
          <Button size="sm" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}>{lang === 'en' ? 'ع' : 'EN'}</Button>
          <Button size="sm" icon={dark ? 'sun' : 'moon'} onClick={() => setDark(!dark)}>{dark ? t('Light', 'فاتح') : t('Dark', 'داكن')}</Button>
        </Group>
      </Group>
      <Stack>
        <Title order={2} fz={19}>{t('Offers near you', 'عروض قريبة منك')}</Title>
        <OfferCard kind="bundle" title={{ en: 'Breakfast bundle', ar: 'باقة الفطور' }} business={CAFE.name} price={6} was={6.5} start={NOW - HR} end={NOW + 5 * HR} onOpen={() => {}} />
        <Title order={2} fz={19}>{t('Posts', 'المنشورات')}</Title>
        <FilterBar sticky activeCount={0} onOpenFilters={() => {}} sort={{ value: sort, onChange: setSort, options: [{ value: 'rec', label: t('Best match', 'الأنسب') }, { value: 'new', label: t('Newest', 'الأحدث') }] }}
          quick={[{ key: 'open', label: t('Open now', 'مفتوح الآن'), icon: 'clock', active: open, onToggle: () => setOpen(!open) }]} />
        <PostCard business={CAFE} ago="3h" type="update" kind="notice" title={{ en: 'Closed for stocktaking on Thursday', ar: 'مغلق للجرد يوم الخميس' }}
          text={{ en: 'We open again Friday at 10 AM.', ar: 'نعود يوم الجمعة الساعة العاشرة صباحًا.' }} />
      </Stack>
    </Container>
  );
}
