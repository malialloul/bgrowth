import { ColorSwatch, Group, Text, UnstyledButton } from '@mantine/core';
import { Icon } from '../Icon/Icon';
import classes from './Choice.module.css';

export interface ColorChoiceProps {
  colors: { value: string; name: string; hex: string; soldOut?: boolean }[];
  value: string | null;
  onChange: (value: string) => void;
  label: string;
}

/** Pick one colour of a product. Each swatch says its name; sold-out ones can't be picked. */
export function ColorChoice({ colors, value, onChange, label }: ColorChoiceProps) {
  const cur = colors.find(c => c.value === value);
  return (
    <div>
      <Text fw={600} size="sm" mb={6}>{label}{cur ? <Text span c="dimmed" fw={400}> · {cur.name}</Text> : null}</Text>
      <Group gap="sm" role="radiogroup" aria-label={label}>
        {colors.map(c => (
          <UnstyledButton key={c.value} role="radio" aria-checked={value === c.value} aria-label={c.name + (c.soldOut ? ' (sold out)' : '')}
            disabled={c.soldOut} onClick={() => onChange(c.value)} className={classes.swatchBtn}>
            <ColorSwatch color={c.hex} size={32} className={classes.swatch}>
              {value === c.value && <Icon name="check" size={16} color={c.hex.toLowerCase() > '#aaaaaa' ? '#000' : '#fff'} />}
              {c.soldOut && <span className={classes.soldLine} />}
            </ColorSwatch>
          </UnstyledButton>
        ))}
      </Group>
    </div>
  );
}
