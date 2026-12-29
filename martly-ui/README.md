# Martly UI

Martly's components in **React + TypeScript**, built on **Mantine** with **CSS Modules** and the Martly **CSS variables** (no Tailwind, no CSS-in-JS runtime). Arabic (RTL) and dark mode work in every component.

## Run it

```bash
pnpm install
pnpm storybook         # Storybook on http://localhost:6006
pnpm dev               # small demo app on http://localhost:5173
pnpm build-storybook   # static Storybook in storybook-static/
pnpm build             # production build of the app (PWA included)
pnpm typecheck
```

In Storybook, use **Theme** (light/dark) and **Language** (English/العربية) in the toolbar. Each story has Controls, and the interactive ones work (reserve an event, vote, filters sheet, confirm before delete, toast with Undo).

## Stack

| Part | Choice |
| --- | --- |
| Build | Vite + `@vitejs/plugin-react-swc`, pnpm |
| UI | Mantine (`core`, `hooks`, `dates`, `notifications`, `modals`) with `DirectionProvider` for RTL |
| Styling | CSS Modules + CSS variables from `src/theme/tokens.css` |
| Icons | `lucide-react` under the prototype's names (`<Icon name="cart" />`) |
| Data | TanStack Query (provider ready in `main.tsx`) |
| Forms | React Hook Form + Zod |
| Routing | React Router with `React.lazy` pages |
| PWA | `vite-plugin-pwa` (the app only, not Storybook) |
| Fonts | IBM Plex Sans Arabic + Lalezar, bundled with `@fontsource` (no Google Fonts request) |

## How components are styled

1. **Tokens** — `src/theme/tokens.css` defines `--bg-surface`, `--accent-primary`, `--btn-*`, `--chip-*`… for light, and the dark values under `[data-mantine-color-scheme="dark"]`.
2. **Mantine theme** — `src/theme/theme.ts` points Mantine's own colours (`--mantine-color-body`, `--mantine-primary-color-filled`…) at those tokens.
3. **Each component** wraps its Mantine base. Colours go through Mantine's `vars` prop (e.g. `--button-bg: var(--btn-primary-bg)`); layout and extras go in its `.module.css`.

Change a token once and every component follows, in both themes.

## Components

| Group | Component | Mantine base |
| --- | --- | --- |
| Foundations | Icon, Tokens | lucide-react |
| Actions | Button, IconButton | Button, ActionIcon + Indicator + Tooltip |
| Inputs | TextField, TextAreaField, SelectField, SearchField, DateTimeRange | TextInput, Textarea, Select, DateTimePicker |
| Choice | Checkbox, Switch, Segmented, OptionCardGroup, QuantityStepper, ColorChoice | Checkbox, Switch, SegmentedControl, Radio.Card / Checkbox.Card, ActionIcon, ColorSwatch |
| Navigation | Tabs, FilterChip, SortMenu, KindsMenu, FilterBar | Tabs, UnstyledButton, Menu |
| Feedback | Note, EmptyState, Skeleton, toast() | Alert, EmptyState, Skeleton, notifications |
| Overlays | Sheet, ConfirmDialog | Drawer (phones) / Modal |
| Display | Badge, Avatar, Card, KeyValue, PriceTag | Badge, Avatar, Card, DataList |
| Martly | OfferCard, PostCard, PostTypeBadge, ProductCta, OfferCta, EventCta, Poll, PeopleList, PostTypePicker | built from the above |

Import from `src/index.ts`:

```tsx
import { MartlyProvider, Button, PostCard, toast } from '@/index';

<MartlyProvider lang="ar">
  <Button variant="primary" icon="cart" onClick={() => toast({ message: 'Added to your basket', onUndo })}>أضف إلى السلة</Button>
</MartlyProvider>
```
