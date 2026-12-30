import { createAmbient, type DrawAmbient } from '@/shared/ui/ambient/ambient';

// Ported from brand-cartera/layout/primeira-dobra-continua/abertura.js. The wallet video is the
// clock: the header, the text and the ribbon are painted from its current time.
const DARK_POSTER = '/brand/hero/carteira-escura.webp';
const LIT_POSTER = '/brand/hero/carteira-repouso.webp';
const SETTLED_TIME = 10;

function smooth(value: number): number {
  const clamped = Math.max(0, Math.min(1, value));
  return clamped * clamped * (3 - 2 * clamped);
}

function findPart<Part extends HTMLElement>(
  root: HTMLElement,
  name: string,
): Part {
  const part = root.querySelector<Part>(`[data-opening="${name}"]`);
  if (!part) throw new Error(`Opening part not found: ${name}`);
  return part;
}

/** Runs the opening inside `root` and returns the function that stops it. */
export function startOpening(root: HTMLElement): () => void {
  const frame = findPart(root, 'frame');
  const still = findPart(root, 'still');
  const canvas = findPart<HTMLCanvasElement>(root, 'canvas');
  const stage = findPart(root, 'stage');
  const wallet = findPart<HTMLVideoElement>(root, 'wallet');
  const brand = findPart(root, 'brand');
  const compact = findPart(root, 'compact');
  const emblem = findPart(root, 'emblem');
  const letters = findPart(root, 'letters');
  const lettering = letters.firstElementChild as HTMLElement;
  const nav = findPart(root, 'nav');
  const copy = findPart(root, 'copy');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const phonePortrait = matchMedia(
    '(max-width: 720px) and (orientation: portrait)',
  );
  const listeners = new AbortController();
  const { signal } = listeners;

  let draw: DrawAmbient | null = null;
  let lastTime = 0;

  function showStillAmbient() {
    draw = null;
    still.hidden = false;
    canvas.hidden = true;
    root.dataset.ambient = 'image';
  }

  try {
    draw = createAmbient(canvas);
  } catch (error) {
    console.warn('Ambient drawn as an image', error);
  }
  if (draw) root.dataset.ambient = 'animated';
  else showStillAmbient();

  canvas.addEventListener(
    'webglcontextlost',
    () => {
      showStillAmbient();
      paint(lastTime);
    },
    { signal },
  );

  const gl = draw && canvas.getContext('webgl');
  const bufferLimit: number = gl
    ? gl.getParameter(gl.MAX_RENDERBUFFER_SIZE)
    : Infinity;
  let spanX = 1;
  let spanY = 1;
  let leftEdge = 0;
  let rightEdge = 1;

  function resize() {
    const scale = Math.min(innerWidth / 1287, innerHeight / 728);
    root.style.setProperty('--scale', String(scale));
    const box = frame.getBoundingClientRect();
    const core = stage.getBoundingClientRect();
    if (!box.width || !box.height || !core.width || !core.height) return;
    spanX = phonePortrait.matches ? 1 : box.width / core.width;
    spanY = phonePortrait.matches ? 1 : box.height / core.height;
    const fieldLeft = (1 - spanX) / 2;
    leftEdge = fieldLeft + spanX * Math.max(0, -box.left / box.width);
    rightEdge =
      fieldLeft + spanX * Math.min(1, (innerWidth - box.left) / box.width);
    still.style.setProperty('--field-width', `${box.width / spanX}px`);
    still.style.setProperty('--field-height', `${box.height / spanY}px`);
    const density = Math.min(
      1.5,
      devicePixelRatio,
      bufferLimit / box.width,
      bufferLimit / box.height,
    );
    const width = Math.max(1, Math.round(box.width * density));
    const height = Math.max(1, Math.round(box.height * density));
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
  }

  function paint(time: number) {
    lastTime = time;
    // The shield is the fixed point; the original letterforms emerge through its right edge.
    const header = smooth((time - 1.36) / 0.76);
    const open = smooth(time - 4);
    const change = smooth((time - 4) / 0.28);
    brand.dataset.open = String(open === 1);
    compact.style.opacity = String(header * (1 - change));
    emblem.style.opacity = String(change);
    const edge = 367 * open;
    letters.style.clipPath = open === 0 ? 'inset(0 100% 0 0)' : 'none';
    letters.style.maskImage =
      open === 1
        ? 'none'
        : `linear-gradient(90deg,#000 ${edge - 6}px,transparent ${edge}px)`;
    const travel = Math.max(0, Math.min(1, 5 - time));
    lettering.style.transform =
      open === 1 ? 'none' : `translateX(${-38 * Math.pow(travel, 6)}px)`;

    nav.style.opacity = String(header);
    nav.inert = header < 0.1;
    const textAlpha = smooth((time - 4.05) / 1.45);
    copy.style.opacity = String(textAlpha);
    copy.inert = textAlpha < 0.1;

    const front =
      leftEdge + (rightEdge - leftEdge + 0.115) * smooth((time - 4) / 2.28);
    const light = smooth((time - 4) / 1.55);
    if (draw) {
      draw(time, front, light, spanX, spanY);
    } else {
      still.style.opacity = String(light);
      const revealed = ((front - 0.5) / spanX + 0.5) * 100;
      still.style.maskImage = `linear-gradient(90deg,#000 ${revealed - 11 / spanX}%,transparent ${revealed}%)`;
    }
  }

  function hasNoVideo() {
    return (
      wallet.error !== null ||
      wallet.networkState === HTMLMediaElement.NETWORK_NO_SOURCE
    );
  }

  function showSettled() {
    wallet.poster = LIT_POSTER;
    paint(SETTLED_TIME);
  }

  function seekToEnd() {
    if (hasNoVideo()) return;
    if (wallet.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      wallet.currentTime = Math.max(0, wallet.duration - 1 / 30);
    } else {
      wallet.addEventListener('loadeddata', seekToEnd, { once: true, signal });
    }
  }

  let animation = 0;
  let revision = 0;

  async function start() {
    const current = ++revision;
    cancelAnimationFrame(animation);
    wallet.pause();
    if (hasNoVideo()) {
      showSettled();
      return;
    }
    if (reducedMotion.matches) {
      showSettled();
      seekToEnd();
      return;
    }
    wallet.poster = DARK_POSTER;
    paint(0);
    wallet.currentTime = 0;
    // React does not write the muted attribute in the server HTML, and autoplay needs it.
    wallet.muted = true;
    try {
      await wallet.play();
    } catch {
      if (current !== revision) return;
      showSettled();
      seekToEnd();
      return;
    }
    if (current !== revision) return;
    let tailStart: number | undefined;
    function tick(now: number) {
      if (hasNoVideo()) {
        showSettled();
        return;
      }
      // Only the ambient keeps moving once the final leather frame is on screen.
      if (wallet.ended) tailStart ??= now;
      paint(
        tailStart === undefined
          ? wallet.currentTime
          : wallet.duration + (now - tailStart) / 1000,
      );
      animation = requestAnimationFrame(tick);
    }
    animation = requestAnimationFrame(tick);
  }

  resize();
  addEventListener(
    'resize',
    () => {
      resize();
      paint(lastTime);
    },
    { signal },
  );
  wallet.lastElementChild?.addEventListener('error', showSettled, { signal });
  wallet.addEventListener('error', showSettled, { signal });
  reducedMotion.addEventListener('change', start, { signal });
  start();

  return () => {
    revision++;
    cancelAnimationFrame(animation);
    wallet.pause();
    listeners.abort();
  };
}
