import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import type { ReactNode } from 'react';

import { BrandGlassButton } from '../brand/BrandGlassButton';
import { GlassButton } from './glass-button';

const meta = {
  title: 'Design system/Liquid Glass',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

function Sheet({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-page p-13 font-body text-ink">
      <p className="mb-6 text-lead text-ink-body">
        Passe o mouse, aperte e arraste os botões de vidro.
      </p>
      <div className="flex flex-wrap items-end gap-10">{children}</div>
    </div>
  );
}

function Sample({
  caption,
  children,
}: {
  caption: string;
  children: ReactNode;
}) {
  return (
    <figure className="flex flex-col items-start gap-3">
      <figcaption className="text-eyebrow text-metal uppercase">
        {caption}
      </figcaption>
      {children}
    </figure>
  );
}

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.45}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m2 9 8-7 8 7v8h-6v-5H8v5H2z" />
    </svg>
  );
}

// The brand's focus ring, for the kit's own button.
const brandFocus =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-metal';

const startLabel = (
  <span className="relative font-display text-cta text-ink-button">
    COMEÇAR
  </span>
);

const homeLabel = (
  <span className="relative flex items-center gap-2 font-body text-button text-ink-button">
    <HomeIcon className="size-[17px]!" />
    Início
  </span>
);

export const Start: Story = {
  name: 'Começar',
  render: () => (
    <Sheet>
      <Sample caption="Marca">
        <button
          type="button"
          className="button-brand h-[48px] w-[169px] font-display text-cta"
        >
          COMEÇAR
        </button>
      </Sample>
      <Sample caption="Vidro tingido">
        <BrandGlassButton tone="red" className="h-[48px] w-[169px]">
          {startLabel}
        </BrandGlassButton>
      </Sample>
      <Sample caption="Vidro claro">
        <GlassButton size="lg" className={`w-[169px] ${brandFocus}`}>
          {startLabel}
        </GlassButton>
      </Sample>
    </Sheet>
  ),
};

export const Home: Story = {
  name: 'Início',
  render: () => (
    <Sheet>
      <Sample caption="Marca">
        <button
          type="button"
          className="button-brand button-brand-quiet h-[46px] w-[110px]"
        >
          <HomeIcon />
          Início
        </button>
      </Sample>
      <Sample caption="Vidro tingido">
        <BrandGlassButton tone="quiet" className="h-[46px] w-[110px]">
          {homeLabel}
        </BrandGlassButton>
      </Sample>
      <Sample caption="Vidro claro">
        <GlassButton className={`h-[46px] w-[110px] ${brandFocus}`}>
          {homeLabel}
        </GlassButton>
      </Sample>
    </Sheet>
  ),
};
