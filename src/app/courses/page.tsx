import type { Metadata } from 'next';
import Link from 'next/link';
import { COURSES } from '@/data/courses';
import { PageHeroArtwork } from '@/components/artwork/PageHeroArtwork';
import CoursesCatalogueClient from '@/components/courses/CoursesCatalogueClient';

export const metadata: Metadata = {
  title: 'Practical Technical Courses',
  description:
    'Hands-on technical courses built around shipping real software. Explore Python & Django, MERN Full-Stack, Java & Spring Boot, Applied AI/ML, Cybersecurity, Cloud/DevOps, Mobile, and UI/UX tracks at SYFA Studio.',
  openGraph: {
    title: 'Practical Technical Courses | SYFA Studio',
    description:
      'Compare 8 hands-on engineering and product design tracks structured into 4 code-first sprints with real capstone builds.',
  },
};

export default function CoursesPage() {
  return (
    <>
      {/* Distinct Editorial Opener */}
      <section className="page-hero" aria-labelledby="courses-page-title">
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
                    <li aria-current="page">Courses</li>
                  </ol>
                </nav>

                <span className="page-hero-eyebrow">
                  SYFA Curriculum Studio · 8 Practical Tracks
                </span>

                <h1 id="courses-page-title" className="page-hero-title">
                  Hands-on technical courses built around shipping real software.
                </h1>

                <p className="page-hero-lead">
                  Every track is structured into four practical engineering sprints, moving from clean
                  fundamentals and Git discipline to a deployable capstone you can explain in interviews
                  and final-year vivas.
                </p>

                <p className="card-inline-meta" style={{ marginTop: '1.25rem' }}>
                  4 Code-First Sprints per Track · Capstone Git Repo · Schedules &amp; Fees Shared on Enquiry
                </p>
              </div>

              <div className="page-hero-visual">
                <PageHeroArtwork variant="courses" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Filter, Side-by-Side Comparison Strip & 8-Course Grid */}
      <CoursesCatalogueClient courses={COURSES} />

      {/* Guidance & Counselling CTA Band */}
      <section className="section section--compact" aria-labelledby="courses-help-heading">
        <div className="container">
          <div className="spread-block spread-block--jet">
            <div>
              <span className="spread-pill">Not Sure Which Track Fits?</span>
              <h2
                id="courses-help-heading"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', lineHeight: 1.04, marginBottom: '0.75rem' }}
              >
                Match your course track to your final-year project or target role.
              </h2>
              <p>
                Tell us your semester, current coding comfort, and whether you are pairing a course
                with a final-year project or internship. We will recommend the right starting sprint.
              </p>
            </div>

            <div className="spread-workshop-right">
              <p style={{ fontSize: '0.95rem', color: 'rgba(255, 255, 255, 0.86)' }}>
                Request a syllabus walkthrough, current cohort availability, or a short mentor
                counselling call.
              </p>
              <Link
                href="/contact?type=Practical+Technical+Course&topic=Course+Track+Recommendation"
                className="btn btn-marigold"
              >
                Request Course Guidance
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
