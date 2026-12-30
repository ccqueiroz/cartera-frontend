import type { ReactNode } from 'react';
import { AccessLayout } from '@/features/auth';

export default function Layout({ children }: { children: ReactNode }) {
  return <AccessLayout>{children}</AccessLayout>;
}
