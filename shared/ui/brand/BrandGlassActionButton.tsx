import type { ComponentProps } from 'react';

import { GlassActionButton } from '../liquid-glass/kit/glass-action-button';

// The glass keeps its size under the pointer, and leaves its edge to the brand's rim.
const layer = { swell: false, flash: 1, optics: { rim: 0 } };

/** The kit's GlassActionButton in wine, 48px tall, with the brand's metallic rim on its body and its droplet. */
export function BrandGlassActionButton({
  className = '',
  ...button
}: Omit<
  ComponentProps<typeof GlassActionButton>,
  'size' | 'material' | 'layer'
>) {
  return (
    <GlassActionButton
      {...button}
      size="lg"
      material="tinted"
      layer={layer}
      className={`glass-action-rim bg-[#4e0e14] text-ink-button ${className}`}
    />
  );
}
