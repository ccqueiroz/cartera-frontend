import type { StorybookConfig } from '@storybook/nextjs-vite';

const config: StorybookConfig = {
  stories: ['../app/**/*.stories.tsx'],
  framework: '@storybook/nextjs-vite',
};

export default config;
