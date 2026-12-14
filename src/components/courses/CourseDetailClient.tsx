'use client';

import { useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import type { CourseItem, PosterTheme } from '@/types/content';
import { CourseArtwork } from '@/components/artwork/ProjectArtwork';

interface CourseDetailClientProps {
  course: CourseItem;
  otherCourses: CourseItem[];
}

function isDarkTheme(theme: PosterTheme): boolean {
  return theme === 'ultramarine' || theme === 'iris' || theme === 'jet';
}

export default function CourseDetailClient({ course, otherCourses }: CourseDetailClientProps) {
  const [activeSprintIndex, setActiveSprintIndex] = useState(0);

  const dark = isDarkTheme(course.theme);
  const activeSprint = course.sprints[activeSprintIndex] ?? course.sprints[0];
  const enquireHref = `/contact?type=Practical+Technical+Course&topic=${encodeURIComponent(
    course.title
  )}`;

  function handleSprintKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const total = course.sprints.length;
    if (total === 0) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActiveSprintIndex((index + 1) % total);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveSprintIndex((index - 1 + total) % total);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveSprintIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveSprintIndex(total - 1);
    }
  }

  return (
    <>
      {/* 1. Sculptural Color-Blocked Course Hero */}
      <section className="page-hero" aria-labelledby="course-detail-title">
        <div className="container">
          <div
            className={`page-hero-shell page-hero--${course.theme}`}
            data-theme={course.theme}
          >
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol className="breadcrumb-list">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li className="breadcrumb-sep" aria-hidden="true">
                  /
                </li>
                <li>
                  <Link href="/courses">Courses</Link>
                </li>
                <li className="breadcrumb-sep" aria-hidden="true">
                  /
                </li>
                <li aria-current="page">{course.shortTitle}</li>
              </ol>
            </nav>

            <div className="detail-hero-grid">
              <div>
                <span className="page-hero-eyebrow">
                  {course.trackLabel} · {course.category}
                </span>

                <h1 id="course-detail-title" className="page-hero-title">
                  {course.title}
                </h1>

                <p
                  style={{
                    marginTop: '0.9rem',
                    fontSize: 'clamp(1.08rem, 1.6vw, 1.28rem)',
                    fontWeight: 700,
                    lineHeight: 1.35,
                    maxWidth: '48ch',
                  }}
                >
                  {course.headline}
                </p>

                <p className="page-hero-lead" style={{ marginTop: '0.7rem' }}>
                  {course.summary}
                </p>

                <div className="page-hero-meta" aria-label="Course metadata">
                  <span className="page-hero-chip">{course.difficulty}</span>
                  <span className="page-hero-chip">4 Engineering Sprints</span>
                  <span className="page-hero-chip">Studio &amp; Online Cohorts</span>
                </div>

                <div className="page-hero-actions">
                  <Link
                    href={enquireHref}
                    className={`btn ${dark ? 'btn-marigold' : 'btn-jet'}`}
                  >
                    <span>Request Course Details</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>

                  <a
                    href="#sprint-roadmap"
                    className={`btn ${dark ? 'btn-outline-light' : 'btn-outline'}`}
                    style={
                      !dark
                        ? {
                            borderColor: 'rgba(17, 17, 17, 0.38)',
                            color: 'var(--p-jet)',
                          }
                        : undefined
                    }
                  >
                    Inspect 4-Sprint Roadmap
                  </a>
                </div>
              </div>

              <div className="page-hero-visual" style={{ aspectRatio: '3 / 2' }}>
                <CourseArtwork artworkKey={course.artworkKey} title={course.title} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Sprint-by-Sprint Build Roadmap */}
      <section
        id="sprint-roadmap"
        className="section section--compact"
        aria-labelledby="roadmap-heading"
      >
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Hands-On Curriculum Architecture</span>
              <h2 id="roadmap-heading" className="section-title">
                Sprint-by-sprint build roadmap
              </h2>
            </div>
            <p className="section-sub">
              Select any sprint below to inspect what you practice in the lab and the concrete code
              artifact you ship at the end of that milestone.
            </p>
          </div>

          <div className="roadmap-shell">
            <div
              className="roadmap-tabs"
              role="tablist"
              aria-label={`${course.shortTitle} curriculum sprints`}
            >
              {course.sprints.map((sprint, index) => {
                const isSelected = index === activeSprintIndex;
                return (
                  <button
                    key={sprint.number}
                    id={`sprint-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`sprint-panel-${index}`}
                    tabIndex={isSelected ? 0 : -1}
                    className="roadmap-tab"
                    onClick={() => setActiveSprintIndex(index)}
                    onKeyDown={(e) => handleSprintKeyDown(e, index)}
                  >
                    <span className="sprint-step">{sprint.number}</span>
                    <span className="sprint-name">{sprint.title}</span>
                  </button>
                );
              })}
            </div>

            {activeSprint && (
              <div
                id={`sprint-panel-${activeSprintIndex}`}
                role="tabpanel"
                aria-labelledby={`sprint-tab-${activeSprintIndex}`}
                className="roadmap-panel"
                aria-live="polite"
              >
                <div>
                  <span
                    className="mono-spec"
                    style={{
                      display: 'inline-block',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: 'var(--p-ultramarine)',
                      marginBottom: '0.4rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {activeSprint.number} · Core Engineering Focus
                  </span>
                  <h3
                    style={{
                      fontSize: 'clamp(1.4rem, 2.5vw, 1.95rem)',
                      lineHeight: 1.1,
                      marginBottom: '0.75rem',
                    }}
                  >
                    {activeSprint.title}
                  </h3>
                  <p style={{ color: 'var(--ink-secondary)', fontSize: '1.02rem', lineHeight: 1.6 }}>
                    {activeSprint.focus}
                  </p>
                </div>

                <div className="roadmap-artifact-badge">
                  <span>Concrete Artifact You Ship</span>
                  <p style={{ fontWeight: 700, fontSize: '1.04rem', lineHeight: 1.4 }}>
                    {activeSprint.artifact}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Capstone Showcase, Outcomes, Skills, Tools & Prerequisites */}
      <section className="section section--compact" aria-labelledby="capstone-specs-heading">
        <div className="container">
          <h2 id="capstone-specs-heading" className="sr-only">
            Capstone Project, Learning Outcomes, Skills, Tools and Prerequisites
          </h2>

          <div className="detail-section-grid">
            {/* Left Main Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
              {/* Capstone Project Showcase */}
              <div
                className="spread-block spread-block--jet"
                style={{
                  gridTemplateColumns: '1fr',
                  gap: '1rem',
                  padding: 'clamp(1.65rem, 3vw, 2.4rem)',
                }}
              >
                <span className="spread-pill">Signature Capstone Project</span>
                <h3 style={{ fontSize: 'clamp(1.55rem, 2.8vw, 2.2rem)', lineHeight: 1.06 }}>
                  {course.capstoneTitle}
                </h3>
                <p style={{ maxWidth: '60ch' }}>{course.capstoneSummary}</p>
              </div>

              {/* Learning Outcomes */}
              <div>
                <h3 style={{ fontSize: 'var(--text-h3)', marginBottom: '1rem' }}>
                  What You Will Be Able to Build
                </h3>
                <ul className="detail-checklist">
                  {course.outcomes.map((outcome) => (
                    <li key={outcome}>
                      <span className="detail-checklist-dot" aria-hidden="true" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills Covered */}
              <div>
                <h3 style={{ fontSize: 'var(--text-h3)', marginBottom: '0.85rem' }}>
                  Core Skills Covered
                </h3>
                <ul className="pill-list">
                  {course.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>

              {/* Technologies & Tools */}
              <div>
                <h3 style={{ fontSize: 'var(--text-h3)', marginBottom: '0.85rem' }}>
                  Technologies &amp; Lab Tools
                </h3>
                <ul className="pill-list">
                  {course.tools.map((tool) => (
                    <li
                      key={tool}
                      className="mono-spec"
                      style={{
                        backgroundColor: 'var(--p-jet)',
                        color: 'var(--p-chalk)',
                        fontSize: '0.84rem',
                      }}
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Sidebar Column */}
            <aside className="detail-sidebar-card" aria-label="Course prerequisites and audience">
              <div>
                <span className="section-eyebrow" style={{ marginBottom: '0.55rem' }}>
                  Who Should Join
                </span>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>Ideal Audience</h3>
                <p style={{ color: 'var(--ink-secondary)', fontSize: '0.96rem', lineHeight: 1.55 }}>
                  {course.idealFor}
                </p>
              </div>

              <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-hairline)' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>Prerequisites</h3>
                <ul className="detail-checklist">
                  {course.prerequisites.map((prereq) => (
                    <li key={prereq}>
                      <span
                        className="detail-checklist-dot"
                        style={{ backgroundColor: 'var(--p-mint)' }}
                        aria-hidden="true"
                      />
                      <span>{prereq}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-hairline)' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                  Format, Pacing &amp; Fees
                </h3>
                <p
                  style={{
                    color: 'var(--ink-secondary)',
                    fontSize: '0.92rem',
                    lineHeight: 1.55,
                    marginBottom: '0.5rem',
                  }}
                >
                  {course.durationNote}.
                </p>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                  {course.formatNote}. Representative demonstration offering—current batch dates and
                  fee details are confirmed directly on enquiry.
                </p>
              </div>

              <Link href={enquireHref} className="btn btn-ultramarine" style={{ width: '100%' }}>
                Enquire for {course.shortTitle}
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. Complementary / Related Courses Strip */}
      {otherCourses.length > 0 && (
        <section
          className="section section--compact section--alabaster"
          aria-labelledby="related-courses-heading"
        >
          <div className="container">
            <div className="section-head">
              <div>
                <span className="section-eyebrow">Keep Exploring</span>
                <h2 id="related-courses-heading" className="section-title">
                  Complementary tracks
                </h2>
              </div>
              <Link href="/courses" className="btn btn-outline">
                View All 8 Courses
              </Link>
            </div>

            <div className="poster-grid">
              {otherCourses.map((other) => {
                const otherDark = isDarkTheme(other.theme);
                return (
                  <article
                    key={other.slug}
                    className={`poster-card poster--${other.theme}`}
                    style={{ minHeight: '360px' }}
                  >
                    <div className="poster-top">
                      <span className="poster-pill">{other.shortTitle}</span>
                      <span className="poster-pill">{other.difficulty}</span>
                    </div>

                    <div className="poster-copy">
                      <h3 className="poster-title" style={{ fontSize: 'clamp(1.35rem, 2vw, 1.7rem)' }}>
                        {other.title}
                      </h3>
                      <p className="poster-hook">{other.headline}</p>
                    </div>

                    <div className="poster-footer-row">
                      <Link
                        href={`/courses/${other.slug}`}
                        className={`btn ${otherDark ? 'btn-chalk' : 'btn-jet'}`}
                        style={{ minHeight: '44px', padding: '0.5rem 1.15rem', fontSize: '0.9rem' }}
                      >
                        Explore Course
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 5. Pre-Filled Enrollment Enquiry Banner */}
      <section className="section section--compact" aria-labelledby="course-enquire-banner-heading">
        <div className="container">
          <div className="spread-block spread-block--jet">
            <div>
              <span className="spread-pill">Pre-Filled Course Enquiry</span>
              <h2
                id="course-enquire-banner-heading"
                style={{
                  fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
                  lineHeight: 1.04,
                  marginBottom: '0.75rem',
                }}
              >
                Ready to build {course.capstoneTitle}?
              </h2>
              <p>
                Ask for the full {course.shortTitle} sprint breakdown, upcoming studio or live
                online cohort timings, and fee details tailored to your schedule.
              </p>
            </div>

            <div className="spread-workshop-right">
              <p style={{ fontSize: '0.95rem', color: 'rgba(255, 255, 255, 0.86)' }}>
                Your enquiry form will be pre-filled with <strong>{course.title}</strong> so our
                mentors can respond with the exact syllabus and batch details.
              </p>
              <Link href={enquireHref} className="btn btn-marigold">
                Request {course.shortTitle} Syllabus &amp; Schedule
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
