import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { DocumentLanguage, PdfHeuristicMetrics } from '../types/documents';
import type { ReadingProfile } from '../types/profile';
import { getSyntheticDocument } from '../data/syntheticDocuments';
import { evaluatePdfHeuristics, PDF_HEURISTIC_THRESHOLDS } from '../lib/pdfHeuristics';
import { BeforeDocumentPane } from '../components/BeforeDocumentPane';
import { CheckCircleIcon, PdfFallbackIcon } from '../components/Icons';
import { Module5FallbackBanner } from '../components/Module5FallbackBanner';
import { ReflowReaderPane } from '../components/ReflowReaderPane';

interface PdfFallbackDemoViewProps {
  profile: ReadingProfile;
  docLang: DocumentLanguage;
  onExitFocus: () => void;
}

type ScenarioId = 'djp-text' | 'scanned-raster' | 'complex-multicolumn';

const SCENARIOS: {
  id: ScenarioId;
  label: string;
  charsPerPage: number;
  columnVariancePercent: number;
  description: string;
}[] = [
  {
    id: 'djp-text',
    label: 'Text PDF (DJP Circular)',
    charsPerPage: 1640,
    columnVariancePercent: 14,
    description: 'Clean embedded UTF-8 text layer with consistent column alignment.',
  },
  {
    id: 'scanned-raster',
    label: 'Scanned PDF (Image Only)',
    charsPerPage: 4,
    columnVariancePercent: 62,
    description: 'Raster scan with almost zero extractable characters; triggers safe fallback.',
  },
  {
    id: 'complex-multicolumn',
    label: 'Complex Multi-Column Form',
    charsPerPage: 920,
    columnVariancePercent: 48,
    description: 'Text exists, but X-coordinate variance exceeds 35% so linear reflow risks scrambled reading order.',
  },
];

export function PdfFallbackDemoView({
  profile,
  docLang,
  onExitFocus,
}: PdfFallbackDemoViewProps) {
  const [charsPerPage, setCharsPerPage] = useState<number>(4);
  const [columnVariancePercent, setColumnVariancePercent] = useState<number>(62);
  const [returnedToNative, setReturnedToNative] = useState<boolean>(false);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const metrics: PdfHeuristicMetrics = {
    charsPerPage,
    columnVariancePercent,
    pageCount: charsPerPage < 20 ? 1 : 2,
    hasTextLayer: charsPerPage >= PDF_HEURISTIC_THRESHOLDS.minCharsPerPage,
  };

  const evaluation = evaluatePdfHeuristics(metrics);
  const djpDoc = getSyntheticDocument('djp-pdf');
  const scannedDoc = getSyntheticDocument('scanned-pdf');
  const localizedDjp = djpDoc.content[docLang];

  const applyScenario = (scenarioId: ScenarioId) => {
    const chosen = SCENARIOS.find((item) => item.id === scenarioId);
    if (!chosen) return;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setIsAnalyzing(true);
    setReturnedToNative(false);
    setCharsPerPage(chosen.charsPerPage);
    setColumnVariancePercent(chosen.columnVariancePercent);
    timerRef.current = window.setTimeout(() => {
      setIsAnalyzing(false);
      timerRef.current = null;
    }, 200);
  };

  return (
    <>
      <section className="page-header" style={{ marginBottom: 16 }}>
        <div className="page-title-block">
          <h1 className="page-title">PDF Fallback Demo (Module 5)</h1>
          <p className="page-subtitle">
            Test the deterministic heuristic gate that separates safe Pipeline B reflow from scanned or multi-column fallback.
          </p>
        </div>
        <span
          className={`micro-badge ${
            evaluation.canReflowSafely ? 'micro-badge-lime' : 'micro-badge-warn'
          }`}
        >
          {evaluation.canReflowSafely ? 'Route: Pipeline B Reflow' : 'Route: Module 5 Native Fallback'}
        </span>
      </section>

      <div className="bento-grid">
        <div className="bento-col-7" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section className="bento-card" aria-labelledby="module5-sim-heading">
            <div className="card-header">
              <div className="card-title-group">
                <span className="card-icon-badge" aria-hidden="true">
                  <PdfFallbackIcon />
                </span>
                <div>
                  <h2 id="module5-sim-heading" className="card-title">
                    Heuristic Gate Simulator
                  </h2>
                  <p className="card-subtitle">
                    Pick a preset scenario or drag thresholds directly to observe Module 5 gating behavior.
                  </p>
                </div>
              </div>
            </div>

            <div className="scenario-btn-row" role="group" aria-label="PDF heuristic scenarios">
              {SCENARIOS.map((scenario) => {
                const isActive =
                  charsPerPage === scenario.charsPerPage &&
                  columnVariancePercent === scenario.columnVariancePercent;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    className={`preset-btn ${isActive ? 'is-active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => applyScenario(scenario.id)}
                  >
                    {scenario.label}
                  </button>
                );
              })}
            </div>

            <div className="heuristic-sliders-grid">
              <div className="slider-control">
                <div className="slider-meta">
                  <label htmlFor="pdf-chars-slider" className="slider-label">
                    Text Layer Density
                  </label>
                  <span
                    className={`slider-value tabular-nums ${
                      !evaluation.densityPass ? 'is-below-floor' : ''
                    }`}
                  >
                    {charsPerPage} chars/page
                  </span>
                </div>
                <input
                  id="pdf-chars-slider"
                  type="range"
                  className="range-input"
                  style={{ '--slider-pct': `${(charsPerPage / 2000) * 100}%` } as CSSProperties}
                  min={0}
                  max={2000}
                  step={4}
                  value={charsPerPage}
                  onChange={(event) => {
                    setReturnedToNative(false);
                    setCharsPerPage(Number(event.target.value));
                  }}
                />
                <span className="slider-floor-hint tabular-nums">
                  Safe floor: &gt;= {PDF_HEURISTIC_THRESHOLDS.minCharsPerPage} chars/page
                </span>
              </div>

              <div className="slider-control">
                <div className="slider-meta">
                  <label htmlFor="pdf-variance-slider" className="slider-label">
                    Column X-Variance
                  </label>
                  <span
                    className={`slider-value tabular-nums ${
                      !evaluation.columnVariancePass ? 'is-below-floor' : ''
                    }`}
                  >
                    {columnVariancePercent}%
                  </span>
                </div>
                <input
                  id="pdf-variance-slider"
                  type="range"
                  className="range-input is-lavender"
                  style={{ '--slider-pct': `${(columnVariancePercent / 80) * 100}%` } as CSSProperties}
                  min={0}
                  max={80}
                  step={1}
                  value={columnVariancePercent}
                  onChange={(event) => {
                    setReturnedToNative(false);
                    setColumnVariancePercent(Number(event.target.value));
                  }}
                />
                <span className="slider-floor-hint tabular-nums">
                  Safe limit: &lt;= {PDF_HEURISTIC_THRESHOLDS.maxColumnVariancePercent}% variance
                </span>
              </div>
            </div>

            {isAnalyzing ? (
              <div className="ui-state-box is-loading" role="status" aria-live="polite">
                <h3 className="ui-state-title">Inspecting PDF page heuristics...</h3>
                <p className="ui-state-desc">
                  Evaluating extracted character count per page and bounding-box column variance locally.
                </p>
              </div>
            ) : evaluation.canReflowSafely ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="heuristic-verdict-pass" role="status" aria-live="polite">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircleIcon />
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.9rem' }}>
                        Heuristics Passed: Linear Reflow Enabled
                      </strong>
                      <span style={{ fontSize: '0.82rem' }}>{evaluation.bannerMessage}</span>
                    </div>
                  </div>
                  <span className="micro-badge micro-badge-lime">Pipeline B Active</span>
                </div>

                <ReflowReaderPane
                  title={localizedDjp.title}
                  sourceLabel={localizedDjp.sourceLabel}
                  documentCode={localizedDjp.documentCode}
                  pipeline="pipeline-b-pdf"
                  blocks={localizedDjp.blocks}
                  profile={profile}
                  onExitFocus={onExitFocus}
                />
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {!returnedToNative ? (
                  <Module5FallbackBanner
                    metrics={metrics}
                    evaluation={evaluation}
                    onReturnToNative={() => setReturnedToNative(true)}
                  />
                ) : (
                  <div
                    className="ui-state-box"
                    role="status"
                    aria-live="polite"
                    style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', padding: '14px 16px' }}
                  >
                    <span>
                      <strong>Native Viewer Active:</strong> User returned safely without corrupted text reflow.
                    </span>
                    <button
                      type="button"
                      className="secondary-light-btn"
                      style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.8rem' }}
                      onClick={() => setReturnedToNative(false)}
                    >
                      Show Fallback Banner Again
                    </button>
                  </div>
                )}

                <BeforeDocumentPane
                  doc={charsPerPage < 20 ? scannedDoc : djpDoc}
                  language={docLang}
                  nativeFallbackActive
                />
              </div>
            )}
          </section>
        </div>

        <aside className="bento-col-5" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section className="bento-card-dark" data-dark-surface="" aria-labelledby="module5-rules-heading">
            <div className="card-header">
              <div>
                <h2 id="module5-rules-heading" className="card-title">
                  Module 5 Decision Rules
                </h2>
                <p className="card-subtitle">Live evaluation of safety checks before PDF reflow</p>
              </div>
            </div>

            <ul className="gate-rule-list">
              <li className="gate-rule-item">
                <div>
                  <span className="gate-rule-title">Gate 1: Text Layer Density</span>
                  <span className="gate-rule-detail tabular-nums">
                    Current: {charsPerPage} chars/page · Floor: &gt;= 20 chars/page
                  </span>
                </div>
                <span className={`micro-badge ${evaluation.densityPass ? 'micro-badge-lime' : 'micro-badge-warn'}`}>
                  {evaluation.densityPass ? 'PASS' : 'FALLBACK'}
                </span>
              </li>

              <li className="gate-rule-item">
                <div>
                  <span className="gate-rule-title">Gate 2: Column X-Variance</span>
                  <span className="gate-rule-detail tabular-nums">
                    Current: {columnVariancePercent}% · Limit: &lt;= 35%
                  </span>
                </div>
                <span
                  className={`micro-badge ${
                    evaluation.columnVariancePass ? 'micro-badge-lime' : 'micro-badge-warn'
                  }`}
                >
                  {evaluation.columnVariancePass ? 'PASS' : 'FALLBACK'}
                </span>
              </li>

              <li className="gate-rule-item">
                <div>
                  <span className="gate-rule-title">OCR Scope Policy (v0.1)</span>
                  <span className="gate-rule-detail">
                    No client-side or cloud OCR in v0.1; scanned PDFs stay clean in Chrome Native Viewer.
                  </span>
                </div>
                <span className="micro-badge micro-badge-lavender">Honest Guard</span>
              </li>
            </ul>
          </section>

          <section className="bento-card" aria-labelledby="why-module5-heading">
            <h2 id="why-module5-heading" className="card-title" style={{ marginBottom: 8 }}>
              Why Safe Fallback Matters for Civic PDFs
            </h2>
            <p style={{ margin: '0 0 10px 0', fontSize: '0.88rem', color: 'var(--shell-text-muted)' }}>
              Indonesian public-service circulars, tax guides, and hospital forms frequently ship as
              flat raster scans or multi-column tables. Forcing naive text extraction produces broken
              sentence order that increases cognitive load for dyslexic and ADHD readers.
            </p>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--shell-text-muted)' }}>
              Module 5 inspects text density and layout variance locally before reflowing, giving users
              a calm explanation and a single-click return to the unmodified native PDF viewer.
            </p>
          </section>
        </aside>
      </div>
    </>
  );
}
