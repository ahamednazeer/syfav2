import type { Metadata } from 'next';
import { PROJECTS } from '@/data/projects';
import { COURSES } from '@/data/courses';
import { CourseArtwork, ProjectArtwork } from '@/components/artwork/ProjectArtwork';
import {
  PageHeroArtwork,
  type PageHeroArtworkVariant,
} from '@/components/artwork/PageHeroArtwork';

export const metadata: Metadata = {
  title: 'Artwork Verification Contact Sheet (Internal)',
  description:
    'Internal contact sheet displaying all SYFA Studio ProjectArtwork, CourseArtwork, and PageHeroArtwork SVG schematics side by side.',
  robots: {
    index: false,
    follow: false,
  },
};

const PAGE_HERO_VARIANTS: readonly {
  variant: PageHeroArtworkVariant;
  label: string;
  route: string;
}[] = [
  { variant: 'projects', label: 'Final-Year Projects Catalogue', route: '/projects' },
  { variant: 'courses', label: 'Practical Technical Courses', route: '/courses' },
  { variant: 'industrial', label: 'Industrial Training & Internships', route: '/industrial-training' },
  { variant: 'ipt', label: 'In-Plant Training & Workshops', route: '/in-plant-training' },
  { variant: 'about', label: 'About SYFA Studio', route: '/about' },
  { variant: 'contact', label: 'Contact & Enquiry Desk', route: '/contact' },
] as const;

export default function ContactSheetPage() {
  return (
    <div style={{ backgroundColor: '#FFFFFF', color: '#111318', paddingBlock: '3rem 5rem' }}>
      <div className="container">
        {/* Sheet Header */}
        <header
          style={{
            paddingBottom: '2rem',
            marginBottom: '3rem',
            borderBottom: '1px solid rgba(17, 19, 24, 0.12)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.25rem',
          }}
        >
          <div>
            <span
              style={{
                display: 'inline-flex',
                padding: '0.3rem 0.8rem',
                borderRadius: '9999px',
                backgroundColor: '#111318',
                color: '#FFFFFF',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                fontWeight: 600,
                letterSpacing: '0.05em',
                marginBottom: '0.75rem',
              }}
            >
              INTERNAL QA · NOINDEX · 24 VECTOR ARTWORKS
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.02 }}>
              SYFA Artwork Verification Contact Sheet
            </h1>
          </div>
          <p style={{ color: '#525763', maxWidth: '46ch', fontSize: '0.96rem' }}>
            Complete visual audit grid for all 10 Project Schematics, 8 Course Track Marks, and 6
            Interior Page Hero Schematics rendered on pure daylight surfaces.
          </p>
        </header>

        {/* 1. ProjectArtwork (10) */}
        <section aria-labelledby="sheet-projects" style={{ marginBottom: '4rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '1.5rem',
            }}
          >
            <h2 id="sheet-projects" style={{ fontSize: '1.65rem' }}>
              01 · ProjectArtwork ({PROJECTS.length})
            </h2>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: '#525763' }}>
              Aspect 16:10 · src/components/artwork/ProjectArtwork.tsx
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {PROJECTS.map((project, index) => (
              <figure
                key={project.slug}
                style={{
                  margin: 0,
                  padding: '1rem',
                  borderRadius: '20px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(17, 19, 24, 0.12)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                }}
              >
                <ProjectArtwork artworkKey={project.artworkKey} title={project.title} />
                <figcaption
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      color: '#525763',
                    }}
                  >
                    <span>
                      {String(index + 1).padStart(2, '0')} · {project.artworkKey}
                    </span>
                    <span>
                      {project.domain} · {project.theme}
                    </span>
                  </div>
                  <strong style={{ fontSize: '1rem', color: '#111318' }}>{project.title}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 2. CourseArtwork (8) */}
        <section aria-labelledby="sheet-courses" style={{ marginBottom: '4rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '1.5rem',
            }}
          >
            <h2 id="sheet-courses" style={{ fontSize: '1.65rem' }}>
              02 · CourseArtwork ({COURSES.length})
            </h2>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: '#525763' }}>
              Aspect 1:1 · src/components/artwork/ProjectArtwork.tsx
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {COURSES.map((course, index) => (
              <figure
                key={course.slug}
                style={{
                  margin: 0,
                  padding: '1rem',
                  borderRadius: '20px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(17, 19, 24, 0.12)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    backgroundColor: '#F7F6F2',
                    border: '1px solid rgba(17, 19, 24, 0.08)',
                    padding: '0.5rem',
                  }}
                >
                  <CourseArtwork artworkKey={course.artworkKey} title={course.title} />
                </div>
                <figcaption
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      color: '#525763',
                    }}
                  >
                    <span>
                      {String(index + 1).padStart(2, '0')} · {course.artworkKey}
                    </span>
                    <span>{course.theme}</span>
                  </div>
                  <strong style={{ fontSize: '0.96rem', color: '#111318' }}>{course.title}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 3. PageHeroArtwork (6) */}
        <section aria-labelledby="sheet-heroes">
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '1.5rem',
            }}
          >
            <h2 id="sheet-heroes" style={{ fontSize: '1.65rem' }}>
              03 · PageHeroArtwork ({PAGE_HERO_VARIANTS.length})
            </h2>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: '#525763' }}>
              Aspect 16:10 · src/components/artwork/PageHeroArtwork.tsx
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {PAGE_HERO_VARIANTS.map((item, index) => (
              <figure
                key={item.variant}
                style={{
                  margin: 0,
                  padding: '1rem',
                  borderRadius: '20px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(17, 19, 24, 0.12)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '16 / 10',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    backgroundColor: '#F7F6F2',
                  }}
                >
                  <PageHeroArtwork variant={item.variant} />
                </div>
                <figcaption
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      color: '#525763',
                    }}
                  >
                    <span>
                      {String(index + 1).padStart(2, '0')} · variant=&quot;{item.variant}&quot;
                    </span>
                    <span>{item.route}</span>
                  </div>
                  <strong style={{ fontSize: '1rem', color: '#111318' }}>{item.label}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
