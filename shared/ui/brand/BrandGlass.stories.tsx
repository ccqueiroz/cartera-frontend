import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { LockKeyhole, Mail } from 'lucide-react';
import Image from 'next/image';

import { Switch } from '../liquid-glass/kit/controls/Switch';
import { GlassInput } from '../liquid-glass/kit/glass-input';
import { BrandGlassActionButton } from './BrandGlassActionButton';
import { BrandGlassCard } from './BrandGlassCard';

const wait = () => new Promise((resolve) => setTimeout(resolve, 1400));

const meta = {
  title: 'Design system/Liquid Glass',
  component: BrandGlassCard,
  parameters: { layout: 'fullscreen' },
  args: {
    surface: 'hybrid',
    className: 'flex w-full max-w-[446px] flex-col gap-6 p-8',
  },
  decorators: (Story) => (
    <div className="relative isolate flex min-h-screen items-center justify-center bg-page p-6 font-body text-ink">
      <Image
        src="/brand/hero/ambiente.webp"
        alt=""
        className="-z-1 object-cover"
        fill
        sizes="100vw"
      />
      <Story />
    </div>
  ),
} satisfies Meta<typeof BrandGlassCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Card: Story = {
  name: 'Cartão',
  args: { children: 'Sua carteira digital inteligente' },
};

export const Input: Story = {
  name: 'Input',
  args: {
    children: (
      <>
        <GlassInput
          size="lg"
          start={<Mail />}
          aria-label="E-mail"
          clearLabel="Limpar e-mail"
          placeholder="Digite o seu e-mail"
          className="w-full"
        />
        <GlassInput
          size="lg"
          start={<LockKeyhole />}
          aria-label="Senha"
          type="password"
          clearable={false}
          placeholder="Digite a sua senha"
          className="w-full"
        />
      </>
    ),
  },
};

export const SwitchControl: Story = {
  name: 'Switch',
  args: {
    // The kit's label follows the system's theme; our page is always dark.
    className: 'flex flex-col gap-6 p-8 [&_label>span]:text-ink-body',
    children: (
      <>
        <Switch label="Desligado" theme="dark" color="#702124" size="sm" />
        <Switch label="Ligado" theme="dark" color="#702124" size="sm" checked />
      </>
    ),
  },
};

export const ActionButton: Story = {
  name: 'Botão de ação',
  args: {
    children: (
      <>
        <BrandGlassActionButton
          className="w-full justify-center"
          pendingLabel="Entrando"
          successLabel="Login confirmado"
          resetAfter={2400}
          onAction={wait}
        >
          Entrar
        </BrandGlassActionButton>
        <BrandGlassActionButton
          className="w-full justify-center"
          pendingLabel="Entrando"
          errorLabel="Tentar de novo"
          onAction={() => wait().then(() => Promise.reject(new Error('Falha')))}
        >
          Entrar com falha
        </BrandGlassActionButton>
      </>
    ),
  },
};
