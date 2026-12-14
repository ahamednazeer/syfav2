'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ElasticWeaveCanvas } from '@/components/canvas/experiments/ElasticWeaveCanvas';
import { HarmonicFlowFieldCanvas } from '@/components/canvas/experiments/HarmonicFlowFieldCanvas';
import { SculpturalShaderCanvas } from '@/components/canvas/experiments/SculpturalShaderCanvas';

type ExpKey = 'a' | 'b' | 'c';

function HeroComposition({ exp }: { exp: ExpKey }) {
  return (
    <section
      className="hero"
      aria-labelledby={`organic-hero-${exp}`}
      style={{ paddingBottom: 'clamp(1.5rem, 3vw, 2.5rem)' }}
    >
      <div className="container">
        <div className="hero-header">
          <h1 className="hero-title" id={`organic-hero-${exp}`}>
            Turn{' '}
            <span className="inline-pill inline-pill--cobalt" aria-hidden="true">
              <svg viewBox="0 0 44 32" fill="none">
                <rect x="4" y="4" width="14" height="14" rx="4" fill="#FFBA08" />
                <circle cx="31" cy="11" r="7" fill="#FFFFFF" />
                <rect x="4" y="21" width="34" height="7" rx="3.5" fill="#00C882" />
              </svg>
            </span>{' '}
            ideas into real{' '}
            <span className="inline-pill inline-pill--mint" aria-hidden="true">
              <svg viewBox="0 0 48 32" fill="none">
                <path
                  d="M9 9L19 16L9 23"
                  stroke="#111111"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M24 23H39"
                  stroke="#111111"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            software.
          </h1>

          <p className="hero-lead">
            SYFA is a hands-on engineering studio for CS and IT students. Build final-year
            projects you can defend in your viva, learn modern tech stacks, and ship real code
            with mentors.
          </p>

          <div className="hero-actions">
            <Link href="/projects" className="btn btn-jet">
              <span>Browse Final-Year Projects</span>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M3.75 9H14.25M14.25 9L9.75 4.5M14.25 9L9.75 13.5"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link href="/courses" className="btn btn-alabaster">
              Pick a Course Track
            </Link>
          </div>
        </div>
      </div>

      {/* Full-bleed borderless organic artwork — zero container box, zero chrome */}
      <div style={{ width: '100%', marginTop: 'clamp(1.25rem, 2.5vw, 2.25rem)' }}>
        {exp === 'a' && <ElasticWeaveCanvas />}
        {exp === 'b' && <HarmonicFlowFieldCanvas />}
        {exp === 'c' && <SculpturalShaderCanvas />}
      </div>
    </section>
  );
}

export function OrganicLabClient() {
  const params = useSearchParams();
  const exp = params.get('exp') as ExpKey | null;

  if (exp === 'a' || exp === 'b' || exp === 'c') {
    return <HeroComposition exp={exp} />;
  }

  return (
    <div style={{ backgroundColor: '#FFFFFF' }}>
      <HeroComposition exp="a" />
      <hr style={{ border: 0, borderTop: '1px solid var(--border-hairline)', margin: 0 }} />
      <HeroComposition exp="b" />
      <hr style={{ border: 0, borderTop: '1px solid var(--border-hairline)', margin: 0 }} />
      <HeroComposition exp="c" />
    </div>
  );
}

export default OrganicLabClient;
