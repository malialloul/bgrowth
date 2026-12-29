import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: { name: '@storybook/react-vite', options: {} },
  staticDirs: ['../public'],
  core: { disableTelemetry: true },
  // The built Storybook works from any folder (relative paths)
  viteFinal: async cfg => ({ ...cfg, base: './', plugins: (cfg.plugins ?? []).flat(Infinity as 1).filter(p => !(p && typeof p === 'object' && 'name' in p && String((p as { name: string }).name).startsWith('vite-plugin-pwa'))) }),
};
export default config;
