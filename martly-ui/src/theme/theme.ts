import { createTheme, type CSSVariablesResolver, type MantineColorsTuple } from '@mantine/core';

/* Martly blue (accent-primary #1a5db4 sits at index 7 in light mode). */
const martly: MantineColorsTuple = ['#e9f0fa', '#cfdcf2', '#a3bfe6', '#739fd9', '#4b83cd', '#3171c4', '#2265bd', '#1a5db4', '#134f9c', '#0a3f82'];
/* Offer ink: near black in light mode, near white in dark mode (set through variables below). */
const ink: MantineColorsTuple = ['#f4f3f5', '#e9e8eb', '#d0ced3', '#b2afb6', '#8f8b94', '#6c6872', '#4c4851', '#2b2630', '#1a141d', '#0c050d'];
const open: MantineColorsTuple = ['#e4f2e9', '#c9e5d3', '#a0d2b2', '#74bd8f', '#51ab73', '#3c9b61', '#318d56', '#2b7a4b', '#22663e', '#185230'];
const amber: MantineColorsTuple = ['#fbefd9', '#f6dfb3', '#efc77f', '#e7ad4b', '#df9726', '#d38710', '#bb7605', '#9e5a00', '#844b00', '#6a3b00'];

export const theme = createTheme({
  primaryColor: 'martly',
  primaryShade: { light: 7, dark: 3 },
  colors: { martly, ink, open, amber },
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
  '--mantine-primary-color-filled': 'var(--accent-primary)',
  '--mantine-primary-color-filled-hover': 'color-mix(in srgb, var(--accent-primary) 88%, black)',
  '--mantine-primary-color-light': 'var(--accent-soft)',
  '--mantine-primary-color-light-color': 'var(--accent-primary)',
  '--mantine-primary-color-contrast': 'var(--on-accent)',
};
export const cssVariablesResolver: CSSVariablesResolver = () => ({ variables: {}, light: shared, dark: shared });
