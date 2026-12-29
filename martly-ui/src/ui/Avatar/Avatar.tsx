import { Avatar as MAvatar, Indicator, Tooltip } from '@mantine/core';
import { mr, type UIRadius } from '../color';

export interface AvatarProps {
  /** Gives the initials and the accessible name */
  name: string;
  src?: string;
  /** xs 24 · sm 32 · md 40 · lg 56 · xl 80, or px */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  radius?: UIRadius;
  /** One of the five soft Martly tones */
  tone?: 1 | 2 | 3 | 4 | 5;
  /** A dot in the corner */
  status?: 'online' | 'offline' | 'busy';
  /** Hide from screen readers when the name is written next to it */
  decorative?: boolean;
}

const PX = { xs: 24, sm: 32, md: 40, lg: 56, xl: 80 } as const;
export const initials = (n: string) => n.trim().split(/\s+/).slice(0, 2).map(w => [...w][0] ?? '').join('').toUpperCase();
const DOT = { online: 'var(--status-open)', offline: 'var(--text-secondary)', busy: 'var(--status-closed)' };

/** A photo, or initials on a soft tone. Optional status dot. */
export function Avatar({ name, src, size = 'md', radius = 'full', tone = 1, status, decorative }: AvatarProps) {
  const px = typeof size === 'number' ? size : PX[size];
  const av = (
    <MAvatar src={src} size={px} radius={mr(radius)} alt={decorative ? '' : name} aria-hidden={decorative || undefined}
      styles={{ root: { border: '1px solid var(--border)' }, placeholder: { background: `var(--tone-${tone})`, color: 'var(--avatar-text)', fontWeight: 700 } }}>
      {initials(name)}
    </MAvatar>
  );
  return status ? <Indicator color={DOT[status]} size={Math.max(8, px / 5)} offset={px / 7} position="bottom-end" withBorder>{av}</Indicator> : av;
}

export interface AvatarGroupProps {
  people: { name: string; src?: string; tone?: 1 | 2 | 3 | 4 | 5 }[];
  /** How many to show before "+3" */
  max?: number;
  size?: AvatarProps['size'];
}

/** Overlapping avatars with a "+N" for the rest (who joined a group offer, who's going). */
export function AvatarGroup({ people, max = 4, size = 'sm' }: AvatarGroupProps) {
  const px = typeof size === 'number' ? size : PX[size];
  const shown = people.slice(0, max), rest = people.length - shown.length;
  return (
    <MAvatar.Group spacing={px / 4}>
      {shown.map(p => <Tooltip key={p.name} label={p.name} withArrow><span><Avatar name={p.name} src={p.src} tone={p.tone} size={size} /></span></Tooltip>)}
      {rest > 0 && <MAvatar size={px} radius="xl" styles={{ placeholder: { fontWeight: 700, fontSize: 12 } }}>+{rest}</MAvatar>}
    </MAvatar.Group>
  );
}
