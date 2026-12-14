'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { CourseItem, PosterTheme } from '@/types/content';

interface CoursesCatalogueClientProps {
  courses: CourseItem[];
}

type CourseFilterCategory =
  | 'All Courses'
  | 'Full-Stack & Web'
  | 'Python & AI'
  | 'Java & Backend'
  | 'Security, Cloud & Design';

const FILTER_CATEGORIES: CourseFilterCategory[] = [
  'All Courses',
  'Full-Stack & Web',
  'Python & AI',
  'Java & Backend',
  'Security, Cloud & Design',
];

const MAX_COMPARE = 3;

function matchesCategory(course: CourseItem, category: CourseFilterCategory): boolean {
  if (category === 'All Courses') return true;

  switch (category) {
    case 'Full-Stack & Web':
      return course.slug === 'mern-full-stack-studio' || course.slug === 'mobile-app-engineering';
    case 'Python & AI':
      return course.slug === 'python-django-engineering' || course.slug === 'applied-ai-data-science';
    case 'Java & Backend':
      return course.slug === 'java-full-stack-systems' || course.slug === 'python-django-engineering';
    case 'Security, Cloud & Design':
      return (
        course.slug === 'cybersecurity-cloud-defense' ||
        course.slug === 'cloud-linux-devops' ||
        course.slug === 'ui-ux-product-design'
      );
    default:
      return true;
  }
}

function getCompareBadgeColor(theme: PosterTheme): { bg: string; ink: string } {
  switch (theme) {
    case 'ultramarine':
      return { bg: 'var(--p-ultramarine)', ink: 'var(--p-chalk)' };
    case 'mint':
      return { bg: 'var(--p-mint)', ink: 'var(--p-jet)' };
    case 'marigold':
      return { bg: 'var(--p-marigold)', ink: 'var(--p-jet)' };
    case 'coral':
      return { bg: 'var(--p-coral)', ink: 'var(--p-jet)' };
    case 'iris':
      return { bg: 'var(--p-iris)', ink: 'var(--p-chalk)' };
    case 'jet':
    default:
      return { bg: 'var(--p-jet)', ink: 'var(--p-chalk)' };
  }
}

export default function CoursesCatalogueClient({ courses }: CoursesCatalogueClientProps) {
  const [activeCategory, setActiveCategory] = useState<CourseFilterCategory>('All Courses');
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [statusAnnouncement, setStatusAnnouncement] = useState<string>('');

  const filteredCourses = useMemo(
    () => courses.filter((course) => matchesCategory(course, activeCategory)),
    [courses, activeCategory]
  );

  const selectedCourses = useMemo(
    () =>
      selectedSlugs
        .map((slug) => courses.find((course) => course.slug === slug))
        .filter((course): course is CourseItem => Boolean(course)),
    [courses, selectedSlugs]
  );

  const isCompareFull = selectedSlugs.length >= MAX_COMPARE;

  function handleCategoryChange(category: CourseFilterCategory) {
    setActiveCategory(category);
    const nextCount = courses.filter((c) => matchesCategory(c, category)).length;
    setStatusAnnouncement(
      `Filtered by ${category}. Showing ${nextCount} of ${courses.length} courses.`
    );
  }

  function handleToggleCompare(course: CourseItem) {
    setSelectedSlugs((prev) => {
      if (prev.includes(course.slug)) {
        const next = prev.filter((slug) => slug !== course.slug);
        setStatusAnnouncement(
          `Removed ${course.shortTitle} from comparison. ${next.length} of ${MAX_COMPARE} selected.`
        );
        return next;
      }

      if (prev.length >= MAX_COMPARE) {
        setStatusAnnouncement(
          `Comparison limit reached (${MAX_COMPARE} courses max). Remove a course to add ${course.shortTitle}.`
        );
        return prev;
      }

      const next = [...prev, course.slug];
      setStatusAnnouncement(
        `Added ${course.shortTitle} to comparison. ${next.length} of ${MAX_COMPARE} selected.`
      );
      return next;
    });
  }

  function handleClearComparison() {
    setSelectedSlugs([]);
    setStatusAnnouncement('Cleared course comparison selection.');
  }

  return (
    <section className="section section--compact" aria-labelledby="catalogue-heading">
      <div className="container">
        <h2 id="catalogue-heading" className="sr-only">
          Interactive Course Catalogue and Comparison Tool
        </h2>

        {/* Screen-reader live region for filter & comparison updates */}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {statusAnnouncement}
        </p>

        {/* Interactive Category Filter + Selection Counter */}
        <div className="facet-bar">
          <div className="facet-top-row">
            <div className="facet-group" role="group" aria-label="Filter courses by track">
              <span className="facet-label">Track</span>
              <div className="facet-pills">
                {FILTER_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      className="filter-pill"
                      aria-pressed={isActive}
                      onClick={() => handleCategoryChange(category)}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="facet-status-row" aria-live="polite">
              <span className="facet-count">
                Showing {filteredCourses.length} of {courses.length} courses
              </span>
              {activeCategory !== 'All Courses' && (
                <button
                  type="button"
                  className="facet-reset"
                  onClick={() => handleCategoryChange('All Courses')}
                >
                  Show All
                </button>
              )}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              paddingTop: '0.85rem',
              borderTop: '1px solid var(--border-hairline)',
            }}
          >
            <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
              <strong style={{ color: 'var(--ink-primary)' }}>Side-by-side comparison:</strong>{' '}
              {selectedSlugs.length} of {MAX_COMPARE} tracks selected.
            </p>

            {selectedSlugs.length > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                <a
                  href="#comparison-studio"
                  className="btn btn-jet"
                  style={{ minHeight: '44px', padding: '0.45rem 1.05rem', fontSize: '0.88rem' }}
                >
                  Jump to Comparison ({selectedSlugs.length})
                </a>
                <button
                  type="button"
                  className="facet-reset"
                  onClick={handleClearComparison}
                >
                  Clear comparison
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Tactile Side-by-Side Comparison Studio Strip */}
        {selectedCourses.length > 0 && (
          <div
            id="comparison-studio"
            className="compare-strip"
            style={{ marginBottom: '2.5rem' }}
            aria-label="Side-by-side course comparison"
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div>
                <span className="section-eyebrow" style={{ marginBottom: '0.5rem' }}>
                  Comparison Studio · {selectedCourses.length} of {MAX_COMPARE} selected
                </span>
                <h3 style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.15rem)', lineHeight: 1.04 }}>
                  Compare capstones, tools &amp; prerequisites side by side
                </h3>
              </div>

              <button
                type="button"
                className="facet-reset"
                onClick={handleClearComparison}
              >
                Clear comparison
              </button>
            </div>

            <div className="compare-grid">
              {selectedCourses.map((course, idx) => {
                const badge = getCompareBadgeColor(course.theme);
                const enquireHref = `/contact?type=Practical+Technical+Course&topic=${encodeURIComponent(
                  course.title
                )}`;

                return (
                  <article
                    key={course.slug}
                    className={`compare-card${idx === 0 ? ' compare-card--highlight' : ''}`}
                  >
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.6rem',
                          marginBottom: '0.9rem',
                        }}
                      >
                        <span
                          style={{
                            display: 'inline-flex',
                            padding: '0.3rem 0.78rem',
                            borderRadius: 'var(--radius-pill)',
                            backgroundColor: badge.bg,
                            color: badge.ink,
                            fontSize: '0.8rem',
                            fontWeight: 700,
                          }}
                        >
                          {course.shortTitle}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleToggleCompare(course)}
                          aria-label={`Remove ${course.title} from comparison`}
                          style={{
                            minHeight: '44px',
                            minWidth: '44px',
                            padding: '0.25rem 0.75rem',
                            borderRadius: 'var(--radius-pill)',
                            border: '1px solid var(--border-strong)',
                            backgroundColor: 'var(--p-alabaster)',
                            color: 'var(--ink-primary)',
                            fontSize: '0.82rem',
                            fontWeight: 700,
                          }}
                        >
                          Remove
                        </button>
                      </div>

                      <h4 style={{ fontSize: '1.25rem', lineHeight: 1.15, marginBottom: '1rem' }}>
                        {course.title}
                      </h4>

                      <ul className="compare-meta-list">
                        <li>
                          <strong>Capstone Build</strong>
                          <span style={{ textAlign: 'right', fontWeight: 600 }}>
                            {course.capstoneTitle}
                          </span>
                        </li>
                        <li>
                          <strong>Difficulty</strong>
                          <span style={{ textAlign: 'right', fontWeight: 600 }}>
                            {course.difficulty}
                          </span>
                        </li>
                        <li>
                          <strong>Core Tools</strong>
                          <span style={{ textAlign: 'right' }}>
                            {course.tools.slice(0, 5).join(', ')}
                          </span>
                        </li>
                        <li>
                          <strong>Prerequisites</strong>
                          <span style={{ textAlign: 'right' }}>{course.prerequisites[0]}</span>
                        </li>
                        <li style={{ borderBottom: 0, paddingBottom: 0 }}>
                          <strong>Ideal Audience</strong>
                          <span style={{ textAlign: 'right' }}>{course.idealFor}</span>
                        </li>
                      </ul>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                      <Link
                        href={`/courses/${course.slug}`}
                        className="btn btn-jet"
                        style={{ flex: '1 1 130px', minHeight: '44px', padding: '0.55rem 1rem', fontSize: '0.9rem' }}
                      >
                        View Syllabus
                      </Link>
                      <Link
                        href={enquireHref}
                        className="btn btn-outline"
                        style={{ flex: '1 1 110px', minHeight: '44px', padding: '0.55rem 1rem', fontSize: '0.9rem' }}
                      >
                        Enquire
                      </Link>
                    </div>
                  </article>
                );
              })}

              {/* Helpful empty slot hint when 1 or 2 courses are selected */}
              {selectedCourses.length < MAX_COMPARE && (
                <div
                  className="compare-card"
                  style={{
                    borderStyle: 'dashed',
                    backgroundColor: 'rgba(255, 255, 255, 0.55)',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    minHeight: '220px',
                  }}
                >
                  <p style={{ fontWeight: 700, fontSize: '1.02rem', color: 'var(--ink-primary)' }}>
                    Add {MAX_COMPARE - selectedCourses.length} more{' '}
                    {MAX_COMPARE - selectedCourses.length === 1 ? 'course' : 'courses'}
                  </p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', maxWidth: '26ch' }}>
                    Click &ldquo;Compare&rdquo; on any track card below to inspect capstones and
                    tools side by side.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Full 8-Course Collectible Grid */}
        <div className="poster-grid">
          {filteredCourses.map((course) => {
            const isSelected = selectedSlugs.includes(course.slug);
            const disableCompare = isCompareFull && !isSelected;

            const compareBtnStyle = isSelected
              ? {
                  backgroundColor: '#111318',
                  color: '#FFFFFF',
                  borderColor: '#111318',
                }
              : {
                  backgroundColor: '#F7F6F2',
                  color: '#111318',
                  borderColor: 'rgba(17, 19, 24, 0.16)',
                  opacity: disableCompare ? 0.52 : 1,
                };

            return (
              <article
                key={course.slug}
                className={`poster-card poster-card--half poster--${course.theme}`}
              >
                {/* Discipline Header Row */}
                <div className="poster-top">
                  <span className="poster-pill">
                    {course.trackLabel} · {course.difficulty}
                  </span>

                  <button
                    type="button"
                    className="compare-btn"
                    aria-pressed={isSelected}
                    disabled={disableCompare}
                    onClick={() => handleToggleCompare(course)}
                    title={
                      disableCompare
                        ? `Maximum ${MAX_COMPARE} courses selected. Deselect one to compare this track.`
                        : isSelected
                          ? `Remove ${course.shortTitle} from comparison`
                          : `Add ${course.shortTitle} to comparison`
                    }
                    style={{
                      minHeight: '44px',
                      padding: '0.42rem 0.95rem',
                      borderRadius: 'var(--radius-pill)',
                      border: '1px solid',
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      cursor: disableCompare ? 'not-allowed' : 'pointer',
                      flexShrink: 0,
                      ...compareBtnStyle,
                    }}
                  >
                    <span aria-hidden="true">{isSelected ? '✓' : '+'}</span>
                    <span>{isSelected ? 'Comparing' : 'Compare'}</span>
                  </button>
                </div>

                {/* Course Headline & Summary */}
                <div className="poster-copy">
                  <h3 className="poster-title">{course.title}</h3>
                  <p className="poster-hook">{course.headline}</p>
                </div>

                {/* Capstone Editorial Row (hairline top, zero nested box) */}
                <div className="course-capstone-row">
                  <span className="course-capstone-label">Capstone Project You Ship</span>
                  <p className="course-capstone-title">{course.capstoneTitle}</p>
                </div>

                {/* Tools & Actions Footer */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <span
                    className="card-inline-meta"
                    aria-label={`Core tools for ${course.title}`}
                  >
                    {course.tools.slice(0, 4).join(' · ')}
                  </span>

                  <div className="poster-footer-row">
                    <Link
                      href={`/courses/${course.slug}`}
                      className="btn btn-jet"
                      style={{ minHeight: '46px', padding: '0.58rem 1.25rem', fontSize: '0.94rem' }}
                    >
                      <span>Explore Course</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>

                    <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#525763' }}>
                      4 Sprints · Schedule on enquiry
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
