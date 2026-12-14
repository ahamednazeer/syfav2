'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { PosterTheme, ProjectItem } from '@/types/content';
import ProjectArtwork from '@/components/artwork/ProjectArtwork';
import { ReviewLifecycleStepper } from '@/components/projects/ReviewLifecycle';

export interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onEnquire?: (project: ProjectItem) => void;
}

type ModalTabKey = 'overview' | 'hood' | 'reviews';

const MODAL_TABS: readonly { key: ModalTabKey; label: string }[] = [
  { key: 'overview', label: 'Visual Overview' },
  { key: 'hood', label: 'Under the Hood' },
  { key: 'reviews', label: 'College Review Ready' },
] as const;

const MODAL_ACCENT_BAR: Record<PosterTheme, string> = {
  ultramarine: '#2451FF',
  mint: '#00B274',
  marigold: '#E59D00',
  coral: '#DC3545',
  iris: '#6842FF',
  jet: '#2451FF',
};

const DOSSIER_MODAL_STYLES = `
/* Studio Exhibition Dossier refinements for ProjectModal */
.dossier-header-meta {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: rgba(255, 255, 255, 0.74);
  margin-bottom: 0.55rem;
}

.dossier-header-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}

.dossier-close {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  min-width: 44px;
  padding: 0 0.75rem 0 0.85rem;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  flex-shrink: 0;
  transition: background-color var(--dur-fast) var(--ease-snappy),
    border-color var(--dur-fast) var(--ease-snappy);
}

.dossier-close:hover {
  background: rgba(255, 255, 255, 0.18);
  border-color: rgba(255, 255, 255, 0.42);
}

.dossier-close:focus-visible {
  outline: 3px solid var(--p-marigold);
  outline-offset: 3px;
}

.dossier-close-esc {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.72);
}

.dossier-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem 2.25rem;
  margin-bottom: 1.75rem;
}

.dossier-rule-block {
  padding-top: 0.95rem;
  border-top: 1px solid var(--border-strong);
}

.dossier-rule-block--subtle {
  padding-top: 1.25rem;
  border-top: 1px solid var(--border-hairline);
}

.dossier-kicker {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--ink-muted);
  margin-bottom: 0.45rem;
}

.dossier-copy {
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--ink-secondary);
  margin: 0;
}

.dossier-copy strong {
  color: var(--ink-primary);
}

.dossier-spec-line {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--ink-primary);
  margin-top: 0.55rem;
}

.dossier-highlights {
  list-style: none;
  padding: 0;
  margin: 0.6rem 0 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.dossier-highlights li {
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  font-size: 0.94rem;
  line-height: 1.55;
  color: var(--ink-primary);
}

.dossier-highlights-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--p-ultramarine);
  margin-top: 0.52rem;
  flex-shrink: 0;
}

.dossier-arch-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.35rem 2rem;
  margin-bottom: 1.85rem;
}

.dossier-arch-node {
  padding-top: 0.85rem;
  border-top: 1px solid var(--border-hairline);
}

.dossier-arch-layer {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 500;
  color: var(--p-ultramarine);
  margin-bottom: 0.3rem;
}

.dossier-arch-title {
  font-family: var(--font-display);
  font-size: 1.04rem;
  font-weight: 800;
  line-height: 1.2;
  margin: 0 0 0.35rem;
  color: var(--ink-primary);
}

.dossier-arch-summary {
  font-size: 0.91rem;
  line-height: 1.55;
  color: var(--ink-secondary);
  margin: 0;
}

.dossier-stack-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  list-style: none;
  padding: 0;
  margin: 0.55rem 0 0;
}

.dossier-stack-list li {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--ink-primary);
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  border: 1px solid var(--border-hairline);
  background-color: var(--p-alabaster);
}

.dossier-module-list {
  list-style: none;
  padding: 0;
  margin: 0.55rem 0 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.dossier-module-list li {
  display: flex;
  align-items: baseline;
  gap: 0.55rem;
  font-size: 0.91rem;
  line-height: 1.48;
  color: var(--ink-primary);
}

.dossier-module-num {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 0.74rem;
  color: var(--ink-muted);
  flex-shrink: 0;
}

.modal-footer-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
}

@media (max-width: 639px) {
  .dossier-meta-grid,
  .dossier-arch-grid {
    grid-template-columns: 1fr;
    gap: 1.15rem;
  }

  .dossier-close-esc {
    display: none;
  }

  .dossier-close {
    padding: 0;
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dossier-close {
    transition: none;
  }
}
`;

export function ProjectModal({ project, onClose, onEnquire }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTabKey>('overview');
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  // Reset tab whenever a different project is opened
  useEffect(() => {
    if (project) {
      setActiveTab('overview');
    }
  }, [project?.slug]);

  // Body scroll lock, Escape-key close, and focus management + restoration
  useEffect(() => {
    if (!project) {
      document.body.classList.remove('is-modal-open');
      return undefined;
    }

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    document.body.classList.add('is-modal-open');
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('is-modal-open');
      previouslyFocusedRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % MODAL_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + MODAL_TABS.length) % MODAL_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = MODAL_TABS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextTab = MODAL_TABS[nextIndex];
    setActiveTab(nextTab.key);
    tabRefs.current[nextIndex]?.focus();
  }

  function handleBackdropClick(event: React.MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  const enquiryHref = `/contact?type=${encodeURIComponent(
    'Final-Year Project'
  )}&topic=${encodeURIComponent(project.title)}`;

  const accentColor = MODAL_ACCENT_BAR[project.theme];
  const metaLine = `${project.shortTag} · ${project.difficulty} · ${project.degrees.join(', ')}`;

  return (
    <div
      className="modal-backdrop is-open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={handleBackdropClick}
    >
      <style href="syfa-project-dossier-modal" precedence="medium">
        {DOSSIER_MODAL_STYLES}
      </style>

      <div className="modal-sheet">
        <div
          className={`modal-header modal-header--${project.theme}`}
          style={{
            backgroundColor: '#111318',
            color: '#FFFFFF',
            borderTop: `4px solid ${accentColor}`,
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div className="dossier-header-meta">
              <span
                className="dossier-header-dot"
                style={{ backgroundColor: accentColor }}
                aria-hidden="true"
              />
              <span>{metaLine}</span>
            </div>
            <h3
              className="modal-title"
              id="project-modal-title"
              style={{ color: '#FFFFFF' }}
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="dossier-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <span className="dossier-close-esc" aria-hidden="true">
              Esc
            </span>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="modal-tabs" role="tablist" aria-label="Project details sections">
          {MODAL_TABS.map((tab, index) => {
            const selected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`mtab-${tab.key}`}
                aria-selected={selected}
                aria-controls={`mpanel-${tab.key}`}
                tabIndex={selected ? 0 : -1}
                className="modal-tab"
                onClick={() => setActiveTab(tab.key)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="modal-body">
          {/* Tab 1: Visual Overview */}
          <div
            className="modal-panel"
            id="mpanel-overview"
            role="tabpanel"
            aria-labelledby="mtab-overview"
            hidden={activeTab !== 'overview'}
          >
            <div className="modal-art-preview">
              <ProjectArtwork
                artworkKey={project.artworkKey}
                title={project.title}
                compact
              />
            </div>

            <p className="modal-lead">{project.overview}</p>

            <div className="dossier-meta-grid">
              <div className="dossier-rule-block">
                <span className="dossier-kicker">Why this stands out in viva</span>
                <p className="dossier-copy">{project.whyVivaStandsOut}</p>
              </div>

              <div className="dossier-rule-block">
                <span className="dossier-kicker">Team &amp; delivery format</span>
                <p className="dossier-copy">
                  Built solo or in 2–4 student teams with line-by-line mentor code reviews,
                  complete Git history, and a live viva demo deck.
                </p>
              </div>
            </div>

            <div className="dossier-rule-block--subtle">
              <span className="dossier-kicker">Live demo highlights</span>
              <ul className="dossier-highlights">
                {project.demoHighlights.map((highlight) => (
                  <li key={highlight}>
                    <span className="dossier-highlights-dot" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tab 2: Under the Hood */}
          <div
            className="modal-panel"
            id="mpanel-hood"
            role="tabpanel"
            aria-labelledby="mtab-hood"
            hidden={activeTab !== 'hood'}
          >
            <div className="dossier-arch-grid">
              {project.architectureNodes.map((node, index) => (
                <div key={node.id} className="dossier-arch-node">
                  <span className="dossier-arch-layer">
                    0{index + 1} · {node.layer}
                  </span>
                  <h4 className="dossier-arch-title">{node.label}</h4>
                  <p className="dossier-arch-summary">{node.summary}</p>
                </div>
              ))}
            </div>

            <div className="dossier-meta-grid" style={{ marginBottom: 0 }}>
              <div className="dossier-rule-block">
                <span className="dossier-kicker">Tech stack</span>
                <ul className="dossier-stack-list">
                  {project.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>

              <div className="dossier-rule-block">
                <span className="dossier-kicker">Core student modules</span>
                <ol className="dossier-module-list">
                  {project.modules.map((mod, idx) => (
                    <li key={mod}>
                      <span className="dossier-module-num">0{idx + 1}</span>
                      <span>{mod}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          {/* Tab 3: College Review Ready */}
          <div
            className="modal-panel"
            id="mpanel-reviews"
            role="tabpanel"
            aria-labelledby="mtab-reviews"
            hidden={activeTab !== 'reviews'}
          >
            <ReviewLifecycleStepper stages={project.reviewStages} />
          </div>
        </div>

        <div className="modal-footer">
          <span className="modal-footer-note">
            Customizable to your college syllabus and team size
          </span>

          <div className="modal-footer-actions">
            <Link
              href={`/projects/${project.slug}`}
              className="btn btn-alabaster"
              onClick={onClose}
            >
              Open Full Blueprint
            </Link>

            {onEnquire ? (
              <button
                type="button"
                className="btn btn-ultramarine"
                onClick={() => onEnquire(project)}
              >
                Build this with a mentor
              </button>
            ) : (
              <Link
                href={enquiryHref}
                className="btn btn-ultramarine"
                onClick={onClose}
              >
                Build this with a mentor
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
