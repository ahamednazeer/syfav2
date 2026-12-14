'use client';

import { useId, useRef, useState } from 'react';
import type { ReviewStage } from '@/types/content';

export interface ReviewLifecycleProps {
  stages: ReviewStage[];
  className?: string;
}

interface ParsedStageTitle {
  phase: string;
  focus: string;
  shortLabel: string;
}

const DEFAULT_SHORT_LABELS = ['Zeroth', 'First', 'Second', 'Final Viva'] as const;

function parseStageTitle(title: string, index: number): ParsedStageTitle {
  const parts = title.split(/:\s+|\s+[—–-]\s+/);
  const phase = parts.length > 1 ? parts[0].trim() : `Milestone 0${index + 1}`;
  const focus = parts.length > 1 ? parts.slice(1).join(' · ').trim() : title.trim();

  const lower = phase.toLowerCase();
  let shortLabel: string = DEFAULT_SHORT_LABELS[index] ?? `Review ${index + 1}`;
  if (lower.includes('zeroth')) {
    shortLabel = 'Zeroth';
  } else if (lower.includes('first')) {
    shortLabel = 'First';
  } else if (lower.includes('second')) {
    shortLabel = 'Second';
  } else if (lower.includes('final') || lower.includes('viva')) {
    shortLabel = 'Final Viva';
  }

  return { phase, focus, shortLabel };
}

const REVIEW_LIFECYCLE_STYLES = `
/* ==========================================================================
   SYFA Review Lifecycle — Unboxed Editorial Rail & Interactive Stepper
   Zero boxes, zero left-bordered cards, zero transition: all
   ========================================================================== */

/* --- Variant A: Unboxed Connected Horizontal Editorial Rail --- */
.rl-rail {
  width: 100%;
}

.rl-rail-list {
  --rl-gap: clamp(1.5rem, 2.8vw, 2.5rem);
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--rl-gap);
  list-style: none;
  padding: 0;
  margin: 0;
}

.rl-rail-item {
  position: relative;
  display: flex;
  flex-direction: column;
  padding-top: 2rem;
  min-width: 0;
}

/* Connecting 1px top hairline segment — terminates cleanly at node 04 */
.rl-rail-item:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 7px;
  left: 15px;
  right: calc(-1 * var(--rl-gap));
  height: 1px;
  background-color: var(--border-strong);
  pointer-events: none;
}

.rl-rail-node {
  position: absolute;
  top: 0;
  left: 0;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background-color: var(--p-chalk);
  border: 2px solid var(--p-jet);
  box-shadow: 0 0 0 4px var(--p-chalk);
  z-index: 1;
  transition: border-color var(--dur-fast) var(--ease-snappy),
    background-color var(--dur-fast) var(--ease-snappy),
    transform var(--dur-fast) var(--ease-snappy);
}

.rl-rail-item:first-child .rl-rail-node {
  border-color: var(--p-ultramarine);
  background-color: var(--p-ultramarine);
}

.rl-rail-item:last-child .rl-rail-node {
  border-color: var(--p-jet);
  background-color: var(--p-jet);
}

@media (hover: hover) and (pointer: fine) {
  .rl-rail-item:hover .rl-rail-node {
    border-color: var(--p-ultramarine);
    transform: scale(1.16);
  }
}

.rl-rail-num {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: clamp(1.9rem, 2.8vw, 2.45rem);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--ink-primary);
  margin-bottom: 0.75rem;
}

.rl-rail-item:first-child .rl-rail-num {
  color: var(--p-ultramarine);
}

.rl-rail-phase {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--ink-muted);
  margin-bottom: 0.35rem;
}

.rl-rail-title {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 800;
  line-height: 1.18;
  letter-spacing: -0.025em;
  color: var(--ink-primary);
  margin: 0 0 0.7rem;
}

.rl-rail-deliverable {
  font-size: 0.94rem;
  line-height: 1.6;
  color: var(--ink-secondary);
  margin: 0 0 1.25rem;
}

.rl-rail-mentor {
  margin-top: auto;
  padding-top: 0.85rem;
  border-top: 1px solid var(--border-hairline);
}

.rl-rail-mentor-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.69rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--p-ultramarine);
  margin-bottom: 0.3rem;
}

.rl-rail-mentor-copy {
  font-size: 0.875rem;
  line-height: 1.52;
  color: var(--ink-primary);
  margin: 0;
}

/* Collapse < 900px into a single continuous left vertical hairline spine terminating at node 04 */
@media (max-width: 899px) {
  .rl-rail-list {
    display: flex;
    flex-direction: column;
    gap: 0;
    padding-left: 2rem;
  }

  .rl-rail-item {
    padding-top: 0;
    padding-bottom: 2.1rem;
  }

  .rl-rail-item:last-child {
    padding-bottom: 0;
  }

  .rl-rail-item:not(:last-child)::after {
    top: 19px;
    bottom: -4px;
    left: calc(-2rem + 7px);
    right: auto;
    width: 1px;
    height: auto;
  }

  .rl-rail-node {
    top: 4px;
    left: -2rem;
  }

  .rl-rail-num {
    font-size: 1.65rem;
    margin-bottom: 0.45rem;
  }

  .rl-rail-deliverable {
    margin-bottom: 0.9rem;
    max-width: 56ch;
  }

  .rl-rail-mentor-copy {
    max-width: 56ch;
  }
}

@media (min-width: 640px) and (max-width: 899px) {
  .rl-rail-body-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 1.5rem;
    align-items: start;
  }

  .rl-rail-deliverable {
    margin-bottom: 0;
  }

  .rl-rail-mentor {
    margin-top: 0;
    padding-top: 0;
    padding-left: 1.25rem;
    border-top: 0;
    border-left: 1px solid var(--border-hairline);
  }
}

/* --- Variant B: Interactive Connected Milestone Progression Track --- */
.rl-stepper {
  width: 100%;
}

.rl-stepper-track-wrap {
  position: relative;
  margin-bottom: 1.75rem;
}

.rl-stepper-line {
  position: absolute;
  top: 11px;
  left: 12%;
  right: 12%;
  height: 1px;
  background-color: var(--border-strong);
  pointer-events: none;
}

.rl-stepper-line-fill {
  position: absolute;
  top: -0.5px;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: var(--p-ultramarine);
  transform-origin: left center;
  transition: transform var(--dur-mid) var(--ease-spring);
}

.rl-stepper-tablist {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.35rem;
}

.rl-stepper-tab {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.55rem;
  min-height: 44px;
  padding: 0 0.25rem 0.5rem;
  border: 0;
  background: transparent;
  color: var(--ink-muted);
  text-align: center;
  cursor: pointer;
  transition: color var(--dur-fast) var(--ease-snappy);
}

.rl-stepper-tab:hover {
  color: var(--ink-primary);
}

.rl-stepper-tab:focus-visible {
  outline: 2px solid var(--p-ultramarine);
  outline-offset: 4px;
  border-radius: 6px;
}

.rl-stepper-dot {
  position: relative;
  z-index: 1;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background-color: var(--p-chalk);
}

.rl-stepper-dot::after {
  content: '';
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: var(--p-chalk);
  border: 2px solid var(--border-strong);
  transition: background-color var(--dur-fast) var(--ease-snappy),
    border-color var(--dur-fast) var(--ease-snappy),
    transform var(--dur-fast) var(--ease-snappy),
    box-shadow var(--dur-fast) var(--ease-snappy);
}

.rl-stepper-tab[data-state='complete'] .rl-stepper-dot::after {
  background-color: var(--p-ultramarine);
  border-color: var(--p-ultramarine);
}

.rl-stepper-tab[aria-selected='true'] {
  color: var(--ink-primary);
}

.rl-stepper-tab[aria-selected='true'] .rl-stepper-dot::after {
  background-color: var(--p-ultramarine);
  border-color: var(--p-ultramarine);
  transform: scale(1.22);
  box-shadow: 0 0 0 4px var(--p-ultramarine-soft);
}

.rl-stepper-tab-label {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: center;
  gap: 0.3rem;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  line-height: 1.25;
}

.rl-stepper-tab-num {
  font-variant-numeric: tabular-nums;
  opacity: 0.72;
}

.rl-stepper-tab[aria-selected='true'] .rl-stepper-tab-num {
  color: var(--p-ultramarine);
  opacity: 1;
  font-weight: 700;
}

.rl-stepper-tab[aria-selected='true'] .rl-stepper-tab-name {
  font-weight: 700;
  color: var(--ink-primary);
}

/* Active Milestone Architectural Deliverable Brief (Unboxed) */
.rl-stepper-panel {
  padding-top: 0.25rem;
}

.rl-stepper-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  margin-bottom: 1.25rem;
}

.rl-stepper-kicker {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--p-ultramarine);
  margin-bottom: 0.3rem;
}

.rl-stepper-heading {
  font-family: var(--font-display);
  font-size: clamp(1.2rem, 2.2vw, 1.45rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.025em;
  color: var(--ink-primary);
  margin: 0;
}

.rl-stepper-counter {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 0.78rem;
  color: var(--ink-muted);
}

.rl-stepper-brief {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem 2.25rem;
}

.rl-stepper-col {
  padding-top: 0.95rem;
  border-top: 1px solid var(--border-strong);
}

.rl-stepper-col-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--ink-muted);
  margin-bottom: 0.5rem;
}

.rl-stepper-col--mentor .rl-stepper-col-label {
  color: var(--p-ultramarine);
}

.rl-stepper-col-copy {
  font-size: 0.96rem;
  line-height: 1.62;
  color: var(--ink-primary);
  margin: 0;
}

@media (max-width: 639px) {
  .rl-stepper-line {
    left: 10%;
    right: 10%;
  }

  .rl-stepper-tab-label {
    flex-direction: column;
    align-items: center;
    gap: 0.12rem;
    font-size: 0.71rem;
  }

  .rl-stepper-brief {
    grid-template-columns: 1fr;
    gap: 1.15rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rl-rail-node,
  .rl-stepper-line-fill,
  .rl-stepper-tab,
  .rl-stepper-dot::after {
    transition: none;
  }
}
`;

/**
 * Alternative A: Unboxed Connected Horizontal Editorial Rail
 * Desktop: 4 equal columns joined by a continuous 1px top hairline rail with circular milestone nodes.
 * < 900px: Collapses into a single continuous left vertical hairline spine with indented milestone blocks.
 */
export function ReviewLifecycleRail({ stages, className }: ReviewLifecycleProps) {
  if (!stages.length) {
    return null;
  }

  return (
    <div
      className={className ? `rl-rail ${className}` : 'rl-rail'}
      data-review-lifecycle="rail"
    >
      <style href="syfa-review-lifecycle" precedence="medium">
        {REVIEW_LIFECYCLE_STYLES}
      </style>

      <ol className="rl-rail-list" aria-label="Four-stage university review lifecycle">
        {stages.map((stage, index) => {
          const { phase, focus } = parseStageTitle(stage.title, index);
          return (
            <li key={stage.step} className="rl-rail-item">
              <span className="rl-rail-node" aria-hidden="true" />
              <span className="rl-rail-num">{stage.step}</span>
              <span className="rl-rail-phase">{phase}</span>
              <h3 className="rl-rail-title">{focus}</h3>
              <div className="rl-rail-body-grid">
                <p className="rl-rail-deliverable">{stage.deliverable}</p>
                <div className="rl-rail-mentor">
                  <span className="rl-rail-mentor-label">Mentor Checkpoint</span>
                  <p className="rl-rail-mentor-copy">{stage.mentorSupport}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * Alternative B: Interactive Connected Milestone Progression Track
 * 4 clickable milestone buttons along a horizontal hairline progress track with cobalt active fill,
 * full ArrowLeft/ArrowRight/Home/End keyboard support, and an unboxed 2-column architectural brief below.
 */
export function ReviewLifecycleStepper({ stages, className }: ReviewLifecycleProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();

  if (!stages.length) {
    return null;
  }

  const safeIndex = Math.min(activeIndex, stages.length - 1);
  const activeStage = stages[safeIndex];
  const activeParsed = parseStageTitle(activeStage.title, safeIndex);
  const progressRatio = stages.length > 1 ? safeIndex / (stages.length - 1) : 1;

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % stages.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + stages.length) % stages.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = stages.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div
      className={className ? `rl-stepper ${className}` : 'rl-stepper'}
      data-review-lifecycle="stepper"
    >
      <style href="syfa-review-lifecycle" precedence="medium">
        {REVIEW_LIFECYCLE_STYLES}
      </style>

      <div className="rl-stepper-track-wrap">
        <div className="rl-stepper-line" aria-hidden="true">
          <div
            className="rl-stepper-line-fill"
            style={{ transform: `scaleX(${progressRatio})` }}
          />
        </div>

        <div
          className="rl-stepper-tablist"
          role="tablist"
          aria-label="College review milestones"
        >
          {stages.map((stage, index) => {
            const { shortLabel } = parseStageTitle(stage.title, index);
            const isSelected = index === safeIndex;
            const state = index < safeIndex ? 'complete' : isSelected ? 'active' : 'upcoming';

            return (
              <button
                key={stage.step}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${stage.step}`}
                aria-selected={isSelected}
                aria-controls={`${baseId}-panel`}
                tabIndex={isSelected ? 0 : -1}
                data-state={state}
                className="rl-stepper-tab"
                onClick={() => setActiveIndex(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              >
                <span className="rl-stepper-dot" aria-hidden="true" />
                <span className="rl-stepper-tab-label">
                  <span className="rl-stepper-tab-num">{stage.step}</span>
                  <span className="rl-stepper-tab-name">{shortLabel}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeStage.step}`}
        aria-live="polite"
        className="rl-stepper-panel"
      >
        <div className="rl-stepper-head">
          <div>
            <div className="rl-stepper-kicker">{activeParsed.phase}</div>
            <h4 className="rl-stepper-heading">{activeParsed.focus}</h4>
          </div>
          <span className="rl-stepper-counter">
            {activeStage.step} / 0{stages.length}
          </span>
        </div>

        <div className="rl-stepper-brief">
          <div className="rl-stepper-col">
            <span className="rl-stepper-col-label">What You Submit</span>
            <p className="rl-stepper-col-copy">{activeStage.deliverable}</p>
          </div>
          <div className="rl-stepper-col rl-stepper-col--mentor">
            <span className="rl-stepper-col-label">Mentor Checkpoint</span>
            <p className="rl-stepper-col-copy">{activeStage.mentorSupport}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReviewLifecycleRail;
