'use client';

import { useState } from 'react';
import Link from 'next/link';
import { WORKSHOP_TOPICS } from '@/data/programs';

type AudienceTrack = 'student' | 'campus';

export default function WorkshopsClient() {
  const [audience, setAudience] = useState<AudienceTrack>('student');

  const studentTopics = WORKSHOP_TOPICS.filter((t) => t.audience === 'student');
  const campusTopics = WORKSHOP_TOPICS.filter((t) => t.audience === 'campus');
  const visibleTopics = audience === 'student' ? studentTopics : campusTopics;

  return (
    <div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '2rem',
        }}
      >
        <div
          className="filter-bar"
          role="tablist"
          aria-label="Switch workshop track"
          style={{ marginBottom: 0 }}
        >
          <button
            type="button"
            role="tab"
            id="ws-tab-student"
            aria-selected={audience === 'student'}
            aria-controls="ws-panel-tracks"
            aria-pressed={audience === 'student'}
            className="filter-pill"
            onClick={() => setAudience('student')}
          >
            Student Weekend Clinics ({studentTopics.length})
          </button>
          <button
            type="button"
            role="tab"
            id="ws-tab-campus"
            aria-selected={audience === 'campus'}
            aria-controls="ws-panel-tracks"
            aria-pressed={audience === 'campus'}
            className="filter-pill"
            onClick={() => setAudience('campus')}
          >
            College &amp; Department Campus Bootcamps ({campusTopics.length})
          </button>
        </div>

        <p className="facet-count" aria-live="polite">
          {audience === 'student'
            ? 'Open 1-day and 2-day studio weekend clinics for CS/IT learners'
            : 'Custom on-campus department bootcamps for symposiums & placement prep'}
        </p>
      </div>

      <div
        id="ws-panel-tracks"
        role="tabpanel"
        aria-labelledby={audience === 'student' ? 'ws-tab-student' : 'ws-tab-campus'}
        className="workshop-tracks-grid"
      >
        {visibleTopics.map((topic) => {
          const isDark =
            topic.theme === 'ultramarine' ||
            topic.theme === 'iris' ||
            topic.theme === 'jet';

          return (
            <article
              key={topic.id}
              className={`workshop-track-card poster--${topic.theme}`}
            >
              <div>
                <div className="workshop-track-meta" style={{ marginBottom: '1rem' }}>
                  <span className="poster-pill">{topic.duration}</span>
                  <span className="poster-meta-chip">
                    {topic.audience === 'student' ? 'Weekend Clinic' : 'On-Campus Bootcamp'}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: 'clamp(1.5rem, 2.5vw, 2.05rem)',
                    lineHeight: 1.05,
                    marginBottom: '0.75rem',
                  }}
                >
                  {topic.title}
                </h3>

                <p style={{ fontSize: '0.98rem', lineHeight: 1.58, opacity: 0.92 }}>
                  {topic.summary}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                <ul className="workshop-agenda-list">
                  <li>Hands-on Takeaway: {topic.takeaway}</li>
                </ul>

                <div>
                  <Link
                    href={`/contact?type=College+Campus+Workshop&topic=${encodeURIComponent(
                      topic.title
                    )}`}
                    className={isDark ? 'btn btn-chalk' : 'btn btn-jet'}
                  >
                    Request this workshop
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
