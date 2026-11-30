import type { ActivePipelineId, WcagCheckItem, WcagValidationResult } from '../types/profile';
import { AlertIcon, CheckCircleIcon, ShieldLocalIcon } from './Icons';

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

const SHORT_LABELS: Record<WcagCheckItem['id'], string> = {
  lineHeight: 'Line',
  paragraphSpacingEm: 'Para',
  letterSpacingEm: 'Letter',
  wordSpacingEm: 'Word',
  maxWidthCh: 'Width',
};

export function WcagMonitorCard({ wcag, pipeline }: WcagMonitorCardProps) {
  const pipelineInfo = PIPELINE_LABELS[pipeline];
  const [contrastNum, contrastGrade] = wcag.themeContrastLabel.split(' ');

  return (
    <section
      className="bento-card-dark"
      data-dark-surface=""
      aria-labelledby="wcag-monitor-heading"
    >
      <div className="monitor-headline-row">
        <div className="card-title-group">
          <span className="card-icon-badge" aria-hidden="true">
            <ShieldLocalIcon />
          </span>
          <div>
            <h2 id="wcag-monitor-heading" className="card-title">
              WCAG 1.4.12 Monitor
            </h2>
            <p className="card-subtitle">Live slider spacing telemetry</p>
          </div>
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
          <span>{wcag.allWcagPass ? 'WCAG PASS' : 'Below Floor'}</span>
        </span>
      </div>

      <div className="monitor-kpi-row">
        <div className="monitor-kpi-stat">
          <div className="monitor-kpi-primary">
            <span className="monitor-kpi-bar monitor-kpi-bar-lime" aria-hidden="true" />
            <span className="monitor-kpi-big tabular-nums">
              {wcag.wcagPassCount}/{wcag.wcagTotal}
            </span>
          </div>
          <span className="monitor-kpi-caption">SC 1.4.12 Criteria</span>
        </div>

        <div className="monitor-kpi-stat">
          <div className="monitor-kpi-primary">
            <span className="monitor-kpi-bar monitor-kpi-bar-lavender" aria-hidden="true" />
            <span className="monitor-kpi-big tabular-nums">
              {contrastNum}
              <span className="monitor-kpi-unit">{contrastGrade}</span>
            </span>
          </div>
          <span className="monitor-kpi-caption">Surface Contrast</span>
        </div>
      </div>

      <div
        className="monitor-bars-stage"
        role="list"
        aria-label="WCAG 2.2 SC 1.4.12 spacing criteria bars"
      >
        {wcag.checks.map((check) => {
          const isBda = check.standard === 'BDA 2023';
          const pillarClass = !check.passed
            ? 'is-warn'
            : isBda
              ? 'is-bda-pass'
              : 'is-wcag-pass';
          const badgeClass = !check.passed ? 'is-warn' : isBda ? 'is-bda' : 'is-pass';
          const heightPct = Math.max(18, check.ratioPercent);

          return (
            <div
              key={check.id}
              className="monitor-bar-col"
              role="listitem"
              title={`${check.label}: ${check.currentDisplay} (target ${check.requirement})`}
            >
              <span className="monitor-bar-reading tabular-nums">{check.currentDisplay}</span>
              <div className="monitor-bar-capsule" aria-hidden="true">
                <div
                  className={`monitor-bar-pillar ${pillarClass}`}
                  style={{ height: `${heightPct}%` }}
                />
              </div>
              <span className="monitor-bar-label">{SHORT_LABELS[check.id]}</span>
              <span className={`monitor-bar-state ${badgeClass}`}>
                {check.passed ? (isBda ? 'BDA' : 'PASS') : 'LOW'}
              </span>
            </div>
          );
        })}
      </div>

      <div className="monitor-pipeline-strip tabular-nums">
        <span className="monitor-pipeline-name">
          {pipelineInfo.name} · {pipelineInfo.detail}
        </span>
        <span className="monitor-pipeline-meta">0 External Requests</span>
      </div>
    </section>
  );
}
