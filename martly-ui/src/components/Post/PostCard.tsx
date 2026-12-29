import { Group, Text, Title } from '@mantine/core';
import type { ReactNode } from 'react';
import type { PostType } from '@/lib/catalog';
import { useBi, useLang, useT, type Bi } from '@/lib/i18n';
import { fmtRange } from '@/lib/time';
import { Avatar } from '../Avatar/Avatar';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';
import { PostTypeBadge } from './PostTypeBadge';
import classes from './Post.module.css';

export interface PostBusiness { name: Bi; tone?: 1 | 2 | 3 | 4 | 5; verified?: boolean; open?: boolean; distance?: string; area?: Bi }

export interface PostCardProps {
  business: PostBusiness;
  /** "3h", "Yesterday" */
  ago: string;
  type: PostType;
  kind?: string;
  otherLabel?: string;
  start?: number | null;
  end?: number | null;
  place?: Bi;
  /** Announcements have a title */
  title?: Bi;
  text: Bi;
  /** How many photos (shown as placeholders here) */
  photos?: number;
  /** The type's action area: ProductCta, OfferCta, EventCta, Poll… */
  cta?: ReactNode;
  saved?: boolean;
  comments?: number;
  onSave?: () => void;
  onShare?: () => void;
  onCall?: () => void;
  /** Opens WhatsApp with a message that fits the post type */
  onWhatsApp?: () => void;
  /** The business's own post: no call or WhatsApp to itself */
  own?: boolean;
}

/** A post in the feed: business, type badge and dates, text, photos, the type's action, then the footer actions. */
export function PostCard({ business, ago, type, kind, otherLabel, start, end, place, title, text, photos = 0, cta, saved, comments = 0, onSave, onShare, onCall, onWhatsApp, own }: PostCardProps) {
  const t = useT(), b = useBi(), lang = useLang();
  const range = fmtRange(start, end, lang);
  return (
    <article className={classes.post}>
      <Group gap="sm" wrap="nowrap" className={classes.head}>
        <Avatar name={b(business.name)} tone={business.tone} decorative />
        <div style={{ minWidth: 0, flex: 1 }}>
          <Group gap={4} wrap="nowrap">
            <Text fw={700} truncate>{b(business.name)}</Text>
            {business.verified && <Icon name="verified" size="sm" color="var(--accent-primary)" label={t('Verified', 'موثّق')} />}
          </Group>
          <Group gap={8} wrap="wrap">
            {business.open != null && <Badge tone={business.open ? 'open' : 'closed'} size="sm">{business.open ? t('Open', 'مفتوح') : t('Closed', 'مغلق')}</Badge>}
            {business.distance && <Text size="sm" c="dimmed" style={{ display: 'inline-flex', gap: 2, alignItems: 'center' }}><Icon name="pin" size={14} />{business.distance}</Text>}
            <Text size="sm" c="dimmed">{business.area ? `${b(business.area)} · ` : ''}{ago}</Text>
          </Group>
        </div>
        <IconButton icon="more" label={t('More options', 'خيارات أخرى')} variant="ghost" size="sm" />
      </Group>
      <Group gap="xs" wrap="wrap" className={classes.typeRow}>
        <PostTypeBadge type={type} kind={kind} otherLabel={otherLabel} />
        {range && <Text size="sm" c="dimmed" className={classes.meta}><Icon name="cal" size={14} />{range}</Text>}
        {place && <Text size="sm" c="dimmed" className={classes.meta}><Icon name="pin" size={14} />{b(place)}</Text>}
      </Group>
      {title && <Title order={2} className={classes.title}>{b(title)}</Title>}
      <Text className={classes.text} dir="auto">{b(text)}</Text>
      {photos > 0 && (
        <div className={classes.media} data-count={Math.min(photos, 2)}>
          {Array.from({ length: Math.min(photos, 2) }, (_, i) => <div key={i} className={classes.photo} role="img" aria-label={t(`Photo ${i + 1}`, `صورة ${i + 1}`)}><Icon name="image" size="lg" /></div>)}
        </div>
      )}
      {cta}
      <Group justify="space-between" className={classes.foot} wrap="nowrap">
        <Group gap={2} wrap="nowrap">
          <IconButton icon="msg" label={t(`${comments} comments`, `${comments} تعليقات`)} variant="ghost" size="sm" />
          <IconButton icon="bookmark" label={saved ? t('Saved', 'محفوظ') : t('Save', 'احفظ')} pressed={!!saved} variant="ghost" size="sm" onClick={onSave} />
          <IconButton icon="share" label={t('Share', 'مشاركة')} variant="ghost" size="sm" onClick={onShare} />
        </Group>
        {!own && (
          <Group gap={8} wrap="nowrap">
            <IconButton icon="phone" label={t('Call', 'اتصل')} size="sm" onClick={onCall} />
            <Button size="sm" variant="whatsapp" onClick={onWhatsApp}>WhatsApp</Button>
          </Group>
        )}
      </Group>
    </article>
  );
}
