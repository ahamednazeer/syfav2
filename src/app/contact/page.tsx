import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import ContactPageClient from '@/components/forms/ContactPageClient';
import { PageHeroArtwork } from '@/components/artwork/PageHeroArtwork';
import { HOME_FAQS, STUDIO_CONFIG } from '@/data/programs';

export const metadata: Metadata = {
  title: 'Contact & Student Enquiry',
  description:
    'Start a conversation with SYFA Studio about final-year software projects, practical coding courses, technical internships, in-plant training, or campus workshops.',
};

function EnquiryFormFallback() {
  return (
    <div className="enquire-form-wrap" aria-busy="true">
      <p style={{ color: 'var(--ink-secondary)', fontWeight: 600 }}>
        Loading Student Enquiry Studio…
      </p>
    </div>
  );
}

export default function ContactPage() {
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
                    <li aria-current="page">Contact &amp; Enquiry</li>
                  </ol>
                </nav>

                <span className="page-hero-eyebrow">Student Enquiry Studio</span>
                <h1 className="page-hero-title" style={{ maxWidth: '18ch' }}>
                  Tell us what you want to build—we will help you scope the right track.
                </h1>
                <p className="page-hero-lead">
                  Whether you are picking a final-year project topic, comparing technical courses, or
                  planning a college IPT batch, drop your timeline below. If you clicked in from a
                  specific project, course, or workshop, we automatically pre-fill your selection.
                </p>
              </div>

              <div className="page-hero-visual">
                <PageHeroArtwork variant="contact" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--compact" aria-labelledby="channels-heading">
        <div className="container">
          <h2 id="channels-heading" className="sr-only">
            Provisional Contact Channels
          </h2>

          <div className="contact-channels-grid">
            <article className="channel-card poster--ultramarine">
              <span className="poster-pill" style={{ width: 'fit-content' }}>
                Provisional Email
              </span>
              <h3 style={{ fontSize: '1.35rem', lineHeight: 1.12 }}>{STUDIO_CONFIG.email}</h3>
              <p style={{ fontSize: '0.93rem', opacity: 0.9 }}>
                Placeholder studio email for launch preview. Share syllabus PDFs or team details
                once production contact channels go live.
              </p>
            </article>

            <article className="channel-card poster--mint">
              <span className="poster-pill" style={{ width: 'fit-content' }}>
                Provisional Phone / WhatsApp
              </span>
              <h3 style={{ fontSize: '1.35rem', lineHeight: 1.12 }}>{STUDIO_CONFIG.phone}</h3>
              <p style={{ fontSize: '0.93rem', opacity: 0.9 }}>{STUDIO_CONFIG.studioHours}</p>
            </article>

            <article className="channel-card poster--marigold">
              <span className="poster-pill" style={{ width: 'fit-content' }}>
                Provisional Campus Studio
              </span>
              <h3 style={{ fontSize: '1.25rem', lineHeight: 1.16 }}>
                {STUDIO_CONFIG.locationNotice}
              </h3>
              <p style={{ fontSize: '0.93rem', opacity: 0.9 }}>
                In-studio lab sessions and guided online mentorship cohorts confirmed on enquiry.
              </p>
            </article>
          </div>

          <div className="enquire-shell">
            <div className="enquire-intro">
              <h2>Direct answers before you commit.</h2>
              <p>
                No pushy sales scripts and no hidden pricing tricks. Share your academic profile,
                preferred track, and semester timeline so a mentor can respond with realistic scope
                and schedule options.
              </p>

              <div className="provisional-card">
                <div className="provisional-title">Provisional Launch Notice</div>
                <p className="provisional-row">{STUDIO_CONFIG.provisionalNotice}</p>
                <p className="provisional-note">
                  Need to browse first? Check our{' '}
                  <Link href="/projects" style={{ fontWeight: 700, textDecoration: 'underline' }}>
                    10 Final-Year Projects
                  </Link>{' '}
                  or{' '}
                  <Link href="/courses" style={{ fontWeight: 700, textDecoration: 'underline' }}>
                    8 Technical Courses
                  </Link>
                  .
                </p>
              </div>

              <div className="faq-list" aria-labelledby="contact-faq-heading">
                <h3 id="contact-faq-heading" className="faq-heading">
                  Frequently Asked Questions
                </h3>
                {HOME_FAQS.map((faq) => (
                  <details key={faq.question} className="faq-item">
                    <summary>
                      <span>{faq.question}</span>
                      <svg
                        className="faq-chevron"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </summary>
                    <div className="faq-body">
                      <p>{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>

            <Suspense fallback={<EnquiryFormFallback />}>
              <ContactPageClient />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
