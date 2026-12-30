import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { BrandGlassCard } from '@/shared/ui/brand/BrandGlassCard';
import { AccessAmbient } from './AccessAmbient';
import styles from './Access.module.css';
import { AccessPhase, LockedWhileSending } from './AccessPhase';

// Millimetres from the front of the wallet: the slices give its body the 10 mm of thickness.
const walletSlices = [10, 9.3, 8.6, 7.4, 6.2, 5, 3.8, 2.6, 1.4, 0.7];

/** The screen shared by login, new account and password recovery: each page brings its title, form and links. */
export function AccessLayout({ children }: { children: ReactNode }) {
  return (
    <AccessPhase>
      <main className={styles.screen}>
        <AccessAmbient />
        <LockedWhileSending>
          <Link
            href="/home"
            className={styles.brand}
            aria-label="Cartera, página inicial"
          >
            <Image
              src="/brand/hero/marca.png"
              alt=""
              width={426}
              height={63}
              sizes="(min-width: 600px) 446px, 204px"
              loading="eager"
            />
          </Link>
        </LockedWhileSending>
        <BrandGlassCard surface="hybrid" live className={styles.card}>
          <p className={styles.tagline}>
            Sua carteira digital <em>inteligente</em>
          </p>
          {children}
        </BrandGlassCard>
        <div className={styles.wallet} aria-hidden="true">
          <div className={styles.walletBody}>
            {walletSlices.map((depth) => (
              <i key={depth} style={{ '--depth': depth } as CSSProperties} />
            ))}
            <Image
              src="/brand/access/carteira-frente.webp"
              alt=""
              width={1752}
              height={1168}
              loading="eager"
              unoptimized
            />
          </div>
        </div>
      </main>
    </AccessPhase>
  );
}
