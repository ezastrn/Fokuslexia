import { useEffect, useState } from 'react';
import type { DocumentLanguage, SampleDocumentId } from '../types/documents';
import type { PresetId, ReadingProfile, WcagValidationResult } from '../types/profile';
import { getSyntheticDocument } from '../data/syntheticDocuments';
import { evaluatePdfHeuristics } from '../lib/pdfHeuristics';
import { BeforeDocumentPane } from '../components/BeforeDocumentPane';
import { ControlPanel } from '../components/ControlPanel';
import { ReaderIcon } from '../components/Icons';
import { Module5FallbackBanner } from '../components/Module5FallbackBanner';
import { ReflowReaderPane } from '../components/ReflowReaderPane';
import { WcagMonitorCard } from '../components/WcagMonitorCard';

export type CompareMode = 'before' | 'split' | 'after';

interface ReaderStudioViewProps {
  selectedDocId: SampleDocumentId;
  docLang: DocumentLanguage;
  onToggleLanguage: (lang: DocumentLanguage) => void;
  profile: ReadingProfile;
  activePresetId: PresetId;
  wcag: WcagValidationResult;
  storageAvailable: boolean;
  onUpdateField: <K extends keyof ReadingProfile>(key: K, value: ReadingProfile[K]) => void;
  onApplyPreset: (presetId: Exclude<PresetId, 'custom'>) => void;
  onResetProfile: () => void;
  onOpenPdfFallbackDemo: () => void;
}

export function ReaderStudioView({
  selectedDocId,
  docLang,
  onToggleLanguage,
  profile,
  activePresetId,
  wcag,
  storageAvailable,
  onUpdateField,
  onApplyPreset,
  onResetProfile,
  onOpenPdfFallbackDemo,
}: ReaderStudioViewProps) {
  const [compareMode, setCompareMode] = useState<CompareMode>('split');
  const [fokuslexiaEnabled, setFokuslexiaEnabled] = useState<boolean>(true);
  const [returnedToNative, setReturnedToNative] = useState<boolean>(false);

  // Reset native fallback flag whenever the user selects a different sample document.
  useEffect(() => {
    setReturnedToNative(false);
    if (selectedDocId !== 'scanned-pdf' && compareMode === 'before' && fokuslexiaEnabled) {
      setCompareMode('split');
    }
  }, [selectedDocId]);

  const activeDoc = getSyntheticDocument(selectedDocId);
  const localizedDoc = activeDoc.content[docLang];
  const pdfEval = activeDoc.pdfMetrics ? evaluatePdfHeuristics(activeDoc.pdfMetrics) : null;
  const isScannedFallback = Boolean(pdfEval && !pdfEval.canReflowSafely);

  const effectiveMode: CompareMode = !fokuslexiaEnabled
    ? 'before'
    : isScannedFallback && returnedToNative
      ? 'before'
      : compareMode;

  const handleCompareModeChange = (nextMode: CompareMode) => {
    setCompareMode(nextMode);
    if (nextMode !== 'before') {
      setFokuslexiaEnabled(true);
      setReturnedToNative(false);
    }
  };

  const handleToggleMaster = () => {
    setFokuslexiaEnabled((prev) => {
      const next = !prev;
      if (next) {
        setReturnedToNative(false);
        if (compareMode === 'before') {
          setCompareMode('after');
        }
      }
      return next;
    });
  };

  const handleReturnToNative = () => {
    setReturnedToNative(true);
    setCompareMode('before');
  };

  return (
    <>
      <section className="page-header">
        <div className="page-title-block">
          <h1 className="page-title">Reader Studio</h1>
          <p className="page-subtitle">
            Compare dense everyday public-service documents against calm WCAG 2.2 SC 1.4.12 reflow.
          </p>
        </div>

        <div className="studio-stage-actions">
          <button
            type="button"
            className={`master-toggle-btn ${fokuslexiaEnabled ? 'is-on' : ''}`}
            role="switch"
            aria-checked={fokuslexiaEnabled}
            onClick={handleToggleMaster}
          >
            <span>Fokuslexia</span>
            <span className="master-toggle-pill">{fokuslexiaEnabled ? 'ON' : 'OFF'}</span>
          </button>

          <div className="segmented-control" role="group" aria-label="Document comparison view mode">
            {(['before', 'split', 'after'] as CompareMode[]).map((mode) => {
              const label = mode === 'before' ? 'Before' : mode === 'split' ? 'Split' : 'After';
              const isSelected = effectiveMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  className={`segmented-btn ${isSelected ? 'is-active' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => handleCompareModeChange(mode)}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="bento-grid">
        <section className="bento-card studio-stage-card bento-col-8" aria-label="Document comparison stage">
          <div className="studio-stage-toolbar">
            <div className="card-title-group">
              <span className="card-icon-badge" aria-hidden="true">
                <ReaderIcon />
              </span>
              <div>
                <h2 className="card-title">{activeDoc.pillLabel}</h2>
                <p className="card-subtitle">
                  {activeDoc.syntheticBadge}
                  {!fokuslexiaEnabled ? ' · Fokuslexia Bypassed' : ''}
                </p>
              </div>
            </div>

            <div className="studio-stage-actions">
              <span className="micro-badge micro-badge-lavender">
                {activeDoc.kind === 'web-article'
                  ? 'Pipeline A: HTML'
                  : activeDoc.kind === 'text-pdf'
                    ? 'Pipeline B: Text PDF'
                    : 'Module 5: Scanned PDF'}
              </span>
              <div className="segmented-control is-tray" role="group" aria-label="Synthetic document language">
                <button
                  type="button"
                  className={`segmented-btn ${docLang === 'id' ? 'is-active' : ''}`}
                  aria-pressed={docLang === 'id'}
                  onClick={() => onToggleLanguage('id')}
                >
                  Indonesian
                </button>
                <button
                  type="button"
                  className={`segmented-btn ${docLang === 'en' ? 'is-active' : ''}`}
                  aria-pressed={docLang === 'en'}
                  onClick={() => onToggleLanguage('en')}
                >
                  English
                </button>
              </div>
            </div>
          </div>

          {isScannedFallback && fokuslexiaEnabled && !returnedToNative && activeDoc.pdfMetrics && pdfEval ? (
            <>
              <Module5FallbackBanner
                metrics={activeDoc.pdfMetrics}
                evaluation={pdfEval}
                onReturnToNative={handleReturnToNative}
                onInspectHeuristics={onOpenPdfFallbackDemo}
              />
              <BeforeDocumentPane doc={activeDoc} language={docLang} nativeFallbackActive />
            </>
          ) : (
            <div className={`stage-panes ${effectiveMode === 'split' ? 'is-split' : ''}`}>
              {effectiveMode === 'before' || effectiveMode === 'split' ? (
                <BeforeDocumentPane
                  doc={activeDoc}
                  language={docLang}
                  nativeFallbackActive={isScannedFallback && returnedToNative}
                />
              ) : null}

              {effectiveMode === 'after' || effectiveMode === 'split' ? (
                <ReflowReaderPane
                  title={localizedDoc.title}
                  sourceLabel={localizedDoc.sourceLabel}
                  documentCode={localizedDoc.documentCode}
                  pipeline={activeDoc.pipeline}
                  blocks={localizedDoc.blocks}
                  profile={profile}
                  onExitFocus={() => onUpdateField('focusMode', 'off')}
                />
              ) : null}
            </div>
          )}

          {isScannedFallback && returnedToNative ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                flexWrap: 'wrap',
                padding: '10px 14px',
                borderRadius: 'var(--radius-inner)',
                backgroundColor: 'var(--shell-canvas)',
                fontSize: '0.82rem',
              }}
              role="status"
              aria-live="polite"
            >
              <span>
                Returned cleanly to Native PDF Viewer without modifying or garbling the scanned page.
              </span>
              <button
                type="button"
                className="secondary-light-btn"
                style={{ minHeight: 36, padding: '6px 12px', fontSize: '0.78rem' }}
                onClick={() => {
                  setReturnedToNative(false);
                  setCompareMode('after');
                }}
              >
                Re-test Module 5 Gate
              </button>
            </div>
          ) : null}
        </section>

        <aside className="bento-col-4">
          <ControlPanel
            profile={profile}
            activePresetId={activePresetId}
            storageAvailable={storageAvailable}
            onUpdateField={onUpdateField}
            onApplyPreset={onApplyPreset}
            onReset={onResetProfile}
          />
          <WcagMonitorCard wcag={wcag} pipeline={activeDoc.pipeline} />
        </aside>
      </div>
    </>
  );
}
