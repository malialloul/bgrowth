import { Text, UnstyledButton } from '@mantine/core';
import { useBi, useLang, useT, type Bi } from '@/lib/i18n';
import { fmtDayTime } from '@/lib/time';
import { Icon } from '../Icon/Icon';
import classes from './Post.module.css';

export interface PollProps {
  options: Bi[];
  /** Votes per option, same order as options */
  votes: number[];
  /** Index of the option I voted for */
  myVote?: number | null;
  /** When voting closes (optional) */
  endsAt?: number | null;
  /** Show results without voting (the business, or signed-out people) */
  showResults?: boolean;
  onVote?: (index: number) => void;
  now?: number;
}

/** A poll on a post. One vote per person; results show after voting or when it closes. */
export function Poll({ options, votes, myVote, endsAt, showResults, onVote, now = Date.now() }: PollProps) {
  const t = useT(), b = useBi(), lang = useLang();
  const total = votes.reduce((a, v) => a + v, 0);
  const closed = !!endsAt && endsAt <= now;
  const results = closed || showResults || myVote != null;
  return (
    <div className={classes.poll} role="group" aria-label={t('Poll', 'تصويت')}>
      {options.map((o, i) => results ? (
        <div key={i} className={classes.pollRow} data-mine={myVote === i || undefined}>
          <span className={classes.pollBar} style={{ width: `${total ? Math.round((votes[i] / total) * 100) : 0}%` }} />
          <span className={classes.pollLabel}>{myVote === i && <Icon name="check" size="sm" />}{b(o)}</span>
          <b className="num">{total ? Math.round((votes[i] / total) * 100) : 0}%</b>
        </div>
      ) : (
        <UnstyledButton key={i} className={classes.pollOpt} onClick={() => onVote?.(i)}>{b(o)}</UnstyledButton>
      ))}
      <Text size="sm" c="dimmed">
        {t(`${total} ${total === 1 ? 'vote' : 'votes'}`, `${total} صوت`)}
        {closed ? ` · ${t('Voting closed', 'انتهى التصويت')}` : endsAt ? ` · ${t('Voting closes', 'ينتهي التصويت')} ${fmtDayTime(endsAt, lang)}` : ''}
        {!results ? ` · ${t('Tap an option to vote', 'اضغط على خيار لتصوّت')}` : ''}
      </Text>
    </div>
  );
}
