import type { Metadata } from 'next';
import Link from 'next/link';
import { MENTORSHIP_PILLARS, STUDIO_CONFIG } from '@/data/programs';
import { PageHeroArtwork } from '@/components/artwork/PageHeroArtwork';

export const metadata: Metadata = {
  title: 'About SYFA Studio',
  description:
    'Built so students actually understand the software they graduate with. Learn about SYFA’s 4-pillar line-by-line engineering mentorship philosophy, who we serve, and our transparent provisional studio facts.',
};

const AUDIENCES_SERVED = [
  {
    badge: 'Engineering Undergrads',
    title: 'B.E. / B.Tech (CSE, IT, AI&DS, ECE)',
    detail:
      'Final-year project mentorship structured around Zeroth to Third Review milestones, plus semester-break internships and industrial training.',
  },
  {
    badge: 'Computer Applications',
    title: 'MCA & BCA Students',
    detail:
      'Hands-on full-stack, Python, Java, and database-driven capstone guidance paired with viva defense drills and clean documentation.',
  },
  {
    badge: 'Diploma & Polytechnic',
    title: 'Polytechnic & CS/IT Diploma',
    detail:
      'Beginner-friendly foundational sprints that turn syntax familiarity into working mini-projects, Git confidence, and practical lab skills.',
  },
  {
    badge: 'Career Launchers',
    title: 'Fresh Graduates',
    detail:
      'Structured coding courses and portfolio-grade sprint builds designed to replace tutorial fatigue with verifiable Git repositories.',
  },
  {
    badge: 'Project Teams',
    title: 'Final-Year Student Groups',
    detail:
      'Clear module ownership across 2 to 4 team members so every student can explain their own endpoints, schemas, and architecture decisions.',
  },
  {
    badge: 'Academic Partners',
    title: 'College Departments & Placement Cells',
    detail:
      'Coordinated 5-day and 15-day In-Plant Training batches and focused 1-day or 2-day on-campus technical workshops.',
  },
] as const;

const TRANSPARENCY_FACTS = [
  'All 10 projects and 8 course tracks on this site are representative demonstration offerings customized during enquiry to fit university guides and syllabus scope.',
  'Zero fabricated testimonials, zero invented placement percentages, and zero fake university or corporate accreditation badges.',
  'Fees, exact cohort calendars, and physical studio address are confirmed directly upon enquiry rather than guessed or hidden behind fine print.',
  'Enquiry submissions in this preview build validate cleanly through our local preview API without transmitting external emails or SMS.',
] as const;

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-shell page-hero--alabaster">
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
                    <li aria-current="page">About SYFA Studio</li>
                  </ol>
                </nav>

                <span className="page-hero-eyebrow">Studio Manifesto</span>
                <h1 className="page-hero-title" style={{ maxWidth: '18ch' }}>
                  Built so students actually understand the software they graduate with.
                </h1>
                <p className="page-hero-lead">
                  Too many CS and IT students finish their degree holding a mystery zip file they never
                  wrote and cannot explain in a viva or technical interview. SYFA flips that model
                  with line-by-line engineering mentorship, real university review cadence, and
                  practical software habits.
                </p>

                <div className="page-hero-actions">
                  <Link href="/projects" className="btn btn-jet">
                    Explore Final-Year Projects
                  </Link>
                  <Link href="/courses" className="btn btn-outline">
                    Browse Practical Courses
                  </Link>
                </div>
              </div>

              <div className="page-hero-visual">
                <PageHeroArtwork variant="about" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="philosophy-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Line-by-Line Engineering Philosophy</span>
              <h2 id="philosophy-heading" className="section-title">
                Four rules we refuse to compromise on.
              </h2>
            </div>
            <p className="section-sub">
              Whether you join SYFA for a final-year project, a technical course, or a 5-day IPT,
              every program follows the same four mentorship pillars.
            </p>
          </div>

          <div className="workshop-tracks-grid">
            {MENTORSHIP_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className={`workshop-track-card poster--${pillar.theme}`}
              >
                <div>
                  <span className="poster-pill mono-spec" style={{ marginBottom: '1rem' }}>
                    Pillar {pillar.number}
                  </span>
                  <h3
                    style={{
                      fontSize: 'clamp(1.55rem, 2.5vw, 2.15rem)',
                      lineHeight: 1.05,
                      marginBottom: '0.75rem',
                    }}
                  >
                    {pillar.title}
                  </h3>
                  <p style={{ fontSize: '1.01rem', lineHeight: 1.6, opacity: 0.92 }}>
                    {pillar.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alabaster" aria-labelledby="who-we-serve-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Who We Serve</span>
              <h2 id="who-we-serve-heading" className="section-title">
                Designed around real college calendars and skill levels.
              </h2>
            </div>
            <p className="section-sub">
              From first-time Git users in diploma programs to final-year engineering teams
              preparing for external viva panels.
            </p>
          </div>

          <div className="values-grid">
            {AUDIENCES_SERVED.map((item) => (
              <article
                key={item.title}
                className="value-card"
                style={{ backgroundColor: 'var(--p-chalk)' }}
              >
                <span className="section-eyebrow" style={{ width: 'fit-content', marginBottom: 0 }}>
                  {item.badge}
                </span>
                <h3 style={{ fontSize: '1.3rem', lineHeight: 1.15 }}>{item.title}</h3>
                <p style={{ color: 'var(--ink-secondary)', fontSize: '0.95rem', lineHeight: 1.56 }}>
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="provisional-facts-heading">
        <div className="container">
          <div className="spread-block spread-block--jet">
            <div>
              <span className="spread-pill">Provisional Brand &amp; Studio Facts</span>
              <h2
                id="provisional-facts-heading"
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)',
                  lineHeight: 1.02,
                  marginBottom: '1rem',
                }}
              >
                Plain facts about our preview catalog.
              </h2>
              <p style={{ marginBottom: '1.25rem' }}>{STUDIO_CONFIG.provisionalNotice}</p>

              <ul className="detail-checklist" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                {TRANSPARENCY_FACTS.map((fact) => (
                  <li key={fact}>
                    <span
                      className="detail-checklist-dot"
                      style={{ backgroundColor: 'var(--p-mint)' }}
                      aria-hidden="true"
                    />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="spread-workshop-right">
              <div style={{ fontSize: '0.86rem', fontWeight: 700, opacity: 0.78 }}>
                PROVISIONAL STUDIO PROFILE
              </div>
              <div style={{ fontSize: '0.95rem', lineHeight: 1.65 }}>
                <div>
                  <strong>Brand:</strong> {STUDIO_CONFIG.brandName}
                </div>
                <div>
                  <strong>Email:</strong> {STUDIO_CONFIG.email}
                </div>
                <div>
                  <strong>Hours:</strong> {STUDIO_CONFIG.studioHours}
                </div>
                <div>
                  <strong>Location:</strong> {STUDIO_CONFIG.locationNotice}
                </div>
              </div>
              <Link href="/contact" className="btn btn-marigold">
                Open Student Enquiry Studio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
