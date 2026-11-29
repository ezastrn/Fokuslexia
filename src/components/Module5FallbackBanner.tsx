import type { PdfHeuristicEvaluation, PdfHeuristicMetrics } from '../types/documents';
import { AlertIcon } from './Icons';

interface Module5FallbackBannerProps {
  metrics: PdfHeuristicMetrics;
  evaluation: PdfHeuristicEvaluation;
  onReturnToNative: () => void;
  onInspectHeuristics?: () => void;
}

export function Module5FallbackBanner({
  metrics,
  evaluation,
  onReturnToNative,
  onInspectHeuristics,
}: Module5FallbackBannerProps) {
  return (
    <section
      className="fallback-banner"
      role="status"
      aria-live="polite"
      aria-labelledby="module5-fallback-heading"
    >
      <div className="fallback-banner-top">
        <div className="fallback-icon-box" aria-hidden="true">
          <AlertIcon />
        </div>
        <div>
          <h3 id="module5-fallback-heading" className="fallback-banner-title">
            Module 5 Graceful Fallback Triggered
          </h3>
          <p className="fallback-banner-body">{evaluation.bannerMessage}</p>
        </div>
      </div>

      <div className="fallback-metrics-row tabular-nums">
        <span className="micro-badge micro-badge-warn">
          Text Density: {metrics.charsPerPage} chars/page (Floor: 20)
        </span>
        <span className="micro-badge micro-badge-warn">
          Column Variance: {metrics.columnVariancePercent}% (Limit: 35%)
        </span>
        <span className="micro-badge micro-badge-neutral">
          OCR intentionally deferred to avoid garbled reflow
        </span>
      </div>

      <div className="fallback-actions">
        <button type="button" className="primary-dark-btn" onClick={onReturnToNative}>
          Return to Native PDF Viewer
        </button>
        {onInspectHeuristics ? (
          <button type="button" className="secondary-light-btn" onClick={onInspectHeuristics}>
            Inspect Heuristic Thresholds
          </button>
        ) : null}
      </div>
    </section>
  );
}
