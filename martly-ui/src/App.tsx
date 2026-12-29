import { Container, Group, Stack, Title } from '@mantine/core';
import { useState } from 'react';
import { CAFE } from './martly/data';
import { EMPTY_FILTERS, FilterBar, FiltersSheet, OfferCard, PostCard, type FeedFilters } from './martly';
import { Button } from './ui';
import { useT } from './lib/i18n';

const NOW = Date.now(), HR = 3600e3;

/** A small demo screen. The real screens come next; the components live in Storybook. */
export default function App({ lang, setLang, dark, setDark }: { lang: 'en' | 'ar'; setLang: (l: 'en' | 'ar') => void; dark: boolean; setDark: (d: boolean) => void }) {
  const t = useT();
  const [sort, setSort] = useState('rec');
  const [open, setOpen] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [f, setF] = useState<FeedFilters>(EMPTY_FILTERS);
  return (
    <Container size={640} py="lg">
      <Group justify="space-between" mb="lg">
        <Title order={1} fz={28}>{t('Feed', 'الرئيسية')}</Title>
        <Group gap="xs">
          <Button size="sm" variant="default" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}>{lang === 'en' ? 'ع' : 'EN'}</Button>
          <Button size="sm" variant="default" leftIcon={dark ? 'sun' : 'moon'} onClick={() => setDark(!dark)}>{dark ? t('Light', 'فاتح') : t('Dark', 'داكن')}</Button>
        </Group>
      </Group>
      <Stack>
        <Title order={2} fz={19}>{t('Offers near you', 'عروض قريبة منك')}</Title>
        <OfferCard kind="bundle" title={{ en: 'Breakfast bundle', ar: 'باقة الفطور' }} business={CAFE.name} price={6} was={6.5} start={NOW - HR} end={NOW + 5 * HR} onOpen={() => {}} />
        <Title order={2} fz={19}>{t('Posts', 'المنشورات')}</Title>
        <FilterBar sticky activeCount={(f.type ? 1 : 0) + (f.status ? 1 : 0) + (f.delivery ? 1 : 0)} onOpenFilters={() => setSheet(true)}
          sort={{ value: sort, onChange: setSort, options: [{ value: 'rec', label: t('Best match', 'الأنسب') }, { value: 'new', label: t('Newest', 'الأحدث') }] }}
          quick={[{ key: 'open', label: t('Open now', 'مفتوح الآن'), icon: 'clock', active: open, onToggle: () => setOpen(!open) }]} onClearAll={() => { setF(EMPTY_FILTERS); setOpen(false); }} />
        <FiltersSheet opened={sheet} onClose={() => setSheet(false)} value={f} onChange={setF} resultCount={12} />
        <PostCard business={CAFE} ago="3h" type="update" kind="notice" title={{ en: 'Closed for stocktaking on Thursday', ar: 'مغلق للجرد يوم الخميس' }}
          text={{ en: 'We open again Friday at 10 AM.', ar: 'نعود يوم الجمعة الساعة العاشرة صباحًا.' }} />
      </Stack>
    </Container>
  );
}
