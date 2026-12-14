'use client';

import { useState } from 'react';
import Link from 'next/link';
import { IPT_SCHEDULE } from '@/data/programs';

type IptMode = 'fiveDay' | 'fifteenDay';

export default function IptScheduleClient() {
  const [mode, setMode] = useState<IptMode>('fiveDay');

  const isFiveDay = mode === 'fiveDay';
  const enquiryHref = isFiveDay
    ? '/contact?type=In-Plant+Training+(IPT)&topic=5-Day+Focused+IPT+Batch'
    : '/contact?type=In-Plant+Training+(IPT)&topic=15-Day+Extended+IPT+Batch';

  return (
    <div className="roadmap-shell">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.75rem',
        }}
      >
        <div
          className="filter-bar"
          role="tablist"
          aria-label="Choose In-Plant Training duration"
          style={{ marginBottom: 0 }}
        >
          <button
            type="button"
            role="tab"
            id="ipt-tab-5day"
            aria-selected={isFiveDay}
            aria-controls="ipt-panel-schedule"
            className="filter-pill"
            aria-pressed={isFiveDay}
            onClick={() => setMode('fiveDay')}
          >
            5-Day Focused IPT
          </button>
          <button
            type="button"
            role="tab"
            id="ipt-tab-15day"
            aria-selected={!isFiveDay}
            aria-controls="ipt-panel-schedule"
            className="filter-pill"
            aria-pressed={!isFiveDay}
            onClick={() => setMode('fifteenDay')}
          >
            15-Day Extended IPT
          </button>
        </div>

        <p className="facet-count" aria-live="polite">
          {isFiveDay
            ? 'Showing 5-Day Day-by-Day Lab Cadence'
            : 'Showing 15-Day 4-Phase Mini-Capstone Cadence'}
        </p>
      </div>

      <div
        id="ipt-panel-schedule"
        role="tabpanel"
        aria-labelledby={isFiveDay ? 'ipt-tab-5day' : 'ipt-tab-15day'}
      >
        {isFiveDay ? (
          <ol
            className="ipt-schedule-grid"
            style={{ listStyle: 'none', padding: 0, margin: 0 }}
          >
            {IPT_SCHEDULE.fiveDay.map((item) => (
              <li
                key={item.day}
                className="ipt-day-card"
                style={{ backgroundColor: 'var(--p-chalk)' }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <span className="ipt-day-badge">{item.day}</span>
                  <span
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: 'var(--ink-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {item.phase}
                  </span>
                  <h3 style={{ fontSize: '1.12rem', lineHeight: 1.16 }}>{item.title}</h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                    {item.handsOnLab}
                  </p>
                </div>

                <p className="ipt-day-outcome">Deliverable: {item.deliverable}</p>
              </li>
            ))}
          </ol>
        ) : (
          <ol className="review-timeline">
            {IPT_SCHEDULE.fifteenDayPhases.map((phase, idx) => (
              <li
                key={phase.days}
                className="review-timeline-item"
                style={{ backgroundColor: 'var(--p-chalk)' }}
              >
                <div>
                  <span className="review-timeline-step">{`0${idx + 1}`}</span>
                  <div
                    className="mono-spec"
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: 'var(--ink-muted)',
                      marginTop: '0.85rem',
                    }}
                  >
                    {phase.days}
                  </div>
                  <h3 style={{ marginTop: '0.3rem', marginBottom: '0.55rem' }}>{phase.title}</h3>
                  <p className="review-timeline-deliverable">{phase.focus}</p>
                </div>

                <p className="review-timeline-mentor">Output: {phase.output}</p>
              </li>
            ))}
          </ol>
        )}
      </div>

      <div
        className="roadmap-panel"
        style={{ marginTop: '1.75rem' }}
      >
        <div>
          <h3 style={{ fontSize: '1.35rem', marginBottom: '0.45rem' }}>
            {isFiveDay
              ? 'Built for tight 1-week semester breaks & college IPT circulars.'
              : 'Extended 15-day runway for a deeper, deployable mini-capstone.'}
          </h3>
          <p style={{ color: 'var(--ink-secondary)', fontSize: '0.96rem', lineHeight: 1.55 }}>
            Every participant receives structured attendance logs, daily lab checkpoints, a live
            mini-prototype demo on the closing day, and organized technical notes for college IPT
            submission and viva.
          </p>
        </div>

        <div className="roadmap-artifact-badge">
          <span>{isFiveDay ? '5-Day Output' : '15-Day Output'}</span>
          <strong style={{ fontSize: '1.05rem', lineHeight: 1.3 }}>
            {isFiveDay
              ? 'Working Mini-Prototype + Attendance & IPT Report Structure'
              : 'Deployed Mini-Capstone + Mentor PR Review + Viva Deck'}
          </strong>
          <div style={{ marginTop: '0.65rem' }}>
            <Link href={enquiryHref} className="btn btn-jet">
              Plan an IPT Batch
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
