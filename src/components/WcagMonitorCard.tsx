import type { ActivePipelineId, WcagValidationResult } from '../types/profile';
import { AlertIcon, CheckCircleIcon } from './Icons';

interface WcagMonitorCardProps {
  wcag: WcagValidationResult;
  pipeline: ActivePipelineId;
}

const PIPELINE_LABELS: Record<ActivePipelineId, { name: string; detail: string }> = {
  'pipeline-a-html': {
    name: 'Pipeline A: Shadow DOM',
    detail: 'HTML article reflow',
  },
  'pipeline-b-pdf': {
    name: 'Pipeline B: pdf-reader.html',
    detail: 'Linear PDF text reflow',
  },
  'module-5-fallback': {
    name: 'Module 5: Safe Fallback',
    detail: 'Scanned PDF native guard',
  },
  'local-paste-lab': {
    name: 'Local RAM Surface',
    detail: 'Direct browser paste test',
  },
};

export function WcagMonitorCard({ wcag, pipeline }: WcagMonitorCardProps) {
  const pipelineInfo = PIPELINE_LABELS[pipeline];

  return (
    <section
      className="bento-card-dark"
      data-dark-surface=""
      aria-labelledby="wcag-monitor-heading"
    >
      <div className="monitor-headline-row">
        <div>
          <h2 id="wcag-monitor-heading" className="card-title">
            Live WCAG 1.4.12 &amp; Pipeline
          </h2>
          <p className="card-subtitle">Deterministic parameter check from active sliders</p>
        </div>
        <span
          className={`micro-badge tabular-nums ${
            wcag.allWcagPass ? 'micro-badge-lime' : 'micro-badge-warn'
          }`}
        >
          {wcag.allWcagPass ? (
            <CheckCircleIcon width={14} height={14} />
          ) : (
            <AlertIcon width={14} height={14} />
          )}
          <span>
            {wcag.wcagPassCount}/{wcag.wcagTotal} {wcag.allWcagPass ? 'WCAG PASS' : 'Below Floor'}
          </span>
        </span>
      </div>

      <div className="monitor-kpi-row">
        <div className="monitor-kpi-box">
          <span className="monitor-kpi-label">
            <span className="monitor-kpi-bar monitor-kpi-bar-lime" aria-hidden="true" />
            Active Pipeline
          </span>
          <span className="monitor-kpi-value">{pipelineInfo.name}</span>
          <span style={{ fontSize: '0.72rem', color: 'var(--shell-nav-text)' }}>
            {pipelineInfo.detail}
          </span>
        </div>

        <div className="monitor-kpi-box">
          <span className="monitor-kpi-label">
            <span className="monitor-kpi-bar monitor-kpi-bar-lavender" aria-hidden="true" />
            Surface Contrast
          </span>
          <span className="monitor-kpi-value tabular-nums">{wcag.themeContrastLabel}</span>
          <span style={{ fontSize: '0.72rem', color: 'var(--shell-nav-text)' }}>
            Left-aligned, zero glare
          </span>
        </div>
      </div>

      <ul className="monitor-checks-list" aria-label="WCAG 2.2 SC 1.4.12 spacing criteria">
        {wcag.checks.map((check) => {
          const fillClass = !check.passed
            ? 'is-warn'
            : check.standard === 'WCAG 1.4.12'
              ? 'is-wcag-pass'
              : 'is-bda-pass';

          return (
            <li key={check.id} className="monitor-check-row">
              <div className="monitor-check-top">
                <span className="monitor-check-name">{check.label}</span>
                <div className="monitor-check-values tabular-nums">
                  <span>
                    {check.currentDisplay} ({check.requirement})
                  </span>
                  <span className={`monitor-check-state ${check.passed ? 'is-pass' : 'is-warn'}`}>
                    {check.passed ? 'PASS' : 'LOW'}
                  </span>
                </div>
              </div>
              <div className="monitor-bar-track" aria-hidden="true">
                <div
                  className={`monitor-bar-fill ${fillClass}`}
                  style={{ width: `${Math.max(8, check.ratioPercent)}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>

      <div className="monitor-footer tabular-nums">
        <span>Network audit: 0 External Requests</span>
        <span>Profile: On-device only</span>
      </div>
    </section>
  );
}
