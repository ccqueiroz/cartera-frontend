import type { ComponentProps, CSSProperties } from 'react';

import { GlassCard } from '../liquid-glass/kit/glass-card';

// The brand's quiet rim, cut to a 1px ring over the glass.
const rim: CSSProperties = {
  // Over the card's own transparent border, where the glass ends.
  inset: -1,
  background: 'var(--rim-quiet)',
  mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
  maskComposite: 'exclude',
};

/** The kit's GlassCard with the brand's rim and panel corners. */
export function BrandGlassCard({
  className = '',
  style,
  children,
  ...card
}: ComponentProps<typeof GlassCard>) {
  return (
    <GlassCard
      {...card}
      className={`rounded-panel ${className}`}
      // Until the glass draws, and without WebGL2: the kit would paint a white card on a light system.
      style={{
        background: 'var(--color-panel)',
        color: 'var(--color-ink)',
        ...style,
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute rounded-[inherit] p-px"
        style={rim}
      />
      {children}
    </GlassCard>
  );
}
