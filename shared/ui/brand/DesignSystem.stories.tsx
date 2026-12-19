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

const spacingSteps = [
  [1, 'exato', 'folga do foco nos botões'],
  [2, 'exato', 'entre os botões do menu; ícone e rótulo do botão (9)'],
  [
    3,
    'exato',
    'entre as frases do título; sobretítulo e título no celular (13)',
  ],
  [4, 'exato', 'título e parágrafo, no desktop e no celular'],
  [
    5,
    'exato',
    'sobretítulo e título; no celular, px-gutter-compact e parágrafo ao botão',
  ],
  [6, 'exato', 'teto do respiro da carteira no celular'],
  [
    8,
    'arredondado de 30',
    'topo da marca no desktop; fundo do palco no celular',
  ],
  [10, 'arredondado de 38', 'parágrafo e botão Começar no desktop'],
  [13, 'exato', 'margem lateral da página no desktop: px-gutter'],
  [16, 'arredondado de 67', 'fim do cabeçalho e sobretítulo no desktop'],
  [20, 'exato', 'carteira e borda direita; título e carteira (82)'],
] as const;

const measuredGaps = [
  ['Margem lateral (marca e botão Entrar)', '52 = 52', '20 = 20'],
  ['Respiro lateral do conteúdo', '—', '18 → 20 (+2)'],
  ['Topo da marca', '30 → 32 (+2)', '22 → 20 (−2)'],
  ['Entre os botões do menu', '8 = 8', '7 → 8 (+1)'],
  ['Ícone e rótulo do botão', '9 → 8 (−1)', '9 → 8 (−1)'],
  ['Fim do cabeçalho e sobretítulo', '67 → 64 (−3)', '—'],
  ['Carteira e sobretítulo', '—', '8 a 24 (2,5svh), fluido'],
  ['Sobretítulo e título', '20 = 20', '13 → 12 (−1)'],
  ['Entre as duas frases do título', '12 = 12', '0,2em (6,6 a 9,2), fluido'],
  ['Título e parágrafo', '16 = 16', '16 = 16'],
  ['Parágrafo e botão Começar', '38 → 40 (+2)', '20 = 20'],
  ['Título e carteira', '82 → 80 (−2)', '—'],
  ['Carteira e borda direita', '80 = 80', '—'],
  ['Fundo do palco', '—', '30 → 32 (+2)'],
  ['Folga do foco nos botões', '4 = 4', '4 = 4'],
] as const;

const heroOnlyGaps = [
  ['Recuo do texto em relação à marca', '110', '—'],
  ['Como funciona e Entrar', '153', '—'],
  ['Botão Começar e fundo da tela', '134', '—'],
  ['Topo do conteúdo', '—', '133 a 162 (17svh)'],
  ['Respiro lateral dentro dos botões (sai da largura fixa)', '21 a 46', '—'],
] as const;

const phoneButtons = [
  [
    'Início',
    'button-brand button-brand-quiet',
    99,
    99,
    'm2 9 8-7 8 7v8h-6v-5H8v5H2z',
  ],
  [
    'Como funciona',
    'button-brand button-brand-quiet',
    152,
    152,
    'm2 6 8-4 8 4-8 5z M2 10l8 5 8-5 M2 14l8 5 8-5',
  ],
  ['Entrar', 'button-brand', 88, 97, 'M8 2h9v16H8 M1 10h10 M7 6l4 4-4 4'],
] as const;

function PhoneButtonRow({ compact }: { compact: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {phoneButtons.map(([label, className, previewWidth, width, iconPath]) => (
        <button
          key={label}
          type="button"
          className={`${className} h-[44px] ${compact ? 'gap-2 text-[12px]' : ''}`}
          style={{ width: compact ? width : previewWidth }}
        >
          <svg
            viewBox="0 0 20 20"
            aria-hidden="true"
            className={compact ? 'size-[14px]' : undefined}
          >
            <path d={iconPath} />
          </svg>
          {label}
        </button>
      ))}
    </div>
  );
}

const radii = [
  ['Pílula', 'rounded-full', 'medido: 100px nos quatro botões da prévia'],
  ['Painel', 'rounded-panel, 20px', 'aprovado sem medida: painel e cartão'],
  [
    'Campo',
    'rounded-field, 12px',
    'aprovado sem medida: campo de texto e item de lista',
  ],
] as const;

function GapTable({
  title,
  rows,
}: {
  title: string;
  rows: ReadonlyArray<readonly [string, string, string]>;
}) {
  return (
    <section className="mb-12">
      <h2 className="mb-4 text-eyebrow text-metal">{title}</h2>
      <table className="w-full max-w-4xl table-fixed text-left text-sm">
        <thead className="text-ink-body">
          <tr className="border-b border-ink/10">
            <th className="w-1/2 py-2 pr-6 font-normal">Onde</th>
            <th className="py-2 pr-6 font-normal">Desktop 1287×728</th>
            <th className="py-2 font-normal">Celular em pé</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([place, desktop, phone]) => (
            <tr key={place} className="border-b border-ink/10">
              <td className="py-2 pr-6">{place}</td>
              <td className="py-2 pr-6 whitespace-nowrap tabular-nums">
                {desktop}
              </td>
              <td className="py-2 whitespace-nowrap tabular-nums">{phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export const SpacingAndRadii: Story = {
  name: 'Espaçamento e raios',
  render: () => (
    <Sheet>
      <p className="mb-12 max-w-3xl text-lead text-ink-body">
        Aprovado pelo Caio em 18/12. A base é a de 4px que o Tailwind já usa
        (--spacing): o degrau é o número da classe, como p-5, gap-5 e mt-5. A
        margem da página é px-gutter (52px) e, no celular, px-gutter-compact
        (20px). A primeira dobra continua com os valores dela; a escala vale
        para as telas novas.
      </p>

      <section className="mb-12">
        <h2 className="mb-4 text-eyebrow text-metal">
          ESCALA · 11 DEGRAUS DE 4PX
        </h2>
        <ul className="max-w-5xl">
          {spacingSteps.map(([step, origin, uses]) => (
            <li
              key={step}
              className="grid grid-cols-[56px_56px_96px_160px_1fr] items-center gap-4 border-b border-ink/10 py-2 text-sm"
            >
              <code className="text-ink">{step}</code>
              <span className="tabular-nums text-ink-body">{step * 4}px</span>
              <span
                className="h-3 bg-metal"
                style={{ width: step * 4 }}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap text-ink-body">{origin}</span>
              <span className="text-ink-body">{uses}</span>
            </li>
          ))}
        </ul>
      </section>

      <GapTable
        title="MEDIDAS DA PRÉVIA · MEDIDA → DEGRAU (DIFERENÇA)"
        rows={measuredGaps}
      />
      <GapTable
        title="FORA DA ESCALA · FICAM SÓ NA COMPOSIÇÃO DA PRIMEIRA DOBRA"
        rows={heroOnlyGaps}
      />
      <p className="-mt-8 mb-12 max-w-3xl text-sm text-ink-body">
        Medidas em px, de caixa a caixa, lidas no navegador; o celular em
        390×844, e o fluido com a faixa da regra. O traço marca o que não existe
        nessa tela.
      </p>

      <section className="mb-12">
        <h2 className="mb-4 text-eyebrow text-metal">
          BOTÕES NO CELULAR · ALTURA DA PRÉVIA
        </h2>
        <p className="mb-2 text-sm text-ink-body">
          Antes, como na prévia: texto 14px, ícone 17px, espaço 9px · respiro
          lateral 18,6 · 12 · 10,8px
        </p>
        <PhoneButtonRow compact={false} />
        <p className="mt-6 mb-2 text-sm text-ink-body">
          Aplicado no celular em pé (button.css): texto 12px, ícone 14px, espaço
          8px (degrau 2); respiro lateral mínimo de 20px (degrau 5), que leva o
          Entrar a 97px · respiro lateral 23,1 · 21,3 · 20,2px (desktop: 24,1 ·
          21 · 36,3px)
        </p>
        <PhoneButtonRow compact />
      </section>

      <section>
        <h2 className="mb-4 text-eyebrow text-metal">
          RAIOS · SÓ A PÍLULA É MEDIDA
        </h2>
        <div className="flex flex-wrap items-start gap-12">
          <div className="w-[360px] rounded-panel bg-panel p-6">
            <p className="text-eyebrow text-metal">PAINEL · 20PX</p>
            <div className="mt-4 flex h-[46px] items-center rounded-field border border-ink/10 px-4 text-ink-body">
              —
            </div>
            <p className="mt-2 text-xs text-ink-body">Campo · 12px</p>
            <button
              type="button"
              className="button-brand button-brand-quiet mt-6 h-[46px] w-[170px]"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="m2 6 8-4 8 4-8 5z M2 10l8 5 8-5 M2 14l8 5 8-5" />
              </svg>
              Como funciona
            </button>
            <p className="mt-2 text-xs text-ink-body">Pílula · 100px</p>
          </div>
          <ul className="max-w-md text-sm">
            {radii.map(([name, value, status]) => (
              <li key={name} className="border-b border-ink/10 py-2">
                <span className="text-ink">{name}</span>
                <span className="text-ink-body">
                  {' '}
                  · {value} · {status}
                </span>
              </li>
            ))}
            <li className="pt-4 text-ink-body">
              Só o raio está aprovado: a cor, a borda e o tamanho das peças são
              da amostra.
            </li>
          </ul>
        </div>
      </section>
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
