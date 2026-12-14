import { Suspense } from 'react';
import type { Metadata } from 'next';
import { ArtLabClient } from '@/components/art-lab/ArtLabClient';

export const metadata: Metadata = {
  title: 'Art Lab (internal)',
  robots: { index: false, follow: false },
};

export default function ArtLabPage() {
  return (
    <Suspense fallback={null}>
      <ArtLabClient />
    </Suspense>
  );
}
