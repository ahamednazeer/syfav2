import type { Metadata } from 'next';
import Link from 'next/link';
import { TRAINING_PROGRAMS } from '@/data/programs';
import type { PosterTheme } from '@/types/content';

export const metadata: Metadata = {
  title: 'Technical Internships',
  description:
    '4 to 8 week mentored software internships for B.E./B.Tech, MCA, BCA, Diploma students and freshers. Work in real Git branches, pass mentor PR reviews, and ship verifiable code.',
};

interface InternshipDomain {
  title: string;
  theme: PosterTheme;
  stack: string;
  whatYouShip: string;
}

const INTERNSHIP_DOMAINS: InternshipDomain[] = [
  {
    title: 'AI & Machine Learning',
    theme: 'ultramarine',
    stack: 'Python · PyTorch / Scikit-Learn · FastAPI',
    whatYouShip:
      'Data preprocessing pipelines, reproducible evaluation notebooks, and an inference API with clean documentation.',
  },
  {
    title: 'Full-Stack MERN',
    theme: 'mint',
    stack: 'TypeScript · React · Node.js · MongoDB',
    whatYouShip:
      'Role-authenticated web features, REST endpoints, responsive UI states, and integration tests.',
  },
  {
    title: 'Python & Django',
    theme: 'marigold',
    stack: 'Python · Django / DRF · PostgreSQL',
    whatYouShip:
      'Normalized database models, typed serializers, background tasks, and admin workflow modules.',
  },
  {
    title: 'Java Spring Boot',
    theme: 'iris',
    stack: 'Java 21 · Spring Boot · JPA · MySQL',
    whatYouShip:
      'Layered REST microservices, JWT security filters, exception handling, and JUnit test suites.',
  },
  {
    title: 'Cybersecurity',
    theme: 'coral',
    stack: 'Linux · OWASP · Python · Network Labs',
    whatYouShip:
      'Vulnerability audit scripts, log-analysis parsers, and defensive hardening checklists inside isolated labs.',
  },
  {
    title: 'Cloud & DevOps',
    theme: 'jet',
    stack: 'Linux · Docker · GitHub Actions · Nginx',
    whatYouShip:
      'Multi-stage Dockerfiles, automated CI test workflows, reverse-proxy configs, and observability dashboards.',
  },
];

const SPRINT_WORKFLOW = [
  {
    step: '01',
    title: 'Issue Scoping & Branching',
    detail:
      'Start every week with a clear feature ticket, acceptance criteria, and a dedicated Git feature branch instead of coding blindly.',
    mentor: 'Mentor reviews your implementation plan before you write code.',
  },
  {
    step: '02',
    title: 'Daily Build & Debugging',
    detail:
      'Write modular code across API, database, or UI layers while learning how to read stack traces, logs, and test failures.',
    mentor: 'Guided unblock sessions keep you moving without handing over black-box fixes.',
  },
  {
    step: '03',
    title: 'Pull Request Code Review',
    detail:
      'Open structured PRs with screenshots and test notes. Respond to real line-by-line mentor feedback on naming, edge cases, and security.',
    mentor: 'Every merged PR teaches habits interviewers look for in junior engineers.',
  },
  {
    step: '04',
    title: 'Demo & Verifiable Artifact',
    detail:
      'Close your internship with a live walkthrough, clean README, architecture notes, and structured internship completion documentation.',
    mentor: 'Leave with code you can open on GitHub and defend in any technical interview.',
  },
] as const;

const ELIGIBILITY_GROUPS = [
  'B.E. / B.Tech (CSE, IT, AI&DS, ECE, EEE)',
  'MCA & BCA Students',
  'Polytechnic & Diploma (CS / IT)',
  'Recent Fresh Graduates building portfolio proof',
] as const;

export default function InternshipsPage() {
  const internshipProgram = TRAINING_PROGRAMS.find((p) => p.id === 'internships')!;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-shell page-hero--marigold">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol className="breadcrumb-list">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li className="breadcrumb-sep" aria-hidden="true">
                  /
                </li>
                <li aria-current="page">Technical Internships</li>
              </ol>
            </nav>

            <div className="detail-hero-grid">
              <div>
                <span className="page-hero-eyebrow">{internshipProgram.badge}</span>
                <h1 className="page-hero-title">
                  Internships where you ship real commits, not watch slides.
                </h1>
                <p className="page-hero-lead">{internshipProgram.summary}</p>

                <div className="page-hero-meta" aria-label="Program details">
                  <span className="page-hero-chip">{internshipProgram.duration}</span>
                  <span className="page-hero-chip">Git &amp; PR Code Reviews</span>
                  <span className="page-hero-chip">Studio &amp; Guided Online</span>
                </div>

                <div className="page-hero-actions">
                  <Link
                    href="/contact?type=Technical+Internship&topic=Hands-On+Technical+Internship"
                    className="btn btn-jet"
                  >
                    Apply for an Internship
                  </Link>
                  <Link href="/projects" className="btn btn-outline">
                    Inspect Student Builds
                  </Link>
                </div>
              </div>

              <div className="code-spec-block" aria-label="Sample intern sprint pull request workflow">
                <div style={{ opacity: 0.72, marginBottom: '0.65rem' }}>
                  $ git checkout -b feat/sprint-02-auth-guard
                </div>
                <div style={{ color: '#00C882', marginBottom: '0.5rem' }}>
                  PR #14 · Role-based API middleware + unit tests
                </div>
                <div style={{ opacity: 0.9, marginBottom: '0.85rem' }}>
                  + src/middleware/verifyRole.ts<br />
                  + tests/authGuard.spec.ts (12 passed)<br />
                  + docs/architecture-notes.md
                </div>
                <div
                  style={{
                    borderTop: '1px solid rgba(255,255,255,0.16)',
                    paddingTop: '0.75rem',
                    fontSize: '0.82rem',
                    color: '#FFBA08',
                  }}
                >
                  Mentor Review: Clean token expiry handling. Ready to merge into main.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alabaster" aria-labelledby="sprint-workflow-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Engineering Cadence</span>
              <h2 id="sprint-workflow-heading" className="section-title">
                How a 4–8 week SYFA internship actually runs.
              </h2>
            </div>
            <p className="section-sub">
              Every cohort mirrors a real small software team: scoped issues, clean Git branches,
              mentor code reviews, and verifiable demos.
            </p>
          </div>

          <ol className="review-timeline">
            {SPRINT_WORKFLOW.map((stage) => (
              <li key={stage.step} className="review-timeline-item">
                <div>
                  <span className="review-timeline-step">{stage.step}</span>
                  <h3 style={{ marginTop: '1rem', marginBottom: '0.55rem' }}>{stage.title}</h3>
                  <p className="review-timeline-deliverable">{stage.detail}</p>
                </div>
                <p className="review-timeline-mentor">{stage.mentor}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="domains-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Available Technology Domains</span>
              <h2 id="domains-heading" className="section-title">
                Pick a track aligned to your semester goals.
              </h2>
            </div>
            <p className="section-sub">
              Representative internship tracks tailored during onboarding based on your current
              coding comfort and college credit window.
            </p>
          </div>

          <div className="values-grid">
            {INTERNSHIP_DOMAINS.map((domain) => (
              <article
                key={domain.title}
                className={`channel-card poster--${domain.theme}`}
                style={{ justifyContent: 'space-between', gap: '1.15rem' }}
              >
                <div>
                  <span className="poster-pill" style={{ marginBottom: '0.85rem' }}>
                    {domain.stack}
                  </span>
                  <h3 style={{ fontSize: '1.45rem', lineHeight: 1.08, marginBottom: '0.55rem' }}>
                    {domain.title}
                  </h3>
                  <p style={{ fontSize: '0.96rem', lineHeight: 1.55, opacity: 0.92 }}>
                    {domain.whatYouShip}
                  </p>
                </div>

                <div>
                  <Link
                    href={`/contact?type=Technical+Internship&topic=${encodeURIComponent(
                      `${domain.title} Internship`
                    )}`}
                    className={
                      domain.theme === 'ultramarine' ||
                      domain.theme === 'iris' ||
                      domain.theme === 'jet'
                        ? 'btn btn-chalk'
                        : 'btn btn-jet'
                    }
                  >
                    Enquire for {domain.title}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alabaster" aria-labelledby="eligibility-outcomes-heading">
        <div className="container">
          <div className="detail-section-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              <div>
                <span className="section-eyebrow">Eligibility &amp; Outcomes</span>
                <h2
                  id="eligibility-outcomes-heading"
                  className="section-title"
                  style={{ maxWidth: '22ch' }}
                >
                  Honest learning outcomes, zero hype.
                </h2>
              </div>

              <div className="value-card" style={{ backgroundColor: 'var(--p-chalk)' }}>
                <h3 style={{ fontSize: '1.3rem' }}>Who Can Apply</h3>
                <ul className="detail-checklist">
                  {ELIGIBILITY_GROUPS.map((group) => (
                    <li key={group}>
                      <span className="detail-checklist-dot" aria-hidden="true" />
                      <span>{group}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="value-card" style={{ backgroundColor: 'var(--p-chalk)' }}>
                <h3 style={{ fontSize: '1.3rem' }}>What You Leave With</h3>
                <ul className="detail-checklist">
                  {internshipProgram.outcomes.map((outcome) => (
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
                Transparency Note
              </span>
              <h3 style={{ fontSize: '1.45rem', lineHeight: 1.1 }}>
                Clear expectations before you apply.
              </h3>
              <p style={{ color: 'var(--ink-secondary)', fontSize: '0.96rem', lineHeight: 1.58 }}>
                SYFA internships are structured, mentored learning sprints focused on engineering
                capability and verifiable portfolio work. We do <strong>not</strong> promise
                guaranteed job placements or fabricate stipend claims.
              </p>
              <ul className="detail-checklist">
                {internshipProgram.highlights.map((item) => (
                  <li key={item}>
                    <span className="detail-checklist-dot" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="provisional-note">
                Exact cohort dates, studio vs. online schedules, and duration options (4, 6, or 8
                weeks) are confirmed directly upon enquiry.
              </p>
              <Link
                href="/contact?type=Technical+Internship&topic=Hands-On+Technical+Internship"
                className="btn btn-ultramarine"
              >
                Apply for an Internship
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
