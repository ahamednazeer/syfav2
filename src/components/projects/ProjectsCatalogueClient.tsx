'use client';

import Link from 'next/link';
import { useId, useMemo, useState } from 'react';
import { PROJECTS } from '@/data/projects';
import type {
  AcademicLevel,
  DifficultyLevel,
  ProjectDomain,
  ProjectItem,
} from '@/types/content';
import { ProjectArtwork } from '@/components/artwork/ProjectArtwork';
import { PageHeroArtwork } from '@/components/artwork/PageHeroArtwork';
import { ProjectModal } from '@/components/projects/ProjectModal';

const DOMAIN_OPTIONS: readonly ('All' | ProjectDomain)[] = [
  'All',
  'AI & ML',
  'Full-Stack',
  'Python',
  'Java',
  'Cybersecurity',
  'IoT & Cloud',
] as const;

const DEGREE_OPTIONS: readonly ('All Degrees' | AcademicLevel)[] = [
  'All Degrees',
  'B.E. / B.Tech',
  'MCA / BCA',
  'Diploma',
] as const;

const DIFFICULTY_OPTIONS: readonly ('All Levels' | DifficultyLevel)[] = [
  'All Levels',
  'Foundational',
  'Intermediate',
  'Advanced',
] as const;

function getCatalogueGridClass(index: number, isUnfiltered: boolean): string {
  if (!isUnfiltered) {
    return 'poster-card--half';
  }
  const mod = index % 5;
  if (mod === 0) return 'poster-card--featured';
  if (mod === 1) return 'poster-card--companion';
  return ''; // span 4 (3 cards in the row)
}

export function ProjectsCatalogueClient() {
  const searchId = useId();
  const [selectedDomain, setSelectedDomain] = useState<'All' | ProjectDomain>('All');
  const [selectedDegree, setSelectedDegree] = useState<'All Degrees' | AcademicLevel>(
    'All Degrees'
  );
  const [selectedDifficulty, setSelectedDifficulty] = useState<
    'All Levels' | DifficultyLevel
  >('All Levels');
  const [query, setQuery] = useState<string>('');
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const hasActiveFilters =
    selectedDomain !== 'All' ||
    selectedDegree !== 'All Degrees' ||
    selectedDifficulty !== 'All Levels' ||
    query.trim().length > 0;

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return PROJECTS.filter((project) => {
      const matchesDomain =
        selectedDomain === 'All' ||
        project.domain === selectedDomain ||
        project.categories.includes(selectedDomain);

      const matchesDegree =
        selectedDegree === 'All Degrees' || project.degrees.includes(selectedDegree);

      const matchesDifficulty =
        selectedDifficulty === 'All Levels' || project.difficulty === selectedDifficulty;

      const matchesQuery =
        normalizedQuery.length === 0 ||
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.hook.toLowerCase().includes(normalizedQuery) ||
        project.shortTag.toLowerCase().includes(normalizedQuery) ||
        project.stack.some((tech) => tech.toLowerCase().includes(normalizedQuery)) ||
        project.modules.some((mod) => mod.toLowerCase().includes(normalizedQuery));

      return matchesDomain && matchesDegree && matchesDifficulty && matchesQuery;
    });
  }, [selectedDomain, selectedDegree, selectedDifficulty, query]);

  function handleResetFilters() {
    setSelectedDomain('All');
    setSelectedDegree('All Degrees');
    setSelectedDifficulty('All Levels');
    setQuery('');
  }

  return (
    <>
      {/* 1. Gallery-Studio Hero Opener */}
      <section className="page-hero" aria-labelledby="catalogue-heading">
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
                    <li aria-current="page">Final-Year Projects</li>
                  </ol>
                </nav>

                <span className="page-hero-eyebrow">
                  Sample Project Catalogue · 10 Studio Builds
                </span>
                <h1 className="page-hero-title" id="catalogue-heading">
                  Final-Year CS &amp; IT Projects
                </h1>
                <p className="page-hero-lead">
                  Explore 10 sample student builds across AI &amp; ML, Full-Stack, Python, Java,
                  Cybersecurity, and IoT &amp; Cloud. Preview any project here or open its full
                  architecture blueprint. Every scope is tailored to your university syllabus.
                </p>

                <p className="page-hero-meta card-inline-meta">
                  Zeroth to Final Viva · Line-by-Line Code Reviews · Solo &amp; 2–4 Student Teams
                </p>
              </div>

              <div className="page-hero-visual">
                <PageHeroArtwork variant="projects" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Multi-Facet Filter Studio + Poster Wall */}
      <section className="section section--compact" aria-label="Project catalogue explorer">
        <div className="container">
          <div className="facet-bar">
            <div className="facet-top-row">
              <label htmlFor={searchId} className="sr-only">
                Search projects by title, tech stack, or module
              </label>
              <input
                id={searchId}
                type="search"
                className="facet-search"
                placeholder="Search title or stack (e.g. FastAPI, React)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />

              <div className="facet-status-row">
                <span className="facet-count" role="status" aria-live="polite">
                  Showing {filteredProjects.length} of {PROJECTS.length} sample{' '}
                  {filteredProjects.length === 1 ? 'project' : 'projects'}
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    className="facet-reset"
                    onClick={handleResetFilters}
                  >
                    Reset all filters
                  </button>
                )}
              </div>
            </div>

            <div className="facet-groups">
              {/* Domain Facet */}
              <div className="facet-group" role="group" aria-label="Filter by domain">
                <span className="facet-label">Domain</span>
                <div className="facet-pills">
                  {DOMAIN_OPTIONS.map((domain) => (
                    <button
                      key={domain}
                      type="button"
                      className="filter-pill"
                      aria-pressed={selectedDomain === domain}
                      onClick={() => setSelectedDomain(domain)}
                    >
                      {domain}
                    </button>
                  ))}
                </div>
              </div>

              {/* Academic Level Facet */}
              <div className="facet-group" role="group" aria-label="Filter by academic level">
                <span className="facet-label">Degree</span>
                <div className="facet-pills">
                  {DEGREE_OPTIONS.map((degree) => (
                    <button
                      key={degree}
                      type="button"
                      className="filter-pill"
                      aria-pressed={selectedDegree === degree}
                      onClick={() => setSelectedDegree(degree)}
                    >
                      {degree}
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty Facet */}
              <div className="facet-group" role="group" aria-label="Filter by difficulty">
                <span className="facet-label">Difficulty</span>
                <div className="facet-pills">
                  {DIFFICULTY_OPTIONS.map((level) => (
                    <button
                      key={level}
                      type="button"
                      className="filter-pill"
                      aria-pressed={selectedDifficulty === level}
                      onClick={() => setSelectedDifficulty(level)}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="poster-grid">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => (
                <article
                  key={project.slug}
                  className={`poster-card poster--${project.theme} ${getCatalogueGridClass(
                    index,
                    !hasActiveFilters
                  )}`}
                >
                  <div className="poster-top">
                    <span className="poster-pill">{project.shortTag}</span>
                    <button
                      type="button"
                      className="poster-inspect-cue"
                      onClick={() => setActiveModalProject(project)}
                      aria-label={`Quick preview ${project.title}`}
                      title="Quick preview"
                      style={{ border: 0, color: 'inherit' }}
                    >
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                        <path
                          d="M5 13L13 5M13 5H7M13 5V11"
                          stroke="currentColor"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveModalProject(project)}
                    aria-label={`Open quick preview modal for ${project.title}`}
                    style={{
                      border: 0,
                      padding: 0,
                      background: 'transparent',
                      width: '100%',
                      textAlign: 'left',
                      color: 'inherit',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1.15rem',
                    }}
                  >
                    <ProjectArtwork artworkKey={project.artworkKey} title={project.title} />

                    <div className="poster-copy">
                      <h2 className="poster-title">{project.title}</h2>
                      <p className="poster-hook">{project.hook}</p>
                    </div>
                  </button>

                  <div className="poster-footer-row">
                    <span className="card-inline-meta">
                      {project.difficulty} · {project.degrees.join(', ')}
                    </span>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <button
                        type="button"
                        onClick={() => setActiveModalProject(project)}
                        className="btn btn-outline"
                        style={{
                          minHeight: '44px',
                          padding: '0.45rem 1rem',
                          fontSize: '0.88rem',
                          backgroundColor: '#FFFFFF',
                          color: '#111318',
                          border: '1px solid rgba(17, 19, 24, 0.18)',
                        }}
                      >
                        Quick Preview
                      </button>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="btn btn-jet"
                        style={{
                          minHeight: '44px',
                          padding: '0.45rem 1rem',
                          fontSize: '0.88rem',
                        }}
                      >
                        Full Blueprint
                      </Link>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="poster-empty">
                <h2>No projects match your current filters</h2>
                <p style={{ maxWidth: '46ch', color: 'var(--ink-secondary)' }}>
                  Try broadening your domain, degree, or difficulty filter, or reach out with a
                  custom problem statement from your department guide.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <button
                    type="button"
                    className="btn btn-jet"
                    onClick={handleResetFilters}
                  >
                    Reset all filters
                  </button>
                  <Link
                    href="/contact?type=Final-Year+Project"
                    className="btn btn-outline"
                  >
                    Propose a custom project
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Custom Scope Callout */}
      <section className="section section--compact" aria-labelledby="custom-scope-heading">
        <div className="container">
          <div className="spread-block spread-block--jet">
            <div>
              <span className="spread-pill">Syllabus-Aligned Custom Builds</span>
              <h2
                id="custom-scope-heading"
                style={{
                  fontSize: 'clamp(1.7rem, 2.9vw, 2.35rem)',
                  lineHeight: 1.04,
                  marginBottom: '0.75rem',
                }}
              >
                Need a custom topic approved by your college guide?
              </h2>
              <p>
                These catalogue builds are demonstration blueprints. Bring your own IEEE paper,
                problem statement, or department rubric and we will architect a clean, defensible
                build with you.
              </p>
            </div>
            <div className="spread-workshop-right">
              <p style={{ margin: 0, fontSize: '0.96rem' }}>
                Tell us your degree, team size, and Zeroth Review deadline to get a structured
                project plan.
              </p>
              <Link
                href="/contact?type=Final-Year+Project&topic=Custom+Project+Scope"
                className="btn btn-marigold"
              >
                Discuss a Custom Scope
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </>
  );
}

export default ProjectsCatalogueClient;
