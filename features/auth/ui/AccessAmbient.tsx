'use client';

import { useEffect, useRef } from 'react';
import { createAmbient, type DrawAmbient } from '@/shared/ui/ambient/ambient';
import styles from './Access.module.css';

const SETTLED_TIME = 10;

// Ported from brand-cartera/layout/acesso-fluxo/fluxo.js.
function startAmbient(
  flow: HTMLElement,
  canvas: HTMLCanvasElement,
  still: HTMLElement,
): () => void {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController();
  const { signal } = listeners;
  let draw: DrawAmbient | null = null;
  let frame = 0;
  let spanX = 1;
  let spanY = 1;

  function showStill() {
    draw = null;
    cancelAnimationFrame(frame);
    still.hidden = false;
    canvas.hidden = true;
  }

  try {
    draw = createAmbient(canvas, true);
  } catch (error) {
    console.warn('Ambient drawn as an image', error);
  }
  if (!draw) {
    showStill();
    return () => {};
  }
  canvas.addEventListener('webglcontextlost', showStill, { signal });

  function paint(milliseconds: number) {
    const time =
      SETTLED_TIME + (reducedMotion.matches ? 0 : milliseconds / 1000);
    draw?.(time, (1 + spanX) / 2 + 0.115, 1, spanX, spanY);
  }

  function animate(now: number) {
    paint(now);
    if (draw) frame = requestAnimationFrame(animate);
  }

  function start() {
    cancelAnimationFrame(frame);
    if (reducedMotion.matches) paint(0);
    else frame = requestAnimationFrame(animate);
  }

  // ponytail: a devicePixelRatio change alone is not re-measured until the next resize; watch a resolution media query if it matters.
  const resizing = new ResizeObserver(() => {
    const box = flow.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const scale = Math.min(box.width / 1287, box.height / 728);
    spanX = box.width / (1287 * scale);
    spanY = box.height / (728 * scale);
    const density = Math.min(1.5, devicePixelRatio);
    const width = Math.max(1, Math.round(box.width * density));
    const height = Math.max(1, Math.round(box.height * density));
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    // Resizing the buffer clears it, and this runs after the frame was drawn.
    paint(performance.now());
  });
  resizing.observe(flow);
  reducedMotion.addEventListener('change', start, { signal });
  start();

  return () => {
    cancelAnimationFrame(frame);
    resizing.disconnect();
    listeners.abort();
  };
}

export function AccessAmbient() {
  const flow = useRef<HTMLDivElement>(null);
  const still = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (flow.current && canvas.current && still.current)
      return startAmbient(flow.current, canvas.current, still.current);
  }, []);

  return (
    <div ref={flow} className={styles.flow} aria-hidden="true">
      <div ref={still} className={styles.still} hidden />
      <canvas ref={canvas} />
    </div>
  );
}
