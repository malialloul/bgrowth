import { Avatar as MAvatar, type AvatarProps as MAvatarProps } from '@mantine/core';
import classes from './Avatar.module.css';

export interface AvatarProps extends Omit<MAvatarProps, 'children' | 'size' | 'color'> {
  /** The person's or business's name: gives the initials and the accessible name */
  name: string;
  src?: string;
  /** One of five soft background tones */
  tone?: 1 | 2 | 3 | 4 | 5;
  size?: number;
  /** Hide from screen readers when the name is written right next to it */
  decorative?: boolean;
}

export const initials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map(w => [...w][0] ?? '').join('').toUpperCase();

/** A photo or initials on a soft tone. */
export function Avatar({ name, src, tone = 1, size = 40, decorative, className, ...rest }: AvatarProps) {
  return (
    <MAvatar {...rest} src={src} size={size} radius="xl" alt={decorative ? '' : name} aria-hidden={decorative || undefined}
      className={[classes.root, className].filter(Boolean).join(' ')} style={{ '--av-bg': `var(--tone-${tone})` } as React.CSSProperties}>
      {initials(name)}
    </MAvatar>
  );
}
