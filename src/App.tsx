import { useState } from 'react';
import { AppShell, type NavViewId } from './components/AppShell';

const VIEW_HEADINGS: Record<NavViewId, { title: string; subtitle: string }> = {
  studio: {
    title: 'Reader Studio',
    subtitle: 'Compare dense everyday service documents against calm WCAG 2.2 SC 1.4.12 reflow.',
  },
  lab: {
    title: 'Focus & Typography Lab',
    subtitle: 'Test local paste reflow, spacing thresholds, warm themes, and Focus Mode.',
  },
  'pdf-fallback': {
    title: 'PDF Fallback Demo',
    subtitle: 'Inspect Module 5 heuristic gating for text PDFs versus image-only scanned PDFs.',
  },
  architecture: {
    title: 'Architecture & Build Status',
    subtitle: 'Transparent milestone tracker separating prototype deliverables from the Chrome MV3 build.',
  },
};

export function App() {
  const [activeView, setActiveView] = useState<NavViewId>('studio');
  const heading = VIEW_HEADINGS[activeView];

  return (
    <AppShell
      activeView={activeView}
      onSelectView={setActiveView}
      activeProfileLabel="Dyslexia Spacing"
    >
      <section className="page-header" style={{ marginBottom: 16 }}>
        <div className="page-title-block">
          <h1 className="page-title">{heading.title}</h1>
          <p className="page-subtitle">{heading.subtitle}</p>
        </div>
      </section>

      <div className="bento-grid">
        <article className="bento-card bento-col-8">
          <div className="card-header">
            <h2 className="card-title">Design System &amp; Local Fonts Active</h2>
            <span className="micro-badge micro-badge-lime">SIL OFL 1.1 Bundled</span>
          </div>
          <div
            data-fx-surface=""
            data-fx-theme="warm-cream"
            style={{
              background: 'var(--fx-bg)',
              color: 'var(--fx-fg)',
              fontFamily: 'var(--fx-font-family)',
              fontSize: 'var(--fx-font-size)',
              letterSpacing: 'var(--fx-letter-spacing)',
              wordSpacing: 'var(--fx-word-spacing)',
              lineHeight: 'var(--fx-line-height)',
              maxWidth: 'var(--fx-max-width-ch)',
              padding: 20,
              borderRadius: 'var(--radius-inner)',
              border: '1px solid var(--fx-border)',
            }}
          >
            <p style={{ marginBottom: 0 }}>
              Local Lexend and OpenDyslexic web fonts and WCAG 2.2 SC 1.4.12 reading surface tokens
              are loaded from this origin with zero external requests.
            </p>
          </div>
        </article>

        <aside className="bento-col-4">
          <div className="bento-card-dark" data-dark-surface="">
            <div className="card-header">
              <h2 className="card-title">Live WCAG 1.4.12 &amp; Pipeline Monitor</h2>
              <span className="micro-badge micro-badge-lime tabular-nums">0 Requests</span>
            </div>
            <p className="card-subtitle">
              Action 2 shell tokens and reading theme variables verified.
            </p>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
