import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeroArtwork from '@/components/artwork/PageHeroArtwork';
import WorkshopsClient from '@/components/training/WorkshopsClient';
import { TRAINING_PROGRAMS } from '@/data/programs';

export const metadata: Metadata = {
  title: 'Workshops & Campus Bootcamps',
  description:
    'Focused 1-day and 2-day hands-on coding workshops: Student Weekend Clinics and custom College & Department Campus Bootcamps for HoDs and Placement Cells.',
};

const HOD_COLLABORATION_POINTS = [
  'Pre-tested starter repositories and lab checklists shared 48 hours before campus arrival',
  'Customizable for 1st/2nd-year inductions, technical symposiums, or pre-placement sprints',
  'Practical focus on Git/Linux, Full-Stack APIs, Applied AI/RAG, and Cybersecurity fundamentals',
  'Batch-wide hands-on build verification and concise faculty summary rubric',
] as const;

export default function WorkshopsPage() {
  const program = TRAINING_PROGRAMS.find((p) => p.id === 'workshops')!;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-shell page-hero--jet">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol className="breadcrumb-list">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li className="breadcrumb-sep" aria-hidden="true">
                  /
                </li>
                <li aria-current="page">Workshops &amp; Campus Bootcamps</li>
              </ol>
            </nav>

            <div className="detail-hero-grid">
              <div>
                <span className="page-hero-eyebrow">{program.badge}</span>
                <h1 className="page-hero-title">
                  Hands-on build clinics where every participant leaves with working code.
                </h1>
                <p className="page-hero-lead">{program.summary}</p>

                <div className="page-hero-meta" aria-label="Workshop highlights">
                  <span className="page-hero-chip">{program.duration}</span>
                  <span className="page-hero-chip">100% Live Hands-On Coding</span>
                  <span className="page-hero-chip">Pre-Tested Starter Repos</span>
                </div>

                <div className="page-hero-actions">
                  <Link
                    href="/contact?type=College+Campus+Workshop&topic=Student+Weekend+Clinic"
                    className="btn btn-marigold"
                  >
                    Request a Workshop
                  </Link>
                  <Link href="#college-hod-callout" className="btn btn-outline-light">
                    For College HoDs &amp; Placement Cells
                  </Link>
                </div>
              </div>

              <div className="page-hero-visual">
                <PageHeroArtwork variant="ipt" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="workshop-tracks-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Representative Workshop Catalog</span>
              <h2 id="workshop-tracks-heading" className="section-title">
                Switch between Student Clinics and Campus Bootcamps.
              </h2>
            </div>
            <p className="section-sub">
              Every workshop is a demonstration offering whose exact depth, duration, and lab
              environment are confirmed during enquiry.
            </p>
          </div>

          <WorkshopsClient />
        </div>
      </section>

      <section
        id="college-hod-callout"
        className="section section--alabaster"
        aria-labelledby="hod-heading"
      >
        <div className="container">
          <div className="page-hero-shell page-hero--iris">
            <div className="detail-hero-grid">
              <div>
                <span className="page-hero-eyebrow">For College HoDs &amp; Placement Cells</span>
                <h2
                  id="hod-heading"
                  className="section-title"
                  style={{ maxWidth: '18ch', marginBottom: '1rem' }}
                >
                  Bring a hands-on engineering bootcamp directly to your department labs.
                </h2>
                <p style={{ fontSize: '1.04rem', lineHeight: 1.58, opacity: 0.92, maxWidth: '52ch' }}>
                  We collaborate with CSE, IT, AI&amp;DS, MCA, and BCA faculty coordinators to run
                  high-retention 1-day or 2-day campus bootcamps without wasting half the morning on
                  broken local setups.
                </p>

                <div className="page-hero-actions">
                  <Link
                    href="/contact?type=College+Campus+Workshop&topic=College+Department+Campus+Bootcamp"
                    className="btn btn-marigold"
                  >
                    Coordinate a Campus Bootcamp
                  </Link>
                  <Link href="/in-plant-training" className="btn btn-outline-light">
                    Explore 5–15 Day College IPT
                  </Link>
                </div>
              </div>

              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.12)',
                  border: '1px solid rgba(255, 255, 255, 0.22)',
                  borderRadius: '24px',
                  padding: '1.5rem',
                }}
              >
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.9rem' }}>
                  What Faculty Coordinators Receive
                </h3>
                <ul className="detail-checklist">
                  {HOD_COLLABORATION_POINTS.map((point) => (
                    <li key={point}>
                      <span
                        className="detail-checklist-dot"
                        style={{ backgroundColor: 'var(--p-marigold)' }}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
