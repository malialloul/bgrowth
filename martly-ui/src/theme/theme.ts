import { createTheme, defaultVariantColorsResolver, parseThemeColor, type CSSVariablesResolver, type MantineColorsTuple, type VariantColorsResolver } from '@mantine/core';

/* Index 7 is the light-mode colour and index 3 the dark-mode colour (primaryShade below), taken from tokens.css. */
const martly: MantineColorsTuple = ['#e9f0fa', '#cfdcf2', '#a3bfe6', '#6fa3ec', '#4b83cd', '#3171c4', '#2265bd', '#1a5db4', '#134f9c', '#0a3f82'];
/* Offer ink: near black in light mode, near white in dark mode */
const ink: MantineColorsTuple = ['#f4f3f5', '#e9e8eb', '#d0ced3', '#fffffe', '#8f8b94', '#6c6872', '#4c4851', '#0c050d', '#08030a', '#040205'];
const open: MantineColorsTuple = ['#e4f2e9', '#c9e5d3', '#a0d2b2', '#72cf98', '#51ab73', '#3c9b61', '#318d56', '#2b7a4b', '#22663e', '#185230'];
const amber: MantineColorsTuple = ['#fbefd9', '#f6dfb3', '#efc77f', '#f0b455', '#df9726', '#d38710', '#bb7605', '#9e5a00', '#844b00', '#6a3b00'];
const danger: MantineColorsTuple = ['#fce7e7', '#f8caca', '#f2a3a5', '#ff8a8a', '#e1585d', '#d6424a', '#cb323a', '#c0262d', '#a11d24', '#82161c'];
const wa: MantineColorsTuple = ['#e6f7ec', '#c5ebd3', '#97dbb1', '#5fd08b', '#3dbb6f', '#29a85c', '#1f9a51', '#1b8a4a', '#15723c', '#0f5a2f'];

/* Text on filled buttons, badges and chips: light on dark fills, dark on the lighter dark-mode fills (set per scheme below) */
const ON = ['martly', 'ink', 'open', 'amber', 'danger', 'wa', 'gray'];
const variantColorResolver: VariantColorsResolver = input => {
  const d = defaultVariantColorsResolver(input);
  if (input.variant === 'filled') {
    const name = parseThemeColor({ color: input.color || input.theme.primaryColor, theme: input.theme }).color;
    if (ON.includes(name)) return { ...d, color: `var(--on-${name})` };
  }
  return d;
};

export const theme = createTheme({
  variantColorResolver,
  primaryColor: 'martly',
  primaryShade: { light: 7, dark: 3 },
  colors: { martly, ink, open, amber, danger, wa },
  autoContrast: true,
  luminanceThreshold: 0.45,
  fontFamily: 'var(--font-sans)',
  headings: { fontFamily: 'var(--font-sans)', fontWeight: '700' },
  defaultRadius: 'md',
  radius: { xs: '6px', sm: '8px', md: '12px', lg: '14px', xl: '18px' },
  spacing: { xs: '6px', sm: '8px', md: '12px', lg: '16px', xl: '24px' },
  fontSizes: { xs: '12px', sm: '13px', md: '15px', lg: '18px', xl: '20px' },
  cursorType: 'pointer',
  focusRing: 'auto',
  components: {
    Button: { defaultProps: { radius: 'md' } },
    ActionIcon: { defaultProps: { radius: 'md' } },
    Card: { defaultProps: { radius: 'lg', withBorder: true } },
    Modal: { defaultProps: { radius: 'xl', centered: true } },
    Drawer: { defaultProps: { radius: 'xl' } },
    Menu: { defaultProps: { radius: 'md', shadow: 'md' } },
    Popover: { defaultProps: { radius: 'md', shadow: 'md' } },
    Tooltip: { defaultProps: { radius: 'sm' } },
  },
});

/* Mantine's own colours follow the Martly tokens, so both schemes come from one place (tokens.css). */
const shared = {
  '--mantine-color-body': 'var(--bg-canvas)',
  '--mantine-color-text': 'var(--text-primary)',
  '--mantine-color-dimmed': 'var(--text-secondary)',
  '--mantine-color-default': 'var(--bg-surface)',
  '--mantine-color-default-hover': 'var(--bg-elevated)',
  '--mantine-color-default-color': 'var(--text-primary)',
  '--mantine-color-default-border': 'var(--border)',
  '--mantine-color-placeholder': 'var(--text-secondary)',
  '--mantine-color-anchor': 'var(--accent-primary)',
  '--mantine-color-error': 'var(--destructive)',
};
const onLight = Object.fromEntries(ON.map(n => [`--on-${n}`, '#fffffe']));
/* Dark mode: tinted, outline and text colours use the bright dark-mode token */
const DARK_TONE: Record<string, string> = { martly: '#6fa3ec', ink: '#fffffe', open: '#72cf98', amber: '#f0b455', danger: '#ff8a8a', wa: '#5fd08b', gray: '#c9c9cf' };
const darkTones = Object.fromEntries(Object.entries(DARK_TONE).flatMap(([n, c]) => [[`--mantine-color-${n}-light-color`, c], [`--mantine-color-${n}-outline`, c], [`--mantine-color-${n}-text`, c]]));
const darkSoft = { '--mantine-color-ink-light': '#34303a', '--mantine-color-ink-light-hover': '#423e48' };
const onDark = { ...Object.fromEntries(ON.map(n => [`--on-${n}`, '#0c050d'])), '--on-danger': '#2a0a0a' };
export const cssVariablesResolver: CSSVariablesResolver = () => ({ variables: {}, light: { ...shared, ...onLight }, dark: { ...shared, ...onDark, ...darkTones, ...darkSoft } });
