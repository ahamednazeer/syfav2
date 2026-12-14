'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import type { ProjectItem } from '@/types/content';
import { ProjectArtwork } from '@/components/artwork/ProjectArtwork';
import { ReviewLifecycleRail } from '@/components/projects/ReviewLifecycle';

export interface ProjectDetailClientProps {
  project: ProjectItem;
  related: ProjectItem[];
}

export function ProjectDetailClient({ project, related }: ProjectDetailClientProps) {
  const [activeNodeIndex, setActiveNodeIndex] = useState<number>(0);
  const nodeButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeNode =
    project.architectureNodes[activeNodeIndex] ?? project.architectureNodes[0];

  const isLightHero =
    project.theme === 'mint' ||
    project.theme === 'marigold' ||
    project.theme === 'coral';

  const discussHref = `/contact?type=${encodeURIComponent(
    'Final-Year Project'
  )}&topic=${encodeURIComponent(project.title)}`;

  function handleNodeKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    const total = project.architectureNodes.length;
    let nextIndex = index;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % total;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveNodeIndex(nextIndex);
    nodeButtonRefs.current[nextIndex]?.focus();
  }

  return (
    <>
      {/* 1. Color-Blocked Sculptural Hero Header */}
      <section className="page-hero" aria-labelledby="project-detail-title">
        <div className="container">
          <div
            className={`page-hero-shell page-hero--${project.theme}`}
            data-theme={project.theme}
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
                  <Link href="/projects">Projects</Link>
                </li>
                <li className="breadcrumb-sep" aria-hidden="true">
                  /
                </li>
                <li aria-current="page">{project.title}</li>
              </ol>
            </nav>

            <div className="detail-hero-grid">
              <div>
                <span className="page-hero-eyebrow">
                  {project.shortTag} · {project.difficulty}
                </span>
                <h1 className="page-hero-title" id="project-detail-title">
                  {project.title}
                </h1>
                <p className="page-hero-lead">{project.hook}</p>

                <div className="page-hero-meta">
                  <span className="page-hero-chip">{project.difficulty}</span>
                  {project.degrees.map((degree) => (
                    <span key={degree} className="page-hero-chip">
                      {degree}
                    </span>
                  ))}
                  <span className="page-hero-chip">Syllabus Customizable</span>
                </div>

                <div className="page-hero-actions">
                  <Link
                    href={discussHref}
                    className={isLightHero ? 'btn btn-jet' : 'btn btn-marigold'}
                  >
                    Discuss This Project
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
                  <a
                    href="#architecture"
                    className={isLightHero ? 'btn btn-chalk' : 'btn btn-outline-light'}
                  >
                    Inspect Architecture
                  </a>
                </div>
              </div>

              <div className="detail-art-frame">
                <ProjectArtwork artworkKey={project.artworkKey} title={project.title} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Problem, Proposed Solution, Viva Edge & Live Demo Highlights */}
      <section className="section section--compact" aria-labelledby="overview-heading">
        <div className="container">
          <div className="detail-section-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              <div>
                <span className="section-eyebrow">Project Brief</span>
                <h2
                  id="overview-heading"
                  style={{
                    fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
                    lineHeight: 1.05,
                    marginBottom: '0.85rem',
                  }}
                >
                  From real problem statement to working live demo.
                </h2>
                <p style={{ color: 'var(--ink-secondary)', fontSize: '1.04rem', lineHeight: 1.65 }}>
                  {project.overview}
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '1.15rem',
                }}
              >
                <div className="value-card">
                  <span className="section-eyebrow" style={{ width: 'fit-content', marginBottom: 0 }}>
                    Problem Statement
                  </span>
                  <h3 style={{ fontSize: '1.25rem', lineHeight: 1.15 }}>
                    What breaks in the real world
                  </h3>
                  <p style={{ color: 'var(--ink-secondary)', fontSize: '0.96rem' }}>
                    {project.problemStatement}
                  </p>
                </div>

                <div className="value-card">
                  <span className="section-eyebrow" style={{ width: 'fit-content', marginBottom: 0 }}>
                    Proposed Solution
                  </span>
                  <h3 style={{ fontSize: '1.25rem', lineHeight: 1.15 }}>
                    What your team engineers
                  </h3>
                  <p style={{ color: 'var(--ink-secondary)', fontSize: '0.96rem' }}>
                    {project.proposedSolution}
                  </p>
                </div>
              </div>

              <div
                className="value-card"
                style={{ backgroundColor: 'var(--p-chalk)', borderColor: 'var(--border-strong)' }}
              >
                <h3 style={{ fontSize: '1.35rem', lineHeight: 1.15 }}>
                  Live Demo Highlights (What Examiners See)
                </h3>
                <ul className="detail-checklist">
                  {project.demoHighlights.map((highlight) => (
                    <li key={highlight}>
                      <span className="detail-checklist-dot" aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Sidebar: Viva Edge + Tech Stack + Prerequisites */}
            <aside className="detail-sidebar-card" aria-label="Technical specifications">
              <div className="arch-viva-callout">
                <h4>Why this stands out in viva</h4>
                <p>{project.whyVivaStandsOut}</p>
              </div>

              <div>
                <h3 style={{ fontSize: '1.12rem', marginBottom: '0.55rem' }}>
                  Core Tech Stack
                </h3>
                <ul className="pill-list">
                  {project.stack.map((tech) => (
                    <li key={tech} className="mono-spec">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 style={{ fontSize: '1.12rem', marginBottom: '0.65rem' }}>
                  Helpful Prerequisites
                </h3>
                <ul className="detail-checklist">
                  {project.prerequisites.map((prereq) => (
                    <li key={prereq}>
                      <span className="detail-checklist-dot" aria-hidden="true" />
                      <span>{prereq}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  paddingTop: '0.85rem',
                  borderTop: '1px solid var(--border-hairline)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                }}
              >
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                  Representative demonstration offering. Scope, datasets, and modules are adapted
                  to your college syllabus during onboarding.
                </p>
                <Link href={discussHref} className="btn btn-ultramarine">
                  Enquire About This Blueprint
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. Interactive System Architecture Node Explorer */}
      <section
        className="section section--alabaster"
        id="architecture"
        aria-labelledby="architecture-heading"
      >
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Interactive System Architecture</span>
              <h2 className="section-title" id="architecture-heading">
                Inspect every layer before you write line one.
              </h2>
            </div>
            <p className="section-sub">
              Select any of the 4 system nodes below to inspect its layer, what your team actually
              codes, and a real external examiner viva question to prepare for.
            </p>
          </div>

          <div className="arch-explorer">
            <div
              className="arch-nodes-grid"
              role="group"
              aria-label="System architecture nodes"
            >
              {project.architectureNodes.map((node, index) => {
                const isSelected = index === activeNodeIndex;
                return (
                  <button
                    key={node.id}
                    ref={(el) => {
                      nodeButtonRefs.current[index] = el;
                    }}
                    type="button"
                    className="arch-node-btn"
                    aria-pressed={isSelected}
                    onClick={() => setActiveNodeIndex(index)}
                    onKeyDown={(e) => handleNodeKeyDown(e, index)}
                  >
                    <div>
                      <span className="arch-node-layer">{node.layer}</span>
                      <span className="arch-node-title">{node.label}</span>
                    </div>
                    <span className="arch-node-index">0{index + 1}</span>
                  </button>
                );
              })}
            </div>

            {activeNode && (
              <div
                className="arch-inspector"
                style={{ backgroundColor: 'var(--p-chalk)' }}
                role="region"
                aria-live="polite"
                aria-label="Selected architecture node details"
              >
                <span className="arch-inspector-layer">
                  0{activeNodeIndex + 1} · {activeNode.layer}
                </span>
                <h3 className="arch-inspector-title">{activeNode.label}</h3>
                <p style={{ color: 'var(--ink-secondary)', fontSize: '1rem', lineHeight: 1.6 }}>
                  {activeNode.summary}
                </p>

                <div className="arch-inspector-grid">
                  <div
                    className="arch-inspector-box"
                    style={{ backgroundColor: 'var(--p-alabaster)' }}
                  >
                    <h4>What You Build in Code</h4>
                    <p>{activeNode.studentBuilds}</p>
                  </div>

                  <div
                    className="arch-inspector-box"
                    style={{ backgroundColor: 'var(--p-alabaster)' }}
                  >
                    <h4>Layer Responsibility</h4>
                    <p>
                      <span className="mono-spec" style={{ fontWeight: 700 }}>
                        {activeNode.layer}
                      </span>{' '}
                      layer, integrated and tested with your mentor across weekly code reviews.
                    </p>
                  </div>
                </div>

                <div className="arch-viva-callout">
                  <h4>External Viva Examiner Question</h4>
                  <p>“{activeNode.vivaQuestion}”</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Major Student Modules */}
      <section className="section section--compact" aria-labelledby="modules-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Module Breakdown</span>
              <h2 className="section-title" id="modules-heading">
                Core engineering modules in this build.
              </h2>
            </div>
            <p className="section-sub">
              Cleanly separated responsibilities make it straightforward to divide work fairly
              across 2–4 team members without blocking each other.
            </p>
          </div>

          <div className="values-grid">
            {project.modules.map((mod, idx) => (
              <article key={mod} className="value-card">
                <span
                  className="mono-spec"
                  style={{
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    color: 'var(--p-ultramarine)',
                  }}
                >
                  MODULE 0{idx + 1}
                </span>
                <h3 style={{ fontSize: '1.22rem', lineHeight: 1.2 }}>{mod}</h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                  Scoped, coded, and peer-reviewed as part of your Git repository with clear
                  documentation for review panels.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. University Review Lifecycle */}
      <section className="section" aria-labelledby="reviews-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">University Review Lifecycle</span>
              <h2 className="section-title" id="reviews-heading">
                Built for Zeroth Review through Final Viva.
              </h2>
            </div>
            <p className="section-sub">
              Every milestone maps directly to how B.E./B.Tech, MCA/BCA, and Diploma project
              evaluation panels grade progress.
            </p>
          </div>

          <ReviewLifecycleRail stages={project.reviewStages} />
        </div>
      </section>

      {/* 6. Related Projects Strip */}
      {related.length > 0 && (
        <section
          className="section section--compact section--alabaster"
          aria-labelledby="related-heading"
        >
          <div className="container">
            <div className="section-head">
              <div>
                <span className="section-eyebrow">Keep Exploring</span>
                <h2 className="section-title" id="related-heading">
                  Related student blueprints.
                </h2>
              </div>
              <Link href="/projects" className="btn btn-outline">
                View all 10 projects
              </Link>
            </div>

            <div className="poster-grid">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className={`poster-card poster--${item.theme}`}
                >
                  <div className="poster-top">
                    <span className="poster-pill">{item.shortTag}</span>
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

                  <ProjectArtwork artworkKey={item.artworkKey} title={item.title} compact />

                  <div className="poster-copy">
                    <h3 className="poster-title">{item.title}</h3>
                    <p className="poster-hook">{item.hook}</p>
                    <div className="poster-meta-chips">
                      <span className="poster-meta-chip">{item.difficulty}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Prominent Pre-Filled Enquiry CTA */}
      <section className="section section--compact" aria-labelledby="project-cta-heading">
        <div className="container">
          <div className="spread-block spread-block--jet">
            <div>
              <span className="spread-pill">Ready to Scope This Build?</span>
              <h2
                id="project-cta-heading"
                style={{
                  fontSize: 'clamp(1.7rem, 2.9vw, 2.35rem)',
                  lineHeight: 1.04,
                  marginBottom: '0.75rem',
                }}
              >
                Build {project.title} with a SYFA mentor.
              </h2>
              <p>
                We’ll tailor the dataset, module split, and review timeline to your team size and
                college syllabus. Schedules and mentorship details are shared transparently on
                enquiry.
              </p>
            </div>
            <div className="spread-workshop-right">
              <p style={{ margin: 0, fontSize: '0.96rem' }}>
                Your enquiry will automatically pre-fill <strong>{project.title}</strong> as your
                selected project interest.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <Link href={discussHref} className="btn btn-marigold">
                  Discuss This Project
                </Link>
                <Link href="/projects" className="btn btn-outline-light">
                  Back to Catalogue
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProjectDetailClient;
