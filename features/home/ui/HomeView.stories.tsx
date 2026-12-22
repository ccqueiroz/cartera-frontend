import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { HomeView } from './HomeView';

const meta = {
  title: 'Páginas/Home',
  component: HomeView,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof HomeView>;

export default meta;

export const Opening: StoryObj<typeof meta> = { name: 'Abertura' };
