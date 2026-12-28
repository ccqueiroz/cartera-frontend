'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { startOpening } from './opening';

export function HomeOpening({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (root.current) return startOpening(root.current);
  }, []);

  return (
    <main ref={root} className={className}>
      {children}
    </main>
  );
}
