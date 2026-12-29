import { Group, Stack, Text } from '@mantine/core';
import { OTHER_TYPE_MAX, POST_TYPES, POST_TYPE_ORDER, type PostType } from '@/lib/catalog';
import { useBi, useT } from '@/lib/i18n';
import { Alert, Chip, ChoiceCardGroup, TextInput } from '@/ui';

export interface PostTypeValue { type: PostType | null; kind: string; otherLabel: string }
export interface PostTypePickerProps { value: PostTypeValue; onChange: (v: PostTypeValue) => void; locked?: string; error?: string }

/** Step one of "New post": ChoiceCardGroup of types, Chips for the kind on one line, TextInput for "Other". */
export function PostTypePicker({ value, onChange, locked, error }: PostTypePickerProps) {
  const t = useT(), b = useBi();
  const kinds = value.type && value.type !== 'offer' ? Object.entries(POST_TYPES[value.type].kinds) : [];
  return (
    <Stack gap="md">
      {locked && <Alert>{locked}</Alert>}
      <div>
        <Text fw={600} mb={8}>{t('Post type', 'نوع المنشور')} <Text span c="var(--destructive)" aria-hidden>*</Text></Text>
        <ChoiceCardGroup label={t('Post type', 'نوع المنشور')} value={value.type ?? ''} minWidth={150}
          options={POST_TYPE_ORDER.map(k => ({ value: k, title: b(POST_TYPES[k].label), hint: b(POST_TYPES[k].hint), icon: POST_TYPES[k].icon, disabled: !!locked && k !== value.type }))}
          onChange={(type: PostType) => { const ks = Object.keys(POST_TYPES[type].kinds); onChange({ ...value, type, kind: type === 'offer' ? '' : ks.includes(value.kind) ? value.kind : ks[0] ?? '' }); }} />
        {error && <Text size="sm" c="var(--error-text)" mt={6} role="alert">{error}</Text>}
      </div>
      {kinds.length > 0 && (
        <div>
          <Text fw={600} size="sm" mb={8}>{t('What kind?', 'أي نوع؟')}</Text>
          <Group gap={8} wrap="nowrap" style={{ overflowX: 'auto', paddingBottom: 2 }} role="radiogroup" aria-label={t('What kind?', 'أي نوع؟')}>
            {kinds.map(([k, l]) => <Chip key={k} role="radio" aria-checked={value.kind === k} active={value.kind === k} disabled={!!locked && value.kind !== k} onClick={() => onChange({ ...value, kind: k })}>{b(l)}</Chip>)}
          </Group>
        </div>
      )}
      {value.type === 'other' && (
        <TextInput label={t('Type name', 'اسم النوع')} required maxLength={OTHER_TYPE_MAX} value={value.otherLabel} onChange={v => onChange({ ...value, otherLabel: v })}
          placeholder={t('e.g. Tip', 'مثال: نصيحة')} hint={t('Shown as the badge on your post.', 'يظهر كشارة على منشورك.')} />
      )}
    </Stack>
  );
}
