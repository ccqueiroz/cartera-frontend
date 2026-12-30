'use client';

import { createContext, use, useState, type ReactNode } from 'react';

type Phase = 'idle' | 'sending' | 'confirmed';

const PhaseContext = createContext<[Phase, (phase: Phase) => void]>([
  'idle',
  () => {},
]);

export const useAccessPhase = () => use(PhaseContext);

export function AccessPhase({ children }: { children: ReactNode }) {
  return (
    <PhaseContext value={useState<Phase>('idle')}>{children}</PhaseContext>
  );
}

/** Its links answer nothing while the form is being sent. */
export function LockedWhileSending({ children }: { children: ReactNode }) {
  const [phase] = useAccessPhase();
  return (
    <div className="contents" inert={phase === 'sending'}>
      {children}
    </div>
  );
}
