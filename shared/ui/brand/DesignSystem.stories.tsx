import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Image from 'next/image';
import type { ReactNode } from 'react';

const meta = {
  title: 'Design system/Marca',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

const interfaceColors = [
  ['page', 'bg-page'],
  ['panel', 'bg-panel'],
  ['ink', 'bg-ink'],
  ['ink-body', 'bg-ink-body'],
  ['ink-button', 'bg-ink-button'],
  ['metal', 'bg-metal'],
  ['rose', 'bg-rose'],
] as const;

const engineColors = [
  ['wallet-leather-p02', 'bg-wallet-leather-p02'],
  ['wallet-leather-p10', 'bg-wallet-leather-p10'],
  ['wallet-leather-p25', 'bg-wallet-leather-p25'],
  ['wallet-leather-p50', 'bg-wallet-leather-p50'],
  ['wallet-leather-p75', 'bg-wallet-leather-p75'],
  ['wallet-leather-p90', 'bg-wallet-leather-p90'],
  ['wallet-leather-p98', 'bg-wallet-leather-p98'],
  ['wallet-leather-inner-p02', 'bg-wallet-leather-inner-p02'],
  ['wallet-leather-inner-p10', 'bg-wallet-leather-inner-p10'],
  ['wallet-leather-inner-p50', 'bg-wallet-leather-inner-p50'],
  ['wallet-leather-inner-p90', 'bg-wallet-leather-inner-p90'],
  ['wallet-leather-inner-p98', 'bg-wallet-leather-inner-p98'],
  ['wallet-stitch-thread-top', 'bg-wallet-stitch-thread-top'],
  ['wallet-stitch-thread-bottom', 'bg-wallet-stitch-thread-bottom'],
  ['wallet-stitch-hole', 'bg-wallet-stitch-hole'],
  ['wallet-rim-top', 'bg-wallet-rim-top'],
  ['wallet-rim-bottom', 'bg-wallet-rim-bottom'],
  ['wallet-back-leaf-edge', 'bg-wallet-back-leaf-edge'],
  ['emblem-field', 'bg-emblem-field'],
  ['emblem-red-shadow', 'bg-emblem-red-shadow'],
  ['emblem-red-mid', 'bg-emblem-red-mid'],
  ['emblem-red-highlight', 'bg-emblem-red-highlight'],
  ['emblem-name-red-shadow', 'bg-emblem-name-red-shadow'],
  ['emblem-name-red-mid', 'bg-emblem-name-red-mid'],
  ['emblem-name-red-highlight', 'bg-emblem-name-red-highlight'],
  ['scene-emblem-lit-body', 'bg-scene-emblem-lit-body'],
  ['scene-emblem-lit-highlight', 'bg-scene-emblem-lit-highlight'],
  ['scene-emblem-lit-interior', 'bg-scene-emblem-lit-interior'],
  ['scene-background', 'bg-scene-background'],
  ['coin-titanium-light', 'bg-coin-titanium-light'],
  ['coin-titanium-mid', 'bg-coin-titanium-mid'],
  ['coin-titanium-shadow', 'bg-coin-titanium-shadow'],
] as const;

function Sheet({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-page p-12 font-body text-ink">
      {children}
    </div>
  );
}

function SwatchGrid({
  title,
  colors,
}: {
  title: string;
  colors: ReadonlyArray<readonly [string, string]>;
}) {
  return (
    <section className="mb-12">
      <h2 className="mb-4 text-eyebrow text-metal">{title}</h2>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">
        {colors.map(([name, className]) => (
          <li key={name}>
            <div
              className={`h-16 rounded-lg border border-ink/10 ${className}`}
            />
            <code className="mt-2 block text-xs text-ink-body">
              --color-{name}
            </code>
          </li>
        ))}
      </ul>
    </section>
  );
}

export const Colors: Story = {
  name: 'Cores',
  render: () => (
    <Sheet>
      <SwatchGrid
        title="INTERFACE · PRÉVIA DA PRIMEIRA DOBRA; PAINEL DO CLAUDE.md DA MARCA"
        colors={interfaceColors}
      />
      <SwatchGrid
        title="ENGINE · CARTEIRA, BRASÃO, CENAS E MOEDAS"
        colors={engineColors}
      />
      <p className="max-w-2xl text-sm text-ink-body">
        Cores do engine copiadas como estão. Aprovar esta story não aprova
        nenhum valor: o estado de cada um (definido, medido ou proposto) está no
        comentário do arquivo copiado.
      </p>
    </Sheet>
  ),
};

export const Typography: Story = {
  name: 'Tipografia',
  render: () => (
    <Sheet>
      <p className="text-eyebrow text-metal">GESTÃO DE FINANÇAS PESSOAIS</p>
      <h1 className="mt-6 font-display text-display">
        <span className="block">Sua carteira inteligente.</span>
        <span className="mt-3 block text-rose">Suas finanças mais claras.</span>
      </h1>
      <p className="mt-8 max-w-xl text-lead text-ink-body">
        Cartera ajuda você a entender seu dinheiro para decidir com mais
        clareza.
      </p>
      <hr className="my-12 border-ink/10" />
      <p className="text-eyebrow-compact text-metal">
        GESTÃO DE FINANÇAS PESSOAIS · CELULAR EM PÉ
      </p>
      <h1 className="mt-4 font-display text-display-compact">
        Sua carteira inteligente.
      </h1>
      <p className="mt-4 max-w-sm text-lead-compact text-ink-body">
        Cartera ajuda você a entender seu dinheiro para decidir com mais
        clareza.
      </p>
    </Sheet>
  ),
};

export const Buttons: Story = {
  name: 'Botões',
  render: () => (
    <Sheet>
      <p className="mb-6 text-lead text-ink-body">
        Passe o mouse para ver o reflexo na borda; a tecla Tab mostra o foco.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          className="button-brand button-brand-quiet h-[46px] w-[110px]"
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="m2 9 8-7 8 7v8h-6v-5H8v5H2z" />
          </svg>
          Início
        </button>
        <button
          type="button"
          className="button-brand button-brand-quiet h-[46px] w-[170px]"
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="m2 6 8-4 8 4-8 5z M2 10l8 5 8-5 M2 14l8 5 8-5" />
          </svg>
          Como funciona
        </button>
        <button type="button" className="button-brand h-[50px] w-[139px]">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M8 2h9v16H8 M1 10h10 M7 6l4 4-4 4" />
          </svg>
          Entrar
        </button>
        <button
          type="button"
          className="button-brand h-[48px] w-[169px] font-display text-cta"
        >
          COMEÇAR
        </button>
      </div>
    </Sheet>
  ),
};

export const Logos: Story = {
  render: () => (
    <Sheet>
      <div className="flex flex-wrap items-center gap-16">
        <Image
          src="/brand/logo-longa.png"
          alt="Cartera"
          width={446}
          height={149}
        />
        <Image
          src="/brand/logo-curta.png"
          alt="Cartera"
          width={65}
          height={65}
        />
      </div>
    </Sheet>
  ),
};
