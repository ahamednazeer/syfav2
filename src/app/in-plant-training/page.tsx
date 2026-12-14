import type { Metadata } from 'next';
import Link from 'next/link';
import IptScheduleClient from '@/components/training/IptScheduleClient';
import { PageHeroArtwork } from '@/components/artwork/PageHeroArtwork';
import { TRAINING_PROGRAMS } from '@/data/programs';

export const metadata: Metadata = {
  title: 'In-Plant Training (IPT)',
  description:
    'Hands-on 5-day and 15-day In-Plant Training (IPT) tailored for college semester-break calendars. Explore day-by-day lab sessions, mini-prototype deliverables, and IPT documentation support.',
};

const IPT_TRACKS = [
  'Web Full-Stack (React & Node)',
  'Python & Applied AI',
  'Java Backend & REST APIs',
  'Cybersecurity & Linux Labs',
] as const;

export default function InPlantTrainingPage() {
  const program = TRAINING_PROGRAMS.find((p) => p.id === 'in-plant-training')!;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-shell page-hero--mint">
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
                    <li aria-current="page">In-Plant Training (IPT)</li>
                  </ol>
                </nav>

                <span className="page-hero-eyebrow">{program.badge}</span>
                <h1 className="page-hero-title">
                  Semester-break In-Plant Training where every single day ships code.
                </h1>
                <p className="page-hero-lead">{program.summary}</p>

                <div className="page-hero-meta" aria-label="IPT details">
                  <span className="page-hero-chip">{program.duration}</span>
                  <span className="page-hero-chip">Individual &amp; Department Batches</span>
                  <span className="page-hero-chip">Live Mini-Prototype Demo</span>
                </div>

                <div className="page-hero-actions">
                  <Link
                    href="/contact?type=In-Plant+Training+(IPT)&topic=College+In-Plant+Training+Batch"
                    className="btn btn-jet"
                  >
                    Plan an IPT Batch
                  </Link>
                  <Link href="#ipt-schedule-explorer" className="btn btn-outline">
                    Compare 5-Day vs. 15-Day Schedule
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

      <section
        id="ipt-schedule-explorer"
        className="section"
        aria-labelledby="ipt-schedule-heading"
      >
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Interactive Schedule Explorer</span>
              <h2 id="ipt-schedule-heading" className="section-title">
                Inspect the 5-Day vs. 15-Day IPT lab plan.
              </h2>
            </div>
            <p className="section-sub">
              Toggle between our focused 5-day sprint and extended 15-day track to see exact daily
              hands-on labs, prototype outputs, and documentation deliverables.
            </p>
          </div>

          <IptScheduleClient />
        </div>
      </section>

      <section className="section section--alabaster" aria-labelledby="ipt-tracks-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Tracks &amp; Batch Formats</span>
              <h2 id="ipt-tracks-heading" className="section-title">
                Built for individual students and coordinated college batches.
              </h2>
            </div>
          </div>

          <div className="spread-grid">
            <article className="spread-block spread-block--ultramarine">
              <div>
                <span className="spread-pill">Available Lab Tracks</span>
                <h3>Pick a stack aligned to your semester subjects.</h3>
                <p>
                  Students and faculty coordinators can choose from four hands-on tracks, each
                  running on pre-tested starter repositories so no lab hours are lost to broken
                  installations.
                </p>
                <ul className="spread-list">
                  {IPT_TRACKS.map((track) => (
                    <li key={track}>{track}</li>
                  ))}
                </ul>
              </div>
              <div>
                <Link
                  href="/contact?type=In-Plant+Training+(IPT)&topic=Individual+IPT+Enquiry"
                  className="btn btn-chalk"
                >
                  Enquire as a Student
                </Link>
              </div>
            </article>

            <article className="spread-block spread-block--iris">
              <div>
                <span className="spread-pill">Attendance &amp; College Documentation</span>
                <h3>Clean logs and structured notes on Day 5 or Day 15.</h3>
                <p>
                  {program.eligibility}. We align attendance sheets, daily lab summaries, and final
                  demo walkthroughs so your college IPT report and internal viva go smoothly.
                </p>
                <ul className="spread-list">
                  <li>Daily attendance log</li>
                  <li>Architecture diagram</li>
                  <li>Working mini-project demo</li>
                  <li>IPT report structure</li>
                </ul>
              </div>
              <div>
                <Link
                  href="/contact?type=In-Plant+Training+(IPT)&topic=College+Department+IPT+Batch"
                  className="btn btn-marigold"
                >
                  Coordinate a College Batch
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
