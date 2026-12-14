import { Suspense } from 'react';
import type { Metadata } from 'next';
import { OrganicLabClient } from '@/components/canvas/experiments/OrganicLabClient';

export const metadata: Metadata = {
  title: 'Organic Interaction Lab — SYFA Internal',
  robots: { index: false, follow: false },
};

export default function OrganicLabPage() {
  return (
    <Suspense fallback={null}>
      <OrganicLabClient />
    </Suspense>
  );
}
