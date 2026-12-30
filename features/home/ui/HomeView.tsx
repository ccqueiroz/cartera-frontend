import Image from 'next/image';
import { BrandGlassButton } from '@/shared/ui/brand/BrandGlassButton';
import { HomeOpening } from './HomeOpening';
import styles from './HomeView.module.css';

const wordmarkSizes =
  '(max-width:350px) and (orientation:portrait) 179px, (max-width:720px) and (orientation:portrait) 205px, min(33.1vw, 58.516vh)';

function Wordmark() {
  return (
    <Image
      src="/brand/hero/marca.png"
      alt=""
      width={426}
      height={63}
      sizes={wordmarkSizes}
      loading="eager"
    />
  );
}

function NavLabel({
  iconPath,
  children,
}: {
  iconPath: string;
  children: string;
}) {
  return (
    <span className="relative flex items-center gap-[9px] font-body text-button leading-[normal] whitespace-nowrap text-ink-button phone-portrait:gap-2 phone-portrait:text-[12px]">
      <svg
        viewBox="0 0 20 20"
        aria-hidden="true"
        className="size-[17px] phone-portrait:size-[14px]"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.45}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={iconPath} />
      </svg>
      {children}
    </span>
  );
}

export function HomeView() {
  return (
    <HomeOpening className={`${styles.hero} bg-page font-body text-ink`}>
      <div
        className={styles.ambientFrame}
        data-opening="frame"
        aria-hidden="true"
      >
        <div className={styles.environment} data-opening="still" hidden />
        <canvas data-opening="canvas" />
      </div>
      <div className={styles.stage} data-opening="stage">
        <div className={styles.wallet}>
          <video
            data-opening="wallet"
            width={1920}
            height={1080}
            poster="/brand/hero/carteira-escura.webp"
            muted
            playsInline
            preload="auto"
            aria-label="Brasão acendendo na carteira Cartera"
          >
            <source
              src="/brand/hero/carteira-nativa.mp4"
              type='video/mp4; codecs="hvc1.2.4.L120.90"'
            />
            <source src="/brand/hero/carteira.mp4" type="video/mp4" />
          </video>
        </div>
        <header>
          <div
            className={styles.brand}
            data-opening="brand"
            role="img"
            aria-label="Cartera"
          >
            <div className={styles.compact} data-opening="compact">
              <Image
                src="/brand/hero/brasao-compacto.png"
                alt=""
                width={65}
                height={61}
                loading="eager"
              />
            </div>
            <div className={styles.emblem} data-opening="emblem">
              <Wordmark />
            </div>
            <div className={styles.letters} data-opening="letters">
              <Wordmark />
            </div>
          </div>
          <nav
            className={styles.nav}
            data-opening="nav"
            aria-label="Navegação principal"
          >
            <BrandGlassButton
              tone="quiet"
              href="/home"
              current
              className={styles.home}
            >
              <NavLabel iconPath="m2 9 8-7 8 7v8h-6v-5H8v5H2z">Início</NavLabel>
            </BrandGlassButton>
            <BrandGlassButton tone="quiet" className={styles.howItWorks}>
              <NavLabel iconPath="m2 6 8-4 8 4-8 5z M2 10l8 5 8-5 M2 14l8 5 8-5">
                Como funciona
              </NavLabel>
            </BrandGlassButton>
            <BrandGlassButton
              tone="red"
              href="/login"
              className={styles.signIn}
            >
              <NavLabel iconPath="M8 2h9v16H8 M1 10h10 M7 6l4 4-4 4">
                Entrar
              </NavLabel>
            </BrandGlassButton>
          </nav>
        </header>
        <section className={styles.copy} data-opening="copy">
          <p
            className={`${styles.eyebrow} text-eyebrow leading-[normal] text-metal phone-portrait:text-eyebrow-compact phone-portrait:leading-[normal]`}
          >
            GESTÃO DE FINANÇAS PESSOAIS
          </p>
          <h1
            className={`${styles.title} font-display text-display phone-portrait:text-display-compact`}
          >
            <span className="block">
              Sua carteira <br />
              inteligente.
            </span>{' '}
            <span className="mt-3 block text-rose phone-portrait:mt-[0.2em]">
              Suas finanças <br />
              mais claras.
            </span>
          </h1>
          <p
            className={`${styles.lead} text-lead text-ink-body phone-portrait:text-lead-compact`}
          >
            Cartera ajuda você a entender seu dinheiro <br />
            para decidir com mais clareza.
          </p>
          <BrandGlassButton tone="red" href="/login" className={styles.start}>
            <span className="relative font-display text-cta leading-[normal] text-ink-button">
              COMEÇAR
            </span>
          </BrandGlassButton>
        </section>
      </div>
    </HomeOpening>
  );
}
