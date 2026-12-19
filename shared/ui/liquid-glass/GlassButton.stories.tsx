import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import type { CSSProperties, PointerEvent, ReactNode } from 'react';

import { GlassButton } from './glass-button';
import { GLOW, GLOW_SMALL, LIGHT } from './engine';
import { GlassLayer } from './glass-layer';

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

// The glass drops the host's box-shadow, so the focus ring is the brand's outline.
const brandFocus =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-metal';

// The rims of .button-brand and .button-brand-quiet (shared/ui/brand/button.css): same light
// stops, colours from the design system tokens.
// The rim's dark ends: half shadow, half mid red, as the brand rim's darkest stop sits between them.
const redRimDark =
  'color-mix(in oklab, var(--color-emblem-red-shadow), var(--color-emblem-red-mid))';
const brandRim = `conic-gradient(from -90deg, ${redRimDark}, var(--color-emblem-red-mid) 35deg, var(--color-emblem-red-highlight) 56deg, var(--color-emblem-name-red-highlight) 83deg, var(--color-emblem-red-highlight) 120deg, var(--color-emblem-red-mid) 153deg, ${redRimDark} 188deg, var(--color-emblem-red-mid) 225deg, var(--color-emblem-red-highlight) 255deg 279deg, var(--color-emblem-red-mid) 313deg, ${redRimDark})`;
// The quiet rim's warm mauve: rose and metal half and half, laid over the page.
const quietRimBase =
  'color-mix(in oklab, var(--color-rose), var(--color-metal))';
const quietTone = (percent: number) =>
  `color-mix(in oklab, ${quietRimBase} ${percent}%, var(--color-page))`;
const quietRim = `conic-gradient(from -90deg, ${quietTone(30)}, ${quietTone(55)} 38deg, ${quietTone(75)} 63deg, ${quietRimBase} 87deg, ${quietTone(55)} 124deg, ${quietTone(30)} 192deg, ${quietTone(55)} 256deg, ${quietTone(75)} 280deg, ${quietTone(30)})`;

// The kit's press flash brightens a dark tint into a vivid red. It is switched off, and the
// press lights the glass with the brand's own tokens instead (`sheen` below).
// ponytail: GLOW and LIGHT are the kit's page-wide settings: every glass on the page loses its own flash.
GLOW.amount = 0;
GLOW_SMALL.amount = 0;
LIGHT.press = 0;

// The kit's rim drawn thin, so the brand rim above it carries the tones.
const thinRim = { bevel: 0.5, rim: 0.5, rimWidth: 0.5 };

// A 1px ring cut out of a gradient, as .button-brand::after cuts its sweep.
const ringMask: CSSProperties = {
  mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
  maskComposite: 'exclude',
};

const tokenAlpha = (token: string, percent: number) =>
  `color-mix(in oklab, var(--color-${token}) ${percent}%, transparent)`;

// The stops of the --glass gradients in button.css, as page shade over the glass's own tint.
const brandShade = `linear-gradient(174deg, transparent, ${tokenAlpha('page', 35)} 17%, ${tokenAlpha('page', 60)} 43%, ${tokenAlpha('page', 75)} 74%, ${tokenAlpha('page', 50)})`;
const quietShade = `linear-gradient(172deg, transparent, ${tokenAlpha('page', 25)} 23%, ${tokenAlpha('page', 56)} 66%, ${tokenAlpha('page', 28)})`;

// The press light, where the pointer lands; screen-blended, so it adds light instead of haze.
const pressSheen = (token: string) =>
  `radial-gradient(circle at var(--press-x, 50%) var(--press-y, 50%), ${tokenAlpha('ink-button', 18)}, ${tokenAlpha(token, 30)} 12%, ${tokenAlpha(token, 12)} 35%, transparent 62%)`;
const brandSheen = pressSheen('emblem-name-red-highlight');
const quietSheen = pressSheen('metal');

// The metallic sweep of .button-brand::after, in tokens; it runs the brand's button-brand-sweep keyframes.
const rimSweep: CSSProperties = {
  ...ringMask,
  background: `linear-gradient(111deg, transparent 36%, ${tokenAlpha('emblem-name-red-highlight', 12)} 40%, ${tokenAlpha('emblem-name-red-highlight', 49)} 46%, ${tokenAlpha('ink-button', 87)} 50%, ${tokenAlpha('emblem-name-red-highlight', 58)} 55%, ${tokenAlpha('emblem-red-highlight', 14)} 60%, transparent 66%) 140% 0 / 330% 100% no-repeat`,
};

function markPress(event: PointerEvent<HTMLButtonElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - box.left) / box.width) * 100;
  const y = ((event.clientY - box.top) / box.height) * 100;
  event.currentTarget.style.setProperty('--press-x', `${x}%`);
  event.currentTarget.style.setProperty('--press-y', `${y}%`);
}

const overlay = 'pointer-events-none absolute inset-0 rounded-[inherit]';

function BrandGlassButton({
  tint,
  rim,
  shade,
  sheen,
  className,
  children,
}: {
  tint: string;
  rim: string;
  shade: string;
  sheen: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      data-glass-host=""
      onPointerDown={markPress}
      className={`group relative inline-flex cursor-pointer items-center justify-center rounded-full ${tint} ${brandFocus} ${className}`}
    >
      {/* Nearly solid dark tint: when the glass swells past the rim, its edge reads as the rim's dark tone. */}
      <GlassLayer tint={0.9} optics={thinRim} />
      <span
        aria-hidden="true"
        className={overlay}
        style={{ background: shade }}
      />
      <span
        aria-hidden="true"
        className={`${overlay} opacity-0 mix-blend-screen transition-opacity duration-[420ms] ease-out group-active:opacity-100 group-active:duration-150`}
        style={{ background: sheen }}
      />
      <span
        aria-hidden="true"
        className={`${overlay} p-px`}
        style={{ ...ringMask, background: rim }}
      />
      <span
        aria-hidden="true"
        className={`${overlay} p-px opacity-0 motion-safe:group-hover:animate-[button-brand-sweep_1.05s_var(--ease-sweep)_both]`}
        style={rimSweep}
      />
      {children}
    </button>
  );
}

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
        <BrandGlassButton
          tint="[--glass-tint:var(--color-emblem-red-shadow)]"
          rim={brandRim}
          shade={brandShade}
          sheen={brandSheen}
          className="h-[48px] w-[169px]"
        >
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
        <BrandGlassButton
          tint="[--glass-tint:var(--color-wallet-leather-p50)]"
          rim={quietRim}
          shade={quietShade}
          sheen={quietSheen}
          className="h-[46px] w-[110px]"
        >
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
