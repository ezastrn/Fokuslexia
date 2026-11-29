import type { PdfHeuristicEvaluation, PdfHeuristicMetrics } from '../types/documents';

// Thresholds from Proposal Module 5: < 20 chars/page or > 35% column variance triggers fallback.
export const PDF_HEURISTIC_THRESHOLDS = {
  minCharsPerPage: 20,
  maxColumnVariancePercent: 35,
} as const;

export const MODULE_5_FALLBACK_MESSAGE =
  'This PDF appears scanned or heavily formatted and cannot be safely reflowed.';

export function evaluatePdfHeuristics(metrics: PdfHeuristicMetrics): PdfHeuristicEvaluation {
  const densityPass = metrics.charsPerPage >= PDF_HEURISTIC_THRESHOLDS.minCharsPerPage;
  const columnVariancePass =
    metrics.columnVariancePercent <= PDF_HEURISTIC_THRESHOLDS.maxColumnVariancePercent;

  const failedReasons: string[] = [];
  if (!densityPass) {
    failedReasons.push(
      `Extracted text density is ${metrics.charsPerPage} chars/page (minimum required: ${PDF_HEURISTIC_THRESHOLDS.minCharsPerPage} chars/page).`
    );
  }
  if (!columnVariancePass) {
    failedReasons.push(
      `Detected column X-coordinate variance is ${metrics.columnVariancePercent}% (maximum safe limit: ${PDF_HEURISTIC_THRESHOLDS.maxColumnVariancePercent}%).`
    );
  }

  const canReflowSafely = densityPass && columnVariancePass;

  return {
    canReflowSafely,
    densityPass,
    columnVariancePass,
    failedReasons,
    bannerMessage: canReflowSafely
      ? 'Text layer verified. Safe for linear reflow inside pdf-reader.html.'
      : MODULE_5_FALLBACK_MESSAGE,
  };
}
