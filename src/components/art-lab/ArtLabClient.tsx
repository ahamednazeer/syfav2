'use client';

import { useSearchParams } from 'next/navigation';
import { HomeClient } from '@/components/home/HomeClient';
import { ConceptHero as ConceptA } from '@/components/art-lab/concept-a/ConceptHero';
import { ConceptHero as ConceptB } from '@/components/art-lab/concept-b/ConceptHero';
import { ConceptHero as ConceptC } from '@/components/art-lab/concept-c/ConceptHero';

// Renders the real SYFA homepage with a candidate hero swapped in.
// /art-lab?c=a | b | c   — anything else shows the current production hero.
export function ArtLabClient() {
  const c = useSearchParams().get('c');
  if (c === 'a') return <HomeClient hero={<ConceptA />} />;
  if (c === 'b') return <HomeClient hero={<ConceptB />} />;
  if (c === 'c') return <HomeClient hero={<ConceptC />} />;
  return <HomeClient />;
}

export default ArtLabClient;
