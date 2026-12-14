'use client';

import Link from 'next/link';
import { useCallback, useMemo, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { PROJECTS } from '@/data/projects';
import { COURSES } from '@/data/courses';
import {
  HOME_FAQS,
  MENTORSHIP_PILLARS,
  STUDIO_CONFIG,
  TRAINING_PROGRAMS,
} from '@/data/programs';
import type { CourseItem, PosterTheme, ProjectDomain, ProjectItem } from '@/types/content';
import { ElasticWeaveCanvas } from '@/components/canvas/ElasticWeaveCanvas';
import { CourseArtwork, ProjectArtwork } from '@/components/artwork/ProjectArtwork';
import { ProjectModal } from '@/components/projects/ProjectModal';
import { EnquiryForm } from '@/components/forms/EnquiryForm';

const DOMAIN_FILTERS: readonly ('All' | ProjectDomain)[] = [
  'All',
  'AI & ML',
  'Full-Stack',
  'Python',
  'Java',
  'Cybersecurity',
  'IoT & Cloud',
] as const;

const COURSE_THEME_STYLES: Record<PosterTheme, CSSProperties> = {
  ultramarine: {
    '--course-bg': '#1D3FD6',
    '--course-ink': '#FFFFFF',
    '--course-ink-soft': 'rgba(255, 255, 255, 0.88)',
    '--course-surface': 'rgba(255, 255, 255, 0.11)',
    '--course-surface-active': '#FFFFFF',
    '--course-surface-active-ink': '#111318',
    '--course-border': 'rgba(255, 255, 255, 0.24)',
    '--course-cta-bg': '#FFFFFF',
    '--course-cta-ink': '#111318',
    '--course-pill-bg': 'rgba(255, 255, 255, 0.16)',
    '--course-pill-ink': '#FFFFFF',
  } as CSSProperties,
  mint: {
    '--course-bg': '#0E5A42',
    '--course-ink': '#FFFFFF',
    '--course-ink-soft': 'rgba(255, 255, 255, 0.88)',
    '--course-surface': 'rgba(255, 255, 255, 0.11)',
    '--course-surface-active': '#FFFFFF',
    '--course-surface-active-ink': '#111318',
    '--course-border': 'rgba(255, 255, 255, 0.24)',
    '--course-cta-bg': '#FFFFFF',
    '--course-cta-ink': '#111318',
    '--course-pill-bg': 'rgba(255, 255, 255, 0.16)',
    '--course-pill-ink': '#FFFFFF',
  } as CSSProperties,
  marigold: {
    '--course-bg': '#1A1D24',
    '--course-ink': '#FFFFFF',
    '--course-ink-soft': 'rgba(255, 255, 255, 0.88)',
    '--course-surface': 'rgba(255, 255, 255, 0.1)',
    '--course-surface-active': '#FFFFFF',
    '--course-surface-active-ink': '#111318',
    '--course-border': 'rgba(255, 255, 255, 0.2)',
    '--course-cta-bg': '#E59D00',
    '--course-cta-ink': '#111318',
    '--course-pill-bg': 'rgba(229, 157, 0, 0.2)',
    '--course-pill-ink': '#FFFFFF',
  } as CSSProperties,
  coral: {
    '--course-bg': '#9E1F34',
    '--course-ink': '#FFFFFF',
    '--course-ink-soft': 'rgba(255, 255, 255, 0.88)',
    '--course-surface': 'rgba(255, 255, 255, 0.11)',
    '--course-surface-active': '#FFFFFF',
    '--course-surface-active-ink': '#111318',
    '--course-border': 'rgba(255, 255, 255, 0.24)',
    '--course-cta-bg': '#FFFFFF',
    '--course-cta-ink': '#111318',
    '--course-pill-bg': 'rgba(255, 255, 255, 0.16)',
    '--course-pill-ink': '#FFFFFF',
  } as CSSProperties,
  iris: {
    '--course-bg': '#4B2DC9',
    '--course-ink': '#FFFFFF',
    '--course-ink-soft': 'rgba(255, 255, 255, 0.88)',
    '--course-surface': 'rgba(255, 255, 255, 0.12)',
    '--course-surface-active': '#FFFFFF',
    '--course-surface-active-ink': '#111318',
    '--course-border': 'rgba(255, 255, 255, 0.24)',
    '--course-cta-bg': '#FFFFFF',
    '--course-cta-ink': '#111318',
    '--course-pill-bg': 'rgba(255, 255, 255, 0.16)',
    '--course-pill-ink': '#FFFFFF',
  } as CSSProperties,
  jet: {
    '--course-bg': '#111318',
    '--course-ink': '#FFFFFF',
    '--course-ink-soft': 'rgba(255, 255, 255, 0.88)',
    '--course-surface': 'rgba(255, 255, 255, 0.1)',
    '--course-surface-active': '#FFFFFF',
    '--course-surface-active-ink': '#111318',
    '--course-border': 'rgba(255, 255, 255, 0.2)',
    '--course-cta-bg': '#00C882',
    '--course-cta-ink': '#111318',
    '--course-pill-bg': 'rgba(255, 255, 255, 0.14)',
    '--course-pill-ink': '#FFFFFF',
  } as CSSProperties,
};

function getFeaturedGridClass(index: number, isAll: boolean): string {
  if (!isAll) {
    return 'poster-card--half';
  }
  switch (index) {
    case 0:
      return 'poster-card--featured';
    case 1:
      return 'poster-card--companion';
    case 2:
    case 3:
      return 'poster-card--half';
    case 4:
      return 'poster-card--companion';
    case 5:
      return 'poster-card--featured';
    default:
      return '';
  }
}

export function HomeClient({ hero }: { hero?: ReactNode } = {}) {
  const featuredProjects = useMemo(
    () => PROJECTS.filter((project) => project.featured),
    []
  );
  const playgroundCourses = useMemo(
    () => COURSES.filter((course) => course.featuredInPlayground),
    []
  );

  const [activeDomain, setActiveDomain] = useState<'All' | ProjectDomain>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeCourseIndex, setActiveCourseIndex] = useState<number>(0);
  const [activeSprintIndex, setActiveSprintIndex] = useState<number>(0);
  const [enquiryType, setEnquiryType] = useState<string>('');
  const [enquiryTopic, setEnquiryTopic] = useState<string>('');

  const courseTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const enquireSectionRef = useRef<HTMLElement | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeDomain === 'All') {
      return featuredProjects;
    }
    return featuredProjects.filter(
      (project) =>
        project.domain === activeDomain || project.categories.includes(activeDomain)
    );
  }, [activeDomain, featuredProjects]);

  const activeCourse: CourseItem =
    playgroundCourses[activeCourseIndex] ?? playgroundCourses[0];
  const activeSprint =
    activeCourse.sprints[activeSprintIndex] ?? activeCourse.sprints[0];

  const iptProgram = TRAINING_PROGRAMS.find((p) => p.id === 'in-plant-training');
  const internshipProgram = TRAINING_PROGRAMS.find((p) => p.id === 'internships');
  const workshopProgram = TRAINING_PROGRAMS.find((p) => p.id === 'workshops');

  const scrollToEnquire = useCallback((type: string, topic: string) => {
    setEnquiryType(type);
    setEnquiryTopic(topic);
    enquireSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleEnquireProject = useCallback(
    (project: ProjectItem) => {
      setSelectedProject(null);
      scrollToEnquire('Final-Year Project', project.title);
    },
    [scrollToEnquire]
  );

  const handleEnquireCourse = useCallback(
    (course: CourseItem) => {
      scrollToEnquire('Practical Technical Course', course.title);
    },
    [scrollToEnquire]
  );

  const handleSelectCourse = useCallback((index: number) => {
    setActiveCourseIndex(index);
    setActiveSprintIndex(0);
  }, []);

  const handleCourseTabKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      const total = playgroundCourses.length;
      let nextIndex = index;
      if (event.key === 'ArrowRight') {
        nextIndex = (index + 1) % total;
      } else if (event.key === 'ArrowLeft') {
        nextIndex = (index - 1 + total) % total;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = total - 1;
      } else {
        return;
      }

      event.preventDefault();
      handleSelectCourse(nextIndex);
      courseTabRefs.current[nextIndex]?.focus();
    },
    [handleSelectCourse, playgroundCourses.length]
  );

  const handleClearEnquiryContext = useCallback(() => {
    setEnquiryTopic('');
  }, []);

  return (
    <>
      {/* 1. HERO — Monumental Kinetic Headline + Organic Verlet Elastic Weave.
          `hero` lets the internal NOINDEX /art-lab route render candidate heroes
          inside the real homepage; production passes nothing. */}
      {hero ?? (
      <section className="hero" aria-labelledby="hero-heading">
        <div className="container">
          <div className="hero-header">
            <h1 className="hero-title" id="hero-heading">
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
              <a href="#projects" className="btn btn-jet">
                Browse Final-Year Projects
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path
                    d="M3.75 9H14.25M14.25 9L9.75 4.5M14.25 9L9.75 13.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#courses"
                className="btn btn-outline"
                style={{
                  backgroundColor: '#F7F6F2',
                  borderColor: 'rgba(17, 19, 24, 0.18)',
                  color: '#111318',
                }}
              >
                Pick a Course Track
              </a>
            </div>
          </div>
        </div>

        <div className="hero-organic-weave">
          <ElasticWeaveCanvas />
        </div>
      </section>
      )}

      {/* 2. FEATURED FINAL-YEAR PROJECTS — Collectible Color-Blocked Posters */}
      <section className="section" id="projects" aria-labelledby="projects-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Sample Final-Year Projects</span>
              <h2 className="section-title" id="projects-heading">
                Projects you can actually defend.
              </h2>
            </div>
            <p className="section-sub">
              Inspect each project&apos;s architecture, tech stack, and 4-stage college review plan.
              Every blueprint is tailored to your university syllabus.
            </p>
          </div>

          <div
            className="filter-bar"
            role="group"
            aria-label="Filter featured projects by domain"
          >
            {DOMAIN_FILTERS.map((domain) => (
              <button
                key={domain}
                type="button"
                className="filter-pill"
                aria-pressed={activeDomain === domain}
                onClick={() => setActiveDomain(domain)}
              >
                {domain}
              </button>
            ))}
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            Showing {filteredProjects.length} featured{' '}
            {filteredProjects.length === 1 ? 'project' : 'projects'}
            {activeDomain !== 'All' ? ` in ${activeDomain}` : ''}.
          </p>

          <div className="poster-grid">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => (
                <button
                  key={project.slug}
                  type="button"
                  className={`poster-card poster--${project.theme} ${getFeaturedGridClass(
                    index,
                    activeDomain === 'All'
                  )}`}
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title} — ${project.shortTag} final-year project`}
                >
                  <div className="poster-top">
                    <span className="poster-pill">{project.shortTag}</span>
                    <span className="poster-inspect-cue" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path
                          d="M5 13L13 5M13 5H7M13 5V11"
                          stroke="currentColor"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>

                  <ProjectArtwork artworkKey={project.artworkKey} title={project.title} />

                  <div className="poster-copy">
                    <h3 className="poster-title">{project.title}</h3>
                    <p className="poster-hook">{project.hook}</p>
                    <div className="poster-footer-row">
                      <span className="card-inline-meta">
                        {project.difficulty} · {project.degrees.join(', ')}
                      </span>
                    </div>
                  </div>
                </button>
              ))
            ) : (
              <div className="poster-empty">
                <h3>No featured posters match {activeDomain}</h3>
                <p>
                  Explore our full 10-project catalogue to inspect every domain build, or reset
                  this filter.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setActiveDomain('All')}
                  >
                    Show all featured
                  </button>
                  <Link href="/projects" className="btn btn-jet">
                    Browse all 10 projects
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div
            style={{
              marginTop: '2.25rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.96rem' }}>
              Showing {filteredProjects.length} of {PROJECTS.length} sample student builds across
              AI, Web, Java, Security &amp; Cloud.
            </p>
            <Link href="/projects" className="btn btn-jet">
              Explore all 10 projects
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M3.75 9H14.25M14.25 9L9.75 4.5M14.25 9L9.75 13.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. COLOR-SHIFTING COURSE PLAYGROUND */}
      <section className="section section--compact" id="courses" aria-labelledby="courses-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Hands-On Technical Courses</span>
              <h2 className="section-title" id="courses-heading">
                Pick a track. See what you build.
              </h2>
            </div>
            <p className="section-sub">
              Every course runs in four hands-on sprints and ends with a working capstone project.
            </p>
          </div>

          <div
            className="course-playground"
            data-theme={activeCourse.theme}
            style={COURSE_THEME_STYLES[activeCourse.theme]}
          >
            <div
              className="course-tabs"
              role="tablist"
              aria-label="Featured technical course tracks"
            >
              {playgroundCourses.map((course, index) => {
                const selected = index === activeCourseIndex;
                return (
                  <button
                    key={course.slug}
                    ref={(el) => {
                      courseTabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`course-tab-${course.slug}`}
                    aria-selected={selected}
                    aria-controls={`course-panel-${course.slug}`}
                    tabIndex={selected ? 0 : -1}
                    className="course-tab"
                    onClick={() => handleSelectCourse(index)}
                    onKeyDown={(e) => handleCourseTabKeyDown(e, index)}
                  >
                    {course.shortTitle}
                  </button>
                );
              })}
            </div>

            <div
              className="course-grid"
              role="tabpanel"
              id={`course-panel-${activeCourse.slug}`}
              aria-labelledby={`course-tab-${activeCourse.slug}`}
            >
              <div>
                <span className="course-tag">{activeCourse.trackLabel}</span>
                <h3 className="course-headline">{activeCourse.headline}</h3>
                <p className="course-outcome">{activeCourse.summary}</p>

                <div className="sprint-label">4-sprint syllabus</div>
                <div
                  className="sprint-strip"
                  role="group"
                  aria-label={`${activeCourse.title} sprint breakdown`}
                >
                  {activeCourse.sprints.map((sprint, sIdx) => (
                    <button
                      key={sprint.number}
                      type="button"
                      className="sprint-btn"
                      aria-pressed={sIdx === activeSprintIndex}
                      onClick={() => setActiveSprintIndex(sIdx)}
                    >
                      <span className="sprint-step">{sprint.number}</span>
                      <span className="sprint-name">{sprint.title}</span>
                    </button>
                  ))}
                </div>

                <div className="sprint-detail" role="status" aria-live="polite">
                  <strong>
                    {activeSprint.number}: {activeSprint.title}
                  </strong>{' '}
                  {activeSprint.focus}{' '}
                  <span style={{ display: 'block', marginTop: '0.4rem', fontWeight: 700 }}>
                    Deliverable: {activeSprint.artifact}
                  </span>
                </div>

                <div className="course-actions">
                  <button
                    type="button"
                    className="btn course-cta"
                    onClick={() => handleEnquireCourse(activeCourse)}
                  >
                    Request course details
                  </button>
                  <Link
                    href={`/courses/${activeCourse.slug}`}
                    className="btn"
                    style={{
                      backgroundColor: 'var(--course-surface)',
                      color: 'var(--course-ink)',
                      border: '1.5px solid var(--course-border)',
                    }}
                  >
                    View full syllabus
                  </Link>
                  <span className="course-note">
                    Capstone: <strong>{activeCourse.capstoneTitle}</strong>
                  </span>
                </div>
              </div>

              <div className="course-art-stage">
                <CourseArtwork artworkKey={activeCourse.artworkKey} title={activeCourse.title} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MENTORSHIP — Open Asymmetric Editorial Spread */}
      <section className="section" id="mentorship" aria-labelledby="mentorship-heading">
        <div className="container">
          <div className="mentorship-editorial">
            <div className="mentorship-editorial-lead">
              <span className="section-eyebrow">How Mentors Work</span>
              <h2 className="section-title" id="mentorship-heading">
                No mystery zip files. You own every line.
              </h2>
              <p className="section-sub">
                We run SYFA like a working engineering studio. Expect clean architecture, honest
                code reviews, and viva preparation that holds up under tough examiner questions.
              </p>
              <Link href="/about" className="btn btn-outline">
                Read our mentorship philosophy
              </Link>
            </div>

            <ol className="mentorship-list">
              {MENTORSHIP_PILLARS.slice(0, 3).map((pillar) => (
                <li key={pillar.number} className="mentorship-row">
                  <span className="mentorship-num" aria-hidden="true">
                    {pillar.number}
                  </span>
                  <div className="mentorship-row-body">
                    <h3>{pillar.title}</h3>
                    <p>{pillar.summary}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. TRAINING COLOR-BLOCK SPREAD */}
      <section className="section section--compact" id="internships" aria-labelledby="training-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Campus &amp; Industry Immersion</span>
              <h2 className="section-title" id="training-heading">
                Internships, IPT &amp; hands-on campus drives.
              </h2>
            </div>
            <p className="section-sub">
              Structured studio programs built for university credit windows, semester breaks,
              and department-wide technical workshops.
            </p>
          </div>

          <div className="spread-grid">
            {/* Acid Mint: In-Plant Training (IPT) */}
            <article className="spread-block spread-block--mint">
              <div>
                <span className="spread-pill">
                  {iptProgram?.badge ?? '5-Day / 15-Day Campus Batches'}
                </span>
                <h3>In-Plant Training (IPT)</h3>
                <p>
                  {iptProgram?.summary ??
                    'Structured 5-day and 15-day In-Plant Training programs where students spend every day building working software modules.'}
                </p>
                <ul className="spread-list">
                  <li>5-Day Intensive</li>
                  <li>15-Day Extended</li>
                  <li>Daily Lab Deliverables</li>
                  <li>IPT Report Guidance</li>
                </ul>
              </div>
              <div>
                <Link href="/in-plant-training" className="btn btn-jet">
                  Explore IPT Schedule
                </Link>
              </div>
            </article>

            {/* Solar Marigold: Technical Internships */}
            <article className="spread-block spread-block--marigold">
              <div>
                <span className="spread-pill">
                  {internshipProgram?.badge ?? '4–8 Week Studio Sprints'}
                </span>
                <h3>Technical Internships</h3>
                <p>
                  {internshipProgram?.summary ??
                    'Structured engineering internships focused on verifiable Git contributions, code reviews, and real feature ownership.'}
                </p>
                <ul className="spread-list">
                  <li>Git PR Reviews</li>
                  <li>Full-Stack &amp; AI Tracks</li>
                  <li>Portfolio Artifact</li>
                </ul>
              </div>
              <div>
                <Link href="/internships" className="btn btn-jet">
                  View Internship Tracks
                </Link>
              </div>
            </article>

            {/* Crisp Jet: Campus Workshops & Industrial Training */}
            <article className="spread-block spread-block--jet">
              <div>
                <span className="spread-pill">
                  {workshopProgram?.badge ?? 'Weekend Clinics & Semester Credits'}
                </span>
                <h3>Campus Workshops &amp; Industrial Training</h3>
                <p>
                  Focused 1-day and 2-day hands-on build clinics for college departments and
                  weekend learners, alongside 6-week Industrial Training cohorts aligned to
                  university logbooks and review rubrics.
                </p>
                <ul className="spread-list">
                  <li>1 &amp; 2-Day Campus Bootcamps</li>
                  <li>6-Week Industrial Training</li>
                  <li>Pre-Tested Starter Repos</li>
                  <li>HoD &amp; Placement Cell Friendly</li>
                </ul>
              </div>

              <div className="spread-workshop-right">
                <p style={{ margin: 0, fontSize: '0.96rem' }}>
                  Planning a department symposium, placement prep bootcamp, or 6-week industrial
                  training batch? Pick a track to inspect formats and sample agendas.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <Link href="/workshops" className="btn btn-marigold">
                    Explore Workshops
                  </Link>
                  <Link href="/industrial-training" className="btn btn-outline-light">
                    Industrial Training
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 6. CONTEXTUAL STUDENT ENQUIRY STUDIO + FAQ */}
      <section
        className="section"
        id="enquire"
        ref={enquireSectionRef}
        aria-labelledby="enquire-heading"
      >
        <div className="container">
          <div className="enquire-shell">
            <div className="enquire-intro">
              <span className="section-eyebrow">Talk to a SYFA Mentor</span>
              <h2 id="enquire-heading">Tell us what you want to build.</h2>
              <p>
                Share your degree, timeline, or project idea. We will reply with a realistic scope,
                track outline, and batch schedule. No pushy sales calls.
              </p>

              <div className="provisional-card">
                <div className="provisional-title">
                  {STUDIO_CONFIG.brandName} Studio Desk (Provisional)
                </div>
                <div className="provisional-row">
                  <strong>Email:</strong> {STUDIO_CONFIG.email}
                </div>
                <div className="provisional-row">
                  <strong>Phone / WhatsApp:</strong> {STUDIO_CONFIG.phone}
                </div>
                <div className="provisional-row">
                  <strong>Hours:</strong> {STUDIO_CONFIG.studioHours}
                </div>
                <div className="provisional-row">
                  <strong>Location:</strong> {STUDIO_CONFIG.locationNotice}
                </div>
                <p className="provisional-note" style={{ margin: 0 }}>
                  {STUDIO_CONFIG.provisionalNotice}
                </p>
              </div>

              <div className="faq-list">
                <h3 className="faq-heading">Quick answers for students &amp; faculty</h3>
                {HOME_FAQS.map((faq) => (
                  <details key={faq.question} className="faq-item">
                    <summary>
                      <span>{faq.question}</span>
                      <svg
                        className="faq-chevron"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M6 9L12 15L18 9"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </summary>
                    <div className="faq-body">{faq.answer}</div>
                  </details>
                ))}
              </div>
            </div>

            <EnquiryForm
              initialType={enquiryType}
              initialTopic={enquiryTopic}
              onClearContext={handleClearEnquiryContext}
            />
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onEnquire={handleEnquireProject}
      />
    </>
  );
}

export default HomeClient;
