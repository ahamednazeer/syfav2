import type { Metadata } from 'next';
import Link from 'next/link';
import { PROJECTS } from '@/data/projects';
import {
  ReviewLifecycleRail,
  ReviewLifecycleStepper,
} from '@/components/projects/ReviewLifecycle';

export const metadata: Metadata = {
  title: 'Component Design Lab — Review Lifecycle Explorations',
  description:
    'Isolated internal design lab comparing SYFA unboxed Review Lifecycle component architectures.',
  robots: {
    index: false,
    follow: false,
  },
};

const LAB_STYLES = `
.lab-page {
  padding: clamp(2.5rem, 5vw, 4.5rem) 0 clamp(4rem, 7vw, 6rem);
  background-color: var(--p-chalk);
}

.lab-header {
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border-strong);
  margin-bottom: clamp(2.5rem, 5vw, 4rem);
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
}

.lab-eyebrow {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--p-ultramarine);
  margin-bottom: 0.75rem;
}

.lab-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4.2vw, 3.2rem);
  line-height: 1.02;
  letter-spacing: -0.035em;
  margin: 0 0 0.75rem;
}

.lab-lead {
  max-width: 60ch;
  color: var(--ink-secondary);
  font-size: 1.02rem;
  line-height: 1.6;
}

.lab-meta {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--ink-muted);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  text-align: right;
}

.lab-specimen {
  padding: clamp(2rem, 4vw, 3.25rem) 0;
  border-bottom: 1px solid var(--border-hairline);
}

.lab-specimen:last-of-type {
  border-bottom: 0;
}

.lab-specimen-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: 1.25rem 2.5rem;
  align-items: end;
  margin-bottom: clamp(2rem, 4vw, 3rem);
}

.lab-specimen-tag {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--ink-muted);
  margin-bottom: 0.45rem;
}

.lab-specimen-title {
  font-family: var(--font-display);
  font-size: clamp(1.4rem, 2.5vw, 1.9rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}

.lab-specimen-notes {
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--ink-secondary);
  margin: 0;
}

.lab-stage-compact {
  max-width: 780px;
  padding-top: 1.75rem;
  border-top: 1px solid var(--border-hairline);
}

@media (max-width: 899px) {
  .lab-meta {
    text-align: left;
  }

  .lab-specimen-head {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }
}
`;

export default function ComponentLabPage() {
  const sampleProject = PROJECTS[0];

  return (
    <div className="lab-page">
      <style href="syfa-component-lab" precedence="medium">
        {LAB_STYLES}
      </style>

      <div className="container">
        <header className="lab-header">
          <div>
            <span className="lab-eyebrow">Internal Design Lab · Unindexed</span>
            <h1 className="lab-title">Review Lifecycle Explorations</h1>
            <p className="lab-lead">
              Live architectural comparison of SYFA’s two unboxed university review lifecycle
              patterns, rendered with real milestone data from{' '}
              <strong>{sampleProject.title}</strong>.
            </p>
          </div>

          <div className="lab-meta">
            <span>Dataset: PROJECTS[0] ({sampleProject.slug})</span>
            <span>Milestones: {sampleProject.reviewStages.length} stages</span>
            <Link
              href={`/projects/${sampleProject.slug}`}
              style={{ color: 'var(--p-ultramarine)', textDecoration: 'underline' }}
            >
              Inspect live on project detail page
            </Link>
          </div>
        </header>

        {/* Alternative A: Connected Horizontal Editorial Rail */}
        <section className="lab-specimen" aria-labelledby="lab-alt-a">
          <div className="lab-specimen-head">
            <div>
              <span className="lab-specimen-tag">Alternative A · Full-Page Pattern</span>
              <h2 className="lab-specimen-title" id="lab-alt-a">
                Connected Horizontal Editorial Rail
              </h2>
            </div>
            <p className="lab-specimen-notes">
              Designed for full project blueprint pages (<code>/projects/[slug]</code>). Four
              equal columns suspended from a single continuous 1px top hairline rail with circular
              milestone nodes and tabular monospace numerals. Collapses below 900px into a
              continuous left vertical spine with zero stacked boxes.
            </p>
          </div>

          <ReviewLifecycleRail stages={sampleProject.reviewStages} />
        </section>

        {/* Alternative B: Interactive Milestone Progression Track */}
        <section className="lab-specimen" aria-labelledby="lab-alt-b">
          <div className="lab-specimen-head">
            <div>
              <span className="lab-specimen-tag">Alternative B · Compact Dossier Pattern</span>
              <h2 className="lab-specimen-title" id="lab-alt-b">
                Interactive Milestone Progression Track
              </h2>
            </div>
            <p className="lab-specimen-notes">
              Designed for compact surfaces like the Studio Exhibition Dossier modal. Four
              keyboard-accessible milestone triggers along a horizontal progress hairline with a
              cobalt fill bar and an unboxed 2-column architectural deliverable brief below.
            </p>
          </div>

          <div className="lab-stage-compact">
            <ReviewLifecycleStepper stages={sampleProject.reviewStages} />
          </div>
        </section>
      </div>
    </div>
  );
}
