import { ColorSwatch, Group, Text, UnstyledButton } from '@mantine/core';
import { Icon } from '@/ui';

export interface ColorChoiceProps { colors: { value: string; name: string; hex: string; soldOut?: boolean }[]; value: string | null; onChange: (v: string) => void; label: string }

/** Pick a product colour. Each swatch says its name; sold-out ones can't be picked. */
export function ColorChoice({ colors, value, onChange, label }: ColorChoiceProps) {
  const cur = colors.find(c => c.value === value);
  return (
    <div>
      <Text fw={600} size="sm" mb={6}>{label}{cur ? <Text span c="dimmed" fw={400}> · {cur.name}</Text> : null}</Text>
      <Group gap="sm" role="radiogroup" aria-label={label}>
        {colors.map(c => (
          <UnstyledButton key={c.value} role="radio" aria-checked={value === c.value} aria-label={c.name + (c.soldOut ? ' (sold out)' : '')} disabled={c.soldOut} onClick={() => onChange(c.value)}
            style={{ borderRadius: '50%', padding: 3, border: `2px solid ${value === c.value ? 'var(--accent-primary)' : 'transparent'}`, opacity: c.soldOut ? 0.45 : 1 }}>
            <ColorSwatch color={c.hex} size={32} style={{ border: '1px solid var(--swatch-border)' }}>
              {value === c.value && <Icon name="check" size={16} color={c.hex.toLowerCase() > '#aaaaaa' ? '#000' : '#fff'} />}
            </ColorSwatch>
          </UnstyledButton>
        ))}
      </Group>
    </div>
  );
}
