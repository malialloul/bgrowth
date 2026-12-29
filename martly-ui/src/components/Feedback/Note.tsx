import { Alert, type AlertProps } from '@mantine/core';
import { Icon, type IconName } from '../Icon/Icon';
import classes from './Feedback.module.css';

export interface NoteProps extends Omit<AlertProps, 'variant' | 'icon' | 'color'> {
  /** info (blue) · ok (green) · warn (amber) · danger (red) */
  tone?: 'info' | 'ok' | 'warn' | 'danger';
  icon?: IconName;
}

const ICON = { info: 'info', ok: 'check', warn: 'alert', danger: 'alert' } as const;
const TONE = {
  info: ['var(--accent-soft)', 'var(--accent-primary)'], ok: ['var(--note-ok-bg)', 'var(--note-ok-icon)'],
  warn: ['var(--note-warn-bg)', 'var(--note-warn-icon)'], danger: ['var(--danger-soft)', 'var(--destructive)'],
} as const;

/** A tinted line of guidance inside a form or card. */
export function Note({ tone = 'info', icon, className, ...rest }: NoteProps) {
  return (
    <Alert {...rest} radius="md" vars={() => ({ root: { '--alert-bg': TONE[tone][0], '--alert-color': TONE[tone][1], '--alert-bd': '0' } })} role={tone === 'danger' ? 'alert' : 'note'} icon={<Icon name={icon ?? ICON[tone]} size="sm" />}
      className={[classes.note, className].filter(Boolean).join(' ')} />
  );
}
