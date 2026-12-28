'use client';

import type { Route } from 'next';
import Link from 'next/link';
import type { CSSProperties, PointerEvent, ReactNode } from 'react';

import { GLOW, GLOW_SMALL, LIGHT } from '../liquid-glass/engine';
import { GlassLayer } from '../liquid-glass/glass-layer';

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

function markPress(event: PointerEvent<HTMLElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - box.left) / box.width) * 100;
  const y = ((event.clientY - box.top) / box.height) * 100;
  event.currentTarget.style.setProperty('--press-x', `${x}%`);
  event.currentTarget.style.setProperty('--press-y', `${y}%`);
}

const overlay = 'pointer-events-none absolute inset-0 rounded-[inherit]';

// The background is only the look without WebGL2: the glass drops it once it draws.
const tones = {
  red: {
    tint: '[--glass-tint:var(--color-emblem-red-shadow)] bg-emblem-red-shadow',
    rim: brandRim,
    shade: brandShade,
    sheen: brandSheen,
  },
  quiet: {
    tint: '[--glass-tint:var(--color-wallet-leather-p50)] bg-wallet-leather-p50',
    rim: quietRim,
    shade: quietShade,
    sheen: quietSheen,
  },
};

export function BrandGlassButton({
  tone,
  href,
  current = false,
  className,
  children,
}: {
  tone: keyof typeof tones;
  /** With `href` the glass goes on a link instead of a button. */
  href?: Route;
  /** Marks the link of the page being shown. */
  current?: boolean;
  className: string;
  children: ReactNode;
}) {
  const { tint, rim, shade, sheen } = tones[tone];
  const hostClassName = `group relative inline-flex cursor-pointer items-center justify-center rounded-full ${tint} ${brandFocus} ${className}`;
  const content = (
    <>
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
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-current={current ? 'page' : undefined}
        draggable={false}
        data-glass-host=""
        onPointerDown={markPress}
        className={hostClassName}
      >
        {content}
      </Link>
    );
  }
  return (
    <button
      type="button"
      data-glass-host=""
      onPointerDown={markPress}
      className={hostClassName}
    >
      {content}
    </button>
  );
}
