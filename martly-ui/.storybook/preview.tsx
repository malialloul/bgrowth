import type { Decorator, Preview } from '@storybook/react-vite';
import { MartlyProvider } from '../src/theme/MartlyProvider';

const withMartly: Decorator = (Story, ctx) => {
  const lang = ctx.globals.lang === 'ar' ? 'ar' : 'en';
  const scheme = ctx.globals.theme === 'dark' ? 'dark' : 'light';
  return (
    <MartlyProvider lang={lang} forceColorScheme={scheme}>
      <div style={{ padding: 16, minHeight: '100%', background: 'var(--bg-canvas)' }} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <Story />
      </div>
    </MartlyProvider>
  );
};

const preview: Preview = {
  decorators: [withMartly],
  globalTypes: {
    theme: {
      description: 'Light or dark',
      toolbar: { title: 'Theme', icon: 'mirror', items: [{ value: 'light', title: 'Light', icon: 'sun' }, { value: 'dark', title: 'Dark', icon: 'moon' }], dynamicTitle: true },
    },
    lang: {
      description: 'Language and direction',
      toolbar: { title: 'Language', icon: 'globe', items: [{ value: 'en', title: 'English (LTR)' }, { value: 'ar', title: 'العربية (RTL)' }], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light', lang: 'en' },
  parameters: {
    layout: 'fullscreen',
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i }, expanded: true },
    a11y: { test: 'todo' },
    options: {
      storySort: (a: { title: string }, b: { title: string }) => {
        const order = ['Introduction', 'All components', 'Foundations', 'Actions', 'Inputs', 'Choice', 'Navigation', 'Feedback', 'Overlays', 'Display', 'Martly'];
        const r = (t: string) => { const i = order.indexOf(t.split('/')[0]); return i < 0 ? 99 : i; };
        return r(a.title) - r(b.title) || a.title.localeCompare(b.title, undefined, { numeric: true });
      },
    },
  },
  tags: ['autodocs'],
};
export default preview;
