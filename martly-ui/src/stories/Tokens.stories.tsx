import type { Meta, StoryObj } from '@storybook/react-vite';
import { SimpleGrid, Stack, Text, Title } from '@mantine/core';

const COLORS = ['--bg-canvas', '--bg-surface', '--bg-elevated', '--text-primary', '--text-secondary', '--border', '--accent-primary', '--accent-soft', '--accent-offer', '--offer-soft', '--status-open', '--open-soft', '--status-closed', '--closed-soft', '--destructive', '--danger-soft', '--wa-bubble', '--rating'];
const RADII = ['--radius-sm', '--radius-control-sm', '--radius-control', '--radius-card', '--radius-popover', '--radius-sheet', '--radius-pill'];
const TYPE: [string, number, number][] = [['Page title', 32, 700], ['Section', 20, 700], ['Heading', 19, 700], ['Subheading', 16, 600], ['Body', 15, 400], ['Small', 13, 400], ['Hint', 12.5, 400]];

function Tokens() {
  return (
    <Stack gap="xl" maw={980}>
      <div>
        <Title order={2} mb="sm">Colours</Title>
        <Text c="dimmed" mb="md">Every component reads these variables. Switch Theme in the toolbar to see the dark values.</Text>
        <SimpleGrid cols={{ base: 2, sm: 3, md: 6 }}>
          {COLORS.map(c => (
            <div key={c}>
              <div style={{ height: 56, borderRadius: 12, background: `var(${c})`, border: '1px solid var(--border)' }} />
              <Text size="xs" mt={4} ff="monospace">{c}</Text>
            </div>
          ))}
        </SimpleGrid>
      </div>
      <div>
        <Title order={2} mb="sm">Type</Title>
        <Text c="dimmed" mb="md">IBM Plex Sans Arabic for everything; Lalezar for big display numbers.</Text>
        <Stack gap={6}>
          {TYPE.map(([n, s, w]) => <Text key={n} fz={s} fw={w}>{n} · {s}px — مارتلي، عروض قريبة منك</Text>)}
          <Text ff="var(--font-display)" fz={54} lh={1}>Martly ٢٤</Text>
        </Stack>
      </div>
      <div>
        <Title order={2} mb="sm">Radius</Title>
        <SimpleGrid cols={{ base: 2, sm: 4, md: 7 }}>
          {RADII.map(r => (
            <div key={r}><div style={{ height: 64, borderRadius: `var(${r})`, background: 'var(--accent-soft)', border: '1px solid var(--accent-primary)' }} /><Text size="xs" mt={4} ff="monospace">{r}</Text></div>
          ))}
        </SimpleGrid>
      </div>
    </Stack>
  );
}

const meta = { title: 'Foundations/Tokens', component: Tokens } satisfies Meta<typeof Tokens>;
export default meta;
export const All: StoryObj<typeof meta> = {};
