import type { Metadata } from 'next';
import Link from 'next/link';
import { INDUSTRIAL_WEEKS, TRAINING_PROGRAMS } from '@/data/programs';
import { PageHeroArtwork } from '@/components/artwork/PageHeroArtwork';

export const metadata: Metadata = {
  title: 'Industrial Training',
  description:
    '6-week and semester-window industrial training for B.E./B.Tech, MCA, BCA, and Polytechnic students. Move from architecture scoping and schema design to live deployment and mentor code review.',
};

const DOCUMENTATION_DELIVERABLES = [
  'Weekly progress logbook entries aligned to university industrial training formats',
  'System architecture diagram, ER/schema blueprint, and API specification',
  'Testing checklist, deployment walkthrough notes, and Git commit summary',
  'Mock technical review panel practice before your college evaluation viva',
] as const;

export default function IndustrialTrainingPage() {
  const program = TRAINING_PROGRAMS.find((p) => p.id === 'industrial-training')!;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-shell page-hero--ultramarine">
            <div className="detail-hero-grid">
              <div>
                <nav className="breadcrumb" aria-label="Breadcrumb">
                  <ol className="breadcrumb-list">
                    <li>
                      <Link href="/">Home</Link>
                    </li>
                    <li className="breadcrumb-sep" aria-hidden="true">
                      /
                    </li>
                    <li aria-current="page">Industrial Training</li>
                  </ol>
                </nav>

                <span className="page-hero-eyebrow">{program.badge}</span>
                <h1 className="page-hero-title">
                  Six weeks from blank repository to deployed, review-ready software.
                </h1>
                <p className="page-hero-lead">{program.summary}</p>

                <div className="page-hero-meta" aria-label="Industrial training overview">
                  <span className="page-hero-chip">{program.duration}</span>
                  <span className="page-hero-chip">Full SDLC Workflow</span>
                  <span className="page-hero-chip">College Credit Logbook Support</span>
                </div>

                <div className="page-hero-actions">
                  <Link
                    href="/contact?type=Industrial+Training&topic=6-Week+Industrial+Training+Immersion"
                    className="btn btn-marigold"
                  >
                    Enquire About Industrial Training
                  </Link>
                  <Link href="/in-plant-training" className="btn btn-outline-light">
                    Need a shorter 5–15 day IPT?
                  </Link>
                </div>
              </div>

              <div className="page-hero-visual">
                <PageHeroArtwork variant="industrial" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="cadence-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">6-Week Industrial Immersion Cadence</span>
              <h2 id="cadence-heading" className="section-title">
                A clear weekly progression from specs to live defense.
              </h2>
            </div>
            <p className="section-sub">
              Each week ends with a concrete engineering milestone and mentor sign-off—never
              unstructured busywork.
            </p>
          </div>

          <ol
            className="workshop-tracks-grid"
            style={{ listStyle: 'none', padding: 0, margin: 0 }}
          >
            {INDUSTRIAL_WEEKS.map((item) => (
              <li
                key={item.week}
                className={`workshop-track-card poster--${item.theme}`}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <span className="poster-pill mono-spec">{item.week}</span>
                    <span className="poster-meta-chip">Milestone Sign-Off</span>
                  </div>

                  <h3 style={{ fontSize: 'clamp(1.45rem, 2.3vw, 1.9rem)', lineHeight: 1.06, marginBottom: '0.65rem' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.98rem', lineHeight: 1.58, opacity: 0.92 }}>
                    {item.engineeringFocus}
                  </p>
                </div>

                <div
                  style={{
                    padding: '0.85rem 1.05rem',
                    borderRadius: '16px',
                    background:
                      item.theme === 'ultramarine' ||
                      item.theme === 'iris' ||
                      item.theme === 'jet'
                        ? 'rgba(255, 255, 255, 0.14)'
                        : 'rgba(17, 17, 17, 0.09)',
                    fontSize: '0.92rem',
                    fontWeight: 700,
                  }}
                >
                  Weekly Deliverable: {item.milestone}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--alabaster" aria-labelledby="credit-support-heading">
        <div className="container">
          <div className="detail-section-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <span className="section-eyebrow">University Credit Alignment</span>
                <h2
                  id="credit-support-heading"
                  className="section-title"
                  style={{ maxWidth: '22ch' }}
                >
                  Built for real syllabus rubrics and faculty reviews.
                </h2>
              </div>

              <div className="value-card" style={{ backgroundColor: 'var(--p-chalk)' }}>
                <h3 style={{ fontSize: '1.3rem' }}>College Credit Documentation Support</h3>
                <ul className="detail-checklist">
                  {DOCUMENTATION_DELIVERABLES.map((doc) => (
                    <li key={doc}>
                      <span className="detail-checklist-dot" aria-hidden="true" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="value-card" style={{ backgroundColor: 'var(--p-chalk)' }}>
                <h3 style={{ fontSize: '1.3rem' }}>Verified Engineering Outcomes</h3>
                <ul className="detail-checklist">
                  {program.outcomes.map((outcome) => (
                    <li key={outcome}>
                      <span
                        className="detail-checklist-dot"
                        style={{ backgroundColor: 'var(--p-mint)' }}
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="detail-sidebar-card" style={{ backgroundColor: 'var(--p-chalk)' }}>
              <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                Eligibility &amp; Scheduling
              </span>
              <h3 style={{ fontSize: '1.45rem', lineHeight: 1.1 }}>
                Plan your industrial training window.
              </h3>

              <div className="modal-info-box">
                <h4>Eligibility</h4>
                <p>{program.eligibility}</p>
              </div>

              <div className="modal-info-box">
                <h4>Format</h4>
                <p>{program.format}</p>
              </div>

              <div className="modal-info-box">
                <h4>Duration</h4>
                <p>{program.duration}</p>
              </div>

              <p className="provisional-note">
                Share your college industrial training circular or required credit hours during
                enquiry so mentors can map your weekly checkpoints accurately.
              </p>

              <Link
                href="/contact?type=Industrial+Training&topic=6-Week+Industrial+Training+Immersion"
                className="btn btn-ultramarine"
              >
                Enquire About Industrial Training
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
