import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { AccessLayout } from './AccessLayout';

const meta = {
  title: 'Páginas/Layout de acesso',
  component: AccessLayout,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AccessLayout>;

export default meta;

export const Empty: StoryObj<typeof meta> = {
  name: 'Sem formulário',
  args: { children: <h1>Título, formulário e links da página</h1> },
};
