import { useState } from 'react';
import { AppShell, type NavViewId } from './components/AppShell';
import { ControlPanel } from './components/ControlPanel';
import { WcagMonitorCard } from './components/WcagMonitorCard';
import { useReadingProfile } from './hooks/useReadingProfile';
import { profileToSurfaceStyle } from './lib/presets';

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
  const {
    profile,
    activePresetId,
    activePresetLabel,
    wcag,
    storageAvailable,
    updateField,
    applyPreset,
    resetProfile,
  } = useReadingProfile();

  const heading = VIEW_HEADINGS[activeView];
  const surfaceStyle = profileToSurfaceStyle(profile);

  return (
    <AppShell
      activeView={activeView}
      onSelectView={setActiveView}
      activeProfileLabel={activePresetLabel}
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
            <div>
              <h2 className="card-title">Live Reading Surface Preview</h2>
              <p className="card-subtitle">
                Every control on the right updates --fx-* tokens and persists locally in real time.
              </p>
            </div>
            <span className="micro-badge micro-badge-lime tabular-nums">
              {profile.fontFamily} {profile.fontSizePx}px
            </span>
          </div>

          <div
            data-fx-surface=""
            data-fx-theme={profile.themePreset}
            style={{
              ...surfaceStyle,
              backgroundColor: 'var(--fx-bg)',
              color: 'var(--fx-fg)',
              padding: '24px 28px',
              borderRadius: 'var(--radius-inner)',
              border: '1px solid var(--fx-border)',
            }}
          >
            <div
              style={{
                maxWidth: 'var(--fx-max-width-ch)',
                margin: '0 auto',
                fontFamily: 'var(--fx-font-family)',
                fontSize: 'var(--fx-font-size)',
                letterSpacing: 'var(--fx-letter-spacing)',
                wordSpacing: 'var(--fx-word-spacing)',
                lineHeight: 'var(--fx-line-height)',
                textAlign: 'left',
              }}
            >
              <p style={{ marginBottom: 'var(--fx-paragraph-spacing)' }}>
                ReadingProfile parameters map directly to local CSS custom properties without
                changing the source document or sending text to any remote server.
              </p>
              <p style={{ marginBottom: 0 }}>
                Switch between Dyslexia Spacing, ADHD Focus, and Warm Low-Glare presets to inspect
                instant typography reflow and WCAG 2.2 SC 1.4.12 verification.
              </p>
            </div>
          </div>
        </article>

        <aside className="bento-col-4">
          <ControlPanel
            profile={profile}
            activePresetId={activePresetId}
            storageAvailable={storageAvailable}
            onUpdateField={updateField}
            onApplyPreset={applyPreset}
            onReset={resetProfile}
          />
          <WcagMonitorCard wcag={wcag} pipeline="pipeline-a-html" />
        </aside>
      </div>
    </AppShell>
  );
}
