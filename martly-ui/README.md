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

## Two layers

```
src/ui/       general components (Mantine-based, every look is a prop)
src/martly/   Martly's own components, built ONLY from src/ui by passing props
```

### UI components (`src/ui`)

| Component | Mantine base | Main props |
| --- | --- | --- |
| Button | Button | variant (filled, light, outline, default, subtle, transparent), color, size, radius, leftIcon, rightIcon, loading, disabled, fullWidth, href |
| IconButton | ActionIcon + Indicator + Tooltip | icon, label, variant, color, size, radius, count, pressed, tooltipPosition |
| Chip | Button | active, variant, color, size, icon, count, withCaret, onRemove |
| Badge | Badge | variant (light, filled, outline, dot), color, size, radius, icon |
| Card | Card | title, subtitle, actions, footer, image, padding, radius, shadow, onClick/href, selected |
| Popup | Modal / Drawer | position (auto, center, top, bottom, left, right, fullscreen), size, radius, footer, footerAlign, closeOnClickOutside, overlayBlur |
| ConfirmDialog | Popup | title, message, confirmLabel, tone (primary, danger), position |
| Popover · Tooltip | Popover · Tooltip | position (12 placements), trigger (click, hover), withArrow, width |
| Menu | Menu | items, selectable (none, single, multi), value, position, width |
| TextInput · Textarea | TextInput · PasswordInput · Textarea | label, hint, error, required, type, leftIcon, maxLength + counter, clearable, loading, variant, size, radius |
| RichEditor · RichText | Input.Wrapper + ActionIcon | value (HTML), onChange(html, text), tools (bold, italic, underline, bulletList, orderedList, link), toolbarPosition, toolLabels, label, hint, error, required, disabled, maxLength + counter, minHeight, maxHeight, variant, radius; RichText shows it safely, lines to clamp |
| Select | Select · MultiSelect · NativeSelect | options (groups too), multiple, searchable, clearable, native, maxValues, dropdownPosition |
| DatePicker | DateInput · DateTimePicker · TimeInput · DatePickerInput | mode (date, datetime, time, range, datetimeRange), minDate, maxDate, futureOnly, format; a range can't end before it starts |
| Avatar · AvatarGroup | Avatar | name, src, size, radius, tone, status; max for groups |
| Skeleton | Skeleton | variant (text, rect, circle), lines, width, height, animate |
| Tabs | Tabs | items, variant (default, pills, outline), color, orientation, grow, sticky |
| SegmentedControl | SegmentedControl | options, size, radius, color, orientation |
| Checkbox · RadioGroup · Switch | Checkbox · Radio · Switch | label, hint, error, color, size, labelPosition |
| ChoiceCardGroup | Radio.Card · Checkbox.Card | options with icon/title/hint, mode (single, multi), minWidth |
| Alert | Alert | color, variant, title, icon, onClose |
| toast() | notifications | message, title, color, icon, onUndo, action, seconds |
| EmptyState · Progress · NumberStepper | EmptyState · Progress · ActionIcon | see Storybook |

Colours (`color` prop): `primary`, `offer`, `success`, `warning`, `danger`, `whatsapp`, `gray` — they follow the Martly tokens in light and dark mode.

### Martly components (`src/martly`)

| Component | Made from |
| --- | --- |
| FilterBar, SortMenu, KindsMenu | Chip + Menu |
| FiltersSheet | Popup + Chip + SegmentedControl + Switch |
| OfferCard | Card + Badge + Icon + Progress + PriceTag |
| PostCard | Card + Avatar + Badge + IconButton + Button + Menu |
| ProductCta, OfferCta, EventCta, Poll | Card + Button |
| PeopleList | Chip + Avatar + IconButton + EmptyState |
| PostTypePicker | ChoiceCardGroup + Chip + TextInput + Alert |
| PostTypeBadge, PriceTag, ColorChoice | Badge, Text, ColorSwatch |

## How the styling works

1. **Tokens** — `src/theme/tokens.css` defines the Martly variables for light, and the dark values under `[data-mantine-color-scheme="dark"]`.
2. **Mantine theme** — `src/theme/theme.ts` builds Mantine's colour palettes from the tokens (light value at shade 7, dark value at shade 3), maps Mantine's page/text/border colours to the tokens, and sets readable text on filled colours in both schemes.
3. **Components** pass `color`, `variant`, `size`, `radius`… to Mantine; small extras live in each component's `.module.css`.
