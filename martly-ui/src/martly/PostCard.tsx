import { Card as MCard, Group, Text, Title } from '@mantine/core';
import type { ReactNode } from 'react';
import type { PostType } from '@/lib/catalog';
import { useBi, useLang, useT, type Bi } from '@/lib/i18n';
import { fmtRange } from '@/lib/time';
import { Avatar, Badge, Button, Card, Icon, IconButton, Menu } from '@/ui';
import { PostTypeBadge } from './PostTypeBadge';
import classes from './martly.module.css';

export interface PostBusiness { name: Bi; tone?: 1 | 2 | 3 | 4 | 5; verified?: boolean; open?: boolean; distance?: string; area?: Bi }

export interface PostCardProps {
  business: PostBusiness; ago: string; type: PostType; kind?: string; otherLabel?: string;
  start?: number | null; end?: number | null; place?: Bi; title?: Bi; text: Bi; photos?: number;
  /** The type's action area: ProductCta, OfferCta, EventCta, Poll… */
  cta?: ReactNode;
  saved?: boolean; comments?: number; own?: boolean;
  onSave?: () => void; onShare?: () => void; onCall?: () => void; onWhatsApp?: () => void; onReport?: () => void;
}

/** A feed post, made of Card, Avatar, Badge, IconButton, Button and Menu. */
export function PostCard({ business, ago, type, kind, otherLabel, start, end, place, title, text, photos = 0, cta, saved, comments = 0, own, onSave, onShare, onCall, onWhatsApp, onReport }: PostCardProps) {
  const t = useT(), b = useBi(), lang = useLang();
  const range = fmtRange(start, end, lang);
  return (
    <Card padding="none" radius="lg" shadow="sm"
      footer={
        <Group justify="space-between" wrap="nowrap">
          <Group gap={2} wrap="nowrap">
            <IconButton icon="msg" label={t(`${comments} comments`, `${comments} تعليقات`)} variant="subtle" color="gray" size="sm" />
            <IconButton icon="bookmark" label={saved ? t('Saved', 'محفوظ') : t('Save', 'احفظ')} pressed={!!saved} variant="subtle" color="gray" size="sm" onClick={onSave} />
            <IconButton icon="share" label={t('Share', 'مشاركة')} variant="subtle" color="gray" size="sm" onClick={onShare} />
          </Group>
          {!own && <Group gap={8} wrap="nowrap"><IconButton icon="phone" label={t('Call', 'اتصل')} size="sm" onClick={onCall} /><Button size="sm" variant="outline" color="offer" leftIcon="wa" onClick={onWhatsApp}>WhatsApp</Button></Group>}
        </Group>
      }>
      <Group gap="sm" wrap="nowrap" p="md" pb="xs">
        <Avatar name={b(business.name)} tone={business.tone} decorative />
        <div style={{ minWidth: 0, flex: 1 }}>
          <Group gap={4} wrap="nowrap"><Text fw={700} truncate>{b(business.name)}</Text>{business.verified && <Icon name="verified" size={16} color="var(--accent-primary)" label={t('Verified', 'موثّق')} />}</Group>
          <Group gap={8} wrap="wrap">
            {business.open != null && <Badge size="sm" color={business.open ? 'success' : 'warning'}>{business.open ? t('Open', 'مفتوح') : t('Closed', 'مغلق')}</Badge>}
            {business.distance && <Text size="sm" c="dimmed" style={{ display: 'inline-flex', gap: 2, alignItems: 'center' }}><Icon name="pin" size={14} />{business.distance}</Text>}
            <Text size="sm" c="dimmed">{business.area ? `${b(business.area)} · ` : ''}{ago}</Text>
          </Group>
        </div>
        <Menu target={<span><IconButton icon="more" label={t('More options', 'خيارات أخرى')} variant="subtle" color="gray" size="sm" withTooltip={false} /></span>} position="bottom-end"
          items={[{ label: t('Copy link', 'انسخ الرابط'), icon: 'link' }, { label: t('Mute this business', 'أخفِ هذا النشاط'), icon: 'mute' }, { label: t('Report post', 'أبلغ عن المنشور'), icon: 'flag', color: 'danger', divider: true, onClick: onReport }]} />
      </Group>
      <Group gap="xs" wrap="wrap" px="md" pb="xs">
        <PostTypeBadge type={type} kind={kind} otherLabel={otherLabel} />
        {range && <Text size="sm" c="dimmed" style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}><Icon name="cal" size={14} />{range}</Text>}
        {place && <Text size="sm" c="dimmed" style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}><Icon name="pin" size={14} />{b(place)}</Text>}
      </Group>
      {title && <Title order={2} fz={17} px="md" pb={4} style={{ overflowWrap: 'anywhere' }}>{b(title)}</Title>}
      <Text px="md" pb="sm" dir="auto" style={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>{b(text)}</Text>
      {photos > 0 && (
        <MCard.Section mb="sm">
          <div className={classes.media} data-count={Math.min(photos, 2)}>
            {Array.from({ length: Math.min(photos, 2) }, (_, i) => <div key={i} className={classes.photo} role="img" aria-label={t(`Photo ${i + 1}`, `صورة ${i + 1}`)}><Icon name="image" size={28} /></div>)}
          </div>
        </MCard.Section>
      )}
      {cta}
    </Card>
  );
}
